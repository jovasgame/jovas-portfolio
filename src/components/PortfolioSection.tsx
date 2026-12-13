import React, { useMemo } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { useScrollReveal } from '../hooks/useScrollEffects';
import { CATEGORY_DEFINITIONS, navigateTo, projectMatchesCategory } from '../utils/router';
import { StickyWorksStack } from './StickyWorksStack';

export const PortfolioSection: React.FC = () => {
  const { projects, photos } = usePortfolio();
  const headerReveal = useScrollReveal(0.1);

  const featuredProjects = useMemo(() => {
    // Solo los proyectos visibles en el inicio (controlado desde el panel)
    const visible = projects.filter((p) => p.showInHome !== false);
    const starred = visible.filter((p) => p.featured);
    const ordered = starred.length >= 4 ? [...starred, ...visible.filter((p) => !p.featured)] : visible;
    return ordered.slice(0, 6);
  }, [projects]);

  return (
    <section id="proyectos" className="py-16 sm:py-24 px-3 sm:px-5 bg-transparent">
      <div className="max-w-[1440px] mx-auto space-y-12 sm:space-y-16">
        {/* Cabecera centrada exacta a .works_head de Cosmos Studio */}
        <div
          ref={headerReveal.ref}
          className={`text-center max-w-3xl mx-auto space-y-5 reveal-block ${
            headerReveal.visible ? 'is-visible' : ''
          }`}
        >
          <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-ink/55 block">
            OBRAS
          </span>
          <h2 className="font-display font-medium text-4xl sm:text-6xl text-ink tracking-[-0.038em]">
            Trabajos seleccionados
          </h2>

          {/* Accesos rápidos a páginas independientes de categoría */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-3">
            <a
              href="/trabajos"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('/trabajos');
              }}
              className="px-4 py-2 rounded-full bg-ink text-paper hover:bg-accent hover:text-accent-ink text-xs font-semibold transition-colors tabular"
            >
              Todas ({projects.length})
            </a>
            {CATEGORY_DEFINITIONS.map((cat) => {
              const count =
                cat.slug === 'fotografia'
                  ? photos.length
                  : projects.filter((p) => projectMatchesCategory(cat, p.category)).length;
              return (
                <a
                  key={cat.slug}
                  href={`/categoria/${cat.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo(`/categoria/${cat.slug}`);
                  }}
                  className="px-3.5 py-2 rounded-full bg-surface border border-line hover:border-accent text-xs font-medium text-ink/80 hover:text-accent transition-colors tabular"
                >
                  {cat.shortLabel} ({count})
                </a>
              );
            })}
          </div>
        </div>

        {/* Stack interactivo con Sticky Card Overlap + Parallax */}
        <StickyWorksStack projects={featuredProjects} />

        {/* Botón centrado "Ver todos los trabajos" exacto a Cosmos ("View All Works") */}
        <div className="flex flex-wrap items-center justify-center gap-4 pt-6">
          <a
            href="/trabajos"
            onClick={(e) => {
              e.preventDefault();
              navigateTo('/trabajos');
            }}
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-ink text-paper hover:bg-accent hover:text-accent-ink font-semibold text-sm transition-colors"
          >
            <span>Ver todos los trabajos ({projects.length})</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
};
