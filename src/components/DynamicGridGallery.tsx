import React, { useState } from 'react';

export interface GalleryItem {
  id: string | number;
  src: string;
  alt?: string;
  title?: string;
}

export interface DynamicGridGalleryProps {
  /** Imágenes a mostrar (la retícula es de 3 columnas; las filas se calculan solas) */
  items?: GalleryItem[];
  /** Separación entre celdas en píxeles */
  gap?: number;
  /** Factor de expansión de la fila/columna activa */
  expandFactor?: number;
  /** Clases de borde redondeado */
  rounded?: string;
  /** Muestra el nombre de la foto al pasar el cursor */
  showTitles?: boolean;
  className?: string;
}

const COLUMNS = 3;

/**
 * Retícula dinámica 3×N con expansión al pasar el cursor: la celda enfocada
 * agranda su fila y su columna con una transición suave.
 */
export const DynamicGridGallery: React.FC<DynamicGridGalleryProps> = ({
  items = [],
  gap = 10.1,
  expandFactor = 1.95,
  rounded = 'rounded-none',
  showTitles = true,
  className = ''
}) => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const rows = Math.max(1, Math.ceil(items.length / COLUMNS));

  const gridStyles = (() => {
    if (hoveredIndex === null) {
      return {
        gridTemplateColumns: `repeat(${COLUMNS}, 1fr)`,
        gridTemplateRows: `repeat(${rows}, 1fr)`
      };
    }

    const hoveredRow = Math.floor(hoveredIndex / COLUMNS);
    const hoveredCol = hoveredIndex % COLUMNS;

    return {
      gridTemplateColumns: Array.from({ length: COLUMNS }, (_, c) =>
        c === hoveredCol ? `${expandFactor}fr` : '0.9fr'
      ).join(' '),
      gridTemplateRows: Array.from({ length: rows }, (_, r) =>
        r === hoveredRow ? `${expandFactor}fr` : '0.9fr'
      ).join(' ')
    };
  })();

  return (
    <div
      className={`relative h-full min-h-0 w-full select-none ${className}`}
      onMouseLeave={() => setHoveredIndex(null)}
    >
      <div
        className="w-full h-full grid transition-[grid-template-columns,grid-template-rows] duration-500 ease-[cubic-bezier(0.25,1,0.5,1)]"
        style={{
          gridTemplateColumns: gridStyles.gridTemplateColumns,
          gridTemplateRows: gridStyles.gridTemplateRows,
          gap: `${gap}px`
        }}
      >
        {items.map((item, index) => {
          const isHovered = hoveredIndex === index;

          return (
            <div
              key={item.id ?? index}
              onMouseEnter={() => setHoveredIndex(index)}
              className={`relative w-full h-full overflow-hidden ${rounded} cursor-pointer select-none bg-paper group`}
            >
              <img
                src={item.src}
                alt={item.alt || item.title || ''}
                loading={index < 3 ? 'eager' : 'lazy'}
                decoding="async"
                className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105 filter brightness-[0.98] contrast-[1.04]"
              />

              {/* Viñeta ambiental suave */}
              <div
                className={`absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-black/10 transition-opacity duration-300 pointer-events-none ${
                  isHovered ? 'opacity-0' : 'opacity-40'
                }`}
              />

              {/* Nombre de la foto según su contenido */}
              {showTitles && item.title && (
                <div className="absolute inset-x-0 bottom-0 z-10 p-4 sm:p-5 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                  <span className="font-display font-medium text-sm sm:text-base text-[#F5F1EB] leading-snug">
                    {item.title}
                  </span>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default DynamicGridGallery;
