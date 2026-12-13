import type { CSSProperties, FC } from 'react';

export interface PrismProps {
  animationType?: 'rotate' | '3drotate' | 'hover' | 'static';
  timeScale?: number;
  colors?: string[];
  glow?: number;
  scale?: number;
  height?: number;
  baseWidth?: number;
  hueShift?: number;
  colorFrequency?: number;
  saturation?: number;
  noise?: number;
  offset?: { x?: number; y?: number };
  interactive?: boolean;
  hoverStrength?: number;
  inertia?: number;
  intro?: boolean;
  resolution?: number;
  lightMode?: boolean;
  dpr?: number;
  className?: string;
  style?: CSSProperties;
}

declare const Prism: FC<PrismProps>;

export default Prism;
