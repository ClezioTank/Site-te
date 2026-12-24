import type { Metadata } from 'next';
import { AGENCY_INFO, getBaseUrl } from '@/lib/properties';
import './globals.css';

const baseUrl = getBaseUrl();

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: 'FJ Imóveis & Investimentos — Terrenos e Vivendas em Angola',
    template: '%s | FJ Imóveis & Investimentos',
  },
  description:
    'Terreno de 240 hectares na primeira linha oposto à Cidade da China e Vivenda T3+1 na Samba Grande. Fale direto com a FJ Imóveis & Investimentos.',
  keywords: [
    'FJ Imóveis',
    'imobiliária Angola',
    'terreno 240 hectares',
    'Cidade da China',
    'Novo Século',
    'vivenda à venda Samba Grande',
    'T3+1 Luanda',
    'investimento imobiliário Angola',
  ],
  alternates: {
    canonical: baseUrl,
  },
  openGraph: {
    type: 'website',
    locale: 'pt_AO',
    url: baseUrl,
    siteName: AGENCY_INFO.name,
    title: 'FJ Imóveis & Investimentos — Terrenos e Vivendas em Angola',
    description:
      'Terreno de 240 hectares na primeira linha oposto à Cidade da China e Vivenda T3+1 na Samba Grande. Consulte preços e agende visita.',
    images: [
      {
        url: '/images/hero-villa-light.jpg',
        width: 1200,
        height: 900,
        alt: 'FJ Imóveis & Investimentos — Terrenos e Vivendas em Angola',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'FJ Imóveis & Investimentos — Terrenos e Vivendas em Angola',
    description:
      'Terreno de 240 hectares na direção do Novo Século e Vivenda T3+1 na Samba Grande. Negociação direta.',
    images: ['/images/hero-villa-light.jpg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Outfit:wght@500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        suppressHydrationWarning
        className="font-sans antialiased bg-white text-[#161616] selection:bg-[#e8920c]/20 selection:text-[#161616]"
      >
        {children}
      </body>
    </html>
  );
}
