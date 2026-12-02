import { useTranslations } from 'next-intl';
import PageHero from '../../../components/PageHero';
import ContactForm from '../../../components/ContactForm';

export default function ContactPage() {
  const t = useTranslations('contact');
  return (
    <>
      <PageHero eyebrow={t('eyebrow')} title={t('title')} intro={t('intro')} />
      <section className="mx-auto grid max-w-6xl gap-10 px-6 md:grid-cols-5">
        <div className="md:col-span-3"><ContactForm /></div>
        <aside className="card h-fit md:col-span-2">
          <h2 className="text-xl">{t('detailsTitle')}</h2>
          <ul className="mt-4 space-y-2 text-neutral-300">
            <li>{t('address')}</li>
            <li>{t('emailLine')}</li>
            <li>{t('phoneLine')}</li>
            <li>{t('hours')}</li>
          </ul>
        </aside>
      </section>
    </>
  );
}
