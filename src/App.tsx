import React, { useCallback, useEffect, useState } from 'react';
import { PortfolioProvider, usePortfolio } from './context/PortfolioContext';
import { Preloader, CursorLabel } from './components/Preloader';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { MetricsSection } from './components/MetricsSection';
import { DisciplinesSection } from './components/DisciplinesSection';
import { WorksShowcase } from './components/WorksShowcase';
import { ApproachSection } from './components/ApproachSection';
import { ProfileSection, ProcessSection, ServicesSection } from './components/ServicesProcessSection';
import { WhySection } from './components/WhySection';
import { FaqContactSection } from './components/FaqContactSection';
import { Footer } from './components/Footer';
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
          <div className="flex min-h-screen items-center justify-center bg-[var(--ink)] font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--muted)]">
            Cargando panel de control…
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
    <div className="relative min-h-screen w-full max-w-full overflow-x-clip bg-[var(--ink)] text-[var(--paper)] selection:bg-[var(--brand)] selection:text-[#0f1011]">
      <Preloader />
      <CursorLabel />
      <div className="grain" aria-hidden="true" />

      <Navbar currentRoute={route} />

      <main key={routeKey} className="page-enter w-full max-w-full overflow-x-clip">
        {route.view === 'home' && (
          <>
            <HeroSection />
            <MetricsSection />
            <DisciplinesSection />
            <WorksShowcase limit={6} />
            <ProfileSection />
            <ApproachSection />
            <ServicesSection />
            <ProcessSection />
            <WhySection />
            <FaqContactSection />
          </>
        )}

        {route.view === 'works' && <WorksArchivePage />}

        {route.view === 'category' && <CategoryPage slug={route.slug} />}

        {route.view === 'project' && <ProjectDetailPage projectId={route.id} />}
      </main>

      <Footer onSecretAdminTrigger={openSecretAdmin} />

      {isLoginModalOpen && (
        <React.Suspense fallback={null}>
          <AdminLoginModal onSuccessOpenDashboard={() => setShowDashboard(true)} />
        </React.Suspense>
      )}

      {isAdminLoggedIn && !showDashboard && (
        <div className="fixed bottom-4 left-4 z-40 flex items-center gap-2 rounded-full border border-[color:var(--line)] bg-[rgba(20,21,22,0.95)] px-3.5 py-2 backdrop-blur">
          <button
            type="button"
            onClick={() => setShowDashboard(true)}
            className="font-mono text-[9px] uppercase tracking-[0.14em] text-[var(--brand)] transition-colors hover:text-[var(--paper)]"
          >
            Abrir panel
          </button>
          <span className="h-3 w-px bg-[color:var(--line)]" />
          <button
            type="button"
            onClick={logoutAdmin}
            className="font-mono text-[9px] uppercase tracking-[0.14em] text-[var(--muted)] transition-colors hover:text-[var(--paper)]"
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
