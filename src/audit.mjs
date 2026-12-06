// SEO quality gate — run after build:  node src/audit.mjs
// Adapted from the Mahadev project audit (lib/audit.ts). Every page must score 100.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { cities, services } from './data.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const svcSlugs = services.map(s => s.slug);

const GATES = {
  title: [30, 60], desc: [110, 160], answer: [35, 70],
  minWords: { home: 800, service: 1000, city: 700, hub: 400, trust: 250 },
  minFaqs: { home: 5, service: 5, city: 5, hub: 0, trust: 0 },
  maxSim: { home: 1, service: 0.3, city: 0.3, hub: 1, trust: 1 },
  minLinks: { home: 8, service: 3, city: 3, hub: 10, trust: 3 },
};
const WEIGHTS = { title: 8, desc: 8, answer: 6, words: 16, faq: 8, unique: 20, facts: 14, links: 6, nap: 6, schema: 4, h1: 4 };

const BANNED = [
  [/\b\d+\+?\s*(years?|yrs)\b.{0,20}\b(experience|in business|of service)/i, 'experience years'],
  [/\b(trusted by|served|over|more than)\s+\d[\d,]*\+?\s+(customers|clients|patients|families|people)\b/i, 'customer counts'],
  [/\b\d(\.\d)?\s*\/\s*5\b|\b5[- ]star\b|\bgoogle rated\b|\brated\s+\d/i, 'ratings'],
  [/\b(#1|number one|no\.\s?1)\b|\bbest (hearing|audiologist|clinic)/i, 'superlative'],
  [/₹\s?\d|\bINR\s?\d|\bRs\.?\s?\d/i, 'hard price'],
  [/\bfree (hearing )?(test|check-?up|trial|consultation)\b/i, 'free offer'],
  [/\bcures?\b(?! for)|100% (cure|recovery)/i, 'cure claim'],
];

const decode = s => s.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&nbsp;/g, ' ');
const textOf = h => decode(h.replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<style[\s\S]*?<\/style>/g, ' ').replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
const words = t => t.split(/\s+/).filter(Boolean);

// Remove every element carrying data-bp (shared boilerplate) so only page-specific content is scored.
const stripBp = html => {
  let out = html, m;
  const re = /<(section|div|aside|nav)\b[^>]*\sdata-bp\b[^>]*>/;
  while ((m = re.exec(out))) {
    const tag = m[1]; let depth = 0, i = m.index;
    const tre = new RegExp(`<\\/?${tag}\\b[^>]*>`, 'g'); tre.lastIndex = i;
    let t;
    while ((t = tre.exec(out))) { depth += t[0][1] === '/' ? -1 : 1; if (depth === 0) { out = out.slice(0, m.index) + out.slice(tre.lastIndex); break; } }
    if (depth !== 0) break;
  }
  return out;
};
const shingles = (t, n = 3) => { const w = words(t.toLowerCase().replace(/[^a-z0-9\s]/g, ' ')); const s = new Set(); for (let i = 0; i + n <= w.length; i++) s.add(w.slice(i, i + n).join(' ')); return s; };
const jaccard = (a, b) => { if (!a.size || !b.size) return 0; let i = 0; for (const x of a) if (b.has(x)) i++; return i / (a.size + b.size - i); };

const pages = [];
const add = (file, kind, town) => { const f = path.join(ROOT, file); if (fs.existsSync(f)) pages.push({ file, kind, town, html: fs.readFileSync(f, 'utf8') }); };
add('index.html', 'home');
svcSlugs.forEach(s => add(`${s}/index.html`, 'service'));
cities.forEach(c => add(`hearing-aid-clinic-${c.slug}/index.html`, 'city', c.name));
add('areas-we-serve/index.html', 'hub');
add('about/index.html', 'trust');
add('contact/index.html', 'trust');

for (const p of pages) {
  const main = stripBp((p.html.match(/<main[^>]*>([\s\S]*)<\/main>/) || [, ''])[1]);
  p.main = main; p.text = textOf(main); p.sh = shingles(p.text);
}

const rows = pages.map(p => {
  const h = p.html, k = p.kind;
  const title = decode((h.match(/<title>(.*?)<\/title>/) || [, ''])[1]);
  const desc = decode((h.match(/name="description" content="(.*?)"/) || [, ''])[1]);
  const h1s = [...p.main.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/g)].map(m => textOf(m[1]));
  const ansHtml = (p.main.match(/<div class="answer">[\s\S]*?<p>([\s\S]*?)<\/p>/) || p.main.match(/<p[^>]*data-answer[^>]*>([\s\S]*?)<\/p>/) || [, ''])[1];
  const answerW = words(textOf(ansHtml)).length;
  const wc = words(p.text).length;
  const faqs = (p.main.match(/<details/g) || []).length;
  let sim = 0, simTo = '';
  for (const o of pages) if (o !== p && o.kind === k) { const j = jaccard(p.sh, o.sh); if (j > sim) { sim = j; simTo = o.file.split('/')[0]; } }
  const banned = BANNED.filter(([r]) => r.test(p.text)).map(([, n]) => n);
  const links = new Set([...p.main.matchAll(/href="(\.[^"#]*)"/g)].map(m => m[1]).filter(u => !/contact\/?$|book\.php/.test(u))).size;
  const ld = [...h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(m => { try { return JSON.parse(m[1]); } catch { return null; } });
  const types = JSON.stringify(ld);
  const schemaOk = ld.length && !ld.includes(null) && (faqs === 0 || types.includes('"FAQPage"')) && (k === 'home' || types.includes('"BreadcrumbList"'));
  const napOk = k === 'city' ? (h1s[0] || '').includes(p.town) && /Narnaul/.test(p.text) : k === 'trust' ? /Narnaul/.test(p.text) : /Narnaul/i.test((h1s[0] || '') + title);
  const needAnswer = k !== 'trust' && k !== 'hub';
  const checks = {
    title: [title.length >= GATES.title[0] && title.length <= GATES.title[1], `${title.length} chars`],
    desc: [desc.length >= GATES.desc[0] && desc.length <= GATES.desc[1], `${desc.length} chars`],
    answer: [!needAnswer || (answerW >= GATES.answer[0] && answerW <= GATES.answer[1]), needAnswer ? `${answerW} words` : 'n/a'],
    words: [wc >= GATES.minWords[k], `${wc}/${GATES.minWords[k]}`],
    faq: [faqs >= GATES.minFaqs[k], `${faqs}/${GATES.minFaqs[k]}`],
    unique: [sim <= GATES.maxSim[k], `${Math.round(sim * 100)}%${simTo ? ' vs ' + simTo : ''}`],
    facts: [banned.length === 0, banned.join(', ') || 'clean'],
    links: [links >= GATES.minLinks[k], `${links}/${GATES.minLinks[k]}`],
    nap: [napOk, napOk ? 'ok' : 'town/Narnaul missing'],
    schema: [!!schemaOk, schemaOk ? 'ok' : 'invalid/missing'],
    h1: [h1s.length === 1, `${h1s.length} h1`],
  };
  const score = Object.entries(checks).reduce((n, [id, [ok]]) => n + (ok ? WEIGHTS[id] : 0), 0);
  return { url: '/' + p.file.replace(/index\.html$/, ''), kind: k, score, checks };
});

const fails = rows.filter(r => r.score < 100);
const md = [`# SEO audit — ${new Date().toISOString().slice(0, 10)}`, '', `Pages: ${rows.length} · 100/100: ${rows.length - fails.length} · Average: ${(rows.reduce((n, r) => n + r.score, 0) / rows.length).toFixed(1)}`, '',
  '| Page | Kind | Score | Words | Unique | Answer | FAQs | Links | Failing |', '|---|---|---|---|---|---|---|---|---|',
  ...rows.map(r => `| ${r.url} | ${r.kind} | **${r.score}** | ${r.checks.words[1]} | ${r.checks.unique[1]} | ${r.checks.answer[1]} | ${r.checks.faq[1]} | ${r.checks.links[1]} | ${Object.entries(r.checks).filter(([, [ok]]) => !ok).map(([id, [, d]]) => `${id} (${d})`).join(', ') || '—'} |`)].join('\n');
fs.mkdirSync(path.join(ROOT, 'seo'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'seo', 'AUDIT.md'), md + '\n');
for (const r of rows) console.log(String(r.score).padStart(3), r.url.padEnd(42), Object.entries(r.checks).filter(([, [ok]]) => !ok).map(([id, [, d]]) => `${id}:${d}`).join('  '));
console.log(`\n${rows.length - fails.length}/${rows.length} pages at 100 → seo/AUDIT.md`);
process.exitCode = fails.length ? 1 : 0;
