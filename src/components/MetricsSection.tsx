import React from 'react';
import { usePortfolio } from '../context/PortfolioContext';
import { CATEGORY_DEFINITIONS } from '../utils/router';
import { Counter, Marquee, Reveal } from './ui/Primitives';

const CAPABILITIES = [
  'Animación 3D',
  'Motion graphics',
  'Spots publicitarios',
  'Identidad en movimiento',
  'Modelado PBR',
  'Dirección de arte',
  'After Effects',
  'Blender',
  'Cinema 4D'
];

export const MetricsSection: React.FC = () => {
  const { profile, projects } = usePortfolio();

  const yearsNumber = Number.parseInt(profile.experienceYears || '10', 10) || 10;
  const piecesNumber =
    Number.parseInt((profile.projectsCompletedCount || '120').replace(/[^\d]/g, ''), 10) || 120;

  type Stat = {
    value: number;
    prefix: string;
    suffix?: string;
    label: string;
    detail: string;
  };

  const stats: Stat[] = [
    {
      value: piecesNumber,
      prefix: '+',
      label: 'Piezas entregadas',
      detail: 'Spots, intros y renders 3D'
    },
    {
      value: yearsNumber,
      prefix: '',
      label: 'Años de experiencia',
      detail: 'Producción comercial continua'
    },
    {
      value: CATEGORY_DEFINITIONS.length,
      prefix: '',
      label: 'Disciplinas activas',
      detail: 'Un solo proveedor senior'
    },
    {
      value: 24,
      prefix: '',
      suffix: 'h',
      label: 'Tiempo de respuesta',
      detail: 'Cotización y disponibilidad'
    }
  ];

  return (
    <section className="relative bg-[var(--ink)]">
      <div className="border-y border-[color:var(--line)] py-4">
        <Marquee items={CAPABILITIES} speed={52} />
      </div>

      <div className="wrap grid grid-cols-2 gap-y-8 py-10 sm:py-12 lg:grid-cols-4 lg:divide-x lg:divide-[color:var(--line)]">
        {stats.map((stat, index) => (
          <Reveal
            key={stat.label}
            delay={index * 90}
            className={`flex flex-col gap-3 lg:px-8 ${index === 0 ? 'lg:pl-0' : ''} ${
              index === 3 ? 'lg:pr-0' : ''
            }`}
          >
            <span className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-[var(--muted)]">
              {String(index + 1).padStart(2, '0')} / {String(stats.length).padStart(2, '0')}
            </span>
            <span className="display text-[clamp(2.5rem,4.4vw,3.6rem)] leading-none text-[var(--paper)]">
              <Counter value={stat.value} prefix={stat.prefix} suffix={stat.suffix || ''} />
            </span>
            <span className="flex flex-col gap-1">
              <span className="text-[13.5px] text-[rgba(233,230,223,0.9)]">{stat.label}</span>
              <span className="hidden font-mono text-[9.5px] uppercase tracking-[0.1em] text-[var(--muted)] sm:block">
                {stat.detail}
              </span>
            </span>
          </Reveal>
        ))}
      </div>

      <div className="wrap pb-10">
        <div className="flex flex-col gap-2 border-t border-[color:var(--line)] pt-4 sm:flex-row sm:items-center sm:justify-between">
          <span className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-[var(--muted)]">
            Base en El Salvador · Entregas a Centroamérica, EE. UU. y Europa
          </span>
          <span className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-[var(--muted)]">
            {projects.length} casos publicados
          </span>
        </div>
      </div>
    </section>
  );
};
