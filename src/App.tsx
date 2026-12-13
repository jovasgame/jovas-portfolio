import React, { useCallback, useEffect, useState } from 'react';
import { PortfolioProvider, usePortfolio } from './context/PortfolioContext';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { IntroMarqueeSection } from './components/IntroMarqueeSection';
import { PortfolioSection } from './components/PortfolioSection';
import { FounderProfileSection } from './components/FounderProfileSection';
import { ServicesProcessSection } from './components/ServicesProcessSection';
import { FaqContactSection } from './components/FaqContactSection';
import { Footer } from './components/Footer';
import { ScrollToTopButton } from './components/CosmosPrimitives';
import { WorksArchivePage } from './pages/WorksArchivePage';
import { CategoryPage } from './pages/CategoryPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { ClientProjectPage } from './pages/ClientProjectPage';
import { trackPageView, initGlobalClickTracker } from './utils/analyticsTracker';
import { useRouter } from './utils/router';
import Prism from './components/Prism';
import { useMediaQuery } from './hooks/useMediaQuery';
import { useCurrentTheme } from './hooks/useTheme';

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
  const isWideScreen = useMediaQuery('(min-width: 1024px)');
  const theme = useCurrentTheme();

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

  // Acceso oculto al panel: Ctrl+Shift+J (Cmd+Shift+J), /admin, #panel o 5 toques en Footer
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
          <div className="flex min-h-screen items-center justify-center bg-surface text-xs uppercase tracking-[0.16em] text-ink/60">
            Cargando panel de control...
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
      : route.view === 'client-project'
      ? `client-${route.id}`
      : route.view;

  return (
    <div className="relative min-h-screen w-full max-w-full overflow-x-clip bg-paper text-ink selection:bg-accent selection:text-accent-ink">
      <Navbar currentRoute={route} />

      {/* Fondo Prism (React Bits) al 5%: luz muy sutil sobre todo el sitio */}
      {isWideScreen && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[5] opacity-[0.05]"
        >
          <Prism
            animationType="rotate"
            timeScale={0.22}
            colorFrequency={1.15}
            glow={0.85}
            scale={3}
            resolution={0.35}
            colors={['#c62f38', '#ed8738', '#f5f1eb']}
            lightMode={theme === 'light'}
            interactive={false}
          />
        </div>
      )}

      <main key={routeKey} className="page-transition w-full max-w-full overflow-x-clip">
        {route.view === 'home' && (
          <>
            <HeroSection />
            <PortfolioSection />
            <FounderProfileSection />
            <ServicesProcessSection />
            {/* La sección ENFOQUE se inserta entre el acordeón de FAQ y el formulario de contacto */}
            <FaqContactSection>
              <IntroMarqueeSection />
            </FaqContactSection>
          </>
        )}

        {route.view === 'works' && <WorksArchivePage />}

        {route.view === 'category' && <CategoryPage slug={route.slug} />}

        {route.view === 'project' && <ProjectDetailPage projectId={route.id} />}

        {route.view === 'client-project' && <ClientProjectPage groupId={route.id} />}
      </main>

      <Footer onSecretAdminTrigger={openSecretAdmin} />
      <ScrollToTopButton />

      {isLoginModalOpen && (
        <React.Suspense fallback={null}>
          <AdminLoginModal onSuccessOpenDashboard={() => setShowDashboard(true)} />
        </React.Suspense>
      )}

      {isAdminLoggedIn && !showDashboard && (
        <div className="fixed bottom-5 left-5 z-40 flex items-center gap-2.5 rounded-full bg-surface px-4 py-2 text-xs">
          <button
            type="button"
            onClick={() => setShowDashboard(true)}
            className="font-medium text-accent hover:text-ink transition-colors cursor-pointer"
          >
            Abrir panel
          </button>
          <span className="h-3 w-px bg-ink/20" />
          <button
            type="button"
            onClick={logoutAdmin}
            className="text-ink/60 hover:text-ink transition-colors cursor-pointer"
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
