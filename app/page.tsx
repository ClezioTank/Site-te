import SiteHeader from '@/components/SiteHeader';
import HomeClient from '@/components/HomeClient';
import ContactSection from '@/components/ContactSection';
import SiteFooter from '@/components/SiteFooter';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import { AGENCY_INFO, PROPERTIES, getBaseUrl } from '@/lib/properties';

export default function HomePage() {
  const baseUrl = getBaseUrl();

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'RealEstateAgent',
    name: AGENCY_INFO.name,
    url: baseUrl,
    description: AGENCY_INFO.tagline,
    areaServed: {
      '@type': 'Place',
      name: 'Luanda, Angola',
    },
    telephone: AGENCY_INFO.phones.map((p) => p.href.replace('tel:', '')),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Imóveis Disponíveis — FJ Imóveis & Investimentos',
      itemListElement: PROPERTIES.map((property) => ({
        '@type': 'Offer',
        url: `${baseUrl}/imoveis/${property.slug}`,
        price: property.priceNumeric,
        priceCurrency: property.currency,
        itemOffered: {
          '@type': 'RealEstateListing',
          name: property.title,
          description: property.summary,
          image: `${baseUrl}${property.imageEnhanced}`,
        },
      })),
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
        <HomeClient />
        <ContactSection />
      </main>
      <SiteFooter />
      <WhatsAppFloat />
    </>
  );
}
