import type { BrandAssets, SiteTexts } from '../types';

/** Textos por defecto de la página de inicio (editables desde el panel). */
export const DEFAULT_SITE_TEXTS: SiteTexts = {
  enfoqueTitle: 'Resuelvo piezas gráficas complejas, del concepto al render final.',
  enfoqueBody1:
    'Llevo más de diez años resolviendo problemas gráficos para marcas: spots, identidades animadas, ilustración, empaque, modelado 3D y fotografía. Cuando una pieza necesita varias disciplinas a la vez, la dirijo yo de principio a fin.',
  enfoqueBody2:
    'Mi trabajo es traducir una necesidad de comunicación en una solución que se pueda producir: elijo la técnica, defino el alcance y entrego archivos listos para pauta, impresión o web, sin depender de tres proveedores distintos.',
  aboutTitle: 'Trabajo solo, con la experiencia de un equipo completo',
  aboutBody:
    'Desde 2016 hago animación, modelado 3D, ilustración, identidad y fotografía para marcas y agencias. No hay intermediarios: hablo contigo, entiendo el problema y ejecuto la pieza completa —del planteamiento gráfico al máster final— con entregas por hitos.'
};

/** Devuelve los textos guardados o los de fábrica. */
export const getSiteTexts = (brandAssets?: BrandAssets): SiteTexts => ({
  ...DEFAULT_SITE_TEXTS,
  ...(brandAssets?.siteTexts || {})
});
