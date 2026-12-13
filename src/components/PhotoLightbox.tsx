import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { PhotographyItem } from '../data/photography';

interface PhotoLightboxProps {
  item: PhotographyItem;
  index: number;
  total: number;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

/**
 * Visor a pantalla completa para la serie fotográfica: imagen grande centrada,
 * nombre, lectura de composición y navegación con teclado (← → / Esc).
 */
export const PhotoLightbox: React.FC<PhotoLightboxProps> = ({
  item,
  index,
  total,
  onClose,
  onNavigate
}) => {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowRight') onNavigate((index + 1) % total);
      if (event.key === 'ArrowLeft') onNavigate((index - 1 + total) % total);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [index, total, onClose, onNavigate]);

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${item.title} — fotografía ${index + 1} de ${total}`}
      className="fixed inset-0 z-50 bg-chrome/97 flex flex-col"
    >
      {/* Barra superior: numeración, nombre y cierre */}
      <div className="shrink-0 px-4 sm:px-6 py-4 flex items-start justify-between gap-4 border-b border-chrome-line">
        <div className="min-w-0">
          <span className="text-[10px] uppercase tracking-[0.16em] text-chrome-ink/45 block tabular">
            Fotografía · {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
          </span>
          <h3 className="font-display font-medium text-lg sm:text-2xl text-chrome-ink truncate">
            {item.title}
          </h3>
        </div>

        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Cerrar fotografía"
          className="shrink-0 w-10 h-10 rounded-xl bg-chrome-soft text-chrome-ink hover:text-accent inline-flex items-center justify-center transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Imagen a pantalla completa */}
      <div className="relative flex-1 min-h-0 flex items-center justify-center px-2 sm:px-14 py-3">
        <img
          key={item.src}
          src={item.src}
          alt={item.alt}
          className="max-h-full max-w-full w-auto object-contain select-none"
        />

        {total > 1 && (
          <>
            <button
              type="button"
              onClick={() => onNavigate((index - 1 + total) % total)}
              aria-label="Fotografía anterior"
              className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-chrome/70 backdrop-blur text-chrome-ink hover:text-accent inline-flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate((index + 1) % total)}
              aria-label="Fotografía siguiente"
              className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-chrome/70 backdrop-blur text-chrome-ink hover:text-accent inline-flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </>
        )}
      </div>

      {/* Lectura de composición y elementos */}
      <div className="shrink-0 px-4 sm:px-6 pb-5 pt-3 border-t border-chrome-line">
        <p className="max-w-3xl mx-auto text-xs sm:text-sm text-chrome-ink/65 leading-relaxed text-center sm:text-left">
          {item.description}
        </p>
      </div>
    </div>,
    document.body
  );
};
