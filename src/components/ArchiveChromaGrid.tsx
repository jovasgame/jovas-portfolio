import React, { useMemo } from 'react';
import ChromaGrid from './ChromaGrid';
import { Project } from '../types';
import { getDirectThumbnailUrl } from '../utils/mediaUtils';
import { navigateTo } from '../utils/router';
import { useCurrentTheme } from '../hooks/useTheme';

/** Acentos de marca: naranja y rojo de la paleta. */
const ACCENTS = ['#ed8738', '#c62f38'];

interface ArchiveChromaGridProps {
  projects: Project[];
}

/**
 * Rejilla del archivo completo de trabajos. Usa ChromaGrid de React Bits sin el
 * efecto de color sobre la imagen: solo los marcos se encienden con el acento
 * naranja/rojo al acercar el cursor.
 */
export const ArchiveChromaGrid: React.FC<ArchiveChromaGridProps> = ({ projects }) => {
  const theme = useCurrentTheme();

  const items = useMemo(
    () =>
      projects.map((project, index) => ({
        image: getDirectThumbnailUrl(project.imageUrl || project.videoUrl, project.category),
        title: project.title,
        subtitle: `${project.category}${project.year ? ` · ${project.year}` : ''}`,
        accent: ACCENTS[index % ACCENTS.length],
        alt: project.title
      })),
    [projects]
  );

  return (
    <ChromaGrid
      items={items}
      columns={3}
      minCardWidth={260}
      gap={14}
      radius={280}
      softness={0.55}
      grayscale={0}
      dim={0}
      glow={0}
      borderGlow={1}
      aspectRatio="16 / 10"
      cardRadius={18}
      theme={theme === 'dark' ? 'dark' : 'light'}
      onItemClick={(_item, index) => {
        const project = projects[index];
        if (project) navigateTo(`/proyecto/${encodeURIComponent(project.id)}`);
      }}
    />
  );
};
