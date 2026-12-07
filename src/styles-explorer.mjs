// Interactive "how each hearing aid style sits on the ear" explorer, with real photos.
// Educational only: no prices, no brand claims. All panels are in the HTML (crawlable);
// main.js turns them into tabs.

export const STYLES = [
  {
    id: 'bte', name: 'BTE', full: 'Behind the Ear', img: 'style-bte', w: 600, h: 600,
    vis: 1, range: 'Mild to profound loss',
    best: 'Children, older users who want something easy to hold, and strong losses that need more power.',
    how: 'The whole hearing aid sits behind the ear. A clear tube carries the sound over the top of the ear into a custom ear mould or a soft dome.',
    note: 'Easiest to clean and handle; the most visible of the five.',
  },
  {
    id: 'ric', name: 'RIC', full: 'Receiver in Canal', img: 'style-ric', w: 800, h: 521,
    vis: 2, range: 'Mild to severe loss',
    best: 'Most adults with age-related hearing loss who want a small, natural-sounding aid.',
    how: 'A slim case hides behind the ear. A thin wire runs to a tiny speaker (receiver) that sits inside the ear canal.',
    note: 'One of the most commonly fitted styles today; rechargeable and Bluetooth options are widely available.',
  },
  {
    id: 'itc', name: 'ITC / ITE', full: 'In the Canal / In the Ear', img: 'style-itc', w: 800, h: 800,
    vis: 2, range: 'Mild to severe loss',
    best: 'People who wear glasses or masks all day and want nothing behind the ear.',
    how: 'Custom-made from an impression of your ear. The shell fills the opening of the canal and part of the outer bowl of the ear.',
    note: 'Needs an ear impression at the clinic; larger shells have room for bigger batteries and controls.',
  },
  {
    id: 'cic', name: 'CIC', full: 'Completely in Canal', img: 'style-cic', w: 385, h: 409,
    vis: 3, range: 'Mild to moderately severe loss',
    best: 'Adults who want a small custom aid that is hard to notice from the front.',
    how: 'A small custom shell sits fully inside the ear canal, so only its tiny faceplate is visible at the opening.',
    note: 'Small size means smaller batteries and fewer buttons; needs steady fingers to insert.',
  },
  {
    id: 'iic', name: 'IIC', full: 'Invisible in Canal', img: 'style-iic', w: 800, h: 467,
    vis: 4, range: 'Mild to moderate loss',
    best: 'Mild to moderate losses where looks matter most and the ear canal is wide and straight enough.',
    how: 'The smallest custom shell sits deep in the canal, past the first bend. A thin clear thread is used to pull it out.',
    note: 'Not every ear canal can take one, and the tiny size leaves less room for features and battery.',
  },
];

const dots = n => `<span class="se-dots" role="img" aria-label="${n} of 4">${[1, 2, 3, 4].map(i => `<i${i <= n ? ' class="on"' : ''}></i>`).join('')}</span>`;

export const stylesExplorer = (esc, { title = 'How each hearing aid style sits on the ear', id = 'styles', R = '{R}' } = {}) => `
<div class="se" id="${id}" data-se>
  <div class="se-head"><h3>${esc(title)}</h3><p>Tap a style to see how it looks on a real ear. Your audiogram and the shape of your ear canal decide which ones suit you; the audiologist checks both before suggesting a style.</p></div>
  <div class="se-tabs" role="tablist" aria-label="Hearing aid styles">${STYLES.map((s, i) => `<button type="button" role="tab" id="se-t-${s.id}" aria-controls="se-p-${s.id}" aria-selected="${i === 0}" data-style="${s.id}"><b>${esc(s.name)}</b><small>${esc(s.full)}</small></button>`).join('')}</div>
  <div class="se-body">
    <div class="se-photos" data-show="bte">${STYLES.map((s, i) => `<img class="se-ph se-ph--${s.id}" src="${R}assets/img/${s.img}.webp" alt="${esc(s.full)} (${esc(s.name)}) hearing aid worn on the ear" width="${s.w}" height="${s.h}" loading="lazy"${i ? ' data-off' : ''}>`).join('')}</div>
    <div class="se-panels">${STYLES.map((s, i) => `
      <div class="se-p" role="tabpanel" id="se-p-${s.id}" aria-labelledby="se-t-${s.id}"${i ? ' data-off' : ''}>
        <h4>${esc(s.name)} <span>— ${esc(s.full)}</span></h4>
        <p>${esc(s.how)}</p>
        <dl>
          <div><dt>How discreet</dt><dd>${dots(s.vis)}</dd></div>
          <div><dt>Hearing loss range</dt><dd>${esc(s.range)}</dd></div>
          <div><dt>Often suits</dt><dd>${esc(s.best)}</dd></div>
        </dl>
        <p class="se-note">${esc(s.note)}</p>
      </div>`).join('')}
    </div>
  </div>
</div>`;
