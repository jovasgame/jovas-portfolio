import React, { useMemo, useState } from 'react';
import { ArrowDownRight, Play } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { getDirectThumbnailUrl, parseMediaUrl } from '../utils/mediaUtils';
import { trackProjectView } from '../utils/analyticsTracker';

export const HeroSection: React.FC = () => {
  const { projects, brandAssets, profile } = usePortfolio();
  const [reelPlaying, setReelPlaying] = useState(false);

  // Seleccionar el showreel real principal desde D1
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

  // Preferir maxresdefault (1280x720) en el Showreel Hero con respaldo automático a hqdefault
  const hdThumb = rawThumb.includes('img.youtube.com/vi/') && rawThumb.endsWith('/hqdefault.jpg')
    ? rawThumb.replace('/hqdefault.jpg', '/maxresdefault.jpg')
    : rawThumb;
  const [reelThumb, setReelThumb] = useState(hdThumb);

  React.useEffect(() => {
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

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handlePlayReel = () => {
    if (showreelProject?.id) trackProjectView(showreelProject.id);
    setReelPlaying(true);
  };

  return (
    <section id="inicio" className="bg-[#292626] text-[#F5F1EB] pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-20 lg:pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-14">
        {/* Bloque tipográfico principal */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end">
          <div className="lg:col-span-8 space-y-5">
            <div className="flex items-center gap-2.5 text-xs font-medium uppercase tracking-[0.1em] text-[#F5F1EB]/70 tabular">
              <span className="inline-block w-2 h-2 bg-[#ED8738] shrink-0" aria-hidden="true" />
              <span>
                {profile.name || 'José Luis Vásquez'} · El Salvador · {profile.experienceYears || '10 años'}
              </span>
            </div>

            <h1 className="font-display font-semibold text-[clamp(2.15rem,5.2vw,4.35rem)] leading-[1.03] tracking-[-0.03em] text-[#F5F1EB]">
              {headline}
            </h1>
          </div>

          <div className="lg:col-span-4 space-y-6">
            <p className="text-sm sm:text-base text-[#F5F1EB]/75 leading-relaxed">
              {subtext}
            </p>

            <div className="flex flex-wrap items-center gap-5">
              <a
                href="#contacto"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('contacto');
                }}
                className="inline-flex items-center justify-center bg-[#ED8738] text-[#121010] hover:bg-[#F5F1EB] font-semibold text-sm px-6 py-3.5 transition-colors duration-150"
              >
                Cotizar proyecto
              </a>

              <a
                href="#proyectos"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('proyectos');
                }}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#F5F1EB]/85 hover:text-[#ED8738] border-b border-[#F5F1EB]/30 hover:border-[#ED8738] pb-1 transition-colors duration-150"
              >
                <span>Ver proyectos</span>
                <ArrowDownRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Showreel real (Lite facade 16:9: 0 KB de iframe hasta que el visitante pulsa reproducir) */}
        <div className="border border-[#F5F1EB]/15 bg-[#121010]">
          <div className="relative aspect-video w-full overflow-hidden bg-[#121010]">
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
                onClick={handlePlayReel}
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
                    // YouTube devuelve placeholder gris 120x90 cuando no existe maxresdefault
                    if (e.currentTarget.naturalWidth <= 120 && reelThumb !== rawThumb) {
                      setReelThumb(rawThumb);
                    }
                  }}
                  className="w-full h-full object-cover opacity-85 group-hover:opacity-100 group-hover:scale-[1.01] transition-all duration-300"
                />

                {/* Control plano centrado sin sombras ni degradés */}
                <div className="absolute inset-0 flex items-center justify-center bg-[#121010]/35 group-hover:bg-[#121010]/20 transition-colors duration-200">
                  <span className="inline-flex items-center gap-3 bg-[#121010] border border-[#F5F1EB]/30 group-hover:border-[#ED8738] px-5 py-3 text-xs sm:text-sm font-medium text-[#F5F1EB] transition-colors">
                    <Play className="w-4 h-4 fill-[#ED8738] text-[#ED8738]" />
                    <span>Reproducir showreel</span>
                  </span>
                </div>
              </button>
            )}
          </div>

          {/* Barra de metadatos editorial bajo el reel */}
          <div className="px-4 sm:px-6 py-3 border-t border-[#F5F1EB]/12 flex flex-wrap items-center justify-between gap-2 text-xs text-[#F5F1EB]/65 tabular">
            <span className="font-medium text-[#F5F1EB]/90">
              {showreelProject?.title || 'Showreel Comercial y 3D'}
            </span>
            <span>
              {showreelProject?.category || 'Animación'} · {showreelProject?.year || '2025'}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
