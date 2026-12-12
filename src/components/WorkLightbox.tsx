import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react';
import { Project } from '../types';
import { navigateTo } from '../utils/router';
import { ProjectPoster } from './ui/Poster';

interface WorkLightboxProps {
  items: Project[];
  index: number | null;
  onClose: () => void;
  onChange: (index: number) => void;
}

/**
 * Visor a pantalla completa para inspeccionar cada pieza en grande.
 * Teclado: ← → navegar · ESC cerrar.
 */
export const WorkLightbox: React.FC<WorkLightboxProps> = ({
  items,
  index,
  onClose,
  onChange
}) => {
  const open = index !== null && Boolean(items[index]);
  const project = open ? items[index as number] : null;

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowRight') onChange(((index as number) + 1) % items.length);
      if (event.key === 'ArrowLeft') onChange(((index as number) - 1 + items.length) % items.length);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open, index, items.length, onClose, onChange]);

  if (!open || !project) return null;

  const current = index as number;

  return createPortal(
    <div
      className="fixed inset-0 z-[96] flex flex-col bg-[rgba(8,9,10,0.97)] backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} — vista ampliada`}
    >
      <div className="flex items-start justify-between gap-4 border-b border-[color:var(--line)] px-4 py-3 sm:px-8 sm:py-4">
        <div className="min-w-0">
          <div className="flex items-center gap-2 font-mono text-[9.5px] uppercase tracking-[0.16em] text-[var(--muted)]">
            <span className="text-[var(--brand)]">{String(current + 1).padStart(2, '0')}</span>
            <span>/ {String(items.length).padStart(2, '0')}</span>
            <span className="hidden sm:inline">· {project.category}</span>
            <span className="hidden sm:inline">· {project.year}</span>
          </div>
          <h2 className="mt-1 max-w-[70vw] truncate text-[15px] text-[var(--paper)] sm:text-[17px]">
            {project.title.trim()}
          </h2>
        </div>

        <div className="flex items-center gap-2">
          {items.length > 1 && (
            <>
              <button
                type="button"
                onClick={() => onChange((current - 1 + items.length) % items.length)}
                aria-label="Pieza anterior"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[color:var(--line)] text-[var(--paper)] transition-colors hover:border-[rgba(233,230,223,0.3)]"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onChange((current + 1) % items.length)}
                aria-label="Pieza siguiente"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[color:var(--line)] text-[var(--paper)] transition-colors hover:border-[rgba(233,230,223,0.3)]"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar visor"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[color:var(--line)] text-[var(--paper)] transition-colors hover:border-[var(--brand)] hover:text-[var(--brand)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center px-3 py-4 sm:px-8">
        <ProjectPoster
          project={project}
          loading="eager"
          className="max-h-full max-w-full rounded-[10px] object-contain"
        />
      </div>

      <div className="flex flex-col gap-3 border-t border-[color:var(--line)] px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div className="flex flex-wrap items-center gap-2">
          {(project.tags || []).slice(0, 4).map((tag) => (
            <span key={tag} className="tag h-7 border-[rgba(233,230,223,0.14)] text-[11px]">
              {tag}
            </span>
          ))}
          {project.description && (
            <span className="text-[12px] text-[var(--muted)] sm:ml-2">{project.description}</span>
          )}
        </div>

        <button
          type="button"
          onClick={() => {
            onClose();
            navigateTo(`/proyecto/${encodeURIComponent(project.id)}`);
          }}
          className="btn btn-paper h-10 shrink-0 px-5 text-[12.5px]"
        >
          Abrir caso completo
          <ArrowUpRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>,
    document.body
  );
};
