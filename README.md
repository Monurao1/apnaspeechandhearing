# Apna Speech & Hearing — website

A static website: fast, works on any hosting, and has no database.

## How to edit
1. Edit the content in `src/data.mjs` (clinic details, cities, services, FAQs).
2. Run `node src/build.mjs`. This rebuilds every HTML page plus `sitemap.xml`, `robots.txt` and `llms.txt`.
3. Preview locally with `node src/serve.mjs` and open http://localhost:8080.

## Content and the SEO gate
- Page text lives in `content/cities/<slug>.json` and `content/services/<slug>.json`. The rules are in `content/SPEC.md`.
- After every change, run `node src/build.mjs`, then `node src/audit.mjs`. Every page must score **100/100**. The report is written to `seo/AUDIT.md`.
- The audit checks: title length, meta description, short answer, word count, FAQs, uniqueness against sibling pages (max 30% 3-word overlap), banned claims and prices, internal links, NAP and schema.
- Agents flagged some town facts as uncertain (bus routes, village lists). Check them before launch.

## What to upload to hosting
Upload everything **except** `src/`, `.claude/`, `content/`, `docs/`, `seo/` and `README.md`.
- `book.php` saves form leads to `leads/leads.csv`, which `.htaccess` blocks from public access. Set `CLINIC_EMAIL` in it to also get an email for each lead.
- Release pages in waves (as in the Mahadev project): first home, services, about, contact and the 6 nearest towns. Add the next 6 towns once more than half of the first wave is indexed.

## Before launch (important for SEO)
- [ ] Add a real photo of Pankaj Choudhary (`index.html` → `#audiologist`, and the About page).
- [ ] Fill in `qualification` in `data.mjs` (degree and RCI number). This matters for E-E-A-T.
- [ ] Confirm the clinic hours in `data.mjs` → `hours`.
- [ ] Create or verify the Google Business Profile. Use the same name, address and phone (NAP) as the site, then paste its link into `googleBusinessUrl`.
- [ ] Turn on SSL, then uncomment the HTTPS redirect in `.htaccess`.
- [ ] Submit `sitemap.xml` in Google Search Console and Bing Webmaster Tools.
- [ ] Paste the GA4 snippet where the comment in `<head>` marks it (in `src/build.mjs`, `layout()`). Call, WhatsApp and form clicks are already sent as events.
- [ ] Add real Google reviews and testimonials only. Never use fake ones.
- [ ] Optional: add clinic photos in WebP format (test room, reception, outside board).

## Brand / logo
The `brand/` folder holds the redesigned client logo in the site colours (teal #0a8a82, ink #0d2033, saffron #e4580f, gold #f5b53f):
- `apna-logo-horizontal.png`: full logo, transparent background, for light backgrounds.
- `apna-logo-horizontal-white.png`: white text, for dark backgrounds.
- `apna-logo-horizontal-whitebg.jpg`: on white, for WhatsApp, print and letterheads.
- `apna-logo-square.png`: 1080×1080, for the Google Business Profile, Facebook and Instagram profile.
- `apna-logo-icon.svg` / `apna-logo-mark.svg`: the icon alone, vector.
