import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, Download, X } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollEffects';
import { CERTIFICATES, Certificate } from '../data/certificates';

/**
 * Certificaciones reales del estudio presentadas como carrusel horizontal:
 * avance automático suave (se detiene al interactuar), flechas, swipe/scroll-snap
 * y visor ampliado con enlace al PDF original.
 */
export const CertificatesSection: React.FC = () => {
  const reveal = useScrollReveal(0.08);
  const trackRef = useRef<HTMLDivElement>(null);
  const [selected, setSelected] = useState<Certificate | null>(null);
  const [index, setIndex] = useState(0);
  const [atStart, setAtStart] = useState(true);
  const pausedRef = useRef(false);
  const closeRef = useRef<HTMLButtonElement>(null);

  const step = useCallback(() => {
    const track = trackRef.current;
    if (!track) return 1;
    const first = track.firstElementChild as HTMLElement | null;
    if (!first) return 1;
    const gap = parseFloat(getComputedStyle(track).columnGap || getComputedStyle(track).gap || '0');
    return first.offsetWidth + (Number.isFinite(gap) ? gap : 0);
  }, []);

  const updatePosition = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const cardStep = step();
    const maxIndex = Math.max(0, CERTIFICATES.length - Math.round(track.clientWidth / cardStep));
    const nextIndex = Math.min(maxIndex, Math.max(0, Math.round(track.scrollLeft / cardStep)));
    setIndex(nextIndex);
    setAtStart(track.scrollLeft <= 4);
  }, [step]);

  useEffect(() => {
    updatePosition();
  }, [updatePosition]);

  const goTo = useCallback(
    (target: number) => {
      const track = trackRef.current;
      if (!track) return;
      const cardStep = step();
      const maxScroll = track.scrollWidth - track.clientWidth;
      track.scrollTo({ left: Math.min(maxScroll, target * cardStep), behavior: 'smooth' });
    },
    [step]
  );

  const goNext = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    if (track.scrollLeft + track.clientWidth >= track.scrollWidth - 4) {
      track.scrollTo({ left: 0, behavior: 'smooth' });
      return;
    }
    goTo(index + 1);
  }, [goTo, index]);

  const goPrev = useCallback(() => {
    if (atStart) {
      const track = trackRef.current;
      if (!track) return;
      track.scrollTo({ left: track.scrollWidth, behavior: 'smooth' });
      return;
    }
    goTo(index - 1);
  }, [atStart, goTo, index]);

  // Avance automático tipo marquesina: se pausa al pasar el cursor, al enfocar
  // o con el visor abierto, y se desactiva con prefers-reduced-motion.
  useEffect(() => {
    const reduceMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return;

    const id = window.setInterval(() => {
      if (pausedRef.current || selected) return;
      goNext();
    }, 4800);
    return () => window.clearInterval(id);
  }, [goNext, selected]);

  // Visor: bloqueo de scroll, cierre con Escape y foco inicial
  useEffect(() => {
    if (!selected) return;
    pausedRef.current = true;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKeyDown);
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
      pausedRef.current = false;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selected]);

  return (
    <>
      <div ref={reveal.ref} id="certificaciones" className={`space-y-8 reveal-block ${reveal.visible ? 'is-visible' : ''}`}>
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div className="space-y-2">
            <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-accent block">
              CERTIFICACIONES
            </span>
            <h2 className="font-display font-medium text-2xl sm:text-4xl text-ink tracking-tight">
              Formación certificada en diseño, motion y 3D
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs text-ink/50 tabular">
              {String(index + 1).padStart(2, '0')} / {String(CERTIFICATES.length).padStart(2, '0')}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Certificado anterior"
                className="w-10 h-10 rounded-full bg-surface text-ink hover:text-accent inline-flex items-center justify-center transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-default"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Certificado siguiente"
                className="w-10 h-10 rounded-full bg-surface text-ink hover:text-accent inline-flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        <div
          className="relative"
          onMouseEnter={() => {
            pausedRef.current = true;
          }}
          onMouseLeave={() => {
            pausedRef.current = false;
          }}
          onFocusCapture={() => {
            pausedRef.current = true;
          }}
          onBlurCapture={() => {
            pausedRef.current = false;
          }}
        >
          <div
            ref={trackRef}
            onScroll={updatePosition}
            className="no-scrollbar flex gap-4 sm:gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-1"
            role="region"
            aria-roledescription="carrusel"
            aria-label="Certificaciones de José Luis Vásquez"
          >
            {CERTIFICATES.map((certificate, i) => (
              <button
                key={certificate.id}
                type="button"
                onClick={() => setSelected(certificate)}
                className="group snap-start shrink-0 w-[85%] sm:w-[47%] lg:w-[31.6%] flex flex-col rounded-2xl bg-surface p-3 text-left transition-transform duration-300 hover:-translate-y-1 cursor-pointer"
                aria-label={`Ver certificado: ${certificate.title}`}
                aria-roledescription="diapositiva"
              >
                <div className="aspect-[1.29] w-full overflow-hidden rounded-xl bg-white">
                  <img
                    src={certificate.thumb}
                    alt={`Certificado de ${certificate.title} — ${certificate.issuer}`}
                    loading={i < 3 ? 'eager' : 'lazy'}
                    decoding="async"
                    width={600}
                    height={464}
                    className="w-full h-full object-contain group-hover:scale-[1.02] transition-transform duration-500"
                  />
                </div>

                <div className="px-1.5 pt-4 pb-1 space-y-1.5">
                  <span className="text-[10px] font-medium uppercase tracking-[0.14em] text-ink/45 block">
                    {certificate.issuer} · {certificate.date}
                  </span>
                  <h3 className="font-display font-medium text-base text-ink leading-snug">
                    {certificate.title}
                  </h3>
                </div>
              </button>
            ))}
          </div>

          {/* Degradados laterales para insinuar más contenido */}
          <div className="pointer-events-none absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-paper to-transparent" aria-hidden="true" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-paper to-transparent" aria-hidden="true" />
        </div>
      </div>

      {/* Visor ampliado del certificado (portal a body para que position: fixed
          no herede el containing block de los bloques con transform) */}
      {selected &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={selected.title}
            className="fixed inset-0 z-50 bg-chrome/95 flex items-center justify-center p-4"
            onClick={() => setSelected(null)}
          >
            <div
              className="relative w-full max-w-5xl max-h-[92vh] flex flex-col rounded-2xl bg-chrome overflow-hidden"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="shrink-0 px-5 py-4 flex flex-wrap items-center justify-between gap-3 border-b border-chrome-line">
                <div className="min-w-0">
                  <span className="text-[10px] uppercase tracking-[0.14em] text-chrome-ink/50 block">
                    {selected.issuer} · {selected.date}
                  </span>
                  <h3 className="font-display font-medium text-base text-chrome-ink truncate">
                    {selected.title}
                  </h3>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <a
                    href={selected.pdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-chrome-soft text-xs font-medium text-chrome-ink hover:text-accent transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Abrir PDF</span>
                  </a>
                  <button
                    ref={closeRef}
                    type="button"
                    onClick={() => setSelected(null)}
                    aria-label="Cerrar certificado"
                    className="w-9 h-9 rounded-xl bg-chrome-soft text-chrome-ink hover:text-accent inline-flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="flex-1 min-h-0 bg-white overflow-auto flex items-center justify-center">
                <img
                  src={selected.image}
                  alt={`Certificado de ${selected.title} — ${selected.issuer}`}
                  className="max-h-full w-auto max-w-full object-contain"
                />
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
};
