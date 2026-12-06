// Interactive "how each hearing aid style sits on the ear" explorer.
// Educational only: no prices, no brand claims. All four panels are in the HTML (crawlable);
// main.js turns them into tabs.

export const STYLES = [
  {
    id: 'bte', name: 'BTE', full: 'Behind the Ear',
    vis: 2, range: 'Mild to profound loss',
    best: 'Children, older users who want something easy to hold, and strong losses that need more power.',
    how: 'The whole hearing aid sits behind the ear. A clear tube carries the sound over the top of the ear into a soft dome or a custom ear mould.',
    note: 'Easiest to clean and handle; the most visible of the four.',
  },
  {
    id: 'ric', name: 'RIC', full: 'Receiver in Canal',
    vis: 3, range: 'Mild to severe loss',
    best: 'Most adults with age-related hearing loss who want a small, natural-sounding aid.',
    how: 'A slim case hides behind the ear. A thin wire runs to a tiny speaker (receiver) that sits inside the ear canal.',
    note: 'One of the most commonly fitted styles today; rechargeable and Bluetooth options are widely available.',
  },
  {
    id: 'itc', name: 'ITC', full: 'In the Canal',
    vis: 3, range: 'Mild to moderately severe loss',
    best: 'People who wear glasses or masks all day and want nothing behind the ear.',
    how: 'Custom-made from an impression of your ear. The shell fills the opening of the canal and the outer bowl of the ear.',
    note: 'Needs an ear impression at the clinic; small controls can be harder for stiff fingers.',
  },
  {
    id: 'iic', name: 'IIC / CIC', full: 'Invisible / Completely in Canal',
    vis: 4, range: 'Mild to moderate loss',
    best: 'Mild to moderate losses where looks matter most and the ear canal is wide enough.',
    how: 'A very small custom shell sits deep inside the canal. A thin clear thread is used to pull it out.',
    note: 'Not every ear canal can take one, and the tiny size leaves less room for features and battery.',
  },
];

// Side view of a right ear (face to the right). Devices are drawn per style.
const EAR = `
<circle cx="160" cy="150" r="138" class="se-bg"/>
<g class="dev dev--bte"><path class="se-dev" d="M108 52C72 62 58 120 70 190c3 15 22 13 20-2-10-58-2-108 25-120z"/><path class="se-tube" d="M110 54C150 18 212 30 213 92c1 36-6 56-15 72"/></g>
<g class="dev dev--ric"><path class="se-dev" d="M107 60C82 70 73 110 78 150c2 11 15 9 14-2-4-36 2-66 20-76z"/><path class="se-wire" d="M110 62C150 32 206 42 207 96c1 34-4 54-9 70"/></g>
<path class="se-ear" d="M182 48C125 38 82 82 86 142c3 44 26 62 34 90 7 30 36 42 52 24 10-11 6-26 20-36 14-10 22-24 16-38-5-10 2-22 6-34 8-28 8-88-32-100z"/>
<path class="se-fold" d="M180 70c-45-8-72 25-70 70 2 32 18 50 28 70"/>
<path class="se-fold" d="M190 82c-25 5-40 30-30 55 8 17 0 35-10 47"/>
<path class="se-concha" d="M170 150c-10 15-5 45 15 50 15 2 23-12 21-28-2-14-20-32-36-22z"/>
<ellipse class="se-canal" cx="198" cy="168" rx="7" ry="10"/>
<g class="dev dev--bte"><path class="se-mould" d="M186 158c-6 8-3 24 9 26 10 1 15-8 13-18-2-9-14-16-22-8z"/></g>
<g class="dev dev--ric"><circle class="se-dome" cx="198" cy="166" r="8"/></g>
<g class="dev dev--itc"><path class="se-shell" d="M176 152c-11 12-8 40 10 44 15 3 22-10 20-26-2-13-17-29-30-18z"/><circle class="se-face" cx="187" cy="170" r="4"/></g>
<g class="dev dev--iic"><circle class="se-pulse" cx="198" cy="168" r="16"/><ellipse class="se-tiny" cx="198" cy="168" rx="5" ry="7"/><path class="se-thread" d="M200 160l6-9"/></g>`;

const dots = n => `<span class="se-dots" aria-label="${n} of 4">${[1, 2, 3, 4].map(i => `<i${i <= n ? ' class="on"' : ''}></i>`).join('')}</span>`;

export const stylesExplorer = (esc, { title = 'How each hearing aid style sits on the ear', id = 'styles' } = {}) => `
<div class="se" id="${id}" data-se>
  <div class="se-head"><h3>${esc(title)}</h3><p>Tap a style to see where it sits. Your audiogram and the shape of your ear canal decide which ones suit you; the audiologist checks both before suggesting a style.</p></div>
  <div class="se-tabs" role="tablist" aria-label="Hearing aid styles">${STYLES.map((s, i) => `<button type="button" role="tab" id="se-t-${s.id}" aria-controls="se-p-${s.id}" aria-selected="${i === 0}" data-style="${s.id}"><b>${esc(s.name)}</b><small>${esc(s.full)}</small></button>`).join('')}</div>
  <div class="se-body">
    <svg class="se-art" data-show="bte" viewBox="0 0 320 300" role="img" aria-label="Side view of an ear showing where the selected hearing aid style sits">${EAR}</svg>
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
