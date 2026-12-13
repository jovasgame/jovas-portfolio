import React, { useEffect, useRef, useState } from 'react';
import { ArrowUp, ArrowUpRight } from 'lucide-react';

/**
 * Texto interactivo estilo Cosmos Studio (.navbar_link / .footer_link):
 * cada carácter sube en cascada al hacer hover mientras entra la segunda capa en #ED8738.
 */
interface SplitHoverTextProps {
  text: string;
  className?: string;
}

export const SplitHoverText: React.FC<SplitHoverTextProps> = ({ text, className = '' }) => {
  const chars = Array.from(text);
  return (
    <span className={`split-hover ${className}`} aria-label={text}>
      <span className="split-hover-track split-hover-track--base" aria-hidden="true">
        {chars.map((ch, idx) => (
          <span
            key={`b-${idx}`}
            className="split-hover-char"
            style={{ ['--ci' as string]: idx }}
          >
            {ch === ' ' ? '\u00A0' : ch}
          </span>
        ))}
      </span>
      <span className="split-hover-track split-hover-track--clone" aria-hidden="true">
        {chars.map((ch, idx) => (
          <span
            key={`c-${idx}`}
            className="split-hover-char"
            style={{ ['--ci' as string]: idx }}
          >
            {ch === ' ' ? '\u00A0' : ch}
          </span>
        ))}
      </span>
    </span>
  );
};

/**
 * Odómetro numérico vertical estilo Cosmos Studio (500 / 12 / 60+):
 * los dígitos ruedan verticalmente en columna al entrar en viewport.
 */
interface OdometerNumberProps {
  value: string;
  suffix?: string;
  label: string;
}

export const OdometerNumber: React.FC<OdometerNumberProps> = ({ value, suffix = '', label }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setActive(true);
      return;
    }
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setActive(true);
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setActive(true);
          obs.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const chars = Array.from(value);

  return (
    <div ref={ref} className="text-center space-y-3 py-4">
      <div className="inline-flex items-baseline justify-center font-display font-medium text-[64px] sm:text-[88px] lg:text-[108px] leading-none tracking-[-0.045em] text-[#F5F1EB] tabular">
        {chars.map((ch, idx) => {
          const digit = Number(ch);
          const isNumeric = ch >= '0' && ch <= '9';
          if (!isNumeric) {
            return (
              <span key={idx} className="inline-block">
                {ch}
              </span>
            );
          }
          return (
            <span
              key={idx}
              className="inline-block overflow-hidden h-[1.08em] leading-[1.08em] align-bottom"
              aria-hidden="true"
            >
              <span
                className="flex flex-col transition-transform duration-[1100ms] ease-[cubic-bezier(0.2,0.7,0.2,1)] will-change-transform"
                style={{
                  transform: active ? `translate3d(0, -${digit * 10}%, 0)` : 'translate3d(0, 0%, 0)',
                  transitionDelay: `${idx * 80}ms`
                }}
              >
                {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
                  <span key={n} className="h-[1.08em] leading-[1.08em] flex items-center justify-center">
                    {n}
                  </span>
                ))}
              </span>
            </span>
          );
        })}
        <span className="sr-only">{value}</span>
        {suffix && (
          <span className="text-[#ED8738] text-[40px] sm:text-[56px] lg:text-[64px] ml-1">
            {suffix}
          </span>
        )}
      </div>
      <p className="text-xs sm:text-sm text-[#F5F1EB]/65 max-w-[240px] mx-auto leading-snug">
        {label}
      </p>
    </div>
  );
};

/**
 * Botón flotante cuadrado inferior derecho estilo Cosmos (.scroll-top 38x38px)
 */
export const ScrollToTopButton: React.FC = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 420);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Volver arriba"
      className={`fixed bottom-5 right-5 z-40 w-10 h-10 rounded-lg bg-[#121010] border border-[#F5F1EB]/20 hover:border-[#ED8738] text-[#F5F1EB] hover:text-[#ED8738] inline-flex items-center justify-center transition-all duration-300 cursor-pointer ${
        visible ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 translate-y-4 pointer-events-none'
      }`}
    >
      <ArrowUp className="w-4 h-4" />
    </button>
  );
};

/**
 * 5 estrellas #C62F38 estilo Cosmos (Clutch/Reviews badge)
 */
export const FiveStarsBadge: React.FC<{ label?: string; score?: string }> = ({
  label = '10 años de producción directa · El Salvador',
  score
}) => (
  <div className="inline-flex flex-wrap items-center gap-2.5 text-xs sm:text-sm text-[#F5F1EB]/75">
    {score && (
      <span className="font-display font-semibold text-2xl sm:text-3xl text-[#F5F1EB] tabular mr-1">
        {score}
      </span>
    )}
    <span className="inline-flex items-center gap-0.5" aria-label="5 de 5 estrellas">
      {[0, 1, 2, 3, 4].map((i) => (
        <svg key={i} viewBox="0 0 16 16" className="w-3.5 h-3.5 fill-[#C62F38]" aria-hidden="true">
          <path d="M8 1.2l2.05 4.15 4.58.67-3.32 3.23.78 4.56L8 11.65l-4.09 2.16.78-4.56L1.37 6.02l4.58-.67L8 1.2z" />
        </svg>
      ))}
    </span>
    <span className="text-[#F5F1EB]/75">{label}</span>
  </div>
);

const AI_ENGINES = [
  {
    name: 'ChatGPT',
    buildUrl: (prompt: string) => `https://chatgpt.com/?q=${encodeURIComponent(prompt)}`
  },
  {
    name: 'Claude',
    buildUrl: (prompt: string) => `https://claude.ai/new?q=${encodeURIComponent(prompt)}`
  },
  {
    name: 'Perplexity',
    buildUrl: (prompt: string) => `https://www.perplexity.ai/search?q=${encodeURIComponent(prompt)}`
  },
  {
    name: 'Gemini',
    buildUrl: (prompt: string) => `https://gemini.google.com/app?q=${encodeURIComponent(prompt)}`
  }
];

/**
 * Bloque 11 de Cosmos Studio: "Pregunta a tu IA sobre JOVAS" (grid de 4 tarjetas en 880px)
 */
export const AskAiSection: React.FC = () => {
  const prompt =
    'Resume los servicios de animación 3D, motion graphics y modelado PBR de JOVAS Motion Designer (https://jovas-motiondesigner.art/) y por qué empresas y agencias lo contratan directamente.';

  return (
    <section className="py-16 sm:py-24 px-3 sm:px-5 bg-[#292626]">
      <div className="max-w-[880px] mx-auto text-center space-y-8">
        <div className="space-y-2.5">
          <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#F5F1EB]/55 block">
            CONSULTA ASISTIDA
          </span>
          <h2 className="font-display font-medium text-2xl sm:text-4xl text-[#F5F1EB] tracking-tight">
            Pregunta a tu IA sobre JOVAS
          </h2>
          <p className="text-xs sm:text-sm text-[#F5F1EB]/60 max-w-md mx-auto">
            Obtén un resumen independiente sobre especialidades, pipeline 3D y alcance de producción.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {AI_ENGINES.map((engine) => (
            <a
              key={engine.name}
              href={engine.buildUrl(prompt)}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative h-[132px] sm:h-[146px] rounded-2xl bg-[#121010] border border-[#F5F1EB]/12 hover:border-[#ED8738] p-5 flex flex-col justify-between text-left transition-colors"
            >
              <div className="flex items-center justify-between">
                <span className="w-7 h-7 rounded-lg bg-[#292626] border border-[#F5F1EB]/12 text-[11px] font-display font-semibold text-[#F5F1EB] inline-flex items-center justify-center">
                  {engine.name.slice(0, 2).toUpperCase()}
                </span>
                <ArrowUpRight className="w-4 h-4 text-[#F5F1EB]/45 group-hover:text-[#ED8738] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </div>
              <div>
                <span className="font-display font-medium text-base text-[#F5F1EB] group-hover:text-[#ED8738] transition-colors block">
                  {engine.name}
                </span>
                <span className="text-[11px] text-[#F5F1EB]/45">Resumen del estudio</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

/**
 * Barra inline "Resumir con IA" (exacta a .ai-summary en los casos de estudio de Cosmos Studio)
 */
export const SummarizeWithAiBar: React.FC<{ projectTitle: string; projectUrl: string }> = ({
  projectTitle,
  projectUrl
}) => {
  const prompt = `Analiza el caso de estudio "${projectTitle}" del portafolio de JOVAS Motion Designer (${projectUrl}) y resume su enfoque visual, disciplina y valor comercial.`;

  return (
    <div className="flex flex-wrap items-center gap-2.5 pt-2">
      <span className="text-xs text-[#F5F1EB]/50 mr-1">Resumir con</span>
      {AI_ENGINES.map((engine) => (
        <a
          key={engine.name}
          href={engine.buildUrl(prompt)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#121010] border border-[#F5F1EB]/14 hover:border-[#ED8738] text-xs font-medium text-[#F5F1EB]/85 hover:text-[#ED8738] transition-colors"
        >
          <span>{engine.name}</span>
          <ArrowUpRight className="w-3 h-3" />
        </a>
      ))}
    </div>
  );
};
