# Vulnerability Classification Report

**Date**: 2026-12-05
**Scope**: `npm audit --omit=dev` on `real-estate-advisor`
**Total**: 3 vulnerabilities (1 moderate, 2 high)

---

## Summary Table

| # | Package | Severity | Direct? | Classification | Fix Version | Breaking? |
|---|---------|----------|---------|----------------|-------------|-----------|
| 1 | postcss | High | No (transitive via next) | **Production** | next@16.5.0 | Yes (major) |
| 2 | next | Moderate | Yes | **Production** | next@16.5.0 | Yes (major) |
| 3 | zod | High | Yes | **Production** | zod@4.6.7 | Yes (major) |

---

## Detailed Analysis

### 1. postcss ≤8.5.22 — **Production**

**Location**: `node_modules/next/node_modules/postcss` (transitive dependency of next@15.5.29)

**CVEs**:
- **GHSA-qx2v-qp2m-jg93** (moderate, CVSS 6.1): XSS via unescaped `</style>` in CSS stringify output
- **GHSA-6g55-p6wh-862q** (high, CVSS 7.5): Arbitrary file read & information disclosure via attacker-controlled `sourceMappingURL` in CSS comments
- **GHSA-fxqj-rqcc-2cmp** (moderate): Incomplete fix of GHSA-6g55-p6wh-862q — reads arbitrary `.map` files when `from` is unset
- **GHSA-r28c-9q8g-f849** (high, CVSS 7.5): Path traversal in previous source map auto-loading leads to arbitrary `.map` file disclosure

**Impact**: PostCSS runs at **build time** to process CSS. The vulnerabilities affect source map handling and CSS stringification. While the exploit vectors primarily target build-time tooling (malicious source maps in dependencies), the arbitrary file read (GHSA-6g55-p6wh-862q, GHSA-r28c-9q8g-f849) could leak filesystem contents during CI/build if a compromised dependency is introduced.

**Classification rationale**: Production. Next.js bundles PostCSS for CSS processing during `next build`. Any vulnerability in the build pipeline that could leak secrets or inject code into compiled assets is a production concern.

**Fix**: Upgrade to `next@16.5.0` (which bundles `postcss@8.5.23+`). This is a **major version upgrade** with breaking changes (React 19, Turbopack, new APIs).

---

### 2. next@15.5.29 — **Production**

**Location**: `node_modules/next` (direct dependency)

**Vulnerability**: Listed as "moderate" via transitive `postcss` dependency. The advisory indicates Next.js versions 9.3.4-canary.0 through 16.3.0-preview.10 are affected because they bundle vulnerable PostCSS versions.

**Impact**: Same as postcss above — the framework itself is the vector.

**Classification rationale**: Production. Next.js is the application framework; all runtime and build-time behavior flows through it.

**Fix**: Upgrade to `next@16.5.0`. **Major version upgrade** with breaking changes:
- React 19 requirement
- Turbopack stabilization
- App Router changes
- Middleware API changes
- Image optimization changes

---

### 3. zod <4.6.6 — **Production**

**Location**: `node_modules/zod` (direct dependency, ^3.24.x installed)

**CVE**: **GHSA-mrhx-c7xc-m3w5** (high, CVSS 7.5, CWE-770)
> "Zod can exhaust memory while validating oversized constrained collections"

**Impact**: A malicious payload with deeply nested or extremely large arrays/sets/maps passed to a Zod schema with `.max()` constraints can cause unbounded memory allocation during validation, leading to DoS (denial of service) on the validating process.

**Exploit scenario**: An attacker sends a crafted JSON payload to an API endpoint using Zod validation (e.g., contact form, webhook). The server validates with Zod, memory spikes, process OOM-killed or becomes unresponsive.

**Classification rationale**: Production. Zod is used for **server-side validation** in API routes (`/api/contact`, etc.). Direct exposure to untrusted input.

**Fix**: Upgrade to `zod@4.6.7`. **Major version upgrade** with breaking changes:
- New schema API (`z.object` → `z.strictObject`, etc.)
- Error message changes
- `.parse()` vs `.safeParse()` behavior changes
- Custom error map API changes

---

## Proposed Solution

Per project constraints: **Do not run `npm audit fix --force` nor upgrade major dependencies without a separate PR.**

### Recommended Approach

1. **Create separate branch/PR**: `fix/deps-postcss-next-zod`
2. **Test matrix** for each upgrade:
   - `next@16.5.0` + React 19: full test suite (Vitest + Playwright + axe + visual), build, typecheck, i18n parity
   - `zod@4.6.7`: API route validation tests, form submission tests
3. **Staged rollout**: Upgrade zod first (lower surface area), then next+postcss together
4. **Documentation**: Update `package.json`, `CHANGELOG.md`, migration notes in `docs/DEPENDENCY_UPGRADES.md`

### Risk Assessment

| Upgrade | Risk | Effort | Priority |
|---------|------|--------|----------|
| zod 3→4 | Medium (validation logic changes) | 1-2 days | High (direct DoS vector) |
| next 15→16 | High (framework internals, React 19) | 3-5 days | High (transitive postcss fix) |

### Interim Mitigations (if upgrades delayed)

- **zod**: Add request body size limits in Next.js config (`experimental: { serverActions: { bodySizeLimit: '1mb' } }`), implement rate limiting on API routes
- **postcss/next**: Ensure `npm ci` uses lockfile; audit CI dependencies; avoid untrusted source maps in dependencies

---

## Decision Log

| Date | Decision | Author |
|------|----------|--------|
| 2026-12-05 | Classified all 3 as Production; deferred major upgrades to dedicated PR per project constraints | Claude Fable 5.2 |

---

*Generated as part of FASE 0 (Saneamiento) — item (c). Per brief: "clasifica las 3 vulnerabilidades como producción o desarrollo y propone una solución en un documento separado".*