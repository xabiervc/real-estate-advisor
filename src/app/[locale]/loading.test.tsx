import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import Loading from './loading';

describe('Loading', () => {
  it('renders skeleton lines', () => {
    render(<Loading />);
    const lines = screen.getAllByTestId('skeleton-line');
    // Eyebrow, 2 title, 2 subtitle, divider, 3 card blocks x 3 lines = 15
    expect(lines.length).toBeGreaterThanOrEqual(6);
    lines.forEach((line) => {
      expect(line).toHaveClass('skeleton-line');
    });
  });

  it('has correct accessibility attributes', () => {
    render(<Loading />);
    const container = screen.getByRole('status');
    expect(container).toBeInTheDocument();
    expect(container).toHaveAttribute('aria-live', 'polite');
    expect(container).toHaveAttribute('aria-busy', 'true');
  });

  it('hides decorative skeleton groups from assistive technology', () => {
    render(<Loading />);
    const hidden = document.querySelectorAll('[aria-hidden="true"]');
    expect(hidden.length).toBeGreaterThan(0);
  });

  it('has sr-only label from i18n', () => {
    render(<Loading />);
    // The sr-only span should contain the loading label
    const label = screen.getByText('Loading');
    expect(label).toBeInTheDocument();
    // It should be visually hidden via sr-only class
    expect(label.closest('.sr-only')).toBeInTheDocument();
  });
});
