import Link from 'next/link';
import { useLocale, useTranslations } from 'next-intl';

type Item = { t: string; d: string };
type Stat = { v: string; l: string };

export default function HomePage() {
  const t = useTranslations('home');
  const s = useTranslations('services');
  const locale = useLocale();
  const stats = t.raw('stats') as Stat[];
  const why = t.raw('why') as Item[];
  const services = (s.raw('items') as Item[]).slice(0, 6);
  const steps = (useTranslations('process').raw('steps') as Item[]).slice(0, 5);

  return (
    <>
      <section className="hero-glow">
        <div className="mx-auto max-w-6xl px-6 pb-24 pt-28">
          <p className="text-sm uppercase tracking-[0.35em] text-gold">{t('eyebrow')}</p>
          <h1 className="mt-5 max-w-4xl text-5xl leading-[1.05] md:text-7xl">{t('title')}</h1>
          <p className="mt-6 max-w-2xl text-lg text-neutral-300">{t('subtitle')}</p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link href={`/${locale}/contact`} className="btn-gold">{t('cta')}</Link>
            <Link href={`/${locale}/services`} className="btn-ghost">{t('cta2')}</Link>
          </div>
          <dl className="mt-16 grid gap-6 sm:grid-cols-3">
            {stats.map((x) => (
              <div key={x.l} className="border-l border-gold/40 pl-4">
                <dt className="font-serif text-3xl text-gold">{x.v}</dt>
                <dd className="text-sm text-neutral-400">{x.l}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <h2 className="text-3xl md:text-4xl">{t('whyTitle')}</h2>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {why.map((x) => (
            <article key={x.t} className="card">
              <h3 className="text-xl">{x.t}</h3>
              <p className="mt-3 text-neutral-400">{x.d}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-12">
        <div className="flex items-end justify-between">
          <h2 className="text-3xl md:text-4xl">{t('servicesTitle')}</h2>
          <Link href={`/${locale}/services`} className="text-sm text-gold">{t('cta2')} →</Link>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {services.map((x) => (
            <article key={x.t} className="card">
              <h3 className="text-xl">{x.t}</h3>
              <p className="mt-3 text-neutral-400">{x.d}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <h2 className="text-3xl md:text-4xl">{t('processTitle')}</h2>
        <ol className="mt-10 grid gap-5 md:grid-cols-5">
          {steps.map((x, i) => (
            <li key={x.t} className="card">
              <span className="font-serif text-3xl text-gold">0{i + 1}</span>
              <h3 className="mt-2 text-lg">{x.t}</h3>
            </li>
          ))}
        </ol>
      </section>

      <section className="mx-auto max-w-4xl px-6 py-20 text-center">
        <h2 className="text-4xl md:text-5xl">{t('ctaTitle')}</h2>
        <p className="mx-auto mt-5 max-w-xl text-neutral-300">{t('ctaText')}</p>
        <Link href={`/${locale}/contact`} className="btn-gold mt-8">{t('cta')}</Link>
      </section>
    </>
  );
}
