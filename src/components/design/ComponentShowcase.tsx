import { useTranslations } from 'next-intl';

type CardCopy = { title: string; className: string; description: string; sampleTitle: string; sampleBody: string };
type BtnCopy = { title: string; className: string; description: string; label: string };
type InputCopy = { title: string; className: string; description: string; label: string; placeholder: string };
type StatesCopy = { default: string; hover: string; focus: string; disabled: string; placeholder: string; filled: string };

/**
 * Live component instances — each state rendered side by side.
 * Hover/focus/disabled states are forced with explicit classes so they are
 * visible without interaction; the leftmost column is a genuinely interactive
 * instance that responds to hover, tab-focus, and the disabled attribute.
 */
export function ComponentShowcase() {
  const t = useTranslations('design.sections.components');
  const card = t.raw('card') as CardCopy;
  const btnGold = t.raw('btnGold') as BtnCopy;
  const btnGhost = t.raw('btnGhost') as BtnCopy;
  const input = t.raw('input') as InputCopy;
  const states = t.raw('legend') as StatesCopy;

  return (
    <div className="space-y-14">
      {/* Card */}
      <div>
        <header className="mb-6">
          <h3 className="font-serif text-2xl">{card.title}</h3>
          <p className="mt-2 font-mono text-xs uppercase tracking-wider text-text-muted">
            {card.className}
          </p>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-text-muted">
            {card.description}
          </p>
        </header>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {/* Live */}
          <article className="card">
            <h4 className="font-sans text-sm uppercase tracking-wider text-primary">
              {states.default}
            </h4>
            <h5 className="mt-4 text-xl">{card.sampleTitle}</h5>
            <p className="mt-3 text-text-muted">{card.sampleBody}</p>
          </article>

          {/* Hover forced */}
          <article className="card !border-primary shadow-elevation-2">
            <h4 className="font-sans text-sm uppercase tracking-wider text-primary">
              {states.hover}
            </h4>
            <h5 className="mt-4 text-xl">{card.sampleTitle}</h5>
            <p className="mt-3 text-text-muted">{card.sampleBody}</p>
          </article>

          {/* Focus forced */}
          <article className="card ring-2 ring-primary ring-offset-2 ring-offset-surface">
            <h4 className="font-sans text-sm uppercase tracking-wider text-primary">
              {states.focus}
            </h4>
            <h5 className="mt-4 text-xl">{card.sampleTitle}</h5>
            <p className="mt-3 text-text-muted">{card.sampleBody}</p>
          </article>

          {/* Disabled — genuine disabled attribute + dimming */}
          <article className="card opacity-50 pointer-events-none">
            <h4 className="font-sans text-sm uppercase tracking-wider text-primary">
              {states.disabled}
            </h4>
            <h5 className="mt-4 text-xl">{card.sampleTitle}</h5>
            <p className="mt-3 text-text-muted">{card.sampleBody}</p>
          </article>
        </div>
      </div>

      {/* Primary button */}
      <div>
        <header className="mb-6">
          <h3 className="font-serif text-2xl">{btnGold.title}</h3>
          <p className="mt-2 font-mono text-xs uppercase tracking-wider text-text-muted">
            {btnGold.className}
          </p>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-text-muted">
            {btnGold.description}
          </p>
        </header>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {/* Live */}
          <button className="btn-gold" type="button">
            {btnGold.label}
          </button>

          {/* Hover forced */}
          <button className="btn-gold !bg-primary-hover shadow-elevation-1" type="button">
            {btnGold.label}
          </button>

          {/* Focus forced */}
          <button className="btn-gold ring-2 ring-primary ring-offset-2 ring-offset-surface" type="button">
            {btnGold.label}
          </button>

          {/* Disabled */}
          <button className="btn-gold opacity-50 cursor-not-allowed" type="button" disabled>
            {btnGold.label}
          </button>
        </div>
      </div>

      {/* Secondary button */}
      <div>
        <header className="mb-6">
          <h3 className="font-serif text-2xl">{btnGhost.title}</h3>
          <p className="mt-2 font-mono text-xs uppercase tracking-wider text-text-muted">
            {btnGhost.className}
          </p>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-text-muted">
            {btnGhost.description}
          </p>
        </header>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {/* Live */}
          <button className="btn-ghost" type="button">
            {btnGhost.label}
          </button>

          {/* Hover forced */}
          <button className="btn-ghost !border-primary !text-primary" type="button">
            {btnGhost.label}
          </button>

          {/* Focus forced */}
          <button className="btn-ghost ring-2 ring-primary ring-offset-2 ring-offset-surface" type="button">
            {btnGhost.label}
          </button>

          {/* Disabled */}
          <button className="btn-ghost opacity-50 cursor-not-allowed" type="button" disabled>
            {btnGhost.label}
          </button>
        </div>
      </div>

      {/* Input */}
      <div>
        <header className="mb-6">
          <h3 className="font-serif text-2xl">{input.title}</h3>
          <p className="mt-2 font-mono text-xs uppercase tracking-wider text-text-muted">
            {input.className}
          </p>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-text-muted">
            {input.description}
          </p>
        </header>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {/* Live */}
          <label className="flex flex-col gap-2">
            <span className="font-sans text-sm uppercase tracking-wider text-text-muted">
              {states.default}
            </span>
            <input className="input" type="text" placeholder={input.placeholder} />
          </label>

          {/* Focus forced */}
          <label className="flex flex-col gap-2">
            <span className="font-sans text-sm uppercase tracking-wider text-text-muted">
              {states.focus}
            </span>
            <input className="input !border-primary shadow-[0_0_0_1px_#C9A227]" type="text" value={input.placeholder} readOnly />
          </label>

          {/* Disabled */}
          <label className="flex flex-col gap-2">
            <span className="font-sans text-sm uppercase tracking-wider text-text-muted">
              {states.disabled}
            </span>
            <input className="input" type="text" placeholder={input.placeholder} disabled />
          </label>

          {/* Filled with placeholder text */}
          <label className="flex flex-col gap-2">
            <span className="font-sans text-sm uppercase tracking-wider text-text-muted">
              {states.filled}
            </span>
            <input className="input" type="text" value="Madrid, Salamanca" readOnly />
          </label>
        </div>
      </div>
    </div>
  );
}