import React from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import { useScrollReveal } from '../hooks/useScrollEffects';
import { OdometerNumber } from './CosmosPrimitives';

/**
 * Bloque #perfil: odómetros gigantes (obras / años / disciplinas) + tarjeta "Del Director".
 */
export const FounderProfileSection: React.FC = () => {
  const { projects, profile } = usePortfolio();
  const founderReveal = useScrollReveal(0.1);

  const scrollToContact = () => {
    const el = document.getElementById('contacto');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const avatarSrc = profile.avatarUrl || '/images/extracted-05.jpg';

  return (
    <section id="perfil" className="py-20 sm:py-28 px-3 sm:px-5 bg-paper">
      <div className="max-w-[1440px] mx-auto space-y-16 sm:space-y-24">
        {/* Fila de 3 odómetros gigantes estilo Cosmos (500 / 12 / 60+) */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 border-b border-dashed border-ink/15 pb-14">
          <OdometerNumber
            value={String(projects.length || 26)}
            suffix="+"
            label="Obras publicadas en portafolio comercial y 3D"
          />
          <OdometerNumber
            value="10"
            suffix="+"
            label="Años de experiencia en Motion Design y 3D"
          />
          <OdometerNumber value="05" label="Disciplinas integradas bajo una sola dirección" />
        </div>

        {/* Tarjeta "Del Director" (exacta a .dx-cta2 de Cosmos Studio) */}
        <div
          ref={founderReveal.ref}
          className={`max-w-[1220px] mx-auto rounded-[24px] sm:rounded-[30px] bg-surface border border-ink/12 p-5 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch reveal-block ${
            founderReveal.visible ? 'is-visible' : ''
          }`}
        >
          {/* Izquierda (5 cols): Retrato real de José Luis Vásquez + nameplate + redes */}
          <div className="lg:col-span-5 relative rounded-2xl overflow-hidden bg-paper border border-ink/10 min-h-[360px] sm:min-h-[460px] flex flex-col justify-end">
            <img
              src={avatarSrc}
              alt={profile.name || 'José Luis Vásquez — JOVAS Motion Designer'}
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover object-top"
            />
            <div className="relative z-10 m-4 p-4 rounded-xl bg-surface/92 border border-ink/16 flex items-end justify-between gap-3">
              <div>
                <span className="font-display font-semibold text-base text-ink block">
                  {profile.name || 'José Luis Vásquez'}
                </span>
                <span className="text-xs text-ink/60">Fundador y Director · JOVAS Motion</span>
              </div>
              <div className="flex items-center gap-1.5">
                {(profile.customSocialLinks || []).slice(0, 3).map((link) => (
                  <a
                    key={link.id}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={link.name}
                    className="w-8 h-8 rounded-lg bg-paper border border-ink/15 hover:border-accent text-[10px] font-semibold uppercase text-ink hover:text-accent inline-flex items-center justify-center transition-colors"
                  >
                    {link.name.slice(0, 2)}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Derecha (7 cols): Statement editorial + CTA único + 2 pilares */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-8 py-2">
            <div className="space-y-5">
              <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-accent block">
                DEL DIRECTOR
              </span>
              <h2 className="font-display font-medium text-3xl sm:text-5xl text-ink tracking-[-0.035em] leading-[1.06]">
                Criterio artesanal, pipeline 3D directo.
              </h2>
              <blockquote className="text-base sm:text-lg text-ink/80 leading-relaxed border-l-2 border-accent pl-5">
                “Cuando una empresa o agencia trabaja conmigo, no hay ejecutivos de cuenta traduciendo
                el brief por teléfono descompuesto. Quien conversa contigo sobre objetivos, ritmo y
                encuadre es quien modela en Blender, anima en After Effects y entrega el máster 4K.”
              </blockquote>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={scrollToContact}
                  className="inline-flex items-center justify-center rounded-xl bg-accent text-accent-ink hover:bg-chrome-ink font-semibold text-sm px-7 py-3.5 transition-colors cursor-pointer"
                >
                  Cotizar proyecto
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-dashed border-ink/15">
              <div className="space-y-1.5">
                <h3 className="font-display font-medium text-base text-ink">Ejecución 100% directa</h3>
                <p className="text-xs sm:text-sm text-ink/60 leading-relaxed">
                  Diez años de criterio comercial en El Salvador trabajando en remoto para empresas y
                  equipos creativos internacionales.
                </p>
              </div>
              <div className="space-y-1.5">
                <h3 className="font-display font-medium text-base text-ink">
                  Control visual desde el día uno
                </h3>
                <p className="text-xs sm:text-sm text-ink/60 leading-relaxed">
                  Aprobación temprana sobre styleframes, clay renders y animatics para llegar al render
                  final sin sorpresas ni retrasos.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
