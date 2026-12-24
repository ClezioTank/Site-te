import type { MetadataRoute } from 'next';
import { PROPERTIES, getBaseUrl } from '@/lib/properties';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getBaseUrl();
  const now = new Date();

  const propertyRoutes: MetadataRoute.Sitemap = PROPERTIES.map((property) => ({
    url: `${baseUrl}/imoveis/${property.slug}`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: 0.9,
  }));

  return [
    {
      url: baseUrl,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 1,
    },
    ...propertyRoutes,
  ];
}
