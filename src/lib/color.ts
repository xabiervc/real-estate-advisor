/**
 * WCAG 2.1 relative luminance and contrast ratio utilities.
 * Used by the Design System reference page to compute contrast ratios correctly.
 */

/**
 * Convert sRGB 0-255 to linear RGB 0-1
 */
function srgbToLinear(c: number): number {
  const s = c / 255;
  return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
}

/**
 * Compute relative luminance from hex color string (e.g., '#1A1A1A')
 */
export function luminance(hex: string): number {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return 0.2126 * srgbToLinear(r) + 0.7152 * srgbToLinear(g) + 0.0722 * srgbToLinear(b);
}

/**
 * Compute WCAG 2.1 contrast ratio between two hex colors.
 * Returns ratio as a number (e.g., 7.19 for 7.19:1).
 */
export function contrastRatio(fg: string, bg: string): number {
  const l1 = luminance(fg);
  const l2 = luminance(bg);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

/**
 * Format contrast ratio for display (e.g., "7.19:1")
 */
export function formatContrastRatio(ratio: number): string {
  return `${ratio.toFixed(2)}:1`;
}

/**
 * WCAG contrast level classification
 */
export type ContrastLevel = 'AAA' | 'AA' | 'AA large' | 'Fail';

export function contrastLevel(ratio: number): ContrastLevel {
  if (ratio >= 7) return 'AAA';
  if (ratio >= 4.5) return 'AA';
  if (ratio >= 3) return 'AA large';
  return 'Fail';
}

/**
 * CSS custom property name for a token.
 * Maps design token keys to CSS variable names (as used in Tailwind).
 */
export const cssVarName = {
  surface: '--surface',
  'surface-muted': '--surface-muted',
  'surface-hover': '--surface-hover',
  border: '--border',
  'border-muted': '--border-muted',
  text: '--text',
  'text-muted': '--text-muted',
  'text-inverse': '--text-inverse',
  primary: '--primary',
  'primary-hover': '--primary-hover',
  'primary-muted': '--primary-muted',
  error: '--error',
  success: '--success',
  warning: '--warning',
} as const;