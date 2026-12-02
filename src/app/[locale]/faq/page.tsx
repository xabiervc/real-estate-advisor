import { useTranslations } from 'next-intl';
import PageHero from '../../../components/PageHero';

type Q = { q: string; a: string };

export default function FaqPage() {
  const t = useTranslations('faq');
  const items = t.raw('items') as Q[];
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((x) => ({ '@type': 'Question', name: x.q, acceptedAnswer: { '@type': 'Answer', text: x.a } }))
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHero eyebrow={t('eyebrow')} title={t('title')} />
      <section className="mx-auto max-w-3xl space-y-3 px-6">
        {items.map((x) => (
          <details key={x.q} className="card group">
            <summary className="cursor-pointer list-none text-lg">{x.q}</summary>
            <p className="mt-3 text-neutral-400">{x.a}</p>
          </details>
        ))}
      </section>
    </>
  );
}
