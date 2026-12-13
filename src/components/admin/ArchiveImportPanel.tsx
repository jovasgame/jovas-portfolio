import React, { useMemo, useState } from 'react';
import { Download, Star } from 'lucide-react';
import { usePortfolio } from '../../context/PortfolioContext';
import { CLIENT_WORKS, ClientWorkGroup } from '../../data/clientWorks';
import { ILLUSTRATION_ITEMS } from '../../data/illustrations';
import { PHOTOGRAPHY_ITEMS } from '../../data/photography';
import type { CategorySlug } from '../../utils/router';
import type { ProjectCategory } from '../../types';

const CATEGORY_MAP: Record<CategorySlug, ProjectCategory> = {
  animacion: 'Animación',
  ilustracion: 'Ilustración',
  'marcas-branding': 'Marcas & Branding',
  'modelado-3d': 'Modelado 3D',
  fotografia: 'Fotografía'
};

const DISCIPLINE_LABEL: Record<CategorySlug, string> = {
  animacion: 'Animación',
  ilustracion: 'Ilustración',
  'marcas-branding': 'Branding',
  'modelado-3d': 'Modelado 3D',
  fotografia: 'Fotografía'
};

interface ImportDraft {
  title: string;
  category: ProjectCategory;
  description: string;
  imageUrl: string;
  galleryUrls: string[];
  tags: string[];
  client?: string;
  year: string;
}

const groupDraft = (group: ClientWorkGroup): ImportDraft => ({
  title: group.client,
  category: CATEGORY_MAP[group.category] || 'Animación',
  description: `${DISCIPLINE_LABEL[group.category]} · ${group.count} piezas del archivo por cliente.`,
  imageUrl: group.images[0]?.full || '',
  galleryUrls: group.images.map((image) => image.full),
  tags: [DISCIPLINE_LABEL[group.category], 'Archivo'],
  client: group.client,
  year: '2024'
});

/**
 * Importador del archivo que vive en el código (abanicos por cliente,
 * ilustraciones y fotografías) para convertirlo en proyectos editables.
 */
export const ArchiveImportPanel: React.FC = () => {
  const { projects, addProject } = usePortfolio();
  const [imported, setImported] = useState<string | null>(null);

  const existingTitles = useMemo(
    () => new Set(projects.map((project) => project.title.trim().toLowerCase())),
    [projects]
  );

  const pendingGroups = useMemo(
    () => CLIENT_WORKS.filter((group) => !existingTitles.has(group.client.trim().toLowerCase())),
    [existingTitles]
  );

  const pendingIllustrations = useMemo(
    () => ILLUSTRATION_ITEMS.filter((item) => !existingTitles.has(item.title.trim().toLowerCase())),
    [existingTitles]
  );

  const pendingPhotos = useMemo(
    () => PHOTOGRAPHY_ITEMS.filter((item) => !existingTitles.has(item.title.trim().toLowerCase())),
    [existingTitles]
  );

  const runImport = (kind: 'groups' | 'illustrations' | 'photos') => {
    if (kind === 'groups') {
      pendingGroups.forEach((group) => addProject({ ...groupDraft(group), featured: false, showInHome: false }));
      setImported(`${pendingGroups.length} proyectos de cliente importados. Desmarca "En inicio" o la estrella para elegir qué se ve.`);
      return;
    }
    if (kind === 'illustrations') {
      pendingIllustrations.forEach((item) =>
        addProject({
          title: item.title,
          category: 'Ilustración',
          description: item.description,
          imageUrl: item.src,
          galleryUrls: [item.src],
          tags: ['Ilustración digital', 'Archivo'],
          client: 'Archivo JOVAS',
          year: '2024',
          featured: false,
          showInHome: false
        })
      );
      setImported(`${pendingIllustrations.length} ilustraciones importadas.`);
      return;
    }
    pendingPhotos.forEach((item) =>
      addProject({
        title: item.title,
        category: 'Fotografía',
        description: item.description,
        imageUrl: item.src,
        galleryUrls: [item.src],
        tags: ['Fotografía', 'Archivo'],
        client: 'Archivo JOVAS',
        year: '2024',
        featured: false,
        showInHome: false
      })
    );
    setImported(`${pendingPhotos.length} fotografías importadas.`);
  };

  const total = pendingGroups.length + pendingIllustrations.length + pendingPhotos.length;

  return (
    <div className="bg-[#292626]/90 border border-white/10 p-5 sm:p-6 space-y-4 backdrop-blur-xl">
      <div className="flex items-start gap-3">
        <Star className="w-4 h-4 text-[#ED8738] fill-current shrink-0 mt-0.5" />
        <div className="flex-1">
          <h3 className="font-bold text-white text-sm">
            Archivo en código → proyectos editables
          </h3>
          <p className="text-[11px] leading-relaxed text-[#F5F1EB]/70 mt-1">
            Los abanicos por cliente, las 12 ilustraciones y las 15 fotografías viven fijos en el
            código. Impórtalos aquí y pasarán a ser proyectos normales: podrás cambiar título,
            imágenes, texto y decidir si salen en el inicio. Se importan una sola vez (se omiten los
            que ya existan por nombre).
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <button
          type="button"
          onClick={() => runImport('groups')}
          disabled={pendingGroups.length === 0}
          className="flex items-center justify-center gap-2 px-4 py-3 bg-white/5 hover:bg-white/10 disabled:opacity-40 disabled:cursor-not-allowed text-white text-xs font-bold border border-white/10 transition-colors cursor-pointer"
        >
          <Download className="w-3.5 h-3.5 text-[#ED8738]" />
          Clientes ({pendingGroups.length})
        </button>
        <button
          type="button"
          onClick={() => runImport('illustrations')}
          disabled={pendingIllustrations.length === 0}
          className="flex items-center justify-center gap-2 px-4 py-3 bg-white/5 hover:bg-white/10 disabled:opacity-40 disabled:cursor-not-allowed text-white text-xs font-bold border border-white/10 transition-colors cursor-pointer"
        >
          <Download className="w-3.5 h-3.5 text-[#ED8738]" />
          Ilustraciones ({pendingIllustrations.length})
        </button>
        <button
          type="button"
          onClick={() => runImport('photos')}
          disabled={pendingPhotos.length === 0}
          className="flex items-center justify-center gap-2 px-4 py-3 bg-white/5 hover:bg-white/10 disabled:opacity-40 disabled:cursor-not-allowed text-white text-xs font-bold border border-white/10 transition-colors cursor-pointer"
        >
          <Download className="w-3.5 h-3.5 text-[#ED8738]" />
          Fotografías ({pendingPhotos.length})
        </button>
      </div>

      <p className="text-[11px] font-mono text-[#F5F1EB]/50">
        {imported || `${total} piezas pendientes de importar`}
      </p>
    </div>
  );
};
