'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'motion/react';
import {
  ArrowUpRight,
  Building2,
  Check,
  MapPin,
  MessageCircle,
  Phone,
  Search,
  SlidersHorizontal,
} from 'lucide-react';
import {
  CALL_CONTACT,
  WHATSAPP_CONTACT,
  buildWhatsAppUrl,
  type PropertyItem,
} from '@/lib/properties';

export type CategoryFilter = 'todos' | 'terreno' | 'vivenda';
export type SortOrder = 'padrao' | 'caro-barato' | 'barato-caro';

interface PropertyShowcaseProps {
  properties: PropertyItem[];
  categoryFilter: CategoryFilter;
  locationFilter: string;
  sortOrder: SortOrder;
  searchText: string;
  onCategoryChange: (value: CategoryFilter) => void;
  onLocationChange: (value: string) => void;
  onSortChange: (value: SortOrder) => void;
  onSearchChange: (value: string) => void;
  onResetFilters: () => void;
}

const EASE_SMOOTH: [number, number, number, number] = [0.16, 1, 0.3, 1];

const LOCATION_OPTIONS = [
  { value: 'todas', label: 'Todas as localizações' },
  { value: 'Cidade da China / Novo Século', label: 'Cidade da China / Novo Século' },
  { value: 'Samba Grande', label: 'Samba Grande' },
];

function PropertyCard({ property }: { property: PropertyItem }) {
  const [showOriginal, setShowOriginal] = useState(false);
  const whatsappHref = buildWhatsAppUrl(property.whatsappMessage);

  return (
    <motion.article
      id={property.id}
      layout
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, ease: EASE_SMOOTH }}
      className="scroll-mt-28 flex flex-col overflow-hidden rounded-[22px] border border-[#161616]/8 bg-white shadow-[0_10px_30px_rgba(0,0,0,0.03)]"
    >
      {/* Photo container */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#eaece8]">
        <Image
          src={showOriginal ? property.imageOriginal : property.imageEnhanced}
          alt={property.imageAlt}
          fill
          sizes="(max-width: 1024px) 100vw, 50vw"
          referrerPolicy="no-referrer"
          className="object-cover transition-transform duration-700 ease-out hover:scale-[1.03]"
        />
      </div>

      {/* Subtle photo comparison bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#161616]/8 bg-[#fafbf9] px-5 py-2.5 text-xs text-[#626660]">
        <span className="truncate">
          {showOriginal ? 'Foto original enviada' : property.imageHonestyNote}
        </span>
        <button
          type="button"
          onClick={() => setShowOriginal((prev) => !prev)}
          className="inline-flex items-center gap-1.5 rounded-full border border-[#161616]/15 bg-white px-3 py-1 text-[11px] font-semibold text-[#161616] whitespace-nowrap shrink-0 transition-colors hover:bg-[#161616] hover:text-white"
        >
          <SlidersHorizontal className="h-3 w-3" />
          {showOriginal ? 'Ver foto tratada' : 'Comparar original'}
        </button>
      </div>

      {/* Card body */}
      <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
        <div>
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

          <h3 className="mt-2 font-[family-name:var(--font-outfit)] text-2xl font-semibold tracking-tight text-[#161616] leading-tight text-balance">
            {property.title}
          </h3>

          <p className="mt-2.5 flex items-start gap-2 text-sm text-[#525550]">
            <MapPin className="h-4 w-4 shrink-0 mt-0.5 text-[#e8920c]" />
            <span>{property.locationDetail}</span>
          </p>

          <p className="mt-4 text-sm leading-relaxed text-[#626660]">
            {property.summary}
          </p>

          <div className="mt-5 rounded-xl bg-[#fafbf9] border border-[#161616]/8 px-4 py-3.5">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <span className="font-[family-name:var(--font-outfit)] text-2xl font-bold tracking-tight text-[#161616] tabular-nums">
                {property.priceDisplay}
              </span>
              <span className="text-xs font-medium text-[#626660]">
                {property.priceUnit}
                {property.negotiable ? ' · negociável' : ''}
              </span>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-[#626660]">
              {property.priceNote}
            </p>
          </div>

          <ul className="mt-5 space-y-2">
            {property.highlights.map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm text-[#3b3e3a]">
                <Check className="h-4 w-4 shrink-0 mt-0.5 text-[#e8920c]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Actions */}
        <div className="mt-7 flex flex-col gap-2.5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#25d366] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#1fb855] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#161616]"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp {WHATSAPP_CONTACT.display}
            </a>

            <Link
              href={`/imoveis/${property.slug}`}
              className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full bg-[#161616] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#2d2d2d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e8920c]"
            >
              Ver ficha completa
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <a
            href={CALL_CONTACT.href}
            className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-full border border-[#161616]/12 px-4 py-2 text-xs font-semibold text-[#3b3e3a] tabular-nums transition-colors hover:border-[#161616]/30 hover:text-[#161616]"
          >
            <Phone className="h-3.5 w-3.5 text-[#e8920c]" />
            Ligar agora: {CALL_CONTACT.display}
          </a>
        </div>
      </div>
    </motion.article>
  );
}

export default function PropertyShowcase({
  properties,
  categoryFilter,
  locationFilter,
  sortOrder,
  searchText,
  onCategoryChange,
  onLocationChange,
  onSortChange,
  onSearchChange,
  onResetFilters,
}: PropertyShowcaseProps) {
  return (
    <section
      id="imoveis"
      className="bg-[#f3f4f3] py-16 md:py-24 scroll-mt-16 rounded-t-[36px] mx-0 sm:mx-4 lg:mx-6"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        {/* Centered Filter Heading matching the reference layout */}
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="font-[family-name:var(--font-outfit)] text-3xl sm:text-5xl font-semibold tracking-[-0.03em] leading-[1.08] text-balance">
            <span className="text-[#161616]">Encontre o </span>
            <span className="text-[#8e928d]">seu próximo </span>
            <span className="text-[#161616]">imóvel</span>
          </h2>
          <p className="mt-3 text-sm sm:text-[15px] text-[#626660]">
            Filtre por tipo, localização ou ordem de preço entre as oportunidades reais disponíveis.
          </p>
        </div>

        {/* Clean Filter Bar matching reference pill controls */}
        <div
          id="encontre-imovel"
          className="mt-8 rounded-2xl bg-white p-3 shadow-[0_10px_28px_rgba(0,0,0,0.04)] border border-[#161616]/6"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-2.5 items-center">
            <div className="lg:col-span-3 relative">
              <Building2 className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#757973]" />
              <select
                aria-label="Tipo de imóvel"
                value={categoryFilter}
                onChange={(e) => onCategoryChange(e.target.value as CategoryFilter)}
                className="w-full min-h-[46px] appearance-none rounded-full border border-[#161616]/12 bg-[#fafbf9] pl-10 pr-4 text-sm font-medium text-[#161616] focus:border-[#e8920c] focus:outline-none focus:ring-2 focus:ring-[#e8920c]/20"
              >
                <option value="todos">Tipo: Todos</option>
                <option value="terreno">Terrenos</option>
                <option value="vivenda">Vivendas</option>
              </select>
            </div>

            <div className="lg:col-span-3 relative">
              <MapPin className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#757973]" />
              <select
                aria-label="Localização"
                value={locationFilter}
                onChange={(e) => onLocationChange(e.target.value)}
                className="w-full min-h-[46px] appearance-none rounded-full border border-[#161616]/12 bg-[#fafbf9] pl-10 pr-4 text-sm font-medium text-[#161616] focus:border-[#e8920c] focus:outline-none focus:ring-2 focus:ring-[#e8920c]/20"
              >
                {LOCATION_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="lg:col-span-3">
              <select
                aria-label="Ordenar por preço"
                value={sortOrder}
                onChange={(e) => onSortChange(e.target.value as SortOrder)}
                className="w-full min-h-[46px] appearance-none rounded-full border border-[#161616]/12 bg-[#fafbf9] px-4 text-sm font-medium text-[#161616] focus:border-[#e8920c] focus:outline-none focus:ring-2 focus:ring-[#e8920c]/20"
              >
                <option value="padrao">Ordenar: Padrão</option>
                <option value="caro-barato">Mais caro ao mais barato</option>
                <option value="barato-caro">Mais barato ao mais caro</option>
              </select>
            </div>

            <div className="lg:col-span-3 relative">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#757973]" />
              <input
                type="text"
                value={searchText}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Pesquisar..."
                aria-label="Pesquisar imóvel por palavra-chave"
                className="w-full min-h-[46px] rounded-full border border-[#161616]/12 bg-[#fafbf9] pl-10 pr-4 text-sm text-[#161616] placeholder:text-[#8e928d] focus:border-[#e8920c] focus:outline-none focus:ring-2 focus:ring-[#e8920c]/20"
              />
            </div>
          </div>
        </div>

        {/* Listing Count & Reset */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 text-xs text-[#626660]">
          <p className="tabular-nums">
            A mostrar <strong className="text-[#161616]">{properties.length}</strong>{' '}
            {properties.length === 1 ? 'imóvel disponível' : 'imóveis disponíveis'}
          </p>
          {(categoryFilter !== 'todos' ||
            locationFilter !== 'todas' ||
            sortOrder !== 'padrao' ||
            searchText.trim().length > 0) && (
            <button
              type="button"
              onClick={onResetFilters}
              className="font-semibold text-[#161616] underline underline-offset-4 hover:text-[#e8920c]"
            >
              Limpar filtros
            </button>
          )}
        </div>

        {/* Property Cards Grid */}
        {properties.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-[#161616]/10 bg-white px-6 py-14 text-center">
            <p className="text-base font-semibold text-[#161616]">
              Nenhum imóvel corresponde aos filtros escolhidos.
            </p>
            <p className="mt-1.5 text-sm text-[#626660]">
              Limpe os filtros para voltar a ver os imóveis reais desta demonstração.
            </p>
            <button
              type="button"
              onClick={onResetFilters}
              className="mt-5 inline-flex min-h-[42px] items-center rounded-full bg-[#161616] px-6 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#2d2d2d]"
            >
              Ver todos os imóveis
            </button>
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
            {properties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
