/* Spoločné pomôcky, logika stránky a úvodná schéma "cesta vody" */
{
'use strict';
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const D = window.D = {};
const fmt = (x, d = 0) => x.toLocaleString('sk-SK', {minimumFractionDigits: d, maximumFractionDigits: d});
const H = window.H = {
  RM, fmt,
  rnd(seed = 7) { let s = seed; return () => (s = s * 16807 % 2147483647) / 2147483647; },
  sv: (w, h, inner, lab) => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${lab}">${inner}</svg>`,
  t: (x, y, s, c = '') => `<text x="${x}" y="${y}" class="t ${c}">${s}</text>`,
  l: (x1, y1, x2, y2, c = 'k', m) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="${c}"${m ? ` marker-end="url(#${m})"` : ''}/>`,
  p: (d, c = 'k', m) => `<path d="${d}" class="${c}"${m ? ` marker-end="url(#${m})"` : ''}/>`,
  r: (x, y, w, h, c = '', rx) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" class="${c}"${rx ? ` rx="${rx}"` : ''}/>`,
  c: (x, y, r, c = '') => `<circle cx="${x}" cy="${y}" r="${r}" class="${c}"/>`,
  rot: (cx, cy, d, rev) => `<animateTransform attributeName="transform" type="rotate" from="${rev ? 360 : 0} ${cx} ${cy}" to="${rev ? 0 : 360} ${cx} ${cy}" dur="${d}s" repeatCount="indefinite"/>`,
  mv: (path, d, b = 0, x = '') => `<animateMotion dur="${d}s" begin="${b}s" repeatCount="indefinite" path="${path}"${x}/>`,
  an: (a, v, d, b = 0, x = '') => `<animate attributeName="${a}" values="${v}" dur="${d}s" begin="${b}s" repeatCount="indefinite"${x}/>`,
  // kótovacia čiara (zvislá) so šípkami a popisom
  dimV(x, y1, y2, lab, side = 1) {
    return `<line x1="${x}" y1="${y1}" x2="${x}" y2="${y2}" class="k" marker-start="url(#aK)" marker-end="url(#aK)"/>` +
      `<text x="${x + side * 8}" y="${(y1 + y2) / 2 + 5}" class="t tb${side < 0 ? ' te' : ''}">${lab}</text>`;
  },
  dimH(x1, x2, y, lab) {
    return `<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" class="k" marker-start="url(#aK)" marker-end="url(#aK)"/>` +
      `<text x="${(x1 + x2) / 2}" y="${y - 7}" class="t tb tm">${lab}</text>`;
  },
  // čerpadlo: kruh s rotujúcim kolesom
  pump(cx, cy, r = 18, d = 1.2) {
    let b = '';
    for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; b += `M${cx} ${cy}L${(cx + r * .78 * Math.cos(a)).toFixed(1)} ${(cy + r * .78 * Math.sin(a)).toFixed(1)}`; }
    return `<circle cx="${cx}" cy="${cy}" r="${r}" class="k2 bgf"/><g><path d="${b}" class="k"/>${RM ? '' : H.rot(cx, cy, d)}</g>`;
  },
  valve: (x, y, s = 9) => `<path d="M${x - s} ${y - s * .7}L${x + s} ${y + s * .7}L${x + s} ${y - s * .7}L${x - s} ${y + s * .7}Z" class="k bgf"/>`,
  check: (x, y, s = 10) => `<circle cx="${x}" cy="${y}" r="${s}" class="k bgf"/><path d="M${x - s * .5} ${y - s * .55}L${x + s * .55} ${y}L${x - s * .5} ${y + s * .55}Z" class="inkf"/>`,
  gauge(x, y, r = 11, ang = -40) {
    const a = ang * Math.PI / 180;
    return `<circle cx="${x}" cy="${y}" r="${r}" class="k bgf"/><line x1="${x}" y1="${y}" x2="${(x + r * .75 * Math.sin(a)).toFixed(1)}" y2="${(y - r * .75 * Math.cos(a)).toFixed(1)}" class="k" style="stroke:var(--acc)"/>`;
  },
  house(x, y, w = 40, h = 30, win = 1) {
    return `<path d="M${x - 3} ${y - h}L${x + w / 2} ${y - h - 20}L${x + w + 3} ${y - h}Z" class="ssf" style="opacity:.85"/>` +
      `<rect x="${x}" y="${y - h}" width="${w}" height="${h}" class="k bgf"/>` +
      (win ? `<rect x="${x + 7}" y="${y - h + 8}" width="9" height="9" class="wl k"/><rect x="${x + w - 16}" y="${y - h + 8}" width="9" height="9" class="wl k"/>` : '');
  },
  // kvapky dažďa
  rain(x1, x2, y1, y2, n, seed = 3, dur = 1.1, extra = '') {
    const R = H.rnd(seed); let s = '';
    for (let i = 0; i < n; i++) {
      const x = x1 + R() * (x2 - x1), b = -(R() * dur).toFixed(2);
      s += `<line x1="${x.toFixed(1)}" y1="${y1}" x2="${(x - 3).toFixed(1)}" y2="${y1 + 10}" class="rd">` +
        `<animateTransform attributeName="transform" type="translate" values="0 0;-${((y2 - y1) * .25).toFixed(0)} ${y2 - y1}" dur="${dur}s" begin="${b}s" repeatCount="indefinite"/>` +
        `<animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.1;.85;1" dur="${dur}s" begin="${b}s" repeatCount="indefinite"/></line>`;
    }
    return `<g ${extra}>${s}</g>`;
  },
  // ovládacie prvky
  seg: (id, opts, cur, lab) => `<div class="seg" role="group" aria-label="${lab}" id="${id}">${opts.map(([v, l]) => `<button type="button" data-v="${v}" aria-pressed="${String(v) === String(cur)}">${l}</button>`).join('')}</div>`,
  range: (id, lab, min, max, step, val) => `<label class="rg" for="${id}"><span>${lab}: <b id="${id}o"></b></span><input id="${id}" type="range" min="${min}" max="${max}" step="${step}" value="${val}"></label>`,
  bindSeg(el, id, fn) {
    const g = el.querySelector('#' + id);
    g.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      g.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b));
      fn(b.dataset.v);
    });
  },
  frame(el, svg, ctl = '', out = false) {
    el.innerHTML = `<div class="sc">${svg}</div>${ctl ? `<div class="ctl">${ctl}</div>` : ''}${out ? '<div class="out" aria-live="polite"></div>' : ''}`;
    return {svg: el.querySelector('svg'), out: el.querySelector('.out')};
  },
  // osi grafu
  axes(x0, y0, x1, y1, xt, yt, xl, yl) {
    let s = `<path d="M${x0} ${y1}V${y0}H${x1}" class="k"/>`;
    xt.forEach(([v, px]) => { s += `<line x1="${px}" y1="${y0}" x2="${px}" y2="${y0 + 5}" class="k"/><text x="${px}" y="${y0 + 20}" class="t ts tm">${v}</text>`; });
    yt.forEach(([v, py]) => { s += `<line x1="${x0 - 5}" y1="${py}" x2="${x0}" y2="${py}" class="k"/><line x1="${x0}" y1="${py}" x2="${x1}" y2="${py}" class="grid"/><text x="${x0 - 9}" y="${py + 4}" class="t ts te">${v}</text>`; });
    return s + `<text x="${x1}" y="${y0 + 38}" class="t ts te">${xl}</text><text x="${x0 - 4}" y="${y1 - 10}" class="t ts">${yl}</text>`;
  },
  poly: pts => pts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(''),
};

/* ---------- Úvodná schéma: cesta vody od studne po rieku ---------- */
D.hero = el => {
  const {t, p, r, c, house} = H;
  const surf = 'M0 210 L440 210 C510 210 530 112 610 112 C690 112 710 210 780 210 L1135 210 L1165 298 L1240 298';
  let s = '';
  s += `<path d="${surf} L1240 340 L0 340Z" class="soil"/>`;
  s += r(0, 262, 452, 56, 'aqf') + r(0, 318, 452, 22, 'clay') + p('M0 262H452', 'wls dsh');
  s += t(232, 300, 'podzemná voda', 'ts tm');
  s += `<path d="M1141 228 L1240 228 L1240 298 L1165 298Z" class="wf"/>`;
  s += `<path d="M1150 250H1230M1175 272H1235" class="fw" style="stroke:var(--air);stroke-width:2"/>`;
  s += p('M0 210 L440 210 C510 210 530 112 610 112 C690 112 710 210 780 210 L1135 210', 'gl');
  // studňa + čerpacia stanica
  s += `<a href="#v16" class="lk">` + r(54, 196, 12, 116, 'k bgf') + r(56, 262, 8, 48, 'wf') + `<path d="M32 182L60 164L88 182Z" class="k bgf"/>` + r(36, 182, 48, 28, 'k bgf') + t(60, 154, 'studňa', 'tl tb tm') + `</a>`;
  // úpravňa
  s += `<a href="#v9" class="lk">` + r(190, 150, 140, 60, 'k bgf') + r(200, 176, 36, 30, 'wf') + r(244, 176, 36, 30, 'wf') + r(244, 196, 36, 10, 'slf') + r(288, 176, 34, 30, 'wf') + r(288, 190, 34, 16, 'sand') + t(260, 138, 'úpravňa vody', 'tl tb tm') + `</a>`;
  // potrubia vody
  const wp = 'M60 300 V222 H190 M330 222 H440 C506 222 526 130 572 148';
  s += p(wp, 'pp6') + p(wp, 'fw');
  // vodojem
  s += `<a href="#v14" class="lk"><path d="M560 118 Q610 98 660 118Z" class="soil"/>` + r(572, 116, 76, 44, 'k cn') + `<rect x="576" y="126" width="68" height="30" class="wf">${RM ? '' : H.an('y', '126;132;126', 9) + H.an('height', '30;24;30', 9)}</rect>` + r(600, 96, 20, 20, 'k bgf') + t(610, 86, 'vodojem', 'tl tb tm') + `</a>`;
  const dp = 'M648 150 C690 150 716 222 780 222 H984';
  s += p(dp, 'pp6') + p(dp, 'fw');
  // mesto
  [800, 848, 896, 944].forEach(x => { s += house(x, 210, 38, 28) + p(`M${x + 19} 222V212`, 'k'); });
  // dážď
  s += `<g class="cloud">` + c(858, 52, 22, 'linef') + c(888, 40, 28, 'linef') + c(924, 50, 24, 'linef') + c(954, 56, 18, 'linef') + r(842, 52, 126, 22, 'linef', 11) + `</g>`;
  s += `<g>${H.rain(830, 990, 78, 196, 22, 5, 1)}${RM ? '' : H.an('opacity', '1;1;0;0;1', 10, 0, ' keyTimes="0;.45;.5;.95;1"')}</g>`;
  // stoky
  const sp = 'M800 270 H1016';
  s += `<a href="#k1" class="lk">` + p(sp, 'pp6') + p(sp, 'fs') + t(900, 304, 'stoková sieť', 'tl tb tm') + `</a>`;
  [800, 848, 896, 944].forEach(x => { s += p(`M${x + 30} 212V266`, 'k', '') ; });
  s += `<a href="#k11" class="lk">` + r(990, 206, 18, 5, 'inkf') + p('M999 212V266', 'k') + `</a>`;
  // odľahčovacia komora
  s += `<a href="#k10" class="lk">` + r(1016, 252, 34, 40, 'k bgf') + r(1018, 266, 30, 24, 'sf') + t(1033, 326, 'odľahčovacia komora', 'tb tm') + `</a>`;
  const op = 'M1050 284 H1158';
  s += p(op, 'pp6') + `<path d="${op}" class="fs">${RM ? '' : H.an('opacity', '0;0;1;1;0', 10, 0, ' keyTimes="0;.12;.2;.5;.6"')}</path>`;
  const cp = 'M1050 270 H1080 V212';
  s += p(cp, 'pp6') + p(cp, 'fs');
  // ČOV
  s += `<a href="#k15" class="lk">` + r(1062, 184, 36, 26, 'k sf') + `<ellipse cx="1116" cy="198" rx="14" ry="11" class="k wf"/>` + t(1094, 172, 'ČOV', 'tl tb tm') + `</a>`;
  const rp = 'M1130 200 H1150 L1160 236';
  s += p(rp, 'pp6') + p(rp, 'fw');
  s += t(1200, 264, 'rieka', 'tl tb tm');
  // čerpanie
  s += `<a href="#v1" class="lk">` + H.pump(60, 222, 9, 1.4) + `</a>`;
  el.innerHTML = H.sv(1240, 340, s, 'Cesta vody: studňa, úpravňa vody, vodojem, mesto, stoková sieť, odľahčovacia komora, čistiareň odpadových vôd a rieka');
  return {};
};

/* ---------- Logika stránky ---------- */
const store = {
  get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* bez úložiska */ } },
};
const live = new Set();
let ioAct;
function render(fig) {
  if (fig.dataset.done) return;
  fig.dataset.done = '1';
  const fn = D[fig.dataset.d];
  try {
    if (!fn) throw new Error('chýba schéma ' + fig.dataset.d);
    const inst = fn(fig) || {};
    fig._i = inst;
    if (RM) {
      fig.querySelectorAll('svg').forEach(s => { if (s.pauseAnimations) { s.pauseAnimations(); s.setCurrentTime(inst.st ?? 2.2); } });
      if (inst.still) inst.still(); else if (inst.tick) for (let i = 0; i < (inst.pre ?? 120); i++) inst.tick(1 / 30);
    } else if (inst.tick) inst.tick(0);
    ioAct.observe(fig);
  } catch (err) {
    console.error(err);
    fig.innerHTML = '<p class="err">Túto schému sa nepodarilo zobraziť.</p>';
  }
}
function init() {
  const arts = [...document.querySelectorAll('article.q')];
  const known = new Set(store.get('zvo-known', []));
  const nav = document.getElementById('qnav');
  const parts = [['vodarenstvo', 'Vodárenstvo', 'v'], ['odkanalizovanie', 'Odkanalizovanie', 'k']];
  nav.innerHTML = parts.map(([id, lab, pre]) => `<div class="qr ${pre === "v" ? "pa" : "pk"}"><a class="pl" href="#${id}">${lab}</a>` +
    arts.filter(a => a.id[0] === pre).map(a => `<a href="#${a.id}" data-q="${a.id}" title="${a.querySelector('h3').textContent.replace(/"/g, '')}">${a.id.slice(1)}</a>`).join('') + '</div>').join('');
  const prog = () => {
    const n = arts.filter(a => known.has(a.id)).length;
    document.getElementById('pTxt').textContent = `Viem ${n} z ${arts.length}`;
    document.getElementById('pBar').style.width = (100 * n / arts.length) + '%';
    nav.querySelectorAll('[data-q]').forEach(a => a.classList.toggle('ok', known.has(a.dataset.q)));
  };
  arts.forEach(a => {
    const b = a.querySelector('.kn');
    b.setAttribute('aria-pressed', known.has(a.id));
    b.addEventListener('click', () => {
      known.has(a.id) ? known.delete(a.id) : known.add(a.id);
      b.setAttribute('aria-pressed', known.has(a.id));
      store.set('zvo-known', [...known]); prog();
    });
    const rv = a.querySelector('.rv');
    rv.addEventListener('click', () => {
      const o = a.classList.toggle('open');
      rv.textContent = o ? 'Skryť odpoveď' : 'Ukáž odpoveď';
    });
  });
  prog();
  // režim
  const setMode = m => {
    document.body.classList.toggle('quiz', m === 'quiz');
    document.querySelectorAll('#mode button').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === m));
    document.getElementById('modeHint').textContent = m === 'quiz'
      ? 'Odpovede sú skryté. Povedz si odpoveď nahlas, potom ju odkry a označ, či ju vieš.'
      : 'Všetky odpovede sú viditeľné. Na precvičenie prepni na Skúšanie.';
    store.set('zvo-mode', m);
  };
  document.getElementById('mode').addEventListener('click', e => {
    const b = e.target.closest('button'); if (b) setMode(b.dataset.v);
  });
  setMode(store.get('zvo-mode', 'learn'));
  // vyhľadávanie
  const norm = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  arts.forEach(a => { a._t = norm(a.textContent + ' ' + (a.dataset.t || '')); });
  const q = document.getElementById('q'), qc = document.getElementById('qc');
  q.addEventListener('input', () => {
    const v = norm(q.value.trim());
    let n = 0;
    arts.forEach(a => { const hit = !v || a._t.includes(v); a.classList.toggle('hid', !hit); if (hit) n++; });
    document.querySelectorAll('section.part').forEach(s => s.classList.toggle('hid', !s.querySelector('article.q:not(.hid)')));
    qc.textContent = v ? (n ? `Nájdené otázky: ${n}` : 'Nič sa nenašlo') : '';
  });
  // animácie len vo viditeľnej časti
  ioAct = new IntersectionObserver(es => es.forEach(e => {
    const f = e.target, i = f._i || {}, vis = e.isIntersecting && !RM;
    f.classList.toggle('on', vis);
    f.querySelectorAll('svg').forEach(s => { if (s.pauseAnimations) vis ? s.unpauseAnimations() : s.pauseAnimations(); });
    if (i.tick) vis ? live.add(i) : live.delete(i);
  }), {threshold: 0.05});
  const ioLoad = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { ioLoad.unobserve(e.target); render(e.target); }
  }), {rootMargin: '600px 0px'});
  document.querySelectorAll('.fig[data-d]').forEach(f => ioLoad.observe(f));
  let last = 0;
  const loop = ts => {
    const dt = Math.min(0.05, (ts - last) / 1000 || 0); last = ts;
    live.forEach(i => { try { i.tick(dt); } catch (err) { console.error(err); live.delete(i); } });
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
}
// fotky z Wikimedia Commons: pri chybe skús Special:FilePath, potom ukáž odkaz na Commons
(function () {
  const fail = img => {
    if (img.dataset.alt && !img.dataset.retry) { img.dataset.retry = '1'; img.src = img.dataset.alt; return; }
    const f = img.closest('figure.fo'); if (f) f.classList.add('fail');
  };
  const hook = () => document.querySelectorAll('figure.fo img').forEach(img => {
    if (img._fo) return; img._fo = 1;
    img.addEventListener('error', () => fail(img));
    if (img.complete && img.naturalWidth === 0 && img.currentSrc) fail(img);
  });
  hook();
  document.addEventListener('DOMContentLoaded', hook);
})();
document.addEventListener('DOMContentLoaded', init);
}
