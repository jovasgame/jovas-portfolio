export interface PhotographyItem {
  id: string;
  /** Nombre descriptivo según el contenido de la fotografía */
  title: string;
  src: string;
  alt: string;
  /** Lectura profesional de la composición y los elementos de la imagen */
  description: string;
}

/**
 * Serie fotográfica real (carpeta "Fotografia" de la selección de portafolio).
 * Cada pieza lleva nombre y una nota de composición.
 */
export const PHOTOGRAPHY_ITEMS: PhotographyItem[] = [
  {
    id: 'foto-01',
    title: 'Atrio blanco',
    src: '/portafolio/fotografia/seleccion/01.jpg',
    alt: 'Iglesia colonial de fachada blanca con dos torres y cielo azul',
    description:
      'Simetría axial: la fachada va centrada y dos torres la enmarcan. Las cornisas llevan la mirada al reloj y la luz lateral marca el relieve del estuco contra un cielo de tormenta.'
  },
  {
    id: 'foto-02',
    title: 'Faroles nocturnos',
    src: '/portafolio/fotografia/seleccion/02.jpg',
    alt: 'Faroles de plaza iluminados frente a una iglesia de noche',
    description:
      'Los faroles en primer plano funcionan como eje vertical y enmarcan la iglesia iluminada del fondo. El desenfoque separa planos y el contraste entre metal oscuro y piedra cálida da profundidad nocturna.'
  },
  {
    id: 'foto-03',
    title: 'Luz sobre el lago',
    src: '/portafolio/fotografia/seleccion/03.jpg',
    alt: 'Rayos de sol atravesando las nubes sobre un lago en calma',
    description:
      'Horizonte bajo y regla de tercios: el reflejo del sol es el punto focal, los rayos convergen desde las nubes y la textura del agua en primer plano aporta profundidad a la escena.'
  },
  {
    id: 'foto-04',
    title: 'Escalera de madera',
    src: '/portafolio/fotografia/seleccion/04.jpg',
    alt: 'Escalera rústica de madera subiendo entre maleza y rocas',
    description:
      'La escalera dibuja líneas convergentes que guían la mirada hacia el punto de fuga superior. La madera gastada y el follaje que la enmarca aportan textura, con una paleta desaturada de alto contraste.'
  },
  {
    id: 'foto-05',
    title: 'Girasol',
    src: '/portafolio/fotografia/seleccion/05.jpg',
    alt: 'Girasol en primer plano rodeado de flores desenfocadas',
    description:
      'Plano corto en contrapicado: el girasol ocupa el tercio inferior izquierdo y el desenfoque del campo crea bokeh, aislando el amarillo saturado sobre el verde.'
  },
  {
    id: 'foto-06',
    title: 'Tronco entre la hierba',
    src: '/portafolio/fotografia/seleccion/06.jpg',
    alt: 'Tronco caído sobre hierba alta y verde',
    description:
      'La diagonal del tronco cruza el encuadre de izquierda a derecha. La hierba en primer plano enmarca y da escala, con luz difusa y texturas orgánicas contrastadas.'
  },
  {
    id: 'foto-07',
    title: 'Mirada vertical',
    src: '/portafolio/fotografia/seleccion/07.jpg',
    alt: 'Contrapicado de fachadas de edificios convergiendo al cielo',
    description:
      'Contrapicado extremo con simetría radial: las aristas de las fachadas convergen hacia el cielo y construyen una V geométrica de líneas repetidas.'
  },
  {
    id: 'foto-08',
    title: 'Pasillo al cielo',
    src: '/portafolio/fotografia/seleccion/08.jpg',
    alt: 'Corredor entre edificios que enmarca el cielo al fondo',
    description:
      'Composición simétrica con punto de fuga central. Pasamanos y barandillas conducen la mirada al fondo luminoso, en una paleta fría con acentos turquesa.'
  },
  {
    id: 'foto-09',
    title: 'Zanate en el pasto',
    src: '/portafolio/fotografia/seleccion/09.jpg',
    alt: 'Ave negra caminando sobre césped verde',
    description:
      'Plano medio con el ave en el tercio derecho. El pasto alto da contexto y textura, la profundidad de campo corta la separa del fondo y la luz suave de día nublado evita sombras duras.'
  },
  {
    id: 'foto-10',
    title: 'Retrato de boda',
    src: '/portafolio/fotografia/seleccion/10.jpg',
    alt: 'Novios sonriendo abrazados durante la celebración',
    description:
      'Retrato de dos con las miradas cruzadas como centro emocional. Luz cálida lateral, fondo desenfocado con invitados y encuadre horizontal que da aire a la escena.'
  },
  {
    id: 'foto-11',
    title: 'Iguana',
    src: '/portafolio/fotografia/seleccion/11.jpg',
    alt: 'Iguana verde posada sobre una roca',
    description:
      'Perfil lateral con la iguana paralela al plano. Las escamas y la cresta son la textura principal, la roca en diagonal sostiene la composición y el fondo vegetal oscuro la recorta.'
  },
  {
    id: 'foto-12',
    title: 'Perfume sobre piedra',
    src: '/portafolio/fotografia/seleccion/12.jpg',
    alt: 'Frasco de perfume sobre piedra con flores y fondo rosa',
    description:
      'Bodegón de producto: el frasco queda centrado sobre la piedra, los pétalos en primer plano crean profundidad y el fondo rosa plano aísla el cristal con luz suave.'
  },
  {
    id: 'foto-13',
    title: 'Fragancia en azul',
    src: '/portafolio/fotografia/seleccion/13.jpg',
    alt: 'Frasco de fragancia con pétalos blancos sobre fondo azul',
    description:
      'Bodegón en clave alta con paleta azul. El frasco ocupa el centro, los pétalos y el algodón actúan como elementos secundarios y las sombras suaves dibujan los reflejos del vidrio.'
  },
  {
    id: 'foto-14',
    title: 'Oso de cristal',
    src: '/portafolio/fotografia/seleccion/14.jpg',
    alt: 'Oso de cristal y gemas sobre fondo oscuro',
    description:
      'Bodegón en clave baja: el oso de cristal se ilumina desde arriba sobre fondo negro y las gemas alrededor funcionan como puntos de luz que equilibran la escena.'
  },
  {
    id: 'foto-15',
    title: 'Cerveza León',
    src: '/portafolio/fotografia/seleccion/15.jpg',
    alt: 'Empaque de cerveza León en primer plano con fondo de selva',
    description:
      'Producto en plano corto sobre roca con la selva desenfocada al fondo. La etiqueta queda legible en el centro y la luz natural filtrada mezcla tonos cálidos y fríos.'
  }
];
