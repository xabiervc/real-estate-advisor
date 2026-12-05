import { test as base, expect, Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

/**
 * Extended Playwright test with an `axe` helper for accessibility checks.
 *
 * Usage:
 *   import { test, expect } from './fixtures';
 *
 *   test('home page has no a11y violations', async ({ page, axe }) => {
 *     await page.goto('/');
 *     const results = await axe();
 *     expect(results.violations).toEqual([]);
 *   });
 */

// Viewport presets for responsive testing
export const VIEWPORTS = {
  mobile: { width: 375, height: 667 },
  tablet: { width: 768, height: 1024 },
  desktop: { width: 1280, height: 720 },
} as const;

export type ViewportName = keyof typeof VIEWPORTS;

/**
 * Options for running axe-core accessibility analysis.
 */
export interface AxeRunOptions {
  include?: string[];
  exclude?: string[];
  disableRules?: string[];
}

/**
 * Runs axe-core accessibility analysis on the current page.
 * Excludes rules that are noisy in dev/test environments.
 */
async function runAxe(page: Page, options?: AxeRunOptions) {
  let builder = new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']);

  if (options?.include) {
    builder = builder.include(options.include.join(','));
  }
  if (options?.exclude) {
    builder = builder.exclude(options.exclude.join(','));
  }
  if (options?.disableRules) {
    builder = builder.disableRules(options.disableRules);
  }

  return builder.analyze();
}

/**
 * Asserts that the page has no axe-core accessibility violations.
 * Fails with a readable summary of each violation.
 */
export async function expectNoAxeViolations(page: Page, options?: AxeRunOptions) {
  const results = await runAxe(page, options);

  if (results.violations.length > 0) {
    const summary = results.violations
      .map((violation) => {
        const nodes = violation.nodes
          .map((node) => `    - ${node.target.join(' ')}\n      ${node.failureSummary ?? ''}`)
          .join('\n');
        return `  ${violation.id} (${violation.impact}): ${violation.help}\n${nodes}`;
      })
      .join('\n');
    throw new Error(`Accessibility violations found:\n${summary}`);
  }

  return results;
}

type TestFixtures = {
  axe: (options?: AxeRunOptions) => ReturnType<typeof runAxe>;
};

export const test = base.extend<TestFixtures>({
  // Injects the axe accessibility helper into every test
  axe: async ({ page }, use) => {
    await use((options?: AxeRunOptions) => runAxe(page, options));
  },
});

export { expect };
export type { Page };