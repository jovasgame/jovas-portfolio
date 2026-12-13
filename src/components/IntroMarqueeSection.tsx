import React from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { useScrollReveal } from '../hooks/useScrollEffects';
import { navigateTo } from '../utils/router';
import { FiveStarsBadge } from './CosmosPrimitives';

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

const PIPELINE_CARDS = [
  {
    num: '(01)',
    title: 'Blender 3D & Cycles',
    subtitle: 'Modelado, iluminación física y animación 3D'
  },
  {
    num: '(02)',
    title: 'After Effects Motion',
    subtitle: 'Composición 2D/3D, tipografía cinética y VFX'
  },
  {
    num: '(03)',
    title: 'Modelado PBR & GLB',
    subtitle: 'Activos optimizados para render 4K y WebGL 360°'
  },
  {
    num: '(04)',
    title: 'Cinema 4D & Lookdev',
    subtitle: 'Empaques, materiales metálicos y cámaras de estudio'
  },
  {
    num: '(05)',
    title: 'Photoshop & Concept Art',
    subtitle: 'Styleframes, key art y dirección visual previa'
  },
  {
    num: '(06)',
    title: 'Masters 4K · 60 FPS',
    subtitle: 'Entregas listas para TV, pauta 16:9, 1:1 y 9:16'
  }
];

/**
 * Bloque ENFOQUE ("We ARE" + Marquesina vertical de reseñas + Franja numerada Awards/Pipeline).
 * Se renderiza entre el acordeón de preguntas frecuentes y el formulario de contacto.
 */
export const IntroMarqueeSection: React.FC = () => {
  const { projects } = usePortfolio();
  const introReveal = useScrollReveal(0.08);
  const stripReveal = useScrollReveal(0.08);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="py-16 sm:py-24 px-3 sm:px-5 bg-[#292626]">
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
            <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#F5F1EB]/55 block">
              ENFOQUE
            </span>

            <h2 className="font-display font-medium text-4xl sm:text-6xl lg:text-[68px] leading-[1.02] tracking-[-0.038em] text-[#F5F1EB]">
              Animación 3D y motion design para marcas y agencias.
            </h2>

            <div className="space-y-4 max-w-2xl text-sm sm:text-base text-[#F5F1EB]/75 leading-relaxed">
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
                  className="inline-flex items-center justify-center rounded-xl bg-[#ED8738] text-[#121010] hover:bg-[#F5F1EB] font-semibold text-sm px-7 py-3.5 transition-colors cursor-pointer"
                >
                  Cotizar proyecto
                </button>
                <a
                  href="/trabajos"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo('/trabajos');
                  }}
                  className="inline-flex items-center gap-1.5 px-5 py-3.5 rounded-xl bg-[#121010] border border-[#F5F1EB]/14 hover:border-[#ED8738] text-sm font-medium text-[#F5F1EB]/85 hover:text-[#ED8738] transition-colors"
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
                    className="rounded-2xl bg-[#121010] border border-[#F5F1EB]/10 p-5 space-y-3"
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-9 h-9 rounded-full bg-[#292626] border border-[#F5F1EB]/15 text-xs font-display font-semibold text-[#ED8738] inline-flex items-center justify-center shrink-0">
                        {item.initials}
                      </span>
                      <div className="min-w-0">
                        <figcaption className="text-xs font-semibold text-[#F5F1EB] truncate">
                          {item.author}
                        </figcaption>
                        <span className="text-[11px] text-[#F5F1EB]/50 block truncate">
                          {item.role}
                        </span>
                      </div>
                    </div>
                    <blockquote className="text-xs sm:text-[13px] text-[#F5F1EB]/80 leading-relaxed">
                      “{item.quote}”
                    </blockquote>
                    <div className="text-[11px] text-[#F5F1EB]/45 text-right tabular">
                      {item.meta}
                    </div>
                  </figure>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => scrollToSection('referencias')}
              className="w-full inline-flex items-center justify-center gap-1.5 text-xs sm:text-sm font-medium text-[#F5F1EB]/80 hover:text-[#ED8738] py-2 transition-colors cursor-pointer"
            >
              <span>Ver todas las referencias</span>
              <ArrowDown className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Parte inferior: Franja horizontal numerada (01)..(06) estilo Awards de Cosmos Studio */}
        <div
          ref={stripReveal.ref}
          className={`space-y-6 reveal-block ${stripReveal.visible ? 'is-visible' : ''}`}
        >
          <div className="space-y-2">
            <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#F5F1EB]/55 block">
              PIPELINE Y ESTÁNDARES
            </span>
            <h2 className="font-display font-medium text-2xl sm:text-4xl text-[#F5F1EB] tracking-tight">
              Producción técnica preparada para broadcast, pauta y WebGL
            </h2>
          </div>

          <div className="cosmos-hmarquee-wrap py-1">
            <div className="cosmos-hmarquee-track">
              {[...PIPELINE_CARDS, ...PIPELINE_CARDS].map((card, idx) => (
                <div
                  key={`${card.num}-${idx}`}
                  className="w-[260px] sm:w-[290px] shrink-0 rounded-2xl bg-[#121010] border border-[#F5F1EB]/10 hover:border-[#ED8738]/60 p-6 flex flex-col justify-between min-h-[156px] transition-colors"
                >
                  <span className="text-xs text-[#F5F1EB]/45 tabular block text-center">
                    {card.num}
                  </span>
                  <div className="text-center space-y-1.5 pt-4">
                    <h3 className="font-display font-medium text-base sm:text-lg text-[#F5F1EB]">
                      {card.title}
                    </h3>
                    <p className="text-xs text-[#F5F1EB]/55 leading-relaxed">{card.subtitle}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
