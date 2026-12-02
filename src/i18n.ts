import { getRequestConfig } from 'next-intl/server';
import { notFound } from 'next/navigation';

const locales = ['es', 'en', 'ru'];

export default getRequestConfig(async ({ requestLocale }) => {
  const locale = locales.includes(requestLocale) ? requestLocale : 'en';
  return {
    locale,
    messages: (await import(`../messages/${locale}.json`)).default
  };
});
