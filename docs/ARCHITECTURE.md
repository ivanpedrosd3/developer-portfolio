# Architecture

Source data in src/content.js defines EN and PT-BR copy, public links and technologies. React components in src/render.jsx compose semantics and original CSS illustrations. Vite bundles the renderer for Node; scripts/build.js emits the two HTML pages, local CSS, robots.txt, sitemap and notices to dist. No React client runtime, hydration or external requests are needed to read either locale. CSS and theme script URLs carry content hashes to prevent inconsistent cached versions after a deployment. A small self-hosted theme.js enhances the page with a keyboard-accessible theme switch and local preference storage; without JavaScript, the CSS follows the operating system theme.

The project lives at a Pages project base path rather than at the account root, so other account sites are unaffected. Canonical and alternate locale metadata are generated at build time. Changes to professional content should be verified against the author's public source and actual demo evidence.

GitHub Actions only deploys a validated artifact from the main branch with scoped Pages permissions. Pull requests execute verification but do not deploy.
