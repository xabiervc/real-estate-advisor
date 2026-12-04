import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import Footer from './Footer';

describe('Footer', () => {
  it('renders logo with gold accent', () => {
    render(<Footer />);
    expect(screen.getByText('Real Estate')).toBeInTheDocument();
    expect(screen.getByText('Advisor')).toBeInTheDocument();
  });

  it('renders tagline', () => {
    render(<Footer />);
    expect(screen.getByText('Independent buyer representation in Madrid.')).toBeInTheDocument();
  });

  it('renders explore section with nav links', () => {
    render(<Footer />);
    expect(screen.getByText('Explore')).toBeInTheDocument();
    const exploreLinks = ['Services', 'Process', 'Areas', 'Team', 'FAQ', 'Contact'];
    exploreLinks.forEach((link) => {
      expect(screen.getByRole('link', { name: link })).toBeInTheDocument();
    });
  });

  it('renders legal section with three links', () => {
    render(<Footer />);
    expect(screen.getByText('Legal')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Legal notice' })).toHaveAttribute('href', '/en/legal/legal');
    expect(screen.getByRole('link', { name: 'Privacy policy' })).toHaveAttribute('href', '/en/legal/privacy');
    expect(screen.getByRole('link', { name: 'Cookie policy' })).toHaveAttribute('href', '/en/legal/cookies');
  });

  it('renders rights notice', () => {
    render(<Footer />);
    expect(screen.getByText('© Real Estate Advisor. All rights reserved.')).toBeInTheDocument();
  });

  it('explore links point to correct routes', () => {
    render(<Footer />);
    expect(screen.getByRole('link', { name: 'Services' })).toHaveAttribute('href', '/en/services');
    expect(screen.getByRole('link', { name: 'Process' })).toHaveAttribute('href', '/en/process');
    expect(screen.getByRole('link', { name: 'Areas' })).toHaveAttribute('href', '/en/areas');
    expect(screen.getByRole('link', { name: 'Team' })).toHaveAttribute('href', '/en/team');
    expect(screen.getByRole('link', { name: 'FAQ' })).toHaveAttribute('href', '/en/faq');
    expect(screen.getByRole('link', { name: 'Contact' })).toHaveAttribute('href', '/en/contact');
  });
});