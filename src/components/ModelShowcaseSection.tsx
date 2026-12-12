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

const MODELS: Model3DItem[] = [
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
  const [selected, setSelected] = useState<Model3DItem>(MODELS[0]);
  const [autoRotate, setAutoRotate] = useState(true);
  const [environment, setEnvironment] = useState<Model3DItem['environmentPreset']>(
    MODELS[0].environmentPreset || 'studio'
  );

  return (
    <div id="visores-3d">
      <div className="flex flex-col justify-between gap-4 border-b border-[color:var(--line)] pb-4 sm:flex-row sm:items-center">
        <p className="max-w-[52ch] text-[12.5px] leading-relaxed text-[var(--muted)]">
          Activos tridimensionales PBR en formato GLB. Arrastra para rotar y usa la rueda o el pellizco
          para acercar.
        </p>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setAutoRotate((prev) => !prev)}
            className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-2 font-mono text-[8.5px] uppercase tracking-[0.12em] transition-colors ${
              autoRotate
                ? 'border-[var(--brand)] text-[var(--brand)]'
                : 'border-[color:var(--line)] text-[var(--muted)] hover:text-[var(--paper)]'
            }`}
          >
            <RotateCw className="h-3 w-3" />
            {autoRotate ? 'Rotación activa' : 'Rotación en pausa'}
          </button>

          <label className="inline-flex items-center gap-2 rounded-full border border-[color:var(--line)] px-3 py-2">
            <Sun className="h-3 w-3 text-[var(--brand)]" />
            <span className="sr-only">Iluminación</span>
            <select
              value={environment}
              onChange={(event) => setEnvironment(event.target.value as Model3DItem['environmentPreset'])}
              className="bg-transparent font-mono text-[8.5px] uppercase tracking-[0.12em] text-[var(--paper)] outline-none"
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

      <div className="mt-5 grid items-stretch gap-4 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="border-t border-[color:var(--line)]">
            {MODELS.map((model, index) => {
              const isActive = selected.id === model.id;
              return (
                <button
                  key={model.id}
                  type="button"
                  onClick={() => {
                    setSelected(model);
                    if (model.environmentPreset) setEnvironment(model.environmentPreset);
                  }}
                  className={`block w-full border-b border-[color:var(--line)] p-4 text-left transition-colors sm:p-5 ${
                    isActive ? 'bg-[rgba(233,230,223,0.04)]' : 'hover:bg-[rgba(233,230,223,0.02)]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 font-mono text-[8.5px] uppercase tracking-[0.14em] text-[var(--muted)]">
                    <span>{String(index + 1).padStart(2, '0')}</span>
                    <span>{model.category}</span>
                  </div>
                  <div
                    className={`mt-1.5 text-[14px] transition-colors ${
                      isActive ? 'text-[var(--paper)]' : 'text-[rgba(233,230,223,0.7)]'
                    }`}
                  >
                    {model.name}
                  </div>
                  <p className="mt-1 text-[11.5px] leading-relaxed text-[var(--muted)]">
                    {model.description}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="mt-4 rounded-[12px] border border-[color:var(--line)] p-4">
            <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-[var(--muted)]">
              Cómo interactuar
            </span>
            <p className="mt-1.5 text-[11.5px] leading-relaxed text-[var(--muted)]">
              Arrastra para rotar 360°, usa la rueda para zoom y cambia la iluminación para revisar los
              mapas PBR.
            </p>
          </div>
        </div>

        <div className="relative flex min-h-[420px] flex-col justify-between overflow-hidden rounded-[14px] border border-[color:var(--line)] bg-[var(--ink-2)] sm:min-h-[500px] lg:col-span-8">
          <div className="pointer-events-none absolute left-3 top-3 z-20">
            <span className="rounded-full border border-[color:var(--line)] bg-[rgba(15,16,17,0.7)] px-3 py-1 font-mono text-[8.5px] uppercase tracking-[0.12em] text-[var(--paper)] backdrop-blur">
              {selected.name}
            </span>
          </div>

          <React.Suspense
            fallback={
              <div className="flex min-h-[420px] w-full items-center justify-center font-mono text-[9px] uppercase tracking-[0.16em] text-[var(--muted)] sm:min-h-[500px]">
                Cargando motor WebGL…
              </div>
            }
          >
            <ModelViewer
              key={selected.id}
              url={selected.url}
              height="100%"
              width="100%"
              autoFrame
              autoRotate={autoRotate}
              autoRotateSpeed={0.4}
              environmentPreset={environment}
              showScreenshotButton
              enableManualRotation
              enableHoverRotation
              enableMouseParallax
              enableManualZoom
              className="h-full w-full min-h-[420px] sm:min-h-[500px]"
            />
          </React.Suspense>

          <div className="flex items-center justify-between border-t border-[color:var(--line)] bg-[rgba(15,16,17,0.6)] px-4 py-2.5 font-mono text-[8px] uppercase tracking-[0.14em] text-[var(--muted)]">
            <span>Rotación 360° · Zoom · En tiempo real</span>
            <span>GLB / PBR</span>
          </div>
        </div>
      </div>
    </div>
  );
};
