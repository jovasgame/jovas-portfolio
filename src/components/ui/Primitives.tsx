import React, { useEffect, useRef, useState } from 'react';

/* ------------------------------------------------------------------ */
/*  Reveal — aparición al entrar en viewport (IntersectionObserver)   */
/* ------------------------------------------------------------------ */

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  as?: React.ElementType;
  threshold?: number;
}

export const Reveal: React.FC<RevealProps> = ({
  children,
  className = '',
  delay = 0,
  as = 'div',
  threshold = 0.12
}) => {
  const Tag = as as any;
  const ref = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold, rootMargin: '0px 0px -6% 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);

  return (
    <Tag
      ref={ref}
      data-reveal=""
      className={`${className} ${inView ? 'is-in' : ''}`}
      style={{ ['--rd' as string]: `${delay}ms` }}
    >
      {children}
    </Tag>
  );
};

/* ------------------------------------------------------------------ */
/*  SplitWords — revelado palabra por palabra con máscara editorial   */
/* ------------------------------------------------------------------ */

interface SplitWordsProps {
  text: string;
  as?: React.ElementType;
  className?: string;
  /** Animación ligada al preloader (hero) en lugar del scroll */
  eager?: boolean;
  /** Retardo inicial en ms */
  startDelay?: number;
  /** Retardo entre palabras en ms */
  stagger?: number;
}

export const SplitWords: React.FC<SplitWordsProps> = ({
  text,
  as = 'h2',
  className = '',
  eager = false,
  startDelay = 0,
  stagger = 34
}) => {
  const Tag = as as any;
  const ref = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(eager);

  useEffect(() => {
    if (eager) return;
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: 0.18, rootMargin: '0px 0px -4% 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [eager]);

  const words = text.split(' ').filter(Boolean);

  return (
    <Tag
      ref={ref}
      className={`${className} ${eager ? 'hero-split' : ''} ${inView ? 'is-in' : ''}`}
    >
      {words.map((word, index) => (
        <React.Fragment key={`${word}-${index}`}>
          <span className="split-word">
            <span style={{ ['--wd' as string]: `${startDelay + index * stagger}ms` }}>
              {word}
            </span>
          </span>
          {index < words.length - 1 ? ' ' : null}
        </React.Fragment>
      ))}
    </Tag>
  );
};

/* ------------------------------------------------------------------ */
/*  Counter — conteo con dígitos aleatorios que se asientan            */
/* ------------------------------------------------------------------ */

interface CounterProps {
  value: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
  className?: string;
}

export const Counter: React.FC<CounterProps> = ({
  value,
  prefix = '',
  suffix = '',
  duration = 1800,
  className = ''
}) => {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState('0');

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    const digits = Math.max(1, String(Math.round(value)).length);
    const render = (n: number, scramble: boolean) => {
      const base = String(Math.round(n)).padStart(digits, '0');
      if (!scramble) return base;
      return base
        .split('')
        .map((char) => (Math.random() < 0.35 ? String(Math.floor(Math.random() * 10)) : char))
        .join('');
    };

    if (reduced) {
      setDisplay(String(value));
      return;
    }

    let raf = 0;
    let start = 0;
    const tick = (now: number) => {
      if (!start) start = now;
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplay(render(value * eased, p < 0.62));
      if (p < 1) raf = requestAnimationFrame(tick);
      else setDisplay(String(value));
    };

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          io.disconnect();
          raf = requestAnimationFrame(tick);
        }
      },
      { threshold: 0.4 }
    );
    io.observe(el);

    return () => {
      io.disconnect();
      if (raf) cancelAnimationFrame(raf);
    };
  }, [value, duration]);

  return (
    <span ref={ref} className={`tabular ${className}`}>
      {prefix}
      {display}
      {suffix}
    </span>
  );
};

/* ------------------------------------------------------------------ */
/*  Marquee — cinta infinita                                          */
/* ------------------------------------------------------------------ */

interface MarqueeProps {
  items: string[];
  speed?: number;
  className?: string;
  separator?: string;
}

export const Marquee: React.FC<MarqueeProps> = ({
  items,
  speed = 46,
  className = '',
  separator = '·'
}) => (
  <div className={`marquee select-none ${className}`} aria-hidden="true">
    <div className="marquee-track" style={{ ['--speed' as string]: `${speed}s` }}>
      {[0, 1].map((copy) => (
        <div key={copy} className="flex shrink-0 items-center">
          {items.map((item, index) => (
            <span key={`${copy}-${item}-${index}`} className="flex items-center">
              <span className="px-6 font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--muted)] sm:px-9">
                {item}
              </span>
              <span className="text-[15px] leading-none text-[var(--brand)] opacity-70">{separator}</span>
            </span>
          ))}
        </div>
      ))}
    </div>
  </div>
);

/* ------------------------------------------------------------------ */
/*  SectionHead — bloque de encabezado reutilizable                   */
/* ------------------------------------------------------------------ */

interface SectionHeadProps {
  eyebrow: string;
  title: string;
  intro?: string;
  align?: 'left' | 'center';
  className?: string;
  titleClassName?: string;
}

export const SectionHead: React.FC<SectionHeadProps> = ({
  eyebrow,
  title,
  intro,
  align = 'center',
  className = '',
  titleClassName = 'display display-2'
}) => (
  <div
    className={`${align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'} ${className}`}
  >
    <Reveal>
      <span className={`eyebrow ${align === 'center' ? 'justify-center' : ''}`}>
        <span className="dot" />
        {eyebrow}
      </span>
    </Reveal>
    <SplitWords
      as="h2"
      text={title}
      className={`${titleClassName} mt-5 text-[var(--paper)]`}
      stagger={26}
    />
    {intro && (
      <Reveal delay={140}>
        <p className={`lead mt-5 ${align === 'center' ? 'mx-auto max-w-xl' : 'max-w-xl'}`}>
          {intro}
        </p>
      </Reveal>
    )}
  </div>
);

/* ------------------------------------------------------------------ */
/*  AvailBadge — disponibilidad                                       */
/* ------------------------------------------------------------------ */

export const AvailBadge: React.FC<{ label?: string; className?: string }> = ({
  label = 'Disponible para nuevos proyectos',
  className = ''
}) => (
  <span className={`eyebrow ${className}`}>
    <span className="tick" />
    {label}
  </span>
);
