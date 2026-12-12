import React, { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowUpRight, Maximize2, Search, X } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { ProjectCategory } from '../types';
import { CATEGORY_DEFINITIONS, navigateTo } from '../utils/router';
import { FaqContactSection } from '../components/FaqContactSection';
import { WorkLightbox } from '../components/WorkLightbox';
import { ProjectPoster } from '../components/ui/Poster';
import { Reveal, SplitWords } from '../components/ui/Primitives';

type FilterCat = 'Todos' | ProjectCategory;
type FormatFilter = 'Todo' | 'Video' | 'Estático';

export const WorksArchivePage: React.FC = () => {
  const { projects } = usePortfolio();
  const [category, setCategory] = useState<FilterCat>('Todos');
  const [format, setFormat] = useState<FormatFilter>('Todo');
  const [query, setQuery] = useState('');
  const [lightbox, setLightbox] = useState<number | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const filtered = useMemo(() => {
    const text = query.trim().toLowerCase();
    return projects.filter((project) => {
      if (category !== 'Todos' && project.category !== category) return false;
      if (format === 'Video' && !project.videoUrl) return false;
      if (format === 'Estático' && project.videoUrl) return false;
      if (text) {
        const haystack = `${project.title} ${project.category} ${project.year} ${
          project.description || ''
        } ${(project.tags || []).join(' ')}`.toLowerCase();
        if (!haystack.includes(text)) return false;
      }
      return true;
    });
  }, [projects, category, format, query]);

  const categories: FilterCat[] = ['Todos', 'Animación', 'Modelado 3D', 'Ilustración', 'Arte Conceptual'];
  const uniqueClients = new Set(projects.map((project) => project.category)).size;

  return (
    <div className="bg-[var(--ink)] text-[var(--paper)]">
      <section className="pb-16 pt-28 sm:pb-20 sm:pt-36">
        <div className="wrap">
          <button
            type="button"
            onClick={() => navigateTo('/')}
            className="inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.16em] text-[var(--muted)] transition-colors hover:text-[var(--paper)]"
          >
            <ArrowLeft className="h-3 w-3" />
            Volver al inicio
          </button>

          <div className="mt-10 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <Reveal>
                <span className="eyebrow">
                  <span className="dot" />
                  Archivo de producción
                </span>
              </Reveal>
              <SplitWords
                as="h1"
                text="Todas las obras, sin recortes"
                className="display display-1 mt-5 max-w-[15ch] text-[var(--paper)]"
                stagger={30}
              />
            </div>

            <Reveal delay={140} className="flex shrink-0 items-end gap-8">
              <div>
                <span className="font-mono text-[8.5px] uppercase tracking-[0.16em] text-[var(--muted)]">
                  Proyectos
                </span>
                <p className="display text-[2.4rem] leading-none text-[var(--paper)]">
                  {String(projects.length).padStart(2, '0')}
                </p>
              </div>
              <div>
                <span className="font-mono text-[8.5px] uppercase tracking-[0.16em] text-[var(--muted)]">
                  Disciplinas
                </span>
                <p className="display text-[2.4rem] leading-none text-[var(--paper)]">
                  {String(uniqueClients).padStart(2, '0')}
                </p>
              </div>
            </Reveal>
          </div>

          <Reveal delay={160}>
            <p className="lead mt-6 max-w-xl">
              Haz clic en cualquier pieza para verla a pantalla completa. Cada trabajo abre su caso
              completo con especificaciones y versiones.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Filtros pegajosos */}
      <div className="sticky top-[68px] z-30 border-y border-[color:var(--line)] bg-[rgba(15,16,17,0.86)] backdrop-blur-xl lg:top-[76px]">
        <div className="wrap flex flex-col gap-3 py-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-1.5">
            {categories.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setCategory(item)}
                className={`rounded-full px-3.5 py-2 font-mono text-[9px] uppercase tracking-[0.1em] transition-colors duration-300 ${
                  category === item
                    ? 'bg-[var(--paper)] text-[#0f1011]'
                    : 'border border-[color:var(--line)] text-[var(--muted)] hover:text-[var(--paper)]'
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1 rounded-full border border-[color:var(--line)] p-1">
              {(['Todo', 'Video', 'Estático'] as FormatFilter[]).map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setFormat(item)}
                  className={`rounded-full px-3 py-1.5 font-mono text-[8.5px] uppercase tracking-[0.1em] transition-colors ${
                    format === item ? 'bg-[rgba(233,230,223,0.12)] text-[var(--paper)]' : 'text-[var(--muted)]'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>

            <div className="relative">
              <Search className="pointer-events-none absolute left-0 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--muted)]" />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Buscar pieza, tag o año"
                aria-label="Buscar proyectos"
                className="w-[190px] border-b border-[color:var(--line)] bg-transparent py-2 pl-6 text-[12px] text-[var(--paper)] outline-none transition-colors placeholder:text-[var(--muted)] focus:border-[var(--brand)] sm:w-[230px]"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Limpiar búsqueda"
                  className="absolute right-0 top-1/2 -translate-y-1/2 text-[var(--muted)]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      <section className="pb-20 pt-10 sm:pb-24">
        <div className="wrap">
          <div className="mb-6 flex items-center justify-between">
            <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-[var(--muted)]">
              {String(filtered.length).padStart(2, '0')} de {String(projects.length).padStart(2, '0')} piezas
            </span>
            <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-[var(--muted)]">
              {category} · {format}
            </span>
          </div>

          {filtered.length === 0 ? (
            <div className="flex flex-col items-center gap-4 rounded-[18px] border border-[color:var(--line)] bg-[var(--ink-1)] px-6 py-16 text-center">
              <p className="text-[15px] text-[var(--paper)]">No hay piezas con esos filtros.</p>
              <button
                type="button"
                onClick={() => {
                  setCategory('Todos');
                  setFormat('Todo');
                  setQuery('');
                }}
                className="link-line text-[12.5px]"
              >
                Limpiar filtros
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-x-5 gap-y-10 sm:grid-cols-2 lg:gap-x-6 lg:gap-y-12">
              {filtered.map((project, index) => (
                <Reveal key={project.id} delay={(index % 2) * 80}>
                  <article className="group">
                    <button
                      type="button"
                      onClick={() => setLightbox(index)}
                      data-cursor-label="Ampliar"
                      aria-label={`Ver ${project.title} en grande`}
                      className="media-zoom relative block aspect-[16/11] w-full overflow-hidden rounded-[16px] border border-[color:var(--line)] bg-[var(--ink-2)]"
                    >
                      <ProjectPoster
                        project={project}
                        loading={index < 4 ? 'eager' : 'lazy'}
                        className="h-full w-full object-cover"
                      />
                      <span className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(15,16,17,0.1),transparent_40%,transparent_65%,rgba(15,16,17,0.55))]" />

                      <span className="absolute left-4 top-4 rounded-full bg-[rgba(15,16,17,0.6)] px-2.5 py-1 font-mono text-[8.5px] uppercase tracking-[0.12em] text-[var(--paper)] backdrop-blur">
                        {String(index + 1).padStart(2, '0')}
                      </span>

                      <span className="absolute bottom-4 right-4 inline-flex h-9 w-9 translate-y-1 items-center justify-center rounded-full bg-[rgba(15,16,17,0.55)] text-[var(--paper)] opacity-0 backdrop-blur transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                        <Maximize2 className="h-3.5 w-3.5" />
                      </span>

                      <span className="absolute bottom-4 left-4 font-mono text-[8.5px] uppercase tracking-[0.14em] text-[rgba(233,230,223,0.8)]">
                        {(project.tags || []).slice(0, 2).join(' · ')}
                      </span>
                    </button>

                    <div className="mt-4 flex items-start justify-between gap-4">
                      <div className="min-w-0">
                        <h2 className="display text-[clamp(1.05rem,1.5vw,1.25rem)] leading-snug text-[var(--paper)]">
                          <button
                            type="button"
                            onClick={() => navigateTo(`/proyecto/${encodeURIComponent(project.id)}`)}
                            className="text-left transition-colors hover:text-[var(--brand)]"
                          >
                            {project.title.trim()}
                          </button>
                        </h2>
                        <p className="mt-1 font-mono text-[8.5px] uppercase tracking-[0.14em] text-[var(--muted)]">
                          {project.category} · {project.year}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => navigateTo(`/proyecto/${encodeURIComponent(project.id)}`)}
                        aria-label={`Abrir caso de ${project.title}`}
                        className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[color:var(--line)] text-[var(--muted)] transition-colors hover:border-[var(--brand)] hover:text-[var(--brand)]"
                      >
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          )}

          <div className="mt-16 border-t border-[color:var(--line)] pt-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <h2 className="display text-[clamp(1.3rem,2.2vw,1.7rem)] text-[var(--paper)]">
                Explorar por disciplina
              </h2>
              <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-[var(--muted)]">
                Páginas dedicadas
              </span>
            </div>

            <div className="mt-6 grid gap-x-6 gap-y-1 sm:grid-cols-2 lg:grid-cols-3">
              {CATEGORY_DEFINITIONS.map((item, index) => (
                <button
                  key={item.slug}
                  type="button"
                  onClick={() => navigateTo(`/categoria/${item.slug}`)}
                  className="group flex items-center justify-between gap-4 border-b border-[color:var(--line)] py-3.5 text-left"
                >
                  <span className="flex items-baseline gap-3">
                    <span className="font-mono text-[9px] text-[var(--muted)]">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="text-[13.5px] text-[rgba(233,230,223,0.82)] transition-colors group-hover:text-[var(--paper)]">
                      {item.title}
                    </span>
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[var(--muted)] transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--brand)]" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <FaqContactSection />

      <WorkLightbox
        items={filtered}
        index={lightbox}
        onClose={() => setLightbox(null)}
        onChange={(next) => setLightbox(next)}
      />
    </div>
  );
};
