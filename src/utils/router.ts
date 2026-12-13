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
  index: number;
  title: string;
  shortLabel: string;
  projectCategory?: ProjectCategory;
  eyebrow: string;
  headline: string;
  description: string;
  turnaround: string;
  deliverableSummary: string;
  tags: string[];
  odometerStats: { value: string; suffix?: string; label: string }[];
  capabilities: { title: string; detail: string; formats: string }[];
  approachCards: { title: string; body: string }[];
  deliveryStages: { step: string; title: string; items: string[] }[];
  strongFit: string[];
  notFit: string[];
  faqs: { q: string; a: string }[];
}

export const CATEGORY_DEFINITIONS: CategoryMeta[] = [
  {
    slug: 'animacion',
    index: 1,
    title: 'Animación 2D/3D y Spots',
    shortLabel: 'Animación',
    projectCategory: 'Animación',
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
    deliveryStages: [
      {
        step: '01',
        title: 'Brief y Styleframes',
        items: ['Alineación de objetivos y formato', 'Guion visual y referencias de ritmo', '2–3 styleframes cerrados para aprobación']
      },
      {
        step: '02',
        title: 'Animatic y Producción',
        items: ['Bloqueo de cámaras y duración exacta', 'Modelado 3D, shaders y animación 2D/3D', 'Dos rondas ordenadas de revisión por hito']
      },
      {
        step: '03',
        title: 'Composición y Masters',
        items: ['Iluminación final, etalonaje y SFX', 'Adaptaciones 16:9, 1:1 y 9:16', 'Entrega de masters 4K listos para publicar']
      }
    ],
    strongFit: [
      'Buscas un spot comercial, intro de marca o video de producto con acabado 3D y dirección unificada.',
      'Prefieres tratar directamente con el motion designer que ejecuta tu proyecto sin intermediarios.',
      'Necesitas entregas en múltiples formatos (horizontal, cuadrado y vertical) bajo plazos claros.',
      'Valoras aprobar styleframes y animatic antes del render final para tener control total.'
    ],
    notFit: [
      'Buscas plantillas genéricas prefabricadas sin dirección visual ni personalización real.',
      'Necesitas un video completo en menos de 24 horas sin fase de brief ni aprobaciones.',
      'Requieres grabación en locación física con cámara y equipo de rodaje presencial.'
    ],
    faqs: [
      {
        q: '¿Cuánto tarda producir un spot comercial de 15 a 45 segundos?',
        a: 'Dependiendo de la complejidad 3D y la cantidad de escenas, entre 1 y 3 semanas desde la aprobación del brief y los styleframes.'
      },
      {
        q: '¿Entregas versiones adaptadas para Reels, TikTok y YouTube?',
        a: 'Sí. Cada pieza puede exportarse en 16:9 (horizontal), 1:1 (feed) y 9:16 (vertical) ajustando encuadre y tipografía en cada formato.'
      },
      {
        q: '¿Incluye diseño de sonido y música?',
        a: 'Sí, puedo integrar efectos de sonido (SFX) y musicalización libre de derechos acorde al ritmo de la animación.'
      }
    ]
  },
  {
    slug: 'modelado-3d',
    index: 2,
    title: 'Modelado 3D y Visualización',
    shortLabel: 'Modelado 3D',
    projectCategory: 'Modelado 3D',
    eyebrow: 'DISCIPLINA 02 · 3D & RENDER PBR',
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
    deliveryStages: [
      {
        step: '01',
        title: 'Referencias y Bloqueo',
        items: ['Revisión de planos, fotos o CAD del producto', 'Bloqueo de proporciones exactas', 'Aprobación de clay renders y cámaras']
      },
      {
        step: '02',
        title: 'Texturizado PBR y Luz',
        items: ['Despliegue UV limpio sin distorsiones', 'Aplicación de etiquetas, relieve y shaders', 'Pruebas de iluminación de estudio']
      },
      {
        step: '03',
        title: 'Render Final y Activos',
        items: ['Renders 4K en PNG/EXR con canal alfa', 'Post-producción y ajuste tonal', 'Entrega de archivo 3D fuente si se solicita']
      }
    ],
    strongFit: [
      'Necesitas imágenes o videos 3D de un producto antes de fabricarlo o sin pagar un estudio fotográfico.',
      'Requieres modelos optimizados con texturas PBR que luego puedan animarse o usarse en web.',
      'Buscas exactitud en etiquetas, proporciones y acabados de marca.'
    ],
    notFit: [
      'Necesitas ingeniería CAD para fabricación CNC o impresión industrial certificada.',
      'Buscas escaneo 3D presencial con equipo LiDAR fuera de El Salvador.'
    ],
    faqs: [
      {
        q: '¿Necesito entregar planos CAD para modelar mi producto?',
        a: 'No es obligatorio. Con fotografías claras desde distintos ángulos, medidas aproximadas y el arte de la etiqueta puedo reconstruirlo con precisión.'
      },
      {
        q: '¿El mismo modelo sirve después para animación o visor web 3D?',
        a: 'Sí. Si lo defines desde el inicio, preparo la topología y los mapas PBR para usarlos en video 4K y también exportados en GLB interactivo.'
      }
    ]
  },
  {
    slug: 'ilustracion',
    index: 3,
    title: 'Ilustración Comercial y Vectorial',
    shortLabel: 'Ilustración',
    projectCategory: 'Ilustración',
    eyebrow: 'DISCIPLINA 03 · ILUSTRACIÓN',
    headline: 'Ilustración digital, vectorial y diseño de personajes para marcas',
    description:
      'Gráfica comercial de alto acabado técnico para campañas editoriales, identidad visual, empaques, portadas y personajes listos para saltar directamente a animación.',
    turnaround: '4–10 días',
    deliverableSummary: 'Vectorial · Alta resolución',
    tags: ['Vectorial', 'Key Art', 'Personajes', 'Editorial', 'Branding'],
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
    deliveryStages: [
      {
        step: '01',
        title: 'Boceto y Composición',
        items: ['Exploración de encuadre y narrativa', 'Definición de estilo y referencias', 'Aprobación del boceto base']
      },
      {
        step: '02',
        title: 'Color y Acabado',
        items: ['Trazado vectorial o pintura digital detallada', 'Iluminación, textura y ajuste cromático', 'Revisión de detalles finos']
      },
      {
        step: '03',
        title: 'Archivos Finales',
        items: ['Exportación vectorial y raster en alta', 'Versiones RGB web y CMYK prensa', 'Editables organizados por capas']
      }
    ],
    strongFit: [
      'Buscas ilustraciones originales con carácter propio en lugar de bancos de imágenes repetidos.',
      'Quieres piezas preparadas por capas para usarse en web, impresión y futuras animaciones.',
      'Necesitas un estilo consistente a través de toda una campaña.'
    ],
    notFit: [
      'Buscas paquetes masivos de cientos de íconos genéricos por volumen.',
      'Requieres ilustraciones técnicas científicas o médicas certificadas.'
    ],
    faqs: [
      {
        q: '¿Entregan los archivos editables y vectoriales?',
        a: 'Sí. Según el alcance acordado, entrego los archivos organizados por capas (PSD/AI/SVG) junto con versiones listas para web e impresión.'
      },
      {
        q: '¿Podemos animar después las ilustraciones creadas?',
        a: 'Por supuesto. Al diseñarlas con separación de planos y piezas desde el inicio, pasar de ilustración estática a motion graphics es directo.'
      }
    ]
  },
  {
    slug: 'arte-conceptual',
    index: 4,
    title: 'Arte Conceptual y Dirección Visual',
    shortLabel: 'Arte Conceptual',
    projectCategory: 'Arte Conceptual',
    eyebrow: 'DISCIPLINA 04 · CONCEPT ART & LOOKDEV',
    headline: 'Styleframes, atmósferas y dirección de arte antes de producir',
    description:
      'Desarrollo visual híbrido (3D + pintura digital) para definir mundos, iluminación, encuadre y tono estético de comerciales, campañas y proyectos audiovisuales antes de invertir horas de render.',
    turnaround: '5–10 días',
    deliverableSummary: 'Styleframes 4K · Lookdev',
    tags: ['Styleframes', 'Concept Art', 'Iluminación', 'Lookdev', 'Atmósfera'],
    odometerStats: [
      { value: '4', suffix: 'K', label: 'Tableros de presentación listos' },
      { value: '5–10', suffix: 'd', label: 'Entrega rápida de pre-producción' },
      { value: '3D', suffix: '+2D', label: 'Flujo híbrido Blender + Photoshop' }
    ],
    capabilities: [
      {
        title: 'Styleframes para pitches y comerciales',
        detail:
          'Cuadros clave terminados que permiten a agencias y clientes aprobar la estética final antes de arrancar animación o rodaje.',
        formats: 'Tableros 4K · Guías de color · Secuencia narrativa'
      },
      {
        title: 'Concepto de escenarios y entornos',
        detail:
          'Construcción de mundos, arquitectura futurista o atmósferas cinematográficas combinando bloqueos 3D con pintura digital.',
        formats: 'Híbrido Blender + Photoshop · Referencias de cámara'
      },
      {
        title: 'Color scripts e iluminación dramática',
        detail:
          'Estudios de temperatura, contraste y foco visual que garantizan cohesión cinematográfica en toda la campaña.',
        formats: 'Color keys · Paletas cerradas · Notas de lookdev'
      },
      {
        title: 'Diseño visual de props y personajes',
        detail:
          'Exploración de formas, materiales y proporciones lista para pasar sin ambigüedades al equipo de modelado 3D.',
        formats: 'Hojas de concepto · Callouts de material'
      }
    ],
    approachCards: [
      {
        title: 'Bloqueo 3D para perspectiva real',
        body: 'Base tridimensional en Blender que asegura escala, lentes de cámara e iluminación físicamente coherentes desde el primer boceto.'
      },
      {
        title: 'Decisiones rápidas para dirección',
        body: 'Permite alinear a creativos, productores y clientes sobre el acabado exacto antes de comprometer presupuesto de render.'
      },
      {
        title: 'Puente directo hacia la producción final',
        body: 'Los mismos archivos base de cámara y luz pueden reutilizarse al pasar a animación 3D completa.'
      }
    ],
    deliveryStages: [
      {
        step: '01',
        title: 'Moodboard y Bloqueo',
        items: ['Referencias de luz y tono narrativo', 'Bloqueo rápido de composición en 3D', 'Selección de encuadres ganadores']
      },
      {
        step: '02',
        title: 'Paint-Over y Atmósfera',
        items: ['Iluminación, color, niebla y texturas', 'Refinamiento de foco y contraste', 'Ajustes de dirección de arte']
      },
      {
        step: '03',
        title: 'Tablero de Dirección',
        items: ['Styleframes finales en 4K', 'Guía de paleta e iluminación', 'Archivos listos para pitch o producción']
      }
    ],
    strongFit: [
      'Eres una agencia preparando un pitch visual ganador que necesita styleframes de nivel cinematográfico.',
      'Quieres definir el look exacto de una pieza 3D o videojuego antes de entrar en producción.',
      'Buscas dirección visual sólida en luz, color y composición.'
    ],
    notFit: [
      'Necesitas arte final de impresión sin etapa de exploración visual.',
      'Buscas simples collages rápidos sin diseño original de iluminación ni composición.'
    ],
    faqs: [
      {
        q: '¿Sirven los styleframes para ganar un pitch de agencia?',
        a: 'Sí. Están pensados justamente para presentar la estética terminada con máxima claridad y ayudar al cliente a visualizar el comercial antes de producirlo.'
      },
      {
        q: '¿Puedes continuar luego con la animación 3D del mismo proyecto?',
        a: 'Sí. Al trabajar con bloqueos en Blender desde el arte conceptual, la transición a animación final es inmediata.'
      }
    ]
  },
  {
    slug: 'fotografia',
    index: 5,
    title: 'Fotografía y Dirección de Luz',
    shortLabel: 'Fotografía',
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
    deliveryStages: [
      {
        step: '01',
        title: 'Plan de Encuadre',
        items: ['Definición de sujetos y luz natural', 'Selección óptica y locación', 'Lista de tomas clave']
      },
      {
        step: '02',
        title: 'Captura y Selección',
        items: ['Sesión controlada por luz y perspectiva', 'Curaduría estricta de las mejores tomas', 'Control técnico de nitidez']
      },
      {
        step: '03',
        title: 'Revelado y Entrega',
        items: ['Revelado RAW y corrección de lente', 'Versiones de alta resolución y web', 'Entrega lista para publicación']
      }
    ],
    strongFit: [
      'Buscas fotografía editorial, arquitectónica o de detalle con mirada de director de arte.',
      'Necesitas backplates fotográficos pensados para integrarse con modelos o gráficos 3D.'
    ],
    notFit: [
      'Buscas cobertura social masiva de eventos (bodas o fiestas) con entrega inmediata sin curaduría.'
    ],
    faqs: [
      {
        q: '¿Todas las fotografías del archivo son originales?',
        a: 'Sí, cada fotografía en la galería es registro propio tomado y revelado directamente por José Luis Vásquez.'
      }
    ]
  },
  {
    slug: 'modelos-3d',
    index: 6,
    title: 'Modelos 3D Interactivos (WebGL)',
    shortLabel: 'Modelos 3D',
    eyebrow: 'DISCIPLINA 06 · REAL TIME WEBGL',
    headline: 'Visor interactivo 3D y activos GLB PBR en tiempo real',
    description:
      'Modelos tridimensionales optimizados en formato glTF/GLB con materiales metálicos, mapas normales y rugosidad PBR para rotar 360°, cambiar iluminación y explorar directamente en el navegador.',
    turnaround: '1–2 semanas',
    deliverableSummary: 'GLB optimizado · Web PBR',
    tags: ['GLB / glTF', 'Three.js', 'WebGL', 'PBR Real-Time', '360°'],
    odometerStats: [
      { value: '03', suffix: '', label: 'Modelos GLB interactivos activos' },
      { value: '360', suffix: '°', label: 'Inspección libre en navegador' },
      { value: '60', suffix: 'fps', label: 'Carga bajo demanda sin frenar la web' }
    ],
    capabilities: [
      {
        title: 'Optimización de geometría para WebGL',
        detail:
          'Balance riguroso entre silueta detallada y peso de descarga para que el activo cargue rápido en escritorio y celular.',
        formats: 'glTF 2.0 / GLB · Compresión de texturas y mallas'
      },
      {
        title: 'Texturizado PBR calibrado en tiempo real',
        detail:
          'Mapas Metallic, Roughness, Normal y Ambient Occlusion preparados para responder con realismo bajo cualquier luz HDRI.',
        formats: 'Flujo PBR estándar · Texturas 2K optimizadas'
      },
      {
        title: 'Showrooms y catálogos interactivos',
        detail:
          'Activos listos para integrarse en sitios corporativos, configuradores de producto o presentaciones comerciales 360°.',
        formats: 'Three.js / React Three Fiber / Model-Viewer'
      },
      {
        title: 'Pruebas de iluminación y captura HD',
        detail:
          'Verificación de reflejos bajo distintos entornos (estudio, industrial, ciudad, exterior) y exportación de capturas PNG.',
        formats: 'Entornos HDRI · Captura instantánea integrada'
      }
    ],
    approachCards: [
      {
        title: 'Carga perezosa sin penalizar tu web',
        body: 'El motor WebGL se carga únicamente cuando el usuario entra al visor interactivo, manteniendo la portada principal en menos de medio segundo.'
      },
      {
        title: 'Compresión agresiva sin perder detalle',
        body: 'Transferimos el detalle fino a mapas normales y optimizamos texturas para reducir decenas de megabytes a archivos ágiles.'
      },
      {
        title: 'Compatible con escritorio y móvil',
        body: 'Controles táctiles fluidos para rotar y acercar sin bloquear el desplazamiento natural de la página.'
      }
    ],
    deliveryStages: [
      {
        step: '01',
        title: 'Modelado y Retopología',
        items: ['Construcción de alta + baja poligonización', 'UV packing eficiente para texturas', 'Verificación de escala y pivotes']
      },
      {
        step: '02',
        title: 'Baking y Shaders PBR',
        items: ['Horneado de mapas Normal y AO', 'Ajuste Metallic/Roughness en visor real', 'Compresión óptima de texturas']
      },
      {
        step: '03',
        title: 'Exportación GLB y QA',
        items: ['Exportación glTF 2.0 / GLB limpio', 'Pruebas en Chrome, Safari y móvil', 'Entrega lista para incrustar en tu web']
      }
    ],
    strongFit: [
      'Quieres que tus clientes roten e inspeccionen tu producto 360° directamente en tu sitio web.',
      'Necesitas convertir un modelo pesado de render en un GLB ligero para web o realidad aumentada.'
    ],
    notFit: [
      'Buscas un videojuego multijugador completo en Unreal/Unity más allá de activos y visualización 3D.'
    ],
    faqs: [
      {
        q: '¿Por qué los modelos 3D cargan tan rápido sin frenar el resto del sitio?',
        a: 'El motor WebGL/Three.js está aislado y se descarga únicamente al abrir esta sección, mientras cada archivo GLB se comprime para equilibrar nitidez y velocidad.'
      }
    ]
  }
];

export interface IndustryMeta {
  id: string;
  index: number;
  title: string;
  tags: string[];
  description: string;
  targetCategory: CategorySlug;
}

export const INDUSTRY_DEFINITIONS: IndustryMeta[] = [
  {
    id: 'marcas-consumo',
    index: 1,
    title: 'Marcas y Consumo Masivo',
    tags: ['Spots TV', 'Empaques 3D', 'Campañas', 'Social 9:16'],
    description:
      'Visualización publicitaria de producto, lanzamientos y spots comerciales que elevan la presencia de marca en pauta digital y televisión.',
    targetCategory: 'animacion'
  },
  {
    id: 'agencias-publicidad',
    index: 2,
    title: 'Agencias Creativas y Productoras',
    tags: ['Partner 3D', 'Styleframes', 'Pitches', 'Motion'],
    description:
      'Ejecución directa de motion graphics, lookdev y piezas 3D para equipos creativos que necesitan velocidad, criterio senior y entregas listas para cliente.',
    targetCategory: 'arte-conceptual'
  },
  {
    id: 'tecnologia-saas',
    index: 3,
    title: 'Tecnología, Software y SaaS',
    tags: ['Explicativos', 'UI Motion', 'Intros', 'Producto'],
    description:
      'Videos de lanzamiento y motion graphics claros que traducen plataformas técnicas y flujos digitales en mensajes directos para equipos B2B.',
    targetCategory: 'animacion'
  },
  {
    id: 'gaming-streaming',
    index: 4,
    title: 'Gaming, Esports y Creadores',
    tags: ['Intros 3D', 'Personajes', 'Identidad', 'Loops'],
    description:
      'Aperturas 3D de alto impacto, ilustración de personajes y sistemas gráficos animados para canales, estudios y marcas de entretenimiento.',
    targetCategory: 'ilustracion'
  },
  {
    id: 'arquitectura-industria',
    index: 5,
    title: 'Arquitectura, Producto e Industria',
    tags: ['Renders 4K', 'Hard-Surface', 'PBR', 'WebGL'],
    description:
      'Modelado técnico, interiores tridimensionales y visores GLB 360° para presentar productos físicos y espacios antes de construirlos.',
    targetCategory: 'modelado-3d'
  },
  {
    id: 'comercio-digital',
    index: 6,
    title: 'Comercio Electrónico y Catálogos 3D',
    tags: ['GLB 360°', 'Renders Fondo Alfa', 'Lookdev'],
    description:
      'Activos tridimensionales interactivos y renders de estudio consistentes que muestran cada detalle de material y forma en escritorio y móvil.',
    targetCategory: 'modelos-3d'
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
