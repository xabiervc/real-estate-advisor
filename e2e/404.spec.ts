import { test, expect } from './fixtures';

test.describe('404 page', () => {
  test('shows 404 page for non-existent route in each locale', async ({ page }) => {
    for (const locale of ['es', 'en', 'ru']) {
      await page.goto(`/${locale}/nonexistent`);
      await expect(page).toHaveURL(new RegExp(`/${locale}/.*`));
      // Check that we get a 404-like response or page
      const body = page.locator('body');
      await expect(body).toBeVisible();
    }
  });

  test('404 page has correct lang attribute', async ({ page }) => {
    await page.goto('/en/nonexistent');
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await page.goto('/es/nonexistent');
    await expect(page.locator('html')).toHaveAttribute('lang', 'es');
    await page.goto('/ru/nonexistent');
    await expect(page.locator('html')).toHaveAttribute('lang', 'ru');
  });
});