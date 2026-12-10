# Mobile layout guide

Most visitors arrive on a phone, so the phone layout is the main one. This page
says where the phone rules live and how to add to them.

## Breakpoints

| Name        | Query              | Use                                          |
| ----------- | ------------------ | -------------------------------------------- |
| Phone       | `max-width: 700px` | Swipe strips, folds, FAQ cards, footer menus |
| Small phone | `max-width: 359px` | Tight fixes only (footer logo row)           |
| Wide        | `min-width: 701px` | Everything shown in full, desktop styles     |

Test widths: 320, 360, 375, 390, 412, 430, 600.

## Where the rules live

```
src/styles/mobile/          rules shared by several pages, one file per pattern
  index.css                 imports the files below (loaded from global.css)
  strips.css                swipe strips (a row of cards that scrolls sideways)
  folds.css                 "Show details" folds
  faq.css                   FAQ cards (Home and the FAQ page)
src/components/ui/
  MoreOnMobile.astro        the fold component
src/scripts/
  faq-accordion.js          one FAQ answer open at a time on phones
```

A rule that belongs to a single component stays in that component's `<style>`,
inside its own `@media (max-width: 700px)` block.

## Patterns

### Swipe strip

Cards in one row that scrolls sideways. Put the container's class in the list in
`strips.css`. Every strip must be its own positioning context
(`position: relative`): visually-hidden text inside a card otherwise sits outside
the strip and makes the whole page scroll sideways.

### Fold ("Show details")

Wrap the less important part of a card in `MoreOnMobile`. It is a native
`<details>`: closed on phones, always open from 701px. The summary stays visible.

```astro
<MoreOnMobile>
  <ul>...</ul>
</MoreOnMobile>
```

If a card has a picture that should wait for the fold, hide it in `folds.css`
with `:not(:has(.more-mobile[open]))`.

### FAQ

Markup is `.faq-list > details.faq-item > summary + .faq-answer`. Phone styling is
in `faq.css`; page-only desktop styling must sit under `min-width: 701px` so it
does not fight the phone styling.

## Rules of thumb

- Never let a page scroll sideways. After a change, load the page, scroll to the
  bottom, then compare `document.documentElement.scrollWidth` with the width.
- Keep tap targets at least 44px high.
- Do not remove content for phones; fold it or move it into a strip.
- The call button (`ContactModal.astro`) is small on phones and stays in view
  while the page scrolls. Footers keep only a little room beneath them.
