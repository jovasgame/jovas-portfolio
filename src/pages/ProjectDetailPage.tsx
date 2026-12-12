import React, { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowUpRight, Film } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { MediaViewer } from '../components/MediaViewer';
import { FaqContactSection } from '../components/FaqContactSection';
import { getDirectThumbnailUrl } from '../utils/mediaUtils';
import { getCategorySlugFromName, navigateTo } from '../utils/router';
import { trackProjectView } from '../utils/analyticsTracker';

interface ProjectDetailPageProps {
  projectId: string;
}

export const ProjectDetailPage: React.FC<ProjectDetailPageProps> = ({ projectId }) => {
  const { projects } = usePortfolio();
  const [activeMediaIdx, setActiveMediaIdx] = useState(0);

  const project = useMemo(
    () => projects.find((p) => p.id === projectId) || projects[0],
    [projects, projectId]
  );

  useEffect(() => {
    setActiveMediaIdx(0);
    if (project?.id) trackProjectView(project.id);
  }, [project?.id]);

  const mediaList = useMemo(() => {
    if (!project) return [];
    const list: { url: string; isVideo: boolean }[] = [];
    const vid = project.videoUrl?.trim();
    if (vid) list.push({ url: vid, isVideo: true });

    const gallery =
      project.galleryUrls && project.galleryUrls.length > 0
        ? Array.from(new Set([project.imageUrl, ...project.galleryUrls].filter(Boolean)))
        : project.imageUrl
        ? [project.imageUrl]
        : [];

    gallery.forEach((img) => {
      if (img !== vid) list.push({ url: img, isVideo: false });
    });
    return list;
  }, [project]);

  const relatedProjects = useMemo(() => {
    if (!project) return [];
    const sameCat = projects.filter((p) => p.id !== project.id && p.category === project.category);
    const others = projects.filter((p) => p.id !== project.id && p.category !== project.category);
    return [...sameCat, ...others].slice(0, 3);
  }, [projects, project]);

  if (!project) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4 px-4 text-center">
        <p className="text-base text-[#F5F1EB]/75">Proyecto no encontrado.</p>
        <button
          type="button"
          onClick={() => navigateTo('/trabajos')}
          className="px-5 py-2.5 rounded-xl bg-[#ED8738] text-[#121010] font-semibold text-sm cursor-pointer"
        >
          Volver a trabajos
        </button>
      </div>
    );
  }

  const catSlug = getCategorySlugFromName(project.category);
  const currentMedia = mediaList[activeMediaIdx] || { url: project.imageUrl, isVideo: false };
  const extraImages = mediaList.filter((m, i) => !m.isVideo && i > 0);

  const scrollToContact = () => {
    const el = document.getElementById('contacto');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="bg-[#292626] text-[#F5F1EB]">
      <article className="pt-8 sm:pt-12 pb-12 sm:pb-20 px-3 sm:px-5">
        <div className="max-w-[1440px] mx-auto space-y-10 sm:space-y-14">
          {/* Breadcrumb */}
          <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-3 text-xs text-[#F5F1EB]/60">
            <button
              type="button"
              onClick={() => navigateTo(`/categoria/${catSlug}`)}
              className="inline-flex items-center gap-1.5 hover:text-[#ED8738] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Volver a {project.category}</span>
            </button>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => navigateTo('/')}
                className="hover:text-[#ED8738] cursor-pointer"
              >
                Inicio
              </button>
              <span className="text-[#F5F1EB]/30">/</span>
              <button
                type="button"
                onClick={() => navigateTo(`/categoria/${catSlug}`)}
                className="hover:text-[#ED8738] cursor-pointer"
              >
                {project.category}
              </button>
              <span className="text-[#F5F1EB]/30">/</span>
              <span className="text-[#F5F1EB] truncate max-w-[180px]">{project.title}</span>
            </div>
          </div>

          {/* Título monumental centrado estilo cosmos.studio/projects/... */}
          <div className="max-w-4xl mx-auto text-center space-y-4">
            <span className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-[#ED8738] tabular">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C62F38]" aria-hidden="true" />
              <span>
                {project.category} · {project.year}
              </span>
            </span>
            <h1 className="font-display font-semibold text-3xl sm:text-5xl lg:text-[54px] leading-[1.06] tracking-tight text-[#F5F1EB]">
              {project.title}
            </h1>
          </div>

          {/* Escenario multimedia principal ancho completo (#121010) */}
          <div className="max-w-[1376px] mx-auto rounded-[22px] sm:rounded-[28px] overflow-hidden bg-[#121010] border border-[#F5F1EB]/14">
            <div className="relative aspect-video w-full bg-[#121010] flex items-center justify-center overflow-hidden">
              <MediaViewer
                src={currentMedia.url}
                alt={project.title}
                poster={project.imageUrl}
                forceVideo={currentMedia.isVideo}
                className="w-full h-full object-contain"
                controls={true}
                autoPlay={false}
                loop={true}
                muted={false}
              />
            </div>

            {mediaList.length > 1 && (
              <div className="px-4 sm:px-6 py-3.5 border-t border-dashed border-[#F5F1EB]/14 flex items-center gap-2.5 overflow-x-auto no-scrollbar">
                {mediaList.map((item, idx) => {
                  const active = idx === activeMediaIdx;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setActiveMediaIdx(idx)}
                      className={`relative w-20 h-12 rounded-lg overflow-hidden shrink-0 border transition-colors cursor-pointer ${
                        active ? 'border-[#ED8738]' : 'border-[#F5F1EB]/15 opacity-60 hover:opacity-100'
                      }`}
                    >
                      {item.isVideo ? (
                        <div className="w-full h-full bg-[#292626] flex items-center justify-center text-[#ED8738]">
                          <Film className="w-4 h-4" />
                        </div>
                      ) : (
                        <img src={item.url} alt={`Vista ${idx + 1}`} className="w-full h-full object-cover" />
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Columna de lectura estrecha centrada (~720px, exacto al ritmo Cosmos) */}
          <div className="max-w-[740px] mx-auto space-y-8">
            <div className="space-y-3">
              <h2 className="font-display font-semibold text-2xl sm:text-3xl text-[#F5F1EB]">
                Acerca del proyecto
              </h2>
              <p className="text-sm sm:text-base text-[#F5F1EB]/75 leading-relaxed">
                {project.fullDescription ||
                  project.description ||
                  `Pieza producida en ${project.year} dentro de la línea de ${project.category} por José Luis Vásquez (JOVAS).`}
              </p>
            </div>

            {/* Píldoras de metadatos y herramientas */}
            <div className="flex flex-wrap items-center gap-2 pt-2">
              <button
                type="button"
                onClick={() => navigateTo(`/categoria/${catSlug}`)}
                className="px-3.5 py-1.5 rounded-full bg-[#121010] border border-[#ED8738]/50 text-xs font-medium text-[#ED8738] hover:bg-[#ED8738] hover:text-[#121010] transition-colors cursor-pointer"
              >
                {project.category}
              </button>
              <span className="px-3.5 py-1.5 rounded-full bg-[#121010] border border-[#F5F1EB]/12 text-xs text-[#F5F1EB]/80 tabular">
                {project.year}
              </span>
              {(project.tags || []).map((tag) => (
                <span
                  key={tag}
                  className="px-3.5 py-1.5 rounded-full bg-[#121010] border border-[#F5F1EB]/12 text-xs text-[#F5F1EB]/75"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Especificaciones técnicas en cuadrícula punteada */}
            {project.specs && project.specs.length > 0 && (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-6 border-t border-dashed border-[#F5F1EB]/15">
                {project.specs.map((spec, idx) => (
                  <div key={idx} className="rounded-xl bg-[#121010] border border-[#F5F1EB]/10 p-4">
                    <span className="text-[11px] uppercase tracking-[0.1em] text-[#F5F1EB]/50 block mb-1">
                      {spec.label}
                    </span>
                    <span className="font-display font-medium text-sm sm:text-base text-[#F5F1EB] tabular">
                      {spec.value}
                    </span>
                  </div>
                ))}
              </div>
            )}

            <div className="pt-2">
              <button
                type="button"
                onClick={scrollToContact}
                className="inline-flex items-center justify-center rounded-xl bg-[#ED8738] text-[#121010] hover:bg-[#F5F1EB] font-semibold text-sm px-7 py-3.5 transition-colors cursor-pointer"
              >
                Cotizar proyecto
              </button>
            </div>
          </div>

          {/* Galería adicional en split 2 columnas si el proyecto tiene más imágenes */}
          {extraImages.length > 0 && (
            <div className="max-w-[1376px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
              {extraImages.map((img, i) => (
                <div
                  key={i}
                  className="rounded-2xl overflow-hidden bg-[#121010] border border-[#F5F1EB]/12 aspect-[16/10]"
                >
                  <img
                    src={img.url}
                    alt={`${project.title} — Detalle ${i + 1}`}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          )}

          {/* Proyectos relacionados (exacto a la tira 3 columnas de Cosmos Studio) */}
          {relatedProjects.length > 0 && (
            <div className="max-w-[1376px] mx-auto pt-10 border-t border-dashed border-[#F5F1EB]/15 space-y-6">
              <div className="flex items-center justify-between gap-4">
                <h2 className="font-display font-semibold text-2xl sm:text-3xl text-[#F5F1EB]">
                  Proyectos relacionados
                </h2>
                <button
                  type="button"
                  onClick={() => navigateTo('/trabajos')}
                  className="text-xs sm:text-sm font-medium text-[#ED8738] hover:text-[#F5F1EB] inline-flex items-center gap-1 cursor-pointer"
                >
                  <span>Ver todos</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {relatedProjects.map((rel) => {
                  const thumb = getDirectThumbnailUrl(rel.imageUrl || rel.videoUrl, rel.category);
                  return (
                    <button
                      key={rel.id}
                      type="button"
                      onClick={() => navigateTo(`/proyecto/${encodeURIComponent(rel.id)}`)}
                      className="group rounded-2xl overflow-hidden bg-[#121010] border border-[#F5F1EB]/12 hover:border-[#ED8738] text-left transition-colors cursor-pointer block"
                    >
                      <div className="aspect-[16/10] w-full overflow-hidden bg-[#121010]">
                        <img
                          src={thumb}
                          alt={rel.title}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
                        />
                      </div>
                      <div className="px-4 py-3.5 border-t border-dashed border-[#F5F1EB]/12 flex items-center justify-between gap-3">
                        <span className="font-display font-medium text-sm text-[#F5F1EB] group-hover:text-[#ED8738] truncate transition-colors">
                          {rel.title}
                        </span>
                        <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#ED8738] inline-flex items-center gap-1 shrink-0">
                          <span>Ver obra</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </article>

      <FaqContactSection />
    </div>
  );
};
