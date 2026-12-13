import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { useScrollReveal } from '../hooks/useScrollEffects';
import { navigateTo } from '../utils/router';
import { FiveStarsBadge } from './CosmosPrimitives';
import { CertificatesSection } from './CertificatesSection';

const VERTICAL_HIGHLIGHTS = [
  {
    initials: 'AC',
    author: 'Dirección Creativa · Agencia',
    role: 'Spot Comercial 3D',
    quote:
      'Entregó los styleframes y el animatic la primera semana; los ajustes fueron mínimos y el máster 4K salió antes del lanzamiento.',
    meta: 'Animación · 2 semanas'
  },
  {
    initials: 'PM',
    author: 'Gerencia de Marca · Retail',
    role: 'Visualización de Producto',
    quote:
      'Los renders PBR de empaque reemplazaron toda la sesión fotográfica con reflejos impecables y variaciones rápidas por presentación.',
    meta: 'Modelado 3D · 10 días'
  },
  {
    initials: 'PA',
    author: 'Productora Audiovisual',
    role: 'Partner 3D & Lookdev',
    quote:
      'Trato directo sin intermediarios: entiende guion, cámara e iluminación en Blender y After Effects sin perder tiempo en traducciones.',
    meta: 'Arte Conceptual · 1 semana'
  },
  {
    initials: 'CD',
    author: 'Canal Digital & Streaming',
    role: 'Identidad e Intro 3D',
    quote:
      'La apertura animada a 60 FPS y las piezas en canal alfa elevaron por completo el nivel de nuestras transmisiones y lanzamientos.',
    meta: 'Motion Graphics · 1 semana'
  },
  {
    initials: 'ED',
    author: 'Estudio de Diseño · Campaña',
    role: 'Ilustración Vectorial y Key Art',
    quote:
      'Capas ordenadas, paleta cerrada y personajes listos para pasar a animación sin rehacer un solo trazo.',
    meta: 'Ilustración · 7 días'
  }
];



/**
 * Bloque ENFOQUE ("We ARE" + Marquesina vertical de reseñas + Certificaciones).
 * Se renderiza entre el acordeón de preguntas frecuentes y el formulario de contacto.
 */
export const IntroMarqueeSection: React.FC = () => {
  const { projects } = usePortfolio();
  const introReveal = useScrollReveal(0.08);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="py-16 sm:py-24 px-3 sm:px-5 bg-paper">
      <div className="max-w-[1440px] mx-auto space-y-20 sm:space-y-24">
        {/* Parte superior 2 columnas: H1 + Copy editorial + Stars | Marquesina vertical infinita */}
        <div
          ref={introReveal.ref}
          className={`grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start reveal-block ${
            introReveal.visible ? 'is-visible' : ''
          }`}
        >
          {/* Izquierda (8 cols) */}
          <div className="lg:col-span-8 space-y-7">
            <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-ink/55 block">
              ENFOQUE
            </span>

            <h2 className="font-display font-medium text-4xl sm:text-6xl lg:text-[68px] leading-[1.02] tracking-[-0.038em] text-ink">
              Animación 3D y motion design para marcas y agencias.
            </h2>

            <div className="space-y-4 max-w-2xl text-sm sm:text-base text-ink/75 leading-relaxed">
              <p>
                JOVAS es el estudio independiente de José Luis Vásquez, enfocado en spots comerciales,
                identidades animadas, visualización de producto y modelado 3D PBR. Un solo responsable
                senior dirige concepto, modelado, animación y composición final sin fricciones entre
                proveedores.
              </p>
              <p>
                Desde 2016, más de una década de ejecución directa respalda entregas claras para marcas,
                agencias creativas y productoras en América y Europa. Cada proyecto se cierra por hitos
                verificables en plazos de 1 a 3 semanas.
              </p>
            </div>

            <div className="pt-2 space-y-6">
              <FiveStarsBadge
                score="5.0"
                label="10 años de producción directa · El Salvador & clientes internacionales"
              />

              <div className="flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => scrollToSection('contacto')}
                  className="inline-flex items-center justify-center rounded-xl accent-gradient text-accent-ink hover:bg-none hover:bg-chrome-ink font-semibold text-sm px-7 py-3.5 transition-colors cursor-pointer"
                >
                  Cotizar proyecto
                </button>
                <a
                  href="/trabajos"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo('/trabajos');
                  }}
                  className="inline-flex items-center gap-1.5 px-5 py-3.5 rounded-xl bg-surface border border-line hover:border-accent text-sm font-medium text-ink/85 hover:text-accent transition-colors"
                >
                  <span>Explorar archivo ({projects.length})</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Derecha (4 cols): Marquesina vertical auto-desplazable exacta a Cosmos Studio */}
          <div className="lg:col-span-4 space-y-4">
            <div className="cosmos-vmarquee-wrap rounded-2xl">
              <div className="cosmos-vmarquee-track">
                {[...VERTICAL_HIGHLIGHTS, ...VERTICAL_HIGHLIGHTS].map((item, idx) => (
                  <figure
                    key={`${item.author}-${idx}`}
                    className="rounded-2xl bg-surface p-5 space-y-3"
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-9 h-9 rounded-full bg-paper text-xs font-display font-semibold text-accent inline-flex items-center justify-center shrink-0">
                        {item.initials}
                      </span>
                      <div className="min-w-0">
                        <figcaption className="text-xs font-semibold text-ink truncate">
                          {item.author}
                        </figcaption>
                        <span className="text-[11px] text-ink/50 block truncate">
                          {item.role}
                        </span>
                      </div>
                    </div>
                    <blockquote className="text-xs sm:text-[13px] text-ink/80 leading-relaxed">
                      “{item.quote}”
                    </blockquote>
                    <div className="text-[11px] text-ink/45 text-right tabular">
                      {item.meta}
                    </div>
                  </figure>
                ))}
              </div>
            </div>

          </div>
        </div>

        {/* Parte inferior: certificaciones reales del estudio */}
        <CertificatesSection />
      </div>
    </section>
  );
};
