export interface PhotographyItem {
  id: string;
  /** Nombre descriptivo según el contenido de la fotografía */
  title: string;
  src: string;
  alt: string;
}

/**
 * Serie fotográfica real (carpeta "Fotografia" de la selección de portafolio).
 * Los nombres describen lo que se ve en cada imagen.
 */
export const PHOTOGRAPHY_ITEMS: PhotographyItem[] = [
  {
    id: 'foto-01',
    title: 'Atrio blanco',
    src: '/portafolio/fotografia/seleccion/01.jpg',
    alt: 'Iglesia colonial de fachada blanca con dos torres y cielo azul'
  },
  {
    id: 'foto-02',
    title: 'Faroles nocturnos',
    src: '/portafolio/fotografia/seleccion/02.jpg',
    alt: 'Faroles de plaza iluminados frente a una iglesia de noche'
  },
  {
    id: 'foto-03',
    title: 'Luz sobre el lago',
    src: '/portafolio/fotografia/seleccion/03.jpg',
    alt: 'Rayos de sol atravesando las nubes sobre un lago en calma'
  },
  {
    id: 'foto-04',
    title: 'Escalera de madera',
    src: '/portafolio/fotografia/seleccion/04.jpg',
    alt: 'Escalera rústica de madera subiendo entre maleza y rocas'
  },
  {
    id: 'foto-05',
    title: 'Girasol',
    src: '/portafolio/fotografia/seleccion/05.jpg',
    alt: 'Girasol en primer plano rodeado de flores desenfocadas'
  },
  {
    id: 'foto-06',
    title: 'Tronco entre la hierba',
    src: '/portafolio/fotografia/seleccion/06.jpg',
    alt: 'Tronco caído sobre hierba alta y verde'
  },
  {
    id: 'foto-07',
    title: 'Mirada vertical',
    src: '/portafolio/fotografia/seleccion/07.jpg',
    alt: 'Contrapicado de fachadas de edificios convergiendo al cielo'
  },
  {
    id: 'foto-08',
    title: 'Pasillo al cielo',
    src: '/portafolio/fotografia/seleccion/08.jpg',
    alt: 'Corredor entre edificios que enmarca el cielo al fondo'
  },
  {
    id: 'foto-09',
    title: 'Zanate en el pasto',
    src: '/portafolio/fotografia/seleccion/09.jpg',
    alt: 'Ave negra caminando sobre césped verde'
  },
  {
    id: 'foto-10',
    title: 'Retrato de boda',
    src: '/portafolio/fotografia/seleccion/10.jpg',
    alt: 'Novios sonriendo abrazados durante la celebración'
  },
  {
    id: 'foto-11',
    title: 'Iguana',
    src: '/portafolio/fotografia/seleccion/11.jpg',
    alt: 'Iguana verde posada sobre una roca'
  },
  {
    id: 'foto-12',
    title: 'Perfume sobre piedra',
    src: '/portafolio/fotografia/seleccion/12.jpg',
    alt: 'Frasco de perfume sobre piedra con flores y fondo rosa'
  },
  {
    id: 'foto-13',
    title: 'Fragancia en azul',
    src: '/portafolio/fotografia/seleccion/13.jpg',
    alt: 'Frasco de fragancia con pétalos blancos sobre fondo azul'
  },
  {
    id: 'foto-14',
    title: 'Oso de cristal',
    src: '/portafolio/fotografia/seleccion/14.jpg',
    alt: 'Oso de cristal y gemas sobre fondo oscuro'
  },
  {
    id: 'foto-15',
    title: 'Cerveza León',
    src: '/portafolio/fotografia/seleccion/15.jpg',
    alt: 'Empaque de cerveza León en primer plano con fondo de selva'
  }
];

/** Selección que se muestra en la retícula dinámica (3 × 2). */
export const PHOTOGRAPHY_FEATURED = PHOTOGRAPHY_ITEMS.slice(0, 6);
