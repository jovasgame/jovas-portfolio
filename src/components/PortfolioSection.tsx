import React, { useMemo } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { useScrollReveal } from '../hooks/useScrollEffects';
import { CATEGORY_DEFINITIONS, navigateTo } from '../utils/router';
import { StickyWorksStack } from './StickyWorksStack';

export const PortfolioSection: React.FC = () => {
  const { projects, photos } = usePortfolio();
  const headerReveal = useScrollReveal(0.1);

  const featuredProjects = useMemo(() => {
    const starred = projects.filter((p) => p.featured);
    const ordered = starred.length >= 4 ? [...starred, ...projects.filter((p) => !p.featured)] : projects;
    return ordered.slice(0, 6);
  }, [projects]);

  return (
    <section id="proyectos" className="py-16 sm:py-24 px-3 sm:px-5 bg-[#292626]">
      <div className="max-w-[1440px] mx-auto space-y-12 sm:space-y-16">
        {/* Cabecera centrada exacta a .works_head de Cosmos Studio */}
        <div
          ref={headerReveal.ref}
          className={`text-center max-w-3xl mx-auto space-y-5 reveal-block ${
            headerReveal.visible ? 'is-visible' : ''
          }`}
        >
          <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#F5F1EB]/55 block">
            OBRAS
          </span>
          <h2 className="font-display font-medium text-4xl sm:text-6xl text-[#F5F1EB] tracking-[-0.038em]">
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
              className="px-4 py-2 rounded-full bg-[#F5F1EB] text-[#121010] hover:bg-[#ED8738] text-xs font-semibold transition-colors tabular"
            >
              Todas ({projects.length})
            </a>
            {CATEGORY_DEFINITIONS.map((cat) => {
              const count =
                cat.slug === 'fotografia'
                  ? photos.length
                  : cat.slug === 'modelos-3d'
                  ? 3
                  : projects.filter((p) => p.category === cat.projectCategory).length;
              return (
                <a
                  key={cat.slug}
                  href={`/categoria/${cat.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo(`/categoria/${cat.slug}`);
                  }}
                  className="px-3.5 py-2 rounded-full bg-[#121010] border border-[#F5F1EB]/12 hover:border-[#ED8738] text-xs font-medium text-[#F5F1EB]/80 hover:text-[#ED8738] transition-colors tabular"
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
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#F5F1EB] text-[#121010] hover:bg-[#ED8738] font-semibold text-sm transition-colors"
          >
            <span>Ver todos los trabajos ({projects.length})</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
          <a
            href="/categoria/modelos-3d"
            onClick={(e) => {
              e.preventDefault();
              navigateTo('/categoria/modelos-3d');
            }}
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#121010] border border-[#F5F1EB]/16 hover:border-[#ED8738] text-sm font-medium text-[#F5F1EB] hover:text-[#ED8738] transition-colors"
          >
            <span>Abrir visor 3D interactivo (3 GLB)</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
};
