# Kalyan Challa — Code. Court. Culture.

An original sneaker-inspired portfolio built with React, TypeScript, and Vite. Red, black, ivory paper, editorial typography, layered sneaker artwork, and a little personality.

**Live portfolio:** https://kalyan-4406.github.io/Portfolio_SneakerTheme/

The Pages workflow builds, tests, and publishes on manual dispatch. Vercel is not configured.

## Run

Use Node.js 22.12 or newer and npm.

```sh
npm ci
npm run dev
```

Open **http://127.0.0.1:5173/Portfolio_SneakerTheme/**. The app needs no API keys, database, accounts, or environment variables. Fonts and artwork are bundled locally.

```sh
npm run lint
npm run build
npm run preview
```

The production output is `dist/`. Preview runs at http://127.0.0.1:4317/Portfolio_SneakerTheme/. Stop the preview before running the browser tests, which start their own preview on this dedicated port and refuse to reuse an existing server.

## The studio and the worlds

The portfolio uses hash routes, so every page can be linked directly and refreshed on GitHub Pages.

- **Studio:** Overview, Projects, About, Contact, and six full project case studies.
- **The rotation:** University Blue court grids, Chicago speed stripes, Court Purple glow and halftone, dark neon Volt, and monochrome Panda checks. Each colourway changes the full studio palette and sneaker stage; the selected colourway persists locally. Projects, About, and Contact have distinct background treatments.
- **The Storybook:** a closed hardcover titled Kalyan, Unfiltered, seven original personal chapters, 3D page turns, clickable/draggable bottom corners, a synthesized paper-rustle sound with mute, saved reading position, and optional narration. A compact top-left arrow returns to Off the Clock in every world.
- **Alien Signal:** four playful power modes, changing banter, and an original sci-fi soundtrack.
- **The AI Lab:** project selection with overview, pipeline, and evidence views. This is a curated project explorer, not live model inference.
- **The Workbench:** an embedded-system flow diagram and an interactive sample RFID billing state machine. Sample items and prices are fictional; no hardware is connected.
- **Home Plate:** ragi sangati with naatu kodi and an ice-cream scene, with real image and copy changes.
- **The Rotation:** Fashionate, style interests, searchable projects, case studies, and repository links.
- **Courts & Cinema:** badminton, volleyball, friends, and Telugu movies in a theatre.
- **Avatar guide:** eight introductions with opt-in read-aloud, stop controls, keyboard focus management, and a text fallback.
- **Professional content:** resume-based biography, education, complete skill groups, downloadable PDF, email, clipboard, GitHub, and LinkedIn.

### Project repositories

| Project | Source |
| --- | --- |
| Fashionate | https://github.com/Kalyan-4406/Fashionate |
| VaakMitra | https://github.com/Ajey95/VaakMitra |
| ImmunoGraph | https://github.com/Ajey95/immuno-graph |
| Living Documentation | https://github.com/DocPulseAI/documents-generator |
| Smart Trolley | https://github.com/Ajey95/TrolleyMakers |

Links point to verified project sources, including repositories owned by other accounts and the DocPulseAI organization. They do not imply sole ownership or maintenance by the portfolio owner. Fashionate remains an ongoing single-user MVP with a fictional catalog and optional AI/live-shopping integrations.

### Music

**Alien Signal** is an original 118 BPM sci-fi action loop, inspired by the energy of early-2000s action cartoons and the requested Ben 10 mood. It is not the television theme recording or a transcription of its melody. The composition uses browser Web Audio oscillators and synthesized percussion; no audio samples, remote services, keys, downloads, or autoplay are used. Play/pause, volume, and audio state are real. Music is loaded only when requested and stops on pause or page exit.

## Browser checks

```sh
# Install the test browser once on Linux/macOS.
npx playwright install chromium
npm run build
npm test
```

On Windows, tests use installed Google Chrome. On Linux/macOS and in CI, they use Playwright Chromium. Fifty-two browser scenarios run across desktop (1536×1024) and mobile (390×844): all routes and artwork, console/network health, five colourways and persistence, KK branding, route backgrounds, navigation/history, project filters and repository destinations, direct entry and exit for all seven worlds, the hardcover, corner clicks and drags, page animation, real paper-turn audio and mute, closing the book, chapter controls and persistence, avatar focus, narration lifecycle, real Web Audio start/stop and volume, project explorer tabs, billing calculations/checkout/reset, food choices, project search, sports/cinema controls, PDF and clipboard, automated axe accessibility including Volt/Panda studio contrast, reduced motion, and unknown-route recovery.

Speech tests stub the speech engine to verify the requested text and lifecycle; actual voice availability, pronunciation, and audible playback depend on the browser and operating system. Clipboard requires a secure context or localhost. No external provider requests are needed by the app.

The CI workflow installs, lints, builds, and tests on pushes and pull requests. The separate **Deploy to GitHub Pages** workflow runs manually from Actions, validates the same production build, uploads `dist/`, and publishes it to Pages. Enable Pages with the GitHub Actions source before running it. Test artifacts are written to the operating system's temporary directory.

The Vite base is `/Portfolio_SneakerTheme/`. Runtime image and resume URLs are centralized in `src/data/assets.ts` using `import.meta.env.BASE_URL`; the favicon URL uses `%BASE_URL%`. The browser suite verifies the production build at that subdirectory, matching Pages hosting.

## Edit content

| File | Purpose |
| --- | --- |
| `src/data/portfolio.ts` | Identity, links, avatar stories, project details, skills |
| `src/components/` | Header, hero, projects, biography, hobbies, avatar guide, contact, shared controls |
| `src/styles.css`, `src/redesign.css`, `src/polish.css`, `src/storybook.css` | Shared controls, five palettes, studio/world layouts, page backgrounds, motion and responsive rules |
| `src/data/worlds.ts` | Colourways, seven worlds, chapter copy, project pipelines |
| `src/data/projectDetails.ts` | Problem, workflow, and output explanations shared by the AI Lab and case studies |
| `src/audio/AlienSignal.ts` | Original synthesized music composition and audio lifecycle |
| `src/hooks/` | Hash routes, narration, and soundtrack state |
| `public/images/` | Optimized original WebP artwork |
| `public/kalyantar.pdf` | Updated one-page resume with Fashionate, portfolio and project links |
| `docs/resume.json`, `scripts/build_resume.py` | Resume source and ReportLab PDF builder |
| `src/project-themes.css`, `src/components/ProjectBackdrop.tsx` | KK captions and project-specific visual themes |
| `src/data/turntables.ts`, `src/components/SneakerViewer.tsx`, `src/sneaker-viewer.css` | Original sneaker artwork and cursor-controlled illustrated turntables |
| `docs/kk-art-prompts.md` | Built-in Image Gen edit prompts and branded output filenames |
| `tests/portfolio.spec.ts` | Browser interaction and accessibility coverage |
| `docs/design.md` | Design direction, content sources, art briefs, implementation decisions |
| `docs/chapter-art-prompts.md` | Prompt set for the topic-specific friends, sports, cinema, and outfit artwork |

The avatar is a stylized illustrative character, not a claimed photographic likeness. Fashionate artwork is a conceptual project cover, not an application screenshot. Sneakers use original unbranded paneling.

The supplied reference portfolio informed the idea of exploring work and personality. This implementation has its own composition, typography, artwork, copy, and interactions; no reference-site source code or assets were copied.

## Rebuild the resume

Edit `docs/resume.json`, install the Python `reportlab` package, then run `python scripts/build_resume.py`. The builder writes `public/kalyantar.pdf` with native selectable text and clickable links. Education and project content are grounded in the supplied resume and Fashionate notes.

## SantaVerse

SantaVerse appears in Selected Work, the project collection (including the Full stack filter), the project search, the project explorer, and its own deep-linkable case study. Its Christmas village background uses original decorative SVG, and the preview is a screenshot of the deployed public gateway. The public site is https://santaverse-sigma.vercel.app; the GitHub destination is explicitly labelled private. Hosted email sign-in and real multi-user validation remain pending, as recorded in the supplied project notes. Operational IDs, environment configuration and account-management instructions from those notes are not portfolio content. The one-page resume and skill stack include the project.

## Original sneaker turntables

The original University Blue and Chicago high-tops, Court Purple and Panda low-tops, and Volt air runner are the default artwork again. Moving across a shoe or swiping chooses eight matching illustrated angles; left/right keys step between them and Home returns to the original. No viewing menu is required. The additional angles are AI-assisted approximations of unseen surfaces, approved by the owner, and are identified as illustrated views. No generic 3D model, WebGL renderer or model credit remains in the application.

The sheets load only on interaction and keep the original artwork visible if loading fails. Production sprites and prompt provenance are recorded in `docs/sneaker-turntable-prompts.md`. SantaVerse and the updated one-page resume remain in the portfolio.
