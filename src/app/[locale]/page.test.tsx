import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import HomePage from './page';

describe('Home Page', () => {
  it('renders hero section with eyebrow, title, and intro', () => {
    render(<HomePage />);
    expect(screen.getByText('Madrid · Buyer representation')).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Buying in Madrid, with someone on your side.');
    expect(screen.getByText('Independent real estate advisory for international buyers: strategy, negotiation, due diligence, legal and tax coordination, financing and closing — in English, Spanish and Russian.')).toBeInTheDocument();
  });

  it('renders CTA buttons', () => {
    render(<HomePage />);
    const ctaButtons = screen.getAllByRole('link', { name: 'Book a consultation' });
    expect(ctaButtons).toHaveLength(2);
    expect(screen.getByRole('link', { name: 'View all services' })).toBeInTheDocument();
  });

  it('renders stats', () => {
    render(<HomePage />);
    expect(screen.getByText('3')).toBeInTheDocument();
    expect(screen.getByText('Languages, one team')).toBeInTheDocument();
    expect(screen.getByText('100%')).toBeInTheDocument();
    expect(screen.getByText('Buyer-side representation')).toBeInTheDocument();
    expect(screen.getByText('1')).toBeInTheDocument();
    expect(screen.getByText('Single point of contact')).toBeInTheDocument();
  });

  it('renders why section', () => {
    render(<HomePage />);
    expect(screen.getByText('Why work with us')).toBeInTheDocument();
    expect(screen.getByText('On your side')).toBeInTheDocument();
    expect(screen.getByText('Advisory-first')).toBeInTheDocument();
    expect(screen.getByText('Remote-friendly')).toBeInTheDocument();
  });

  it('renders services preview with link', () => {
    render(<HomePage />);
    expect(screen.getByText('Advisory, end to end')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'View all services →' })).toBeInTheDocument();
  });

  it('renders process preview', () => {
    render(<HomePage />);
    expect(screen.getByText('How it works')).toBeInTheDocument();
  });

  it('renders CTA section', () => {
    render(<HomePage />);
    expect(screen.getByText('Let\'s protect your purchase in Madrid')).toBeInTheDocument();
    // There are two "Book a consultation" links - check both exist
    const ctas = screen.getAllByRole('link', { name: 'Book a consultation' });
    expect(ctas).toHaveLength(2);
  });
});