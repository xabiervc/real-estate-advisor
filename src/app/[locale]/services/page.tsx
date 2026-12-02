import { useTranslations } from 'next-intl';
import PageHero from '../../../components/PageHero';

type Item = { t: string; d: string; points: string[] };

export default function ServicesPage() {
  const t = useTranslations('services');
  const items = t.raw('items') as Item[];
  return (
    <>
      <PageHero eyebrow={t('eyebrow')} title={t('title')} intro={t('intro')} />
      <section className="mx-auto grid max-w-6xl gap-5 px-6 md:grid-cols-2">
        {items.map((x) => (
          <article key={x.t} className="card">
            <h2 className="text-2xl">{x.t}</h2>
            <p className="mt-3 text-neutral-400">{x.d}</p>
            <ul className="mt-4 space-y-2 text-sm text-neutral-300">
              {x.points.map((p) => (
                <li key={p} className="flex gap-2"><span className="text-gold">◆</span>{p}</li>
              ))}
            </ul>
          </article>
        ))}
      </section>
    </>
  );
}
