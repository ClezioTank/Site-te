'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { AGENCY_INFO } from '@/lib/properties';

const NAV_LINKS = [
  { label: 'Início', href: '/#inicio' },
  { label: 'Imóveis', href: '/#imoveis' },
  { label: 'Sobre', href: '/#sobre' },
  { label: 'Contacto', href: '/#contacto' },
];

export default function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-[#161616]/8 shadow-[0_2px_16px_rgba(0,0,0,0.03)]'
          : 'bg-white/90 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-[76px] max-w-[1380px] items-center justify-between gap-8 px-5 sm:px-8 lg:px-12">
        {/* Zone 1: Clean single brand mark */}
        <Link
          href="/#inicio"
          className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e8920c] rounded-full"
        >
          <span
            aria-hidden="true"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#e8920c] font-[family-name:var(--font-outfit)] text-xs font-bold tracking-tight text-white"
          >
            FJ
          </span>
          <span className="font-[family-name:var(--font-outfit)] text-[1.05rem] font-semibold tracking-tight text-[#161616]">
            {AGENCY_INFO.shortName}
          </span>
        </Link>

        {/* Zone 2: 4 clean single-line links */}
        <nav
          aria-label="Navegação principal"
          className="hidden md:flex items-center gap-8 text-[0.875rem] font-medium text-[#525550]"
        >
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="whitespace-nowrap shrink-0 py-1 transition-colors duration-200 hover:text-[#161616] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e8920c] rounded-sm"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            href="/#contacto"
            className="hidden md:inline-flex min-h-[40px] items-center justify-center rounded-full bg-[#161616] px-5 py-2 text-[0.8125rem] font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-[#2d2d2d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e8920c]"
          >
            Agendar Visita
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={mobileOpen}
            className="inline-flex md:hidden h-11 w-11 items-center justify-center rounded-full border border-[#161616]/12 text-[#161616] transition-colors hover:bg-[#f3f4f3] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e8920c]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            aria-label="Menu móvel"
            className="md:hidden bg-white border-b border-[#161616]/10 px-6 pb-6 pt-2 shadow-lg"
          >
            <div className="flex flex-col divide-y divide-[#161616]/8">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-3.5 text-sm font-medium text-[#3b3e3a] hover:text-[#161616]"
                >
                  {item.label}
                </Link>
              ))}
            </div>
            <Link
              href="/#contacto"
              onClick={() => setMobileOpen(false)}
              className="mt-5 flex w-full min-h-[46px] items-center justify-center rounded-full bg-[#161616] px-5 py-3 text-sm font-semibold text-white"
            >
              Agendar Visita
            </Link>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
