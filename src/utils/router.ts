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
  capabilities: { title: string; detail: string; formats: string }[];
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
    capabilities: [
      {
        title: 'Spots publicitarios y campañas digitales',
        detail:
          'Producción completa desde guion visual, styleframes y animatic hasta iluminación, composición y máster final listo para pauta en redes, YouTube o broadcast.',
        formats: 'ProRes 422 · MP4 H.264 · 16:9, 1:1 y 9:16'
      },
      {
        title: 'Animación de logotipos e intros de marca',
        detail:
          'Aperturas dinámicas en 2D y 3D que refuerzan el recuerdo de marca en canales corporativos, conferencias, comerciales y contenido digital.',
        formats: '60 FPS · Canal alfa transparente · Variantes cortas 3s/5s'
      },
      {
        title: 'Motion graphics explicativos y producto',
        detail:
          'Piezas enfocadas en traducir servicios complejos, aplicaciones o beneficios técnicos en secuencias visuales claras y persuasivas.',
        formats: 'Storyboards aprobados · Diseño de sonido · Subtítulos limpios'
      },
      {
        title: 'Empaquetado gráfico para eventos y streaming',
        detail:
          'Sistemas completos de pantallas, transiciones, lower-thirds y loops 3D consistentes con el manual visual de tu marca.',
        formats: 'Loops sin corte · Archivos listos para OBS / vMix / LED'
      }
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
    capabilities: [
      {
        title: 'Visualización publicitaria de producto',
        detail:
          'Renders fotorrealistas de empaques, hardware y productos físicos con control milimétrico de reflejos, etiquetas y materiales.',
        formats: 'PNG/EXR 4K · Fondo transparente · Múltiples ángulos'
      },
      {
        title: 'Escenarios, arquitectura e interiores 3D',
        detail:
          'Modelado detallado de espacios y sets virtuales iluminados con Cycles o Redshift para comerciales y presentaciones.',
        formats: 'Blender / Cinema 4D · Cámaras múltiples · Pases de luz'
      },
      {
        title: 'Hard-surface, maquinaria y props técnicos',
        detail:
          'Piezas mecánicas, vehículos y objetos complejos con UVs ordenadas, mapas normales y rugosidad listos para cine o tiempo real.',
        formats: 'GLB · FBX · OBJ · Mapas PBR 2K/4K'
      },
      {
        title: 'Lookdev de materiales y shaders a medida',
        detail:
          'Desarrollo de metales cepillados, cristales, telas y acabados industriales consistentes con las muestras reales del fabricante.',
        formats: 'Librería de materiales · Iluminación HDRI calibrada'
      }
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
    capabilities: [
      {
        title: 'Ilustración vectorial limpia y geométrica',
        detail:
          'Trazos exactos y escalables a cualquier formato, ideales para identidad visual, empaques, sitios web y gigantografías.',
        formats: 'SVG · PDF vectorial · AI · PNG alta resolución'
      },
      {
        title: 'Key art y piezas narrativas de campaña',
        detail:
          'Ilustraciones con composición dramática, iluminación estudiada y atmósfera diseñada para anuncios y lanzamientos.',
        formats: 'PSD por capas · 300 DPI · Perfiles RGB y CMYK'
      },
      {
        title: 'Diseño de personajes para marca y motion',
        detail:
          'Personajes expresivos y coherentes entregados en capas separadas listas para rigging en After Effects o modelado 3D.',
        formats: 'Vistas clave · Paleta cerrada · Capas nombradas'
      },
      {
        title: 'Sistemas gráficos y visuales editoriales',
        detail:
          'Sets de ilustraciones coherentes para sitios corporativos, presentaciones comerciales y artículos especializados.',
        formats: 'Guía de estilo · Exportación ligera WebP/SVG'
      },
      {
        title: 'Styleframes y dirección de arte de campaña',
        detail:
          'Cuadros clave terminados, color scripts y notas de lookdev que permiten aprobar la estética final antes de comprometer horas de render o rodaje.',
        formats: 'Tableros 4K · Guía de paleta · Notas de lookdev'
      }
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
    projectCategories: [],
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
    capabilities: [
      {
        title: 'Identidad visual y diseño de logotipo',
        detail:
          'Construcción de imagotipo con versiones principal, reducida y monocromática, área de resguardo y usos correctos sobre fondo claro, oscuro y fotografía.',
        formats: 'SVG · AI · PDF vectorial · PNG alta resolución'
      },
      {
        title: 'Sistema de marca y manual accionable',
        detail:
          'Paleta, jerarquía tipográfica, retícula, iconografía y tono visual documentados en un manual breve para que tu equipo aplique la marca sin ambigüedades.',
        formats: 'Brand book PDF · Tokens de color · Guía de uso'
      },
      {
        title: 'Aplicaciones, empaque y papelería',
        detail:
          'Etiquetas, empaques, presentaciones, piezas editoriales y material corporativo con pruebas de impresión y archivos listos para producción real.',
        formats: 'CMYK prensa · Mockups 3D · Dieline de empaque'
      },
      {
        title: 'Brand motion e identidad animada',
        detail:
          'Traducción de la identidad a movimiento: apertura de logotipo, transiciones y sistema gráfico 2D/3D consistente con el manual de marca.',
        formats: 'Logo animado 60 FPS · Canal alfa · Loops y bumpers'
      }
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
    capabilities: [
      {
        title: 'Composición arquitectónica y urbana',
        detail:
          'Encuadres limpios centrados en líneas estructurales, perspectiva y contraste tonal en locaciones reales.',
        formats: 'Alta resolución · Perfil de color calibrado'
      },
      {
        title: 'Captura de texturas y superficies reales',
        detail:
          'Registro de materiales orgánicos e industriales que alimentan bibliotecas PBR y referencias de dirección de arte.',
        formats: 'Galería curada · Uso editorial y visual'
      },
      {
        title: 'Dirección de luz natural y contraste',
        detail:
          'Control de sombras, reflejos y profundidad de campo aplicada a proyectos visuales, portadas y material editorial.',
        formats: 'Entregables web optimizados y print'
      },
      {
        title: 'Integración de fotografía con 3D',
        detail:
          'Captura de backplates y referencias lumínicas reales para integrar objetos tridimensionales en entornos fotográficos.',
        formats: 'Backplates RAW · Referencias de iluminación'
      }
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
  | { view: 'project'; id: string };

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
