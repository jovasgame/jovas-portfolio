import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Film, X } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { MediaViewer } from './MediaViewer';
import { trackProjectView } from '../utils/analyticsTracker';

export const ProjectModal: React.FC = () => {
  const { selectedProjectForModal, setSelectedProjectForModal } = usePortfolio();
  const [activeMediaIndex, setActiveMediaIndex] = useState(0);

  const project = selectedProjectForModal;

  const rawGallery =
    project?.galleryUrls && project.galleryUrls.length > 0
      ? Array.from(new Set([project.imageUrl, ...project.galleryUrls].filter(Boolean)))
      : project?.imageUrl
      ? [project.imageUrl]
      : [];

  const videoUrl = project?.videoUrl?.trim();
  const mediaList: { url: string; isVideo: boolean }[] = [];

  if (videoUrl) {
    mediaList.push({ url: videoUrl, isVideo: true });
  }
  rawGallery.forEach((imgUrl) => {
    if (imgUrl !== videoUrl) {
      mediaList.push({ url: imgUrl, isVideo: false });
    }
  });

  useEffect(() => {
    setActiveMediaIndex(0);
    if (project?.id) {
      trackProjectView(project.id);
    }
  }, [project?.id]);

  useEffect(() => {
    if (!selectedProjectForModal) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProjectForModal(null);
      } else if (e.key === 'ArrowLeft' && mediaList.length > 1) {
        setActiveMediaIndex((prev) => (prev === 0 ? mediaList.length - 1 : prev - 1));
      } else if (e.key === 'ArrowRight' && mediaList.length > 1) {
        setActiveMediaIndex((prev) => (prev === mediaList.length - 1 ? 0 : prev + 1));
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProjectForModal, mediaList.length, setSelectedProjectForModal]);

  if (!project) return null;

  const currentMedia = mediaList[activeMediaIndex] || { url: project.imageUrl, isVideo: false };
  const hasMultipleMedia = mediaList.length > 1;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#121010]/95 flex items-center justify-center p-2 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
    >
      <div className="fixed inset-0" onClick={() => setSelectedProjectForModal(null)} />

      <div className="relative z-10 w-full max-w-6xl h-[92vh] rounded-2xl bg-[#121010] border border-[#F5F1EB]/20 flex flex-col justify-between overflow-hidden">
        {/* Barra superior plana */}
        <div className="shrink-0 flex items-center justify-between gap-4 px-4 sm:px-6 py-3.5 border-b border-[#F5F1EB]/15 bg-[#121010]">
          <div className="flex items-center gap-3 text-xs text-[#F5F1EB]/70 tabular min-w-0">
            <span className="inline-block w-1.5 h-1.5 bg-[#ED8738] shrink-0" aria-hidden="true" />
            <span className="text-[#F5F1EB] font-medium truncate">{project.category}</span>
            <span>·</span>
            <span>{project.year}</span>
            {hasMultipleMedia && (
              <>
                <span>·</span>
                <span>
                  {activeMediaIndex + 1} / {mediaList.length}
                </span>
              </>
            )}
          </div>

          <button
            type="button"
            onClick={() => setSelectedProjectForModal(null)}
            className="w-9 h-9 border border-[#F5F1EB]/20 text-[#F5F1EB] hover:border-[#ED8738] hover:text-[#ED8738] flex items-center justify-center cursor-pointer transition-colors"
            aria-label="Cerrar proyecto"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Visor multimedia principal */}
        <div className="relative flex-1 min-h-0 bg-[#121010] flex items-center justify-center p-3 sm:p-6 overflow-hidden">
          <div className="w-full h-full flex items-center justify-center">
            <MediaViewer
              src={currentMedia.url}
              alt={`${project.title} — Recurso ${activeMediaIndex + 1}`}
              poster={project.imageUrl}
              forceVideo={currentMedia.isVideo}
              className="w-full h-full max-h-[68vh] object-contain select-none"
              controls={true}
              autoPlay={true}
              loop={true}
              muted={false}
            />
          </div>

          {hasMultipleMedia && (
            <>
              <button
                type="button"
                onClick={() =>
                  setActiveMediaIndex((prev) => (prev === 0 ? mediaList.length - 1 : prev - 1))
                }
                className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 w-10 h-10 bg-[#121010] border border-[#F5F1EB]/25 hover:border-[#ED8738] text-[#F5F1EB] flex items-center justify-center cursor-pointer"
                aria-label="Recurso anterior"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setActiveMediaIndex((prev) => (prev === mediaList.length - 1 ? 0 : prev + 1))
                }
                className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 w-10 h-10 bg-[#121010] border border-[#F5F1EB]/25 hover:border-[#ED8738] text-[#F5F1EB] flex items-center justify-center cursor-pointer"
                aria-label="Siguiente recurso"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}
        </div>

        {/* Pie del modal */}
        <div className="shrink-0 bg-[#292626] border-t border-[#F5F1EB]/15 px-4 sm:px-6 py-4 space-y-4">
          {hasMultipleMedia && (
            <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-[#F5F1EB]/12 no-scrollbar">
              {mediaList.map((item, idx) => {
                const isActive = idx === activeMediaIndex;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActiveMediaIndex(idx)}
                    className={`relative w-16 h-11 shrink-0 border overflow-hidden cursor-pointer transition-colors ${
                      isActive
                        ? 'border-[#ED8738]'
                        : 'border-[#F5F1EB]/15 opacity-60 hover:opacity-100'
                    }`}
                  >
                    {item.isVideo ? (
                      <div className="w-full h-full bg-[#121010] flex items-center justify-center text-[#ED8738]">
                        <Film className="w-4 h-4" />
                      </div>
                    ) : (
                      <img
                        src={item.url}
                        alt={`Vista ${idx + 1}`}
                        className="w-full h-full object-cover"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          )}

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1.5 min-w-0 flex-1">
              <h2 className="font-display font-semibold text-lg sm:text-xl text-[#F5F1EB]">
                {project.title}
              </h2>
              {(project.fullDescription || project.description) && (
                <p className="text-xs sm:text-sm text-[#F5F1EB]/70 line-clamp-2 leading-relaxed">
                  {project.fullDescription || project.description}
                </p>
              )}
              {project.tags.length > 0 && (
                <div className="flex flex-wrap items-center gap-2 pt-1 text-[11px] text-[#F5F1EB]/60">
                  {project.tags.map((tag, idx) => (
                    <span key={idx} className="px-2 py-0.5 border border-[#F5F1EB]/15">
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => {
                setSelectedProjectForModal(null);
                const el = document.getElementById('contacto');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="w-full md:w-auto shrink-0 inline-flex items-center justify-center rounded-xl bg-[#ED8738] text-[#121010] hover:bg-[#F5F1EB] font-semibold text-sm px-6 py-3 transition-colors cursor-pointer"
            >
              Cotizar proyecto
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
