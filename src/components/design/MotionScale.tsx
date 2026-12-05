'use client';

import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import { DURATION_TOKENS, EASING_TOKENS } from '../../lib/design-tokens';

type DurationCopy = { key: string; usage: string };
type EasingCopy = { key: string; usage: string };

/**
 * Motion reference — three durations and three easings, each with a live
 * preview. The preview is driven by CSS transitions, so it collapses to an
 * instant state change when the user asks for reduced motion.
 */
export function MotionScale() {
  const t = useTranslations('design.sections.motion');
  const durations = t.raw('durations') as DurationCopy[];
  const easings = t.raw('easings') as EasingCopy[];

  const [reduced, setReduced] = useState(false);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const apply = () => setReduced(mq.matches);
    apply();
    mq.addEventListener('change', apply);
    return () => mq.removeEventListener('change', apply);
  }, []);

  // Restart the preview animation on each click.
  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => setRunning(false), 1200);
    return () => window.clearTimeout(timer);
  }, [running]);

  const replay = () => {
    setRunning(false);
    // Force a reflow so the transition restarts from the left.
    void (document.activeElement as HTMLElement | null)?.offsetWidth;
    setRunning(true);
  };

  return (
    <div className="space-y-12">
      <div>
        <h3 className="font-sans text-sm uppercase tracking-[0.2em] text-text-muted">
          {t('legend.duration')}
        </h3>
        <ul className="mt-6 space-y-5">
          {DURATION_TOKENS.map((duration, i) => {
            const c = durations[i];
            if (!c) return null;
            return (
              <li key={duration.key} className="grid gap-3 md:grid-cols-[13rem_1fr_18rem] md:items-center">
                <div className="font-mono text-xs uppercase tracking-wider text-text-muted">
                  <p className="text-text">{duration.token}</p>
                  <p className="mt-1">{duration.ms}ms</p>
                </div>
                <div className="h-px w-full bg-white/[0.06]" aria-hidden="true" />
                <p className="text-sm text-text-muted">{c.usage}</p>
              </li>
            );
          })}
        </ul>
      </div>

      <div>
        <h3 className="font-sans text-sm uppercase tracking-[0.2em] text-text-muted">
          {t('legend.easing')}
        </h3>
        <ul className="mt-6 space-y-5">
          {EASING_TOKENS.map((easing, i) => {
            const c = easings[i];
            if (!c) return null;
            const bezier = `cubic-bezier(${easing.bezier.join(', ')})`;
            return (
              <li key={easing.key} className="grid gap-3 md:grid-cols-[13rem_1fr_18rem] md:items-center">
                <div className="font-mono text-xs uppercase tracking-wider text-text-muted">
                  <p className="text-text">{easing.token}</p>
                  <p className="mt-1">{bezier}</p>
                </div>
                <div className="h-px w-full bg-white/[0.06]" aria-hidden="true" />
                <p className="text-sm text-text-muted">{c.usage}</p>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="rounded-xl border border-white/10 bg-surface-muted/40 p-6">
        <button
          type="button"
          onClick={replay}
          className="btn-ghost !px-6 !py-3 text-sm"
          aria-describedby="motion-note"
        >
          {t('legend.duration')} — {DURATION_TOKENS.map((d) => d.ms).join(' / ')} ms
        </button>
        <div className="mt-6 h-2 w-full overflow-hidden bg-white/[0.06]" aria-hidden="true">
          <div
            className="h-full w-1/3 bg-primary"
            style={{
              transitionProperty: 'transform',
              transitionDuration: `${DURATION_TOKENS[0].ms}ms`,
              transitionTimingFunction: `cubic-bezier(${EASING_TOKENS[0].bezier.join(', ')})`,
              transform: running && !reduced ? 'translateX(200%)' : 'translateX(0)',
            }}
          />
        </div>
        <p id="motion-note" className="mt-6 max-w-2xl text-sm leading-relaxed text-text-muted">
          {t('reducedMotion')}
        </p>
        <p className="mt-3 font-mono text-xs uppercase tracking-wider text-text-muted">
          prefers-reduced-motion: {reduced ? 'reduce' : 'no-preference'}
        </p>
      </div>
    </div>
  );
}