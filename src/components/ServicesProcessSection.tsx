import React, { useState } from 'react';
import { ArrowRight, Calendar } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

const SERVICES = [
  {
    index: 1,
    title: 'Motion Graphics y Spots Comerciales',
    tags: ['Spots 16:9 / 9:16', 'Pauta digital', 'Animación 2D/3D', 'Broadcast', 'Explicativos'],
    description:
      'Producción completa de piezas publicitarias para campañas digitales, televisión y pantallas comerciales. Cobertura desde guion visual y storyboard hasta masters listos para emisión.'
  },
  {
    index: 2,
    title: 'Identidad en Movimiento y Logos 3D',
    tags: ['Logos 3D', 'Intros y bumpers', 'Sistemas gráficos', 'Canal alfa', 'Plantillas'],
    description:
      'Traducción de marcas estáticas a movimiento para aperturas de video, cierres de comercial, canales digitales y presentaciones corporativas con archivos maestros ordenados.'
  },
  {
    index: 3,
    title: 'Modelado 3D y Activos PBR',
    tags: ['Blender 3D', 'Cinema 4D', 'Producto PBR', 'Personajes', 'GLB Web'],
    description:
      'Construcción de productos, objetos, personajes y entornos tridimensionales con texturizado PBR para comerciales de alto impacto o visualización interactiva en tiempo real.'
  },
  {
    index: 4,
    title: 'Dirección de Arte y Arte Conceptual',
    tags: ['Styleframes', 'Concept art', 'Ilustración comercial', 'Iluminación', 'Lookdev'],
    description:
      'Desarrollo visual previo a producción: encuadre, color, iluminación e ilustración comercial que alinean a marcas y agencias antes de entrar a fase de render.'
  }
];

const SECTORS = [
  {
    index: 1,
    title: 'Agencias de Publicidad y Productoras',
    tags: ['Campañas integrales', 'Subcontratación senior', 'Entregas en fecha'],
    description:
      'Soporte directo en motion graphics y 3D para campañas de clientes finales, adaptándose al flujo, tiempos y estándares técnicos de tu equipo creativo.'
  },
  {
    index: 2,
    title: 'Marcas de Consumo y Retail',
    tags: ['Spots de producto', 'Lanzamientos', 'Pauta social'],
    description:
      'Piezas comerciales diseñadas para explicar beneficios de producto con claridad visual en formatos horizontales y verticales.'
  },
  {
    index: 3,
    title: 'Tecnología, Software y B2B',
    tags: ['Demos animadas', 'UI en movimiento', 'Presentaciones'],
    description:
      'Explicación visual de plataformas, servicios digitales y propuestas técnicas mediante gráficos claros y ritmo preciso.'
  },
  {
    index: 4,
    title: 'Entretenimiento, Eventos y Medios',
    tags: ['Cortinillas', 'Visuales de pantalla', 'Identidad de canal'],
    description:
      'Paquetes gráficos completos, aperturas 3D y piezas de identidad audiovisual para eventos corporativos, transmisiones y canales digitales.'
  }
];

type ProcessMode = 'spot' | 'logo' | 'pbr';

const PROCESS_TIMELINES: Record<
  ProcessMode,
  {
    label: string;
    duration: string;
    stages: { code: string; name: string; tag?: string; colStart: string; colSpan: string; highlight?: boolean }[];
  }
> = {
  spot: {
    label: 'Spot Comercial',
    duration: '2–3 semanas',
    stages: [
      { code: '01', name: 'Brief y styleframes', colStart: 'md:col-start-1', colSpan: 'md:col-span-1' },
      { code: '02', name: 'Storyboard y animatic', colStart: 'md:col-start-1', colSpan: 'md:col-span-2' },
      {
        code: '03',
        name: 'Animación 2D/3D e iluminación',
        tag: 'PRODUCCIÓN PRINCIPAL',
        colStart: 'md:col-start-2',
        colSpan: 'md:col-span-2',
        highlight: true
      },
      { code: '04', name: 'Render 4K y adaptaciones 16:9 / 9:16', colStart: 'md:col-start-3', colSpan: 'md:col-span-2' }
    ]
  },
  logo: {
    label: 'Logo 3D / Identidad',
    duration: '5–10 días',
    stages: [
      { code: '01', name: 'Análisis de marca y referencias', colStart: 'md:col-start-1', colSpan: 'md:col-span-1' },
      { code: '02', name: 'Modelado y materiales del signo', colStart: 'md:col-start-1', colSpan: 'md:col-span-2' },
      {
        code: '03',
        name: 'Animación y timing de impacto',
        tag: '60 FPS · ALFA',
        colStart: 'md:col-start-2',
        colSpan: 'md:col-span-2',
        highlight: true
      },
      { code: '04', name: 'Masters editables y versiones cortas', colStart: 'md:col-start-3', colSpan: 'md:col-span-2' }
    ]
  },
  pbr: {
    label: 'Modelado 3D PBR',
    duration: '1–2 semanas',
    stages: [
      { code: '01', name: 'Referencias, medidas y bloqueado', colStart: 'md:col-start-1', colSpan: 'md:col-span-1' },
      { code: '02', name: 'Topología limpia y mapeado UV', colStart: 'md:col-start-1', colSpan: 'md:col-span-2' },
      {
        code: '03',
        name: 'Texturizado PBR y lookdev de estudio',
        tag: 'BLENDER / PBR',
        colStart: 'md:col-start-2',
        colSpan: 'md:col-span-2',
        highlight: true
      },
      { code: '04', name: 'Renders 4K y exportación GLB web', colStart: 'md:col-start-3', colSpan: 'md:col-span-2' }
    ]
  }
};

export const ServicesProcessSection: React.FC = () => {
  const { profile } = usePortfolio();
  const [activeCatalog, setActiveCatalog] = useState<'services' | 'sectors'>('services');
  const [processMode, setProcessMode] = useState<ProcessMode>('spot');

  const items = activeCatalog === 'services' ? SERVICES : SECTORS;
  const activeTimeline = PROCESS_TIMELINES[processMode];

  const bioText =
    profile.bioParagraphs &&
    profile.bioParagraphs.length > 0 &&
    !profile.bioParagraphs.some((p) => /sed insaciable/i.test(p))
      ? profile.bioParagraphs
      : [
          'Soy José Luis Vásquez, motion designer y artista 3D detrás de JOVAS. Durante los últimos diez años he producido animación publicitaria, identidades en movimiento y modelado 3D para marcas comerciales y agencias, integrando dirección visual y ejecución técnica en un solo proceso.',
          'Trabajo de forma directa con equipos de marketing y producción —desde el styleframe inicial hasta el render final en 4K o activos PBR— para entregar piezas claras, consistentes y puntuales.'
        ];

  const scrollToContact = (e: React.MouseEvent) => {
    e.preventDefault();
    const el = document.getElementById('contacto');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="bg-[#292626] text-[#F5F1EB] px-3 sm:px-5 space-y-6 sm:space-y-8 py-6">
      {/* 1. PANEL OSCURO REDONDEADO DE SERVICIOS Y SECTORES (técnica Cosmos #121010 + badges #C62F38) */}
      <section
        id="servicios"
        className="max-w-[1440px] mx-auto rounded-[24px] sm:rounded-[28px] bg-[#121010] border border-[#F5F1EB]/10 px-5 sm:px-10 lg:px-16 py-12 sm:py-16 lg:py-20"
      >
        <div className="max-w-5xl mx-auto space-y-10">
          {/* Header + switcher segmentado */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="inline-flex items-center gap-2 p-1.5 rounded-2xl bg-[#292626] border border-[#F5F1EB]/10 self-start">
              <button
                type="button"
                onClick={() => setActiveCatalog('services')}
                className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-colors cursor-pointer tabular ${
                  activeCatalog === 'services'
                    ? 'bg-[#F5F1EB] text-[#121010]'
                    : 'text-[#F5F1EB]/70 hover:text-[#F5F1EB]'
                }`}
              >
                Servicios ({SERVICES.length})
              </button>
              <button
                type="button"
                onClick={() => setActiveCatalog('sectors')}
                className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-colors cursor-pointer tabular ${
                  activeCatalog === 'sectors'
                    ? 'bg-[#F5F1EB] text-[#121010]'
                    : 'text-[#F5F1EB]/70 hover:text-[#F5F1EB]'
                }`}
              >
                Sectores ({SECTORS.length})
              </button>
            </div>

            <a
              href="#contacto"
              onClick={scrollToContact}
              className="inline-flex items-center justify-center rounded-xl bg-[#ED8738] text-[#121010] hover:bg-[#F5F1EB] font-semibold text-sm px-6 py-3 transition-colors self-start sm:self-auto"
            >
              Cotizar proyecto
            </a>
          </div>

          {/* Lista con divisores punteados 1px dashed + badges circulares #C62F38 */}
          <div className="border-t border-dashed border-[#F5F1EB]/15 divide-y divide-dashed divide-[#F5F1EB]/15">
            {items.map((item) => (
              <div key={item.title} className="py-8 sm:py-10 space-y-5">
                <div className="flex items-center gap-3.5">
                  <span className="w-6 h-6 rounded-full bg-[#C62F38] text-[#F5F1EB] text-xs font-semibold inline-flex items-center justify-center shrink-0 tabular">
                    {item.index}
                  </span>
                  <h2 className="font-display font-semibold text-xl sm:text-2xl lg:text-[26px] text-[#F5F1EB]">
                    {item.title}
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                  <div className="md:col-span-6 flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3.5 py-1.5 rounded-full bg-[#292626] border border-[#F5F1EB]/10 text-xs text-[#F5F1EB]/85"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <p className="md:col-span-6 text-sm sm:text-[15px] text-[#F5F1EB]/65 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. CRONOGRAMA Y PROCESO INTERACTIVO (técnica Gantt de Cosmos Studio) */}
      <section
        id="proceso"
        className="max-w-[1440px] mx-auto rounded-[24px] sm:rounded-[28px] bg-[#121010] border border-[#F5F1EB]/10 px-5 sm:px-10 lg:px-16 py-10 sm:py-14"
      >
        <div className="max-w-5xl mx-auto space-y-8">
          {/* Barra superior */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-1.5">
              <h2 className="font-display font-semibold text-2xl sm:text-3xl text-[#F5F1EB]">
                Cronograma y proceso
              </h2>
              <p className="text-sm text-[#F5F1EB]/65">
                Avances validados por etapa. Ves styleframes y bloqueos desde los primeros días.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-[#292626] border border-[#F5F1EB]/10">
                <img
                  src={profile.avatarUrl || '/images/extracted-05.jpg'}
                  alt={profile.name || 'José Luis Vásquez'}
                  loading="lazy"
                  className="w-8 h-8 rounded-full object-cover"
                />
                <div className="text-xs leading-tight">
                  <span className="text-[#F5F1EB] font-medium block">Trato directo</span>
                  <span className="text-[#F5F1EB]/55">Sin intermediarios</span>
                </div>
              </div>

              <div className="flex items-center gap-2.5 px-4 py-2 rounded-xl bg-[#292626] border border-[#F5F1EB]/15">
                <Calendar className="w-4 h-4 text-[#ED8738]" />
                <div className="text-xs leading-tight">
                  <span className="text-[10px] uppercase tracking-[0.08em] text-[#F5F1EB]/50 block">
                    Tiempo estimado
                  </span>
                  <span className="text-[#F5F1EB] font-semibold tabular">{activeTimeline.duration}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Selector de flujo */}
          <div className="inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-2xl bg-[#292626] border border-[#F5F1EB]/10">
            {(Object.keys(PROCESS_TIMELINES) as ProcessMode[]).map((key) => {
              const active = processMode === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setProcessMode(key)}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#F5F1EB] text-[#121010] font-semibold'
                      : 'text-[#F5F1EB]/70 hover:text-[#F5F1EB]'
                  }`}
                >
                  {PROCESS_TIMELINES[key].label}
                </button>
              );
            })}
          </div>

          {/* Grilla Gantt de 4 etapas con columnas punteadas verticales */}
          <div className="rounded-2xl bg-[#292626] border border-[#F5F1EB]/10 p-4 sm:p-6 space-y-4">
            <div className="hidden md:grid grid-cols-4 gap-3 text-[11px] uppercase tracking-[0.1em] text-[#F5F1EB]/45 pb-2 border-b border-dashed border-[#F5F1EB]/15 tabular">
              <span>Etapa 01</span>
              <span>Etapa 02</span>
              <span>Etapa 03</span>
              <span>Etapa 04</span>
            </div>

            <div className="space-y-3">
              {activeTimeline.stages.map((stage) => (
                <div key={stage.code} className="grid grid-cols-1 md:grid-cols-4 gap-3">
                  <div
                    className={`${stage.colStart} ${stage.colSpan} rounded-xl px-4 py-3.5 bg-[#121010] border ${
                      stage.highlight ? 'border-[#ED8738]' : 'border-[#F5F1EB]/14'
                    } flex items-center justify-between gap-3`}
                  >
                    <div className="flex flex-wrap items-center gap-2.5 min-w-0">
                      <span className="text-sm font-medium text-[#F5F1EB]">{stage.name}</span>
                      {stage.tag && (
                        <span className="px-2 py-0.5 rounded-md bg-[#292626] border border-[#ED8738]/40 text-[10px] font-semibold uppercase tracking-wider text-[#ED8738]">
                          {stage.tag}
                        </span>
                      )}
                      <ArrowRight className="w-3.5 h-3.5 text-[#F5F1EB]/45 shrink-0" />
                    </div>
                    <span className="text-xs text-[#F5F1EB]/45 tabular shrink-0">{stage.code}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. BLOQUE EDITORIAL CLARO 30% (#F5F1EB): PERFIL Y TRAYECTORIA */}
      <section
        id="perfil"
        className="max-w-[1440px] mx-auto rounded-[24px] sm:rounded-[28px] bg-[#F5F1EB] text-[#121010] px-5 sm:px-10 lg:px-16 py-12 sm:py-16 lg:py-20"
      >
        <div className="max-w-5xl mx-auto space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#292626]">
                <span className="w-2 h-2 rounded-full bg-[#C62F38]" aria-hidden="true" />
                <span>Dirección y producción</span>
              </div>

              <h2 className="font-display font-semibold text-3xl sm:text-4xl lg:text-5xl leading-[1.08] text-[#121010]">
                {profile.name || 'José Luis Vásquez'}
              </h2>

              <div className="space-y-4 text-sm sm:text-base text-[#292626]/90 leading-relaxed">
                {bioText.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              <div className="pt-3 flex flex-wrap items-center gap-6">
                <a
                  href="#contacto"
                  onClick={scrollToContact}
                  className="inline-flex items-center justify-center rounded-xl bg-[#ED8738] text-[#121010] hover:bg-[#121010] hover:text-[#F5F1EB] font-semibold text-sm px-6 py-3.5 transition-colors"
                >
                  Cotizar proyecto
                </a>

                <img
                  src="/brand/logo-horizontal-color.png"
                  alt="JOVAS Motion Designer"
                  loading="lazy"
                  width={150}
                  height={58}
                  className="h-9 w-auto object-contain"
                />
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden border border-[#121010]/15 bg-[#292626] aspect-[4/3]">
                <img
                  src={profile.avatarUrl || '/images/extracted-05.jpg'}
                  alt={profile.name || 'José Luis Vásquez'}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* 3 indicadores reales con divisores punteados */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-dashed border-[#121010]/20">
            <div className="p-5 rounded-2xl bg-[#292626] text-[#F5F1EB]">
              <span className="text-[11px] uppercase tracking-[0.1em] text-[#F5F1EB]/60 block mb-1">
                Experiencia comercial
              </span>
              <span className="font-display font-semibold text-2xl sm:text-3xl text-[#F5F1EB] tabular">
                {profile.experienceYears || '10 años'}
              </span>
            </div>

            <div className="p-5 rounded-2xl bg-[#292626] text-[#F5F1EB]">
              <span className="text-[11px] uppercase tracking-[0.1em] text-[#F5F1EB]/60 block mb-1">
                Producción acumulada
              </span>
              <span className="font-display font-semibold text-2xl sm:text-3xl text-[#ED8738] tabular">
                {profile.projectsCompletedCount || '+120'} piezas
              </span>
            </div>

            <div className="p-5 rounded-2xl bg-[#292626] text-[#F5F1EB]">
              <span className="text-[11px] uppercase tracking-[0.1em] text-[#F5F1EB]/60 block mb-1">
                Base y cobertura
              </span>
              <span className="font-display font-semibold text-2xl sm:text-3xl text-[#F5F1EB]">
                El Salvador · Global
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
