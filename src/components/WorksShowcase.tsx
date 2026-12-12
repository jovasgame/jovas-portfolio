import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Maximize2, Play } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { Project } from '../types';
import { CATEGORY_DEFINITIONS, navigateTo } from '../utils/router';
import { Reveal, SectionHead } from './ui/Primitives';
import { ProjectPoster } from './ui/Poster';
import { WorkLightbox } from './WorkLightbox';

interface WorksShowcaseProps {
  limit?: number;
  showHeader?: boolean;
  showCta?: boolean;
}

export const WorksShowcase: React.FC<WorksShowcaseProps> = ({
  limit = 6,
  showHeader = true,
  showCta = true
}) => {
  const { projects } = usePortfolio();
  const [lightbox, setLightbox] = useState<number | null>(null);

  const list = useMemo(() => {
    const starred = projects.filter((project) => project.featured);
    const rest = projects.filter((project) => !project.featured);
    return [...starred, ...rest].slice(0, limit);
  }, [projects, limit]);

  return (
    <section id="trabajos" className="section bg-[var(--ink)]">
      <div className="wrap">
        {showHeader && (
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <SectionHead
              align="left"
              eyebrow="Trabajos"
              title="Obras que explican el estándar"
              intro="Animación, 3D e ilustración producidos para marcas, agencias y proyectos propios. Cada pieza abre su caso completo."
              className="max-w-2xl"
            />
            <Reveal delay={120} className="shrink-0">
              <button
                type="button"
                onClick={() => navigateTo('/trabajos')}
                className="group inline-flex items-center gap-3 border-b border-[rgba(233,230,223,0.2)] pb-2 text-[13.5px] text-[var(--paper)] transition-colors hover:border-[var(--brand)] hover:text-[var(--brand)]"
              >
                Archivo completo
                <span className="font-mono text-[10px] tracking-[0.12em] text-[var(--muted)]">
                  ({String(projects.length).padStart(2, '0')})
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </button>
            </Reveal>
          </div>
        )}

        <div className="mt-12 flex flex-col gap-5 sm:gap-6">
          {list.map((project, index) => (
            <Reveal key={project.id} delay={Math.min(index, 3) * 70}>
              <WorkCard
                project={project}
                index={index}
                onOpen={() => setLightbox(index)}
              />
            </Reveal>
          ))}
        </div>

        {showCta && (
          <Reveal delay={80} className="mt-10 flex flex-col gap-4 border-t border-[color:var(--line)] pt-8 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-[14px] text-[rgba(233,230,223,0.9)]">
                {projects.length} proyectos publicados entre animación, 3D, ilustración y fotografía.
              </p>
              <p className="mt-1 font-mono text-[9.5px] uppercase tracking-[0.14em] text-[var(--muted)]">
                Archivo filtrable por disciplina y formato
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => navigateTo('/trabajos')}
                className="btn btn-paper"
              >
                Ver todo el archivo
                <ArrowUpRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => navigateTo('/categoria/modelos-3d')}
                className="btn btn-ghost"
              >
                Visor 3D interactivo
              </button>
            </div>
          </Reveal>
        )}
      </div>

      <WorkLightbox
        items={list}
        index={lightbox}
        onClose={() => setLightbox(null)}
        onChange={(next) => setLightbox(next)}
      />
    </section>
  );
};

/* ------------------------------------------------------------------ */

const WorkCard: React.FC<{
  project: Project;
  index: number;
  onOpen: () => void;
}> = ({ project, index, onOpen }) => {
  const tags = project.tags?.slice(0, 3) || [];
  const isVideo = Boolean(project.videoUrl);
  const categoryMeta = CATEGORY_DEFINITIONS.find(
    (category) => category.projectCategory === project.category
  );
  const description =
    project.fullDescription ||
    project.description ||
    categoryMeta?.description ||
    'Producción de motion design y 3D.';

  return (
    <article className="card card-lift group overflow-hidden">
      <div className="grid gap-0 lg:grid-cols-[0.92fr_1.08fr]">
        {/* Texto */}
        <div className="order-2 flex flex-col justify-center gap-5 p-6 sm:p-9 lg:order-1 lg:p-10 xl:p-12">
          <div className="flex items-center gap-3">
            <span className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-[var(--muted)]">
              {String(index + 1).padStart(2, '0')} · {project.category}
            </span>
            <span className="h-px flex-1 bg-[color:var(--line)]" />
            <span className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-[var(--muted)]">
              {project.year}
            </span>
          </div>

          <h3 className="display-3 text-[var(--paper)] lg:text-[clamp(1.7rem,2.5vw,2.2rem)]">
            <button
              type="button"
              onClick={() => navigateTo(`/proyecto/${encodeURIComponent(project.id)}`)}
              className="text-left transition-colors hover:text-[var(--brand)]"
            >
              {project.title.trim()}
            </button>
          </h3>

          {tags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {tags.map((tag) => (
                <span key={tag} className="tag">
                  {tag}
                </span>
              ))}
            </div>
          )}

          <p className="max-w-[48ch] text-[13.5px] leading-relaxed text-[var(--muted)] sm:text-[14.5px]">
            {description}
          </p>

          <div className="mt-1 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-[color:var(--line)] pt-4">
            <button
              type="button"
              onClick={() => navigateTo(`/proyecto/${encodeURIComponent(project.id)}`)}
              className="group/btn inline-flex items-center gap-2 text-[13px] text-[var(--paper)]"
            >
              <span className="border-b border-[rgba(233,230,223,0.3)] pb-0.5 transition-colors group-hover/btn:border-[var(--brand)] group-hover/btn:text-[var(--brand)]">
                Ver caso completo
              </span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" />
            </button>

            <button
              type="button"
              onClick={onOpen}
              className="inline-flex items-center gap-1.5 font-mono text-[9.5px] uppercase tracking-[0.14em] text-[var(--muted)] transition-colors hover:text-[var(--paper)]"
            >
              <Maximize2 className="h-3 w-3" />
              Ver en grande
            </button>
          </div>
        </div>

        {/* Imagen */}
        <div className="order-1 p-2 lg:order-2 lg:p-3">
          <button
            type="button"
            onClick={onOpen}
            data-cursor-label="Ampliar"
            className="media-zoom relative block aspect-[16/10] w-full overflow-hidden rounded-[16px] bg-[var(--ink-2)]"
            aria-label={`Ampliar ${project.title}`}
          >
            <ProjectPoster
              project={project}
              loading={index < 2 ? 'eager' : 'lazy'}
              className="h-full w-full object-cover transition-opacity duration-700"
            />

            <span className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(15,16,17,0.25),transparent_30%,transparent_70%,rgba(15,16,17,0.5))]" />

            <span className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-[rgba(15,16,17,0.6)] px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-[var(--paper)] backdrop-blur">
              {isVideo ? (
                <>
                  <Play className="h-2.5 w-2.5 fill-current" />
                  Video
                </>
              ) : (
                <>
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--brand)]" />
                  Pieza
                </>
              )}
            </span>

            <span className="absolute bottom-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[rgba(15,16,17,0.5)] text-[var(--paper)] backdrop-blur transition-all duration-500 group-hover:bg-[var(--brand)] group-hover:text-[#0f1011]">
              <Maximize2 className="h-4 w-4" />
            </span>
          </button>
        </div>
      </div>
    </article>
  );
};
