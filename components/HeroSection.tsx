'use client';

import { useState, type FormEvent } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight, Search } from 'lucide-react';
import { PROPERTIES } from '@/lib/properties';

type CategoryFilter = 'todos' | 'terreno' | 'vivenda';

interface HeroSectionProps {
  selectedCategory: CategoryFilter;
  onCategoryChange: (category: CategoryFilter) => void;
  onQuickSearch: (query: string, category: CategoryFilter) => void;
}

const TABS: Array<{ key: CategoryFilter; label: string }> = [
  { key: 'todos', label: 'Todos' },
  { key: 'terreno', label: 'Terrenos' },
  { key: 'vivenda', label: 'Vivendas' },
];

const EASE_SMOOTH: [number, number, number, number] = [0.16, 1, 0.3, 1];

export default function HeroSection({
  selectedCategory,
  onCategoryChange,
  onQuickSearch,
}: HeroSectionProps) {
  const [query, setQuery] = useState('');
  const [slideIndex, setSlideIndex] = useState(0);

  const featuredProperty = PROPERTIES[slideIndex % PROPERTIES.length];

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onQuickSearch(query, selectedCategory);
  };

  const handlePrev = () => {
    setSlideIndex((prev) => (prev - 1 + PROPERTIES.length) % PROPERTIES.length);
  };

  const handleNext = () => {
    setSlideIndex((prev) => (prev + 1) % PROPERTIES.length);
  };

  return (
    <section
      id="inicio"
      className="bg-white pt-[88px] pb-6 md:pt-[96px] md:pb-10 px-4 sm:px-6 lg:px-10"
    >
      <div className="relative mx-auto max-w-[1380px] overflow-hidden rounded-[28px] bg-[#eaece8]">
        {/* Architectural image anchored right-bottom, matching reference silhouette */}
        <motion.div
          initial={{ opacity: 0, scale: 1.03 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.15, ease: EASE_SMOOTH }}
          className="relative min-h-[580px] sm:min-h-[620px] lg:min-h-[670px] flex flex-col justify-between"
        >
          {/* Background Architectural Photography (NO user raw property photos in Hero) */}
          <div className="pointer-events-none hidden lg:block absolute inset-y-0 right-0 w-[68%]">
            <Image
              src="/images/hero-villa-light.jpg"
              alt="Arquitetura contemporânea em madeira e betão sob luz natural suave"
              fill
              priority
              sizes="68vw"
              referrerPolicy="no-referrer"
              className="object-cover object-right-bottom"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-[#eaece8] via-[#eaece8]/55 to-transparent"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-b from-[#eaece8]/80 via-transparent to-transparent h-[42%]"
            />
          </div>

          {/* Top Content: Monumental Dual-Tone Typography */}
          <div className="relative z-10 px-6 pt-10 sm:px-10 sm:pt-12 lg:px-14 lg:pt-14">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: EASE_SMOOTH }}
              className="font-[family-name:var(--font-outfit)] font-semibold tracking-[-0.035em] leading-[1.03] text-[clamp(2.55rem,6.3vw,5.4rem)] max-w-[1060px] text-balance"
            >
              <span className="text-[#161616]">Ligamos você </span>
              <span className="text-[#8e928d]">ao imóvel</span>
              <br />
              <span className="text-[#8e928d]">certo </span>
              <span className="text-[#161616]">em Angola</span>
            </motion.h1>

            {/* Category Tabs + Search Bar */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.16, ease: EASE_SMOOTH }}
              className="mt-8 lg:mt-11 max-w-[460px]"
            >
              <div
                role="tablist"
                aria-label="Filtrar tipo de imóvel"
                className="inline-flex items-center gap-1 rounded-full bg-white/85 p-1 shadow-[0_6px_22px_rgba(0,0,0,0.04)] backdrop-blur-sm"
              >
                {TABS.map((tab) => {
                  const active = selectedCategory === tab.key;
                  return (
                    <button
                      key={tab.key}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => onCategoryChange(tab.key)}
                      className={`rounded-full px-4 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e8920c] ${
                        active
                          ? 'bg-[#161616] text-white'
                          : 'text-[#525550] hover:text-[#161616]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <form
                onSubmit={handleSubmit}
                className="mt-3 flex items-center gap-2 rounded-full bg-white p-1.5 pl-5 shadow-[0_12px_32px_rgba(0,0,0,0.06)] ring-1 ring-[#161616]/6"
              >
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Samba Grande, Cidade da China..."
                  aria-label="Pesquisar localização ou imóvel"
                  className="w-full min-w-0 bg-transparent text-sm text-[#161616] placeholder:text-[#8e928d] focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Pesquisar imóveis"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#e8920c] text-white transition-colors hover:bg-[#cf7f06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#161616]"
                >
                  <Search className="h-4 w-4" />
                </button>
              </form>
            </motion.div>
          </div>

          {/* Mobile/Tablet Architectural Image */}
          <div className="relative mt-8 h-64 sm:h-80 w-full lg:hidden overflow-hidden">
            <Image
              src="/images/hero-villa-light.jpg"
              alt="Arquitetura contemporânea em madeira e betão sob luz natural suave"
              fill
              priority
              sizes="100vw"
              referrerPolicy="no-referrer"
              className="object-cover object-center"
            />
          </div>

          {/* Bottom Row: Editorial Note + Floating Featured Property Card */}
          <div className="relative z-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6 px-6 pb-8 pt-6 sm:px-10 lg:px-14 lg:pb-10 lg:pt-12">
            <motion.blockquote
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.28, ease: EASE_SMOOTH }}
              className="max-w-[300px] text-sm leading-relaxed text-[#4f534e]"
            >
              “Transparência na apresentação, documentação clara e atendimento direto para negociar
              com tranquilidade.”
            </motion.blockquote>

            {/* Floating white architectural card matching reference bottom-right */}
            <motion.div
              key={featuredProperty.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: EASE_SMOOTH }}
              className="w-full max-w-[360px] rounded-2xl bg-white p-5 sm:p-6 shadow-[0_18px_45px_rgba(0,0,0,0.08)]"
            >
              <p className="text-xs font-medium text-[#8e928d]">
                {featuredProperty.categoryLabel} · {featuredProperty.areaDisplay}
              </p>
              <h2 className="mt-1 font-[family-name:var(--font-outfit)] text-lg font-semibold tracking-tight text-[#161616] leading-snug">
                {featuredProperty.shortTitle}
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-[#626660] line-clamp-2">
                {featuredProperty.headline}
              </p>

              <div className="mt-4 flex items-center justify-between gap-3 pt-3 border-t border-[#161616]/8">
                <div className="min-w-0">
                  <span className="block font-[family-name:var(--font-outfit)] text-sm font-bold text-[#161616] tabular-nums whitespace-nowrap">
                    {featuredProperty.priceDisplay}
                  </span>
                  <span className="block text-[11px] text-[#757973] whitespace-nowrap">
                    {featuredProperty.priceUnit} · negociável
                  </span>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <div className="inline-flex items-center rounded-full border border-[#161616]/12 bg-white p-0.5">
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Imóvel anterior"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[#525550] transition-colors hover:bg-[#f3f4f3] hover:text-[#161616]"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Próximo imóvel"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[#525550] transition-colors hover:bg-[#f3f4f3] hover:text-[#161616]"
                    >
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <Link
                    href={`#${featuredProperty.id}`}
                    aria-label={`Ver detalhes de ${featuredProperty.title}`}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#e8920c] text-white transition-colors hover:bg-[#cf7f06]"
                  >
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
