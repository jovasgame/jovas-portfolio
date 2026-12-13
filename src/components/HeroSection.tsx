import React, { useMemo, useRef, useState } from 'react';
import { ArrowUpRight, Play, X } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
const extractYouTubeId = (url?: string): string | null => {
  if (!url) return null;
  const m = url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
  return m ? m[1] : null;
};
import { useScrollParallax } from '../hooks/useScrollEffects';
import { CategorySlug, navigateTo } from '../utils/router';
import { MonumentalWordmark } from './MonumentalWordmark';
import { VerticalSlider, VerticalSlide } from './VerticalSlider';

const HERO_PILLARS: { label: string; slug: CategorySlug }[] = [
  { label: 'Animación 2D-3D', slug: 'animacion' },
  { label: 'Ilustración Conceptual', slug: 'ilustracion' },
  { label: 'Marcas & Branding', slug: 'marcas-branding' },
  { label: 'Modelado 3D', slug: 'modelado-3d' },
  { label: 'Fotografía', slug: 'fotografia' }
];

const HERO_SLIDES: VerticalSlide[] = [
  {
    image: '/images/extracted-01.jpg',
    title: 'Animación 2D/3D',
    text: 'Spots comerciales, intros de marca y piezas listas para pauta.'
  },
  {
    image: '/images/extracted-03.jpg',
    title: 'Modelado 3D PBR',
    text: 'Producto, empaque y lookdev con materiales físicos.'
  },
  {
    image: '/images/extracted-02.jpg',
    title: 'Ilustración Conceptual',
    text: 'Styleframes, key art y personajes listos para animar.'
  },
  {
    image: '/images/extracted-04.jpg',
    title: 'Fotografía',
    text: 'Luz natural, arquitectura y textura visual.'
  }
];

export const HeroSection: React.FC = () => {
  const { projects } = usePortfolio();
  const [isPlayingReel, setIsPlayingReel] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const wordmarkRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  const showreelProject = useMemo(() => {
    return (
      projects.find((p) => p.videoUrl && /intro|reel|showreel/i.test(p.title)) ||
      projects.find((p) => p.videoUrl) ||
      projects[0]
    );
  }, [projects]);

  const videoUrl = showreelProject?.videoUrl || '';
  const ytId = extractYouTubeId(videoUrl);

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
  });

  return (
    <section
      id="inicio"
      ref={sectionRef}
      className="pt-4 sm:pt-6 pb-8 sm:pb-12 px-3 sm:px-5 bg-paper"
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
          <MonumentalWordmark className="w-full h-auto block text-ink" />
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
              className="group pb-3 border-b border-dashed border-line hover:border-accent text-center transition-colors flex items-center justify-center gap-1.5"
            >
              <span className="text-xs sm:text-sm font-medium text-ink/85 group-hover:text-accent transition-colors">
                {item.label}
              </span>
              <ArrowUpRight className="w-3.5 h-3.5 text-accent opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
            </a>
          ))}
        </div>

        {/* 3. Escenario Showreel redondeado con tipografía cinética superpuesta y reproductor inline */}
        <div
          ref={stageRef}
          className="rounded-[20px] sm:rounded-[28px] overflow-hidden bg-chrome will-change-transform"
        >
          <div className="relative aspect-[16/10] sm:aspect-[16/9] lg:aspect-[21/9] w-full bg-chrome overflow-hidden">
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
                  className="absolute top-4 right-4 z-20 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-chrome/90 border border-chrome-line text-xs font-medium text-chrome-ink hover:border-accent cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                  <span>Cerrar</span>
                </button>
              </>
            ) : (
              <>
                <VerticalSlider
                  className="v-slider--fill"
                  variant="numbers"
                  label="Disciplinas de JOVAS Motion Designer"
                  slides={HERO_SLIDES}
                />

                {/* Acceso al showreel sobre el slider */}
                <button
                  type="button"
                  onClick={() => (ytId ? setIsPlayingReel(true) : navigateTo('/trabajos'))}
                  aria-label="Reproducir Showreel de JOVAS Motion Designer"
                  className="absolute top-4 left-1/2 -translate-x-1/2 z-20 inline-flex items-center gap-2 sm:gap-2.5 px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full bg-chrome/85 border border-chrome-line hover:border-accent transition-colors whitespace-nowrap cursor-pointer"
                >
                  <span className="w-2 h-2 rounded-full bg-crimson online-pulse shrink-0" aria-hidden="true" />
                  <span className="text-[11px] sm:text-xs font-medium uppercase tracking-[0.12em] text-chrome-ink whitespace-nowrap">
                    SHOWREEL 2025
                  </span>
                  <span className="text-chrome-ink/30" aria-hidden="true">|</span>
                  <span className="inline-flex items-center gap-1 text-[11px] sm:text-xs font-medium text-accent whitespace-nowrap">
                    <Play className="w-3 h-3 fill-current" />
                    <span>Reproducir</span>
                  </span>
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
