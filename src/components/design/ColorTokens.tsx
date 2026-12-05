import { useTranslations } from 'next-intl';
import { COLOR_TOKENS } from '../../lib/design-tokens';
import { contrastLevel, contrastRatio, formatContrastRatio } from '../../lib/color';

type ColorTokenCopy = { key: string; name: string; usage: string };

/**
 * Colour token reference.
 *
 * The contrast ratio is computed in the component from the raw hex values
 * using the WCAG 2.1 relative luminance formula — no hard-coded ratios.
 */
export function ColorTokens() {
  const t = useTranslations('design.sections.colors');
  const tokens = t.raw('tokens') as ColorTokenCopy[];

  const levelLabel = (ratio: number) => {
    const level = contrastLevel(ratio);
    if (level === 'AAA') return t('aaa');
    if (level === 'AA') return t('aa');
    if (level === 'AA large') return t('aaLarge');
    return t('fail');
  };

  const levelTone = (ratio: number) => {
    const level = contrastLevel(ratio);
    if (level === 'AAA') return 'text-success';
    if (level === 'AA') return 'text-success';
    if (level === 'AA large') return 'text-warning';
    return 'text-error';
  };

  return (
    <div className="grid gap-px overflow-hidden rounded-xl border border-white/10 bg-white/[0.06] sm:grid-cols-2 lg:grid-cols-3">
      {tokens.map((copy) => {
        const token = COLOR_TOKENS.find((c) => c.key === copy.key);
        if (!token) return null;

        const ratio = contrastRatio(token.hex, token.against);
        const formatted = formatContrastRatio(ratio);

        return (
          <article key={copy.key} className="flex flex-col bg-surface p-6">
            <div className="flex items-start gap-4">
              <span
                aria-hidden="true"
                className={`h-14 w-14 shrink-0 rounded-lg border border-white/15 ${token.bgClass}`}
              />
              <div className="min-w-0">
                <p className="font-mono text-sm text-text">{copy.name}</p>
                <p className="mt-1 font-mono text-xs uppercase tracking-wider text-text-muted">
                  {token.token}
                </p>
              </div>
            </div>

            <dl className="mt-6 space-y-2 text-sm">
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-text-muted">{t('legend.hex')}</dt>
                <dd className="font-mono text-text">{token.hex.toUpperCase()}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-text-muted">{t('legend.ratio')}</dt>
                <dd className="flex items-baseline gap-2">
                  <span className="font-mono text-text">{formatted}</span>
                  <span className={`font-sans text-xs uppercase tracking-wider ${levelTone(ratio)}`}>
                    {levelLabel(ratio)}
                  </span>
                </dd>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-text-muted">{t('legend.against')}</dt>
                <dd className="font-mono text-text">{token.against.toUpperCase()}</dd>
              </div>
            </dl>

            <p className="mt-5 border-t border-white/5 pt-4 text-sm leading-relaxed text-text-muted">
              {copy.usage}
            </p>
          </article>
        );
      })}
    </div>
  );
}