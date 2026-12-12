import React, { useEffect, useRef, useState } from 'react';
import { ArrowUp, ArrowUpRight, Check, Copy } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { SocialLinkItem } from '../types';
import { CATEGORY_DEFINITIONS, navigateTo } from '../utils/router';
import { MonumentalWordmark } from './MonumentalWordmark';

interface FooterProps {
  onSecretAdminTrigger: () => void;
}

const ZONES = [
  { city: 'San Salvador', code: 'SV', tz: 'America/El_Salvador' },
  { city: 'Nueva York', code: 'US', tz: 'America/New_York' },
  { city: 'Madrid', code: 'ES', tz: 'Europe/Madrid' }
];

const formatZone = (date: Date, timeZone: string) => {
  try {
    const time = new Intl.DateTimeFormat('en-GB', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
      timeZone
    }).format(date);
    const day = new Intl.DateTimeFormat('es-ES', {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
      timeZone
    }).format(date);
    return { time, day: day.replace('.', '') };
  } catch {
    return { time: '--:--', day: '' };
  }
};

export const Footer: React.FC<FooterProps> = ({ onSecretAdminTrigger }) => {
  const { profile } = usePortfolio();
  const [now, setNow] = useState<Date>(() => new Date());
  const [copied, setCopied] = useState(false);
  const taps = useRef(0);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 30000);
    return () => window.clearInterval(id);
  }, []);

  const silentTap = () => {
    taps.current += 1;
    if (timer.current) clearTimeout(timer.current);
    if (taps.current >= 5) {
      taps.current = 0;
      onSecretAdminTrigger();
      return;
    }
    timer.current = setTimeout(() => {
      taps.current = 0;
    }, 1800);
  };

  const primaryEmail = profile.email || 'jose.vasquez942122@gmail.com';

  const socials: SocialLinkItem[] =
    profile.customSocialLinks && profile.customSocialLinks.length > 0
      ? profile.customSocialLinks
      : [
          { id: '1', name: 'Instagram', url: 'https://www.instagram.com/jovas_motiondisingner' },
          { id: '2', name: 'YouTube', url: 'https://www.youtube.com/@jovasyt164' },
          { id: '3', name: 'Behance', url: 'https://www.behance.net/josluisvasquez' },
          { id: '4', name: 'LinkedIn', url: 'https://www.linkedin.com/in/jose-vasquez-217835179/' }
        ];

  const copy = () => {
    try {
      navigator.clipboard.writeText(primaryEmail);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {}
  };

  return (
    <footer className="relative border-t border-[color:var(--line)] bg-[var(--ink)] pt-14 sm:pt-20">
      <div className="wrap">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <div
              onClick={silentTap}
              className="inline-block cursor-default select-none"
              title="JOVAS"
            >
              <img
                src="/brand/logo-horizontal-dark.png"
                alt="JOVAS — Motion design & 3D"
                width={170}
                height={60}
                className="h-8 w-auto object-contain"
                draggable={false}
              />
            </div>

            <p className="mt-5 max-w-[34ch] text-[13.5px] leading-relaxed text-[var(--muted)]">
              Estudio independiente de animación 3D y motion design. Producción directa con José Luis
              Vásquez desde El Salvador.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${primaryEmail}`}
                className="text-[14px] text-[var(--paper)] transition-colors hover:text-[var(--brand)]"
              >
                {primaryEmail}
              </a>
              <button
                type="button"
                onClick={copy}
                aria-label="Copiar correo"
                className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[color:var(--line)] text-[var(--muted)] transition-colors hover:border-[rgba(233,230,223,0.3)] hover:text-[var(--paper)]"
              >
                {copied ? <Check className="h-3 w-3 text-[var(--brand)]" /> : <Copy className="h-3 w-3" />}
              </button>
            </div>
          </div>

          <div className="lg:col-span-2">
            <span className="font-mono text-[8.5px] uppercase tracking-[0.16em] text-[var(--muted)]">
              Navegación
            </span>
            <ul className="mt-4 space-y-2.5 text-[13px]">
              {[
                { label: 'Inicio', action: () => navigateTo('/') },
                { label: 'Trabajos', action: () => navigateTo('/trabajos') },
                { label: 'Servicios', action: () => navigateTo('/', 'servicios') },
                { label: 'Proceso', action: () => navigateTo('/', 'proceso') },
                { label: 'Estudio', action: () => navigateTo('/', 'perfil') },
                { label: 'Contacto', action: () => navigateTo('/', 'contacto') }
              ].map((link) => (
                <li key={link.label}>
                  <button
                    type="button"
                    onClick={link.action}
                    className="text-[rgba(233,230,223,0.72)] transition-colors hover:text-[var(--paper)]"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <span className="font-mono text-[8.5px] uppercase tracking-[0.16em] text-[var(--muted)]">
              Disciplinas
            </span>
            <ul className="mt-4 space-y-2.5 text-[13px]">
              {CATEGORY_DEFINITIONS.map((category) => (
                <li key={category.slug}>
                  <button
                    type="button"
                    onClick={() => navigateTo(`/categoria/${category.slug}`)}
                    className="text-left text-[rgba(233,230,223,0.72)] transition-colors hover:text-[var(--paper)]"
                  >
                    {category.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <span className="font-mono text-[8.5px] uppercase tracking-[0.16em] text-[var(--muted)]">
              Redes
            </span>
            <ul className="mt-4 space-y-2.5 text-[13px]">
              {socials.map((social) => (
                <li key={social.id}>
                  <a
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[rgba(233,230,223,0.72)] transition-colors hover:text-[var(--paper)]"
                  >
                    {social.name}
                    <ArrowUpRight className="h-3 w-3 opacity-60" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Relojes */}
        <div className="mt-14 grid grid-cols-1 gap-6 border-t border-[color:var(--line)] pt-8 sm:grid-cols-3">
          {ZONES.map((zone) => {
            const { time, day } = formatZone(now, zone.tz);
            return (
              <div key={zone.code} className="flex items-baseline justify-between gap-4 sm:block">
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-[clamp(1.4rem,2.4vw,1.9rem)] tracking-[-0.02em] text-[var(--paper)] tabular">
                    {time}
                  </span>
                  <span className="font-mono text-[8.5px] uppercase tracking-[0.16em] text-[var(--muted)]">
                    {zone.code}
                  </span>
                </div>
                <div className="text-right sm:mt-2 sm:text-left">
                  <span className="block font-mono text-[9px] uppercase tracking-[0.12em] text-[var(--muted)]">
                    {zone.city}
                  </span>
                  <span className="block text-[10.5px] text-[rgba(233,230,223,0.55)]">{day}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Wordmark monumental */}
        <div className="mt-12 sm:mt-16">
          <MonumentalWordmark className="block w-full opacity-90" color="#E9E6DF" />
        </div>

        <div className="mt-8 flex flex-col gap-4 border-t border-[color:var(--line)] py-6 sm:flex-row sm:items-center sm:justify-between">
          <p
            onClick={silentTap}
            className="cursor-default select-none font-mono text-[9px] uppercase tracking-[0.14em] text-[var(--muted)]"
          >
            © {new Date().getFullYear()} JOVAS · {profile.name || 'José Luis Vásquez'} · El Salvador
          </p>

          <div className="flex items-center gap-4">
            <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-[var(--muted)]">
              Diseño &amp; producción propia
            </span>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-flex items-center gap-2 rounded-full border border-[color:var(--line)] px-3.5 py-2 font-mono text-[9px] uppercase tracking-[0.14em] text-[rgba(233,230,223,0.8)] transition-colors hover:border-[rgba(233,230,223,0.32)] hover:text-[var(--paper)]"
            >
              Volver arriba
              <ArrowUp className="h-3 w-3" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
