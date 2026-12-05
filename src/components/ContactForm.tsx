'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';

type Status = 'idle' | 'sending' | 'ok' | 'error';

export default function ContactForm() {
  const t = useTranslations('contact.form');
  const [status, setStatus] = useState<Status>('idle');

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('sending');
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      setStatus(res.ok ? 'ok' : 'error');
      if (res.ok) e.currentTarget.reset();
    } catch {
      setStatus('error');
    }
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4" noValidate>
      <input name="name" required minLength={2} maxLength={120} placeholder={t('name')} className="input" autoComplete="name" />
      <input name="email" type="email" required maxLength={200} placeholder={t('email')} className="input" autoComplete="email" />
      <input name="phone" maxLength={40} placeholder={t('phone')} className="input" autoComplete="tel" />
      <input name="budget" maxLength={40} placeholder={t('budget')} className="input" />
      <textarea name="message" required minLength={10} maxLength={2000} rows={5} placeholder={t('message')} className="input" />
      <input name="honeypot" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" data-testid="honeypot" />
      <label className="flex items-start gap-3 text-sm text-neutral-400">
        <input type="checkbox" name="consent" required className="mt-1" />
        <span>{t('consent')}</span>
      </label>
      <button type="submit" disabled={status === 'sending'} className="btn-gold disabled:opacity-60">
        {status === 'sending' ? t('sending') : t('send')}
      </button>
      {status === 'ok' && <p role="status" className="text-emerald-400">{t('ok')}</p>}
      {status === 'error' && <p role="alert" className="text-red-400">{t('error')}</p>}
    </form>
  );
}
