import React, { useState } from 'react';
import { Save } from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';
import { DEFAULT_SITE_TEXTS } from '../../data/siteTexts';

const FIELDS: { key: keyof typeof DEFAULT_SITE_TEXTS; label: string; rows: number }[] = [
  { key: 'enfoqueTitle', label: 'Inicio · Titular del bloque ENFOQUE', rows: 2 },
  { key: 'enfoqueBody1', label: 'Inicio · ENFOQUE párrafo 1', rows: 4 },
  { key: 'enfoqueBody2', label: 'Inicio · ENFOQUE párrafo 2', rows: 4 },
  { key: 'aboutTitle', label: 'Inicio · Titular "Sobre el estudio"', rows: 2 },
  { key: 'aboutBody', label: 'Inicio · Texto "Sobre el estudio"', rows: 5 }
];

/** Editor de los textos de la página de inicio (se guardan con brandAssets). */
export const SiteTextsEditor: React.FC = () => {
  const { brandAssets, updateBrandAssets } = usePortfolio();
  const [form, setForm] = useState({ ...DEFAULT_SITE_TEXTS, ...(brandAssets.siteTexts || {}) });
  const [saved, setSaved] = useState(false);

  const handleSave = (event: React.FormEvent) => {
    event.preventDefault();
    updateBrandAssets({ siteTexts: form });
    setSaved(true);
    setTimeout(() => setSaved(false), 2200);
  };

  return (
    <form
      onSubmit={handleSave}
      className="p-6 sm:p-8 rounded-none bg-[#292626]/90 backdrop-blur-xl border border-white/10 space-y-5"
    >
      <div className="border-b border-white/10 pb-4">
        <h2 className="font-syne font-bold text-xl text-white">Textos de la Página de Inicio</h2>
        <p className="text-xs text-[#F5F1EB]/70 font-mono">
          Todo el copy del inicio es editable. Se publica al guardar y sincronizar.
        </p>
      </div>

      {FIELDS.map((field) => (
        <div key={field.key}>
          <label className="block text-xs font-mono uppercase text-[#F5F1EB]/70 mb-2">
            {field.label}
          </label>
          <textarea
            rows={field.rows}
            value={form[field.key]}
            onChange={(e) => setForm((prev) => ({ ...prev, [field.key]: e.target.value }))}
            className="w-full px-4 py-3 rounded-none bg-black/40 border border-white/10 text-white text-xs leading-relaxed focus:outline-none focus:border-[#ED8738] resize-y"
          />
        </div>
      ))}

      <div className="flex items-center justify-between gap-4 pt-2">
        <span className="text-[11px] font-mono text-[#F5F1EB]/50">
          {saved ? 'Textos actualizados ✓' : 'Los cambios se aplican al guardar'}
        </span>
        <button
          type="submit"
          className="px-6 py-3 rounded-none bg-[#ED8738] text-[#121010] font-black text-xs uppercase hover:scale-105 transition-all cursor-pointer flex items-center gap-2"
        >
          <Save className="w-4 h-4" />
          Guardar Textos
        </button>
      </div>
    </form>
  );
};
