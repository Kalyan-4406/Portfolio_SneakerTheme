import { assets } from './assets'

export const profile = {
  name: 'Kalyan Kumar Reddy Challa',
  email: 'kalyanchalla44@gmail.com',
  github: 'https://github.com/Kalyan-4406',
  linkedin: 'https://www.linkedin.com/in/kalyan-c-0b92422b8/',
  resume: assets.resume,
}

export type HeroMode = 'developer' | 'sneakerhead' | 'off-duty'

export const heroModes = {
  developer: {
    label: 'Developer', lines: ['SERIOUS', 'ABOUT CODE.', 'SOLEFUL', 'BY NATURE.'],
    intro: 'I’m Kalyan. A computer science undergrad building backend systems, applied AI, and things that feel a little more human.',
    primary: 'Explore my work', href: '#work', secondary: 'Meet the person', secondaryHref: '#person',
  },
  sneakerhead: {
    label: 'Sneakerhead', lines: ['GOOD CODE.', 'GREAT KICKS.', 'MY STYLE.', 'MY RULES.'],
    intro: 'I’m Kalyan. Sneakerhead, fashion enthusiast, and the builder behind Fashionate. A good fit starts with a little intention.',
    primary: 'Discover Fashionate', href: '#fashionate', secondary: 'My off-duty side', secondaryHref: '#off-duty',
  },
  'off-duty': {
    label: 'Off duty', lines: ['BIG DREAMS.', 'SMALL JOYS.', 'GOOD TIMES.', 'GREAT PEOPLE.'],
    intro: 'I’m Kalyan. Find me on the court, lost in a romantic novel, or catching a Telugu movie with my favourite people.',
    primary: 'Step into my world', href: '#off-duty', secondary: 'Meet the person', secondaryHref: '#person',
  },
} satisfies Record<HeroMode, { label: string; lines: string[]; intro: string; primary: string; href: string; secondary: string; secondaryHref: string }>

export type TopicId = 'intro' | 'developer' | 'style' | 'stories' | 'court' | 'cinema' | 'food' | 'friends'

export const topics: { id: TopicId; label: string; heading: string; body: string; detail: string; accent: string }[] = [
  { id: 'intro', label: 'Meet me', heading: 'HEY, I’M KALYAN.', body: 'I’m Kalyan Kumar Reddy Challa, a computer science undergrad at Amrita Vishwa Vidyapeetham, studying from 2023 to 2027 in Ettimadai, Tamil Nadu.', detail: 'Backend systems, applied AI, developer tools—and plenty of life beyond the laptop. Pick a side of my world and I’ll introduce you.', accent: 'CODE. COURT. CULTURE.' },
  { id: 'developer', label: 'The developer', heading: 'CURIOUS MIND. USEFUL CODE.', body: 'I build with Python, TypeScript, FastAPI, React, and a curiosity for how systems work. My projects explore Tamil speech practice, computational research tools, living documentation, embedded billing, and private group gifting.', detail: 'I like thoughtful systems, clear contracts, and tools that make complex ideas useful. Scroll through my work for the details.', accent: 'BUILT WITH INTENT.' },
  { id: 'style', label: 'Style', heading: 'GOOD FITS. GREAT KICKS.', body: 'Sneakers are the starting point. Fashion is how I make the rest of the story my own. I’m a fashion enthusiast with a soft spot for a great pair of kicks.', detail: 'That interest is becoming Fashionate: my ongoing local-first fashion discovery and styling app. Dress with intention.', accent: 'PERSONALITY, LACED IN.' },
  { id: 'stories', label: 'Stories', heading: 'ONE MORE CHAPTER.', body: 'Give me a romantic novel and I’ll happily lose track of time. U n Me… It’s Complicated and Until Love Sets Us Apart are exactly my kind of stories.', detail: 'A little complicated, a little emotional, and always a reason to turn the next page.', accent: 'A ROMANTIC AT HEART.' },
  { id: 'court', label: 'Court', heading: 'LESS SCROLL. MORE PLAY.', body: 'Badminton or volleyball? I’m in for both. There’s something about a good rally, a bit of friendly competition, and being completely in the moment.', detail: 'Away from the keyboard, you’ll find me making time for the court.', accent: 'SEE YOU AT THE NEXT RALLY.' },
  { id: 'cinema', label: 'Cinema', heading: 'FIRST, THE BIG SCREEN.', body: 'I love watching movies in a theatre—especially Telugu cinema. The big screen, the sound, and the energy of a room full of people make it an experience.', detail: 'Some stories deserve the theatre. Even better when the friends come along.', accent: 'TELUGU CINEMA. FULL VOLUME.' },
  { id: 'food', label: 'Comfort food', heading: 'HOME ON A PLATE.', body: 'My comfort-food pick? Ragi sangati with naatu kodi. And there’s always room for ice cream afterwards.', detail: 'A proper meal, something sweet, and good company. That’s a pretty great day.', accent: 'SAVOURY FIRST. SWEET ALWAYS.' },
  { id: 'friends', label: 'Good company', heading: 'MY FAVOURITE PEOPLE.', body: 'I love spending time with my friends—and yes, teasing them is part of the deal. The jokes, the little moments, and the unplanned hangouts are what I look forward to.', detail: 'Good company makes everything better: a match, a movie, a meal, or absolutely nothing planned.', accent: 'INSIDE JOKES. OUTSIDE PLANS.' },
]

export interface Project {
  id: string
  number: string
  name: string
  summary: string
  category: string
  stack: string[]
  overview: string
  highlights: string[]
  note?: string
  url?: string
  liveUrl?: string
  sourcePrivate?: boolean
  image?: string
  imageAlt?: string
}

export const fashionate: Project = {
  id: 'fashionate', number: '00', name: 'Fashionate', summary: 'Dress with intention.', category: 'FASHION / SOFTWARE',
  stack: ['Python', 'FastAPI', 'HTML', 'CSS', 'JavaScript'],
  overview: 'A local-first fashion discovery and styling app. Upload clothing photos and get outfit suggestions based on your style, occasion, wardrobe, and budget.',
  highlights: ['Clothing color detection with optional AI recognition.', 'Three outfit suggestions with matching shoes and accessories.', 'Catalog search, offer comparison, and budget-aware recommendations.', 'A personal style profile, wardrobe, and saved lookbook stored in the browser.'],
  note: 'In progress: single-user MVP with a fictional demo catalog. AI styling and live shopping search require optional configuration. The cover is conceptual artwork, not an application screenshot.',
  url: 'https://github.com/Kalyan-4406/Fashionate',
}

export const projects: Project[] = [
  { id: 'vaakmitra', number: '01', name: 'VaakMitra', summary: 'Offline-first Tamil speech practice', category: 'APPLIED AI', stack: ['Python', 'FastAPI', 'React', 'Android', 'ONNX Runtime'], overview: 'An offline-first, avatar-led Tamil learning experience for autistic children, with Android and React interfaces and a FastAPI assessment backend.', highlights: ['Bounded word-audio pipeline with quality checks, closed-vocabulary classification, and cosine-DTW evidence.', 'Calibrated PASS, RETRY, or scoreless UNSCORABLE decisions.', 'Android review includes 247 Tamil letters, 25 words, local text-to-speech, and caregiver pacing controls.', 'Raw audio and embeddings remain ephemeral.'], url: 'https://github.com/Ajey95/VaakMitra' },
  { id: 'immunograph', number: '02', name: 'ImmunoGraph', summary: 'Typed tools for computational epitope research', category: 'RESEARCH / MCP', stack: ['TypeScript', 'Node.js', 'MCP', 'Zod'], overview: 'A TypeScript and Node.js MCP server with 46 typed tools for FASTA and peptide processing, immune evidence, structure analysis, docking, and exports.', highlights: ['Zod input contracts and provenance labels distinguish live provider outputs from fixtures and synthetic demonstrations.', 'Optional RDKit, Meeko, AutoDock Vina, and PLIP workflows.', 'CSV, structure, pose, and ZIP exports carry byte lengths and SHA-256 hashes.'], note: 'Computational research tooling. No clinical claims or validated medical outcomes are implied.', url: 'https://github.com/Ajey95/immuno-graph' },
  { id: 'living-docs', number: '03', name: 'Living Documentation', summary: 'Documentation that moves with the code', category: 'DEVELOPER TOOLS', stack: ['Python', 'Flask', 'Jinja2', 'RabbitMQ', 'Cloudflare R2'], overview: 'A CI-integrated documentation compiler that transforms AST-derived impact reports into Markdown, API references, architecture documents, and Mermaid diagrams.', highlights: ['Full and incremental runs merge changed-file reports with cumulative state.', 'Output consistency validation and versioned documentation snapshots.', 'Flask API and RabbitMQ worker trigger builds, upload artifacts to Cloudflare R2, and pass snapshots to downstream drift validation.'], url: 'https://github.com/DocPulseAI/documents-generator' },
  { id: 'smart-trolley', number: '04', name: 'Smart Trolley', summary: 'Offline RFID billing on STM32', category: 'EMBEDDED', stack: ['Embedded C', 'STM32', 'SPI', 'I2C', 'Keil uVision'], overview: 'A smart trolley with automated billing, built around STM32F401CCU6 firmware. RC522 RFID tags are read over SPI and matched to a local price table without internet access.', highlights: ['Start and checkout buttons drive the billing state machine.', 'A 16×2 I2C LCD shows item and total summaries.', 'Buzzer feedback for scan and checkout events; firmware developed in Keil uVision.'], url: 'https://github.com/Ajey95/TrolleyMakers' },
  {
    id: 'santaverse', number: '05', name: 'SantaVerse', summary: 'Every gift has a secret. Every secret has a story.', category: 'FULL STACK',
    stack: ['Next.js', 'TypeScript', 'React', 'Supabase', 'PostgreSQL', 'Tailwind CSS', 'Web Audio API', 'Vercel'],
    overview: 'A full-stack Secret Santa application for private groups, bringing invitations, gift matching, wishlists, conversations, and a shared celebration into a Christmas village.',
    highlights: [
      'Passwordless email authentication, approval-based invitations, participant profiles, and separate owner controls.',
      'Automatic constrained matching or manually reviewed pairs: each approved member gives and receives once, with no self-pairing and directional exclusions enforced in an atomic database commit.',
      'Private wishlists, persistent group chat, anonymous letters, gift progress, and an owner-only assignment ledger with a separately confirmed public reveal.',
      'Supabase row-level security and a private assignment schema keep access tied to authenticated event membership and owner permissions.',
      'Ten Christmas room themes, optional snow, and an original Web Audio arrangement of Jingle Bells that starts silent.',
      'Unit tests, actual-migration PGlite checks, and desktop/mobile browser workflows cover matching, permissions, and component interactions.',
    ],
    note: 'Public gateway deployed. Successful hosted email sign-in and real multi-user workflows remain under validation; fixture tests do not establish production readiness. The source repository is private.',
    url: 'https://github.com/Kalyan-4406/SantaVerse', liveUrl: 'https://santaverse-sigma.vercel.app', sourcePrivate: true,
    image: assets.santaverse, imageAlt: 'The deployed SantaVerse public gateway with a snowy Christmas village, aurora, and golden tree',
  },
]

export const skillGroups = [
  { title: 'The languages', items: 'Python · TypeScript · JavaScript · C · SQL' },
  { title: 'The systems', items: 'FastAPI · Flask · Node.js · REST APIs · MCP · Zod' },
  { title: 'The interfaces', items: 'React · Next.js · HTML · CSS · Tailwind CSS · Vite · Android · Web Audio API' },
  { title: 'The intelligence', items: 'ONNX Runtime · Speech processing · Cosine-DTW · Computational docking' },
  { title: 'The data', items: 'PostgreSQL · Supabase · MongoDB · MySQL · RabbitMQ · Cloudflare R2' },
  { title: 'The shipping', items: 'Docker · GitHub Actions · GitHub Pages · Vercel · Vitest · PGlite · pytest · Playwright' },
  { title: 'The hardware', items: 'STM32 · Embedded C · STM32 HAL · SPI · I2C · RFID · Keil uVision' },
]
