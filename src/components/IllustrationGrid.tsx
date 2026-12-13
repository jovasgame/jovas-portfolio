import React, { useState } from 'react';
import { Maximize2 } from 'lucide-react';
import { ILLUSTRATION_ITEMS } from '../data/illustrations';
import { ImageViewer } from './ImageViewer';

/**
 * Galería de ilustración: tarjetas con nombre siempre visible; al pulsar se abre
 * el visor a pantalla completa con la ficha de composición.
 */
export const IllustrationGrid: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {ILLUSTRATION_ITEMS.map((item, index) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setActiveIndex(index)}
            aria-label={`Ver ${item.title} en grande`}
            className="group text-left space-y-3 cursor-pointer"
          >
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-surface">
              <img
                src={item.thumb}
                alt={item.alt}
                loading={index < 3 ? 'eager' : 'lazy'}
                decoding="async"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <span className="absolute top-3 right-3 w-8 h-8 rounded-lg bg-chrome/70 backdrop-blur text-chrome-ink inline-flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <Maximize2 className="w-4 h-4" />
              </span>
            </div>

            <div className="space-y-1 px-0.5">
              <span className="text-[10px] uppercase tracking-[0.14em] text-ink/40 block">
                Ilustración digital
              </span>
              <h3 className="font-display font-medium text-base sm:text-lg text-ink leading-snug">
                {item.title}
              </h3>
            </div>
          </button>
        ))}
      </div>

      {activeIndex !== null && ILLUSTRATION_ITEMS[activeIndex] && (
        <ImageViewer
          src={ILLUSTRATION_ITEMS[activeIndex].src}
          alt={ILLUSTRATION_ITEMS[activeIndex].alt}
          title={ILLUSTRATION_ITEMS[activeIndex].title}
          eyebrow="Ilustración digital"
          counter={`${String(activeIndex + 1).padStart(2, '0')} / ${String(
            ILLUSTRATION_ITEMS.length
          ).padStart(2, '0')}`}
          description={ILLUSTRATION_ITEMS[activeIndex].description}
          onClose={() => setActiveIndex(null)}
          onPrev={() =>
            setActiveIndex(
              (i) => ((i ?? 0) - 1 + ILLUSTRATION_ITEMS.length) % ILLUSTRATION_ITEMS.length
            )
          }
          onNext={() => setActiveIndex((i) => ((i ?? 0) + 1) % ILLUSTRATION_ITEMS.length)}
        />
      )}
    </>
  );
};
