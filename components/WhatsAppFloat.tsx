'use client';

import { motion } from 'motion/react';
import { MessageCircle, Phone } from 'lucide-react';
import { WHATSAPP_CONTACT, buildWhatsAppUrl } from '@/lib/properties';

export default function WhatsAppFloat() {
  const href = buildWhatsAppUrl(WHATSAPP_CONTACT.defaultMessage);

  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Falar no WhatsApp ${WHATSAPP_CONTACT.display}`}
      initial={{ opacity: 0, scale: 0.88, y: 14 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ scale: 1.04, y: -2 }}
      whileTap={{ scale: 0.97 }}
      className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-3 rounded-full bg-[#25d366] pl-2 pr-2 sm:pr-5 py-2 text-white shadow-[0_14px_34px_rgba(18,140,126,0.45)] ring-2 ring-white transition-colors duration-200 hover:bg-[#1ebe57] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#161616] focus-visible:ring-offset-2"
    >
      <span className="relative inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-[#128c7e]">
        <MessageCircle className="h-6 w-6 fill-[#25d366] text-[#128c7e]" strokeWidth={1.75} />
        <Phone
          className="absolute h-2.5 w-2.5 text-white fill-white"
          strokeWidth={2.2}
          aria-hidden="true"
        />
      </span>
      <span className="hidden sm:flex flex-col leading-tight text-left">
        <span className="text-[11px] font-medium text-white/90">Atendimento direto</span>
        <span className="text-sm font-bold tracking-tight whitespace-nowrap">
          WhatsApp
        </span>
      </span>
    </motion.a>
  );
}
