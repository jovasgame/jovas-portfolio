import React, { useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowUpRight,
  Box,
  Calendar,
  Clock,
  Globe,
  Layers,
  ShieldCheck,
  Sparkles,
  Target
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { useScrollReveal } from '../hooks/useScrollEffects';
import { getDirectThumbnailUrl } from '../utils/mediaUtils';
import {
  CATEGORY_DEFINITIONS,
  CategorySlug,
  INDUSTRY_DEFINITIONS,
  navigateTo
} from '../utils/router';

interface GanttPhase {
  code: string;
  label: string;
  weeks: string;
  leftPct: number;
  widthPct: number;
  highlight?: boolean;
  badge?: string;
  summary: string;
  owner: string;
  deliverables: string[];
}

interface GanttLine {
  id: string;
  label: string;
  duration: string;
  chips: string[];
  phases: GanttPhase[];
}

const GANTT_LINES: GanttLine[] = [
  {
    id: 'spot',
    label: 'Spot Comercial 2D/3D',
    duration: '2–3 semanas',
    chips: ['Spots TV', 'Social 9:16', 'YouTube', '4K 60fps'],
    phases: [
      {
        code: '01',
        label: 'Brief y referencias',
        weeks: 'Semana 1',
        leftPct: 0,
        widthPct: 20,
        summary: 'Alineación de objetivos comerciales, duración exacta, tono de marca y formatos de salida.',
        owner: 'Dirigido por José Luis Vásquez',
        deliverables: ['Brief creativo cerrado', 'Referencias de cámara y luz', 'Cronograma por hitos']
      },
      {
        code: '02',
        label: 'Guion y styleframes',
        weeks: 'Semana 1',
        leftPct: 12,
        widthPct: 24,
        summary: 'Diseño de cuadros clave terminados para aprobar paleta, tipografía y look 3D antes de animar.',
        owner: 'Dirección de Arte · JOVAS',
        deliverables: ['2–3 styleframes en 4K', 'Paleta e iluminación cerrada', 'Aprobación visual previa']
      },
      {
        code: '03',
        label: 'Animatic en movimiento',
        weeks: 'Semanas 1–2',
        leftPct: 18,
        widthPct: 48,
        highlight: true,
        badge: 'ENTREGABLE TEMPRANO',
        summary:
          'Desde la primera semana ves la pieza en movimiento real —no bocetos estáticos— validando ritmo, cortes y tiempos antes del render pesado.',
        owner: 'Motion & 3D Lead',
        deliverables: [
          'Animatic sincronizado con ritmo real',
          'Bloqueo de cámaras y transiciones',
          'Feedback directo sobre video reproducible'
        ]
      },
      {
        code: '04',
        label: 'Modelado, lookdev y animación',
        weeks: 'Semana 2',
        leftPct: 38,
        widthPct: 34,
        summary: 'Producción 3D en Blender/Cinema 4D, materiales PBR, animación refinada y pases de composición.',
        owner: 'Producción 3D & Motion',
        deliverables: ['Renders en alta definición', 'Animación fina a 60 FPS', 'Revisión intermedia aprobada']
      },
      {
        code: '05',
        label: 'Composición, color y SFX',
        weeks: 'Semana 3',
        leftPct: 62,
        widthPct: 24,
        summary: 'Etalonaje cinematográfico, integración tipográfica, efectos de sonido y masterización limpia.',
        owner: 'Composición & Post',
        deliverables: ['Composición final After Effects', 'Mezcla de SFX y música', 'Control técnico de nitidez']
      },
      {
        code: '06',
        label: 'Masters 4K + Soporte ∞',
        weeks: 'Cierre',
        leftPct: 80,
        widthPct: 20,
        summary: 'Entrega ordenada de todos los formatos (16:9, 1:1 y 9:16) listos para pauta y respaldo de archivos.',
        owner: 'Entrega Final',
        deliverables: ['ProRes 422 + MP4 ligero', 'Adaptaciones horizontales y verticales', 'Respaldo para ajustes futuros']
      }
    ]
  },
  {
    id: 'identidad',
    label: 'Identidad y Logo 3D',
    duration: '1–2 semanas',
    chips: ['Intros', 'Canal Alfa', '60 FPS', 'Loops'],
    phases: [
      {
        code: '01',
        label: 'Auditoría de marca',
        weeks: 'Días 1–2',
        leftPct: 0,
        widthPct: 22,
        summary: 'Revisión del imagotipo, geometría vectorial, colores corporativos y usos principales.',
        owner: 'Dirigido por José Luis Vásquez',
        deliverables: ['Limpieza de trazos vectoriales', 'Definición de personalidad cinética', 'Duración objetivo (3s–8s)']
      },
      {
        code: '02',
        label: 'Concepto y materiales',
        weeks: 'Días 2–4',
        leftPct: 16,
        widthPct: 26,
        summary: 'Exploración de volumen 3D, acabados metálicos o planos y comportamiento de luz sobre tu logo.',
        owner: 'Lookdev & 3D',
        deliverables: ['Styleframes del logotipo 3D', 'Pruebas de contraste sobre oscuro y claro', 'Aprobación de look']
      },
      {
        code: '03',
        label: 'Prototipo de movimiento',
        weeks: 'Días 4–7',
        leftPct: 26,
        widthPct: 44,
        highlight: true,
        badge: 'ENTREGABLE TEMPRANO',
        summary: 'Previsualización del movimiento completo del logo para ajustar aceleración, impacto y lectura final.',
        owner: 'Motion Lead',
        deliverables: ['Prueba de curva y timing', 'Variante completa y bumper corto', 'Validación directa en video']
      },
      {
        code: '04',
        label: 'Render 60fps y sonido',
        weeks: 'Días 7–10',
        leftPct: 58,
        widthPct: 26,
        summary: 'Exportación sin pérdida con fondo transparente y diseño sonoro de firma opcional.',
        owner: 'Composición & Audio',
        deliverables: ['Render 4K 60 FPS', 'Versión con canal alfa (ProRes 4444)', 'Audio de identidad sincronizado']
      },
      {
        code: '05',
        label: 'Kit listo para equipo ∞',
        weeks: 'Cierre',
        leftPct: 78,
        widthPct: 22,
        summary: 'Paquete organizado con variantes listas para YouTube, presentaciones, broadcast y redes.',
        owner: 'Entrega Final',
        deliverables: ['Versiones 16:9, 1:1 y 9:16', 'Guía breve de uso', 'Archivos listos para tu editor']
      }
    ]
  },
  {
    id: 'pbr',
    label: 'Modelado 3D PBR',
    duration: '1–2 semanas',
    chips: ['Producto', 'GLB 360°', 'Renders 4K', 'Hard-Surface'],
    phases: [
      {
        code: '01',
        label: 'Referencias y escala',
        weeks: 'Días 1–2',
        leftPct: 0,
        widthPct: 22,
        summary: 'Recopilación de fotografías, dimensiones reales y artes de etiquetas o acabados.',
        owner: 'Modelado 3D',
        deliverables: ['Hoja de medidas y proporciones', 'Selección de ángulos de cámara', 'Plan de entregables']
      },
      {
        code: '02',
        label: 'Modelado y clay render',
        weeks: 'Días 2–5',
        leftPct: 16,
        widthPct: 30,
        summary: 'Construcción de topología limpia en quads y verificación formal en malla gris sin distracciones.',
        owner: '3D Artist · JOVAS',
        deliverables: ['Clay renders desde 4 vistas', 'Malla lista para animación', 'Aprobación geométrica']
      },
      {
        code: '03',
        label: 'Shaders PBR + Visor vivo',
        weeks: 'Días 4–8',
        leftPct: 32,
        widthPct: 42,
        highlight: true,
        badge: 'INSPECCIÓN 360°',
        summary: 'Aplicación de texturas PBR calibradas con vista previa interactiva o pruebas de luz de estudio.',
        owner: 'Lookdev & PBR',
        deliverables: ['Mapas Metallic / Roughness / Normal', 'Pruebas HDRI estudio e industrial', 'Ajuste fino de reflejos']
      },
      {
        code: '04',
        label: 'Renders 4K + GLB Web ∞',
        weeks: 'Días 8–12',
        leftPct: 68,
        widthPct: 32,
        summary: 'Entrega de renders de estudio con fondo transparente y versión GLB comprimida si se requiere web.',
        owner: 'Entrega Final',
        deliverables: ['Renders 4K PNG/EXR', 'Archivo GLB optimizado para WebGL', 'Texturas PBR empaquetadas']
      }
    ]
  }
];

const PHILOSOPHY_CARDS = [
  {
    num: '01',
    icon: Layers,
    title: 'Dirección y ejecución unificada',
    body: 'En JOVAS, la misma persona que define la dirección visual es quien modela en 3D, anima en After Effects y entrega el máster final. Lo que apruebas en styleframes es exactamente lo que sale al aire.'
  },
  {
    num: '02',
    icon: ShieldCheck,
    title: 'Diez años de criterio senior',
    body: 'Sin aprendices ocultos ni capas de gestión innecesarias. Cada cuadro, curva de animación y material PBR pasa por una década de experiencia comercial en producción audiovisual.'
  },
  {
    num: '03',
    icon: Box,
    title: 'Multi-formato 4K, 9:16 y GLB',
    body: 'Un mismo proyecto 3D se planifica para rendir en televisión, YouTube, pauta vertical 9:16, renders estáticos de campaña e incluso visores interactivos WebGL en tu sitio.'
  },
  {
    num: '04',
    icon: Target,
    title: 'Decisiones claras por hitos',
    body: 'Nada se deja a ciegas hasta el último día: avanzamos validando brief, styleframes, animatic y render final con fechas concretas y comunicación directa.'
  }
];

export const ServicesProcessSection: React.FC = () => {
  const { projects, photos, profile } = usePortfolio();
  const [activeTab, setActiveTab] = useState<'servicios' | 'sectores'>('servicios');
  const [ganttLineIdx, setGanttLineIdx] = useState(0);
  const [selectedPhaseIdx, setSelectedPhaseIdx] = useState(2);

  const servicesReveal = useScrollReveal(0.08);
  const aboutReveal = useScrollReveal(0.08);
  const whyReveal = useScrollReveal(0.08);

  const activeLine = GANTT_LINES[ganttLineIdx];
  const activePhase = activeLine.phases[selectedPhaseIdx] || activeLine.phases[0];

  // Obtener miniatura real desde D1 para cada categoría
  const getPreviewForSlug = useMemo(() => {
    const map: Record<CategorySlug, string> = {
      animacion: '/images/extracted-01.jpg',
      'modelado-3d': '/images/extracted-03.jpg',
      ilustracion: '/images/extracted-02.jpg',
      'arte-conceptual': '/images/extracted-01.jpg',
      fotografia: photos[0]?.imageUrl || '/images/extracted-04.jpg',
      'modelos-3d': '/images/extracted-01.jpg'
    };

    for (const cat of CATEGORY_DEFINITIONS) {
      if (cat.projectCategory) {
        const match = projects.find((p) => p.category === cat.projectCategory);
        if (match) {
          map[cat.slug] = getDirectThumbnailUrl(match.imageUrl || match.videoUrl, match.category);
        }
      }
    }
    return map;
  }, [projects, photos]);

  const scrollToContact = () => {
    const el = document.getElementById('contacto');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const avatarSrc = profile.avatarUrl || '/images/extracted-05.jpg';

  return (
    <>
      {/* ==================== BLOQUE 6: SERVICIOS & SECTORES (EXACTO A STEP_29_SHOT_1) ==================== */}
      <section id="servicios" className="py-20 sm:py-28 px-3 sm:px-5 bg-[#121010] border-y border-[#F5F1EB]/10">
        <div
          ref={servicesReveal.ref}
          className={`max-w-[1440px] mx-auto space-y-12 reveal-block ${
            servicesReveal.visible ? 'is-visible' : ''
          }`}
        >
          {/* Fila decorativa de 4 cruces arquitectónicas estilo Cosmos */}
          <div className="hidden sm:grid grid-cols-4 text-[#F5F1EB]/25 text-sm select-none" aria-hidden="true">
            <span>×</span>
            <span className="text-center">×</span>
            <span className="text-center">×</span>
            <span className="text-right">×</span>
          </div>

          {/* Selector de pestañas estilo Cosmos: Servicios (6) | Sectores (6) */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="inline-flex items-center gap-2">
              <button
                type="button"
                onClick={() => setActiveTab('servicios')}
                className={`px-6 py-3 rounded-xl font-display font-medium text-sm sm:text-base transition-colors cursor-pointer ${
                  activeTab === 'servicios'
                    ? 'bg-[#F5F1EB] text-[#121010]'
                    : 'bg-[#292626] text-[#F5F1EB]/75 hover:text-[#F5F1EB]'
                }`}
              >
                Servicios <span className="text-xs opacity-65 tabular">({CATEGORY_DEFINITIONS.length})</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('sectores')}
                className={`px-6 py-3 rounded-xl font-display font-medium text-sm sm:text-base transition-colors cursor-pointer ${
                  activeTab === 'sectores'
                    ? 'bg-[#F5F1EB] text-[#121010]'
                    : 'bg-[#292626] text-[#F5F1EB]/75 hover:text-[#F5F1EB]'
                }`}
              >
                Sectores <span className="text-xs opacity-65 tabular">({INDUSTRY_DEFINITIONS.length})</span>
              </button>
            </div>

            <span className="text-xs text-[#F5F1EB]/50">
              Cada disciplina cuenta con su propia página técnica y obras filtradas
            </span>
          </div>

          {/* Lista de filas con índice #C62F38, tags, botón Ver categoría y preview real a la derecha */}
          <div className="border-t border-dashed border-[#F5F1EB]/18 divide-y divide-dashed divide-[#F5F1EB]/18">
            {activeTab === 'servicios'
              ? CATEGORY_DEFINITIONS.map((cat) => (
                  <div
                    key={cat.slug}
                    className="group py-9 sm:py-11 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
                  >
                    {/* Columna izquierda: Badge #C62F38 + H3 + Tags + botón crema "Ver categoría" */}
                    <div className="lg:col-span-6 space-y-5">
                      <div className="flex items-center gap-3.5">
                        <span className="w-7 h-7 rounded-full bg-[#C62F38] text-[#F5F1EB] text-xs font-semibold inline-flex items-center justify-center shrink-0 tabular">
                          {cat.index}
                        </span>
                        <h3 className="font-display font-medium text-2xl sm:text-4xl text-[#F5F1EB] group-hover:text-[#ED8738] transition-colors">
                          {cat.title}
                        </h3>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {cat.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-3.5 py-1.5 rounded-full bg-[#292626] border border-[#F5F1EB]/10 text-xs text-[#F5F1EB]/75"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <div className="pt-1">
                        <a
                          href={`/categoria/${cat.slug}`}
                          onClick={(e) => {
                            e.preventDefault();
                            navigateTo(`/categoria/${cat.slug}`);
                          }}
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#F5F1EB] text-[#121010] hover:bg-[#ED8738] font-medium text-xs sm:text-sm transition-colors"
                        >
                          <span>Ver categoría</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </div>

                    {/* Columna derecha: Thumbnail real + descripción concisa (exacto a Cosmos) */}
                    <div className="lg:col-span-6 space-y-4">
                      <a
                        href={`/categoria/${cat.slug}`}
                        onClick={(e) => {
                          e.preventDefault();
                          navigateTo(`/categoria/${cat.slug}`);
                        }}
                        className="block w-full sm:w-[320px] aspect-[16/10] rounded-2xl overflow-hidden bg-[#292626] border border-[#F5F1EB]/12 group-hover:border-[#ED8738]/60 transition-colors"
                      >
                        <img
                          src={getPreviewForSlug[cat.slug]}
                          alt={cat.title}
                          loading="lazy"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </a>
                      <p className="text-sm text-[#F5F1EB]/65 max-w-lg leading-relaxed">
                        {cat.description}
                      </p>
                    </div>
                  </div>
                ))
              : INDUSTRY_DEFINITIONS.map((ind) => (
                  <div
                    key={ind.id}
                    className="group py-9 sm:py-11 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
                  >
                    <div className="lg:col-span-6 space-y-5">
                      <div className="flex items-center gap-3.5">
                        <span className="w-7 h-7 rounded-full bg-[#C62F38] text-[#F5F1EB] text-xs font-semibold inline-flex items-center justify-center shrink-0 tabular">
                          {ind.index}
                        </span>
                        <h3 className="font-display font-medium text-2xl sm:text-4xl text-[#F5F1EB] group-hover:text-[#ED8738] transition-colors">
                          {ind.title}
                        </h3>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {ind.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-3.5 py-1.5 rounded-full bg-[#292626] border border-[#F5F1EB]/10 text-xs text-[#F5F1EB]/75"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <div className="pt-1">
                        <a
                          href={`/categoria/${ind.targetCategory}`}
                          onClick={(e) => {
                            e.preventDefault();
                            navigateTo(`/categoria/${ind.targetCategory}`);
                          }}
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#F5F1EB] text-[#121010] hover:bg-[#ED8738] font-medium text-xs sm:text-sm transition-colors"
                        >
                          <span>Explorar trabajos</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </div>

                    <div className="lg:col-span-6 space-y-4">
                      <a
                        href={`/categoria/${ind.targetCategory}`}
                        onClick={(e) => {
                          e.preventDefault();
                          navigateTo(`/categoria/${ind.targetCategory}`);
                        }}
                        className="block w-full sm:w-[320px] aspect-[16/10] rounded-2xl overflow-hidden bg-[#292626] border border-[#F5F1EB]/12 group-hover:border-[#ED8738]/60 transition-colors"
                      >
                        <img
                          src={getPreviewForSlug[ind.targetCategory]}
                          alt={ind.title}
                          loading="lazy"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                      </a>
                      <p className="text-sm text-[#F5F1EB]/65 max-w-lg leading-relaxed">
                        {ind.description}
                      </p>
                    </div>
                  </div>
                ))}
          </div>
        </div>
      </section>

      {/* ==================== BLOQUE 7: SOBRE EL ESTUDIO + ÓRBITA ANIMADA (COSMOS BLOCK 7) ==================== */}
      <section className="py-16 sm:py-24 px-3 sm:px-5 bg-[#292626]">
        <div
          ref={aboutReveal.ref}
          className={`max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch reveal-block ${
            aboutReveal.visible ? 'is-visible' : ''
          }`}
        >
          {/* Tarjeta izquierda: Sobre el estudio */}
          <div className="lg:col-span-6 rounded-[24px] bg-[#121010] border border-[#F5F1EB]/12 p-7 sm:p-11 flex flex-col justify-between gap-10">
            <div className="space-y-5">
              <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#F5F1EB]/50 block">
                SOBRE EL ESTUDIO
              </span>
              <h2 className="font-display font-medium text-3xl sm:text-5xl text-[#F5F1EB] leading-[1.06] tracking-[-0.035em]">
                Un estudio boutique que convierte ideas en piezas audiovisuales memorables
              </h2>
              <p className="text-sm sm:text-base text-[#F5F1EB]/70 leading-relaxed max-w-xl">
                Cada proyecto combina criterio de dirección de arte, precisión técnica en 3D y ritmo de
                edición comercial. Trabajamos como extensión directa de equipos de marketing, agencias y
                fundadores.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-dashed border-[#F5F1EB]/14">
              <div className="space-y-2">
                <span className="w-9 h-9 rounded-full bg-[#292626] border border-[#F5F1EB]/15 text-[#ED8738] inline-flex items-center justify-center">
                  <Globe className="w-4 h-4" />
                </span>
                <h3 className="font-display font-medium text-base text-[#F5F1EB]">
                  Base en El Salvador · Alcance global
                </h3>
                <p className="text-xs text-[#F5F1EB]/60 leading-relaxed">
                  Operación ágil en huso horario CST con entregas remotas para América y Europa.
                </p>
              </div>
              <div className="space-y-2">
                <span className="w-9 h-9 rounded-full bg-[#292626] border border-[#F5F1EB]/15 text-[#ED8738] inline-flex items-center justify-center">
                  <Sparkles className="w-4 h-4" />
                </span>
                <h3 className="font-display font-medium text-base text-[#F5F1EB]">
                  Criterio senior, resultados duraderos
                </h3>
                <p className="text-xs text-[#F5F1EB]/60 leading-relaxed">
                  Activos 3D y motion escalables para reutilizar en futuras campañas sin empezar de cero.
                </p>
              </div>
            </div>
          </div>

          {/* Tarjeta derecha: Órbitas concéntricas rotando en torno al isotipo oficial de JOVAS */}
          <div className="lg:col-span-6 rounded-[24px] bg-[#121010] border border-[#F5F1EB]/12 p-7 sm:p-11 flex flex-col justify-between overflow-hidden relative min-h-[460px]">
            <div className="relative z-10 flex items-center justify-between gap-4">
              <div>
                <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#ED8738] block mb-1">
                  PIPELINE INTEGRADO
                </span>
                <h3 className="font-display font-medium text-2xl sm:text-3xl text-[#F5F1EB]">
                  Criterio humano, ejecución 3D ágil
                </h3>
              </div>
              <span className="hidden sm:inline-block px-3 py-1 rounded-full bg-[#292626] border border-[#F5F1EB]/14 text-[11px] text-[#F5F1EB]/75 tabular">
                60 FPS · PBR
              </span>
            </div>

            {/* Sistema orbital concéntrico CSS puro 60fps */}
            <div className="relative flex-1 flex items-center justify-center py-10 min-h-[300px]">
              {/* Órbita exterior */}
              <div className="w-[268px] h-[268px] sm:w-[310px] sm:h-[310px] rounded-full border border-dashed border-[#F5F1EB]/18 relative orbit-cw">
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-[#292626] border border-[#F5F1EB]/20 text-[11px] font-medium text-[#F5F1EB] whitespace-nowrap">
                  Blender 3D
                </span>
                <span className="absolute -bottom-3.5 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-[#292626] border border-[#F5F1EB]/20 text-[11px] font-medium text-[#F5F1EB] whitespace-nowrap">
                  After Effects
                </span>
                <span className="absolute top-1/2 -left-8 -translate-y-1/2 px-2.5 py-1 rounded-full bg-[#292626] border border-[#ED8738]/50 text-[11px] font-medium text-[#ED8738]">
                  4K
                </span>
                <span className="absolute top-1/2 -right-9 -translate-y-1/2 px-2.5 py-1 rounded-full bg-[#292626] border border-[#ED8738]/50 text-[11px] font-medium text-[#ED8738]">
                  GLB
                </span>
              </div>

              {/* Órbita interior contra-rotación */}
              <div className="absolute w-[176px] h-[176px] sm:w-[200px] sm:h-[200px] rounded-full border border-[#F5F1EB]/14 orbit-ccw">
                <span className="absolute -top-2.5 right-6 w-2.5 h-2.5 rounded-full bg-[#ED8738]" />
                <span className="absolute -bottom-2.5 left-6 w-2.5 h-2.5 rounded-full bg-[#C62F38]" />
              </div>

              {/* Núcleo: Isotipo oficial de JOVAS */}
              <div className="absolute w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-[#292626] border border-[#F5F1EB]/20 flex items-center justify-center p-4">
                <img
                  src="/brand/isotipo-color.png"
                  alt="Isotipo oficial JOVAS"
                  width={72}
                  height={72}
                  className="w-full h-full object-contain"
                />
              </div>
            </div>

            <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 text-xs text-[#F5F1EB]/55 pt-2 border-t border-dashed border-[#F5F1EB]/12">
              <span>Dirección creativa + Modelado + Animación + Post</span>
              <span className="text-[#ED8738] font-medium">Un solo estudio</span>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== BLOQUE 8: POR QUÉ JOVAS + BENTO + GANTT + 01-04 (EXACTO A STEP_29_SHOT_4 & STEP_34_SHOT_1) ==================== */}
      <section id="proceso" className="py-20 sm:py-28 px-3 sm:px-5 bg-[#121010] border-t border-[#F5F1EB]/10">
        <div
          ref={whyReveal.ref}
          className={`max-w-[1440px] mx-auto space-y-14 sm:space-y-16 reveal-block ${
            whyReveal.visible ? 'is-visible' : ''
          }`}
        >
          {/* Cabecera centrada estilo Cosmos ("Why choose us") */}
          <div className="text-center max-w-3xl mx-auto space-y-5">
            <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#F5F1EB]/50 block">
              POR QUÉ ELEGIR JOVAS
            </span>
            <h2 className="font-display font-medium text-3xl sm:text-5xl lg:text-[54px] text-[#F5F1EB] leading-[1.06] tracking-[-0.036em]">
              Un estudio de motion y 3D que diseña, modela y entrega listo para publicar
            </h2>
            <p className="text-sm sm:text-base text-[#F5F1EB]/65 max-w-xl mx-auto">
              Sin fricciones entre guion, modelado y postproducción. Comunicación clara en cada hito.
            </p>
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

          {/* 2-Column Bento Row (exacto a Weekly Syncs + Red Dot de step_29_shot_4.png) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Izquierda: Revisiones semanales con tarjetas flotantes de horario */}
            <div className="rounded-[24px] bg-[#292626] border border-[#F5F1EB]/12 p-7 sm:p-9 flex flex-col justify-between gap-8 min-h-[380px]">
              <div className="space-y-3 max-w-md mx-auto w-full">
                {[
                  { time: '10:00 AM', label: 'Kickoff y aprobación de styleframes', tag: 'Hito 01' },
                  { time: '02:00 PM', label: 'Revisión de animatic y ritmo de cámara', tag: 'Hito 02' },
                  { time: '05:00 PM', label: 'Entrega de masters 4K y adaptaciones', tag: 'Hito 03' }
                ].map((slot, idx) => (
                  <div
                    key={slot.time}
                    className={`rounded-2xl bg-[#121010] border p-4 flex items-center justify-between gap-4 ${
                      idx === 1 ? 'border-[#ED8738]/60 translate-x-2' : 'border-[#F5F1EB]/10'
                    }`}
                  >
                    <div className="space-y-0.5 min-w-0">
                      <span className="text-[11px] font-medium text-[#ED8738] tabular block">
                        {slot.time}
                      </span>
                      <span className="text-xs sm:text-sm font-medium text-[#F5F1EB] block truncate">
                        {slot.label}
                      </span>
                    </div>
                    <span className="px-2.5 py-1 rounded-lg bg-[#292626] border border-[#F5F1EB]/12 text-[10px] font-medium text-[#F5F1EB]/70 shrink-0 tabular">
                      {slot.tag}
                    </span>
                  </div>
                ))}
              </div>

              <div className="space-y-1.5 pt-2">
                <h3 className="font-display font-medium text-2xl text-[#F5F1EB]">
                  Revisiones por hito
                </h3>
                <p className="text-sm text-[#F5F1EB]/65 max-w-md">
                  Cada semana alineamos prioridades, revisamos avances reproducibles y cerramos
                  aprobaciones sin correos interminables.
                </p>
              </div>
            </div>

            {/* Derecha: Visor 3D PBR / Activos en tiempo real */}
            <div className="rounded-[24px] bg-[#292626] border border-[#F5F1EB]/12 p-7 sm:p-9 flex flex-col justify-between gap-6 min-h-[380px] overflow-hidden">
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1.5">
                  <span className="text-[11px] uppercase tracking-[0.14em] text-[#ED8738] font-medium block">
                    TIEMPO REAL · WEBGL
                  </span>
                  <h3 className="font-display font-medium text-2xl sm:text-3xl text-[#F5F1EB]">
                    Activos 3D PBR listos para rotar 360°
                  </h3>
                </div>
                <a
                  href="/categoria/modelos-3d"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo('/categoria/modelos-3d');
                  }}
                  className="shrink-0 px-4 py-2 rounded-xl bg-[#121010] border border-[#F5F1EB]/18 hover:border-[#ED8738] text-xs font-medium text-[#F5F1EB] hover:text-[#ED8738] inline-flex items-center gap-1.5 transition-colors"
                >
                  <span>Abrir visor</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>

              <a
                href="/categoria/modelos-3d"
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo('/categoria/modelos-3d');
                }}
                className="group relative aspect-[16/9] rounded-2xl overflow-hidden bg-[#121010] border border-[#F5F1EB]/12 hover:border-[#ED8738]/60 block transition-colors"
              >
                <img
                  src={getPreviewForSlug['modelado-3d']}
                  alt="Modelado 3D PBR y visor interactivo GLB"
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 px-3.5 py-2 rounded-xl bg-[#121010]/90 border border-[#F5F1EB]/14 text-xs text-[#F5F1EB]">
                  <span>3 modelos GLB activos (TOPO · ROBOT · Martillo)</span>
                  <span className="text-[#ED8738] font-medium">360° ↗</span>
                </div>
              </a>
            </div>
          </div>

          {/* ==================== TIMELINE & PROCESS INTERACTIVE GANTT (EXACTO A .tl EN COSMOS) ==================== */}
          <div className="rounded-[24px] bg-[#292626] border border-[#F5F1EB]/14 overflow-hidden">
            {/* Header del tablero Gantt */}
            <div className="p-6 sm:p-8 bg-[#121010]/60 border-b border-[#F5F1EB]/10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-1.5">
                <h3 className="font-display font-medium text-2xl sm:text-3xl text-[#F5F1EB]">
                  Cronograma y proceso
                </h3>
                <p className="text-sm text-[#F5F1EB]/70">
                  Sin entregas a ciegas. <span className="text-[#F5F1EB] font-medium">Ves styleframes y movimiento real desde la primera semana</span> — luego cerramos iluminación y máster 4K.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <div className="flex items-center gap-3 px-3.5 py-2 rounded-xl bg-[#121010] border border-[#F5F1EB]/12">
                  <img
                    src={avatarSrc}
                    alt="José Luis Vásquez"
                    width={34}
                    height={34}
                    className="w-8 h-8 rounded-full object-cover border border-[#ED8738]/60"
                  />
                  <div className="leading-tight">
                    <span className="text-xs font-medium text-[#F5F1EB] block">Tu contacto directo</span>
                    <span className="text-[11px] text-[#F5F1EB]/55">Dirección, 3D y Motion</span>
                  </div>
                </div>

                <div className="flex items-center gap-3 px-4 py-2 rounded-xl bg-[#121010] border border-[#F5F1EB]/12">
                  <Calendar className="w-4 h-4 text-[#ED8738]" />
                  <div className="leading-tight">
                    <span className="text-[10px] uppercase tracking-[0.12em] text-[#F5F1EB]/50 block">
                      TIEMPO ESTIMADO
                    </span>
                    <span className="text-sm font-semibold text-[#F5F1EB] tabular">
                      {activeLine.duration}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Barra de pestañas + chips de alcance */}
            <div className="px-6 sm:px-8 py-5 flex flex-col xl:flex-row xl:items-center justify-between gap-4 border-b border-[#F5F1EB]/10">
              <div className="inline-flex flex-wrap items-center gap-1.5 p-1 rounded-2xl bg-[#121010] border border-[#F5F1EB]/10">
                {GANTT_LINES.map((line, idx) => {
                  const active = idx === ganttLineIdx;
                  return (
                    <button
                      key={line.id}
                      type="button"
                      onClick={() => {
                        setGanttLineIdx(idx);
                        setSelectedPhaseIdx(Math.min(2, line.phases.length - 1));
                      }}
                      className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#F5F1EB] text-[#121010] font-semibold'
                          : 'text-[#F5F1EB]/70 hover:text-[#F5F1EB]'
                      }`}
                    >
                      {line.label}
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {activeLine.chips.map((chip) => (
                  <span
                    key={chip}
                    className="px-3 py-1 rounded-full bg-[#121010] border border-[#F5F1EB]/12 text-[11px] text-[#F5F1EB]/70"
                  >
                    {chip}
                  </span>
                ))}
              </div>
            </div>

            {/* Grilla Gantt W1..W6 con conectores verticales y barras clicables */}
            <div className="p-6 sm:p-8 relative">
              {/* Cabeceras verticales W1..W6 */}
              <div className="hidden md:grid grid-cols-6 text-[11px] uppercase tracking-[0.12em] text-[#F5F1EB]/40 pb-4 mb-2 border-b border-dashed border-[#F5F1EB]/12 tabular">
                <span>ETAPA 01</span>
                <span>ETAPA 02</span>
                <span>ETAPA 03</span>
                <span>ETAPA 04</span>
                <span>ETAPA 05</span>
                <span>CIERRE</span>
              </div>

              <div className="relative space-y-2.5">
                {activeLine.phases.map((phase, idx) => {
                  const isSelected = idx === selectedPhaseIdx;
                  return (
                    <div key={phase.code} className="relative">
                      <div className="md:relative md:h-[54px]">
                        <button
                          type="button"
                          onClick={() => setSelectedPhaseIdx(idx)}
                          style={{
                            left: `${phase.leftPct}%`,
                            width: `${phase.widthPct}%`
                          }}
                          className={`w-full md:w-auto md:absolute md:top-0 h-[52px] px-4 rounded-xl border text-left flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                            isSelected
                              ? 'bg-[#121010] border-[#ED8738] text-[#F5F1EB]'
                              : phase.highlight
                              ? 'bg-[#121010] border-[#ED8738]/70 text-[#F5F1EB] hover:border-[#ED8738]'
                              : 'bg-[#121010]/75 border-[#F5F1EB]/14 text-[#F5F1EB]/85 hover:border-[#F5F1EB]/40'
                          }`}
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <span className="font-display font-medium text-xs sm:text-sm truncate">
                              {phase.label}
                            </span>
                            {phase.badge && (
                              <span className="hidden sm:inline-block px-2 py-0.5 rounded bg-[#ED8738]/15 border border-[#ED8738]/40 text-[10px] font-semibold uppercase tracking-wider text-[#ED8738] shrink-0">
                                {phase.badge}
                              </span>
                            )}
                          </div>
                          <span
                            className={`text-xs tabular shrink-0 ${
                              isSelected || phase.highlight ? 'text-[#ED8738] font-semibold' : 'text-[#F5F1EB]/45'
                            }`}
                          >
                            {phase.code}
                          </span>
                        </button>
                      </div>

                      {idx < activeLine.phases.length - 1 && (
                        <div
                          className="hidden md:flex items-center text-[#F5F1EB]/30 h-3"
                          style={{ paddingLeft: `${Math.min(phase.leftPct + 6, 86)}%` }}
                          aria-hidden="true"
                        >
                          <ArrowDown className="w-3 h-3" />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Panel de detalle en vivo de la etapa activa (exacto a .tl-det en step_34_shot_1.png) */}
              <div className="mt-8 pt-6 border-t border-dashed border-[#F5F1EB]/14 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                <div className="lg:col-span-7 space-y-2.5">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-display font-semibold text-lg text-[#F5F1EB]">
                      {activePhase.label}
                    </span>
                    {activePhase.badge && (
                      <span className="px-2.5 py-0.5 rounded bg-[#121010] border border-[#ED8738]/40 text-[10px] uppercase tracking-wider text-[#ED8738]">
                        {activePhase.badge}
                      </span>
                    )}
                    <span className="inline-flex items-center gap-1 text-xs text-[#F5F1EB]/55 tabular">
                      <Clock className="w-3 h-3" />
                      {activePhase.weeks}
                    </span>
                  </div>
                  <p className="text-sm text-[#F5F1EB]/75 leading-relaxed max-w-2xl">
                    {activePhase.summary}
                  </p>
                  <span className="text-xs text-[#F5F1EB]/45 block pt-1">
                    {activePhase.owner}
                  </span>
                </div>

                <div className="lg:col-span-5 space-y-2">
                  <span className="text-[11px] uppercase tracking-[0.14em] text-[#F5F1EB]/45 block">
                    Entregable clave
                  </span>
                  <ul className="space-y-2">
                    {activePhase.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-[#F5F1EB]/85">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#ED8738] mt-2 shrink-0" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* ==================== 4 TARJETAS DE FILOSOFÍA 01-04 (EXACTO A .dx-ph EN STEP_34_SHOT_1) ==================== */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PHILOSOPHY_CARDS.map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.num}
                  className="rounded-[20px] bg-[#292626] border border-[#F5F1EB]/10 hover:border-[#ED8738]/60 p-6 sm:p-7 flex flex-col justify-between gap-10 min-h-[340px] transition-colors"
                >
                  <div className="flex items-start justify-between">
                    <span className="w-11 h-11 rounded-full bg-[#121010] border border-[#F5F1EB]/14 text-[#ED8738] inline-flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </span>
                    <span className="text-xs text-[#F5F1EB]/45 tabular">{card.num}</span>
                  </div>

                  <div className="space-y-3">
                    <h3 className="font-display font-medium text-xl text-[#F5F1EB] leading-snug">
                      {card.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#F5F1EB]/65 leading-relaxed">
                      {card.body}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};
