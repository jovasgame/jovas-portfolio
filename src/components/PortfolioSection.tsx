import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Play, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { PhotoItem, Project } from '../types';
import { getDirectThumbnailUrl } from '../utils/mediaUtils';

const ModelShowcaseSection = React.lazy(() =>
  import('./ModelShowcaseSection').then((m) => ({ default: m.ModelShowcaseSection }))
);

type PortfolioTab = 'Todos' | 'Animación' | 'Modelado 3D' | 'Ilustración' | 'Arte Conceptual' | 'Fotografía' | 'Modelos 3D';

const TABS: PortfolioTab[] = [
  'Todos',
  'Animación',
  'Modelado 3D',
  'Ilustración',
  'Arte Conceptual',
  'Fotografía',
  'Modelos 3D'
];

export const PortfolioSection: React.FC = () => {
  const { projects, photos, setSelectedProjectForModal } = usePortfolio();
  const [activeTab, setActiveTab] = useState<PortfolioTab>('Todos');
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState<number | null>(null);

  const filteredProjects = useMemo(() => {
    if (activeTab === 'Fotografía' || activeTab === 'Modelos 3D') return [];
    if (activeTab === 'Todos') return projects;
    return projects.filter((p) => p.category === activeTab);
  }, [projects, activeTab]);

  // Selección editorial: hasta 6 destacados arriba + el resto en tabla archivo estilo mb.studio
  const { featuredProjects, archiveProjects } = useMemo(() => {
    const starred = filteredProjects.filter((p) => p.featured);
    const nonStarred = filteredProjects.filter((p) => !p.featured);
    const ordered = [...starred, ...nonStarred];
    const featured = ordered.slice(0, 6);
    const featuredIds = new Set(featured.map((p) => p.id));
    const archive = ordered.filter((p) => !featuredIds.has(p.id));
    return { featuredProjects: featured, archiveProjects: archive };
  }, [filteredProjects]);

  const getTabCount = (tab: PortfolioTab): number => {
    if (tab === 'Todos') return projects.length;
    if (tab === 'Fotografía') return photos.length;
    if (tab === 'Modelos 3D') return 3;
    return projects.filter((p) => p.category === tab).length;
  };

  const openProject = (project: Project) => {
    setSelectedProjectForModal(project);
  };

  const activePhoto: PhotoItem | null =
    selectedPhotoIndex !== null && photos[selectedPhotoIndex] ? photos[selectedPhotoIndex] : null;

  return (
    <section
      id="proyectos"
      className="bg-[#292626] text-[#F5F1EB] border-t border-[#F5F1EB]/15 py-16 sm:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Encabezado de sección */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3">
            <div className="flex items-center gap-2.5 text-xs font-medium uppercase tracking-[0.1em] text-[#ED8738] tabular">
              <span className="inline-block w-1.5 h-1.5 bg-[#ED8738]" aria-hidden="true" />
              <span>01 / Trabajo seleccionado</span>
            </div>
            <h2 className="font-display font-semibold text-[clamp(1.75rem,3.6vw,3rem)] leading-[1.08] text-[#F5F1EB]">
              Proyectos
            </h2>
            <p className="text-sm sm:text-base text-[#F5F1EB]/70 max-w-xl">
              Selección de animación comercial, identidad en movimiento, modelado 3D e ilustración aplicada.
            </p>
          </div>
        </div>

        {/* Barra plana de filtros (mobile scroll horizontal limpio) */}
        <div className="border-y border-[#F5F1EB]/15 overflow-x-auto no-scrollbar">
          <div className="flex items-center gap-1 min-w-max py-1" role="tablist" aria-label="Filtrar portafolio">
            {TABS.map((tab) => {
              const isActive = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab)}
                  className={`relative px-3.5 py-3 text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap tabular ${
                    isActive
                      ? 'text-[#ED8738]'
                      : 'text-[#F5F1EB]/70 hover:text-[#F5F1EB]'
                  }`}
                >
                  <span>{tab}</span>
                  <span className="ml-1.5 text-[11px] opacity-60">({getTabCount(tab)})</span>
                  {isActive && (
                    <span className="absolute bottom-0 left-3.5 right-3.5 h-[2px] bg-[#ED8738]" aria-hidden="true" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* VISTA 1: PROYECTOS REALES (Destacados planos + Archivo en lista 1px) */}
        {activeTab !== 'Fotografía' && activeTab !== 'Modelos 3D' && (
          <div className="space-y-16">
            {/* Grilla editorial de destacados (sin sombras, rectángulos planos) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-12">
              {featuredProjects.map((project) => {
                const thumb = getDirectThumbnailUrl(project.imageUrl || project.videoUrl, project.category);
                const isVideo = Boolean(project.videoUrl);
                return (
                  <article key={project.id} className="group">
                    <button
                      type="button"
                      onClick={() => openProject(project)}
                      className="w-full text-left block cursor-pointer"
                    >
                      <div className="relative aspect-[16/10] w-full bg-[#121010] border border-[#F5F1EB]/12 overflow-hidden">
                        <img
                          src={thumb}
                          alt={project.title}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                        />
                        {isVideo && (
                          <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 bg-[#121010] border border-[#F5F1EB]/25 px-2.5 py-1 text-[11px] font-medium text-[#F5F1EB]">
                            <Play className="w-3 h-3 fill-[#ED8738] text-[#ED8738]" />
                            <span>Video</span>
                          </span>
                        )}
                      </div>

                      <div className="pt-4 space-y-1.5">
                        <div className="flex items-center justify-between gap-4 text-xs text-[#F5F1EB]/60 tabular">
                          <span>{project.category}</span>
                          <span>{project.year}</span>
                        </div>

                        <div className="flex items-start justify-between gap-3">
                          <h3 className="font-display font-medium text-lg sm:text-xl text-[#F5F1EB] group-hover:text-[#ED8738] transition-colors">
                            {project.title}
                          </h3>
                          <ArrowUpRight className="w-4 h-4 text-[#F5F1EB]/50 group-hover:text-[#ED8738] shrink-0 mt-1 transition-colors" />
                        </div>

                        {project.description && (
                          <p className="text-sm text-[#F5F1EB]/70 line-clamp-2 leading-relaxed">
                            {project.description}
                          </p>
                        )}
                      </div>
                    </button>
                  </article>
                );
              })}
            </div>

            {/* Archivo completo (tabla minimalista 1px estilo mb.studio) */}
            {archiveProjects.length > 0 && (
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-4 pb-2">
                  <h3 className="font-display font-medium text-lg sm:text-xl text-[#F5F1EB]">
                    Archivo de producción
                  </h3>
                  <span className="text-xs text-[#F5F1EB]/60 tabular">
                    {archiveProjects.length} piezas adicionales
                  </span>
                </div>

                <div className="border-t border-[#F5F1EB]/15 divide-y divide-[#F5F1EB]/12">
                  {archiveProjects.map((project) => (
                    <button
                      key={project.id}
                      type="button"
                      onClick={() => openProject(project)}
                      className="w-full py-4 px-2 sm:px-3 grid grid-cols-12 gap-3 items-center text-left hover:bg-[#121010] transition-colors cursor-pointer group"
                    >
                      <span className="col-span-2 sm:col-span-1 text-xs text-[#F5F1EB]/55 tabular">
                        {project.year}
                      </span>
                      <span className="col-span-8 sm:col-span-6 font-display font-medium text-sm sm:text-base text-[#F5F1EB] group-hover:text-[#ED8738] truncate transition-colors">
                        {project.title}
                      </span>
                      <span className="hidden sm:block sm:col-span-3 text-xs text-[#F5F1EB]/65 truncate">
                        {project.category}
                      </span>
                      <span className="hidden sm:block sm:col-span-1 text-xs text-[#F5F1EB]/50">
                        {project.videoUrl ? 'Video' : 'Visual'}
                      </span>
                      <span className="col-span-2 sm:col-span-1 flex justify-end text-[#F5F1EB]/55 group-hover:text-[#ED8738] transition-colors">
                        <ArrowUpRight className="w-4 h-4" />
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* VISTA 2: FOTOGRAFÍA REAL (7 fotos sin sombras ni degradés) */}
        {activeTab === 'Fotografía' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {photos.map((photo, idx) => (
              <article key={photo.id} className="group">
                <button
                  type="button"
                  onClick={() => setSelectedPhotoIndex(idx)}
                  className="w-full text-left block cursor-pointer"
                >
                  <div className="aspect-[4/3] w-full bg-[#121010] border border-[#F5F1EB]/12 overflow-hidden">
                    <img
                      src={photo.imageUrl}
                      alt={photo.title}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                    />
                  </div>
                  <div className="pt-3 flex items-baseline justify-between gap-3">
                    <h3 className="font-display font-medium text-base text-[#F5F1EB] group-hover:text-[#ED8738] transition-colors">
                      {photo.title}
                    </h3>
                    <span className="text-xs text-[#F5F1EB]/60 shrink-0">{photo.category}</span>
                  </div>
                  {photo.cameraSpecs && (
                    <p className="text-xs text-[#F5F1EB]/50 mt-1 tabular">{photo.cameraSpecs}</p>
                  )}
                </button>
              </article>
            ))}
          </div>
        )}

        {/* VISTA 3: MODELOS 3D PBR BAJO DEMANDA (Three.js solo se descarga si se abre esta pestaña) */}
        {activeTab === 'Modelos 3D' && (
          <React.Suspense
            fallback={
              <div className="min-h-[420px] bg-[#121010] border border-[#F5F1EB]/15 flex items-center justify-center text-sm text-[#F5F1EB]/75">
                Cargando visor 3D interactivo...
              </div>
            }
          >
            <ModelShowcaseSection />
          </React.Suspense>
        )}
      </div>

      {/* Lightbox sobrio de Fotografía */}
      {activePhoto && selectedPhotoIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-[#121010]/95 flex flex-col justify-between p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
        >
          <div className="flex items-center justify-between gap-4 border-b border-[#F5F1EB]/15 pb-4">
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
              onClick={() => setSelectedPhotoIndex(null)}
              className="w-10 h-10 border border-[#F5F1EB]/25 text-[#F5F1EB] hover:border-[#ED8738] hover:text-[#ED8738] flex items-center justify-center cursor-pointer"
              aria-label="Cerrar imagen"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="relative flex-1 min-h-0 flex items-center justify-center py-4">
            <img
              src={activePhoto.imageUrl}
              alt={activePhoto.title}
              className="max-h-full max-w-full object-contain"
            />
          </div>

          <div className="flex items-center justify-between border-t border-[#F5F1EB]/15 pt-4 text-xs text-[#F5F1EB]/70 tabular">
            <span>
              {selectedPhotoIndex + 1} / {photos.length}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setSelectedPhotoIndex((selectedPhotoIndex - 1 + photos.length) % photos.length)
                }
                className="inline-flex items-center gap-1 px-3 py-2 border border-[#F5F1EB]/20 hover:border-[#ED8738] text-[#F5F1EB] cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Anterior</span>
              </button>
              <button
                type="button"
                onClick={() => setSelectedPhotoIndex((selectedPhotoIndex + 1) % photos.length)}
                className="inline-flex items-center gap-1 px-3 py-2 border border-[#F5F1EB]/20 hover:border-[#ED8738] text-[#F5F1EB] cursor-pointer"
              >
                <span>Siguiente</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
