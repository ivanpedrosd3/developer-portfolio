# Verification and quality gates

Date: 2026-12-17.

Scope: source and generated static website, English and Portuguese. Only a small self-hosted theme preference script; no backend. Public project URLs are explicitly whitelisted, no demo credentials are shipped, and project artwork is conceptual. No external fonts or analytics.

Local results: locked npm dependency installation passed, dependency audit returned zero vulnerabilities, Vite SSR build generated both HTML documents, ESLint and four Node test cases passed. Preview served both locale routes, CSS and sitemap with HTTP 200.

Pending at initial release: isolated Chromium checks, Axe, reflow at 320/390/768/1160/1440, text spacing and resize, keyboard skip link, language navigation and visual evidence. Deployment is gated on CI. Manual VoiceOver review remains unverified; no WCAG conformance claim.

## Acceptance

1. EN and PT-BR content parity, real public project links and no invented customer testimonials.
2. Static pages accessible with JavaScript disabled and no network dependencies beyond self-hosted CSS.
3. No horizontal page overflow at specified widths and 200% root text size.
4. Both pages and color modes pass automated Axe checks with zero violations and unresolved incomplete checks.
5. Language links, project links, skip link and anchors function.
6. Public repo, MIT, Pages deploy and live HTTP smoke test.
