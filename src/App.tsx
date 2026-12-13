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

      {/* Fondo: Intro 2026 en bucle, tenida al papel de la marca (claro) o atenuada (oscuro) */}
      {isWideScreen && (
        <div
          aria-hidden="true"
          className={`pointer-events-none fixed inset-0 z-0 ${
            theme === 'dark' ? 'opacity-[0.08]' : 'opacity-[0.45]'
          }`}
        >
          <video
            key={theme}
            src={theme === 'dark' ? '/video/intro-2026.mp4' : '/video/intro-2026-bg.mp4'}
            poster={theme === 'dark' ? '/video/intro-2026-poster.jpg' : undefined}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            tabIndex={-1}
            className={`w-full h-full object-cover scale-110 ${
              theme === 'dark' ? 'blur-2xl' : 'blur-xl'
            }`}
          />
        </div>
      )}

      <main key={routeKey} className="page-transition relative z-10 w-full max-w-full overflow-x-clip">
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
