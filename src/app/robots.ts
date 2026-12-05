import type { MetadataRoute } from 'next';

const base = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://example.com';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      // `/design` is an internal design-system reference. It carries a
      // `noindex` meta tag; this rule is a second line of defence.
      disallow: ['/api/', '/design', '/es/design', '/en/design', '/ru/design'],
    },
    sitemap: `${base}/sitemap.xml`,
  };
}
