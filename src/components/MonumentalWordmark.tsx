import React from 'react';

interface MonumentalWordmarkProps {
  className?: string;
  color?: string;
  showAccentDot?: boolean;
}

/**
 * Wordmark arquitectónico edge-to-edge ("JOVAS MOTION") inspirado 1:1 en la silueta
 * monolítica vertical de COSMOS STUDIO (bloques gruesos, esquinas arquitectónicas, 250u alto).
 */
export const MonumentalWordmark: React.FC<MonumentalWordmarkProps> = ({
  className = 'w-full h-auto block',
  color = 'currentColor',
  showAccentDot = true
}) => {
  return (
    <svg
      viewBox="0 0 1380 250"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="JOVAS MOTION"
      role="img"
    >
      {/* J */}
      <path d="M62 0H98V250H10C4 250 0 246 0 240V162H36V214H62V0Z" fill={color} />

      {/* O */}
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M116 0H216V250H116V0ZM152 36V214H180V36H152Z"
        fill={color}
      />

      {/* V */}
      <path d="M234 0H270L288 184L306 0H342L312 250H264L234 0Z" fill={color} />

      {/* A */}
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M360 0H462V250H426V158H396V250H360V0ZM396 36V122H426V36H396Z"
        fill={color}
      />

      {/* S */}
      <path
        d="M480 0H580V74H544V36H516V106H580V250H480V172H516V214H544V142H480V0Z"
        fill={color}
      />

      {/* M */}
      <path
        d="M642 0H684L709 138L734 0H776V250H740V92L720 194H698L678 92V250H642V0Z"
        fill={color}
      />

      {/* O */}
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M794 0H894V250H794V0ZM830 36V214H858V36H830Z"
        fill={color}
      />

      {/* T */}
      <path d="M910 0H1014V36H980V250H944V36H910V0Z" fill={color} />

      {/* I */}
      <rect x="1032" y="0" width="38" height="250" fill={color} />

      {/* O */}
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M1088 0H1188V250H1088V0ZM1124 36V214H1152V36H1124Z"
        fill={color}
      />

      {/* N */}
      <path
        d="M1206 0H1244L1278 158V0H1314V250H1276L1242 92V250H1206V0Z"
        fill={color}
      />

      {/* Cuadrado acento con el degradado rojo -> naranja de la marca */}
      <defs>
        <linearGradient id="jovas-accent-dot" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F0924A" />
          <stop offset="55%" stopColor="#E0642F" />
          <stop offset="100%" stopColor="#C62F38" />
        </linearGradient>
      </defs>
      {showAccentDot && (
        <rect x="1338" y="206" width="42" height="44" fill="url(#jovas-accent-dot)" />
      )}
    </svg>
  );
};
