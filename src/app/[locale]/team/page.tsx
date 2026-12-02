import { useTranslations } from 'next-intl';
import PageHero from '../../../components/PageHero';

type Member = { n: string; r: string; b: string; l: string };

export default function TeamPage() {
  const t = useTranslations('team');
  const members = t.raw('members') as Member[];
  return (
    <>
      <PageHero eyebrow={t('eyebrow')} title={t('title')} intro={t('intro')} />
      <section className="mx-auto grid max-w-6xl gap-5 px-6 md:grid-cols-3">
        {members.map((m) => (
          <article key={m.n} className="card">
            <div className="mb-5 flex h-24 w-24 items-center justify-center rounded-full border border-gold/40 bg-white/5 font-serif text-3xl text-gold" aria-hidden="true">
              {m.n.charAt(0)}
            </div>
            <h2 className="text-xl">{m.n}</h2>
            <p className="text-sm text-gold">{m.r}</p>
            <p className="mt-3 text-neutral-400">{m.b}</p>
            <p className="mt-4 text-xs uppercase tracking-widest text-neutral-500">{m.l}</p>
          </article>
        ))}
      </section>
    </>
  );
}
