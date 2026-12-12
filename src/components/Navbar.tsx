import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

const NAV_LINKS = [
  { label: 'Proyectos', href: '#proyectos' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Perfil', href: '#perfil' },
  { label: 'Contacto', href: '#contacto' }
];

export const Navbar: React.FC = () => {
  const { brandAssets } = usePortfolio();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const logoSrc =
    brandAssets.logoUrl && !brandAssets.logoUrl.includes('/images/extracted-06')
      ? brandAssets.logoUrl
      : '/brand/logo-horizontal-dark.png';

  const scrollTo = (href: string) => {
    setMobileMenuOpen(false);
    const id = href.replace('#', '');
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#292626] border-b border-[#F5F1EB]/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 md:h-[72px] flex items-center justify-between gap-4">
        {/* Nuevo imagotipo horizontal oficial */}
        <a
          href="#inicio"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
            setMobileMenuOpen(false);
          }}
          className="inline-flex items-center shrink-0 py-1"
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

        {/* Navegación editorial desktop */}
        <nav aria-label="Principal" className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                scrollTo(item.href);
              }}
              className="text-sm font-medium text-[#F5F1EB]/80 hover:text-[#ED8738] transition-colors duration-150"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Único botón CTA principal (desktop) */}
        <div className="hidden md:flex items-center">
          <a
            href="#contacto"
            onClick={(e) => {
              e.preventDefault();
              scrollTo('#contacto');
            }}
            className="inline-flex items-center justify-center bg-[#ED8738] text-[#121010] hover:bg-[#F5F1EB] hover:text-[#121010] font-semibold text-sm px-5 py-2.5 transition-colors duration-150"
          >
            Cotizar proyecto
          </a>
        </div>

        {/* Menú móvil (target táctil >= 44px) */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="md:hidden inline-flex items-center justify-center w-11 h-11 border border-[#F5F1EB]/20 text-[#F5F1EB] hover:border-[#ED8738] transition-colors cursor-pointer"
          aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Menú móvil plano en #121010 */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#121010] border-t border-[#F5F1EB]/15 px-4 py-6">
          <nav aria-label="Menú móvil" className="flex flex-col divide-y divide-[#F5F1EB]/12">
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

          <div className="pt-5">
            <a
              href="#contacto"
              onClick={(e) => {
                e.preventDefault();
                scrollTo('#contacto');
              }}
              className="w-full inline-flex items-center justify-center bg-[#ED8738] text-[#121010] hover:bg-[#F5F1EB] font-semibold text-sm px-5 py-3.5 transition-colors"
            >
              Cotizar proyecto
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
