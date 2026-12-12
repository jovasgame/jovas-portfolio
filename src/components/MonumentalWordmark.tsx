import React from 'react';

interface MonumentalWordmarkProps {
  className?: string;
  color?: string;
}

/**
 * Wordmark arquitectónico geométrico edge-to-edge ("JOVAS MOTION") inspirado en Cosmos Studio.
 * 100% vector SVG inline: 0 KB de fuente extra, nitidez perfecta en cualquier resolución.
 */
export const MonumentalWordmark: React.FC<MonumentalWordmarkProps> = ({
  className = 'w-full h-auto block',
  color = '#F5F1EB'
}) => {
  // Retícula modular: cada glifo ocupa 100 de ancho x 200 de alto con trazo geométrico de 28u.
  // "J O V A S   M O T I O N" -> 5 letras + espacio(60) + 6 letras = total width 1340
  return (
    <svg
      viewBox="0 0 1380 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="JOVAS MOTION"
      role="img"
    >
      {/* J (x: 0..96) */}
      <path
        d="M68 0H96V166C96 184.778 80.778 200 62 200H34C15.222 200 0 184.778 0 166V132H28V166C28 169.314 30.686 172 34 172H62C65.314 172 68 169.314 68 166V0Z"
        fill={color}
      />

      {/* O (x: 114..216) */}
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M148 0H182C200.778 0 216 15.222 216 34V166C216 184.778 200.778 200 182 200H148C129.222 200 114 184.778 114 166V34C114 15.222 129.222 0 148 0ZM148 28C144.686 28 142 30.686 142 34V166C142 169.314 144.686 172 148 172H182C185.314 172 188 169.314 188 166V34C188 30.686 185.314 28 182 28H148Z"
        fill={color}
      />

      {/* V (x: 232..340) */}
      <path
        d="M232 0H262L286 144L310 0H340L302 200H270L232 0Z"
        fill={color}
      />

      {/* A (x: 354..462) */}
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M390 0H426L462 200H432L424 152H392L384 200H354L390 0ZM408 42L396 124H420L408 42Z"
        fill={color}
      />

      {/* S (x: 478..580) */}
      <path
        d="M512 0H546C564.778 0 580 15.222 580 34V58H552V34C552 30.686 549.314 28 546 28H512C508.686 28 506 30.686 506 34V74C506 77.314 508.686 80 512 80H546C564.778 80 580 95.222 580 114V166C580 184.778 564.778 200 546 200H512C493.222 200 478 184.778 478 166V138H506V166C506 169.314 508.686 172 512 172H546C549.314 172 552 169.314 552 166V114C552 110.686 549.314 108 546 108H512C493.222 108 478 92.778 478 74V34C478 15.222 493.222 0 512 0Z"
        fill={color}
      />

      {/* M (x: 648..776) */}
      <path
        d="M648 0H680L712 118L744 0H776V200H748V64L723 158H701L676 64V200H648V0Z"
        fill={color}
      />

      {/* O (x: 794..896) */}
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M828 0H862C880.778 0 896 15.222 896 34V166C896 184.778 880.778 200 862 200H828C809.222 200 794 184.778 794 166V34C794 15.222 809.222 0 828 0ZM828 28C824.686 28 822 30.686 822 34V166C822 169.314 824.686 172 828 172H862C865.314 172 868 169.314 868 166V34C868 30.686 865.314 28 862 28H828Z"
        fill={color}
      />

      {/* T (x: 912..1016) */}
      <path
        d="M912 0H1016V28H978V200H950V28H912V0Z"
        fill={color}
      />

      {/* I (x: 1034..1064) */}
      <rect x="1034" y="0" width="30" height="200" fill={color} />

      {/* O (x: 1082..1184) */}
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M1116 0H1150C1168.78 0 1184 15.222 1184 34V166C1184 184.778 1168.78 200 1150 200H1116C1097.22 200 1082 184.778 1082 166V34C1082 15.222 1097.22 0 1116 0ZM1116 28C1112.69 28 1110 30.686 1110 34V166C1110 169.314 1112.69 172 1116 172H1150C1153.31 172 1156 169.314 1156 166V34C1156 30.686 1153.31 28 1150 28H1116Z"
        fill={color}
      />

      {/* N (x: 1202..1310) */}
      <path
        d="M1202 0H1232L1282 132V0H1310V200H1280L1230 68V200H1202V0Z"
        fill={color}
      />

      {/* Keyframe cuadrado acento final en #ED8738 */}
      <rect x="1338" y="160" width="40" height="40" fill="#ED8738" />
    </svg>
  );
};
