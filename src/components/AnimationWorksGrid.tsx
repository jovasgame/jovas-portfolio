import React, { useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import ChromaGrid from './ChromaGrid';
import { Project } from '../types';
import { getDirectThumbnailUrl } from '../utils/mediaUtils';
import { navigateTo } from '../utils/router';
import { useCurrentTheme } from '../hooks/useTheme';
import { ANIMATION_WORKS, AnimationWork } from '../data/animationWorks';

const ACCENTS = ['#ed8738', '#c62f38'];

interface AnimationWorksGridProps {
  projects: Project[];
}

/**
 * Rejilla de Animación: mezcla las piezas de video servidas en local con los
 * proyectos de la base de datos. Las de video abren un reproductor; los
 * proyectos abren su caso de estudio.
 */
export const AnimationWorksGrid: React.FC<AnimationWorksGridProps> = ({ projects }) => {
  const theme = useCurrentTheme();
  const [playing, setPlaying] = useState<AnimationWork | null>(null);

  const items = useMemo(
    () => [
      ...ANIMATION_WORKS.map((work, index) => ({
        image: work.poster,
        title: work.title,
        subtitle: work.subtitle,
        accent: ACCENTS[index % ACCENTS.length],
        alt: work.title
      })),
      ...projects.map((project, index) => ({
        image: getDirectThumbnailUrl(project.imageUrl || project.videoUrl, project.category),
        title: project.title,
        subtitle: `${project.category}${project.year ? ` · ${project.year}` : ''}`,
        accent: ACCENTS[(index + ANIMATION_WORKS.length) % ACCENTS.length],
        alt: project.title
      }))
    ],
    [projects]
  );

  return (
    <>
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
          if (index < ANIMATION_WORKS.length) {
            setPlaying(ANIMATION_WORKS[index]);
            return;
          }
          const project = projects[index - ANIMATION_WORKS.length];
          if (project) navigateTo(`/proyecto/${encodeURIComponent(project.id)}`);
        }}
      />

      {playing &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={playing.title}
            className="fixed inset-0 z-[60] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setPlaying(null)}
          >
            <div
              className="w-full max-w-5xl space-y-3"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.16em] text-[#F5F1EB]/50 block">
                    Animación
                  </span>
                  <h3 className="font-display font-medium text-lg sm:text-2xl text-[#F5F1EB]">
                    {playing.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setPlaying(null)}
                  aria-label="Cerrar video"
                  className="shrink-0 w-10 h-10 inline-flex items-center justify-center bg-white/10 hover:bg-white/20 text-[#F5F1EB] cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <video
                src={playing.src}
                poster={playing.poster}
                controls
                autoPlay
                playsInline
                className="w-full aspect-video object-contain bg-black"
              />

              <p className="text-xs text-[#F5F1EB]/60">{playing.subtitle}</p>
            </div>
          </div>,
          document.body
        )}
    </>
  );
};
