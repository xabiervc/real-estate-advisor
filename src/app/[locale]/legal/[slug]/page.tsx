import { notFound } from 'next/navigation';
import { getTranslations } from 'next-intl/server';
import PageHero from '../../../../components/PageHero';

const slugs = ['legal', 'privacy', 'cookies'];

export default async function LegalPage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  if (!slugs.includes(slug)) notFound();
  const t = await getTranslations({ locale, namespace: 'legal' });
  return (
    <>
      <PageHero title={t(`${slug}.title`)} />
      <article className="mx-auto max-w-3xl space-y-4 px-6 text-neutral-300">
        <p>{t(`${slug}.body`)}</p>
        <p>{t('placeholder')}</p>
      </article>
    </>
  );
}
