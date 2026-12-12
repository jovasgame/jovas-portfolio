import React, { useState } from 'react';
import { ArrowUpRight, Check, Copy, Plus, X } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { trackContactClick } from '../utils/analyticsTracker';

const FAQS = [
  {
    q: '¿Qué tipo de proyectos puedo contratar con JOVAS?',
    a: 'Produzco spots publicitarios 2D/3D, animación de logotipos e identidad en movimiento, modelado de producto y personajes con materiales PBR, así como arte conceptual y styleframes para campañas de marcas y agencias.'
  },
  {
    q: '¿Cómo se define la cotización y el plazo de entrega?',
    a: 'Cada presupuesto se calcula según duración, complejidad técnica (2D, 3D o híbrido), número de formatos y fecha objetivo. Una animación de logotipo suele tomar entre 5 y 10 días; un spot comercial completo entre 2 y 3 semanas.'
  },
  {
    q: '¿Trabajas con empresas y agencias fuera de El Salvador?',
    a: 'Sí. Opero de forma remota con equipos en Centroamérica, Norteamérica y Europa (zona horaria CST / UTC-6), con entregables organizados en la nube y revisiones programadas por etapa.'
  },
  {
    q: '¿En qué formatos entregas los archivos finales?',
    a: 'Video master en 4K o Full HD (ProRes y MP4 H.264), versiones adaptadas en 16:9, 1:1 y 9:16 para pauta digital, piezas con canal alfa transparente cuando aplica, y modelos 3D en formato GLB/FBX.'
  },
  {
    q: '¿Cuántas rondas de revisión se incluyen en el proceso?',
    a: 'Cada proyecto se aprueba por fases (styleframe, animatic y render final) incluyendo dos rondas de ajustes estructurados por etapa para evitar sorpresas antes del render definitivo.'
  },
  {
    q: '¿Cómo iniciamos un proyecto?',
    a: 'Completa el formulario de tres campos aquí abajo indicando el tipo de pieza, formato y fecha estimada. Respondo en menos de 24 horas hábiles con disponibilidad y propuesta técnica.'
  }
];

export const FaqContactSection: React.FC = () => {
  const { profile, addContactMessage } = usePortfolio();
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Formulario estricto de 3 campos (Regla #9)
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState(''); // honeypot anti-spam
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
    <div className="bg-[#292626] text-[#F5F1EB] px-3 sm:px-5 pt-14 sm:pt-20 pb-8 space-y-16 sm:space-y-24">
      {/* 1. FAQ ACORDEÓN ESTILO COSMOS STUDIO */}
      <section id="faq" className="max-w-4xl mx-auto space-y-8">
        <div className="text-center space-y-2.5">
          <span className="text-xs font-medium uppercase tracking-[0.14em] text-[#F5F1EB]/55 block">
            FAQ
          </span>
          <h2 className="font-display font-semibold text-3xl sm:text-5xl text-[#F5F1EB] tracking-tight">
            Preguntas frecuentes
          </h2>
        </div>

        <div className="space-y-2.5">
          {FAQS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={item.q}
                className="rounded-xl bg-[#121010] border border-[#F5F1EB]/10 overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-5 sm:px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer hover:bg-[#121010]/80 transition-colors"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span className="w-6 h-6 rounded-full bg-[#C62F38] text-[#F5F1EB] text-xs font-semibold inline-flex items-center justify-center shrink-0 tabular">
                      {idx + 1}
                    </span>
                    <span className="font-display font-medium text-sm sm:text-base text-[#F5F1EB]">
                      {item.q}
                    </span>
                  </div>
                  <span className="text-[#F5F1EB]/60 shrink-0">
                    {isOpen ? <X className="w-4 h-4 text-[#ED8738]" /> : <Plus className="w-4 h-4" />}
                  </span>
                </button>

                {isOpen && (
                  <div className="px-5 sm:px-6 pb-5 pt-1 pl-14 sm:pl-16 text-sm text-[#F5F1EB]/70 leading-relaxed border-t border-dashed border-[#F5F1EB]/12">
                    <p className="pt-3">{item.a}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 2. BLOQUE ARQUITECTÓNICO DE CONTACTO CON FORMULARIO EXACTO DE 3 CAMPOS */}
      <section
        id="contacto"
        className="max-w-[1440px] mx-auto rounded-[24px] sm:rounded-[28px] bg-[#121010] border border-[#F5F1EB]/12 px-5 sm:px-10 lg:px-16 py-12 sm:py-16 lg:py-20"
      >
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Izquierda: Contacto directo estilo Cosmos */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <span className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.14em] text-[#ED8738]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C62F38]" aria-hidden="true" />
                <span>Inicia tu proyecto</span>
              </span>
              <h2 className="font-display font-semibold text-3xl sm:text-4xl text-[#F5F1EB] leading-[1.08]">
                Consulta de proyecto
              </h2>
              <p className="text-sm sm:text-base text-[#F5F1EB]/70 leading-relaxed">
                Comparte alcance, formato y fecha objetivo. Respuesta directa en menos de 24 horas hábiles.
              </p>
            </div>

            <div className="rounded-2xl bg-[#292626] border border-[#F5F1EB]/10 p-5 divide-y divide-dashed divide-[#F5F1EB]/15 text-sm">
              <div className="pb-4 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <span className="text-[11px] uppercase tracking-[0.08em] text-[#F5F1EB]/50 block mb-0.5">
                    Correo directo
                  </span>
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
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#121010] border border-[#F5F1EB]/15 hover:border-[#ED8738] text-xs text-[#F5F1EB]/85 shrink-0 cursor-pointer transition-colors"
                  aria-label="Copiar correo electrónico"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-[#ED8738]" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Copiado' : 'Copiar'}</span>
                </button>
              </div>

              <div className="pt-4 flex items-center justify-between gap-3">
                <div>
                  <span className="text-[11px] uppercase tracking-[0.08em] text-[#F5F1EB]/50 block mb-0.5">
                    WhatsApp directo
                  </span>
                  <span className="font-medium text-[#F5F1EB] tabular">{whatsappDisplay}</span>
                </div>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackContactClick()}
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#ED8738] hover:text-[#F5F1EB] transition-colors"
                >
                  <span>Abrir chat</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Derecha: Formulario de 3 campos conectado a Cloudflare D1 */}
          <div className="lg:col-span-7">
            {submitted ? (
              <div className="rounded-2xl bg-[#292626] border border-[#ED8738]/50 p-7 sm:p-8 space-y-4">
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.1em] text-[#ED8738]">
                  <Check className="w-4 h-4" />
                  <span>Solicitud registrada</span>
                </div>
                <h3 className="font-display font-semibold text-2xl text-[#F5F1EB]">
                  Mensaje recibido correctamente.
                </h3>
                <p className="text-sm text-[#F5F1EB]/75 leading-relaxed">
                  Responderé a tu correo en menos de 24 horas hábiles con disponibilidad y propuesta técnica.
                </p>
                <div className="pt-2 flex flex-wrap items-center gap-5">
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="text-sm font-medium text-[#F5F1EB] border-b border-[#F5F1EB]/35 hover:border-[#ED8738] hover:text-[#ED8738] pb-0.5 cursor-pointer"
                  >
                    Enviar otra consulta
                  </button>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sm text-[#F5F1EB]/75 hover:text-[#ED8738]"
                  >
                    <span>Continuar por WhatsApp</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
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
                    className="rounded-xl border border-[#C62F38] bg-[#C62F38]/20 px-4 py-3 text-sm text-[#F5F1EB]"
                  >
                    {errorMsg}
                  </div>
                )}

                {/* Campo 1 */}
                <div className="space-y-2">
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium uppercase tracking-[0.08em] text-[#F5F1EB]/70"
                  >
                    Nombre y empresa
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ej. Laura Méndez — Estudio Norte"
                    className="w-full rounded-xl bg-[#292626] border border-[#F5F1EB]/15 focus:border-[#ED8738] px-4 py-3.5 text-base sm:text-sm text-[#F5F1EB] placeholder-[#F5F1EB]/35 transition-colors"
                  />
                </div>

                {/* Campo 2 */}
                <div className="space-y-2">
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium uppercase tracking-[0.08em] text-[#F5F1EB]/70"
                  >
                    Correo electrónico
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nombre@empresa.com"
                    className="w-full rounded-xl bg-[#292626] border border-[#F5F1EB]/15 focus:border-[#ED8738] px-4 py-3.5 text-base sm:text-sm text-[#F5F1EB] placeholder-[#F5F1EB]/35 transition-colors"
                  />
                </div>

                {/* Campo 3 */}
                <div className="space-y-2">
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium uppercase tracking-[0.08em] text-[#F5F1EB]/70"
                  >
                    Detalles del proyecto
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tipo de pieza (spot, logo 3D, modelo PBR), formato y fecha estimada de entrega."
                    className="w-full rounded-xl bg-[#292626] border border-[#F5F1EB]/15 focus:border-[#ED8738] px-4 py-3.5 text-base sm:text-sm text-[#F5F1EB] placeholder-[#F5F1EB]/35 resize-y transition-colors"
                  />
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
                  <button
                    type="submit"
                    disabled={isSending}
                    className="w-full sm:w-auto inline-flex items-center justify-center rounded-xl bg-[#ED8738] text-[#121010] hover:bg-[#F5F1EB] font-semibold text-sm px-7 py-3.5 transition-colors cursor-pointer disabled:opacity-60"
                  >
                    {isSending ? 'Enviando...' : 'Cotizar proyecto'}
                  </button>
                  <span className="text-xs text-[#F5F1EB]/50">
                    Respuesta directa en menos de 24 horas hábiles.
                  </span>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
