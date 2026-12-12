import React, { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { PhotoItem } from '../types';
import { CATEGORY_DEFINITIONS, CategorySlug, getCategoryMeta, navigateTo } from '../utils/router';
import { StickyWorksStack } from '../components/StickyWorksStack';
import { FaqContactSection } from '../components/FaqContactSection';

const ModelShowcaseSection = React.lazy(() =>
  import('../components/ModelShowcaseSection').then((m) => ({ default: m.ModelShowcaseSection }))
);

interface CategoryPageProps {
  slug: CategorySlug;
}

export const CategoryPage: React.FC<CategoryPageProps> = ({ slug }) => {
  const { projects, photos } = usePortfolio();
  const [activeCapIdx, setActiveCapIdx] = useState(0);
  const [selectedPhotoIdx, setSelectedPhotoIdx] = useState<number | null>(null);

  const meta = getCategoryMeta(slug) || CATEGORY_DEFINITIONS[0];

  const categoryProjects = useMemo(() => {
    if (!meta.projectCategory) return [];
    return projects.filter((p) => p.category === meta.projectCategory);
  }, [projects, meta.projectCategory]);

  const itemCount =
    slug === 'fotografia' ? photos.length : slug === 'modelos-3d' ? 3 : categoryProjects.length;

  const otherCategories = useMemo(
    () => CATEGORY_DEFINITIONS.filter((c) => c.slug !== slug).slice(0, 3),
    [slug]
  );

  const activeCap = meta.capabilities[activeCapIdx] || meta.capabilities[0];
  const activePhoto: PhotoItem | null =
    selectedPhotoIdx !== null && photos[selectedPhotoIdx] ? photos[selectedPhotoIdx] : null;

  const scrollToContact = () => {
    const el = document.getElementById('contacto');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="bg-[#292626] text-[#F5F1EB]">
      {/* 1. HERO DEDICADO DE CATEGORÍA (estilo cosmos.studio/services/...) */}
      <section className="pt-8 sm:pt-12 pb-12 sm:pb-16 px-3 sm:px-5">
        <div className="max-w-[1440px] mx-auto space-y-10">
          {/* Breadcrumb */}
          <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-3 text-xs text-[#F5F1EB]/60">
            <button
              type="button"
              onClick={() => navigateTo('/')}
              className="inline-flex items-center gap-1.5 hover:text-[#ED8738] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Inicio</span>
            </button>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => navigateTo('/trabajos')}
                className="hover:text-[#ED8738] transition-colors cursor-pointer"
              >
                Trabajos
              </button>
              <span className="text-[#F5F1EB]/30">/</span>
              <span className="text-[#F5F1EB]">{meta.shortLabel}</span>
            </div>
          </div>

          {/* Título + CTA único + 3 KPIs */}
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <span className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-[#ED8738]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C62F38]" aria-hidden="true" />
              <span>{meta.eyebrow}</span>
            </span>

            <h1 className="font-display font-semibold text-3xl sm:text-5xl lg:text-[56px] leading-[1.06] tracking-tight text-[#F5F1EB]">
              {meta.headline}
            </h1>

            <p className="text-sm sm:text-base text-[#F5F1EB]/70 max-w-2xl mx-auto leading-relaxed">
              {meta.description}
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <button
                type="button"
                onClick={scrollToContact}
                className="inline-flex items-center justify-center rounded-xl bg-[#ED8738] text-[#121010] hover:bg-[#F5F1EB] font-semibold text-sm px-7 py-3.5 transition-colors cursor-pointer"
              >
                Cotizar proyecto
              </button>
              <button
                type="button"
                onClick={() => navigateTo('/trabajos')}
                className="inline-flex items-center gap-1.5 px-5 py-3.5 rounded-xl bg-[#121010] border border-[#F5F1EB]/15 hover:border-[#ED8738] text-sm font-medium text-[#F5F1EB]/85 hover:text-[#ED8738] transition-colors cursor-pointer"
              >
                <span>Ver archivo completo</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Franja de 3 KPIs técnicos de esta categoría */}
          <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="rounded-2xl bg-[#121010] border border-[#F5F1EB]/12 p-5 sm:p-6">
              <span className="text-[11px] uppercase tracking-[0.1em] text-[#F5F1EB]/50 block mb-1">
                Obras en esta categoría
              </span>
              <span className="font-display font-semibold text-3xl text-[#ED8738] tabular">
                {itemCount}
              </span>
            </div>
            <div className="rounded-2xl bg-[#121010] border border-[#F5F1EB]/12 p-5 sm:p-6">
              <span className="text-[11px] uppercase tracking-[0.1em] text-[#F5F1EB]/50 block mb-1">
                Plazo habitual
              </span>
              <span className="font-display font-semibold text-3xl text-[#F5F1EB] tabular">
                {meta.turnaround}
              </span>
            </div>
            <div className="rounded-2xl bg-[#121010] border border-[#F5F1EB]/12 p-5 sm:p-6">
              <span className="text-[11px] uppercase tracking-[0.1em] text-[#F5F1EB]/50 block mb-1">
                Entregables estándar
              </span>
              <span className="font-display font-semibold text-xl sm:text-2xl text-[#F5F1EB] block pt-1">
                {meta.deliverableSummary}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SHOWCASE DE OBRAS REALES DE ESTA CATEGORÍA */}
      <section className="py-8 sm:py-14 px-3 sm:px-5">
        <div className="max-w-[1440px] mx-auto">
          {slug === 'modelos-3d' ? (
            <div className="rounded-[24px] bg-[#121010] border border-[#F5F1EB]/12 p-5 sm:p-8 lg:p-10">
              <React.Suspense
                fallback={
                  <div className="min-h-[460px] flex items-center justify-center text-sm text-[#F5F1EB]/75">
                    Cargando visor 3D WebGL interactivo...
                  </div>
                }
              >
                <ModelShowcaseSection />
              </React.Suspense>
            </div>
          ) : slug === 'fotografia' ? (
            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
              {photos.map((photo, idx) => (
                <article key={photo.id} className="group">
                  <button
                    type="button"
                    onClick={() => setSelectedPhotoIdx(idx)}
                    className="w-full text-left block rounded-2xl overflow-hidden bg-[#121010] border border-[#F5F1EB]/12 hover:border-[#ED8738] transition-colors cursor-pointer"
                  >
                    <div className="aspect-[4/3] w-full overflow-hidden bg-[#121010]">
                      <img
                        src={photo.imageUrl}
                        alt={photo.title}
                        loading={idx < 2 ? 'eager' : 'lazy'}
                        decoding="async"
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                      />
                    </div>
                    <div className="p-5 border-t border-dashed border-[#F5F1EB]/12 flex items-baseline justify-between gap-3">
                      <div className="min-w-0">
                        <h2 className="font-display font-medium text-lg text-[#F5F1EB] group-hover:text-[#ED8738] truncate transition-colors">
                          {photo.title}
                        </h2>
                        {photo.cameraSpecs && (
                          <p className="text-xs text-[#F5F1EB]/55 mt-0.5 tabular">{photo.cameraSpecs}</p>
                        )}
                      </div>
                      <span className="text-xs text-[#F5F1EB]/60 shrink-0">{photo.category}</span>
                    </div>
                  </button>
                </article>
              ))}
            </div>
          ) : (
            <StickyWorksStack projects={categoryProjects} />
          )}
        </div>
      </section>

      {/* 3. SELECTOR INTERACTIVO "QUÉ INCLUYE ESTA CATEGORÍA" (exacto al split de Cosmos /services/...) */}
      <section className="py-12 sm:py-16 px-3 sm:px-5">
        <div className="max-w-[1440px] mx-auto rounded-[24px] sm:rounded-[28px] bg-[#121010] border border-[#F5F1EB]/12 px-5 sm:px-10 lg:px-16 py-12 sm:py-16">
          <div className="max-w-5xl mx-auto space-y-10">
            <div className="space-y-2">
              <span className="text-xs font-medium uppercase tracking-[0.14em] text-[#ED8738] block">
                Alcance técnico
              </span>
              <h2 className="font-display font-semibold text-2xl sm:text-4xl text-[#F5F1EB]">
                Qué producimos en {meta.shortLabel}
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              {/* Lista interactiva izquierda */}
              <div className="lg:col-span-5 divide-y divide-dashed divide-[#F5F1EB]/15 border-y border-dashed border-[#F5F1EB]/15">
                {meta.capabilities.map((cap, idx) => {
                  const active = activeCapIdx === idx;
                  return (
                    <button
                      key={cap.title}
                      type="button"
                      onClick={() => setActiveCapIdx(idx)}
                      className={`w-full py-5 px-3 text-left flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                        active ? 'text-[#F5F1EB]' : 'text-[#F5F1EB]/55 hover:text-[#F5F1EB]'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className={`w-6 h-6 rounded-full text-xs font-semibold inline-flex items-center justify-center shrink-0 tabular ${
                            active ? 'bg-[#C62F38] text-[#F5F1EB]' : 'bg-[#292626] text-[#F5F1EB]/60'
                          }`}
                        >
                          {idx + 1}
                        </span>
                        <span className="font-display font-medium text-base sm:text-lg truncate">
                          {cap.title}
                        </span>
                      </div>
                      <ArrowRight
                        className={`w-4 h-4 shrink-0 transition-transform ${
                          active ? 'text-[#ED8738] translate-x-1' : 'opacity-40'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              {/* Tarjeta de detalle derecha */}
              <div className="lg:col-span-7 rounded-2xl bg-[#292626] border border-[#F5F1EB]/12 p-6 sm:p-8 flex flex-col justify-between gap-6">
                <div className="space-y-4">
                  <span className="inline-block px-3 py-1 rounded-lg bg-[#121010] border border-[#ED8738]/40 text-[11px] font-medium text-[#ED8738]">
                    0{activeCapIdx + 1} · {meta.shortLabel}
                  </span>
                  <h3 className="font-display font-semibold text-2xl text-[#F5F1EB]">
                    {activeCap.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#F5F1EB]/75 leading-relaxed">
                    {activeCap.detail}
                  </p>
                </div>

                <div className="pt-5 border-t border-dashed border-[#F5F1EB]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="text-xs text-[#F5F1EB]/65">
                    <span className="text-[#F5F1EB]/45 uppercase tracking-wider block mb-0.5">
                      Formatos y entrega
                    </span>
                    <span className="text-[#F5F1EB] font-medium">{activeCap.formats}</span>
                  </div>

                  <button
                    type="button"
                    onClick={scrollToContact}
                    className="inline-flex items-center justify-center rounded-xl bg-[#ED8738] text-[#121010] hover:bg-[#F5F1EB] font-semibold text-xs sm:text-sm px-5 py-3 transition-colors shrink-0 cursor-pointer"
                  >
                    Cotizar proyecto
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. OTRAS CATEGORÍAS */}
      <section className="py-8 px-3 sm:px-5">
        <div className="max-w-5xl mx-auto space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="font-display font-semibold text-xl sm:text-2xl text-[#F5F1EB]">
              Explorar otras disciplinas
            </h2>
            <button
              type="button"
              onClick={() => navigateTo('/trabajos')}
              className="text-xs sm:text-sm font-medium text-[#ED8738] hover:text-[#F5F1EB] inline-flex items-center gap-1 cursor-pointer"
            >
              <span>Ver todas</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {otherCategories.map((cat) => (
              <button
                key={cat.slug}
                type="button"
                onClick={() => navigateTo(`/categoria/${cat.slug}`)}
                className="group p-5 rounded-2xl bg-[#121010] border border-[#F5F1EB]/12 hover:border-[#ED8738] text-left transition-colors cursor-pointer space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11px] uppercase tracking-[0.1em] text-[#F5F1EB]/50">
                    {cat.turnaround}
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-[#F5F1EB]/50 group-hover:text-[#ED8738]" />
                </div>
                <h3 className="font-display font-medium text-lg text-[#F5F1EB] group-hover:text-[#ED8738] transition-colors">
                  {cat.title}
                </h3>
                <p className="text-xs text-[#F5F1EB]/60 line-clamp-2 leading-relaxed">
                  {cat.description}
                </p>
              </button>
            ))}
          </div>
        </div>
      </section>

      <FaqContactSection />

      {/* Lightbox de fotografía */}
      {activePhoto && selectedPhotoIdx !== null && (
        <div
          className="fixed inset-0 z-50 bg-[#121010]/95 flex flex-col justify-between p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
        >
          <div className="flex items-center justify-between gap-4 border-b border-dashed border-[#F5F1EB]/15 pb-4">
            <div className="min-w-0">
              <p className="font-display font-medium text-base sm:text-lg text-[#F5F1EB] truncate">
                {activePhoto.title}
              </p>
              <p className="text-xs text-[#F5F1EB]/60 tabular">
                {activePhoto.category}
                {activePhoto.cameraSpecs ? ` · ${activePhoto.cameraSpecs}` : ''}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setSelectedPhotoIdx(null)}
              className="w-10 h-10 rounded-xl border border-[#F5F1EB]/20 text-[#F5F1EB] hover:border-[#ED8738] hover:text-[#ED8738] flex items-center justify-center cursor-pointer"
              aria-label="Cerrar imagen"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="relative flex-1 min-h-0 flex items-center justify-center py-4">
            <img
              src={activePhoto.imageUrl}
              alt={activePhoto.title}
              className="max-h-full max-w-full rounded-xl object-contain"
            />
          </div>

          <div className="flex items-center justify-between border-t border-dashed border-[#F5F1EB]/15 pt-4 text-xs text-[#F5F1EB]/70 tabular">
            <span>
              {selectedPhotoIdx + 1} / {photos.length}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setSelectedPhotoIdx((selectedPhotoIdx - 1 + photos.length) % photos.length)
                }
                className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl border border-[#F5F1EB]/20 hover:border-[#ED8738] text-[#F5F1EB] cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Anterior</span>
              </button>
              <button
                type="button"
                onClick={() => setSelectedPhotoIdx((selectedPhotoIdx + 1) % photos.length)}
                className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl border border-[#F5F1EB]/20 hover:border-[#ED8738] text-[#F5F1EB] cursor-pointer"
              >
                <span>Siguiente</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
