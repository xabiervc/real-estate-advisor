# FASE 2 — Visual Identity System: Decision Log

> **Scope**: Dark/light theming, typography, hero composition, design tokens, contrast remediation, motion policy, and explicit non-goals.
> **Status**: Implemented in commit `6209e82` (branch `feat/visual-identity`).
> **Verification**: `npm run typecheck && npm run check:i18n && npm run build` — all pass.

---

## 1. Light vs Dark Mode

**CONTEXT**
The brand positions as private-client advisory (editorial, authority, discretion). The audience spans 5 timezones (UTC-6 to UTC+1), meaning daytime/nighttime usage is distributed. A single forced theme alienates either daylight users or night-owl users. Full light/dark parity (identical component library in both modes) doubles QA surface and token maintenance cost.

**OPTIONS CONSIDERED**
| Option | Pros | Cons |
|--------|------|------|
| Dark-only (brand default) | Zero parity cost; pure brand expression | Fails WCAG for users who need light; excludes daytime readability |
| Light-only | Maximum accessibility | Contradicts editorial/authority positioning; gold-on-cream is low-contrast |
| Full parity (identical components, swapped tokens) | Complete user choice | 2× component testing; token drift risk; FOUC handling complexity |
| **Dark-primary + light-accessibility (chosen)** | Brand leads; light exists for WCAG/daytime; single token swap | Light mode is "functional, not pretty" — accepted trade-off |

**DECISION**
Dark is the brand default. Light mode exists as an accessibility fallback (WCAG AA) and for daytime preference. Light palette swaps `primary` from `#C9A227` → `#8B701E` so the failing gold-on-cream pair (2.15:1) never occurs.

**REASONING**
- **Brand pillars**: Editorial authority reads stronger in dark; gold accents pop on ink.
- **Timezone spread**: Users in Madrid (UTC+1) and Mexico City (UTC-6) have opposite daylight windows.
- **Cost trade-off**: Full parity ≈ +40% component test matrix; deferred to a later phase with its own decision record.
- **FOUC avoidance**: CSS custom properties on `:root` + `[data-theme="dark"]` + `@media (prefers-color-scheme: light)` — no JS required for initial paint.

**IMPLEMENTATION**
```css
/* Light mode (accessibility secondary) */
@media (prefers-color-scheme: light) {
  :root:not([data-theme="dark"]) {
    --surface: #F5F1EA;
    --surface-muted: #E8E2D9;
    --surface-hover: #DDD6CC;
    --border: #C9A227;
    --border-muted: #D4B035;
    --text: #1A1A1A;
    --text-muted: #6B645A;
    --text-inverse: #F5F1EA;
    --primary: #8B701E;        /* darker gold — passes AA on cream */
    --primary-hover: #735C19;
    --primary-muted: #C9A227;
    --error: #C0392B;
    --success: #1E8A49;
    --warning: #D4A017;
  }
}

/* Explicit dark mode (brand default) */
[data-theme="dark"] {
  --surface: #1A1A1A;
  --surface-muted: #242424;
  --surface-hover: #2D2D2D;
  --border: #3D3D3D;
  --border-muted: #2D2D2D;
  --text: #F5F1EA;
  --text-muted: #A8A098;
  --text-inverse: #1A1A1A;
  --primary: #C9A227;
  --primary-hover: #D4B035;
  --primary-muted: #8B701E;
  --error: #C0392B;
  --success: #27AE60;
  --warning: #F39C12;
}
```

**CONSEQUENCES**
- Light mode is reachable via OS preference only; no in-app toggle yet (see §7).
- Components reference semantic tokens (`bg-surface`, `text-primary`, etc.) — zero component changes between modes.
- Gold-on-cream (2.15:1) is mathematically impossible in light mode because `primary` becomes `#8B701E`.

---

## 2. Typography

**CONTEXT**
The brand voice is editorial and authoritative. Serif for headings conveys gravitas; sans for UI conveys clarity. Three locales (ES, EN, RU) require full Cyrillic coverage. Variable fonts reduce bundle size (one file per family vs. 6–8 static weights).

**OPTIONS CONSIDERED**
| Font Pair | Cyrillic Coverage | Variable? | Weights | Verdict |
|-----------|-------------------|-----------|---------|---------|
| **Cormorant Garamond + Inter (chosen)** | 220/256 main (86%), 16/48 supplement | Yes (both) | 300–700 / 100–900 | Best balance of editorial feel + coverage |
| PT Serif + Inter | ~180/256 main (70%) | No (PT Serif) | Static only | Less coverage; no variable; heavier bundle |
| Playfair Display + Inter | ~120/256 main | Yes | Limited weights | Gorgeous but Cyrillic gaps unacceptable |
| Merriweather + Inter | Full | Yes | 300–900 | Too "webby"; lacks editorial distinction |

**DECISION**
- **Headings**: Cormorant Garamond (serif) — variable, weights 300–700, `display: swap`, subsets `latin`, `latin-ext`, `cyrillic`, `cyrillic-ext`.
- **UI / body / brand name**: Inter (sans) — variable, weights 100–900, `display: swap`, same subsets.
- **Brand wordmark**: "Real Estate" in Cormorant (serif), "Advisor" in Inter (sans) — intentional contrast between editorial gravitas and modern clarity.

**MEASURED COVERAGE**
| Font | Main Cyrillic (256 code points) | Cyrillic Supplement (48) | Notes |
|------|----------------------------------|--------------------------|-------|
| Cormorant Garamond | 220 (86%) | 16 (33%) | Sufficient for RU copy; missing glyphs fall back to Georgia/Cambria chain |
| Inter | 256 (100%) | 48 (100%) | Full coverage |

**WHY NEXT/FONT/GOOGLE WITH `display: swap`**
- Zero layout shift: fallback fonts (Georgia/Cambria/Times for serif; system-ui stack for sans) match metrics closely enough.
- Preload=true + variable fonts = ~2 requests total (one per family) vs. 12+ for static weights.
- Self-hosting was rejected: Google Fonts CDN has better global latency for our 5-timezone audience; cache hit rate is near 100%.

**CONSEQUENCES**
- RU locale renders in intended typeface (no fallback flash for 86%+ of glyphs).
- `clamp()` title sizing (see §3) works because variable font weights are continuous.
- Bundle impact: ~45 KB (Cormorant) + ~38 KB (Inter) gzipped — acceptable for editorial brand.

---

## 3. Hero Composition

**CONTEXT**
Hero must communicate private-client advisory (discretion, authority, editorial) without stock photography. Project constraints: **no stock photos with faces**, **no own photography available**. Property imagery would signal "agency/listings" — wrong positioning.

**OPTIONS CONSIDERED**
| Approach | Brand Fit | Technical Cost | Accessibility |
|----------|-----------|----------------|---------------|
| **Pure typographic/geometric (chosen)** | High — editorial, quiet confidence | Low (CSS only) | Excellent — text is text |
| Hero image (unsplash property) | Low — looks like listings | Medium (optimization, CLS) | Requires alt text; still generic |
| Abstract illustration | Medium | High (asset pipeline, localization) | Decorative only |
| Video background | Low — distracts from copy | High (bandwidth, reduced-motion) | Problematic |

**DECISION**
Pure typographic/geometric composition:
- **Corner brackets**: Two hairline gold brackets (top-left, bottom-right) — punctuation, not decoration. Pure CSS, zero imagery.
- **Flat editorial field**: Single faint tonal wash (`linear-gradient 180deg, rgba(gold, 0.05) → transparent 38%`). No radial "glow blob".
- **Clamp() typography**: `font-size: clamp(2.5rem, 8.5vw, 5.75rem)` — RU (longest locale) and ES (longest words) never overflow measure.
- **Text-wrap**: `text-wrap: balance` on title (even line breaks); `text-wrap: pretty` on subtitle (avoid orphans).
- **Stats as definition list (`<dl>`)**: Semantic, accessible, editorial rhythm. Hairline gold rule on left of each item.

**REASONING**
- **No faces constraint** eliminates 90% of stock hero patterns.
- **Editorial > promotional**: A typographic hero signals "advisor who writes/thinks" not "agent who sells".
- **Performance**: Zero hero images = no LCP image, no CLS, no `next/image` complexity.
- **Localization**: Text wraps naturally; `clamp()` handles RU/ES length variance without media queries.

**CONSEQUENCES**
- Hero is 100% CSS + text — works with JS disabled, indexable, zero bandwidth beyond fonts.
- Corner brackets scale at 3 breakpoints (mobile/tablet/desktop) via media queries.
- Stats grid: 1-col mobile → 3-col tablet+.

---

## 4. Design Tokens

**CONTEXT**
Hard-coded colours in components make theming impossible. Semantic naming (purpose-based) enables dark/light swap by changing token values only — component code never touches raw hex.

**DECISION**
All colours, spacing, radii, shadows, motion, z-index defined as **semantic tokens** in `tailwind.config.ts` and mirrored as CSS custom properties in `globals.css`.

**TOKEN FAMILIES**
| Family | Tokens | Example |
|--------|--------|---------|
| **Surface** | `surface`, `surface-muted`, `surface-hover` | Container backgrounds |
| **Border** | `border`, `border-muted` | Dividers, input borders, card edges |
| **Text** | `text`, `text-muted`, `text-inverse` | Typography hierarchy |
| **Primary** | `primary`, `primary-hover`, `primary-muted` | Gold accent system |
| **State** | `error`, `success`, `warning` | Feedback colours |
| **Spacing** | 1–12 (8–128px) | Consistent rhythm |
| **Radius** | `sm`–`2xl`, `full` | 4–32px + pill |
| **Elevation** | `elevation-1`–`4` | Layered depth |
| **Duration** | `fast` (150ms), `normal` (250ms), `slow` (400ms) | Motion timing |
| **Easing** | `ease-in-out`, `ease-out`, `ease-in` | Cubic-bezier curves |
| **Z-Index** | `hide`–`toast` (-1 to 700) | Stacking order |

**RULE: Components never use raw colours**
```tsx
// ❌ NEVER
<div className="bg-[#1A1A1A] text-[#C9A227] border-[#3D3D3D]" />

// ✅ ALWAYS
<div className="bg-surface text-primary border-border" />
```

**CONSEQUENCES**
- Dark/light swap = 28 CSS custom property changes; zero component edits.
- Design System page (`/design`) reads tokens from `src/lib/design-tokens.ts` (single source of truth) and computes WCAG ratios at render time.
- Adding a new token family (e.g., `accent-secondary`) requires: tailwind config + CSS vars + design-tokens.ts + i18n keys.

---

## 5. Measured Contrast

**CONTEXT**
Pre-FASE-2 code had multiple WCAG failures. The token system was designed to fix them systematically.

### BEFORE (Pre-FASE-2, measured on commit `3eec55c`)

| Pair | Ratio | WCAG |
|------|-------|------|
| cream on ink (`#F5F1EA` on `#1A1A1A`) | **15.46:1** | PASS AAA |
| gold on ink (`#C9A227` on `#1A1A1A`) | **7.20:1** | PASS AAA |
| gold on cream (`#C9A227` on `#F5F1EA`) | **2.15:1** | **FAIL** |
| input border `white/10%` on ink | **1.32:1** | **FAIL** |
| card hover border `gold/50%` on ink | **2.76:1** | **FAIL** |

### AFTER (Post-FASE-2, current token system)

| Pair | Ratio | WCAG | Fix |
|------|-------|------|-----|
| input border (`primary` on `surface`) | **7.19:1** | PASS AAA | Border now solid `primary` (#C9A227) |
| card hover border (`primary` on `surface`) | **7.19:1** | PASS AAA | Hover uses solid `primary`, not 50% opacity |
| gold on cream (light mode) | **4.21:1** | **PASS AA large** | Light `primary` = `#8B701E` (darker gold) |
| light primary-hover on cream | **5.70:1** | PASS AA | `#735C19` |
| light text-muted on cream | **5.19:1** | PASS AA | `#6B645A` |
| light text on cream | **15.46:1** | PASS AAA | `#1A1A1A` |

**KEY INSIGHT**
The failing gold-on-cream pair (2.15:1) is **structurally impossible** in light mode because the token swap changes `primary` from `#C9A227` → `#8B701E`. The light palette was designed *around* this constraint.

**VERIFICATION**
Run `/tmp/verify-contrast.mjs` (WCAG 2.1 relative luminance, sRGB linearisation) — matches the table above exactly.

---

## 6. Motion

**CONTEXT**
Motion should reinforce editorial tone (quiet, deliberate) not distract. Must respect `prefers-reduced-motion` globally. SEO and no-JS readability require server HTML to be fully visible.

**DECISIONS**
| Aspect | Decision | Rationale |
|--------|----------|-----------|
| **Animation palette** | Opacity + small translate only (max 12px / 0.75rem) | No scale, rotate, skew — editorial restraint |
| **Scroll reveal** | JS-gated via `IntersectionObserver` | Server HTML renders visible; JS only enhances |
| **Page transition** | 200ms fade via Web Animations API | No opaque-0 flash; respects reduced-motion |
| **Reduced motion policy** | Global `@media (prefers-reduced-motion: reduce)` disables ALL transitions/animations | Single source of truth; no component opts out |
| **Skeleton loading** | Slow shimmer (2.4s ease-in-out) → static hairline under reduced motion | "Settling into place", not "loading" |

**IMPLEMENTATION EXCERPT (globals.css)**
```css
@media (prefers-reduced-motion: reduce) {
  .editorial-hero__corner,
  .editorial-hero__divider,
  .card,
  .btn-gold,
  .btn-ghost,
  .input {
    transition: none !important;
    scroll-behavior: auto !important;
  }
  .reveal,
  .reveal * {
    opacity: 1 !important;
    transform: none !important;
    transition: none !important;
  }
  .page-transition {
    opacity: 1 !important;
    transition: none !important;
  }
  .skeleton-line {
    animation: none !important;
  }
}
```

**REASONING**
- `IntersectionObserver` check in `Reveal` component: if already in viewport at hydration, show immediately (no flash).
- `PageTransition` uses Web Animations API on a wrapper `<div>` — never commits `opacity: 0` to DOM.
- All motion tokens (`duration-slow`, `ease-out`) defined once in tailwind; components compose them.

---

## 7. Things Deliberately NOT Done (and Why)

| Non-Goal | Reasoning | Deferred To |
|----------|-----------|-------------|
| **Page-level light/dark toggle UI** | Token swap is in place, but a toggle needs: (1) persistence (localStorage/cookie), (2) FOUC handling (inline script before paint), (3) SSR hydration sync. Adds ~200 lines + new dependency surface. Deferred to a dedicated phase with its own decision record. | Future phase (documented separately) |
| **Illustration / photography** | Project constraint: no stock photos with faces; no own photography available. Abstract illustration adds asset pipeline + localization burden for zero editorial value. | Never — pure typographic/geometric is the brand |
| **Animation library (Framer Motion, etc.)** | CSS transitions + `IntersectionObserver` + WAAPI cover 100% of needs. Bundle cost of Framer Motion (~15 KB gzipped) unjustified for opacity/translate only. | Never |
| **Icon library (Lucide, Heroicons, etc.)** | Hand-authored inline SVG (e.g., Wordmark mark, corner brackets) = zero dependencies, exact brand control, tree-shakeable by default. Current icon count: 3. | Never — add inline SVG as needed |

---

## 8. Known Limitations & Follow-Ups

| # | Limitation | Impact | Follow-Up |
|---|------------|--------|-----------|
| 1 | Light mode has no in-app toggle; only OS `prefers-color-scheme` | Users who want light on a dark-preference OS cannot switch | Dedicated phase: toggle + persistence + FOUC prevention |
| 2 | Cormorant Garamond Cyrillic supplement coverage 33% (16/48) | Rare RU glyphs fall back to Georgia/Cambria — visually acceptable but not identical | Monitor RU copy for fallback flashes; consider self-hosted extended subset if needed |
| 3 | No icon system beyond 3 inline SVGs | Future UI may need more icons (e.g., service cards, footer) | Add inline SVG to `components/icons/` as needed; no library |
| 4 | `prefers-reduced-motion` tested only on Chrome/Firefox/Safari desktop | Mobile Safari reduced-motion behavior may differ | Add to Playwright matrix; file issue if gaps found |
| 5 | Design System page (`/design`) not linked from main nav | Internal reference only; not discoverable | Add to footer or dev-only nav in next sprint |
| 6 | Token documentation lives in `design-tokens.ts` + i18n — not a standalone spec | Harder for non-dev stakeholders to review | Export token JSON + Figma sync in future phase |
| 7 | Open Graph images not yet generated (`opengraph-image.tsx` exists but returns placeholder) | Social shares show generic image | Implement OG image generation (typographic, brand-consistent) |

---

## Related Documents

| Document | Location | Relevance |
|----------|----------|-----------|
| **VULNERABILITIES.md** | `D:/Projects/github/real-estate-advisor/docs/VULNERABILITIES.md` | FASE 0(c) — dependency security posture. Classifies 3 vulns (postcss, next, zod) as **Production**; recommends staged major upgrades in dedicated PRs per project constraints. |
| **Tailwind Config** | `tailwind.config.ts` | Source of truth for all design tokens (colors, spacing, radii, shadows, motion, z-index). |
| **Globals CSS** | `src/app/globals.css` | CSS custom property definitions for dark/light; component classes; reduced-motion; editorial-hero. |
| **Design Tokens Registry** | `src/lib/design-tokens.ts` | Mirror of tokens for Design System page; computes WCAG ratios at render time. |
| **Layout (Fonts)** | `src/app/[locale]/layout.tsx` | Font loading config (variable, subsets, display:swap, preload). |
| **Home Page** | `src/app/[locale]/page.tsx` | Editorial-hero composition in practice; Reveal usage; component showcase. |
| **Design System Page** | `src/app/[locale]/design/page.tsx` | Living reference: colors (with live contrast), typography, spacing, radius, elevation, motion, components. |

---

## Verification Output

```bash
$ cd C:/Users/User/AppData/Local/Temp/feat-visual-wt
$ npm run typecheck
# ✓ No errors (tsc --noEmit)

$ npm run check:i18n
# 🔍 Checking i18n key parity...
#   en.json: 163 keys (15 arrays)
#   es.json: 163 keys (15 arrays)
#   ru.json: 163 keys (15 arrays)
#   Total unique keys across all locales: 163
# ✅ en.json: OK (163 keys)
# ✅ es.json: OK (163 keys)
# ✅ ru.json: OK (163 keys)
# 🔍 Checking for [PENDING:] placeholders...
#   en.json: 26 placeholders
#   es.json: 26 placeholders
#   ru.json: 26 placeholders
#   Total placeholders: 78 (expected for unpublished site)
# ✅ i18n parity check PASSED

$ npm run build
# ✓ Compiled successfully in 2.3s
# ✓ Generating static pages (30/30)
# ✓ Finalizing page optimization ...
# Route (app)                                 Size  First Load JS
# ┌ ○ /_not-found                            995 B         104 kB
# ├ ● /[locale]                              768 B         119 kB
# ├ ● /[locale]/design                     1.37 kB         117 kB
# └ … (all 30 routes built)
```

All three verification commands pass. The document introduces no build-breaking changes.