import Link from 'next/link';
import {
  AGENCY_INFO,
  CALL_CONTACT,
  PROPERTIES,
  WHATSAPP_CONTACT,
  buildWhatsAppUrl,
} from '@/lib/properties';

export default function SiteFooter() {
  return (
    <footer className="bg-[#f3f4f3] text-[#525550] border-t border-[#161616]/8 mt-8">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-5">
            <Link
              href="/#inicio"
              className="inline-flex items-center gap-2.5 whitespace-nowrap"
            >
              <span
                aria-hidden="true"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#e8920c] font-[family-name:var(--font-outfit)] text-xs font-bold text-white"
              >
                FJ
              </span>
              <span className="font-[family-name:var(--font-outfit)] text-lg font-semibold tracking-tight text-[#161616]">
                {AGENCY_INFO.name}
              </span>
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-[#626660] max-w-sm">
              {AGENCY_INFO.tagline}
            </p>
            <p className="mt-3 text-xs leading-relaxed text-[#757973] max-w-sm">
              {AGENCY_INFO.photoNote}
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.1em] text-[#161616]">
              Navegação
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/#inicio" className="hover:text-[#161616] transition-colors">
                  Início
                </Link>
              </li>
              <li>
                <Link href="/#imoveis" className="hover:text-[#161616] transition-colors">
                  Imóveis
                </Link>
              </li>
              <li>
                <Link href="/#sobre" className="hover:text-[#161616] transition-colors">
                  Sobre
                </Link>
              </li>
              <li>
                <Link href="/#contacto" className="hover:text-[#161616] transition-colors">
                  Contacto
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.1em] text-[#161616]">
              Contactos e Imóveis
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {PROPERTIES.map((property) => (
                <li key={property.slug}>
                  <Link
                    href={`/imoveis/${property.slug}`}
                    className="hover:text-[#161616] transition-colors"
                  >
                    {property.title}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-5 space-y-1.5 text-sm tabular-nums">
              <p>
                <span className="text-[#757973]">WhatsApp: </span>
                <a
                  href={buildWhatsAppUrl(WHATSAPP_CONTACT.defaultMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#161616] hover:text-[#1b7f40] transition-colors"
                >
                  {WHATSAPP_CONTACT.display}
                </a>
              </p>
              <p>
                <span className="text-[#757973]">Chamadas: </span>
                <a
                  href={CALL_CONTACT.href}
                  className="font-semibold text-[#161616] hover:text-[#e8920c] transition-colors"
                >
                  {CALL_CONTACT.display}
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-[#161616]/10 pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#626660]">
          <p>
            © {new Date().getFullYear()} {AGENCY_INFO.name} · {AGENCY_INFO.region}
          </p>
          <p className="font-semibold text-[#161616]">{AGENCY_INFO.demoCredit}</p>
        </div>
      </div>
    </footer>
  );
}
