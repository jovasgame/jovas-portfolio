import React from 'react';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { CLIENT_WORKS } from '../data/clientWorks';
import { getClientWorkDetail, SECTION_INTROS } from '../data/clientWorkDetails';
import { getCategoryMeta, navigateTo } from '../utils/router';
import { ArchiveGallery } from '../components/ArchiveGallery';

interface ClientProjectPageProps {
  groupId: string;
}

/**
 * Página de proyecto del archivo por cliente: galería destacada con selector de
 * miniaturas, ficha editorial del trabajo y acceso al resto de la disciplina.
 */
export const ClientProjectPage: React.FC<ClientProjectPageProps> = ({ groupId }) => {
  const group = CLIENT_WORKS.find((item) => item.id === groupId);
  const meta = group ? getCategoryMeta(group.category) : undefined;

  if (!group || !meta) {
    return (
      <div className="bg-paper text-ink min-h-[60vh] flex items-center justify-center px-4">
        <div className="text-center space-y-4 max-w-md">
          <span className="text-[11px] uppercase tracking-[0.16em] text-accent block">
            PROYECTO NO DISPONIBLE
          </span>
          <h1 className="font-display font-medium text-2xl sm:text-4xl text-ink">
            No encontramos este proyecto en el archivo
          </h1>
          <button
            type="button"
            onClick={() => navigateTo('/trabajos')}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl accent-gradient text-accent-ink hover:bg-none hover:bg-ink hover:text-paper font-semibold text-sm transition-colors cursor-pointer"
          >
            Ver archivo completo
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    );
  }

  const detail = getClientWorkDetail(group.id);
  const intro = detail?.intro || SECTION_INTROS[group.category];
  const clientName = group.client;

  return (
    <div className="bg-transparent text-ink">
      <section className="pt-8 sm:pt-12 pb-16 sm:pb-24 px-3 sm:px-5">
        <div className="max-w-[1440px] mx-auto space-y-10 sm:space-y-14">
          {/* Migas de pan */}
          <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-3 text-xs text-ink/60">
            <button
              type="button"
              onClick={() => navigateTo(`/categoria/${group.category}`)}
              className="inline-flex items-center gap-1.5 hover:text-accent transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{meta.shortLabel}</span>
            </button>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => navigateTo('/trabajos')}
                className="hover:text-accent transition-colors cursor-pointer"
              >
                Trabajos
              </button>
              <span className="text-ink/30">/</span>
              <span className="text-ink">{clientName}</span>
            </div>
          </div>

          {/* Cabecera editorial */}
          <div className="max-w-4xl mx-auto text-center space-y-5">
            <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-accent block">
              {meta.title}
            </span>
            <h1 className="font-display font-medium text-4xl sm:text-6xl lg:text-[68px] leading-[1.03] tracking-[-0.038em] text-ink">
              {clientName}
            </h1>
            <p className="text-sm sm:text-base text-ink/70 max-w-2xl mx-auto leading-relaxed">
              {intro}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-1 text-xs text-ink/50 tabular">
              <span>
                {group.count} {group.count === 1 ? 'pieza' : 'piezas'}
              </span>
              <span className="text-ink/25">·</span>
              <span>{meta.shortLabel}</span>
            </div>
          </div>

          {/* Galería destacada + miniaturas */}
          <div className="max-w-6xl mx-auto">
            <ArchiveGallery
              images={group.images.map((image) => ({
                full: image.full,
                thumb: image.thumb,
                alt: image.alt
              }))}
              client={clientName}
              descriptions={detail?.images}
              fallbackDescription={intro}
            />
          </div>

          {/* Cierre */}
          <div className="max-w-6xl mx-auto rounded-[24px] bg-surface p-7 sm:p-10 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div className="space-y-1.5">
              <h2 className="font-display font-medium text-xl sm:text-2xl text-ink">
                ¿Necesitas una pieza con este nivel de acabado?
              </h2>
              <p className="text-sm text-ink/60">
                Cuéntame el objetivo y el formato; respondo con alcance, hitos y plazo.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => navigateTo('/', 'contacto')}
                className="inline-flex items-center justify-center rounded-xl accent-gradient text-accent-ink hover:bg-none hover:bg-ink hover:text-paper font-semibold text-sm px-6 py-3.5 transition-colors cursor-pointer"
              >
                Cotizar proyecto
              </button>
              <button
                type="button"
                onClick={() => navigateTo(`/categoria/${group.category}`)}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-paper border border-line hover:border-accent text-sm font-medium text-ink hover:text-accent transition-colors cursor-pointer"
              >
                <span>Ver {meta.shortLabel}</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
