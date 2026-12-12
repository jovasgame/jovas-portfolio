import React from 'react';
import { usePortfolio } from '../context/PortfolioContext';

const SERVICES = [
  {
    index: '01',
    title: 'Motion Graphics y Spots Comerciales',
    description:
      'Piezas publicitarias 2D y 3D para televisión, pauta digital y pantallas comerciales. Cobertura desde storyboard hasta masters listos para emisión.',
    deliverables: 'Spots 16:9, 1:1 y 9:16 · Paquetes gráficos de campaña'
  },
  {
    index: '02',
    title: 'Identidad en Movimiento y Logos 3D',
    description:
      'Animación de logotipos, aperturas, cierres comerciales y sistemas gráficos modulares con archivos maestros editables.',
    deliverables: 'Intros y bumpers · Logos 3D · Archivos con canal alfa'
  },
  {
    index: '03',
    title: 'Modelado 3D y Activos PBR',
    description:
      'Modelado de producto, objetos, personajes y escenarios en Blender y Cinema 4D con materiales PBR para comercial o web interactiva.',
    deliverables: 'Renders 4K · Secuencias de producto · Exportación GLB'
  },
  {
    index: '04',
    title: 'Dirección de Arte y Arte Conceptual',
    description:
      'Styleframes, ilustración comercial, diseño visual de campaña y guías de iluminación previas a fase de producción.',
    deliverables: 'Styleframes de campaña · Concept art · Diseño de personajes'
  }
];

export const ServicesAndProfileSection: React.FC = () => {
  const { profile } = usePortfolio();

  const bioText =
    profile.bioParagraphs &&
    profile.bioParagraphs.length > 0 &&
    !profile.bioParagraphs.some((p) => /sed insaciable/i.test(p))
      ? profile.bioParagraphs
      : [
          'Soy José Luis Vásquez, motion designer y artista 3D detrás de JOVAS. Durante los últimos diez años he producido animación publicitaria, identidades en movimiento y modelado 3D para marcas comerciales y agencias, integrando dirección visual y ejecución técnica en un solo proceso.',
          'Trabajo de forma directa con equipos de marketing y producción —desde el styleframe inicial hasta el render final en 4K o activos PBR— para entregar piezas claras, consistentes y puntuales.'
        ];

  const scrollToContact = (e: React.MouseEvent) => {
    e.preventDefault();
    const el = document.getElementById('contacto');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="bg-[#F5F1EB] text-[#121010]">
      {/* 02 — SERVICIOS (Bloque claro 30% editorial) */}
      <section id="servicios" className="py-16 sm:py-24 border-t border-[#121010]/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-3">
              <div className="flex items-center gap-2.5 text-xs font-medium uppercase tracking-[0.1em] text-[#292626] tabular">
                <span className="inline-block w-1.5 h-1.5 bg-[#ED8738]" aria-hidden="true" />
                <span>02 / Capacidades</span>
              </div>
              <h2 className="font-display font-semibold text-[clamp(1.75rem,3.6vw,3rem)] leading-[1.08] text-[#121010]">
                Servicios
              </h2>
              <p className="text-sm sm:text-base text-[#292626]/80 max-w-xl">
                Cuatro líneas de producción orientadas a campaña, producto y marca.
              </p>
            </div>

            <a
              href="#contacto"
              onClick={scrollToContact}
              className="inline-flex items-center justify-center bg-[#ED8738] text-[#121010] hover:bg-[#121010] hover:text-[#F5F1EB] font-semibold text-sm px-6 py-3.5 transition-colors duration-150 self-start md:self-auto"
            >
              Cotizar proyecto
            </a>
          </div>

          {/* Retícula suiza 2x2 plana con divisores 1px (cero sombras) */}
          <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-[#121010]/15">
            {SERVICES.map((service) => (
              <div
                key={service.index}
                className="p-6 sm:p-8 lg:p-10 border-r border-b border-[#121010]/15 flex flex-col justify-between gap-6"
              >
                <div className="space-y-4">
                  <span className="text-xs font-semibold text-[#292626]/65 tabular block">
                    {service.index}
                  </span>
                  <h3 className="font-display font-semibold text-xl sm:text-2xl text-[#121010] leading-snug">
                    {service.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#292626]/85 leading-relaxed">
                    {service.description}
                  </p>
                </div>

                <p className="text-xs font-medium text-[#292626]/70 pt-4 border-t border-[#121010]/12">
                  Entregables: {service.deliverables}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 03 — PERFIL / TRAYECTORIA */}
      <section id="perfil" className="py-16 sm:py-24 border-t border-[#121010]/15">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Bio ejecutiva + imagotipo horizontal a color sobre su soporte claro nativo */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center gap-2.5 text-xs font-medium uppercase tracking-[0.1em] text-[#292626] tabular">
                <span className="inline-block w-1.5 h-1.5 bg-[#ED8738]" aria-hidden="true" />
                <span>03 / Perfil</span>
              </div>

              <h2 className="font-display font-semibold text-[clamp(1.75rem,3.6vw,3rem)] leading-[1.08] text-[#121010]">
                {profile.name || 'José Luis Vásquez'}
              </h2>

              <div className="space-y-4 text-sm sm:text-base text-[#292626]/90 leading-relaxed max-w-2xl">
                {bioText.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              {/* Firma oficial a color sobre fondo claro #F5F1EB */}
              <div className="pt-4">
                <img
                  src="/brand/logo-horizontal-color.png"
                  alt="JOVAS Motion Designer"
                  loading="lazy"
                  width={150}
                  height={58}
                  className="h-9 w-auto object-contain"
                />
              </div>
            </div>

            {/* Retrato real plano (sin sombras ni degradés) */}
            <div className="lg:col-span-5">
              <div className="border border-[#121010]/15 bg-[#292626] aspect-[4/3] overflow-hidden">
                <img
                  src={profile.avatarUrl || '/images/extracted-05.jpg'}
                  alt={profile.name || 'José Luis Vásquez'}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Franja de 3 datos verificables con líneas 1px */}
          <div className="grid grid-cols-1 sm:grid-cols-3 border-t border-l border-[#121010]/15">
            <div className="p-6 border-r border-b border-[#121010]/15 space-y-1">
              <span className="text-xs uppercase tracking-[0.08em] text-[#292626]/65 block">
                Experiencia
              </span>
              <span className="font-display font-semibold text-2xl sm:text-3xl text-[#121010] tabular">
                {profile.experienceYears || '10 años'}
              </span>
            </div>

            <div className="p-6 border-r border-b border-[#121010]/15 space-y-1">
              <span className="text-xs uppercase tracking-[0.08em] text-[#292626]/65 block">
                Producción acumulada
              </span>
              <span className="font-display font-semibold text-2xl sm:text-3xl text-[#121010] tabular">
                {profile.projectsCompletedCount || '+120'} piezas
              </span>
            </div>

            <div className="p-6 border-r border-b border-[#121010]/15 space-y-1">
              <span className="text-xs uppercase tracking-[0.08em] text-[#292626]/65 block">
                Ubicación y modalidad
              </span>
              <span className="font-display font-semibold text-2xl sm:text-3xl text-[#121010]">
                El Salvador · Remoto
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
