import React, { useState } from 'react';
import { ArrowUpRight, Check, Copy, Plus } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { trackContactClick } from '../utils/analyticsTracker';
import { AvailBadge, Reveal, SplitWords } from './ui/Primitives';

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
    q: '¿Cuántas rondas de revisión se incluyen?',
    a: 'Cada proyecto se aprueba por fases (styleframe, animatic y render final) incluyendo dos rondas de ajustes estructurados por etapa para evitar sorpresas antes del render definitivo.'
  },
  {
    q: '¿Cómo empezamos un proyecto?',
    a: 'Completa el formulario de tres campos aquí abajo indicando el tipo de pieza, formato y fecha estimada. Respondo en menos de 24 horas hábiles con disponibilidad y propuesta técnica.'
  }
];

export const FaqContactSection: React.FC = () => {
  const { profile, addContactMessage } = usePortfolio();
  const [open, setOpen] = useState<number | null>(0);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [copied, setCopied] = useState(false);

  const primaryEmail = profile.email || 'jose.vasquez942122@gmail.com';
  const whatsappDisplay = '+503 7255 4916';
  const whatsappUrl = 'https://wa.me/50372554916';

  const copyEmail = () => {
    try {
      navigator.clipboard.writeText(primaryEmail);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {}
  };

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim() || isSending) return;

    setErrorMsg('');
    setIsSending(true);
    const result = await addContactMessage({
      name: name.trim(),
      email: email.trim(),
      projectType: 'Consulta B2B',
      budget: 'Por definir',
      message: message.trim(),
      website
    });
    setIsSending(false);

    if (result.ok) {
      setSubmitted(true);
      setName('');
      setEmail('');
      setMessage('');
    } else {
      setErrorMsg(
        result.error || 'No se pudo enviar la solicitud. Puedes escribir directamente por correo o WhatsApp.'
      );
    }
  };

  return (
    <>
      {/* ------------------------------- FAQ ------------------------------- */}
      <section id="faq" className="section bg-[var(--ink)]">
        <div className="wrap">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-4">
              <Reveal>
                <span className="eyebrow">
                  <span className="dot" />
                  Preguntas frecuentes
                </span>
              </Reveal>
              <SplitWords
                as="h2"
                text="Lo que suele preguntar un cliente antes de escribir"
                className="display display-2 mt-5 max-w-[16ch] text-[var(--paper)]"
                stagger={22}
              />
              <Reveal delay={120}>
                <p className="lead mt-5 max-w-[36ch]">
                  Si tu duda no aparece aquí, escríbeme directamente: respondo en menos de 24 horas hábiles.
                </p>
              </Reveal>
              <Reveal delay={180} className="mt-6">
                <a
                  href={`mailto:${primaryEmail}`}
                  onClick={() => trackContactClick()}
                  className="link-line text-[13px]"
                >
                  {primaryEmail}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </Reveal>
            </div>

            <div className="lg:col-span-8">
              <div className="border-t border-[color:var(--line)]">
                {FAQS.map((item, index) => {
                  const isOpen = open === index;
                  return (
                    <Reveal key={item.q} delay={Math.min(index, 3) * 50}>
                      <div className="border-b border-[color:var(--line)]">
                        <button
                          type="button"
                          onClick={() => setOpen(isOpen ? null : index)}
                          aria-expanded={isOpen}
                          className="group flex w-full items-center justify-between gap-6 py-5 text-left sm:py-6"
                        >
                          <span className="flex items-start gap-4 sm:gap-6">
                            <span className="pt-1 font-mono text-[9px] tracking-[0.12em] text-[var(--muted)]">
                              {String(index + 1).padStart(2, '0')}
                            </span>
                            <span
                              className={`text-[15px] leading-snug transition-colors duration-300 sm:text-[16.5px] ${
                                isOpen ? 'text-[var(--paper)]' : 'text-[rgba(233,230,223,0.78)] group-hover:text-[var(--paper)]'
                              }`}
                            >
                              {item.q}
                            </span>
                          </span>
                          <span
                            className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-500 ${
                              isOpen
                                ? 'rotate-45 border-transparent bg-[var(--brand)] text-[#0f1011]'
                                : 'border-[color:var(--line)] text-[var(--muted)] group-hover:border-[rgba(233,230,223,0.3)]'
                            }`}
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </span>
                        </button>

                        <div
                          className="grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
                          style={{ gridTemplateRows: isOpen ? '1fr' : '0fr' }}
                        >
                          <div className="overflow-hidden">
                            <p className="max-w-[62ch] pb-6 pl-9 text-[13.5px] leading-relaxed text-[var(--muted)] sm:pl-11 sm:text-[14px]">
                              {item.a}
                            </p>
                          </div>
                        </div>
                      </div>
                    </Reveal>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ----------------------------- Contacto ---------------------------- */}
      <section id="contacto" className="section bg-[var(--ink)] pt-0">
        <div className="wrap">
          <div className="card relative overflow-hidden">
            <div className="pointer-events-none absolute -right-24 -top-24 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(139,123,255,0.16),transparent_62%)] blur-2xl" />
            <div className="pointer-events-none absolute -bottom-32 left-1/3 h-[360px] w-[360px] rounded-full bg-[radial-gradient(circle,rgba(237,135,56,0.12),transparent_64%)] blur-2xl" />

            <div className="relative grid gap-10 p-6 sm:p-10 lg:grid-cols-12 lg:gap-14 lg:p-14">
              <div className="lg:col-span-5">
                <AvailBadge label="Agenda abierta" />
                <SplitWords
                  as="h2"
                  text="¿Tienes una campaña en mente?"
                  className="display display-2 mt-5 max-w-[13ch] text-[var(--paper)]"
                  stagger={26}
                />
                <p className="lead mt-5 max-w-[38ch]">
                  Comparte alcance, formato y fecha objetivo. Te respondo con disponibilidad y una propuesta
                  técnica clara, sin intermediarios.
                </p>

                <div className="mt-8 space-y-0 border-t border-[color:var(--line)]">
                  <div className="flex items-center justify-between gap-4 border-b border-[color:var(--line)] py-4">
                    <div className="min-w-0">
                      <span className="font-mono text-[8.5px] uppercase tracking-[0.16em] text-[var(--muted)]">
                        Correo directo
                      </span>
                      <a
                        href={`mailto:${primaryEmail}`}
                        onClick={() => trackContactClick()}
                        className="mt-0.5 block truncate text-[14px] text-[var(--paper)] transition-colors hover:text-[var(--brand)]"
                      >
                        {primaryEmail}
                      </a>
                    </div>
                    <button
                      type="button"
                      onClick={copyEmail}
                      aria-label="Copiar correo"
                      className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[color:var(--line)] text-[var(--muted)] transition-colors hover:border-[rgba(233,230,223,0.3)] hover:text-[var(--paper)]"
                    >
                      {copied ? <Check className="h-3.5 w-3.5 text-[var(--brand)]" /> : <Copy className="h-3.5 w-3.5" />}
                    </button>
                  </div>

                  <div className="flex items-center justify-between gap-4 border-b border-[color:var(--line)] py-4">
                    <div>
                      <span className="font-mono text-[8.5px] uppercase tracking-[0.16em] text-[var(--muted)]">
                        WhatsApp
                      </span>
                      <p className="mt-0.5 text-[14px] text-[var(--paper)]">{whatsappDisplay}</p>
                    </div>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackContactClick()}
                      className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[color:var(--line)] px-3.5 font-mono text-[8.5px] uppercase tracking-[0.14em] text-[var(--paper)] transition-colors hover:border-[var(--brand)] hover:text-[var(--brand)]"
                    >
                      Abrir chat
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  </div>
                </div>

                <div className="mt-6 flex items-center gap-3">
                  <img
                    src={profile.avatarUrl || '/images/extracted-05.jpg'}
                    alt={profile.name || 'José Luis Vásquez'}
                    width={38}
                    height={38}
                    className="h-[38px] w-[38px] rounded-full object-cover"
                  />
                  <div>
                    <p className="text-[12.5px] text-[var(--paper)]">{profile.name || 'José Luis Vásquez'}</p>
                    <p className="font-mono text-[8.5px] uppercase tracking-[0.14em] text-[var(--muted)]">
                      Responde en persona · no un bot
                    </p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7">
                {submitted ? (
                  <div className="flex h-full flex-col justify-center rounded-[16px] border border-[rgba(237,135,56,0.35)] bg-[rgba(237,135,56,0.05)] p-7">
                    <span className="inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.16em] text-[var(--brand)]">
                      <Check className="h-3.5 w-3.5" />
                      Solicitud registrada
                    </span>
                    <h3 className="display-3 mt-3 text-[var(--paper)]">Mensaje recibido.</h3>
                    <p className="mt-2 max-w-[46ch] text-[13.5px] leading-relaxed text-[var(--muted)]">
                      Responderé a tu correo en menos de 24 horas hábiles con disponibilidad y propuesta
                      técnica.
                    </p>
                    <div className="mt-6 flex flex-wrap items-center gap-5">
                      <button
                        type="button"
                        onClick={() => setSubmitted(false)}
                        className="link-line text-[12.5px]"
                      >
                        Enviar otra consulta
                      </button>
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-[12.5px] text-[var(--muted)] transition-colors hover:text-[var(--paper)]"
                      >
                        Continuar por WhatsApp
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={submit} className="space-y-7" noValidate>
                    <input
                      type="text"
                      name="website"
                      tabIndex={-1}
                      autoComplete="off"
                      value={website}
                      onChange={(event) => setWebsite(event.target.value)}
                      className="hidden"
                      aria-hidden="true"
                    />

                    {errorMsg && (
                      <div
                        role="alert"
                        className="rounded-xl border border-[rgba(198,47,56,0.5)] bg-[rgba(198,47,56,0.12)] px-4 py-3 text-[13px] text-[var(--paper)]"
                      >
                        {errorMsg}
                      </div>
                    )}

                    <div className="grid gap-6 sm:grid-cols-2">
                      <label className="block">
                        <span className="font-mono text-[8.5px] uppercase tracking-[0.16em] text-[var(--muted)]">
                          Nombre y empresa
                        </span>
                        <input
                          type="text"
                          required
                          value={name}
                          onChange={(event) => setName(event.target.value)}
                          placeholder="Laura Méndez — Estudio Norte"
                          className="mt-2 w-full border-b border-[color:var(--line)] bg-transparent pb-2.5 text-[14.5px] text-[var(--paper)] outline-none transition-colors placeholder:text-[rgba(233,230,223,0.3)] focus:border-[var(--brand)]"
                        />
                      </label>

                      <label className="block">
                        <span className="font-mono text-[8.5px] uppercase tracking-[0.16em] text-[var(--muted)]">
                          Correo electrónico
                        </span>
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(event) => setEmail(event.target.value)}
                          placeholder="nombre@empresa.com"
                          className="mt-2 w-full border-b border-[color:var(--line)] bg-transparent pb-2.5 text-[14.5px] text-[var(--paper)] outline-none transition-colors placeholder:text-[rgba(233,230,223,0.3)] focus:border-[var(--brand)]"
                        />
                      </label>
                    </div>

                    <label className="block">
                      <span className="font-mono text-[8.5px] uppercase tracking-[0.16em] text-[var(--muted)]">
                        Detalles del proyecto
                      </span>
                      <textarea
                        required
                        rows={4}
                        value={message}
                        onChange={(event) => setMessage(event.target.value)}
                        placeholder="Tipo de pieza (spot, logo 3D, modelo PBR), formato y fecha estimada de entrega."
                        className="mt-2 w-full resize-y border-b border-[color:var(--line)] bg-transparent pb-2.5 text-[14.5px] leading-relaxed text-[var(--paper)] outline-none transition-colors placeholder:text-[rgba(233,230,223,0.3)] focus:border-[var(--brand)]"
                      />
                    </label>

                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                      <button type="submit" disabled={isSending} className="btn btn-grad disabled:opacity-60">
                        <span className="btn-grad-glow" aria-hidden="true" />
                        {isSending ? 'Enviando…' : 'Enviar consulta'}
                        <ArrowUpRight className="h-4 w-4" />
                      </button>
                      <span className="font-mono text-[8.5px] uppercase leading-relaxed tracking-[0.12em] text-[var(--muted)]">
                        Respuesta &lt; 24 h · NDA disponible
                      </span>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
