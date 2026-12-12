import React, { useEffect, useMemo, useState } from 'react';
import { ArrowDownRight, Play } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { getDirectThumbnailUrl, parseMediaUrl } from '../utils/mediaUtils';
import { trackProjectView } from '../utils/analyticsTracker';
import { MonumentalWordmark } from './MonumentalWordmark';

const HERO_CAPABILITIES = [
  'Motion Graphics y Spots',
  'Animación 3D Comercial',
  'Identidad y Logos 3D',
  'Modelado PBR y Concepto'
];

export const HeroSection: React.FC = () => {
  const { projects, brandAssets } = usePortfolio();
  const [reelPlaying, setReelPlaying] = useState(false);

  const showreelProject = useMemo(() => {
    const withVideo = projects.filter((p) => Boolean(p.videoUrl && p.videoUrl.trim()));
    return (
      withVideo.find((p) => /reel/i.test(p.title)) ||
      withVideo.find((p) => /2025/i.test(p.title)) ||
      withVideo[0] ||
      projects[0]
    );
  }, [projects]);

  const rawThumb = showreelProject
    ? getDirectThumbnailUrl(showreelProject.imageUrl || showreelProject.videoUrl, showreelProject.category)
    : '/images/extracted-01.jpg';

  const hdThumb =
    rawThumb.includes('img.youtube.com/vi/') && rawThumb.endsWith('/hqdefault.jpg')
      ? rawThumb.replace('/hqdefault.jpg', '/maxresdefault.jpg')
      : rawThumb;

  const [reelThumb, setReelThumb] = useState(hdThumb);
  useEffect(() => {
    setReelThumb(hdThumb);
  }, [hdThumb]);

  const reelEmbed = showreelProject?.videoUrl
    ? parseMediaUrl(showreelProject.videoUrl, true, { autoPlay: true, muted: false })
    : null;

  const headline =
    brandAssets.heroText && !/encendiendo/i.test(brandAssets.heroText)
      ? brandAssets.heroText
      : 'Animación 3D y motion design para marcas y agencias.';

  const subtext =
    brandAssets.heroSubtext && !/fuego creativo|viscerales/i.test(brandAssets.heroSubtext)
      ? brandAssets.heroSubtext
      : 'Producción de spots publicitarios, identidades animadas y modelos 3D PBR por José Luis Vásquez. Diez años de ejecución directa desde El Salvador.';

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="inicio" className="bg-[#292626] text-[#F5F1EB] pt-6 sm:pt-8 pb-12 sm:pb-20 px-3 sm:px-5">
      <div className="max-w-[1440px] mx-auto space-y-6 sm:space-y-8">
        {/* 1. Wordmark Monumental Edge-to-Edge (firma técnica de Cosmos Studio) */}
        <div className="pt-2 sm:pt-4">
          <MonumentalWordmark className="w-full h-auto block" color="#F5F1EB" />
        </div>

        {/* 2. Franja de 4 capacidades con divisores punteados 1px dashed (exacta técnica Cosmos) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 pt-1">
          {HERO_CAPABILITIES.map((cap) => (
            <div
              key={cap}
              className="pb-3.5 text-center text-xs sm:text-sm font-medium text-[#F5F1EB]/80 border-b border-dashed border-[#F5F1EB]/20"
            >
              {cap}
            </div>
          ))}
        </div>

        {/* 3. Escenario principal Showreel redondeado (#121010) con portada HD y control flotante */}
        <div className="rounded-[20px] sm:rounded-[28px] overflow-hidden bg-[#121010] border border-[#F5F1EB]/12">
          <div className="relative aspect-[16/10] sm:aspect-[16/9] lg:aspect-[21/10] w-full bg-[#121010] overflow-hidden">
            {reelPlaying && reelEmbed?.type === 'iframe' ? (
              <iframe
                src={reelEmbed.embedUrl}
                title={showreelProject?.title || 'Showreel JOVAS'}
                className="absolute inset-0 w-full h-full border-0"
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                allowFullScreen
              />
            ) : (
              <button
                type="button"
                onClick={() => {
                  if (showreelProject?.id) trackProjectView(showreelProject.id);
                  setReelPlaying(true);
                }}
                className="group relative w-full h-full block text-left cursor-pointer"
                aria-label={`Reproducir ${showreelProject?.title || 'Showreel'}`}
              >
                <img
                  src={reelThumb}
                  alt={showreelProject?.title || 'Showreel JOVAS Motion Designer'}
                  fetchPriority="high"
                  decoding="async"
                  onError={() => {
                    if (reelThumb !== rawThumb) setReelThumb(rawThumb);
                  }}
                  onLoad={(e) => {
                    if (e.currentTarget.naturalWidth <= 120 && reelThumb !== rawThumb) {
                      setReelThumb(rawThumb);
                    }
                  }}
                  className="w-full h-full object-cover opacity-80 group-hover:opacity-95 group-hover:scale-[1.02] transition-all duration-500"
                />

                {/* Etiqueta superior centrada estilo Cosmos */}
                <div className="absolute top-4 sm:top-6 left-1/2 -translate-x-1/2 z-10 px-4 py-2 rounded-xl bg-[#121010]/85 border border-[#F5F1EB]/18 text-xs font-medium text-[#F5F1EB] flex items-center gap-2.5 whitespace-nowrap">
                  <span className="inline-block w-2 h-2 rounded-full bg-[#C62F38]" aria-hidden="true" />
                  <span>{showreelProject?.title || 'Showreel 2025'}</span>
                  <span className="text-[#F5F1EB]/35">|</span>
                  <span className="text-[#ED8738]">Reproducir</span>
                </div>

                {/* Botón central de reproducción */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#121010]/85 border border-[#F5F1EB]/30 group-hover:border-[#ED8738] group-hover:bg-[#ED8738] text-[#F5F1EB] group-hover:text-[#121010] flex items-center justify-center transition-colors duration-200">
                    <Play className="w-6 h-6 sm:w-7 sm:h-7 fill-current ml-0.5" />
                  </span>
                </div>

                {/* Metadatos discretos inferiores en esquina */}
                <div className="hidden sm:flex absolute bottom-5 left-6 right-6 items-center justify-between text-[11px] uppercase tracking-[0.12em] text-[#F5F1EB]/80 tabular">
                  <span className="px-3 py-1 rounded-lg bg-[#121010]/80 border border-[#F5F1EB]/15">
                    DESDE 2016 · EL SALVADOR
                  </span>
                  <span className="px-3 py-1 rounded-lg bg-[#121010]/80 border border-[#F5F1EB]/15">
                    PRODUCCIÓN 4K · 60 FPS · PBR
                  </span>
                </div>
              </button>
            )}
          </div>

          {/* 4. Franja editorial B2B integrada al pie del escenario Hero */}
          <div className="px-5 sm:px-8 lg:px-10 py-6 sm:py-8 border-t border-dashed border-[#F5F1EB]/15 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7 space-y-2">
              <h1 className="font-display font-semibold text-2xl sm:text-3xl lg:text-4xl leading-[1.12] text-[#F5F1EB]">
                {headline}
              </h1>
              <p className="text-sm sm:text-base text-[#F5F1EB]/70 leading-relaxed max-w-2xl">
                {subtext}
              </p>
            </div>

            <div className="lg:col-span-5 flex flex-wrap items-center lg:justify-end gap-4">
              <a
                href="#contacto"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo('contacto');
                }}
                className="inline-flex items-center justify-center rounded-xl bg-[#ED8738] text-[#121010] hover:bg-[#F5F1EB] font-semibold text-sm px-6 py-3.5 transition-colors duration-150"
              >
                Cotizar proyecto
              </a>
              <a
                href="#proyectos"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo('proyectos');
                }}
                className="inline-flex items-center gap-1.5 px-4 py-3.5 rounded-xl border border-[#F5F1EB]/15 text-sm font-medium text-[#F5F1EB]/85 hover:border-[#ED8738] hover:text-[#ED8738] transition-colors"
              >
                <span>Explorar trabajos</span>
                <ArrowDownRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
