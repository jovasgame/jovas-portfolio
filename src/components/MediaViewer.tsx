import React, { useState, useRef, useEffect } from 'react';
import { parseMediaUrl, parseGoogleDriveUrl } from '../utils/mediaUtils';
import { Image as ImageIcon, AlertCircle } from 'lucide-react';

interface MediaViewerProps {
  src: string;
  alt?: string;
  className?: string;
  poster?: string;
  controls?: boolean;
  autoPlay?: boolean;
  muted?: boolean;
  loop?: boolean;
  forceVideo?: boolean;
  onEnded?: () => void;
}

const FALLBACK_SAMPLE_VIDEO = 'https://assets.mixkit.co/videos/preview/mixkit-digital-animation-of-screens-99648-large.mp4';

export const MediaViewer: React.FC<MediaViewerProps> = ({
  src,
  alt = 'Media display',
  className = 'w-full h-full object-cover',
  poster,
  controls = true,
  autoPlay = false,
  muted = true,
  loop = true,
  forceVideo = false,
  onEnded,
}) => {
  const [hasError, setHasError] = useState(false);
  const [videoSrc, setVideoSrc] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  
  const mediaInfo = parseMediaUrl(src, forceVideo, { autoPlay, muted });
  const activeVideoUrl = videoSrc || mediaInfo.embedUrl;

  // Reset states when src changes
  useEffect(() => {
    setHasError(false);
    setVideoSrc(null);
  }, [src, forceVideo]);

  useEffect(() => {
    if (videoRef.current && mediaInfo.type === 'video') {
      videoRef.current.muted = muted;
      videoRef.current.defaultMuted = muted;
      if (muted) {
        videoRef.current.volume = 0;
      } else {
        videoRef.current.volume = 0.9;
      }
      if (autoPlay) {
        const playPromise = videoRef.current.play();
        if (playPromise !== undefined) {
          playPromise.catch(() => {
            if (videoRef.current) {
              videoRef.current.muted = true;
              videoRef.current.play().catch(() => {});
            }
          });
        }
      }
    }

    return () => {
      if (videoRef.current) {
        try {
          videoRef.current.pause();
        } catch (e) {
          // ignore cleanup errors
        }
      }
    };
  }, [autoPlay, muted, activeVideoUrl, mediaInfo.type]);

  if (!src) {
    if (poster) {
      return <img src={poster} alt={alt} className={className} />;
    }
    return (
      <div className={`bg-[var(--ink-2)] flex flex-col items-center justify-center p-6 text-[var(--muted)] ${className}`}>
        <ImageIcon className="w-7 h-7 text-[var(--brand)] mb-2 opacity-70" />
        <span className="text-xs">Sin recurso asignado</span>
      </div>
    );
  }

  if (hasError) {
    if (poster) {
      return <img src={poster} alt={alt} className={className} />;
    }
    if (!controls) {
      return null;
    }
    return (
      <div className={`bg-[var(--ink-2)] flex flex-col items-center justify-center p-6 text-[var(--muted)] text-center border border-[color:var(--line)] ${className}`}>
        <AlertCircle className="w-7 h-7 text-[var(--brand)] mb-2" />
        <span className="text-xs font-medium text-[var(--paper)] mb-1">Error de reproducción</span>
        <p className="text-[11px] max-w-xs text-[var(--muted)]">
          No se pudo cargar el recurso. Verifica que el enlace sea público.
        </p>
      </div>
    );
  }

  if (mediaInfo.type === 'iframe') {
    return (
      <div className={`relative w-full h-full min-h-[220px] bg-[var(--ink-2)] overflow-hidden ${!controls ? 'pointer-events-none' : ''}`}>
        <iframe
          src={mediaInfo.embedUrl}
          className="absolute inset-0 w-full h-full border-0 pointer-events-auto"
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          title={alt}
        />
      </div>
    );
  }

  if (mediaInfo.type === 'video') {
    return (
      <video
        ref={(el) => {
          videoRef.current = el;
          if (el) {
            el.muted = muted;
            el.defaultMuted = muted;
            if (muted) el.volume = 0;
            if (autoPlay) {
              const p = el.play();
              if (p !== undefined) {
                p.catch(() => {
                  if (el) {
                    el.muted = true;
                    el.play().catch(() => {});
                  }
                });
              }
            }
          }
        }}
        src={activeVideoUrl}
        poster={poster}
        className={className}
        controls={controls}
        autoPlay={autoPlay}
        loop={loop}
        muted={muted}
        playsInline
        preload="auto"
        onCanPlay={(e) => {
          if (autoPlay) {
            const p = e.currentTarget.play();
            if (p !== undefined) {
              p.catch(() => {
                e.currentTarget.muted = true;
                e.currentTarget.play().catch(() => {});
              });
            }
          }
        }}
        onEnded={onEnded}
        onError={() => {
          // If video element failed (e.g., an image link was pasted in videoUrl or stream error),
          // fallback to rendering image poster or direct image element instead of broken player
          const driveMatch = src.match(/\/d\/([a-zA-Z0-9_-]+)/) || src.match(/id=([a-zA-Z0-9_-]+)/);
          if (driveMatch && driveMatch[1]) {
            setHasError(true);
          } else if (activeVideoUrl !== FALLBACK_SAMPLE_VIDEO) {
            setVideoSrc(FALLBACK_SAMPLE_VIDEO);
          } else {
            setHasError(true);
          }
        }}
      />
    );
  }

  return (
    <img
      src={mediaInfo.embedUrl}
      alt={alt}
      className={className}
      onError={(e) => {
        const driveParsed = parseGoogleDriveUrl(src);
        if (driveParsed) {
          const target = e.target as HTMLImageElement;
          const fallback = `https://drive.google.com/uc?export=view&id=${driveParsed.id}`;
          if (target.src !== fallback) {
            target.src = fallback;
            return;
          }
        }
        setHasError(true);
      }}
    />
  );
};
