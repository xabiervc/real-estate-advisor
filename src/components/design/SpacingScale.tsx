import { useTranslations } from 'next-intl';
import { SPACING_STEPS } from '../../lib/design-tokens';

type StepCopy = { key: string; usage: string };

/**
 * Spacing reference — 12 steps visualised as bars scaled against the largest step.
 */
export function SpacingScale() {
  const t = useTranslations('design.sections.spacing');
  const steps = t.raw('steps') as StepCopy[];
  const max = SPACING_STEPS[SPACING_STEPS.length - 1].px;

  return (
    <ul className="space-y-4">
      {SPACING_STEPS.map((step, i) => {
        const c = steps[i];
        if (!c) return null;
        const pct = (step.px / max) * 100;
        return (
          <li key={step.key} className="grid gap-3 md:grid-cols-[13rem_1fr_18rem] md:items-center">
            <div className="font-mono text-xs uppercase tracking-wider text-text-muted">
              <p className="text-text">{step.token}</p>
              <p className="mt-1">{step.px}px</p>
            </div>
            <div className="h-3 w-full bg-white/[0.04]">
              <div
                className="h-full bg-primary/70"
                style={{ width: `${pct}%` }}
                aria-hidden="true"
              />
            </div>
            <p className="text-sm text-text-muted">{c.usage}</p>
          </li>
        );
      })}
    </ul>
  );
}