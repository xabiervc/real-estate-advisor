import { useTranslations } from 'next-intl';
import { SANS_SIZES, SERIF_SIZES, type TypeSize } from '../../lib/design-tokens';

type SizeCopy = { key: string; label: string; usage: string };

function ScaleRows({
  sizes,
  familyClass,
  copy,
  sample,
}: {
  sizes: TypeSize[];
  familyClass: string;
  copy: SizeCopy[];
  sample: string;
}) {
  return (
    <ul className="divide-y divide-white/5 border-y border-white/5">
      {sizes.map((size, i) => {
        const c = copy[i];
        if (!c) return null;
        return (
          <li key={size.key} className="grid gap-4 py-8 md:grid-cols-[13rem_1fr] md:items-baseline">
            <div className="font-mono text-xs uppercase tracking-wider text-text-muted">
              <p className="text-text">{c.label}</p>
              <p className="mt-1">{size.fontSize}</p>
              <p className="mt-1">w {size.weight}</p>
            </div>
            <div className="min-w-0">
              <p
                className={`${familyClass} truncate text-text`}
                style={{ fontSize: size.fontSize, fontWeight: size.weight, lineHeight: size.lineHeight }}
              >
                {sample}
              </p>
              <p className="mt-3 text-sm text-text-muted">{c.usage}</p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

/**
 * Typography reference — live specimens from both loaded families.
 */
export function TypographyScale() {
  const t = useTranslations('design.sections.typography');
  const serifSizes = t.raw('serif.sizes') as SizeCopy[];
  const sansSizes = t.raw('sans.sizes') as SizeCopy[];
  const sample = t('sampleText');

  return (
    <div className="space-y-14">
      <div>
        <header className="mb-6">
          <h3 className="font-serif text-2xl">{t('serif.name')}</h3>
          <p className="mt-2 font-mono text-xs uppercase tracking-wider text-text-muted">
            {t('serif.variable')}
          </p>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-text-muted">
            {t('serif.note')}
          </p>
        </header>
        <ScaleRows sizes={SERIF_SIZES} familyClass="font-serif" copy={serifSizes} sample={sample} />
      </div>

      <div>
        <header className="mb-6">
          <h3 className="font-sans text-2xl font-semibold">{t('sans.name')}</h3>
          <p className="mt-2 font-mono text-xs uppercase tracking-wider text-text-muted">
            {t('sans.variable')}
          </p>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-text-muted">
            {t('sans.note')}
          </p>
        </header>
        <ScaleRows sizes={SANS_SIZES} familyClass="font-sans" copy={sansSizes} sample={sample} />
      </div>
    </div>
  );
}