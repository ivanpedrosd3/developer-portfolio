# Ivan Pedro — Developer Portfolio

A bilingual, static portfolio for a Full Stack Developer and IT Coordinator. It presents original public demonstrations, technical services and public contact channels.

- English: https://ivanpedrosd3.github.io/developer-portfolio/
- Português: https://ivanpedrosd3.github.io/developer-portfolio/pt/

The project covers use-case based software development, API integrations, automation, web/mobile development and infrastructure. Project illustrations are original conceptual diagrams, not live application screenshots. Descriptions distinguish fully simulated integrations from real deployments.

## Technical design

React renders both locales into static HTML at build time. Vite bundles the build-time renderer; the published pages ship only a small, self-hosted theme switch script. Native links support language switching, navigation and direct contact by email, WhatsApp, LinkedIn and GitHub; the site does not collect messages. CSS uses responsive layouts and system fonts, with a light/dark theme that follows the system preference until manually changed. The selection is stored locally on the device. No tracking, third-party scripts, database, forms or cookies.

## Local development

Node.js 26.5.0 is the tested baseline.

```sh
npm ci --ignore-scripts
npm run build
npm run preview
```

Open http://127.0.0.1:3003/developer-portfolio/ or its /pt/ locale.

```sh
npm audit --audit-level=low
npm run lint
npm run build
npm test
```

The Playwright/Axe suite runs in isolated GitHub Actions before the site deploys. It checks both languages, navigation, keyboard skip link, responsive widths, text resizing and spacing, and accessibility rules. Do not attach to a shared local browser without its owner-coordinated lock.

## Deployment

GitHub Actions builds the site, validates it and uploads only the static build output to GitHub Pages. The deployment job requires the verification job to succeed and runs only on main. No paid hosting, domain or services.

## Accessibility and limitations

The automated tests target selected WCAG 2.2 A/AA criteria; they do not establish complete conformance. Human screen-reader and keyboard evaluation remains a separate activity. No employer code, real client records or real transactions are included. The site links to public repositories and LinkedIn; it does not host live backend demos.

## License

Source code is MIT licensed; see [LICENSE](LICENSE). The author's name and professional profile content are not a grant to impersonate the author. Third-party code remains subject to its own licenses; React-family notices are included in public/licenses.
