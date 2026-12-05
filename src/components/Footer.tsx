import Link from 'next/link';
import { useLocale, useTranslations } from 'next-intl';

export default function Footer() {
  const t = useTranslations('footer');
  const n = useTranslations('nav');
  const locale = useLocale();
  return (
    <footer className="mt-24 border-t border-white/10">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 md:grid-cols-3">
        <div>
          <p className="font-serif text-xl">Real Estate <span className="text-gold">Advisor</span></p>
          <p className="mt-3 text-sm text-neutral-400">{t('tagline')}</p>
        </div>
        <div className="text-sm">
          <p className="mb-3 text-neutral-500">{t('explore')}</p>
          <ul className="space-y-2 text-neutral-300">
            {['services', 'process', 'areas', 'team', 'faq', 'contact'].map((k) => (
              <li key={k}><Link href={`/${locale}/${k}`} className="hover:text-gold">{n(k)}</Link></li>
            ))}
          </ul>
        </div>
        <div className="text-sm">
          <p className="mb-3 text-neutral-500">{t('legalTitle')}</p>
          <ul className="space-y-2 text-neutral-300">
            <li><Link href={`/${locale}/legal/legal`} className="hover:text-gold">{t('legal')}</Link></li>
            <li><Link href={`/${locale}/legal/privacy`} className="hover:text-gold">{t('privacy')}</Link></li>
            <li><Link href={`/${locale}/legal/cookies`} className="hover:text-gold">{t('cookies')}</Link></li>
          </ul>
        </div>
      </div>
      <p className="border-t border-white/5 px-6 py-6 text-center text-xs text-neutral-500 flex flex-col items-center gap-2 md:flex-row md:justify-center">
        {t('rights')}
        <Link
          href={`/${locale}/design`}
          className="text-xs text-neutral-500 hover:text-neutral-300 transition-colors"
        >
          {t('designSystem')}
        </Link>
      </p>
    </footer>
  );
}
