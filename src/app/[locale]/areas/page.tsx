import { useTranslations } from 'next-intl';
import PageHero from '../../../components/PageHero';

type Item = { n: string; d: string };

export default function AreasPage() {
  const t = useTranslations('areas');
  const items = t.raw('items') as Item[];
  return (
    <>
      <PageHero eyebrow={t('eyebrow')} title={t('title')} intro={t('intro')} />
      <section className="mx-auto grid max-w-6xl gap-5 px-6 md:grid-cols-3">
        {items.map((x) => (
          <article key={x.n} className="card">
            <h2 className="text-2xl">{x.n}</h2>
            <p className="mt-3 text-neutral-400">{x.d}</p>
          </article>
        ))}
      </section>
    </>
  );
}
