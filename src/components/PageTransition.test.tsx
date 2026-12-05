import { render, screen, waitFor } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import PageTransition from './PageTransition';

// Mock next/navigation usePathname
let mockPathname = '/en';
vi.mock('next/navigation', () => ({
  usePathname: () => mockPathname,
}));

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

describe('PageTransition', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockPathname = '/en';
    vi.stubGlobal('matchMedia', mockMatchMedia);
    // Mock Element.animate (WAAPI)
    Element.prototype.animate = vi.fn();
  });

  it('renders children by default', () => {
    render(<PageTransition>Page content</PageTransition>);
    const wrapper = screen.getByText('Page content');
    expect(wrapper).toHaveClass('page-transition');
  });

  it('animates on pathname change (calls Element.animate)', async () => {
    const mockAnimate = vi.fn().mockReturnValue({ finished: Promise.resolve() });
    Element.prototype.animate = mockAnimate;

    const { rerender } = render(<PageTransition>Page content</PageTransition>);
    const wrapper = screen.getByText('Page content');

    // Change pathname
    mockPathname = '/en/services';
    rerender(<PageTransition>Page content</PageTransition>);

    await waitFor(() => {
      expect(mockAnimate).toHaveBeenCalled();
    });

    // Verify animation parameters
    const call = mockAnimate.mock.calls[0];
    expect(call[0]).toEqual([{ opacity: 0 }, { opacity: 1 }]);
    expect(call[1]).toMatchObject({ duration: 200, easing: 'ease-out', fill: 'forwards' });
  });

  it('does not animate when prefers-reduced-motion is set', async () => {
    const mockAnimate = vi.fn();
    Element.prototype.animate = mockAnimate;
    vi.stubGlobal('matchMedia', vi.fn().mockImplementation(() => ({ matches: true })));

    const { rerender } = render(<PageTransition>Page content</PageTransition>);
    mockPathname = '/en/services';
    rerender(<PageTransition>Page content</PageTransition>);

    // Wait a tick and verify animate was NOT called
    await waitFor(() => {
      expect(mockAnimate).not.toHaveBeenCalled();
    });
  });

  it('does not animate on first mount (only on route change)', async () => {
    const mockAnimate = vi.fn();
    Element.prototype.animate = mockAnimate;

    render(<PageTransition>Page content</PageTransition>);

    // No animation on first mount
    await waitFor(() => {
      expect(mockAnimate).not.toHaveBeenCalled();
    });
  });
});
