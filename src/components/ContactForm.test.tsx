import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, beforeEach, vi } from 'vitest';
import ContactForm from './ContactForm';
import type { Mock } from 'vitest';

describe('ContactForm', () => {
  beforeEach(() => {
    vi.resetAllMocks();
    global.fetch = vi.fn();
  });

  it('renders all form fields', () => {
    render(<ContactForm />);
    expect(screen.getByPlaceholderText('Full name')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Email')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Phone (optional)')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Budget (optional)')).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Tell us about your project')).toBeInTheDocument();
    expect(screen.getByRole('checkbox')).toBeInTheDocument();
    expect(screen.getByText('I accept the privacy policy and agree to be contacted.')).toBeInTheDocument();
  });

  it('renders submit button', () => {
    render(<ContactForm />);
    expect(screen.getByRole('button', { name: 'Send request' })).toBeInTheDocument();
  });

  it('renders honeypot field as hidden', () => {
    render(<ContactForm />);
    const honeypot = document.querySelector('input[name="honeypot"]');
    expect(honeypot).toBeInTheDocument();
    expect(honeypot).toHaveAttribute('tabIndex', '-1');
    expect(honeypot).toHaveAttribute('aria-hidden', 'true');
  });

  it('disables submit button while sending', async () => {
    render(<ContactForm />);
    (global.fetch as Mock).mockResolvedValueOnce({ ok: true });

    fireEvent.change(screen.getByPlaceholderText('Full name'), { target: { value: 'John Doe' } });
    fireEvent.change(screen.getByPlaceholderText('Email'), { target: { value: 'john@example.com' } });
    fireEvent.change(screen.getByPlaceholderText('Tell us about your project'), { target: { value: 'Hello world' } });
    fireEvent.click(screen.getByRole('checkbox'));

    fireEvent.click(screen.getByRole('button', { name: 'Send request' }));

    await waitFor(() => {
      expect(screen.getByRole('button', { name: 'Sending…' })).toBeDisabled();
    });
  });

  it('shows error message on failed submission', async () => {
    render(<ContactForm />);
    (global.fetch as Mock).mockResolvedValueOnce({ ok: false });

    fireEvent.change(screen.getByPlaceholderText('Full name'), { target: { value: 'John Doe' } });
    fireEvent.change(screen.getByPlaceholderText('Email'), { target: { value: 'john@example.com' } });
    fireEvent.change(screen.getByPlaceholderText('Tell us about your project'), { target: { value: 'Hello world' } });
    fireEvent.click(screen.getByRole('checkbox'));

    fireEvent.click(screen.getByRole('button', { name: 'Send request' }));

    await waitFor(() => {
      expect(screen.getByText('Something went wrong. Please check the data and try again.')).toBeInTheDocument();
    }, { timeout: 2000 });
  });

  it('shows error message on network error', async () => {
    render(<ContactForm />);
    (global.fetch as Mock).mockRejectedValueOnce(new Error('Network error'));

    fireEvent.change(screen.getByPlaceholderText('Full name'), { target: { value: 'John Doe' } });
    fireEvent.change(screen.getByPlaceholderText('Email'), { target: { value: 'john@example.com' } });
    fireEvent.change(screen.getByPlaceholderText('Tell us about your project'), { target: { value: 'Hello world' } });
    fireEvent.click(screen.getByRole('checkbox'));

    fireEvent.click(screen.getByRole('button', { name: 'Send request' }));

    await waitFor(() => {
      expect(screen.getByText('Something went wrong. Please check the data and try again.')).toBeInTheDocument();
    }, { timeout: 2000 });
  });

  it('snapshot test', () => {
    render(<ContactForm />);
    // Verify form structure is rendered
    expect(screen.getByRole('button', { name: 'Send request' })).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Full name')).toBeInTheDocument();
  });
});