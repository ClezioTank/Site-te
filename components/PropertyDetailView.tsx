'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  Check,
  MapPin,
  MessageCircle,
  Phone,
  SlidersHorizontal,
} from 'lucide-react';
import {
  AGENCY_INFO,
  CALL_CONTACT,
  WHATSAPP_CONTACT,
  buildWhatsAppUrl,
  type PropertyItem,
} from '@/lib/properties';

const EASE_SMOOTH: [number, number, number, number] = [0.16, 1, 0.3, 1];

export default function PropertyDetailView({
  property,
}: {
  property: PropertyItem;
}) {
  const [showOriginal, setShowOriginal] = useState(false);
  const whatsappUrl = buildWhatsAppUrl(property.whatsappMessage);

  return (
    <div className="bg-white text-[#161616] pt-28 pb-16 md:pt-32 md:pb-24">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <Link
          href="/#imoveis"
          className="inline-flex items-center gap-2 text-sm font-medium text-[#626660] transition-colors hover:text-[#161616]"
        >
          <ArrowLeft className="h-4 w-4" />
          Voltar para todos os imóveis
        </Link>

        <div className="mt-6 max-w-3xl">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#757973]">
            <span>{property.categoryLabel}</span>
            <span aria-hidden="true">·</span>
            <span>{property.areaDisplay}</span>
            {property.negotiable && (
              <>
                <span aria-hidden="true">·</span>
                <span>Negociável</span>
              </>
            )}
          </div>
          <h1 className="mt-3 font-[family-name:var(--font-outfit)] text-3xl sm:text-5xl font-semibold tracking-[-0.03em] leading-[1.06] text-[#161616] text-balance">
            {property.title}
          </h1>
          <p className="mt-3 flex items-start gap-2 text-base text-[#525550]">
            <MapPin className="h-5 w-5 shrink-0 mt-0.5 text-[#e8920c]" />
            <span>{property.locationDetail}</span>
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Main Gallery & Description */}
          <div className="lg:col-span-8">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: EASE_SMOOTH }}
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[22px] bg-[#eaece8]">
                <Image
                  src={showOriginal ? property.imageOriginal : property.imageEnhanced}
                  alt={property.imageAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 66vw"
                  referrerPolicy="no-referrer"
                  className="object-cover transition-opacity duration-500"
                />
              </div>

              <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3 text-xs text-[#626660]">
                <p className="max-w-lg leading-relaxed">
                  {showOriginal
                    ? 'Fotografia original enviada pela corretora, sem qualquer tratamento.'
                    : property.imageHonestyNote}
                </p>
                <button
                  type="button"
                  onClick={() => setShowOriginal((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#161616]/15 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#161616] whitespace-nowrap shrink-0 transition-colors hover:bg-[#161616] hover:text-white"
                >
                  <SlidersHorizontal className="h-3.5 w-3.5" />
                  {showOriginal ? 'Ver foto tratada' : 'Comparar original'}
                </button>
              </div>
            </motion.div>

            <div className="mt-10 border-t border-[#161616]/10 pt-8 space-y-4">
              <h2 className="font-[family-name:var(--font-outfit)] text-2xl font-semibold text-[#161616]">
                Descrição do imóvel
              </h2>
              {property.descriptionParagraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-[15px] leading-relaxed text-[#525550] max-w-[68ch]"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-10 border-t border-[#161616]/10 pt-8">
              <h2 className="font-[family-name:var(--font-outfit)] text-2xl font-semibold text-[#161616]">
                Destaques principais
              </h2>
              <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {property.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-[#3b3e3a]">
                    <Check className="h-4 w-4 shrink-0 mt-0.5 text-[#e8920c]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-10 border-t border-[#161616]/10 pt-8">
              <h2 className="font-[family-name:var(--font-outfit)] text-2xl font-semibold text-[#161616]">
                Ficha técnica
              </h2>
              <dl className="mt-5 divide-y divide-[#161616]/10 border-y border-[#161616]/10">
                {property.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-6 text-sm"
                  >
                    <dt className="text-[#626660]">{spec.label}</dt>
                    <dd className="font-semibold text-[#161616] tabular-nums sm:text-right">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          {/* Sticky Contact Panel */}
          <aside className="lg:col-span-4 lg:sticky lg:top-28 rounded-[24px] border border-[#161616]/8 bg-[#f3f4f3] p-6 sm:p-7">
            <span className="block text-xs font-medium text-[#626660]">
              Valor de venda ({property.priceUnit})
            </span>
            <p className="mt-1 font-[family-name:var(--font-outfit)] text-3xl font-bold tracking-tight text-[#161616] tabular-nums">
              {property.priceDisplay}
            </p>
            <p className="mt-1 text-xs font-semibold text-[#161616]">
              {property.negotiable ? 'Condição negociável' : 'Condição fixa'}
            </p>
            <p className="mt-2.5 text-xs leading-relaxed text-[#525550]">
              {property.priceNote}
            </p>

            <div className="mt-6 space-y-2.5">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#25d366] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1fb855]"
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp {WHATSAPP_CONTACT.display}
              </a>

              <a
                href={CALL_CONTACT.href}
                className="flex w-full min-h-[42px] items-center justify-center gap-2 rounded-full border border-[#161616]/20 bg-white px-5 py-2 text-sm font-semibold text-[#161616] tabular-nums transition-colors hover:bg-[#161616] hover:text-white"
              >
                <Phone className="h-4 w-4" />
                Ligar: {CALL_CONTACT.display}
              </a>
            </div>

            <p className="mt-5 text-xs leading-relaxed text-[#626660]">
              WhatsApp ({WHATSAPP_CONTACT.display}) para atendimento rápido com mensagem pronta.
              Ligue para {CALL_CONTACT.display} para falar diretamente com a equipa da {AGENCY_INFO.name}.
            </p>
          </aside>
        </div>
      </div>
    </div>
  );
}
