import React, { useState } from 'react';
import { Maximize2 } from 'lucide-react';
import { ImageViewer } from './ImageViewer';

export interface ArchiveGalleryImage {
  full: string;
  thumb: string;
  alt: string;
}

interface ArchiveGalleryProps {
  images: ArchiveGalleryImage[];
  client: string;
  /** Descripción por índice (base 1) para el visor ampliado */
  descriptions?: Record<number, string>;
  /** Texto de respaldo cuando una imagen no tiene ficha propia */
  fallbackDescription?: string;
}

/**
 * Galería de archivo: foto destacada grande + selector de miniaturas (tabs).
 * Al pulsar la foto se abre el visor a pantalla completa con la ficha.
 */
export const ArchiveGallery: React.FC<ArchiveGalleryProps> = ({
  images,
  client,
  descriptions,
  fallbackDescription
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [viewerOpen, setViewerOpen] = useState(false);

  if (images.length === 0) return null;

  const active = images[Math.min(activeIndex, images.length - 1)];
  const description = descriptions?.[activeIndex + 1] || fallbackDescription;

  return (
    <div className="space-y-4">
      {/* Foto destacada */}
      <div className="relative rounded-[20px] sm:rounded-[26px] overflow-hidden bg-surface">
        <button
          type="button"
          onClick={() => setViewerOpen(true)}
          aria-label={`Ver ${client} en grande`}
          className="group relative block w-full aspect-[16/10] sm:aspect-[16/9] cursor-pointer"
        >
          <img
            key={active.full}
            src={active.full}
            alt={active.alt}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
          />
          <span className="absolute top-4 right-4 w-9 h-9 rounded-xl bg-chrome/70 backdrop-blur text-chrome-ink inline-flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
            <Maximize2 className="w-4 h-4" />
          </span>
        </button>
      </div>

      {/* Selector de miniaturas */}
      {images.length > 1 && (
        <div className="no-scrollbar flex gap-2.5 overflow-x-auto pb-1">
          {images.map((image, index) => {
            const isActive = index === Math.min(activeIndex, images.length - 1);
            return (
              <button
                key={image.thumb}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`Ver pieza ${index + 1} de ${images.length}`}
                aria-current={isActive ? 'true' : undefined}
                className={`relative shrink-0 w-20 h-16 sm:w-24 sm:h-[72px] rounded-xl overflow-hidden cursor-pointer transition-all duration-300 ${
                  isActive
                    ? 'ring-2 ring-accent opacity-100'
                    : 'opacity-60 hover:opacity-100'
                }`}
              >
                <img src={image.thumb} alt="" className="w-full h-full object-cover" />
              </button>
            );
          })}
        </div>
      )}

      {viewerOpen && (
        <ImageViewer
          src={active.full}
          alt={active.alt}
          title={client}
          eyebrow="Archivo de proyecto"
          counter={`${String(activeIndex + 1).padStart(2, '0')} / ${String(images.length).padStart(2, '0')}`}
          description={description}
          onClose={() => setViewerOpen(false)}
          onPrev={images.length > 1 ? () => setActiveIndex((i) => (i - 1 + images.length) % images.length) : undefined}
          onNext={images.length > 1 ? () => setActiveIndex((i) => (i + 1) % images.length) : undefined}
        />
      )}
    </div>
  );
};
