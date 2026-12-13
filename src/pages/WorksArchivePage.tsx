import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowUpRight, ChevronDown, Search, X } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { CATEGORY_DEFINITIONS, navigateTo, projectMatchesCategory } from '../utils/router';
import { StickyWorksStack } from '../components/StickyWorksStack';
import { FaqContactSection } from '../components/FaqContactSection';

type FormatFilter = 'Todos' | 'Video' | 'Visual';
const ITEMS_PER_PAGE = 8;

/**
 * Archivo completo de trabajos (/trabajos) — Réplica 1:1 de cosmos.studio/projects (step_74_shot_1.png):
 * Cabecera centrada -> Barra con 2 dropdowns (Servicios + Formato) + Buscador por palabra clave ->
 * Stack Sticky Overlap con paginación numérica -> Páginas por especialidad -> Contacto.
 */
export const WorksArchivePage: React.FC = () => {
  const { projects, photos } = usePortfolio();
  const [selectedCat, setSelectedCat] = useState<string>('Todos');
  const [formatFilter, setFormatFilter] = useState<FormatFilter>('Todos');
  const [query, setQuery] = useState('');
  const [openDrop, setOpenDrop] = useState<'cat' | 'fmt' | null>(null);
  const [page, setPage] = useState<number>(1);
  const [showAll, setShowAll] = useState<boolean>(true);
  const filterBarRef = useRef<HTMLDivElement>(null);

  const categories = useMemo(
    () => ['Todos', 'Animación', 'Modelado 3D', 'Ilustración', 'Arte Conceptual'],
    []
  );

  useEffect(() => {
    if (!openDrop) return;
    const onDocClick = (e: MouseEvent) => {
      if (filterBarRef.current && !filterBarRef.current.contains(e.target as Node)) {
        setOpenDrop(null);
      }
    };
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenDrop(null);
    };
    document.addEventListener('mousedown', onDocClick);
    window.addEventListener('keydown', onEsc);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      window.removeEventListener('keydown', onEsc);
    };
  }, [openDrop]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      if (selectedCat !== 'Todos' && p.category !== selectedCat) return false;
      if (formatFilter === 'Video' && !p.videoUrl) return false;
      if (formatFilter === 'Visual' && Boolean(p.videoUrl)) return false;
      if (q) {
        const hay = `${p.title} ${p.category} ${p.description || ''} ${(p.tags || []).join(' ')} ${p.year}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [projects, selectedCat, formatFilter, query]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE));
  const currentPage = Math.min(page, totalPages);

  const visibleProjects = useMemo(() => {
    if (showAll) return filtered;
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return filtered.slice(start, start + ITEMS_PER_PAGE);
  }, [filtered, showAll, currentPage]);

  const hasActiveFilter = selectedCat !== 'Todos' || formatFilter !== 'Todos' || query.trim() !== '';

  return (
    <div className="bg-[#292626] text-[#F5F1EB]">
      <section className="pt-8 sm:pt-12 pb-16 sm:pb-24 px-3 sm:px-5">
        <div className="max-w-[1440px] mx-auto space-y-10 sm:space-y-12">
          {/* Breadcrumb */}
          <div className="max-w-[1160px] mx-auto flex items-center justify-between text-xs text-[#F5F1EB]/60">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('/');
              }}
              className="inline-flex items-center gap-1.5 hover:text-[#ED8738] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Volver al inicio</span>
            </a>
            <span className="tabular">
              {filtered.length} de {projects.length} proyectos
            </span>
          </div>

          {/* Cabecera centrada exacta a cosmos.studio/projects */}
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#F5F1EB]/55 block">
              NUESTRAS OBRAS
            </span>
            <h1 className="font-display font-medium text-4xl sm:text-6xl lg:text-[68px] text-[#F5F1EB] tracking-[-0.038em] leading-[1.03]">
              Trabajos seleccionados
            </h1>
            <p className="text-sm sm:text-base text-[#F5F1EB]/70 leading-relaxed max-w-2xl mx-auto">
              Catálogo completo de producción en animación 2D/3D, modelado PBR, ilustración comercial y
              arte conceptual. Filtra por servicio, formato o palabra clave.
            </p>
          </div>

          {/* Barra Cosmos 1:1: 2 Dropdowns a la izquierda + Buscador a la derecha (step_74_shot_1.png) */}
          <div
            ref={filterBarRef}
            className="max-w-[1040px] mx-auto flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3 relative z-30"
          >
            <div className="flex flex-wrap items-center gap-3">
              {/* Dropdown 1: Servicios / Categoría */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setOpenDrop((d) => (d === 'cat' ? null : 'cat'))}
                  aria-expanded={openDrop === 'cat'}
                  className={`min-w-[180px] px-4 py-3 rounded-xl bg-[#121010] border text-sm font-medium flex items-center justify-between gap-4 transition-colors cursor-pointer ${
                    openDrop === 'cat' || selectedCat !== 'Todos'
                      ? 'border-[#ED8738] text-[#F5F1EB]'
                      : 'border-[#F5F1EB]/14 text-[#F5F1EB]/85 hover:border-[#F5F1EB]/35'
                  }`}
                >
                  <span>{selectedCat === 'Todos' ? 'Servicios' : selectedCat}</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      openDrop === 'cat' ? 'rotate-180 text-[#ED8738]' : 'text-[#F5F1EB]/55'
                    }`}
                  />
                </button>

                {openDrop === 'cat' && (
                  <div className="absolute left-0 top-[calc(100%+8px)] w-[240px] rounded-xl bg-[#121010] border border-[#F5F1EB]/16 overflow-hidden divide-y divide-[#F5F1EB]/10 z-40">
                    {categories.map((cat) => {
                      const count =
                        cat === 'Todos'
                          ? projects.length
                          : projects.filter((p) => p.category === cat).length;
                      return (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => {
                            setSelectedCat(cat);
                            setPage(1);
                            setOpenDrop(null);
                          }}
                          className={`w-full px-4 py-3 text-left text-sm flex items-center justify-between transition-colors cursor-pointer ${
                            selectedCat === cat
                              ? 'bg-[#292626] text-[#ED8738] font-medium'
                              : 'text-[#F5F1EB]/85 hover:bg-[#292626]'
                          }`}
                        >
                          <span>{cat === 'Todos' ? 'Todos los servicios' : cat}</span>
                          <span className="text-xs text-[#F5F1EB]/45 tabular">{count}</span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Dropdown 2: Formato */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setOpenDrop((d) => (d === 'fmt' ? null : 'fmt'))}
                  aria-expanded={openDrop === 'fmt'}
                  className={`min-w-[165px] px-4 py-3 rounded-xl bg-[#121010] border text-sm font-medium flex items-center justify-between gap-4 transition-colors cursor-pointer ${
                    openDrop === 'fmt' || formatFilter !== 'Todos'
                      ? 'border-[#ED8738] text-[#F5F1EB]'
                      : 'border-[#F5F1EB]/14 text-[#F5F1EB]/85 hover:border-[#F5F1EB]/35'
                  }`}
                >
                  <span>{formatFilter === 'Todos' ? 'Formato' : formatFilter}</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      openDrop === 'fmt' ? 'rotate-180 text-[#ED8738]' : 'text-[#F5F1EB]/55'
                    }`}
                  />
                </button>

                {openDrop === 'fmt' && (
                  <div className="absolute left-0 top-[calc(100%+8px)] w-[210px] rounded-xl bg-[#121010] border border-[#F5F1EB]/16 overflow-hidden divide-y divide-[#F5F1EB]/10 z-40">
                    {(['Todos', 'Video', 'Visual'] as FormatFilter[]).map((fmt) => (
                      <button
                        key={fmt}
                        type="button"
                        onClick={() => {
                          setFormatFilter(fmt);
                          setPage(1);
                          setOpenDrop(null);
                        }}
                        className={`w-full px-4 py-3 text-left text-sm transition-colors cursor-pointer ${
                          formatFilter === fmt
                            ? 'bg-[#292626] text-[#ED8738] font-medium'
                            : 'text-[#F5F1EB]/85 hover:bg-[#292626]'
                        }`}
                      >
                        {fmt === 'Todos' ? 'Todos los formatos' : fmt === 'Video' ? 'Video / Motion' : 'Pieza visual / 3D'}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {hasActiveFilter && (
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCat('Todos');
                    setFormatFilter('Todos');
                    setQuery('');
                    setPage(1);
                  }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-[#121010] border border-[#F5F1EB]/14 hover:border-[#C62F38] text-xs text-[#F5F1EB]/75 hover:text-[#F5F1EB] transition-colors cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                  <span>Limpiar</span>
                </button>
              )}
            </div>

            {/* Buscador derecho exacto a Cosmos ("Search by keywords...") */}
            <div className="relative md:w-72 shrink-0">
              <Search className="w-4 h-4 text-[#F5F1EB]/45 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setPage(1);
                }}
                placeholder="Buscar por palabra clave..."
                aria-label="Buscar proyectos por palabra clave"
                className="w-full pl-10 pr-4 py-3 rounded-xl bg-[#121010] border border-[#F5F1EB]/14 focus:border-[#ED8738] text-sm text-[#F5F1EB] placeholder-[#F5F1EB]/40 transition-colors"
              />
            </div>
          </div>

          {/* Stack interactivo Sticky Overlap con las obras reales */}
          <StickyWorksStack projects={visibleProjects} />

          {/* Controles de paginación estilo Cosmos (Ver por páginas o Todo el archivo) */}
          {filtered.length > ITEMS_PER_PAGE && (
            <div className="flex flex-wrap items-center justify-center gap-2 pt-4">
              <button
                type="button"
                onClick={() => setShowAll((v) => !v)}
                className="px-4 py-2 rounded-xl bg-[#121010] border border-[#F5F1EB]/14 hover:border-[#ED8738] text-xs font-medium text-[#F5F1EB]/80 hover:text-[#ED8738] transition-colors cursor-pointer"
              >
                {showAll ? `Paginar de ${ITEMS_PER_PAGE} en ${ITEMS_PER_PAGE}` : `Mostrar las ${filtered.length} obras`}
              </button>
              {!showAll &&
                Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => {
                      setPage(n);
                      window.scrollTo({ top: 320, behavior: 'smooth' });
                    }}
                    className={`w-9 h-9 rounded-xl text-xs font-semibold tabular transition-colors cursor-pointer ${
                      n === currentPage
                        ? 'bg-[#F5F1EB] text-[#121010]'
                        : 'bg-[#121010] border border-[#F5F1EB]/12 text-[#F5F1EB]/75 hover:border-[#ED8738]'
                    }`}
                  >
                    {n}
                  </button>
                ))}
            </div>
          )}

          {/* Accesos directos a las 6 páginas independientes de especialidad */}
          <div className="max-w-5xl mx-auto pt-12 border-t border-dashed border-[#F5F1EB]/15 space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="font-display font-medium text-2xl sm:text-3xl text-[#F5F1EB]">
                Páginas dedicadas por disciplina
              </h2>
              <span className="text-xs text-[#F5F1EB]/50 tabular">
                {CATEGORY_DEFINITIONS.length} categorías
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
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
                    className="group p-5 rounded-2xl bg-[#121010] border border-[#F5F1EB]/12 hover:border-[#ED8738] text-left transition-colors flex flex-col justify-between gap-4"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="w-6 h-6 rounded-full bg-[#C62F38] text-[#F5F1EB] text-xs font-semibold inline-flex items-center justify-center tabular">
                        {cat.index}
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
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <FaqContactSection showFaq={false} />
    </div>
  );
};
