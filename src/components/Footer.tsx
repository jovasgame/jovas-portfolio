import React, { useEffect, useRef, useState } from 'react';
import { ArrowUp, ArrowUpRight, Check, Copy, MapPin } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { SocialLinkItem } from '../types';
import { CATEGORY_DEFINITIONS, navigateTo } from '../utils/router';
import { MonumentalWordmark } from './MonumentalWordmark';

interface FooterProps {
  onSecretAdminTrigger: () => void;
}

const STUDIO_ZONES = [
  { city: 'SV, San Salvador', tz: 'America/El_Salvador' },
  { city: 'US, New York', tz: 'America/New_York' },
  { city: 'ES, Madrid', tz: 'Europe/Madrid' }
];

const formatZone = (date: Date, timeZone: string) => {
  try {
    const time = new Intl.DateTimeFormat('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
      timeZone
    }).format(date);
    const day = new Intl.DateTimeFormat('es-ES', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      timeZone
    }).format(date);
    return { time, day: day.charAt(0).toUpperCase() + day.slice(1) };
  } catch {
    return { time: '--:--', day: '' };
  }
};

export const Footer: React.FC<FooterProps> = ({ onSecretAdminTrigger }) => {
  const { profile } = usePortfolio();
  const [now, setNow] = useState<Date>(() => new Date());
  const [copied, setCopied] = useState(false);

  const tapCountRef = useRef(0);
  const tapTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 30000);
    return () => clearInterval(id);
  }, []);

  // Disparador completamente silencioso (5 toques rápidos <2s) en logo blanco o copyright
  const handleSilentTap = () => {
    tapCountRef.current += 1;
    if (tapTimerRef.current) clearTimeout(tapTimerRef.current);

    if (tapCountRef.current >= 5) {
      tapCountRef.current = 0;
      onSecretAdminTrigger();
      return;
    }

    tapTimerRef.current = setTimeout(() => {
      tapCountRef.current = 0;
    }, 1800);
  };

  const primaryEmail = profile.email || 'jose.vasquez942122@gmail.com';

  const socialItems: SocialLinkItem[] =
    profile.customSocialLinks && profile.customSocialLinks.length > 0
      ? profile.customSocialLinks
      : [
          { id: '1', name: 'Instagram', url: 'https://www.instagram.com/jovas_motiondisingner' },
          { id: '2', name: 'YouTube', url: 'https://www.youtube.com/@jovasyt164' },
          { id: '3', name: 'Behance', url: 'https://www.behance.net/josluisvasquez' },
          { id: '4', name: 'LinkedIn', url: 'https://www.linkedin.com/in/jose-vasquez-217835179/' }
        ];

  const handleCopy = () => {
    try {
      navigator.clipboard.writeText(primaryEmail);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  return (
    <footer className="bg-[#292626] px-3 sm:px-5 pt-2 pb-4">
      <div className="max-w-[1440px] mx-auto rounded-[24px] sm:rounded-[28px] bg-[#121010] border border-[#F5F1EB]/12 text-[#F5F1EB] px-5 sm:px-10 lg:px-14 pt-12 sm:pt-16 pb-8 space-y-12">
        {/* 1. Fila superior de columnas estilo Cosmos Studio */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Bloque contacto y marca izquierda */}
          <div className="md:col-span-5 space-y-5">
            <div onClick={handleSilentTap} className="select-none cursor-default inline-block">
              <img
                src="/brand/logo-vertical-white.png"
                alt="JOVAS Motion Designer"
                loading="lazy"
                width={68}
                height={68}
                className="h-16 w-auto object-contain"
                draggable={false}
              />
            </div>

            <div className="space-y-2">
              <span className="text-xs text-[#F5F1EB]/50 block">Contacto comercial directo:</span>
              <div className="flex items-center gap-2.5 flex-wrap">
                <a
                  href={`mailto:${primaryEmail}`}
                  className="font-display font-medium text-lg sm:text-xl text-[#F5F1EB] hover:text-[#ED8738] transition-colors break-all"
                >
                  {primaryEmail}
                </a>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="p-1.5 rounded-lg bg-[#292626] border border-[#F5F1EB]/12 text-[#F5F1EB]/70 hover:text-[#ED8738] cursor-pointer"
                  aria-label="Copiar correo"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-[#ED8738]" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </div>
              <p className="text-sm text-[#F5F1EB]/65 tabular">
                +503 7255 4916 ·{' '}
                <a
                  href="https://wa.me/50372554916"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-[#ED8738]"
                >
                  WhatsApp
                </a>
              </p>
            </div>
          </div>

          {/* Navegación SPA */}
          <div className="md:col-span-2 space-y-3 text-sm">
            <span className="text-xs text-[#F5F1EB]/45 block">Secciones</span>
            <ul className="space-y-2.5 text-[#F5F1EB]/80">
              <li><button type="button" onClick={() => navigateTo('/')} className="hover:text-[#ED8738] transition-colors cursor-pointer">Inicio</button></li>
              <li><button type="button" onClick={() => navigateTo('/trabajos')} className="hover:text-[#ED8738] transition-colors cursor-pointer">Trabajos</button></li>
              <li><button type="button" onClick={() => navigateTo('/', 'servicios')} className="hover:text-[#ED8738] transition-colors cursor-pointer">Servicios</button></li>
              <li><button type="button" onClick={() => navigateTo('/', 'proceso')} className="hover:text-[#ED8738] transition-colors cursor-pointer">Proceso</button></li>
              <li><button type="button" onClick={() => navigateTo('/', 'perfil')} className="hover:text-[#ED8738] transition-colors cursor-pointer">Perfil</button></li>
              <li><button type="button" onClick={() => navigateTo('/', 'contacto')} className="hover:text-[#ED8738] transition-colors cursor-pointer">Contacto</button></li>
            </ul>
          </div>

          {/* Categorías con página independiente */}
          <div className="md:col-span-3 space-y-3 text-sm">
            <span className="text-xs text-[#F5F1EB]/45 block">Categorías</span>
            <ul className="space-y-2.5 text-[#F5F1EB]/80">
              {CATEGORY_DEFINITIONS.map((cat) => (
                <li key={cat.slug}>
                  <button
                    type="button"
                    onClick={() => navigateTo(`/categoria/${cat.slug}`)}
                    className="hover:text-[#ED8738] transition-colors cursor-pointer text-left"
                  >
                    {cat.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Redes */}
          <div className="md:col-span-2 space-y-3 text-sm">
            <span className="text-xs text-[#F5F1EB]/45 block">Redes</span>
            <ul className="space-y-2.5 text-[#F5F1EB]/80">
              {socialItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 hover:text-[#ED8738] transition-colors"
                  >
                    <span>{item.name}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* 2. Fila de relojes horarios globales en vivo (firma visual de Cosmos Studio) */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {STUDIO_ZONES.map((zone) => {
            const { time, day } = formatZone(now, zone.tz);
            return (
              <div
                key={zone.city}
                className="rounded-2xl bg-[#292626] border border-[#F5F1EB]/10 px-5 py-5 space-y-4"
              >
                <div className="font-display font-semibold text-3xl sm:text-4xl tracking-tight text-[#F5F1EB] tabular text-center">
                  {time}
                </div>
                <div className="pt-3 border-t border-dashed border-[#F5F1EB]/15 flex items-center justify-between gap-2 text-xs text-[#F5F1EB]/60">
                  <span className="truncate">{day}</span>
                  <span className="inline-flex items-center gap-1 text-[#F5F1EB]/85 shrink-0">
                    <MapPin className="w-3 h-3 text-[#ED8738]" />
                    <span>{zone.city}</span>
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* 3. Wordmark gigante edge-to-edge inferior */}
        <div className="pt-2">
          <MonumentalWordmark className="w-full h-auto block" color="#F5F1EB" />
        </div>

        {/* 4. Franja legal limpia + Volver arriba */}
        <div className="pt-5 border-t border-dashed border-[#F5F1EB]/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#F5F1EB]/55 tabular">
          <p onClick={handleSilentTap} className="select-none cursor-default">
            © {new Date().getFullYear()} JOVAS — {profile.name || 'José Luis Vásquez'} · El Salvador
          </p>

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#292626] border border-[#F5F1EB]/15 text-[#F5F1EB]/80 hover:border-[#ED8738] hover:text-[#ED8738] cursor-pointer transition-colors"
          >
            <span>Volver arriba</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
