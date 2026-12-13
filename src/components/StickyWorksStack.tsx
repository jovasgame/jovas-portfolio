import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Play } from 'lucide-react';
import { Project } from '../types';
import { getDirectThumbnailUrl, getCategoryFallbackImage, handleThumbFallback } from '../utils/mediaUtils';
import { getCategorySlugFromName, navigateTo } from '../utils/router';

interface StickyWorksStackProps {
  projects: Project[];
  showCounter?: boolean;
}

/**
 * Miniatura de la tarjeta con red de seguridad: si la imagen del proyecto falla
 * (URL rota, archivo movido), cae a la portada de su categoría en lugar de
 * dejar un bloque vacío dentro de la tarjeta.
 */
const StackThumb: React.FC<{
  project: Project;
  imgRef: (el: HTMLImageElement | null) => void;
  eager: boolean;
}> = ({ project, imgRef, eager }) => {
  const initial = getDirectThumbnailUrl(project.imageUrl || project.videoUrl, project.category);
  const [src, setSrc] = useState(initial);

  return (
    <img
      ref={imgRef}
      src={src}
      alt={project.title}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      onError={(event) => {
        handleThumbFallback(event);
        const fallback = getCategoryFallbackImage(project.category);
        if (event.currentTarget.src !== fallback && src !== fallback) {
          setSrc(fallback);
        }
      }}
      className="w-full h-full object-cover will-change-transform scale-[1.09]"
    />
  );
};

/**
 * Stack interactivo 1:1 con efecto Sticky Card Overlap + Scroll Parallax 60fps
 * exacto a .section_works de cosmos.studio.
 */
export const StickyWorksStack: React.FC<StickyWorksStackProps> = ({
  projects,
  showCounter = true
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const slotRefs = useRef<(HTMLElement | null)[]>([]);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const dimRefs = useRef<(HTMLDivElement | null)[]>([]);
  const imgRefs = useRef<(HTMLImageElement | null)[]>([]);
  const metaLeftRefs = useRef<(HTMLDivElement | null)[]>([]);
  const metaRightRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    let rafId = 0;

    const updateParallax = () => {
      rafId = 0;
      const vh = window.innerHeight || 1;
      const isDesktop = window.innerWidth >= 1024;
      const count = projects.length;

      for (let i = 0; i < count; i++) {
        const slot = slotRefs.current[i];
        const card = cardRefs.current[i];
        const dim = dimRefs.current[i];
        const img = imgRefs.current[i];
        const metaL = metaLeftRefs.current[i];
        const metaR = metaRightRefs.current[i];
        if (!slot || !card) continue;

        const rect = slot.getBoundingClientRect();

        // 1. Parallax vertical + scroll-zoom interior de la imagen
        if (img) {
          const centerOffset = (rect.top + rect.height * 0.5 - vh * 0.5) / vh;
          const clamped = Math.max(-1, Math.min(1, centerOffset));
          const shiftY = clamped * (isDesktop ? -30 : -14);
          const zoom = 1.07 + Math.max(0, 1 - Math.abs(clamped)) * 0.04;
          img.style.transform = `translate3d(0, ${shiftY.toFixed(1)}px, 0) scale(${zoom.toFixed(4)})`;
        }

        // 2. Sticky Stack Overlap cuando la tarjeta siguiente sube sobre la actual
        let overlap = 0;
        if (i < count - 1) {
          const nextSlot = slotRefs.current[i + 1];
          if (nextSlot) {
            const nextRect = nextSlot.getBoundingClientRect();
            const cardHeight = Math.max(1, card.offsetHeight);
            const distance = nextRect.top - rect.top;
            overlap = Math.max(0, Math.min(1, 1 - distance / cardHeight));
          }
        }

        const scale = 1 - overlap * (isDesktop ? 0.065 : 0.04);
        const translateY = -overlap * (isDesktop ? 16 : 8);
        card.style.transform = `translate3d(0, ${translateY.toFixed(1)}px, 0) scale(${scale.toFixed(4)})`;

        if (dim) {
          dim.style.opacity = (overlap * 0.48).toFixed(3);
        }

        const metaOpacity = Math.max(0.18, 1 - overlap * 0.9);
        const metaShift = -overlap * 24;
        if (metaL) {
          metaL.style.opacity = metaOpacity.toFixed(3);
          metaL.style.transform = `translate3d(0, ${metaShift.toFixed(1)}px, 0)`;
        }
        if (metaR) {
          metaR.style.opacity = metaOpacity.toFixed(3);
          metaR.style.transform = `translate3d(0, ${metaShift.toFixed(1)}px, 0)`;
        }
      }
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateParallax);
    };

    updateParallax();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [projects]);

  if (projects.length === 0) {
    return (
      <div className="max-w-3xl mx-auto rounded-2xl bg-surface p-10 text-center text-sm text-ink/65">
        No se encontraron proyectos con ese filtro.
      </div>
    );
  }

  return (
    <div ref={containerRef} className="relative space-y-8 sm:space-y-12">
      {projects.map((project, idx) => {
        const thumb = getDirectThumbnailUrl(project.imageUrl || project.videoUrl, project.category);
        const isVideo = Boolean(project.videoUrl);
        const catSlug = getCategorySlugFromName(project.category);
        const topTags = project.tags?.slice(0, 2) || [];
        const stickyTopPx = 88 + Math.min(idx, 4) * 10;

        return (
          <article
            key={project.id}
            ref={(el) => {
              slotRefs.current[idx] = el;
            }}
            style={{
              top: `${stickyTopPx}px`,
              zIndex: idx + 1
            }}
            className="sticky grid grid-cols-1 xl:grid-cols-12 gap-4 xl:gap-6 items-center pb-4 sm:pb-8"
          >
            {/* Metadato izquierdo flanqueando la tarjeta (Desktop, exacto a YEAR en Cosmos) */}
            <div
              ref={(el) => {
                metaLeftRefs.current[idx] = el;
              }}
              className="hidden xl:flex xl:col-span-2 flex-col items-start justify-center space-y-1 text-left will-change-transform"
            >
              <span className="text-[11px] uppercase tracking-[0.14em] text-ink/45">
                Año
              </span>
              <span className="text-sm font-medium text-ink tabular">
                {project.year}
              </span>
              {showCounter && (
                <span className="text-[11px] text-ink/40 pt-2 tabular">
                  {String(idx + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
                </span>
              )}
            </div>

            {/* Tarjeta principal centrada 3:2 con Parallax interior + Overlap GPU */}
            <div className="xl:col-span-8">
              <div
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                className="group relative w-full rounded-[20px] sm:rounded-[26px] overflow-hidden bg-surface border border-line hover:border-accent/70 transition-colors duration-200 origin-top will-change-transform"
              >
                <div
                  ref={(el) => {
                    dimRefs.current[idx] = el;
                  }}
                  className="pointer-events-none absolute inset-0 z-20 bg-paper opacity-0 transition-none"
                  aria-hidden="true"
                />

                <button
                  type="button"
                  onClick={() => navigateTo(`/proyecto/${encodeURIComponent(project.id)}`)}
                  className="relative block w-full text-left cursor-pointer"
                  aria-label={`Abrir caso de estudio: ${project.title}`}
                >
                  <div className="relative aspect-[16/10] sm:aspect-[3/2] w-full overflow-hidden bg-surface">
                    <StackThumb
                      project={project}
                      imgRef={(el) => {
                        imgRefs.current[idx] = el;
                      }}
                      eager={idx === 0}
                    />

                    {/* Etiquetas superiores izquierdas */}
                    {topTags.length > 0 && (
                      <div className="hidden lg:flex absolute top-5 left-6 z-10 items-center gap-2 text-xs font-medium text-chrome-ink/85">
                        {topTags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2.5 py-1 rounded-lg bg-chrome/80 border border-chrome-line"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Píldora flotante superior centrada: [mini-thumb] Título | Ver obra */}
                    <div className="absolute top-3.5 sm:top-5 left-1/2 -translate-x-1/2 z-10 max-w-[92%] inline-flex items-center gap-2 sm:gap-3 px-3 py-2 sm:px-4 sm:py-2.5 rounded-xl bg-chrome/90 border border-chrome-line group-hover:border-accent transition-colors">
                      <img
                        src={thumb}
                        alt=""
                        aria-hidden="true"
                        className="w-6 h-6 sm:w-7 sm:h-7 rounded-md object-cover shrink-0 border border-chrome-line"
                      />
                      <span className="font-display font-medium text-xs sm:text-sm text-chrome-ink truncate max-w-[175px] sm:max-w-[290px]">
                        {project.title}
                      </span>
                      <span className="text-chrome-ink/25" aria-hidden="true">|</span>
                      <span className="inline-flex items-center gap-1 text-[11px] sm:text-xs font-medium text-accent shrink-0">
                        {isVideo ? <Play className="w-3 h-3 fill-current" /> : <ArrowUpRight className="w-3.5 h-3.5" />}
                        <span>Ver obra</span>
                      </span>
                    </div>

                    <div className="hidden sm:flex absolute bottom-4 right-5 z-10 items-center gap-2 px-3 py-1.5 rounded-lg bg-chrome/82 border border-chrome-line text-[11px] text-chrome-ink/85">
                      <span>{isVideo ? 'Video / Motion' : 'Pieza visual'}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </div>
                  </div>
                </button>

                {/* Franja inferior móvil/tablet */}
                <div className="xl:hidden px-4 py-3.5 border-t border-dashed border-line flex items-center justify-between gap-3 text-xs bg-surface">
                  <button
                    type="button"
                    onClick={() => navigateTo(`/categoria/${catSlug}`)}
                    className="text-ink/85 hover:text-accent font-medium truncate cursor-pointer"
                  >
                    {project.category}
                  </button>
                  <span className="text-ink/55 tabular shrink-0">{project.year}</span>
                </div>
              </div>
            </div>

            {/* Metadato derecho flanqueando la tarjeta (Desktop, exacto a NICHE en Cosmos) */}
            <div
              ref={(el) => {
                metaRightRefs.current[idx] = el;
              }}
              className="hidden xl:flex xl:col-span-2 flex-col items-end justify-center space-y-1 text-right will-change-transform"
            >
              <span className="text-[11px] uppercase tracking-[0.14em] text-ink/45">
                Disciplina
              </span>
              <button
                type="button"
                onClick={() => navigateTo(`/categoria/${catSlug}`)}
                className="text-sm font-medium text-ink hover:text-accent transition-colors cursor-pointer"
              >
                {project.category}
              </button>
              <span className="text-[11px] text-ink/45 pt-2">
                {isVideo ? 'Video / Motion' : 'Pieza visual'}
              </span>
            </div>
          </article>
        );
      })}
    </div>
  );
};
