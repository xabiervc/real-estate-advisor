import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { locales } from '../../../../next-intl.config';
import { DesignSection } from '@/components/design/DesignSection';
import { ColorTokens } from '@/components/design/ColorTokens';
import { TypographyScale } from '@/components/design/TypographyScale';
import { SpacingScale } from '@/components/design/SpacingScale';
import { RadiusScale } from '@/components/design/RadiusScale';
import { ElevationScale } from '@/components/design/ElevationScale';
import { MotionScale } from '@/components/design/MotionScale';
import { ComponentShowcase } from '@/components/design/ComponentShowcase';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'design' });
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://example.com';

  return {
    title: t('meta.title'),
    description: t('meta.description'),
    metadataBase: new URL(siteUrl),
    alternates: {
      canonical: `/${locale}/design`,
      languages: Object.fromEntries(locales.map((l: string) => [l, `/${l}/design`])),
    },
    robots: {
      index: false,
      follow: false,
    },
  };
}

export async function generateStaticParams() {
  return locales.map((locale: string) => ({ locale }));
}

export default async function DesignPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'design' });

  return (
    <>
      <header className="editorial-hero pt-24">
        <div className="editorial-hero__container">
          <p className="editorial-hero__eyebrow">{t('eyebrow')}</p>
          <h1 className="editorial-hero__title">{t('title')}</h1>
          <p className="editorial-hero__subtitle">{t('subtitle')}</p>
          <div className="editorial-hero__divider" aria-hidden="true" />
          <div className="mt-8 text-sm leading-relaxed text-text-muted">
            {t('note')}
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-6 py-20">
        <DesignSection number="01" id="colors" title={t('sections.colors.title')} description={t('sections.colors.description')}>
          <ColorTokens />
        </DesignSection>

        <DesignSection number="02" id="typography" title={t('sections.typography.title')} description={t('sections.typography.description')}>
          <TypographyScale />
        </DesignSection>

        <DesignSection number="03" id="spacing" title={t('sections.spacing.title')} description={t('sections.spacing.description')}>
          <SpacingScale />
        </DesignSection>

        <DesignSection number="04" id="radius" title={t('sections.radius.title')} description={t('sections.radius.description')}>
          <RadiusScale />
        </DesignSection>

        <DesignSection number="05" id="elevation" title={t('sections.elevation.title')} description={t('sections.elevation.description')}>
          <ElevationScale />
        </DesignSection>

        <DesignSection number="06" id="motion" title={t('sections.motion.title')} description={t('sections.motion.description')}>
          <MotionScale />
        </DesignSection>

        <DesignSection number="07" id="components" title={t('sections.components.title')} description={t('sections.components.description')}>
          <ComponentShowcase />
        </DesignSection>
      </div>
    </>
  );
}