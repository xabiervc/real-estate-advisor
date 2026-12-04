import { test, expect } from './fixtures';

test.describe('Contact form', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/en/contact');
  });

  test('shows all form fields', async ({ page }) => {
    await expect(page.locator('input[placeholder="Full name"]')).toBeVisible();
    await expect(page.locator('input[placeholder="Email address"]')).toBeVisible();
    await expect(page.locator('input[placeholder="Phone (optional)"]')).toBeVisible();
    await expect(page.locator('input[placeholder="Budget (optional)"]')).toBeVisible();
    await expect(page.locator('textarea[placeholder="Your message"]')).toBeVisible();
    await expect(page.locator('input[type="checkbox"]')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Send message' })).toBeVisible();
  });

  test('shows validation errors for empty required fields', async ({ page }) => {
    await page.getByRole('button', { name: 'Send message' }).click();
    await expect(page.locator('input[placeholder="Full name"]')).toHaveAttribute('aria-invalid', 'true');
    await expect(page.locator('input[placeholder="Email address"]')).toHaveAttribute('aria-invalid', 'true');
    await expect(page.locator('textarea[placeholder="Your message"]')).toHaveAttribute('aria-invalid', 'true');
  });

  test('shows error for invalid email', async ({ page }) => {
    await page.locator('input[placeholder="Full name"]').fill('John Doe');
    await page.locator('input[placeholder="Email address"]').fill('invalid-email');
    await page.locator('textarea[placeholder="Your message"]').fill('Hello world');
    await page.locator('input[type="checkbox"]').check();
    await page.getByRole('button', { name: 'Send message' }).click();
    await expect(page.locator('input[placeholder="Email address"]')).toHaveAttribute('aria-invalid', 'true');
  });

  test('shows success state on valid submission', async ({ page }) => {
    await page.locator('input[placeholder="Full name"]').fill('John Doe');
    await page.locator('input[placeholder="Email address"]').fill('john@example.com');
    await page.locator('textarea[placeholder="Your message"]').fill('Hello world, I want to buy a property in Madrid.');
    await page.locator('input[type="checkbox"]').check();
    await page.getByRole('button', { name: 'Send message' }).click();
    await expect(page.getByText('Message sent. We will get back to you shortly.')).toBeVisible({ timeout: 10000 });
  });

  test('shows error state on failed submission', async ({ page }) => {
    // Mock the API to return an error
    await page.route('/api/contact', (route) => route.fulfill({ status: 500, body: 'Server error' }));

    await page.locator('input[placeholder="Full name"]').fill('John Doe');
    await page.locator('input[placeholder="Email address"]').fill('john@example.com');
    await page.locator('textarea[placeholder="Your message"]').fill('Hello world');
    await page.locator('input[type="checkbox"]').check();
    await page.getByRole('button', { name: 'Send message' }).click();

    await expect(page.getByText('Something went wrong. Please try again later.')).toBeVisible({ timeout: 10000 });
  });

  test('honeypot field is hidden and not required', async ({ page }) => {
    const honeypot = page.locator('input[name="honeypot"]');
    await expect(honeypot).toHaveAttribute('tabindex', '-1');
    await expect(honeypot).toHaveAttribute('aria-hidden', 'true');
    await expect(honeypot).toBeHidden();
  });
});