# Google Analytics 4 (GA4)

How analytics is set up on the website: the Google account, the code, the
environment variable, how to test it and what to do at release.

## 1. Google Analytics account (done in the GA4 interface)

- Account: **Incaendo Technologies**, created from the company Google account
  (`lokesh@incaendo.com`) at https://analytics.google.com.
- Property: **Incaendo Website**.
- Web data stream: **Incaendo Testing**, with the website URL set to the real
  domain (`incaendo.com`). GA4 does not accept `localhost` as a stream URL.
  The stream URL is only a label; GA4 records data from any page that loads
  the tag with the stream's ID, including `localhost`.
- Measurement ID: `G-906Y4M0M40`. This ID is public (it is visible in the
  page source), so it is not a secret.
- On the "Set up a Google tag" screen the option **Install manually** was
  chosen. **Install with Wix** was skipped, because the domain currently
  points to the old Wix site and that tag would not move to this site.
- Enhanced measurement is on (page views, scrolls, outbound clicks, site
  search, video engagement and file downloads are tracked without extra code).

## 2. Code

| File                                 | Change                                                          |
| ------------------------------------ | --------------------------------------------------------------- |
| `src/components/Analytics.astro`     | New. Loads `gtag.js` and sends the `config` call for the ID.    |
| `src/layouts/BaseLayout.astro`       | Imports and renders `<Analytics />` after `<HubSpotTracking />` |
| `src/layouts/StandaloneLayout.astro` | Same, for the standalone pages (for example the NIRVAN page)    |
| `.env.example`                       | Documents the `PUBLIC_GA_ID` variable (empty value)             |

`Analytics.astro` reads `import.meta.env.PUBLIC_GA_ID`. If the variable is
empty or missing, nothing is rendered, so builds without an ID send no data.
Both layouts include it, so every page is covered.

## 3. Environment variable

```
PUBLIC_GA_ID=G-906Y4M0M40
```

- **Local:** put it in `.env.local` in the project root. The file is ignored
  by git (`.gitignore` has `.env.*`), so it is never committed.
  `.env.example` is committed and only lists the variable name.
- **Production:** git does not carry `.env.local`, so set `PUBLIC_GA_ID` in the
  hosting service's environment variables, then **rebuild and redeploy**. The
  variable is read at build time and written into the HTML, so changing it
  needs a new build.

## 4. How to test

1. Run `npm run dev` and open `http://localhost:4321`.
2. In GA4 open **Reports → Realtime**. The visit should appear within a
   minute. Turn off ad blockers first, they block the request.
3. In browser DevTools → Network, a `collect?v=2` request to
   `google-analytics.com` should appear.
4. To check the build output: `npm run build`, then search `dist/index.html`
   for `googletagmanager.com/gtag/js?id=G-906Y4M0M40`. `dist/` is generated and
   not committed.

## 5. Things to remember

- Until the domain points to this site (it currently shows the old Wix site),
  the live site will not send data, even with the variable set.
- Test visits from `localhost` are recorded in the same property as real
  traffic. Remove `PUBLIC_GA_ID` from `.env.local` after testing, or create a
  GA4 internal-traffic filter (Admin → Data streams → Configure tag settings →
  Define internal traffic).
- If the site later gets a cookie or consent banner, GA4 should load only
  after consent.
- Standard reports can take 24-48 hours to fill. Realtime is immediate.
- To track custom events (for example the contact form or "Book a call"
  button) call `gtag('event', '<name>', {...})` from the relevant script.
- To give other people access: Admin → Account access management → add the
  user's email with a role such as Viewer or Administrator.
