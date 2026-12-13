import React, { useState } from 'react';
import { Images, Layers, Save } from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';
import { CATEGORY_DEFINITIONS, CategorySlug } from '../../utils/router';
import { ImageUploader } from '../ImageUploader';
import { WorkImagePicker } from './WorkImagePicker';

const DEFAULT_PREVIEWS: Record<CategorySlug, string> = {
  animacion: '/images/extracted-01.jpg',
  ilustracion: '/images/extracted-02.jpg',
  'marcas-branding': '/images/extracted-02.jpg',
  'modelado-3d': '/images/extracted-03.jpg',
  fotografia: '/images/extracted-04.jpg'
};

const categoryLabel = (slug: string): string =>
  CATEGORY_DEFINITIONS.find((category) => category.slug === slug)?.shortLabel || slug;
interface ServiceRow {
  image: string;
  title: string;
  description: string;
}

/** Editor de la sección Servicios: imagen, título y descripción por disciplina. */
export const ServiceImagesEditor: React.FC = () => {
  const { brandAssets, updateBrandAssets } = usePortfolio();
  const [rows, setRows] = useState<Record<string, ServiceRow>>(() => {
    const initial: Record<string, ServiceRow> = {};
    CATEGORY_DEFINITIONS.forEach((category) => {
      initial[category.slug] = {
        image: brandAssets.serviceImages?.[category.slug] || DEFAULT_PREVIEWS[category.slug],
        title: brandAssets.serviceTexts?.[category.slug]?.title || '',
        description: brandAssets.serviceTexts?.[category.slug]?.description || ''
      };
    });
    return initial;
  });
  const [saved, setSaved] = useState(false);
  const [pickerFor, setPickerFor] = useState<string | null>(null);

  const update = (slug: string, patch: Partial<ServiceRow>) => {
    setRows((prev) => ({ ...prev, [slug]: { ...prev[slug], ...patch } }));
  };

  const handleSave = (event: React.FormEvent) => {
    event.preventDefault();
    const serviceImages: Record<string, string> = {};
    const serviceTexts: Record<string, { title?: string; description?: string }> = {};
    Object.entries(rows).forEach(([slug, row]) => {
      if (row.image) serviceImages[slug] = row.image;
      if (row.title.trim() || row.description.trim()) {
        serviceTexts[slug] = {
          title: row.title.trim() || undefined,
          description: row.description.trim() || undefined
        };
      }
    });
    updateBrandAssets({ serviceImages, serviceTexts });
    setSaved(true);
    setTimeout(() => setSaved(false), 2200);
  };

  return (
    <form
      onSubmit={handleSave}
      className="p-6 sm:p-8 rounded-none bg-[#292626]/90 backdrop-blur-xl border border-white/10 space-y-6"
    >
      <div className="border-b border-white/10 pb-4">
        <h2 className="font-syne font-bold text-xl text-white flex items-center gap-2">
          <Layers className="w-5 h-5 text-[#ED8738]" />
          Sección Servicios
        </h2>
        <p className="text-xs text-[#F5F1EB]/70 font-mono">
          Cambia la imagen de cada disciplina y, si quieres, su título y descripción. Vacío = texto
          original.
        </p>
      </div>

      <div className="space-y-6">
        {CATEGORY_DEFINITIONS.map((category) => {
          const row = rows[category.slug];
          return (
            <div key={category.slug} className="border border-white/10 bg-white/5 p-4 space-y-3">
              <span className="block text-xs font-mono uppercase text-[#ED8738]">
                {category.index.toString().padStart(2, '0')} · {category.shortLabel}
              </span>

              <ImageUploader
                value={row.image}
                onChange={(url) => update(category.slug, { image: url })}
                allowVideo={false}
                label="Imagen de la disciplina"
              />

              <button
                type="button"
                onClick={() => setPickerFor(category.slug)}
                className="inline-flex items-center gap-2 px-3.5 py-2 bg-white/5 hover:bg-white/10 text-[#ED8738] text-[11px] font-bold border border-[#ED8738]/40 transition-colors cursor-pointer"
              >
                <Images className="w-3.5 h-3.5" />
                Elegir de mis trabajos
              </button>

              <input
                type="text"
                value={row.title}
                onChange={(e) => update(category.slug, { title: e.target.value })}
                placeholder={category.title}
                className="w-full px-4 py-2.5 rounded-none bg-black/40 border border-white/10 text-white text-xs focus:outline-none focus:border-[#ED8738]"
              />
              <textarea
                rows={3}
                value={row.description}
                onChange={(e) => update(category.slug, { description: e.target.value })}
                placeholder={category.description}
                className="w-full px-4 py-2.5 rounded-none bg-black/40 border border-white/10 text-white text-xs leading-relaxed focus:outline-none focus:border-[#ED8738] resize-y"
              />
            </div>
          );
        })}
      </div>

      <div className="flex items-center justify-between gap-4">
        <span className="text-[11px] font-mono text-[#F5F1EB]/50">
          {saved ? 'Servicios actualizados ✓' : 'Los cambios se aplican al guardar'}
        </span>
        <button
          type="submit"
          className="px-6 py-3 rounded-none bg-[#ED8738] text-[#121010] font-black text-xs uppercase hover:scale-105 transition-all cursor-pointer flex items-center gap-2"
        >
          <Save className="w-4 h-4" />
          Guardar Servicios
        </button>
      </div>

      <WorkImagePicker
        open={pickerFor !== null}
        target={pickerFor ? categoryLabel(pickerFor) : ''}
        onClose={() => setPickerFor(null)}
        onSelect={(url) => {
          if (pickerFor) update(pickerFor, { image: url });
        }}
      />
    </form>
  );
};
