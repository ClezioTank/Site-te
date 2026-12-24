'use client';

import Link from 'next/link';
import { motion } from 'motion/react';
import { ArrowRight, Compass, Home, MessageCircle } from 'lucide-react';
import { CALL_CONTACT, WHATSAPP_CONTACT } from '@/lib/properties';

const VALUE_CARDS = [
  {
    icon: Compass,
    title: 'Terrenos em primeira linha',
    description:
      'Área de 240 hectares oposto à Cidade da China, direção do Novo Século, com Direito de Superfície e Registo Predial.',
    href: '#terreno-240ha',
  },
  {
    icon: Home,
    title: 'Vivenda pronta a visitar',
    description:
      'T3+1 na Samba Grande, por detrás da Trirumo e junto à Escola Kaposoka, com água, luz e negociação direta.',
    href: '#vivenda-samba',
  },
  {
    icon: MessageCircle,
    title: 'Contacto rápido sem burocracia',
    description: `Atendimento via WhatsApp (${WHATSAPP_CONTACT.display}) e chamadas (${CALL_CONTACT.display}) para agendar visitas com agilidade.`,
    href: '#contacto',
  },
];

const EASE_SMOOTH: [number, number, number, number] = [0.16, 1, 0.3, 1];

export default function AdvisorySection() {
  return (
    <section id="sobre" className="bg-white py-16 md:py-24 scroll-mt-20">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
          {/* Left Column — Honest Agency Facts (NO fake reviews or fabricated numbers) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8, ease: EASE_SMOOTH }}
            className="lg:col-span-5 flex flex-col justify-between"
          >
            <div>
              <h2 className="font-[family-name:var(--font-outfit)] text-4xl sm:text-5xl font-semibold tracking-[-0.03em] leading-[1.08] text-balance">
                <span className="text-[#161616]">Negócios reais </span>
                <span className="text-[#8e928d]">apresentados com </span>
                <span className="text-[#161616]">clareza</span>
              </h2>
              <p className="mt-5 text-[15px] leading-relaxed text-[#626660] max-w-[44ch]">
                Mostramos apenas informação verdadeira dos imóveis em carteira: localização,
                documentação, preço negociável e fotografias fiéis para gerar confiança desde o
                primeiro contacto.
              </p>
            </div>

            <div className="mt-12 grid grid-cols-3 gap-6 border-t border-[#161616]/10 pt-8 max-w-md">
              <div>
                <p className="font-[family-name:var(--font-outfit)] text-2xl sm:text-3xl font-bold tracking-tight text-[#161616] tabular-nums">
                  240 ha
                </p>
                <p className="mt-1 text-xs text-[#737771]">Área em carteira</p>
              </div>
              <div>
                <p className="font-[family-name:var(--font-outfit)] text-2xl sm:text-3xl font-bold tracking-tight text-[#161616] tabular-nums">
                  2
                </p>
                <p className="mt-1 text-xs text-[#737771]">Imóveis ativos</p>
              </div>
              <div>
                <p className="font-[family-name:var(--font-outfit)] text-2xl sm:text-3xl font-bold tracking-tight text-[#161616]">
                  Direto
                </p>
                <p className="mt-1 text-xs text-[#737771]">Sem intermediários</p>
              </div>
            </div>
          </motion.div>

          {/* Subtle center vertical divider on desktop matching reference */}
          <div className="hidden lg:flex lg:col-span-1 justify-center pt-12">
            <div className="flex flex-col items-center">
              <span className="h-16 w-[2px] bg-[#161616]" />
              <span className="h-44 w-px bg-[#161616]/12" />
            </div>
          </div>

          {/* Right Column — 3 Stacked White Cards with Circular Amber Icons */}
          <div className="lg:col-span-6 space-y-4">
            {VALUE_CARDS.map((card, index) => {
              const Icon = card.icon;
              return (
                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.7, delay: index * 0.08, ease: EASE_SMOOTH }}
                >
                  <Link
                    href={card.href}
                    className="group flex flex-col sm:flex-row sm:items-end justify-between gap-5 rounded-2xl border border-[#161616]/8 bg-white p-6 transition-all duration-200 hover:border-[#e8920c]/45 hover:shadow-[0_14px_34px_rgba(0,0,0,0.05)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e8920c]"
                  >
                    <div className="flex items-start gap-4 min-w-0">
                      <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#e8920c] text-white">
                        <Icon className="h-5 w-5" />
                      </span>
                      <div className="min-w-0">
                        <h3 className="font-[family-name:var(--font-outfit)] text-xl font-semibold tracking-tight text-[#161616]">
                          {card.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[#626660] max-w-[46ch]">
                          {card.description}
                        </p>
                      </div>
                    </div>

                    <span className="inline-flex h-9 w-12 shrink-0 items-center justify-center rounded-full border border-[#161616]/12 text-[#161616] transition-all duration-200 group-hover:border-[#e8920c] group-hover:bg-[#e8920c] group-hover:text-white self-end sm:self-end">
                      <ArrowRight className="h-4 w-4" />
                    </span>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
