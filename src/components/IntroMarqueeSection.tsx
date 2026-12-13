import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { useScrollReveal } from '../hooks/useScrollEffects';
import { navigateTo } from '../utils/router';
import { CertificatesSection } from './CertificatesSection';

/**
 * Bloque ENFOQUE + Certificaciones.
 * Se renderiza entre el acordeón de preguntas frecuentes y el formulario de contacto.
 */
export const IntroMarqueeSection: React.FC = () => {
  const { projects } = usePortfolio();
  const introReveal = useScrollReveal(0.08);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="py-16 sm:py-24 px-3 sm:px-5 bg-paper">
      <div className="max-w-[1440px] mx-auto space-y-20 sm:space-y-24">
        <div
          ref={introReveal.ref}
          className={`reveal-block ${introReveal.visible ? 'is-visible' : ''}`}
        >
          <div className="max-w-3xl mx-auto text-center space-y-7">
            <h2 className="font-display font-medium text-3xl sm:text-5xl lg:text-[56px] leading-[1.04] tracking-[-0.036em] text-ink">
              Resuelvo piezas gráficas complejas, del concepto al render final.
            </h2>

            <div className="space-y-4 text-sm sm:text-base text-ink/75 leading-relaxed max-w-2xl mx-auto">
              <p>
                Llevo más de diez años resolviendo problemas gráficos para marcas: spots, identidades
                animadas, ilustración, empaque, modelado 3D y fotografía. Cuando una pieza necesita
                varias disciplinas a la vez, la dirijo yo de principio a fin.
              </p>
              <p>
                Mi trabajo es traducir una necesidad de comunicación en una solución que se pueda
                producir: elijo la técnica, defino el alcance y entrego archivos listos para pauta,
                impresión o web, sin depender de tres proveedores distintos.
              </p>
            </div>

            <div className="flex items-baseline justify-center gap-3 pt-1">
              <span className="font-display font-medium text-3xl sm:text-4xl text-ink tabular">
                10
              </span>
              <span className="text-sm text-ink/60">Años de Experiencia</span>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3.5 pt-1">
              <button
                type="button"
                onClick={() => scrollToSection('contacto')}
                className="inline-flex items-center justify-center rounded-xl accent-gradient text-accent-ink hover:bg-none hover:bg-chrome-ink font-semibold text-sm px-7 py-3.5 transition-colors cursor-pointer"
              >
                Cotizar proyecto
              </button>
              <a
                href="/trabajos"
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo('/trabajos');
                }}
                className="inline-flex items-center gap-1.5 px-5 py-3.5 rounded-xl bg-surface border border-line hover:border-accent text-sm font-medium text-ink/85 hover:text-accent transition-colors"
              >
                <span>Explorar archivo ({projects.length})</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Certificaciones reales del estudio */}
        <CertificatesSection />
      </div>
    </section>
  );
};
