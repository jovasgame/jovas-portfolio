export interface Certificate {
  id: string;
  /** Nombre del programa o curso acreditado */
  title: string;
  /** Institución emisora */
  issuer: string;
  /** Fecha legible del certificado */
  date: string;
  /** Año para filtros y orden */
  year: string;
  image: string;
  thumb: string;
  pdf: string;
}

const BASE = '/certificados';

/**
 * Certificaciones reales de José Luis Vásquez (Platzi, Domestika, Eduperse e INSAFORP).
 * Los archivos viven en public/certificados (JPG para pantalla y PDF original verificable).
 */
export const CERTIFICATES: Certificate[] = [
  {
    id: 'platzi-contenido-audiovisual',
    title: 'Escuela de Contenido Audiovisual',
    issuer: 'Platzi',
    date: '14 jun 2026',
    year: '2026',
    image: `${BASE}/img/platzi-contenido-audiovisual.jpg`,
    thumb: `${BASE}/img/platzi-contenido-audiovisual-thumb.jpg`,
    pdf: `${BASE}/pdf/platzi-contenido-audiovisual.pdf`
  },
  {
    id: 'platzi-edicion-de-videos',
    title: 'Ruta de Edición de Videos',
    issuer: 'Platzi',
    date: '9 jun 2026',
    year: '2026',
    image: `${BASE}/img/platzi-edicion-de-videos.jpg`,
    thumb: `${BASE}/img/platzi-edicion-de-videos-thumb.jpg`,
    pdf: `${BASE}/pdf/platzi-edicion-de-videos.pdf`
  },
  {
    id: 'platzi-diseno-grafico-profesional',
    title: 'Diseño Gráfico Profesional',
    issuer: 'Platzi',
    date: '8 jun 2026',
    year: '2026',
    image: `${BASE}/img/platzi-diseno-grafico-profesional.jpg`,
    thumb: `${BASE}/img/platzi-diseno-grafico-profesional-thumb.jpg`,
    pdf: `${BASE}/pdf/platzi-diseno-grafico-profesional.pdf`
  },
  {
    id: 'platzi-fotografia-y-diseno-para-contenido-digital',
    title: 'Ruta de Fotografía y Diseño Gráfico para Contenido Digital',
    issuer: 'Platzi',
    date: '3 may 2026',
    year: '2026',
    image: `${BASE}/img/platzi-fotografia-y-diseno-para-contenido-digital.jpg`,
    thumb: `${BASE}/img/platzi-fotografia-y-diseno-para-contenido-digital-thumb.jpg`,
    pdf: `${BASE}/pdf/platzi-fotografia-y-diseno-para-contenido-digital.pdf`
  },
  {
    id: 'platzi-motion-graphics-y-animacion-3d',
    title: 'Ruta de Motion Graphics y Animación 3D',
    issuer: 'Platzi',
    date: '24 mar 2026',
    year: '2026',
    image: `${BASE}/img/platzi-motion-graphics-y-animacion-3d.jpg`,
    thumb: `${BASE}/img/platzi-motion-graphics-y-animacion-3d-thumb.jpg`,
    pdf: `${BASE}/pdf/platzi-motion-graphics-y-animacion-3d.pdf`
  },
  {
    id: 'platzi-fundamentos-del-diseno-grafico-y-digital',
    title: 'Ruta de Fundamentos del Diseño Gráfico y Digital',
    issuer: 'Platzi',
    date: '22 feb 2026',
    year: '2026',
    image: `${BASE}/img/platzi-fundamentos-del-diseno-grafico-y-digital.jpg`,
    thumb: `${BASE}/img/platzi-fundamentos-del-diseno-grafico-y-digital-thumb.jpg`,
    pdf: `${BASE}/pdf/platzi-fundamentos-del-diseno-grafico-y-digital.pdf`
  },
  {
    id: 'domestika-direccion-de-modelos',
    title: 'Dirección de modelos para fotografía',
    issuer: 'Domestika',
    date: '26 ago 2025',
    year: '2025',
    image: `${BASE}/img/domestika-direccion-de-modelos-para-fotografia.jpg`,
    thumb: `${BASE}/img/domestika-direccion-de-modelos-para-fotografia-thumb.jpg`,
    pdf: `${BASE}/pdf/domestika-direccion-de-modelos-para-fotografia.pdf`
  },
  {
    id: 'eduperse-fotomontaje-publicitario',
    title: 'Fotomontaje Publicitario Avanzado I',
    issuer: 'Eduperse',
    date: '19 may 2023',
    year: '2023',
    image: `${BASE}/img/eduperse-fotomontaje-publicitario-avanzado.jpg`,
    thumb: `${BASE}/img/eduperse-fotomontaje-publicitario-avanzado-thumb.jpg`,
    pdf: `${BASE}/pdf/eduperse-fotomontaje-publicitario-avanzado.pdf`
  },
  {
    id: 'insaforp-fotomontaje-publicitario',
    title: 'Fotomontaje Publicitario Avanzado I · 20 h',
    issuer: 'INSAFORP',
    date: '19 may 2023',
    year: '2023',
    image: `${BASE}/img/insaforp-fotomontaje-publicitario-avanzado.jpg`,
    thumb: `${BASE}/img/insaforp-fotomontaje-publicitario-avanzado-thumb.jpg`,
    pdf: `${BASE}/pdf/insaforp-fotomontaje-publicitario-avanzado.pdf`
  }
];
