/* Odkanalizovanie: schémy k otázkam 1–10 */
{
'use strict';
const {t, p, r, l, c} = H;
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));

/* K1 – jednotná a delená sústava, sucho a dážď */
D.k1 = el => {
  let s = `<path d="M0 150H600L612 260H680V330H0Z" class="soil"/><path d="M603 170H680V260H612Z" class="wf"/>` + p('M614 200H676', 'fw') + p('M0 150H600', 'gl');
  s += `<g class="rn">${H.rain(10, 420, 26, 140, 26, 8, 1)}</g>`;
  [40, 112].forEach(x => { s += H.house(x, 150, 46, 36); });
  s += r(192, 147, 18, 5, 'inkf') + t(201, 138, 'vpusť', 'ts tm');
  s += r(440, 118, 50, 32, 'k sf') + `<ellipse cx="516" cy="134" rx="20" ry="15" class="k wf"/>` + t(490, 108, 'ČOV', 'tb tm');
  s += p('M540 138H590L606 190', 'pp6') + p('M540 138H590L606 190', 'fw');
  // jednotná
  const tube = (x1, x2, y, h, cls) => `<rect x="${x1}" y="${y}" width="${x2 - x1}" height="${h}" class="k bgf ${cls}"/>`;
  s += `<g class="mj">` + tube(20, 340, 208, 22, '') + tube(390, 470, 208, 22, '') + r(340, 194, 50, 60, 'k2 bgf') + tube(390, 606, 262, 16, '') + p('M470 208V150', 'pp6') + `</g>`;
  s += `<g class="mj">` + r(21, 224, 318, 5, 'sf') + r(391, 224, 78, 5, 'sf') + r(342, 238, 46, 14, 'sf') + `</g>`;
  s += `<g class="mj rn">` + r(21, 212, 318, 12, 'wf') + r(391, 214, 78, 10, 'wf') + r(342, 216, 46, 22, 'wf') + r(391, 268, 214, 9, 'mixf') + p('M392 272H606', 'fw') + p('M392 273H606', 'fs') + p('M352 238C366 238 376 250 390 268', 'fw') + `</g>`;
  s += `<g class="mj">` + p('M24 219H338M394 219H468M470 208V152', 'fs') + `</g><g class="mj rn">` + p('M24 216H338M394 216H468', 'fw') + `</g>`;
  s += `<g class="mj">` + p('M76 150V208M148 150V208', 'k') + p('M90 114V122H96V208M162 114V122H168V208M201 152V208', 'k') + `</g>`;
  s += `<g class="mj">` + t(180, 248, 'jednotná stoka', 'tb tm') + t(365, 186, 'odľahčovacia komora', 'ts tm tb') + `</g><g class="mj rn">` + t(500, 296, 'odľahčenie zriedených vôd do toku', 'ts tm tb') + `</g>`;
  // delená
  s += `<g class="md">` + tube(20, 470, 196, 18, '') + p('M470 196V150', 'pp6') + tube(20, 606, 236, 20, '') + r(21, 209, 448, 4, 'sf') + p('M24 205H468M470 196V152', 'fs') + p('M76 150V196M148 150V196', 'k') + p('M90 114V122H98V236M162 114V122H170V236M201 152V236', 'k') + `</g>`;
  s += `<g class="md rn">` + r(21, 240, 584, 15, 'wf') + p('M24 247H606', 'fw') + `</g>`;
  s += `<g class="md">` + t(300, 190, 'splašková stoka', 'ts tb') + t(300, 276, 'dažďová stoka', 'ts tb') + `</g>`;
  s += t(640, 160, 'tok', 'tb tm');
  const ctl = H.seg('k1s', [['J', 'Jednotná'], ['D', 'Delená']], 'J', 'Sústava') + H.seg('k1w', [['0', 'Sucho'], ['1', 'Dážď']], '1', 'Počasie');
  const {svg, out} = H.frame(el, H.sv(680, 330, s, 'Jednotná a delená stoková sústava za sucha a počas dažďa'), ctl, true);
  svg.classList.add('k1');
  let sy = 'J', rain = '1';
  const T = {
    J0: '<b>Jednotná sústava za sucha:</b> stokou tečú len splaškové vody a celý prietok ide na ČOV.',
    J1: '<b>Jednotná sústava v daždi:</b> do tej istej stoky priteká aj dažďová voda. Odľahčovacia komora pustí na ČOV len stanovený prietok, zvyšok zriedených odpadových vôd odtečie do toku.',
    D0: '<b>Delená sústava za sucha:</b> splašková stoka vedie splašky na ČOV, dažďová stoka je prázdna.',
    D1: '<b>Delená sústava v daždi:</b> dažďová voda ide vlastnou stokou do toku (prípadne cez dažďovú nádrž), prítok na ČOV sa takmer nezmení.'};
  const set = () => { svg.classList.toggle('sysJ', sy === 'J'); svg.classList.toggle('sysD', sy === 'D'); svg.classList.toggle('rain', rain === '1'); out.innerHTML = T[sy + rain]; };
  H.bindSeg(el, 'k1s', v => { sy = v; set(); }); H.bindSeg(el, 'k1w', v => { rain = v; set(); }); set();
  return {};
};

/* K2 – profily stôk v mierke s človekom */
D.k2 = el => {
  const egg = (cx, top, B, Hh, off = 0) => {
    const R = B / 2 + off, bot = top + Hh + off, tp = top - off, my = tp + R + .55 * (bot - tp - R);
    return `M${cx - R} ${tp + R}A${R} ${R} 0 0 1 ${cx + R} ${tp + R}C${cx + R} ${my} ${cx + .35 * R} ${bot} ${cx} ${bot}C${cx - .35 * R} ${bot} ${cx - R} ${my} ${cx - R} ${tp + R}Z`;
  };
  const man = (x, fy) => `<g class="man"><circle cx="${x}" cy="${fy - 163}" r="11"/><path d="M${x} ${fy - 150}V${fy - 86}M${x} ${fy - 86}L${x - 11} ${fy}M${x} ${fy - 86}L${x + 11} ${fy}M${x} ${fy - 140}L${x - 18} ${fy - 96}M${x} ${fy - 140}L${x + 18} ${fy - 96}"/></g>`;
  const crouch = (x, fy) => `<g class="man"><circle cx="${x + 12}" cy="${fy - 92}" r="10"/><path d="M${x + 8} ${fy - 80}L${x - 10} ${fy - 44}L${x + 14} ${fy - 38}L${x + 4} ${fy}M${x + 6} ${fy - 72}L${x + 26} ${fy - 50}"/></g>`;
  let s = p('M20 270H660', 'km dsh');
  s += c(90, 240, 38, 'cn') + c(90, 240, 30, 'bgf k') + `<path d="M66 258A30 30 0 0 0 114 258Z" class="sf"/>` + man(160, 270) + H.dimV(44, 270, 210, '0,6 m', -1) + H.dimV(196, 270, 107, '1,75 m');
  s += `<path d="${egg(340, 150, 80, 120, 10)}" class="cn"/><path d="${egg(340, 150, 80, 120)}" class="bgf k"/>` + crouch(336, 266) + H.dimV(282, 270, 150, '1,2 m', -1);
  s += `<path d="${egg(540, 60, 140, 210, 12)}" class="cn"/><path d="${egg(540, 60, 140, 210)}" class="bgf k"/>` + man(540, 266) + H.dimV(452, 270, 60, '2,1 m', -1);
  s += t(90, 194, 'DN 600', 'ts tm') + t(340, 132, '800/1200', 'ts tm') + t(540, 40, '1400/2100', 'ts tm');
  s += t(90, 296, 'neprielezná', 'tb tm') + t(90, 312, 'do ~1,0 m', 'ts tm') + t(340, 296, 'prielezná', 'tb tm') + t(340, 312, '~1,0–1,5 m', 'ts tm') + t(540, 296, 'priechodná', 'tb tm') + t(540, 312, 'nad 1,5 m', 'ts tm');
  let h = '';
  [[20, 150, 3, 'prípojka', 'DN 150'], [150, 290, 5, 'uličná stoka', 'min. DN 300'], [290, 430, 8, 'hlavná stoka', ''], [430, 600, 12, 'kmeňová stoka', '(zberač)']].forEach(([a, b, w, n, d]) => {
    h += `<path d="M${a} 34H${b}" style="stroke:var(--pipe);stroke-width:${w + 6};fill:none"/><path d="M${a} 34H${b}" class="fs" style="stroke-width:${Math.max(2, w - 2)}"/>` + t((a + b) / 2, 68, n, 'ts tm tb') + (d ? t((a + b) / 2, 84, d, 'ts tm') : '');
  });
  h += r(604, 18, 60, 32, 'k sf', 4) + t(634, 39, 'ČOV', 'tb tm nh');
  el.innerHTML = `<div class="sc">${H.sv(680, 322, s, 'Profily stôk v mierke s človekom vysokým 1,75 m')}</div><div class="sc">${H.sv(680, 92, h, 'Hierarchia stokovej siete od prípojky po zberač')}</div>`;
  return {st: 1};
};

/* K3 – periodicita dažďa (interaktívne) */
D.k3 = el => {
  const drop = 'M0 -12C5 -4 8 0 8 4A8 8 0 0 1 -8 4C-8 0 -5 -4 0 -12Z';
  const INT = {'2': .42, '1': .55, '0.5': .67, '0.2': .82, '0.1': .94};
  const ctl = H.seg('k3p', [['2', 'p = 2'], ['1', 'p = 1'], ['0.5', 'p = 0,5'], ['0.2', 'p = 0,2'], ['0.1', 'p = 0,1']], '0.5', 'Periodicita');
  const {svg, out} = H.frame(el, H.sv(680, 250, '', 'Výskyt dažďa danej periodicity za 20 rokov'), ctl, true);
  const draw = v => {
    const pp = +v, N = 1 / pp;
    let g = t(40, 30, 'Koľkokrát sa za 20 rokov dosiahne alebo prekročí dážď s periodicitou p', 'tb');
    for (let i = 0; i < 20; i++) g += r(40 + i * 30, 52, 27, 50, 'k bgf', 4) + t(53.5 + i * 30, 120, i + 1, 'ts tm');
    g += t(36, 120, 'rok', 'ts te');
    const ev = [];
    if (pp >= 1) { for (let i = 0; i < 20; i++) for (let j = 0; j < pp; j++) ev.push([53.5 + i * 30 + (pp > 1 ? (j ? 6 : -6) : 0), 80, pp > 1 ? .62 : .9]); }
    else for (let k = 0; k < Math.round(20 * pp); k++) { const y = Math.floor((k + .5) / pp); ev.push([53.5 + y * 30, 80, .9]); }
    ev.forEach(([x, y, sc], i) => { g += `<g transform="translate(${x} ${y}) scale(${sc})"><path d="${drop}" class="wsf pop" style="animation-delay:${(i * .03).toFixed(2)}s"/></g>`; });
    g += t(40, 160, `p = ${H.fmt(pp, pp < 1 ? 1 : 0)}  →  N = 1/p = ${N < 1 ? 'pol roka' : H.fmt(N) + (N === 1 ? ' rok' : N < 5 ? ' roky' : ' rokov')}`, 'tx2 tb');
    g += t(40, 196, 'návrhová intenzita dažďa', 'ts tb') + r(200, 184, 440, 16, 'linef', 8) + `<rect x="200" y="184" width="${(440 * INT[v]).toFixed(0)}" height="16" rx="8" class="wsf grow"/>` + t(200, 220, 'slabší, častejší dážď', 'ts') + t(640, 220, 'silnejší, zriedkavejší dážď', 'ts te');
    svg.innerHTML = g;
    const n = Math.round(20 * pp);
    out.innerHTML = pp > 1 ? `<b>p = 2:</b> taký dážď sa vyskytne v priemere dvakrát za rok, teda asi ${n}-krát za 20 rokov. Návrh na takú periodicitu znamená slabú ochranu.`
      : `<b>p = ${H.fmt(pp, pp < 1 ? 1 : 0)}:</b> dážď s touto intenzitou a trvaním sa v priemere dosiahne alebo prekročí raz za ${H.fmt(N)} ${N === 1 ? 'rok' : N < 5 ? 'roky' : 'rokov'}, teda asi ${n}-krát za 20 rokov. Čím menšia periodicita, tým silnejší návrhový dážď a väčšie potrubie.`;
  };
  H.bindSeg(el, 'k3p', draw); draw('0.5');
  return {};
};

/* K4 – modelové dažde (hyetogramy) */
D.k4 = el => {
  const D6 = [
    ['blokový', 'konštantná intenzita (IDF)', Array(12).fill(.55)],
    ['Šifaldov', 'nástup – jadro – doznievanie', [.35, .35, .35, .9, .9, .9, .9, .25, .25, .25, .25, .25]],
    ['Chicagský (Keifer–Chu)', 'vrchol odvodený z IDF', [.12, .18, .28, .5, 1, .6, .38, .27, .2, .16, .13, .11]],
    ['Desbordesov', 'dvojitý trojuholník', [.12, .16, .2, .24, .3, .95, .95, .3, .24, .2, .16, .12]],
    ['Eulerov typ II', 'vrchol v 1/3 trvania', [.2, .3, .45, 1, .6, .42, .32, .26, .22, .18, .15, .13]],
    ['historický (nameraný)', 'skutočný priebeh, zrážkové rady', [.1, .35, .2, .6, .85, .3, .5, .15, .25, .1, .05, .12]]];
  let s = '';
  D6.forEach(([n, d, v], i) => {
    const x = 20 + (i % 3) * 225, y = 20 + Math.floor(i / 3) * 158, bw = 183 / 12;
    s += t(x + 2, y + 12, n, 'tb') + t(x + 2, y + 28, d, 'ts');
    v.forEach((h, j) => { s += r((x + 6 + j * bw + 1.5).toFixed(1), (y + 124 - h * 80).toFixed(1), (bw - 3).toFixed(1), (h * 80).toFixed(1), 'wsf'); });
    s += p(`M${x + 6} ${y + 40}V${y + 124}H${x + 192}`, 'k') + t(x + 192, y + 138, 't', 'ts te') + t(x + 10, y + 44, 'i', 'ts');
    s += `<line x1="${x + 6}" y1="${y + 36}" x2="${x + 6}" y2="${y + 124}" class="cur">${H.RM ? '' : H.an('x1', `${x + 6};${x + 189}`, 6) + H.an('x2', `${x + 6};${x + 189}`, 6)}</line>`;
  });
  el.innerHTML = `<div class="sc">${H.sv(680, 330, s, 'Hyetogramy šiestich modelových dažďov, schematicky')}</div>`;
  return {st: 2.5};
};

/* K5 – metóda medzných intenzít (interaktívne) */
D.k5 = el => {
  const OK = [{S: 1, psi: .35, ts: 1.45}, {S: 1.6, psi: .37, ts: 1.53}, {S: 1.5, psi: .37, ts: 1.01}, {S: 1.2, psi: .57, ts: 1.01}];
  const t0 = 5, q = tm => 1400 / (tm + 8) ** .75;
  let cs = 0, ct = 0;
  const ROWS = OK.map(o => { cs += o.S * o.psi; ct += o.ts; const tm = t0 + ct, qq = q(tm); return {Sr: cs, t: tm, q: qq, Q: cs * qq}; });
  const xs = [60, 180, 300, 420, 560], X = tm => 70 + tm * 570 / 20, Y = qq => 350 - qq * 150 / 250;
  let sel = 3;
  const ctl = H.seg('k5p', OK.map((_, i) => [String(i), 'Profil ' + (i + 1)]), '3', 'Posudzovaný profil');
  const {svg, out} = H.frame(el, H.sv(680, 394, '', 'Plán stoky s okrskami a krivka intenzity dažďa v závislosti od trvania'), ctl, true);
  const draw = () => {
    let g = '';
    OK.forEach((o, i) => {
      const a = xs[i], b = xs[i + 1];
      g += `<rect x="${a + 2}" y="40" width="${b - a - 4}" height="120" rx="6" class="okr${i <= sel ? ' on' : ''}"/>` + t((a + b) / 2, 70, 'okrsok ' + (i + 1), 'tb tm') + t((a + b) / 2, 128, `S = ${H.fmt(o.S, 1)} ha`, 'ts tm') + t((a + b) / 2, 144, `Ψ = ${H.fmt(o.psi, 2)}`, 'ts tm');
    });
    g += p('M60 100H630', 'pp6') + p('M60 100H630', 'fs') + t(636, 104, 'ďalej', 'ts');
    OK.forEach((_, i) => { g += `<circle cx="${xs[i + 1]}" cy="100" r="10" class="${i === sel ? 'accf' : 'k bgf'} pick" data-i="${i}"/>` + t(xs[i + 1], 86, 'P' + (i + 1), 'ts tm tb'); });
    g += H.axes(70, 350, 640, 200, [0, 5, 10, 15, 20].map(v => [v + ' min', X(v)]), [0, 50, 100, 150, 200, 250].map(v => [v, Y(v)]), 'trvanie dažďa = doba dotoku t', 'q (l/s·ha)');
    const cv = []; for (let tm = 2; tm <= 20; tm += .25) cv.push([X(tm), Y(q(tm))]);
    g += p(H.poly(cv), 'k2') + t(X(20), Y(q(20)) + 22, 'intenzita dažďa q(t), p = 1 (ilustračne)', 'ts te');
    ROWS.forEach((rw, i) => { g += `<circle cx="${X(rw.t)}" cy="${Y(rw.q)}" r="${i === sel ? 7 : 4.5}" class="${i === sel ? 'accf' : 'k bgf'}"/>`; });
    const rs = ROWS[sel];
    g += `<path d="M${X(rs.t)} 350V${Y(rs.q)}H70" class="km dsh"/>` + t(X(rs.t) + 10, Y(rs.q) - 12, `t = ${H.fmt(rs.t, 1)} min, q = ${H.fmt(rs.q)} l/(s·ha)`, 'tb ta');
    svg.innerHTML = g;
    svg.querySelectorAll('.pick').forEach(e => e.addEventListener('click', () => { sel = +e.dataset.i; el.querySelectorAll('#k5p button').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === String(sel))); draw(); }));
    out.innerHTML = `<table class="mini"><thead><tr><th>Profil</th><th>Sr = ΣΨ·S</th><th>t</th><th>q</th><th>Q = Sr·q</th></tr></thead><tbody>${ROWS.map((rw, i) => `<tr class="${i === sel ? 'sel' : ''}"><td>P${i + 1}</td><td class="n">${H.fmt(rw.Sr, 2)} ha</td><td class="n">${H.fmt(rw.t, 1)} min</td><td class="n">${H.fmt(rw.q)}</td><td class="n"><b>${H.fmt(rw.Q)} l/s</b></td></tr>`).join('')}</tbody></table><p class="note">Ilustračné hodnoty: povrchový dotok 5 min, časy prietoku stokami podľa podobných úsekov ako v semestrálnom zadaní.</p>`;
  };
  H.bindSeg(el, 'k5p', v => { sel = +v; draw(); }); draw();
  return {};
};

/* K6 – odtokový koeficient + kalkulačka */
D.k6 = el => {
  const SF = [['strecha', .9], ['asfalt', .9], ['zapieskovaná dlažba', .6], ['trávnik', .1], ['les', .05]];
  const arr = (x, y, len, w, dir) => dir === 'r'
    ? `<path d="M${x} ${y - w / 2}H${x + len - w}V${y - w}L${x + len + 2} ${y}L${x + len - w} ${y + w}V${y + w / 2}H${x}Z" class="wsf"/>`
    : `<path d="M${x - w / 2} ${y}V${y + len - w}H${x - w}L${x} ${y + len + 2}L${x + w} ${y + len - w}H${x + w / 2}V${y}Z" class="arrd"/>`;
  let s = '';
  SF.forEach(([n, psi], i) => {
    const x = 10 + i * 134;
    s += r(x, 206, 126, 50, 'soil') + H.rain(x + 4, x + 120, 44, 170, 7, 20 + i, 1.1);
    if (i === 0) s += `<path d="M${x} 206L${x + 63} 176L${x + 126} 206Z" class="ssf k"/>`;
    if (i === 1) s += r(x, 198, 126, 8, 'mutf');
    if (i === 2) for (let k = 0; k < 7; k++) s += r(x + 2 + k * 18, 198, 15, 8, 'linef k');
    if (i === 3) s += p(`M${x} 204H${x + 126}`, 'gl') + [...Array(10)].map((_, k) => `<path d="M${x + 6 + k * 12} 204l-3 -9M${x + 6 + k * 12} 204l3 -8" class="gl" style="stroke-width:1.6"/>`).join('');
    if (i === 4) s += p(`M${x} 204H${x + 126}`, 'gl') + [24, 64, 104].map(dx => r(x + dx - 3, 176, 6, 28, 'slf') + c(x + dx, 162, 22, 'grf') + c(x + dx - 10, 172, 14, 'grf')).join('');
    s += arr(x + 26, i === 0 ? 168 : 186, 72, 2 + 12 * psi, 'r') + arr(x + 63, 212, 28, 2 + 12 * (1 - psi), 'd');
    s += t(x + 63, 24, n, 'tb tm') + t(x + 63, 278, `Ψ ≈ ${H.fmt(psi, psi < .1 ? 2 : 1)}`, 'tb tm');
  });
  s += t(14, 300, 'modrá šípka: povrchový odtok, hnedá: vsak a výpar', 'ts');
  const ctl = H.range('k6a', 'Strechy (Ψ 0,9)', 0, 200, 5, 30) + H.range('k6b', 'Asfalt, betón (Ψ 0,9)', 0, 200, 5, 25) + H.range('k6c', 'Dlažba so zapieskovanými škárami (Ψ 0,6)', 0, 200, 5, 10) + H.range('k6d', 'Zeleň (Ψ 0,1)', 0, 200, 5, 35);
  const {out} = H.frame(el, H.sv(680, 310, s, 'Povrchový odtok z piatich druhov povrchu'), ctl, true);
  const ids = ['k6a', 'k6b', 'k6c', 'k6d'], PS = [.9, .9, .6, .1];
  const draw = () => {
    const S = ids.map(id => +el.querySelector('#' + id).value / 100);
    ids.forEach((id, i) => { el.querySelector('#' + id + 'o').textContent = H.fmt(S[i], 2) + ' ha'; });
    const St = S.reduce((a, b) => a + b, 0), Sr = S.reduce((a, b, i) => a + b * PS[i], 0);
    out.innerHTML = St ? `Povodie S = <b>${H.fmt(St, 2)} ha</b>, redukovaná plocha Sr = Σ Ψ·S = <b>${H.fmt(Sr, 2)} ha</b>, priemerný odtokový koeficient <b>Ψ = ${H.fmt(Sr / St, 2)}</b>. Do stoky odtečie ${H.fmt(Sr / St * 100)} % zrážky.` : 'Nastav aspoň jednu plochu.';
  };
  ids.forEach(id => el.querySelector('#' + id).addEventListener('input', draw)); draw();
  return {st: .6};
};

/* K7 – opatrenia na pozemku */
D.k7 = el => {
  let s = r(0, 210, 680, 120, 'soil') + p('M0 210H680', 'gl') + H.rain(0, 440, 30, 100, 24, 33, 1.1);
  s += r(60, 120, 140, 90, 'k bgf') + r(54, 112, 152, 8, 'k cn') + r(80, 140, 26, 26, 'wl k') + r(150, 140, 26, 26, 'wl k');
  s += `<g class="mB">` + r(54, 102, 152, 10, 'grf') + [...Array(12)].map((_, k) => `<path d="M${60 + k * 12} 102l-3 -8M${60 + k * 12} 102l3 -7" class="gl" style="stroke-width:1.6"/>`).join('') + t(130, 88, 'zelená strecha', 'ts tm tb') + `</g>`;
  s += p('M206 116H214V210', 'pp6');
  s += `<g class="mA">` + p('M214 210V306', 'pp6') + p('M214 120V306', 'fw') + t(222, 160, 'zvod rovno do stoky', 'ts') + `</g>`;
  s += `<g class="mB">` + r(224, 222, 56, 48, 'k bgf', 6) + r(226, 240, 52, 28, 'wf') + p('M214 210V228H224', 'pp6') + p('M280 238H440', 'pp6') + r(440, 226, 120, 36, 'k grav') + p('M450 244H550', 'fw') + p('M500 262V306', 'k') + H.valve(500, 284, 6);
  s += t(252, 286, 'nádrž na dažďovú vodu', 'ts tm tb') + t(500, 222, 'vsakovací blok', 'ts tm tb') + t(512, 289, 'regulovaný odtok', 'ts') + `</g>`;
  s += `<g class="mA">` + r(300, 204, 120, 6, 'mutf') + r(404, 208, 14, 4, 'inkf') + p('M411 212V306', 'pp6') + p('M300 207H411V306', 'fw') + t(360, 196, 'asfalt', 'ts tm tb') + t(420, 230, 'vpusť', 'ts') + `</g>`;
  s += `<g class="mB">` + [...Array(7)].map((_, k) => r(302 + k * 17, 204, 14, 6, 'linef k')).join('') + [320, 350, 380, 410].map(x => `<path d="M${x} 214V236" class="fw"/>`).join('') + t(360, 196, 'priepustná dlažba', 'ts tm tb') + `<path d="M584 210Q622 236 660 210Z" class="wl"/>` + `<path d="M600 214l-4 -14M612 218l2 -16M636 216l4 -14" class="gl"/>` + t(622, 196, 'dažďová záhrada', 'ts tm tb') + `</g>`;
  s += p('M0 306H680', 'pp') + `<path d="M0 306H680" class="fs sew"/>` + t(8, 326, 'verejná kanalizácia', 'ts tb');
  // hydrogram
  const hx = 470, hy = 110, hw = 190, hh = 80;
  const curve = (pk, tp, k) => { const pts = []; for (let i = 0; i <= 40; i++) { const u = i / 40, x = u * 4; pts.push([hx + u * hw, hy - hh * pk * (x / tp) * Math.exp(1 - x / tp) ** k]); } return H.poly(pts); };
  s += r(hx - 10, 14, hw + 20, hh + 34, 'k bgf', 8) + p(`M${hx} ${hy - hh}V${hy}H${hx + hw}`, 'k') + t(hx, 30, 'odtok do kanalizácie', 'ts tb');
  s += `<path d="${curve(1, .7, 1)}" class="hA"/><path d="${curve(.42, 1.4, 1)}" class="hB"/>` + t(hx + hw, hy + 16, 'čas', 'ts te');
  const ctl = H.seg('k7m', [['A', 'Bez opatrení'], ['B', 'S opatreniami']], 'B', 'Stav pozemku');
  const {svg, out} = H.frame(el, H.sv(680, 334, s, 'Pozemok bez opatrení a s opatreniami na zadržanie dažďovej vody'), ctl, true);
  svg.classList.add('k7');
  const set = v => {
    svg.classList.toggle('mBon', v === 'B');
    out.innerHTML = v === 'B' ? 'Zelená strecha, nádrž, vsakovací blok, priepustná dlažba a dažďová záhrada zadržia väčšinu vody. Do kanalizácie odteká málo a neskôr – <b>nižšia špička</b>.' : 'Strecha a asfalt sú napojené priamo do kanalizácie: voda odtečie <b>rýchlo a naraz</b>, stoka dostane vysokú špičku.';
  };
  H.bindSeg(el, 'k7m', set); set('B');
  return {};
};

/* K8 – podmienky vsakovania */
D.k8 = el => {
  const n = (x, y, k) => `<circle cx="${x}" cy="${y}" r="11" class="num"/><text x="${x}" y="${y + 4.5}" class="t tb tm nh">${k}</text>`;
  let s = r(0, 110, 680, 20, 'soil') + r(0, 130, 680, 120, 'sand') + r(0, 250, 680, 70, 'aqf') + p('M0 250H680', 'wls dsh') + p('M0 110H440', 'gl');
  s += `<path d="M14 50L80 22L146 50Z" class="k ssf"/>` + r(20, 50, 120, 60, 'k bgf') + r(20, 110, 120, 60, 'k cn') + r(26, 116, 108, 48, 'bgf');
  s += p('M140 64H150V122H270', 'pp6') + p('M150 70V122H270', 'fw');
  s += `<rect x="270" y="128" width="100" height="62" class="grav"/><rect x="270" y="128" width="100" height="62" class="k dsh" style="fill:none"/>`;
  ['M300 190V228', 'M340 190V228', 'M270 170H240', 'M370 170H400'].forEach(d => { s += `<path d="${d}" class="fw" marker-end="url(#aW)"/>`; });
  s += H.dimV(392, 190, 250, '≥ 1 m') + H.dimH(140, 270, 206, 'odstup od budovy');
  s += r(440, 104, 240, 6, 'mutf') + r(470, 130, 60, 42, 'k bgf', 4) + r(472, 134, 56, 6, 'fat') + p('M452 110V150H470M530 150H570', 'pp6') + p('M452 112V150H470M530 150H570', 'fw') + r(570, 130, 80, 50, 'grav');
  s += t(560, 96, 'komunikácia', 'ts tm tb') + t(500, 194, 'odlučovač', 'ts tm') + t(500, 208, 'ropných látok', 'ts tm');
  s += t(10, 268, 'max. hladina podzemnej vody', 'ts tw tb') + t(320, 120, 'vsakovacie zariadenie', 'ts tm tb') + t(160, 146, 'piesok, štrk', 'ts');
  s += `<g transform="translate(470 40)"><circle r="22" class="k bgf"/><rect x="-6" y="-12" width="12" height="20" class="k wl"/><path d="M-16 -16L16 16" style="stroke:var(--acc);stroke-width:4"/></g>` + t(500, 34, 'mimo ochranných pásiem', 'ts') + t(500, 50, 'vodných zdrojov', 'ts');
  s += n(214, 160, 1) + n(420, 204, 2) + n(500, 236, 3) + n(205, 230, 4) + n(436, 40, 5);
  let k = '';
  const X = e => 40 + (-1 - e) * 75;
  k += r(X(-3), 18, X(-6) - X(-3), 72, 'wl') + t((X(-3) + X(-6)) / 2, 34, 'vhodné na vsakovanie', 'ts tm tb tw');
  k += t(40, 14, 'rýchle: voda sa neprečistí', 'ts') + t(640, 14, 'pomalé: voda nevsiakne', 'ts te');
  [['štrk', -1, -3, 46], ['piesok', -3, -5, 62], ['prachovitý piesok', -5, -7, 46], ['hlina, spraš', -6, -8, 78], ['íl', -8, -9, 62]].forEach(([nn, a, b, y]) => { k += r(X(a), y - 9, X(b) - X(a), 11, 'sf', 4) + t(X(b) + 5, y, nn, 'ts'); });
  k += p('M40 96H640', 'k');
  for (let e = -1; e >= -9; e--) k += l(X(e), 92, X(e), 100, 'k') + t(X(e), 116, `10<tspan dy="-5" font-size="10">${e}</tspan>`, 'ts tm');
  k += t(4, 88, 'kf', 'ts tb');
  el.innerHTML = `<div class="sc">${H.sv(680, 320, s, 'Rez vsakovacím zariadením s podmienkami vsakovania')}</div><div class="sc">${H.sv(680, 124, k, 'Stupnica koeficientu filtrácie zemín, približne')}</div>`;
  return {st: 1};
};

/* K9 – detenčná nádrž (interaktívne) */
D.k9 = el => {
  const x0 = 60, x1 = 430, y0 = 290, y1 = 40, Tm = 120, Qm = 900, X = tm => x0 + (x1 - x0) * tm / Tm, Y = qq => y0 - (y0 - y1) * qq / Qm;
  const qin = tm => 800 * (tm / 25) * Math.exp(1 - tm / 25), dt = .5;
  const sim = qr => { let S = 0, mx = 0; const o = []; for (let tm = 0; tm <= Tm; tm += dt) { const a = qin(tm); let q = a; if (a > qr || S > 0) { q = Math.min(qr, a + S / (dt * 60) * 1000); S += (a - q) * dt * 60 / 1000; S = Math.max(0, S); } mx = Math.max(mx, S); o.push({tm, a, q, S}); } return {o, V: mx}; };
  const Vref = sim(100).V;
  const ctl = H.range('k9q', 'Povolený odtok Qreg', 100, 700, 20, 300);
  const {svg, out} = H.frame(el, H.sv(680, 340, '', 'Hydrogram prítoku a regulovaného odtoku z detenčnej nádrže'), ctl, true);
  const iq = el.querySelector('#k9q');
  let res = null, tt = 0, TANK = null, CUR = null, OUTA = null, top = 0;
  const draw = () => {
    const qr = +iq.value; el.querySelector('#k9qo').textContent = qr + ' l/s';
    res = sim(qr);
    const {o, V} = res;
    let g = H.axes(x0, y0, x1, y1, [0, 30, 60, 90, 120].map(v => [v + ' min', X(v)]), [0, 300, 600, 900].map(v => [v, Y(v)]), 'čas', 'Q (l/s)');
    const up = o.map(d => [X(d.tm), Y(d.a)]), dn = o.map(d => [X(d.tm), Y(d.q)]);
    g += `<path d="${H.poly(up)}${H.poly(dn.slice().reverse()).replace('M', 'L')}Z" class="stor"/>`;
    g += p(H.poly(up), 'k2') + p(H.poly(dn), 'sys') + p(`M${x0} ${Y(qr)}H${x1}`, 'km dsh');
    g += t(X(26), Y(800) - 10, 'prítok', 'tb') + t(x1, Y(qr) - 8, 'povolený odtok', 'ts tw tb te') + t(X(36), Y(qr) + 44, 'zadržaný objem', 'ts tb ta');
    top = 270 - Math.max(40, 220 * V / Vref);
    g += `<path d="M480 ${top}V270H640V${top}" class="k2"/><clipPath id="k9c"><rect x="482" y="${top}" width="156" height="${268 - top}"/></clipPath><rect id="k9w" x="482" y="268" width="156" height="0" class="wf" clip-path="url(#k9c)"/>`;
    g += p(`M440 60H520V${top}`, 'pp6') + p(`M440 60H520V${top}`, 'fw') + p('M640 262H676', 'pp6') + `<path id="k9o" d="M640 262H676" class="fw"/>` + H.valve(656, 262, 7);
    g += t(574, top - 10, `V ≈ ${H.fmt(Math.round(V / 10) * 10)} m³`, 'tb') + t(560, 300, 'detenčná nádrž', 'ts tm tb') + t(660, 290, 'škrtenie', 'ts tm');
    g += `<line id="k9cur" x1="${x0}" y1="${y1}" x2="${x0}" y2="${y0}" class="cur"/>`;
    svg.innerHTML = g;
    TANK = svg.querySelector('#k9w'); CUR = svg.querySelector('#k9cur'); OUTA = svg.querySelector('#k9o');
    out.innerHTML = `Pri povolenom odtoku <b>${qr} l/s</b> treba zadržať asi <b>${H.fmt(Math.round(V / 10) * 10)} m³</b>. Kulminácia za nádržou klesne z 800 l/s na ${qr} l/s.`;
    paint();
  };
  const paint = () => {
    if (!res) return;
    const i = Math.min(res.o.length - 1, Math.round(tt / dt)), d = res.o[i];
    const h = res.V ? d.S / res.V * (268 - top) : 0;
    TANK.setAttribute('y', (268 - h).toFixed(1)); TANK.setAttribute('height', h.toFixed(1));
    CUR.setAttribute('x1', X(d.tm).toFixed(1)); CUR.setAttribute('x2', X(d.tm).toFixed(1));
    OUTA.style.strokeWidth = (1.5 + 4 * d.q / 800).toFixed(1);
  };
  iq.addEventListener('input', draw); draw();
  const tick = s => { tt = (tt + s * 10) % Tm; paint(); };
  return {tick, pre: 90};
};

/* K10 – odľahčovacia komora (interaktívne) */
D.k10 = el => {
  const ctl = H.range('k10q', 'Prietok Q ako násobok Qk', 2, 40, 1, 25);
  const {svg, out} = H.frame(el, H.sv(680, 340, '', 'Odľahčovacia komora v pôdoryse a v reze'), ctl, true);
  const iq = el.querySelector('#k10q');
  const draw = () => {
    const Q = +iq.value / 10, toC = Math.min(Q, 1), ov = Math.max(0, Q - 1);
    el.querySelector('#k10qo').textContent = H.fmt(Q, 1) + ' · Qk';
    const w = v => (1.5 + 3.2 * v).toFixed(1);
    let g = t(20, 24, 'pôdorys', 'tb ts');
    g += r(20, 116, 140, 28, 'k bgf') + r(160, 90, 300, 80, 'k2 sfl') + r(220, 50, 200, 40, 'k bgf') + r(420, 60, 220, 20, 'k bgf') + r(460, 124, 180, 12, 'k bgf');
    g += p('M220 90H420', 'weir') + p('M226 100H414', 'km dsh') + t(320, 116, 'norná stena', 'ts tm');
    g += `<path d="M24 130H300" class="fs" style="stroke-width:${w(Q)}"/><path d="M300 130H636" class="fs" style="stroke-width:${w(toC)}"/>`;
    if (ov > 0) g += `<path d="M320 120V70H636" class="fs" style="stroke-width:${w(ov)}"/>`;
    g += t(24, 108, 'prítok z jednotnej stoky', 'ts') + t(640, 154, 'škrtiaca trať → ČOV', 'ts te tb') + t(640, 46, 'odľahčovacie potrubie → tok', 'ts te tb') + t(320, 40, 'prepadová hrana', 'ts tm');
    // rez
    const crest = 262, yl = Q <= 1 ? 320 - 58 * Q ** .7 : crest - 16 * (Q - 1) ** .667;
    g += t(20, 214, 'rez komorou', 'tb ts') + p('M120 230V320H330V262H346V330H560V230', 'k2') + r(122, yl, 208, 320 - yl, 'sfl2') + p(`M122 ${yl}H330`, 'wls');
    g += r(312, 236, 7, 56, 'inkf') + t(300, 226, 'norná stena', 'ts te');
    g += p(`M346 ${crest}H420`, 'km dsh') + t(424, crest + 4, 'hrana pri Qk', 'ts');
    if (ov > 0) { const th = Math.min(18, 3 + 6 * ov); g += `<path d="M330 ${yl}C352 ${yl} 362 300 372 326" class="fs" style="stroke-width:${th.toFixed(1)}"/>` + r(348, 318, 210, 10, 'sfl2'); }
    g += `<circle cx="225" cy="300" r="10" class="k bgf"/><path d="M218 293L232 307M232 293L218 307" class="k"/>` + t(244, 304, 'na ČOV', 'ts') + t(460, 306, 'do toku', 'ts tm');
    svg.innerHTML = g;
    out.innerHTML = Q <= 1 ? `Q = ${H.fmt(Q, 1)} · Qk: hladina je pod prepadovou hranou, <b>všetka voda ide na ČOV</b>.`
      : `Q = ${H.fmt(Q, 1)} · Qk: na ČOV ide <b>Qk (${H.fmt(100 / Q)} %)</b>, cez prepad odtečie <b>${H.fmt(ov, 1)} · Qk (${H.fmt(100 * ov / Q)} %)</b> zriedených vôd do toku.`;
  };
  iq.addEventListener('input', draw); draw();
  return {};
};
}
