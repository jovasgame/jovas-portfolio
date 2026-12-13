import React, { useState } from 'react';
import { CheckCircle2, Plus } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

interface FaqItem {
  q: string;
  a: string;
}

const HOME_FAQS: FaqItem[] = [
  {
    q: '¿Cuánto tiempo toma producir un spot comercial o animación 3D?',
    a: 'Un logo animado o pieza corta suele entregarse en 1 a 2 semanas; un spot comercial de 15 a 45 segundos con modelado y lookdev 3D toma entre 2 y 3 semanas desde la aprobación del brief y los styleframes.'
  },
  {
    q: '¿Trabajas con empresas y agencias fuera de El Salvador?',
    a: 'Sí. Toda la operación es remota en horario CST con reuniones ordenadas por hito, compartiendo styleframes, animatics y renders descargables en la nube para equipos en Centroamérica, Norteamérica y Europa.'
  },
  {
    q: '¿Qué entregables recibo al finalizar el proyecto?',
    a: 'Masters en 4K o 1080p (ProRes 422 y MP4 H.264), versiones adaptadas a 16:9, 1:1 y 9:16 si el alcance lo incluye, piezas en canal alfa transparente para logotipos y archivos GLB PBR cuando el proyecto es 3D interactivo.'
  },
  {
    q: '¿Cómo funciona el proceso de revisiones para evitar sorpresas?',
    a: 'Dividimos la producción en hitos verificables: 1) Brief y styleframes, 2) Animatic o clay render en movimiento, 3) Render y composición final. Cada hito incluye rondas ordenadas de ajuste antes de pasar a la siguiente etapa.'
  },
  {
    q: '¿Puedes integrarte como partner 3D/Motion para una agencia creativa?',
    a: 'Sí. Colaboro habitualmente con agencias y productoras ejecutando styleframes de pitch, modelado de producto, animación 2D/3D y composición bajo confidencialidad y cumplimiento estricto de calendario.'
  },
  {
    q: '¿Necesito tener el guion o modelos 3D listos antes de cotizar?',
    a: 'No es indispensable. Con tu objetivo comercial, referencias visuales, manual de marca o fotografías del producto puedo estructurar el guion visual, modelar desde cero y proponerte el alcance exacto.'
  },
  {
    q: '¿Qué necesito enviar para recibir una cotización clara?',
    a: 'Tipo de pieza (spot, logo 3D, modelado de producto, ilustración o activos GLB), duración o cantidad de piezas aproximada, fecha objetivo y cualquier referencia visual. Respondo con alcance, tiempos y presupuesto.'
  },
  {
    q: '¿Los modelos 3D producidos pueden usarse también en mi sitio web?',
    a: 'Sí. Si lo defines al inicio, optimizo la geometría y los mapas PBR para exportar tanto renders publicitarios 4K como un archivo GLB ligero listo para visores 360° en navegador.'
  }
];

interface FaqContactSectionProps {
  /** Las preguntas frecuentes solo viven en la página de inicio. */
  showFaq?: boolean;
  /** Bloque opcional que se inserta entre el acordeón de FAQ y el formulario de contacto. */
  children?: React.ReactNode;
}

export const FaqContactSection: React.FC<FaqContactSectionProps> = ({
  showFaq = true,
  children
}) => {
  const { addContactMessage } = usePortfolio();
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [details, setDetails] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'sent' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const faqs = HOME_FAQS;

  const scrollToForm = () => {
    const el = document.getElementById('contacto');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (honeypot.trim()) return;
    if (!name.trim() || !email.trim() || !details.trim()) {
      setStatus('error');
      setErrorMsg('Completa los tres campos para enviar tu solicitud.');
      return;
    }

    setStatus('submitting');
    setErrorMsg('');

    try {
      const result = await addContactMessage({
        name: name.trim(),
        email: email.trim(),
        projectType: 'Cotización de proyecto',
        message: details.trim(),
        website: honeypot
      });

      if (!result.ok) {
        throw new Error(result.error || 'No se pudo enviar el mensaje.');
      }

      setStatus('sent');
      setName('');
      setEmail('');
      setDetails('');
    } catch (err: any) {
      setStatus('error');
      setErrorMsg(err?.message || 'Error de conexión. Intenta nuevamente o escribe directo al correo.');
    }
  };

  return (
    <>
      {/* ==================== BLOQUE 9: FAQ ACORDEÓN 880px (EXACTO A COSMOS BLOCK 10) ==================== */}
      {showFaq && (
        <section id="faq" className="py-20 sm:py-28 px-3 sm:px-5 bg-[#292626] border-t border-[#F5F1EB]/10">
          <div className="max-w-[880px] mx-auto space-y-10">
            <div className="text-center space-y-3">
              <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#F5F1EB]/50 block">
                PREGUNTAS FRECUENTES
              </span>
              <h2 className="font-display font-medium text-3xl sm:text-5xl text-[#F5F1EB] tracking-[-0.035em]">
                Preguntas frecuentes
              </h2>
            </div>

            <div className="space-y-3">
              {faqs.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={item.q}
                    className={`rounded-2xl bg-[#121010] border transition-colors overflow-hidden ${
                      isOpen ? 'border-[#ED8738]/60' : 'border-[#F5F1EB]/10 hover:border-[#F5F1EB]/25'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full px-5 sm:px-7 py-5 sm:py-6 flex items-center justify-between gap-4 text-left cursor-pointer"
                    >
                      <div className="flex items-center gap-4 min-w-0">
                        <span className="w-7 h-7 rounded-full bg-[#C62F38] text-[#F5F1EB] text-xs font-semibold inline-flex items-center justify-center shrink-0 tabular">
                          {idx + 1}
                        </span>
                        <h3 className="font-display font-medium text-sm sm:text-lg text-[#F5F1EB] leading-snug">
                          {item.q}
                        </h3>
                      </div>
                      <span
                        className={`w-8 h-8 rounded-full border border-[#F5F1EB]/15 inline-flex items-center justify-center shrink-0 text-[#F5F1EB] transition-transform duration-200 ${
                          isOpen ? 'rotate-45 border-[#ED8738] text-[#ED8738]' : ''
                        }`}
                        aria-hidden="true"
                      >
                        <Plus className="w-4 h-4" />
                      </span>
                    </button>

                    {isOpen && (
                      <div className="px-5 sm:px-7 pb-6 pl-16 sm:pl-[72px] text-sm text-[#F5F1EB]/75 leading-relaxed">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Tarjeta inferior "¿Aún tienes dudas?" exacta a Cosmos */}
            <div className="rounded-2xl bg-[#121010] border border-[#F5F1EB]/12 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
              <div className="space-y-1">
                <h3 className="font-display font-medium text-xl text-[#F5F1EB]">
                  ¿Aún tienes dudas técnicas sobre tu proyecto?
                </h3>
                <p className="text-sm text-[#F5F1EB]/60">
                  Cuéntame formato, plazos y objetivo; te respondo directamente con una propuesta clara.
                </p>
              </div>
              <button
                type="button"
                onClick={scrollToForm}
                className="shrink-0 inline-flex items-center justify-center rounded-xl bg-[#ED8738] text-[#121010] hover:bg-[#F5F1EB] font-semibold text-sm px-6 py-3.5 transition-colors cursor-pointer"
              >
                Cotizar proyecto
              </button>
            </div>
          </div>
        </section>
      )}

      {children}

      {/* ==================== BLOQUE 11: CTA DE CIERRE + FORMULARIO EXACTO DE 3 CAMPOS ==================== */}
      <section id="contacto" className="py-16 sm:py-24 px-3 sm:px-5 bg-[#292626]">
        <div className="max-w-[1440px] mx-auto rounded-[24px] sm:rounded-[30px] bg-[#121010] border border-[#F5F1EB]/12 p-6 sm:p-12 lg:p-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Izquierda (6 cols): Mensaje monumental de cierre */}
          <div className="lg:col-span-6 space-y-6">
            <span className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.16em] text-[#ED8738]">
              <span className="w-2 h-2 rounded-full bg-[#ED8738] online-pulse" aria-hidden="true" />
              <span>DISPONIBILIDAD PARA PROYECTOS</span>
            </span>

            <h2 className="font-display font-medium text-3xl sm:text-5xl lg:text-[54px] text-[#F5F1EB] leading-[1.04] tracking-[-0.036em]">
              Inicia tu próximo proyecto audiovisual con JOVAS.
            </h2>

            <p className="text-sm sm:text-base text-[#F5F1EB]/70 max-w-lg leading-relaxed">
              Comparte el tipo de pieza, plazo estimado y objetivo comercial. Respondo directamente con
              alcance, cronograma por hitos y presupuesto cerrado.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-3 max-w-md border-t border-dashed border-[#F5F1EB]/14">
              <div>
                <span className="text-[11px] uppercase tracking-[0.12em] text-[#F5F1EB]/45 block">
                  Respuesta habitual
                </span>
                <span className="text-sm font-medium text-[#F5F1EB]">Menos de 24 h hábiles</span>
              </div>
              <div>
                <span className="text-[11px] uppercase tracking-[0.12em] text-[#F5F1EB]/45 block">
                  Modalidad
                </span>
                <span className="text-sm font-medium text-[#F5F1EB]">Proyecto cerrado o partner</span>
              </div>
            </div>
          </div>

          {/* Derecha (6 cols): Formulario obligatorio de exactamente 3 campos */}
          <div className="lg:col-span-6">
            {status === 'sent' ? (
              <div className="rounded-2xl bg-[#292626] border border-[#ED8738]/50 p-8 text-center space-y-4">
                <CheckCircle2 className="w-10 h-10 text-[#ED8738] mx-auto" />
                <h3 className="font-display font-medium text-2xl text-[#F5F1EB]">
                  Brief recibido correctamente
                </h3>
                <p className="text-sm text-[#F5F1EB]/75 max-w-md mx-auto">
                  Gracias por escribir. Revisaré los detalles de tu proyecto y te responderé por correo
                  con una propuesta de alcance y tiempos.
                </p>
                <button
                  type="button"
                  onClick={() => setStatus('idle')}
                  className="inline-flex items-center justify-center rounded-xl bg-[#F5F1EB] text-[#121010] hover:bg-[#ED8738] font-semibold text-xs px-5 py-2.5 transition-colors cursor-pointer"
                >
                  Enviar otra consulta
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="rounded-2xl bg-[#292626] border border-[#F5F1EB]/12 p-6 sm:p-8 space-y-5"
              >
                {/* Campo honeypot anti-spam oculto */}
                <input
                  type="text"
                  name="website"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                  tabIndex={-1}
                  autoComplete="off"
                  className="hidden"
                  aria-hidden="true"
                />

                {/* Campo 1 */}
                <div className="space-y-1.5">
                  <label htmlFor="contact-name" className="text-xs font-medium text-[#F5F1EB]/80 block">
                    Nombre y empresa
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ej. Andrea Morales — Agencia Norte"
                    className="w-full rounded-xl bg-[#121010] border border-[#F5F1EB]/14 focus:border-[#ED8738] px-4 py-3 text-sm text-[#F5F1EB] placeholder-[#F5F1EB]/35 transition-colors"
                  />
                </div>

                {/* Campo 2 */}
                <div className="space-y-1.5">
                  <label htmlFor="contact-email" className="text-xs font-medium text-[#F5F1EB]/80 block">
                    Correo electrónico
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="tu@empresa.com"
                    className="w-full rounded-xl bg-[#121010] border border-[#F5F1EB]/14 focus:border-[#ED8738] px-4 py-3 text-sm text-[#F5F1EB] placeholder-[#F5F1EB]/35 transition-colors"
                  />
                </div>

                {/* Campo 3 */}
                <div className="space-y-1.5">
                  <label htmlFor="contact-message" className="text-xs font-medium text-[#F5F1EB]/80 block">
                    Detalles del proyecto
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={4}
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    placeholder="Tipo de pieza (spot 3D, logo animado, modelado PBR...), duración o cantidad y fecha ideal de entrega."
                    className="w-full rounded-xl bg-[#121010] border border-[#F5F1EB]/14 focus:border-[#ED8738] px-4 py-3 text-sm text-[#F5F1EB] placeholder-[#F5F1EB]/35 transition-colors resize-none"
                  />
                </div>

                {status === 'error' && errorMsg && (
                  <p className="text-xs text-[#C62F38] font-medium" role="alert">
                    {errorMsg}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="w-full inline-flex items-center justify-center rounded-xl bg-[#ED8738] text-[#121010] hover:bg-[#F5F1EB] disabled:opacity-60 font-semibold text-sm px-6 py-4 transition-colors cursor-pointer"
                >
                  {status === 'submitting' ? 'Enviando solicitud...' : 'Cotizar proyecto'}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
};
