import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import type { CategorySlug } from '../utils/router';
import { navigateTo } from '../utils/router';
import { ClientWorkGroup, getClientWorks } from '../data/clientWorks';
import { SECTION_INTROS, getClientWorkDetail } from '../data/clientWorkDetails';
import CircularGallery from './CircularGallery';
import { ImageViewer } from './ImageViewer';
import { useCurrentTheme } from '../hooks/useTheme';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { useScrollReveal } from '../hooks/useScrollEffects';

interface ClientWorksSectionProps {
  category: CategorySlug;
}

const SECTION_TITLES: Record<CategorySlug, string> = {
  animacion: 'Piezas de animación por proyecto',
  ilustracion: 'Series y piezas ilustradas',
  'marcas-branding': 'Marcas y proyectos trabajados',
  'modelado-3d': 'Modelados y renders por proyecto',
  fotografia: 'Series y encargos fotográficos'
};

const GROUP_DESCRIPTORS: Record<CategorySlug, string> = {
  animacion: 'Animación 2D/3D y motion graphics',
  ilustracion: 'Ilustración, concept art y personajes',
  'marcas-branding': 'Identidad, empaque y aplicaciones de marca',
  'modelado-3d': 'Modelado, lookdev y renders',
  fotografia: 'Fotografía y dirección de luz'
};

/** Nombres de carpeta que conviene mostrar mejor escritos en pantalla. */
const CLIENT_LABELS: Record<string, string> = {
  'post-socialmedia': 'Post · Social Media',
  'mokup-mending': 'Mockup Mending'
};

const clientLabel = (group: ClientWorkGroup) => CLIENT_LABELS[group.slug] ?? group.client;

const projectHref = (group: ClientWorkGroup) => `/proyecto-3d/${group.id}`;

/** Carrusel en abanico (CircularGallery de React Bits) para una marca. */
const ClientFan: React.FC<{ group: ClientWorkGroup; onOpen: (index: number) => void }> = ({
  group,
  onOpen
}) => {
  const theme = useCurrentTheme();
  const { ref, visible } = useScrollReveal<HTMLDivElement>(0.01);

  const items = useMemo(
    () =>
      group.images.map((image) => ({
        image: image.thumb,
        text: clientLabel(group),
        description: `${clientLabel(group)} · ${group.count} ${group.count === 1 ? 'pieza' : 'piezas'}`,
        alt: image.alt
      })),
    [group]
  );

  return (
    <div
      ref={ref}
      className="relative h-[300px] sm:h-[340px] lg:h-[380px] w-full overflow-hidden rounded-2xl bg-surface"
    >
      {visible && (
        <CircularGallery
          items={items}
          bend={0.6}
          borderRadius={0.06}
          itemSize={1.12}
          itemAspect={1.34}
          gap={0.16}
          wave={0.35}
          fadeEdges={0.08}
          shadow={0.22}
          textColor={theme === 'dark' ? '#F5F1EB' : '#292626'}
          font="500 20px Switzer"
          showTitles
          snap
          intro={false}
          openOnClick={false}
          onItemClick={(_item, index) => onOpen(index)}
        />
      )}
    </div>
  );
};

/** Franja con scroll-snap, usada en pantallas pequeñas (sin WebGL). */
const ClientStrip: React.FC<{ group: ClientWorkGroup; onOpen: (index: number) => void }> = ({
  group,
  onOpen
}) => {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canScroll, setCanScroll] = useState(false);

  const measure = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    setCanScroll(track.scrollWidth > track.clientWidth + 4);
  }, []);

  useEffect(() => {
    measure();
    const onResize = () => measure();
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [measure]);

  const scrollByCard = (direction: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    const first = track.firstElementChild as HTMLElement | null;
    const gap = parseFloat(getComputedStyle(track).columnGap || '0') || 0;
    const step = (first?.offsetWidth ?? track.clientWidth * 0.6) + gap;
    track.scrollBy({ left: step * direction, behavior: 'smooth' });
  };

  return (
    <div className="space-y-3">
      {canScroll && (
        <div className="flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={() => scrollByCard(-1)}
            aria-label={`Ver piezas anteriores de ${clientLabel(group)}`}
            className="w-9 h-9 rounded-full bg-surface text-ink hover:text-accent inline-flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollByCard(1)}
            aria-label={`Ver más piezas de ${clientLabel(group)}`}
            className="w-9 h-9 rounded-full bg-surface text-ink hover:text-accent inline-flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}

      <div
        ref={trackRef}
        className="no-scrollbar flex gap-3 overflow-x-auto snap-x snap-mandatory scroll-smooth"
      >
        {group.images.map((image, imageIndex) => (
          <button
            key={image.full}
            type="button"
            onClick={() => onOpen(imageIndex)}
            aria-label={`Ampliar ${image.alt}`}
            className="group relative snap-start shrink-0 w-[74%] sm:w-[38%] aspect-[4/3] rounded-xl overflow-hidden bg-white cursor-pointer"
          >
            <img
              src={image.thumb}
              alt={image.alt}
              loading="lazy"
              decoding="async"
              width={image.width}
              height={image.height}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
            <span className="absolute top-2.5 right-2.5 w-7 h-7 rounded-lg bg-chrome/70 text-chrome-ink inline-flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <Maximize2 className="w-3.5 h-3.5" />
            </span>
          </button>
        ))}
      </div>
    </div>
  );
};

const ClientWorkBlock: React.FC<{ group: ClientWorkGroup; category: CategorySlug }> = ({
  group,
  category
}) => {
  const isDesktop = useMediaQuery('(min-width: 1024px)');
  const [lightbox, setLightbox] = useState<number | null>(null);
  const detail = getClientWorkDetail(group.id);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div className="space-y-1">
          <div className="flex flex-wrap items-baseline gap-3">
            <h3 className="font-display font-medium text-xl sm:text-2xl lg:text-3xl text-ink leading-tight">
              {clientLabel(group)}
            </h3>
            <span className="text-[11px] uppercase tracking-[0.14em] text-ink/40 tabular">
              {group.count} {group.count === 1 ? 'pieza' : 'piezas'}
            </span>
          </div>
          <p className="text-xs text-ink/50">{GROUP_DESCRIPTORS[category]}</p>
        </div>

        <button
          type="button"
          onClick={() => navigateTo(projectHref(group))}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-surface text-xs font-medium text-ink hover:text-accent transition-colors cursor-pointer"
        >
          <span>Ver proyecto</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {isDesktop ? (
        <ClientFan group={group} onOpen={(index) => setLightbox(index)} />
      ) : (
        <ClientStrip group={group} onOpen={(index) => setLightbox(index)} />
      )}

      {lightbox !== null && (
        <ImageViewer
          src={group.images[lightbox].full}
          alt={group.images[lightbox].alt}
          title={clientLabel(group)}
          eyebrow={GROUP_DESCRIPTORS[category]}
          counter={`${String(lightbox + 1).padStart(2, '0')} / ${String(group.count).padStart(2, '0')}`}
          description={detail?.images?.[lightbox + 1] || detail?.intro || SECTION_INTROS[category]}
          onClose={() => setLightbox(null)}
          onPrev={() => setLightbox((i) => ((i ?? 0) - 1 + group.count) % group.count)}
          onNext={() => setLightbox((i) => ((i ?? 0) + 1) % group.count)}
        />
      )}
    </div>
  );
};

/**
 * Archivo de trabajos reales agrupado por cliente: cada marca muestra su
 * carrusel en abanico, su ficha y el acceso a la página del proyecto.
 */
export const ClientWorksSection: React.FC<ClientWorksSectionProps> = ({ category }) => {
  const groups = getClientWorks(category);
  if (groups.length === 0) return null;

  return (
    <div className="max-w-[1440px] mx-auto space-y-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-2 max-w-3xl">
          <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-accent block">
            ARCHIVO POR CLIENTE
          </span>
          <h2 className="font-display font-medium text-2xl sm:text-4xl text-ink tracking-tight">
            {SECTION_TITLES[category]}
          </h2>
          <p className="text-sm text-ink/60 leading-relaxed">{SECTION_INTROS[category]}</p>
        </div>
        <span className="text-xs text-ink/50 tabular shrink-0">
          {groups.length} {groups.length === 1 ? 'cliente' : 'clientes'} ·{' '}
          {groups.reduce((total, group) => total + group.count, 0)} piezas
        </span>
      </div>

      <div className="space-y-12">
        {groups.map((group) => (
          <ClientWorkBlock key={group.id} group={group} category={category} />
        ))}
      </div>
    </div>
  );
};
