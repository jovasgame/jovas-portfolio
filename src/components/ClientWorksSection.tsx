import React, { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import type { CategorySlug } from '../utils/router';
import { ClientWorkGroup, getClientWorks } from '../data/clientWorks';

interface ClientWorksSectionProps {
  category: CategorySlug;
}

/** Las piezas de marca e ilustración se muestran completas; renders y fotos, recortados. */
const COVER_CATEGORIES: CategorySlug[] = ['fotografia', 'modelado-3d'];

const SECTION_TITLES: Record<CategorySlug, string> = {
  animacion: 'Piezas de animación por proyecto',
  ilustracion: 'Series y piezas ilustradas',
  'marcas-branding': 'Marcas y proyectos trabajados',
  'modelado-3d': 'Modelados y renders por proyecto',
  fotografia: 'Series y encargos fotográficos'
};

interface LightboxState {
  group: ClientWorkGroup;
  index: number;
}

const WorkLightbox: React.FC<{ state: LightboxState; onClose: () => void; onNavigate: (index: number) => void }> = ({
  state,
  onClose,
  onNavigate
}) => {
  const { group, index } = state;
  const image = group.images[index];
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowRight') onNavigate((index + 1) % group.images.length);
      if (event.key === 'ArrowLeft') onNavigate((index - 1 + group.images.length) % group.images.length);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [group.images.length, index, onClose, onNavigate]);

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${group.client} — pieza ${index + 1}`}
      className="fixed inset-0 z-50 bg-chrome/95 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-6xl max-h-[92vh] flex flex-col rounded-2xl bg-chrome overflow-hidden"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="shrink-0 px-5 py-4 flex items-center justify-between gap-3 border-b border-chrome-line">
          <div className="min-w-0">
            <span className="text-[10px] uppercase tracking-[0.14em] text-chrome-ink/50 block">
              {group.client}
            </span>
            <span className="font-display font-medium text-sm text-chrome-ink tabular">
              {String(index + 1).padStart(2, '0')} / {String(group.images.length).padStart(2, '0')}
            </span>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Cerrar imagen"
            className="w-9 h-9 rounded-xl bg-chrome-soft text-chrome-ink hover:text-accent inline-flex items-center justify-center transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 min-h-0 bg-white overflow-auto flex items-center justify-center relative">
          <img
            src={image.full}
            alt={image.alt}
            className="max-h-full w-auto max-w-full object-contain"
          />

          {group.images.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => onNavigate((index - 1 + group.images.length) % group.images.length)}
                aria-label="Imagen anterior"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-chrome/85 text-chrome-ink hover:text-accent inline-flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate((index + 1) % group.images.length)}
                aria-label="Imagen siguiente"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-chrome/85 text-chrome-ink hover:text-accent inline-flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
};

const ClientMiniCarousel: React.FC<{ group: ClientWorkGroup; fit: 'cover' | 'contain' }> = ({
  group,
  fit
}) => {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canScroll, setCanScroll] = useState(false);
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);

  const measure = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    setCanScroll(track.scrollWidth > track.clientWidth + 4);
  }, []);

  useEffect(() => {
    measure();
    const onResize = () => measure();
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [measure]);

  const scrollByCard = (direction: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    const first = track.firstElementChild as HTMLElement | null;
    const gap = parseFloat(getComputedStyle(track).columnGap || '0') || 0;
    const step = (first?.offsetWidth ?? track.clientWidth * 0.6) + gap;
    track.scrollBy({ left: step * direction, behavior: 'smooth' });
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="flex items-baseline gap-3">
          <h3 className="font-display font-medium text-lg sm:text-xl text-ink">{group.client}</h3>
          <span className="text-[11px] uppercase tracking-[0.14em] text-ink/40 tabular">
            {group.count} {group.count === 1 ? 'pieza' : 'piezas'}
          </span>
        </div>

        {canScroll && (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollByCard(-1)}
              aria-label={`Ver piezas anteriores de ${group.client}`}
              className="w-9 h-9 rounded-full bg-surface text-ink hover:text-accent inline-flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollByCard(1)}
              aria-label={`Ver más piezas de ${group.client}`}
              className="w-9 h-9 rounded-full bg-surface text-ink hover:text-accent inline-flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      <div
        ref={trackRef}
        className="no-scrollbar flex gap-3 sm:gap-4 overflow-x-auto snap-x snap-mandatory scroll-smooth"
      >
        {group.images.map((image, imageIndex) => (
          <button
            key={image.full}
            type="button"
            onClick={() => setLightbox({ group, index: imageIndex })}
            aria-label={`Ampliar ${image.alt}`}
            className="group relative snap-start shrink-0 w-[74%] sm:w-[38%] lg:w-[26%] aspect-[4/3] rounded-xl overflow-hidden bg-white cursor-pointer"
          >
            <img
              src={image.thumb}
              alt={image.alt}
              loading="lazy"
              decoding="async"
              width={image.width}
              height={image.height}
              className={`w-full h-full transition-transform duration-500 group-hover:scale-[1.03] ${
                fit === 'cover' ? 'object-cover' : 'object-contain p-2'
              }`}
            />

            <span className="absolute top-2.5 right-2.5 w-7 h-7 rounded-lg bg-chrome/70 text-chrome-ink inline-flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <Maximize2 className="w-3.5 h-3.5" />
            </span>
          </button>
        ))}
      </div>

      {lightbox && (
        <WorkLightbox
          state={lightbox}
          onClose={() => setLightbox(null)}
          onNavigate={(index) => setLightbox({ group: lightbox.group, index })}
        />
      )}
    </div>
  );
};

/**
 * Archivo de trabajos reales agrupado por cliente (una mini-carrusel por marca).
 * Los videos que solo existen como enlace siguen viviendo en la sección de animación.
 */
export const ClientWorksSection: React.FC<ClientWorksSectionProps> = ({ category }) => {
  const groups = getClientWorks(category);
  if (groups.length === 0) return null;

  const fit: 'cover' | 'contain' = COVER_CATEGORIES.includes(category) ? 'cover' : 'contain';

  return (
    <div className="max-w-[1440px] mx-auto space-y-12">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-2">
          <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-accent block">
            ARCHIVO POR CLIENTE
          </span>
          <h2 className="font-display font-medium text-2xl sm:text-4xl text-ink tracking-tight">
            {SECTION_TITLES[category]}
          </h2>
        </div>
        <span className="text-xs text-ink/50 tabular">
          {groups.length} {groups.length === 1 ? 'cliente' : 'clientes'} ·{' '}
          {groups.reduce((total, group) => total + group.count, 0)} piezas
        </span>
      </div>

      <div className="space-y-12">
        {groups.map((group) => (
          <ClientMiniCarousel key={group.id} group={group} fit={fit} />
        ))}
      </div>
    </div>
  );
};
