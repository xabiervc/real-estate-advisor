import type { MetadataRoute } from 'next';
import { locales } from '../../next-intl.config';

const base = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://example.com';
const paths = ['', '/services', '/process', '/areas', '/team', '/faq', '/contact', '/legal/legal', '/legal/privacy', '/legal/cookies'];

export default function sitemap(): MetadataRoute.Sitemap {
  return locales.flatMap((l) => paths.map((p) => ({ url: `${base}/${l}${p}`, lastModified: new Date() })));
}
