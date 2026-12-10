// Brands, latest hearing aids, technology cards and the RCI credential card.
// Product names and images come from each manufacturer's official website.
// No prices are shown: every price button opens WhatsApp with a ready message.

export const BRANDS = [
  { id: 'bernafon', name: 'Bernafon', logo: 'bernafon.webp', badge: true },
  { id: 'phonak', name: 'Phonak', logo: 'phonak.svg' },
  { id: 'signia', name: 'Signia', logo: 'signia.svg' },
  { id: 'widex', name: 'Widex', logo: 'widex.svg' },
  { id: 'oticon', name: 'Oticon', logo: 'oticon.svg' },
  { id: 'resound', name: 'ReSound', logo: 'resound.svg' },
];

export const PRODUCTS = [
  { brand: 'Signia', name: 'Signia Pure Charge&Go Max', img: 'signia-pure-charge-go-max', tags: ['Rechargeable', 'AI noise control'],
    desc: 'Signia’s newest receiver-in-canal aid. It follows several speakers in a group and softens background noise around you.' },
  { brand: 'Phonak', name: 'Phonak Audéo Infinio', img: 'phonak-audeo-infinio', tags: ['Rechargeable', 'Bluetooth'],
    desc: 'Phonak receiver-in-canal aid that pairs with most Bluetooth phones for hands-free calls and streamed audio.' },
  { brand: 'Widex', name: 'Widex Allure', img: 'widex-allure', tags: ['Rechargeable', 'Many colours'],
    desc: 'Widex’s rechargeable family with a natural sound focus, offered in a wide range of shell colours.' },
  { brand: 'ReSound', name: 'ReSound Vivia', img: 'resound-vivia', tags: ['AI sound processing', 'Bluetooth'],
    desc: 'Small ReSound receiver-in-canal aid that uses on-board AI to pull speech out of background noise.' },
  { brand: 'Oticon', name: 'Oticon Intent', img: 'oticon-intent', tags: ['Motion sensors', 'Rechargeable'],
    desc: 'Oticon aid with built-in sensors that read how you move and adjust the sound to the conversation you are in.' },
  { brand: 'Bernafon', name: 'Bernafon Revita', img: 'bernafon-revita', tags: ['AI speech finder', 'Hands-free calls'],
    desc: 'Bernafon aid with two AI networks: one finds the person speaking, the other lowers noise. Works with iPhone and Android.' },
];

const TECH = [
  { code: 'AI', title: 'AI-enabled hearing aids', art: 'waves', topic: 'AI-enabled hearing aids',
    desc: 'The hearing aid recognises where you are — a quiet room, a busy bazaar, a wedding — and changes its settings on its own so speech stays clear.' },
  { code: 'BT', title: 'Bluetooth hearing aids', art: 'waves', topic: 'Bluetooth hearing aids',
    desc: 'Phone calls, TV, bhajans and video calls stream straight into both ears. Most models also work as a hands-free phone headset.' },
  { code: 'CH', title: 'Rechargeable hearing aids', art: 'battery', topic: 'rechargeable hearing aids',
    desc: 'No tiny batteries to buy or change. Put them in the charger at night and wear them through the day — easier for older hands.' },
  { code: 'NC', title: 'Noise reduction & speech clarity', art: 'dashes', topic: 'hearing aids with noise reduction',
    desc: 'Directional microphones and digital processing lower traffic, fan and crowd noise while keeping the voice in front of you clear.' },
];

const WA_ICON = '<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.9 11.9 0 0 0 4.6 4c1.7.7 2.4.8 3.2.7.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z"/></svg>';

const techArt = (code, art) => {
  const deco = art === 'battery'
    ? '<g class="ta-batt"><rect x="118" y="42" width="56" height="34" rx="9"/><rect class="ta-fill" x="124" y="48" width="26" height="22" rx="5"/><rect x="176" y="52" width="6" height="14" rx="3"/></g>'
    : art === 'dashes'
      ? '<g class="ta-dash"><path d="M34 46h14M58 46h14M34 74h14M58 74h14M150 46h14M174 46h14M150 74h14M174 74h14"/></g>'
      : '<g class="ta-wave"><path d="M138 34a34 34 0 0 1 0 52"/><path d="M152 22a52 52 0 0 1 0 76"/></g>';
  return `<svg class="tech-art" viewBox="0 0 220 120" aria-hidden="true">${deco}<rect class="ta-chip" x="${art === 'battery' ? 64 : 80}" y="28" width="60" height="64" rx="18"/><text x="${art === 'battery' ? 94 : 110}" y="68" text-anchor="middle">${code}</text></svg>`;
};

export const brandsSection = ({ esc, wa, R = '{R}' }) => `
<section class="sec sec--white" id="brands"><div class="wrap">
  <div class="sec-head center rv"><span class="eyebrow">Hearing aid brands</span><h2>Choose from the world’s <em class="mark">leading hearing aid brands</em></h2><p class="lead">The latest digital hearing aids from established global manufacturers, fitted and fine-tuned by ${esc('Pankaj Choudhary')} at the clinic in Narnaul. Tap a brand to ask about its models and prices on WhatsApp.</p></div>
  <div class="brand-grid">${BRANDS.map(b => `<a class="brand-card rv" href="${wa(`Hello, I would like to know about ${b.name} hearing aids and their prices.`)}" target="_blank" rel="noopener" data-ev="brand_${b.id}"><span class="brand-logo${b.badge ? ' brand-logo--badge' : ''}"><img src="${R}assets/img/brands/${b.logo}" alt="${esc(b.name)} logo" width="${b.badge ? 120 : 160}" height="${b.badge ? 120 : 60}" loading="lazy"></span><b>${esc(b.name)}</b><small>Ask price on WhatsApp</small></a>`).join('')}</div>
  <p class="fine center">Brand names and logos belong to their respective owners. Models available can change; ask the clinic for current options.</p>
</div></section>`;

export const productsSection = ({ esc, wa, R = '{R}' }) => `
<section class="sec" id="latest-hearing-aids"><div class="wrap">
  <div class="sec-head center rv"><span class="eyebrow">New models</span><h2>Latest digital <em class="mark">hearing aids</em></h2><p class="lead">Rechargeable and Bluetooth hearing aids from the newest ranges of each brand. Which one suits you depends on your hearing test, so the audiologist will help you compare them in the clinic.</p></div>
  <div class="prod-grid">${PRODUCTS.map(p => `
    <article class="prod rv">
      <div class="prod-img"><span class="prod-brand">${esc(p.brand)}</span><img src="${R}assets/img/products/${p.img}.webp" alt="${esc(p.name)} hearing aid" width="640" height="640" loading="lazy"></div>
      <div class="prod-body">
        <div class="prod-tags">${p.tags.map(t => `<span>${esc(t)}</span>`).join('')}</div>
        <h3>${esc(p.name)}</h3>
        <p>${esc(p.desc)}</p>
        <a class="btn btn--wa" href="${wa(`Hello, I would like to know the price of the ${p.name} hearing aid. Please share the details.`)}" target="_blank" rel="noopener">${WA_ICON}Get price on WhatsApp</a>
      </div>
    </article>`).join('')}
  </div>
</div></section>`;

export const techSection = ({ esc, wa }) => `
  <div class="tech-head rv"><h3>Explore our hearing aid technology</h3></div>
  <div class="tech-grid">${TECH.map(t => `
    <article class="tech rv">
      <div class="tech-tile">${techArt(t.code, t.art)}</div>
      <h4>${esc(t.title)}</h4>
      <p>${esc(t.desc)}</p>
      <a class="btn btn--price" href="${wa(`Hello, I would like to know the price of ${t.topic}. Please share the price list.`)}" target="_blank" rel="noopener">${WA_ICON}Download Pricelist</a>
    </article>`).join('')}
  </div>`;

export const credentialCard = ({ esc, site, R = '{R}' }) => `
<div class="cred rv">
  <a class="cred-img" href="${R}assets/img/rci-certificate-pankaj-choudhary.webp" target="_blank" rel="noopener" aria-label="Open the RCI registration certificate in full size"><img src="${R}assets/img/rci-certificate-thumb.webp" alt="Rehabilitation Council of India registration certificate of ${esc(site.owner)}, CRR No. ${esc(site.rci)}" width="420" height="596" loading="lazy"><span>View certificate</span></a>
  <div class="cred-body">
    <span class="cred-tag"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/></svg>Government of India registration</span>
    <b>Registered with the Rehabilitation Council of India (RCI)</b>
    <dl>
      <div><dt>RCI CRR No.</dt><dd>${esc(site.rci)}</dd></div>
      <div><dt>Qualification</dt><dd>${esc(site.qualificationFull)}</dd></div>
    </dl>
    <p>The RCI keeps the Central Rehabilitation Register of qualified professionals in hearing, speech and rehabilitation. You can ask to see the original certificate at the clinic.</p>
  </div>
</div>`;
