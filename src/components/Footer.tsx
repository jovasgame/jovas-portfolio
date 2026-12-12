import React, { useRef } from 'react';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { SocialLinkItem } from '../types';

interface FooterProps {
  onSecretAdminTrigger: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onSecretAdminTrigger }) => {
  const { profile } = usePortfolio();
  const tapCountRef = useRef(0);
  const tapTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Disparador completamente silencioso: 5 toques rápidos (<2s) sobre el logo blanco o el copyright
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

  const socialItems: SocialLinkItem[] =
    profile.customSocialLinks && profile.customSocialLinks.length > 0
      ? profile.customSocialLinks
      : [
          { id: '1', name: 'Instagram', url: 'https://www.instagram.com/jovas_motiondisingner' },
          { id: '2', name: 'YouTube', url: 'https://www.youtube.com/@jovasyt164' },
          { id: '3', name: 'Behance', url: 'https://www.behance.net/josluisvasquez' },
          { id: '4', name: 'LinkedIn', url: 'https://www.linkedin.com/in/jose-vasquez-217835179/' }
        ];

  return (
    <footer className="bg-[#121010] text-[#F5F1EB] border-t border-[#F5F1EB]/12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          {/* Variante monocroma blanca del nuevo imagotipo sobre #121010 (sin pista visual de admin) */}
          <div onClick={handleSilentTap} className="select-none cursor-default inline-block">
            <img
              src="/brand/logo-vertical-white.png"
              alt="JOVAS Motion Designer"
              loading="lazy"
              width={72}
              height={72}
              className="h-16 sm:h-[72px] w-auto object-contain"
              draggable={false}
            />
          </div>

          {/* Enlaces sociales reales sobrios */}
          <nav aria-label="Redes profesionales" className="flex flex-wrap items-center gap-6 text-sm">
            {socialItems.map((item) => (
              <a
                key={item.id}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#F5F1EB]/75 hover:text-[#ED8738] transition-colors"
              >
                <span>{item.name}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            ))}
          </nav>
        </div>

        {/* Franja inferior limpia */}
        <div className="pt-6 border-t border-[#F5F1EB]/12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#F5F1EB]/55 tabular">
          <p onClick={handleSilentTap} className="select-none cursor-default">
            © {new Date().getFullYear()} JOVAS — {profile.name || 'José Luis Vásquez'} · El Salvador
          </p>

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex items-center gap-1.5 text-[#F5F1EB]/70 hover:text-[#ED8738] cursor-pointer transition-colors"
          >
            <span>Volver arriba</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
