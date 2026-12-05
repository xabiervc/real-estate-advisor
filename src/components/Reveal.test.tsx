import { act, render, screen, waitFor } from '@testing-library/react';
import { renderToString } from 'react-dom/server';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import Reveal from './Reveal';

// Mock IntersectionObserver for JSDOM
const mockObserve = vi.fn();
const mockUnobserve = vi.fn();
const mockDisconnect = vi.fn();

const mockIntersectionObserver = vi.fn().mockImplementation((callback) => {
  return {
    observe: mockObserve,
    unobserve: mockUnobserve,
    disconnect: mockDisconnect,
    takeRecords: vi.fn(),
    thresholds: [0.15],
    root: null,
    rootMargin: '0px 0px -10% 0px',
  };
});

// Mock matchMedia for reduced-motion
const mockMatchMedia = vi.fn().mockImplementation((query) => ({
  matches: false,
  media: query,
  onchange: null,
  addListener: vi.fn(),
  removeListener: vi.fn(),
  addEventListener: vi.fn(),
  removeEventListener: vi.fn(),
  dispatchEvent: vi.fn(),
}));

describe('Reveal', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.stubGlobal('IntersectionObserver', mockIntersectionObserver);
    vi.stubGlobal('matchMedia', mockMatchMedia);
  });

  it('renders children by default (visible in SSR/no-JS)', () => {
    // SSR: no effects run, so armed=false, visible=false → no hidden classes
    const html = renderToString(<Reveal>Test content</Reveal>);
    expect(html).toContain('class="reveal transition-[opacity,transform] duration-slow ease-out"');
    expect(html).not.toContain('opacity-0');
    expect(html).not.toContain('translate-y-3');
    expect(html).toContain('Test content');
  });

  it('renders children by default in client render (before effect)', () => {
    render(<Reveal>Test content</Reveal>);
    const wrapper = screen.getByText('Test content');
    // In jsdom, getBoundingClientRect returns 0 → element appears off-screen,
    // so the effect arms it. This is a JSDOM artifact; the real browser
    // behaviour for above-the-fold content is tested via SSR above.
    expect(wrapper).toHaveClass('reveal');
  });

  it('applies custom element type via as prop', () => {
    render(<Reveal as="section">Test content</Reveal>);
    const wrapper = screen.getByText('Test content');
    expect(wrapper.tagName.toLowerCase()).toBe('section');
  });

  it('applies custom className', () => {
    render(<Reveal className="custom-class">Test content</Reveal>);
    const wrapper = screen.getByText('Test content');
    expect(wrapper).toHaveClass('custom-class');
  });

  it('applies delay as inline style', () => {
    render(<Reveal delay={150}>Test content</Reveal>);
    const wrapper = screen.getByText('Test content');
    expect(wrapper).toHaveAttribute('style', expect.stringContaining('transition-delay: 150ms'));
  });

  it('arms and reveals when IntersectionObserver fires (simulated)', async () => {
    // We need to simulate the IO callback. The mock stores the callback.
    let ioCallback: IntersectionObserverCallback | null = null;
    mockIntersectionObserver.mockImplementation((callback) => {
      ioCallback = callback;
      return {
        observe: mockObserve,
        unobserve: mockUnobserve,
        disconnect: mockDisconnect,
        takeRecords: vi.fn(),
        thresholds: [0.15],
        root: null,
        rootMargin: '0px 0px -10% 0px',
      };
    });

    render(<Reveal>Test content</Reveal>);
    const wrapper = screen.getByText('Test content');

    // After mount, armed should be true
    await waitFor(() => {
      expect(wrapper).toHaveClass('opacity-0');
      expect(wrapper).toHaveClass('translate-y-3');
    });

    // Simulate intersection
    expect(ioCallback).not.toBeNull();
    const callback = ioCallback!;
    const entry = {
      isIntersecting: true,
      target: wrapper,
      boundingClientRect: wrapper.getBoundingClientRect(),
      intersectionRatio: 1,
      intersectionRect: wrapper.getBoundingClientRect(),
      rootBounds: null,
      time: Date.now(),
    } as IntersectionObserverEntry;
    act(() => {
      callback([entry], {} as IntersectionObserver);
    });

    await waitFor(() => {
      expect(wrapper).toHaveClass('opacity-100');
      expect(wrapper).toHaveClass('translate-y-0');
    });
  });

  it('does not arm when IntersectionObserver is unavailable', () => {
    vi.stubGlobal('IntersectionObserver', undefined);
    render(<Reveal>Test content</Reveal>);
    const wrapper = screen.getByText('Test content');
    expect(wrapper).not.toHaveClass('opacity-0');
  });

  it('does not arm when prefers-reduced-motion is set', () => {
    vi.stubGlobal('matchMedia', vi.fn().mockImplementation(() => ({ matches: true })));
    render(<Reveal>Test content</Reveal>);
    const wrapper = screen.getByText('Test content');
    expect(wrapper).not.toHaveClass('opacity-0');
  });
});
