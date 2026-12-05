import '@testing-library/jest-dom';
import { cleanup } from '@testing-library/react';
import { afterEach, vi } from 'vitest';

// Cleanup after each test to prevent state leakage
afterEach(() => {
  cleanup();
  vi.clearAllMocks();
});

// Mock next-intl for testing
const translations: Record<string, Record<string, string | string[] | object>> = {
  nav: {
    services: 'Services',
    process: 'Process',
    areas: 'Areas',
    team: 'Team',
    faq: 'FAQ',
    contact: 'Contact',
  },
  footer: {
    tagline: 'Independent buyer representation in Madrid.',
    explore: 'Explore',
    legalTitle: 'Legal',
    legal: 'Legal notice',
    privacy: 'Privacy policy',
    cookies: 'Cookie policy',
    rights: '© Real Estate Advisor. All rights reserved.',
  },
  brand: {
    name: 'Real Estate Advisor',
    lead: 'Real Estate',
    accent: 'Advisor',
  },
  home: {
    eyebrow: 'Madrid · Buyer representation',
    title: 'Buying in Madrid, with someone on your side.',
    subtitle: 'Independent real estate advisory for international buyers: strategy, negotiation, due diligence, legal and tax coordination, financing and closing — in English, Spanish and Russian.',
    cta: 'Book a consultation',
    cta2: 'View all services',
    whyTitle: 'Why work with us',
    servicesTitle: 'Advisory, end to end',
    processTitle: 'How it works',
    ctaTitle: 'Let\'s protect your purchase in Madrid',
    ctaText: 'Tell us what you are looking for and we will reply with a clear plan.',
    stats: [
      { v: '3', l: 'Languages, one team' },
      { v: '100%', l: 'Buyer-side representation' },
      { v: '1', l: 'Single point of contact' },
    ],
    why: [
      { t: 'On your side', d: 'We act for the buyer and agree our fees with you in writing before we start.' },
      { t: 'Advisory-first', d: 'Strategy, negotiation, due diligence and legal coordination — not just finding listings.' },
      { t: 'Remote-friendly', d: 'Video visits, digital documents and powers of attorney, so you can buy from abroad.' },
    ],
  },
  services: {
    eyebrow: 'Services',
    title: 'Full-service buyer representation',
    intro: 'From strategy to closing, and beyond.',
    items: [
      { t: 'Buy-side advisory', d: 'We define your strategy, budget and priorities before we search.', points: ['Market briefing', 'Budget and financing plan', 'Risk assessment'] },
      { t: 'Negotiation', d: 'We negotiate price and conditions on your behalf.', points: ['Market comparables', 'Offer strategy', 'Reservation terms'] },
      { t: 'Due diligence', d: 'Legal and technical checks coordinated with trusted professionals.', points: ['Title and charges', 'Community and costs', 'Technical survey'] },
      { t: 'NIE and tax set-up', d: 'Support with the paperwork non-residents need to buy.', points: ['NIE guidance', 'Tax representation', 'Pending detail'] },
      { t: 'Financing', d: 'Introductions to banks and brokers for non-resident mortgages.', points: ['Document checklist', 'Bank introductions', 'Pending detail'] },
      { t: 'Closing at the notary', d: 'Coordination of signing, in person or by power of attorney.', points: ['Notary scheduling', 'Translations', 'Registry follow-up'] },
      { t: 'Property search', d: 'Curated search and personal shopper visits, filtered to your brief.', points: ['Personal shopper visits', 'Video walkthroughs', 'Curated shortlist'] },
      { t: 'Settling-in', d: 'Utilities, insurance, banking and local life.', points: ['Utilities set-up', 'Home insurance', 'Pending detail'] },
      { t: 'Investment and rentals', d: 'Yield analysis and rental management for investors.', points: ['Yield analysis', 'Property management', 'Pending detail'] },
    ],
  },
  process: {
    eyebrow: 'Process',
    title: 'A clear path from brief to keys',
    intro: 'Every step is explained and agreed with you in advance.',
    steps: [
      { t: 'Discovery call', d: 'We define budget, areas, timing and priorities.' },
      { t: 'Engagement agreement', d: 'We sign a written mandate with transparent fees and identity checks.' },
      { t: 'Strategy and search', d: 'We define the strategy and search with personal shopper support.' },
      { t: 'Offer and negotiation', d: 'We prepare the offer and negotiate terms.' },
      { t: 'Due diligence', d: 'Legal and technical review before you commit.' },
      { t: 'Closing', d: 'Notary signing and registration. Pending detail.' },
      { t: 'After-sale', d: 'Utilities, renovation and rental support.' },
    ],
  },
  contact: {
    form: {
      name: 'Full name',
      email: 'Email',
      phone: 'Phone (optional)',
      budget: 'Budget (optional)',
      message: 'Tell us about your project',
      consent: 'I accept the privacy policy and agree to be contacted.',
      sending: 'Sending…',
      send: 'Send request',
      ok: 'Thank you. We will be in touch shortly.',
      error: 'Something went wrong. Please check the data and try again.',
    },
  },
  'contact.form': {
    name: 'Full name',
    email: 'Email',
    phone: 'Phone (optional)',
    budget: 'Budget (optional)',
    message: 'Tell us about your project',
    consent: 'I accept the privacy policy and agree to be contacted.',
    sending: 'Sending…',
    send: 'Send request',
    ok: 'Thank you. We will be in touch shortly.',
    error: 'Something went wrong. Please check the data and try again.',
  },
  loading: {
    label: 'Loading',
  },
};

function createTranslations(ns: string) {
  const t = translations[ns] || {};
  const proxy = (key: string) => {
    const keys = key.split('.');
    let value: unknown = t;
    for (const k of keys) {
      if (value && typeof value === 'object' && k in value) {
        value = (value as Record<string, unknown>)[k];
      } else {
        return key;
      }
    }
    return value as string;
  };
  proxy.raw = (key: string) => {
    const keys = key.split('.');
    let value: unknown = t;
    for (const k of keys) {
      if (value && typeof value === 'object' && k in value) {
        value = (value as Record<string, unknown>)[k];
      } else {
        return undefined;
      }
    }
    return value;
  };
  return proxy;
}

vi.mock('next-intl', () => ({
  useTranslations: (ns?: string) => createTranslations(ns || ''),
  useLocale: () => 'en',
  useFormatter: () => ({
    number: (value: number) => value.toString(),
    dateTime: (value: Date) => value.toISOString(),
  }),
}));

// Mock next/navigation
vi.mock('next/navigation', () => ({
  useRouter: () => ({
    push: vi.fn(),
    replace: vi.fn(),
    prefetch: vi.fn(),
  }),
  usePathname: () => '/en',
  useSearchParams: () => new URLSearchParams(),
  useLocale: () => 'en',
}));

// Mock next-intl config
vi.mock('@/next-intl.config', () => ({
  locales: ['es', 'en', 'ru'],
}));