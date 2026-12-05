import { ImageResponse } from 'next/og';
import { getTranslations } from 'next-intl/server';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function Image({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'home' });

  const eyebrow = t('eyebrow');
  const title = t('title');
  const subtitle = t('subtitle');

  // Short subtitle for OG (first sentence or ~100 chars)
  const shortSubtitle = subtitle.split('. ')[0] + '.';

  return new ImageResponse(
    (
      <div
        style={{
          width: 1200,
          height: 630,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          justifyContent: 'center',
          background: '#1A1A1A',
          fontFamily: 'Georgia, "Times New Roman", serif',
          color: '#F5F1EA',
          padding: 80,
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Gold accent line at top */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: 4,
            background: 'linear-gradient(90deg, #C9A227, #E8C547, #C9A227)',
          }}
        />
        {/* Eyebrow label */}
        <p
          style={{
            fontFamily: 'Inter, system-ui, sans-serif',
            fontSize: 16,
            fontWeight: 400,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            color: '#C9A227',
            opacity: 0.85,
            marginBottom: 24,
            zIndex: 1,
          }}
        >
          {eyebrow}
        </p>
        {/* Main title — editorial serif */}
        <h1
          style={{
            fontFamily: 'Georgia, "Times New Roman", serif',
            fontSize: 72,
            fontWeight: 500,
            lineHeight: 1.1,
            letterSpacing: '-0.02em',
            color: '#F5F1EA',
            maxWidth: 900,
            marginBottom: 32,
            zIndex: 1,
          }}
        >
          {title}
        </h1>
        {/* Gold hairline rule */}
        <div
          style={{
            width: 100,
            height: 2,
            background: '#C9A227',
            marginBottom: 28,
            zIndex: 1,
          }}
        />
        {/* Short subtitle */}
        <p
          style={{
            fontFamily: 'Inter, system-ui, sans-serif',
            fontSize: 24,
            fontWeight: 300,
            lineHeight: 1.4,
            letterSpacing: '0.01em',
            color: '#F5F1EA',
            opacity: 0.7,
            maxWidth: 800,
            zIndex: 1,
          }}
        >
          {shortSubtitle}
        </p>
        {/* Wordmark bottom-left */}
        <div
          style={{
            position: 'absolute',
            bottom: 80,
            left: 80,
            display: 'flex',
            alignItems: 'baseline',
            gap: 12,
            zIndex: 1,
          }}
        >
          {/* Gold geometric mark */}
          <svg viewBox="0 0 32 32" width="36" height="36" fill="none">
            <path
              d="M9.5 25 L16 8.5 L22.5 25"
              stroke="#C9A227"
              strokeWidth="2.8"
              strokeLinecap="butt"
              strokeLinejoin="miter"
            />
            <line
              x1="12"
              y1="18.5"
              x2="20"
              y2="18.5"
              stroke="#C9A227"
              strokeWidth="2.4"
              strokeLinecap="butt"
            />
            <line
              x1="6"
              y1="25.8"
              x2="26"
              y2="25.8"
              stroke="#C9A227"
              strokeWidth="1.8"
              strokeLinecap="butt"
              opacity="0.75"
            />
          </svg>
          <span style={{ fontFamily: 'Georgia, "Times New Roman", serif', fontSize: 28, fontWeight: 500, letterSpacing: '-0.02em', color: '#F5F1EA' }}>
            Real Estate{' '}
          </span>
          <span style={{ fontFamily: 'Inter, system-ui, sans-serif', fontSize: 28, fontWeight: 500, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#C9A227' }}>
            Advisor
          </span>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  );
}