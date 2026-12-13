import React, { useCallback, useEffect, useRef, useState } from 'react';
import type { HTMLAttributes } from 'react';
import './VerticalSlider.css';

export interface VerticalSlide {
  image: string;
  title: string;
  text?: string;
}

export interface VerticalSliderProps extends HTMLAttributes<HTMLElement> {
  slides?: VerticalSlide[];
  variant?: 'dots' | 'numbers' | 'line';
  size?: 'sm' | 'md' | 'lg' | 'fill';
  label?: string;
  onSlideChange?: (index: number) => void;
}

const cx = (...parts: Array<string | false | null | undefined>) =>
  parts.filter(Boolean).join(' ');

const pad2 = (n: number) => String(n).padStart(2, '0');

const usePrefersReducedMotion = () => {
  const [reduce, setReduce] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduce(mq.matches);
    update();
    mq.addEventListener?.('change', update);
    return () => mq.removeEventListener?.('change', update);
  }, []);

  return reduce;
};

const DEFAULT_SLIDES: VerticalSlide[] = [
  { image: '/images/extracted-01.jpg', title: 'Animación 2D/3D', text: 'Spots comerciales y piezas para pauta.' }
];

/**
 * VerticalSlider — slider vertical con scroll-snap y riel de puntos/números.
 * `onSlideChange` se dispara cuando cambia la diapositiva visible.
 */
export const VerticalSlider: React.FC<VerticalSliderProps> = ({
  slides = DEFAULT_SLIDES,
  variant = 'dots',
  size = 'md',
  label = 'Vertical slider',
  onSlideChange,
  className,
  ...rest
}) => {
  const reduce = usePrefersReducedMotion();
  const track = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  const cb = useRef(onSlideChange);
  cb.current = onSlideChange;
  const last = useRef(0);

  const readIndex = useCallback(() => {
    const el = track.current;
    return el && el.clientHeight ? Math.round(el.scrollTop / el.clientHeight) : 0;
  }, []);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const onScroll = () => {
      const i = readIndex();
      setCurrent(i);
      if (i !== last.current) {
        last.current = i;
        cb.current?.(i);
      }
    };
    el.addEventListener('scroll', onScroll, { passive: true });
    return () => el.removeEventListener('scroll', onScroll);
  }, [readIndex]);

  const go = (n: number) => {
    const el = track.current;
    if (!el) return;
    const i = Math.max(0, Math.min(slides.length - 1, n));
    el.scrollTo({ top: i * el.clientHeight, behavior: reduce ? 'auto' : 'smooth' });
  };

  return (
    <section
      {...rest}
      className={cx('v-slider', `v-slider--${variant}`, `v-slider--${size}`, className)}
      aria-roledescription="carousel"
      aria-label={label}
    >
      <div
        ref={track}
        className="v-slider__track"
        tabIndex={0}
        aria-label={`${label}, desplazamiento vertical`}
      >
        {slides.map((slide, i) => (
          <div
            key={slide.image + i}
            className="v-slider__slide"
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} de ${slides.length}`}
          >
            <img src={slide.image} alt="" loading={i === 0 ? 'eager' : 'lazy'} decoding="async" width={1200} height={800} />
            <div className="v-slider__text">
              <h3>{slide.title}</h3>
              {slide.text && <p>{slide.text}</p>}
            </div>
          </div>
        ))}
      </div>

      <div className="v-slider__rail">
        <button
          type="button"
          className="v-slider__arrow"
          aria-label="Diapositiva anterior"
          onClick={() => go(readIndex() - 1)}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d="M6 15l6-6 6 6" />
          </svg>
        </button>

        {slides.map((_, i) => (
          <button
            key={i}
            type="button"
            className="v-slider__dot"
            aria-label={`Ir a la diapositiva ${i + 1}`}
            aria-current={i === current ? 'true' : undefined}
            onClick={() => go(i)}
          >
            <span>{pad2(i + 1)}</span>
          </button>
        ))}

        <button
          type="button"
          className="v-slider__arrow"
          aria-label="Diapositiva siguiente"
          onClick={() => go(readIndex() + 1)}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d="M6 9l6 6 6-6" />
          </svg>
        </button>
      </div>
    </section>
  );
};

export default VerticalSlider;
