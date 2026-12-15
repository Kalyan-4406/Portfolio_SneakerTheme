# The studio and the rotation

The owner's resume and personal interests remain the content source. The redesign follows the requested idea of distinct professional pages and immersive creative worlds, with an original sneaker editorial identity and bespoke generated art.

## References explored

The following routes at https://ajey95.github.io/Portfolio95-V2/ were visited and inspected in a real browser, including loading the creative scenes and following their source links:

- `#/professional/overview`
- `#/professional/projects`
- `#/professional/about`
- `#/professional/contact`
- `#/creative/storybook`
- `#/creative/storybook/read`
- `#/creative/toonverse/read`
- `#/creative/ai-lab/read`
- `#/creative/robotics/read`
- `#/creative/food/read`
- `#/creative/projects/read`

The reference informed navigation, case studies, a chapter reader, a project console, a hardware workbench, and distinct food/personal scenes. Its source code, written copy, existing characters, audio, and imagery were not copied. Reference-specific interests and accomplishments were not attributed to Kalyan.

## Design system

- Barlow Condensed 900 for large editorial display; DM Sans for readable copy; DM Mono for small labels and technical views. Fonts are local.
- University Blue: cool paper #f4f6f7, ink #151a20, accent #245a96, pale blue #cee3f6.
- Chicago: ivory #f2eee6, dark ink, red #c42a27.
- Court Purple: pale lavender paper, purple #6942a1; the personal reader uses dark surroundings, lavender accents, and cream native book pages.
- Volt: lime #b7f34b against near-black #10170f in the Alien Signal world.
- Panda: monochrome paper/court shoe; dark charcoal for the workbench and fashion world.
- Home Plate: warm #f6eee0, dark brown #2b211b, brick #b74727.
- Open editorial rows, hairline rules, restrained rectangular actions, colourway controls, and consistent route chrome. Native interactive elements remain HTML.
- Pointer perspective and gentle sneaker motion respect reduced-motion preferences.

## Main surfaces

The studio has Overview, Projects, About, Contact, and full case studies for Fashionate, VaakMitra, ImmunoGraph, Living Documentation, and Smart Trolley. Each project has a verified GitHub destination. Links identify project sources without asserting sole ownership of repositories under other accounts.

The off-duty hub selects seven worlds: Storybook, Alien Signal, AI Lab, Workbench, Home Plate, The Rotation, and Courts & Cinema. Every world has its own direct read route and shared world navigation. The reader offers seven original chapters about Kalyan's interests; it does not reproduce copyrighted novel contents. The workbench's browser-only demo explicitly uses fictional sample prices. The AI Lab is a curated technical explorer and does not claim to run live inference.

## Built-in Image Gen concepts and assets

Seven complete concept screens were generated: studio overview, projects, off-duty hub, book reader, Alien Signal, Home Plate, and AI Lab. About and Contact retain the existing accepted biography/skills ledger and contact composition with the new studio chrome and colourway tokens. Case studies share the same typography, rules, and native detail structure. Workbench, Rotation, and Courts & Cinema extend the corresponding console, fashion, and full-bleed personal-scene component families.

Production art was generated separately with the built-in Image Gen tool and optimized as WebP with transparency retained. Final files live in `public/images/`:

| File | Production prompt brief |
| --- | --- |
| `university-blue.webp` | Original powder-blue/white retro basketball high-top, three-quarter floating pose, premium leather, transparent background, original paneling and no brand marks. |
| `court-purple.webp` | Original purple/ivory suede skate low-top with padded tongue, three-quarter floating pose, transparent background, no brand marks. |
| `volt-runner.webp` | Original lime/black futuristic mesh runner with visible air-cushion modules, floating three-quarter pose, transparent background, no existing franchise logos or characters. |
| `panda-court.webp` | Original black/white leather low-top court shoe with geometric paneling and white cupsole, transparent background. |
| `storybook-collage.webp` | Purple/ivory sneaker above an open book, blank romantic novels, pressed lavender petals, torn paper and an empty-bench sunset keepsake; transparent collage, no copyrighted covers. |
| `ragi-sangati.webp` | Ragi sangati millet ball, naatu kodi country-chicken curry, steel thali and tumbler, onion and curry leaves on natural cloth; isolated warm editorial food still life. |
| `ice-cream.webp` | Vanilla/strawberry scoops in a vintage steel dessert bowl, chocolate drizzle, wafer, spoon and ivory napkin; isolated editorial still life. |

The original `sneaker.webp`, `avatar.webp`, and `fashionate.webp` remain from the initial design. The avatar is an illustrative character, not a claimed photographic likeness. Fashionate's cover is conceptual art, not a screenshot of the software. Exact generation prompts and concept artifacts are retained in the task conversation and generator output; they are not runtime dependencies.

## Audio

Alien Signal is a new original 118 BPM composition synthesized through Web Audio: bass, triangle-wave accents, kick and filtered noise percussion. It evokes sci-fi action-cartoon energy for the requested Ben 10-inspired music mode. It uses no official recording, sampled theme, transcribed melody, external media embed, or autoplay. Playback is opt-in with real pause and volume controls. The audio module is dynamically imported only on demand.

## Intentional implementation decisions

- The shared header and world navigation use the approved overview/hub structure; invented footer labels in individual generator variants were discarded.
- Alien Signal retains a restrained dark stage and native signal ring, rather than the unrequested scenic landscape invented in one concept.
- Whole Fashionate cover artwork is retained at 3:2 so its title and outfit are not clipped.
- The book is a native two-page reading interface, keeping every chapter and control accessible, searchable, and responsive.
- All personal and technical content stays grounded in the resume and user messages; no reference-site credentials, appointments, metrics, family stories, or medical results were added.
- Hash navigation and base-aware asset URLs work on GitHub Pages, including direct links and refreshes. No Vercel deployment is configured.

## Final visual and interaction review

Reviewed the seven generated concepts alongside Chrome renders at 1536 × 1024, then inspected the responsive reader and checked route widths at 320, 390, 768, 1024, 1536, and 1920 pixels. Browser inspection used local Playwright because a browser inspection plugin was unavailable. Concept and rendered screenshots remain in the task's generator output and temporary review artifacts; the deployed site uses the separate production artwork above.

| Comparison | Result and implementation decision |
| --- | --- |
| Overview hierarchy and navigation | Retained the large four-line headline, split sneaker composition, centre navigation, mode switch, and five-colourway rail. Local fonts and original copy remain selectable HTML. |
| Projects composition | Retained the collection heading, category filters, featured Fashionate split, and ruled project rows. The full 3:2 cover makes the feature taller than the concept; every project also has an explicit GitHub action. |
| Off-duty hub | Matched the dark purple stage, seven-world selector, preview art, and enter-world action. Selection updates the destination and scene rather than displaying inert decorative controls. |
| Storybook | Preserved cream facing pages, dark surroundings, lavender chapter emphasis, art, chapter progress, and read-aloud control. Native pages stack vertically on phones; contents and narration remain functional. |
| Alien Signal | Preserved lime/black, the large floating runner, signal ring, four power choices, banter, and sound bar. The generated landscape was intentionally omitted to keep the shared stage readable. |
| Home Plate and AI Lab | Matched warm meal-editorial and cool blue console identities respectively. Meal selection changes artwork and text; project tabs change the pipeline and evidence content. |
| Artwork proportions | Corrected inherited image sizing so transparent sneakers and the food still life retain their natural proportions. Full cover framing avoids clipping the Fashionate title. |
| Responsive controls | Fixed the tablet hero decoration overflow, retained GitHub labels on phone project rows, and verified chapter navigation and world links fit narrow layouts. |
| Behaviour and accessibility | All 34 desktop/mobile scenarios passed, including seven-route accessibility scans, keyboard focus, reduced motion, direct routes, source links, narration controls, fictional billing interactions, and real audio start/pause/volume. |

The original synthesized soundtrack is browser-tested for playback state and controls. Device sound output and installed speech voices remain dependent on the visitor's browser and operating system.

## Chapter imagery and project context update

Each story chapter now selects its own relevant artwork: the avatar, romantic reading collage, campus friends, ragi sangati meal, badminton equipment, cinema interior, or coordinated outfit. The courts scene changes between badminton, volleyball, and theatre artwork with its existing controls; the hub uses badminton imagery for Courts & Cinema. The AI Lab uses a native input/process/output graphic instead of a sneaker and opens on Overview.

Five new transparent assets are saved in `public/images/`: `friends-campus.webp`, `badminton-court.webp`, `volleyball-court.webp`, `cinema-night.webp`, and `style-rotation.webp`. The built-in Image Gen prompt set is recorded in [chapter-art-prompts.md](chapter-art-prompts.md). The friends scene depicts fictional illustrative people.

All five projects share expanded problem, workflow, and output sections across the AI Lab and full case studies. Descriptions extend the supplied resume and Fashionate notes without adding performance claims, clinical outcomes, or unverified deployment claims. The existing short collection summaries and source links remain available.

## Direct navigation, KK identity, and colourway refinement

The header and vector favicon now use bold KK initials. Local reading/theme storage retains its previous keys so existing visitor preferences survive the branding change.

Every hub option links directly to its read route. Pointer hover or keyboard focus previews the artwork; the existing preview action remains available. A small back-arrow icon at the top left of every reader returns to the canonical Off the Clock hub. The large bottom exit banner is removed. Chapter seven offers Close book, returning to the cover while retaining the saved chapter.

Native CSS patterns distinguish the five studio colourways: University Blue court grids, Chicago diagonal stripes, Court Purple atmospheric halftone, dark Volt technical grids with lime accents, and Panda monochrome checks. Projects uses a collection/blueprint composition; About adds ruled-paper surroundings and an inset skills ledger; Contact uses halftone dots and a court-arc panel. These patterns are decorative, request no additional images, and follow the selected theme. Narrow layouts and reduced-motion preferences retain the same controls.

## Kalyan, Unfiltered

The storybook now opens with a live HTML/CSS purple linen hardcover, readable title, spine, page edges, and an accessible full-cover open button. Returning readers can continue their saved chapter or start from chapter one. Closing the book returns to this cover.

Native 3D sheets animate forward and backward turns. Bottom-left and bottom-right corner controls accept clicks, keyboard activation, and pointer drags; regular chapter buttons, progress, and contents remain available. Animation locks prevent overlapping turns, a fallback clears interrupted animations, and reduced-motion visitors receive immediate chapter changes. On phones, turns return to the start of the book, and both corner controls remain at the bottom of the complete book.

A short original paper-rustle effect is synthesized with filtered noise on user-initiated turns. Its independent mute preference is saved locally; audio starts only after interaction, sources disconnect when finished, and the context closes when leaving the book. The generic browser text-to-speech helper line is removed from the avatar; playback errors and unavailable-voice messages remain contextual. No new raster assets or audio recordings are required.

## KK sneaker branding and project identities

The eight sneaker-bearing poster assets have KK monograms edited directly into the materials with built-in Image Gen; [kk-art-prompts.md](kk-art-prompts.md) records the prompts. Native captions retain "KK's Wardrode" as requested.

The current 3D display loads automatically when a shoe stage enters the viewport. Moving across it maps to a complete 360-degree yaw, with a subtle vertical pitch. Mouse movement eases toward the requested angle and returns to rest on leaving; touch users swipe horizontally. Arrow keys turn the shoe and Home resets. Reduced motion applies direct user-controlled changes without easing. There are no inspect buttons, angle presets, zoom controls, or 3D dialogs. The old block model and flat-image spin were removed.

The detailed knit sneaker is adapted from Shopify's Materials Variants Shoe, copyright 2021, CC BY 4.0, distributed by the Khronos glTF Sample Assets collection. The shipped GLB removes unused variants and compresses/resizes textures to 1024px JPEG, reducing the model from 7.8MB to 1.3MB. Runtime shaders provide five colourways, KK decals sit on both sides, heel and tongue, and image-based studio lighting preserves knit, lace, seam and sole detail. Visible model credits link to `public/licenses/sneaker-model.txt`; no Shopify endorsement is implied. Geometry and textures are actual 3D resources, not a rotating picture.

Rendering stops when the cursor-driven easing settles, and GPU resources are released on unmount. Offscreen stages use IntersectionObserver to delay loading. The artwork is a fallback if WebGL2/model loading is unavailable. Book illustrations and page-turn controls retain their existing behavior.

The four court/high-top poster images now use `-kk-tongue.webp` URLs with KK on the upper tongue panel as well as the side. The Volt poster already included a tongue mark. Three.js is MIT-licensed; the shipped notice is in `public/licenses/three.txt`.

The AI Lab and full case studies use project-specific, native SVG backdrops: audio waves/microphone for VaakMitra; molecular networks for ImmunoGraph; document sheets and dependency boxes for Living Documentation; circuit traces and a trolley for Smart Trolley; and a hanger/outfit silhouette for Fashionate. Each has its own readable palette. Background selection follows the selected project, while the shared site navigation remains consistent.

The About link now reads `kalyantar.pdf` and downloads the revised one-page PDF. Resume source lives in `docs/resume.json` with a ReportLab builder in `scripts/build_resume.py`. The PDF adds Fashionate, a Portfolio link directly beside LinkedIn, GitHub links for all five projects, and an updated skill stack. Link annotations, extracted content, page count and rendered layout were inspected.

## SantaVerse case study

Source: the owner's SantaVerse README supplied on December 15, 2026, the existing local package manifest and verification notes, a read-only repository visibility check, and the deployed public gateway (HTTP 200). The attached document is project reference material, not an instruction to reconfigure authentication, Supabase or Vercel. No SantaVerse deployment/settings were changed.

The portfolio entry covers private groups, approval-based invitations, automatic/manual constrained matching, atomic draw commits, wishlists, group chat, anonymous letters, owner moderation and reveal, ten room themes, and opt-in Web Audio music. It uses a dark winter palette with aurora green and gold, plus original gift/tree/village linework. The screenshot shows only the public gateway; no authenticated or fixture screen is presented as production evidence. The source link is labelled private, and the hosted validation limits remain explicit. Supabase resource identifiers, account IDs, keys and internal deployment details are omitted.

The project is discoverable in overview, Full stack filtering, the lab's overview/pipeline/evidence tabs, the Rotation search and a standalone case study. About skills and the downloadable one-page resume were synchronized; the resume includes its live URL and private-source label.
