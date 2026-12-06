// Static site generator — run:  node src/build.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { site, center, cities, services, faqsHome } from './data.mjs';
import { loadContent, rich, sectionsHtml, tocHtml, routeCard, serviceArt } from './pages-inner.mjs';
import { stylesExplorer } from './styles-explorer.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const TODAY = new Date().toISOString().slice(0, 10);
const VER = Date.now().toString(36);
const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const strip = (s = '') => String(s).replace(/<[^>]+>/g, '');
const tel = `tel:${site.phoneIntl}`;
const wa = (msg = 'Hello, I want to book a hearing test at Apna Speech & Hearing Clinic, Narnaul.') => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(msg)}`;
const mapsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.mapsQuery)}`;
const mapsEmbed = `https://www.google.com/maps?q=${encodeURIComponent(site.mapsQuery)}&output=embed`;
const fullAddr = `${site.address.line1}, ${site.address.line2}, ${site.address.city}, ${site.address.state} ${site.address.pin}`;
const bySlug = Object.fromEntries(cities.map(c => [c.name, c]));
const cityUrl = c => `hearing-aid-clinic-${c.slug}/`;

// ---------------- Icons ----------------
const I = {
  phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/></svg>',
  wa: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z"/></svg>',
  cal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="3"/><path d="M16 2v4M8 2v4M3 10h18M9 15l2 2 4-4"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12l5 5L20 7"/></svg>',
  shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/></svg>',
  pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>',
  clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>',
  user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>',
  ear: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8.5a6 6 0 0 1 12 0c0 3.5-3 4.5-3 7.5a3.5 3.5 0 0 1-6.5 1.8"/><path d="M9.5 9a2.5 2.5 0 0 1 5 0c0 1.5-1.5 2-1.5 3.5"/></svg>',
  test: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3v18h18"/><path d="M7 8l3 2 3-1 3 4 3 3"/><circle cx="7" cy="8" r="1"/><circle cx="13" cy="9" r="1"/><circle cx="19" cy="16" r="1"/></svg>',
  aid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 3c3.5 0 6 2.6 6 6v4a3 3 0 0 1-3 3h-1"/><path d="M11 16v2a3 3 0 0 0 3 3h2"/><rect x="5" y="5" width="6" height="10" rx="3"/></svg>',
  speech: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 21l1.9-5.4A8 8 0 1 1 21 12z"/><path d="M8.5 11v2M12 9v6M15.5 10v4"/></svg>',
  tinnitus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12h2l2-5 3 10 3-14 3 14 3-10 2 5h2"/></svg>',
  child: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="6" r="3"/><path d="M8 22v-5l-3-3 3-4h8l3 4-3 3v5"/></svg>',
  repair: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9z"/></svg>',
  heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l8.8 8.8 8.8-8.8a5.5 5.5 0 0 0 0-7.8z"/></svg>',
  map: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M1 6v16l7-4 8 4 7-4V2l-7 4-8-4-7 4z"/><path d="M8 2v16M16 6v16"/></svg>',
};
const LOGO = `<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="16" fill="#0a8a82"/><g transform="translate(5 3) scale(.86)"><path d="M24 58 C19.5 50 15.5 41 16 31 C16.6 17.5 26.5 8.6 37.6 9 C45.6 9.4 50.2 16 49.5 23.2 L53.8 30.6 C54.4 31.6 53.8 32.8 52.6 32.9 L50.2 33.2 L50.9 36.3 L49 37.8 L50.4 40.2 C51 43.4 48.6 45.3 45.6 45.3 L41.6 45.4 C40.9 49.6 41.4 54 42.8 58 Z" fill="#fff"/><path d="M24.6 27.5 a7.4 7.4 0 0 1 14.8 0 c0 4.3 -3.8 5.5 -3.8 9.1 a4.1 4.1 0 0 1 -7.6 2.1" fill="none" stroke="#0a8a82" stroke-width="3" stroke-linecap="round"/><path d="M28.7 27.8 a3.3 3.3 0 0 1 6.6 0 c0 2 -2 2.6 -2 4.4" fill="none" stroke="#0a8a82" stroke-width="2.6" stroke-linecap="round"/><path d="M56.5 31 L60.5 28.4 M57.5 37 L62.5 37 M56.5 43 L60.5 45.6" stroke="#f5b53f" stroke-width="3.4" stroke-linecap="round"/></g><path d="M7 51 C17 60 33 62 47 55" fill="none" stroke="#f5b53f" stroke-width="3.6" stroke-linecap="round"/></svg>
`;
const FAVICON = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48">${LOGO.replace(/<svg[^>]*>|<\/svg>/g, '')}</svg>`;

// ---------------- Schema ----------------
const ORG_ID = `${site.domain}/#clinic`;
const PERSON_ID = `${site.domain}/#audiologist`;
const clinicSchema = () => ({
  '@type': ['MedicalClinic', 'LocalBusiness'],
  '@id': ORG_ID,
  name: site.name,
  alternateName: ['Apna Speech and Hearing Clinic Narnaul', 'Hearing Aid Clinic Narnaul'],
  url: `${site.domain}/`,
  logo: `${site.domain}/assets/img/logo-full.png`,
  image: [`${site.domain}/assets/img/pankaj-choudhary.jpg`, `${site.domain}/assets/img/og-image.png`],
  description: 'Audiologist-led hearing aid clinic in Narnaul offering hearing tests, digital hearing aids, speech therapy, tinnitus management and hearing aid repair for patients within 100 km.',
  telephone: site.phoneIntl,
  ...(site.email ? { email: site.email } : {}),
  priceRange: '₹₹',
  currenciesAccepted: 'INR',
  paymentAccepted: 'Cash, UPI, Card',
  address: { '@type': 'PostalAddress', streetAddress: `${site.address.line1}, ${site.address.line2}`, addressLocality: site.address.city, addressRegion: site.address.state, postalCode: site.address.pin, addressCountry: 'IN' },
  geo: { '@type': 'GeoCoordinates', latitude: site.address.lat, longitude: site.address.lng },
  hasMap: mapsLink,
  openingHoursSpecification: [{ '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], opens: site.hours.open, closes: site.hours.close }],
  areaServed: [{ '@type': 'City', name: 'Narnaul' }, ...cities.map(c => ({ '@type': 'City', name: c.name, containedInPlace: { '@type': 'State', name: c.state } }))],
  availableService: services.map(s => ({ '@type': 'MedicalProcedure', name: s.name, url: `${site.domain}/${s.slug}/` })),
  employee: { '@id': PERSON_ID },
  founder: { '@id': PERSON_ID },
  ...(site.googleBusinessUrl ? { sameAs: [site.googleBusinessUrl] } : {}),
});
const personSchema = () => ({
  '@type': 'Person', '@id': PERSON_ID, name: site.owner, honorificPrefix: 'Audiologist', jobTitle: 'Audiologist', image: `${site.domain}/assets/img/pankaj-choudhary.jpg`,
  ...(site.qualification ? { hasCredential: site.qualification } : {}),
  worksFor: { '@id': ORG_ID }, url: `${site.domain}/about/`, knowsAbout: ['Audiology', 'Hearing aids', 'Hearing test', 'Tinnitus', 'Speech therapy'],
});
const crumbSchema = items => ({ '@type': 'BreadcrumbList', itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it[0], item: `${site.domain}/${it[1]}` })) });
const faqSchema = faqs => ({ '@type': 'FAQPage', mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });

const photo = (load = 'lazy') => `<picture><source srcset="{R}assets/img/pankaj-choudhary.webp" type="image/webp"><img src="{R}assets/img/pankaj-choudhary.jpg" alt="Audiologist Pankaj Choudhary at his hearing clinic on Singhana Road, Narnaul" width="520" height="650" loading="${load}" decoding="async"></picture>`;
// ---------------- Shared partials ----------------
const navServices = services.map(s => `<a href="{R}${s.slug}/">${esc(s.short)}<span>${esc(s.desc.split('.')[0].slice(0, 58))}…</span></a>`).join('');
const topCities = ['Mahendragarh', 'Rewari', 'Charkhi Dadri', 'Ateli', 'Nangal Chaudhary', 'Kotputli', 'Behror', 'Singhana'];

const header = (cur) => `
<a class="skip" href="#main">Skip to content</a>
<div class="strip"><div class="wrap">
  <span><span class="dot"></span><span class="hide-s">Open ${esc(site.hours.label)} · </span>Singhana Road, Narnaul</span>
  <a href="${tel}" aria-label="Call ${esc(site.phoneDisplay)}">${esc(site.phoneDisplay)}</a>
</div></div>
<header class="hdr"><div class="wrap">
  <a class="logo" href="{R}" aria-label="${esc(site.name)} — Home">${LOGO}<span><b>Apna</b><small>Speech &amp; Hearing Clinic</small></span></a>
  <nav class="nav" aria-label="Main">
    <a href="{R}hearing-test/"${cur === 'hearing-test' ? ' aria-current="page"' : ''}>Hearing Test</a>
    <a href="{R}hearing-aids/"${cur === 'hearing-aids' ? ' aria-current="page"' : ''}>Hearing Aids</a>
    <div class="dd"><button type="button" aria-expanded="false">Services <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M6 9l6 6 6-6"/></svg></button><div class="dd-menu">${navServices}</div></div>
    <a href="{R}areas-we-serve/"${cur === 'areas' ? ' aria-current="page"' : ''}>Areas We Serve</a>
    <a href="{R}about/"${cur === 'about' ? ' aria-current="page"' : ''}>About</a>
    <a href="{R}contact/"${cur === 'contact' ? ' aria-current="page"' : ''}>Contact</a>
  </nav>
  <div class="hdr-cta">
    <a class="btn btn--ghost" href="${tel}">${I.phone}Call</a>
    <a class="btn btn--cta" href="{R}contact/#book">${I.cal}Book Test</a>
    <button class="burger" type="button" aria-label="Open menu" aria-expanded="false"><span></span></button>
  </div>
</div></header>`;

const footer = () => `
<footer class="ftr"><div class="wrap">
  <div class="ftr-grid">
    <div>
      <a class="logo" href="{R}">${LOGO}<span><b>Apna</b><small>Speech &amp; Hearing Clinic</small></span></a>
      <p>Audiologist-led hearing care by <strong style="color:#fff">${esc(site.owner)}</strong>. Hearing tests, hearing aids, speech therapy and tinnitus care for Narnaul and towns within 100 km.</p>
      <p class="tagline">Aapki Sunai, Aapki Awaaz, <b>Hamari Zimmedari.</b></p>
    </div>
    <div><h3>Services</h3><ul>${services.map(s => `<li><a href="{R}${s.slug}/">${esc(s.short)}</a></li>`).join('')}</ul></div>
    <div><h3>Clinic</h3><ul>
      <li><a href="{R}about/">About the Audiologist</a></li>
      <li><a href="{R}areas-we-serve/">Areas We Serve</a></li>
      <li><a href="{R}contact/">Contact &amp; Directions</a></li>
      <li><a href="{R}contact/#book">Book Appointment</a></li>
      <li><a href="{R}#hearing-check">Online Hearing Check</a></li>
    </ul></div>
    <div><h3>Visit Us</h3>
      <address style="font-style:normal">${esc(site.address.line1)},<br>${esc(site.address.line2)},<br>${esc(site.address.city)}, ${esc(site.address.state)} ${esc(site.address.pin)}</address>
      <p style="margin-top:12px"><a href="${tel}"><strong>${esc(site.phoneDisplay)}</strong></a><br>${esc(site.hours.label)}<br>${esc(site.hours.sunday)}</p>
      <a href="${mapsLink}" target="_blank" rel="noopener">Get directions →</a>
    </div>
  </div>
  <div class="ftr-cities"><strong style="color:#fff;margin-right:12px">Hearing aid clinic for:</strong>${cities.map(c => `<a href="{R}${cityUrl(c)}">${esc(c.name)}</a>`).join(' ')}</div>
  <div class="ftr-bottom"><span>© <span id="yr">${new Date().getFullYear()}</span> ${esc(site.name)}, Narnaul. All rights reserved.</span><span>Online hearing check is a screening tool, not a medical diagnosis.</span></div>
</div></footer>
<nav class="mbar" aria-label="Quick contact">
  <a class="c" href="${tel}">${I.phone}Call</a>
  <a class="w" href="${wa()}" target="_blank" rel="noopener">${I.wa}WhatsApp</a>
  <a class="b" href="{R}contact/#book">${I.cal}Book Test</a>
</nav>
<a class="wa-float" href="${wa()}" target="_blank" rel="noopener" aria-label="Chat on WhatsApp">${I.wa}</a>`;

const layout = ({ file, title, desc, cur = '', body, schema = [], ogType = 'website', keywords = '' }) => {
  const depth = file.split('/').length - 1;
  const R = depth ? '../'.repeat(depth) : './';
  const url = `${site.domain}/${file.replace(/index\.html$/, '')}`;
  const graph = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'WebSite', '@id': `${site.domain}/#website`, url: `${site.domain}/`, name: site.name, inLanguage: 'en-IN', publisher: { '@id': ORG_ID } },
    clinicSchema(), personSchema(),
    { '@type': 'WebPage', '@id': `${url}#webpage`, url, name: title, description: desc, isPartOf: { '@id': `${site.domain}/#website` }, about: { '@id': ORG_ID }, inLanguage: 'en-IN', dateModified: TODAY },
    ...schema] };
  const html = `<!doctype html>
<html lang="en-IN" class="no-js" data-wa="${site.whatsapp}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
${keywords ? `<meta name="keywords" content="${esc(keywords)}">\n` : ''}<link rel="canonical" href="${url}">
<meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1">
<meta name="author" content="${esc(site.owner)}, Audiologist">
<meta name="geo.region" content="IN-HR"><meta name="geo.placename" content="Narnaul"><meta name="geo.position" content="${site.address.lat};${site.address.lng}"><meta name="ICBM" content="${site.address.lat}, ${site.address.lng}">
<meta property="og:type" content="${ogType}"><meta property="og:site_name" content="${esc(site.name)}"><meta property="og:locale" content="en_IN">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${url}">
<meta property="og:image" content="${site.domain}/assets/img/og-image.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#0a8a82">
<link rel="icon" href="${R}assets/img/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="${R}assets/img/apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,500;0,9..144,600;1,9..144,500&family=Plus+Jakarta+Sans:wght@400;600;700&family=Noto+Sans+Devanagari:wght@400;600&display=swap">
<link rel="stylesheet" href="${R}assets/css/style.css?v=${VER}">
<script type="application/ld+json">${JSON.stringify(graph)}</script>
<!-- Google Analytics 4: paste your gtag.js snippet here (call/WhatsApp/form clicks are already tracked as events) -->
</head>
<body>
${header(cur)}
<main id="main">
${body}
</main>
${footer()}
<script src="${R}assets/js/main.js?v=${VER}" defer></script>
</body>
</html>
`.replace(/\{R\}/g, R);
  const out = path.join(ROOT, file);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, html);
  pages.push({ url, file });
};
const pages = [];

// ---------------- Reusable sections ----------------
const ctaRow = (big = true, label = 'Book Hearing Test') => `<div class="btn-row">
  <a class="btn btn--cta pulse${big ? ' btn--lg' : ''}" href="{R}contact/#book">${I.cal}${label}</a>
  <a class="btn btn--ghost${big ? ' btn--lg' : ''}" href="${tel}">${I.phone}${esc(site.phoneDisplay)}</a>
</div>`;

const band = (h = 'Don\'t let hearing loss keep you out of the conversation.', p = 'Book a hearing test with Audiologist Pankaj Choudhary today. Most appointments are available within 24 hours.') => `
<section class="sec" style="padding-top:0" data-bp><div class="wrap"><div class="band rv">
  <div><h2>${h}</h2><p>${p}</p></div>
  <div class="btn-row"><a class="btn btn--light btn--lg" href="${tel}">${I.phone}Call Now</a><a class="btn btn--wa btn--lg" href="${wa()}" target="_blank" rel="noopener">${I.wa}WhatsApp</a></div>
</div></div></section>`;

const faqBlock = (faqs, title = 'Frequently asked questions', id = 'faq') => `
<section class="sec sec--white" id="${id}"><div class="wrap">
  <div class="sec-head center rv"><span class="eyebrow">FAQ</span><h2>${title}</h2></div>
  <div class="faq rv">${faqs.map(([q, a], i) => `<details${i === 0 ? ' open' : ''}><summary>${esc(q)}</summary><div class="ans"><p>${esc(a)}</p></div></details>`).join('')}</div>
</div></section>`;

const cityOptions = () => ['Narnaul', ...cities.map(c => c.name), 'Other'].map(n => `<option>${esc(n)}</option>`).join('');
const bookForm = (city = '') => `
<form class="form" data-wa-form data-endpoint="{R}book.php" novalidate>
  <input type="text" name="website" tabindex="-1" autocomplete="off" aria-hidden="true" style="position:absolute;left:-9999px">
  <div class="row">
    <label>Your name<input name="name" autocomplete="name" required placeholder="e.g. Ramesh Yadav"></label>
    <label>Mobile number<input name="phone" type="tel" inputmode="numeric" autocomplete="tel" required placeholder="10-digit mobile"></label>
  </div>
  <div class="row">
    <label>Your city / town<select name="city">${cityOptions().replace(`<option>${esc(city)}</option>`, `<option selected>${esc(city)}</option>`)}</select></label>
    <label>Preferred date<input name="date" type="date"></label>
  </div>
  <label>What do you need?<select name="need">
    <option>Hearing test</option><option>New hearing aid</option><option>Hearing aid trial</option><option>Speech therapy</option><option>Tinnitus / ringing in ears</option><option>Child hearing test</option><option>Hearing aid repair / service</option>
  </select></label>
  <button class="btn btn--cta btn--lg" type="submit">${I.cal}Request Appointment</button>
  <p class="form-note">We reply within working hours. Your details are only used to schedule your visit.</p>
</form>`;

const bookSection = (city = '') => `
<section class="sec" id="book" data-bp><div class="wrap">
  <div class="book rv">
    <div class="book-l">
      <span class="eyebrow">Book appointment</span>
      <h2>Reserve your hearing test${city ? ` <em class="mark">from ${esc(city)}</em>` : ''}</h2>
      <p>Fill the form, then confirm it on WhatsApp in one tap so the clinic sees it right away. Or simply call.</p>
      <ul class="contact-list">
        <li><span class="ic">${I.phone}</span><span><b>Call / WhatsApp</b><a href="${tel}">${esc(site.phoneDisplay)}</a></span></li>
        <li><span class="ic">${I.pin}</span><span><b>Clinic address</b>${esc(fullAddr)}</span></li>
        <li><span class="ic">${I.clock}</span><span><b>Timings</b>${esc(site.hours.label)}<br>${esc(site.hours.sunday)}</span></li>
      </ul>
      <a class="btn btn--light" href="${mapsLink}" target="_blank" rel="noopener">${I.map}Get directions</a>
    </div>
    <div class="book-r">${bookForm(city)}</div>
  </div>
  <div class="map rv" data-src="${esc(mapsEmbed)}" role="region" aria-label="Clinic location map"></div>
</div></section>`;

const serviceCards = (featFirst = true) => `<div class="grid3">${services.map((s, i) => `
  <article class="card${featFirst && i === 0 ? ' card--feat' : ''} rv">
    <div class="ic">${I[s.icon]}</div>
    <span class="hi">${s.hi}</span>
    <h3>${esc(s.name)}</h3>
    <p>${esc(s.desc)}</p>
    <a class="more stretch" href="{R}${s.slug}/">Learn more<span class="sr" style="position:absolute;left:-9999px"> about ${esc(s.short)}</span></a>
  </article>`).join('')}</div>`;

// Radar of service area
const radar = () => {
  const C = 300, RAD = 255, KM = 100;
  const pos = c => {
    const dx = (c.lng - center.lng) * Math.cos(center.lat * Math.PI / 180) * 111.32;
    const dy = (c.lat - center.lat) * 110.57;
    let r = Math.hypot(dx, dy); const s = Math.sqrt(Math.min(1, r / KM));
    const ang = Math.atan2(dy, dx);
    return { x: C + Math.cos(ang) * s * RAD, y: C - Math.sin(ang) * s * RAD };
  };
  const rings = [25, 50, 75, 100].map(k => `<circle cx="${C}" cy="${C}" r="${(RAD * Math.sqrt(k / KM)).toFixed(1)}" fill="none" stroke="rgba(127,224,214,${k === 100 ? .45 : .18})" stroke-dasharray="${k === 100 ? '0' : '3 6'}"/><text x="${C + 6}" y="${(C - RAD * Math.sqrt(k / KM) + 16).toFixed(1)}" fill="#6f8fa8" font-size="11" font-family="Plus Jakarta Sans">${k} km</text>`).join('');
  const dots = cities.map(c => {
    const p = pos(c); const right = p.x >= C - 20;
    const ADJ = { Mahendragarh: [-9, 4, 'end'], Kanina: [0, -10, 'middle'], Rewari: [0, -10, 'middle'], Dharuhera: [9, 8, 'start'], Behror: [9, 2, 'start'], 'Nangal Chaudhary': [-9, 8, 'end'], Nizampur: [9, 0, 'start'] };
    const [ox, oy, an] = ADJ[c.name] || [right ? 9 : -9, 4, right ? 'start' : 'end'];
    return `<a href="{R}${cityUrl(c)}" aria-label="Hearing aid clinic for ${esc(c.name)}"><circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="4.5"/><text x="${(p.x + ox).toFixed(1)}" y="${(p.y + oy).toFixed(1)}" text-anchor="${an}">${esc(c.name)}</text></a>`;
  }).join('');
  return `<div class="radar rv"><svg viewBox="0 0 600 600" role="img" aria-label="Map of towns within 100 km of Narnaul served by Apna Speech & Hearing Clinic">
    <defs><radialGradient id="rg"><stop offset="0" stop-color="#0a8a82" stop-opacity=".35"/><stop offset="1" stop-color="#0a8a82" stop-opacity="0"/></radialGradient>
    <linearGradient id="sw" x1="0" x2="1"><stop offset="0" stop-color="#7fe0d6" stop-opacity="0"/><stop offset="1" stop-color="#7fe0d6" stop-opacity=".35"/></linearGradient></defs>
    <circle cx="${C}" cy="${C}" r="${RAD}" fill="url(#rg)"/>${rings}
    <line x1="${C - RAD}" y1="${C}" x2="${C + RAD}" y2="${C}" stroke="rgba(127,224,214,.12)"/><line x1="${C}" y1="${C - RAD}" x2="${C}" y2="${C + RAD}" stroke="rgba(127,224,214,.12)"/>
    <path class="sweep" d="M${C} ${C} L${C + RAD} ${C} A${RAD} ${RAD} 0 0 0 ${(C + RAD * Math.cos(Math.PI / 5)).toFixed(1)} ${(C - RAD * Math.sin(Math.PI / 5)).toFixed(1)} Z" fill="url(#sw)"/>
    <text x="${C + RAD - 4}" y="${C - 6}" fill="#6f8fa8" font-size="11" text-anchor="end" font-family="Plus Jakarta Sans">E</text><text x="${C + 6}" y="${C - RAD + 14}" fill="#6f8fa8" font-size="11" font-family="Plus Jakarta Sans">N</text>
    ${dots}
    <circle cx="${C}" cy="${C}" r="16" fill="#e4580f" opacity=".25"><animate attributeName="r" values="10;26;10" dur="2.4s" repeatCount="indefinite"/></circle>
    <circle cx="${C}" cy="${C}" r="9" fill="#e4580f" stroke="#fff" stroke-width="3"/>
    <text x="${C}" y="${C + 30}" text-anchor="middle" fill="#fff" font-size="15" font-weight="700" font-family="Plus Jakarta Sans">Narnaul Clinic</text>
  </svg></div>`;
};

const cityList = (list = cities) => `<ul class="city-list">${list.slice().sort((a, b) => a.km - b.km).map(c => `<li><a href="{R}${cityUrl(c)}">${esc(c.name)} <span>~${c.km} km</span></a></li>`).join('')}</ul>`;


// Speech-sound audiogram ("speech banana"), x = log frequency, y = dB HL
const SOUNDS = [['z', 250, 22], ['v', 300, 26], ['j', 300, 30], ['m', 300, 35], ['d', 450, 30], ['b', 400, 34], ['n', 500, 38], ['ng', 600, 40], ['u', 450, 44], ['e', 700, 42], ['l', 650, 48], ['i', 900, 50], ['o', 1000, 54], ['a', 1100, 55], ['r', 1300, 48], ['p', 1600, 36], ['h', 1800, 30], ['g', 2000, 40], ['ch', 2400, 44], ['sh', 2800, 46], ['k', 3000, 33], ['f', 4500, 20], ['s', 5500, 24], ['th', 6200, 15]];
const bx = f => 60 + (Math.log2(f / 250) / 5) * 500;
const by = db => 40 + (db + 10) / 130 * 300;
const speechBanana = () => `<svg viewBox="0 0 600 380" role="img" aria-label="Audiogram showing where speech sounds fall by pitch and loudness">
  ${[0, 20, 40, 60, 80, 100, 120].map(d => `<line x1="60" x2="560" y1="${by(d)}" y2="${by(d)}" class="bg-l"/><text x="50" y="${by(d) + 4}" text-anchor="end" class="bg-t">${d}</text>`).join('')}
  ${[250, 500, 1000, 2000, 4000, 8000].map(f => `<line y1="${by(-10)}" y2="${by(120)}" x1="${bx(f)}" x2="${bx(f)}" class="bg-l"/><text x="${bx(f)}" y="28" text-anchor="middle" class="bg-t">${f >= 1000 ? f / 1000 + 'k' : f}</text>`).join('')}
  <text x="310" y="12" text-anchor="middle" class="bg-t">Pitch (Hz) →</text><text x="14" y="${by(55)}" class="bg-t" transform="rotate(-90 14 ${by(55)})" text-anchor="middle">Loudness (dB HL) ↓ softer–louder</text>
  <path d="M${bx(250)} ${by(18)} C ${bx(700)} ${by(22)}, ${bx(2500)} ${by(10)}, ${bx(6800)} ${by(10)} L ${bx(6800)} ${by(32)} C ${bx(3000)} ${by(52)}, ${bx(800)} ${by(64)}, ${bx(250)} ${by(42)} Z" class="banana-shape"/>
  <path id="lossArea" d="" class="loss-area"/>
  <path id="lossLine" d="" class="loss-line"/>
  ${SOUNDS.map(([t, f, d]) => `<g class="snd" data-f="${f}" data-db="${d}"><circle cx="${bx(f).toFixed(1)}" cy="${by(d).toFixed(1)}" r="15"/><text x="${bx(f).toFixed(1)}" y="${(by(d) + 5).toFixed(1)}" text-anchor="middle">${t}</text></g>`).join('')}
</svg>`;

// ============================================================
//  HOME
// ============================================================
const symptoms = [
  ['I often ask people to repeat themselves', 'बार-बार "क्या कहा?" पूछना'],
  ['Family says my TV or phone volume is too loud', 'टीवी की आवाज़ तेज़ रखना'],
  ['I hear people talking but can\'t understand the words', 'आवाज़ आती है पर शब्द साफ़ नहीं'],
  ['Conversations in crowds, weddings or markets are hard', 'भीड़ या शादी में बात समझ नहीं आती'],
  ['I have ringing or buzzing in my ears', 'कान में सीटी या भनभनाहट'],
  ['I struggle to hear on phone calls', 'फ़ोन पर सुनने में दिक्कत'],
  ['Women\'s and children\'s voices are hardest to hear', 'बच्चों/महिलाओं की आवाज़ कम सुनाई देना'],
];

const homeBody = `
<section class="hero"><div class="wrap hero-grid">
  <div>
    <span class="eyebrow rv">Audiologist-led hearing clinic · Narnaul</span>
    <h1 class="rv">Hearing Aid Clinic in Narnaul — <span class="wave-word">hear every word<svg viewBox="0 0 300 20" preserveAspectRatio="none" aria-hidden="true"><path d="M2 12 Q 20 2 38 12 T 74 12 T 110 12 T 146 12 T 182 12 T 218 12 T 254 12 T 298 12" fill="none" stroke="#f5b53f" stroke-width="4" stroke-linecap="round"/></svg></span> again.</h1>
    <p class="hero-hi hi rv">अब हर आवाज़ साफ़ सुनिए — कान की जाँच और कान की मशीन, एक ही जगह।</p>
    <p class="lead rv" data-answer>Personal hearing test by <strong>Audiologist ${esc(site.owner)}</strong>, honest advice and the latest digital hearing aids — tried before you buy. For families in Narnaul, Mahendragarh, Rewari, Charkhi Dadri and every town within 100 km.</p>
    <div class="rv">${ctaRow()}</div>
    <ul class="chips rv">
      <li>${I.shield}Audiologist, not a salesman</li>
      <li>${I.ear}Trial before you buy</li>
      <li>${I.aid}All leading brands</li>
      <li>${I.pin}Serving 100 km around Narnaul</li>
    </ul>
  </div>
  <div class="hero-visual rv" aria-hidden="true">
    <div class="rings"><span></span><span></span><span></span><span></span></div>
    <div class="hero-core">
      <svg class="hero-aid" viewBox="0 0 200 200" aria-hidden="true"><defs><linearGradient id="ha" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#cfe9e6"/></linearGradient></defs><path d="M92 38c30 0 46 24 46 52v30c0 12-9 20-20 20h-8" fill="none" stroke="#f5b53f" stroke-width="5" stroke-linecap="round"/><rect x="58" y="44" width="52" height="108" rx="26" fill="url(#ha)"/><rect x="72" y="62" width="24" height="7" rx="3.5" fill="#0a8a82"/><circle cx="84" cy="132" r="5" fill="#0a8a82" opacity=".5"/><path d="M110 140c-2 28 12 40 34 40" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/><ellipse cx="152" cy="180" rx="15" ry="11" fill="#fff" opacity=".9"/></svg>
      <div class="eq">${'<i></i>'.repeat(9)}</div>
    </div>
    <div class="float float--a"><span class="ic">${I.test}</span><span><b>Same-day report</b>Audiogram explained</span></div>
    <a class="float float--c" href="#hearing-check" tabindex="-1"><span class="ic">${I.ear}</span><span><b>2-min hearing check</b>Try it online →</span></a>
    <a class="float float--d" href="#audiologist" tabindex="-1"><img src="{R}assets/img/pankaj-choudhary-avatar.webp" alt="" width="44" height="44"><span><b>Pankaj Choudhary</b>Your audiologist</span></a>
    <div class="float float--b"><span class="ic">${I.heart}</span><span><b>Follow-up support</b>Fine-tuning after fitting</span></div>
  </div>
</div></section>

<div class="marquee" aria-label="Towns we serve"><div class="marquee-track">${[...cities, ...cities].map(c => `<a href="{R}${cityUrl(c)}">${esc(c.name)}</a>`).join('')}</div></div>

<section class="stats" aria-label="Hearing loss facts"><div class="wrap stats-grid">
  <div class="stat rv"><b data-count="1.5">1.5</b><span>billion people worldwide live with some hearing loss</span></div>
  <div class="stat rv"><b>430<small>M</small></b><span>have hearing loss that needs rehabilitation such as hearing aids</span></div>
  <div class="stat rv"><b>2.5<small>B</small></b><span>people projected to have some hearing loss by 2050</span></div>
  <p class="stat-src rv">Source: <a href="https://www.who.int/news-room/fact-sheets/detail/deafness-and-hearing-loss" target="_blank" rel="noopener">World Health Organization — Deafness and hearing loss fact sheet</a></p>
</div></section>

<section class="sec" id="signs"><div class="wrap check-grid">
  <div>
    <div class="sec-head rv"><span class="eyebrow">30-second self check</span><h2>Is it time for a <em class="mark">hearing test?</em></h2><p class="lead">Hearing loss creeps in slowly — most people wait 7 to 10 years before getting help. Tick what sounds familiar.</p></div>
    <div class="checks rv" id="symptoms">${symptoms.map(([e, h], i) => `<label><input type="checkbox" name="s${i}"><span class="box">${I.check}</span><span>${esc(e)}<small class="hi">${h}</small></span></label>`).join('')}</div>
  </div>
  <aside class="meter-card rv" aria-live="polite">
    <span class="eyebrow">Your result</span>
    <div class="meter-score" id="meterScore">0<small> / ${symptoms.length}</small></div>
    <div class="meter"><i id="meterBar"></i></div>
    <p class="meter-msg" id="meterMsg">Tick the situations that sound familiar.</p>
    <div class="btn-row"><a class="btn btn--cta" href="{R}contact/#book">${I.cal}Book Hearing Test</a><a class="btn btn--wa" href="${wa('Hello, I did the self check on your website and want a hearing test.')}" target="_blank" rel="noopener">${I.wa}Ask on WhatsApp</a></div>
  </aside>
</div></section>

<section class="sec sec--white" id="services"><div class="wrap">
  <div class="sec-head rv"><span class="eyebrow">What we do</span><h2>Complete hearing &amp; speech care <em class="mark">under one roof</em></h2><p class="lead">From the first hearing test to lifelong hearing aid support — every step is handled personally by a qualified audiologist.</p></div>
  ${serviceCards()}
</div></section>

<section class="sec sec--ink" id="hearing-check"><div class="wrap tone">
  <div class="rv">
    <span class="eyebrow">Free online hearing check</span>
    <h2>Test your hearing at home in <em class="mark">2 minutes</em></h2>
    <p class="lead">Put on headphones, sit in a quiet room and set your volume to a comfortable level. You will hear soft beeps at six pitches — from deep to very high. Tell us if you hear each one.</p>
    <ul class="ticks" style="color:#cfe0ec"><li>Uses the same frequencies as a clinical audiogram (250 Hz – 8 kHz)</li><li>High-pitch loss is the most common type — and the first to go unnoticed</li><li>Only a screening — confirm with a clinical test</li></ul>
  </div>
  <div class="tone-box rv" id="toneTest">
    <div class="tone-viz" aria-hidden="true">${'<i></i>'.repeat(48)}</div>
    <div class="freqs">${[250, 500, 1000, 2000, 4000, 8000].map(f => `<div class="freq"><b>${f >= 1000 ? f / 1000 + 'k' : f}</b>Hz</div>`).join('')}</div>
    <div class="tone-ctl">
      <button class="btn btn--cta" id="toneStart" type="button">▶ Start test</button>
      <button class="btn btn--light" id="toneYes" type="button" disabled><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>I heard it</button>
      <button class="btn btn--ghost" id="toneNo" type="button" disabled style="--fg:#fff;border-color:rgba(255,255,255,.4)"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>Not heard</button>
      <button class="btn btn--ghost" type="button" data-replay style="--fg:#cfe0ec;border-color:transparent"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4v5h5"/></svg>Replay</button>
    </div>
    <p class="tone-status" id="toneStatus" aria-live="polite">Press <b>Start test</b> when you are ready.</p>
    <div id="toneCta" hidden class="btn-row"><a class="btn btn--cta" href="{R}contact/#book">${I.cal}Book clinical hearing test</a><a class="btn btn--wa" href="${wa('Hello, I took the online hearing check on your website. I want a full hearing test.')}" target="_blank" rel="noopener">${I.wa}WhatsApp us</a></div>
    <p class="tone-note">This online check is for awareness only and is not a medical diagnosis. Results depend on your device, headphones and surroundings.</p>
  </div>
</div></section>

<section class="sec" id="what-you-miss"><div class="wrap banana-grid">
  <div>
    <div class="sec-head rv"><span class="eyebrow">See your hearing</span><h2>What does hearing loss <em class="mark">take away?</em></h2>
    <p class="lead">Every speech sound sits at a pitch and loudness. Soft high-pitched sounds like <b>s, f, th</b> disappear first — so words like <i>“fish”</i> start sounding like <i>“is”</i>. Move the slider to see what a typical age-related hearing loss removes.</p></div>
    <div class="banana-ctl rv">
      <label for="lossRange">Degree of hearing loss: <b id="lossLabel">Normal hearing</b></label>
      <input type="range" id="lossRange" min="0" max="85" value="0" step="1">
      <div class="scale"><span>Normal</span><span>Mild</span><span>Moderate</span><span>Severe</span></div>
      <p id="lossMiss" class="miss" aria-live="polite">You can hear all everyday speech sounds.</p>
      <a class="btn btn--cta" href="{R}hearing-test/">${I.test}Find your real audiogram</a>
    </div>
  </div>
  <div class="banana rv">${speechBanana()}</div>
</div></section>

<section class="sec" id="hearing-aids"><div class="wrap">
  <div class="sec-head rv"><span class="eyebrow">Hearing aid technology</span><h2>The right hearing aid is the one <em class="mark">made for your ears</em></h2><p class="lead">We fit every major style — from powerful behind-the-ear models to practically invisible in-canal devices — and program each one to your audiogram.</p></div>
  ${stylesExplorer(esc)}
  <div class="types">
    ${[
      ['Rechargeable', 'No tiny batteries. Charge overnight, hear all day.', '<rect x="12" y="22" width="36" height="22" rx="5"/><path d="M48 30h4v6h-4M30 26l-6 8h8l-6 8"/>'],
      ['Bluetooth', 'Stream phone calls, TV and bhajans directly into your hearing aids.', '<path d="M22 20l20 20-10 10V10l10 10-20 20"/>'],
      ['AI & Noise Reduction', 'Clearer speech in crowded markets, weddings and family gatherings.', '<path d="M8 32h6l4-10 6 20 6-28 6 28 6-20 4 10h6"/>'],
    ].map(([h, p, svg]) => `<div class="type rv"><svg viewBox="0 0 60 60" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${svg}</svg><div><h3>${h}</h3><p>${p}</p></div></div>`).join('')}
  </div>
  <div class="brands rv" aria-label="Hearing aid brands">${['Signia', 'Phonak', 'Oticon', 'ReSound', 'Widex', 'Starkey', 'Unitron', 'Bernafon'].map(b => `<span>${b}</span>`).join('')}</div>
  <div style="text-align:center;margin-top:36px" class="rv"><a class="btn btn--cta btn--lg" href="${wa('Hello, please share hearing aid options and prices.')}" target="_blank" rel="noopener">${I.wa}Get hearing aid price on WhatsApp</a></div>
</div></section>

<section class="sec sec--white" id="journey"><div class="wrap">
  <div class="sec-head center rv"><span class="eyebrow">Your hearing journey</span><h2>Four simple steps to <em class="mark">better hearing</em></h2></div>
  <div class="steps">${[
    ['Book', 'Call, WhatsApp or book online. Choose a time that suits you.'],
    ['Test', 'Complete hearing test by the audiologist with a same-day explanation.'],
    ['Try', 'Experience suitable hearing aids before deciding — no pressure.'],
    ['Thrive', 'Fitting, fine-tuning and follow-up support for years to come.'],
  ].map(([h, p], i) => `<div class="step rv"><div class="n">${i + 1}</div><h3>${h}</h3><p>${p}</p></div>`).join('')}</div>
  <div class="rv center-row">${ctaRow(false, 'Start with Step 1')}</div>
</div></section>

<section class="sec" id="audiologist"><div class="wrap doc">
  <div class="doc-photo rv">
    ${photo()}
    <div class="doc-badge"><b>${esc(site.owner)}</b><span>${esc(site.ownerTitle)}${site.qualification ? ' · ' + esc(site.qualification) : ''} · Narnaul</span></div>
  </div>
  <div class="rv">
    <span class="eyebrow">Meet your audiologist</span>
    <h2>Care from a hearing specialist who <em class="mark">listens first</em></h2>
    <p class="lead">At Apna Speech &amp; Hearing, you are not handed over to a sales counter. Audiologist ${esc(site.owner)} personally tests your hearing, explains your audiogram in simple language, and recommends only what you truly need.</p>
    <ul class="ticks">
      <li>Every test performed personally by the audiologist</li>
      <li>Clear explanation in Hindi or English — family members welcome</li>
      <li>Hearing aids recommended for your loss, lifestyle and budget</li>
      <li>Fine-tuning and follow-up support after fitting</li>
    </ul>
    <blockquote class="quote">“Hearing is not just about ears — it is about staying connected to the people you love.”</blockquote>
    <div style="margin-top:28px"><a class="btn btn--ghost" href="{R}about/">More about the clinic →</a></div>
  </div>
</div></section>

<section class="sec sec--ink" id="areas"><div class="wrap areas">
  ${radar()}
  <div>
    <div class="sec-head rv" style="margin-bottom:28px"><span class="eyebrow">Areas we serve</span><h2>One clinic for <em class="mark">every town within 100&nbsp;km</em></h2><p class="lead">Patients travel to our Narnaul clinic from across southern Haryana and northern Rajasthan. Coming from far? We plan your test, trial and fitting in a single visit.</p></div>
    <div class="rv">${cityList(cities.slice().sort((a, b) => a.km - b.km).slice(0, 14))}</div>
    <a class="btn btn--cta rv" href="{R}areas-we-serve/">${I.map}See all ${cities.length} areas</a>
  </div>
</div></section>

${faqBlock(faqsHome, 'Questions patients ask us')}
${bookSection()}
${band()}
`;

layout({
  file: 'index.html',
  title: 'Hearing Aid Clinic in Narnaul | Audiologist Pankaj Choudhary',
  desc: 'Audiologist-led hearing aid clinic in Narnaul. Hearing test, digital hearing aids, speech therapy & tinnitus care by Pankaj Choudhary. Call 91459 07500.',
  keywords: 'hearing aid clinic Narnaul, hearing aid Narnaul, audiologist Narnaul, hearing test Narnaul, kaan ki machine Narnaul, speech therapy Narnaul',
  body: homeBody,
  schema: [faqSchema(faqsHome)],
});

// ============================================================
//  SERVICE PAGES
// ============================================================
const asideCard = (extra = '') => `
<div class="info-card" data-bp>
  <div class="who"><img src="{R}assets/img/pankaj-choudhary-avatar.webp" alt="Audiologist Pankaj Choudhary" width="56" height="56" loading="lazy"><div><b>${esc(site.owner)}</b><span>Audiologist · tests you personally</span></div></div>
  <h2>Book an appointment</h2>
  <dl><dt>Audiologist</dt><dd>${esc(site.owner)}</dd><dt>Phone</dt><dd><a href="${tel}">${esc(site.phoneDisplay)}</a></dd><dt>Clinic</dt><dd>Singhana Road, Narnaul</dd>${extra}</dl>
  <a class="btn btn--cta" href="{R}contact/#book">${I.cal}Book Now</a>
  <a class="btn btn--wa" href="${wa()}" target="_blank" rel="noopener">${I.wa}WhatsApp</a>
</div>`;

const LINKS = [
  ['hearing test', '{R}hearing-test/'], ['hearing aids', '{R}hearing-aids/'], ['speech therapy', '{R}speech-therapy/'],
  ['tinnitus', '{R}tinnitus-treatment/'], ['newborn', '{R}child-hearing-test/'], ['repair', '{R}hearing-aid-repair/'],
];
const linksFor = self => LINKS.filter(([, h]) => !h.includes(`}${self}/`));
const answerBox = (txt, label = 'Quick answer') => `<div class="answer"><span>${label}</span><p>${esc(txt)}</p></div>`;

const fromLegacyService = s => ({
  title: s.title, description: s.meta, h1: s.h1, answer: s.intro.split('. ').slice(0, 2).join('. ') + '.', intro: [s.intro],
  sections: s.sections.map(([h, items]) => items.length > 1 ? { h2: h, bullets: items.map(strip) } : { h2: h, paras: [strip(items[0])] }),
  faqs: s.faqs, related: services.filter(o => o.slug !== s.slug).slice(0, 3).map(o => o.slug), steps: [],
});

for (const s of services) {
  const c = loadContent(ROOT, 'services', s.slug) || fromLegacyService(s);
  const links = linksFor(s.slug);
  const related = (c.related || []).map(r => services.find(o => o.slug === r)).filter(Boolean);
  const steps = c.steps && c.steps.length ? c.steps : [['Book', 'Call or WhatsApp to fix a time.'], ['Assess', 'The audiologist checks and explains.'], ['Plan', 'A plan that fits your needs and budget.'], ['Follow up', 'Review visits to fine-tune.']];
  const body = `
<section class="page-hero page-hero--svc"><div class="wrap">
  <nav class="crumbs" aria-label="Breadcrumb"><ol><li><a href="{R}">Home</a></li><li aria-current="page">${esc(c.short || s.short)}</li></ol></nav>
  <div class="hero-grid">
    <div>
      <span class="eyebrow">${esc(s.name)} · Narnaul</span>
      <h1>${esc(c.h1)}</h1>
      <p class="hero-hi hi">${esc(c.hi || s.hi)} — नारनौल</p>
      ${answerBox(c.answer)}
      ${ctaRow()}
    </div>
    <div class="svc-visual">
      ${serviceArt[s.slug] || ''}
      <ol class="steps-mini">${steps.map(([h, p], i) => `<li><span>${i + 1}</span><div><b>${esc(h)}</b>${esc(p)}</div></li>`).join('')}</ol>
    </div>
  </div>
</div></section>
<section class="sec sec--white" style="padding-top:clamp(48px,6vw,80px)"><div class="wrap layout">
  <article class="prose">
    ${(c.intro || []).map(p => `<p class="lead-p">${rich(esc, p, links)}</p>`).join('')}
    ${sectionsHtml(esc, c.sections, links)}
    ${s.slug === 'hearing-aids' ? stylesExplorer(esc, { title: 'Hearing aid styles compared: where each one sits' }) : ''}
    <div class="inline-cta"><div><b>Have a question about ${esc((c.short || s.short).toLowerCase())}?</b><span>Ask the audiologist on WhatsApp — reply in Hindi or English.</span></div><a class="btn btn--wa" href="${wa(`Hello, I have a question about ${s.name}.`)}" target="_blank" rel="noopener">${I.wa}Ask now</a></div>
  </article>
  <aside class="aside">${tocHtml(esc, c.sections, [['FAQs', 'faq']])}${asideCard()}</aside>
</div></section>
${faqBlock(c.faqs, `${esc(c.short || s.short)}: questions people ask`)}
<section class="sec" style="padding-bottom:0"><div class="wrap"><div class="sec-head"><span class="eyebrow">Related care</span><h2>You may also need</h2></div>
  <div class="grid3">${related.map(o => `<article class="card"><div class="ic">${I[o.icon]}</div><span class="hi">${o.hi}</span><h3>${esc(o.name)}</h3><p>${esc(o.desc)}</p><a class="more stretch" href="{R}${o.slug}/">Read more</a></article>`).join('')}</div>
</div></section>
${bookSection()}`;
  layout({
    file: `${s.slug}/index.html`, title: c.title, desc: c.description, cur: s.slug, body, kind: 'service',
    keywords: (c.keywords || []).join(', '),
    schema: [
      crumbSchema([['Home', ''], [c.short || s.short, `${s.slug}/`]]),
      faqSchema(c.faqs),
      { '@type': 'MedicalWebPage', '@id': `${site.domain}/${s.slug}/#medpage`, url: `${site.domain}/${s.slug}/`, name: c.h1, lastReviewed: TODAY, reviewedBy: { '@id': PERSON_ID }, about: { '@type': 'MedicalProcedure', name: s.name } },
      { '@type': 'Service', '@id': `${site.domain}/${s.slug}/#service`, name: s.name, serviceType: s.name, description: s.desc, provider: { '@id': ORG_ID }, areaServed: [{ '@type': 'City', name: 'Narnaul' }, ...cities.map(x => ({ '@type': 'City', name: x.name }))] },
    ],
  });
}

// ============================================================
//  CITY PAGES
// ============================================================
const fromLegacyCity = c => ({
  title: `Hearing Aid Clinic near ${c.name} | Hearing Test`, description: `Hearing aid clinic near ${c.name} (~${c.km} km). Hearing test, hearing aids & speech therapy by Audiologist Pankaj Choudhary, Narnaul. Call 91459 07500.`,
  h1: `Hearing Aids & Hearing Test for ${c.name}`, answer: c.blurb, hindiLine: `${c.hi} के लिए कान की जाँच और कान की मशीन`, intro: [c.blurb], sections: [],
  travel: { km: c.km, minutes: c.min, byRoad: c.route }, localAreas: c.areas, faqs: [], related: c.nearby.map(n => bySlug[n] && bySlug[n].slug).filter(Boolean),
});

cities.forEach(c => {
  const cc = loadContent(ROOT, 'cities', c.slug) || fromLegacyCity(c);
  const t = cc.travel || {};
  const near = (cc.related || []).map(r => cities.find(x => x.slug === r)).filter(Boolean);
  const links = LINKS.slice();
  const travelId = 'getting-here';
  const body = `
<section class="page-hero page-hero--city"><div class="wrap">
  <nav class="crumbs" aria-label="Breadcrumb"><ol><li><a href="{R}">Home</a></li><li><a href="{R}areas-we-serve/">Areas We Serve</a></li><li aria-current="page">${esc(c.name)}</li></ol></nav>
  <div class="hero-grid">
    <div>
      <span class="eyebrow">${esc(c.name)}, ${esc(c.state)} · ~${c.km} km from clinic</span>
      <h1>${esc(cc.h1)}</h1>
      <p class="hero-hi hi">${esc(cc.hindiLine || '')}</p>
      ${answerBox(cc.answer)}
      ${ctaRow(true, `Book Test from ${esc(c.name)}`)}
    </div>
    <div>${routeCard(esc, c, center)}</div>
  </div>
</div></section>
<section class="sec sec--white" style="padding-top:clamp(48px,6vw,80px)"><div class="wrap layout">
  <article class="prose">
    ${(cc.intro || []).map(p => `<p class="lead-p">${rich(esc, p, links)}</p>`).join('')}
    <section class="blk" id="${travelId}">
      <h2>Getting to the clinic from ${esc(c.name)}</h2>
      <div class="travel">
        ${t.byRoad ? `<div class="tr"><span class="tr-ic">${I.map}</span><div><b>By car / bike</b><p>${esc(t.byRoad)}</p></div></div>` : ''}
        ${t.byBus ? `<div class="tr"><span class="tr-ic">🚌</span><div><b>By bus</b><p>${esc(t.byBus)}</p></div></div>` : ''}
        ${t.byTrain ? `<div class="tr"><span class="tr-ic">🚆</span><div><b>By train</b><p>${esc(t.byTrain)}</p></div></div>` : ''}
        ${t.tip ? `<div class="tr tr--tip"><span class="tr-ic">💡</span><div><b>Tip</b><p>${esc(t.tip)}</p></div></div>` : ''}
      </div>
      <p class="addr"><strong>Clinic address:</strong> ${esc(fullAddr)} · <a href="${mapsLink}" target="_blank" rel="noopener">Open in Google Maps</a></p>
    </section>
    ${sectionsHtml(esc, cc.sections || [], links)}
    ${cc.localAreas && cc.localAreas.length ? `<section class="blk" id="nearby-villages"><h2>Villages and localities around ${esc(c.name)}</h2><ul class="tags">${cc.localAreas.map(a => `<li>${esc(a)}</li>`).join('')}</ul></section>` : ''}
    ${near.length ? `<p class="near">Also close by: ${near.map(n => `<a href="{R}${cityUrl(n)}">hearing care for ${esc(n.name)}</a>`).join(' · ')}</p>` : ''}
  </article>
  <aside class="aside">${tocHtml(esc, cc.sections || [], [['Getting here', travelId], ['FAQs', 'faq']])}${asideCard(`<dt>From ${esc(c.name)}</dt><dd>~${c.km} km · ~${c.min} min</dd>`)}</aside>
</div></section>
${cc.faqs && cc.faqs.length ? faqBlock(cc.faqs, `${esc(c.name)}: questions families ask`) : ''}
${bookSection(c.name)}`;
  layout({
    file: `${cityUrl(c)}index.html`, title: cc.title, desc: cc.description, cur: 'areas', body, kind: 'city', town: c.name,
    keywords: `hearing aid ${c.name}, hearing aid clinic ${c.name}, hearing test ${c.name}, audiologist near ${c.name}, kaan ki machine ${c.name}`,
    schema: [
      crumbSchema([['Home', ''], ['Areas We Serve', 'areas-we-serve/'], [c.name, cityUrl(c)]]),
      ...(cc.faqs && cc.faqs.length ? [faqSchema(cc.faqs)] : []),
      { '@type': 'Service', '@id': `${site.domain}/${cityUrl(c)}#service`, name: `Hearing aids and hearing test for ${c.name}`, serviceType: 'Audiology and hearing aid services', provider: { '@id': ORG_ID }, areaServed: { '@type': 'City', name: c.name, containedInPlace: { '@type': 'AdministrativeArea', name: `${c.district} district, ${c.state}` } } },
    ],
  });
});

// ============================================================
//  AREAS HUB
// ============================================================
const hr = cities.filter(c => c.state === 'Haryana'), rj = cities.filter(c => c.state === 'Rajasthan');
const CORRIDORS = [
  ['North: Mahendragarh – Charkhi Dadri – Bhiwani', 'Families from the north usually come down through Mahendragarh. The road passes Satnali and Kanina side-roads, so patients from these farming belts often share a car with relatives heading to Narnaul for other work and fit the hearing appointment into the same day.', ['Mahendragarh', 'Satnali', 'Kanina', 'Charkhi Dadri', 'Bhiwani', 'Loharu']],
  ['East: Rewari – Ateli – Bawal – Dharuhera', 'From the Ahirwal side, the Rewari–Narnaul highway through Ateli is the direct way in, and trains on the Rewari–Narnaul line are an option for those who prefer rail. Industrial towns such as Bawal and Dharuhera send many factory workers who want their hearing checked after years around machines.', ['Ateli', 'Rewari', 'Kosli', 'Bawal', 'Dharuhera', 'Jhajjar']],
  ['South: Nangal Chaudhary – Behror – Kotputli – Neemrana', 'Towns to the south sit close to the Haryana–Rajasthan border and the Delhi–Jaipur highway belt. Crossing into Haryana is a short drive, so parents from Nizampur, Behror and Kotputli often bring children for hearing screening and speech therapy on school holidays.', ['Nizampur', 'Nangal Chaudhary', 'Behror', 'Kotputli', 'Neemrana', 'Mundawar']],
  ['West: Singhana – Khetri – Chirawa – Jhunjhunu', 'Our clinic is on Singhana Road itself, which makes it the natural stop for the Shekhawati side. Patients from Khetri, Buhana, Chirawa, Pilani and Jhunjhunu drive in on the Singhana road, and many ex-servicemen from this region come for noise-related hearing checks.', ['Singhana', 'Buhana', 'Khetri', 'Neem Ka Thana', 'Chirawa', 'Pilani', 'Jhunjhunu']],
];
layout({
  file: 'areas-we-serve/index.html', cur: 'areas',
  title: 'Areas We Serve | Hearing Aid Clinic within 100 km of Narnaul',
  desc: `Apna Speech & Hearing serves ${cities.length}+ towns within 100 km of Narnaul — Mahendragarh, Rewari, Charkhi Dadri, Bhiwani, Kotputli, Behror, Jhunjhunu and more.`,
  body: `
<section class="page-hero"><div class="wrap">
  <nav class="crumbs" aria-label="Breadcrumb"><ol><li><a href="{R}">Home</a></li><li aria-current="page">Areas We Serve</li></ol></nav>
  <div class="sec-head" style="margin-bottom:0"><span class="eyebrow">Service area</span><h1>Hearing care for every town <em class="mark">within 100&nbsp;km of Narnaul</em></h1><p class="lead">Our clinic is on Singhana Road, Narnaul — at the meeting point of southern Haryana and northern Rajasthan. Find your town below for directions, travel time and local information.</p>${ctaRow()}</div>
</div></section>
<section class="sec sec--ink"><div class="wrap areas">${radar()}
  <div><h2>Haryana</h2>${cityList(hr)}<h2 style="margin-top:28px">Rajasthan</h2>${cityList(rj)}</div>
</div></section>
<section class="sec sec--white"><div class="wrap">
  <div class="sec-head"><span class="eyebrow">By road corridor</span><h2>Find the route that brings you to Narnaul</h2><p class="lead">Most patients reach Singhana Road along one of four road corridors. Pick yours to see local travel options, nearby villages and questions families from that town usually ask.</p></div>
  <div class="grid2">${CORRIDORS.map(([h, p, list]) => `<article class="card corridor"><h3>${h}</h3><p>${p}</p><ul class="tags">${list.map(n => bySlug[n]).filter(Boolean).map(c => `<li><a href="{R}${cityUrl(c)}">${esc(c.name)} · ~${c.km} km</a></li>`).join('')}</ul></article>`).join('')}</div>
</div></section>
${bookSection()}`,
  schema: [crumbSchema([['Home', ''], ['Areas We Serve', 'areas-we-serve/']]),
    { '@type': 'ItemList', name: 'Towns served by Apna Speech & Hearing Clinic', itemListElement: cities.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, url: `${site.domain}/${cityUrl(c)}` })) }],
});

// ============================================================
//  ABOUT
// ============================================================
layout({
  file: 'about/index.html', cur: 'about', ogType: 'profile',
  title: 'About Audiologist Pankaj Choudhary | Narnaul Clinic',
  desc: 'Meet Audiologist Pankaj Choudhary of Apna Speech & Hearing Clinic, Narnaul — personal hearing tests, honest hearing aid advice and long-term care.',
  body: `
<section class="page-hero"><div class="wrap">
  <nav class="crumbs" aria-label="Breadcrumb"><ol><li><a href="{R}">Home</a></li><li aria-current="page">About</li></ol></nav>
  <div class="doc">
    <div class="doc-photo">${photo('eager')}<div class="doc-badge"><b>${esc(site.owner)}</b><span>${esc(site.ownerTitle)}${site.qualification ? ' · ' + esc(site.qualification) : ''}</span></div></div>
    <div>
      <span class="eyebrow">About the clinic</span>
      <h1>Hearing care that is <em class="mark">personal, honest</em> and close to home</h1>
      <p class="lead">Apna Speech &amp; Hearing Clinic was started by Audiologist ${esc(site.owner)} with one simple belief: people in Narnaul and the surrounding towns deserve the same quality of hearing care as big cities — without the long travel, the crowds or the sales pressure.</p>
      <!-- TODO: add 2–3 lines about Pankaj's education, registration (RCI no.), years of experience and previous hospitals. This is important for Google E-E-A-T. -->
      ${ctaRow(false)}
    </div>
  </div>
</div></section>
<section class="sec sec--white"><div class="wrap">
  <div class="sec-head center"><span class="eyebrow">Our promise</span><h2>What you can expect from us</h2></div>
  <div class="grid3">${[
    [I.shield, 'Test first, always', 'No hearing aid is recommended without a complete hearing test and a clear explanation of the results.'],
    [I.ear, 'Try before you buy', 'Hear the difference in real situations before you spend money on any device.'],
    [I.heart, 'Support for years', 'Fine-tuning, cleaning, servicing and repair — we stay with you after the fitting.'],
    [I.user, 'Family-friendly', 'Hearing loss affects the whole family, so family members are always welcome in counselling.'],
    [I.speech, 'Speech under one roof', 'Hearing and speech go together. Children and adults get both assessments in one place.'],
    [I.pin, 'Easy to reach', 'On Singhana Road, Narnaul — convenient for Haryana and Rajasthan patients alike.'],
  ].map(([ic, h, p]) => `<article class="card"><div class="ic">${ic}</div><h3>${h}</h3><p>${p}</p></article>`).join('')}</div>
</div></section>
<section class="sec"><div class="wrap layout"><article class="prose">
  <h2>How a first visit works</h2>
  <p>Your first visit begins with a conversation: what you find difficult, where it happens and how long it has been going on. The audiologist then examines the ears and carries out a <a href="{R}hearing-test/">complete hearing test</a> in a quiet room. Results are drawn on an audiogram and explained page by page, so you and your family understand exactly which sounds are being missed.</p>
  <p>If <a href="{R}hearing-aids/">hearing aids</a> can help, you hear the difference with a trial device before any decision. If the problem needs medicine or a procedure, you are referred to an ENT doctor instead. Children with delayed speech are guided towards <a href="{R}child-hearing-test/">a child hearing test</a> and <a href="{R}speech-therapy/">speech therapy</a>, and adults bothered by ringing get a plan for <a href="{R}tinnitus-treatment/">tinnitus management</a>.</p>
  <h2>Who comes to the clinic</h2>
  <p>Patients come from Narnaul town and from <a href="{R}areas-we-serve/">towns up to about 100 km away</a> in Haryana and Rajasthan: retired soldiers, farmers, factory workers, teachers, homemakers and school children. Many arrive with a son or daughter who has noticed the TV getting louder. Whoever you are, the aim is the same — clear speech, comfortable listening and a device you actually enjoy wearing.</p>
</article></div></section>
${band()}`,
  schema: [crumbSchema([['Home', ''], ['About', 'about/']]), { '@type': 'AboutPage', mainEntity: { '@id': PERSON_ID } }],
});

// ============================================================
//  CONTACT
// ============================================================
layout({
  file: 'contact/index.html', cur: 'contact',
  title: 'Contact & Book a Hearing Test | Narnaul Clinic',
  desc: `Book a hearing test in Narnaul. Call or WhatsApp ${site.phoneDisplay}. Opposite Krishna Dental Hospital, Keshav Nagar, Singhana Road, Narnaul 123001.`,
  body: `
<section class="page-hero" style="padding-bottom:0"><div class="wrap">
  <nav class="crumbs" aria-label="Breadcrumb"><ol><li><a href="{R}">Home</a></li><li aria-current="page">Contact</li></ol></nav>
  <div class="sec-head" style="margin-bottom:0"><span class="eyebrow">Contact &amp; directions</span><h1>Book your hearing test <em class="mark">in under a minute</em></h1><p class="lead">Call, WhatsApp or use the form below. We will confirm a time that suits you.</p>${ctaRow()}</div>
</div></section>
${bookSection()}
<section class="sec sec--white"><div class="wrap layout"><article class="prose">
  <h2>Finding the clinic in Narnaul</h2>
  <p>Apna Speech &amp; Hearing Clinic is on Singhana Road in Narnaul, inside Keshav Nagar near Canal Colony. Turn into Gali No. 5; the clinic is directly opposite Krishna Dental Hospital, which is the easiest landmark to ask for. Visitors coming from Singhana or Khetri stay on the same road, while those arriving from Rewari, Mahendragarh or Nangal Chaudhary cross town towards Singhana Road.</p>
  <h2>What to bring to your appointment</h2>
  <ul><li>Any old hearing test reports or audiograms</li><li>Your current hearing aid, charger or batteries, if you use one</li><li>A list of medicines you take regularly</li><li>A family member — two pairs of ears help remember the advice</li></ul>
  <h2>Calling from another town</h2>
  <p>If you are travelling from Rajasthan or from the far side of the district, call or send a WhatsApp message a day before. Tell us your town, the main problem and whether you already use a hearing aid. That lets the audiologist keep enough time for a full test, counselling and a trial in one sitting, so nobody has to make the journey twice. Elderly patients can send a family member's number as well, and the confirmation call will go to whoever finds it easier to talk on the phone.</p>
  <p>Not sure what you need? Read about the <a href="{R}hearing-test/">hearing test</a>, browse <a href="{R}hearing-aids/">hearing aid styles</a>, or check travel details for <a href="{R}areas-we-serve/">your town</a> before you set out.</p>
</article></div></section>`,
  schema: [crumbSchema([['Home', ''], ['Contact', 'contact/']]), { '@type': 'ContactPage', about: { '@id': ORG_ID } }],
});

// ============================================================
//  404
// ============================================================
layout({
  file: '404.html', title: 'Page not found | Apna Speech & Hearing', desc: 'The page you are looking for could not be found.',
  body: `<section class="page-hero"><div class="wrap" style="text-align:center;max-width:720px"><span class="eyebrow">Error 404</span><h1>Sorry, we couldn't <em class="mark">hear</em> that page.</h1><p class="lead">The link may be old. Try the home page or call us directly.</p><div class="btn-row" style="justify-content:center"><a class="btn btn--cta btn--lg" href="/">Go to home page</a><a class="btn btn--ghost btn--lg" href="${tel}">${I.phone}Call us</a></div></div></section>`,
});
pages.pop(); // keep 404 out of sitemap
// 404 is served from any path, so make its links absolute
{ const f = path.join(ROOT, '404.html'); fs.writeFileSync(f, fs.readFileSync(f, 'utf8').replace(/(href|src)="\.\/(?!\/)/g, '$1="/')); }

// ============================================================
//  SEO files
// ============================================================
const prio = u => u === `${site.domain}/` ? '1.0' : services.some(s => u.endsWith(`/${s.slug}/`)) ? '0.9' : u.includes('hearing-aid-clinic-') ? '0.8' : '0.7';
fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map(p => `  <url><loc>${p.url}</loc><lastmod>${TODAY}</lastmod><priority>${prio(p.url)}</priority></url>`).join('\n')}
</urlset>
`);
fs.writeFileSync(path.join(ROOT, 'robots.txt'), `User-agent: *
Allow: /
Disallow: /src/
Disallow: /book.php

Sitemap: ${site.domain}/sitemap.xml
`);
fs.writeFileSync(path.join(ROOT, 'llms.txt'), `# ${site.name}

> Audiologist-led hearing aid clinic in Narnaul, Haryana, India, run by Audiologist ${site.owner}. Hearing tests (audiometry), digital/rechargeable/invisible hearing aids, speech therapy, tinnitus management, child hearing tests and hearing aid repair. Serves patients within about 100 km of Narnaul in Haryana and Rajasthan.

- Phone / WhatsApp: ${site.phoneDisplay}
- Address: ${fullAddr}
- Hours: ${site.hours.label}; ${site.hours.sunday}

## Services
${services.map(s => `- [${s.name}](${site.domain}/${s.slug}/): ${s.desc}`).join('\n')}

## Areas served
${cities.map(c => `- [${c.name}, ${c.state}](${site.domain}/${cityUrl(c)}): ~${c.km} km from the clinic`).join('\n')}

## Other
- [About the audiologist](${site.domain}/about/)
- [Contact and booking](${site.domain}/contact/)
`);
fs.mkdirSync(path.join(ROOT, 'assets/img'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'assets/img/favicon.svg'), FAVICON);
fs.writeFileSync(path.join(ROOT, 'assets/img/logo.svg'), FAVICON);

console.log(`Built ${pages.length} pages + 404, sitemap.xml, robots.txt, llms.txt`);
