import { test, expect } from './fixtures';

const LOCALES = ['es', 'en', 'ru'] as const;
const PAGES = ['', '/services', '/process', '/areas', '/team', '/faq', '/contact'] as const;

test.describe('Metadata and SEO', () => {
  for (const locale of LOCALES) {
    for (const path of PAGES) {
      test(`${locale}${path} has title and meta description`, async ({ page }) => {
        await page.goto(`/${locale}${path}`);
        await expect(page).toHaveTitle(/.+/);
        const metaDesc = page.locator('meta[name="description"]');
        await expect(metaDesc).toHaveAttribute('content', /.+/);
      });

      test(`${locale}${path} has Open Graph tags`, async ({ page }) => {
        await page.goto(`/${locale}${path}`);
        await expect(page.locator('meta[property="og:title"]')).toHaveAttribute('content', /.+/);
        await expect(page.locator('meta[property="og:description"]')).toHaveAttribute('content', /.+/);
        await expect(page.locator('meta[property="og:type"]')).toHaveAttribute('content', 'website');
        await expect(page.locator('meta[property="og:locale"]')).toHaveAttribute('content', locale);
      });

      test(`${locale}${path} has hreflang alternates`, async ({ page }) => {
        await page.goto(`/${locale}${path}`);
        for (const l of LOCALES) {
          await expect(page.locator(`link[rel="alternate"][hreflang="${l}"]`)).toHaveAttribute(
            'href',
            `https://example.com/${l}${path}`
          );
        }
        // x-default
        await expect(page.locator('link[rel="alternate"][hreflang="x-default"]')).toHaveAttribute(
          'href',
          `https://example.com/${path || '/'}`
        );
      });
    }

    test('Home page has JSON-LD structured data', async ({ page }) => {
      await page.goto('/en');
      const jsonLd = page.locator('script[type="application/ld+json"]');
      await expect(jsonLd).toBeVisible();
      const content = await jsonLd.textContent();
      const data = JSON.parse(content!);
      expect(data['@context']).toBe('https://schema.org');
      expect(data['@type']).toBe('RealEstateAgent');
    });

    test('FAQ page has FAQPage structured data', async ({ page }) => {
      await page.goto('/en/faq');
      const jsonLd = page.locator('script[type="application/ld+json"]');
      const content = await jsonLd.textContent();
      // Check if FAQPage schema is present
      const data = JSON.parse(content!);
      // Could be array or object
      const items = Array.isArray(data) ? data : [data];
      const hasFaqPage = items.some((d) => d['@type'] === 'FAQPage');
      expect(hasFaqPage).toBe(true);
    });
  }
});