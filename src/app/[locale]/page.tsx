import Link from 'next/link';
import { useLocale, useTranslations } from 'next-intl';
import Reveal from '../../components/Reveal';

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
      <section className="editorial-hero">
        <div className="editorial-hero__corner editorial-hero__corner--top-left" aria-hidden="true" />
        <div className="editorial-hero__corner editorial-hero__corner--bottom-right" aria-hidden="true" />
        <div className="editorial-hero__container">
          <p className="editorial-hero__eyebrow">{t('eyebrow')}</p>
          <h1 className="editorial-hero__title">{t('title')}</h1>
          <p className="editorial-hero__subtitle">{t('subtitle')}</p>
          <div className="editorial-hero__divider" aria-hidden="true" />
          <div className="editorial-hero__cta-group">
            <Link href={`/${locale}/contact`} className="btn-gold editorial-hero__cta--primary">
              {t('cta')}
            </Link>
            <Link href={`/${locale}/services`} className="btn-ghost editorial-hero__cta--secondary">
              {t('cta2')}
            </Link>
          </div>
          <dl className="editorial-hero__stats" aria-label={t('statsAriaLabel')}>
            {stats.map((x) => (
              <div key={x.l} className="editorial-hero__stat">
                <dt className="editorial-hero__stat-value">{x.v}</dt>
                <dd className="editorial-hero__stat-label">{x.l}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <Reveal as="section" className="mx-auto max-w-6xl px-6 py-20">
        <h2 className="text-3xl md:text-4xl">{t('whyTitle')}</h2>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {why.map((x) => (
            <article key={x.t} className="card">
              <h3 className="text-xl">{x.t}</h3>
              <p className="mt-3 text-text-muted">{x.d}</p>
            </article>
          ))}
        </div>
      </Reveal>

      <Reveal as="section" delay={80} className="mx-auto max-w-6xl px-6 py-12">
        <div className="flex items-end justify-between">
          <h2 className="text-3xl md:text-4xl">{t('servicesTitle')}</h2>
          <Link href={`/${locale}/services`} className="text-sm text-primary hover:text-primary-hover">
            {t('cta2')} →
          </Link>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {services.map((x) => (
            <article key={x.t} className="card">
              <h3 className="text-xl">{x.t}</h3>
              <p className="mt-3 text-text-muted">{x.d}</p>
            </article>
          ))}
        </div>
      </Reveal>

      <Reveal as="section" delay={160} className="mx-auto max-w-6xl px-6 py-20">
        <h2 className="text-3xl md:text-4xl">{t('processTitle')}</h2>
        <ol className="mt-10 grid gap-5 md:grid-cols-5">
          {steps.map((x, i) => (
            <li key={x.t} className="card">
              <span className="font-serif text-3xl text-primary">0{i + 1}</span>
              <h3 className="mt-2 text-lg">{x.t}</h3>
            </li>
          ))}
        </ol>
      </Reveal>

      <Reveal as="section" delay={240} className="mx-auto max-w-4xl px-6 py-20 text-center">
        <h2 className="text-4xl md:text-5xl">{t('ctaTitle')}</h2>
        <p className="mx-auto mt-5 max-w-xl text-text-muted">{t('ctaText')}</p>
        <Link href={`/${locale}/contact`} className="btn-gold mt-8 inline-block">
          {t('cta')}
        </Link>
      </Reveal>
    </>
  );
}