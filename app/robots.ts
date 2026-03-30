import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/'],
    },
    sitemap: 'https://moon.arthurp.fr/sitemap.xml',
    host: 'https://moon.arthurp.fr',
  };
}
