import { test, expect } from './fixtures';

const LOCALES = ['es', 'en', 'ru'] as const;
const PAGES = ['', '/services', '/process', '/areas', '/team', '/faq', '/contact'] as const;

test.describe('i18n routes', () => {
  const locales = LOCALES;
  const pages = PAGES;

  locales.forEach((locale) => {
    test.describe(`locale: ${locale}`, () => {
      pages.forEach((path) => {
        test(`${locale}${path} returns 200`, async ({ page }) => {
          const response = await page.goto(`/${locale}${path}`);
          expect(response?.status()).toBe(200);
        });

        test(`${locale}${path} has correct html lang`, async ({ page }) => {
          await page.goto(`/${locale}${path}`);
          await expect(page.locator('html')).toHaveAttribute('lang', locale);
        });

        test(`${locale}${path} has canonical link`, async ({ page }) => {
          await page.goto(`/${locale}${path}`);
          const canonical = page.locator('link[rel="canonical"]');
          await expect(canonical).toHaveAttribute('href', `https://example.com/${locale}${path}`);
        });
      });
    });
  });

  test('LocaleSwitcher changes language and preserves path', async ({ page }) => {
    await page.goto('/en/services');
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');

    await page.getByRole('link', { name: 'es' }).click();
    await expect(page).toHaveURL(/\/es\/services/);
    await expect(page.locator('html')).toHaveAttribute('lang', 'es');

    await page.getByRole('link', { name: 'ru' }).click();
    await expect(page).toHaveURL(/\/ru\/services/);
    await expect(page.locator('html')).toHaveAttribute('lang', 'ru');
  });

  test('LocaleSwitcher works from home page', async ({ page }) => {
    await page.goto('/en');
    await page.getByRole('link', { name: 'es' }).click();
    await expect(page).toHaveURL('/es');
    await expect(page.locator('html')).toHaveAttribute('lang', 'es');
  });
});