import React, { useMemo, useState } from 'react';
import { ArrowLeft, ArrowUpRight, Search } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { ProjectCategory } from '../types';
import { CATEGORY_DEFINITIONS, navigateTo } from '../utils/router';
import { StickyWorksStack } from '../components/StickyWorksStack';
import { FaqContactSection } from '../components/FaqContactSection';

type FilterCat = 'Todos' | ProjectCategory;
type FormatFilter = 'Todos' | 'Video' | 'Visual';

export const WorksArchivePage: React.FC = () => {
  const { projects, photos } = usePortfolio();
  const [selectedCat, setSelectedCat] = useState<FilterCat>('Todos');
  const [formatFilter, setFormatFilter] = useState<FormatFilter>('Todos');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      if (selectedCat !== 'Todos' && p.category !== selectedCat) return false;
      if (formatFilter === 'Video' && !p.videoUrl) return false;
      if (formatFilter === 'Visual' && Boolean(p.videoUrl)) return false;
      if (q) {
        const hay = `${p.title} ${p.category} ${p.year} ${p.description || ''} ${(p.tags || []).join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [projects, selectedCat, formatFilter, query]);

  const categories: FilterCat[] = ['Todos', 'Animación', 'Modelado 3D', 'Ilustración', 'Arte Conceptual'];

  return (
    <div className="bg-[#292626] text-[#F5F1EB]">
      <section className="pt-8 sm:pt-12 pb-16 sm:pb-24 px-3 sm:px-5">
        <div className="max-w-[1440px] mx-auto space-y-10 sm:space-y-12">
          {/* Breadcrumb */}
          <div className="max-w-5xl mx-auto flex items-center justify-between gap-4 text-xs text-[#F5F1EB]/60">
            <button
              type="button"
              onClick={() => navigateTo('/')}
              className="inline-flex items-center gap-1.5 hover:text-[#ED8738] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Volver al inicio</span>
            </button>
            <span className="tabular">{filtered.length} de {projects.length} proyectos</span>
          </div>

          {/* Hero centrado estilo cosmos.studio/projects */}
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <span className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-[#F5F1EB]/55">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C62F38]" aria-hidden="true" />
              <span>Archivo completo</span>
            </span>
            <h1 className="font-display font-semibold text-4xl sm:text-5xl lg:text-6xl text-[#F5F1EB] tracking-tight leading-[1.06]">
              Todos los trabajos
            </h1>
            <p className="text-sm sm:text-base text-[#F5F1EB]/70 leading-relaxed max-w-xl mx-auto">
              Explora el catálogo completo de producción en animación, 3D, ilustración y arte conceptual. Filtra por disciplina, formato o palabra clave.
            </p>
          </div>

          {/* Barra Cosmos de filtros + buscador por palabra clave */}
          <div className="max-w-[1160px] mx-auto rounded-2xl bg-[#121010] border border-[#F5F1EB]/12 p-3 sm:p-4 flex flex-col xl:flex-row items-stretch xl:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5">
              {categories.map((cat) => {
                const active = selectedCat === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCat(cat)}
                    className={`px-3 py-2 rounded-xl text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#F5F1EB] text-[#121010] font-semibold'
                        : 'bg-[#292626] text-[#F5F1EB]/75 hover:text-[#F5F1EB]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}

              <div className="hidden sm:block h-5 w-px bg-[#F5F1EB]/15 mx-1" aria-hidden="true" />

              {(['Todos', 'Video', 'Visual'] as FormatFilter[]).map((fmt) => {
                const active = formatFilter === fmt;
                return (
                  <button
                    key={fmt}
                    type="button"
                    onClick={() => setFormatFilter(fmt)}
                    className={`px-2.5 py-2 rounded-xl text-xs font-medium whitespace-nowrap border transition-colors cursor-pointer ${
                      active
                        ? 'border-[#ED8738] text-[#ED8738] bg-[#292626]'
                        : 'border-[#F5F1EB]/10 text-[#F5F1EB]/60 hover:text-[#F5F1EB]'
                    }`}
                  >
                    {fmt === 'Todos' ? 'Todo formato' : fmt}
                  </button>
                );
              })}
            </div>

            <div className="relative xl:w-64 shrink-0">
              <Search className="w-4 h-4 text-[#F5F1EB]/45 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar por palabra clave..."
                aria-label="Buscar proyectos"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#292626] border border-[#F5F1EB]/12 focus:border-[#ED8738] text-sm text-[#F5F1EB] placeholder-[#F5F1EB]/40 transition-colors"
              />
            </div>
          </div>

          {/* Stack interactivo con Sticky Overlap + Scroll Parallax */}
          <StickyWorksStack projects={filtered} />

          {/* Accesos directos a páginas independientes de categorías + Fotografía y 3D */}
          <div className="max-w-5xl mx-auto pt-8 border-t border-dashed border-[#F5F1EB]/15 space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="font-display font-semibold text-xl sm:text-2xl text-[#F5F1EB]">
                Páginas por especialidad
              </h2>
              <span className="text-xs text-[#F5F1EB]/50 tabular">6 categorías</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {CATEGORY_DEFINITIONS.map((cat, idx) => {
                const count =
                  cat.slug === 'fotografia'
                    ? photos.length
                    : cat.slug === 'modelos-3d'
                    ? 3
                    : projects.filter((p) => p.category === cat.projectCategory).length;
                return (
                  <button
                    key={cat.slug}
                    type="button"
                    onClick={() => navigateTo(`/categoria/${cat.slug}`)}
                    className="group p-5 rounded-2xl bg-[#121010] border border-[#F5F1EB]/12 hover:border-[#ED8738] text-left transition-colors cursor-pointer flex flex-col justify-between gap-4"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="w-6 h-6 rounded-full bg-[#C62F38] text-[#F5F1EB] text-xs font-semibold inline-flex items-center justify-center tabular">
                        {idx + 1}
                      </span>
                      <ArrowUpRight className="w-4 h-4 text-[#F5F1EB]/50 group-hover:text-[#ED8738] transition-colors" />
                    </div>
                    <div>
                      <span className="font-display font-medium text-base text-[#F5F1EB] group-hover:text-[#ED8738] block transition-colors">
                        {cat.title}
                      </span>
                      <span className="text-xs text-[#F5F1EB]/55 tabular mt-1 block">
                        {count} piezas · {cat.turnaround}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <FaqContactSection />
    </div>
  );
};
