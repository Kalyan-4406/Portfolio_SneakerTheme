export interface ProjectDetails {
  problem: string
  workflow: string
  result: string
}

// Expanded from the resume and the owner's project description.
export const projectDetails: Record<string, ProjectDetails> = {
  santaverse: {
    problem: 'Organizing Secret Santa involves more than assigning names: invitations need approval, pairing rules must be respected, and each person should only see the information intended for them. SantaVerse brings those decisions into one private group experience.',
    workflow: 'The Next.js App Router and TypeScript interface use Supabase authentication, PostgreSQL, private storage, and Realtime. Owners approve members, set budgets and dates, and choose automatic constrained matching or a manually reviewed draw. The server checks the roster revision and saves a complete valid pairing atomically.',
    result: 'Members can follow their outgoing assignment, maintain wishlists, exchange anonymous letters, chat, and track gift progress. Owners manage a private ledger and control a separate final reveal. Ten themed rooms and opt-in synthesized Jingle Bells make the application feel like a shared Christmas village; hosted sign-in and multi-user validation are still pending.',
  },
  fashionate: {
    problem: 'Choosing an outfit means balancing personal taste, the occasion, what is already in the wardrobe, and how much to spend. Fashionate brings those decisions into one local-first styling workflow.',
    workflow: 'Upload a clothing photo, detect its colours, and combine it with a style profile, occasion, wardrobe, and budget. The Python/FastAPI backend supports the HTML, CSS, and JavaScript interface; optional AI recognition can enrich the clothing input.',
    result: 'Explore three outfit suggestions with shoes and accessories, compare offers in the demo catalog, and save a wardrobe and lookbook in the browser. The current single-user MVP uses fictional catalog data; AI styling and live shopping search need optional configuration.',
  },
  vaakmitra: {
    problem: 'Tamil speech practice needs a clear next step after an attempt, including when the recording is too uncertain to assess. VaakMitra focuses on paced, avatar-led practice for autistic children, with caregiver controls and offline-first interfaces.',
    workflow: 'A practice recording goes through quality checks, a closed-vocabulary word classifier, and cosine-DTW comparison evidence in the FastAPI assessment pipeline. Android and React provide the learning experience, with local text-to-speech supporting prompts.',
    result: 'The assessment returns PASS, RETRY, or a scoreless UNSCORABLE decision rather than forcing a score for every recording. The Android review covers 247 Tamil letters and 25 words, while raw audio and embeddings stay ephemeral.',
  },
  immunograph: {
    problem: 'Computational epitope research involves multiple input formats, optional analysis tools, and evidence from different sources. ImmunoGraph exposes those steps through a consistent, typed MCP interface while keeping the origin of results visible.',
    workflow: 'TypeScript, Node.js, and Zod define contracts for 46 tools spanning FASTA and peptide processing, immune evidence, structure analysis, docking, and export. Configured workflows can use RDKit, Meeko, AutoDock Vina, and PLIP.',
    result: 'Researchers can inspect structured outputs and export CSV files, structures, poses, and ZIP bundles with byte lengths and SHA-256 hashes. Provenance distinguishes live provider results, fixtures, and synthetic demonstrations; this is computational research tooling.',
  },
  'living-docs': {
    problem: 'Documentation becomes harder to maintain as a codebase changes. Living Documentation turns AST-derived change information into repeatable documentation builds so updates can move through the same CI workflow as the code.',
    workflow: 'A Jinja2-based compiler consumes AST impact reports. Full and incremental runs combine changed-file reports with cumulative state, while a Flask API and RabbitMQ worker trigger builds and coordinate artifact handling.',
    result: 'The compiler produces Markdown, API references, architecture documents, and Mermaid diagrams, then validates output consistency. Versioned snapshots are uploaded to Cloudflare R2 and passed to downstream drift validation.',
  },
  'smart-trolley': {
    problem: 'An item-scanning billing system should be able to keep a running total without depending on an internet connection. Smart Trolley explores that flow with physical tags, a local item table, and embedded controls.',
    workflow: 'RC522 reads RFID tags over SPI and passes them to STM32F401CCU6 firmware. The controller matches tags to local prices and maintains billing state, with start and checkout buttons controlling the session.',
    result: 'A 16-by-2 I2C LCD shows item and total summaries, and a buzzer provides scan and checkout feedback. The firmware is developed in Embedded C with Keil uVision; the portfolio billing demo illustrates the flow with fictional browser-only prices.',
  },
}
