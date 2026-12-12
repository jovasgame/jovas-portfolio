import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Reveal, SectionHead } from './ui/Primitives';

const REASONS = [
  {
    title: 'Producción senior, sin cadena de mando',
    body: 'Diez años ejecutando campañas reales. Lo que apruebas es lo que se produce: no hay juniors reinterpretando el brief.'
  },
  {
    title: 'Un solo proveedor para 2D, 3D e ilustración',
    body: 'Menos reuniones, menos traspasos y un sistema visual consistente entre todas las piezas de la campaña.'
  },
  {
    title: 'Archivos ordenados y listos para emisión',
    body: 'Masters 4K, versiones verticales, canal alfa y proyectos editables con nombres claros. Tu equipo puede continuar sin mí.'
  },
  {
    title: 'Fechas claras y comunicación directa',
    body: 'Hitos por etapa, respuesta en menos de 24 horas hábiles y disponibilidad confirmada antes de arrancar.'
  }
];

const TOOLS = ['After Effects', 'Blender', 'Cinema 4D', 'Photoshop', 'Illustrator', 'DaVinci Resolve'];

export const WhySection: React.FC = () => {
  return (
    <section id="porque" className="section bg-[var(--ink)]">
      <div className="wrap">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <SectionHead
              align="left"
              eyebrow="Por qué JOVAS"
              title="Estudio pequeño, estándar de agencia grande"
              intro="Trabajar con un estudio independiente significa criterio senior, menos fricción y un único responsable de principio a fin."
            />

            <Reveal delay={140} className="mt-8 rounded-[18px] border border-[color:var(--line)] bg-[var(--ink-1)] p-5">
              <span className="font-mono text-[8.5px] uppercase tracking-[0.16em] text-[var(--muted)]">
                Herramientas de producción
              </span>
              <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2">
                {TOOLS.map((tool) => (
                  <span key={tool} className="text-[12.5px] text-[rgba(233,230,223,0.78)]">
                    {tool}
                  </span>
                ))}
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-[color:var(--line)] pt-3">
                <span className="font-mono text-[8.5px] uppercase tracking-[0.14em] text-[var(--muted)]">
                  Pipeline 2D + 3D
                </span>
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--brand)]" />
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <div className="border-t border-[color:var(--line)]">
              {REASONS.map((reason, index) => (
                <Reveal key={reason.title} delay={index * 70}>
                  <div className="group flex gap-5 border-b border-[color:var(--line)] py-6 sm:gap-7 sm:py-7">
                    <span className="pt-1 font-mono text-[10px] tracking-[0.1em] text-[var(--muted)]">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <div className="min-w-0">
                      <h3 className="display text-[clamp(1.15rem,1.9vw,1.5rem)] leading-tight text-[var(--paper)] transition-colors duration-300 group-hover:text-[var(--brand)]">
                        {reason.title}
                      </h3>
                      <p className="mt-2 max-w-[56ch] text-[13.5px] leading-relaxed text-[var(--muted)]">
                        {reason.body}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={200} className="mt-7 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => document.getElementById('trabajos')?.scrollIntoView({ behavior: 'smooth' })}
                className="link-line text-[13px]"
              >
                Revisar el portafolio completo
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
              <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-[var(--muted)]">
                Casos reales, no mockups
              </span>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};
