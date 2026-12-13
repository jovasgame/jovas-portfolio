import { useEffect, useState, useCallback } from 'react';
import { ProjectCategory } from '../types';

export type CategorySlug =
  | 'animacion'
  | 'ilustracion'
  | 'marcas-branding'
  | 'modelado-3d'
  | 'fotografia';

export interface CategoryMeta {
  slug: CategorySlug;
  index: number;
  title: string;
  shortLabel: string;
  projectCategories: ProjectCategory[];
  eyebrow: string;
  headline: string;
  description: string;
  turnaround: string;
  deliverableSummary: string;
  tags: string[];
  odometerStats: { value: string; suffix?: string; label: string }[];
  approachCards: { title: string; body: string }[];
}

const CATEGORY_DATA: CategoryMeta[] = [
  {
    slug: 'animacion',
    index: 1,
    title: 'Animación 2D/3D y Spots',
    shortLabel: 'Animación',
    projectCategories: ['Animación'],
    eyebrow: 'DISCIPLINA 01 · MOTION & SPOTS',
    headline: 'Estudio de animación 2D/3D y spots comerciales para marcas',
    description:
      'Producción integral de spots publicitarios, intros de identidad, motion graphics y piezas en 3D para pauta digital, televisión y presentaciones corporativas con trato directo de principio a fin.',
    turnaround: '1–3 semanas',
    deliverableSummary: 'Masters 4K · 16:9 / 9:16',
    tags: ['Spots', 'Motion Graphics', 'Intros', 'Logos 3D', '4K 60fps'],
    odometerStats: [
      { value: '16', suffix: '+', label: 'Piezas de animación publicadas' },
      { value: '10', suffix: '+', label: 'Años en Motion Graphics y 3D' },
      { value: '60', suffix: 'fps', label: 'Fluidez máster de entrega' }
    ],
    approachCards: [
      {
        title: 'Styleframes antes de animar',
        body: 'Definimos encuadre, color e iluminación con cuadros clave aprobados antes de entrar a producción pesada, evitando retrabajos.'
      },
      {
        title: 'Animatic real en la primera semana',
        body: 'Validas ritmo, tiempos y cortes en movimiento desde los primeros días antes de cerrar el render definitivo.'
      },
      {
        title: 'Un solo pipeline de diseño y render',
        body: 'Quien diseña los gráficos es quien modela, ilumina y compone en Blender y After Effects: lo que apruebas es exactamente lo que sale.'
      }
    ],
  },
  {
    slug: 'modelado-3d',
    index: 4,
    title: 'Modelado 3D y Visualización',
    shortLabel: 'Modelado 3D',
    projectCategories: ['Modelado 3D'],
    eyebrow: 'DISCIPLINA 04 · 3D & RENDER PBR',
    headline: 'Modelado 3D de producto, arquitectura y activos PBR de precisión',
    description:
      'Construcción de geometría limpia, texturizado PBR físicamente preciso e iluminación de estudio para campañas publicitarias, empaques, visualizaciones técnicas y escenas comerciales.',
    turnaround: '1–2 semanas',
    deliverableSummary: 'Renders 4K · Texturas PBR',
    tags: ['Producto 3D', 'PBR', 'Blender', 'Renders 4K', 'Hard-Surface'],
    odometerStats: [
      { value: '04', suffix: '+', label: 'Series de modelado 3D destacadas' },
      { value: '4', suffix: 'K', label: 'Mapas PBR y renders de estudio' },
      { value: '100', suffix: '%', label: 'Topología limpia lista para animar' }
    ],
    approachCards: [
      {
        title: 'Geometría lista para producción',
        body: 'Cada malla se construye con quads limpios y escala real, preparada tanto para primeros planos 4K como para animación posterior.'
      },
      {
        title: 'Fidelidad física de materiales',
        body: 'Trabajamos con flujo Metallic-Roughness PBR para que vidrio, metal, plástico o empaque reaccionen de forma creíble a la luz.'
      },
      {
        title: 'Aprobación en clay render antes de texturizar',
        body: 'Primero validas proporciones y ángulos en malla gris limpia, asegurando exactitud antes de aplicar texturas y render final.'
      }
    ],
  },
  {
    slug: 'ilustracion',
    index: 2,
    title: 'Ilustración Conceptual y Vectorial',
    shortLabel: 'Ilustración Conceptual',
    projectCategories: ['Ilustración', 'Arte Conceptual'],
    eyebrow: 'DISCIPLINA 02 · ILUSTRACIÓN CONCEPTUAL',
    headline: 'Ilustración conceptual, arte de campaña y diseño de personajes para marcas',
    description:
      'Ilustración y arte conceptual de alto acabado técnico: styleframes, key art, personajes y sistemas gráficos que definen el universo visual de una campaña antes de producirla.',
    turnaround: '4–10 días',
    deliverableSummary: 'Vectorial · Styleframes 4K',
    tags: ['Ilustración', 'Concept Art', 'Styleframes', 'Personajes', 'Key Art'],
    odometerStats: [
      { value: '04', suffix: '+', label: 'Series de ilustración destacadas' },
      { value: '300', suffix: 'dpi', label: 'Calidad lista para impresión y web' },
      { value: '100', suffix: '%', label: 'Capas separadas para animación' }
    ],
    approachCards: [
      {
        title: 'Boceto compositivo primero',
        body: 'Validamos composición, jerarquía visual y siluetas en boceto antes de pasar a línea limpia, color y texturas.'
      },
      {
        title: 'Pensada para escalar a movimiento',
        body: 'Separamos planos, extremidades y fondos desde el origen para que cualquier ilustración pueda animarse después sin rehacerla.'
      },
      {
        title: 'Coherencia estricta con tu identidad',
        body: 'Respetamos tu paleta, tono de marca y aplicaciones reales tanto en pantallas como en material impreso.'
      }
    ],
  },
  {
    slug: 'marcas-branding',
    index: 3,
    title: 'Marcas & Branding',
    shortLabel: 'Marcas & Branding',
    projectCategories: ['Marcas & Branding'],
    eyebrow: 'DISCIPLINA 03 · BRANDING & IDENTIDAD',
    headline: 'Identidad de marca, sistema visual y branding aplicado',
    description:
      'Construcción y sistematización de identidad: imagotipo, paleta, tipografía, aplicaciones y un manual accionable para que tu marca se vea consistente en web, empaque, redes y campañas.',
    turnaround: '2–4 semanas',
    deliverableSummary: 'Manual de marca · Kit aplicado',
    tags: ['Identidad', 'Logotipo', 'Packaging', 'Sistema Visual', 'Brand Motion'],
    odometerStats: [
      { value: '05', suffix: '', label: 'Disciplinas integradas bajo una sola dirección' },
      { value: '100', suffix: '%', label: 'Archivos fuente editables y manual entregados' },
      { value: '4', suffix: 'K', label: 'Tableros de presentación listos' }
    ],
    approachCards: [
      {
        title: 'Diagnóstico antes de diseñar',
        body: 'Revisamos posicionamiento, competencia y usos reales para que la identidad resuelva un problema comercial y no solo una preferencia estética.'
      },
      {
        title: 'Un sistema, no una sola pieza',
        body: 'Cada decisión se entrega como regla aplicable: color, tipografía y proporciones que funcionan igual en web, impresión, empaque y 3D.'
      },
      {
        title: 'La marca probada en movimiento',
        body: 'Validamos la identidad en su versión animada y en pantalla real antes de cerrar el manual, evitando logotipos que se rompen al animarse.'
      }
    ],
  },
  {
    slug: 'fotografia',
    index: 5,
    title: 'Fotografía y Dirección de Luz',
    shortLabel: 'Fotografía',
    projectCategories: [],
    eyebrow: 'DISCIPLINA 05 · FOTOGRAFÍA',
    headline: 'Estudios de luz natural, arquitectura y textura visual',
    description:
      'Registro fotográfico propio enfocado en encuadre geométrico, contraste y comportamiento real de la luz: el fundamento visual que nutre mis renders, shaders e iluminación 3D.',
    turnaround: 'Según sesión',
    deliverableSummary: 'RAW revelado · Alta resolución',
    tags: ['Arquitectura', 'Luz natural', 'Composición', 'Texturas', 'Editorial'],
    odometerStats: [
      { value: '07', suffix: '', label: 'Piezas fotográficas en archivo' },
      { value: 'RAW', suffix: '', label: 'Revelado tonal calibrado' },
      { value: '10', suffix: '+', label: 'Años estudiando óptica y luz' }
    ],
    approachCards: [
      {
        title: 'El ojo fotográfico detrás del 3D',
        body: 'Comprender lentes, exposición y luz real permite crear renders 3D que no parecen sintéticos sino filmados.'
      },
      {
        title: 'Composición sobria y sin ruido',
        body: 'Cada encuadre busca geometría clara, equilibrio tonal y lectura inmediata del sujeto principal.'
      },
      {
        title: 'Revelado consistente y natural',
        body: 'Tratamiento de color limpio sin filtros artificiales agresivos, preservando detalle en luces y sombras.'
      }
    ],
  }
];

/**
 * El orden de lectura de las disciplinas se define por `index`
 * (01 Animación 2D-3D · 02 Ilustración Conceptual · 03 Marcas & Branding · 04 Modelado 3D · 05 Fotografía).
 */
export const CATEGORY_DEFINITIONS: CategoryMeta[] = [...CATEGORY_DATA].sort(
  (a, b) => a.index - b.index
);

export const getCategorySlugFromName = (category: string): CategorySlug => {
  switch (category) {
    case 'Animación':
      return 'animacion';
    case 'Modelado 3D':
      return 'modelado-3d';
    case 'Ilustración':
    case 'Arte Conceptual':
      return 'ilustracion';
    case 'Marcas & Branding':
      return 'marcas-branding';
    case 'Fotografía':
      return 'fotografia';
    default:
      return 'animacion';
  }
};

export const getCategoryMeta = (slug: string): CategoryMeta | undefined =>
  CATEGORY_DEFINITIONS.find((c) => c.slug === slug);

/** Una disciplina puede agrupar más de una categoría de obra (ej. Ilustración + Arte Conceptual). */
export const projectMatchesCategory = (
  meta: CategoryMeta | undefined,
  category: ProjectCategory
): boolean => Boolean(meta?.projectCategories.includes(category));

export type RouteState =
  | { view: 'home' }
  | { view: 'works' }
  | { view: 'category'; slug: CategorySlug }
  | { view: 'project'; id: string }
  | { view: 'client-project'; id: string };

export const parsePathname = (pathname: string): RouteState => {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean === '/' || clean === '/admin') {
    return { view: 'home' };
  }
  if (clean === '/trabajos' || clean === '/proyectos' || clean === '/projects') {
    return { view: 'works' };
  }
  const catMatch = clean.match(/^\/(?:categoria|servicios|services)\/([a-z0-9-]+)$/i);
  if (catMatch) {
    const slug = catMatch[1].toLowerCase() as CategorySlug;
    if (getCategoryMeta(slug)) {
      return { view: 'category', slug };
    }
  }
  const clientProjectMatch = clean.match(/^\/(?:proyecto-3d|archivo)\/([^/]+)$/i);
  if (clientProjectMatch) {
    return { view: 'client-project', id: decodeURIComponent(clientProjectMatch[1]) };
  }
  const projMatch = clean.match(/^\/(?:proyecto|projects)\/([^/]+)$/i);
  if (projMatch) {
    return { view: 'project', id: decodeURIComponent(projMatch[1]) };
  }
  return { view: 'home' };
};

export const navigateTo = (path: string, hash?: string) => {
  if (typeof window === 'undefined') return;
  const targetUrl = hash ? `${path}#${hash}` : path;
  if (window.location.pathname !== path) {
    window.history.pushState({}, '', targetUrl);
    window.dispatchEvent(new PopStateEvent('popstate'));
  }

  if (hash) {
    setTimeout(() => {
      const el = document.getElementById(hash);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 80);
  } else {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
  }
};

export const useRouter = () => {
  const [route, setRoute] = useState<RouteState>(() =>
    typeof window !== 'undefined' ? parsePathname(window.location.pathname) : { view: 'home' }
  );

  useEffect(() => {
    const sync = () => {
      setRoute(parsePathname(window.location.pathname));
    };
    window.addEventListener('popstate', sync);
    return () => window.removeEventListener('popstate', sync);
  }, []);

  const go = useCallback((path: string, hash?: string) => {
    navigateTo(path, hash);
  }, []);

  return { route, navigate: go };
};
