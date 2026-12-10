/* Vodárenstvo: schémy k otázkam 12–22 */
{
'use strict';
const {t, p, r, l, c} = H;
const PI = Math.PI;
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ease = u => u * u * (3 - 2 * u);

/* V12 – koagulácia a flokulácia (častice) */
D.v12 = el => {
  const R = H.rnd(21), cxs = [115, 340, 565], cy = 150;
  const polar = (cx, rMax) => { const a = R() * 2 * PI, rr = 14 + R() * rMax; return {x: cx + rr * Math.cos(a), y: cy + rr * Math.sin(a)}; };
  const A = [...Array(14)].map(() => ({...polar(cxs[0], 80), vx: 0, vy: 0}));
  const B = [...Array(14)].map(() => polar(cxs[1], 74));
  const ION = [...Array(14)].map(() => ({x: cxs[1] - 90 + R() * 180, y: 46}));
  const C0 = [...Array(15)].map(() => polar(cxs[2], 76));
  const CT = C0.map((_, i) => { const k = i % 3, j = Math.floor(i / 3), cc = {x: cxs[2] + 44 * Math.cos(k * 2 * PI / 3 - PI / 2), y: cy + 44 * Math.sin(k * 2 * PI / 3 - PI / 2)}; return j ? {x: cc.x + 11 * Math.cos(j * PI / 2), y: cc.y + 11 * Math.sin(j * PI / 2)} : cc; });
  let s = '';
  ['1 Stabilný koloid', '2 Koagulácia', '3 Flokulácia'].forEach((ti, i) => { s += `<rect x="${cxs[i] - 105}" y="40" width="210" height="220" rx="12" class="wl k"/>` + t(cxs[i] - 98, 28, ti, 'tb tl'); });
  const pt = (id, cls = 'pcl') => `<g id="${id}"><circle r="6" class="${cls}"/><path d="M-3 0H3" class="minus"/></g>`;
  A.forEach((_, i) => { s += pt('a' + i); });
  B.forEach((_, i) => { s += pt('b' + i); });
  ION.forEach((_, i) => { s += `<g id="i${i}"><circle r="3.4" class="ion"/><path d="M-2 0H2M0 -2V2" class="plus"/></g>`; });
  C0.forEach((_, i) => { s += `<g id="c${i}"><circle r="6.5" class="pcl"/></g>`; });
  s += `<g transform="translate(${cxs[1]} 62)"><g><path d="M-12 0H12M0 -12V12" class="k2"/>${H.RM ? '' : H.rot(0, 0, .45)}</g></g>`;
  s += `<g transform="translate(${cxs[2]} 62)"><g><path d="M-14 0H14M0 -14V14" class="k2"/><rect x="10" y="-4" width="6" height="8" class="inkf"/><rect x="-16" y="-4" width="6" height="8" class="inkf"/>${H.RM ? '' : H.rot(0, 0, 5)}</g></g>`;
  const lab = [['rovnaký záporný náboj –', 'častice sa odpudzujú'], ['koagulant zruší náboj,', 'rýchle miešanie (s až 2 min)'], ['zrážky → vločky,', 'pomalé miešanie (10–30 min)']];
  lab.forEach(([a, b], i) => { s += t(cxs[i], 280, a, 'ts tm tb') + t(cxs[i], 296, b, 'ts tm'); });
  el.innerHTML = `<div class="sc">${H.sv(680, 305, s, 'Animácia: stabilný koloid, koagulácia a flokulácia')}</div>`;
  const svg = el.querySelector('svg'), g = id => svg.querySelector('#' + id);
  const ea = A.map((_, i) => g('a' + i)), eb = B.map((_, i) => g('b' + i)), ei = ION.map((_, i) => g('i' + i)), ec = C0.map((_, i) => g('c' + i));
  const mb = eb.map(e => e.querySelector('.minus'));
  const pos = (e, x, y, o = 1) => { e.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)})`); e.style.opacity = o; };
  let tt = 0;
  const tick = dt => {
    tt += dt;
    A.forEach((a, i) => {
      a.vx += (Math.random() - .5) * 90 * dt; a.vy += (Math.random() - .5) * 90 * dt;
      A.forEach((b, j) => { if (i === j) return; const dx = a.x - b.x, dy = a.y - b.y, d = Math.hypot(dx, dy) || 1; if (d < 34) { a.vx += dx / d * (34 - d) * 4 * dt; a.vy += dy / d * (34 - d) * 4 * dt; } });
      const dx = a.x - cxs[0], dy = a.y - cy, d = Math.hypot(dx, dy);
      if (d > 88) { a.vx -= dx / d * 30 * dt; a.vy -= dy / d * 30 * dt; }
      a.vx *= .96; a.vy *= .96; a.x += a.vx * dt * 3; a.y += a.vy * dt * 3;
      pos(ea[i], a.x, a.y);
    });
    const u = (tt % 6) / 6, rot = tt * 1.7;
    const rp = (pt0, cx, ang) => { const dx = pt0.x - cx, dy = pt0.y - cy; return {x: cx + dx * Math.cos(ang) - dy * Math.sin(ang), y: cy + dx * Math.sin(ang) + dy * Math.cos(ang)}; };
    const neut = clamp((u - .3) / .15);
    B.forEach((b, i) => { const q = rp(b, cxs[1], rot); pos(eb[i], q.x, q.y); mb[i].style.opacity = 1 - neut; });
    ION.forEach((io, i) => {
      const q = rp(B[i], cxs[1], rot), e = ease(clamp((u - .12) / .3)), tx = q.x + 6, ty = q.y - 6;
      pos(ei[i], io.x + (tx - io.x) * e, io.y + (ty - io.y) * e, u < .1 ? u / .1 : u > .93 ? (1 - u) / .07 : 1);
    });
    const v = (tt % 9) / 9, ag = ease(clamp(v / .7)), ang = tt * .35, op = v < .05 ? v / .05 : v > .92 ? (1 - v) / .08 : 1;
    C0.forEach((c0, i) => { const q = rp({x: c0.x + (CT[i].x - c0.x) * ag, y: c0.y + (CT[i].y - c0.y) * ag}, cxs[2], ang); pos(ec[i], q.x, q.y, op); });
  };
  return {tick, pre: 120};
};

/* V13 – zariadenia na koaguláciu a flokuláciu */
D.v13 = el => {
  let s = '';
  s += r(26, 50, 48, 74, 'k bgf', 4) + r(28, 74, 44, 48, 'accl') + t(50, 40, 'koagulant', 'ts tm tb');
  s += p('M50 124V140H90', 'k') + `<circle cx="100" cy="140" r="10" class="k bgf"/>` + p('M110 140H140V60H200V78', 'k');
  for (let i = 0; i < 3; i++) s += `<circle cx="200" cy="82" r="2.6" class="accf">${H.RM ? '' : H.an('cy', '82;104', .7, -i * .23) + H.an('opacity', '1;0', .7, -i * .23)}</circle>`;
  s += t(100, 168, 'dávkovacie', 'ts tm') + t(100, 182, 'čerpadlo', 'ts tm');
  s += p('M160 70V170H270V70', 'k2') + r(162, 90, 106, 78, 'wl') + r(204, 34, 22, 12, 'k inkf') + p('M215 46V140', 'k2') + r(199, 137, 32, 6, 'inkf');
  s += `<ellipse cx="215" cy="118" rx="40" ry="11" class="fw" style="animation-duration:.35s"/><ellipse cx="215" cy="146" rx="34" ry="8" class="fw" style="animation-duration:.35s"/>`;
  s += t(215, 192, 'rýchly miešač', 'tb tm') + t(215, 208, 'sekundy až 1–2 min', 'ts tm');
  s += p('M270 150H300', 'pp6') + p('M300 70V170H520V70', 'k2') + r(302, 90, 216, 78, 'wl');
  [360, 460].forEach(x => {
    let wh = `<circle cx="${x}" cy="128" r="30" class="km"/>`;
    for (let k = 0; k < 4; k++) { const a = k * PI / 2; wh += `<line x1="${x}" y1="128" x2="${(x + 30 * Math.cos(a)).toFixed(1)}" y2="${(128 + 30 * Math.sin(a)).toFixed(1)}" class="k"/><rect x="${(x + 24 * Math.cos(a) - 5).toFixed(1)}" y="${(128 + 24 * Math.sin(a) - 5).toFixed(1)}" width="10" height="10" class="inkf"/>`; }
    s += `<g>${wh}${H.RM ? '' : H.rot(x, 128, 6)}</g>`;
  });
  s += t(410, 192, 'flokulačná nádrž', 'tb tm') + t(410, 208, 'pomalé lopatkové miešadlá, 10–30 min', 'ts tm');
  s += p('M520 150H560', 'pp6') + t(566, 154, 'ďalej na', 'ts') + t(566, 170, 'separáciu', 'ts');
  // meandrový flokulátor – pôdorys
  s += r(20, 236, 280, 90, 'k2 wl') + p('M60 236V306M140 236V306M220 236V306M100 326V256M180 326V256M260 326V256', 'k2');
  const mp = 'M24 246H40V316H80V246H120V316H160V246H200V316H240V246H280V316H300';
  s += p(mp, 'fw') + t(160, 228, 'prepážkový (meandrový) flokulátor – pôdorys', 'tb tm');
  // čírič s vločkovým mrakom
  const vs = 'M380 240H620V270L520 328H480L380 270Z';
  s += `<clipPath id="v13c"><path d="${vs}"/></clipPath><path d="${vs}" class="wl"/>`;
  s += `<g clip-path="url(#v13c)"><rect x="370" y="270" width="260" height="26" class="sf" opacity=".85"/></g>`;
  const R = H.rnd(5); for (let i = 0; i < 26; i++) s += c((400 + R() * 200).toFixed(1), (272 + R() * 22).toFixed(1), 2, 'slf');
  s += `<path d="${vs}" class="k2"/>` + p('M500 340V318', 'pp6');
  [440, 500, 560].forEach(x => { s += `<path d="M${x} 312V248" class="fw"/>`; });
  [420, 500, 580].forEach(x => { s += r(x - 14, 240, 28, 7, 'k bgf'); });
  s += r(622, 262, 30, 40, 'k bgf') + r(624, 280, 26, 20, 'slf') + p('M620 270H622', 'k');
  s += t(500, 228, 'čírič s vločkovým mrakom', 'tb tm') + t(388, 262, 'číra voda', 'ts') + t(656, 256, 'odber', 'ts te') + t(656, 318, 'kalu', 'ts te') + t(470, 302, 'vločkový mrak', 'ts te');
  el.innerHTML = `<div class="sc">${H.sv(680, 345, s, 'Zariadenia: dávkovanie koagulantu, rýchly miešač, flokulačná nádrž, meandrový flokulátor a čírič s vločkovým mrakom')}</div>`;
  return {st: 2};
};

/* V14 – deň vo vodojeme */
D.v14 = el => {
  const dem0 = [1.5, 1.2, 1, 1, 1.3, 2.5, 4.5, 6, 6, 5.5, 5, 5, 5.5, 5.5, 4.5, 4.5, 4.8, 5.5, 6.3, 6.5, 6, 5, 3, 2.4];
  const sum = dem0.reduce((a, b) => a + b, 0), dem = dem0.map(v => v * 100 / sum);
  const inf = h => (h === 8 || h === 9) ? 0 : 100 / 22;
  const Dc = [0]; for (let h = 0; h < 24; h++) Dc.push(Dc[h] + inf(h) - dem[h]);
  const mn = Math.min(...Dc), mx = Math.max(...Dc), V24 = mx - mn;
  const X = h => 60 + h * 590 / 24, Yp = v => 350 - v * 100 / 7;
  let s = '';
  s += `<path d="M0 150H40C70 150 80 110 130 110H210C250 110 270 200 330 204H680V230H0Z" class="soil"/>` + p('M0 150H40C70 150 80 110 130 110H210C250 110 270 200 330 204H680', 'gl');
  s += `<path d="M66 54Q140 34 214 54Z" class="soil"/>`;
  s += `<rect x="80" y="52" width="120" height="88" class="k2 cn"/><rect x="84" y="58" width="112" height="80" class="bgf"/>`;
  s += `<rect id="v14w" x="84" y="90" width="112" height="48" class="wf"/><rect x="84" y="118" width="112" height="20" class="res"/>`;
  s += t(140, 132, 'Vpož + Vpor', 'ts tm nh tb');
  s += `<path d="M0 162H40C56 162 62 132 84 132" class="pp6"/><path id="v14in" d="M0 162H40C56 162 62 132 84 132" class="fw"/>`;
  s += `<path d="M196 132C240 132 262 214 330 214H668" class="pp6"/><path id="v14out" d="M196 132C240 132 262 214 330 214H668" class="fw"/>`;
  [380, 436, 492, 548, 604].forEach(x => { s += H.house(x, 204, 36, 26) + p(`M${x + 18} 214V206`, 'k'); });
  s += `<path id="v14lv" d="M196 90H344" class="km dsh"/><line id="v14dm" x1="344" y1="90" x2="344" y2="196" class="k" marker-start="url(#aK)" marker-end="url(#aK)"/>`;
  s += t(352, 112, 'výška hladiny nad odberom', 'ts') + t(352, 128, '25–60 m ≈ 0,25–0,6 MPa', 'ts tb');
  s += t(140, 30, 'vodojem', 'tb tm') + t(4, 186, 'prívod: čerpanie 22 h', 'ts') + `<text id="v14clk" x="600" y="52" class="t tb tm" style="font-size:30px">06:00</text><text id="v14ph" x="600" y="74" class="t ts tm">ráno</text>`;
  // graf
  let gr = H.axes(60, 350, 650, 250, [0, 3, 6, 9, 12, 15, 18, 21, 24].map(h => [h + ' h', X(h)]), [0, 3, 6].map(v => [v + ' %', Yp(v)]), 'čas', '% Qm za hodinu');
  dem.forEach((v, h) => { gr += r((X(h) + 1.5).toFixed(1), Yp(v).toFixed(1), (590 / 24 - 3).toFixed(1), (v * 100 / 7).toFixed(1), 'bar'); });
  const ip = []; for (let h = 0; h < 24; h++) { ip.push([X(h), Yp(inf(h))]); ip.push([X(h + 1), Yp(inf(h))]); }
  gr += p(H.poly(ip), 'sys') + `<line id="v14cur" x1="60" y1="250" x2="60" y2="350" class="cur"/>`;
  gr += r(440, 236, 14, 10, 'bar') + t(458, 245, 'odber', 'ts') + p('M520 241H540', 'sys') + t(544, 245, 'prítok', 'ts');
  const {svg, out} = H.frame(el, H.sv(680, 394, s + gr, 'Animácia jedného dňa vo vodojeme: prítok, odber a hladina'), '', true);
  out.innerHTML = `Pri tomto ilustračnom priebehu odberu vychádza prevádzkový objem <b>V24 ≈ ${H.fmt(V24)} % Qm</b>. V noci prítok prevyšuje odber a vodojem sa plní, ráno a večer sa vyprázdňuje.`;
  const q = id => svg.querySelector('#' + id);
  const Wt = q('v14w'), IN = q('v14in'), OUT = q('v14out'), CLK = q('v14clk'), PH = q('v14ph'), CUR = q('v14cur'), LV = q('v14lv'), DM = q('v14dm');
  let tt = 6, lastH = -1;
  const tick = dt => {
    tt = (tt + dt / .9) % 24;
    const h = Math.floor(tt), f = tt - h, Dv = Dc[h] + (inf(h) - dem[h]) * f;
    const frac = (Dv - mn) / V24, y = 118 - frac * 56;
    Wt.setAttribute('y', y.toFixed(1)); Wt.setAttribute('height', (138 - y).toFixed(1));
    LV.setAttribute('d', `M196 ${y.toFixed(1)}H344`); DM.setAttribute('y1', y.toFixed(1));
    CUR.setAttribute('x1', X(tt).toFixed(1)); CUR.setAttribute('x2', X(tt).toFixed(1));
    const mm = Math.floor(f * 60 / 15) * 15;
    CLK.textContent = String(h).padStart(2, '0') + ':' + String(mm).padStart(2, '0');
    if (h !== lastH) {
      lastH = h;
      IN.style.opacity = inf(h) ? 1 : 0;
      OUT.style.animationDuration = (3.4 / dem[h]).toFixed(2) + 's';
      PH.textContent = h < 5 ? 'noc – vodojem sa plní' : h < 8 ? 'ráno – odber rastie' : h < 10 ? 'čerpanie stojí (8–10 h)' : h < 17 ? 'deň' : h < 22 ? 'večerná špička' : 'noc – vodojem sa plní';
    }
  };
  return {tick, pre: 45};
};

/* V15 – typy vodojemov */
D.v15 = el => {
  let s = '';
  s += r(0, 70, 240, 140, 'soil') + p('M0 70H240', 'gl');
  s += r(40, 86, 180, 104, 'k2 cn') + r(46, 92, 81, 92, 'bgf') + r(133, 92, 81, 92, 'bgf') + r(46, 112, 81, 72, 'wf') + r(133, 112, 81, 72, 'wf');
  s += r(14, 70, 24, 120, 'k bgf') + `<path d="M10 50L26 38L42 50Z" class="k bgf"/>` + r(14, 50, 24, 20, 'k bgf') + p('M38 170H46', 'pp6');
  s += t(125, 214, 'zemný (zapustený)', 'tb tm') + t(125, 230, '2 komory + armatúrna komora', 'ts tm');
  s += r(240, 130, 210, 80, 'soil') + `<path d="M240 130C252 130 262 84 282 80H408C428 84 438 130 450 130Z" class="soil"/>` + p('M240 130C252 130 262 84 282 80H408C428 84 438 130 450 130', 'gl');
  s += `<rect x="272" y="96" width="146" height="94" class="k2 dsh" style="fill:none"/>` + r(276, 116, 138, 70, 'wf') + p('M240 130H450', 'km dsh');
  s += t(345, 214, 'polozapustený', 'tb tm') + t(345, 230, 'časť nad terénom zasypaná', 'ts tm');
  s += r(460, 190, 220, 20, 'soil') + p('M460 190H680', 'gl') + r(556, 96, 28, 94, 'k2 bgf') + p('M570 190V96', 'pp6');
  s += `<path d="M500 40H640V80L600 96H540L500 80Z" class="k2 bgf"/><path d="M503 56H637V78L599 93H541L503 78Z" class="wf"/>`;
  s += t(570, 214, 'vežový (vodárenská veža)', 'tb tm') + t(570, 230, 'rovina, malý objem', 'ts tm');
  s += r(30, 256, 140, 60, 'k2 wl') + p('M100 256V316', 'k2') + r(170, 274, 26, 24, 'k bgf') + t(112, 338, 'obdĺžnikový, 2 komory', 'ts tm');
  s += `<circle cx="290" cy="286" r="30" class="k2 wl"/>` + p('M290 256V316', 'k2') + r(320, 276, 20, 20, 'k bgf') + t(300, 338, 'kruhový, 2 komory', 'ts tm');
  s += t(380, 252, 'V = V24 + Vpož + Vpor', 'tb') + r(380, 262, 126, 34, 'wf k') + r(506, 262, 84, 34, 'res k') + r(590, 262, 70, 34, 'linef k');
  s += t(443, 284, 'V24', 'tb tm nh') + t(548, 284, 'Vpož', 'tb tm nh') + t(625, 284, 'Vpor', 'tb tm nh') + t(520, 322, 'akumulácia spolu min. 60 % Qm', 'tb tw tm');
  el.innerHTML = `<div class="sc">${H.sv(680, 345, s, 'Rezy vodojemom: zemný, polozapustený, vežový, pôdorysy a skladba objemu')}</div>`;
  return {};
};

/* V16 – studne a depresný kužeľ */
D.v16 = el => {
  const g0 = 105, wells = [{x: 100, s: 46, R: 110, Rr: 110}, {x: 298, s: 58, R: 150, Rr: 150}, {x: 490, s: 30, R: 110, Rr: 90}];
  const yT = (x, k) => { let d = 0; for (const w of wells) { const dx = x - w.x, u = Math.abs(dx) / (dx < 0 ? w.R : w.Rr); if (u < 1) d += w.s * (1 - u) ** 2; } if (x > 600) d *= Math.max(0, (640 - x) / 40); return g0 + Math.min(d * k, 150); };
  let s = `<path d="M0 60H600L624 150H680V340H0Z" class="soil"/><path d="M0 110H606L624 150H680V290H0Z" class="sand"/><path id="v16sat" d="" class="aqf"/>`;
  s += r(0, 290, 680, 50, 'clay') + `<path d="M603 105H680V150H624Z" class="wf"/>` + p('M620 120H676', 'fw') + p('M0 60H600', 'gl');
  s += `<path id="v16tab" d="" class="wls dsh"/>`;
  s += `<g id="v16arr">` + ['M20 200L62 188', 'M200 196L136 186', 'M200 252L280 238', 'M420 262L314 244', 'M380 190L440 214', 'M640 196L560 214'].map(d => `<path d="${d}" class="fw" marker-end="url(#aW)"/>`).join('') + `</g>`;
  s += r(80, 40, 40, 152, 'bgf') + `<rect id="w0" x="80" y="105" width="40" height="87" class="wf"/>` + r(80, 190, 40, 10, 'grav');
  s += r(70, 40, 10, 160, 'cn k') + r(120, 40, 10, 160, 'cn k') + p('M70 80H80M70 120H80M70 160H80M120 80H130M120 120H130M120 160H130', 'k') + r(90, 28, 20, 12, 'k inkf');
  s += r(284, 140, 28, 150, 'grav') + r(291, 34, 14, 256, 'bgf') + `<rect id="w1" x="292" y="105" width="12" height="185" class="wf"/>`;
  s += p('M291 34V150M305 34V150', 'k2') + p('M291 150V290M305 150V290', 'k2 dsh') + r(293, 250, 10, 22, 'inkf') + p('M298 34V250', 'k');
  s += r(474, 26, 32, 204, 'bgf') + `<rect id="w2" x="474" y="105" width="32" height="125" class="wf"/>` + r(466, 26, 8, 210, 'cn k') + r(506, 26, 8, 210, 'cn k') + r(466, 230, 48, 6, 'cn k');
  s += p('M514 222H598M466 222H384', 'k2') + p('M520 218V226M532 218V226M544 218V226M556 218V226M568 218V226M580 218V226M592 218V226M460 218V226M448 218V226M436 218V226M424 218V226M412 218V226M400 218V226M388 218V226', 'k');
  s += t(100, 18, 'šachtová (kopaná)', 'tb tm') + t(298, 18, 'vŕtaná (vrt)', 'tb tm') + t(490, 14, 'radiálna', 'tb tm') + t(650, 96, 'rieka', 'tb tm');
  s += t(150, 98, 'hladina podzemnej vody', 'ts tw tb') + t(8, 280, 'zvodnená vrstva', 'ts') + t(8, 322, 'nepriepustné podložie', 'ts');
  s += `<g id="v16z"><line id="v16zl" x1="322" y1="105" x2="322" y2="160" class="k" marker-start="url(#aK)" marker-end="url(#aK)"/><text id="v16zt" x="328" y="138" class="t tb">z</text><text x="330" y="186" class="t ts">depresný kužeľ</text></g>`;
  const ctl = H.seg('v16m', [['0', 'Pokoj'], ['1', 'Čerpanie']], '1', 'Stav studní');
  const {svg} = H.frame(el, H.sv(680, 340, s, 'Šachtová, vŕtaná a radiálna studňa v zvodnenej vrstve, pri čerpaní vzniká depresný kužeľ'), ctl);
  const q = id => svg.querySelector('#' + id);
  const SAT = q('v16sat'), TAB = q('v16tab'), ARR = q('v16arr'), Z = q('v16z'), ZL = q('v16zl'), ZT = q('v16zt'), WS = [q('w0'), q('w1'), q('w2')];
  const bottoms = [192, 290, 230];
  let k = 0, target = 1;
  const draw = () => {
    const pts = []; for (let x = 0; x <= 680; x += 8) pts.push([x, yT(x, k)]);
    TAB.setAttribute('d', H.poly(pts.filter(pp => pp[0] <= 606)));
    SAT.setAttribute('d', 'M0 290' + pts.map(pp => `L${pp[0]} ${pp[1].toFixed(1)}`).join('') + 'L680 290Z');
    wells.forEach((w, i) => { const y = Math.min(yT(w.x, k), bottoms[i] - 4); WS[i].setAttribute('y', y.toFixed(1)); WS[i].setAttribute('height', (bottoms[i] - y).toFixed(1)); });
    ARR.style.opacity = k; Z.style.opacity = clamp((k - .3) / .4);
    const yz = yT(298, k); ZL.setAttribute('y2', yz.toFixed(1)); ZT.setAttribute('y', ((105 + yz) / 2 + 5).toFixed(1));
  };
  H.bindSeg(el, 'v16m', v => { target = +v; if (H.RM) { k = target; draw(); } });
  const tick = dt => { k += (target - k) * Math.min(1, dt * 1.6); draw(); };
  k = 1; draw();
  return {tick, still: draw};
};

/* V17 – sedimentácia, Hazenov princíp (interaktívne) */
D.v17 = el => {
  const x0 = 72, x1 = 620, ys = 72, yb = 250, L = x1 - x0, Hh = yb - ys;
  const CL = [{us: 40, r: 5.5, f: '#6b4a2c', n: 'veľké vločky'}, {us: 24, r: 4.2, f: '#8d6a44', n: 'stredné'}, {us: 14, r: 3.2, f: '#ad8c62', n: 'malé'}, {us: 6, r: 2.2, f: '#c9ab80', n: 'najjemnejšie'}];
  let s = r(40, ys, 580, Hh, 'wl') + p(`M40 ${ys}H${x1}`, 'wls') + p(`M40 60V${yb}H${x1}V${ys + 2}`, 'k2') + p('M72 66V150', 'k2') + p('M0 96H40', 'pp') + p('M0 96H40', 'fw');
  s += p(`M${x1} ${ys + 2}H660V${ys + 40}H${x1}`, 'k') + p('M660 100H680', 'pp6') + p('M640 100H680', 'fw');
  s += `<path d="M${x0} ${ys}L${x1} ${yb}" class="km dsh"/><text x="300" y="139" class="t ts tb" transform="rotate(18 300 139)">dráha častice s uₛ = v₀</text>`;
  s += `<g id="v17p"></g>` + t(56, 50, 'prítok', 'ts tm') + t(640, 64, 'odtok', 'ts tm') + t(330, 274, 'usadený kal', 'ts tm');
  const ctl = H.range('v17q', 'Prietok Q (100 % = návrhový)', 40, 250, 5, 100);
  const {svg, out} = H.frame(el, H.sv(680, 290, s, 'Pozdĺžna usadzovacia nádrž: častice sa usadzujú podľa svojej usadzovacej rýchlosti'), ctl, true);
  // druhy nádrží
  let ty = '';
  const tl = (x, a, b) => t(x, 108, a, 'ts tm tb') + (b ? t(x, 124, b, 'ts tm') : '');
  ty += r(20, 34, 100, 40, 'k2 wl') + p('M30 54H100', 'fw') + r(22, 66, 96, 6, 'slf') + tl(70, 'pozdĺžna', '(horizontálna)');
  ty += `<circle cx="205" cy="54" r="34" class="k2 wl"/>` + ['M205 54L229 30', 'M205 54L181 30', 'M205 54L229 78', 'M205 54L181 78'].map(d => `<path d="${d}" class="fw"/>`).join('') + tl(205, 'radiálna', '(kruhová)');
  ty += `<path d="M318 18H362V62L340 86L318 62Z" class="k2 wl"/>` + p('M330 70V28M350 70V28', 'fw') + tl(340, 'vertikálna', '');
  ty += r(428, 24, 96, 56, 'k2 wl') + p('M440 76L466 30M458 76L484 30M476 76L502 30M494 76L520 30', 'k') + tl(476, 'lamelová', '');
  ty += `<path d="M570 22H650V44L620 86H600L570 44Z" class="k2 wl"/>` + r(572, 44, 76, 12, 'sf') + tl(610, 'čírič s vločkovým', 'mrakom');
  el.insertAdjacentHTML('beforeend', `<div class="sc">${H.sv(680, 132, ty, 'Druhy usadzovacích nádrží')}</div>`);
  const G = svg.querySelector('#v17p'), POOL = [];
  for (let i = 0; i < 150; i++) { const e = document.createElementNS('http://www.w3.org/2000/svg', 'circle'); e.style.display = 'none'; G.appendChild(e); POOL.push({e, on: false}); }
  const qi = el.querySelector('#v17q');
  let vx = 60, acc = 0;
  const upd = () => {
    const Qp = +qi.value; vx = 60 * Qp / 100;
    el.querySelector('#v17qo').textContent = Qp + ' %';
    const v0 = vx * Hh / L;
    out.innerHTML = `<div class="rows">${CL.map(cc => { const e = Math.min(1, cc.us / v0); return `<div class="row"><span>${cc.n}</span><span class="bar"><i style="width:${(e * 100).toFixed(0)}%"></i></span><b>${H.fmt(e * 100)} %</b></div>`; }).join('')}</div>` +
      `<p>Povrchové zaťaženie v₀ = Q/A rastie s prietokom. Zachytí sa každá častica s uₛ ≥ v₀, pomalšie len čiastočne. Hĺbka nádrže na tom nič nemení.</p>`;
  };
  qi.addEventListener('input', upd); upd();
  const R = H.rnd(9);
  const tick = dt => {
    acc += dt;
    while (acc > .08) {
      acc -= .08;
      const f = POOL.find(o => !o.on);
      if (f) { const k = Math.floor(R() * 4), cc = CL[k]; Object.assign(f, {on: true, x: x0 + 2, y: ys + 4 + R() * (Hh - 8), k, st: 0, age: 0}); f.e.setAttribute('r', cc.r); f.e.setAttribute('fill', cc.f); f.e.style.display = ''; f.e.style.opacity = 1; }
    }
    POOL.forEach(o => {
      if (!o.on) return;
      const cc = CL[o.k];
      if (o.st === 0) { o.x += vx * dt; o.y += cc.us * dt; if (o.y >= yb - cc.r) { o.y = yb - cc.r; o.st = 1; } else if (o.x >= x1) o.st = 2; }
      else if (o.st === 1) { o.age += dt; o.e.style.opacity = Math.max(0, 1 - o.age / 3); if (o.age > 3) o.on = false; }
      else { o.x += vx * dt; o.y += (ys + 10 - o.y) * Math.min(1, dt * 4); o.age += dt; o.e.style.opacity = Math.max(0, 1 - o.age * 1.5); if (o.age > .7) o.on = false; }
      if (!o.on) { o.e.style.display = 'none'; return; }
      o.e.setAttribute('cx', o.x.toFixed(1)); o.e.setAttribute('cy', o.y.toFixed(1));
    });
  };
  return {tick, pre: 150};
};

/* V18 – tlaková flotácia (DAF) */
D.v18 = el => {
  let s = r(110, 84, 490, 166, 'wl') + p('M110 84H600', 'wls') + p('M110 70V250H600V70', 'k2') + p('M200 250V140M560 84V210', 'k2');
  s += r(200, 84, 356, 12, 'slf') + r(560, 64, 40, 36, 'k bgf') + r(562, 80, 36, 18, 'slf');
  s += p('M210 76H556', 'km') + `<g class="skim">` + [0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => r(214 + i * 40, 72, 6, 16, 'inkf')).join('') + `</g>`;
  s += p('M0 226H110', 'pp') + p('M0 226H110', 'fw') + p('M600 236H680', 'pp6') + p('M600 236H680', 'fw');
  s += p('M580 250V292H372M348 292H300M250 290H150V250', 'pp6') + p('M580 250V292H372M348 292H300M250 290H150V252', 'fw');
  s += H.pump(360, 292, 12, 1) + `<rect x="250" y="272" width="50" height="34" rx="14" class="k2 bgf"/>` + p('M220 289H250', 'k', 'aK') + t(216, 293, 'vzduch', 'ts te');
  s += H.valve(150, 264, 7);
  s += t(155, 118, 'kontaktná', 'ts tm') + t(155, 132, 'zóna', 'ts tm') + t(380, 170, 'separačná zóna', 'ts tm') + t(240, 60, 'stierač', 'ts tm') + t(580, 56, 'flotačný kal', 'ts tm tb');
  s += t(8, 262, 'mikrobubliny', 'ts') + t(8, 278, '20–100 µm', 'ts') + t(6, 214, 'voda po flokulácii', 'ts') + t(676, 226, 'vyčistená voda', 'ts te') + t(275, 324, 'saturátor 0,4–0,6 MPa', 'ts tm') + t(470, 312, 'recirkulácia', 'ts tm');
  s += `<g id="v18p"></g>`;
  el.innerHTML = `<div class="sc">${H.sv(680, 330, s, 'Tlaková flotácia: mikrobubliny vynášajú vločky na hladinu, stierač ich odvádza do žľabu')}</div>`;
  const G = el.querySelector('#v18p'), NS = 'http://www.w3.org/2000/svg', mk = cls => { const e = document.createElementNS(NS, 'circle'); e.setAttribute('class', cls); G.appendChild(e); return e; };
  const R = H.rnd(4);
  const BUB = [...Array(60)].map(() => ({e: mk('airf'), on: false}));
  const FL = [...Array(22)].map(() => ({e: mk('slf'), b: mk('airf'), on: false}));
  let ab = 0, af = 0, tt = 0;
  const tick = dt => {
    tt += dt; ab += dt; af += dt;
    while (ab > .035) { ab -= .035; const o = BUB.find(x => !x.on); if (o) Object.assign(o, {on: true, x: 138 + R() * 24, y: 246, vy: -(40 + R() * 30), r: 1.6 + R() * 1.6, ph: R() * 6}); }
    while (af > .3) { af -= .3; const o = FL.find(x => !x.on); if (o) Object.assign(o, {on: true, x: 114, y: 200 + R() * 38, st: 0, r: 3 + R() * 2}); }
    BUB.forEach(o => {
      if (!o.on) { o.e.style.display = 'none'; return; }
      o.y += o.vy * dt; o.x += (o.y < 140 ? 26 : 0) * dt + Math.sin(tt * 6 + o.ph) * .3;
      if (o.y < 98) o.on = false;
      o.e.style.display = o.on ? '' : 'none'; o.e.setAttribute('cx', o.x.toFixed(1)); o.e.setAttribute('cy', o.y.toFixed(1)); o.e.setAttribute('r', o.r.toFixed(1));
    });
    FL.forEach(o => {
      if (!o.on) { o.e.style.display = o.b.style.display = 'none'; return; }
      if (o.st === 0) { o.x += 30 * dt; o.y -= 8 * dt; if (o.x > 176) o.st = 1; }
      else if (o.st === 1) { o.x += 22 * dt; o.y -= 40 * dt; if (o.y <= 92) { o.y = 92; o.st = 2; } }
      else { o.x += 20 * dt; if (o.x > 566) { o.y += 30 * dt; if (o.y > 98) o.on = false; } }
      o.e.style.display = o.b.style.display = o.on ? '' : 'none';
      o.e.setAttribute('cx', o.x.toFixed(1)); o.e.setAttribute('cy', o.y.toFixed(1)); o.e.setAttribute('r', o.r.toFixed(1));
      o.b.style.display = o.on && o.st > 0 ? '' : 'none'; o.b.setAttribute('cx', (o.x + o.r + 1).toFixed(1)); o.b.setAttribute('cy', (o.y + 2).toFixed(1)); o.b.setAttribute('r', '2.4');
    });
  };
  return {tick, pre: 150};
};

/* V19 – zdržanie: klasická a lamelová UN */
D.v19 = el => {
  const X = h => 170 + 120 * h;
  let s = t(10, 43, 'klasická UN', 'tb') + r(X(0), 28, X(2) - X(0), 20, 'linef') + r(X(2), 28, X(4) - X(2), 20, 'wf k') + t(X(3), 43, '2–4 h', 'tb tm nh');
  s += t(10, 77, 'lamelová UN', 'tb') + r(X(.25), 62, X(.5) - X(.25), 20, 'accf') + t(X(.5) + 8, 77, '15–30 min', 'tb ta');
  s += p(`M${X(0)} 94H${X(4)}`, 'k');
  for (let h = 0; h <= 4; h++) s += l(X(h), 94, X(h), 100, 'k') + t(X(h), 114, h + ' h', 'ts tm');
  const tank = 'M120 150V300L170 326H510L560 300V150';
  s += `<path d="${tank}Z" class="wl"/>` + `<path d="M150 316L170 326H510L530 316Z" class="slf"/>` + p(tank, 'k2') + p('M120 158H560', 'wls');
  s += p('M60 300H140', 'pp6') + p('M60 300H140', 'fw');
  for (let i = 0; i <= 10; i++) { const x = 170 + 30 * i; s += l(x, 290, x + 69, 170, 'k2'); }
  [200, 290, 380, 470].forEach(x => { s += r(x, 160, 30, 10, 'k bgf'); });
  [1, 3, 5, 7, 2, 6].forEach((k, i) => {
    const x = 170 + 30 * k, d = `M${x + 14} 292L${x + 40} 238L${x + 53} 250L${x + 30} 290L${x + 30} 316`;
    s += `<circle r="3.2" class="slf">${H.mv(d, 4, -(i * .66).toFixed(2), ' calcMode="linear" keyPoints="0;.35;.5;.85;1" keyTimes="0;.35;.5;.85;1"')}</circle>`;
  });
  [2, 4, 6, 8].forEach((k, i) => { const x = 170 + 30 * k; s += `<circle r="2.6" class="wsf">${H.mv(`M${x + 15} 292L${x + 80} 178L${x + 80} 166`, 3, -(i * .75).toFixed(2))}</circle>`; });
  s += t(120, 142, 'Lamelová usadzovacia nádrž v reze', 'tb') + t(566, 168, 'vyčistená voda', 'ts') + t(566, 206, 'lamely,', 'ts') + t(566, 222, 'sklon asi 60°', 'ts');
  s += t(566, 286, 'kal sa zošmykne', 'ts') + t(566, 302, 'do kalového', 'ts') + t(566, 318, 'priestoru', 'ts') + t(40, 290, 'prítok', 'ts');
  el.innerHTML = `<div class="sc">${H.sv(680, 335, s, 'Porovnanie zdržania a rez lamelovou usadzovacou nádržou s pohybom častíc')}</div>`;
  return {st: 1.5};
};

/* V20 – filtračný cyklus */
D.v20 = el => {
  const T = 16, R = H.rnd(13);
  let s = p('M40 30V320H240V30', 'k2') + `<rect id="v20w" x="42" y="50" width="196" height="90" class="wl"/><rect id="v20s" x="42" y="140" width="196" height="100" class="sand"/>` + r(42, 240, 196, 22, 'grav') + r(42, 262, 196, 6, 'inkf') + r(42, 268, 196, 50, 'wl');
  for (let x = 58; x <= 226; x += 28) s += p(`M${x} 262V254M${x - 6} 254H${x + 6}`, 'k');
  s += p('M120 60V82H160V60', 'k2') + p('M120 74H0', 'pp6') + `<path id="v20t" d="M120 74H0" class="fs"/>`;
  s += p('M0 100H40', 'pp6') + `<path id="v20i" d="M0 100H40" class="fw"/>` + p('M0 300H40', 'pp6') + `<path id="v20b" d="M0 300H40" class="fw"/>` + p('M240 300H290', 'pp6') + `<path id="v20o" d="M240 300H290" class="fw"/>`;
  s += `<g id="v20up">` + [70, 110, 150, 190, 220].map(x => `<path d="M${x} 300V70" class="fw" style="stroke-width:2"/>`).join('') + `</g>`;
  const dots = [...Array(90)].map(() => ({x: 46 + R() * 188, y: 142 + 96 * R() ** 2}));
  s += `<g id="v20d">` + dots.map(d => c(d.x.toFixed(1), d.y.toFixed(1), 2.3, 'slf')).join('') + `</g>`;
  s += r(250, 40, 8, 260, 'k bgf') + `<rect id="v20pz" x="251" y="50" width="6" height="249" class="wf"/>` + p('M240 290H250', 'k') + t(254, 24, 'piezometer', 'ts tm');
  s += t(4, 116, 'prítok', 'ts') + t(4, 292, 'pracia voda', 'ts') + t(4, 64, 'pracia voda von', 'ts');
  // graf
  const gx0 = 316, gx1 = 664, gy0 = 300, gy1 = 70, GX = tm => gx0 + (gx1 - gx0) * tm / T, GY = v => gy0 - (gy0 - gy1) * v;
  const ph = [[0, 1.5, '1'], [1.5, 11, '2 filtrácia'], [11, 12, '3'], [12, 16, '4 pranie']];
  let gr = ph.map(([a, b, n], i) => r(GX(a), gy1 - 30, GX(b) - GX(a), gy0 - gy1 + 30, i % 2 ? 'pband2' : 'pband') + t((GX(a) + GX(b)) / 2, gy1 - 14, n, 'ts tm tb' )).join('');
  gr += p(`M${gx0} ${gy1 - 30}V${gy0}H${gx1}`, 'k') + p(`M${gx0} ${GY(1)}H${GX(12)}`, 'km dsh') + t(GX(2), GY(1) + 16, 'max. tlaková strata', 'ts');
  const hl = [], zz = [];
  for (let tm = 0; tm <= 12; tm += .1) { hl.push([GX(tm), GY(.12 + .88 * (tm / 12) ** 1.6)]); zz.push([GX(tm), GY(tm < 1.5 ? .62 - .5 * tm / 1.5 : tm < 9.5 ? .12 : .12 + .45 * ((tm - 9.5) / 2.5) ** 2)]); }
  gr += p(H.poly(hl), 'k2') + p(H.poly(zz), 'zline') + t(GX(6), GY(.36) - 8, 'tlaková strata', 'ts tb tm') + t(GX(6), GY(.12) + 18, 'zákal filtrátu', 'ts tb ta tm');
  gr += `<line id="v20c" x1="${gx0}" y1="${gy1 - 30}" x2="${gx0}" y2="${gy0}" class="cur"/>` + t(gx1, gy0 + 18, 'čas', 'ts te');
  const {svg, out} = H.frame(el, H.sv(680, 330, s + gr, 'Rýchly filter v reze a graf tlakovej straty a zákalu počas filtračného cyklu'), '', true);
  const q = id => svg.querySelector('#' + id);
  const DW = [...q('v20d').children], WT = q('v20w'), SA = q('v20s'), UP = q('v20up'), I = q('v20i'), B = q('v20b'), O = q('v20o'), TR = q('v20t'), PZ = q('v20pz'), CUR = q('v20c');
  const msg = ['<b>1 Zapracovanie:</b> na začiatku je filtrát horší, prvý filtrát sa odpúšťa do odpadu.', '<b>2 Filtrácia:</b> nečistoty sa zachytávajú v celej hrúbke náplne, tlaková strata rastie, kvalita vyhovuje.', '<b>3 Koniec cyklu:</b> dosiahla sa max. tlaková strata alebo sa zhoršuje filtrát (prienik).', '<b>4 Pranie:</b> voda a vzduch prúdia zdola proti smeru filtrácie, náplň sa rozvoľní a nečistoty odtečú žľabom.'];
  let tt = 0, lastP = -1;
  const tick = dt => {
    tt = (tt + dt) % T;
    const pi = tt < 1.5 ? 0 : tt < 11 ? 1 : tt < 12 ? 2 : 3, wash = pi === 3;
    const n = wash ? 0 : Math.floor(90 * Math.min(1, tt / 12));
    const wu = wash ? clamp((tt - 12) / 2.2) : 0;
    DW.forEach((d, i) => {
      if (wash) { const y = dots[i].y + (64 - dots[i].y) * wu; d.setAttribute('cy', y.toFixed(1)); d.style.opacity = 1 - wu; }
      else { d.setAttribute('cy', dots[i].y.toFixed(1)); d.style.opacity = i < n ? 1 : 0; }
    });
    const exp = wash ? Math.min(1, (tt - 12) / .6, (T - tt) / .6) : 0;
    SA.setAttribute('y', (140 - 18 * exp).toFixed(1)); SA.setAttribute('height', (100 + 18 * exp).toFixed(1));
    WT.setAttribute('y', wash ? '58' : '50');
    const hv = wash ? 0 : .12 + .88 * (Math.min(tt, 12) / 12) ** 1.6;
    PZ.setAttribute('y', (50 + 170 * hv).toFixed(1)); PZ.setAttribute('height', (249 - 170 * hv).toFixed(1));
    CUR.setAttribute('x1', GX(tt).toFixed(1)); CUR.setAttribute('x2', GX(tt).toFixed(1));
    if (pi !== lastP) {
      lastP = pi;
      I.style.opacity = wash ? 0 : 1; O.style.opacity = wash ? 0 : 1; B.style.opacity = UP.style.opacity = TR.style.opacity = wash ? 1 : 0;
      out.innerHTML = msg[pi];
    }
  };
  return {tick, pre: 200};
};

/* V21 – otvorený rýchlofilter, tlakový filter, výpočet plochy */
D.v21 = el => {
  const n = (x, y, k) => `<circle cx="${x}" cy="${y}" r="11" class="num"/><text x="${x}" y="${y + 4.5}" class="t tb tm nh">${k}</text>`;
  let s = p('M60 36V310H380V36', 'k2') + r(62, 50, 316, 80, 'wl') + r(62, 130, 316, 90, 'sand') + r(62, 220, 316, 22, 'grav') + r(62, 242, 316, 6, 'inkf') + r(62, 248, 316, 60, 'wl');
  for (let x = 80; x <= 364; x += 28) s += p(`M${x} 242V234M${x - 6} 234H${x + 6}`, 'k');
  s += p('M200 52V74H240V52', 'k2') + p('M240 64H420', 'pp6') + p('M20 90H60', 'pp6') + p('M20 90H60', 'fw') + p('M20 286H60', 'pp6') + p('M380 290H420', 'pp6') + p('M380 290H420', 'fw');
  s += n(34, 70, 1) + n(220, 30, 2) + n(96, 176, 3) + n(96, 231, 4) + n(150, 252, 5) + n(220, 280, 6) + n(34, 266, 7) + n(404, 270, 8);
  s += `<rect x="480" y="46" width="100" height="240" rx="44" class="k2 bgf"/><clipPath id="v21c"><rect x="482" y="48" width="96" height="236" rx="42"/></clipPath><g clip-path="url(#v21c)">` + r(482, 48, 96, 80, 'wl') + r(482, 128, 96, 90, 'sand') + r(482, 218, 96, 18, 'grav') + r(482, 236, 96, 6, 'inkf') + r(482, 242, 96, 50, 'wl') + `</g>`;
  s += p('M530 46V24H600M530 286V306H600', 'pp6') + t(530, 326, 'tlakový filter', 'tb tm') + t(608, 28, 'prítok', 'ts') + t(608, 310, 'filtrát', 'ts');
  s += t(220, 334, 'otvorený rýchlofilter v reze', 'tb tm');
  const ctl = H.range('v21q', 'Prietok Q', 10, 400, 5, 100) + H.range('v21v', 'Filtračná rýchlosť vf', 3, 15, .5, 6);
  const {out} = H.frame(el, H.sv(680, 345, s, 'Otvorený rýchlofilter s očíslovanými časťami a tlakový filter'), ctl, true);
  const iq = el.querySelector('#v21q'), iv = el.querySelector('#v21v');
  const draw = () => {
    const Q = +iq.value, v = +iv.value, Qh = Q * 3.6, A = Qh / v, nn = Math.max(2, Math.ceil(A / 50)), As = Qh / .2;
    el.querySelector('#v21qo').textContent = Q + ' l/s'; el.querySelector('#v21vo').textContent = H.fmt(v, 1) + ' m/h';
    out.innerHTML = `A = Q / vf = ${H.fmt(Qh)} m³/h ÷ ${H.fmt(v, 1)} m/h = <b>${H.fmt(A)} m²</b>, napríklad <b>${nn} filtre po ${H.fmt(A / nn)} m²</b> (počas prania jedného filtra musia ostatné stačiť).` +
      `<div class="rows"><div class="row"><span>rýchly filter</span><span class="bar"><i style="width:${Math.max(1, A / As * 100).toFixed(1)}%"></i></span><b>${H.fmt(A)} m²</b></div><div class="row"><span>pomalý filter 0,2 m/h</span><span class="bar"><i style="width:100%"></i></span><b>${H.fmt(As)} m²</b></div></div>`;
  };
  iq.addEventListener('input', draw); iv.addEventListener('input', draw); draw();
  return {};
};

/* V22 – membránové procesy (interaktívne) */
D.v22 = el => {
  const X = d => 40 + (Math.log10(d) + 4) * 100;
  const PR = {MF: [.1, 10, 0, '0,01–0,2 MPa'], UF: [.01, .1, 1, '0,1–0,5 MPa'], NF: [.001, .01, 2, '0,5–3 MPa'], RO: [.0001, .001, 3, '1–10 MPa']};
  const TXT = {
    MF: '<b>Mikrofiltrácia</b> (póry 0,1–10 µm, asi 0,01–0,2 MPa) zachytí suspendované látky, baktérie a prvoky. Vírusy a rozpustené látky prejdú.',
    UF: '<b>Ultrafiltrácia</b> (0,01–0,1 µm, asi 0,1–0,5 MPa) zachytí aj koloidy, makromolekuly a vírusy. Rozpustené soli prejdú.',
    NF: '<b>Nanofiltrácia</b> (asi 1–10 nm, 0,5–3 MPa) zachytí dvojmocné ióny (tvrdosť), organické látky a pesticídy. Jednomocné ióny čiastočne prejdú.',
    RO: '<b>Reverzná osmóza</b> (pod 1 nm, asi 1–10 MPa) zachytí aj jednomocné ióny, preto sa používa na odsoľovanie. Prejde takmer len voda.'};
  const OBJ = [['ióny solí', .0004], ['pesticídy', .0015], ['vírusy', .05], ['baktérie', 1], ['prvoky', 10], ['piesok, zákal', 60]];
  const TY = [{r: 7, f: '#8d6a44', n: 'baktérie'}, {r: 4.6, f: '#b0587a', n: 'vírusy'}, {r: 2.8, f: '#7a62b8', n: 'dvojmocné ióny'}, {r: 1.7, f: '#d07a2a', n: 'jednomocné ióny'}];
  let sel = 'MF';
  const ctl = H.seg('v22m', Object.keys(PR).map(k => [k, k]), sel, 'Membránový proces');
  const {svg, out} = H.frame(el, H.sv(680, 356, '', 'Veľkosť pórov membránových procesov a animácia zachytávania častíc'), ctl, true);
  const ticks = [['0,1 nm', .0001], ['1 nm', .001], ['10 nm', .01], ['0,1 µm', .1], ['1 µm', 1], ['10 µm', 10], ['100 µm', 100]];
  const NS = 'http://www.w3.org/2000/svg';
  const base = () => {
    let g = p('M40 70H640', 'k') + ticks.map(([n, d]) => l(X(d), 66, X(d), 74, 'k') + t(X(d), 90, n, 'ts tm')).join('');
    OBJ.forEach(([n, d], i) => { g += c(X(d), 56, 4, 'inkf') + t(X(d), i % 2 ? 32 : 46, n, 'ts tm tb'); });
    Object.entries(PR).forEach(([k, [a, b, row, pr]]) => { const y = 160 - row * 18; g += r(X(a), y, X(b) - X(a), 13, k === sel ? 'accf' : 'linef', 3) + t(X(b) + 6, y + 11, `${k}, ${pr}`, 'ts' + (k === sel ? ' tb' : '')); });
    g += r(40, 196, 290, 120, 'wl') + r(352, 196, 288, 120, 'wl') + `<line x1="341" y1="196" x2="341" y2="316" class="memb" style="stroke-dasharray:${[16, 12, 8, 4][PR[sel][2]]} ${[6, 4, 2.4, 1.2][PR[sel][2]] + 1}"/>`;
    g += t(48, 214, 'surová voda pod tlakom', 'ts') + t(632, 214, 'permeát', 'ts te') + t(341, 190, 'membrána', 'ts tm tb') + t(190, 312, 'zachytené látky → koncentrát', 'ts tm');
    TY.forEach((ty, i) => { g += `<circle cx="${52 + i * 160}" cy="340" r="${ty.r}" fill="${ty.f}"/>` + t(62 + i * 160 + ty.r, 345, ty.n, 'ts'); });
    return g + '<g id="v22p"></g>';
  };
  let P = [];
  const build = () => {
    svg.innerHTML = base();
    const G = svg.querySelector('#v22p'), R = H.rnd(17);
    P = [];
    TY.forEach((ty, k) => { for (let i = 0; i < 8; i++) { const e = document.createElementNS(NS, 'circle'); e.setAttribute('r', ty.r); e.setAttribute('fill', ty.f); G.appendChild(e); P.push({e, k, x: 44 + R() * 290, y: 206 + R() * 84, vx: 40 + R() * 30, bt: 0}); } });
    for (let i = 0; i < 12; i++) { const e = document.createElementNS(NS, 'circle'); e.setAttribute('r', 1.3); e.setAttribute('class', 'wsf'); G.appendChild(e); P.push({e, k: 9, x: 44 + R() * 590, y: 206 + R() * 84, vx: 60, bt: 0}); }
    out.innerHTML = TXT[sel];
  };
  H.bindSeg(el, 'v22m', v => { sel = v; build(); });
  build();
  const tick = dt => {
    const cut = PR[sel][2];
    P.forEach(o => {
      const ret = o.k <= cut;
      if (o.bt > 0) { o.bt -= dt; o.x -= 45 * dt; }
      else { o.x += o.vx * dt; if (ret && o.x >= 338 - (o.k === 9 ? 0 : TY[o.k].r)) o.bt = .5 + Math.random() * .4; }
      if (o.x > 640) o.x = 44;
      o.e.setAttribute('cx', o.x.toFixed(1)); o.e.setAttribute('cy', o.y.toFixed(1));
    });
  };
  return {tick, pre: 90};
};
}
