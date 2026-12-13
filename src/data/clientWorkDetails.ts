import type { CategorySlug } from '../utils/router';

/**
 * Textos editoriales del archivo real por cliente.
 * `SECTION_INTROS` describe cada disciplina; `CLIENT_WORK_DETAILS` afina por proyecto.
 */
export const SECTION_INTROS: Record<CategorySlug, string> = {
  animacion:
    'Animación 2D y 3D para marcas y agencias: spots, intros de identidad y piezas de pauta. Cada proyecto se construye desde styleframes y animatic hasta el máster 4K.',
  ilustracion:
    'Ilustración conceptual y vectorial para campañas, editorial y personajes: trazos limpios, paletas cerradas y archivos organizados por capas listos para animar.',
  'marcas-branding':
    'Identidad y sistemas de marca: logotipo, aplicaciones, empaque y brand motion coherentes en web, impresión y pantalla.',
  'modelado-3d':
    'Modelado 3D de producto, arquitectura y personajes: geometría limpia con escala real, UVs ordenadas y materiales PBR calibrados con luz de estudio.',
  fotografia:
    'Registro fotográfico propio: composición geométrica, contraste y comportamiento real de la luz como base para renders, shaders y dirección de arte.'
};

export interface ClientWorkDetail {
  /** Párrafo de presentación del proyecto */
  intro?: string;
  /** Descripción profesional por índice de imagen (base 1) */
  images?: Record<number, string>;
}

export const CLIENT_WORK_DETAILS: Record<string, ClientWorkDetail> = {
  /* ---------------- Modelado 3D ---------------- */
  'modelado-3d-arma': {
    intro:
      'Modelado hard-surface de un fusil de precisión: silueta técnica, piezas ensambladas con tolerancias creíbles y materiales metálicos con rugosidad variable para que el arma se lea incluso a contraluz. El lookdev se resolvió con HDRI de estudio y acentos de luz que separan el cuerpo del cañón.'
  },
  'modelado-3d-casa': {
    intro:
      'Visualización arquitectónica de una vivienda de dos niveles: volúmenes limpios, carpintería de aluminio y cubierta de teja a la vista. La luz natural de tarde entra por los ventanales y delinea el jardín, mientras los materiales PBR —estuco, madera y hormigón— mantienen su escala real.'
  },
  'modelado-3d-cuarto': {
    intro:
      'Interior de dormitorio construido en Blender: mobiliario de madera, textiles y una ventana que organiza la luz difusa del ambiente. La paleta cálida se apoya en blancos y neutros para que la textura de la madera y el volumen de las almohadas sean los protagonistas.'
  },
  'modelado-3d-mokup-mending': {
    intro:
      'Mockup de marca aplicado a producto: empaques, etiquetas y superficies con materiales PBR para presentar la identidad en contexto real. El trabajo combina modelado de piezas, despliegue UV y una iluminación de estudio que respeta los colores del manual.'
  },
  'modelado-3d-personajes': {
    intro:
      'Serie de personajes 3D: del bloqueo de silueta a la pose final. Cada pieza explora proporciones caricaturescas o mechas de alto detalle, con materiales metálicos, de juguete o cristal y una iluminación de estudio que refuerza la personalidad del personaje.',
    images: {
      1: 'Mecha pesado de silueta angular y blindaje desgastado. El núcleo rojo incandescente y la lava al fondo funcionan como fuente de luz secundaria que recorta el volumen sobre la penumbra.',
      2: 'Personaje redondo de proporciones de juguete, con espada de cristal azul y gorra verde. Materiales suaves y saturación alta sobre un fondo azul plano que refuerza la lectura de silueta.',
      3: 'Androide compacto de cuerpo negro satinado y ojos emisivos rojos. La pose abierta y la luz frontal buscan una lectura clara de las articulaciones, con contraste bajo en el entorno rocoso.',
      4: 'Personaje caricaturesco de cabeza ancha y cuerpo redondo, con overol morado y gorra con visera. La iluminación plana de estudio y el fondo amarillo subrayan la paleta de tres tonos.',
      5: 'Set de televisión analógica con ojos saltones, consola y cartucho. Un ejercicio de prop-design con materiales plásticos y pantallas emisivas que respira la estética de los ochenta.',
      6: 'Escena de desayuno con taza, tostadora y productos flotando. La composición en suspensión y los materiales brillantes convierten objetos cotidianos en un bodegón pop.',
      7: 'Robot bípedo azul y rojo con antenas y visor ovalado, en pose de guardia. El contraste entre azul frío y acentos rojos guía la mirada hacia el pecho y el casco.',
      8: 'Primer plano del casco: visor ovalado, franja roja y acabados metálicos con reflejos largos. El encuadre cerrado enfatiza el diseño de la cabeza y la calidad del sombreado.',
      9: 'Variante del mecha con el núcleo al descubierto y los brazos extendidos sobre un paisaje en erupción. La cámara baja y el humo en capas dan escala cinematográfica a la pieza.'
    }
  },

  /* ---------------- Marcas & Branding ---------------- */
  'marcas-branding-intelmax': {
    intro:
      'Campañas de producto para retail de tecnología: composición de catálogo con producto recortado, tipografía promocional y fondos construidos para destacar precio y especificaciones en cada formato.'
  },
  'marcas-branding-marca-jovas': {
    intro:
      'Identidad propia de JOVAS aplicada a papelería, empaque, señalética y merchandising. Un sistema sobrio en negro y crema con acento naranja, pensado para leerse igual en impresión, pantalla y gran formato.'
  },
  'marcas-branding-maverick': {
    intro:
      'Identidad de marca con paleta verde y tipografía limpia, aplicada a textil, papelería y producto. El sistema incluye versiones de color, patrones y mockups para presentar la marca en contexto.'
  },
  'marcas-branding-mending': {
    intro:
      'Sistema de marca y línea gráfica para redes: composición editorial, paleta cerrada y aplicaciones en empaque y piezas digitales que mantienen la misma voz visual.'
  },
  'marcas-branding-unichemical': {
    intro:
      'Línea de producto de limpieza: diseño de etiqueta, jerarquía de beneficios y renders de empaque con materiales PBR para presentar la marca antes de fabricar.'
  },
  'marcas-branding-variedades-franco': {
    intro:
      'Identidad artesanal para marroquinería: monograma, paleta tierra, grilla de aplicación y muestras de color documentadas en Pantone y CMYK para producción impresa.'
  },
  'marcas-branding-variedades-genesis': {
    intro:
      'Piezas promocionales de alto impacto: composición de oferta, tipografía condensada y recursos ilustrados que compiten en anaquel y en feed social.'
  },
  'marcas-branding-rediseno-codreisa': {
    intro:
      'Rediseño de identidad: limpieza del imagotipo, corrección de proporciones y aplicaciones digitales sobre las referencias previas de la marca.'
  },
  'marcas-branding-post-socialmedia': {
    intro:
      'Plantillas y composiciones para redes: grillas, tipografías y recursos gráficos que dan consistencia al feed sin perder frescura.'
  },
  'marcas-branding-otras-marcas': {
    intro:
      'Selección de logotipos y aplicaciones para distintos giros comerciales: pruebas de marca en impresión, señalética y producto.'
  }
};

export const getClientWorkDetail = (groupId: string): ClientWorkDetail | undefined =>
  CLIENT_WORK_DETAILS[groupId];
