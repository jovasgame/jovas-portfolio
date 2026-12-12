import React, { useMemo, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, Play, X } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { PhotoItem, Project } from '../types';
import { getDirectThumbnailUrl } from '../utils/mediaUtils';

const ModelShowcaseSection = React.lazy(() =>
  import('./ModelShowcaseSection').then((m) => ({ default: m.ModelShowcaseSection }))
);

type PortfolioTab =
  | 'Todos'
  | 'Animación'
  | 'Modelado 3D'
  | 'Ilustración'
  | 'Arte Conceptual'
  | 'Fotografía'
  | 'Modelos 3D';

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
  const [showAllArchive, setShowAllArchive] = useState(false);
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState<number | null>(null);

  const filteredProjects = useMemo(() => {
    if (activeTab === 'Fotografía' || activeTab === 'Modelos 3D') return [];
    if (activeTab === 'Todos') return projects;
    return projects.filter((p) => p.category === activeTab);
  }, [projects, activeTab]);

  // 5 grandes tarjetas monumentales centradas estilo Cosmos + archivo desplegable para las demás
  const { showcaseProjects, archiveProjects } = useMemo(() => {
    const starred = filteredProjects.filter((p) => p.featured);
    const rest = filteredProjects.filter((p) => !p.featured);
    const ordered = [...starred, ...rest];
    const showcase = ordered.slice(0, 5);
    const showcaseIds = new Set(showcase.map((p) => p.id));
    const archive = ordered.filter((p) => !showcaseIds.has(p.id));
    return { showcaseProjects: showcase, archiveProjects: archive };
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
    <section id="proyectos" className="bg-[#292626] text-[#F5F1EB] py-14 sm:py-24 px-3 sm:px-5">
      <div className="max-w-[1440px] mx-auto space-y-10 sm:space-y-14">
        {/* Encabezado centrado estilo Cosmos Studio */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <span className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-[#F5F1EB]/60">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C62F38]" aria-hidden="true" />
            <span>Nuestro trabajo</span>
          </span>
          <h2 className="font-display font-semibold text-3xl sm:text-5xl text-[#F5F1EB] tracking-tight">
            Proyectos seleccionados
          </h2>
          <p className="text-sm sm:text-base text-[#F5F1EB]/65">
            Animación comercial, modelado 3D, dirección visual e ilustración producidos para marcas y agencias.
          </p>
        </div>

        {/* Selector de categorías tipo pill segmentado Cosmos */}
        <div className="flex justify-start sm:justify-center overflow-x-auto no-scrollbar pb-1">
          <div
            className="inline-flex items-center gap-1.5 p-1.5 rounded-2xl bg-[#121010] border border-[#F5F1EB]/10 min-w-max"
            role="tablist"
            aria-label="Filtrar portafolio"
          >
            {TABS.map((tab) => {
              const isActive = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setActiveTab(tab);
                    setShowAllArchive(false);
                  }}
                  className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap tabular ${
                    isActive
                      ? 'bg-[#F5F1EB] text-[#121010]'
                      : 'text-[#F5F1EB]/70 hover:text-[#F5F1EB] hover:bg-[#292626]'
                  }`}
                >
                  <span>{tab}</span>
                  <span className={`ml-1.5 text-[11px] ${isActive ? 'text-[#292626]/70' : 'text-[#F5F1EB]/45'}`}>
                    ({getTabCount(tab)})
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* VISTA 1: STACK VERTICAL MONUMENTAL COSMOS (Grandes tarjetas 3:2 con metadatos flanqueando) */}
        {activeTab !== 'Fotografía' && activeTab !== 'Modelos 3D' && (
          <div className="space-y-10 sm:space-y-16">
            {showcaseProjects.map((project, idx) => {
              const thumb = getDirectThumbnailUrl(project.imageUrl || project.videoUrl, project.category);
              const isVideo = Boolean(project.videoUrl);
              return (
                <article
                  key={project.id}
                  className="grid grid-cols-1 xl:grid-cols-12 gap-4 xl:gap-6 items-center"
                >
                  {/* Metadato izquierdo flanqueando la tarjeta (Desktop — firma visual Cosmos) */}
                  <div className="hidden xl:flex xl:col-span-2 flex-col items-start justify-center space-y-1 text-left">
                    <span className="text-[11px] uppercase tracking-[0.12em] text-[#F5F1EB]/45">
                      Año
                    </span>
                    <span className="text-sm font-medium text-[#F5F1EB] tabular">
                      {project.year}
                    </span>
                    <span className="text-[11px] text-[#F5F1EB]/40 pt-2 tabular">
                      0{idx + 1} / 0{showcaseProjects.length}
                    </span>
                  </div>

                  {/* Tarjeta principal centrada 3:2 / 16:10 redondeada (CERO sombra) */}
                  <div className="xl:col-span-8">
                    <button
                      type="button"
                      onClick={() => openProject(project)}
                      className="group relative block w-full rounded-[20px] sm:rounded-[24px] overflow-hidden bg-[#121010] border border-[#F5F1EB]/12 hover:border-[#ED8738]/60 transition-colors cursor-pointer text-left"
                    >
                      <div className="relative aspect-[16/10] sm:aspect-[3/2] w-full overflow-hidden bg-[#121010]">
                        <img
                          src={thumb}
                          alt={project.title}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                        />

                        {/* Píldora flotante centrada superior estilo Cosmos: [mini-thumb] Título | Ver obra */}
                        <div className="absolute top-3.5 sm:top-5 left-1/2 -translate-x-1/2 z-10 max-w-[94%] inline-flex items-center gap-2 sm:gap-3 px-3 py-2 sm:px-4 sm:py-2.5 rounded-xl bg-[#121010]/85 border border-[#F5F1EB]/20">
                          <img
                            src={thumb}
                            alt=""
                            aria-hidden="true"
                            className="w-6 h-6 sm:w-7 sm:h-7 rounded-md object-cover shrink-0 border border-[#F5F1EB]/15"
                          />
                          <span className="font-display font-medium text-xs sm:text-sm text-[#F5F1EB] truncate max-w-[195px] sm:max-w-[320px]">
                            {project.title}
                          </span>
                          <span className="text-[#F5F1EB]/25" aria-hidden="true">|</span>
                          <span className="inline-flex items-center gap-1 text-[11px] sm:text-xs font-medium text-[#ED8738] shrink-0">
                            {isVideo ? <Play className="w-3 h-3 fill-current" /> : null}
                            <span>Ver obra</span>
                          </span>
                        </div>
                      </div>

                      {/* Metadatos limpios en móvil/tablet debajo de la imagen */}
                      <div className="xl:hidden px-4 py-3.5 border-t border-dashed border-[#F5F1EB]/12 flex items-center justify-between gap-3 text-xs">
                        <span className="text-[#F5F1EB]/75 font-medium truncate">{project.category}</span>
                        <span className="text-[#F5F1EB]/55 tabular shrink-0">{project.year}</span>
                      </div>
                    </button>
                  </div>

                  {/* Metadato derecho flanqueando la tarjeta (Desktop — firma visual Cosmos) */}
                  <div className="hidden xl:flex xl:col-span-2 flex-col items-end justify-center space-y-1 text-right">
                    <span className="text-[11px] uppercase tracking-[0.12em] text-[#F5F1EB]/45">
                      Disciplina
                    </span>
                    <span className="text-sm font-medium text-[#F5F1EB]">
                      {project.category}
                    </span>
                    <span className="text-[11px] text-[#F5F1EB]/45 pt-2">
                      {isVideo ? 'Video / Motion' : 'Pieza visual'}
                    </span>
                  </div>
                </article>
              );
            })}

            {/* Archivo completo de producción (botón plano "Mostrar más" + filas punteadas) */}
            {archiveProjects.length > 0 && (
              <div className="max-w-5xl mx-auto pt-4 space-y-6">
                <div className="flex justify-center">
                  <button
                    type="button"
                    onClick={() => setShowAllArchive((prev) => !prev)}
                    className="px-6 py-3 rounded-xl bg-[#F5F1EB] text-[#121010] hover:bg-[#ED8738] text-xs sm:text-sm font-semibold transition-colors cursor-pointer tabular"
                  >
                    {showAllArchive
                      ? 'Ocultar archivo adicional'
                      : `Ver archivo completo (+${archiveProjects.length} piezas)`}
                  </button>
                </div>

                {showAllArchive && (
                  <div className="rounded-2xl bg-[#121010] border border-[#F5F1EB]/12 p-4 sm:p-6 divide-y divide-dashed divide-[#F5F1EB]/15">
                    {archiveProjects.map((project, index) => (
                      <button
                        key={project.id}
                        type="button"
                        onClick={() => openProject(project)}
                        className="w-full py-4 px-2 grid grid-cols-12 gap-3 items-center text-left hover:bg-[#292626] rounded-xl transition-colors cursor-pointer group"
                      >
                        <span className="col-span-2 sm:col-span-1 flex items-center">
                          <span className="w-6 h-6 rounded-full bg-[#C62F38] text-[#F5F1EB] text-[11px] font-semibold inline-flex items-center justify-center tabular">
                            {index + 1}
                          </span>
                        </span>
                        <span className="col-span-7 sm:col-span-6 font-display font-medium text-sm sm:text-base text-[#F5F1EB] group-hover:text-[#ED8738] truncate transition-colors">
                          {project.title}
                        </span>
                        <span className="hidden sm:block sm:col-span-3 text-xs text-[#F5F1EB]/60 truncate">
                          {project.category}
                        </span>
                        <span className="col-span-2 sm:col-span-1 text-xs text-[#F5F1EB]/50 tabular text-right sm:text-left">
                          {project.year}
                        </span>
                        <span className="col-span-1 flex justify-end text-[#F5F1EB]/55 group-hover:text-[#ED8738]">
                          <ArrowUpRight className="w-4 h-4" />
                        </span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* VISTA 2: FOTOGRAFÍA REAL (7 obras) */}
        {activeTab === 'Fotografía' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {photos.map((photo, idx) => (
              <article key={photo.id} className="group">
                <button
                  type="button"
                  onClick={() => setSelectedPhotoIndex(idx)}
                  className="w-full text-left block rounded-2xl overflow-hidden bg-[#121010] border border-[#F5F1EB]/12 hover:border-[#ED8738]/60 transition-colors cursor-pointer"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#121010]">
                    <img
                      src={photo.imageUrl}
                      alt={photo.title}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    />
                  </div>
                  <div className="p-4 flex items-baseline justify-between gap-3 border-t border-dashed border-[#F5F1EB]/12">
                    <div className="min-w-0">
                      <h3 className="font-display font-medium text-sm sm:text-base text-[#F5F1EB] group-hover:text-[#ED8738] truncate transition-colors">
                        {photo.title}
                      </h3>
                      {photo.cameraSpecs && (
                        <p className="text-[11px] text-[#F5F1EB]/50 mt-0.5 truncate tabular">
                          {photo.cameraSpecs}
                        </p>
                      )}
                    </div>
                    <span className="text-xs text-[#F5F1EB]/60 shrink-0">{photo.category}</span>
                  </div>
                </button>
              </article>
            ))}
          </div>
        )}

        {/* VISTA 3: MODELOS 3D PBR BAJO DEMANDA */}
        {activeTab === 'Modelos 3D' && (
          <div className="rounded-[24px] bg-[#121010] border border-[#F5F1EB]/12 p-4 sm:p-8">
            <React.Suspense
              fallback={
                <div className="min-h-[420px] flex items-center justify-center text-sm text-[#F5F1EB]/75">
                  Cargando visor 3D interactivo...
                </div>
              }
            >
              <ModelShowcaseSection />
            </React.Suspense>
          </div>
        )}
      </div>

      {/* Lightbox de fotografía */}
      {activePhoto && selectedPhotoIndex !== null && (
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
              onClick={() => setSelectedPhotoIndex(null)}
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
              {selectedPhotoIndex + 1} / {photos.length}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setSelectedPhotoIndex((selectedPhotoIndex - 1 + photos.length) % photos.length)
                }
                className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl border border-[#F5F1EB]/20 hover:border-[#ED8738] text-[#F5F1EB] cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Anterior</span>
              </button>
              <button
                type="button"
                onClick={() => setSelectedPhotoIndex((selectedPhotoIndex + 1) % photos.length)}
                className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl border border-[#F5F1EB]/20 hover:border-[#ED8738] text-[#F5F1EB] cursor-pointer"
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
