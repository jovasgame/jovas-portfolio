import React, { useCallback, useEffect, useState } from 'react';
import { PortfolioProvider, usePortfolio } from './context/PortfolioContext';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { PortfolioSection } from './components/PortfolioSection';
import { ServicesProcessSection } from './components/ServicesProcessSection';
import { FaqContactSection } from './components/FaqContactSection';
import { Footer } from './components/Footer';
import { ProjectModal } from './components/ProjectModal';
import { WorksArchivePage } from './pages/WorksArchivePage';
import { CategoryPage } from './pages/CategoryPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { trackPageView, initGlobalClickTracker } from './utils/analyticsTracker';
import { useRouter } from './utils/router';

const AdminDashboard = React.lazy(() =>
  import('./components/AdminDashboard').then((m) => ({ default: m.AdminDashboard }))
);
const AdminLoginModal = React.lazy(() =>
  import('./components/AdminLoginModal').then((m) => ({ default: m.AdminLoginModal }))
);

const MainPortfolioContent: React.FC = () => {
  const { isAdminLoggedIn, isLoginModalOpen, setIsLoginModalOpen, logoutAdmin } = usePortfolio();
  const [showDashboard, setShowDashboard] = useState(false);
  const { route } = useRouter();

  const openSecretAdmin = useCallback(() => {
    if (isAdminLoggedIn) {
      setShowDashboard(true);
    } else {
      setIsLoginModalOpen(true);
    }
  }, [isAdminLoggedIn, setIsLoginModalOpen]);

  useEffect(() => {
    trackPageView();
    initGlobalClickTracker();
  }, []);

  // Acceso oculto: Ctrl+Shift+J (Cmd+Shift+J), /admin o #panel (+ 5 toques en Footer)
  useEffect(() => {
    const checkSecretRoute = () => {
      const path = window.location.pathname.toLowerCase();
      const hash = window.location.hash.toLowerCase();
      if (path === '/admin' || hash === '#panel') {
        openSecretAdmin();
        try {
          window.history.replaceState(null, '', '/');
        } catch {}
      }
    };

    checkSecretRoute();
    window.addEventListener('hashchange', checkSecretRoute);

    const handleKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 'j') {
        e.preventDefault();
        openSecretAdmin();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('hashchange', checkSecretRoute);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [openSecretAdmin]);

  if (isAdminLoggedIn && showDashboard) {
    return (
      <React.Suspense
        fallback={
          <div className="min-h-screen bg-[#121010] flex items-center justify-center text-[#ED8738] text-sm font-medium">
            Cargando Panel de Control...
          </div>
        }
      >
        <AdminDashboard onCloseDashboard={() => setShowDashboard(false)} />
      </React.Suspense>
    );
  }

  const routeKey =
    route.view === 'category'
      ? `cat-${route.slug}`
      : route.view === 'project'
      ? `proj-${route.id}`
      : route.view;

  return (
    <div className="min-h-screen bg-[#292626] text-[#F5F1EB] selection:bg-[#ED8738] selection:text-[#121010] overflow-x-clip w-full max-w-full">
      <Navbar currentRoute={route} />

      <main key={routeKey} className="page-transition w-full max-w-full overflow-x-clip">
        {route.view === 'home' && (
          <>
            <HeroSection />
            <PortfolioSection />
            <ServicesProcessSection />
            <FaqContactSection />
          </>
        )}

        {route.view === 'works' && <WorksArchivePage />}

        {route.view === 'category' && <CategoryPage slug={route.slug} />}

        {route.view === 'project' && <ProjectDetailPage projectId={route.id} />}
      </main>

      <Footer onSecretAdminTrigger={openSecretAdmin} />

      <ProjectModal />

      {isLoginModalOpen && (
        <React.Suspense fallback={null}>
          <AdminLoginModal onSuccessOpenDashboard={() => setShowDashboard(true)} />
        </React.Suspense>
      )}

      {/* Barra discreta visible ÚNICAMENTE cuando ya iniciaste sesión como administrador */}
      {isAdminLoggedIn && !showDashboard && (
        <div className="fixed bottom-4 left-4 z-40 flex items-center gap-2 rounded-xl bg-[#121010] border border-[#ED8738] px-3.5 py-2 text-xs text-[#F5F1EB]">
          <button
            type="button"
            onClick={() => setShowDashboard(true)}
            className="font-medium text-[#ED8738] hover:text-[#F5F1EB] cursor-pointer transition-colors"
          >
            Abrir panel
          </button>
          <span className="text-[#F5F1EB]/30">|</span>
          <button
            type="button"
            onClick={logoutAdmin}
            className="text-[#F5F1EB]/70 hover:text-[#C62F38] cursor-pointer transition-colors"
          >
            Salir
          </button>
        </div>
      )}
    </div>
  );
};

export default function App() {
  return (
    <PortfolioProvider>
      <MainPortfolioContent />
    </PortfolioProvider>
  );
}
