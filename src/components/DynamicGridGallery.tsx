import React, { useRef, useState } from 'react';

export interface GalleryItem {
  id: string | number;
  src: string;
  alt?: string;
  title?: string;
}

export interface DynamicGridGalleryProps {
  /** Imágenes a mostrar (las filas se calculan según `columns`) */
  items?: GalleryItem[];
  /** Columnas de la retícula */
  columns?: number;
  /** Separación entre celdas en píxeles */
  gap?: number;
  /** Factor de expansión de la fila/columna activa */
  expandFactor?: number;
  /** Clases de borde redondeado */
  rounded?: string;
  /** Muestra el nombre de la foto al pasar el cursor */
  showTitles?: boolean;
  /** Se dispara al pulsar una celda (abrir visor, etc.) */
  onItemClick?: (item: GalleryItem, index: number) => void;
  className?: string;
}

/** Bloqueo tras cada cambio para evitar que la expansión re-dispare el hover (jitter). */
const HOVER_LOCK_MS = 320;

/**
 * Retícula dinámica con expansión al pasar el cursor: la celda enfocada agranda
 * su fila y su columna con una transición suave. Con bloqueo temporal para que
 * el movimiento de las celdas no provoque saltos.
 */
export const DynamicGridGallery: React.FC<DynamicGridGalleryProps> = ({
  items = [],
  columns = 3,
  gap = 10.1,
  expandFactor = 1.95,
  rounded = 'rounded-none',
  showTitles = true,
  onItemClick,
  className = ''
}) => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const lockedUntil = useRef(0);

  const cols = Math.max(1, columns);
  const rows = Math.max(1, Math.ceil(items.length / cols));

  const handleEnter = (index: number) => {
    const now = performance.now();
    if (now < lockedUntil.current) return;
    if (index === hoveredIndex) return;
    lockedUntil.current = now + HOVER_LOCK_MS;
    setHoveredIndex(index);
  };

  const gridStyles = (() => {
    if (hoveredIndex === null) {
      return {
        gridTemplateColumns: `repeat(${cols}, 1fr)`,
        gridTemplateRows: `repeat(${rows}, 1fr)`
      };
    }

    const hoveredRow = Math.floor(hoveredIndex / cols);
    const hoveredCol = hoveredIndex % cols;

    return {
      gridTemplateColumns: Array.from({ length: cols }, (_, c) =>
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
      onMouseLeave={() => {
        lockedUntil.current = 0;
        setHoveredIndex(null);
      }}
    >
      <div
        className="w-full h-full grid transition-[grid-template-columns,grid-template-rows] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-[grid-template-columns,grid-template-rows]"
        style={{
          gridTemplateColumns: gridStyles.gridTemplateColumns,
          gridTemplateRows: gridStyles.gridTemplateRows,
          gap: `${gap}px`
        }}
      >
        {items.map((item, index) => {
          const isHovered = hoveredIndex === index;

          return (
            <button
              key={item.id ?? index}
              type="button"
              onMouseEnter={() => handleEnter(index)}
              onClick={() => onItemClick?.(item, index)}
              aria-label={item.title ? `Ver ${item.title}` : `Ver fotografía ${index + 1}`}
              className={`relative w-full h-full p-0 border-0 overflow-hidden ${rounded} cursor-pointer select-none bg-paper group`}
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
                className={`absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-black/10 transition-opacity duration-500 pointer-events-none ${
                  isHovered ? 'opacity-0' : 'opacity-40'
                }`}
              />

              {/* Nombre de la foto según su contenido */}
              {showTitles && item.title && (
                <div className="absolute inset-x-0 bottom-0 z-10 p-4 sm:p-5 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">
                  <span className="font-display font-medium text-sm sm:text-base text-[#F5F1EB] leading-snug">
                    {item.title}
                  </span>
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default DynamicGridGallery;
