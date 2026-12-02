import type { Metadata } from 'next';
import { NextIntlClientProvider, useMessages } from 'next-intl';
import { notFound } from 'next/navigation';

const locales = ['es', 'en', 'ru'];

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!locales.includes(locale)) notFound();

  return (
    <html lang={locale}>
      <body className="bg-neutral-950 text-neutral-100 antialiased">
        <NextIntlClientProvider locale={locale}>
          <main>{children}</main>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
