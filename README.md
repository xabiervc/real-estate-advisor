# Real Estate Advisor

Premium real-estate buyer representation for international clients in Madrid.

Production domain: https://madridrealestateadvisor.com

Primary markets: United States, Mexico, Colombia, Switzerland, Netherlands.

## Stack

- Next.js 15 (App Router, TypeScript)
- Tailwind CSS
- next-intl (ES / EN / RU)
- Zod validation
- Honeypot + rate-limit contact form
- Security headers (CSP-ready)
- GitHub Actions CI

## Getting started

```bash
npm install
cp .env.example .env.local
npm run dev
```

## Structure

- `src/app/[locale]` — localized routes
- `src/messages` — ES / EN / RU copy
- `src/components` — UI components
- `src/lib` — validation, security helpers

## Security

- Strict security headers
- No secrets in the repo
- Server-side form validation
- Honeypot anti-spam
- Ready for Turnstile / reCAPTCHA integration
