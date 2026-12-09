# Website performance test report

**Test date:** 1 December 2026  
**Branch and revision:** `main` at `afee77e`  
**Test target:** Astro static production build, served locally at `http://127.0.0.1:4322/`  
**Tool:** Lighthouse with Google Chrome 143, desktop preset and mobile emulation

## Summary

- The production build completed successfully and generated 30 HTML routes.
- Desktop Lighthouse performance averaged **95/100** across the 30 generated URLs. Article aliases are counted separately, so this average is route-weighted rather than a measure of 30 distinct page designs.
- The 14 non-article site and utility routes averaged **94.5/100**. This includes both `/privacy/` and `/privacy-policy/` routes.
- The homepage is the main performance outlier: **67/100 on desktop** and **47/100 on mobile** in the full homepage audit.
- Mobile performance averaged **71/100** with a median of **69/100** across all 30 generated routes in the full mobile batch. Sixteen routes scored below 70, and none reached 90.
- Homepage Accessibility, Best Practices and SEO each scored **100/100** in the full mobile Lighthouse audit.

## Desktop results for every generated route

The table uses the final result after isolated reruns for pages whose first result was an outlier. Repeated measurements varied on a few routes; details are recorded below.

| Route | Performance |
|---|---:|
| `/` | 67 |
| `/ai-technology/` | 96* |
| `/blog/` | 96 |
| `/blog/case-study-how-we-helped-domino-s-india-centralise-data-automate-settlements-and-refunds/` | 93* |
| `/blog/case-study-how-we-helped-dominos-india-centralise-data-automate-settlements-and-refunds/` | 98 |
| `/blog/choosing-tech-stack-for-startup-2025/` | 93 |
| `/blog/choosing-the-right-tech-stack-for-your-startup-in-2025/` | 94 |
| `/blog/how-custom-software-development-empowers-your-business-to-automate-scale-and-grow-in-2026/` | 97 |
| `/blog/how-to-choose-the-right-software-development-company-in-noida-for-your-business/` | 98 |
| `/careers/` | 97 |
| `/contact/` | 97* |
| `/faq/` | 97 |
| `/insights/` | 95 |
| `/insights/case-study-how-we-helped-dominos-india-centralise-data-automate-settlements-and-refunds/` | 96 |
| `/insights/choosing-the-right-tech-stack-for-your-startup-in-2025/` | 93 |
| `/insights/how-custom-software-development-empowers-your-business-to-automate-scale-and-grow-in-2026/` | 97 |
| `/insights/how-to-choose-the-right-software-development-company-in-noida-for-your-business/` | 97 |
| `/post/case-study-how-we-helped-domino-s-india-centralise-data-automate-settlements-and-refunds/` | 98 |
| `/post/case-study-how-we-helped-dominos-india-centralise-data-automate-settlements-and-refunds/` | 97 |
| `/post/choosing-tech-stack-for-startup-2025/` | 94 |
| `/post/choosing-the-right-tech-stack-for-your-startup-in-2025/` | 95 |
| `/post/how-custom-software-development-empowers-your-business-to-automate-scale-and-grow-in-2026/` | 98 |
| `/post/how-to-choose-the-right-software-development-company-in-noida-for-your-business/` | 97 |
| `/privacy-policy/` | 97 |
| `/privacy/` | 98 |
| `/products/nirvan/` | 94 |
| `/projects/` | 97 |
| `/services/` | 98 |
| `/teams/` | 98 |
| `/terms-and-conditions/` | 96* |

`*` Repeated desktop runs varied: AI **72–96**, Contact **90–97**, Terms **70–96**, and the alternate Domino's blog URL **69–93**. The lower first-pass results coincided with higher Total Blocking Time during concurrent Lighthouse runs; isolated reruns were used for the table. Lighthouse scores are lab measurements and can vary with browser and machine load.

## Mobile results for every generated route

| Route | Performance | FCP | LCP | TBT | CLS |
|---|---:|---:|---:|---:|---:|
| `/` | 75 | 2.7 s | 3.8 s | 360 ms | 0.012 |
| `/ai-technology/` | 73 | 3.3 s | 3.5 s | 410 ms | 0.004 |
| `/blog/` | 86 | 3.0 s | 3.1 s | 110 ms | 0.015 |
| `/blog/case-study-how-we-helped-domino-s-india-centralise-data-automate-settlements-and-refunds/` | 77 | 3.2 s | 3.2 s | 300 ms | 0.041 |
| `/blog/case-study-how-we-helped-dominos-india-centralise-data-automate-settlements-and-refunds/` | 79 | 3.2 s | 3.2 s | 270 ms | 0.041 |
| `/blog/choosing-tech-stack-for-startup-2025/` | 81 | 3.0 s | 3.8 s | 120 ms | 0.001 |
| `/blog/choosing-the-right-tech-stack-for-your-startup-in-2025/` | 81 | 2.9 s | 3.8 s | 130 ms | 0.001 |
| `/blog/how-custom-software-development-empowers-your-business-to-automate-scale-and-grow-in-2026/` | 84 | 3.2 s | 3.2 s | 110 ms | 0.022 |
| `/blog/how-to-choose-the-right-software-development-company-in-noida-for-your-business/` | 84 | 3.2 s | 3.2 s | 130 ms | 0.011 |
| `/careers/` | 81 | 2.8 s | 2.8 s | 370 ms | 0 |
| `/contact/` | 73 | 2.7 s | 2.7 s | 440 ms | 0.165 |
| `/faq/` | 89 | 2.7 s | 2.8 s | 120 ms | 0 |
| `/insights/` | 64 | 3.3 s | 3.4 s | 810 ms | 0.015 |
| `/insights/case-study-how-we-helped-dominos-india-centralise-data-automate-settlements-and-refunds/` | 71 | 3.2 s | 3.2 s | 500 ms | 0.062 |
| `/insights/choosing-the-right-tech-stack-for-your-startup-in-2025/` | 59 | 3.1 s | 4.0 s | 840 ms | 0.001 |
| `/insights/how-custom-software-development-empowers-your-business-to-automate-scale-and-grow-in-2026/` | 64 | 3.3 s | 3.3 s | 850 ms | 0.036 |
| `/insights/how-to-choose-the-right-software-development-company-in-noida-for-your-business/` | 60 | 3.4 s | 3.4 s | 980 ms | 0.011 |
| `/post/case-study-how-we-helped-domino-s-india-centralise-data-automate-settlements-and-refunds/` | 62 | 3.3 s | 3.3 s | 860 ms | 0.062 |
| `/post/case-study-how-we-helped-dominos-india-centralise-data-automate-settlements-and-refunds/` | 69 | 3.7 s | 3.7 s | 420 ms | 0.041 |
| `/post/choosing-tech-stack-for-startup-2025/` | 63 | 3.1 s | 4.0 s | 630 ms | 0.001 |
| `/post/choosing-the-right-tech-stack-for-your-startup-in-2025/` | 58 | 3.1 s | 4.0 s | 860 ms | 0.001 |
| `/post/how-custom-software-development-empowers-your-business-to-automate-scale-and-grow-in-2026/` | 68 | 3.3 s | 3.3 s | 610 ms | 0.036 |
| `/post/how-to-choose-the-right-software-development-company-in-noida-for-your-business/` | 66 | 3.3 s | 3.3 s | 670 ms | 0.011 |
| `/privacy-policy/` | 63 | 3.0 s | 3.2 s | 1,060 ms | 0 |
| `/privacy/` | 65 | 2.8 s | 3.0 s | 1,150 ms | 0 |
| `/products/nirvan/` | 64 | 3.1 s | 4.2 s | 630 ms | 0 |
| `/projects/` | 66 | 3.4 s | 3.4 s | 700 ms | 0.001 |
| `/services/` | 60 | 3.1 s | 3.6 s | 1,050 ms | 0.011 |
| `/teams/` | 66 | 3.0 s | 3.4 s | 800 ms | 0.014 |
| `/terms-and-conditions/` | 76 | 2.9 s | 3.0 s | 460 ms | 0 |
| **Average** | **71** | **3.1 s** | **3.4 s** | **558 ms** | **0.021** |

## Main findings

1. **Homepage load and responsiveness:** In the full-route mobile batch, Home scored 75 with LCP 3.8 s and TBT 360 ms; an earlier full homepage audit scored 47 with LCP 5.6 s and TBT 1,540 ms. Desktop was more consistent at 67, with FCP 0.8 s, LCP 2.8 s, TBT 380 ms and CLS 0.006.
2. **JavaScript and third-party work:** The mobile batch averaged 558 ms TBT. Services scored 60 with 1,050 ms TBT; the Insights list and article aliases also showed high blocking time. An earlier Contact mobile trace attributed long tasks to HubSpot analytics.
3. **Contact layout shift:** Contact mobile CLS was 0.165 in the full-route batch (0.213 in the earlier sample). Lighthouse identified the “What happens next” hero highlights list as the shifting element.
4. **Render-blocking resources:** The Contact audit identified Google Fonts and CSS resources as render-blocking, with an estimated 1.5 s opportunity in that lab run.
5. **Unused CSS:** Lighthouse estimated around 43–45 KiB of unused CSS on audited pages.
6. **Image delivery:** The Contact audit flagged an oversized Incaendo intro-mark image and header logo, with an estimated 107 KiB image-delivery saving across the reported items. The intro mark had a zero-sized bounding box during that capture, so confirm whether that asset is needed before changing it.

## Scope and limitations

- Desktop Lighthouse performance was run for all 30 HTML routes emitted by the production build. Duplicate article paths and compatibility aliases are separate generated routes and are included separately.
- Mobile Lighthouse performance was run on all 30 generated routes. The four-route mobile spot check recorded earlier in the work showed different scores (Home 47, Services 63, AI 55, Contact 66), demonstrating run-to-run lab variance.
- These are local lab results, not CrUX or real-user field data. The local preview does not measure the live deployment's CDN, server response, or real visitor network conditions.
- Third-party scripts and machine load affect repeatability. Two Lighthouse workers were used for the full-route mobile batch; the earlier four-route sample and the batch differ, so treat the scores as directional and retest outliers in an isolated run before making changes.
- No site source files were changed for this test. Lighthouse JSON output and temporary audit scripts were saved under `/tmp`.
