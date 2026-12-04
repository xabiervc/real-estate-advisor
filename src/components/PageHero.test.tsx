import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import PageHero from './PageHero';

vi.mock('next-intl', () => ({
  useTranslations: () => (key: string) => key,
}));

describe('PageHero', () => {
  it('renders eyebrow when provided', () => {
    render(<PageHero eyebrow="Test Eyebrow" title="Test Title" intro="Test Intro" />);
    expect(screen.getByText('Test Eyebrow')).toBeInTheDocument();
  });

  it('renders title', () => {
    render(<PageHero title="Test Title" />);
    expect(screen.getByRole('heading', { level: 1, name: 'Test Title' })).toBeInTheDocument();
  });

  it('renders intro when provided', () => {
    render(<PageHero title="Test Title" intro="Test Intro" />);
    expect(screen.getByText('Test Intro')).toBeInTheDocument();
  });

  it('does not render eyebrow when not provided', () => {
    render(<PageHero title="Test Title" />);
    expect(screen.queryByText('Test Eyebrow')).not.toBeInTheDocument();
  });

  it('does not render intro when not provided', () => {
    render(<PageHero title="Test Title" />);
    expect(screen.queryByText('Test Intro')).not.toBeInTheDocument();
  });

  it('applies hero-glow class to section', () => {
    render(<PageHero title="Test Title" />);
    const section = screen.getByRole('heading', { level: 1, name: 'Test Title' }).closest('section');
    expect(section).toHaveClass('hero-glow');
  });
});