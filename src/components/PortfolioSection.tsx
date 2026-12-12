import React, { useMemo } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { CATEGORY_DEFINITIONS, CategorySlug, navigateTo } from '../utils/router';
import { useScrollReveal } from '../hooks/useScrollEffects';
import { StickyWorksStack } from './StickyWorksStack';

export const PortfolioSection: React.FC = () => {
  const { projects, photos } = usePortfolio();
  const { ref: headerRef, visible: headerVisible } = useScrollReveal<HTMLDivElement>();

  // 6 proyectos destacados balanceados (incluyendo Motion, 3D, Arte Conceptual e Ilustración)
  const featuredStack = useMemo(() => {
    const starred = projects.filter((p) => p.featured);
    const rest = projects.filter((p) => !p.featured);
    return [...starred, ...rest].slice(0, 6);
  }, [projects]);

  const getCount = (slug: CategorySlug): number => {
    if (slug === 'fotografia') return photos.length;
    if (slug === 'modelos-3d') return 3;
    const meta = CATEGORY_DEFINITIONS.find((c) => c.slug === slug);
    if (!meta?.projectCategory) return 0;
    return projects.filter((p) => p.category === meta.projectCategory).length;
  };

  return (
    <section id="proyectos" className="bg-[#292626] text-[#F5F1EB] py-14 sm:py-24 px-3 sm:px-5">
      <div className="max-w-[1440px] mx-auto space-y-10 sm:space-y-14">
        {/* Encabezado con scroll-reveal */}
        <div
          ref={headerRef}
          className={`reveal-block ${headerVisible ? 'is-visible' : ''} text-center max-w-2xl mx-auto space-y-3`}
        >
          <span className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-[#F5F1EB]/60">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C62F38]" aria-hidden="true" />
            <span>Nuestro trabajo</span>
          </span>
          <h2 className="font-display font-semibold text-3xl sm:text-5xl text-[#F5F1EB] tracking-tight">
            Proyectos seleccionados
          </h2>
          <p className="text-sm sm:text-base text-[#F5F1EB]/65">
            Desliza para recorrer las obras principales o entra directamente a cada categoría con su página dedicada.
          </p>
        </div>

        {/* Barra de acceso directo a las páginas independientes de cada categoría */}
        <div className="flex justify-start sm:justify-center overflow-x-auto no-scrollbar pb-1">
          <div className="inline-flex items-center gap-1.5 p-1.5 rounded-2xl bg-[#121010] border border-[#F5F1EB]/12 min-w-max">
            <button
              type="button"
              onClick={() => navigateTo('/trabajos')}
              className="px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-[#F5F1EB] text-[#121010] hover:bg-[#ED8738] transition-colors cursor-pointer whitespace-nowrap tabular"
            >
              Todos ({projects.length})
            </button>
            {CATEGORY_DEFINITIONS.map((cat) => (
              <button
                key={cat.slug}
                type="button"
                onClick={() => navigateTo(`/categoria/${cat.slug}`)}
                className="group px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium text-[#F5F1EB]/75 hover:text-[#F5F1EB] hover:bg-[#292626] transition-colors cursor-pointer whitespace-nowrap tabular inline-flex items-center gap-1"
              >
                <span>{cat.shortLabel}</span>
                <span className="text-[11px] text-[#F5F1EB]/45">({getCount(cat.slug)})</span>
                <ArrowUpRight className="w-3 h-3 text-[#ED8738] opacity-0 group-hover:opacity-100 transition-opacity" />
              </button>
            ))}
          </div>
        </div>

        {/* Stack de tarjetas apiladas con Sticky Overlap + Parallax 60fps */}
        <StickyWorksStack projects={featuredStack} />

        {/* Cierre de sección -> Página completa de Archivo /trabajos */}
        <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => navigateTo('/trabajos')}
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#F5F1EB] text-[#121010] hover:bg-[#ED8738] text-sm font-semibold transition-colors cursor-pointer tabular"
          >
            <span>Explorar todos los trabajos ({projects.length})</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => navigateTo('/categoria/modelos-3d')}
            className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-[#121010] border border-[#F5F1EB]/16 hover:border-[#ED8738] text-sm font-medium text-[#F5F1EB]/85 hover:text-[#ED8738] transition-colors cursor-pointer"
          >
            <span>Abrir visor 3D interactivo</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
