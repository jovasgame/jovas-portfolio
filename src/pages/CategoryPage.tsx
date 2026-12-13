import React, { useMemo, useState } from 'react';
import { ArrowLeft, ArrowUpRight, ChevronLeft, ChevronRight, Plus, X } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { PhotoItem } from '../types';
import { getDirectThumbnailUrl } from '../utils/mediaUtils';
import {
  CATEGORY_DEFINITIONS,
  CategorySlug,
  getCategoryMeta,
  navigateTo,
  projectMatchesCategory
} from '../utils/router';
import { FiveStarsBadge, OdometerNumber } from '../components/CosmosPrimitives';
import { StickyWorksStack } from '../components/StickyWorksStack';
import { ClientWorksSection } from '../components/ClientWorksSection';
import { getClientWorks } from '../data/clientWorks';
import { FaqContactSection } from '../components/FaqContactSection';

interface CategoryPageProps {
  slug: CategorySlug;
}

/**
 * Página independiente de Categoría / Servicio — Réplica 1:1 de cosmos.studio/services/product-ux-ui-design:
 * Hero con 5 estrellas + Odómetros gigantes -> Split Acordeón + Preview -> 3 Tarjetas de Enfoque ->
 * Obras seleccionadas (Horizontal Split + Sticky Stack / Galería) ->
 * 3 Etapas acotadas -> Categorías relacionadas -> Contacto.
 */
export const CategoryPage: React.FC<CategoryPageProps> = ({ slug }) => {
  const { projects, photos } = usePortfolio();
  const [activeCapIdx, setActiveCapIdx] = useState(0);
  const [selectedPhotoIdx, setSelectedPhotoIdx] = useState<number | null>(null);

  const meta = getCategoryMeta(slug) || CATEGORY_DEFINITIONS[0];

  const categoryProjects = useMemo(
    () => projects.filter((p) => projectMatchesCategory(meta, p.category)),
    [projects, meta]
  );

  const featuredLeadProject = categoryProjects[0] || null;
  const remainingProjects = categoryProjects.length > 1 ? categoryProjects.slice(1) : categoryProjects;
  const hasWorks = slug === 'fotografia' ? photos.length > 0 : categoryProjects.length > 0;
  const clientGroups = useMemo(() => getClientWorks(slug), [slug]);
  const hasAnyWorks = hasWorks || clientGroups.length > 0;

  const previewArtwork = useMemo(() => {
    if (slug === 'fotografia') {
      return photos[activeCapIdx % Math.max(1, photos.length)]?.imageUrl || '/images/extracted-04.jpg';
    }
    if (categoryProjects.length > 0) {
      const p = categoryProjects[activeCapIdx % categoryProjects.length];
      return getDirectThumbnailUrl(p.imageUrl || p.videoUrl, p.category);
    }
    return '/images/extracted-01.jpg';
  }, [slug, photos, categoryProjects, activeCapIdx]);

  const otherCategories = useMemo(
    () => CATEGORY_DEFINITIONS.filter((c) => c.slug !== slug).slice(0, 3),
    [slug]
  );

  const activeCap = meta.capabilities[activeCapIdx] || meta.capabilities[0];
  const activePhoto: PhotoItem | null =
    selectedPhotoIdx !== null && photos[selectedPhotoIdx] ? photos[selectedPhotoIdx] : null;

  const scrollToId = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="bg-paper text-ink">
      {/* ==================== 1. HERO DEDICADO + 3 ODÓMETROS GIGANTES (EXACTO A STEP_57_SHOT_1) ==================== */}
      <section className="pt-8 sm:pt-12 pb-16 sm:pb-24 px-3 sm:px-5">
        <div className="max-w-[1440px] mx-auto space-y-12 sm:space-y-16">
          {/* Breadcrumb */}
          <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-3 text-xs text-ink/60">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('/');
              }}
              className="inline-flex items-center gap-1.5 hover:text-accent transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Inicio</span>
            </a>
            <div className="flex items-center gap-2">
              <a
                href="/trabajos"
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo('/trabajos');
                }}
                className="hover:text-accent transition-colors"
              >
                Trabajos
              </a>
              <span className="text-ink/30">/</span>
              <span className="text-ink">{meta.shortLabel}</span>
            </div>
          </div>

          {/* Título monumental + Estrellas + CTAs */}
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <div className="flex justify-center">
              <FiveStarsBadge label={`${meta.eyebrow} · Producción directa`} />
            </div>

            <h1 className="font-display font-medium text-4xl sm:text-6xl lg:text-[68px] leading-[1.03] tracking-[-0.038em] text-ink">
              {meta.headline}
            </h1>

            <p className="text-sm sm:text-base text-ink/70 max-w-2xl mx-auto leading-relaxed">
              {meta.description}
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-3">
              <button
                type="button"
                onClick={() => scrollToId('contacto')}
                className="inline-flex items-center justify-center rounded-xl bg-accent text-accent-ink hover:bg-chrome-ink font-semibold text-sm px-7 py-3.5 transition-colors cursor-pointer"
              >
                Cotizar proyecto
              </button>
              <button
                type="button"
                onClick={() => scrollToId(hasAnyWorks ? 'obras-categoria' : 'metodologia')}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-surface border border-line hover:border-accent text-sm font-medium text-ink/90 hover:text-accent transition-colors cursor-pointer"
              >
                <span>
                  {hasAnyWorks ? `Ver obras de ${meta.shortLabel}` : `Ver enfoque de ${meta.shortLabel}`}
                </span>
                <span className="w-5 h-5 rounded bg-ink text-paper inline-flex items-center justify-center">
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </button>
            </div>
          </div>

          {/* 3 Odómetros gigantes al pie del Hero (exacto a 500 / 12 / 60+ en Cosmos Service Hero) */}
          <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-dashed border-line">
            {meta.odometerStats.map((stat) => (
              <OdometerNumber
                key={stat.label}
                value={stat.value}
                suffix={stat.suffix}
                label={stat.label}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ==================== 2. ACORDEÓN INTERACTIVO + PREVIEW VISUAL (EXACTO A COSMOS DX SPLIT) ==================== */}
      <section className="py-16 sm:py-24 px-3 sm:px-5 bg-surface border-y border-line">
        <div className="max-w-[1280px] mx-auto space-y-12">
          <div className="max-w-2xl space-y-2.5">
            <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-accent block">
              ALCANCE DE {meta.shortLabel.toUpperCase()}
            </span>
            <h2 className="font-display font-medium text-3xl sm:text-5xl text-ink tracking-[-0.035em]">
              Servicios específicos en {meta.shortLabel}
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Izquierda (6 cols): Acordeón interactivo */}
            <div className="lg:col-span-6 divide-y divide-dashed divide-line border-y border-dashed border-line">
              {meta.capabilities.map((cap, idx) => {
                const isOpen = idx === activeCapIdx;
                return (
                  <div key={cap.title} className="py-5">
                    <button
                      type="button"
                      onClick={() => setActiveCapIdx(idx)}
                      aria-expanded={isOpen}
                      className="w-full flex items-center justify-between gap-4 text-left cursor-pointer group"
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <span
                          className={`text-xs font-semibold tabular shrink-0 ${
                            isOpen ? 'text-accent' : 'text-ink/40'
                          }`}
                        >
                          0{idx + 1}
                        </span>
                        <h3
                          className={`font-display font-medium text-lg sm:text-xl transition-colors ${
                            isOpen ? 'text-ink' : 'text-ink/70 group-hover:text-ink'
                          }`}
                        >
                          {cap.title}
                        </h3>
                      </div>
                      <Plus
                        className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-45 text-accent' : 'text-ink/45'
                        }`}
                      />
                    </button>

                    {isOpen && (
                      <div className="pt-3 pl-8 space-y-3 text-sm text-ink/70 leading-relaxed">
                        <p>{cap.detail}</p>
                        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-paper text-xs text-accent">
                          <span>Formatos:</span>
                          <span className="text-ink/85">{cap.formats}</span>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Derecha (6 cols): Preview visual reactivo al acordeón activo */}
            <div className="lg:col-span-6 rounded-[24px] bg-paper p-5 sm:p-6 space-y-5">
              <div className="aspect-[16/10] w-full rounded-2xl overflow-hidden bg-surface">
                <img
                  key={previewArtwork}
                  src={previewArtwork}
                  alt={activeCap.title}
                  className="w-full h-full object-cover page-transition"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <div>
                  <span className="text-[11px] uppercase tracking-[0.12em] text-accent block">
                    Plazo estimado · {meta.turnaround}
                  </span>
                  <span className="font-display font-medium text-base text-ink">
                    {activeCap.title}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => scrollToId('contacto')}
                  className="inline-flex items-center justify-center rounded-xl bg-accent text-accent-ink hover:bg-chrome-ink font-semibold text-xs px-4 py-2.5 transition-colors cursor-pointer"
                >
                  Cotizar proyecto
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 3. 3 TARJETAS DE ENFOQUE TÉCNICO (EXACTO A STEP_61_SHOT_4 TOP) ==================== */}
      <section id="metodologia" className="py-16 sm:py-24 px-3 sm:px-5 bg-paper">
        <div className="max-w-[1280px] mx-auto space-y-10">
          <div className="max-w-2xl space-y-2">
            <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-ink/50 block">
              METODOLOGÍA
            </span>
            <h2 className="font-display font-medium text-3xl sm:text-5xl text-ink tracking-[-0.035em]">
              Nuestro enfoque en {meta.shortLabel}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {meta.approachCards.map((card, idx) => (
              <div
                key={card.title}
                className="rounded-[22px] bg-surface border border-line hover:border-accent/60 p-7 flex flex-col justify-between gap-8 transition-colors"
              >
                <span className="w-7 h-7 rounded-full bg-crimson text-chrome-ink text-xs font-semibold inline-flex items-center justify-center tabular">
                  {idx + 1}
                </span>
                <div className="space-y-3">
                  <h3 className="font-display font-medium text-xl sm:text-2xl text-ink leading-snug">
                    {card.title}
                  </h3>
                  <p className="text-sm text-ink/65 leading-relaxed">{card.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== 4. OBRAS SELECCIONADAS DE ESTA CATEGORÍA (EXACTO A STEP_61_SHOT_4 BOTTOM) ==================== */}
      <section id="obras-categoria" className="py-16 sm:py-24 px-3 sm:px-5 bg-paper border-t border-line">
        <div className="max-w-[1440px] mx-auto space-y-12">
          {hasWorks && (
            <div className="text-center max-w-3xl mx-auto space-y-2.5">
              <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-ink/50 block">
                OBRAS
              </span>
              <h2 className="font-display font-medium text-3xl sm:text-5xl lg:text-[54px] text-ink tracking-[-0.036em]">
                Trabajos seleccionados de {meta.shortLabel}
              </h2>
            </div>
          )}

          {!hasAnyWorks ? (
            <div className="max-w-3xl mx-auto rounded-[26px] bg-surface p-8 sm:p-12 text-center space-y-5">
              <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-accent block">
                ARCHIVO EN CURADURÍA
              </span>
              <h2 className="font-display font-medium text-2xl sm:text-4xl text-ink leading-tight">
                Las obras de {meta.shortLabel} se publican por selección
              </h2>
              <p className="text-sm text-ink/70 leading-relaxed max-w-xl mx-auto">
                Mientras el archivo público de esta disciplina termina de curarse, puedes revisar los
                proyectos activos en el archivo completo o solicitar casos privados por correo.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => scrollToId('contacto')}
                  className="inline-flex items-center justify-center rounded-xl bg-accent text-accent-ink hover:bg-chrome-ink font-semibold text-sm px-6 py-3.5 transition-colors cursor-pointer"
                >
                  Solicitar casos privados
                </button>
                <a
                  href="/trabajos"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo('/trabajos');
                  }}
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-paper border border-line hover:border-accent text-sm font-medium text-ink hover:text-accent transition-colors"
                >
                  <span>Ver archivo completo</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          ) : !hasWorks ? null : slug === 'fotografia' ? (
            <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {photos.map((photo, idx) => (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => setSelectedPhotoIdx(idx)}
                  className="group w-full text-left block rounded-2xl overflow-hidden bg-surface border border-line hover:border-accent transition-colors cursor-pointer"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-surface">
                    <img
                      src={photo.imageUrl}
                      alt={photo.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="px-4 py-3.5 flex items-center justify-between gap-2 text-xs">
                    <span className="font-display font-medium text-ink truncate">{photo.title}</span>
                    <span className="text-ink/50 tabular shrink-0">{photo.category || 'Archivo'}</span>
                  </div>
                </button>
              ))}
            </div>
          ) : (
            <div className="space-y-12">
              {/* Tarjeta horizontal destacada estilo Cosmos ("Loamly: brand, product UX/UI...") */}
              {featuredLeadProject && (
                <div className="max-w-[1280px] mx-auto rounded-[26px] bg-surface p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  <div className="lg:col-span-5 space-y-5">
                    <span className="text-xs italic text-ink/55 block tabular">
                      {featuredLeadProject.category} · {featuredLeadProject.year}
                    </span>
                    <h3 className="font-display font-medium text-2xl sm:text-4xl text-ink leading-tight">
                      {featuredLeadProject.title}
                    </h3>
                    {featuredLeadProject.description && (
                      <p className="text-sm text-ink/70 leading-relaxed">
                        {featuredLeadProject.description}
                      </p>
                    )}
                    <div className="flex flex-wrap gap-2">
                      {(featuredLeadProject.tags || []).map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 rounded-full bg-paper text-xs text-ink/75"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="pt-2">
                      <a
                        href={`/proyecto/${encodeURIComponent(featuredLeadProject.id)}`}
                        onClick={(e) => {
                          e.preventDefault();
                          navigateTo(`/proyecto/${encodeURIComponent(featuredLeadProject.id)}`);
                        }}
                        className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-ink text-paper hover:bg-accent hover:text-accent-ink font-semibold text-xs sm:text-sm transition-colors"
                      >
                        <span>Ver caso de estudio</span>
                        <ArrowUpRight className="w-4 h-4" />
                      </a>
                    </div>
                  </div>

                  <a
                    href={`/proyecto/${encodeURIComponent(featuredLeadProject.id)}`}
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo(`/proyecto/${encodeURIComponent(featuredLeadProject.id)}`);
                    }}
                    className="lg:col-span-7 group block aspect-[16/10] rounded-2xl overflow-hidden bg-paper border border-line hover:border-accent/60 transition-colors"
                  >
                    <img
                      src={getDirectThumbnailUrl(
                        featuredLeadProject.imageUrl || featuredLeadProject.videoUrl,
                        featuredLeadProject.category
                      )}
                      alt={featuredLeadProject.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </a>
                </div>
              )}

              {/* Resto de obras de esta categoría en StickyWorksStack con efecto overlap */}
              {remainingProjects.length > 0 && <StickyWorksStack projects={remainingProjects} />}
            </div>
          )}

          {/* Archivo real por cliente: mini-carrusel por cada marca trabajada */}
          {clientGroups.length > 0 && (
            <div className={hasWorks ? 'pt-15 sm:pt-20 border-t border-line' : ''}>
              <ClientWorksSection category={slug} />
            </div>
          )}
        </div>
      </section>

      {/* ==================== 5. OTRAS CATEGORÍAS RELACIONADAS ==================== */}
      <section className="py-12 sm:py-16 px-3 sm:px-5 bg-paper border-t border-dashed border-line">
        <div className="max-w-[1280px] mx-auto space-y-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-display font-medium text-2xl sm:text-3xl text-ink">
              Disciplinas que también puedes necesitar
            </h2>
            <a
              href="/trabajos"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('/trabajos');
              }}
              className="text-xs sm:text-sm text-accent hover:text-ink inline-flex items-center gap-1 transition-colors"
            >
              <span>Ver archivo completo</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {otherCategories.map((cat) => (
              <a
                key={cat.slug}
                href={`/categoria/${cat.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo(`/categoria/${cat.slug}`);
                }}
                className="group p-6 rounded-2xl bg-surface border border-line hover:border-accent transition-colors flex flex-col justify-between gap-6"
              >
                <div className="flex items-center justify-between">
                  <span className="w-6 h-6 rounded-full bg-crimson text-chrome-ink text-xs font-semibold inline-flex items-center justify-center tabular">
                    {cat.index}
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-ink/45 group-hover:text-accent" />
                </div>
                <div className="space-y-1.5">
                  <h3 className="font-display font-medium text-xl text-ink group-hover:text-accent transition-colors">
                    {cat.title}
                  </h3>
                  <p className="text-xs text-ink/60 line-clamp-2 leading-relaxed">
                    {cat.description}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== 6. CONTACTO 3 CAMPOS (las FAQ solo viven en la página de inicio) ==================== */}
      <FaqContactSection showFaq={false} />

      {/* Lightbox de fotografía */}
      {activePhoto && selectedPhotoIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          className="fixed inset-0 z-50 bg-surface/95 flex items-center justify-center p-4"
          onClick={() => setSelectedPhotoIdx(null)}
        >
          <div
            className="relative max-w-5xl w-full rounded-2xl bg-surface overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-3.5 border-b border-line flex items-center justify-between gap-4">
              <span className="font-display font-medium text-sm text-ink truncate">
                {activePhoto.title}
              </span>
              <button
                type="button"
                onClick={() => setSelectedPhotoIdx(null)}
                aria-label="Cerrar imagen"
                className="w-9 h-9 rounded-xl bg-paper border border-line text-ink hover:border-accent inline-flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="relative bg-surface flex items-center justify-center max-h-[78vh]">
              <img
                src={activePhoto.imageUrl}
                alt={activePhoto.title}
                className="max-h-[75vh] w-auto object-contain"
              />
              {photos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => setSelectedPhotoIdx((selectedPhotoIdx - 1 + photos.length) % photos.length)}
                    aria-label="Foto anterior"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-surface/90 border border-line text-ink hover:border-accent inline-flex items-center justify-center cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedPhotoIdx((selectedPhotoIdx + 1) % photos.length)}
                    aria-label="Foto siguiente"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-surface/90 border border-line text-ink hover:border-accent inline-flex items-center justify-center cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
