import React, { useState } from 'react';
import { Project } from '../../types';
import { getDirectThumbnailUrl } from '../../utils/mediaUtils';

interface ProjectPosterProps {
  project: Pick<Project, 'imageUrl' | 'videoUrl' | 'category' | 'title'>;
  alt?: string;
  className?: string;
  loading?: 'eager' | 'lazy';
  fetchPriority?: 'high' | 'low' | 'auto';
}

/**
 * Poster de proyecto con resolución máxima de YouTube y fallback automático.
 */
export const ProjectPoster: React.FC<ProjectPosterProps> = ({
  project,
  alt,
  className = '',
  loading = 'lazy',
  fetchPriority
}) => {
  const base = getDirectThumbnailUrl(project.imageUrl || project.videoUrl, project.category);
  const hd = base.includes('img.youtube.com/vi/') && base.endsWith('/hqdefault.jpg')
    ? base.replace('/hqdefault.jpg', '/maxresdefault.jpg')
    : base;
  // Los Shorts de YouTube llegan con barras negras laterales dentro del frame 16:9:
  // se recorta el poster para que la pieza llene la tarjeta.
  const isVertical = /\/shorts\//i.test(project.videoUrl || '');
  const [src, setSrc] = useState(hd);

  return (
    <img
      src={src}
      alt={alt || project.title}
      loading={loading}
      decoding="async"
      fetchPriority={fetchPriority}
      onError={() => {
        if (src !== base) setSrc(base);
      }}
      className={`${className} ${isVertical ? 'poster-crop' : ''}`}
    />
  );
};
