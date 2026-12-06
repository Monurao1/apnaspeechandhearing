# Competitor comparison: EliteListen (Gurgaon) vs Apna Speech & Hearing (Narnaul)

Review date: 2026-12-06. Method: raw HTML fetched with curl and parsed (title, meta, headings, JSON-LD types, images/alt, scripts/CSS, word count, links, CTAs). Mobile and visual scores are inferred from markup and CSS, not from a full device render, so treat them as estimates.

Pages reviewed:
- **A (reference):** `https://elitelisten.com/`, `/hearing-aids-near-me-gurgaon`, `/hearing-aid-clinic-faridabad`
- **B (ours):** `index.html`, `hearing-test/`, `hearing-aids/`, `hearing-aid-clinic-mahendragarh/`, `hearing-aid-clinic-rewari/` (plus kotputli, pilani, bawal for similarity), `areas-we-serve/`, `about/`

---

## 1. Raw measurements

| Metric | EliteListen home | EliteListen Gurgaon | EliteListen Faridabad | Our home | Our hearing-aids | Our Rewari | Our areas |
|---|---|---|---|---|---|---|---|
| HTML size | 113 KB | 120 KB | 62 KB | 63 KB | 33 KB | 35 KB | 36 KB |
| Inline CSS | ~61 KB | ~55 KB | – | small | small | small | small |
| External CSS | 1 (dup. twice) | 4 (incl. Font Awesome CDN, footer CSS loaded 3x) | – | Google Fonts (3 families) + style.css 29 KB | same | same | same |
| Scripts | 2 ext + 9 inline (~13 KB) | 3 ext + 10 inline | – | 1 ext (8 KB) + 1 inline | same | same | same |
| Words (visible) | 1,393 | 1,989 | ~900 | 1,691 | 895 | 1,142 (main ~835) | 555 |
| H1 / H2 | 1 / 17 | 1 / 15 | 1 / 9 | 1 / 10 | 1 / 8 | 1 / 9 | 1 / 3 |
| Images | 18 (all alt, 16 lazy) | 16 (all alt, 0 lazy) | 2 | **1** (logo) | **0** | **0** | **0** |
| JSON-LD types | MedicalClinic, WebSite+SearchAction, FAQPage, Brand, Service, MedicalTest, City | MedicalClinic, MedicalBusiness, FAQPage, GeoCoordinates | LocalBusiness, **AggregateRating**, FAQPage | MedicalClinic, Person, WebSite, WebPage, FAQPage, City, GeoCoordinates | + Service, BreadcrumbList | + AdministrativeArea, BreadcrumbList | ItemList |
| tel / WhatsApp links | 7 / 3 | 18 / 14 | – | 8 / 6 | 8 / 3 | 8 / 3 | 6 / 2 |
| Forms | 4 (lead capture to own backend) | 3 | 1 | 1 (opens WhatsApp only) | 1 | 1 | 1 |

### Title / meta (all fine on both sides)
- A home: "EliteListen Hearing Care – Best Hearing Aid Clinic in Gurgaon | Audiologist". Desc names brands (Phonak, Signia, Widex, Oticon), free test, lifetime service.
- B home: "Hearing Aid Clinic in Narnaul | Audiologist Pankaj Choudhary – Apna Speech & Hearing". Desc includes phone. Good. City titles follow "Hearing Aids in {City} | Hearing Test near {City}" — formulaic but acceptable.

### City-page uniqueness (3-word-shingle Jaccard on `<main>` text)

| Pair | Jaccard |
|---|---|
| Mahendragarh – Rewari | **0.56** (0.64 after replacing the city name with a token) |
| Mahendragarh – Kotputli | 0.64 |
| Mahendragarh – Bawal | 0.64 |
| Rewari – Pilani | 0.64 |
| Kotputli – Bawal | 0.65 |
| *EliteListen Gurgaon – Faridabad (reference)* | *0.10* |

Our city pages share roughly 55–65% of their 3-word phrases. Only the intro (2 sentences), route line, and 5 sub-locality names vary. With 25 such pages this is a doorway-page pattern; Google is likely to index a few and ignore the rest. The reference city pages are different templates with different body copy (but they only cover 5 metros).

---

## 2. Scores (0–10)

| Dimension | EliteListen (A) | Ours (B) | Notes |
|---|---|---|---|
| Visual design & first impression | 7 | 6 | A: brand logos, product photos, certificate images give a "real business" feel. Some of its service imagery is labelled "AI illustration" in alt text. B: clean type and layout, Hindi line, interactive checks, but **zero photographs**; the audiologist block is an initials avatar ("PC") with a TODO comment. It looks like a template. |
| Trust / E-E-A-T | 7 | **3** | A: authorised-dealer certificates (Phonak, Oticon, Bernafon), brand logos, named product models, review cards, GBP/maps link. Its "Happy Patients / Years / Rating" counters and Google-logo review cards cannot be verified from the page. B: one named audiologist but no qualification, no RCI registration number (still a TODO in `about/index.html` line 58), no photo, no reviews, no GBP link, no `sameAs`. |
| CTA / conversion design | 8 | 7 | A: price-list lead magnet ("Get the Latest Price List"), several forms posting to its own backend, slot picker, offers banner. It pushes hard and repeats a lot. B: sticky mobile bar (call / WhatsApp / book), WhatsApp float, 7-item symptom check, online tone test. Good ideas, but the only form opens WhatsApp, so a lead is lost if the user does not press send, and there is no reason to hand over a number before visiting (no price guide or offer). |
| Mobile UX | 6 | 7 | A: 55–60 KB inline CSS with many `!important` overrides, multiple popups/drawers. B: sticky bottom bar, 3 breakpoints, reduced-motion support. Check that the WhatsApp float does not overlap the bottom bar under 900 px. |
| Content depth & uniqueness | 7 | **3** | A: brand comparisons, product cards, price ranges ("start near ₹15,000"), hearing-loss-type pages, blog. B: service pages ~900 words; city pages 56–65% duplicate; no prices, no product or brand detail, no blog. |
| On-page SEO | 8 | 7 | Both: single H1, sensible H2s, descriptive titles. A has large internal link coverage (brand pages, style pages, conditions). B has good H1s and Hindi keywords (strong for the region) but generic H2s ("Book an appointment", "Other services") and thin `areas-we-serve` (555 words, 3 H2s). |
| Technical SEO / schema | 7 | 7 | A: rich graph but self-serving `AggregateRating` on a LocalBusiness page (not eligible for review stars and a policy risk); duplicate CSS includes. B: clean `@graph`, BreadcrumbList, Person, canonical, robots, sitemap, llms.txt. Missing: `sameAs` (GBP, social), `hasMap`, `image` of the clinic, `priceRange`. `medicalSpecialty: Otolaryngologic` implies an ENT doctor; describe the audiologist correctly instead. |
| Local SEO coverage | 6 | 6 | A: only 5 metro pages plus a "near me" page, strong GBP link. B: 25 towns is the right footprint for a single-clinic rural catchment, but the pages are thin and contain **data errors**: Rewari's "Nearby areas" lists Bawal ~65 km, Kosli ~70 km, Dharuhera ~75 km. Those are distances from Narnaul, shown on a Rewari page (Bawal is ~15 km from Rewari). |
| Page speed / weight | 5 | 8 | A: 113–120 KB HTML, Font Awesome CDN, CSS loaded 3x, 16 images not lazy on the Gurgaon page. B: 33–63 KB HTML, one 29 KB CSS, 8 KB JS. Main cost is 3 render-blocking Google Font families, one of them **Tiro Devanagari Hindi** (large). |
| Accessibility | 6 | 7 | B: skip link, `aria-expanded` on menus, `aria-live` results, `:focus-visible`, `prefers-reduced-motion`, marquee duplicates hidden. Check contrast on ghost buttons in the tone test (`#cfe0ec` on dark) and give the tone test a non-audio alternative message. A: complete alt text, but drawers/popups and many inline handlers. |
| **Total** | **67** | **61** | |

**Bottom line:** our site is lighter, faster and cleaner, and better aimed at the local catchment (Hindi, 25 towns, on-page tools). It loses on proof (no photos, credentials, reviews, brands, or prices) and on content uniqueness. Those two gaps matter more for a medical purchase than speed does.

---

## 3. What EliteListen does that we lack

1. **Brand and product layer**: logos, named current models (Signia Pure Charge&Go IX, Phonak Audéo Infinio Sphere, Widex Allure, ReSound Vivia), and a page per brand and per style (BTE, RIC, CIC, IIC, ITC, ITE).
2. **Price-list lead magnet**: "Get the Latest Price List" drawer that captures a phone number, plus price ranges in body copy.
3. **Authorised-dealer certificates** shown as images.
4. **Review section and a GBP link**. We should copy the GBP link and real review embeds/quotes, not the counters or star claims.
5. **Condition pages**: sensorineural, conductive, mixed hearing loss, hearing aids for tinnitus. Each one is an informational query that links into the money pages.
6. **Blog** (`/blogs/`).
7. **Lead capture to its own backend** (forms still work without WhatsApp).

What we should **not** copy: unverifiable "Happy Patients / Years / Rating" counters, `AggregateRating` markup we cannot back up, "AI illustration" imagery standing in for a real clinic, discount banners ("up to Rs. 21,000 savings") unless real, and the repeated CTA blocks (A repeats "Start Hearing Better Today" twice on one page).

---

## 4. Top 15 improvements for our site (ordered by impact)

1. **Rewrite all 25 city pages with unique content (target Jaccard < 0.25 between any two).** Where: `src/data.mjs` (per-city fields) + city template in `src/build.mjs`. Per city, write: a real route with landmarks and bus or train options, travel time, the nearest ENT/PHC context, which sub-areas or villages are covered, a 2–3 question local FAQ that differs per city, and a "plan your visit" note specific to the distance. Drop the shared "Hearing services for X patients" block (6 service paragraphs identical on every page); link to the service pages instead. Delete or `noindex` cities you cannot write 400+ unique words for.
2. **Fix wrong "Nearby areas" distances.** Where: the nearby-area block in the city template. Distances are from Narnaul but shown as if from the city (e.g. Rewari page: Bawal ~65 km). Either compute city-to-city distance or label it "~65 km from our clinic".
3. **Add real photographs**: the audiologist (replace the "PC" initials and the TODO at `index.html` line ~185), clinic exterior with the signboard (helps people coming from 50+ km find it), reception, the audiometry booth/equipment, a fitting in progress (with consent). Serve WebP at 2 sizes with `width`/`height`, `loading="lazy"` below the fold, and descriptive alt text. Add the clinic photo to schema `image`.
4. **Publish the audiologist's credentials.** Where: `about/index.html` line 58 TODO, the home "Meet your audiologist" block, and the schema `Person` (`hasCredential`, `alumniOf`, `jobTitle: Audiologist & Speech-Language Pathologist`). Use the real qualification (e.g. BASLP/MASLP), RCI registration number, years in practice, and previous hospitals. This is the single biggest E-E-A-T gap.
5. **Link the Google Business Profile and add real reviews.** Add a "Read our Google reviews" link, `sameAs` + `hasMap` in the JSON-LD, and (only with patient permission) 3–6 verbatim quotes with first name + town, or an official review widget. No invented reviews, no rating counters, no `AggregateRating` unless it is pulled from a real, on-page review source.
6. **Make the booking form capture leads without WhatsApp.** Where: `assets/js/main.js` form handler. Post to a simple endpoint (Formspree, Google Apps Script, a small PHP mailer on the host) first, then offer WhatsApp as a second step. Show a confirmation state. Keep fields to name + phone + town.
7. **Add a price guide (lead magnet).** New page `/hearing-aid-price/` plus a "Get price list on WhatsApp/SMS" CTA on home and `hearing-aids/`. Publish honest **ranges by technology tier and style**, not by fake discount, plus what is included (test, fitting, follow-ups, warranty). Price queries ("hearing aid price in Narnaul / Rewari") are high-intent and A ranks with them.
8. **Build the brand and product layer.** On `hearing-aids/`: brand logos only for brands you actually supply (the current "availability may vary" caveat hurts trust; confirm the list). Then add one page per hearing-aid style (BTE, RIC, CIC/IIC, rechargeable, Bluetooth) and, if you are an authorised dealer, one per brand with current model names. Show authorised-dealer certificates if you have them.
9. **Strengthen `areas-we-serve/`** (555 words, 3 H2s). Add an embedded or static map of the 100 km catchment, group towns by route (NH-11 Rewari side, Rajasthan side, Dadri/Bhiwani side), and add a "coming from far: one-visit plan" section. Make it the hub that links every city page with a one-line unique description.
10. **Add condition / informational pages** that link into services: sensorineural vs conductive hearing loss, hearing loss in children / speech delay, tinnitus causes, "do I need a hearing aid or an ENT?", earwax vs hearing loss. Bilingual (English + Hindi summary), since Hindi search is strong in this region.
11. **Cut font weight.** Where: `<head>` of every page (`fonts.googleapis.com` line ~21). Drop Tiro Devanagari (use the system Devanagari font, or subset it with `&text=` for the few Hindi headings), keep at most 2 families, and self-host with `font-display: swap` plus a `preload` for the hero font. That is the only meaningful render-blocking cost on the site.
12. **Fix schema details.** Replace `medicalSpecialty: Otolaryngologic` (implies an ENT physician) with an accurate description; add `priceRange`, `image`, `hasMap`, `sameAs`, `areaServed` as an array of the 25 `City` entities on the home page; give each city page a `Service` with `areaServed` = that city (not a duplicate clinic). Keep FAQPage only where the FAQ is visible and unique.
13. **Make H2s descriptive and keyword-aware.** Replace generic H2s on service and city pages ("Book an appointment", "Other services", "Nearby areas") with descriptive ones ("Hearing test cost and timing in Narnaul", "Clinics near Rewari: Ateli, Kosli, Bawal"). Turn the "Visit Us" / "Services" / "Clinic" footer `h3`s into styled `<p>` or `<nav aria-label>` headings so the outline stays clean.
14. **Add a short "what happens at your visit" section with real specifics**: duration, what tests are done, what to bring (old audiograms, current aids), whether a family member should come, parking, whether home visits exist. Verify claims first: the Rewari intro says "a home trial before deciding" — make sure that is actually offered, and use one consistent wording ("trial in clinic" vs "home trial") across all pages.
15. **Accessibility and mobile polish.** Check contrast on ghost buttons in the tone test (`--fg:#cfe0ec`), give the tone test an `aria-live` text state and a note for people using hearing aids/screen readers, make sure `.wa-float` is hidden when `.mbar` is visible (they overlap on small screens), and test tap targets on the 7-item symptom checklist at 360 px width.

### Also do (lower impact)
- Add GA4 (placeholder comment on `index.html` line 24) and Search Console; track call / WhatsApp / form events already wired in `main.js`.
- Add a `/blog/` only when you can post at least 1–2 genuine articles a month; otherwise the condition pages (item 10) are enough.
- Add `lastmod` per actual content change in `sitemap.xml` (currently every URL has the build date).

---

# Round 2 — after the rebuild (re-review 2026-12-06)

I re-measured the current files in this folder. The EliteListen pages are the same ones fetched in Round 1, so its scores stay the same.

## What changed (verified in the files)
- **City pages are now unique.** 3-gram Jaccard over all 300 city pairs (`<main>` text, form removed): **min 0.052, mean 0.068, max 0.097** (Behror–Singhana). Mahendragarh–Rewari dropped from 0.56 to **0.08** (0.11 if the shared form text is counted). Every city page now has 950–1,260 words in `<main>`. This matches `seo/AUDIT.md` (4–7% overlap).
- City pages have answer boxes, road/bus/rail routes, a "testing room" walkthrough, local villages, a table of contents and 5 city-specific FAQs. The Round 1 nearby-distance error is gone: Rewari now links to Bawal, Dharuhera and Kosli without wrong km figures.
- Service pages are 1,470–1,610 words. The WHO figures are cited and linked to the WHO fact sheet. The hearing-loss scale says it follows ASHA cut-offs.
- Home has an interactive speech-banana audiogram (`role="img"`, labelled slider, `aria-live` output).
- `book.php` saves leads to `leads/leads.csv` (honeypot, CSV-injection guard, 10-digit validation), with WhatsApp as the fallback.
- Fonts are down to Fraunces + Plus Jakarta Sans (Tiro Devanagari removed). Schema now has `hasMap` and `priceRange`. The "Otolaryngologic" specialty is gone.
- `.wa-float` is hidden on mobile, so it no longer collides with the sticky bar.

## About `seo/AUDIT.md`
It gives all 35 pages 100/100. That score only checks the generator's own rules: word count, overlap %, answer-box length, FAQ count and link count. It does **not** check trust (photos, credentials, reviews), commercial depth (prices, brands, products) or factual accuracy. Read it as "the templates meet their own spec", not as "ready to rank". It also gives About (370 words) and Contact (266 words) 100 because their limits are 250 words.

## Round 2 scores

| Dimension | EliteListen | Ours R1 | **Ours R2** | Why |
|---|---|---|---|---|
| Visual / first impression | 7 | 6 | **7** | Much richer components. Still **no photographs** (1 `<img>` site-wide, the logo). The audiologist is still an initials avatar (TODO at `index.html:215`). |
| Trust / E-E-A-T | 7 | 3 | **4** | Cited WHO stats, honest "ENT first" advice and a named clinician help. Still no qualification or RCI number (`about/index.html:58` TODO), no photo, no reviews, no GBP `sameAs`, no dealer certificates. |
| CTA / conversion | 8 | 7 | **8** | Real form backend, WhatsApp fallback, sticky bar, tools. Not 9: no price-guide lead magnet, and `CLINIC_EMAIL` in `book.php` is empty, so nobody is notified of a new lead. |
| Mobile UX | 6 | 7 | **7** | Float/bar overlap fixed. Home HTML grew to 72 KB. |
| Content depth / uniqueness | 7 | 3 | **8** | Unique, specific city and service copy. Still no price ranges, product/brand pages or condition pages, which EliteListen has. |
| On-page SEO | 8 | 7 | **8** | Descriptive H2s, TOC, answer boxes, Hindi lines. |
| Technical SEO / schema | 7 | 7 | **7** | `hasMap` and `priceRange` added. Missing `sameAs`. `image` points to `og-image.png`, not a clinic photo. No `hasCredential` on the Person. |
| Local SEO coverage | 6 | 6 | **8** | 25 genuinely local pages (routes, villages, dialect) beat EliteListen's 5 metro pages. Held back by having no GBP link or reviews. |
| Page speed / weight | 5 | 8 | **8** | 40–72 KB HTML, 36 KB CSS, 11 KB JS, 2 font families. |
| Accessibility | 6 | 7 | **7** | Labelled audiogram and slider, skip link, reduced motion. Not yet tested with a screen reader. |
| **Total** | **67** | **61** | **72** | |

## Where we are still weaker than the reference, and why
1. **Proof of a real clinic.** EliteListen shows dealer certificates, product photos, a GBP/maps link and review cards. We show none of these. For a ₹15k–₹2L medical purchase people look for faces and proof, and Google's quality guidelines weigh this for YMYL health pages. Unique text does not make up for it.
2. **Commercial and product depth.** EliteListen has brand pages (Phonak, Signia, Oticon, Widex, ReSound, Starkey, Bernafon), style pages (BTE/RIC/CIC/IIC/ITC/ITE), price ranges and a price-list capture. We have one `hearing-aids/` page that says "no single price". Searches like "Phonak hearing aid price" or "invisible hearing aid cost" have nowhere to land on our site.
3. **Informational coverage.** EliteListen has pages on sensorineural, conductive and mixed hearing loss, tinnitus aids, and a blog. We have 35 pages, all service, city or trust pages.
4. **Lead handling is half-wired.** `book.php` writes a CSV but emails no one while `CLINIC_EMAIL` is empty. Yet every form says "the clinic gets your request straight away". The CSV in the webroot is only protected by `.htaccess`, which works on Apache but not on nginx or some other hosts.
5. **Claims the clinic should confirm.** The generated copy states things the clinic must verify before launch. Examples: same-day hearing-aid trial, the stocked brand list (Signia … Unitron), the audiologist being "comfortable with Ahirwati", and route details such as "new alignment … rejoins near Khori railway station". Check each city's route paragraph with someone who drives it.

## Top 5 remaining actions
1. **Add real photos and credentials.** Audiologist portrait, clinic front with signboard, test booth, a fitting. Fill the About TODO with degree, RCI number and years of practice. Add `image`, `hasCredential` and `alumniOf` to the schema.
2. **Connect the Google Business Profile and real reviews.** Add `sameAs` with the GBP URL and a "Read our Google reviews" link. Add verbatim, permission-based quotes (first name + town). No counters and no `AggregateRating`.
3. **Finish lead handling.** Set `CLINIC_EMAIL` in `book.php` (or add an SMS/WhatsApp-API notification). Move `leads/` outside the webroot or confirm the host honours `.htaccess`. Test a real submission end to end.
4. **Build the commercial layer.** Add `/hearing-aid-price/` with honest ranges by tier and style plus what is included, and a "get price list" CTA. Add pages for the styles and brands you actually supply, with dealer certificates if you have them.
5. **Fact-check generated claims, then add 4–6 condition pages.** Have the clinic sign off each city's route text and the service claims. Then add sensorineural/conductive/mixed hearing loss, earwax vs hearing loss, and speech delay in children, each linking to the service and city pages.
