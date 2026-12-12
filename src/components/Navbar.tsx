import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { usePageScrollProgress } from '../hooks/useScrollEffects';
import { CATEGORY_DEFINITIONS, CategorySlug, navigateTo, RouteState } from '../utils/router';
import { getDirectThumbnailUrl } from '../utils/mediaUtils';

interface NavbarProps {
  currentRoute: RouteState;
}

const NAV_LINKS: { label: string; key: string }[] = [
  { label: 'Trabajos', key: 'works' },
  { label: 'Proceso', key: 'proceso' },
  { label: 'Estudio', key: 'perfil' },
  { label: 'FAQ', key: 'faq' }
];

export const Navbar: React.FC<NavbarProps> = ({ currentRoute }) => {
  const { brandAssets, profile, projects, photos } = usePortfolio();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const progressBarRef = usePageScrollProgress();
  const panelRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const openServices = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setServicesOpen(true);
  };

  const scheduleClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setServicesOpen(false), 180);
  };

  useEffect(
    () => () => {
      if (closeTimer.current) clearTimeout(closeTimer.current);
    },
    []
  );

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  useEffect(() => {
    setMenuOpen(false);
    setServicesOpen(false);
  }, [currentRoute]);

  useEffect(() => {
    if (!servicesOpen) return;
    const onDoc = (event: MouseEvent) => {
      if (panelRef.current && !panelRef.current.contains(event.target as Node)) {
        setServicesOpen(false);
      }
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setServicesOpen(false);
    };
    document.addEventListener('mousedown', onDoc);
    window.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDoc);
      window.removeEventListener('keydown', onKey);
    };
  }, [servicesOpen]);

  const logo =
    brandAssets.logoUrl && !brandAssets.logoUrl.includes('/images/extracted-06')
      ? brandAssets.logoUrl
      : '/brand/logo-horizontal-dark.png';

  const avatar = profile.avatarUrl || '/images/extracted-05.jpg';

  const countFor = (slug: CategorySlug) => {
    if (slug === 'fotografia') return photos.length;
    if (slug === 'modelos-3d') return 3;
    const meta = CATEGORY_DEFINITIONS.find((c) => c.slug === slug);
    return projects.filter((p) => p.category === meta?.projectCategory).length;
  };

  const highlight = projects.find((p) => p.featured && p.imageUrl) || projects[0];

  const goPage = useCallback((path: string) => {
    setMenuOpen(false);
    setServicesOpen(false);
    navigateTo(path);
  }, []);

  const goSection = useCallback(
    (id: string) => {
      setMenuOpen(false);
      setServicesOpen(false);
      if (currentRoute.view === 'home') {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      } else {
        navigateTo('/', id);
      }
    },
    [currentRoute.view]
  );

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500 ${
          scrolled
            ? 'border-b border-[color:var(--line)] bg-[rgba(15,16,17,0.72)] backdrop-blur-xl'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        {/* Progreso de lectura */}
        <div className="pointer-events-none absolute left-0 right-0 top-0 h-px bg-[color:var(--line)]">
          <div
            ref={progressBarRef}
            className="h-full w-full origin-left scale-x-0 bg-[var(--brand)]"
          />
        </div>

        <div className="wrap flex h-[68px] items-center justify-between gap-4 lg:h-[76px]">
          <a
            href="/"
            onClick={(event) => {
              event.preventDefault();
              goPage('/');
            }}
            className="group inline-flex shrink-0 items-center py-1"
            aria-label="JOVAS — Inicio"
          >
            <img
              src={logo}
              alt="JOVAS"
              width={150}
              height={54}
              className="h-[27px] w-auto object-contain transition-opacity duration-300 group-hover:opacity-80 sm:h-[30px]"
            />
          </a>

          <nav aria-label="Principal" className="hidden items-center gap-7 lg:flex">
            <div
              ref={panelRef}
              className="relative"
              onMouseEnter={openServices}
              onMouseLeave={scheduleClose}
            >
              <button
                type="button"
                onClick={() => setServicesOpen((prev) => !prev)}
                aria-expanded={servicesOpen}
                className={`inline-flex items-center gap-1.5 text-[13.5px] transition-colors duration-300 ${
                  currentRoute.view === 'category' || servicesOpen
                    ? 'text-[var(--paper)]'
                    : 'text-[rgba(233,230,223,0.72)] hover:text-[var(--paper)]'
                }`}
              >
                Servicios
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-300 ${
                    servicesOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <div
                onMouseEnter={openServices}
                onMouseLeave={scheduleClose}
                className={`fixed left-1/2 top-[76px] w-[min(820px,calc(100vw-48px))] -translate-x-1/2 rounded-[20px] border border-[color:var(--line)] bg-[rgba(20,21,22,0.98)] p-3 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.85)] backdrop-blur-xl transition-all duration-300 ${
                  servicesOpen
                    ? 'pointer-events-auto translate-y-0 opacity-100'
                    : 'pointer-events-none -translate-y-2 opacity-0'
                }`}
              >
                <div className="grid grid-cols-12 gap-3">
                  <div className="col-span-8 p-3">
                    <div className="mb-2 flex items-center justify-between border-b border-[color:var(--line)] pb-3">
                      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--muted)]">
                        Disciplinas
                      </span>
                      <button
                        type="button"
                        onClick={() => goPage('/trabajos')}
                        className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--brand)]"
                      >
                        Archivo completo
                        <ArrowUpRight className="h-3 w-3" />
                      </button>
                    </div>

                    <div className="grid grid-cols-2 gap-1">
                      {CATEGORY_DEFINITIONS.map((category, index) => (
                        <button
                          key={category.slug}
                          type="button"
                          onClick={() => goPage(`/categoria/${category.slug}`)}
                          className="group flex items-start justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition-colors duration-300 hover:bg-[rgba(233,230,223,0.05)]"
                        >
                          <span className="min-w-0">
                            <span className="block text-[12.5px] leading-snug text-[var(--paper)] transition-colors group-hover:text-[var(--brand)]">
                              {category.title}
                            </span>
                            <span className="mt-0.5 block font-mono text-[9.5px] uppercase tracking-[0.1em] text-[var(--muted)]">
                              {String(index + 1).padStart(2, '0')} ·{' '}
                              {countFor(category.slug) > 0
                                ? `${countFor(category.slug)} piezas`
                                : 'Próximamente'}
                            </span>
                          </span>
                          <ArrowUpRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--muted)] transition-all duration-300 group-hover:-translate-y-0.5 group-hover:text-[var(--brand)]" />
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="col-span-4">
                    {highlight && (
                      <button
                        type="button"
                        onClick={() => goPage(`/proyecto/${encodeURIComponent(highlight.id)}`)}
                        className="group relative block h-full w-full overflow-hidden rounded-[14px] border border-[color:var(--line)] bg-ink-2 text-left"
                      >
                        <img
                          src={getDirectThumbnailUrl(highlight.imageUrl, highlight.category)}
                          alt={highlight.title}
                          loading="lazy"
                          className="h-full w-full object-cover opacity-80 transition duration-700 group-hover:scale-[1.04] group-hover:opacity-100"
                        />
                        <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0b0c0d] via-[rgba(11,12,13,0.6)] to-transparent p-4 pt-10">
                          <span className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-[var(--muted)]">
                            Destacado
                          </span>
                          <span className="mt-1 block text-[13px] leading-snug text-[var(--paper)]">
                            {highlight.title.trim()}
                          </span>
                        </span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {NAV_LINKS.map((link) =>
              link.key === 'works' ? (
                <a
                  key={link.key}
                  href="/trabajos"
                  onClick={(event) => {
                    event.preventDefault();
                    goPage('/trabajos');
                  }}
                  className={`text-[13.5px] transition-colors duration-300 ${
                    currentRoute.view === 'works'
                      ? 'text-[var(--paper)]'
                      : 'text-[rgba(233,230,223,0.72)] hover:text-[var(--paper)]'
                  }`}
                >
                  {link.label}
                </a>
              ) : (
                <button
                  key={link.key}
                  type="button"
                  onClick={() => goSection(link.key)}
                  className="text-[13.5px] text-[rgba(233,230,223,0.72)] transition-colors duration-300 hover:text-[var(--paper)]"
                >
                  {link.label}
                </button>
              )
            )}

            <button
              type="button"
              onClick={() => goSection('contacto')}
              className="text-[13.5px] text-[rgba(233,230,223,0.72)] transition-colors duration-300 hover:text-[var(--paper)]"
            >
              Contacto
            </button>
          </nav>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => goSection('contacto')}
              className="hidden items-center gap-2.5 rounded-full border border-[color:var(--line)] py-1 pl-1 pr-3 transition-colors duration-300 hover:border-[rgba(233,230,223,0.24)] xl:flex"
            >
              <img
                src={avatar}
                alt={profile.name || 'José Luis Vásquez'}
                width={30}
                height={30}
                className="h-[30px] w-[30px] rounded-full object-cover"
              />
              <span className="text-left leading-tight">
                <span className="block text-[11.5px] font-medium text-[var(--paper)]">
                  {profile.name?.split(' ')[0] || 'José Luis'}
                </span>
                <span className="block font-mono text-[8.5px] uppercase tracking-[0.1em] text-[var(--muted)]">
                  Motion &amp; 3D
                </span>
              </span>
            </button>

            <div className="hidden md:block">
              <button
                type="button"
                onClick={() => goSection('contacto')}
                className="btn btn-paper h-10 px-5 text-[13px]"
              >
                Cotizar proyecto
              </button>
            </div>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={menuOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[color:var(--line)] text-[var(--paper)] transition-colors duration-300 hover:border-[rgba(233,230,223,0.3)] lg:hidden"
            >
              {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Menú móvil a pantalla completa */}
      {menuOpen && (
        <div className="sheet-in fixed inset-0 z-40 flex flex-col bg-[var(--ink)] pt-[68px] lg:hidden">
          <div className="wrap flex-1 overflow-y-auto pb-10">
            <nav aria-label="Menú móvil" className="flex flex-col border-b border-[color:var(--line)]">
              {[
                { label: 'Trabajos', action: () => goPage('/trabajos') },
                { label: 'Servicios', action: () => goSection('servicios') },
                { label: 'Proceso', action: () => goSection('proceso') },
                { label: 'Estudio', action: () => goSection('perfil') },
                { label: 'FAQ', action: () => goSection('faq') },
                { label: 'Contacto', action: () => goSection('contacto') }
              ].map((item, index) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={item.action}
                  className="flex items-baseline justify-between gap-4 border-t border-[color:var(--line)] py-3.5 text-left"
                >
                  <span className="display text-[clamp(1.9rem,8vw,2.6rem)] text-[var(--paper)]">
                    {item.label}
                  </span>
                  <span className="font-mono text-[10px] tracking-[0.16em] text-[var(--muted)]">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </button>
              ))}
            </nav>

            <div className="mt-8">
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--muted)]">
                Disciplinas
              </span>
              <div className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2">
                {CATEGORY_DEFINITIONS.map((category) => (
                  <button
                    key={category.slug}
                    type="button"
                    onClick={() => goPage(`/categoria/${category.slug}`)}
                    className="flex items-center justify-between gap-2 border-b border-[color:var(--line)] py-2 text-left text-[12.5px] text-[rgba(233,230,223,0.8)]"
                  >
                    <span className="truncate">{category.shortLabel}</span>
                    <span className="font-mono text-[9px] text-[var(--muted)]">
                      {countFor(category.slug) > 0
                        ? String(countFor(category.slug)).padStart(2, '0')
                        : '—'}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-3">
              <button
                type="button"
                onClick={() => goSection('contacto')}
                className="btn btn-paper w-full"
              >
                Cotizar proyecto
              </button>
              <a
                href={`mailto:${profile.email || 'jose.vasquez942122@gmail.com'}`}
                className="text-center font-mono text-[10.5px] uppercase tracking-[0.14em] text-[var(--muted)]"
              >
                {profile.email || 'jose.vasquez942122@gmail.com'}
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
