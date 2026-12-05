import { render, screen } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import LocaleSwitcher from './LocaleSwitcher';

vi.mock('next/navigation', () => ({
  usePathname: () => '/en',
}));

vi.mock('next-intl', () => ({
  useLocale: () => 'en',
  useTranslations: () => (key: string) => key,
}));

vi.mock('../../next-intl.config', () => ({
  locales: ['es', 'en', 'ru'],
}));

describe('LocaleSwitcher', () => {
  it('renders all three locale links', () => {
    render(<LocaleSwitcher />);
    expect(screen.getByRole('link', { name: 'es' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'en' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'ru' })).toBeInTheDocument();
  });

  it('highlights current locale', () => {
    render(<LocaleSwitcher />);
    const enLink = screen.getByRole('link', { name: 'en' });
    expect(enLink).toHaveClass('text-gold');
  });

  it('has correct hrefs for locale switching', () => {
    render(<LocaleSwitcher />);
    expect(screen.getByRole('link', { name: 'es' })).toHaveAttribute('href', '/es');
    expect(screen.getByRole('link', { name: 'en' })).toHaveAttribute('href', '/en');
    expect(screen.getByRole('link', { name: 'ru' })).toHaveAttribute('href', '/ru');
  });

  it('has aria-label for accessibility', () => {
    render(<LocaleSwitcher />);
    expect(screen.getByLabelText('Language')).toBeInTheDocument();
  });
});