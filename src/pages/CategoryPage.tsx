import React, { useMemo, useState } from 'react';
import { ArrowLeft, ArrowUpRight, ChevronLeft, ChevronRight, Plus, X } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { PhotoItem } from '../types';
import { getDirectThumbnailUrl } from '../utils/mediaUtils';
import { CATEGORY_DEFINITIONS, CategorySlug, getCategoryMeta, navigateTo } from '../utils/router';
import { FiveStarsBadge, OdometerNumber } from '../components/CosmosPrimitives';
import { StickyWorksStack } from '../components/StickyWorksStack';
import { FaqContactSection } from '../components/FaqContactSection';

const ModelShowcaseSection = React.lazy(() =>
  import('../components/ModelShowcaseSection').then((m) => ({ default: m.ModelShowcaseSection }))
);

interface CategoryPageProps {
  slug: CategorySlug;
}

/**
 * Página independiente de Categoría / Servicio — Réplica 1:1 de cosmos.studio/services/product-ux-ui-design:
 * Hero con 5 estrellas + Odómetros gigantes -> Split Acordeón + Preview -> 3 Tarjetas de Enfoque ->
 * Obras seleccionadas (Horizontal Split + Sticky Stack / Galería / Visor 3D WebGL) ->
 * 3 Etapas acotadas -> Comparativa Encaje Ideal vs No Encaje -> FAQ específico -> Categorías relacionadas -> Contacto.
 */
export const CategoryPage: React.FC<CategoryPageProps> = ({ slug }) => {
  const { projects, photos } = usePortfolio();
  const [activeCapIdx, setActiveCapIdx] = useState(0);
  const [selectedPhotoIdx, setSelectedPhotoIdx] = useState<number | null>(null);

  const meta = getCategoryMeta(slug) || CATEGORY_DEFINITIONS[0];

  const categoryProjects = useMemo(() => {
    if (!meta.projectCategory) return [];
    return projects.filter((p) => p.category === meta.projectCategory);
  }, [projects, meta.projectCategory]);

  const featuredLeadProject = categoryProjects[0] || null;
  const remainingProjects = categoryProjects.length > 1 ? categoryProjects.slice(1) : categoryProjects;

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
    <div className="bg-[#292626] text-[#F5F1EB]">
      {/* ==================== 1. HERO DEDICADO + 3 ODÓMETROS GIGANTES (EXACTO A STEP_57_SHOT_1) ==================== */}
      <section className="pt-8 sm:pt-12 pb-16 sm:pb-24 px-3 sm:px-5">
        <div className="max-w-[1440px] mx-auto space-y-12 sm:space-y-16">
          {/* Breadcrumb */}
          <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-3 text-xs text-[#F5F1EB]/60">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('/');
              }}
              className="inline-flex items-center gap-1.5 hover:text-[#ED8738] transition-colors"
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
                className="hover:text-[#ED8738] transition-colors"
              >
                Trabajos
              </a>
              <span className="text-[#F5F1EB]/30">/</span>
              <span className="text-[#F5F1EB]">{meta.shortLabel}</span>
            </div>
          </div>

          {/* Título monumental + Estrellas + CTAs */}
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <div className="flex justify-center">
              <FiveStarsBadge label={`${meta.eyebrow} · Producción directa`} />
            </div>

            <h1 className="font-display font-medium text-4xl sm:text-6xl lg:text-[68px] leading-[1.03] tracking-[-0.038em] text-[#F5F1EB]">
              {meta.headline}
            </h1>

            <p className="text-sm sm:text-base text-[#F5F1EB]/70 max-w-2xl mx-auto leading-relaxed">
              {meta.description}
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-3">
              <button
                type="button"
                onClick={() => scrollToId('contacto')}
                className="inline-flex items-center justify-center rounded-xl bg-[#ED8738] text-[#121010] hover:bg-[#F5F1EB] font-semibold text-sm px-7 py-3.5 transition-colors cursor-pointer"
              >
                Cotizar proyecto
              </button>
              <button
                type="button"
                onClick={() => scrollToId('obras-categoria')}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-[#121010] border border-[#F5F1EB]/16 hover:border-[#ED8738] text-sm font-medium text-[#F5F1EB]/90 hover:text-[#ED8738] transition-colors cursor-pointer"
              >
                <span>Ver obras de {meta.shortLabel}</span>
                <span className="w-5 h-5 rounded bg-[#F5F1EB] text-[#121010] inline-flex items-center justify-center">
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </button>
            </div>
          </div>

          {/* 3 Odómetros gigantes al pie del Hero (exacto a 500 / 12 / 60+ en Cosmos Service Hero) */}
          <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-dashed border-[#F5F1EB]/15">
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
      <section className="py-16 sm:py-24 px-3 sm:px-5 bg-[#121010] border-y border-[#F5F1EB]/10">
        <div className="max-w-[1280px] mx-auto space-y-12">
          <div className="max-w-2xl space-y-2.5">
            <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#ED8738] block">
              ALCANCE DE {meta.shortLabel.toUpperCase()}
            </span>
            <h2 className="font-display font-medium text-3xl sm:text-5xl text-[#F5F1EB] tracking-[-0.035em]">
              Servicios específicos en {meta.shortLabel}
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Izquierda (6 cols): Acordeón interactivo */}
            <div className="lg:col-span-6 divide-y divide-dashed divide-[#F5F1EB]/15 border-y border-dashed border-[#F5F1EB]/15">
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
                            isOpen ? 'text-[#ED8738]' : 'text-[#F5F1EB]/40'
                          }`}
                        >
                          0{idx + 1}
                        </span>
                        <h3
                          className={`font-display font-medium text-lg sm:text-xl transition-colors ${
                            isOpen ? 'text-[#F5F1EB]' : 'text-[#F5F1EB]/70 group-hover:text-[#F5F1EB]'
                          }`}
                        >
                          {cap.title}
                        </h3>
                      </div>
                      <Plus
                        className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-45 text-[#ED8738]' : 'text-[#F5F1EB]/45'
                        }`}
                      />
                    </button>

                    {isOpen && (
                      <div className="pt-3 pl-8 space-y-3 text-sm text-[#F5F1EB]/70 leading-relaxed">
                        <p>{cap.detail}</p>
                        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#292626] border border-[#F5F1EB]/10 text-xs text-[#ED8738]">
                          <span>Formatos:</span>
                          <span className="text-[#F5F1EB]/85">{cap.formats}</span>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Derecha (6 cols): Preview visual reactivo al acordeón activo */}
            <div className="lg:col-span-6 rounded-[24px] bg-[#292626] border border-[#F5F1EB]/12 p-5 sm:p-6 space-y-5">
              <div className="aspect-[16/10] w-full rounded-2xl overflow-hidden bg-[#121010] border border-[#F5F1EB]/10">
                <img
                  key={previewArtwork}
                  src={previewArtwork}
                  alt={activeCap.title}
                  className="w-full h-full object-cover page-transition"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <div>
                  <span className="text-[11px] uppercase tracking-[0.12em] text-[#ED8738] block">
                    Plazo estimado · {meta.turnaround}
                  </span>
                  <span className="font-display font-medium text-base text-[#F5F1EB]">
                    {activeCap.title}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => scrollToId('contacto')}
                  className="inline-flex items-center justify-center rounded-xl bg-[#ED8738] text-[#121010] hover:bg-[#F5F1EB] font-semibold text-xs px-4 py-2.5 transition-colors cursor-pointer"
                >
                  Cotizar proyecto
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 3. 3 TARJETAS DE ENFOQUE TÉCNICO (EXACTO A STEP_61_SHOT_4 TOP) ==================== */}
      <section className="py-16 sm:py-24 px-3 sm:px-5 bg-[#292626]">
        <div className="max-w-[1280px] mx-auto space-y-10">
          <div className="max-w-2xl space-y-2">
            <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#F5F1EB]/50 block">
              METODOLOGÍA
            </span>
            <h2 className="font-display font-medium text-3xl sm:text-5xl text-[#F5F1EB] tracking-[-0.035em]">
              Nuestro enfoque en {meta.shortLabel}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {meta.approachCards.map((card, idx) => (
              <div
                key={card.title}
                className="rounded-[22px] bg-[#121010] border border-[#F5F1EB]/10 hover:border-[#ED8738]/60 p-7 flex flex-col justify-between gap-8 transition-colors"
              >
                <span className="w-7 h-7 rounded-full bg-[#C62F38] text-[#F5F1EB] text-xs font-semibold inline-flex items-center justify-center tabular">
                  {idx + 1}
                </span>
                <div className="space-y-3">
                  <h3 className="font-display font-medium text-xl sm:text-2xl text-[#F5F1EB] leading-snug">
                    {card.title}
                  </h3>
                  <p className="text-sm text-[#F5F1EB]/65 leading-relaxed">{card.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== 4. OBRAS SELECCIONADAS DE ESTA CATEGORÍA (EXACTO A STEP_61_SHOT_4 BOTTOM) ==================== */}
      <section id="obras-categoria" className="py-16 sm:py-24 px-3 sm:px-5 bg-[#292626] border-t border-[#F5F1EB]/10">
        <div className="max-w-[1440px] mx-auto space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-2.5">
            <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#F5F1EB]/50 block">
              OBRAS
            </span>
            <h2 className="font-display font-medium text-3xl sm:text-5xl lg:text-[54px] text-[#F5F1EB] tracking-[-0.036em]">
              Trabajos seleccionados de {meta.shortLabel}
            </h2>
          </div>

          {slug === 'modelos-3d' ? (
            <div className="max-w-6xl mx-auto rounded-[24px] bg-[#121010] border border-[#F5F1EB]/12 p-5 sm:p-8">
              <React.Suspense
                fallback={
                  <div className="min-h-[440px] flex items-center justify-center text-sm text-[#F5F1EB]/70">
                    Inicializando visor WebGL 3D...
                  </div>
                }
              >
                <ModelShowcaseSection />
              </React.Suspense>
            </div>
          ) : slug === 'fotografia' ? (
            <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {photos.map((photo, idx) => (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => setSelectedPhotoIdx(idx)}
                  className="group w-full text-left block rounded-2xl overflow-hidden bg-[#121010] border border-[#F5F1EB]/12 hover:border-[#ED8738] transition-colors cursor-pointer"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#121010]">
                    <img
                      src={photo.imageUrl}
                      alt={photo.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="px-4 py-3.5 flex items-center justify-between gap-2 text-xs">
                    <span className="font-display font-medium text-[#F5F1EB] truncate">{photo.title}</span>
                    <span className="text-[#F5F1EB]/50 tabular shrink-0">{photo.category || 'Archivo'}</span>
                  </div>
                </button>
              ))}
            </div>
          ) : (
            <div className="space-y-12">
              {/* Tarjeta horizontal destacada estilo Cosmos ("Loamly: brand, product UX/UI...") */}
              {featuredLeadProject && (
                <div className="max-w-[1280px] mx-auto rounded-[26px] bg-[#121010] border border-[#F5F1EB]/14 p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  <div className="lg:col-span-5 space-y-5">
                    <span className="text-xs italic text-[#F5F1EB]/55 block tabular">
                      {featuredLeadProject.category} · {featuredLeadProject.year}
                    </span>
                    <h3 className="font-display font-medium text-2xl sm:text-4xl text-[#F5F1EB] leading-tight">
                      {featuredLeadProject.title}
                    </h3>
                    {featuredLeadProject.description && (
                      <p className="text-sm text-[#F5F1EB]/70 leading-relaxed">
                        {featuredLeadProject.description}
                      </p>
                    )}
                    <div className="flex flex-wrap gap-2">
                      {(featuredLeadProject.tags || []).map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 rounded-full bg-[#292626] border border-[#F5F1EB]/10 text-xs text-[#F5F1EB]/75"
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
                        className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#F5F1EB] text-[#121010] hover:bg-[#ED8738] font-semibold text-xs sm:text-sm transition-colors"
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
                    className="lg:col-span-7 group block aspect-[16/10] rounded-2xl overflow-hidden bg-[#292626] border border-[#F5F1EB]/12 hover:border-[#ED8738]/60 transition-colors"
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
        </div>
      </section>

      {/* ==================== 5. 3 ETAPAS ACOTADAS DE ENTREGA ==================== */}
      <section className="py-16 sm:py-24 px-3 sm:px-5 bg-[#121010] border-y border-[#F5F1EB]/10">
        <div className="max-w-[1280px] mx-auto space-y-12">
          <div className="max-w-3xl space-y-2.5">
            <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#ED8738] block">
              PROCESO ACOTADO
            </span>
            <h2 className="font-display font-medium text-3xl sm:text-5xl text-[#F5F1EB] tracking-[-0.035em]">
              Cada etapa claramente definida para mantener el control
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {meta.deliveryStages.map((stage) => (
              <div
                key={stage.step}
                className="rounded-[22px] bg-[#292626] border border-[#F5F1EB]/12 p-7 space-y-6"
              >
                <div className="flex items-center justify-between border-b border-dashed border-[#F5F1EB]/15 pb-4">
                  <span className="font-display font-medium text-xl text-[#F5F1EB]">{stage.title}</span>
                  <span className="text-xs font-semibold text-[#ED8738] tabular">{stage.step}</span>
                </div>
                <ul className="space-y-2.5 text-sm text-[#F5F1EB]/75">
                  {stage.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#ED8738] mt-2 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== 6. COMPARATIVA STRONG FIT vs NOT A FIT (EXACTO A STEP_61_SHOT_7) ==================== */}
      <section className="py-16 sm:py-24 px-3 sm:px-5 bg-[#292626]">
        <div className="max-w-[1160px] mx-auto space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#F5F1EB]/50 block">
              ANTES DE COTIZAR
            </span>
            <h2 className="font-display font-medium text-3xl sm:text-5xl text-[#F5F1EB] tracking-[-0.035em]">
              ¿Es JOVAS el socio indicado para tu proyecto de {meta.shortLabel}?
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {/* Tarjeta izquierda oscura: ENCAJE IDEAL */}
            <div className="rounded-[24px] bg-[#121010] border border-[#F5F1EB]/16 p-7 sm:p-10 space-y-7">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#292626] border border-[#F5F1EB]/14 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#F5F1EB]">
                <span className="w-2 h-2 rounded-full bg-[#ED8738]" aria-hidden="true" />
                <span>ENCAJE IDEAL</span>
              </span>

              <h3 className="font-display font-medium text-2xl sm:text-3xl text-[#F5F1EB]">
                Somos el socio adecuado si:
              </h3>

              <ol className="space-y-4">
                {meta.strongFit.map((point, idx) => (
                  <li key={point} className="flex items-start gap-4 text-sm text-[#F5F1EB]/80 leading-relaxed">
                    <span className="text-xs font-semibold text-[#ED8738] tabular pt-0.5 shrink-0">
                      0{idx + 1}
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ol>
            </div>

            {/* Tarjeta derecha atenuada: NO ES EL ENCAJE */}
            <div className="rounded-[24px] bg-[#121010]/55 border border-[#F5F1EB]/10 p-7 sm:p-10 space-y-7">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#292626]/80 border border-[#F5F1EB]/10 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#F5F1EB]/60">
                <span className="w-2 h-2 rounded-full bg-[#F5F1EB]/40" aria-hidden="true" />
                <span>NO ES EL ENCAJE</span>
              </span>

              <h3 className="font-display font-medium text-2xl sm:text-3xl text-[#F5F1EB]/80">
                Probablemente no somos la opción si:
              </h3>

              <ol className="space-y-4">
                {meta.notFit.map((point, idx) => (
                  <li key={point} className="flex items-start gap-4 text-sm text-[#F5F1EB]/60 leading-relaxed">
                    <span className="text-xs font-semibold text-[#F5F1EB]/40 tabular pt-0.5 shrink-0">
                      0{idx + 1}
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 7. OTRAS CATEGORÍAS RELACIONADAS ==================== */}
      <section className="py-12 sm:py-16 px-3 sm:px-5 bg-[#292626] border-t border-dashed border-[#F5F1EB]/14">
        <div className="max-w-[1280px] mx-auto space-y-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-display font-medium text-2xl sm:text-3xl text-[#F5F1EB]">
              Disciplinas que también puedes necesitar
            </h2>
            <a
              href="/trabajos"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('/trabajos');
              }}
              className="text-xs sm:text-sm text-[#ED8738] hover:text-[#F5F1EB] inline-flex items-center gap-1 transition-colors"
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
                className="group p-6 rounded-2xl bg-[#121010] border border-[#F5F1EB]/12 hover:border-[#ED8738] transition-colors flex flex-col justify-between gap-6"
              >
                <div className="flex items-center justify-between">
                  <span className="w-6 h-6 rounded-full bg-[#C62F38] text-[#F5F1EB] text-xs font-semibold inline-flex items-center justify-center tabular">
                    {cat.index}
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-[#F5F1EB]/45 group-hover:text-[#ED8738]" />
                </div>
                <div className="space-y-1.5">
                  <h3 className="font-display font-medium text-xl text-[#F5F1EB] group-hover:text-[#ED8738] transition-colors">
                    {cat.title}
                  </h3>
                  <p className="text-xs text-[#F5F1EB]/60 line-clamp-2 leading-relaxed">
                    {cat.description}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== 8. FAQ ESPECÍFICO + CONTACTO 3 CAMPOS ==================== */}
      <FaqContactSection
        customFaqs={meta.faqs}
        showAskAi={false}
        eyebrow={`PREGUNTAS SOBRE ${meta.shortLabel.toUpperCase()}`}
      />

      {/* Lightbox de fotografía */}
      {activePhoto && selectedPhotoIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          className="fixed inset-0 z-50 bg-[#121010]/95 flex items-center justify-center p-4"
          onClick={() => setSelectedPhotoIdx(null)}
        >
          <div
            className="relative max-w-5xl w-full rounded-2xl bg-[#121010] border border-[#F5F1EB]/18 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-3.5 border-b border-[#F5F1EB]/12 flex items-center justify-between gap-4">
              <span className="font-display font-medium text-sm text-[#F5F1EB] truncate">
                {activePhoto.title}
              </span>
              <button
                type="button"
                onClick={() => setSelectedPhotoIdx(null)}
                aria-label="Cerrar imagen"
                className="w-9 h-9 rounded-xl bg-[#292626] border border-[#F5F1EB]/15 text-[#F5F1EB] hover:border-[#ED8738] inline-flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="relative bg-[#121010] flex items-center justify-center max-h-[78vh]">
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
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#121010]/90 border border-[#F5F1EB]/20 text-[#F5F1EB] hover:border-[#ED8738] inline-flex items-center justify-center cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedPhotoIdx((selectedPhotoIdx + 1) % photos.length)}
                    aria-label="Foto siguiente"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#121010]/90 border border-[#F5F1EB]/20 text-[#F5F1EB] hover:border-[#ED8738] inline-flex items-center justify-center cursor-pointer"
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
