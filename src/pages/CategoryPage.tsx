import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { PhotoItem } from '../types';
import { CATEGORY_DEFINITIONS, CategorySlug, getCategoryMeta, navigateTo } from '../utils/router';
import { FaqContactSection } from '../components/FaqContactSection';
import { WorkLightbox } from '../components/WorkLightbox';
import { ProjectPoster } from '../components/ui/Poster';
import { Reveal, SplitWords } from '../components/ui/Primitives';

const ModelShowcaseSection = React.lazy(() =>
  import('../components/ModelShowcaseSection').then((m) => ({ default: m.ModelShowcaseSection }))
);

const CATEGORY_IMAGE: Record<string, string> = {
  animacion: '/images/extracted-03.jpg',
  'modelado-3d': '/images/extracted-02.jpg',
  ilustracion: '/images/extracted-04.jpg',
  'arte-conceptual': '/images/extracted-01.jpg',
  fotografia: '/images/extracted-11.jpg',
  'modelos-3d': '/images/extracted-01.jpg'
};

interface CategoryPageProps {
  slug: CategorySlug;
}

export const CategoryPage: React.FC<CategoryPageProps> = ({ slug }) => {
  const { projects, photos } = usePortfolio();
  const [activeCap, setActiveCap] = useState(0);
  const [lightbox, setLightbox] = useState<number | null>(null);
  const [photoIndex, setPhotoIndex] = useState<number | null>(null);

  const meta = getCategoryMeta(slug) || CATEGORY_DEFINITIONS[0];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setActiveCap(0);
    setLightbox(null);
    setPhotoIndex(null);
  }, [slug]);

  useEffect(() => {
    if (photoIndex === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setPhotoIndex(null);
      if (event.key === 'ArrowRight') setPhotoIndex((photoIndex + 1) % photos.length);
      if (event.key === 'ArrowLeft') setPhotoIndex((photoIndex - 1 + photos.length) % photos.length);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [photoIndex, photos.length]);

  const categoryProjects = useMemo(() => {
    if (!meta.projectCategory) return [];
    return projects.filter((project) => project.category === meta.projectCategory);
  }, [projects, meta.projectCategory]);

  const count =
    slug === 'fotografia' ? photos.length : slug === 'modelos-3d' ? 3 : categoryProjects.length;

  const others = useMemo(
    () => CATEGORY_DEFINITIONS.filter((category) => category.slug !== slug).slice(0, 3),
    [slug]
  );

  const capability = meta.capabilities[activeCap] || meta.capabilities[0];
  const activePhoto: PhotoItem | null =
    photoIndex !== null && photos[photoIndex] ? photos[photoIndex] : null;

  return (
    <div className="bg-[var(--ink)] text-[var(--paper)]">
      {/* Hero */}
      <section className="pb-12 pt-28 sm:pb-16 sm:pt-36">
        <div className="wrap">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => navigateTo('/')}
              className="inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.16em] text-[var(--muted)] transition-colors hover:text-[var(--paper)]"
            >
              <ArrowLeft className="h-3 w-3" />
              Inicio
            </button>
            <div className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.14em] text-[var(--muted)]">
              <button
                type="button"
                onClick={() => navigateTo('/trabajos')}
                className="transition-colors hover:text-[var(--paper)]"
              >
                Archivo
              </button>
              <span className="text-[rgba(233,230,223,0.25)]">/</span>
              <span className="text-[var(--paper)]">{meta.shortLabel}</span>
            </div>
          </div>

          <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <Reveal>
                <span className="eyebrow">
                  <span className="dot" />
                  {meta.eyebrow}
                </span>
              </Reveal>
              <SplitWords
                as="h1"
                text={meta.headline}
                className="display display-1 mt-5 max-w-[17ch] text-[var(--paper)]"
                stagger={26}
              />
              <Reveal delay={160}>
                <p className="lead mt-6 max-w-xl">{meta.description}</p>
              </Reveal>

              <Reveal delay={220} className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth' })}
                  className="btn btn-grad"
                >
                  <span className="btn-grad-glow" aria-hidden="true" />
                  Cotizar proyecto
                  <ArrowUpRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => navigateTo('/trabajos')}
                  className="btn btn-ghost"
                >
                  Ver archivo completo
                </button>
              </Reveal>
            </div>

            <Reveal delay={180} className="lg:col-span-4">
              <div className="overflow-hidden rounded-[18px] border border-[color:var(--line)]">
                <div className="relative aspect-[4/3] w-full bg-[var(--ink-2)]">
                  <img
                    src={CATEGORY_IMAGE[slug] || CATEGORY_IMAGE.animacion}
                    alt={meta.title}
                    loading="eager"
                    className="h-full w-full object-cover opacity-90"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[rgba(15,16,17,0.75)] via-transparent to-transparent" />
                  <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3">
                    <div>
                      <span className="font-mono text-[8px] uppercase tracking-[0.16em] text-[var(--muted)]">
                        Disciplina
                      </span>
                      <p className="text-[13px] text-[var(--paper)]">{meta.shortLabel}</p>
                    </div>
                    <span className="font-mono text-[9px] text-[var(--paper)] tabular">
                      {String(count).padStart(2, '0')} piezas
                    </span>
                  </div>
                </div>
                <div className="grid grid-cols-2 divide-x divide-[color:var(--line)] border-t border-[color:var(--line)]">
                  <div className="p-4">
                    <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-[var(--muted)]">
                      Plazo habitual
                    </span>
                    <p className="mt-1 text-[13px] text-[var(--paper)]">{meta.turnaround}</p>
                  </div>
                  <div className="p-4">
                    <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-[var(--muted)]">
                      Entrega
                    </span>
                    <p className="mt-1 text-[13px] text-[var(--paper)]">{meta.deliverableSummary}</p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Obras */}
      <section className="pb-16 sm:pb-24">
        <div className="wrap">
          <div className="flex items-end justify-between gap-6 border-t border-[color:var(--line)] pt-8">
            <div>
              <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-[var(--muted)]">
                Obras de la disciplina
              </span>
              <h2 className="display display-2 mt-3 max-w-[18ch] text-[var(--paper)]">
                {slug === 'fotografia'
                  ? 'Registro propio de luz y textura'
                  : slug === 'modelos-3d'
                  ? 'Activos 3D en tiempo real'
                  : 'Piezas producidas en esta línea'}
              </h2>
            </div>
            <span className="hidden font-mono text-[9px] uppercase tracking-[0.14em] text-[var(--muted)] sm:block">
              Clic para ampliar
            </span>
          </div>

          {slug === 'modelos-3d' ? (
            <div className="mt-10 overflow-hidden rounded-[18px] border border-[color:var(--line)] bg-[var(--ink-1)] p-4 sm:p-6">
              <React.Suspense
                fallback={
                  <div className="flex min-h-[420px] items-center justify-center font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--muted)]">
                    Cargando visor WebGL…
                  </div>
                }
              >
                <ModelShowcaseSection />
              </React.Suspense>
            </div>
          ) : slug === 'fotografia' ? (
            <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
              {photos.map((photo, index) => (
                <Reveal key={photo.id} delay={(index % 3) * 70}>
                  <button
                    type="button"
                    onClick={() => setPhotoIndex(index)}
                    data-cursor-label="Ampliar"
                    className="media-zoom group relative block w-full overflow-hidden rounded-[14px] border border-[color:var(--line)] bg-[var(--ink-2)]"
                    style={{ aspectRatio: index % 5 === 0 ? '4 / 5' : '1 / 1' }}
                  >
                    <img
                      src={photo.imageUrl}
                      alt={photo.title}
                      loading={index < 3 ? 'eager' : 'lazy'}
                      className="h-full w-full object-cover"
                    />
                    <span className="absolute inset-0 bg-gradient-to-t from-[rgba(15,16,17,0.7)] via-transparent to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-100" />
                    <span className="absolute inset-x-3 bottom-3 flex items-end justify-between gap-2">
                      <span className="text-left text-[11.5px] text-[var(--paper)]">{photo.title}</span>
                      <Maximize2 className="h-3 w-3 text-[rgba(233,230,223,0.7)]" />
                    </span>
                  </button>
                </Reveal>
              ))}
            </div>
          ) : categoryProjects.length === 0 ? (
            <div className="mt-10 rounded-[18px] border border-[color:var(--line)] bg-[var(--ink-1)] px-6 py-16 text-center">
              <p className="text-[14px] text-[var(--paper)]">Todavía no hay piezas publicadas en esta línea.</p>
              <button
                type="button"
                onClick={() => navigateTo('/trabajos')}
                className="link-line mt-4 text-[12.5px]"
              >
                Ver el archivo completo
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          ) : (
            <div className="mt-10 grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:gap-x-6 lg:gap-y-12">
              {categoryProjects.map((project, index) => (
                <Reveal key={project.id} delay={(index % 2) * 70}>
                  <article className="group">
                    <button
                      type="button"
                      onClick={() => setLightbox(index)}
                      data-cursor-label="Ampliar"
                      className="media-zoom relative block aspect-[16/11] w-full overflow-hidden rounded-[16px] border border-[color:var(--line)] bg-[var(--ink-2)]"
                      aria-label={`Ampliar ${project.title}`}
                    >
                      <ProjectPoster
                        project={project}
                        loading={index < 4 ? 'eager' : 'lazy'}
                        className="h-full w-full object-cover"
                      />
                      <span className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(15,16,17,0.1),transparent_45%,rgba(15,16,17,0.55))]" />
                      <span className="absolute bottom-4 left-4 font-mono text-[8.5px] uppercase tracking-[0.14em] text-[rgba(233,230,223,0.8)]">
                        {(project.tags || []).slice(0, 2).join(' · ')}
                      </span>
                    </button>

                    <div className="mt-4 flex items-start justify-between gap-4">
                      <div>
                        <h3 className="display text-[clamp(1.05rem,1.5vw,1.25rem)] text-[var(--paper)]">
                          <button
                            type="button"
                            onClick={() => navigateTo(`/proyecto/${encodeURIComponent(project.id)}`)}
                            className="text-left transition-colors hover:text-[var(--brand)]"
                          >
                            {project.title.trim()}
                          </button>
                        </h3>
                        <p className="mt-1 font-mono text-[8.5px] uppercase tracking-[0.14em] text-[var(--muted)]">
                          {project.year} · {project.category}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => navigateTo(`/proyecto/${encodeURIComponent(project.id)}`)}
                        aria-label="Abrir caso"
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
        </div>
      </section>

      {/* Alcance técnico */}
      <section className="pb-16 sm:pb-24">
        <div className="wrap">
          <div className="card overflow-hidden">
            <div className="grid gap-0 lg:grid-cols-12">
              <div className="border-b border-[color:var(--line)] p-6 sm:p-9 lg:col-span-5 lg:border-b-0 lg:border-r">
                <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-[var(--muted)]">
                  Alcance técnico
                </span>
                <h2 className="display display-2 mt-4 max-w-[13ch] text-[var(--paper)]">
                  Qué se produce en {meta.shortLabel}
                </h2>

                <div className="mt-8 border-t border-[color:var(--line)]">
                  {meta.capabilities.map((capabilityItem, index) => {
                    const isActive = activeCap === index;
                    return (
                      <button
                        key={capabilityItem.title}
                        type="button"
                        onClick={() => setActiveCap(index)}
                        className={`flex w-full items-center justify-between gap-4 border-b border-[color:var(--line)] py-4 text-left transition-colors ${
                          isActive ? 'text-[var(--paper)]' : 'text-[var(--muted)] hover:text-[var(--paper)]'
                        }`}
                      >
                        <span className="flex items-center gap-3">
                          <span className="font-mono text-[9px] text-[var(--muted)]">
                            {String(index + 1).padStart(2, '0')}
                          </span>
                          <span className="text-[13.5px]">{capabilityItem.title}</span>
                        </span>
                        <ArrowRight
                          className={`h-3.5 w-3.5 shrink-0 transition-transform duration-300 ${
                            isActive ? 'translate-x-1 text-[var(--brand)]' : ''
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="relative p-6 sm:p-9 lg:col-span-7">
                <div className="pointer-events-none absolute right-0 top-0 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(139,123,255,0.14),transparent_64%)] blur-2xl" />
                <span className="relative font-mono text-[9px] uppercase tracking-[0.16em] text-[var(--brand)]">
                  {String(activeCap + 1).padStart(2, '0')} · {meta.shortLabel}
                </span>
                <h3 className="display display-3 relative mt-3 max-w-[20ch] text-[var(--paper)]">
                  {capability.title}
                </h3>
                <p className="relative mt-4 max-w-[52ch] text-[14px] leading-relaxed text-[var(--muted)]">
                  {capability.detail}
                </p>

                <div className="relative mt-8 flex flex-col gap-4 border-t border-[color:var(--line)] pt-5 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-[var(--muted)]">
                      Formatos y entrega
                    </span>
                    <p className="mt-1 text-[12.5px] text-[rgba(233,230,223,0.85)]">{capability.formats}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth' })}
                    className="btn btn-paper h-11 shrink-0 px-5 text-[12.5px]"
                  >
                    Cotizar
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Otras disciplinas */}
      <section className="pb-16 sm:pb-24">
        <div className="wrap">
          <div className="flex items-end justify-between gap-6">
            <h2 className="display display-2 max-w-[16ch] text-[var(--paper)]">
              Seguir explorando el estudio
            </h2>
            <button
              type="button"
              onClick={() => navigateTo('/trabajos')}
              className="link-line hidden text-[12.5px] sm:inline-flex"
            >
              Ver todo
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            {others.map((category, index) => (
              <Reveal key={category.slug} delay={index * 70}>
                <button
                  type="button"
                  onClick={() => navigateTo(`/categoria/${category.slug}`)}
                  className="group relative block aspect-[4/5] w-full overflow-hidden rounded-[16px] border border-[color:var(--line)] text-left"
                >
                  <img
                    src={CATEGORY_IMAGE[category.slug] || CATEGORY_IMAGE.animacion}
                    alt={category.title}
                    loading="lazy"
                    className="h-full w-full object-cover opacity-75 transition duration-700 group-hover:scale-[1.04] group-hover:opacity-95"
                  />
                  <span className="absolute inset-0 bg-gradient-to-t from-[rgba(15,16,17,0.9)] via-[rgba(15,16,17,0.2)] to-transparent" />
                  <span className="absolute inset-x-4 bottom-4">
                    <span className="font-mono text-[8.5px] uppercase tracking-[0.14em] text-[var(--muted)]">
                      {category.turnaround}
                    </span>
                    <span className="mt-1 block text-[15px] text-[var(--paper)]">{category.title}</span>
                  </span>
                  <span className="absolute right-4 top-4 inline-flex h-8 w-8 items-center justify-center rounded-full border border-[rgba(233,230,223,0.25)] text-[var(--paper)] transition-colors group-hover:border-[var(--brand)] group-hover:bg-[var(--brand)] group-hover:text-[#0f1011]">
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <FaqContactSection />

      <WorkLightbox
        items={categoryProjects}
        index={lightbox}
        onClose={() => setLightbox(null)}
        onChange={(next) => setLightbox(next)}
      />

      {/* Lightbox de fotografía */}
      {activePhoto && photoIndex !== null && (
        <div
          className="fixed inset-0 z-[96] flex flex-col bg-[rgba(8,9,10,0.97)] backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
        >
          <div className="flex items-start justify-between gap-4 border-b border-[color:var(--line)] px-4 py-3 sm:px-8 sm:py-4">
            <div className="min-w-0">
              <div className="font-mono text-[9px] uppercase tracking-[0.16em] text-[var(--muted)]">
                <span className="text-[var(--brand)]">{String(photoIndex + 1).padStart(2, '0')}</span> /{' '}
                {String(photos.length).padStart(2, '0')} · {activePhoto.category}
              </div>
              <h2 className="mt-1 truncate text-[15px] text-[var(--paper)]">{activePhoto.title}</h2>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setPhotoIndex((photoIndex - 1 + photos.length) % photos.length)}
                aria-label="Foto anterior"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[color:var(--line)] text-[var(--paper)] transition-colors hover:border-[rgba(233,230,223,0.3)]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setPhotoIndex((photoIndex + 1) % photos.length)}
                aria-label="Foto siguiente"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[color:var(--line)] text-[var(--paper)] transition-colors hover:border-[rgba(233,230,223,0.3)]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setPhotoIndex(null)}
                aria-label="Cerrar"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[color:var(--line)] text-[var(--paper)] transition-colors hover:border-[var(--brand)] hover:text-[var(--brand)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="flex min-h-0 flex-1 items-center justify-center p-3 sm:p-8">
            <img
              src={activePhoto.imageUrl}
              alt={activePhoto.title}
              className="max-h-full max-w-full rounded-[8px] object-contain"
            />
          </div>

          <div className="flex flex-col gap-1 border-t border-[color:var(--line)] px-4 py-4 font-mono text-[9px] uppercase tracking-[0.12em] text-[var(--muted)] sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <span>{activePhoto.cameraSpecs}</span>
            <span>{activePhoto.description || activePhoto.category}</span>
          </div>
        </div>
      )}
    </div>
  );
};
