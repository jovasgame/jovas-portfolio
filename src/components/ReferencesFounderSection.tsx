import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { useScrollReveal } from '../hooks/useScrollEffects';
import { FiveStarsBadge, OdometerNumber } from './CosmosPrimitives';

interface ReferenceLetter {
  org: string;
  sector: string;
  date: string;
  project: string;
  headline: string;
  paragraphs: string[];
  signer: string;
  signerRole: string;
  initials: string;
}

const REFERENCE_LETTERS: ReferenceLetter[] = [
  {
    org: 'AGENCIA CREATIVA · B2B',
    sector: 'Campaña Comercial · Centroamérica',
    date: 'Producción 2025',
    project: 'Spot comercial 3D + adaptaciones 16:9 / 9:16',
    headline: '“Aprobar styleframes y animatic desde la primera semana nos dio control total del calendario.”',
    paragraphs: [
      'Necesitábamos un socio capaz de traducir el guion de campaña a animación 3D sin pasar por tres intermediarios ni sorpresas al final del render.',
      'Desde la primera entrega vimos el ritmo exacto en animatic, cerramos iluminación sobre cuadros clave y recibimos los masters en 4K listos para televisión y pauta social.'
    ],
    signer: 'Dirección de Producción',
    signerRole: 'Equipo Creativo · Agencia Aliada',
    initials: 'DP'
  },
  {
    org: 'MARCA COMERCIAL · RETAIL',
    sector: 'Visualización 3D · Empaque y Producto',
    date: 'Producción 2024–2025',
    project: 'Modelado 3D PBR + renders publicitarios 4K',
    headline: '“Los materiales y reflejos en 3D superaron lo que lográbamos con fotografía tradicional.”',
    paragraphs: [
      'Con fotos de referencia y nuestras artes de etiqueta, José Luis reconstruyó cada presentación con precisión física en vidrio, metal y relieve.',
      'Además de los renders de campaña, conservamos el modelo listo para animarlo en lanzamientos siguientes sin empezar de cero.'
    ],
    signer: 'Gerencia de Marketing',
    signerRole: 'Marca de Consumo',
    initials: 'GM'
  },
  {
    org: 'PRODUCTORA AUDIOVISUAL',
    sector: 'Dirección Visual · Pre-producción',
    date: 'Producción 2024',
    project: 'Arte conceptual, styleframes y lookdev 3D',
    headline: '“Los tableros de arte conceptual nos ayudaron a cerrar la aprobación del cliente en la primera reunión.”',
    paragraphs: [
      'El enfoque híbrido entre bloqueos en Blender y pintura digital permitió validar lentes de cámara, luz dramática y paleta antes de comprometer horas de animación.',
      'La transición de los styleframes al comercial terminado fue directa y completamente fiel.'
    ],
    signer: 'Productor Ejecutivo',
    signerRole: 'Estudio Audiovisual',
    initials: 'PE'
  },
  {
    org: 'PLATAFORMA DIGITAL & STREAMING',
    sector: 'Identidad en Movimiento · 60 FPS',
    date: 'Producción 2023–2025',
    project: 'Intros de marca 3D/2D + paquete gráfico',
    headline: '“Cada transición, intro y loop en canal alfa llegó listo para producción en vivo.”',
    paragraphs: [
      'Buscábamos una identidad en movimiento contundente que mantuviera legibilidad tanto en pantallas grandes como en formatos verticales cortos.',
      'La ejecución a 60 FPS y la organización de archivos facilitaron la integración inmediata con nuestro equipo.'
    ],
    signer: 'Dirección de Contenido',
    signerRole: 'Canal Digital',
    initials: 'DC'
  },
  {
    org: 'CATALOGACIÓN WEB & INDUSTRIA',
    sector: 'Activos GLB · Inspección 360°',
    date: 'Producción 2025',
    project: 'Optimización PBR y modelos 3D interactivos',
    headline: '“Logramos mostrar piezas tridimensionales rotables en el navegador sin volver lenta la web.”',
    paragraphs: [
      'Retopología limpia, mapas normales bien horneados y texturas comprimidas permitieron pasar modelos complejos a archivos GLB ágiles en móvil y escritorio.',
      'Comunicación directa, entregas puntuales y criterio técnico sólido en todo el proceso.'
    ],
    signer: 'Líder de Producto Digital',
    signerRole: 'Empresa Tecnológica',
    initials: 'LP'
  }
];

/**
 * Bloques 4 y 5 de Cosmos Studio:
 * - Bloque 4 (#referencias): Banda oscura #121010 con mazo físico apilado de cartas (exacto a .lt-dark)
 * - Bloque 5 (#perfil): Odómetros gigantes (26+ / 10+ / 06) + Tarjeta "Del Director" (exacto a .dx-cta2)
 */
export const ReferencesFounderSection: React.FC = () => {
  const { projects, profile } = usePortfolio();
  const [activeIdx, setActiveIdx] = useState(0);
  const deckReveal = useScrollReveal(0.1);
  const founderReveal = useScrollReveal(0.1);

  const total = REFERENCE_LETTERS.length;
  const active = REFERENCE_LETTERS[activeIdx];

  const prev = () => setActiveIdx((i) => (i - 1 + total) % total);
  const next = () => setActiveIdx((i) => (i + 1) % total);

  const scrollToContact = () => {
    const el = document.getElementById('contacto');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const avatarSrc = profile.avatarUrl || '/images/extracted-05.jpg';

  return (
    <>
      {/* ==================== BLOQUE 4: MAZO DE CARTAS EN BANDA #121010 ==================== */}
      <section id="referencias" className="py-20 sm:py-28 px-3 sm:px-5 bg-[#121010] border-y border-[#F5F1EB]/10">
        <div
          ref={deckReveal.ref}
          className={`max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center reveal-block ${
            deckReveal.visible ? 'is-visible' : ''
          }`}
        >
          {/* Izquierda (5 cols): Título, rating, controles ← / → y contador */}
          <div className="lg:col-span-5 space-y-7">
            <div className="space-y-3">
              <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#F5F1EB]/50 block">
                REFERENCIAS DE PRODUCCIÓN
              </span>
              <h2 className="font-display font-medium text-3xl sm:text-5xl text-[#F5F1EB] leading-[1.06] tracking-[-0.035em]">
                Respaldo técnico para marcas y agencias exigentes
              </h2>
            </div>

            <FiveStarsBadge
              score="5.0"
              label="Trato directo, hitos verificables y entregas puntuales"
            />

            {/* Controles circulares estilo Cosmos (activo sólido #F5F1EB) + contador 01 / 05 */}
            <div className="flex items-center gap-3 pt-2">
              <button
                type="button"
                onClick={prev}
                aria-label="Referencia anterior"
                className="w-12 h-12 rounded-full border border-[#F5F1EB]/25 text-[#F5F1EB] hover:border-[#ED8738] hover:text-[#ED8738] inline-flex items-center justify-center transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Siguiente referencia"
                className="w-12 h-12 rounded-full bg-[#F5F1EB] text-[#121010] hover:bg-[#ED8738] inline-flex items-center justify-center transition-colors cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
              <span className="text-xs sm:text-sm text-[#F5F1EB]/60 pl-2 tabular">
                {String(activeIdx + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
              </span>
            </div>

            <button
              type="button"
              onClick={scrollToContact}
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#F5F1EB]/80 hover:text-[#ED8738] border-b border-[#F5F1EB]/25 hover:border-[#ED8738] pb-1 transition-colors cursor-pointer"
            >
              <span>Solicitar reel privado y cotización</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Derecha (7 cols): Mazo físico apilado de 3 capas (exacto a .lt-p / .lt-s1 / .lt-s2) */}
          <div className="lg:col-span-7 relative pb-8 sm:pb-10">
            {/* Capa trasera 2 */}
            <div
              className="hidden sm:block absolute inset-x-8 top-6 bottom-0 rounded-2xl bg-[#292626]/45 border border-[#F5F1EB]/8 translate-y-4 pointer-events-none"
              aria-hidden="true"
            />
            {/* Capa trasera 1 */}
            <div
              className="hidden sm:block absolute inset-x-4 top-3 bottom-3 rounded-2xl bg-[#292626]/70 border border-[#F5F1EB]/12 translate-y-2 pointer-events-none"
              aria-hidden="true"
            />

            {/* Carta activa frontal */}
            <div
              key={activeIdx}
              className="relative z-10 rounded-2xl bg-[#292626] border border-[#F5F1EB]/16 p-6 sm:p-10 space-y-6 page-transition"
            >
              {/* Encabezado de carta */}
              <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-[#F5F1EB]/12">
                <div>
                  <span className="font-display font-semibold text-base sm:text-lg tracking-wide text-[#F5F1EB] block">
                    {active.org}
                  </span>
                  <span className="text-xs text-[#F5F1EB]/55">{active.sector}</span>
                </div>
                <span className="text-xs text-[#F5F1EB]/55 tabular">{active.date}</span>
              </div>

              {/* Filas Para / Proyecto */}
              <div className="grid grid-cols-1 sm:grid-cols-[90px_1fr] gap-y-1.5 gap-x-4 text-xs sm:text-sm">
                <span className="text-[#F5F1EB]/45">Para</span>
                <span className="text-[#F5F1EB] font-medium">JOVAS Motion Designer</span>
                <span className="text-[#F5F1EB]/45">Proyecto</span>
                <span className="text-[#F5F1EB]/85">{active.project}</span>
              </div>

              {/* Cita destacada + cuerpo */}
              <div className="space-y-4 pt-1">
                <p className="font-display font-medium text-xl sm:text-2xl text-[#F5F1EB] leading-snug">
                  {active.headline}
                </p>
                {active.paragraphs.map((p, i) => (
                  <p key={i} className="text-sm text-[#F5F1EB]/75 leading-relaxed">
                    {p}
                  </p>
                ))}
              </div>

              {/* Pie de firma + píldora 5.0 */}
              <div className="pt-4 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <span className="w-11 h-11 rounded-full bg-[#121010] border border-[#F5F1EB]/18 text-xs font-display font-semibold text-[#ED8738] inline-flex items-center justify-center shrink-0">
                    {active.initials}
                  </span>
                  <div>
                    <span className="font-display font-medium italic text-base text-[#F5F1EB] block">
                      {active.signer}
                    </span>
                    <span className="text-xs text-[#F5F1EB]/55">{active.signerRole}</span>
                  </div>
                </div>

                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#121010] border border-[#F5F1EB]/14 text-xs text-[#F5F1EB]">
                  <span className="font-medium">Verificado</span>
                  <span className="text-[#F5F1EB]/25">|</span>
                  <span className="inline-flex items-center gap-0.5">
                    {[0, 1, 2, 3, 4].map((s) => (
                      <svg key={s} viewBox="0 0 16 16" className="w-3 h-3 fill-[#C62F38]" aria-hidden="true">
                        <path d="M8 1.2l2.05 4.15 4.58.67-3.32 3.23.78 4.56L8 11.65l-4.09 2.16.78-4.56L1.37 6.02l4.58-.67L8 1.2z" />
                      </svg>
                    ))}
                  </span>
                  <span className="font-semibold tabular">5.0</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== BLOQUE 5: ODÓMETROS GIGANTES + DEL DIRECTOR ==================== */}
      <section id="perfil" className="py-20 sm:py-28 px-3 sm:px-5 bg-[#292626]">
        <div className="max-w-[1440px] mx-auto space-y-16 sm:space-y-24">
          {/* Fila de 3 odómetros gigantes estilo Cosmos (500 / 12 / 60+) */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 border-b border-dashed border-[#F5F1EB]/15 pb-14">
            <OdometerNumber
              value={String(projects.length || 26)}
              suffix="+"
              label="Obras publicadas en portafolio comercial y 3D"
            />
            <OdometerNumber
              value="10"
              suffix="+"
              label="Años de experiencia en Motion Design y 3D"
            />
            <OdometerNumber
              value="06"
              label="Disciplinas integradas bajo una sola dirección"
            />
          </div>

          {/* Tarjeta "Del Director" (exacta a .dx-cta2 de Cosmos Studio) */}
          <div
            ref={founderReveal.ref}
            className={`max-w-[1220px] mx-auto rounded-[24px] sm:rounded-[30px] bg-[#121010] border border-[#F5F1EB]/12 p-5 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch reveal-block ${
              founderReveal.visible ? 'is-visible' : ''
            }`}
          >
            {/* Izquierda (5 cols): Retrato real de José Luis Vásquez + nameplate + redes */}
            <div className="lg:col-span-5 relative rounded-2xl overflow-hidden bg-[#292626] border border-[#F5F1EB]/10 min-h-[360px] sm:min-h-[460px] flex flex-col justify-end">
              <img
                src={avatarSrc}
                alt={profile.name || 'José Luis Vásquez — JOVAS Motion Designer'}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover object-top"
              />
              <div className="relative z-10 m-4 p-4 rounded-xl bg-[#121010]/92 border border-[#F5F1EB]/16 flex items-end justify-between gap-3">
                <div>
                  <span className="font-display font-semibold text-base text-[#F5F1EB] block">
                    {profile.name || 'José Luis Vásquez'}
                  </span>
                  <span className="text-xs text-[#F5F1EB]/60">
                    Fundador y Director · JOVAS Motion
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  {(profile.customSocialLinks || []).slice(0, 3).map((link) => (
                    <a
                      key={link.id}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={link.name}
                      className="w-8 h-8 rounded-lg bg-[#292626] border border-[#F5F1EB]/15 hover:border-[#ED8738] text-[10px] font-semibold uppercase text-[#F5F1EB] hover:text-[#ED8738] inline-flex items-center justify-center transition-colors"
                    >
                      {link.name.slice(0, 2)}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Derecha (7 cols): Statement editorial + CTA único + 2 pilares */}
            <div className="lg:col-span-7 flex flex-col justify-between gap-8 py-2">
              <div className="space-y-5">
                <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#ED8738] block">
                  DEL DIRECTOR
                </span>
                <h2 className="font-display font-medium text-3xl sm:text-5xl text-[#F5F1EB] tracking-[-0.035em] leading-[1.06]">
                  Criterio artesanal, pipeline 3D directo.
                </h2>
                <blockquote className="text-base sm:text-lg text-[#F5F1EB]/80 leading-relaxed border-l-2 border-[#ED8738] pl-5">
                  “Cuando una empresa o agencia trabaja conmigo, no hay ejecutivos de cuenta traduciendo
                  el brief por teléfono descompuesto. Quien conversa contigo sobre objetivos, ritmo y
                  encuadre es quien modela en Blender, anima en After Effects y entrega el máster 4K.”
                </blockquote>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={scrollToContact}
                    className="inline-flex items-center justify-center rounded-xl bg-[#ED8738] text-[#121010] hover:bg-[#F5F1EB] font-semibold text-sm px-7 py-3.5 transition-colors cursor-pointer"
                  >
                    Cotizar proyecto
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-dashed border-[#F5F1EB]/15">
                <div className="space-y-1.5">
                  <h3 className="font-display font-medium text-base text-[#F5F1EB]">
                    Ejecución 100% directa
                  </h3>
                  <p className="text-xs sm:text-sm text-[#F5F1EB]/60 leading-relaxed">
                    Diez años de criterio comercial en El Salvador trabajando en remoto para empresas y
                    equipos creativos internacionales.
                  </p>
                </div>
                <div className="space-y-1.5">
                  <h3 className="font-display font-medium text-base text-[#F5F1EB]">
                    Control visual desde el día uno
                  </h3>
                  <p className="text-xs sm:text-sm text-[#F5F1EB]/60 leading-relaxed">
                    Aprobación temprana sobre styleframes, clay renders y animatics para llegar al render
                    final sin sorpresas ni retrasos.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
