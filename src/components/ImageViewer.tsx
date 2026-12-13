import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

export interface ImageViewerProps {
  src: string;
  alt: string;
  title: string;
  /** Ficha profesional de la imagen (composición, modelado, personaje…) */
  description?: string;
  /** Línea superior: disciplina, cliente o tipo de pieza */
  eyebrow?: string;
  /** Contador tipo "03 / 15" */
  counter?: string;
  onClose: () => void;
  onPrev?: () => void;
  onNext?: () => void;
}

/**
 * Visor a pantalla completa (portal a body): imagen grande centrada, título,
 * ficha descriptiva y navegación con teclado (← → / Esc).
 */
export const ImageViewer: React.FC<ImageViewerProps> = ({
  src,
  alt,
  title,
  description,
  eyebrow,
  counter,
  onClose,
  onPrev,
  onNext
}) => {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowRight' && onNext) onNext();
      if (event.key === 'ArrowLeft' && onPrev) onPrev();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose, onPrev, onNext]);

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${title}${counter ? ` — ${counter}` : ''}`}
      className="fixed inset-0 z-50 bg-chrome/97 flex flex-col"
    >
      <div className="shrink-0 px-4 sm:px-6 py-4 flex items-start justify-between gap-4 border-b border-chrome-line">
        <div className="min-w-0">
          {(eyebrow || counter) && (
            <span className="text-[10px] uppercase tracking-[0.16em] text-chrome-ink/45 block tabular">
              {[eyebrow, counter].filter(Boolean).join(' · ')}
            </span>
          )}
          <h3 className="font-display font-medium text-lg sm:text-2xl text-chrome-ink truncate">
            {title}
          </h3>
        </div>

        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Cerrar imagen"
          className="shrink-0 w-10 h-10 rounded-xl bg-chrome-soft text-chrome-ink hover:text-accent inline-flex items-center justify-center transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="relative flex-1 min-h-0 flex items-center justify-center px-2 sm:px-14 py-3">
        <img
          key={src}
          src={src}
          alt={alt}
          className="max-h-full max-w-full w-auto object-contain select-none"
        />

        {onPrev && (
          <button
            type="button"
            onClick={onPrev}
            aria-label="Imagen anterior"
            className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-chrome/70 backdrop-blur text-chrome-ink hover:text-accent inline-flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
        )}
        {onNext && (
          <button
            type="button"
            onClick={onNext}
            aria-label="Imagen siguiente"
            className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-chrome/70 backdrop-blur text-chrome-ink hover:text-accent inline-flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        )}
      </div>

      {description && (
        <div className="shrink-0 px-4 sm:px-6 pb-5 pt-3 border-t border-chrome-line">
          <p className="max-w-3xl mx-auto text-xs sm:text-sm text-chrome-ink/65 leading-relaxed text-center sm:text-left">
            {description}
          </p>
        </div>
      )}
    </div>,
    document.body
  );
};
