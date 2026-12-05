import type { MetadataRoute } from 'next';
import { locales } from '../../next-intl.config';

const base = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://example.com';

// NOTE: `/design` is deliberately absent. It is an internal, noindex
// reference page for the design system and must never be submitted.
const paths = ['', '/services', '/process', '/areas', '/team', '/faq', '/contact', '/legal/legal', '/legal/privacy', '/legal/cookies'];

export default function sitemap(): MetadataRoute.Sitemap {
  return locales.flatMap((l) => paths.map((p) => ({ url: `${base}/${l}${p}`, lastModified: new Date() })));
}
