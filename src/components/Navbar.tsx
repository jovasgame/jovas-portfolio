import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

const NAV_LINKS = [
  { label: 'Proyectos', href: '#proyectos' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Proceso', href: '#proceso' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contacto', href: '#contacto' }
];

export const Navbar: React.FC = () => {
  const { brandAssets, profile } = usePortfolio();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const logoSrc =
    brandAssets.logoUrl && !brandAssets.logoUrl.includes('/images/extracted-06')
      ? brandAssets.logoUrl
      : '/brand/logo-horizontal-dark.png';

  const avatarSrc = profile.avatarUrl || '/images/extracted-05.jpg';

  const scrollTo = (href: string) => {
    setMobileMenuOpen(false);
    const id = href.replace('#', '');
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 w-full px-3 sm:px-5 pt-3 bg-[#292626]">
      <div className="max-w-[1440px] mx-auto bg-[#121010] border border-[#F5F1EB]/12 rounded-2xl px-4 sm:px-6 h-16 md:h-[74px] flex items-center justify-between gap-4">
        {/* Izquierda: Nuevo imagotipo horizontal oficial */}
        <a
          href="#inicio"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
            setMobileMenuOpen(false);
          }}
          className="inline-flex items-center gap-3 shrink-0 py-1"
          aria-label="JOVAS Motion Designer — Inicio"
        >
          <img
            src={logoSrc}
            alt="JOVAS Motion Designer"
            width={150}
            height={58}
            className="h-8 md:h-9 w-auto object-contain"
          />
        </a>

        {/* Centro: Enlaces sobrios estilo Cosmos Studio */}
        <nav aria-label="Principal" className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                scrollTo(item.href);
              }}
              className="text-sm font-medium text-[#F5F1EB]/75 hover:text-[#F5F1EB] transition-colors duration-150"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Derecha: Contacto humano directo + Único botón CTA (estilo Cosmos Studio) */}
        <div className="hidden md:flex items-center gap-3.5">
          <a
            href="#contacto"
            onClick={(e) => {
              e.preventDefault();
              scrollTo('#contacto');
            }}
            className="hidden xl:flex items-center gap-2.5 px-3 py-1.5 rounded-xl bg-[#292626] border border-[#F5F1EB]/10 hover:border-[#F5F1EB]/25 transition-colors"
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
          </a>

          <a
            href="#contacto"
            onClick={(e) => {
              e.preventDefault();
              scrollTo('#contacto');
            }}
            className="inline-flex items-center justify-center rounded-xl bg-[#ED8738] text-[#121010] hover:bg-[#F5F1EB] font-semibold text-sm px-5 py-2.5 transition-colors duration-150"
          >
            Cotizar proyecto
          </a>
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

      {/* Drawer móvil */}
      {mobileMenuOpen && (
        <div className="md:hidden max-w-[1440px] mx-auto mt-2 bg-[#121010] border border-[#F5F1EB]/15 rounded-2xl px-5 py-5">
          <nav aria-label="Menú móvil" className="flex flex-col divide-y divide-[#F5F1EB]/10">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo(item.href);
                }}
                className="py-3.5 text-base font-medium text-[#F5F1EB] hover:text-[#ED8738] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="pt-4">
            <a
              href="#contacto"
              onClick={(e) => {
                e.preventDefault();
                scrollTo('#contacto');
              }}
              className="w-full inline-flex items-center justify-center rounded-xl bg-[#ED8738] text-[#121010] hover:bg-[#F5F1EB] font-semibold text-sm px-5 py-3.5 transition-colors"
            >
              Cotizar proyecto
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
