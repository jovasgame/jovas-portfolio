import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { usePageScrollProgress } from '../hooks/useScrollEffects';
import { CATEGORY_DEFINITIONS, CategorySlug, navigateTo, RouteState } from '../utils/router';

interface NavbarProps {
  currentRoute: RouteState;
}

const ROTATING_TAGLINES = [
  'MOTION DESIGN STUDIO',
  'ANIMACIÓN 3D COMERCIAL',
  'PARTNER PARA AGENCIAS'
];

export const Navbar: React.FC<NavbarProps> = ({ currentRoute }) => {
  const { brandAssets, profile, projects, photos } = usePortfolio();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [categoriesOpen, setCategoriesOpen] = useState(false);
  const [taglineIdx, setTaglineIdx] = useState(0);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const progressBarRef = usePageScrollProgress();

  // Rotación discreta del tagline técnico estilo Cosmos Studio
  useEffect(() => {
    const id = setInterval(() => {
      setTaglineIdx((prev) => (prev + 1) % ROTATING_TAGLINES.length);
    }, 3400);
    return () => clearInterval(id);
  }, []);

  // Cerrar dropdown al hacer clic fuera o presionar Escape
  useEffect(() => {
    if (!categoriesOpen) return;
    const onDocClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setCategoriesOpen(false);
      }
    };
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setCategoriesOpen(false);
    };
    document.addEventListener('mousedown', onDocClick);
    window.addEventListener('keydown', onEsc);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      window.removeEventListener('keydown', onEsc);
    };
  }, [categoriesOpen]);

  const logoSrc =
    brandAssets.logoUrl && !brandAssets.logoUrl.includes('/images/extracted-06')
      ? brandAssets.logoUrl
      : '/brand/logo-horizontal-dark.png';

  const avatarSrc = profile.avatarUrl || '/images/extracted-05.jpg';

  const getCountForCategory = (slug: CategorySlug): number => {
    if (slug === 'fotografia') return photos.length;
    if (slug === 'modelos-3d') return 3;
    const meta = CATEGORY_DEFINITIONS.find((c) => c.slug === slug);
    if (!meta?.projectCategory) return 0;
    return projects.filter((p) => p.category === meta.projectCategory).length;
  };

  const goSection = (sectionId: string) => {
    setMobileMenuOpen(false);
    setCategoriesOpen(false);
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
    setCategoriesOpen(false);
    navigateTo(path);
  };

  return (
    <header className="sticky top-0 z-40 w-full px-3 sm:px-5 pt-3 bg-[#292626]/95 backdrop-blur-sm">
      {/* Barra fina de progreso de lectura (2px #ED8738 GPU scaleX) */}
      <div className="fixed top-0 left-0 right-0 h-[2px] bg-[#121010] z-50 pointer-events-none">
        <div
          ref={progressBarRef}
          className="h-full w-full bg-[#ED8738] origin-left scale-x-0 will-change-transform"
        />
      </div>

      <div className="max-w-[1440px] mx-auto bg-[#121010] border border-[#F5F1EB]/12 rounded-2xl px-4 sm:px-6 h-16 md:h-[74px] flex items-center justify-between gap-4 relative">
        {/* Izquierda: Nuevo imagotipo horizontal oficial + micro-tagline rotativo */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            goPage('/');
          }}
          className="inline-flex items-center gap-3.5 shrink-0 py-1 group"
          aria-label="JOVAS Motion Designer — Inicio"
        >
          <img
            src={logoSrc}
            alt="JOVAS Motion Designer"
            width={150}
            height={58}
            className="h-8 md:h-9 w-auto object-contain"
          />
          <span className="hidden 2xl:inline-block pl-3.5 border-l border-dashed border-[#F5F1EB]/18 text-[11px] font-medium uppercase tracking-[0.14em] text-[#F5F1EB]/60 min-w-[185px]">
            {ROTATING_TAGLINES[taglineIdx]}
          </span>
        </a>

        {/* Centro: Navegación con dropdown interactivo de Categorías independientes */}
        <nav aria-label="Principal" className="hidden lg:flex items-center gap-7">
          {/* Dropdown Categorías (páginas independientes) */}
          <div ref={dropdownRef} className="relative">
            <button
              type="button"
              onClick={() => setCategoriesOpen((prev) => !prev)}
              aria-expanded={categoriesOpen}
              className={`inline-flex items-center gap-1.5 text-sm font-medium transition-colors cursor-pointer ${
                currentRoute.view === 'category' || categoriesOpen
                  ? 'text-[#ED8738]'
                  : 'text-[#F5F1EB]/75 hover:text-[#F5F1EB]'
              }`}
            >
              <span>Categorías</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  categoriesOpen ? 'rotate-180 text-[#ED8738]' : ''
                }`}
              />
            </button>

            {categoriesOpen && (
              <div className="absolute left-1/2 -translate-x-1/2 top-[calc(100%+18px)] w-[540px] rounded-2xl bg-[#121010] border border-[#F5F1EB]/16 p-4 z-50">
                <div className="flex items-center justify-between px-2 pb-3 mb-2 border-b border-dashed border-[#F5F1EB]/14 text-[11px] uppercase tracking-[0.12em] text-[#F5F1EB]/50">
                  <span>Disciplinas con página dedicada</span>
                  <a
                    href="/trabajos"
                    onClick={(e) => {
                      e.preventDefault();
                      goPage('/trabajos');
                    }}
                    className="text-[#ED8738] hover:text-[#F5F1EB] inline-flex items-center gap-1 cursor-pointer"
                  >
                    <span>Ver todo ({projects.length})</span>
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                </div>

                <div className="grid grid-cols-2 gap-1.5">
                  {CATEGORY_DEFINITIONS.map((cat, idx) => {
                    const isCurrent =
                      currentRoute.view === 'category' && currentRoute.slug === cat.slug;
                    return (
                      <a
                        key={cat.slug}
                        href={`/categoria/${cat.slug}`}
                        onClick={(e) => {
                          e.preventDefault();
                          goPage(`/categoria/${cat.slug}`);
                        }}
                        className={`p-3 rounded-xl text-left transition-colors cursor-pointer group flex items-start justify-between gap-2 border ${
                          isCurrent
                            ? 'bg-[#292626] border-[#ED8738]/60'
                            : 'bg-transparent border-transparent hover:bg-[#292626] hover:border-[#F5F1EB]/10'
                        }`}
                      >
                        <div className="flex items-start gap-2.5 min-w-0">
                          <span className="w-5 h-5 rounded-full bg-[#C62F38] text-[#F5F1EB] text-[10px] font-semibold inline-flex items-center justify-center shrink-0 mt-0.5 tabular">
                            {idx + 1}
                          </span>
                          <div className="min-w-0">
                            <span className="font-display font-medium text-xs sm:text-sm text-[#F5F1EB] group-hover:text-[#ED8738] block truncate transition-colors">
                              {cat.shortLabel}
                            </span>
                            <span className="text-[11px] text-[#F5F1EB]/50 block truncate tabular">
                              {getCountForCategory(cat.slug)} piezas · {cat.turnaround}
                            </span>
                          </div>
                        </div>
                        <ArrowUpRight className="w-3.5 h-3.5 text-[#F5F1EB]/40 group-hover:text-[#ED8738] shrink-0 mt-0.5" />
                      </a>
                    );
                  })}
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
            className={`text-sm font-medium transition-colors duration-150 ${
              currentRoute.view === 'works'
                ? 'text-[#ED8738]'
                : 'text-[#F5F1EB]/75 hover:text-[#F5F1EB]'
            }`}
          >
            Trabajos
          </a>

          <a
            href="/#servicios"
            onClick={(e) => {
              e.preventDefault();
              goSection('servicios');
            }}
            className="text-sm font-medium text-[#F5F1EB]/75 hover:text-[#F5F1EB] transition-colors duration-150"
          >
            Servicios
          </a>

          <a
            href="/#proceso"
            onClick={(e) => {
              e.preventDefault();
              goSection('proceso');
            }}
            className="text-sm font-medium text-[#F5F1EB]/75 hover:text-[#F5F1EB] transition-colors duration-150"
          >
            Proceso
          </a>

          <a
            href="/#perfil"
            onClick={(e) => {
              e.preventDefault();
              goSection('perfil');
            }}
            className="text-sm font-medium text-[#F5F1EB]/75 hover:text-[#F5F1EB] transition-colors duration-150"
          >
            Perfil
          </a>
        </nav>

        {/* Derecha: Tarjeta humana directa + Único CTA principal */}
        <div className="hidden md:flex items-center gap-3.5">
          <button
            type="button"
            onClick={() => goSection('contacto')}
            className="hidden xl:flex items-center gap-2.5 px-3 py-1.5 rounded-xl bg-[#292626] border border-[#F5F1EB]/10 hover:border-[#F5F1EB]/25 transition-colors cursor-pointer text-left"
          >
            <img
              src={avatarSrc}
              alt={profile.name || 'José Luis Vásquez'}
              width={32}
              height={32}
              className="w-8 h-8 rounded-lg object-cover shrink-0"
            />
            <div className="leading-tight">
              <span className="text-xs font-medium text-[#F5F1EB] flex items-center gap-1.5">
                <span>José Luis</span>
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#ED8738]" aria-hidden="true" />
              </span>
              <span className="text-[11px] text-[#F5F1EB]/55 block">Motion &amp; 3D Director</span>
            </div>
          </button>

          <button
            type="button"
            onClick={() => goSection('contacto')}
            className="inline-flex items-center justify-center rounded-xl bg-[#ED8738] text-[#121010] hover:bg-[#F5F1EB] font-semibold text-sm px-5 py-2.5 transition-colors duration-150 cursor-pointer"
          >
            Cotizar proyecto
          </button>
        </div>

        {/* Botón menú móvil */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl border border-[#F5F1EB]/15 bg-[#292626] text-[#F5F1EB] hover:border-[#ED8738] transition-colors cursor-pointer"
          aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Drawer móvil con acceso directo a cada página independiente */}
      {mobileMenuOpen && (
        <div className="md:hidden max-w-[1440px] mx-auto mt-2 bg-[#121010] border border-[#F5F1EB]/15 rounded-2xl px-5 py-5 space-y-5 max-h-[82vh] overflow-y-auto">
          <div className="space-y-1">
            <span className="text-[11px] uppercase tracking-[0.12em] text-[#F5F1EB]/45 block pb-1">
              Categorías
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
                  className="px-3 py-2.5 rounded-xl bg-[#292626] border border-[#F5F1EB]/10 text-left text-xs font-medium text-[#F5F1EB] hover:border-[#ED8738] cursor-pointer flex items-center justify-between gap-1"
                >
                  <span className="truncate">{cat.shortLabel}</span>
                  <span className="text-[10px] text-[#F5F1EB]/50 tabular">
                    {getCountForCategory(cat.slug)}
                  </span>
                </a>
              ))}
            </div>
          </div>

          <nav aria-label="Menú móvil" className="flex flex-col divide-y divide-dashed divide-[#F5F1EB]/12">
            <button
              type="button"
              onClick={() => goPage('/trabajos')}
              className="py-3 text-left text-sm font-medium text-[#F5F1EB] hover:text-[#ED8738] cursor-pointer"
            >
              Todos los trabajos ({projects.length})
            </button>
            <button
              type="button"
              onClick={() => goSection('servicios')}
              className="py-3 text-left text-sm font-medium text-[#F5F1EB] hover:text-[#ED8738] cursor-pointer"
            >
              Servicios
            </button>
            <button
              type="button"
              onClick={() => goSection('proceso')}
              className="py-3 text-left text-sm font-medium text-[#F5F1EB] hover:text-[#ED8738] cursor-pointer"
            >
              Proceso
            </button>
            <button
              type="button"
              onClick={() => goSection('perfil')}
              className="py-3 text-left text-sm font-medium text-[#F5F1EB] hover:text-[#ED8738] cursor-pointer"
            >
              Perfil
            </button>
          </nav>

          <button
            type="button"
            onClick={() => goSection('contacto')}
            className="w-full inline-flex items-center justify-center rounded-xl bg-[#ED8738] text-[#121010] hover:bg-[#F5F1EB] font-semibold text-sm px-5 py-3.5 transition-colors cursor-pointer"
          >
            Cotizar proyecto
          </button>
        </div>
      )}
    </header>
  );
};
