import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowUpRight, Download, X } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollEffects';
import { CERTIFICATES, Certificate } from '../data/certificates';

/**
 * Certificaciones reales del estudio: rejilla de documentos con visor ampliado
 * y enlace al PDF original para verificación.
 */
export const CertificatesSection: React.FC = () => {
  const reveal = useScrollReveal(0.08);
  const [selected, setSelected] = useState<Certificate | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  // Bloqueo de scroll + cierre con Escape mientras el visor está abierto
  useEffect(() => {
    if (!selected) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKeyDown);
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selected]);

  return (
    <div
      id="certificaciones"
      ref={reveal.ref}
      className={`space-y-8 reveal-block ${reveal.visible ? 'is-visible' : ''}`}
    >
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-2">
          <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-accent block">
            CERTIFICACIONES
          </span>
          <h2 className="font-display font-medium text-2xl sm:text-4xl text-ink tracking-tight">
            Formación certificada en diseño, motion y 3D
          </h2>
        </div>
        <span className="text-xs text-ink/50 tabular">
          {CERTIFICATES.length} certificados verificables
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {CERTIFICATES.map((certificate) => (
          <button
            key={certificate.id}
            type="button"
            onClick={() => setSelected(certificate)}
            className="group flex flex-col rounded-2xl bg-surface p-3 text-left transition-transform duration-300 hover:-translate-y-1 cursor-pointer"
            aria-label={`Ver certificado: ${certificate.title}`}
          >
            <div className="aspect-[1.29] w-full overflow-hidden rounded-xl bg-white">
              <img
                src={certificate.thumb}
                alt={`Certificado de ${certificate.title} — ${certificate.issuer}`}
                loading="lazy"
                decoding="async"
                width={600}
                height={464}
                className="w-full h-full object-contain group-hover:scale-[1.02] transition-transform duration-500"
              />
            </div>

            <div className="px-1.5 pt-4 pb-1 space-y-1.5">
              <span className="text-[10px] font-medium uppercase tracking-[0.14em] text-ink/45 block">
                {certificate.issuer} · {certificate.date}
              </span>
              <h3 className="font-display font-medium text-base text-ink leading-snug">
                {certificate.title}
              </h3>
            </div>
          </button>
        ))}
      </div>

      {/* Visor ampliado del certificado (portal a body para que position: fixed
          no herede el containing block de los bloques con transform) */}
      {selected &&
        createPortal(
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
          className="fixed inset-0 z-50 bg-chrome/95 flex items-center justify-center p-4"
          onClick={() => setSelected(null)}
        >
          <div
            className="relative w-full max-w-5xl max-h-[92vh] flex flex-col rounded-2xl bg-chrome overflow-hidden"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="shrink-0 px-5 py-4 flex flex-wrap items-center justify-between gap-3 border-b border-chrome-line">
              <div className="min-w-0">
                <span className="text-[10px] uppercase tracking-[0.14em] text-chrome-ink/50 block">
                  {selected.issuer} · {selected.date}
                </span>
                <h3 className="font-display font-medium text-base text-chrome-ink truncate">
                  {selected.title}
                </h3>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={selected.pdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-chrome-soft text-xs font-medium text-chrome-ink hover:text-accent transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Abrir PDF</span>
                </a>
                <button
                  ref={closeRef}
                  type="button"
                  onClick={() => setSelected(null)}
                  aria-label="Cerrar certificado"
                  className="w-9 h-9 rounded-xl bg-chrome-soft text-chrome-ink hover:text-accent inline-flex items-center justify-center transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="flex-1 min-h-0 bg-white overflow-auto flex items-center justify-center">
              <img
                src={selected.image}
                alt={`Certificado de ${selected.title} — ${selected.issuer}`}
                className="max-h-full w-auto max-w-full object-contain"
              />
            </div>
          </div>
        </div>,
          document.body
        )}
    </div>
  );
};
