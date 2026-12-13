import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Check, Copy } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { CATEGORY_DEFINITIONS, INDUSTRY_DEFINITIONS, navigateTo } from '../utils/router';
import { MonumentalWordmark } from './MonumentalWordmark';
import { SplitHoverText } from './CosmosPrimitives';

interface FooterProps {
  onSecretAdminTrigger: () => void;
}

const WORLD_ZONES = [
  { city: 'El Salvador, San Salvador', tz: 'America/El_Salvador' },
  { city: 'USA, New York', tz: 'America/New_York' },
  { city: 'México, CDMX', tz: 'America/Mexico_City' },
  { city: 'España, Madrid', tz: 'Europe/Madrid' }
];

const formatClock = (date: Date, timeZone: string) => {
  try {
    const timeStr = new Intl.DateTimeFormat('en-US', {
      timeZone,
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    }).format(date);
    const parts = timeStr.split(' ');
    const dateStr = new Intl.DateTimeFormat('es-ES', {
      timeZone,
      weekday: 'short',
      day: '2-digit',
      month: 'short'
    }).format(date);
    return { hm: parts[0] || timeStr, ampm: parts[1] || '', dateStr };
  } catch {
    return { hm: '00:00', ampm: '', dateStr: '' };
  }
};

export const Footer: React.FC<FooterProps> = ({ onSecretAdminTrigger }) => {
  const { profile } = usePortfolio();
  const [now, setNow] = useState<Date>(() => new Date());
  const [copied, setCopied] = useState(false);

  // Acceso administrativo sutil: 5 toques rápidos en el imagotipo o copyright (cero botones visibles)
  const tapCountRef = useRef(0);
  const tapTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 15000);
    return () => window.clearInterval(id);
  }, []);

  const handleSecretTap = () => {
    tapCountRef.current += 1;
    if (tapTimerRef.current) window.clearTimeout(tapTimerRef.current);
    if (tapCountRef.current >= 5) {
      tapCountRef.current = 0;
      onSecretAdminTrigger();
      return;
    }
    tapTimerRef.current = window.setTimeout(() => {
      tapCountRef.current = 0;
    }, 1800);
  };

  const email = profile.email || 'contacto@jovas-motiondesigner.art';
  const avatarSrc = profile.avatarUrl || '/images/extracted-05.jpg';

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  return (
    <footer className="bg-[#121010] border-t border-[#F5F1EB]/12 pt-16 sm:pt-20 pb-8 px-3 sm:px-5 text-[#F5F1EB]">
      <div className="max-w-[1440px] mx-auto space-y-14 sm:space-y-16">
        {/* 1. Grilla superior de 5 columnas exacta al Footer de Cosmos Studio (step_42_shot_3.png) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Col 1 (4 cols): Contacto directo + botón copiar correo + píldora avatar + sello */}
          <div className="sm:col-span-2 lg:col-span-4 space-y-5">
            <span className="text-xs text-[#F5F1EB]/55 block">Hablemos de tu proyecto:</span>

            <div className="flex items-center gap-2.5 flex-wrap">
              <a
                href={`mailto:${email}`}
                className="font-display font-medium text-xl sm:text-2xl text-[#F5F1EB] hover:text-[#ED8738] transition-colors break-all"
              >
                {email}
              </a>
              <button
                type="button"
                onClick={copyEmail}
                aria-label="Copiar correo electrónico"
                title="Copiar correo"
                className="w-8 h-8 rounded-lg bg-[#292626] border border-[#F5F1EB]/14 hover:border-[#ED8738] text-[#F5F1EB]/75 hover:text-[#ED8738] inline-flex items-center justify-center transition-colors cursor-pointer shrink-0"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-[#ED8738]" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
              {copied && <span className="text-[11px] text-[#ED8738]">Copiado</span>}
            </div>

            <p className="text-xs text-[#F5F1EB]/55">
              San Salvador, El Salvador · Producción remota internacional
            </p>

            <button
              type="button"
              onClick={() => navigateTo('/', 'contacto')}
              className="inline-flex items-center gap-3 px-4 py-2.5 rounded-xl bg-[#292626] border border-[#F5F1EB]/14 hover:border-[#ED8738] text-xs sm:text-sm font-medium text-[#F5F1EB] hover:text-[#ED8738] transition-colors cursor-pointer"
            >
              <img
                src={avatarSrc}
                alt="José Luis Vásquez"
                width={28}
                height={28}
                className="w-7 h-7 rounded-lg object-cover"
              />
              <span>Agendar brief con José Luis</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            <div className="pt-2">
              <button
                type="button"
                onClick={handleSecretTap}
                className="inline-flex items-center gap-3 cursor-default select-none text-left"
                aria-label="JOVAS Motion Designer"
              >
                <img
                  src="/brand/logo-vertical-white.png"
                  alt="JOVAS Motion Designer"
                  width={54}
                  height={54}
                  className="h-12 w-auto object-contain opacity-90"
                />
                <div className="text-[11px] leading-snug text-[#F5F1EB]/55 border-l border-[#F5F1EB]/15 pl-3">
                  <span className="text-[#F5F1EB] font-medium block">JOVAS STUDIO</span>
                  <span>10+ Años · Motion &amp; 3D</span>
                </div>
              </button>
            </div>
          </div>

          {/* Col 2 (2 cols): Páginas */}
          <div className="lg:col-span-2 space-y-3">
            <span className="text-xs font-medium text-[#F5F1EB]/45 block">Páginas:</span>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: 'Inicio', path: '/' },
                { label: 'Trabajos', path: '/trabajos' },
                { label: 'Servicios', path: '/', hash: 'servicios' },
                { label: 'Proceso', path: '/', hash: 'proceso' },
                { label: 'Perfil', path: '/', hash: 'perfil' },
                { label: 'Contacto', path: '/', hash: 'contacto' }
              ].map((item) => (
                <li key={item.label}>
                  <a
                    href={item.hash ? `/#${item.hash}` : item.path}
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo(item.path, item.hash);
                    }}
                    className="text-[#F5F1EB]/85 hover:text-[#ED8738] transition-colors inline-block"
                  >
                    <SplitHoverText text={item.label} />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3 (2 cols): Categorías independientes */}
          <div className="lg:col-span-2 space-y-3">
            <span className="text-xs font-medium text-[#F5F1EB]/45 block">Servicios:</span>
            <ul className="space-y-2.5 text-sm">
              {CATEGORY_DEFINITIONS.map((cat) => (
                <li key={cat.slug}>
                  <a
                    href={`/categoria/${cat.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo(`/categoria/${cat.slug}`);
                    }}
                    className="text-[#F5F1EB]/85 hover:text-[#ED8738] transition-colors inline-block"
                  >
                    <SplitHoverText text={cat.shortLabel} />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4 (2 cols): Sectores */}
          <div className="lg:col-span-2 space-y-3">
            <span className="text-xs font-medium text-[#F5F1EB]/45 block">Sectores:</span>
            <ul className="space-y-2.5 text-sm">
              {INDUSTRY_DEFINITIONS.map((ind) => (
                <li key={ind.id}>
                  <a
                    href={`/categoria/${ind.targetCategory}`}
                    onClick={(e) => {
                      e.preventDefault();
                      navigateTo(`/categoria/${ind.targetCategory}`);
                    }}
                    className="text-[#F5F1EB]/85 hover:text-[#ED8738] transition-colors inline-block"
                  >
                    <SplitHoverText
                      text={
                        ind.id === 'marcas-consumo'
                          ? 'Marcas y Consumo'
                          : ind.id === 'agencias-publicidad'
                          ? 'Agencias Creativas'
                          : ind.id === 'tecnologia-saas'
                          ? 'Tecnología y SaaS'
                          : ind.id === 'gaming-streaming'
                          ? 'Gaming y Creadores'
                          : ind.id === 'arquitectura-industria'
                          ? 'Arquitectura y 3D'
                          : 'Catálogos WebGL'
                      }
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 5 (2 cols): Redes reales desde D1 */}
          <div className="lg:col-span-2 space-y-3">
            <span className="text-xs font-medium text-[#F5F1EB]/45 block">Redes:</span>
            <ul className="space-y-2.5 text-sm">
              {(profile.customSocialLinks || []).map((link) => (
                <li key={link.id}>
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#F5F1EB]/85 hover:text-[#ED8738] transition-colors inline-block"
                  >
                    <SplitHoverText text={link.name} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* 2. Fila de 4 Relojes Mundiales Digitales (exacta a step_42_shot_3.png) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {WORLD_ZONES.map((z) => {
            const { hm, ampm, dateStr } = formatClock(now, z.tz);
            return (
              <div
                key={z.tz}
                className="rounded-2xl bg-[#292626] border border-[#F5F1EB]/10 p-5 sm:p-6 space-y-3"
              >
                <div className="font-display font-medium text-3xl sm:text-5xl tracking-[-0.04em] text-[#F5F1EB] tabular flex items-baseline gap-1.5">
                  <span>{hm}</span>
                  <span className="text-xs sm:text-sm text-[#ED8738] font-semibold uppercase">
                    {ampm}
                  </span>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-1 text-[11px] text-[#F5F1EB]/55 pt-2 border-t border-dashed border-[#F5F1EB]/12">
                  <span className="text-[#F5F1EB]/80 font-medium">{z.city}</span>
                  <span className="capitalize tabular">{dateStr}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* 3. Wordmark Monumental Edge-to-Edge al cierre del Footer (exacto a COSMOS STUDIO) */}
        <div className="pt-2">
          <MonumentalWordmark className="w-full h-auto block" color="#F5F1EB" />
        </div>

        {/* 4. Barra legal inferior con trigger oculto de 5 toques (cero enlaces visibles de admin) */}
        <div className="pt-4 border-t border-[#F5F1EB]/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#F5F1EB]/45">
          <button
            type="button"
            onClick={handleSecretTap}
            className="cursor-default select-none hover:text-[#F5F1EB]/60 transition-colors"
          >
            © {new Date().getFullYear()} JOVAS Motion Designer — José Luis Vásquez. Todos los derechos reservados.
          </button>

          <div className="flex flex-wrap items-center gap-5">
            <a
              href="/trabajos"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('/trabajos');
              }}
              className="hover:text-[#F5F1EB] transition-colors"
            >
              Archivo completo
            </a>
            <a
              href="/categoria/modelos-3d"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('/categoria/modelos-3d');
              }}
              className="hover:text-[#F5F1EB] transition-colors"
            >
              Visor 3D WebGL
            </a>
            <span>El Salvador · CST</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
