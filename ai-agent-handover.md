# AI agent handover: Incaendo corporate website

**Written:** 3 Dec 2026 by Claude (Claude Code), for the next AI agent or developer.
**Check before trusting:** this is a snapshot. Run `git status` and `git log` first.
**Other repo:** `/home/lokesh/codebase/hrm` has its own `ai-agent-handover.md`.

---

## Working with the user (Lokesh)

- Writes in Hinglish. Reply the same way, in simple language. Site content and docs are in English.
- Do **only** what is asked. Do not commit or push unless told to.
- A question is not an instruction to change or revert code.
- Use approved company content only. Do not add invented claims.
- Follow the Incaendo design system (navy `#0F2136`, Incaendo Blue `#145AA8`, orange accents).
- Do not repeat the same stats ("500+ projects", "Since 2012") in every new page visual.
- Do not use third-party reference images directly. Build our own visual in their style. References are in `design-references/`.

---

## Project

- Astro 7 static site. Remote: `IncaendoTechnologies/incaendo-corporate`.
- Needs Node 22. In a non-interactive shell run:
  `source ~/.nvm/nvm.sh && nvm use && npm run dev`
- Checks: `npm run lint`, `npm run format:check`, `npx astro check`, `npm run build`.
- In `astro dev`, a replaced image keeps the same URL and is cached. Ask the user to hard-refresh.
- Routes, structure and SEO notes: `README.md`. Launch tasks: `docs/deployment-checklist.md`.

---

## State on 3 Dec

- Branch `main` at `afee77e` (PR #6 merged on 1 Dec).
- **Uncommitted:**
  - `src/styles/home.css`: lighter orange on the Home "Services & solutions" cards (2 Dec).
  - `docs/performance-test-report.md`: untracked, Lighthouse results of 1 Dec.
  - `ai-agent-handover.md`: this file.

---

## Recent work (30 Nov to 2 Dec)

**30 Nov**
- Projects page cards: outcomes, navy technology badges, new order with Domino's first and a case study link.
- New Teams, Insights and Contact heroes. Contact hero is our own SVG illustration and shows awards.
- Entry animations fixed; cards enter one by one.

**1 Dec**
- Shared 3-item highlights in page heroes (`HeroHighlights.astro`), spacing aligned.
- New Home hero device visual (`HomeHeroDevices.astro`); floating icon tiles later removed, soft peach glow added.
- Article pages: layout fix, larger text, navy "In this article" card, navy call-to-action card, peach case study panel.
- Careers hero visual with real tech logos (`CareersHeroDesk.astro`), FAQ navy hero (`FaqHeroChat.astro`), Privacy hero changes.
- Cleanup: unused CSS and components removed; faster hero text paint on inner pages. Home and Nirvan were deliberately left unchanged there.

**2 Dec**
- Lighter orange on Home service cards (uncommitted).

---

## Open points

- **Performance:** per `docs/performance-test-report.md` (local build), Home is the outlier: 67 desktop, 47 mobile. Mobile average is 71.
- **Content to confirm:** outcome lines for six projects (including TOMO, Zee Media, Activate Studio, Jubilant FoodWorks, Good Morning Italia, Spritz) were written by Claude from approved facts. Confirm them with the business.
- **Name:** "Jubilant FoodWorks" is intentional; "FoodWorks" is one word.
- **Hosting:** not decided. See `docs/deployment-checklist.md` (redirects, `noindex` on staging).
- **Planned by the user:** ask the lead to review the UI and the performance report; collect URLs and meta tags from the existing Wix Studio site. Claude has no record of the Wix step being done.
- An earlier handoff file, `docs/AGENT-HANDOFF.md`, was deleted on 1 Dec at the user's request. This file does not replace its full detail.
