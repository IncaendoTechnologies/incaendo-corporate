# AI agent handover: Incaendo corporate website

**Written:** 11 Dec 2026 by Claude (Claude Code), for the next AI agent or developer.
**Check before trusting:** this is a snapshot. Run `git status`, `git fetch` and `git log` first.
**Other repo:** `/home/lokesh/codebase/hrm` has its own `ai-agent-handover.md` (HRM project, unrelated to this site).

---

## 1. Working with the user (Lokesh)

- Writes in Hinglish. Reply in **simple, short Hinglish**. Site content, docs, commit messages and PR text are in **English**.
- Dislikes long explanations ("itna sab kya hi padu me"). Keep answers short: what changed, a small table of measured numbers, one note at most.
- Wants **global fixes, not page-by-page ones**. Prefer one shared class or rule (see section 5).
- Do **only** what is asked. A question is not an instruction to change code.
- Use approved company content only. Do not invent claims, numbers or reply-time promises. Do not repeat the same stats ("500+ projects", "Since 2012") in every new visual.
- The user checks the result on a phone and desktop through an ngrok tunnel. **Always rebuild** (`npm run build`) after a change, because the tunnel serves `dist/`.
- The user notices small details (px sizes, 1px gaps, arrow direction, text centring). Measure in a browser and report numbers; do not guess.

### Git and PR workflow (important)

- `gh` is **not installed**. Do not try to create PRs from the CLI.
- Default: commit and push to the feature branch. **Do not merge to `main` unless the user says so** ("merge kr do").
  - When asked, fast-forward main: `git checkout main && git pull --ff-only && git merge --ff-only <branch> && git push origin main`, then switch back to the branch. If main moved, merge `origin/main` into the branch first, lint and build, then fast-forward.
  - The user usually creates and merges PRs himself and tells the PR number. When asked, give: compare URL, a short title and a short English description (end with `🤖 Generated with [Claude Code](https://claude.com/claude-code)`).
  - Compare URL form: `https://github.com/IncaendoTechnologies/incaendo-corporate/compare/main...<branch>?expand=1`
- Commit messages: Conventional style (`feat(scope):`, `fix(scope):`, `perf(...)`, `refactor(...)`), English, end with `Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>`.
- **Pushing to `main` deploys to production** (`.github/workflows/deploy.yml`: build, then upload to AWS S3 and CloudFront). Doc-only (`*.md`) and `infra/**` changes do not deploy. So treat every main push as a release.
- Before every commit: `npm run lint`, `npx prettier --write <files>`, `timeout 150 npm run build`.

---

## 2. Project

- Astro static site. Remote: `IncaendoTechnologies/incaendo-corporate`. Needs Node 22 (`.nvmrc`).
- Non-interactive shell: `source ~/.nvm/nvm.sh && nvm use`.
- Checks: `npm run lint`, `npm run format:check`, `npx astro check`, `npm run build`.
- Local preview: `npm run dev` (port 4321). The user also serves `dist/` through ngrok (`https://sandstorm-hankering-scholar.ngrok-free.dev`). A background `ngrok http 4321 --host-header=rewrite` may still be running; do not start a second one.
- Routes, structure, SEO: `README.md`. Launch tasks: `docs/deployment-checklist.md`. Phone layout rules: `docs/mobile-responsive.md`. HubSpot form: `docs/contact-us-hubspot-integration.md`.
- Reference images (style only, never use directly): `design-references/`.

---

## 3. Git state on 11 Dec 2026

- **Current branch: `refactor/UI-filtering`** (pushed, tracking `origin/refactor/UI-filtering`). It was created on 10 Dec from main at `66c8d4a`.
  - It is **35 commits ahead of main and NOT merged**. Last code commit: `7a1bf92`.
  - `origin/main` has **one newer commit** (`6f3c8e9`, "add Google Ads tag", changes only `src/components/GoogleAnalytics.astro`, made by someone else). Merge `origin/main` into the branch before opening a PR or merging.
- `main` already contains PR #12 (button styling), #13 (contact form), #14 (AI page mobile view), the GA4 property switch (`6fa05e0`) and a fast-forward of the Contact form heading (`66c8d4a`).
- Old merged branches still exist on the remote (`refactor/AI-Page-Mobile-View`, `refactor/contact-form`, `refactor/button-styling`, and older `feature/*`). Ignore them.
- This handover file is tracked. Commit it only if the user asks.

### What is in `refactor/UI-filtering` (not yet in main)

Home page
- "AI that works for business": more compact on wide screens; left copy stretches to the panel height (eyebrow aligned to panel top, link to panel bottom); three supporting points added; all six application cards use the orange hover colour (blue variant removed).
- The navy "Start with the business need" card now sits with the AI section (same background, 52px gap).
- Hero buttons side by side on phones, text centred.
- "Our clients" eyebrow fixed to 12px on phones.
- Insights: photos no longer cropped at the top on phones (frame is 3:2).
- SaaS cards: caption tag over the carousel removed, "Explore ↗", "Talk to our team" link removed.
- Shared compact phone button (`button--compact-phone`): "Let's talk about AI", "Explore all insights", "Explore all projects", SaaS "Explore", and the navy CTA band buttons.

AI page
- Roadmap: clicking a step frames the hint line and all five cards under the fixed header (`src/scripts/ai-practical-path.js`).
- AI agents: remaining illustrations are fetched when the page is idle.
- AI Capabilities cards more compact; "Where ideas become impact ↗".
- Hero buttons side by side on phones.

Services page
- Hero buttons side by side on phones (shared `hero-system__actions--pair`).
- "A connected set of capabilities" cards more compact on phones; "View service" stays white on hover, and pointing at it gives a bold, larger, underlined white link; arrow is white.
- "Our delivery process" cards more compact on phones.
- "What the work can include": links are larger, bold, on a light orange pill; only "Explore AI" has an arrow (↗); on phones titles are one line and "Show details" sits right under the title.
- "How we share project work": larger, bold, ↗; hover keeps it white, adds an underline and lifts 3px.

### Already in main from earlier on 10 Dec (context)

Global phone type scale, AI page mobile compaction, Insights card and heading fixes, S. Chand platforms on Projects, contact form fields reduced and placeholders, form card heading ("Let's talk about your project"), deferred GA and HubSpot loading, image retry script, GA4 property `G-3PFC04MFBK`.

---

## 4. Typography and spacing rules (the user is strict about these)

- **Phone (max-width 639px):** every section lead paragraph is **15.2px** (0.95rem, line height 1.5). Card titles 1.05rem, card/body text 0.875rem, h2 1.6rem. Eyebrows are always **12px**. All of this lives in `src/styles/mobile-type-scale.css` (imported last in `global.css`) and uses `!important` because component-scoped CSS would otherwise win.
  - A new section's lead class must be added to the lists in that file, or the lead should sit as `.section-header > p`.
  - Eyebrows with class `inc-eyebrow` are pinned too (`main p.inc-eyebrow.inc-eyebrow.inc-eyebrow`).
  - If a component needs a different phone size (e.g. Services detail titles, 0.92rem), it must use `!important` and a comment explaining why.
- **Desktop:** section leads use `--type-intro-size` = **18px / 28px**. Do not use 15.2px on desktop (this was a real mistake on 10 Dec). FAQ lead is 16px.
- Section backgrounds alternate in `src/styles/section-rhythm.css` (canvas vs surface-raised). Add new sections there. `.ai-closing` is deliberately in the surface-raised group so it joins the AI section above it.
- Breakpoints in use: 560px (phone buttons, AI sections), 639px (type scale), 700/767px (swipe strips, compact buttons), 900px (stacking), 1279px (home AI section side by side).
- Scoped Astro CSS adds `[data-astro-cid-...]`. A scoped rule can beat a global one; a scoped selector for an element owned by another component never matches; use `:global()` for child components, JS-created nodes and React/lucide icons.
- Hover effects must sit inside `@media (hover: hover)` so touch screens do not keep a sticky hover state. The user explicitly dislikes sticky hover on phones.

---

## 5. Shared pieces to reuse (do not copy-paste)

| What | Where | Use |
| --- | --- | --- |
| Compact phone button (40px, 14px text, ≤767px) | `src/styles/base.css`, class `button--compact-phone` (works with `.button` and `.inc-btn`) | Add next to `button` for section buttons |
| Hero button pair on phones (side by side, first label wider, arrows hidden) | `src/styles/hero-system.css`, class `hero-system__actions--pair` | Add to a hero's actions row. Used on AI and Services. Home has its own rule in `home.css` (same idea, `flex: 1 1 0`) |
| Phone type scale | `src/styles/mobile-type-scale.css` | See section 4 |
| Swipe strips, folds | `src/styles/mobile/`, `src/components/ui/MoreOnMobile.astro` | See `docs/mobile-responsive.md` |
| Section grounds | `src/styles/section-rhythm.css` | |
| Stacked / pinned cards | `src/scripts/stacked-cards.js` | Used by AI agents and Business applications on screens wider than 800px and taller than 700px |
| Image retry | `src/scripts/image-retry.js` | Imported by `BaseLayout.astro` and `StandaloneLayout.astro` |

### Pinned sections (AI agents, Business applications)

On tall desktop screens these sections pin while cards stack. To avoid big empty gaps:
- The sticky block is as tall as its content (`--ai-agents-pinned-height`, default 680px; `--application-pinned-height`, default 650px) and, once pinned, is centred with `top: max(header, (100svh - pinned-height) / 2)`.
- AI agents also pulls the next section up with a negative `margin-bottom`. Business applications uses `height: min(100svh - header, pinned-height)` instead (a negative margin did not work there because the sticky block paints over the next section).
- If card content becomes taller than these variables, increase them, or the card will be clipped.

---

## 6. Testing and verification tips (learned the hard way)

- Use headless Chrome with the DevTools protocol (CDP). Emulate a phone with `Emulation.setDeviceMetricsOverride` (mobile true) at 320, 360, 390, 560, and desktop at 1280, 1366, 1841.
- **The home page opens the contact pop-up on its own after about a second.** It blurs screenshots. Close it first: `document.querySelectorAll('dialog[open]').forEach(d => d.close())`, remove `.contact-modal`, and reset `document.documentElement.style.overflow`.
- **Hover cannot be tested with default headless Chrome** (`hover: none`, and CDP `setEmulatedMedia` for hover is ignored). It works if Chrome is launched with `--blink-settings=primaryHoverType=2,availableHoverTypes=2,primaryPointerType=4,availablePointerTypes=4` and the mouse is moved with `Input.dispatchMouseEvent`. Otherwise check the built CSS in `dist/_astro/*.css` to confirm the rule is inside `@media (hover:hover)`, and tell the user it was not hover-tested.
- Set `document.documentElement.style.scrollBehavior = 'auto'` before `scrollIntoView`, otherwise screenshots are taken mid-scroll.
- Measure with `getBoundingClientRect` and `getComputedStyle` (font size, height, gaps) and quote the numbers.
- Stray Chrome processes may stay on the debug port; kill them with `pkill -f "remote-debugging-port=<port>"`.

---

## 7. Open points and things to watch

- **Merge `origin/main` into `refactor/UI-filtering`** (one new Google Ads tag commit), then lint, build, and ask the user whether to merge. Merging to main deploys to production.
- **Services detail link on phones:** it is about 31px tall (below the 40px touch target). Left small on purpose; raise to 34-36px if the user finds it hard to tap.
- **Services detail titles on 320px phones:** two or three titles still wrap to two lines, so cards are slightly uneven (303 to 321px). Acceptable so far.
- **Home hero buttons at 320px:** the first label overflows by about 1px. Not visible, but could be fixed with a smaller font at that width.
- **AI agents on phones:** the section is a swipe strip, no animation or JS. If the user still sees "stopping", the idle image fetch is already in. The next options are a lighter drop shadow inside the SVGs (`<feDropShadow stdDeviation="22">`, in `src/assets/ai-agents/*.svg`; editing them changes desktop too) or turning off `scroll-snap: mandatory`. Not done; test on a real phone first.
- **CoSpark logo** on the Home/Projects logo row still reads like "cq" (logo file issue). Not resolved.
- **Offered but not answered by the user:**
  - Unify hero paragraph width to 520px across pages.
  - Rename the Insights archive heading to "All articles".
  - The "Click any step to inspect its live architecture below" hint in the AI roadmap was left as is.
  - Apply the side-by-side hero buttons (`hero-system__actions--pair`) to Contact, Teams, Insights and Projects heroes. Only Home, AI and Services have it.
  - Apply `button--compact-phone` to other section buttons (Services, AI, Teams).
- **HubSpot form:** Company name, Service and Budget were removed from the form. In HubSpot the form must not require them. The earlier "spam" submissions came from testing through the ngrok URL (HubSpot treats the tunnel domain as unregistered), not from code. Test from the real domain.
- **Team page:** per earlier notes, all 26 members are in three groups; logos and team images were pending a review by "sir". Status unknown.
- **Content to confirm with the business:** outcome lines for six projects (TOMO, Zee Media, Activate Studio, Jubilant FoodWorks, Good Morning Italia, Spritz) were written from approved facts. "Jubilant FoodWorks" is intentional. "Credit Convey" is shown as **VANSi**.
- **Removed on request (do not bring back):** the "representative concept, not a named client deployment" note under AI agents in action; the SaaS carousel caption tag; the "Talk to our team" link in the SaaS section; arrows on the "Discuss ..." links in Services.
- **Pop-up contact form:** the user asked not to change it. The contact page form card heading ("Let's talk about your project") was added only inside `.contact-form-card`; the pop-up shares the same form component but not that CSS.
- Hosting and launch tasks (redirects, `noindex` on staging, collecting URLs and meta tags from the old Wix Studio site): see `docs/deployment-checklist.md`. No record that the Wix step was done.
- Performance: Lighthouse mobile on Home was about 89 on 10 Dec after deferring GA/HubSpot and fixing images (see `docs/performance-test-report.md` for the older 1 Dec numbers). Re-run before launch.

---

## 8. Memory notes outside the repo

Claude Code keeps small notes in `/home/lokesh/.claude/projects/-home-lokesh-codebase-hrm/memory/` (index: `MEMORY.md`). They cover: stay on task scope, do not repeat stats in every hero visual, "Credit Convey is VANSi", and the pending logos/team images note. A new agent on another tool will not see them, so the key points are repeated above.
