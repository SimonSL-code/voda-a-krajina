/* Vodárenstvo: schémy k otázkam 1–11 */
{
'use strict';
const {t, p, r, l, c} = H;
const PI = Math.PI;

/* V1 – odstredivé čerpadlo a ponorné čerpadlo vo vrte */
D.v1 = el => {
  const cx = 165, cy = 200; let s = '';
  let sp = '';
  for (let i = 0; i <= 72; i++) { const u = i / 72, th = -PI / 2 + u * 2 * PI, rr = 80 + 26 * u; sp += (i ? 'L' : 'M') + (cx + rr * Math.cos(th)).toFixed(1) + ' ' + (cy + rr * Math.sin(th)).toFixed(1); }
  s += `<path d="${sp} L${cx + 165} ${cy - 106} L${cx + 165} ${cy - 80}Z" class="k2 wl"/>`;
  const P = (rr, a) => `${(cx + rr * Math.cos(a)).toFixed(1)} ${(cy + rr * Math.sin(a)).toFixed(1)}`;
  let bl = '';
  for (let k = 0; k < 6; k++) { const a = k * PI / 3; bl += `M${P(17, a)}Q${P(42, a - .12)} ${P(62, a - .75)}`; }
  s += `<g>${c(cx, cy, 64, 'km')}<path d="${bl}" class="k2"/>${c(cx, cy, 16, 'inkf')}${H.RM ? '' : H.rot(cx, cy, 1.6)}</g>`;
  const wpath = th0 => {
    const pts = [];
    for (let i = 0; i <= 20; i++) { const u = i / 20, th = th0 + PI * u, rr = 8 + 66 * u; pts.push([cx + rr * Math.cos(th), cy + rr * Math.sin(th)]); }
    const thA = th0 + PI, k = Math.ceil((thA - 1.5 * PI) / (2 * PI)), thE = 1.5 * PI + 2 * PI * k, n = Math.max(4, Math.round((thE - thA) / .15));
    for (let i = 1; i <= n; i++) { const u = i / n, th = thA + (thE - thA) * u, rr = 74 + 19 * u; pts.push([cx + rr * Math.cos(th), cy + rr * Math.sin(th)]); }
    pts.push([cx + 180, cy - 93]);
    return H.poly(pts);
  };
  [-PI / 2, PI / 6, 5 * PI / 6].forEach((th, i) => { const d = wpath(th); for (let j = 0; j < 3; j++) s += `<circle r="3.4" class="wsf">${H.mv(d, 3.6, -(j * 1.2 + i * .4).toFixed(2))}</circle>`; });
  s += t(16, 30, 'Odstredivé čerpadlo', 'tl tb') + t(290, 84, 'výtlak', 'tb tw');
  s += l(70, 74, 150, 188, 'km dsh') + t(16, 66, 'sanie v osi kolesa', 'ts');
  s += l(110, 316, 148, 250, 'km') + t(24, 328, 'obežné koleso', 'tb');
  s += l(258, 236, 250, 224, 'km') + t(258, 250, 'špirálová', 'tb') + t(258, 268, 'skriňa', 'tb');
  // ponorné čerpadlo vo vrte
  s += r(360, 70, 320, 60, 'soil') + r(360, 130, 320, 210, 'aqf') + p('M360 70H680', 'gl') + p('M360 140H470M540 140H680', 'wls dsh');
  s += r(470, 40, 70, 300, 'bgf') + r(472, 140, 66, 200, 'wf');
  s += p('M470 40V230M540 40V230', 'k2') + p('M470 230V340M540 230V340', 'k2 dsh');
  s += r(499, 40, 12, 160, 'k linef') + r(491, 200, 28, 56, 'k bgf') + p('M491 214H519M491 228H519M491 242H519', 'km');
  s += r(494, 256, 22, 16, 'k bgf') + p('M499 256V272M505 256V272M511 256V272', 'km') + r(491, 272, 28, 54, 'k inkf') + t(505, 304, 'M', 'tiw tm tb');
  s += p('M505 44H392', 'pp6') + p('M505 44H392', 'fw');
  ['M650 300 L544 290 L519 266 L505 262 L505 44 L392 44', 'M372 312 L466 292 L491 266 L505 262 L505 44 L392 44']
    .forEach((d, i) => { for (let j = 0; j < 3; j++) s += `<circle r="3" class="wsf">${H.mv(d, 4.2, -(j * 1.4 + i * .7).toFixed(2))}</circle>`; });
  s += t(556, 24, 'Ponorné čerpadlo', 'tb') + t(556, 42, 'vo vrte', 'tb') + t(392, 34, 'do potrubia', 'ts');
  s += t(556, 134, 'hladina vody', 'ts');
  s += l(552, 228, 522, 228, 'km') + t(556, 232, 'čerpadlové stupne', 'ts');
  s += l(552, 264, 519, 264, 'km') + t(556, 268, 'sací kôš', 'ts');
  s += l(552, 300, 522, 300, 'km') + t(556, 304, 'motor', 'ts');
  s += t(556, 334, 'perforovaná časť vrtu', 'ts');
  el.innerHTML = `<div class="sc">${H.sv(680, 340, s, 'Odstredivé čerpadlo v reze a ponorné čerpadlo vo vrte, s pohybom vody')}</div>`;
  return {st: 2};
};

/* V2 – čerpací systém: Hg, straty, H */
D.v2 = el => {
  let s = '';
  s += p('M30 240V340H180V240', 'k2') + r(32, 280, 146, 58, 'wf') + p('M32 280H178', 'wls') + t(30, 232, 'sacia nádrž', 'tb');
  s += p('M480 40V150H620V40', 'k2') + r(482, 64, 136, 84, 'wf') + p('M482 64H618', 'wls') + t(550, 30, 'vodojem', 'tb tm');
  const ps = 'M140 322V228H270', pd = 'M290 208V120H480';
  s += p(ps, 'pp') + p(ps, 'fw') + p(pd, 'pp') + p(pd, 'fw');
  s += r(130, 322, 20, 10, 'k bgf') + p('M134 322V332M140 322V332M146 322V332', 'km');
  s += r(312, 216, 40, 24, 'k inkf') + H.pump(290, 228, 20);
  s += l(268, 170, 282, 170, 'k') + H.gauge(258, 170, 10, 40) + t(244, 174, 'manometer', 'ts te');
  s += l(225, 228, 225, 214, 'k') + H.gauge(225, 205, 9, -50) + t(212, 198, 'vakuometer', 'ts te');
  s += p('M180 280H706M352 228H706M620 64H706', 'km dsh');
  s += H.dimV(650, 280, 228, 'Hgs') + H.dimV(650, 228, 64, 'Hgv') + H.dimV(690, 280, 64, 'Hg');
  s += t(196, 250, 'straty v saní', 'ts') + t(300, 110, 'straty vo výtlaku', 'ts') + t(298, 168, 'Q', 'tl tb tw');
  s += t(214, 318, 'H = Hg + Σhz', 'tx2 tb') + t(214, 344, 'Hg = Hgs + Hgv', 'tl');
  el.innerHTML = `<div class="sc">${H.sv(720, 360, s, 'Čerpací systém: sacia nádrž, čerpadlo, výtlak do vodojemu, kóty geodetických výšok')}</div>`;
  return {};
};

/* V3 – pracovný bod (interaktívne) */
D.v3 = el => {
  const x0 = 62, x1 = 610, y0 = 330, y1 = 40, Qm = 70, Hm = 80;
  const X = q => x0 + (x1 - x0) * q / Qm, Y = h => y0 - (y0 - y1) * h / Hm;
  const hp = q => 70 - .012 * q * q, eta = q => Math.max(0, .8 * (1 - ((q - 40) / 40) ** 2)), YE = e => y0 - (y0 - y1) * e;
  const ctl = H.range('v3hg', 'Geodetická výška Hg', 0, 60, 1, 25) + H.range('v3k', 'Odpor potrubia k (privretie armatúry)', 4, 40, 1, 10);
  const {svg, out} = H.frame(el, H.sv(640, 380, '', 'Graf charakteristiky čerpadla a potrubia s pracovným bodom'), ctl, true);
  const ax = H.axes(x0, y0, x1, y1, [0, 10, 20, 30, 40, 50, 60, 70].map(v => [v, X(v)]), [0, 20, 40, 60, 80].map(v => [v, Y(v)]), 'Q (l/s)', 'H (m)');
  const pc = [], ec = [];
  for (let q = 0; q <= Qm; q++) { pc.push([X(q), Y(hp(q))]); ec.push([X(q), YE(eta(q))]); }
  const hg = el.querySelector('#v3hg'), kk = el.querySelector('#v3k');
  const draw = () => {
    const g = +hg.value, k = +kk.value / 1000;
    el.querySelector('#v3hgo').textContent = g + ' m';
    el.querySelector('#v3ko').textContent = H.fmt(k, 3);
    const sc = [];
    for (let q = 0; q <= Qm; q++) { const h = g + k * q * q; if (h > Hm) { sc.push([X(Math.sqrt((Hm - g) / k)), Y(Hm)]); break; } sc.push([X(q), Y(h)]); }
    let wp = '';
    if (g < 70) {
      const q = Math.sqrt((70 - g) / (.012 + k)), h = g + k * q * q, e = eta(q);
      wp = `<path d="M${X(q)} ${y0}V${Y(h)}H${x0}" class="km dsh"/><circle cx="${X(q)}" cy="${Y(h)}" r="7" class="accf"/>` + t(X(q) + 11, Y(h) - 11, 'pracovný bod', 'tb ta');
      out.innerHTML = `Pracovný bod: <b>Q = ${H.fmt(q)} l/s</b>, <b>H = ${H.fmt(h)} m</b>, účinnosť η ≈ <b>${H.fmt(e * 100)} %</b>. ` +
        (Math.abs(q - 40) <= 8 ? 'Bod leží v oblasti najvyššej účinnosti.' : q < 32 ? '<span class="warn">Bod je vľavo od optima: čerpadlo je privreté, účinnosť klesá.</span>' : '<span class="warn">Bod je vpravo od optima: veľký prietok, hrozí preťaženie motora a kavitácia.</span>');
    } else out.innerHTML = '<span class="warn">Hg je vyššia, ako čerpadlo dokáže vyvinúť – voda by netiekla.</span>';
    const last = sc[sc.length - 1];
    svg.innerHTML = `<rect x="${X(32)}" y="${y1}" width="${X(48) - X(32)}" height="${y0 - y1}" class="bep"/>` + t(X(40), y1 + 16, 'oblasť najvyššej účinnosti', 'ts tm') + ax +
      p(H.poly(ec), 'km dsh') + t(X(57), YE(eta(57)) - 8, 'účinnosť η', 'ts') +
      p(H.poly(pc), 'k2') + t(X(3), Y(70) - 9, 'čerpadlo (Q–H)', 'tb') +
      p(H.poly(sc), 'sys') + t(last[0] - 6, Math.max(last[1] - 10, y1 + 34), 'potrubie H = Hg + k·Q²', 'tb tw te') +
      t(x0 + 6, Y(g) - 6, 'Hg', 'ts tw tb') + wp;
  };
  hg.addEventListener('input', draw); kk.addEventListener('input', draw); draw();
  return {};
};

/* V4 – paralelná prevádzka (interaktívne) */
D.v4 = el => {
  const x0 = 62, x1 = 610, y0 = 350, y1 = 110, Qm = 80, Hm = 70;
  const X = q => x0 + (x1 - x0) * q / Qm, Y = h => y0 - (y0 - y1) * h / Hm;
  const h1 = q => 60 - .04 * q * q, h2 = q => 60 - .01 * q * q;
  let mode = '2';
  const ctl = H.seg('v4m', [['1', '1 čerpadlo'], ['2', '2 čerpadlá']], mode, 'Počet čerpadiel') + H.range('v4k', 'Strmosť krivky potrubia k', 2, 30, 1, 6);
  const {svg, out} = H.frame(el, H.sv(640, 400, '', 'Paralelná prevádzka dvoch čerpadiel: súhrnná charakteristika a pracovné body'), ctl, true);
  const ax = H.axes(x0, y0, x1, y1, [0, 10, 20, 30, 40, 50, 60, 70, 80].map(v => [v, X(v)]), [0, 10, 20, 30, 40, 50, 60, 70].map(v => [v, Y(v)]), 'Q (l/s)', 'H (m)');
  const c1 = [], c2 = [];
  for (let q = 0; q <= 38.7; q += .5) c1.push([X(q), Y(h1(q))]);
  c1.push([X(38.73), Y(0)]);
  for (let q = 0; q <= 77.4; q += .5) c2.push([X(q), Y(h2(q))]);
  c2.push([X(77.46), Y(0)]);
  const kk = el.querySelector('#v4k');
  const draw = () => {
    const k = +kk.value / 1000, two = mode === '2';
    el.querySelector('#v4ko').textContent = H.fmt(k, 3);
    const sc = [];
    for (let q = 0; q <= Qm; q++) { const h = 20 + k * q * q; if (h > Hm) { sc.push([X(Math.sqrt((Hm - 20) / k)), Y(Hm)]); break; } sc.push([X(q), Y(h)]); }
    const q1 = Math.sqrt(40 / (.04 + k)), q2 = Math.sqrt(40 / (.01 + k)), H1 = 20 + k * q1 * q1, H2 = 20 + k * q2 * q2;
    const [qa, ha] = two ? [q2, H2] : [q1, H1], [qb, hb] = two ? [q1, H1] : [q2, H2];
    let g = ax + p(H.poly(c1), 'k2' + (two ? ' fade' : '')) + p(H.poly(c2), 'k2' + (two ? '' : ' fade')) + p(H.poly(sc), 'sys');
    g += t(X(38.7) - 6, y0 - 8, '1 čerpadlo', 'tb te') + t(X(70), y0 - 8, '2 čerpadlá (súčet Q)', 'tb te');
    const ls = sc[sc.length - 1];
    g += t(ls[0] - 8, Math.max(ls[1] + 4, y1 + 16), 'potrubie', 'tb tw te');
    g += `<circle cx="${X(qb)}" cy="${Y(hb)}" r="6" class="k bgf" style="stroke:var(--acc)"/>`;
    if (two) g += `<path d="M${X(q2 / 2)} ${Y(H2)}H${X(q2)}" class="km dsh"/><circle cx="${X(q2 / 2)}" cy="${Y(H2)}" r="5" class="wsf"/>` + t(X(q2 / 2) - 8, Y(H2) - 10, 'každé čerpadlo Q/2', 'ts tw te');
    g += `<path d="M${X(qa)} ${y0}V${Y(ha)}" class="km dsh"/><circle cx="${X(qa)}" cy="${Y(ha)}" r="7" class="accf"/>`;
    // schéma zapojenia
    const f2 = two ? '' : ' style="opacity:.25"';
    g += p('M40 30H134M40 74H134', 'pp6') + p('M170 30H230V52M170 74H230V52M230 52H340', 'pp6') + p('M40 30H134M170 30H230V52M230 52H340', 'fw') + `<path d="M40 74H134M170 74H230V52" class="fw"${f2}/>`;
    g += `<g>${H.pump(152, 30, 15, 1)}</g><g${f2}>${H.pump(152, 74, 15, 1)}</g>` + t(120, 20, 'č. 1', 'ts te') + t(120, 96, 'č. 2', 'ts te') + t(350, 56, 'spoločné výtlačné potrubie', 'ts');
    svg.innerHTML = g;
    out.innerHTML = `1 čerpadlo: <b>Q = ${H.fmt(q1)} l/s</b>. 2 čerpadlá: <b>Q = ${H.fmt(q2)} l/s</b>, teda o <b>${H.fmt((q2 / q1 - 1) * 100)} %</b> viac, nie o 100 %. Každé z dvoch čerpadiel dodáva ${H.fmt(q2 / 2)} l/s, menej ako keď beží samo.`;
  };
  H.bindSeg(el, 'v4m', v => { mode = v; draw(); });
  kk.addEventListener('input', draw); draw();
  return {};
};

/* V5 – súčasti ATS */
D.v5 = el => {
  let s = '';
  const n = (x, y, k) => `<circle cx="${x}" cy="${y}" r="11" class="num"/><text x="${x}" y="${y + 4.5}" class="t tb tm nh">${k}</text>`;
  s += `<clipPath id="v5c"><rect x="382" y="152" width="76" height="166" rx="34"/></clipPath>`;
  s += p('M20 200V340H130V200', 'k2') + r(22, 232, 106, 106, 'wf') + p('M22 232H128', 'wls');
  const su = 'M90 318V170H190'; s += p(su, 'pp') + p(su, 'fw');
  s += r(80, 318, 20, 12, 'k bgf') + p('M84 318V330M90 318V330M96 318V330', 'km') + H.check(90, 296, 8);
  s += r(230, 158, 38, 24, 'k inkf') + H.pump(210, 170, 20);
  const dm = 'M210 150V110H660'; s += p(dm, 'pp') + p(dm, 'fw');
  s += H.check(280, 110, 10) + H.valve(330, 110, 10);
  s += p('M420 110V152', 'pp') + `<rect x="380" y="150" width="80" height="170" rx="36" class="k2 bgf"/>`;
  s += `<g clip-path="url(#v5c)"><rect x="382" y="236" width="76" height="84" class="wf">${H.RM ? '' : H.an('y', '236;200;236', 7) + H.an('height', '84;120;84', 7)}</rect></g>`;
  s += t(420, 192, 'vzduch', 'ts tm') + t(420, 300, 'voda', 'ts tm');
  s += r(468, 236, 6, 76, 'k bgf') + r(469, 262, 4, 49, 'wf') + l(458, 240, 468, 240, 'k') + l(458, 308, 468, 308, 'k') + t(480, 330, 'vodoznak', 'ts');
  s += r(504, 176, 66, 30, 'k bgf', 4) + t(537, 196, 'kompresor', 'ts tm') + l(504, 191, 460, 191, 'k');
  s += l(444, 156, 444, 140, 'k') + `<path d="M437 140H451L444 128Z" class="k bgf"/>`;
  s += l(520, 110, 520, 94, 'k') + r(506, 74, 28, 20, 'k bgf', 3) + t(520, 88, 'P', 'tm tb ts');
  s += l(590, 110, 590, 98, 'k') + H.gauge(590, 88, 10, 30);
  s += r(240, 250, 56, 40, 'k bgf', 4) + t(268, 275, 'RA', 'tm tb');
  s += p('M520 74V44H268V250', 'km dsh') + p('M249 250V182', 'km dsh');
  s += t(664, 134, 'do siete', 'te tb');
  s += n(150, 300, 1) + n(178, 140, 2) + n(280, 86, 3) + n(330, 86, 4) + n(420, 340, 5) + n(552, 70, 6) + n(616, 82, 7) + n(466, 126, 8) + n(538, 222, 9) + n(312, 274, 10);
  el.innerHTML = `<div class="sc">${H.sv(680, 360, s, 'Schéma automatickej tlakovej stanice s očíslovanými súčasťami')}</div>`;
  return {st: 1.5};
};

/* V6 – cyklus ATS: tlak v nádrži a práca čerpadla */
D.v6 = el => {
  const pz = .30, pv = .50, Vz = .9, pg = w => (pz + .1) * Vz / (1 - w) - .1;
  const wz = 1 - Vz, wv = 1 - Vz * (pz + .1) / (pv + .1);
  const gx = 330, gy = 128, gr = 46;
  let s = `<clipPath id="v6c"><rect x="162" y="52" width="96" height="216" rx="44"/></clipPath>`;
  s += p('M20 290H640', 'pp');
  s += `<path id="v6a" d="M74 290H210" class="fw"/><path d="M210 290H600" class="fw"/><path id="v6u" d="M210 290V272" class="fw"/><path id="v6d" d="M210 272V290" class="fw"/>`;
  s += `<rect x="160" y="50" width="100" height="220" rx="46" class="k2 bgf"/><g clip-path="url(#v6c)"><rect id="v6w" x="162" y="200" width="96" height="70" class="wf"/></g>`;
  s += p('M210 270V290', 'k');
  s += `<text id="v6air" x="210" y="120" class="t ts tm">vzduch</text>`;
  s += `<circle cx="56" cy="290" r="18" class="k2 bgf"/><g id="v6imp"><path d="M56 290L70 290M56 290L49 302M56 290L49 278" class="k2"/></g>`;
  s += `<circle id="v6lamp" cx="56" cy="250" r="9" class="lamp"/>` + t(56, 232, 'čerpadlo', 'ts tm');
  // manometer
  const P = (rr, frac) => { const a = (-120 + 240 * frac) * PI / 180; return [gx + rr * Math.sin(a), gy - rr * Math.cos(a)]; };
  const arc = (f0, f1, rr) => { const [ax, ay] = P(rr, f0), [bx, by] = P(rr, f1); return `M${ax.toFixed(1)} ${ay.toFixed(1)}A${rr} ${rr} 0 ${(f1 - f0) * 240 > 180 ? 1 : 0} 1 ${bx.toFixed(1)} ${by.toFixed(1)}`; };
  s += `<circle cx="${gx}" cy="${gy}" r="${gr + 6}" class="k2 bgf"/><path d="${arc(pz / .8, pv / .8, gr - 4)}" style="stroke:var(--wf);stroke-width:8;fill:none"/>`;
  for (let i = 0; i <= 8; i++) {
    const [a, b] = P(gr - 2, i / 8), [cc, dd] = P(gr - 10, i / 8);
    s += `<line x1="${a.toFixed(1)}" y1="${b.toFixed(1)}" x2="${cc.toFixed(1)}" y2="${dd.toFixed(1)}" class="k"/>`;
    if (i % 2 === 0) { const [tx, ty] = P(gr - 22, i / 8); s += t(tx.toFixed(1), (ty + 4).toFixed(1), H.fmt(i / 10, 1), 'ts tm'); }
  }
  s += `<line id="v6n" x1="${gx}" y1="${gy}" x2="${gx}" y2="${gy - 38}" class="needle"/><circle cx="${gx}" cy="${gy}" r="4" class="inkf"/>`;
  s += `<text id="v6p" x="${gx}" y="${gy + gr + 24}" class="t tb tm">0,40 MPa</text>` + t(gx, gy + gr + 40, 'manometer', 'ts tm');
  // graf p(t)
  const cx0 = 420, cx1 = 660, cy0 = 230, cy1 = 40, YP = pp => cy0 - (cy0 - cy1) * (pp - .2) / .4;
  s += p(`M${cx0} ${cy1}V${cy0}H${cx1}`, 'k') + p(`M${cx0} ${YP(pv)}H${cx1}M${cx0} ${YP(pz)}H${cx1}`, 'km dsh');
  s += t(cx1, YP(pv) - 6, 'pv – čerpadlo VYP', 'ts te tb') + t(cx1, YP(pz) + 16, 'pz – čerpadlo ZAP', 'ts te tb') + t(cx1, cy0 + 18, 'čas', 'ts te') + t(cx0, cy1 - 10, 'tlak v nádrži', 'ts');
  s += `<polyline id="v6pl" points="" class="plt"/>`;
  s += p('M600 290V312H612', 'pp6') + t(600, 268, 'odber', 'ts tm');
  for (let i = 0; i < 3; i++) s += `<circle cx="612" cy="316" r="2.6" class="wsf">${H.RM ? '' : H.an('cy', '316;338', .9, -i * .3) + H.an('opacity', '1;0', .9, -i * .3)}</circle>`;
  const {svg, out} = H.frame(el, H.sv(680, 345, s, 'Animácia automatickej tlakovej stanice: hladina v nádrži, tlak a stav čerpadla'), '', true);
  const q = id => svg.querySelector('#' + id);
  const W = q('v6w'), AIR = q('v6air'), N = q('v6n'), PL = q('v6pl'), LAMP = q('v6lamp'), IMP = q('v6imp'), A = q('v6a'), U = q('v6u'), Dd = q('v6d'), PT = q('v6p');
  let w = .25, on = false, tt = 0, acc = 0, ang = 0, last = null;
  const hist = [];
  const tick = dt => {
    tt += dt;
    const qd = .035 + .02 * Math.sin(tt * .7) + .01 * Math.sin(tt * 2.3);
    w += ((on ? .10 : 0) - qd) * dt;
    if (w <= wz) { w = wz; on = true; }
    if (w >= wv) { w = wv; on = false; }
    const pp = pg(w);
    acc += dt;
    if (acc >= .1 || !hist.length) { acc = 0; hist.push(pp); if (hist.length > 300) hist.shift(); }
    if (on) ang = (ang + dt * 540) % 360;
    const top = 268 - w * 216;
    W.setAttribute('y', top.toFixed(1)); W.setAttribute('height', (w * 216 + 2).toFixed(1));
    AIR.setAttribute('y', ((52 + top) / 2 + 4).toFixed(1));
    const [nx, ny] = P(38, Math.min(1, pp / .8));
    N.setAttribute('x2', nx.toFixed(1)); N.setAttribute('y2', ny.toFixed(1));
    PT.textContent = H.fmt(pp, 2) + ' MPa';
    PL.setAttribute('points', hist.map((v, i) => `${(cx0 + i * (cx1 - cx0) / 300).toFixed(1)},${YP(v).toFixed(1)}`).join(' '));
    IMP.setAttribute('transform', `rotate(${ang.toFixed(1)} 56 290)`);
    if (on !== last) {
      last = on;
      LAMP.classList.toggle('lon', on);
      A.style.opacity = on ? 1 : .12; U.style.opacity = on ? 1 : 0; Dd.style.opacity = on ? 0 : 1;
      out.innerHTML = on
        ? '<b class="ta">Čerpadlo beží:</b> tlak stúpa k vypínaciemu tlaku pv = 0,50 MPa. Voda ide do siete a prebytok do nádrže, vzduch sa stláča.'
        : '<b>Čerpadlo stojí:</b> vodu do siete vytláča stlačený vzduch z nádrže a tlak klesá k zapínaciemu tlaku pz = 0,30 MPa.';
    }
  };
  return {tick, pre: 240};
};

/* V7 – zapínací a vypínací tlak (interaktívne) */
D.v7 = el => {
  const Y = pp => 310 - 350 * pp;
  const ctl = H.range('v7z', 'Zapínací tlak pz', 15, 50, 1, 30) + H.range('v7v', 'Vypínací tlak pv', 20, 75, 1, 50);
  const {svg, out} = H.frame(el, H.sv(640, 340, '', 'Tlaková stupnica, nádrž s užitočným objemom a priebeh tlaku medzi pz a pv'), ctl, true);
  const iz = el.querySelector('#v7z'), iv = el.querySelector('#v7v');
  const draw = src => {
    let z = +iz.value / 100, v = +iv.value / 100;
    if (v < z + .05) { if (src === 'z') { v = Math.min(.75, z + .05); iv.value = Math.round(v * 100); } else { z = Math.max(.15, v - .05); iz.value = Math.round(z * 100); } }
    el.querySelector('#v7zo').textContent = H.fmt(z, 2) + ' MPa';
    el.querySelector('#v7vo').textContent = H.fmt(v, 2) + ' MPa';
    const vu = 1 - (z + .1) / (v + .1);
    let g = r(80, Y(.8), 26, Y(0) - Y(.8), 'k bgf') + r(81, Y(.6), 24, Y(.25) - Y(.6), 'wl');
    for (let i = 0; i <= 8; i++) g += l(74, Y(i / 10), 80, Y(i / 10), 'k') + t(70, Y(i / 10) + 4, H.fmt(i / 10, 1), 'ts te') + (i % 2 === 0 ? t(112, Y(i / 10) + 4, (i * 10) + ' m', 'ts') : '');
    g += t(40, Y(.8) - 14, 'MPa', 'ts') + t(112, Y(.8) - 14, 'vodný stĺpec', 'ts');
    g += t(150, Y(.6) + 4, 'max. 0,6 MPa', 'ts tw tb') + t(150, Y(.25) + 4, 'min. 0,25 MPa', 'ts tw tb');
    // nádrž
    const tb = 298, th = 256, yv = tb - (vu * .97 + .03) * th, yz = tb - .03 * th;
    g += `<clipPath id="v7c"><rect x="262" y="42" width="96" height="256" rx="44"/></clipPath><rect x="260" y="40" width="100" height="260" rx="46" class="k2 bgf"/>`;
    g += `<g clip-path="url(#v7c)"><rect x="262" y="${yv}" width="96" height="${tb - yv}" class="wf"/><rect x="262" y="${yz}" width="96" height="${tb - yz + 2}" class="wl"/></g>`;
    g += p(`M262 ${yv}H358M262 ${yz}H358`, 'k dsh') + t(310, (40 + yv) / 2 + 4, 'vzduch', 'ts tm');
    g += `<path d="M368 ${yv}H376V${yz}H368" class="k"/>` + t(382, (yv + yz) / 2 - 4, 'užitočný', 'tb') + t(382, (yv + yz) / 2 + 14, `objem ${H.fmt(vu * 100)} %`, 'tb tw');
    g += t(310, 322, 'tlaková nádrž', 'ts tm');
    // priebeh tlaku
    const x0 = 476, x1 = 632;
    g += p(`M${x0} ${Y(.8)}V${Y(0)}H${x1}`, 'k') + p(`M${x0} ${Y(v)}H${x1}M${x0} ${Y(z)}H${x1}`, 'km dsh');
    const pts = []; let x = x0;
    for (let k = 0; k < 3; k++) { pts.push([x, Y(z)]); x += 14; pts.push([x, Y(v)]); x += 36; }
    pts.push([x, Y(z)]);
    g += p(H.poly(pts), 'plt') + t(x1, Y(v) - 6, 'pv', 'tb te') + t(x1, Y(z) + 16, 'pz', 'tb te') + t(x0 + 4, Y(.8) - 14, 'tlak v čase', 'ts');
    g += `<path d="M${x0 - 10} ${Y(v)}V${Y(z)}" class="k" marker-start="url(#aK)" marker-end="url(#aK)"/>` + t(x0 - 14, (Y(v) + Y(z)) / 2 + 4, 'Δp', 'tb te');
    // značky na stupnici
    g += `<path d="M106 ${Y(z)}l12 -7v14z" class="wsf"/><path d="M106 ${Y(v)}l12 -7v14z" class="inkf"/>` + p(`M120 ${Y(z)}H252M120 ${Y(v)}H252`, 'km dsh');
    g += t(196, Y(z) - 6, 'pz ' + H.fmt(z, 2), 'tb tw') + t(196, Y(v) - 6, 'pv ' + H.fmt(v, 2), 'tb');
    svg.innerHTML = g;
    const warn = [];
    if (z < .25) warn.push('pz je pod 0,25 MPa: na konci siete by bol tesne pred zapnutím čerpadla nedostatočný tlak.');
    if (v > .6) warn.push('pv je nad 0,6 MPa: v najnižších miestach siete by bol pretlak nad povoleným maximom.');
    out.innerHTML = `Užitočný objem ≈ <b>${H.fmt(vu * 100)} %</b> objemu nádrže, pri nádrži 500 l asi <b>${H.fmt(vu * 500)} l</b>. Tlak u spotrebiteľa kolíše o <b>${H.fmt(v - z, 2)} MPa</b> (≈ ${H.fmt((v - z) * 100)} m).` +
      warn.map(x => ` <span class="warn">${x}</span>`).join('');
  };
  iz.addEventListener('input', () => draw('z')); iv.addEventListener('input', () => draw('v')); draw('z');
  return {};
};

/* V8 – vodojem verzus ATS pri výpadku elektriny */
D.v8 = el => {
  let s = '';
  const drops = (x, y, cls) => { let d = ''; for (let i = 0; i < 3; i++) d += `<circle cx="${x}" cy="${y}" r="2.4" class="wsf ${cls}">${H.RM ? '' : H.an('cy', `${y};${y + 18}`, .8, -i * .27) + H.an('opacity', '1;0', .8, -i * .27)}</circle>`; return d; };
  s += `<path d="M0 118 C50 118 60 104 100 104 C150 104 170 206 220 210 H335 V320 H0Z" class="soil"/>` + p('M0 118 C50 118 60 104 100 104 C150 104 170 206 220 210 H335', 'gl');
  s += `<path d="M50 100 Q100 80 150 100Z" class="soil"/>` + r(64, 98, 72, 36, 'k cn') + `<rect x="68" y="106" width="64" height="26" class="wf"/>` + r(92, 82, 16, 16, 'k bgf');
  const vp = 'M136 126 C168 128 184 222 222 222 H322';
  s += p(vp, 'pp6') + p(vp, 'fw');
  [236, 284].forEach(x => { s += H.house(x, 210, 36, 26) + p(`M${x + 30} 222V200H${x + 40}V206`, 'k') + drops(x + 40, 210, ''); });
  s += t(16, 30, 'Vodojem na kopci', 'tl tb') + t(16, 50, 'voda tečie samospádom', 'ts');
  s += p('M342 20V310', 'km dsh');
  s += r(345, 210, 335, 110, 'soil') + p('M345 210H680', 'gl');
  s += `<path d="M366 166L410 144L454 166Z" class="k bgf"/>` + r(370, 166, 80, 44, 'k bgf') + H.pump(394, 194, 10, .8) + `<rect x="418" y="174" width="22" height="32" rx="10" class="k wl"/>`;
  s += r(474, 70, 6, 140, 'inkf') + p('M462 78H492', 'k2') + `<path d="M477 78 C460 110 452 130 446 168" class="k cable"/>`;
  const ap = 'M450 222H660';
  s += p('M410 210V222H450', 'pp6') + p(ap, 'pp6') + `<path d="M410 210V222H660" class="fw atsf"/>`;
  [520, 586].forEach(x => { s += H.house(x, 210, 36, 26) + p(`M${x + 30} 222V200H${x + 40}V206`, 'k') + drops(x + 40, 210, 'atsd'); });
  s += `<g class="boX"><path d="M378 128L444 194M444 128L378 194" style="stroke:var(--acc);stroke-width:6;stroke-linecap:round"/></g>`;
  s += t(362, 30, 'Automatická tlaková stanica', 'tl tb') + t(362, 50, 'vodu tlačí čerpadlo', 'ts');
  const ctl = H.seg('v8m', [['n', 'Normálna prevádzka'], ['b', 'Výpadok elektriny']], 'n', 'Stav');
  const {svg, out} = H.frame(el, H.sv(680, 320, s, 'Porovnanie vodojemu a automatickej tlakovej stanice pri výpadku elektriny'), ctl, true);
  const set = v => {
    svg.classList.toggle('bo', v === 'b');
    out.innerHTML = v === 'b'
      ? '<span class="warn">Bez elektriny čerpadlo ATS stojí a v jej nádrži je len malý objem vody – domy vpravo sú rýchlo bez vody.</span> Vodojem zásobuje ďalej, kým sa neminie jeho zásoba.'
      : 'Obe sústavy zásobujú domy. Rozdiel sa ukáže až pri poruche alebo výpadku elektriny.';
  };
  H.bindSeg(el, 'v8m', set); set('n');
  return {};
};

/* V9 – linka úpravne vody */
D.v9 = el => {
  const path = 'M0 80H600C660 80 660 210 600 210H0';
  const st = [
    ['česle', 'v11', 'M-14 -14V14M-7 -14V14M0 -14V14M7 -14V14M14 -14V14'],
    ['mikrositá', 'v11', 'M-13 0A13 13 0 1 0 13 0A13 13 0 1 0 -13 0M-9 -9L9 9M-9 9L9 -9'],
    ['aerácia', 'v10', 'M-10 8A3 3 0 1 0 -4 8A3 3 0 1 0 -10 8M2 0A4 4 0 1 0 10 0A4 4 0 1 0 2 0M-6 -10A3 3 0 1 0 0 -10A3 3 0 1 0 -6 -10'],
    ['preoxidácia', 'v11', 'M0 -15C6 -6 10 -1 10 5A10 10 0 0 1 -10 5C-10 -1 -6 -6 0 -15Z'],
    ['koagulácia', 'v12', 'M0 -16V6M-14 6H14M-14 6L-8 14M14 6L8 14'],
    ['flokulácia', 'v12', 'M0 -16V0M-14 0H14M-14 -6V6M14 -6V6'],
    ['sedimentácia', 'v17', 'M-20 -12V14H20V-12M-18 8H18'],
    ['filtrácia', 'v20', 'M-20 -14V14H20V-14M-20 -2H20'],
    ['adsorpcia (GAU)', '', 'M-12 -6A4 4 0 1 0 -4 -6A4 4 0 1 0 -12 -6M2 -2A5 5 0 1 0 12 -2A5 5 0 1 0 2 -2M-8 8A4 4 0 1 0 0 8A4 4 0 1 0 -8 8'],
    ['stabilizácia pH', '', ''],
    ['dezinfekcia', '', ''],
    ['akumulácia', 'v14', 'M-20 -14V14H20V-14M-20 0H20'],
  ];
  const pos = i => i < 6 ? [60 + i * 105, 80] : [585 - (i - 6) * 105, 210];
  let s = p(path, 'pp6') + p(path, 'fw');
  st.forEach(([lab, link, ic], i) => {
    const [x, y] = pos(i);
    let g = `<rect x="${x - 33}" y="${y - 25}" width="66" height="50" rx="8" class="k bgf lkb"/>`;
    g += `<g transform="translate(${x} ${y})">${ic ? `<path d="${ic}" class="k2${i === 8 ? ' inkf' : ''}"/>` : ''}${i === 9 ? t(0, 6, 'pH', 'tl tb tm') : ''}${i === 10 ? t(0, 6, 'Cl₂ / UV', 'tb tm') : ''}${i === 6 ? r(-18, 9, 36, 4, 'slf') : ''}${i === 7 ? r(-18, -1, 36, 14, 'sand') : ''}${i === 11 ? r(-18, 1, 36, 12, 'wf') : ''}</g>`;
    g += `<circle cx="${x - 30}" cy="${y - 24}" r="10" class="num"/>` + t(x - 30, y - 19.5, i + 1, 'ts tb tm nh');
    const ly = y + 42, parts = lab === 'sedimentácia' ? ['sedimentácia', '/ flotácia'] : [lab];
    parts.forEach((w, j) => { g += t(x, ly + j * 15, w, 'ts tm tb'); });
    s += link ? `<a href="#${link}" class="lk">${g}</a>` : g;
  });
  for (let i = 0; i < 6; i++) {
    const b = -(i * 14 / 6).toFixed(2);
    s += `<circle r="5.5" fill="#8b6b45">${H.mv(path, 14, b)}${H.an('fill', '#8b6b45;#8b6b45;#7c8b8f;#2a8ad8;#2a8ad8', 14, b, ' keyTimes="0;.42;.58;.66;1"')}</circle>`;
    s += `<g transform="translate(7 -6)"><circle r="2.6" class="slf">${H.mv(path, 14, b)}${H.an('opacity', '1;1;0;0', 14, b, ' keyTimes="0;.55;.6;1"')}</circle></g>`;
    s += `<g transform="translate(-6 6)"><circle r="1.8" class="slf">${H.mv(path, 14, b)}${H.an('opacity', '1;1;0;0', 14, b, ' keyTimes="0;.62;.66;1"')}</circle></g>`;
  }
  s += t(4, 44, 'surová voda', 'ts tb') + t(4, 272, '← do siete', 'ts tb');
  el.innerHTML = `<div class="sc">${H.sv(680, 280, s, 'Linka úpravne vody s 12 stupňami, voda postupne mení farbu z hnedej na modrú')}</div>`;
  return {st: 5};
};

/* V10 – odstraňovanie železa a mangánu */
D.v10 = el => {
  let s = '';
  const FE = '#e08a2c', FEO = '#9b4a1c', MN = '#8456b0', MNO = '#262626';
  s += `<circle cx="24" cy="20" r="4" fill="${FE}"/>` + t(34, 25, 'Fe²⁺ rozpustené', 'ts') + `<circle cx="168" cy="20" r="7" fill="${FEO}"/>` + t(180, 25, 'Fe(OH)₃ vločka', 'ts');
  s += `<circle cx="316" cy="20" r="4" fill="${MN}"/>` + t(326, 25, 'Mn²⁺ rozpustené', 'ts') + `<circle cx="466" cy="20" r="5" fill="${MNO}"/>` + t(476, 25, 'MnO₂ zachytený', 'ts');
  s += r(10, 108, 160, 52, 'wl') + p('M10 108H170', 'wls') + t(90, 96, 'podzemná voda bez O₂', 'ts tm tb');
  s += `<path d="M170 104H200V124H230V144H260V164H300V176H170Z" class="wl"/>` + p('M170 104H200V124H230V144H260V164H300', 'k2');
  for (let i = 0; i < 6; i++) { const x = 186 + i * 18, y = 120 + (i % 3) * 18; s += `<circle cx="${x}" cy="${y}" r="3.2" class="airf">${H.RM ? '' : H.an('cy', `${y};${y - 30}`, 1.6, -i * .3) + H.an('opacity', '1;0', 1.6, -i * .3)}</circle>`; }
  s += t(236, 80, 'aerácia (vzduch, O₂)', 'ts tm tb');
  s += r(300, 160, 150, 50, 'wl') + p('M300 160H450', 'wls') + t(376, 148, 'oxidácia železa', 'ts tm tb');
  s += p('M450 210V290H590V150', 'k2') + r(452, 160, 136, 30, 'wl') + r(452, 190, 136, 72, 'sand') + r(452, 262, 136, 16, 'grav');
  const R = H.rnd(11);
  for (let i = 0; i < 40; i++) s += `<circle cx="${(456 + R() * 128).toFixed(1)}" cy="${(194 + R() * 64).toFixed(1)}" r="2.4" fill="${MNO}" opacity=".55"/>`;
  s += t(520, 140, 'filter s povlakom MnO₂', 'ts tm tb');
  s += p('M590 284H672', 'pp6') + p('M590 284H672', 'fw') + t(636, 272, 'upravená voda', 'ts tm tb');
  const base = 'M12 128L168 130L200 116L228 134L258 152L298 176L440 182';
  const fe = base + 'L470 180L500 197', mn = base + 'L478 184L520 234', cl = base + 'L480 186L540 250L586 284L672 284';
  for (let i = 0; i < 4; i++) { const b = -(i * 2.25).toFixed(2); s += `<circle r="3" fill="${FE}">${H.mv(fe, 9, b)}${H.an('r', '3;3;6.5;6.5', 9, b, ' keyTimes="0;.42;.6;1"')}${H.an('fill', `${FE};${FE};${FEO};${FEO}`, 9, b, ' keyTimes="0;.42;.6;1"')}${H.an('opacity', '1;1;0', 9, b, ' keyTimes="0;.92;1"')}</circle>`; }
  for (let i = 0; i < 3; i++) { const b = -(i * 3 + 1.1).toFixed(2); s += `<circle r="3" fill="${MN}">${H.mv(mn, 9, b)}${H.an('fill', `${MN};${MN};${MNO};${MNO}`, 9, b, ' keyTimes="0;.8;.9;1"')}${H.an('opacity', '1;1;0', 9, b, ' keyTimes="0;.93;1"')}</circle>`; }
  for (let i = 0; i < 3; i++) s += `<circle r="3" class="wsf">${H.mv(cl, 9, -(i * 3 + 2).toFixed(2))}</circle>`;
  s += t(14, 214, 'Mn²⁺ prejde aeráciou bez zmeny,', 'ts') + t(14, 230, 'zachytí ho až filter s MnO₂', 'ts') + t(14, 276, 'limity: Fe ≤ 0,2 mg/l, Mn ≤ 0,05 mg/l', 'ts tb');
  el.innerHTML = `<div class="sc">${H.sv(680, 300, s, 'Odstraňovanie železa a mangánu: aerácia, oxidácia a filtrácia cez filter s povlakom MnO2')}</div>`;
  return {st: 4};
};

/* V11 – predúprava pri odbere z rieky */
D.v11 = el => {
  let s = r(0, 120, 112, 100, 'wf') + p('M8 150H100M14 186H104', 'fw') + t(56, 110, 'rieka', 'tb tm');
  s += r(112, 140, 568, 72, 'wl') + p('M112 140H680', 'wls') + p('M112 212H320L345 255H405L430 212H450V270H590V212H680', 'k2');
  s += `<path d="M345 255H405L398 243H352Z" class="sand"/>` + r(452, 256, 136, 12, 'slf');
  s += p('M112 176H680', 'fw');
  s += `<path d="M156 214L178 122" class="k2"/>` + p('M160 196h8M164 178h8M168 160h8M172 142h8', 'k');
  s += `<rect x="248" y="96" width="24" height="120" rx="11" class="k bgf"/><rect x="248" y="96" width="24" height="120" rx="11" class="fk"/>`;
  s += r(600, 52, 22, 14, 'k bgf') + p('M611 66V124', 'k');
  for (let i = 0; i < 3; i++) s += `<circle cx="611" cy="128" r="2.6" class="accf">${H.RM ? '' : H.an('cy', '128;142', .9, -i * .3) + H.an('opacity', '1;0', .9, -i * .3)}</circle>`;
  const leaf = (b, y, cls) => `<ellipse rx="6" ry="3" class="${cls}">${H.mv(`M6 ${y}L152 ${y}`, 5, b, ' keyPoints="0;1;1" keyTimes="0;.7;1" calcMode="linear"')}${H.an('opacity', '0;1;1;0', 5, b, ' keyTimes="0;.1;.92;1"')}</ellipse>`;
  s += leaf(0, 142, 'grf') + leaf(-1.7, 148, 'slf') + leaf(-3.3, 145, 'grf');
  for (let i = 0; i < 5; i++) s += `<circle r="2.2" class="inkf">${H.mv(`M${300 + i * 6} 160 L${352 + i * 10} 248`, 2.6, -(i * .5).toFixed(2))}</circle>`;
  for (let i = 0; i < 4; i++) s += `<circle r="2.6" class="slf">${H.mv(`M${470 + i * 28} 150 L${492 + i * 28} 254`, 5, -(i * 1.2).toFixed(2))}</circle>`;
  s += t(172, 104, 'hrubé česle', 'ts tm tb') + t(260, 84, 'pásové sito', 'ts tm tb') + t(375, 104, 'lapač piesku', 'ts tm tb') + t(520, 104, 'predsedimentácia', 'ts tm tb');
  s += t(611, 30, 'preoxidácia', 'ts tm tb') + t(611, 46, 'KMnO₄, O₃, Cl₂', 'ts tm') + t(676, 234, 'na úpravu', 'ts te tb');
  s += t(166, 236, 'zhrabky', 'ts tm') + t(375, 272, 'piesok', 'ts tm') + t(520, 288, 'kal', 'ts tm');
  el.innerHTML = `<div class="sc">${H.sv(680, 300, s, 'Predúprava povrchovej vody: hrubé česle, pásové sito, lapač piesku, predsedimentácia a preoxidácia')}</div>`;
  return {st: 3};
};
}
