import { test, expect } from './fixtures';

const LOCALES = ['es', 'en', 'ru'] as const;
const PAGES = ['', '/services', '/process', '/areas', '/team', '/faq', '/contact'] as const;
const VIEWPORTS = {
  mobile: { width: 375, height: 667 },
  tablet: { width: 768, height: 1024 },
  desktop: { width: 1280, height: 720 },
} as const;

test.describe('Visual regression tests', () => {
  for (const locale of ['es', 'en', 'ru'] as const) {
    for (const path of ['', '/services', '/process', '/areas', '/team', '/faq', '/contact'] as const) {
      for (const [viewportName, viewportSize] of Object.entries({ mobile: { width: 375, height: 667 }, tablet: { width: 768, height: 1024 }, desktop: { width: 1280, height: 720 } })) {
        test(`${locale}${path} @ ${viewportName}`, async ({ page }) => {
          await page.setViewportSize(viewportSize);
          await page.goto(`/${locale}${path}`);
          // Wait for page to fully load
          await page.waitForLoadState('networkidle');
          const filename = `${locale}${path.replace(/\//g, '-') || 'home'}-${viewportName}.png`;
          await expect(page).toHaveScreenshot(filename, {
            maxDiffPixels: 100,
            threshold: 0.2,
          });
        });
      }
    }
  }

  test.describe('Contact form visual states', () => {
    for (const viewportName of ['mobile', 'tablet', 'desktop'] as const) {
      const viewportSize = { mobile: { width: 375, height: 667 }, tablet: { width: 768, height: 1024 }, desktop: { width: 1280, height: 720 } }[viewportName];

      test(`contact form idle @ ${viewportName}`, async ({ page }) => {
        await page.setViewportSize(viewportSize);
        await page.goto('/en/contact');
        await page.waitForLoadState('networkidle');
        await expect(page).toHaveScreenshot(`contact-idle-${viewportName}.png`, { maxDiffPixels: 100, threshold: 0.2 });
      });

      test(`contact form validation errors @ ${viewportName}`, async ({ page }) => {
        await page.setViewportSize(viewportSize);
        await page.goto('/en/contact');
        await page.getByRole('button', { name: 'Send message' }).click();
        await page.waitForTimeout(100);
        await expect(page).toHaveScreenshot(`contact-errors-${viewportName}.png`, { maxDiffPixels: 100, threshold: 0.2 });
      });
    }
  });
});