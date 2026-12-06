// Inner page renderers (service + city) — content comes from content/*.json written per page.
import fs from 'node:fs';
import path from 'node:path';

export const loadContent = (root, dir, slug) => {
  const f = path.join(root, 'content', dir, `${slug}.json`);
  return fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : null;
};

const slugify = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

// Turn plain text into safe HTML, linking known phrases once.
export const rich = (esc, text, links = []) => {
  let out = esc(text);
  for (let k = 0; k < links.length; k++) {
    const [phrase, href] = links[k];
    const i = out.toLowerCase().indexOf(phrase.toLowerCase());
    if (i > -1 && !out.includes('<a ')) { out = out.slice(0, i) + `<a href="${href}">${out.slice(i, i + phrase.length)}</a>` + out.slice(i + phrase.length); links.splice(k, 1); k--; }
  }
  return out;
};

export const sectionsHtml = (esc, sections, links) => sections.map(s => `
    <section class="blk" id="${slugify(s.h2)}">
      <h2>${esc(s.h2)}</h2>
      ${(s.paras || []).map(p => `<p>${rich(esc, p, links)}</p>`).join('')}
      ${s.bullets && s.bullets.length ? `<ul>${s.bullets.map(b => `<li>${rich(esc, b, links)}</li>`).join('')}</ul>` : ''}
    </section>`).join('');

export const tocHtml = (esc, sections, extra = []) => `
  <nav class="toc" aria-label="On this page"><b>On this page</b><ol>${[...sections.map(s => [s.h2, slugify(s.h2)]), ...extra].map(([t, id]) => `<li><a href="#${id}">${esc(t)}</a></li>`).join('')}</ol></nav>`;

// Compass words for a bearing (degrees from north, clockwise)
export const compass = deg => ['north', 'north-east', 'east', 'south-east', 'south', 'south-west', 'west', 'north-west'][Math.round(((deg % 360) + 360) % 360 / 45) % 8];
export const bearing = (a, b) => {
  const toR = d => d * Math.PI / 180, y = Math.sin(toR(b.lng - a.lng)) * Math.cos(toR(b.lat));
  const x = Math.cos(toR(a.lat)) * Math.sin(toR(b.lat)) - Math.sin(toR(a.lat)) * Math.cos(toR(b.lat)) * Math.cos(toR(b.lng - a.lng));
  return (Math.atan2(y, x) * 180 / Math.PI + 360) % 360;
};

// Unique route visual for each city: town → Narnaul drawn along the real bearing
export const routeCard = (esc, c, center) => {
  const brg = bearing(c, center); // from town to Narnaul
  const W = 520, H = 380, cx = W / 2, cy = H / 2, L = 170;
  const r = (brg - 90) * Math.PI / 180;
  const nx = cx + Math.cos(r) * L, ny = cy + Math.sin(r) * L * .72;
  const tx = cx - Math.cos(r) * L, ty = cy - Math.sin(r) * L * .72;
  const mx = (nx + tx) / 2 + Math.sin(r) * 38, my = (ny + ty) / 2 - Math.cos(r) * 30;
  const lab = (x, y, t, sub, accent) => {
    const below = y >= cy - 40; const ty2 = below ? y + 34 : y - 30;
    const ax = Math.min(W - 70, Math.max(70, x));
    return `<text x="${ax.toFixed(0)}" y="${ty2.toFixed(0)}" text-anchor="middle" class="rc-t${accent ? ' rc-t--a' : ''}">${esc(t)}</text><text x="${ax.toFixed(0)}" y="${(ty2 + 16).toFixed(0)}" text-anchor="middle" class="rc-s">${esc(sub)}</text>`;
  };
  return `<figure class="route-card" aria-label="Route from ${esc(c.name)} to the Narnaul clinic">
  <svg viewBox="0 0 ${W} ${H}" role="img"><title>${esc(c.name)} to Narnaul: about ${c.km} km, ${compass(brg)}</title>
    <defs><pattern id="g-${c.slug}" width="26" height="26" patternUnits="userSpaceOnUse"><path d="M26 0H0V26" fill="none" stroke="rgba(10,138,130,.10)"/></pattern></defs>
    <rect width="${W}" height="${H}" rx="26" fill="url(#g-${c.slug})"/>
    <g class="rc-compass" transform="translate(${W - 44} 44)"><circle r="22"/><path d="M0-15 5 0 0 15-5 0z"/><text y="-26" text-anchor="middle">N</text></g>
    <path d="M${tx.toFixed(1)} ${ty.toFixed(1)} Q ${mx.toFixed(1)} ${my.toFixed(1)} ${nx.toFixed(1)} ${ny.toFixed(1)}" class="rc-path"/>
    <path d="M${tx.toFixed(1)} ${ty.toFixed(1)} Q ${mx.toFixed(1)} ${my.toFixed(1)} ${nx.toFixed(1)} ${ny.toFixed(1)}" class="rc-run"/>
    <circle cx="${tx.toFixed(1)}" cy="${ty.toFixed(1)}" r="9" class="rc-a"/>
    <circle cx="${nx.toFixed(1)}" cy="${ny.toFixed(1)}" r="16" class="rc-pulse"><animate attributeName="r" values="10;24;10" dur="2.4s" repeatCount="indefinite"/></circle>
    <circle cx="${nx.toFixed(1)}" cy="${ny.toFixed(1)}" r="10" class="rc-b"/>
    ${lab(tx, ty, c.name, c.state, false)}
    ${lab(nx, ny, 'Narnaul clinic', 'Singhana Road', true)}
    <g transform="translate(${(0.25 * tx + 0.5 * mx + 0.25 * nx).toFixed(0)} ${(0.25 * ty + 0.5 * my + 0.25 * ny - 30).toFixed(0)})"><rect x="-56" y="-22" width="112" height="44" rx="22" class="rc-pill"/><text y="-2" text-anchor="middle" class="rc-km">~${c.km} km</text><text y="14" text-anchor="middle" class="rc-min">~${c.min} min drive</text></g>
  </svg>
  <figcaption>The clinic is <strong>${compass(brg)}</strong> of ${esc(c.name)} — about ${c.km} km by road.</figcaption>
</figure>`;
};

// Service hero illustrations
export const serviceArt = {
  'hearing-test': `<svg viewBox="0 0 320 220" class="art" aria-hidden="true"><rect x="10" y="10" width="300" height="200" rx="20" class="art-bg"/>${[50, 90, 130, 170].map(y => `<line x1="40" x2="290" y1="${y}" y2="${y}" class="art-grid"/>`).join('')}${[60, 106, 152, 198, 244, 290].map(x => `<line y1="30" y2="190" x1="${x}" x2="${x}" class="art-grid"/>`).join('')}<path d="M60 62 L106 66 L152 78 L198 104 L244 138 L290 150" class="art-line"/><path d="M60 58 L106 62 L152 70 L198 96 L244 126 L290 142" class="art-line2"/>${[[60, 62], [106, 66], [152, 78], [198, 104], [244, 138], [290, 150]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6" class="art-dot"/>`).join('')}<text x="40" y="206" class="art-t">250 Hz</text><text x="290" y="206" class="art-t" text-anchor="end">8 kHz</text></svg>`,
  'hearing-aids': `<svg viewBox="0 0 320 220" class="art" aria-hidden="true"><rect x="10" y="10" width="300" height="200" rx="20" class="art-bg"/><g transform="translate(70 40)"><path d="M40 0c28 0 44 22 44 48v34c0 10-8 18-18 18H52" class="art-wire"/><rect x="10" y="6" width="44" height="96" rx="22" class="art-body"/><rect x="20" y="20" width="24" height="6" rx="3" class="art-btn"/><path d="M52 100c-4 30 10 44 34 46" class="art-wire"/><ellipse cx="98" cy="146" rx="16" ry="12" class="art-dome"/></g><g transform="translate(200 70)"><path d="M10 40c0-22 18-38 40-38s34 14 34 32-14 28-28 32l-18 8c-14 6-28-4-28-20z" class="art-body"/><circle cx="54" cy="36" r="7" class="art-btn"/></g></svg>`,
  'speech-therapy': `<svg viewBox="0 0 320 220" class="art" aria-hidden="true"><rect x="10" y="10" width="300" height="200" rx="20" class="art-bg"/><path d="M40 50h150a16 16 0 0 1 16 16v44a16 16 0 0 1-16 16H90l-26 22v-22H40a16 16 0 0 1-16-16V66a16 16 0 0 1 16-16z" class="art-body"/><text x="115" y="96" text-anchor="middle" class="art-big">आ · मा · पा</text><path d="M150 120h130a16 16 0 0 1 16 16v34a16 16 0 0 1-16 16h-14v20l-24-20h-92a16 16 0 0 1-16-16v-34a16 16 0 0 1 16-16z" class="art-dome"/><text x="215" y="160" text-anchor="middle" class="art-big art-big--d">ba · da · ga</text></svg>`,
  'tinnitus-treatment': `<svg viewBox="0 0 320 220" class="art" aria-hidden="true"><rect x="10" y="10" width="300" height="200" rx="20" class="art-bg"/><path d="M30 80 l12-30 12 60 12-80 12 90 12-70 12 50 12-30" class="art-line"/><path d="M170 120 q20-30 40 0 t40 0 t40 0" class="art-line2"/><path d="M170 150 q20-18 40 0 t40 0 t40 0" class="art-line2" opacity=".6"/><text x="80" y="180" text-anchor="middle" class="art-t">ringing</text><text x="230" y="180" text-anchor="middle" class="art-t">calmer</text><path d="M140 100h20m-8-8 8 8-8 8" class="art-line"/></svg>`,
  'child-hearing-test': `<svg viewBox="0 0 320 220" class="art" aria-hidden="true"><rect x="10" y="10" width="300" height="200" rx="20" class="art-bg"/>${[['0–3 m', 'startles at loud sounds'], ['6 m', 'turns to voices'], ['12 m', 'first words'], ['24 m', '2-word phrases']].map(([a, b], i) => `<g transform="translate(40 ${44 + i * 40})"><circle r="11" class="art-dot"/><text x="24" y="5" class="art-big art-big--s">${a}</text><text x="92" y="5" class="art-t">${b}</text></g>`).join('')}<line x1="40" x2="40" y1="55" y2="152" class="art-wire" stroke-dasharray="4 5"/></svg>`,
  'hearing-aid-repair': `<svg viewBox="0 0 320 220" class="art" aria-hidden="true"><rect x="10" y="10" width="300" height="200" rx="20" class="art-bg"/><g transform="translate(60 50)"><rect x="0" y="0" width="44" height="96" rx="22" class="art-body"/><path d="M30 0c26 0 40 20 40 44v24" class="art-wire"/></g><g transform="translate(170 60) rotate(30)"><rect x="0" y="0" width="16" height="110" rx="6" class="art-dome"/><circle cx="8" cy="-6" r="16" class="art-line2"/></g><text x="160" y="196" text-anchor="middle" class="art-t">clean · re-tube · re-program</text></svg>`,
};
