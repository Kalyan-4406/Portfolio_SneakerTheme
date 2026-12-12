# Kalyan Challa — Code. Court. Culture.

An original sneaker-inspired portfolio built with React, TypeScript, and Vite. Red, black, ivory paper, editorial typography, layered 3D artwork, and a little personality.

**Local development only. This repository has no deployment workflow and has not been deployed to Vercel or GitHub Pages.**

## Run

Use Node.js 22.12 or newer and npm.

```sh
npm ci
npm run dev
```

Open **http://127.0.0.1:5173**. The app needs no API keys, database, accounts, or environment variables. Fonts and artwork are bundled locally.

```sh
npm run lint
npm run build
npm run preview
```

The production output is `dist/`. Preview runs at http://127.0.0.1:4317. Stop the preview before running the browser tests, which start their own preview on this dedicated port and refuse to reuse an existing server.

## What’s inside

- Three hero modes: Developer, Sneakerhead, and Off duty, each with its own introduction and navigation destinations.
- Original transparent 3D sneaker and avatar artwork, pointer-responsive perspective, depth layers, and subtle motion.
- An interactive avatar guide with eight introductions: Meet me, The developer, Style, Stories, Court, Cinema, Comfort food, and Good company.
- Optional browser text-to-speech with stop controls, cancellation on mode changes/close, and a text fallback. This is a curated introduction guide; it does not use a chatbot or external model API.
- Featured **Fashionate**, accurately labeled as an ongoing local-first MVP, plus detailed project dialogs for VaakMitra, ImmunoGraph, Living Documentation, and Smart Trolley.
- Resume-based biography, education, complete skill groups, and a downloadable PDF.
- Personal interests: romantic novels including *U n Me… It’s Complicated* and *Until Love Sets Us Apart*; badminton; volleyball; Telugu cinema in theatres; ragi sangati with naatu kodi; ice cream; sneakers; fashion; and time with friends.
- Email, copy-to-clipboard, verified GitHub and LinkedIn destinations.
- Responsive layouts, semantic landmarks, native modal focus management, keyboard controls, and reduced-motion support.

Fashionate details distinguish implemented MVP functionality, the fictional demo catalog, and optional AI/live-shopping integrations. Other project dialogs link to email for discussion rather than fabricating repository or live-demo URLs.

## Browser checks

```sh
# Install the test browser once on Linux/macOS.
npx playwright install chromium
npm run build
npm test
```

On Windows, tests use installed Google Chrome. On Linux/macOS and in CI, they use Playwright Chromium. Twenty browser scenarios run across desktop (1536×1024) and mobile (390×844): content and asset loading, console/network health, mode switching and clipping, all avatar introductions, modal focus/keyboard behavior, simulated speech lifecycle and unsupported-speech fallback, every project, all personal topics, PDF download, clipboard and contact destinations, automated axe accessibility checks, and reduced motion.

Speech tests stub the speech engine to verify the requested text and lifecycle; actual voice availability, pronunciation, and audible playback depend on the browser and operating system. Clipboard requires a secure context or localhost. No external provider requests are needed by the app.

The GitHub Actions workflow only installs, lints, builds, and tests. It does not publish the website. Test artifacts are written to the operating system's temporary directory.

## Edit content

| File | Purpose |
| --- | --- |
| `src/data/portfolio.ts` | Identity, links, hero modes, avatar stories, project details, skills |
| `src/components/` | Header, hero, projects, biography, hobbies, avatar guide, contact, shared controls |
| `src/styles.css` | Design tokens, typography, layout, motion, responsive rules |
| `public/images/` | Optimized original WebP artwork |
| `public/Kalyan-Challa-Resume.pdf` | Downloadable resume supplied by the owner |
| `tests/portfolio.spec.ts` | Browser interaction and accessibility coverage |
| `docs/design.md` | Design direction, content sources, art briefs, implementation decisions |

The avatar is a stylized illustrative character, not a claimed photographic likeness. Fashionate artwork is a conceptual project cover, not an application screenshot. Sneakers use original unbranded paneling.

The supplied reference portfolio informed the idea of exploring work and personality. This implementation has its own composition, typography, artwork, copy, and interactions; no reference-site source code or assets were copied.
