import { useEffect, useState, useCallback } from 'react';
import { ProjectCategory } from '../types';

export type CategorySlug =
  | 'animacion'
  | 'modelado-3d'
  | 'ilustracion'
  | 'arte-conceptual'
  | 'fotografia'
  | 'modelos-3d';

export interface CategoryMeta {
  slug: CategorySlug;
  title: string;
  shortLabel: string;
  projectCategory?: ProjectCategory;
  eyebrow: string;
  headline: string;
  description: string;
  turnaround: string;
  deliverableSummary: string;
  capabilities: { title: string; detail: string; formats: string }[];
}

export const CATEGORY_DEFINITIONS: CategoryMeta[] = [
  {
    slug: 'animacion',
    title: 'Animación y Motion Graphics',
    shortLabel: 'Animación',
    projectCategory: 'Animación',
    eyebrow: 'DISCIPLINA 01 · MOTION & SPOTS',
    headline: 'Spots comerciales, intros y animación 2D/3D para marcas.',
    description:
      'Producción completa de piezas animadas para pauta digital, televisión, aperturas de marca y presentaciones corporativas con ritmo cinematográfico.',
    turnaround: '1–3 semanas',
    deliverableSummary: 'Masters 4K · 16:9 / 9:16',
    capabilities: [
      {
        title: 'Spots publicitarios y campañas',
        detail:
          'Desarrollo desde storyboard y animatic hasta composición final para lanzamientos de producto, pauta en redes y televisión.',
        formats: 'ProRes 422 · MP4 H.264 · 16:9, 1:1 y 9:16'
      },
      {
        title: 'Animación de logotipos e intros',
        detail:
          'Aperturas de identidad en 2D y 3D pensadas para canales de YouTube, comerciales, conferencias y video corporativo.',
        formats: '60 FPS · Canal alfa transparente · Variantes cortas'
      },
      {
        title: 'Animación de personajes y explicación',
        detail:
          'Narrativa visual clara con personajes 2D/3D y gráficos en movimiento para comunicar servicios complejos en pocos segundos.',
        formats: 'Guion visual · Rigging · Entregables multiformato'
      }
    ]
  },
  {
    slug: 'modelado-3d',
    title: 'Modelado 3D y Visualización',
    shortLabel: 'Modelado 3D',
    projectCategory: 'Modelado 3D',
    eyebrow: 'DISCIPLINA 02 · 3D & RENDER',
    headline: 'Modelado de producto, arquitectura y props con precisión PBR.',
    description:
      'Construcción de activos tridimensionales con topología limpia, texturas PBR e iluminación de estudio listos para comerciales o visualización publicitaria.',
    turnaround: '1–2 semanas',
    deliverableSummary: 'Renders 4K · Texturas PBR',
    capabilities: [
      {
        title: 'Visualización publicitaria de producto',
        detail:
          'Renders fotorrealistas de empaques, objetos comerciales y detalles técnicos con control absoluto de reflejos y materiales.',
        formats: 'PNG/EXR 4K · Variaciones de iluminación · Fondo transparente'
      },
      {
        title: 'Entornos, arquitectura e interiores 3D',
        detail:
          'Modelado detallado de espacios y escenarios tridimensionales para comerciales, recorridos y piezas de marca.',
        formats: 'Blender / Cinema 4D · Cámaras múltiples · Composición'
      },
      {
        title: 'Props hard-surface y assets técnicos',
        detail:
          'Objetos detallados con mapas de rugosidad, normal y metálico optimizados tanto para cine como para motores en tiempo real.',
        formats: 'GLB · FBX · Mapas PBR 4K'
      }
    ]
  },
  {
    slug: 'ilustracion',
    title: 'Ilustración Digital y Vectorial',
    shortLabel: 'Ilustración',
    projectCategory: 'Ilustración',
    eyebrow: 'DISCIPLINA 03 · ILUSTRACIÓN',
    headline: 'Ilustración comercial, personajes y gráfica vectorial de marca.',
    description:
      'Piezas ilustradas de alto acabado técnico para campañas editoriales, identidad visual, key arts y desarrollo previo a animación.',
    turnaround: '4–10 días',
    deliverableSummary: 'Vectorial · Alta resolución',
    capabilities: [
      {
        title: 'Ilustración vectorial limpia',
        detail:
          'Construcción geométrica y vectorial escalable sin pérdida para empaques, campañas digitales, branding y gran formato.',
        formats: 'SVG · PDF vectorial · PNG alta resolución'
      },
      {
        title: 'Ilustración narrativa y key art',
        detail:
          'Composición, luz y color diseñados para portadas, piezas de campaña y material promocional con identidad propia.',
        formats: 'PSD organizado por capas · 300 DPI · RGB/CMYK'
      },
      {
        title: 'Diseño de personajes para campaña',
        detail:
          'Creación de personajes expresivos listos para adaptarse a piezas estáticas o pasar directamente a rigging y animación.',
        formats: 'Hojas de personaje · Poses clave · Paleta cerrada'
      }
    ]
  },
  {
    slug: 'arte-conceptual',
    title: 'Arte Conceptual y Dirección Visual',
    shortLabel: 'Arte Conceptual',
    projectCategory: 'Arte Conceptual',
    eyebrow: 'DISCIPLINA 04 · CONCEPT ART',
    headline: 'Styleframes, atmósferas y dirección de arte antes de producir.',
    description:
      'Exploración visual de mundos, iluminación y narrativa que define el aspecto exacto de una pieza 3D o comercial antes de invertir horas de render.',
    turnaround: '5–10 días',
    deliverableSummary: 'Styleframes · Lookdev',
    capabilities: [
      {
        title: 'Styleframes para comerciales',
        detail:
          'Cuadros clave terminados que permiten a marcas y agencias aprobar estética, paleta e iluminación antes de animar.',
        formats: 'Tableros de presentación 4K · Guías de color'
      },
      {
        title: 'Concepto de escenarios y objetos',
        detail:
          'Diseño de ambientes, iluminación dramática y props híbridos combinando pintura digital con bloqueos en Blender 3D.',
        formats: 'Híbrido 3D + Paint-over · Referencias de producción'
      },
      {
        title: 'Dirección de iluminación y atmósfera',
        detail:
          'Estudios de contraste, temperatura y composición para dar cohesión cinematográfica a toda la campaña.',
        formats: 'Lookdev · Color keys · Guía de cámara'
      }
    ]
  },
  {
    slug: 'fotografia',
    title: 'Fotografía y Dirección de Luz',
    shortLabel: 'Fotografía',
    eyebrow: 'DISCIPLINA 05 · FOTOGRAFÍA',
    headline: 'Estudios de luz natural, arquitectura y textura visual.',
    description:
      'Registro fotográfico propio enfocado en composición, contraste y comportamiento real de la luz, base directa de mis renders e iluminación 3D.',
    turnaround: 'Según sesión',
    deliverableSummary: 'RAW revelado · Alta resolución',
    capabilities: [
      {
        title: 'Composición arquitectónica y urbana',
        detail:
          'Encuadres limpios con atención a líneas estructurales, perspectiva y contraste tonal en locaciones reales.',
        formats: 'Alta resolución · Perfil de color calibrado'
      },
      {
        title: 'Texturas y referencias orgánicas',
        detail:
          'Captura de materiales reales, superficies y luz natural que nutren shaders PBR y dirección de arte.',
        formats: 'Galería curada · Uso editorial y visual'
      },
      {
        title: 'Iluminación y detalle de producto',
        detail:
          'Manejo controlado de sombras, reflejos y profundidad de campo para piezas editoriales y comerciales.',
        formats: 'Entregables web y print'
      }
    ]
  },
  {
    slug: 'modelos-3d',
    title: 'Modelos 3D Interactivos PBR',
    shortLabel: 'Modelos 3D',
    eyebrow: 'DISCIPLINA 06 · REAL TIME WEBGL',
    headline: 'Inspección tridimensional en tiempo real en el navegador.',
    description:
      'Activos GLB optimizados con materiales metálicos, mapas normales y rugosidad PBR para rotar 360° e inspeccionar bajo distintas condiciones de luz.',
    turnaround: '1–2 semanas',
    deliverableSummary: 'GLB optimizado · Web PBR',
    capabilities: [
      {
        title: 'Optimización de mallas para web',
        detail:
          'Balance exacto entre detalle visual y peso de descarga para que el modelo cargue fluido en escritorio y móvil.',
        formats: 'glTF 2.0 / GLB · Texturas comprimidas'
      },
      {
        title: 'Materiales PBR realistas',
        detail:
          'Configuración física de metalicidad, rugosidad, emisión y mapas de relieve consistentes bajo cualquier entorno HDRI.',
        formats: 'Metallic-Roughness workflow · Calibración lineal'
      },
      {
        title: 'Integración en sitios y catálogos',
        detail:
          'Activos listos para visores 3D interactivos de producto, showrooms digitales y presentaciones técnicas.',
        formats: 'WebGL / Three.js · Captura HD integrada'
      }
    ]
  }
];

export const getCategorySlugFromName = (category: string): CategorySlug => {
  switch (category) {
    case 'Animación':
      return 'animacion';
    case 'Modelado 3D':
      return 'modelado-3d';
    case 'Ilustración':
      return 'ilustracion';
    case 'Arte Conceptual':
      return 'arte-conceptual';
    case 'Fotografía':
      return 'fotografia';
    case 'Modelos 3D':
      return 'modelos-3d';
    default:
      return 'animacion';
  }
};

export const getCategoryMeta = (slug: string): CategoryMeta | undefined =>
  CATEGORY_DEFINITIONS.find((c) => c.slug === slug);

export type RouteState =
  | { view: 'home' }
  | { view: 'works' }
  | { view: 'category'; slug: CategorySlug }
  | { view: 'project'; id: string };

export const parsePathname = (pathname: string): RouteState => {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean === '/' || clean === '/admin') {
    return { view: 'home' };
  }
  if (clean === '/trabajos' || clean === '/proyectos') {
    return { view: 'works' };
  }
  const catMatch = clean.match(/^\/categoria\/([a-z0-9-]+)$/i);
  if (catMatch) {
    const slug = catMatch[1].toLowerCase() as CategorySlug;
    if (getCategoryMeta(slug)) {
      return { view: 'category', slug };
    }
  }
  const projMatch = clean.match(/^\/proyecto\/([^/]+)$/i);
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
    }, 60);
  } else {
    window.scrollTo({ top: 0, behavior: 'smooth' });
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
