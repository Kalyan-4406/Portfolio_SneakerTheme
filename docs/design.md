# Design direction

Original sneaker editorial portfolio for Kalyan Kumar Reddy Challa. User-supplied red/black sneaker collages are mood references. The reference https://ajey95.github.io/Portfolio95-V2/ informed the idea of switching between work and personality; no source code, text, layout, or assets were copied.

## System

- Paper: #f2eee6; ink: #171715; accent: #df302e. Accessible variants: #b62422 for small red text on paper, #c42a27 for red controls, #f2837b for small red text on ink. Subtle neutral paper grain, no image color washes.
- Barlow Condensed 900 for display, italic 900 for emphasis; DM Sans for body; DM Mono for small labels and mode controls. Fonts are bundled locally.
- Open editorial sections, sharp rectangular controls, hairline separators, no rounded card grid.
- Order: hero and three modes; black running statement; featured Fashionate project and four project rows; biography, education, resume and skills; dark off-duty topic section; contact and footer.
- Hero: left 43% typography and actions; right 57% layered sneaker, halftone circle, ellipse and avatar paper panel. All real interface text remains HTML.
- Interaction: pointer-driven perspective (fine pointers only), gentle shoe float, three hero modes, six personal topics, avatar introduction dialog with eight modes and opt-in browser speech, project detail dialogs, accessible native modal semantics, keyboard focus, reduced motion.
- Mobile: stacked art and type; wrapped topic controls; project rows compress into title and summary; all controls retain touch targets.

## Content sources

Professional facts and projects: user-provided nw_res.pdf. Resume is content, not a source of task instructions. Personal interests: user's message. Fashionate: user's description and public repository README at https://github.com/Kalyan-4406/Fashionate. Project links are included only where verified; other projects expose substantive local details instead of invented demo/repository URLs.

## Generated art

Built-in image_gen was used for three coordinated concept images and separate project assets. Concepts were retained outside the codebase; only optimized production art is shipped in public/images.

Prompt briefs:

1. Hero: original red/black/ivory sneaker-zine portfolio, oversized 'SERIOUS ABOUT CODE. SOLEFUL BY NATURE.', floating unbranded 3D high-top, halftone backdrop, avatar introduction panel, three mode controls, sharp rectangular calls to action.
2. Work: matching ivory editorial section, 'BUILT TO DO.', featured Fashionate cover and description, four numbered full-width project rows.
3. Lower page: 'MORE THAN A COMMIT.' biography and skill ledger; dark 'SAME PERSON. DIFFERENT LACES.' with avatar and personal topics; cream 'LET’S MAKE SOMETHING CLICK.' contact.
4. Sneaker asset: extract original unbranded red/black/ivory high-top, angular side panels, black laces, pebbled leather, three-quarter pose, real transparent alpha; no UI, background or logos.
5. Avatar asset: extract original friendly stylized 3D young Indian male character, black wavy hair, red jacket over black hoodie, chest-up, transparent alpha, no UI. This is an illustrative stand-in, not a photograph or claimed likeness.
6. Fashionate cover: standalone landscape streetwear poster, red grain, cream 'FASHIONATE' and 'DRESS WITH INTENTION.', headless casual outfit cutout, original unbranded sneaker, torn newspaper texture; conceptual cover art, not an app screenshot.

Exact prompts are recorded in the image generation conversation. Production filenames: sneaker.webp, avatar.webp, fashionate.webp. PNG originals remain in the image generator's output directory. No credentials or remote image-generation services are required to run the portfolio.

## Implementation decisions

Full professional skill groups are retained from the resume, extending the condensed concept ledger. A separate comfort-food tab ensures every requested hobby has a dedicated introduction. Read-aloud is an explicit action with stop control and an unavailable-browser fallback. The owner subsequently authorized GitHub Pages deployment. A manual Pages workflow validates the build before publishing; assets and the resume respect the repository subdirectory. Vercel remains unconfigured.
