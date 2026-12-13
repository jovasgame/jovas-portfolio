export interface AnimationWork {
  id: string;
  title: string;
  subtitle: string;
  /** Video propio servido localmente */
  src: string;
  poster: string;
}

/**
 * Piezas de animación servidas en local (antes solo vivían en la carpeta del
 * disco). Se muestran junto a los proyectos de la base de datos en la rejilla
 * de la disciplina de Animación.
 */
export const ANIMATION_WORKS: AnimationWork[] = [
  {
    id: 'video-intro-2026',
    title: 'Intro 2026',
    subtitle: 'Animación de identidad · 2026',
    src: '/video/intro-2026.mp4',
    poster: '/video/intro-2026-poster.jpg'
  },
  {
    id: 'video-intro-final',
    title: 'Intro Final · Luz y marca',
    subtitle: 'Motion graphics · 2025',
    src: '/video/animacion/intro-final.mp4',
    poster: '/video/animacion/intro-final.jpg'
  },
  {
    id: 'video-caos-animation',
    title: 'Caos Animation · Logo',
    subtitle: 'Identidad animada · 2024',
    src: '/video/animacion/caos-animation.mp4',
    poster: '/video/animacion/caos-animation.jpg'
  },
  {
    id: 'video-icono-caos',
    title: 'Caos · Ícono 3D',
    subtitle: 'Animación 3D · 2024',
    src: '/video/animacion/cometa.mp4',
    poster: '/video/animacion/cometa.jpg'
  },
  {
    id: 'video-escena-robot',
    title: 'Escena 3D · Robot',
    subtitle: 'Animación 3D · 2024',
    src: '/video/animacion/icono-caos.mp4',
    poster: '/video/animacion/icono-caos.jpg'
  },
  {
    id: 'video-spot-invitacion',
    title: 'Spot de invitación',
    subtitle: 'Spot publicitario · 2024',
    src: '/video/animacion/spot-invitacion.mp4',
    poster: '/video/animacion/spot-invitacion.jpg'
  },
  {
    id: 'video-de-regreso',
    title: 'De regreso a clases · Variedades Génesis',
    subtitle: 'Campaña · 2019',
    src: '/video/animacion/de-regreso-a-clases.mp4',
    poster: '/video/animacion/de-regreso-a-clases.jpg'
  }
];
