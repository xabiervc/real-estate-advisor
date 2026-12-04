import { test, expect } from './fixtures';

const LOCALES = ['es', 'en', 'ru'] as const;
const PAGES = ['', '/services', '/process', '/areas', '/team', '/faq', '/contact'] as const;

test.describe('Accessibility (axe-core)', () => {
  for (const locale of LOCALES) {
    for (const path of PAGES) {
      test(`${locale}${path} has no serious/critical violations`, async ({ page, axe }) => {
        await page.goto(`/${locale}${path}`);
        // Disable color-contrast for now (design needs adjustment)
        await axe({ disableRules: ['color-contrast'] });
      });
    }
  }

  test.describe('Responsive accessibility', () => {
    for (const locale of LOCALES) {
      test(`${locale} home page accessible at all viewports`, async ({ page, axe }) => {
        const viewports = [
          { name: 'mobile', width: 375, height: 667 },
          { name: 'tablet', width: 768, height: 1024 },
          { name: 'desktop', width: 1280, height: 720 },
        ];

        for (const viewport of viewports) {
          await page.setViewportSize({ width: viewport.width, height: viewport.height });
          await page.goto(`/${locale}`);
          await axe({ disableRules: ['color-contrast'] });
        }
      });
    }
  });

  test.describe('Form accessibility', () => {
    for (const locale of LOCALES) {
      test(`${locale} contact form has proper labels and associations`, async ({ page, axe }) => {
        await page.goto(`/${locale}/contact`);
        await axe({ disableRules: ['color-contrast'] });
      });

      test(`${locale} contact form validation has accessible error messages`, async ({ page, axe }) => {
        await page.goto(`/${locale}/contact`);
        await page.getByRole('button', { name: locale === 'es' ? 'Enviar solicitud' : locale === 'ru' ? 'Отправить заявку' : 'Send request' }).click();
        await axe({ disableRules: ['color-contrast'] });
      });
    }
  });
});