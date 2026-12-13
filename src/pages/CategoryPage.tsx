import React, { useMemo, useState } from 'react';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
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
import { DynamicGridGallery } from '../components/DynamicGridGallery';
import { ImageViewer } from '../components/ImageViewer';
import { IllustrationGrid } from '../components/IllustrationGrid';
import { getClientWorks } from '../data/clientWorks';
import { PHOTOGRAPHY_ITEMS } from '../data/photography';
import { FaqContactSection } from '../components/FaqContactSection';
import { useMediaQuery } from '../hooks/useMediaQuery';

interface CategoryPageProps {
  slug: CategorySlug;
}

/**
 * Página de disciplina: hero con estrellas y odómetros -> obras (retícula dinámica
 * en fotografía, obras + archivo por cliente en el resto) -> metodología -> contacto.
 */
export const CategoryPage: React.FC<CategoryPageProps> = ({ slug }) => {
  const { projects } = usePortfolio();
  const isPhotography = slug === 'fotografia';
  const isIllustration = slug === 'ilustracion';
  const isWideScreen = useMediaQuery('(min-width: 768px)');
  const [activePhotoIndex, setActivePhotoIndex] = useState<number | null>(null);
  const photographyItems = useMemo(
    () =>
      PHOTOGRAPHY_ITEMS.map((photo) => ({
        id: photo.id,
        src: photo.src,
        title: photo.title,
        alt: photo.alt
      })),
    []
  );

  const meta = getCategoryMeta(slug) || CATEGORY_DEFINITIONS[0];

  const categoryProjects = useMemo(
    () => projects.filter((p) => projectMatchesCategory(meta, p.category)),
    [projects, meta]
  );

  const featuredLeadProject = categoryProjects[0] || null;
  const remainingProjects = categoryProjects.length > 1 ? categoryProjects.slice(1) : categoryProjects;
  const hasWorks = categoryProjects.length > 0;
  /** Modelado 3D y Fotografía viven del archivo por cliente, sin bloque curado. */
  const showCuratedWorks =
    !isPhotography && !isIllustration && slug !== 'modelado-3d' && hasWorks;
  const clientGroups = useMemo(() => getClientWorks(slug), [slug]);
  const hasAnyWorks = hasWorks || clientGroups.length > 0;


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
                className="inline-flex items-center justify-center rounded-xl accent-gradient text-accent-ink hover:bg-none hover:bg-chrome-ink font-semibold text-sm px-7 py-3.5 transition-colors cursor-pointer"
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

      {/* ==================== 2. OBRAS SELECCIONADAS DE ESTA CATEGORÍA (EXACTO A STEP_61_SHOT_4 BOTTOM) ==================== */}
      <section id="obras-categoria" className="py-16 sm:py-24 px-3 sm:px-5 bg-paper border-t border-line">
        <div className="max-w-[1440px] mx-auto space-y-12">
          {/* Fotografía: retícula dinámica 3×2 con las fotos nombradas por contenido */}
          {isPhotography && (
            <div className="space-y-8">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div className="space-y-2">
                  <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-accent block">
                    FOTOGRAFÍA
                  </span>
                  <h2 className="font-display font-medium text-2xl sm:text-4xl text-ink tracking-tight">
                    Serie fotográfica
                  </h2>
                </div>
                <span className="text-xs text-ink/50 tabular">
                  {photographyItems.length} piezas
                </span>
              </div>

              {isWideScreen ? (
                <div className="h-[920px] sm:h-[1180px] lg:h-[1420px]">
                  <DynamicGridGallery
                    items={photographyItems}
                    columns={3}
                    expandFactor={1.55}
                    rounded="rounded-2xl"
                    showTitles
                    onItemClick={(_item, index) => setActivePhotoIndex(index)}
                    className="h-full"
                  />
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-3">
                  {photographyItems.map((photo, index) => (
                    <button
                      key={photo.id}
                      type="button"
                      onClick={() => setActivePhotoIndex(index)}
                      className="space-y-2 text-left cursor-pointer"
                      aria-label={`Ver ${photo.title} en grande`}
                    >
                      <div className="aspect-[4/3] rounded-xl overflow-hidden bg-surface">
                        <img
                          src={photo.src}
                          alt={photo.alt}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <span className="block text-xs text-ink/70 leading-snug">{photo.title}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {showCuratedWorks && (
            <div className="text-center max-w-3xl mx-auto space-y-2.5">
              <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-ink/50 block">
                OBRAS
              </span>
              <h2 className="font-display font-medium text-3xl sm:text-5xl lg:text-[54px] text-ink tracking-[-0.036em]">
                Trabajos seleccionados de {meta.shortLabel}
              </h2>
            </div>
          )}

          {/* Ilustración: 12 piezas en tarjetas con nombre y su ficha al abrir */}
          {isIllustration && (
            <div className="space-y-8">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div className="space-y-2 max-w-2xl">
                  <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-accent block">
                    ILUSTRACIÓN DIGITAL
                  </span>
                  <h2 className="font-display font-medium text-2xl sm:text-4xl text-ink tracking-tight">
                    Piezas ilustradas
                  </h2>
                  <p className="text-sm text-ink/60 leading-relaxed">
                    Ilustración conceptual, personajes y key art: color, luz y composición
                    resueltos para campaña, editorial y animación posterior.
                  </p>
                </div>
                <span className="text-xs text-ink/50 tabular shrink-0">12 piezas</span>
              </div>

              <IllustrationGrid />
            </div>
          )}

          {!isPhotography && !isIllustration &&
            (!hasAnyWorks ? (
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
                  className="inline-flex items-center justify-center rounded-xl accent-gradient text-accent-ink hover:bg-none hover:bg-chrome-ink font-semibold text-sm px-6 py-3.5 transition-colors cursor-pointer"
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
            ) : !showCuratedWorks ? null : (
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
            ))}

          {/* Archivo real por cliente: mini-carrusel por cada marca trabajada */}
          {!isPhotography && !isIllustration && clientGroups.length > 0 && (
            <div className={hasWorks ? 'pt-15 sm:pt-20 border-t border-line' : ''}>
              <ClientWorksSection category={slug} />
            </div>
          )}
        </div>
      </section>

      {/* ==================== 3. TARJETAS DE ENFOQUE (metodología, arriba del contacto) (EXACTO A STEP_61_SHOT_4 TOP) ==================== */}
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

      {/* ==================== 4. CONTACTO 3 CAMPOS (las FAQ solo viven en la página de inicio) ==================== */}
      <FaqContactSection showFaq={false} />

      {/* Visor a pantalla completa de la serie fotográfica */}
      {activePhotoIndex !== null && PHOTOGRAPHY_ITEMS[activePhotoIndex] && (
        <ImageViewer
          src={PHOTOGRAPHY_ITEMS[activePhotoIndex].src}
          alt={PHOTOGRAPHY_ITEMS[activePhotoIndex].alt}
          title={PHOTOGRAPHY_ITEMS[activePhotoIndex].title}
          eyebrow="Fotografía"
          counter={`${String(activePhotoIndex + 1).padStart(2, '0')} / ${String(
            PHOTOGRAPHY_ITEMS.length
          ).padStart(2, '0')}`}
          description={PHOTOGRAPHY_ITEMS[activePhotoIndex].description}
          onClose={() => setActivePhotoIndex(null)}
          onPrev={() =>
            setActivePhotoIndex((i) => ((i ?? 0) - 1 + PHOTOGRAPHY_ITEMS.length) % PHOTOGRAPHY_ITEMS.length)
          }
          onNext={() => setActivePhotoIndex((i) => ((i ?? 0) + 1) % PHOTOGRAPHY_ITEMS.length)}
        />
      )}
    </div>
  );
};
