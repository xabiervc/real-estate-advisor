'use client';

import { useTranslations } from 'next-intl';

/**
 * Wordmark component for Real Estate Advisor brand.
 * Renders "Real Estate" in Cormorant Garamond (font-serif) and
 * "Advisor" in Inter (font-sans), with a small gold geometric mark.
 * Text comes from the 'brand' i18n namespace.
 */
type WordmarkSize = 'sm' | 'md' | 'lg';

const sizeStyles: Record<WordmarkSize, { text: string; mark: string; gap: string }> = {
  sm: { text: 'text-base', mark: 'h-4 w-4', gap: 'gap-1.5' },
  md: { text: 'text-xl', mark: 'h-5 w-5', gap: 'gap-2' },
  lg: { text: 'text-3xl', mark: 'h-7 w-7', gap: 'gap-2.5' },
};

export interface WordmarkProps {
  className?: string;
  size?: WordmarkSize;
}

export default function Wordmark({ className = '', size = 'md' }: WordmarkProps) {
  const t = useTranslations('brand');
  const { text, mark, gap } = sizeStyles[size];

  return (
    <span
      className={`inline-flex items-baseline ${gap} ${className}`}
      role="img"
      aria-label={t('name')}
    >
      {/* Gold geometric mark — decorative, hidden from AT */}
      <svg
        className={`${mark} shrink-0 text-primary`}
        viewBox="0 0 32 32"
        fill="none"
        aria-hidden="true"
        focusable="false"
      >
        <path
          d="M9.5 25 L16 8.5 L22.5 25"
          stroke="currentColor"
          strokeWidth="2.8"
          strokeLinecap="butt"
          strokeLinejoin="miter"
        />
        <line
          x1="12"
          y1="18.5"
          x2="20"
          y2="18.5"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="butt"
        />
        <line
          x1="6"
          y1="25.8"
          x2="26"
          y2="25.8"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="butt"
          opacity="0.75"
        />
      </svg>
      <span className={`font-serif font-medium ${text} tracking-tight`}>
        {t('lead')}{' '}
      </span>
      <span className={`font-sans font-medium ${text} tracking-wider text-primary`}>
        {t('accent')}
      </span>
    </span>
  );
}