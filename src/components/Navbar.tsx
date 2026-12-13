import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ChevronDown, Menu, Moon, Sun, X } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { usePageScrollProgress } from '../hooks/useScrollEffects';
import { useTheme } from '../hooks/useTheme';
import {
  CATEGORY_DEFINITIONS,
  CategorySlug,
  navigateTo,
  projectMatchesCategory,
  RouteState
} from '../utils/router';
import { MonumentalWordmark } from './MonumentalWordmark';
import { SplitHoverText } from './CosmosPrimitives';

interface NavbarProps {
  currentRoute: RouteState;
}

const ROTATING_TAGLINES = [
  'MOTION DESIGN STUDIO',
  'ANIMACIÓN 3D COMERCIAL',
  'PARTNER PARA AGENCIAS',
  'MODELADO 3D PBR'
];

export const Navbar: React.FC<NavbarProps> = ({ currentRoute }) => {
  const { brandAssets, profile, projects, photos } = usePortfolio();
  const { theme, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<'servicios' | null>(null);
  const [taglineIdx, setTaglineIdx] = useState(0);
  const [navHidden, setNavHidden] = useState(false);
  const [pastHero, setPastHero] = useState(false);

  const navRef = useRef<HTMLDivElement>(null);
  const lastScrollRef = useRef(0);
  const closeTimerRef = useRef<number | null>(null);
  const hoverOpenedAtRef = useRef<number>(0);
  const progressBarRef = usePageScrollProgress();

  // Ciclo automático del tagline en la esquina superior izquierda (exacto a .navbar_logo-anim)
  useEffect(() => {
    const id = window.setInterval(() => {
      setTaglineIdx((prev) => (prev + 1) % ROTATING_TAGLINES.length);
    }, 3200);
    return () => window.clearInterval(id);
  }, []);

  // Resetear visibilidad de navbar al cambiar de página
  useEffect(() => {
    setNavHidden(false);
    setOpenMenu(null);
    lastScrollRef.current = 0;
  }, [currentRoute]);

  // Auto-hide en scroll descendente + swap de logo/wordmark al pasar el Hero (exacto a navhide-1.0.2.js)
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setPastHero(y > 360);
      if (openMenu || mobileMenuOpen) {
        setNavHidden(false);
        lastScrollRef.current = y;
        return;
      }
      if (y > 140 && y > lastScrollRef.current + 12) {
        setNavHidden(true);
      } else if (y < lastScrollRef.current - 8 || y <= 80) {
        setNavHidden(false);
      }
      lastScrollRef.current = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [openMenu, mobileMenuOpen]);

  // Cierre al hacer clic fuera o presionar Escape
  useEffect(() => {
    if (!openMenu) return;
    const onDocClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenMenu(null);
      }
    };
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenMenu(null);
    };
    document.addEventListener('mousedown', onDocClick);
    window.addEventListener('keydown', onEsc);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      window.removeEventListener('keydown', onEsc);
    };
  }, [openMenu]);

  const logoSrc =
    brandAssets.logoUrl && !brandAssets.logoUrl.includes('/images/extracted-06')
      ? brandAssets.logoUrl
      : '/brand/logo-horizontal-dark.png';

  const avatarSrc = profile.avatarUrl || '/images/extracted-05.jpg';

  const getCountForCategory = (slug: CategorySlug): number => {
    if (slug === 'fotografia') return photos.length;
    const meta = CATEGORY_DEFINITIONS.find((c) => c.slug === slug);
    if (!meta) return 0;
    return projects.filter((p) => projectMatchesCategory(meta, p.category)).length;
  };

  const handleMouseEnterMenu = (menu: 'servicios') => {
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    if (openMenu !== menu) {
      hoverOpenedAtRef.current = Date.now();
    }
    setOpenMenu(menu);
  };

  const handleToggleMenuClick = (menu: 'servicios') => {
    if (Date.now() - hoverOpenedAtRef.current < 500) {
      setOpenMenu(menu);
      return;
    }
    setOpenMenu((prev) => (prev === menu ? null : menu));
  };

  const handleMouseLeaveMenu = () => {
    closeTimerRef.current = window.setTimeout(() => setOpenMenu(null), 160);
  };

  const goSection = (sectionId: string) => {
    setMobileMenuOpen(false);
    setOpenMenu(null);
    if (currentRoute.view === 'home') {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else if (sectionId === 'contacto') {
      const localContact = document.getElementById('contacto');
      if (localContact) {
        localContact.scrollIntoView({ behavior: 'smooth' });
      } else {
        navigateTo('/', 'contacto');
      }
    } else {
      navigateTo('/', sectionId);
    }
  };

  const goPage = (path: string) => {
    setMobileMenuOpen(false);
    setOpenMenu(null);
    navigateTo(path);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full px-3 sm:px-5 pt-3 transition-transform duration-300 ease-[cubic-bezier(0.25,0.6,0.3,1)] ${
        navHidden ? '-translate-y-[115%]' : 'translate-y-0'
      }`}
    >
      {/* Barra superior 2px de progreso de lectura */}
      <div className="fixed top-0 left-0 right-0 h-[2px] bg-chrome z-50 pointer-events-none">
        <div
          ref={progressBarRef}
          className="h-full w-full accent-gradient origin-left scale-x-0 will-change-transform"
        />
      </div>

      <div
        ref={navRef}
        className="max-w-[1440px] mx-auto bg-chrome/96 border border-chrome-line rounded-2xl px-4 sm:px-6 h-16 md:h-[72px] flex items-center justify-between gap-4 relative"
      >
        {/* Izquierda: Logo oficial + micro-tagline rotativo que cambia a wordmark compacto tras el Hero (exacto a Cosmos) */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            goPage('/');
          }}
          className="inline-flex items-center gap-3.5 shrink-0 py-1 group min-w-[160px]"
          aria-label="JOVAS Motion Designer — Inicio"
        >
          <img
            src={logoSrc}
            alt="JOVAS Motion Designer"
            width={142}
            height={54}
            className="h-8 md:h-9 w-auto object-contain shrink-0"
          />

          <div className="hidden xl:block pl-3.5 border-l border-dashed border-chrome-line h-6 overflow-hidden relative min-w-[205px]">
            {pastHero && currentRoute.view === 'home' ? (
              <div className="h-6 flex items-center">
                <MonumentalWordmark className="h-4 w-auto block text-chrome-ink" />
              </div>
            ) : (
              <span
                key={taglineIdx}
                className="text-[11px] font-medium uppercase tracking-[0.14em] text-chrome-ink/65 h-6 flex items-center whitespace-nowrap page-transition"
              >
                {ROTATING_TAGLINES[taglineIdx]}
              </span>
            )}
          </div>
        </a>

        {/* Centro: Navegación 1:1 Cosmos con 2 dropdowns hover/clic y SplitHoverText por carácter */}
        <nav aria-label="Principal" className="hidden lg:flex items-center gap-6 xl:gap-7">
          {/* Dropdown 1: Servicios / Categorías (hover + clic, columna única limpia estilo Cosmos) */}
          <div
            className="relative"
            onMouseEnter={() => handleMouseEnterMenu('servicios')}
            onMouseLeave={handleMouseLeaveMenu}
          >
            <button
              type="button"
              onClick={() => handleToggleMenuClick('servicios')}
              aria-expanded={openMenu === 'servicios'}
              className={`inline-flex items-center gap-1.5 text-sm font-medium py-2 transition-colors cursor-pointer ${
                currentRoute.view === 'category' || openMenu === 'servicios'
                  ? 'text-accent'
                  : 'text-chrome-ink/80 hover:text-chrome-ink'
              }`}
            >
              <span>Servicios</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  openMenu === 'servicios' ? 'rotate-180 text-accent' : ''
                }`}
              />
            </button>

            {openMenu === 'servicios' && (
              <div className="absolute left-0 top-full pt-3 z-50">
                <div className="w-[290px] rounded-xl bg-chrome border border-chrome-line overflow-hidden divide-y divide-chrome-ink/10">
                  {CATEGORY_DEFINITIONS.map((cat) => {
                    const active = currentRoute.view === 'category' && currentRoute.slug === cat.slug;
                    return (
                      <a
                        key={cat.slug}
                        href={`/categoria/${cat.slug}`}
                        onClick={(e) => {
                          e.preventDefault();
                          goPage(`/categoria/${cat.slug}`);
                        }}
                        className={`group px-4 py-3 flex items-center justify-between gap-3 text-sm transition-colors ${
                          active
                            ? 'bg-chrome-soft text-accent'
                            : 'text-chrome-ink/85 hover:bg-chrome-soft hover:text-chrome-ink'
                        }`}
                      >
                        <span className="font-medium truncate">{cat.title}</span>
                        <span className="text-[11px] text-chrome-ink/45 group-hover:text-accent tabular shrink-0">
                          ({getCountForCategory(cat.slug)})
                        </span>
                      </a>
                    );
                  })}
                  <a
                    href="/trabajos"
                    onClick={(e) => {
                      e.preventDefault();
                      goPage('/trabajos');
                    }}
                    className="px-4 py-3 flex items-center justify-between text-xs font-medium uppercase tracking-[0.1em] text-accent hover:bg-chrome-soft transition-colors"
                  >
                    <span>Archivo completo ({projects.length})</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            )}
          </div>

          <a
            href="/trabajos"
            onClick={(e) => {
              e.preventDefault();
              goPage('/trabajos');
            }}
            className={`text-sm font-medium transition-colors ${
              currentRoute.view === 'works' ? 'text-accent' : 'text-chrome-ink/80 hover:text-chrome-ink'
            }`}
          >
            <SplitHoverText text="Trabajos" />
          </a>

          <a
            href="/#perfil"
            onClick={(e) => {
              e.preventDefault();
              goSection('perfil');
            }}
            className="text-sm font-medium text-chrome-ink/80 hover:text-chrome-ink transition-colors"
          >
            <SplitHoverText text="Perfil" />
          </a>

          <a
            href="/#proceso"
            onClick={(e) => {
              e.preventDefault();
              goSection('proceso');
            }}
            className="text-sm font-medium text-chrome-ink/80 hover:text-chrome-ink transition-colors"
          >
            <SplitHoverText text="Proceso" />
          </a>

          <a
            href="/#contacto"
            onClick={(e) => {
              e.preventDefault();
              goSection('contacto');
            }}
            className="text-sm font-medium text-chrome-ink/80 hover:text-chrome-ink transition-colors"
          >
            <SplitHoverText text="Contacto" />
          </a>
        </nav>

        {/* Derecha: Píldora humana con punto activo + Botón único Cotizar proyecto */}
        <div className="hidden md:flex items-center gap-3">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
            title={theme === 'dark' ? 'Modo claro' : 'Modo oscuro'}
            className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-chrome-soft border border-chrome-line hover:border-accent text-chrome-ink hover:text-accent transition-colors cursor-pointer shrink-0"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={() => goSection('contacto')}
            className="hidden xl:flex items-center gap-2.5 px-3 py-1.5 rounded-xl bg-chrome-soft border border-chrome-line hover:border-chrome-line transition-colors cursor-pointer text-left"
          >
            <img
              src={avatarSrc}
              alt={profile.name || 'José Luis Vásquez'}
              width={32}
              height={32}
              className="w-8 h-8 rounded-lg object-cover shrink-0"
            />
            <div className="leading-tight">
              <span className="text-xs font-medium text-chrome-ink flex items-center gap-1.5">
                <span>Hablar con José Luis</span>
                <span className="inline-block w-1.5 h-1.5 rounded-full accent-gradient online-pulse" aria-hidden="true" />
              </span>
              <span className="text-[11px] text-chrome-ink/55 block">Motion &amp; 3D Director</span>
            </div>
          </button>

          <button
            type="button"
            onClick={() => goSection('contacto')}
            className="inline-flex items-center justify-center rounded-xl accent-gradient text-accent-ink hover:bg-none hover:bg-chrome-ink font-semibold text-sm px-5 py-2.5 transition-colors duration-150 cursor-pointer"
          >
            Cotizar proyecto
          </button>
        </div>

        {/* Controles móviles: interruptor de tema + menú */}
        <div className="md:hidden flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
            className="inline-flex items-center justify-center w-11 h-11 rounded-xl border border-chrome-line bg-chrome-soft text-chrome-ink hover:border-accent hover:text-accent transition-colors cursor-pointer"
          >
            {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex items-center justify-center w-11 h-11 rounded-xl border border-chrome-line bg-chrome-soft text-chrome-ink hover:border-accent transition-colors cursor-pointer"
            aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Drawer móvil completo */}
      {mobileMenuOpen && (
        <div className="md:hidden max-w-[1440px] mx-auto mt-2 bg-chrome border border-chrome-line rounded-2xl px-5 py-5 space-y-5 max-h-[82vh] overflow-y-auto">
          <div className="space-y-1.5">
            <span className="text-[11px] uppercase tracking-[0.14em] text-chrome-ink/45 block">
              Servicios y Categorías
            </span>
            <div className="grid grid-cols-2 gap-2">
              {CATEGORY_DEFINITIONS.map((cat) => (
                <a
                  key={cat.slug}
                  href={`/categoria/${cat.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    goPage(`/categoria/${cat.slug}`);
                  }}
                  className="px-3 py-2.5 rounded-xl bg-chrome-soft border border-chrome-line text-left text-xs font-medium text-chrome-ink hover:border-accent cursor-pointer flex items-center justify-between gap-1"
                >
                  <span className="truncate">{cat.shortLabel}</span>
                  <span className="text-[10px] text-chrome-ink/50 tabular">
                    {getCountForCategory(cat.slug)}
                  </span>
                </a>
              ))}
            </div>
          </div>

          <nav aria-label="Menú móvil" className="flex flex-col divide-y divide-dashed divide-chrome-ink/12">
            <a
              href="/trabajos"
              onClick={(e) => {
                e.preventDefault();
                goPage('/trabajos');
              }}
              className="py-3 text-left text-sm font-medium text-chrome-ink hover:text-accent"
            >
              Trabajos ({projects.length})
            </a>
            <button
              type="button"
              onClick={() => goSection('perfil')}
              className="py-3 text-left text-sm font-medium text-chrome-ink hover:text-accent cursor-pointer"
            >
              Perfil
            </button>
            <button
              type="button"
              onClick={() => goSection('proceso')}
              className="py-3 text-left text-sm font-medium text-chrome-ink hover:text-accent cursor-pointer"
            >
              Proceso
            </button>
            <button
              type="button"
              onClick={() => goSection('contacto')}
              className="py-3 text-left text-sm font-medium text-chrome-ink hover:text-accent cursor-pointer"
            >
              Contacto
            </button>
          </nav>

          <button
            type="button"
            onClick={() => goSection('contacto')}
            className="w-full inline-flex items-center justify-center rounded-xl accent-gradient text-accent-ink hover:bg-none hover:bg-chrome-ink font-semibold text-sm px-5 py-3.5 transition-colors cursor-pointer"
          >
            Cotizar proyecto
          </button>
        </div>
      )}
    </header>
  );
};
