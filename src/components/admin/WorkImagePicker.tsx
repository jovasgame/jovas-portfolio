import React, { useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { Search, X } from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';
import { CLIENT_WORKS } from '../../data/clientWorks';
import { ILLUSTRATION_ITEMS } from '../../data/illustrations';
import { PHOTOGRAPHY_ITEMS } from '../../data/photography';
import { getDirectThumbnailUrl } from '../../utils/mediaUtils';

interface Candidate {
  id: string;
  label: string;
  url: string;
  preview: string;
  source: 'database' | 'code';
}

interface WorkImagePickerProps {
  open: boolean;
  onClose: () => void;
  onSelect: (url: string) => void;
  /** Texto que identifica para qué se elige la imagen */
  target: string;
}

/**
 * Selector de imágenes entre los trabajos reales: los de la base de datos
 * (proyectos) y los insertados en código (archivo por cliente, ilustraciones
 * y fotografías).
 */
export const WorkImagePicker: React.FC<WorkImagePickerProps> = ({ open, onClose, onSelect, target }) => {
  const { projects } = usePortfolio();
  const [query, setQuery] = useState('');
  const [source, setSource] = useState<'all' | 'database' | 'code'>('all');

  const candidates = useMemo<Candidate[]>(() => {
    const fromDb: Candidate[] = projects.map((project) => {
      const url = getDirectThumbnailUrl(project.imageUrl || project.videoUrl, project.category);
      return {
        id: `db-${project.id}`,
        label: project.title,
        url,
        preview: url,
        source: 'database' as const
      };
    });

    const fromClients: Candidate[] = CLIENT_WORKS.flatMap((group) =>
      group.images.map((image, index) => ({
        id: `client-${group.id}-${index}`,
        label: `${group.client} · ${index + 1}`,
        url: image.full,
        preview: image.thumb,
        source: 'code' as const
      }))
    );

    const fromIllustrations: Candidate[] = ILLUSTRATION_ITEMS.map((item) => ({
      id: `ilu-${item.id}`,
      label: item.title,
      url: item.src,
      preview: item.thumb,
      source: 'code' as const
    }));

    const fromPhotos: Candidate[] = PHOTOGRAPHY_ITEMS.map((item) => ({
      id: `foto-${item.id}`,
      label: item.title,
      url: item.src,
      preview: item.src,
      source: 'code' as const
    }));

    return [...fromDb, ...fromClients, ...fromIllustrations, ...fromPhotos];
  }, [projects]);

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    return candidates.filter((candidate) => {
      const matchesSource = source === 'all' || candidate.source === source;
      const matchesTerm = !term || candidate.label.toLowerCase().includes(term);
      return matchesSource && matchesTerm;
    });
  }, [candidates, query, source]);

  if (!open) return null;

  const counts = {
    database: candidates.filter((candidate) => candidate.source === 'database').length,
    code: candidates.filter((candidate) => candidate.source === 'code').length
  };

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Elegir imagen para ${target}`}
      className="fixed inset-0 z-[60] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-5xl max-h-[88vh] flex flex-col bg-[#1b1918] border border-white/15"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 p-5 border-b border-white/10">
          <div>
            <h3 className="font-syne font-bold text-lg text-white">Elegir de mis trabajos</h3>
            <p className="text-[11px] font-mono text-[#F5F1EB]/60 mt-1">
              {target} · {counts.database} en la base de datos · {counts.code} del archivo en código
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar selector"
            className="w-9 h-9 inline-flex items-center justify-center bg-white/5 hover:bg-white/10 text-[#F5F1EB] border border-white/10 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-4 flex flex-wrap items-center gap-3 border-b border-white/10">
          <div className="relative flex-1 min-w-[220px]">
            <input
              type="text"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Buscar por nombre..."
              className="w-full pl-9 pr-4 py-2.5 bg-black/40 border border-white/10 text-white text-xs focus:outline-none focus:border-[#ED8738]"
            />
            <Search className="w-4 h-4 text-[#F5F1EB]/50 absolute left-3 top-2.5" />
          </div>
          <div className="flex items-center gap-2">
            {(
              [
                ['all', `Todo (${candidates.length})`],
                ['database', `Base de datos (${counts.database})`],
                ['code', `En código (${counts.code})`]
              ] as const
            ).map(([value, label]) => (
              <button
                key={value}
                type="button"
                onClick={() => setSource(value)}
                className={`px-3 py-2 text-[11px] font-mono border transition-colors cursor-pointer ${
                  source === value
                    ? 'bg-[#ED8738] text-[#121010] border-[#ED8738] font-bold'
                    : 'bg-white/5 text-[#F5F1EB]/70 border-white/10 hover:text-white'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 min-h-0 overflow-y-auto p-4">
          <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-3">
            {filtered.map((candidate) => (
              <button
                key={candidate.id}
                type="button"
                onClick={() => {
                  onSelect(candidate.url);
                  onClose();
                }}
                title={candidate.label}
                className="group relative aspect-[4/3] overflow-hidden border border-white/10 hover:border-[#ED8738] cursor-pointer bg-black/40"
              >
                <img
                  src={candidate.preview}
                  alt={candidate.label}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <span className="absolute inset-x-0 bottom-0 px-1.5 py-1 bg-black/70 text-[9px] leading-tight text-white/85 truncate">
                  {candidate.label}
                </span>
                {candidate.source === 'database' && (
                  <span className="absolute top-1 left-1 px-1 py-0.5 bg-[#ED8738] text-[8px] font-bold text-[#121010]">
                    DB
                  </span>
                )}
              </button>
            ))}
          </div>

          {filtered.length === 0 && (
            <p className="text-center text-xs font-mono text-[#F5F1EB]/50 py-10">
              Sin resultados para “{query}”.
            </p>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
};
