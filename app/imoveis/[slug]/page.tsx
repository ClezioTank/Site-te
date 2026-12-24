import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import SiteHeader from '@/components/SiteHeader';
import PropertyDetailView from '@/components/PropertyDetailView';
import SiteFooter from '@/components/SiteFooter';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import {
  AGENCY_INFO,
  PROPERTIES,
  getBaseUrl,
  getPropertyBySlug,
} from '@/lib/properties';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return PROPERTIES.map((property) => ({ slug: property.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const property = getPropertyBySlug(slug);
  if (!property) {
    return { title: 'Imóvel não encontrado' };
  }

  const baseUrl = getBaseUrl();
  const canonicalUrl = `${baseUrl}/imoveis/${property.slug}`;

  return {
    title: property.seoTitle,
    description: property.seoDescription,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      type: 'article',
      locale: 'pt_AO',
      url: canonicalUrl,
      siteName: AGENCY_INFO.name,
      title: property.seoTitle,
      description: property.seoDescription,
      images: [
        {
          url: property.imageEnhanced,
          width: 1200,
          height: 900,
          alt: property.imageAlt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: property.seoTitle,
      description: property.seoDescription,
      images: [property.imageEnhanced],
    },
  };
}

export default async function PropertyDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const property = getPropertyBySlug(slug);

  if (!property) {
    notFound();
  }

  const baseUrl = getBaseUrl();
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'RealEstateListing',
    name: property.title,
    description: property.seoDescription,
    url: `${baseUrl}/imoveis/${property.slug}`,
    image: `${baseUrl}${property.imageEnhanced}`,
    offers: {
      '@type': 'Offer',
      price: property.priceNumeric,
      priceCurrency: property.currency,
      availability: 'https://schema.org/InStock',
      seller: {
        '@type': 'RealEstateAgent',
        name: AGENCY_INFO.name,
        telephone: AGENCY_INFO.phones.map((p) => p.href.replace('tel:', '')),
      },
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SiteHeader />
      <main>
        <PropertyDetailView property={property} />
      </main>
      <SiteFooter />
      <WhatsAppFloat />
    </>
  );
}
