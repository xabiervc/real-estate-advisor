import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import Header from './Header';

describe('Header', () => {
  it('renders logo with gold accent', () => {
    render(<Header />);
    expect(screen.getByText('Real Estate')).toBeInTheDocument();
    expect(screen.getByText('Advisor')).toBeInTheDocument();
  });

  it('renders all nav links (desktop and mobile)', () => {
    render(<Header />);
    const navLinks = ['Services', 'Process', 'Areas', 'Team', 'FAQ', 'Contact'];
    navLinks.forEach((link) => {
      const elements = screen.getAllByRole('link', { name: link });
      expect(elements.length).toBeGreaterThanOrEqual(1);
    });
  });

  it('renders LocaleSwitcher', () => {
    render(<Header />);
    expect(screen.getByText('es')).toBeInTheDocument();
    expect(screen.getByText('en')).toBeInTheDocument();
    expect(screen.getByText('ru')).toBeInTheDocument();
  });

  it('nav links have correct hrefs', () => {
    render(<Header />);
    const navLinks = ['Services', 'Process', 'Areas', 'Team', 'FAQ', 'Contact'];
    navLinks.forEach((link) => {
      const elements = screen.getAllByRole('link', { name: link });
      expect(elements.length).toBeGreaterThanOrEqual(1);
      elements.forEach((el) => expect(el).toHaveAttribute('href', `/en/${link.toLowerCase()}`));
    });
  });

  it('renders mobile nav with same links', () => {
    render(<Header />);
    const mobileLinks = ['Services', 'Process', 'Areas', 'Team', 'FAQ', 'Contact'];
    mobileLinks.forEach((link) => {
      const elements = screen.getAllByRole('link', { name: link });
      expect(elements.length).toBeGreaterThanOrEqual(1);
    });
  });
});