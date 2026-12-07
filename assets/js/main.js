/* Apna Speech & Hearing — site script (no dependencies) */
(function () {
  'use strict';
  var d = document, root = d.documentElement;
  root.classList.remove('no-js');
  var WA = root.getAttribute('data-wa') || '919145907500';

  /* Header shadow on scroll */
  var hdr = d.querySelector('.hdr');
  var onScroll = function () { if (hdr) hdr.classList.toggle('scrolled', window.scrollY > 10); };
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* Mobile menu */
  var burger = d.querySelector('.burger');
  if (burger) burger.addEventListener('click', function () {
    var open = d.body.classList.toggle('nav-open');
    burger.setAttribute('aria-expanded', open);
  });
  d.querySelectorAll('.dd > button').forEach(function (b) {
    b.addEventListener('click', function () {
      var p = b.parentElement, open = p.classList.toggle('open');
      b.setAttribute('aria-expanded', open);
    });
  });
  d.querySelectorAll('.nav a').forEach(function (a) {
    a.addEventListener('click', function () { d.body.classList.remove('nav-open'); });
  });

  /* Reveal on scroll */
  var rv = d.querySelectorAll('.rv');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    rv.forEach(function (el) { io.observe(el); });
  } else rv.forEach(function (el) { el.classList.add('in'); });

  /* Symptom checker */
  var checks = d.querySelectorAll('#symptoms input');
  if (checks.length) {
    var bar = d.getElementById('meterBar'), msg = d.getElementById('meterMsg'), sc = d.getElementById('meterScore');
    var update = function () {
      var n = 0; checks.forEach(function (c) { if (c.checked) n++; });
      bar.style.width = (n / checks.length * 100) + '%';
      sc.innerHTML = n + '<small> / ' + checks.length + '</small>';
      msg.textContent = n === 0 ? 'Tick the situations that sound familiar. Be honest — this takes 30 seconds.'
        : n <= 2 ? 'A few early signs. A baseline hearing test now helps track any change over the years.'
        : n <= 4 ? 'These are common signs of hearing loss. We recommend a full hearing test with an audiologist soon.'
        : 'Many signs match. Please book a hearing test — treating hearing loss early protects memory and confidence.';
    };
    checks.forEach(function (c) { c.addEventListener('change', update); }); update();
  }

  /* Online tone check (screening only) */
  var toneBox = d.getElementById('toneTest');
  if (toneBox) {
    var freqs = [250, 500, 1000, 2000, 4000, 8000], idx = -1, results = {}, ctx, osc, gain, an, raf;
    var cells = toneBox.querySelectorAll('.freq'), status = d.getElementById('toneStatus');
    var startBtn = d.getElementById('toneStart'), yes = d.getElementById('toneYes'), no = d.getElementById('toneNo');
    var viz = toneBox.querySelectorAll('.tone-viz i');
    var stop = function () {
      if (gain && ctx) { gain.gain.cancelScheduledValues(ctx.currentTime); gain.gain.setTargetAtTime(0, ctx.currentTime, 0.05); }
      if (osc) { try { osc.stop(ctx.currentTime + 0.3); } catch (e) {} osc = null; }
      cancelAnimationFrame(raf); viz.forEach(function (v) { v.style.height = '6px'; });
    };
    var draw = function () {
      if (!an) return; var data = new Uint8Array(an.fftSize); an.getByteTimeDomainData(data);
      viz.forEach(function (v, i) { var s = data[Math.floor(i * data.length / viz.length)]; v.style.height = Math.max(6, Math.abs(s - 128) * 0.6) + 'px'; });
      raf = requestAnimationFrame(draw);
    };
    var play = function (f) {
      stop();
      ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
      if (ctx.state === 'suspended') ctx.resume();
      osc = ctx.createOscillator(); gain = ctx.createGain(); an = an || ctx.createAnalyser();
      osc.type = 'sine'; osc.frequency.value = f;
      var t = ctx.currentTime, vol = f >= 4000 ? 0.05 : 0.035;
      gain.gain.setValueAtTime(0, t);
      for (var k = 0; k < 3; k++) { // three soft beeps
        gain.gain.linearRampToValueAtTime(vol, t + k * 0.9 + 0.08);
        gain.gain.setValueAtTime(vol, t + k * 0.9 + 0.55);
        gain.gain.linearRampToValueAtTime(0, t + k * 0.9 + 0.65);
      }
      osc.connect(gain); gain.connect(an); an.connect(ctx.destination);
      osc.start(t); osc.stop(t + 2.8); draw();
    };
    var next = function () {
      idx++;
      cells.forEach(function (c) { c.classList.remove('on'); });
      if (idx >= freqs.length) return finish();
      cells[idx].classList.add('on');
      status.innerHTML = '<b>Tone ' + (idx + 1) + ' of 6 — ' + freqs[idx] + ' Hz.</b> Did you hear the beeps?';
      yes.disabled = no.disabled = false; play(freqs[idx]);
    };
    var answer = function (heard) {
      if (idx < 0 || idx >= freqs.length) return;
      results[freqs[idx]] = heard; cells[idx].classList.add(heard ? 'yes' : 'no'); next();
    };
    var finish = function () {
      stop(); yes.disabled = no.disabled = true; startBtn.textContent = 'Test again';
      var missed = freqs.filter(function (f) { return results[f] === false; });
      status.innerHTML = missed.length === 0
        ? '<b>You heard all 6 tones.</b> Good sign! A clinical test checks much softer sounds and speech clarity too — book one if you still struggle in conversations.'
        : '<b>You missed ' + missed.length + ' tone' + (missed.length > 1 ? 's' : '') + ' (' + missed.join(', ') + ' Hz).</b> This may indicate hearing loss. Please book a proper hearing test with our audiologist.';
      var cta = d.getElementById('toneCta'); if (cta) cta.hidden = false;
    };
    startBtn.addEventListener('click', function () {
      idx = -1; results = {}; cells.forEach(function (c) { c.className = 'freq'; }); next();
    });
    yes.addEventListener('click', function () { answer(true); });
    no.addEventListener('click', function () { answer(false); });
    toneBox.querySelectorAll('[data-replay]').forEach(function (b) { b.addEventListener('click', function () { if (idx >= 0 && idx < freqs.length) play(freqs[idx]); }); });
  }


  /* Speech banana: simulate age-related hearing loss */
  var range = d.getElementById('lossRange');
  if (range) {
    var bx = function (f) { return 60 + (Math.log(f / 250) / Math.LN2 / 5) * 500; };
    var by = function (db) { return 40 + (db + 10) / 130 * 300; };
    var thr = function (f, v) { var o = Math.log(f / 250) / Math.LN2 / 4; return v * (0.35 + 0.65 * Math.min(1, o)); };
    var line = d.getElementById('lossLine'), area = d.getElementById('lossArea');
    var snds = d.querySelectorAll('.snd'), lab = d.getElementById('lossLabel'), miss = d.getElementById('lossMiss');
    var draw = function () {
      var v = +range.value, pts = [];
      for (var f = 250; f <= 8000; f *= 1.12) pts.push(bx(f).toFixed(1) + ' ' + by(thr(f, v)).toFixed(1));
      pts.push(bx(8000).toFixed(1) + ' ' + by(thr(8000, v)).toFixed(1));
      line.setAttribute('d', 'M' + pts.join(' L'));
      area.setAttribute('d', 'M' + bx(250) + ' ' + by(-10) + ' L' + pts.join(' L') + ' L' + bx(8000) + ' ' + by(-10) + ' Z');
      var lost = [];
      snds.forEach(function (g) { var x = +g.dataset.db < thr(+g.dataset.f, v); g.classList.toggle('lost', x); if (x) lost.push(g.textContent); });
      var avg = (thr(500, v) + thr(1000, v) + thr(2000, v) + thr(4000, v)) / 4;
      lab.textContent = avg <= 25 ? 'Normal hearing' : avg <= 40 ? 'Mild loss' : avg <= 55 ? 'Moderate loss' : avg <= 70 ? 'Moderately severe loss' : 'Severe loss';
      miss.innerHTML = lost.length ? 'You would miss <b>' + lost.length + ' of ' + snds.length + '</b> speech sounds: <b>' + lost.join(', ') + '</b>' + (lost.length > 3 ? ' — conversations become tiring and words blur together.' : '.') : 'You can hear all everyday speech sounds.';
    };
    range.addEventListener('input', draw); draw();
  }

  /* Booking form → book.php (saves lead) → offer WhatsApp confirm; falls back to WhatsApp if PHP is unavailable */
  d.querySelectorAll('form[data-wa-form]').forEach(function (f) {
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var v = function (n) { var el = f.elements[n]; return el ? el.value.trim() : ''; };
      if (!v('name') || !/^[6-9]\d{9}$/.test(v('phone').replace(/\D/g, '').slice(-10))) {
        alert('Please enter your name and a valid 10-digit mobile number.'); return;
      }
      var txt = 'Hello, I want to book an appointment at Apna Speech & Hearing Clinic.%0A' +
        '*Name:* ' + encodeURIComponent(v('name')) + '%0A*Mobile:* ' + encodeURIComponent(v('phone')) +
        (v('city') ? '%0A*City:* ' + encodeURIComponent(v('city')) : '') +
        (v('need') ? '%0A*Need:* ' + encodeURIComponent(v('need')) : '') +
        (v('date') ? '%0A*Preferred date:* ' + encodeURIComponent(v('date')) : '');
      var waUrl = 'https://wa.me/' + WA + '?text=' + txt;
      var btn = f.querySelector('button[type=submit]'); btn.disabled = true; btn.textContent = 'Sending…';
      var done = function (ok) {
        if (window.gtag) window.gtag('event', 'generate_lead', { method: ok ? 'form' : 'whatsapp_fallback' });
        if (!ok) { window.open(waUrl, '_blank', 'noopener'); }
        f.innerHTML = '<div class="form-ok"><h3>' + (ok ? 'Almost done!' : 'Opening WhatsApp…') + '</h3><p>' +
          (ok ? 'Your details are saved. Tap below and press Send in WhatsApp so the clinic sees your request right away.' : 'Press Send in WhatsApp to confirm your booking.') +
          '</p><a class="btn btn--wa" target="_blank" rel="noopener" href="' + waUrl + '">Confirm on WhatsApp</a></div>';
      };
      var ep = f.getAttribute('data-endpoint');
      if (!ep || !window.fetch) return done(false);
      fetch(ep, { method: 'POST', body: new FormData(f) })
        .then(function (r) { return r.ok ? r.json() : { ok: false }; })
        .then(function (j) { done(!!j.ok); })
        .catch(function () { done(false); });
    });
  });

  /* Track call/WhatsApp clicks (works once GA4 is added) */
  d.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="tel:"],a[href*="wa.me"]');
    if (a && window.gtag) window.gtag('event', a.href.indexOf('tel:') === 0 ? 'click_call' : 'click_whatsapp', { link_url: a.href });
  });

  /* Lazy-load Google map when near viewport */
  var map = d.querySelector('.map[data-src]');
  if (map) {
    var load = function () { if (map.dataset.done) return; map.dataset.done = 1;
      map.innerHTML = '<iframe onload="this.parentNode.classList.add(\'map--ready\')" title="Map to Apna Speech & Hearing Clinic, Narnaul" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="' + map.dataset.src + '"></iframe>'; };
    if ('IntersectionObserver' in window) {
      var mo = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { load(); mo.disconnect(); } }, { rootMargin: '300px' });
      mo.observe(map);
    } else load();
  }

  var y = d.getElementById('yr'); if (y) y.textContent = new Date().getFullYear();
})();

/* Hearing aid style explorer tabs */
(function () {
  document.querySelectorAll('[data-se]').forEach(function (se) {
    var art = se.querySelector('.se-photos'), tabs = se.querySelectorAll('[role=tab]');
    function pick(t, focus) {
      tabs.forEach(function (b) {
        var on = b === t; b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1;
        var p = document.getElementById(b.getAttribute('aria-controls'));
        if (on) p.removeAttribute('data-off'); else p.setAttribute('data-off', '');
      });
      art.setAttribute('data-show', t.dataset.style);
      art.querySelectorAll('.se-ph').forEach(function (im) { if (im.classList.contains('se-ph--' + t.dataset.style)) im.removeAttribute('data-off'); else im.setAttribute('data-off', ''); });
      if (focus) t.focus();
      if (window.gtag) gtag('event', 'hearing_aid_style', { style: t.dataset.style });
    }
    tabs.forEach(function (b, i) {
      b.tabIndex = i ? -1 : 0;
      b.addEventListener('click', function () { pick(b); });
      b.addEventListener('keydown', function (e) {
        var k = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
        if (k) { e.preventDefault(); pick(tabs[(i + k + tabs.length) % tabs.length], true); }
      });
    });
  });
})();
