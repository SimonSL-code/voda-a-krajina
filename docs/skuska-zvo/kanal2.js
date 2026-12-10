/* Odkanalizovanie: schémy k otázkam 11–20 */
{
'use strict';
const {t, p, r, l, c} = H;
const drops = (x, y, dy, n, dur, cls = 'wsf', rr = 2.4) => { let d = ''; for (let i = 0; i < n; i++) d += `<circle cx="${x}" cy="${y}" r="${rr}" class="${cls}">${H.RM ? '' : H.an('cy', `${y};${y + dy}`, dur, -(i * dur / n).toFixed(2)) + H.an('opacity', '1;0', dur, -(i * dur / n).toFixed(2))}</circle>`; return d; };

/* K11 – typy uličných vpustí */
D.k11 = el => {
  let s = '';
  const T = [['mrežová (dnová)', 'mreža v rigole'], ['obrubníková (bočná)', 'otvor v obrubníku'], ['kombinovaná', 'mreža aj otvor']];
  T.forEach(([a, b], i) => {
    const x = 10 + i * 225;
    s += t(x + 105, 26, a, 'tb tm') + t(x + 105, 42, b, 'ts tm');
    s += `<path d="M${x} 96L${x + 150} 106V86H${x + 212}V300H${x}Z" class="soil"/>` + `<path d="M${x} 96L${x + 150} 106V86H${x + 212}" class="k2"/>` + r(x + 150, 86, 6, 22, 'cn k');
    s += `<path d="M${x + 2} 94L${x + 146} 103.5" class="fw" style="stroke-width:2.4"/>`;
    if (i !== 1) { s += r(x + 108, 106, 42, 150, 'k bgf') + p(`M${x + 108} 106H${x + 150}`, 'grate') + drops(x + 128, 112, 40, 3, .9); }
    if (i !== 0) { s += r(x + 156, 96, i === 2 ? 50 : 50, 160, 'k bgf') + r(x + 150, 94, 8, 10, 'bgf') + `<path d="M${x + 136} 102H${x + 168}" class="fw" marker-end="url(#aW)" style="stroke-width:2"/>`; }
    if (i === 2) s += r(x + 108, 106, 98, 150, 'k bgf') + p(`M${x + 108} 106H${x + 150}`, 'grate') + r(x + 150, 94, 8, 10, 'bgf') + drops(x + 128, 112, 40, 3, .9);
    if (i === 0) { s += `<path d="M${x + 114} 120V196H${x + 144}V120" class="k dsh"/>` + r(x + 116, 176, 26, 18, 'slf') + t(x + 104, 160, 'kalový kôš', 'ts te') + r(x + 60, 216, 48, 12, 'k bgf') + p(`M${x + 108} 222H${x + 60}`, 'fw') + t(x + 56, 246, 'do stoky', 'ts'); }
    if (i === 1) { s += r(x + 158, 222, 46, 32, 'slf') + t(x + 150, 274, 'kalový priestor', 'ts tm') + r(x + 100, 196, 56, 12, 'k bgf') + p(`M${x + 156} 202H${x + 100}`, 'fw') + t(x + 96, 186, 'do stoky', 'ts'); }
    if (i === 2) { s += r(x + 110, 226, 94, 28, 'slf') + r(x + 110, 160, 94, 66, 'wl') + r(x + 128, 150, 6, 66, 'inkf') + r(x + 60, 176, 50, 12, 'k bgf') + p(`M${x + 110} 182H${x + 60}`, 'fw') + t(x + 160, 274, 'zápachová uzávierka', 'ts tm') + t(x + 56, 168, 'do stoky', 'ts'); }
  });
  s += t(10, 316, 'Rezy kolmo na obrubník: vozovka sa zvažuje k rigolu pri obrubníku, chodník je vpravo.', 'ts');
  el.innerHTML = `<div class="sc">${H.sv(680, 324, s, 'Tri typy uličných vpustí v reze')}</div>`;
  return {st: .5};
};

/* K12 – norná stena v odľahčovacej komore */
D.k12 = el => {
  let s = r(42, 130, 258, 150, 'wl') + `<path d="M318 160C330 140 340 150 348 200L360 262H640V286H318Z" class="wl"/>` + p('M42 130H300', 'wls');
  s += p('M40 60V280H300V160H318V286H640V200', 'k2') + `<path d="M300 132C326 132 334 160 350 220L362 266" class="fw" style="stroke-width:10;opacity:.35"/>`;
  s += `<g class="wallg">` + p('M240 92H310', 'k') + r(262, 92, 8, 113, 'inkf') + t(250, 84, 'norná stena', 'ts tb te') + `</g>`;
  const water = 'M120 250L250 238L282 216L294 150L310 132L336 170L352 230L420 270L630 276';
  for (let i = 0; i < 6; i++) s += `<circle r="3" class="wsf">${H.mv(water, 4.5, -(i * .75).toFixed(2))}</circle>`;
  const items = [[80, 'bot'], [120, 'leaf'], [160, 'bot'], [200, 'leaf'], [236, 'cup']];
  const shape = k => k === 'bot' ? '<rect x="-9" y="-4" width="18" height="8" rx="3" class="accf"/>' : k === 'leaf' ? '<ellipse rx="8" ry="3.5" class="grf"/>' : '<rect x="-5" y="-5" width="10" height="9" class="linef k"/>';
  s += `<g class="stay">` + items.map(([x, k], i) => `<g transform="translate(${x} 128)"><g>${shape(k)}${H.RM ? '' : `<animateTransform attributeName="transform" type="translate" values="0 0;0 -2;0 0;0 2;0 0" dur="${(2 + i * .3).toFixed(1)}s" repeatCount="indefinite"/>`}</g></g>`).join('') + `</g>`;
  const esc = 'M60 128L296 128L320 130L340 176L360 262L420 270L600 272';
  s += `<g class="esc">` + items.map(([x, k], i) => `<g>${shape(k)}${H.mv(esc, 6, -(i * 1.2).toFixed(1))}</g>`).join('') + `</g>`;
  s += `<circle cx="150" cy="252" r="10" class="k bgf"/><path d="M143 245L157 259M157 245L143 259" class="k"/>` + t(166, 256, 'na ČOV (kolmo na výkres)', 'ts');
  s += t(140, 110, 'plávajúce nečistoty', 'ts tm tb') + t(330, 300, 'prepadová hrana', 'ts tm') + t(560, 254, 'do recipientu', 'ts tm tb');
  const ctl = H.seg('k12m', [['1', 'S nornou stenou'], ['0', 'Bez nornej steny']], '1', 'Norná stena');
  const {svg, out} = H.frame(el, H.sv(680, 310, s, 'Rez odľahčovacou komorou s nornou stenou pred prepadovou hranou'), ctl, true);
  svg.classList.add('k12');
  const set = v => {
    svg.classList.toggle('nowall', v === '0');
    out.innerHTML = v === '1' ? 'Norná stena siaha pod hladinu: voda prechádza popod ňu k prepadu, <b>plávajúce nečistoty zostanú</b> v prúde, ktorý ide na ČOV.' : '<span class="warn">Bez nornej steny odplávajú plasty a lístie cez prepad priamo do rieky.</span>';
  };
  H.bindSeg(el, 'k12m', set); set('1');
  return {};
};

/* K13 – fyzikálne ukazovatele: laboratórny stôl */
D.k13 = el => {
  let s = p('M10 236H670', 'k2');
  // teplomer
  s += `<rect x="54" y="56" width="12" height="150" rx="6" class="k bgf"/><circle cx="60" cy="214" r="13" class="accf k"/><rect x="57" y="130" width="6" height="80" class="accf">${H.RM ? '' : H.an('y', '130;112;130', 4) + H.an('height', '80;98;80', 4)}</rect>`;
  for (let i = 0; i < 6; i++) s += l(66, 70 + i * 22, 72, 70 + i * 22, 'k');
  // farba, zákal
  s += `<path d="M140 90V200A10 10 0 0 0 160 200V90" class="k wl"/><path d="M190 90V200A10 10 0 0 0 210 200V90" class="k sfl2"/>`;
  const R = H.rnd(8); for (let i = 0; i < 18; i++) s += c((193 + R() * 14).toFixed(1), (100 + R() * 100).toFixed(1), 1.4, 'slf');
  s += t(150, 82, 'číra', 'ts tm') + t(200, 82, 'zakalená', 'ts tm');
  // pach
  s += `<path d="M276 80H304V120L326 206H254L276 120Z" class="k bgf"/><path d="M262 178H318L326 206H254Z" class="sf"/>`;
  [280, 290, 300].forEach((x, i) => { s += `<path d="M${x} 74C${x - 6} 64 ${x + 6} 56 ${x} 46" class="vap" style="animation-delay:${i * .4}s"/>`; });
  // NL – filtrácia
  s += `<path d="M374 70H436L410 112V130H400V112Z" class="k bgf"/><path d="M380 76H430L405 108Z" class="linef"/><path d="M392 92H418L405 106Z" class="slf"/>` + r(380, 150, 50, 40, 'k wl') + drops(405, 134, 14, 2, .8, 'wsf', 2);
  s += r(376, 200, 58, 10, 'k bgf') + t(405, 225, 'váženie', 'ts tm');
  // Imhoffov kužeľ
  s += `<clipPath id="k13c"><path d="M490 62H550L520 216Z"/></clipPath><path d="M490 62H550L520 216Z" class="k wl"/><g clip-path="url(#k13c)"><rect x="490" y="200" width="60" height="20" class="slf">${H.RM ? '' : H.an('y', '214;186;186;214', 8, 0, ' keyTimes="0;.6;.9;1"')}</rect></g>`;
  for (let i = 1; i < 6; i++) s += l(520 - (6 - i) * 3, 210 - i * 24, 520 - (6 - i) * 3 + 6, 210 - i * 24, 'k');
  s += p('M506 216L534 216', 'k');
  // odparok
  s += `<path d="M590 150Q625 178 660 150" class="k2 bgf"/><path d="M598 154Q625 170 652 154" class="slf"/>` + p('M596 162L588 210M654 162L662 210M625 172V210', 'k');
  [606, 625, 644].forEach((x, i) => { s += `<path d="M${x} 214C${x - 5} 204 ${x + 5} 198 ${x} 188" class="vap" style="stroke:var(--acc);animation-delay:${i * .3}s"/>`; });
  const L = [[60, 'teplota', '°C'], [175, 'farba, zákal', 'priehľadnosť'], [290, 'pach', 'čuchom'], [405, 'nerozpustené', 'látky, mg/l'], [520, 'usaditeľné', 'látky, ml/l'], [625, 'rozpustené', 'látky, mg/l']];
  L.forEach(([x, a, b]) => { s += t(x, 262, a, 'tb tm') + t(x, 280, b, 'ts tm'); });
  el.innerHTML = `<div class="sc">${H.sv(680, 292, s, 'Laboratórne stanovenie fyzikálnych ukazovateľov znečistenia')}</div>`;
  return {st: 3};
};

/* K14 – BSK5 a CHSK */
D.k14 = el => {
  let s = r(80, 40, 70, 200, 'linef k') + r(80, 140, 70, 100, 'sf k') + t(115, 32, 'CHSKCr', 'tb tm') + t(115, 196, 'BSK₅', 'tb tm nh');
  s += t(162, 62, 'všetko, čo sa dá', 'ts') + t(162, 78, 'chemicky zoxidovať', 'ts') + t(162, 94, '(dichrómanom)', 'ts');
  s += t(162, 182, 'čo baktérie rozložia', 'ts') + t(162, 198, 'za 5 dní pri 20 °C', 'ts');
  s += t(24, 268, 'BSK₅ / CHSK ≈ 0,5:', 'ts tb') + t(24, 284, 'splašky sa dajú dobre čistiť biologicky', 'ts');
  s += `<path d="M380 60H404V84L420 104V240H364V104L380 84Z" class="k wl"/>` + r(376, 52, 32, 10, 'k inkf');
  const R = H.rnd(31);
  for (let i = 0; i < 24; i++) { const b = (i / 24 * 6).toFixed(2); s += `<circle cx="${(370 + R() * 44).toFixed(1)}" cy="${(112 + R() * 122).toFixed(1)}" r="2.2" class="bact">${H.RM ? '' : H.an('opacity', '0;0;1;1;0', 6, 0, ` keyTimes="0;${(i / 24 * .8).toFixed(2)};${(i / 24 * .8 + .05).toFixed(2)};.95;1"`)}</circle>`; }
  s += r(450, 60, 20, 180, 'k bgf') + `<rect x="452" y="62" width="16" height="176" class="wsf">${H.RM ? '' : H.an('y', '62;150;150;62', 6, 0, ' keyTimes="0;.8;.95;1"') + H.an('height', '176;88;88;176', 6, 0, ' keyTimes="0;.8;.95;1"')}</rect>`;
  s += t(460, 50, 'O₂', 'tb tm') + t(392, 260, 'BSK fľaša', 'ts tm tb');
  for (let d = 0; d <= 5; d++) s += `<text x="560" y="120" class="t tx2 tb tm" opacity="${d === 2 ? 1 : 0}">deň ${d}${H.RM ? '' : H.an('opacity', d === 0 ? '1;0;0;1' : `0;0;1;0;0`, 6, 0, (d === 0 ? ' keyTimes="0;.16;.95;1"' : ` keyTimes="0;${(d * .16 - .01).toFixed(2)};${(d * .16).toFixed(2)};${(d * .16 + .16).toFixed(2)};1"`) + ' calcMode="discrete"')}</text>`;
  s += t(560, 156, 'úbytok kyslíka', 'ts tm') + t(560, 172, 'za 5 dní = BSK₅', 'ts tm tb');
  el.innerHTML = `<div class="sc">${H.sv(680, 292, s, 'Porovnanie CHSK a BSK5 a animácia stanovenia BSK5 v uzavretej fľaši')}</div>`;
  return {st: 3};
};

/* K15 – mechanický stupeň ČOV */
D.k15 = el => {
  let s = r(0, 120, 680, 70, 'wl') + p('M0 120H680', 'wls') + p('M0 190H140L160 236H250L270 190H420V260H660V190H680', 'k2');
  s += `<path d="M160 236H250L246 226H164Z" class="sand"/>` + r(422, 248, 236, 12, 'slf') + r(160, 190, 90, 46, 'wl') + r(420, 190, 240, 58, 'wl') + `<path d="M160 236H250L246 226H164Z" class="sand"/>`;
  s += p('M0 155H680', 'fw');
  s += p('M58 192L84 100', 'k2') + p('M62 178h8M66 162h8M70 146h8M74 130h8', 'k') + `<path d="M74 150q6 6 0 12q-6 6 0 12" class="sl2"/>`;
  s += `<rect x="-6" y="-3" width="12" height="6" class="inkf">${H.mv('M60 186L82 104', 3)}</rect>`;
  for (let i = 0; i < 6; i++) s += `<circle r="2.2" class="inkf">${H.mv(`M${120 + i * 14} 150L${176 + i * 12} 230`, 2.4, -(i * .4).toFixed(2))}</circle>`;
  s += r(290, 122, 90, 8, 'fat') + p('M380 112V172', 'k2');
  for (let i = 0; i < 5; i++) s += `<circle r="2.6" class="fatd">${H.mv(`M${296 + i * 16} 184L${300 + i * 16} 130`, 3, -(i * .6).toFixed(2))}</circle>`;
  for (let i = 0; i < 6; i++) s += `<circle r="2.8" class="slf">${H.mv(`M${430 + i * 34} 132L${460 + i * 34} 246`, 4.5, -(i * .7).toFixed(2))}</circle>`;
  s += `<rect x="0" y="-14" width="6" height="14" class="inkf">${H.mv('M650 246H430', 6)}</rect>`;
  s += t(72, 88, 'česle', 'tb tm') + t(205, 104, 'lapák piesku', 'tb tm') + t(335, 104, 'lapák tukov', 'tb tm') + t(540, 104, 'usadzovacia nádrž', 'tb tm');
  s += t(72, 214, 'zhrabky', 'ts tm') + t(205, 256, 'piesok', 'ts tm') + t(335, 214, 'tuky na hladine', 'ts tm') + t(540, 282, 'primárny kal', 'ts tm') + t(676, 112, 'na biológiu', 'ts te');
  el.innerHTML = `<div class="sc">${H.sv(680, 292, s, 'Mechanický stupeň čistiarne: česle, lapák piesku, lapák tukov a usadzovacia nádrž')}</div>`;
  return {st: 2};
};

/* K16 – chemické zrážanie fosforu a ďalšie procesy */
D.k16 = el => {
  const B = [[20, 120, 'mechanický', 'stupeň'], [160, 270, 'aktivácia', ''], [310, 420, 'dosadzovacia', 'nádrž'], [460, 550, 'filter', '(dočistenie)'], [580, 640, '', '']];
  let s = '';
  s += p('M0 140H676', 'pp6') + p('M0 140H676', 'fw');
  B.forEach(([a, b, n, m]) => { s += r(a, 110, b - a, 60, 'k bgf', 8) + t((a + b) / 2, m ? 136 : 145, n, 'tb tm') + (m ? t((a + b) / 2, 154, m, 'ts tm') : ''); });
  s += `<g>${[592, 606, 620].map(x => r(x, 118, 4, 44, 'uv')).join('')}</g>` + t(610, 190, 'UV dezinfekcia', 'ts tm tb');
  [[70, 'predzrážanie'], [215, 'simultánne'], [440, 'dozrážanie']].forEach(([x, n]) => {
    s += t(x, 30, n, 'ts tm tb') + r(x - 18, 40, 36, 24, 'k accl', 4) + t(x, 57, 'Fe³⁺', 'ts tm nh') + p(`M${x} 64V100`, 'k') + drops(x, 80, 26, 3, .9, 'accf');
  });
  s += t(668, 132, 'tok', 'ts te');
  s += t(20, 214, 'PO₄³⁻ + Fe³⁺ → FePO₄↓', 'tx2 tb');
  for (let i = 0; i < 3; i++) {
    const x = 40 + i * 70, b = -(i * 1.2).toFixed(1);
    s += `<circle r="4" class="wsf">${H.mv(`M${x} 236L${x + 18} 244L${x + 18} 276`, 4, b, ' keyPoints="0;.5;1" keyTimes="0;.4;1" calcMode="linear"')}</circle><circle r="4" fill="#e08a2c">${H.mv(`M${x + 36} 236L${x + 22} 244L${x + 22} 276`, 4, b, ' keyPoints="0;.5;1" keyTimes="0;.4;1" calcMode="linear"')}</circle>`;
  }
  s += t(270, 262, 'zrazenina sa usadí', 'ts');
  s += t(400, 214, 'neutralizácia pH', 'ts tb');
  for (let i = 0; i <= 14; i++) s += r(400 + i * 17, 224, 16, 20, i >= 6 && i <= 9 ? 'wsf' : 'linef') + (i % 2 === 0 ? t(408 + i * 17, 260, i, 'ts tm') : '');
  s += t(400, 282, 'cieľ: približne neutrálne pH (asi 6–9)', 'ts');
  el.innerHTML = `<div class="sc">${H.sv(680, 292, s, 'Linka ČOV s tromi miestami dávkovania zrážadla na fosfor, reakcia a stupnica pH')}</div>`;
  return {st: 2};
};

/* K17 – sušina a objem kalu (interaktívne) */
D.k17 = el => {
  const ctl = H.range('k17s', 'Sušina kalu', 0, 100, 1, 53);
  const {svg, out} = H.frame(el, H.sv(680, 290, '', 'Objem kalu z 1 tony sušiny pri rôznej sušine a jeho konzistencia'), ctl, true);
  const is = el.querySelector('#k17s');
  const truck = (x, y, fill) => `<g transform="translate(${x} ${y})"><rect x="0" y="0" width="50" height="22" rx="10" class="k bgf"/><rect x="1" y="1" width="${(48 * fill).toFixed(1)}" height="20" rx="9" class="sf"/><rect x="52" y="6" width="14" height="16" rx="3" class="k bgf"/><circle cx="12" cy="26" r="5" class="inkf"/><circle cx="44" cy="26" r="5" class="inkf"/><circle cx="60" cy="26" r="5" class="inkf"/></g>`;
  const draw = () => {
    const sv = .5 * 80 ** (+is.value / 100), V = 100 / sv, n = V / 10;
    el.querySelector('#k17so').textContent = H.fmt(sv, sv < 10 ? 1 : 0) + ' %';
    let g = t(20, 26, `1 t sušiny = ${H.fmt(V, V < 10 ? 1 : 0)} m³ kalu`, 'tl tb') + t(20, 44, 'jedna cisterna = 10 m³', 'ts');
    for (let i = 0; i < 20; i++) { const f = Math.max(0, Math.min(1, n - i)); g += `<g opacity="${f > 0 ? 1 : .18}">${truck(20 + (i % 5) * 74, 60 + Math.floor(i / 5) * 46, f)}</g>`; }
    const st = sv < 10 ? 0 : sv < 18 ? 1 : 2;
    g += r(400, 40, 1, 210, 'linef');
    if (st < 2) {
      const yt = 120;
      g += `<path d="M452 ${yt}${st ? 'q13 -10 26 0t26 2t26 -4t26 6t26 -2t26 0' : 'q19.5 -6 39 0t39 0t39 0t39 0'}V226A10 10 0 0 1 598 236H462A10 10 0 0 1 452 226Z" class="sf" style="opacity:${Math.min(1, .55 + sv / 30).toFixed(2)}"/><path d="M450 70V226A12 12 0 0 0 462 238H598A12 12 0 0 0 610 226V70" class="k2"/>`;
    } else {
      g += p('M430 230H630', 'k2') + c(450, 240, 10, 'k bgf') + c(610, 240, 10, 'k bgf') + `<path d="M470 228V170L500 160L560 164L590 172V228Z" class="slf k"/><path d="M500 176L520 196M540 170L548 200M566 184L580 214" class="k" style="stroke:var(--bg)"/>`;
    }
    g += t(530, 270, ['tekutý, čerpateľný', 'hustý, ešte čerpateľný', 'pevný koláč, rýpateľný'][st], 'tb tm');
    svg.innerHTML = g;
    const zone = sv < 3 ? 'surový alebo prebytočný kal' : sv <= 8 ? 'typické pre <b>zahustený</b> kal' : sv < 18 ? 'medzi zahustením a odvodnením' : sv <= 35 ? 'typické pre <b>odvodnený</b> kal' : 'už vysušený kal';
    out.innerHTML = `Sušina ${H.fmt(sv, sv < 10 ? 1 : 0)} %: 1 t sušiny je asi <b>${H.fmt(V, V < 10 ? 1 : 0)} m³</b> kalu (${H.fmt(n, n < 1 ? 1 : 0)} cisterny). ${zone}. Výpočet predpokladá hustotu kalu asi 1 t/m³.`;
  };
  is.addEventListener('input', draw); draw();
  return {};
};

/* K18 – Imhoffova nádrž (studená stabilizácia) */
D.k18 = el => {
  let s = `<path d="M122 58V229L280 317L438 229V58Z" class="wl"/><path d="M156 250H404L351 280H209Z" class="sf"/><path d="M209 280H351L280 317Z" class="slf"/>`;
  s += p('M120 40V230L280 320L440 230V40', 'k2') + p('M190 40V140L292 206M370 40V140L270 196', 'k2') + p('M122 58H438', 'wls');
  s += p('M280 316V332H460', 'pp6') + t(466, 336, 'odber vyhnitého kalu', 'ts');
  for (let i = 0; i < 4; i++) s += `<circle r="3" class="slf">${H.mv(`M${220 + i * 36} 76L${226 + i * 30} 140L282 196L282 262`, 5, -(i * 1.25).toFixed(2))}</circle>`;
  [150, 410].forEach((x, j) => { for (let i = 0; i < 4; i++) s += `<circle r="3.2" class="airf">${H.mv(`M${x + (j ? -14 : 14)} 230L${x} 160L${x} 46`, 3.6, -(i * .9 + j * .4).toFixed(2))}${H.an('opacity', '1;1;0', 3.6, -(i * .9 + j * .4).toFixed(2), ' keyTimes="0;.85;1"')}</circle>`; });
  s += t(155, 30, 'plyn', 'ts tm tb') + t(405, 30, 'plyn', 'ts tm tb') + t(280, 100, 'usadzovací žľab', 'ts tm tb') + t(280, 244, 'vyhnívací priestor', 'ts tm tb') + t(280, 302, 'vyhnitý kal', 'ts tm nh tiw');
  s += l(300, 202, 336, 214, 'km') + t(340, 218, 'štrbina', 'ts');
  s += r(470, 40, 200, 92, 'k bgf', 8) + t(482, 62, 'Veľká ČOV', 'tb') + t(482, 82, 'vyhrievaná nádrž 33–38 °C', 'ts') + t(482, 100, 'bioplyn → teplo, elektrina', 'ts') + t(482, 118, 'oplatí sa až vo veľkom', 'ts');
  s += r(470, 150, 200, 110, 'k accl', 8) + t(482, 172, 'Malá ČOV do 1 000 EO', 'tb nh') + t(482, 192, 'studená stabilizácia', 'ts tb nh') + t(482, 210, '(Imhoffova, štiepna nádrž)', 'ts nh') + t(482, 228, 'alebo aeróbna stabilizácia', 'ts nh') + t(482, 246, 'v aktivácii', 'ts nh');
  el.innerHTML = `<div class="sc">${H.sv(680, 344, s, 'Rez Imhoffovou nádržou a porovnanie studenej a vyhrievanej stabilizácie')}</div>`;
  return {st: 2};
};

/* K19 – využitie kalu a sledované parametre */
D.k19 = el => {
  let s = `<path d="M270 196Q340 116 410 196Z" class="slf"/>` + t(340, 216, 'odvodnený, stabilizovaný kal', 'tb tm');
  [['M300 150L230 112', 'M380 150L450 112', 'M300 190L230 232', 'M380 190L450 232']].flat().forEach(d => { s += `<path d="${d}" class="fs" marker-end="url(#aS)" style="stroke-width:2.6"/>`; });
  const box = (x, y, title, lines, icon) => r(x, y, 210, 34 + lines.length * 16, 'k bgf', 8) + t(x + 46, y + 18, title, 'tb') + `<g transform="translate(${x + 22} ${y + 16})">${icon}</g>` + lines.map((ln, i) => t(x + 10, y + 40 + i * 16, ln, 'ts')).join('');
  s += box(10, 14, 'aplikácia do pôdy', ['živiny N, P, K, Ca, Mg; pH', 'ťažké kovy (As, Cd, Cr, Cu, Hg,', 'Ni, Pb, Zn), patogény, sušina'], p('M-12 6H12M-12 0H12M-12 -6H12', 'gl'));
  s += box(460, 14, 'kompostovanie', ['sušina, organický podiel', 'ťažké kovy, patogény'], `<path d="M-14 8Q0 -14 14 8Z" class="slf"/>`);
  s += box(10, 214, 'spaľovanie', ['sušina, výhrevnosť', 'ťažké kovy (najmä ortuť)'], r(-5, -12, 10, 20, 'k cn') + p('M0 -14C-6 -20 6 -24 0 -30', 'vap'));
  s += box(460, 214, 'skládka', ['sušina, stupeň stabilizácie', 'vylúhovateľnosť'], p('M-14 8L-6 -4L2 4L8 -6L14 8Z', 'k sf'));
  el.innerHTML = `<div class="sc">${H.sv(680, 290, s, 'Spôsoby využitia kalu a parametre, ktoré pri nich rozhodujú')}</div>`;
  return {st: 1};
};

/* K20 – spôsoby odvodnenia kalu */
D.k20 = el => {
  let s = '';
  // kalové pole
  s += t(20, 28, 'kalové pole', 'tb') + r(30, 92, 290, 16, 'slf') + r(30, 108, 290, 16, 'sand') + r(30, 124, 290, 14, 'grav') + p('M30 92V138H320V92', 'k2') + `<circle cx="175" cy="146" r="5" class="k bgf"/>`;
  s += p('M60 92L72 100M120 92L114 102M200 92L212 101M262 92L254 102', 'k') + c(286, 46, 12, 'sun');
  [80, 150, 220].forEach((x, i) => { s += `<path d="M${x} 86C${x - 6} 74 ${x + 6} 66 ${x} 54" class="vap" style="animation-delay:${i * .5}s"/>`; });
  s += drops(175, 152, 10, 2, .8) + t(230, 70, 'výpar', 'ts') + t(184, 164, 'drenáž', 'ts');
  // odstredivka
  s += t(350, 28, 'dekantačná odstredivka', 'tb') + `<path d="M390 60H560L610 86V106L560 132H390Z" class="k2 bgf"/>`;
  s += `<clipPath id="k20c"><path d="M391 61H559L609 86V106L559 131H391Z"/></clipPath><g clip-path="url(#k20c)"><rect x="390" y="60" width="230" height="10" class="slf"/><rect x="390" y="122" width="230" height="10" class="slf"/><g>${[...Array(14)].map((_, i) => `<path d="M${380 + i * 18} 60L${396 + i * 18} 132" class="km"/>`).join('')}${H.RM ? '' : '<animateTransform attributeName="transform" type="translate" values="0 0;18 0" dur=".5s" repeatCount="indefinite"/>'}</g></g>`;
  s += p('M350 96H480', 'pp6') + p('M350 96H480', 'fs') + t(352, 86, 'kal', 'ts') + drops(612, 112, 26, 3, 1, 'slf', 3.6) + drops(394, 134, 22, 3, .8) + t(618, 160, 'koláč', 'ts tm') + t(394, 166, 'fugát', 'ts tm');
  // pásový lis
  s += t(20, 196, 'pásový lis', 'tb');
  [[70, 236], [130, 258], [190, 236], [250, 258]].forEach(([x, y]) => { s += `<g>${c(x, y, 13, 'k bgf')}${p(`M${x - 9} ${y}H${x + 9}M${x} ${y - 9}V${y + 9}`, 'k')}${H.RM ? '' : H.rot(x, y, 2)}</g>`; });
  const belt = 'M40 222Q70 214 100 236Q130 268 160 248Q190 220 220 240Q250 268 300 252';
  s += `<path d="${belt}" class="belt"/><path d="${belt}" class="belt2" transform="translate(0 8)"/><path d="${belt}" class="sl3" transform="translate(0 4)"/>`;
  s += `<path d="M44 200H76L68 214H52Z" class="k sf"/>` + drops(100, 270, 16, 3, .8) + drops(160, 270, 16, 3, .9) + drops(304, 262, 24, 3, 1, 'slf', 3.6) + t(240, 296, 'filtrát', 'ts') + t(304, 312, 'koláč', 'ts tm');
  // komorový kalolis
  s += t(350, 196, 'komorový kalolis', 'tb') + r(356, 212, 12, 98, 'k inkf') + r(624, 244, 50, 34, 'k cn') + p('M356 216H660M356 306H660', 'k');
  for (let i = 0; i < 8; i++) {
    const dx = i * 12;
    s += `<g><rect x="${382 + i * 18}" y="220" width="12" height="84" class="k cn"/>${H.RM ? '' : `<animateTransform attributeName="transform" type="translate" values="0 0;0 0;${dx} 0;${dx} 0;0 0" keyTimes="0;.5;.62;.9;1" dur="8s" repeatCount="indefinite"/>`}</g>`;
    if (i < 7) s += `<g><rect x="${396 + i * 30}" y="228" width="12" height="68" class="slf"/>${H.RM ? '' : `<animate attributeName="opacity" values="0;0;1;1;0;0" keyTimes="0;.6;.62;.7;.86;1" dur="8s" repeatCount="indefinite"/><animateTransform attributeName="transform" type="translate" values="0 0;0 0;0 44;0 44" keyTimes="0;.7;.86;1" dur="8s" repeatCount="indefinite"/>`}</g>`;
  }
  s += `<g>${r(600, 220, 14, 84, 'k inkf')}${H.RM ? '' : `<animateTransform attributeName="transform" type="translate" values="0 0;0 0;0 0;0 0;0 0" dur="8s" repeatCount="indefinite"/>`}</g>`;
  s += drops(420, 308, 14, 2, .8) + drops(480, 308, 14, 2, .9) + t(640, 236, 'piest', 'ts tm') + t(470, 330, 'filtračné dosky, medzi nimi koláč', 'ts tm');
  el.innerHTML = `<div class="sc">${H.sv(680, 336, s, 'Štyri spôsoby odvodnenia kalu: kalové pole, odstredivka, pásový lis, komorový kalolis')}</div>`;
  return {st: 1};
};
}
