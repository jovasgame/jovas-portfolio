import React, { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowDown, ArrowUpRight, Play, X } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { parseMediaUrl } from '../utils/mediaUtils';
import { CATEGORY_DEFINITIONS, navigateTo } from '../utils/router';
import { SplitWords } from './ui/Primitives';

const HERO_FALLBACK = '/images/extracted-01.jpg';

export const HeroSection: React.FC = () => {
  const { projects, brandAssets } = usePortfolio();
  const [reelOpen, setReelOpen] = useState(false);
  const [clock, setClock] = useState('');

  useEffect(() => {
    const update = () => {
      try {
        setClock(
          new Intl.DateTimeFormat('es-SV', {
            hour: '2-digit',
            minute: '2-digit',
            hour12: false,
            timeZone: 'America/El_Salvador'
          }).format(new Date())
        );
      } catch {
        setClock('');
      }
    };
    update();
    const id = window.setInterval(update, 30000);
    return () => window.clearInterval(id);
  }, []);

  const showreel = useMemo(() => {
    const withVideo = projects.filter((project) => Boolean(project.videoUrl?.trim()));
    return (
      withVideo.find((project) => /reel/i.test(project.title)) ||
      withVideo.find((project) => /2025/i.test(project.title)) ||
      withVideo[0] ||
      projects[0]
    );
  }, [projects]);

  const embed = showreel?.videoUrl
    ? parseMediaUrl(showreel.videoUrl, true, { autoPlay: true })
    : null;

  useEffect(() => {
    if (!reelOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setReelOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [reelOpen]);

  const headline =
    brandAssets.heroText && !/encendiendo/i.test(brandAssets.heroText)
      ? brandAssets.heroText
      : 'Animación 3D y motion design para marcas que quieren destacar.';

  const subtext =
    brandAssets.heroSubtext && !/fuego creativo|viscerales/i.test(brandAssets.heroSubtext)
      ? brandAssets.heroSubtext
      : 'Estudio independiente de José Luis Vásquez: spots publicitarios, identidades en movimiento y modelado PBR. Diez años de ejecución directa desde El Salvador.';

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const artProject = projects.find((project) => project.imageUrl === HERO_FALLBACK) || projects[0];

  return (
    <section id="inicio" className="relative isolate min-h-[100svh] overflow-hidden bg-[var(--ink)]">
      {/* Arte principal: pieza de arte conceptual con zoom lento */}
      <div className="absolute inset-y-0 right-0 w-full md:w-[68%] lg:w-[62%]">
        <picture className="block h-full w-full">
          <source media="(max-width: 767px)" srcSet="/images/hero-robot-mobile.jpg" />
          <img
            src="/images/hero-robot.jpg"
            alt=""
            aria-hidden="true"
            fetchPriority="high"
            decoding="async"
            className="kenburns h-full w-full object-cover"
            style={{ objectPosition: '52% 40%' }}
          />
        </picture>
        <div className="absolute inset-0 bg-[linear-gradient(90deg,var(--ink)_0%,rgba(15,16,17,0.92)_18%,rgba(15,16,17,0.45)_48%,rgba(15,16,17,0.18)_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(0deg,var(--ink)_0%,rgba(15,16,17,0.35)_26%,rgba(15,16,17,0.1)_55%,rgba(15,16,17,0.55)_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(15,16,17,0.7)_0%,rgba(15,16,17,0.5)_38%,rgba(15,16,17,0.72)_72%,var(--ink)_100%)] md:hidden" />
      </div>

      {/* Halos de color de marca, muy contenidos */}
      <div className="pointer-events-none absolute -left-40 top-1/3 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(237,135,56,0.12),transparent_62%)] blur-2xl" />
      <div className="pointer-events-none absolute right-[8%] top-[6%] h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(139,123,255,0.16),transparent_64%)] blur-3xl" />

      <div className="wrap relative z-10 flex min-h-[100svh] flex-col justify-between pb-6 pt-24 sm:pb-8 sm:pt-28 lg:pb-10">
        {/* Fila superior de contexto */}
        <div className="hero-fade flex items-start justify-between gap-6" style={{ ['--hd' as string]: '220ms' }}>
          <div className="flex flex-col gap-2">
            <span className="eyebrow">
              <span className="tick" />
              Estudio de motion design &amp; 3D
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--muted)]">
              El Salvador · Trabajo remoto global
            </span>
          </div>
          <div className="hidden items-center gap-2 rounded-full border border-[color:var(--line)] px-3 py-1.5 sm:flex">
            <span className="h-1.5 w-1.5 rounded-full bg-[#7bd88f]" />
            <span className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-[rgba(233,230,223,0.8)]">
              {clock || '--:--'} GMT-6 · Agenda abierta
            </span>
          </div>
        </div>

        {/* Bloque editorial */}
        <div className="max-w-[860px] pb-10 sm:pb-14">
          <SplitWords
            as="h1"
            eager
            text={headline}
            startDelay={320}
            stagger={38}
            className="display max-w-[16.5ch] text-[clamp(2.7rem,6.35vw,6rem)] text-[var(--paper)]"
          />

          <div className="mt-7 flex flex-col gap-6 sm:mt-8 md:flex-row md:items-end md:justify-between">
            <p
              className="hero-fade lead max-w-[46ch] text-[15px] leading-relaxed sm:text-base"
              style={{ ['--hd' as string]: '760ms' }}
            >
              {subtext}
            </p>
          </div>

          <div
            className="hero-fade mt-8 flex flex-wrap items-center gap-3"
            style={{ ['--hd' as string]: '880ms' }}
          >
            <button type="button" onClick={() => scrollTo('contacto')} className="btn btn-grad h-[50px] px-7">
              <span className="btn-grad-glow" aria-hidden="true" />
              Cotizar proyecto
              <ArrowUpRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => setReelOpen(true)}
              className="group inline-flex h-[50px] items-center gap-3 rounded-full border border-[color:var(--line)] pl-2 pr-5 text-[14px] text-[var(--paper)] transition-colors duration-300 hover:border-[rgba(233,230,223,0.32)] hover:bg-[rgba(233,230,223,0.04)]"
            >
              <span className="relative flex h-9 w-9 items-center justify-center rounded-full bg-[rgba(233,230,223,0.1)] transition-colors duration-300 group-hover:bg-[var(--paper)]">
                <Play className="h-3 w-3 fill-current text-[var(--paper)] transition-colors duration-300 group-hover:text-[#0f1011]" />
                <span className="absolute inset-0 animate-ping rounded-full border border-[rgba(233,230,223,0.25)]" />
              </span>
              Ver showreel
            </button>
          </div>

          <div
            className="hero-fade mt-9 flex flex-wrap items-center gap-x-7 gap-y-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--muted)]"
            style={{ ['--hd' as string]: '1000ms' }}
          >
            <span>10 años de producción</span>
            <span className="hidden h-1 w-1 rounded-full bg-[rgba(233,230,223,0.25)] sm:block" />
            <span>{projects.length} proyectos publicados</span>
            <span className="hidden h-1 w-1 rounded-full bg-[rgba(233,230,223,0.25)] sm:block" />
            <span>{CATEGORY_DEFINITIONS.length} disciplinas</span>
          </div>
        </div>

        {/* Pie del hero */}
        <div className="hero-fade flex items-end justify-between gap-6 border-t border-[color:var(--line)] pt-5" style={{ ['--hd' as string]: '1120ms' }}>
          <button
            type="button"
            onClick={() => scrollTo('trabajos')}
            className="group inline-flex items-center gap-3 text-left"
          >
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[color:var(--line)] transition-colors duration-300 group-hover:border-[rgba(233,230,223,0.3)]">
              <ArrowDown className="h-3.5 w-3.5 text-[var(--muted)] transition-transform duration-300 group-hover:translate-y-0.5 group-hover:text-[var(--paper)]" />
            </span>
            <span className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-[var(--muted)]">
              Scroll · Obras seleccionadas
            </span>
          </button>

          {artProject && (
            <button
              type="button"
              onClick={() => navigateTo(`/proyecto/${encodeURIComponent(artProject.id)}`)}
              className="group hidden items-center gap-3 sm:flex"
            >
              <span className="text-right">
                <span className="block font-mono text-[9px] uppercase tracking-[0.16em] text-[var(--muted)]">
                  Portada · {artProject.category}
                </span>
                <span className="block text-[12px] text-[rgba(233,230,223,0.85)]">
                  {artProject.title.trim()}
                </span>
              </span>
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[color:var(--line)] transition-all duration-300 group-hover:border-[var(--brand)] group-hover:bg-[var(--brand)]">
                <ArrowUpRight className="h-3.5 w-3.5 text-[var(--paper)] transition-colors group-hover:text-[#0f1011]" />
              </span>
            </button>
          )}
        </div>
      </div>

      {/* Showreel modal */}
      {reelOpen && embed && createPortal(
        <div
          className="fixed inset-0 z-[95] flex items-center justify-center bg-[rgba(8,9,10,0.94)] p-4 backdrop-blur-md sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label="Showreel JOVAS"
        >
          <button
            type="button"
            onClick={() => setReelOpen(false)}
            aria-label="Cerrar showreel"
            className="absolute right-4 top-4 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[rgba(233,230,223,0.2)] text-[var(--paper)] transition-colors hover:border-[var(--brand)] hover:text-[var(--brand)] sm:right-8 sm:top-8"
          >
            <X className="h-4 w-4" />
          </button>

          <div className="w-full max-w-6xl">
            <div className="mb-3 flex items-end justify-between gap-4">
              <div>
                <span className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-[var(--brand)]">
                  Showreel
                </span>
                <p className="mt-1 text-[13px] text-[rgba(233,230,223,0.8)]">
                  {showreel?.title.trim()}
                </p>
              </div>
              <span className="hidden font-mono text-[9.5px] uppercase tracking-[0.16em] text-[var(--muted)] sm:block">
                Sonido activado · ESC para cerrar
              </span>
            </div>

            <div className="aspect-video w-full overflow-hidden rounded-[16px] border border-[color:var(--line)] bg-black">
              {embed.type === 'iframe' ? (
                <iframe
                  src={embed.embedUrl}
                  title={showreel?.title || 'Showreel JOVAS'}
                  className="h-full w-full border-0"
                  allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                  allowFullScreen
                />
              ) : (
                <video
                  src={embed.embedUrl}
                  poster={showreel?.imageUrl}
                  controls
                  autoPlay
                  playsInline
                  className="h-full w-full"
                />
              )}
            </div>
          </div>
        </div>
        ,
        document.body
      )}
    </section>
  );
};
