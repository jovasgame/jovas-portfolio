import { useEffect, useRef, useState } from 'react';

/**
 * Progreso global de scroll (0..1) actualizado con requestAnimationFrame (60fps, cero re-renders bloqueantes).
 */
export const usePageScrollProgress = () => {
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let rafId = 0;
    const update = () => {
      rafId = 0;
      const doc = document.documentElement;
      const max = Math.max(1, doc.scrollHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, window.scrollY / max));
      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${progress.toFixed(4)})`;
      }
    };
    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return barRef;
};

/**
 * Reveal suave al entrar en viewport (GPU transform + opacity, respeta prefers-reduced-motion).
 */
export const useScrollReveal = <T extends HTMLElement = HTMLDivElement>(threshold = 0.12) => {
  const ref = useRef<T>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setVisible(true);
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold, rootMargin: '0px 0px -40px 0px' }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);

  return { ref, visible };
};

/**
 * Progreso de scroll relativo a una sección (0 cuando entra por abajo, 1 cuando sale por arriba).
 * Usa callback directo sobre refs DOM para lograr parallax 60fps SIN re-renderizar React en cada frame.
 */
export const useScrollParallax = (
  containerRef: React.RefObject<HTMLElement | null>,
  onFrame: (metrics: {
    scrollY: number;
    progress: number;
    rectTop: number;
    rectHeight: number;
    viewportH: number;
  }) => void
) => {
  const callbackRef = useRef(onFrame);
  callbackRef.current = onFrame;

  useEffect(() => {
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    let rafId = 0;
    const tick = () => {
      rafId = 0;
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const total = vh + rect.height;
      const progress = Math.min(1, Math.max(0, (vh - rect.top) / Math.max(1, total)));
      callbackRef.current({
        scrollY: window.scrollY,
        progress,
        rectTop: rect.top,
        rectHeight: rect.height,
        viewportH: vh
      });
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(tick);
    };

    tick();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [containerRef]);
};
