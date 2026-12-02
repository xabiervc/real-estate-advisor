import { useTranslations } from 'next-intl';
import PageHero from '../../../components/PageHero';

type Item = { t: string; d: string };

export default function ProcessPage() {
  const t = useTranslations('process');
  const steps = t.raw('steps') as Item[];
  return (
    <>
      <PageHero eyebrow={t('eyebrow')} title={t('title')} intro={t('intro')} />
      <ol className="mx-auto max-w-4xl space-y-5 px-6">
        {steps.map((x, i) => (
          <li key={x.t} className="card flex gap-6">
            <span className="font-serif text-5xl text-gold">{String(i + 1).padStart(2, '0')}</span>
            <div>
              <h2 className="text-xl">{x.t}</h2>
              <p className="mt-2 text-neutral-400">{x.d}</p>
            </div>
          </li>
        ))}
      </ol>
    </>
  );
}
