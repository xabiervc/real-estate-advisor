'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useLocale } from 'next-intl';
import { locales } from '../../next-intl.config';

export default function LocaleSwitcher() {
  const pathname = usePathname() ?? '/';
  const current = useLocale();
  const rest = pathname.split('/').slice(2).join('/');
  return (
    <div className="flex gap-2 text-xs uppercase" aria-label="Language">
      {locales.map((l) => (
        <Link key={l} href={`/${l}${rest ? '/' + rest : ''}`} className={l === current ? 'text-gold' : 'text-neutral-400 hover:text-white'}>
          {l}
        </Link>
      ))}
    </div>
  );
}
