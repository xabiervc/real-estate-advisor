import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import ProcessPage from './page';

vi.mock('next-intl', () => ({
  useTranslations: (ns: string) => {
    const translations: Record<string, Record<string, unknown>> = {
      process: {
        eyebrow: 'Process',
        title: 'A clear path from brief to keys',
        intro: 'Every step is explained and agreed with you in advance.',
        steps: [
          { t: 'Discovery call', d: 'We define budget, areas, timing and priorities.' },
          { t: 'Engagement agreement', d: 'We sign a written mandate with transparent fees.' },
          { t: 'Closing', d: 'Notary signing and registration.' },
        ],
      },
    };
    const t = translations[ns];
    const mockT = (key: string) => (t as Record<string, unknown>)[key] ?? key;
    mockT.raw = (key: string) => (t as Record<string, unknown>)[key] ?? [];
    return mockT;
  },
  useLocale: () => 'en',
}));

vi.mock('../../../components/PageHero', () => ({
  default: ({ eyebrow, title, intro }: { eyebrow?: string; title: string; intro?: string }) => (
    <section data-testid="hero">
      {eyebrow && <p data-testid="eyebrow">{eyebrow}</p>}
      <h1 data-testid="title">{title}</h1>
      {intro && <p data-testid="intro">{intro}</p>}
    </section>
  ),
}));

describe('Process Page', () => {
  it('renders hero with eyebrow, title, and intro', () => {
    render(<ProcessPage />);
    expect(screen.getByTestId('eyebrow')).toHaveTextContent('Process');
    expect(screen.getByTestId('title')).toHaveTextContent('A clear path from brief to keys');
    expect(screen.getByTestId('intro')).toHaveTextContent('Every step is explained and agreed with you in advance.');
  });

  it('renders process steps', () => {
    render(<ProcessPage />);
    expect(screen.getByText('Discovery call')).toBeInTheDocument();
    expect(screen.getByText('Engagement agreement')).toBeInTheDocument();
    expect(screen.getByText('Closing')).toBeInTheDocument();
  });

  it('renders step descriptions', () => {
    render(<ProcessPage />);
    expect(screen.getByText('We define budget, areas, timing and priorities.')).toBeInTheDocument();
    expect(screen.getByText('We sign a written mandate with transparent fees.')).toBeInTheDocument();
  });
});