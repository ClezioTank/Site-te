'use client';

import { useState, type FormEvent } from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, MessageCircle, Phone } from 'lucide-react';
import {
  CALL_CONTACT,
  PROPERTIES,
  WHATSAPP_CONTACT,
  buildWhatsAppUrl,
} from '@/lib/properties';

const EASE_SMOOTH: [number, number, number, number] = [0.16, 1, 0.3, 1];

export default function ContactSection() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedSlug, setSelectedSlug] = useState(PROPERTIES[0].slug);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const selectedProperty =
    PROPERTIES.find((item) => item.slug === selectedSlug) ?? PROPERTIES[0];

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanPhone = phone.trim();

    if (cleanName.length < 2) {
      setError('Por favor, indique o seu nome.');
      return;
    }
    if (cleanPhone.replace(/\D/g, '').length < 8) {
      setError('Por favor, indique um número de telefone válido.');
      return;
    }

    setError('');
    setSubmitted(true);
  };

  const compiledWhatsApp = buildWhatsAppUrl(
    `Olá, FJ Imóveis & Investimentos! Meu nome é ${name.trim() || 'Interessado(a)'} (contacto: ${
      phone.trim() || 'não indicado'
    }). Gostaria de conversar sobre: ${selectedProperty.title} (${selectedProperty.priceDisplay} ${selectedProperty.priceUnit}). ${
      message.trim() || 'Podem confirmar disponibilidade e marcar uma visita?'
    }`
  );

  return (
    <section id="contacto" className="bg-white py-16 md:py-24 scroll-mt-16">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Contact Details */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, ease: EASE_SMOOTH }}
            className="lg:col-span-5"
          >
            <h2 className="font-[family-name:var(--font-outfit)] text-4xl sm:text-5xl font-semibold tracking-[-0.03em] leading-[1.06] text-balance">
              <span className="text-[#161616]">Fale direto e </span>
              <span className="text-[#8e928d]">agende a </span>
              <span className="text-[#161616]">sua visita</span>
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-[#626660] max-w-[46ch]">
              Cada canal tem a sua função para facilitar o atendimento rápido, tanto para quem quer
              fechar negócio quanto para esclarecer dúvidas antes da visita.
            </p>

            <div className="mt-8 divide-y divide-[#161616]/10 border-y border-[#161616]/10">
              {/* WhatsApp Principal: 956 353 22 */}
              <div className="py-4 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <span className="block text-xs font-medium text-[#1b7f40]">
                    {WHATSAPP_CONTACT.label}
                  </span>
                  <a
                    href={buildWhatsAppUrl(WHATSAPP_CONTACT.defaultMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-0.5 inline-flex items-center gap-2 font-[family-name:var(--font-outfit)] text-xl font-semibold tracking-tight text-[#161616] tabular-nums hover:text-[#1b7f40] transition-colors"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0 text-[#25d366]" />
                    {WHATSAPP_CONTACT.display}
                  </a>
                </div>
                <a
                  href={buildWhatsAppUrl(WHATSAPP_CONTACT.defaultMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-9 items-center justify-center rounded-full bg-[#25d366] px-4 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#1fb855]"
                >
                  WhatsApp
                </a>
              </div>

              {/* Chamadas diretas: 944 553 099 */}
              <div className="py-4 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <span className="block text-xs font-medium text-[#626660]">
                    {CALL_CONTACT.label}
                  </span>
                  <a
                    href={CALL_CONTACT.href}
                    className="mt-0.5 inline-flex items-center gap-2 font-[family-name:var(--font-outfit)] text-xl font-semibold tracking-tight text-[#161616] tabular-nums hover:text-[#e8920c] transition-colors"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-[#e8920c]" />
                    {CALL_CONTACT.display}
                  </a>
                </div>
                <a
                  href={CALL_CONTACT.href}
                  className="inline-flex h-9 items-center justify-center rounded-full border border-[#161616]/20 px-4 text-xs font-semibold text-[#161616] whitespace-nowrap shrink-0 transition-colors hover:bg-[#161616] hover:text-white"
                >
                  Ligar
                </a>
              </div>
            </div>
          </motion.div>

          {/* Inquiry Form */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, delay: 0.08, ease: EASE_SMOOTH }}
            className="lg:col-span-7 rounded-[24px] border border-[#161616]/8 bg-[#f3f4f3] p-6 sm:p-8 lg:p-10"
          >
            {submitted ? (
              <div className="py-6">
                <CheckCircle2 className="h-10 w-10 text-[#25d366]" />
                <h3 className="mt-4 font-[family-name:var(--font-outfit)] text-2xl font-semibold text-[#161616]">
                  Mensagem pronta para o WhatsApp
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#525550] max-w-[54ch]">
                  Clique no botão abaixo para abrir a conversa já preenchida diretamente no
                  WhatsApp oficial de atendimento ({WHATSAPP_CONTACT.display}).
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={compiledWhatsApp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#25d366] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1fb855]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    Enviar para {WHATSAPP_CONTACT.display}
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setMessage('');
                    }}
                    className="inline-flex min-h-[46px] items-center rounded-full border border-[#161616]/20 bg-white px-5 py-2.5 text-sm font-semibold text-[#161616] transition-colors hover:bg-[#fafbf9]"
                  >
                    Novo pedido
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div>
                  <h3 className="font-[family-name:var(--font-outfit)] text-2xl font-semibold text-[#161616]">
                    Preparar mensagem estratégica
                  </h3>
                  <p className="mt-1 text-sm text-[#626660]">
                    Escolha o imóvel e gere uma mensagem pronta para enviar pelo WhatsApp.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold text-[#3b3e3a] mb-1.5"
                    >
                      Nome completo
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Ex.: António Manuel"
                      className="w-full min-h-[46px] rounded-full border border-[#161616]/12 bg-white px-5 text-sm text-[#161616] placeholder:text-[#8e928d] focus:border-[#e8920c] focus:outline-none focus:ring-2 focus:ring-[#e8920c]/20"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-semibold text-[#3b3e3a] mb-1.5"
                    >
                      Telefone / WhatsApp
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Ex.: 944 000 000"
                      className="w-full min-h-[46px] rounded-full border border-[#161616]/12 bg-white px-5 text-sm text-[#161616] placeholder:text-[#8e928d] tabular-nums focus:border-[#e8920c] focus:outline-none focus:ring-2 focus:ring-[#e8920c]/20"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-property"
                    className="block text-xs font-semibold text-[#3b3e3a] mb-1.5"
                  >
                    Imóvel de interesse
                  </label>
                  <select
                    id="contact-property"
                    value={selectedSlug}
                    onChange={(e) => setSelectedSlug(e.target.value)}
                    className="w-full min-h-[46px] rounded-full border border-[#161616]/12 bg-white px-5 text-sm text-[#161616] focus:border-[#e8920c] focus:outline-none focus:ring-2 focus:ring-[#e8920c]/20"
                  >
                    {PROPERTIES.map((item) => (
                      <option key={item.slug} value={item.slug}>
                        {item.title} — {item.priceDisplay} ({item.priceUnit})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold text-[#3b3e3a] mb-1.5"
                  >
                    Observações (opcional)
                  </label>
                  <textarea
                    id="contact-message"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Indique dúvidas sobre documentação ou o melhor dia para visitar."
                    className="w-full rounded-2xl border border-[#161616]/12 bg-white px-5 py-3 text-sm text-[#161616] placeholder:text-[#8e928d] focus:border-[#e8920c] focus:outline-none focus:ring-2 focus:ring-[#e8920c]/20 resize-none"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-sm font-medium text-[#b42318]">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[#161616] px-8 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#2d2d2d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e8920c]"
                >
                  Preparar envio no WhatsApp
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
