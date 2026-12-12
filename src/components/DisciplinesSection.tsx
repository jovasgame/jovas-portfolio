import React, { useRef } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { CATEGORY_DEFINITIONS, CategorySlug, navigateTo } from '../utils/router';
import { SectionHead } from './ui/Primitives';

const VISUALS: Record<string, { image?: string; note: string }> = {
  animacion: { image: '/images/extracted-03.jpg', note: 'Spots · Intros · 2D/3D' },
  'modelado-3d': { image: '/images/extracted-02.jpg', note: 'Producto · Props · Escenarios' },
  ilustracion: { image: '/images/extracted-04.jpg', note: 'Vector · Key art · Personajes' },
  'arte-conceptual': { image: '/images/extracted-01.jpg', note: 'Styleframes · Lookdev' },
  fotografia: { image: '/images/extracted-11.jpg', note: 'Luz natural · Textura' },
  'modelos-3d': { note: 'GLB · WebGL · Inspección 360°' }
};

const WireGlobe: React.FC = () => (
  <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_50%_45%,rgba(139,123,255,0.22),transparent_62%)]">
    <svg viewBox="0 0 240 240" className="h-[68%] w-auto text-[rgba(233,230,223,0.5)]" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="0.7">
        <circle cx="120" cy="120" r="66" />
        <ellipse cx="120" cy="120" rx="20" ry="66" />
        <ellipse cx="120" cy="120" rx="42" ry="66" opacity="0.65" />
        <ellipse cx="120" cy="120" rx="66" ry="22" opacity="0.8" />
        <ellipse cx="120" cy="120" rx="66" ry="46" opacity="0.45" />
        <path d="M54 120h132M120 54v132" opacity="0.35" />
      </g>
      <circle cx="120" cy="54" r="3.4" fill="#ED8738" />
      <circle cx="186" cy="120" r="2.2" fill="#E9E6DF" />
    </svg>
    <span className="absolute bottom-4 left-4 font-mono text-[9px] uppercase tracking-[0.18em] text-[var(--muted)]">
      Viewport / real time
    </span>
  </div>
);

export const DisciplinesSection: React.FC = () => {
  const { projects, photos } = usePortfolio();
  const scrollerRef = useRef<HTMLDivElement>(null);

  const countFor = (slug: CategorySlug) => {
    if (slug === 'fotografia') return photos.length;
    if (slug === 'modelos-3d') return 3;
    const meta = CATEGORY_DEFINITIONS.find((category) => category.slug === slug);
    return projects.filter((project) => project.category === meta?.projectCategory).length;
  };

  const scrollBy = (direction: 1 | -1) => {
    const el = scrollerRef.current;
    if (!el) return;
    el.scrollBy({ left: direction * Math.min(el.clientWidth * 0.8, 460), behavior: 'smooth' });
  };

  return (
    <section id="disciplinas" className="section relative overflow-hidden bg-[var(--ink)]">
      <div className="wrap">
        <SectionHead
          eyebrow="Lo que produzco"
          title="Seis disciplinas, un mismo estándar de ejecución"
          intro="Cada proyecto se resuelve desde la dirección visual hasta el master final. Sin intermediarios, sin maquetas genéricas."
        />

        <div className="relative mt-12 sm:mt-16">
          <div
            ref={scrollerRef}
            className="no-scrollbar snap-x snap-mandatory -mx-5 flex gap-4 overflow-x-auto px-5 pb-2 sm:-mx-8 sm:gap-6 sm:px-8"
          >
            {CATEGORY_DEFINITIONS.map((category, index) => {
              const visual = VISUALS[category.slug] || { note: category.deliverableSummary };
              const count = countFor(category.slug);

              return (
                <article
                  key={category.slug}
                  className="group card card-lift relative snap-center shrink-0 basis-[84%] overflow-hidden sm:basis-[430px]"
                  style={{ scrollSnapAlign: 'center' }}
                >
                  <a
                    href={`/categoria/${category.slug}`}
                    onClick={(event) => {
                      event.preventDefault();
                      navigateTo(`/categoria/${category.slug}`);
                    }}
                    aria-label={`Ver disciplina: ${category.title}`}
                    className="absolute inset-0 z-20"
                  />

                  <div className="flex h-full w-full flex-col overflow-hidden text-left">
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[var(--ink-2)]">
                      {visual.image ? (
                        <div className="media-zoom h-full w-full">
                          <img
                            src={visual.image}
                            alt={category.title}
                            loading={index < 2 ? 'eager' : 'lazy'}
                            decoding="async"
                            className="h-full w-full object-cover opacity-90"
                          />
                        </div>
                      ) : (
                        <WireGlobe />
                      )}

                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[rgba(15,16,17,0.55)] via-transparent to-transparent" />

                      <span className="absolute left-4 top-4 inline-flex h-7 min-w-7 items-center justify-center rounded-full border border-[rgba(233,230,223,0.25)] bg-[rgba(15,16,17,0.55)] px-2 font-mono text-[9.5px] tracking-[0.12em] text-[var(--paper)] backdrop-blur">
                        {String(index + 1).padStart(2, '0')}
                      </span>

                      <span className="absolute bottom-4 left-4 font-mono text-[9px] uppercase tracking-[0.16em] text-[rgba(233,230,223,0.78)]">
                        {visual.note}
                      </span>

                      <span className="absolute bottom-4 right-4 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[rgba(15,16,17,0.5)] text-[var(--paper)] backdrop-blur transition-all duration-500 group-hover:bg-[var(--brand)] group-hover:text-[#0f1011]">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col gap-3 p-5 sm:p-6">
                      <span className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-[var(--muted)]">
                        {category.shortLabel}
                        {count > 0 ? ` · ${count} piezas` : ' · Próximamente'}
                      </span>
                      <h3 className="display-3 text-[var(--paper)]">{category.title}</h3>
                      <p className="text-[13.5px] leading-relaxed text-[var(--muted)]">
                        {category.description}
                      </p>

                      <span className="mt-auto flex items-center justify-between gap-3 border-t border-[color:var(--line)] pt-3">
                        <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-[var(--muted)]">
                          {category.turnaround}
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-[12px] text-[var(--paper)] transition-colors group-hover:text-[var(--brand)]">
                          Ver disciplina
                          <ArrowRight className="h-3.5 w-3.5" />
                        </span>
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mt-6 flex items-center justify-between gap-4">
            <span className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-[var(--muted)]">
              Desliza para explorar las seis áreas
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollBy(-1)}
                aria-label="Disciplina anterior"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[color:var(--line)] text-[var(--paper)] transition-colors duration-300 hover:border-[rgba(233,230,223,0.32)] hover:bg-[rgba(233,230,223,0.05)]"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollBy(1)}
                aria-label="Siguiente disciplina"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[color:var(--line)] text-[var(--paper)] transition-colors duration-300 hover:border-[rgba(233,230,223,0.32)] hover:bg-[rgba(233,230,223,0.05)]"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
