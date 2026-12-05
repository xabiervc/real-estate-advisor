import Link from 'next/link';
import { useLocale, useTranslations } from 'next-intl';
import LocaleSwitcher from './LocaleSwitcher';
import Wordmark from './Wordmark';

const links = ['services', 'process', 'areas', 'team', 'faq'] as const;

export default function Header() {
  const t = useTranslations('nav');
  const locale = useLocale();
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-ink/70 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href={`/${locale}`}>
          <Wordmark size="md" />
        </Link>
        <nav className="hidden gap-8 text-sm text-neutral-300 md:flex" aria-label="Main">
          {links.map((k) => (
            <Link key={k} href={`/${locale}/${k}`} className="transition hover:text-primary">
              {t(k)}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-4">
          <LocaleSwitcher />
          <Link href={`/${locale}/contact`} className="hidden rounded-full bg-primary px-5 py-2 text-sm font-medium text-inverse sm:inline-block">
            {t('contact')}
          </Link>
        </div>
      </div>
      <nav className="flex gap-5 overflow-x-auto border-t border-white/5 px-6 py-2 text-xs text-neutral-300 md:hidden" aria-label="Mobile">
        {[...links, 'contact' as const].map((k) => (
          <Link key={k} href={`/${locale}/${k}`} className="whitespace-nowrap">
            {t(k)}
          </Link>
        ))}
      </nav>
    </header>
  );
}