import React, { useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { trackContactClick } from '../utils/analyticsTracker';

export const ContactSection: React.FC = () => {
  const { profile, addContactMessage } = usePortfolio();

  // Formulario estricto de 3 campos (Regla #9)
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState(''); // honeypot anti-spam oculto
  const [isSending, setIsSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [copied, setCopied] = useState(false);

  const primaryEmail = profile.email || 'jose.vasquez942122@gmail.com';
  const whatsappDisplay = '+503 7255 4916';
  const whatsappUrl = 'https://wa.me/50372554916';

  const handleCopyEmail = () => {
    try {
      navigator.clipboard.writeText(primaryEmail);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {}
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim() || isSending) return;

    setErrorMsg('');
    setIsSending(true);
    const res = await addContactMessage({
      name: name.trim(),
      email: email.trim(),
      projectType: 'Consulta B2B',
      budget: 'Por definir',
      message: message.trim(),
      website
    });
    setIsSending(false);

    if (res.ok) {
      setSubmitted(true);
      setName('');
      setEmail('');
      setMessage('');
    } else {
      setErrorMsg(
        res.error || 'No se pudo enviar la solicitud. Puedes escribir directamente por correo o WhatsApp.'
      );
    }
  };

  return (
    <section
      id="contacto"
      className="bg-[#292626] text-[#F5F1EB] border-t border-[#F5F1EB]/15 py-16 sm:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Columna izquierda: información directa sin saturación */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-3">
              <div className="flex items-center gap-2.5 text-xs font-medium uppercase tracking-[0.1em] text-[#ED8738] tabular">
                <span className="inline-block w-1.5 h-1.5 bg-[#ED8738]" aria-hidden="true" />
                <span>04 / Contacto</span>
              </div>

              <h2 className="font-display font-semibold text-[clamp(1.75rem,3.6vw,3rem)] leading-[1.08] text-[#F5F1EB]">
                Consulta de proyecto
              </h2>

              <p className="text-sm sm:text-base text-[#F5F1EB]/75 leading-relaxed">
                Comparte alcance, formato y fecha objetivo. Respuesta directa en menos de 24 horas hábiles.
              </p>
            </div>

            <div className="border-t border-[#F5F1EB]/15 divide-y divide-[#F5F1EB]/15 text-sm">
              <div className="py-4 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <span className="text-xs text-[#F5F1EB]/55 block mb-0.5">Correo directo</span>
                  <a
                    href={`mailto:${primaryEmail}`}
                    onClick={() => trackContactClick()}
                    className="font-medium text-[#F5F1EB] hover:text-[#ED8738] truncate block transition-colors"
                  >
                    {primaryEmail}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 px-3 py-2 border border-[#F5F1EB]/20 hover:border-[#ED8738] text-xs text-[#F5F1EB]/80 hover:text-[#F5F1EB] shrink-0 cursor-pointer transition-colors"
                  aria-label="Copiar correo electrónico"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-[#ED8738]" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Copiado' : 'Copiar'}</span>
                </button>
              </div>

              <div className="py-4 flex items-center justify-between gap-3">
                <div>
                  <span className="text-xs text-[#F5F1EB]/55 block mb-0.5">WhatsApp</span>
                  <span className="font-medium text-[#F5F1EB] tabular">{whatsappDisplay}</span>
                </div>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackContactClick()}
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#F5F1EB]/80 hover:text-[#ED8738] border-b border-[#F5F1EB]/30 hover:border-[#ED8738] pb-0.5 transition-colors"
                >
                  <span>Abrir chat</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Columna derecha: Formulario sobrio de EXACTAMENTE 3 campos */}
          <div className="lg:col-span-7">
            {submitted ? (
              <div className="border border-[#F5F1EB]/20 bg-[#121010] p-8 space-y-5">
                <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-[0.1em] text-[#ED8738]">
                  <Check className="w-4 h-4" />
                  <span>Solicitud recibida</span>
                </div>
                <h3 className="font-display font-semibold text-2xl text-[#F5F1EB]">
                  Mensaje registrado correctamente.
                </h3>
                <p className="text-sm text-[#F5F1EB]/75 leading-relaxed">
                  Responderé a tu correo en menos de 24 horas hábiles con disponibilidad y propuesta de trabajo.
                </p>
                <div className="pt-2 flex flex-wrap items-center gap-5">
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="text-sm font-medium text-[#F5F1EB] border-b border-[#F5F1EB]/35 hover:border-[#ED8738] hover:text-[#ED8738] pb-0.5 cursor-pointer transition-colors"
                  >
                    Enviar otra consulta
                  </button>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sm text-[#F5F1EB]/75 hover:text-[#ED8738] transition-colors"
                  >
                    <span>Continuar por WhatsApp</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                {/* Honeypot anti-spam oculto (no cuenta como campo visible) */}
                <input
                  type="text"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                  className="hidden"
                  aria-hidden="true"
                />

                {errorMsg && (
                  <div
                    role="alert"
                    className="border border-[#C62F38] bg-[#C62F38]/20 px-4 py-3 text-sm text-[#F5F1EB]"
                  >
                    {errorMsg}
                  </div>
                )}

                {/* Campo 1 */}
                <div className="space-y-2">
                  <label htmlFor="contact-name" className="block text-xs font-medium uppercase tracking-[0.08em] text-[#F5F1EB]/75">
                    Nombre y empresa
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ej. Laura Méndez — Estudio Norte"
                    className="w-full bg-[#121010] border border-[#F5F1EB]/20 focus:border-[#ED8738] px-4 py-3.5 text-base sm:text-sm text-[#F5F1EB] placeholder-[#F5F1EB]/35 transition-colors"
                  />
                </div>

                {/* Campo 2 */}
                <div className="space-y-2">
                  <label htmlFor="contact-email" className="block text-xs font-medium uppercase tracking-[0.08em] text-[#F5F1EB]/75">
                    Correo electrónico
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nombre@empresa.com"
                    className="w-full bg-[#121010] border border-[#F5F1EB]/20 focus:border-[#ED8738] px-4 py-3.5 text-base sm:text-sm text-[#F5F1EB] placeholder-[#F5F1EB]/35 transition-colors"
                  />
                </div>

                {/* Campo 3 */}
                <div className="space-y-2">
                  <label htmlFor="contact-message" className="block text-xs font-medium uppercase tracking-[0.08em] text-[#F5F1EB]/75">
                    Detalles del proyecto
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tipo de pieza (spot, logo 3D, modelo PBR), formato y fecha estimada de entrega."
                    className="w-full bg-[#121010] border border-[#F5F1EB]/20 focus:border-[#ED8738] px-4 py-3.5 text-base sm:text-sm text-[#F5F1EB] placeholder-[#F5F1EB]/35 resize-y transition-colors"
                  />
                </div>

                {/* Único botón principal en toda la página */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
                  <button
                    type="submit"
                    disabled={isSending}
                    className="w-full sm:w-auto inline-flex items-center justify-center bg-[#ED8738] text-[#121010] hover:bg-[#F5F1EB] font-semibold text-sm px-7 py-3.5 transition-colors duration-150 cursor-pointer disabled:opacity-60"
                  >
                    {isSending ? 'Enviando...' : 'Cotizar proyecto'}
                  </button>

                  <span className="text-xs text-[#F5F1EB]/55">
                    Respuesta directa en menos de 24 horas hábiles.
                  </span>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
