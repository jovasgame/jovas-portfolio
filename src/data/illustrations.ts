export interface IllustrationItem {
  id: string;
  /** Nombre de la pieza según su contenido */
  title: string;
  src: string;
  thumb: string;
  alt: string;
  /** Lectura profesional de la composición y los elementos */
  description: string;
}

/**
 * Ilustraciones de la carpeta "Ilustración y Arte conceptual".
 * Cada pieza lleva nombre y nota de composición para el visor ampliado.
 */
export const ILLUSTRATION_ITEMS: IllustrationItem[] = [
  {
    id: 'ilu-01',
    title: 'Guerrero alado',
    src: '/portafolio/ilustracion/seleccion/01.jpg',
    thumb: '/portafolio/ilustracion/seleccion/01-thumb.jpg',
    alt: 'Guerrero con alas desplegadas y armadura clásica sobre un cielo cálido',
    description:
      'Guerrero alado de armadura clásica con las alas desplegadas en primer plano. La luz dorada a contraluz y las nubes que enmarcan la silueta generan un contraste alto entre el metal frío y el cielo cálido.'
  },
  {
    id: 'ilu-02',
    title: 'Guerrero alado · grisalla',
    src: '/portafolio/ilustracion/seleccion/02.jpg',
    thumb: '/portafolio/ilustracion/seleccion/02-thumb.jpg',
    alt: 'Estudio en grisalla del guerrero alado con las alas abiertas',
    description:
      'Estudio en grisalla del mismo guerrero: la lectura de volúmenes y el detalle de cada pluma se resuelven sin color, lo que permite validar anatomía y sombreado antes de pintar la versión final.'
  },
  {
    id: 'ilu-03',
    title: 'Monumento del estandarte',
    src: '/portafolio/ilustracion/seleccion/03.jpg',
    thumb: '/portafolio/ilustracion/seleccion/03-thumb.jpg',
    alt: 'Monumento fantástico con un estandarte-escudo y cielo cian',
    description:
      'Monumento fantástico presidido por un estandarte-escudo. La composición en contrapicado y la paleta cian y naranja complementaria dan escala heroica al emblema, con arquitectura secundaria que ubica la escena.'
  },
  {
    id: 'ilu-04',
    title: 'Caballero del acantilado',
    src: '/portafolio/ilustracion/seleccion/04.jpg',
    thumb: '/portafolio/ilustracion/seleccion/04-thumb.jpg',
    alt: 'Caballero con espada al hombro sobre un acantilado verde',
    description:
      'Caballero de perfil con la espada al hombro sobre un acantilado verde. Líneas limpias de estética videojuego, degradados planos y un sol bajo detrás que recorta la figura y separa planos.'
  },
  {
    id: 'ilu-05',
    title: 'Espada en el bosque',
    src: '/portafolio/ilustracion/seleccion/05.jpg',
    thumb: '/portafolio/ilustracion/seleccion/05-thumb.jpg',
    alt: 'Espada clavada en el bosque con luz filtrada entre las ramas',
    description:
      'Espada clavada en el bosque como eje vertical de la composición. La luz filtrada entre las ramas y las partículas flotantes aportan atmósfera de reliquia, con el follaje cerrando el marco.'
  },
  {
    id: 'ilu-06',
    title: 'Escritorio de software',
    src: '/portafolio/ilustracion/seleccion/06.jpg',
    thumb: '/portafolio/ilustracion/seleccion/06-thumb.jpg',
    alt: 'Personaje con pantalla de computadora y cubos de software flotando',
    description:
      'Escena 3D de escritorio con un personaje-pantalla y cubos de software flotando a su alrededor. Iluminación de estudio en clave baja con acentos neón cian, magenta y ámbar.'
  },
  {
    id: 'ilu-07',
    title: 'Corredor de ruinas',
    src: '/portafolio/ilustracion/seleccion/07.jpg',
    thumb: '/portafolio/ilustracion/seleccion/07-thumb.jpg',
    alt: 'Corredor de piedra en ruinas con el sol al fondo',
    description:
      'Corredor de piedra en ruinas con el sol como punto de fuga. Las columnas en sombra enmarcan la luz cálida del fondo y construyen profundidad por capas.'
  },
  {
    id: 'ilu-08',
    title: 'Criatura del lago',
    src: '/portafolio/ilustracion/seleccion/08.jpg',
    thumb: '/portafolio/ilustracion/seleccion/08-thumb.jpg',
    alt: 'Criatura de roca emergiendo de un lago al atardecer',
    description:
      'Criatura de roca emergiendo de un lago al atardecer. La silueta masiva se recorta contra el cielo, el agua en calma refleja la luz y la vegetación en primer plano aporta escala.'
  },
  {
    id: 'ilu-09',
    title: 'Lata Muncher',
    src: '/portafolio/ilustracion/seleccion/09.jpg',
    thumb: '/portafolio/ilustracion/seleccion/09-thumb.jpg',
    alt: 'Lata de bebida flotando sobre un paisaje de montañas y nubes',
    description:
      'Lata Muncher suspendida sobre un paisaje montañoso: composición de producto fantástica con un explorador diminuto que da escala y un cielo de nubes cálidas que dirige la luz.'
  },
  {
    id: 'ilu-10',
    title: 'Escenario de terciopelo',
    src: '/portafolio/ilustracion/seleccion/10.jpg',
    thumb: '/portafolio/ilustracion/seleccion/10-thumb.jpg',
    alt: 'Escenario teatral estilizado con cortinas doradas y una figura al centro',
    description:
      'Escenario teatral estilizado con cortinas doradas y una figura solitaria en el centro. Simetría estricta, textura de grabado y un foco cenital que convierte el vacío en protagonista.'
  },
  {
    id: 'ilu-11',
    title: 'Robot al atardecer',
    src: '/portafolio/ilustracion/seleccion/11.jpg',
    thumb: '/portafolio/ilustracion/seleccion/11-thumb.jpg',
    alt: 'Robot de cabeza roja sentado bajo un árbol en un paisaje al atardecer',
    description:
      'Robot de cabeza roja sentado bajo un árbol al atardecer. El encuadre bajo y la luz cálida lateral equilibran la figura con un paisaje lejano de montañas y ciudad.'
  },
  {
    id: 'ilu-12',
    title: 'Vader vectorial',
    src: '/portafolio/ilustracion/seleccion/12.jpg',
    thumb: '/portafolio/ilustracion/seleccion/12-thumb.jpg',
    alt: 'Retrato vectorial de Vader partido por la luz del sable',
    description:
      'Retrato vectorial de Vader partido por la luz del sable. La simetría rota y el alto contraste en rojo y negro refuerzan el tono épico, con un skyline al fondo como contexto.'
  }
];
