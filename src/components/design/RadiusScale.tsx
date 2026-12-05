import { useTranslations } from 'next-intl';
import { RADIUS_TOKENS } from '../../lib/design-tokens';

type RadiusCopy = { key: string; usage: string };

/**
 * Border radius reference — 6 tokens visualised as rounded squares.
 */
export function RadiusScale() {
  const t = useTranslations('design.sections.radius');
  const tokens = t.raw('tokens') as RadiusCopy[];

  return (
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {RADIUS_TOKENS.map((radius, i) => {
        const c = tokens[i];
        if (!c) return null;
        const px = radius.px === 9999 ? '9999px' : `${radius.px}px`;
        return (
          <li key={radius.key} className="flex flex-col items-center gap-3 rounded-xl border border-white/10 bg-surface p-6">
            <div
              className="w-28 h-28 border border-primary/30"
              style={{ borderRadius: px }}
              aria-hidden="true"
            />
            <div className="text-center">
              <p className="font-mono text-xs uppercase tracking-wider text-text-muted">
                {radius.token}
              </p>
              <p className="mt-1 font-mono text-sm text-text">{px}</p>
              <p className="mt-3 max-w-xs text-sm leading-relaxed text-text-muted">
                {c.usage}
              </p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}