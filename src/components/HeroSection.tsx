import React, { useMemo, useRef, useState } from 'react';
import { ArrowUpRight, Pause, Play, X } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
const extractYouTubeId = (url?: string): string | null => {
  if (!url) return null;
  const m = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
  return m ? m[1] : null;
};
import { useScrollParallax } from '../hooks/useScrollEffects';
import { CategorySlug, navigateTo } from '../utils/router';
import { MonumentalWordmark } from './MonumentalWordmark';

const HERO_PILLARS: { label: string; slug: CategorySlug }[] = [
  { label: 'Animación 2D-3D', slug: 'animacion' },
  { label: 'Ilustración Conceptual', slug: 'ilustracion' },
  { label: 'Marcas & Branding', slug: 'marcas-branding' },
  { label: 'Modelado 3D', slug: 'modelado-3d' },
  { label: 'Fotografía', slug: 'fotografia' }
];

export const HeroSection: React.FC = () => {
  const { projects } = usePortfolio();
  const [isPlayingReel, setIsPlayingReel] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const wordmarkRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const coverImgRef = useRef<HTMLImageElement>(null);

  const showreelProject = useMemo(() => {
    return (
      projects.find((p) => p.videoUrl && /intro|reel|showreel/i.test(p.title)) ||
      projects.find((p) => p.videoUrl) ||
      projects[0]
    );
  }, [projects]);

  const videoUrl = showreelProject?.videoUrl || '';
  const ytId = extractYouTubeId(videoUrl);

  // Portada panorámica 16:9 de obra real del autor en paleta cálida (sin bandas negras ni violetas)
  const reelCover = '/images/extracted-01.jpg';

  // Scrub de scroll estilo Cosmos Studio: comprime suavemente el wordmark y expande/mueve el showreel a 60fps
  useScrollParallax(sectionRef, ({ scrollY }) => {
    const clamped = Math.min(scrollY, 680);
    const ratio = clamped / 680;

    if (wordmarkRef.current) {
      const y = -ratio * 34;
      const scaleY = 1 - ratio * 0.08;
      const scaleX = 1 - ratio * 0.03;
      const opacity = Math.max(0.45, 1 - ratio * 0.45);
      wordmarkRef.current.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0) scale(${scaleX.toFixed(4)}, ${scaleY.toFixed(4)})`;
      wordmarkRef.current.style.opacity = opacity.toFixed(3);
    }

    if (stageRef.current) {
      const stageY = -ratio * 16;
      const stageScale = 0.992 + Math.min(1, ratio * 1.4) * 0.008;
      stageRef.current.style.transform = `translate3d(0, ${stageY.toFixed(1)}px, 0) scale(${stageScale.toFixed(4)})`;
    }

    if (coverImgRef.current) {
      const imgShift = ratio * 28;
      const imgScale = 1.04 + ratio * 0.06;
      coverImgRef.current.style.transform = `translate3d(0, ${imgShift.toFixed(1)}px, 0) scale(${imgScale.toFixed(4)})`;
    }
  });

  return (
    <section
      id="inicio"
      ref={sectionRef}
      className="pt-4 sm:pt-6 pb-8 sm:pb-12 px-3 sm:px-5 bg-[#292626]"
    >
      <div className="max-w-[1440px] mx-auto space-y-5 sm:space-y-6">
        {/* H1 real de la página (el bloque ENFOQUE que lo acompañaba ahora vive bajo las FAQ) */}
        <h1 className="sr-only">
          Animación 3D y motion design para marcas y agencias — JOVAS Motion Designer
        </h1>

        {/* 1. Wordmark monolítico edge-to-edge JOVAS MOTION (exacto a COSMOS STUDIO) */}
        <div
          ref={wordmarkRef}
          className="w-full pt-1 sm:pt-2 origin-top will-change-transform"
        >
          <MonumentalWordmark className="w-full h-auto block" color="#F5F1EB" />
        </div>

        {/* 2. 5 disciplinas con borde inferior punteado (exacto a .home-header_services) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 pt-1">
          {HERO_PILLARS.map((item) => (
            <a
              key={item.slug}
              href={`/categoria/${item.slug}`}
              onClick={(e) => {
                e.preventDefault();
                navigateTo(`/categoria/${item.slug}`);
              }}
              className="group pb-3 border-b border-dashed border-[#F5F1EB]/25 hover:border-[#ED8738] text-center transition-colors flex items-center justify-center gap-1.5"
            >
              <span className="text-xs sm:text-sm font-medium text-[#F5F1EB]/85 group-hover:text-[#ED8738] transition-colors">
                {item.label}
              </span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#ED8738] opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
            </a>
          ))}
        </div>

        {/* 3. Escenario Showreel redondeado con tipografía cinética superpuesta y reproductor inline */}
        <div
          ref={stageRef}
          className="rounded-[20px] sm:rounded-[28px] overflow-hidden bg-[#121010] border border-[#F5F1EB]/12 will-change-transform"
        >
          <div className="relative aspect-[16/10] sm:aspect-[16/9] lg:aspect-[21/9] w-full bg-[#121010] overflow-hidden">
            {isPlayingReel && ytId ? (
              <>
                <iframe
                  src={`https://www.youtube.com/embed/${ytId}?autoplay=1&rel=0&modestbranding=1`}
                  title="JOVAS Motion Designer — Showreel"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full border-0"
                />
                <button
                  type="button"
                  onClick={() => setIsPlayingReel(false)}
                  aria-label="Cerrar showreel"
                  className="absolute top-4 right-4 z-20 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#121010]/90 border border-[#F5F1EB]/20 text-xs font-medium text-[#F5F1EB] hover:border-[#ED8738] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                  <span>Cerrar</span>
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => (ytId ? setIsPlayingReel(true) : navigateTo('/trabajos'))}
                className="group relative w-full h-full block cursor-pointer text-left"
                aria-label="Reproducir Showreel de JOVAS Motion Designer"
              >
                <img
                  ref={coverImgRef}
                  src={reelCover}
                  onError={(e) => {
                    const img = e.currentTarget;
                    if (ytId && img.src.includes('maxresdefault')) {
                      img.src = `https://i.ytimg.com/vi/${ytId}/hqdefault.jpg`;
                    } else if (!img.src.includes('/images/extracted-01.jpg')) {
                      img.src = '/images/extracted-01.jpg';
                    }
                  }}
                  alt="Showreel comercial — JOVAS Motion Designer"
                  width={1280}
                  height={720}
                  fetchPriority="high"
                  className="w-full h-full object-cover object-center will-change-transform scale-[1.04] opacity-75 group-hover:opacity-90 transition-opacity duration-300"
                />

                {/* Capa oscura plana controlada para contraste legible del texto de showreel (cero degradés) */}
                <div className="absolute inset-0 bg-[#121010]/45 group-hover:bg-[#121010]/30 transition-colors" aria-hidden="true" />

                {/* Micro-etiqueta superior centrada */}
                <div className="absolute top-3.5 sm:top-6 left-1/2 -translate-x-1/2 z-10 inline-flex items-center gap-2 sm:gap-2.5 px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full bg-[#121010]/90 border border-[#F5F1EB]/18 group-hover:border-[#ED8738] transition-colors whitespace-nowrap">
                  <span className="w-2 h-2 rounded-full bg-[#C62F38] online-pulse shrink-0" aria-hidden="true" />
                  <span className="text-[11px] sm:text-xs font-medium uppercase tracking-[0.12em] text-[#F5F1EB] whitespace-nowrap">
                    SHOWREEL 2025
                  </span>
                  <span className="text-[#F5F1EB]/30" aria-hidden="true">|</span>
                  <span className="text-[11px] sm:text-xs font-medium text-[#ED8738] whitespace-nowrap">
                    Reproducir
                  </span>
                </div>

                {/* Composición tipográfica estilo Cosmos dentro del frame del showreel */}
                <div className="absolute inset-0 z-10 flex flex-col items-center justify-center px-6 text-center pointer-events-none">
                  <p className="font-display font-semibold uppercase tracking-[0.06em] text-2xl sm:text-5xl lg:text-6xl text-[#F5F1EB] leading-[0.98]">
                    MOTION &amp; 3D
                  </p>
                  <p className="font-display font-medium uppercase tracking-[0.12em] text-lg sm:text-3xl lg:text-4xl text-[#F5F1EB]/90 mt-1">
                    DESIGN STUDIO
                  </p>
                </div>

                {/* Metadato esquina inferior izquierda ("desde 2016") */}
                <div className="hidden sm:flex absolute bottom-6 left-7 z-10 flex-col text-[11px] uppercase tracking-[0.12em] text-[#F5F1EB]/70 tabular leading-tight">
                  <span>desde</span>
                  <span className="text-[#F5F1EB] font-medium pl-4">2016</span>
                </div>

                {/* Metadato esquina inferior derecha + botón circular Play/Pause estilo Cosmos */}
                <div className="absolute bottom-4 right-4 sm:bottom-6 sm:right-7 z-10 flex items-center gap-4">
                  <div className="hidden md:block text-right text-[10px] uppercase tracking-[0.14em] text-[#F5F1EB]/70 leading-snug">
                    <span className="block">PRODUCCIÓN</span>
                    <span className="block">AUDIOVISUAL</span>
                    <span className="block text-[#ED8738]">4K · 60 FPS</span>
                  </div>
                  <span className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#121010]/90 border border-[#F5F1EB]/25 group-hover:bg-[#ED8738] group-hover:border-[#ED8738] text-[#F5F1EB] group-hover:text-[#121010] flex items-center justify-center transition-colors">
                    {isPlayingReel ? (
                      <Pause className="w-4 h-4 fill-current" />
                    ) : (
                      <Play className="w-4 h-4 fill-current ml-0.5" />
                    )}
                  </span>
                </div>
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
