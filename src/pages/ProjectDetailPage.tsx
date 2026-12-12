import React, { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowUpRight, Film, Maximize2 } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { MediaViewer } from '../components/MediaViewer';
import { FaqContactSection } from '../components/FaqContactSection';
import { WorkLightbox } from '../components/WorkLightbox';
import { ProjectPoster } from '../components/ui/Poster';
import { Reveal, SplitWords } from '../components/ui/Primitives';
import { CATEGORY_DEFINITIONS, getCategorySlugFromName, navigateTo } from '../utils/router';
import { trackProjectView } from '../utils/analyticsTracker';

interface ProjectDetailPageProps {
  projectId: string;
}

export const ProjectDetailPage: React.FC<ProjectDetailPageProps> = ({ projectId }) => {
  const { projects } = usePortfolio();
  const [mediaIndex, setMediaIndex] = useState(0);
  const [lightbox, setLightbox] = useState<number | null>(null);

  const project = useMemo(
    () => projects.find((item) => item.id === projectId) || projects[0],
    [projects, projectId]
  );

  useEffect(() => {
    setMediaIndex(0);
    window.scrollTo({ top: 0, behavior: 'auto' });
    if (project?.id) trackProjectView(project.id);
  }, [project?.id]);

  const mediaList = useMemo(() => {
    if (!project) return [];
    const list: { url: string; isVideo: boolean }[] = [];
    const video = project.videoUrl?.trim();
    if (video) list.push({ url: video, isVideo: true });

    const gallery =
      project.galleryUrls && project.galleryUrls.length > 0
        ? Array.from(new Set([project.imageUrl, ...project.galleryUrls].filter(Boolean)))
        : project.imageUrl
        ? [project.imageUrl]
        : [];

    gallery.forEach((image) => {
      if (image !== video) list.push({ url: image, isVideo: false });
    });
    return list;
  }, [project]);

  const related = useMemo(() => {
    if (!project) return [];
    const same = projects.filter((item) => item.id !== project.id && item.category === project.category);
    const rest = projects.filter((item) => item.id !== project.id && item.category !== project.category);
    return [...same, ...rest].slice(0, 3);
  }, [projects, project]);

  if (!project) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-4 text-center">
        <p className="text-[15px] text-[var(--muted)]">Proyecto no encontrado.</p>
        <button type="button" onClick={() => navigateTo('/trabajos')} className="btn btn-paper">
          Volver al archivo
        </button>
      </div>
    );
  }

  const categorySlug = getCategorySlugFromName(project.category);
  const current = mediaList[mediaIndex] || { url: project.imageUrl, isVideo: false };
  const categoryMeta = CATEGORY_DEFINITIONS.find(
    (category) => category.projectCategory === project.category
  );
  const description =
    project.fullDescription || project.description || categoryMeta?.description || '';

  return (
    <div className="bg-[var(--ink)] text-[var(--paper)]">
      <article className="pb-16 pt-28 sm:pb-24 sm:pt-36">
        <div className="wrap">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => navigateTo(`/categoria/${categorySlug}`)}
              className="inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.16em] text-[var(--muted)] transition-colors hover:text-[var(--paper)]"
            >
              <ArrowLeft className="h-3 w-3" />
              {project.category}
            </button>

            <div className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.14em] text-[var(--muted)]">
              <button type="button" onClick={() => navigateTo('/')} className="transition-colors hover:text-[var(--paper)]">
                Inicio
              </button>
              <span className="text-[rgba(233,230,223,0.25)]">/</span>
              <button
                type="button"
                onClick={() => navigateTo('/trabajos')}
                className="transition-colors hover:text-[var(--paper)]"
              >
                Archivo
              </button>
              <span className="text-[rgba(233,230,223,0.25)]">/</span>
              <span className="max-w-[160px] truncate text-[var(--paper)]">{project.title.trim()}</span>
            </div>
          </div>

          {/* Título */}
          <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <Reveal>
                <span className="eyebrow">
                  <span className="dot" />
                  {project.category} · {project.year}
                </span>
              </Reveal>
              <SplitWords
                as="h1"
                text={project.title.trim()}
                className="display display-1 mt-5 max-w-[18ch] text-[var(--paper)]"
                stagger={28}
              />
            </div>

            <Reveal delay={160} className="lg:col-span-4">
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span key={tag} className="tag">
                    {tag}
                  </span>
                ))}
              </div>
              <p className="mt-4 max-w-[40ch] text-[13px] leading-relaxed text-[var(--muted)]">
                {description || 'Producción de motion design y 3D.'}
              </p>
            </Reveal>
          </div>

          {/* Escenario multimedia */}
          <Reveal delay={120} className="mt-10">
            <div className="overflow-hidden rounded-[18px] border border-[color:var(--line)] bg-[var(--ink-1)]">
              <div className="relative aspect-video w-full bg-[#0a0b0c]">
                {!current.isVideo && (
                  <img
                    src={current.url}
                    alt=""
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 h-full w-full scale-125 object-cover opacity-25 blur-2xl"
                  />
                )}
                <div className="relative z-10 h-full w-full">
                  <MediaViewer
                    src={current.url}
                    alt={project.title}
                    poster={project.imageUrl}
                    forceVideo={current.isVideo}
                    className="h-full w-full object-contain"
                    controls
                    autoPlay={false}
                    loop
                    muted={false}
                  />
                </div>
              </div>

              {mediaList.length > 1 && (
                <div className="flex items-center gap-2 overflow-x-auto border-t border-[color:var(--line)] p-3 no-scrollbar">
                  {mediaList.map((item, index) => (
                    <button
                      key={index}
                      type="button"
                      onClick={() => setMediaIndex(index)}
                      className={`relative h-12 w-20 shrink-0 overflow-hidden rounded-[8px] border transition-all ${
                        mediaIndex === index
                          ? 'border-[var(--brand)] opacity-100'
                          : 'border-[color:var(--line)] opacity-55 hover:opacity-100'
                      }`}
                    >
                      {item.isVideo ? (
                        <span className="flex h-full w-full items-center justify-center bg-[var(--ink-2)] text-[var(--brand)]">
                          <Film className="h-3.5 w-3.5" />
                        </span>
                      ) : (
                        <img src={item.url} alt={`Vista ${index + 1}`} className="h-full w-full object-cover" />
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </Reveal>

          {/* Contenido */}
          <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-8">
              <Reveal>
                <h2 className="display display-3 text-[var(--paper)]">Sobre el proyecto</h2>
                <p className="mt-4 max-w-[62ch] text-[14px] leading-relaxed text-[var(--muted)]">
                  {description ||
                    `Pieza producida en ${project.year} dentro de la línea de ${project.category} por José Luis Vásquez (JOVAS).`}
                </p>
              </Reveal>

              {project.galleryUrls && project.galleryUrls.length > 0 && (
                <div className="mt-10 grid gap-4 sm:grid-cols-2">
                  {project.galleryUrls.map((image, index) => (
                    <Reveal key={image} delay={(index % 2) * 70}>
                      <div className="overflow-hidden rounded-[14px] border border-[color:var(--line)] bg-[var(--ink-2)]">
                        <img
                          src={image}
                          alt={`${project.title} — detalle ${index + 1}`}
                          loading="lazy"
                          className="aspect-[4/3] w-full object-cover"
                        />
                      </div>
                    </Reveal>
                  ))}
                </div>
              )}

              <Reveal delay={100} className="mt-10">
                <button
                  type="button"
                  onClick={() => setLightbox(0)}
                  className="group inline-flex items-center gap-3 text-[12.5px] text-[var(--paper)]"
                >
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[color:var(--line)] transition-colors group-hover:border-[var(--brand)] group-hover:bg-[var(--brand)] group-hover:text-[#0f1011]">
                    <Maximize2 className="h-3.5 w-3.5" />
                  </span>
                  Ver la pieza a pantalla completa
                </button>
              </Reveal>
            </div>

            <div className="lg:col-span-4">
              <div className="sticky top-28 space-y-4">
                <div className="rounded-[16px] border border-[color:var(--line)] bg-[var(--ink-1)] p-5">
                  <span className="font-mono text-[8.5px] uppercase tracking-[0.16em] text-[var(--muted)]">
                    Ficha técnica
                  </span>

                  <div className="mt-4 divide-y divide-[color:var(--line)] border-t border-[color:var(--line)]">
                    <div className="flex items-center justify-between gap-4 py-2.5">
                      <span className="font-mono text-[8.5px] uppercase tracking-[0.12em] text-[var(--muted)]">
                        Disciplina
                      </span>
                      <button
                        type="button"
                        onClick={() => navigateTo(`/categoria/${categorySlug}`)}
                        className="text-[12.5px] text-[var(--paper)] transition-colors hover:text-[var(--brand)]"
                      >
                        {project.category}
                      </button>
                    </div>
                    <div className="flex items-center justify-between gap-4 py-2.5">
                      <span className="font-mono text-[8.5px] uppercase tracking-[0.12em] text-[var(--muted)]">
                        Año
                      </span>
                      <span className="text-[12.5px] text-[var(--paper)]">{project.year}</span>
                    </div>
                    {project.client && (
                      <div className="flex items-center justify-between gap-4 py-2.5">
                        <span className="font-mono text-[8.5px] uppercase tracking-[0.12em] text-[var(--muted)]">
                          Cliente
                        </span>
                        <span className="text-[12.5px] text-[var(--paper)]">{project.client}</span>
                      </div>
                    )}
                    {(project.specs || []).map((spec) => (
                      <div key={spec.label} className="flex items-center justify-between gap-4 py-2.5">
                        <span className="font-mono text-[8.5px] uppercase tracking-[0.12em] text-[var(--muted)]">
                          {spec.label}
                        </span>
                        <span className="text-[12.5px] text-[var(--paper)]">{spec.value}</span>
                      </div>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth' })}
                    className="btn btn-grad mt-5 w-full"
                  >
                    <span className="btn-grad-glow" aria-hidden="true" />
                    Cotizar una pieza similar
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>

                {related[0] && (
                  <button
                    type="button"
                    onClick={() => navigateTo(`/proyecto/${encodeURIComponent(related[0].id)}`)}
                    className="group block w-full overflow-hidden rounded-[16px] border border-[color:var(--line)] bg-[var(--ink-1)] text-left"
                  >
                    <div className="relative aspect-[16/9] w-full overflow-hidden bg-[var(--ink-2)]">
                      <ProjectPoster
                        project={related[0]}
                        loading="lazy"
                        className="h-full w-full object-cover opacity-80 transition duration-700 group-hover:scale-[1.04] group-hover:opacity-100"
                      />
                      <span className="absolute inset-0 bg-gradient-to-t from-[rgba(15,16,17,0.7)] to-transparent" />
                    </div>
                    <div className="flex items-center justify-between gap-3 p-4">
                      <div className="min-w-0">
                        <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-[var(--muted)]">
                          Siguiente proyecto
                        </span>
                        <p className="mt-1 truncate text-[12.5px] text-[var(--paper)]">
                          {related[0].title.trim()}
                        </p>
                      </div>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[var(--muted)] transition-colors group-hover:text-[var(--brand)]" />
                    </div>
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Relacionados */}
          {related.length > 1 && (
            <div className="mt-16 border-t border-[color:var(--line)] pt-10">
              <div className="flex items-end justify-between gap-6">
                <h2 className="display display-2 max-w-[16ch] text-[var(--paper)]">Más del archivo</h2>
                <button
                  type="button"
                  onClick={() => navigateTo('/trabajos')}
                  className="link-line hidden text-[12.5px] sm:inline-flex"
                >
                  Ver todo
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>

              <div className="mt-8 grid gap-5 sm:grid-cols-3">
                {related.map((item, index) => (
                  <Reveal key={item.id} delay={index * 70}>
                    <button
                      type="button"
                      onClick={() => navigateTo(`/proyecto/${encodeURIComponent(item.id)}`)}
                      className="group block w-full text-left"
                    >
                      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[14px] border border-[color:var(--line)] bg-[var(--ink-2)]">
                        <ProjectPoster
                          project={item}
                          loading="lazy"
                          className="h-full w-full object-cover opacity-85 transition duration-700 group-hover:scale-[1.04] group-hover:opacity-100"
                        />
                      </div>
                      <p className="mt-3 text-[13px] text-[var(--paper)] transition-colors group-hover:text-[var(--brand)]">
                        {item.title.trim()}
                      </p>
                      <p className="font-mono text-[8.5px] uppercase tracking-[0.14em] text-[var(--muted)]">
                        {item.category} · {item.year}
                      </p>
                    </button>
                  </Reveal>
                ))}
              </div>
            </div>
          )}
        </div>
      </article>

      <FaqContactSection />

      <WorkLightbox
        items={[project]}
        index={lightbox}
        onClose={() => setLightbox(null)}
        onChange={() => {}}
      />
    </div>
  );
};
