/**
 * Design token registry — internal reference for the Design System page.
 *
 * These values MIRROR `tailwind.config.ts` and `globals.css`. They are kept
 * as plain data here so the Design System page can compute real values
 * (WCAG contrast ratios, bar widths, shadow previews) at render time rather
 * than displaying hard-coded numbers.
 *
 * All human-readable strings (token names, usage notes, section copy) live in
 * the i18n message files under the `design` namespace — never here.
 */

/* -------------------------------------------------------------------------- */
/* Colour                                                                     */
/* -------------------------------------------------------------------------- */

export const SURFACE = '#1A1A1A';
export const PRIMARY = '#C9A227';

export type ColorToken = {
  /** i18n key used to pair this token with its translated name/usage. */
  key: string;
  /** Tailwind colour token, e.g. `surface-muted`. */
  token: string;
  /** Raw hex value. */
  hex: string;
  /** Background this token is designed to sit on, for contrast computation. */
  against: string;
  /** Tailwind utility classes for the raw colour and for text on `against`. */
  bgClass: string;
  textClass: string;
};

export const COLOR_TOKENS: ColorToken[] = [
  { key: 'surface', token: 'surface', hex: '#1A1A1A', against: '#1A1A1A', bgClass: 'bg-surface', textClass: 'text-surface' },
  { key: 'surfaceMuted', token: 'surface-muted', hex: '#242424', against: '#1A1A1A', bgClass: 'bg-surface-muted', textClass: 'text-surface-muted' },
  { key: 'surfaceHover', token: 'surface-hover', hex: '#2D2D2D', against: '#1A1A1A', bgClass: 'bg-surface-hover', textClass: 'text-surface-hover' },
  { key: 'border', token: 'border', hex: '#3D3D3D', against: '#1A1A1A', bgClass: 'bg-border', textClass: 'text-border' },
  { key: 'borderMuted', token: 'border-muted', hex: '#2D2D2D', against: '#1A1A1A', bgClass: 'bg-border-muted', textClass: 'text-border-muted' },
  { key: 'text', token: 'text', hex: '#F5F1EA', against: '#1A1A1A', bgClass: 'bg-text', textClass: 'text-text' },
  { key: 'textMuted', token: 'text-muted', hex: '#A8A098', against: '#1A1A1A', bgClass: 'bg-text-muted', textClass: 'text-text-muted' },
  { key: 'textInverse', token: 'text-inverse', hex: '#1A1A1A', against: '#C9A227', bgClass: 'bg-text-inverse', textClass: 'text-text-inverse' },
  { key: 'primary', token: 'primary', hex: '#C9A227', against: '#1A1A1A', bgClass: 'bg-primary', textClass: 'text-primary' },
  { key: 'primaryHover', token: 'primary-hover', hex: '#D4B035', against: '#1A1A1A', bgClass: 'bg-primary-hover', textClass: 'text-primary-hover' },
  { key: 'primaryMuted', token: 'primary-muted', hex: '#8B701E', against: '#1A1A1A', bgClass: 'bg-primary-muted', textClass: 'text-primary-muted' },
  { key: 'error', token: 'error', hex: '#C0392B', against: '#1A1A1A', bgClass: 'bg-error', textClass: 'text-error' },
  { key: 'success', token: 'success', hex: '#27AE60', against: '#1A1A1A', bgClass: 'bg-success', textClass: 'text-success' },
  { key: 'warning', token: 'warning', hex: '#F39C12', against: '#1A1A1A', bgClass: 'bg-warning', textClass: 'text-warning' },
];

/* -------------------------------------------------------------------------- */
/* Typography                                                                 */
/* -------------------------------------------------------------------------- */

export type TypeSize = {
  /** i18n key pairing this step with its translated label/usage. */
  key: string;
  /** Rendered font-size. */
  fontSize: string;
  /** Numeric weight. */
  weight: number;
  /** Line-height as a unitless multiplier. */
  lineHeight: number;
};

export const SERIF_SIZES: TypeSize[] = [
  { key: 'display', fontSize: 'clamp(2.5rem, 8.5vw, 5.75rem)', weight: 300, lineHeight: 1.02 },
  { key: 'h1', fontSize: '3.5rem', weight: 400, lineHeight: 1.1 },
  { key: 'h2', fontSize: '2.25rem', weight: 400, lineHeight: 1.15 },
  { key: 'h3', fontSize: '1.5rem', weight: 400, lineHeight: 1.25 },
  { key: 'bodyLg', fontSize: '1.125rem', weight: 400, lineHeight: 1.65 },
  { key: 'body', fontSize: '1rem', weight: 400, lineHeight: 1.6 },
  { key: 'small', fontSize: '0.875rem', weight: 400, lineHeight: 1.5 },
];

export const SANS_SIZES: TypeSize[] = [
  { key: 'display', fontSize: 'clamp(2.5rem, 8.5vw, 5.75rem)', weight: 500, lineHeight: 1.05 },
  { key: 'h1', fontSize: '3.5rem', weight: 600, lineHeight: 1.1 },
  { key: 'h2', fontSize: '2.25rem', weight: 600, lineHeight: 1.15 },
  { key: 'h3', fontSize: '1.5rem', weight: 600, lineHeight: 1.3 },
  { key: 'bodyLg', fontSize: '1.125rem', weight: 400, lineHeight: 1.65 },
  { key: 'body', fontSize: '1rem', weight: 400, lineHeight: 1.6 },
  { key: 'small', fontSize: '0.875rem', weight: 400, lineHeight: 1.5 },
  { key: 'micro', fontSize: '0.75rem', weight: 500, lineHeight: 1.4 },
];

/* -------------------------------------------------------------------------- */
/* Spacing                                                                    */
/* -------------------------------------------------------------------------- */

export type SpaceStep = {
  /** i18n key pairing this step with its translated usage. */
  key: string;
  /** Tailwind spacing token, e.g. `4`. */
  token: string;
  /** Pixel value. */
  px: number;
};

export const SPACING_STEPS: SpaceStep[] = [
  { key: 'one', token: '1', px: 8 },
  { key: 'two', token: '2', px: 12 },
  { key: 'three', token: '3', px: 16 },
  { key: 'four', token: '4', px: 20 },
  { key: 'five', token: '5', px: 24 },
  { key: 'six', token: '6', px: 32 },
  { key: 'seven', token: '7', px: 40 },
  { key: 'eight', token: '8', px: 48 },
  { key: 'nine', token: '9', px: 64 },
  { key: 'ten', token: '10', px: 80 },
  { key: 'eleven', token: '11', px: 96 },
  { key: 'twelve', token: '12', px: 128 },
];

/* -------------------------------------------------------------------------- */
/* Border radius                                                              */
/* -------------------------------------------------------------------------- */

export type RadiusToken = {
  /** i18n key pairing this token with its translated usage. */
  key: string;
  /** Tailwind radius token, e.g. `2xl`. */
  token: string;
  /** Pixel value. */
  px: number;
};

export const RADIUS_TOKENS: RadiusToken[] = [
  { key: 'sm', token: 'sm', px: 4 },
  { key: 'md', token: 'md', px: 8 },
  { key: 'lg', token: 'lg', px: 16 },
  { key: 'xl', token: 'xl', px: 24 },
  { key: 'twoXl', token: '2xl', px: 32 },
  { key: 'full', token: 'full', px: 9999 },
];

/* -------------------------------------------------------------------------- */
/* Elevation                                                                  */
/* -------------------------------------------------------------------------- */

export type ElevationToken = {
  /** i18n key pairing this token with its translated usage. */
  key: string;
  /** Tailwind shadow token, e.g. `elevation-2`. */
  token: string;
  /** Tailwind class used to preview the shadow. */
  className: string;
  /** The raw CSS shadow, shown as text. */
  css: string;
};

export const ELEVATION_TOKENS: ElevationToken[] = [
  {
    key: 'elevation1',
    token: 'elevation-1',
    className: 'shadow-elevation-1',
    css: '0 1px 2px 0 rgb(0 0 0 / 0.12), 0 1px 3px 1px rgb(0 0 0 / 0.08)',
  },
  {
    key: 'elevation2',
    token: 'elevation-2',
    className: 'shadow-elevation-2',
    css: '0 4px 6px -1px rgb(0 0 0 / 0.12), 0 2px 4px -2px rgb(0 0 0 / 0.08)',
  },
  {
    key: 'elevation3',
    token: 'elevation-3',
    className: 'shadow-elevation-3',
    css: '0 10px 15px -3px rgb(0 0 0 / 0.12), 0 4px 6px -4px rgb(0 0 0 / 0.08)',
  },
  {
    key: 'elevation4',
    token: 'elevation-4',
    className: 'shadow-elevation-4',
    css: '0 20px 25px -5px rgb(0 0 0 / 0.12), 0 8px 10px -6px rgb(0 0 0 / 0.08)',
  },
];

/* -------------------------------------------------------------------------- */
/* Motion                                                                     */
/* -------------------------------------------------------------------------- */

export type DurationToken = {
  /** i18n key pairing this token with its translated usage. */
  key: string;
  /** Tailwind duration token, e.g. `fast`. */
  token: string;
  /** Milliseconds. */
  ms: number;
};

export const DURATION_TOKENS: DurationToken[] = [
  { key: 'fast', token: 'fast', ms: 150 },
  { key: 'normal', token: 'normal', ms: 250 },
  { key: 'slow', token: 'slow', ms: 400 },
];

export type EasingToken = {
  /** i18n key pairing this token with its translated usage. */
  key: string;
  /** Tailwind timing-function token, e.g. `ease-out`. */
  token: string;
  /** The cubic-bezier control points. */
  bezier: [number, number, number, number];
};

export const EASING_TOKENS: EasingToken[] = [
  { key: 'easeInOut', token: 'ease-in-out', bezier: [0.4, 0, 0.2, 1] },
  { key: 'easeOut', token: 'ease-out', bezier: [0, 0, 0.2, 1] },
  { key: 'easeIn', token: 'ease-in', bezier: [0.4, 0, 1, 1] },
];
