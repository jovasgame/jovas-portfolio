import React, { useMemo, useState } from 'react';
import { ArrowRight, ArrowUpRight, Calendar } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { CategorySlug, navigateTo } from '../utils/router';
import { Reveal, SectionHead } from './ui/Primitives';
import { ProjectPoster } from './ui/Poster';

/* ----------------------------- Datos ------------------------------ */

const SERVICES: {
  index: number;
  title: string;
  slug: CategorySlug;
  tags: string[];
  description: string;
  outcome: string;
}[] = [
  {
    index: 1,
    title: 'Motion graphics y spots comerciales',
    slug: 'animacion',
    tags: ['Spots 16:9 / 9:16', 'Pauta digital', 'Animación 2D/3D', 'Broadcast'],
    description:
      'Producción completa de piezas publicitarias para campañas digitales, televisión y pantallas comerciales. Del guion visual y storyboard a los masters listos para emisión.',
    outcome: 'Masters 4K · adaptaciones verticales'
  },
  {
    index: 2,
    title: 'Identidad en movimiento y logos 3D',
    slug: 'animacion',
    tags: ['Logos 3D', 'Intros y bumpers', 'Sistemas gráficos', 'Canal alfa'],
    description:
      'Traducción de marcas estáticas a movimiento para aperturas de video, cierres de comercial y presentaciones corporativas, con archivos maestros ordenados.',
    outcome: '60 fps · alfa transparente'
  },
  {
    index: 3,
    title: 'Modelado 3D y activos PBR',
    slug: 'modelado-3d',
    tags: ['Blender', 'Cinema 4D', 'Producto PBR', 'GLB web'],
    description:
      'Productos, objetos, personajes y entornos tridimensionales con texturizado PBR para comerciales de alto impacto o visualización interactiva en tiempo real.',
    outcome: 'Renders 4K · GLB optimizado'
  },
  {
    index: 4,
    title: 'Dirección de arte y arte conceptual',
    slug: 'arte-conceptual',
    tags: ['Styleframes', 'Concept art', 'Iluminación', 'Lookdev'],
    description:
      'Desarrollo visual previo a producción: encuadre, color, iluminación e ilustración comercial que alinean a marcas y agencias antes de entrar a fase de render.',
    outcome: 'Styleframes · guías de color'
  }
];

const SECTORS = [
  {
    index: 1,
    title: 'Agencias y productoras',
    slug: 'animacion' as CategorySlug,
    tags: ['Campañas integrales', 'Subcontratación senior', 'Entregas en fecha'],
    description:
      'Soporte directo en motion graphics y 3D para campañas de clientes finales, adaptándome al flujo, tiempos y estándares técnicos de tu equipo creativo.',
    outcome: 'White label · NDA disponible'
  },
  {
    index: 2,
    title: 'Marcas de consumo y retail',
    slug: 'modelado-3d' as CategorySlug,
    tags: ['Spots de producto', 'Lanzamientos', 'Pauta social'],
    description:
      'Piezas comerciales diseñadas para explicar beneficios de producto con claridad visual en formatos horizontales y verticales.',
    outcome: 'Producto · empaque · food'
  },
  {
    index: 3,
    title: 'Tecnología, software y B2B',
    slug: 'ilustracion' as CategorySlug,
    tags: ['Demos animadas', 'UI en movimiento', 'Presentaciones'],
    description:
      'Explicación visual de plataformas, servicios digitales y propuestas técnicas mediante gráficos claros, tipografía y ritmo preciso.',
    outcome: 'Demos · explainers'
  },
  {
    index: 4,
    title: 'Entretenimiento, eventos y medios',
    slug: 'arte-conceptual' as CategorySlug,
    tags: ['Cortinillas', 'Visuales de pantalla', 'Identidad de canal'],
    description:
      'Paquetes gráficos completos, aperturas 3D y piezas de identidad audiovisual para eventos corporativos, transmisiones y canales digitales.',
    outcome: 'Broadcast · live visuals'
  }
];

type ProcessMode = 'spot' | 'logo' | 'pbr';

const PROCESS_TIMELINES: Record<
  ProcessMode,
  {
    label: string;
    weeks: string;
    weekLabels: string[];
    duration: string;
    stages: { code: string; name: string; week: string; column: number; checkpoint: string; deliverable: string }[];
  }
> = {
  spot: {
    label: 'Spot comercial',
    weeks: 'Semana 1 · Semana 2 · Semana 3',
    weekLabels: ['Semana 1', 'Semana 2', 'Semana 3'],
    duration: '2–3 semanas',
    stages: [
      {
        code: '01',
        name: 'Brief y styleframes',
        week: 'Semana 1',
        column: 1,
        checkpoint: 'Aprobación de dirección estética, encuadres clave y paleta antes de animar.',
        deliverable: '3 styleframes en 4K'
      },
      {
        code: '02',
        name: 'Storyboard y animatic',
        week: 'Semana 1',
        column: 1,
        checkpoint: 'Validación de tiempos, ritmo, locución y narrativa cuadro a cuadro.',
        deliverable: 'Animatic con audio guía'
      },
      {
        code: '03',
        name: 'Animación 2D/3D e iluminación',
        week: 'Semana 2',
        column: 2,
        checkpoint: 'Animación final, materiales PBR, shaders de luz y dos rondas de revisión.',
        deliverable: 'Master 4K + versión 9:16'
      },
      {
        code: '04',
        name: 'Render y adaptaciones',
        week: 'Semana 3',
        column: 3,
        checkpoint: 'Entrega de masters ProRes/MP4 listos para televisión, YouTube y pauta móvil.',
        deliverable: 'ProRes 422 · MP4 H.264'
      }
    ]
  },
  logo: {
    label: 'Logo 3D / identidad',
    weeks: 'Días 1–5 · Días 5–10',
    weekLabels: ['Días 1–3', 'Días 3–8', 'Días 8–10'],
    duration: '5–10 días',
    stages: [
      {
        code: '01',
        name: 'Análisis de marca y referencias',
        week: 'Días 1–3',
        column: 1,
        checkpoint: 'Revisión del manual de marca, vector original y tono de movimiento deseado.',
        deliverable: 'Moodboard de movimiento'
      },
      {
        code: '02',
        name: 'Modelado y materiales del signo',
        week: 'Días 3–5',
        column: 1,
        checkpoint: 'Pruebas de volumen, reflejos metálicos/mate e iluminación sobre fondo real.',
        deliverable: 'Test de materiales'
      },
      {
        code: '03',
        name: 'Animación y timing de impacto',
        week: 'Días 5–8',
        column: 2,
        checkpoint: 'Curvas de velocidad calibradas en 60 fps para entradas y cierres memorables.',
        deliverable: 'Versión 3 s y bumper 2 s'
      },
      {
        code: '04',
        name: 'Masters editables y versiones cortas',
        week: 'Días 8–10',
        column: 2,
        checkpoint: 'Entrega en 4K, canal alfa transparente y versiones cortas para redes.',
        deliverable: '4K · alfa · loops'
      }
    ]
  },
  pbr: {
    label: 'Modelado PBR',
    weeks: 'Semana 1 · Semana 2',
    weekLabels: ['Semana 1', 'Semana 2', 'Entrega'],
    duration: '1–2 semanas',
    stages: [
      {
        code: '01',
        name: 'Referencias, medidas y bloqueado',
        week: 'Semana 1',
        column: 1,
        checkpoint: 'Validación de proporciones reales y silueta base en vista ortográfica.',
        deliverable: 'Bloqueo aprobado'
      },
      {
        code: '02',
        name: 'Topología limpia y mapeado UV',
        week: 'Semana 1',
        column: 1,
        checkpoint: 'Malla optimizada sin artefactos lista para subdivisión o visor WebGL.',
        deliverable: 'Malla optimizada'
      },
      {
        code: '03',
        name: 'Texturizado PBR y lookdev',
        week: 'Semana 2',
        column: 2,
        checkpoint: 'Mapas físicos de albedo, metalicidad, rugosidad y normal en 4K.',
        deliverable: 'Mapas PBR 4K'
      },
      {
        code: '04',
        name: 'Renders y exportación GLB',
        week: 'Semana 2',
        column: 2,
        checkpoint: 'Tomas publicitarias finales más activo GLB ligero listo para web.',
        deliverable: 'Renders 4K · GLB'
      }
    ]
  }
};

/* --------------------------- Servicios ---------------------------- */

export const ServicesSection: React.FC = () => {
  const { projects } = usePortfolio();
  const [tab, setTab] = useState<'services' | 'sectors'>('services');
  const [active, setActive] = useState(0);

  const items = tab === 'services' ? SERVICES : SECTORS;
  const current = items[Math.min(active, items.length - 1)] || items[0];

  const previewProject = useMemo(() => {
    const category =
      current.slug === 'modelado-3d'
        ? 'Modelado 3D'
        : current.slug === 'ilustracion'
        ? 'Ilustración'
        : current.slug === 'arte-conceptual'
        ? 'Arte Conceptual'
        : 'Animación';
    return projects.find((project) => project.category === category) || projects[0];
  }, [current.slug, projects]);

  return (
    <section id="servicios" className="section bg-[var(--ink)]">
      <div className="wrap">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHead
            align="left"
            eyebrow="Servicios"
            title="Lo que puedo resolver en tu próxima campaña"
            intro="Cuatro líneas de producción y cuatro tipos de cliente. Elige la que se parece a tu proyecto y te digo cómo lo abordaría."
          />

          <Reveal delay={120} className="shrink-0">
            <div className="inline-flex rounded-full border border-[color:var(--line)] p-1">
              {(
                [
                  { key: 'services', label: `Servicios (${SERVICES.length})` },
                  { key: 'sectors', label: `Sectores (${SECTORS.length})` }
                ] as const
              ).map((option) => (
                <button
                  key={option.key}
                  type="button"
                  onClick={() => {
                    setTab(option.key);
                    setActive(0);
                  }}
                  className={`rounded-full px-4 py-2 font-mono text-[9.5px] uppercase tracking-[0.12em] transition-colors duration-300 ${
                    tab === option.key
                      ? 'bg-[var(--paper)] text-[#0f1011]'
                      : 'text-[var(--muted)] hover:text-[var(--paper)]'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <div className="border-t border-[color:var(--line)]">
              {items.map((item) => {
                const isActive = current.index === item.index;
                return (
                  <button
                    key={`${tab}-${item.title}`}
                    type="button"
                    onMouseEnter={() => setActive(item.index - 1)}
                    onFocus={() => setActive(item.index - 1)}
                    onClick={() => setActive(item.index - 1)}
                    className={`group flex w-full items-start gap-5 border-b border-[color:var(--line)] py-6 text-left transition-colors duration-300 sm:gap-7 sm:py-7 ${
                      isActive ? 'text-[var(--paper)]' : 'text-[rgba(233,230,223,0.66)] hover:text-[var(--paper)]'
                    }`}
                  >
                    <span className="pt-1 font-mono text-[10px] tracking-[0.1em] text-[var(--muted)]">
                      {String(item.index).padStart(2, '0')}
                    </span>

                    <span className="min-w-0 flex-1">
                      <span className="flex flex-wrap items-baseline justify-between gap-3">
                        <span className="display text-[clamp(1.3rem,2.2vw,1.7rem)] leading-tight">
                          {item.title}
                        </span>
                        <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-[var(--muted)]">
                          {item.outcome}
                        </span>
                      </span>

                      <span
                        className={`mt-2 block max-w-[54ch] text-[13px] leading-relaxed text-[var(--muted)] transition-opacity duration-300 ${
                          isActive ? 'opacity-100' : 'opacity-70'
                        }`}
                      >
                        {item.description}
                      </span>

                      <span className="mt-3 flex flex-wrap items-center gap-2">
                        {item.tags.slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-[color:var(--line)] px-2.5 py-1 font-mono text-[8.5px] uppercase tracking-[0.1em] text-[var(--muted)]"
                          >
                            {tag}
                          </span>
                        ))}
                      </span>
                    </span>

                    <span
                      className={`mt-1 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                        isActive
                          ? 'border-transparent bg-[var(--brand)] text-[#0f1011]'
                          : 'border-[color:var(--line)] text-[var(--muted)] group-hover:border-[rgba(233,230,223,0.3)]'
                      }`}
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => navigateTo(`/categoria/${current.slug}`)}
                className="btn btn-paper"
              >
                Ver trabajos de {tab === 'services' ? 'esta línea' : 'este sector'}
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth' })}
                className="link-line text-[13px]"
              >
                Cotizar este servicio
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* Preview pegajoso */}
          <div className="hidden lg:col-span-5 lg:block">
            <div className="sticky top-28">
              <div className="card overflow-hidden">
                <div className="media-zoom relative aspect-[4/3] w-full overflow-hidden bg-[var(--ink-2)]">
                  {previewProject && (
                    <ProjectPoster
                      project={previewProject}
                      loading="lazy"
                      className="h-full w-full object-cover opacity-90"
                    />
                  )}
                  <span className="absolute inset-0 bg-gradient-to-t from-[rgba(15,16,17,0.8)] via-transparent to-transparent" />
                  <span className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-[rgba(15,16,17,0.6)] px-3 py-1.5 font-mono text-[8.5px] uppercase tracking-[0.14em] text-[var(--paper)] backdrop-blur">
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--brand)]" />
                    Referencia de portafolio
                  </span>
                  <span className="absolute bottom-4 left-4 right-4">
                    <span className="font-mono text-[8.5px] uppercase tracking-[0.16em] text-[var(--muted)]">
                      {previewProject?.category} · {previewProject?.year}
                    </span>
                    <span className="mt-1 block truncate text-[13px] text-[var(--paper)]">
                      {previewProject?.title.trim()}
                    </span>
                  </span>
                </div>

                <div className="p-5">
                  <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-[var(--brand)]">
                    {String(current.index).padStart(2, '0')} · {tab === 'services' ? 'Servicio' : 'Sector'}
                  </span>
                  <p className="mt-2 text-[13px] leading-relaxed text-[rgba(233,230,223,0.82)]">
                    {current.outcome}. Entrega con archivos organizados y dos rondas de revisión por etapa.
                  </p>
                  <div className="mt-4 flex items-center justify-between border-t border-[color:var(--line)] pt-3 font-mono text-[9px] uppercase tracking-[0.12em] text-[var(--muted)]">
                    <span>Respuesta en 24 h</span>
                    <span>Presupuesto a medida</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

/* ---------------------------- Proceso ----------------------------- */

export const ProcessSection: React.FC = () => {
  const [mode, setMode] = useState<ProcessMode>('spot');
  const [stage, setStage] = useState(0);
  const timeline = PROCESS_TIMELINES[mode];
  const active = timeline.stages[Math.min(stage, timeline.stages.length - 1)];

  return (
    <section id="proceso" className="section bg-[var(--ink)]">
      <div className="wrap">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHead
            align="left"
            eyebrow="Proceso"
            title="Cómo se produce, etapa por etapa"
            intro="Un cronograma real por tipo de proyecto. Elige la línea y revisa qué se entrega en cada fase antes de comprometer fechas."
          />

          <Reveal delay={120} className="shrink-0">
            <div className="flex items-center gap-3 rounded-full border border-[color:var(--line)] px-4 py-3">
              <Calendar className="h-4 w-4 text-[var(--brand)]" />
              <span className="text-left">
                <span className="block font-mono text-[8.5px] uppercase tracking-[0.14em] text-[var(--muted)]">
                  Plazo estimado
                </span>
                <span className="block font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--paper)]">
                  {timeline.duration}
                </span>
              </span>
            </div>
          </Reveal>
        </div>

        <Reveal delay={80} className="mt-10">
          <div className="card overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[color:var(--line)] p-4 sm:p-5">
              <div className="flex flex-wrap items-center gap-1.5">
                {(Object.keys(PROCESS_TIMELINES) as ProcessMode[]).map((key) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => {
                      setMode(key);
                      setStage(0);
                    }}
                    className={`rounded-full px-3.5 py-2 font-mono text-[9px] uppercase tracking-[0.12em] transition-colors duration-300 ${
                      mode === key
                        ? 'bg-[var(--paper)] text-[#0f1011]'
                        : 'border border-[color:var(--line)] text-[var(--muted)] hover:text-[var(--paper)]'
                    }`}
                  >
                    {PROCESS_TIMELINES[key].label}
                  </button>
                ))}
              </div>

              <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-[var(--muted)]">
                {timeline.stages.length} etapas · {timeline.duration}
              </span>
            </div>

            {/* Gantt escritorio */}
            <div className="hidden md:block">
              <div className="grid grid-cols-3 border-b border-[color:var(--line)]">
                {timeline.weekLabels.map((week) => (
                  <div
                    key={week}
                    className="border-r border-[color:var(--line)] px-5 py-3 font-mono text-[9px] uppercase tracking-[0.14em] text-[var(--muted)] last:border-r-0"
                  >
                    {week}
                  </div>
                ))}
              </div>

              <div className="relative px-5 py-6">
                <div className="pointer-events-none absolute inset-y-0 left-1/3 w-px bg-[color:var(--line)]" />
                <div className="pointer-events-none absolute inset-y-0 left-2/3 w-px bg-[color:var(--line)]" />

                <div className="relative space-y-2.5">
                  {timeline.stages.map((item, index) => {
                    const isActive = stage === index;
                    return (
                      <div key={item.code} className="grid grid-cols-3 gap-3">
                        <button
                          type="button"
                          onClick={() => setStage(index)}
                          style={{ gridColumn: `${Math.min(item.column, 3)} / span 1` }}
                          className={`group flex items-center justify-between gap-3 rounded-[12px] px-4 py-3.5 text-left transition-all duration-300 ${
                            isActive
                              ? 'btn-grad'
                              : 'border border-[color:var(--line)] bg-[var(--ink-2)] hover:border-[rgba(233,230,223,0.26)]'
                          }`}
                        >
                          <span className="flex min-w-0 items-center gap-2.5">
                            <span
                              className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                                isActive ? 'bg-[var(--brand)]' : 'bg-[rgba(233,230,223,0.25)]'
                              }`}
                            />
                            <span className="truncate text-[13px] text-[var(--paper)]">{item.name}</span>
                          </span>
                          <span className="font-mono text-[9px] tracking-[0.1em] text-[var(--muted)]">
                            {item.code}
                          </span>
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Lista móvil */}
            <div className="divide-y divide-[color:var(--line)] md:hidden">
              {timeline.stages.map((item, index) => {
                const isActive = stage === index;
                return (
                  <button
                    key={item.code}
                    type="button"
                    onClick={() => setStage(index)}
                    className={`flex w-full items-center justify-between gap-3 px-4 py-4 text-left transition-colors ${
                      isActive ? 'bg-[rgba(237,135,56,0.08)]' : ''
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <span
                        className={`font-mono text-[10px] ${
                          isActive ? 'text-[var(--brand)]' : 'text-[var(--muted)]'
                        }`}
                      >
                        {item.code}
                      </span>
                      <span className="text-[13px] text-[var(--paper)]">{item.name}</span>
                    </span>
                    <span className="font-mono text-[8.5px] uppercase tracking-[0.1em] text-[var(--muted)]">
                      {item.week}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Detalle de la etapa activa */}
            <div className="grid gap-6 border-t border-[color:var(--line)] p-5 sm:p-7 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-7">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-[var(--brand)]">
                    Etapa {active.code}
                  </span>
                  <span className="h-px w-8 bg-[color:var(--line)]" />
                  <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-[var(--muted)]">
                    {active.week}
                  </span>
                </div>
                <h3 className="display-3 mt-2 text-[var(--paper)]">{active.name}</h3>
                <p className="mt-2 max-w-[56ch] text-[13.5px] leading-relaxed text-[var(--muted)]">
                  {active.checkpoint}
                </p>
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-[14px] border border-[color:var(--line)] bg-[var(--ink-2)] p-4">
                  <span className="font-mono text-[8.5px] uppercase tracking-[0.16em] text-[var(--muted)]">
                    Entregable de la fase
                  </span>
                  <p className="mt-1.5 text-[14px] text-[var(--paper)]">{active.deliverable}</p>
                  <div className="mt-3 flex items-center justify-between border-t border-[color:var(--line)] pt-3 font-mono text-[8.5px] uppercase tracking-[0.1em] text-[var(--muted)]">
                    <span>Dos rondas de revisión</span>
                    <span>{mode === 'pbr' ? 'PBR workflow' : '4K · 60 fps'}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

/* ---------------------------- Perfil ------------------------------ */

export const ProfileSection: React.FC = () => {
  const { profile } = usePortfolio();

  const bio =
    profile.bioParagraphs && profile.bioParagraphs.length > 0
      ? profile.bioParagraphs
      : [
          'Soy José Luis Vásquez, motion designer y artista 3D detrás de JOVAS. Durante los últimos diez años he producido animación publicitaria, identidades en movimiento y modelado 3D para marcas comerciales y agencias.',
          'Trabajo de forma directa con equipos de marketing y producción, desde el styleframe inicial hasta el render final en 4K o activos PBR.'
        ];

  return (
    <section id="perfil" className="section bg-[var(--ink)]">
      <div className="wrap">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-5">
            <div className="relative">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[20px] border border-[color:var(--line)] bg-[var(--ink-2)]">
                <img
                  src={profile.avatarUrl || '/images/extracted-05.jpg'}
                  alt={profile.name || 'José Luis Vásquez'}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover object-[50%_32%]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[rgba(15,16,17,0.65)] via-transparent to-transparent" />
                <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3">
                  <div>
                    <p className="text-[14px] text-[var(--paper)]">
                      {profile.name || 'José Luis Vásquez'}
                    </p>
                    <p className="font-mono text-[8.5px] uppercase tracking-[0.14em] text-[rgba(233,230,223,0.7)]">
                      Motion designer &amp; artista 3D
                    </p>
                  </div>
                  <span className="rounded-full bg-[rgba(15,16,17,0.6)] px-2.5 py-1 font-mono text-[8px] uppercase tracking-[0.14em] text-[var(--paper)] backdrop-blur">
                    SV · GMT-6
                  </span>
                </div>
              </div>

              <div className="absolute -right-3 -top-3 hidden rounded-full border border-[color:var(--line)] bg-[rgba(15,16,17,0.85)] px-3 py-1.5 backdrop-blur sm:block">
                <span className="font-mono text-[8.5px] uppercase tracking-[0.14em] text-[var(--muted)]">
                  Estudio independiente
                </span>
              </div>
            </div>
          </Reveal>

          <div className="lg:col-span-7">
            <Reveal>
              <span className="eyebrow">
                <span className="dot" />
                Estudio
              </span>
            </Reveal>

            <Reveal delay={80}>
              <h2 className="display display-2 mt-5 text-[var(--paper)]">
                Dirección visual y ejecución técnica en la misma persona.
              </h2>
            </Reveal>

            <div className="mt-6 space-y-4">
              {bio.map((paragraph, index) => (
                <Reveal key={index} delay={120 + index * 60}>
                  <p className="max-w-[58ch] text-[14px] leading-relaxed text-[var(--muted)]">
                    {paragraph}
                  </p>
                </Reveal>
              ))}
            </div>

            <Reveal delay={220} className="mt-8 grid grid-cols-2 gap-4 border-t border-[color:var(--line)] pt-6 sm:grid-cols-3">
              <div>
                <span className="font-mono text-[8.5px] uppercase tracking-[0.14em] text-[var(--muted)]">
                  Experiencia
                </span>
                <p className="mt-1 text-[15px] text-[var(--paper)]">
                  {profile.experienceYears || '10 años'}
                </p>
              </div>
              <div>
                <span className="font-mono text-[8.5px] uppercase tracking-[0.14em] text-[var(--muted)]">
                  Producción
                </span>
                <p className="mt-1 text-[15px] text-[var(--paper)]">
                  {profile.projectsCompletedCount || '+120'} piezas
                </p>
              </div>
              <div>
                <span className="font-mono text-[8.5px] uppercase tracking-[0.14em] text-[var(--muted)]">
                  Cobertura
                </span>
                <p className="mt-1 text-[15px] text-[var(--paper)]">El Salvador · Global</p>
              </div>
            </Reveal>

            <Reveal delay={280} className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth' })}
                className="btn btn-grad"
              >
                <span className="btn-grad-glow" aria-hidden="true" />
                Hablemos de tu proyecto
                <ArrowUpRight className="h-4 w-4" />
              </button>
              <img
                src="/brand/logo-horizontal-color.png"
                alt="JOVAS"
                loading="lazy"
                width={132}
                height={48}
                className="h-8 w-auto object-contain opacity-80"
              />
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
};
