# Agent handoff: Incaendo site design-system rework

Written 30 November 2026 (updated 1 December after the Contact closeout panel) for the next AI agent or developer picking this up.
Read this first, then `Incaendo/README.md` (the design system guide).

## 1. Repo, branches, rules

- Repo: `incaendo-corp`, an Astro 7 site. Dev server: `npm run dev` (port 4321).
- **Current branch: `feature/content-and-home-rework`** (based on
  `630866f`). All work listed in section 4 is **uncommitted** on this branch.
- `feature/next-site-refinements` holds earlier committed work (pushed). Do
  not move this branch's work there.
- **Never merge to `main`.** Commit or push only when the user asks. PRs are
  opened by the user through the GitHub web compare link (`gh` is not
  installed).
- Do not edit the vendored design system files: `Incaendo/`,
  `src/styles/inc-tokens.css`, `src/styles/inc-bundle.css`.
- Do not commit `docs/mobile-ui-audit-report.md`.
- The user writes in Hinglish and reviews section by section. Show
  screenshots, explain briefly, and wait for direction before the next
  section. Keep to the asked scope.

## 2. Design system and content rules (must follow)

- Guide: `Incaendo/README.md`, components in `Incaendo/components/*`,
  tokens in `src/styles/incaendo/tokens.css` (`--navy`, `--blue`,
  `--orange`, `--orange-text`, `--orange-soft`, `--action`, `--line`,
  `--surface`, `--canvas`, `--surface-raised`, `--space-1..10`,
  `--radius-sm/md/lg`, `--shadow-1/2`).
- Sentence case for headings and buttons; uppercase only for eyebrows.
- No hype words (revolutionary, cutting-edge, innovative, comprehensive).
- **Approved content only.** Use the Company content the user pasted
  (services, facts, case studies, contact block). Do not invent numbers or
  claims. Never use a client's revenue, staff or outlet counts as proof.
- Case study template order: Client, Sector, Location, Challenge, What we
  did, Outcome, Technologies, Platforms, Launched. Leave a field out rather
  than blank.
- Do not repeat the same stats (500+, Since 2012) on every page's hero.
- Badges: `inc-badge` neutral for tech, `inc-badge-brand` for category.
- Approved facts: since 2012, 500+ projects, 50+ team, clients in India, UK,
  UAE, Indonesia, US, Europe. Contact: info@incaendo.com (general),
  sales@incaendo.com (proposals), First Floor, B-9, B Block, Sector 2,
  Noida, Uttar Pradesh 201301, India.

Deliberate deviations the user chose (keep them):

- Colourful client logos (guide says greyscale).
- Illustrated multi-colour industry icons on Home (guide says Lucide).
- No eyebrow above hero headings on any page (guide's Hero has one).
- Navy "Built with" tech badges on project cards; navy tech cards on
  Services.
- Blue icon circles with white icons on the Teams hero cards.

## 3. Shared systems you should reuse

- `src/components/ui/Card.astro` + `src/styles/card.css`: shared card
  (`size`, `look`, `effect`). `card--sm/md/lg` classes are built
  dynamically; do not prune them.
- `src/components/NavyValuePanel.astro`: shared three-column navy value
  panel used by the Team and Contact pages; page copy and proof points are
  passed as props and named slots.
- Entry animations: `src/scripts/motion.js`. Add `class="reveal"` to a
  block, `data-reveal-stagger` to a grid. All sections on all pages are
  covered (audited).
- Cards enter one by one everywhere (user's rule). `motion.js` gives card
  units (`article`, `[class*="card"]`, or a stagger item with a surface) a
  160ms step; a batch of cards shares an 1800ms budget (step never below
  75ms), so big grids still play in order. Cards inside hero visuals use
  their own CSS delay of about 160ms per card (Services `.eco-area`, AI
  `.ai-particles-stat` and `.ai-node-card`, Teams `.tc-trait`, Home AI
  `.ai-app`). New cards must follow the same rule.
- The Home AI section, Home AI closing CTA and AI page practical path use
  their own reveal (`home-ai-experience.js`, `.ai-reveal`); only the entry
  is transitioned, hiding is instant (fixes no entry after a refresh).
- Section header to content gap: `src/styles/section-rhythm.css`,
  `--section-header-gap` (32px, 48px from 1024px). Any section header must
  carry the class `section-header`.
- Hero layout: `src/styles/hero-system.css`. Side-by-side heroes align
  copy top with visual top. A wider visual column is set per page with
  `--hero-feature-columns: minmax(0, 0.84fr) minmax(0, 1.16fr)` (AI,
  Services, Projects, Teams, Contact). AI, Services, Projects and Contact
  copy have `margin-top: var(--space-5)`; Insights has `--space-7` and its
  card is bottom-aligned.

## 4. Work done on this branch (uncommitted)

Home

- Client logos: SectionHeader, two opposite-direction rows with distinct
  logo sets, info callout about Jubilant / other clients.
- Industries: original illustrated SVG icons restored, "Explore our work"
  centred.
- Orange bar above eyebrows was trialled and removed.

AI page (`AITechnologyPage.astro` and `AI*.astro`)

- Hero visual back to the large size; original 5 provisional figure cards
  restored (100+, 5+, 20+, 24/7, 92%) with the "provisional" note removed.
- Hero cards: orange-soft Teams-style cards, 8px radius, equal widths,
  crisp text (no backdrop blur), white icon circles.
- AI-assisted development: heading on two lines on desktop; 3D AI cube
  image restored (`public/assets/exact-3d-ai-cube.png`).
- 5-step roadmap: cards and demo panel now white on the section ground.

Services (`ServicesPage.astro`)

- New hero visual `ServicesHeroEcosystem.astro` (after
  `src/assets/Isometric IT Services Orbit Infographic.png`): isometric
  platform, glass code tile, mini tiles, six service cards as links, light
  orange glow kept to the centre. No orbit dots, no dashed ring.
- Hero heading "Software, apps and AI built around how your business
  works." and a four-line paragraph.
- Technology section: `TechExplorer.astro`, category filters (light orange,
  8px radius, no counts) above a divider, 21 navy name cards with a flash.
  Careers still uses the simple `TechStack.astro`.

Projects (`ProjectsPage.astro`, `src/data/projects.js`)

- Hero: four different project screens (Domino’s, Spritz, TOMO, The Seam)
  with layered shadows and hover lift; two extra lines in the paragraph.
- Project cards: white elevated card; sector badge and location on top;
  outcome box; Client / Platforms / Launched row; navy "Built with"
  badges; note as a blue info callout; client name trimmed before
  ", which" in the facts row.
- Order: projects with a measured outcome first, Domino’s leading.
- Six projects without a measured outcome show an `impact` line (written
  from their approved facts) as the outcome.
- Domino’s card links to its case study article (new tab).

Teams (`TeamsPage.astro`, `TeamHeroMark.astro`)

- Hero: five trait cards in a pentagon round the iN mark (new card
  "4 disciplines · Engineering to operations"), smaller and raised mark,
  shorter stage, blue icon circles with white icons.
- "Expertise across roles": four hover cards with Lucide icons, no
  numbers.

Insights (`InsightsPage.astro`, `InsightsHeroLatest.astro`,
`InsightArticlePage.astro`, `src/data/articles.js`)

- Hero: single latest post, cover with a navy "Latest insight" badge and an
  overlapping white panel (category, title, author, date, read time, arrow);
  bottom-aligned with the copy; two extra lines in the paragraph.
- Every article link on the Insights page opens in a new tab.
- Domino’s case study article: `caseStudy` fields and a "Case study at a
  glance" panel in template order (taken from the article text).

Contact (`src/pages/contact.astro`, `ContactHeroBrief.astro`,
`src/styles/contact.css`)

- Hero visual: our own SVG illustration in `ContactHeroBrief.astro`
  (inspired by the user's `public/assets/contactUs.png`, which must not be
  used directly for copyright reasons): blue envelope with the iN mark in a
  cream medallion, green phone, orange pin, notepad and pencil, small balls; the
  scene stays straight with light motion. Three highlighted contact cards
  round it (General enquiries, Proposals, Our office): white cards with an
  orange left edge, 48px icon circles (blue for email, orange for office),
  17px values. Earlier "project brief", awards card and tilting versions
  were rejected; the user wants the scene straight.
- Team and Contact use `NavyValuePanel.astro` for their shared navy closing
  panel; the CTA label turns orange on hover or keyboard focus.

Site-wide

- Hero eyebrows removed on every page.
- Section header gap applied everywhere (see section 3).
- Entry animations added where missing (client row, CTA band, tech cards,
  AI bridge, pagination, filter toolbar, article sections, review notice,
  legal document card).
- `IndustryChips.astro` deleted (unused).

## 5. Open items and known issues

- Home: 2 to 8px horizontal overflow at 900 to 1100px (client logo row).
- Nirvan page: 7px horizontal overflow at 320px.
- Client logo wall has 9 of 26 approved logos; the user will add more files
  (then about 13 per row, no repeats, distinct sets per row).
- Home Services & solutions section: review list given to the user
  (16px grid gap vs 24px, short "Explore" divider, links open in a new tab,
  number and icon placement, long mobile cards); waiting on direction.
- Unused images to decide on: `src/assets/hrms-workforce-directory.jpg`,
  the two reference PNGs in `src/assets/` and `public/assets/contactUs.png`
  (all untracked, not used by the site; `contactUs.png` must not be used for
  copyright reasons).
- Domino’s article "Client overview" mentions "over 1,100 stores", which
  breaks the outlet-count rule; ask before removing.
- AI hero figures (100+, 5+, 20+, 24/7, 92%) and the six `impact` lines are
  not approved content; get them confirmed by the delivery lead.
- Pages not yet reworked: Careers, FAQ, Nirvan, Privacy, Terms.
- Contact page: hero and closing value panel are in place; the form and
  direct office/contact content still need a design review.
- Commit this branch only when the user asks.

## 6. How to check your work

- `npx astro check` (expect 0 errors), `npx eslint src`, `npx prettier
--check src`.
- Screenshots and layout checks were done with `playwright-core` and Chrome
  (`/usr/bin/google-chrome`) at 320, 390, 768, 1024, 1280, 1440 and 1920px:
  check horizontal overflow (`scrollWidth - innerWidth`), card overlaps and
  that `.reveal` content is visible after scrolling.
- Shared preview: the dev server is exposed through ngrok; ask the user to
  hard refresh (`Ctrl + Shift + R`) after changes.
