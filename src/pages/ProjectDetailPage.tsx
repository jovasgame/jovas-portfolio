import React, { useMemo, useState } from 'react';
import { ArrowLeft, ArrowUpRight, Play } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { MediaViewer } from '../components/MediaViewer';
import { getDirectThumbnailUrl } from '../utils/mediaUtils';
import { getCategorySlugFromName, navigateTo } from '../utils/router';
import { SummarizeWithAiBar } from '../components/CosmosPrimitives';
import { FaqContactSection } from '../components/FaqContactSection';

interface ProjectDetailPageProps {
  projectId: string;
}

/**
 * Página dedicada de Caso de Estudio (/proyecto/:id) — Réplica 1:1 de cosmos.studio/projects/jstac-...
 * H1 monumental centrado -> Escenario cinema 16:9 -> Columna narrativa + Tags + Resumir con IA ->
 * Especificaciones técnicas -> Galería adicional -> Proyectos relacionados -> Contacto.
 */
export const ProjectDetailPage: React.FC<ProjectDetailPageProps> = ({ projectId }) => {
  const { projects } = usePortfolio();
  const [activeMediaIdx, setActiveMediaIdx] = useState(0);

  const project = useMemo(() => {
    return projects.find((p) => p.id === projectId) || projects[0];
  }, [projects, projectId]);

  const mediaItems = useMemo(() => {
    if (!project) return [];
    const items: { type: 'video' | 'image'; url: string; thumb: string; title: string }[] = [];
    if (project.videoUrl) {
      items.push({
        type: 'video',
        url: project.videoUrl,
        thumb: getDirectThumbnailUrl(project.imageUrl || project.videoUrl, project.category),
        title: `${project.title} — Video principal`
      });
    } else if (project.imageUrl) {
      items.push({
        type: 'image',
        url: project.imageUrl,
        thumb: getDirectThumbnailUrl(project.imageUrl, project.category),
        title: project.title
      });
    }

    if (Array.isArray(project.galleryUrls)) {
      project.galleryUrls.forEach((url, i) => {
        if (!url) return;
        items.push({
          type: 'image',
          url,
          thumb: getDirectThumbnailUrl(url, project.category),
          title: `${project.title} — Vista ${i + 2}`
        });
      });
    }
    return items;
  }, [project]);

  const relatedProjects = useMemo(() => {
    if (!project) return [];
    const sameCat = projects.filter((p) => p.id !== project.id && p.category === project.category);
    const others = projects.filter((p) => p.id !== project.id && p.category !== project.category);
    return [...sameCat, ...others].slice(0, 3);
  }, [projects, project]);

  if (!project) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center px-5 text-center space-y-4">
        <h1 className="font-display text-2xl text-[#F5F1EB]">Proyecto no encontrado</h1>
        <button
          type="button"
          onClick={() => navigateTo('/trabajos')}
          className="px-5 py-2.5 rounded-xl bg-[#ED8738] text-[#121010] font-semibold text-sm cursor-pointer"
        >
          Volver al archivo
        </button>
      </div>
    );
  }

  const catSlug = getCategorySlugFromName(project.category);
  const currentMedia = mediaItems[activeMediaIdx] || mediaItems[0];
  const canonicalProjectUrl = `https://jovas-motiondesigner.art/proyecto/${encodeURIComponent(project.id)}`;

  const scrollToContact = () => {
    const el = document.getElementById('contacto');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="bg-[#292626] text-[#F5F1EB]">
      <article className="pt-8 sm:pt-12 pb-16 sm:pb-24 px-3 sm:px-5">
        <div className="max-w-[1440px] mx-auto space-y-12 sm:space-y-16">
          {/* Breadcrumb */}
          <div className="max-w-[1280px] mx-auto flex flex-wrap items-center justify-between gap-3 text-xs text-[#F5F1EB]/60">
            <a
              href={`/categoria/${catSlug}`}
              onClick={(e) => {
                e.preventDefault();
                navigateTo(`/categoria/${catSlug}`);
              }}
              className="inline-flex items-center gap-1.5 hover:text-[#ED8738] transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Volver a {project.category}</span>
            </a>

            <div className="flex items-center gap-2">
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo('/');
                }}
                className="hover:text-[#ED8738] transition-colors"
              >
                Inicio
              </a>
              <span className="text-[#F5F1EB]/30">/</span>
              <a
                href={`/categoria/${catSlug}`}
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo(`/categoria/${catSlug}`);
                }}
                className="hover:text-[#ED8738] transition-colors"
              >
                {project.category}
              </a>
              <span className="text-[#F5F1EB]/30">/</span>
              <span className="text-[#F5F1EB] truncate max-w-[200px]">{project.title}</span>
            </div>
          </div>

          {/* 1. H1 monumental centrado (exacto a step_80_shot_1.png) */}
          <header className="max-w-4xl mx-auto text-center space-y-4">
            <span className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-[#ED8738] tabular">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C62F38]" aria-hidden="true" />
              <span>{project.category}</span>
              <span className="text-[#F5F1EB]/30">·</span>
              <span>{project.year}</span>
            </span>
            <h1 className="font-display font-medium text-4xl sm:text-6xl lg:text-[64px] leading-[1.04] tracking-[-0.038em] text-[#F5F1EB]">
              {project.title}
            </h1>
          </header>

          {/* 2. Escenario cinema full-bleed redondeado */}
          <div className="max-w-[1376px] mx-auto rounded-[22px] sm:rounded-[28px] overflow-hidden bg-[#121010] border border-[#F5F1EB]/12">
            <div className="relative aspect-video w-full bg-[#121010] flex items-center justify-center">
              {currentMedia && (
                <MediaViewer
                  src={currentMedia.url}
                  alt={currentMedia.title}
                  forceVideo={currentMedia.type === 'video'}
                  className="w-full h-full object-contain"
                  autoPlay={false}
                  muted={false}
                  controls={true}
                />
              )}
            </div>

            {mediaItems.length > 1 && (
              <div className="px-4 sm:px-6 py-4 border-t border-[#F5F1EB]/12 flex items-center gap-3 overflow-x-auto bg-[#121010]">
                {mediaItems.map((m, idx) => (
                  <button
                    key={`${m.url}-${idx}`}
                    type="button"
                    onClick={() => setActiveMediaIdx(idx)}
                    className={`relative w-20 h-12 rounded-lg overflow-hidden shrink-0 border transition-colors cursor-pointer ${
                      idx === activeMediaIdx
                        ? 'border-[#ED8738]'
                        : 'border-[#F5F1EB]/15 opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={m.thumb} alt="" className="w-full h-full object-cover" />
                    {m.type === 'video' && (
                      <span className="absolute inset-0 bg-[#121010]/45 flex items-center justify-center">
                        <Play className="w-3.5 h-3.5 text-[#F5F1EB] fill-current" />
                      </span>
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* 3. Columna editorial centrada (740px exacto a .case-container de Cosmos) + Resumir con IA */}
          <div className="max-w-[740px] mx-auto space-y-10">
            <div className="space-y-5">
              <h2 className="font-display font-medium text-2xl sm:text-3xl text-[#F5F1EB]">
                Acerca del proyecto
              </h2>
              <p className="text-base text-[#F5F1EB]/80 leading-relaxed whitespace-pre-line">
                {project.fullDescription ||
                  project.description ||
                  `Pieza producida en la disciplina de ${project.category} (${project.year}) por José Luis Vásquez, enfocada en dirección visual limpia, ritmo comercial y estándares técnicos de entrega profesional.`}
              </p>

              {/* Píldoras de metadatos + tags */}
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <a
                  href={`/categoria/${catSlug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo(`/categoria/${catSlug}`);
                  }}
                  className="px-3.5 py-1.5 rounded-full bg-[#121010] border border-[#ED8738]/50 text-xs font-medium text-[#ED8738] hover:bg-[#ED8738] hover:text-[#121010] transition-colors"
                >
                  {project.category}
                </a>
                <span className="px-3.5 py-1.5 rounded-full bg-[#121010] border border-[#F5F1EB]/12 text-xs text-[#F5F1EB]/75 tabular">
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

              {/* Widget "Resumir con IA" exacto a .ai-summary de Cosmos Studio */}
              <SummarizeWithAiBar
                projectTitle={project.title}
                projectUrl={canonicalProjectUrl}
              />
            </div>

            {/* Ficha técnica */}
            {project.specs && project.specs.length > 0 && (
              <div className="rounded-2xl bg-[#121010] border border-[#F5F1EB]/12 p-6 sm:p-7 space-y-4">
                <span className="text-[11px] uppercase tracking-[0.14em] text-[#F5F1EB]/50 block">
                  ESPECIFICACIONES TÉCNICAS
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-5">
                  {project.specs.map((spec) => (
                    <div key={`${spec.label}-${spec.value}`} className="space-y-1">
                      <span className="text-xs text-[#F5F1EB]/50 block">{spec.label}</span>
                      <span className="font-display font-medium text-sm sm:text-base text-[#F5F1EB] tabular">
                        {spec.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Llamado a acción contextual */}
            <div className="rounded-2xl bg-[#121010] border border-[#F5F1EB]/12 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <span className="font-display font-medium text-lg text-[#F5F1EB] block">
                  ¿Necesitas una pieza similar para tu marca?
                </span>
                <span className="text-xs sm:text-sm text-[#F5F1EB]/60">
                  Misma dirección visual, entregables cerrados y trato directo.
                </span>
              </div>
              <button
                type="button"
                onClick={scrollToContact}
                className="shrink-0 inline-flex items-center justify-center rounded-xl bg-[#ED8738] text-[#121010] hover:bg-[#F5F1EB] font-semibold text-sm px-6 py-3 transition-colors cursor-pointer"
              >
                Cotizar proyecto
              </button>
            </div>
          </div>

          {/* 4. Galería adicional de vistas cuando existen */}
          {mediaItems.length > 1 && (
            <div className="max-w-[1280px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-5">
              {mediaItems.slice(1).map((m, i) => (
                <div
                  key={`${m.url}-extra-${i}`}
                  className="rounded-2xl overflow-hidden bg-[#121010] border border-[#F5F1EB]/12"
                >
                  <img
                    src={m.thumb}
                    alt={m.title}
                    loading="lazy"
                    className="w-full aspect-video object-cover"
                  />
                </div>
              ))}
            </div>
          )}

          {/* 5. Proyectos relacionados (exacto a .section_work-other de Cosmos) */}
          {relatedProjects.length > 0 && (
            <div className="max-w-[1280px] mx-auto pt-12 border-t border-dashed border-[#F5F1EB]/15 space-y-6">
              <div className="flex items-center justify-between gap-4">
                <h2 className="font-display font-medium text-2xl sm:text-3xl text-[#F5F1EB]">
                  Proyectos relacionados
                </h2>
                <a
                  href="/trabajos"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo('/trabajos');
                  }}
                  className="text-xs sm:text-sm text-[#ED8738] hover:text-[#F5F1EB] inline-flex items-center gap-1 transition-colors"
                >
                  <span>Ver todos</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {relatedProjects.map((rel) => {
                  const relThumb = getDirectThumbnailUrl(rel.imageUrl || rel.videoUrl, rel.category);
                  return (
                    <a
                      key={rel.id}
                      href={`/proyecto/${encodeURIComponent(rel.id)}`}
                      onClick={(e) => {
                        e.preventDefault();
                        setActiveMediaIdx(0);
                        navigateTo(`/proyecto/${encodeURIComponent(rel.id)}`);
                      }}
                      className="group rounded-2xl overflow-hidden bg-[#121010] border border-[#F5F1EB]/12 hover:border-[#ED8738] transition-colors flex flex-col"
                    >
                      <div className="aspect-[16/10] w-full overflow-hidden bg-[#121010]">
                        <img
                          src={relThumb}
                          alt={rel.title}
                          loading="lazy"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <div className="p-4 flex items-center justify-between gap-3">
                        <div className="min-w-0">
                          <span className="font-display font-medium text-sm text-[#F5F1EB] group-hover:text-[#ED8738] block truncate transition-colors">
                            {rel.title}
                          </span>
                          <span className="text-xs text-[#F5F1EB]/55 tabular">
                            {rel.category} · {rel.year}
                          </span>
                        </div>
                        <span className="text-xs text-[#ED8738] shrink-0">Ver obra</span>
                      </div>
                    </a>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </article>

      <FaqContactSection
        showAskAi={false}
        customFaqs={[
          {
            q: `¿Cuánto tarda producir una pieza similar a "${project.title}"?`,
            a: 'Dependiendo de la duración y nivel de detalle 3D, el plazo habitual es de 1 a 3 semanas desde la aprobación del brief y los styleframes.'
          },
          {
            q: '¿Se puede adaptar el estilo a los colores y manual de mi marca?',
            a: 'Sí. Toda la iluminación, paleta, tipografía y materiales PBR se diseñan a medida respetando las guías visuales de tu empresa.'
          },
          {
            q: '¿Qué formatos finales se entregan?',
            a: 'Masters 4K en ProRes/MP4, adaptaciones horizontales y verticales si aplican, y archivos optimizados listos para publicar.'
          }
        ]}
      />
    </div>
  );
};
