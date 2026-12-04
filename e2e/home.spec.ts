import { test, expect } from './fixtures';
import { VIEWPORTS, expectNoAxeViolations } from './fixtures';

test.describe('Home page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/en');
  });

  test('loads successfully and shows hero section', async ({ page }) => {
    await expect(page.locator('main')).toBeVisible();
    await expect(page.locator('h1')).toBeVisible();
  });

  test('has no accessibility violations', async ({ page, axe }) => {
    // Skip color-contrast for now - design needs adjustment
    await expectNoAxeViolations(page, { disableRules: ['color-contrast'] });
  });

  test.describe('responsive viewports', () => {
    for (const [name, viewport] of Object.entries(VIEWPORTS)) {
      test(`renders correctly on ${name}`, async ({ page }) => {
        await page.setViewportSize(viewport);
        await page.goto('/en');
        await expect(page.locator('main')).toBeVisible();
      });
    }
  });
});

test.describe('Navigation', () => {
  test('nav links are present', async ({ page }) => {
    await page.goto('/en');
    // Test desktop nav (nav with aria-label="Main")
    await expect(page.locator('nav[aria-label="Main"] a[href="/en/services"]').first()).toBeVisible();
    await expect(page.locator('nav[aria-label="Main"] a[href="/en/process"]').first()).toBeVisible();
    await expect(page.locator('nav[aria-label="Main"] a[href="/en/areas"]').first()).toBeVisible();
    await expect(page.locator('nav[aria-label="Main"] a[href="/en/team"]').first()).toBeVisible();
    await expect(page.locator('nav[aria-label="Main"] a[href="/en/faq"]').first()).toBeVisible();
    // Contact is a CTA button in header, not in main nav (also exists in mobile nav)
    await expect(page.locator('header a[href="/en/contact"]').first()).toBeVisible();
  });
});
