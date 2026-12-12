import React, { useEffect, useRef, useState } from 'react';

/**
 * Preloader de entrada: cortina negra con contador y barra fina.
 * Al terminar escribe `data-loaded` en <html>, lo que dispara la
 * entrada escalonada del hero por CSS y retira la cortina.
 */
export const Preloader: React.FC = () => {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const coarse = window.matchMedia?.('(pointer: coarse)').matches;

    if (reduced) {
      document.documentElement.setAttribute('data-loaded', 'true');
      setHidden(true);
      return;
    }

    document.documentElement.removeAttribute('data-loaded');
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';

    const duration = coarse ? 1000 : 1650;
    let raf = 0;
    let start = 0;
    let timeout = 0;

    const tick = (now: number) => {
      if (!start) start = now;
      const p = Math.min(1, (now - start) / duration);
      setProgress(p);
      if (p < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        document.documentElement.setAttribute('data-loaded', 'true');
        document.documentElement.style.overflow = '';
        document.body.style.overflow = '';
        setDone(true);
        timeout = window.setTimeout(() => setHidden(true), 1050);
      }
    };

    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(timeout);
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
      document.documentElement.setAttribute('data-loaded', 'true');
    };
  }, []);

  if (hidden) return null;

  return (
    <div
      className={`preloader ${done ? 'is-done' : ''}`}
      aria-hidden={done ? 'true' : undefined}
      aria-label="Cargando el portafolio"
      role="status"
    >
      <div className="flex h-full w-full flex-col justify-between p-5 sm:p-8">
        <div className="flex items-start justify-between gap-6">
          <img
            src="/brand/logo-horizontal-dark.png"
            alt="JOVAS"
            width={160}
            height={60}
            className="h-7 w-auto object-contain sm:h-8"
          />
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--muted)]">
            Motion Design &amp; 3D
          </span>
        </div>

        <div className="flex items-end justify-between gap-6">
          <div className="space-y-3">
            <p className="font-display text-[clamp(3rem,8vw,7rem)] font-medium leading-none tracking-[-0.05em] text-[var(--paper)]">
              JOVAS<span className="ml-2 inline-block h-[0.12em] w-[0.12em] bg-[var(--brand)] align-baseline" />
            </p>
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--muted)]">
              Portafolio — El Salvador
            </span>
          </div>

          <span className="font-mono text-[clamp(1.5rem,3vw,2.6rem)] tracking-[-0.02em] text-[var(--paper)] tabular">
            {String(Math.round(progress * 100)).padStart(3, '0')}
          </span>
        </div>

        <div className="mt-6 space-y-3">
          <div className="preloader-bar">
            <span style={{ transform: `scaleX(${Math.max(0.02, progress)})` }} />
          </div>
          <div className="flex items-center justify-between font-mono text-[9.5px] uppercase tracking-[0.2em] text-[var(--muted)]">
            <span>Animación 3D · Motion graphics · Dirección de arte</span>
            <span className="hidden sm:inline">José Luis Vásquez</span>
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * Etiqueta que sigue al cursor sobre piezas multimedia.
 * Sólo se activa al pasar sobre elementos con [data-cursor-label].
 */
export const CursorLabel: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState('Ver');
  const [active, setActive] = useState(false);
  const lastLabel = useRef('');

  useEffect(() => {
    if (window.matchMedia?.('(pointer: coarse)').matches) return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;

    const el = ref.current;
    if (!el) return;
    document.documentElement.classList.add('cursor-ready');

    let raf = 0;
    let x = -100;
    let y = -100;

    const paint = () => {
      raf = 0;
      el.style.left = `${x}px`;
      el.style.top = `${y}px`;
    };

    const onMove = (event: PointerEvent) => {
      x = event.clientX;
      y = event.clientY;
      if (!raf) raf = requestAnimationFrame(paint);

      const target = (event.target as HTMLElement | null)?.closest?.(
        '[data-cursor-label]'
      ) as HTMLElement | null;

      if (target) {
        const next = target.getAttribute('data-cursor-label') || 'Ver';
        if (next !== lastLabel.current) {
          lastLabel.current = next;
          setLabel(next);
        }
        setActive(true);
      } else {
        lastLabel.current = '';
        setActive(false);
      }
    };

    const onLeave = () => setActive(false);

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
      document.documentElement.classList.remove('cursor-ready');
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div ref={ref} className={`cursor-label ${active ? 'is-on' : ''}`} aria-hidden="true">
      {label}
    </div>
  );
};
