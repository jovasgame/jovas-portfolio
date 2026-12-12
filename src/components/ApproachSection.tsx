import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Reveal, SectionHead } from './ui/Primitives';

const stroke = 'rgba(233,230,223,0.42)';
const faint = 'rgba(233,230,223,0.16)';
const paper = '#E9E6DF';
const brand = '#ED8738';

const illustrations: React.ReactNode[] = [
  /* 01 · Dirección visual */
  <svg viewBox="0 0 320 200" className="h-full w-full" aria-hidden="true">
    <ellipse cx="160" cy="100" rx="112" ry="46" transform="rotate(-16 160 100)" fill="none" stroke={stroke} strokeWidth="1" />
    <ellipse cx="160" cy="100" rx="80" ry="30" transform="rotate(26 160 100)" fill="none" stroke={faint} strokeWidth="1" />
    <rect x="144" y="84" width="32" height="32" rx="8" fill={paper} opacity="0.92" />
    <circle cx="58" cy="62" r="3.4" fill={brand} />
    <circle cx="264" cy="140" r="2.4" fill={paper} opacity="0.6" />
    <circle cx="160" cy="100" r="52" fill="none" stroke={faint} strokeDasharray="2 6" />
  </svg>,
  /* 02 · Pipeline 2D/3D */
  <svg viewBox="0 0 320 200" className="h-full w-full" aria-hidden="true">
    <rect x="42" y="46" width="148" height="94" rx="10" fill="none" stroke={stroke} strokeWidth="1" />
    <rect x="118" y="70" width="150" height="96" rx="10" fill="#141516" stroke={faint} strokeWidth="1" />
    <path d="M182 106l20 12-20 12z" fill={paper} />
    <line x1="56" y1="62" x2="86" y2="62" stroke={faint} strokeWidth="2" />
    <line x1="56" y1="72" x2="74" y2="72" stroke={faint} strokeWidth="2" />
    <circle cx="284" cy="52" r="3" fill={brand} />
    <text x="42" y="172" fill="rgba(233,230,223,0.34)" fontSize="9" fontFamily="monospace" letterSpacing="2">2D / 3D</text>
  </svg>,
  /* 03 · Materiales y luz */
  <svg viewBox="0 0 320 200" className="h-full w-full" aria-hidden="true">
    <defs>
      <radialGradient id="sphereGrad" cx="35%" cy="28%" r="75%">
        <stop offset="0%" stopColor="#F6EFE4" stopOpacity="0.95" />
        <stop offset="52%" stopColor="#B9A99A" stopOpacity="0.5" />
        <stop offset="100%" stopColor="#141516" stopOpacity="0.95" />
      </radialGradient>
    </defs>
    <circle cx="160" cy="92" r="54" fill="url(#sphereGrad)" />
    <ellipse cx="160" cy="156" rx="78" ry="16" fill="none" stroke={faint} />
    <path d="M40 156h240M60 170h200" stroke="rgba(233,230,223,0.08)" />
    <circle cx="236" cy="62" r="14" fill="none" stroke={brand} strokeWidth="1" opacity="0.8" />
    <circle cx="236" cy="62" r="4" fill={brand} />
  </svg>,
  /* 04 · Entrega final */
  <svg viewBox="0 0 320 200" className="h-full w-full" aria-hidden="true">
    <line x1="40" y1="100" x2="280" y2="100" stroke={faint} strokeWidth="1" />
    {[40, 100, 160, 220, 280].map((x) => (
      <line key={x} x1={x} y1="88" x2={x} y2="112" stroke="rgba(233,230,223,0.14)" />
    ))}
    {[40, 100, 160, 220].map((x) => (
      <rect key={x} x={x - 4} y="96" width="8" height="8" fill={paper} opacity="0.75" transform={`rotate(45 ${x} 100)`} />
    ))}
    <rect x="258" y="86" width="28" height="28" rx="6" fill={brand} />
    <path d="M266 100l6 6 10-12" stroke="#0f1011" strokeWidth="2" fill="none" />
    <text x="40" y="62" fill="rgba(233,230,223,0.4)" fontSize="9" fontFamily="monospace" letterSpacing="2">MASTER 4K</text>
    <text x="222" y="140" fill="rgba(233,230,223,0.4)" fontSize="9" fontFamily="monospace" letterSpacing="2">16:9 · 9:16</text>
  </svg>,
  /* 05 · Trato directo */
  <svg viewBox="0 0 320 200" className="h-full w-full" aria-hidden="true">
    <rect x="44" y="42" width="132" height="52" rx="14" fill="none" stroke={stroke} />
    <line x1="62" y1="62" x2="140" y2="62" stroke="rgba(233,230,223,0.3)" strokeWidth="2" />
    <line x1="62" y1="74" x2="118" y2="74" stroke="rgba(233,230,223,0.18)" strokeWidth="2" />
    <rect x="132" y="104" width="144" height="56" rx="16" fill={paper} opacity="0.94" />
    <path d="M150 126l7 7 12-14" stroke="#0f1011" strokeWidth="2" fill="none" />
    <line x1="180" y1="126" x2="254" y2="126" stroke="rgba(15,16,17,0.55)" strokeWidth="3" />
    <line x1="180" y1="138" x2="232" y2="138" stroke="rgba(15,16,17,0.28)" strokeWidth="3" />
    <circle cx="272" cy="58" r="3.4" fill={brand} />
  </svg>,
  /* 06 · Ritmo de producción */
  <svg viewBox="0 0 320 200" className="h-full w-full" aria-hidden="true">
    {[0, 1, 2, 3].map((col) =>
      [0, 1, 2].map((row) => {
        const active = col === 1 && row === 0;
        return (
          <rect
            key={`${col}-${row}`}
            x={48 + col * 56}
            y={52 + row * 40}
            width="44"
            height="28"
            rx="5"
            fill={active ? brand : 'none'}
            stroke={active ? brand : faint}
          />
        );
      })
    )}
    <path d="M48 172h224" stroke={faint} />
    <path d="M48 172l30-22 34 12 36-26 34 16 38-24 32 18" fill="none" stroke="rgba(233,230,223,0.35)" strokeWidth="1.2" />
    <circle cx="248" cy="124" r="3.4" fill={brand} />
  </svg>
];

const ITEMS = [
  {
    title: 'Dirección visual primero',
    body: 'Apruebas styleframes y encuadres antes de que exista un solo fotograma animado. Nada de sorpresas al final.',
    tag: 'Preproducción'
  },
  {
    title: '2D y 3D en el mismo pipeline',
    body: 'After Effects, Blender y Cinema 4D conectados. La técnica se elige por la idea, no por la herramienta.',
    tag: 'Producción'
  },
  {
    title: 'Materiales y luz con criterio',
    body: 'Texturas PBR, HDRI e iluminación de estudio calibrada para que el render se sienta fotografiado, no genérico.',
    tag: 'Lookdev'
  },
  {
    title: 'Entrega lista para emisión',
    body: 'Masters 4K, versiones 16:9 y 9:16, canal alfa y archivos organizados para pauta o televisión.',
    tag: 'Postproducción'
  },
  {
    title: 'Trato directo con quien produce',
    body: 'Hablas conmigo, no con una cuenta. Revisión, criterio y ejecución en la misma conversación.',
    tag: 'Comunicación'
  },
  {
    title: 'Fechas que se sostienen',
    body: 'Hitos por etapa y entregas parciales. El calendario se acuerda antes de empezar y se respeta.',
    tag: 'Producción'
  }
];

export const ApproachSection: React.FC = () => {
  return (
    <section id="enfoque" className="section bg-[var(--ink)]">
      <div className="wrap">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionHead
              align="left"
              eyebrow="Mi enfoque"
              title="Criterio de estudio, ejecución de una sola persona"
              intro="Un proceso corto y transparente: definir la idea, construir el sistema visual y entregar piezas que funcionan en pantalla y en pauta."
            />
          </div>

          <Reveal delay={140} className="lg:col-span-5 lg:justify-self-end">
            <div className="flex max-w-sm flex-col gap-4 rounded-[18px] border border-[color:var(--line)] bg-[var(--ink-1)] p-5">
              <span className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-[var(--brand)]">
                Principio de trabajo
              </span>
              <p className="text-[13.5px] leading-relaxed text-[rgba(233,230,223,0.82)]">
                «Si la idea no se entiende en un styleframe, la animación no la va a salvar.»
              </p>
              <div className="flex items-center gap-2 border-t border-[color:var(--line)] pt-3 font-mono text-[9px] uppercase tracking-[0.14em] text-[var(--muted)]">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--brand)]" />
                Método JOVAS
              </div>
            </div>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-4 sm:mt-16 sm:grid-cols-2 lg:grid-cols-3">
          {ITEMS.map((item, index) => (
            <Reveal key={item.title} delay={(index % 3) * 80}>
              <article className="card card-lift group flex h-full flex-col overflow-hidden">
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[color:var(--line)] bg-[var(--ink-2)]">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(139,123,255,0.10),transparent_65%)]" />
                  <div className="absolute inset-0 flex items-center justify-center p-4">
                    {illustrations[index]}
                  </div>
                  <span className="absolute left-4 top-4 font-mono text-[9px] uppercase tracking-[0.16em] text-[var(--muted)]">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span className="absolute right-4 top-4 font-mono text-[8.5px] uppercase tracking-[0.14em] text-[var(--muted)]">
                    {item.tag}
                  </span>
                </div>

                <div className="flex flex-1 flex-col gap-2.5 p-5 sm:p-6">
                  <h3 className="display-3 text-[var(--paper)]">{item.title}</h3>
                  <p className="text-[13px] leading-relaxed text-[var(--muted)]">{item.body}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={100} className="mt-8 flex flex-col gap-3 border-t border-[color:var(--line)] pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-[var(--muted)]">
            Producción directa · El Salvador · Zona horaria GMT-6
          </p>
          <button
            type="button"
            onClick={() => document.getElementById('proceso')?.scrollIntoView({ behavior: 'smooth' })}
            className="link-line text-[13px]"
          >
            Ver el proceso por tipo de proyecto
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </Reveal>
      </div>
    </section>
  );
};
