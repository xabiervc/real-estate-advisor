import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import ServicesPage from './page';

vi.mock('next-intl', () => ({
  useTranslations: (ns: string) => {
    const translations: Record<string, Record<string, unknown>> = {
      services: {
        eyebrow: 'Services',
        title: 'Full-service buyer representation',
        intro: 'From strategy to closing, and beyond.',
        items: [
          { t: 'Buy-side advisory', d: 'We define your strategy...', points: ['Market briefing', 'Budget and financing plan', 'Risk assessment'] },
          { t: 'Negotiation', d: 'We negotiate price...', points: ['Market comparables', 'Offer strategy', 'Reservation terms'] },
          { t: 'Due diligence', d: 'Legal and technical checks...', points: ['Title and charges', 'Community and costs', 'Technical survey'] },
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

describe('Services Page', () => {
  it('renders hero with eyebrow, title, and intro', () => {
    render(<ServicesPage />);
    expect(screen.getByTestId('eyebrow')).toHaveTextContent('Services');
    expect(screen.getByTestId('title')).toHaveTextContent('Full-service buyer representation');
    expect(screen.getByTestId('intro')).toHaveTextContent('From strategy to closing, and beyond.');
  });

  it('renders service items', () => {
    render(<ServicesPage />);
    expect(screen.getByText('Buy-side advisory')).toBeInTheDocument();
    expect(screen.getByText('Negotiation')).toBeInTheDocument();
    expect(screen.getByText('Due diligence')).toBeInTheDocument();
  });

  it('renders points for each service', () => {
    render(<ServicesPage />);
    expect(screen.getByText('Market briefing')).toBeInTheDocument();
    expect(screen.getByText('Offer strategy')).toBeInTheDocument();
    expect(screen.getByText('Technical survey')).toBeInTheDocument();
  });
});