import { useTranslations } from 'next-intl';
import { ELEVATION_TOKENS } from '../../lib/design-tokens';

type ElevationCopy = { key: string; usage: string };

/**
 * Elevation reference — 4 shadow levels previewed on the real surface colour.
 */
export function ElevationScale() {
  const t = useTranslations('design.sections.elevation');
  const tokens = t.raw('tokens') as ElevationCopy[];

  return (
    <ul className="grid gap-8 sm:grid-cols-2">
      {ELEVATION_TOKENS.map((elevation, i) => {
        const c = tokens[i];
        if (!c) return null;
        return (
          <li key={elevation.key} className="flex flex-col items-center gap-4">
            <div
              className={`w-full max-w-[16rem] rounded-xl border border-white/10 bg-surface-muted p-6 ${elevation.className}`}
              aria-hidden="true"
            >
              <div className="h-16 w-16 rounded-md border border-primary/25" />
            </div>
            <div className="w-full max-w-[16rem] text-center">
              <p className="font-mono text-xs uppercase tracking-wider text-text-muted">
                {elevation.token}
              </p>
              <p className="mt-2 break-words font-mono text-[0.7rem] leading-relaxed text-text-muted">
                {elevation.css}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-text-muted">{c.usage}</p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}