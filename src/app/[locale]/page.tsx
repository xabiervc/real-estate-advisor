import { useTranslations } from 'next-intl';

export default function HomePage() {
  const t = useTranslations('home');

  return (
    <section className="mx-auto max-w-6xl px-6 py-24">
      <p className="text-sm uppercase tracking-widest text-amber-400">Madrid</p>
      <h1 className="mt-4 text-5xl font-semibold leading-tight md:text-7xl">
        {t('title')}
      </h1>
      <p className="mt-6 max-w-2xl text-lg text-neutral-300">{t('subtitle')}</p>
      <div className="mt-10 flex flex-wrap gap-4">
        <a href="#contact" className="rounded-full bg-amber-500 px-8 py-4 font-medium text-black">
          {t('cta')}
        </a>
      </div>
    </section>
  );
}
