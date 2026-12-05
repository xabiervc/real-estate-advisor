import { useTranslations } from 'next-intl';

/**
 * Route-transition skeleton.
 *
 * Pure typography and geometry — no spinner, no imagery, no faces.
 * The shimmer is a single slow opacity pulse on hairline blocks so the
 * state reads as "settling", never as "loading something heavy".
 */
export default function Loading() {
  const t = useTranslations('loading');

  return (
    <div className="mx-auto max-w-6xl px-6 py-24" role="status" aria-live="polite" aria-busy="true">
      <span className="sr-only">{t('label')}</span>

      {/* Eyebrow rule */}
      <div data-testid="skeleton-line" className="skeleton-line h-3 w-40 rounded-full" aria-hidden="true" />

      {/* Display title */}
      <div className="mt-8 space-y-4" aria-hidden="true">
        <div data-testid="skeleton-line" className="skeleton-line h-14 w-3/4 rounded-md md:h-20" />
        <div data-testid="skeleton-line" className="skeleton-line h-14 w-1/2 rounded-md md:h-20" />
      </div>

      {/* Intro paragraph */}
      <div className="mt-10 space-y-3" aria-hidden="true">
        <div data-testid="skeleton-line" className="skeleton-line h-4 w-full max-w-2xl rounded-full" />
        <div data-testid="skeleton-line" className="skeleton-line h-4 w-4/5 max-w-xl rounded-full" />
      </div>

      {/* Hairline divider */}
      <div data-testid="skeleton-line" className="skeleton-line mt-12 h-px w-16 rounded-full" aria-hidden="true" />

      {/* Card grid */}
      <div className="mt-14 grid gap-5 md:grid-cols-3" aria-hidden="true">
        {[0, 1, 2].map((i) => (
          <div key={i} className="rounded-xl border border-border bg-surface-muted/40 p-6">
            <div data-testid="skeleton-line" className="skeleton-line h-6 w-2/3 rounded-md" />
            <div className="mt-4 space-y-3">
              <div data-testid="skeleton-line" className="skeleton-line h-4 w-full rounded-full" />
              <div data-testid="skeleton-line" className="skeleton-line h-4 w-5/6 rounded-full" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}