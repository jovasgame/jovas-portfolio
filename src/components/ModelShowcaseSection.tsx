import React, { useState } from 'react';
import { RotateCw, Sun } from 'lucide-react';

const ModelViewer = React.lazy(() => import('./ModelViewer'));

export interface Model3DItem {
  id: string;
  name: string;
  category: string;
  url: string;
  description: string;
  environmentPreset?: 'forest' | 'sunset' | 'dawn' | 'night' | 'warehouse' | 'apartment' | 'studio' | 'city' | 'park' | 'lobby';
}

const STATIC_3D_MODELS: Model3DItem[] = [
  {
    id: 'topo-model',
    name: 'Modelo Topográfico (TOPO)',
    category: 'Terreno 3D PBR',
    url: '/models/TOPO.glb',
    description: 'Malla tridimensional de elevación topográfica con materiales PBR en tiempo real.',
    environmentPreset: 'studio'
  },
  {
    id: 'robot-model',
    name: 'Robot Mech 3D',
    category: 'Hard-Surface / Personaje',
    url: '/models/ROBOT.glb',
    description: 'Modelo 3D articulado de robot mecha con materiales metálicos y mapas de rugosidad.',
    environmentPreset: 'warehouse'
  },
  {
    id: 'martillo-model',
    name: 'Martillo 3D PBR',
    category: 'Utilería / Prop',
    url: '/models/Martillo.glb',
    description: 'Activo 3D de prop optimizado con sombreado PBR y relieve para inspección interactiva.',
    environmentPreset: 'sunset'
  }
];

export const ModelShowcaseSection: React.FC = () => {
  const [selectedModel, setSelectedModel] = useState<Model3DItem>(STATIC_3D_MODELS[0]);
  const [autoRotate, setAutoRotate] = useState<boolean>(true);
  const [environmentPreset, setEnvironmentPreset] = useState<
    'forest' | 'sunset' | 'dawn' | 'night' | 'warehouse' | 'apartment' | 'studio' | 'city' | 'park' | 'lobby'
  >(STATIC_3D_MODELS[0].environmentPreset || 'studio');

  return (
    <div id="visores-3d" className="space-y-6">
      {/* Controles planos */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#F5F1EB]/15">
        <p className="text-xs sm:text-sm text-[#F5F1EB]/70">
          Activos tridimensionales PBR en formato GLB. Arrastra para rotar y usa la rueda para acercar.
        </p>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setAutoRotate((prev) => !prev)}
            className={`px-3.5 py-2 text-xs font-medium flex items-center gap-2 border transition-colors cursor-pointer ${
              autoRotate
                ? 'border-[#ED8738] text-[#ED8738] bg-[#121010]'
                : 'border-[#F5F1EB]/20 text-[#F5F1EB]/75 hover:border-[#F5F1EB]/40'
            }`}
          >
            <RotateCw className="w-3.5 h-3.5" />
            <span>{autoRotate ? 'Rotación automática: Activa' : 'Rotación automática: Pausa'}</span>
          </button>

          <label className="flex items-center gap-2 bg-[#121010] px-3 py-2 border border-[#F5F1EB]/20 text-xs text-[#F5F1EB]">
            <Sun className="w-3.5 h-3.5 text-[#ED8738]" />
            <span className="sr-only">Iluminación</span>
            <select
              value={environmentPreset}
              onChange={(e) => setEnvironmentPreset(e.target.value as any)}
              className="bg-[#121010] text-xs text-[#F5F1EB] focus:outline-none cursor-pointer"
            >
              <option value="studio">Luz: Estudio</option>
              <option value="warehouse">Luz: Industrial</option>
              <option value="city">Luz: Ciudad</option>
              <option value="sunset">Luz: Atardecer</option>
              <option value="forest">Luz: Exterior</option>
            </select>
          </label>
        </div>
      </div>

      {/* Selector de modelos + Viewport 3D plano en #121010 */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-4 border-t border-[#F5F1EB]/15 divide-y divide-[#F5F1EB]/15">
          {STATIC_3D_MODELS.map((item, idx) => {
            const active = selectedModel.id === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setSelectedModel(item);
                  if (item.environmentPreset) setEnvironmentPreset(item.environmentPreset);
                }}
                className={`w-full p-5 text-left transition-colors cursor-pointer block border-l-2 ${
                  active
                    ? 'bg-[#121010] border-l-[#ED8738] text-[#F5F1EB]'
                    : 'bg-transparent border-l-transparent text-[#F5F1EB]/75 hover:bg-[#121010]/60'
                }`}
              >
                <div className="flex items-center justify-between text-xs text-[#F5F1EB]/55 tabular mb-1">
                  <span>0{idx + 1}</span>
                  <span>{item.category}</span>
                </div>
                <div className="font-display font-medium text-base text-[#F5F1EB] mb-1">
                  {item.name}
                </div>
                <p className="text-xs text-[#F5F1EB]/65 leading-relaxed">{item.description}</p>
              </button>
            );
          })}
        </div>

        <div className="lg:col-span-8 bg-[#121010] border border-[#F5F1EB]/15 overflow-hidden relative min-h-[420px] sm:min-h-[500px] flex flex-col justify-between">
          <div className="absolute top-3 left-3 z-20 pointer-events-none">
            <span className="px-3 py-1 bg-[#121010]/90 border border-[#F5F1EB]/20 text-[11px] font-medium text-[#ED8738] inline-block">
              {selectedModel.name}
            </span>
          </div>

          <React.Suspense
            fallback={
              <div className="w-full h-full min-h-[420px] sm:min-h-[500px] flex items-center justify-center text-xs text-[#F5F1EB]/70">
                Cargando motor WebGL...
              </div>
            }
          >
            <ModelViewer
              key={selectedModel.id}
              url={selectedModel.url}
              height="100%"
              width="100%"
              autoFrame={true}
              autoRotate={autoRotate}
              autoRotateSpeed={0.4}
              environmentPreset={environmentPreset}
              showScreenshotButton={true}
              enableManualRotation={true}
              enableHoverRotation={true}
              enableMouseParallax={true}
              enableManualZoom={true}
              className="w-full h-full min-h-[420px] sm:min-h-[500px]"
            />
          </React.Suspense>

          <div className="px-4 py-2.5 border-t border-[#F5F1EB]/12 bg-[#121010] text-[11px] text-[#F5F1EB]/55 flex items-center justify-between">
            <span>Arrastra para rotar 360° · Rueda o pellizco para zoom</span>
            <span className="tabular">GLB / PBR</span>
          </div>
        </div>
      </div>
    </div>
  );
};
