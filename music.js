'use strict';
/* Музыка вся своя: южный бас, мягкий соул, ночной R&B, синтвейв и «Ёлочка» на 808.
   Песня один раз считается в отдельном потоке и дальше играет по кругу */
function musicCore() {
const SR = 32000, NZ = new Float32Array(SR * 2); { let q = 7; for (let i = 0; i < NZ.length; i++) { q = (q * 16807) % 2147483647; NZ[i] = q / 1073741824 - 1; } }
const BPM = { south: 144, smooth: 94, night: 148, synth: 106, elka: 150, lobby: 134, rock: 104, xmas: 168, slab: 72 };
/* народная рождественская классика: Jingle Bells (1857) и Deck the Halls */
const JB = [[0, 4], [1, 4], [2, 4, 2], [4, 4], [5, 4], [6, 4, 2], [8, 4], [9, 7], [10, 0, 1.5], [11.5, 2, .5], [12, 4, 4], [16, 5], [17, 5], [18, 5, 1.5], [19.5, 5, .5], [20, 5], [21, 4], [22, 4], [23, 4, .5], [23.5, 4, .5], [24, 4], [25, 2], [26, 2], [27, 4], [28, 2, 2], [30, 7, 2], [32, 4], [33, 4], [34, 4, 2], [36, 4], [37, 4], [38, 4, 2], [40, 4], [41, 7], [42, 0, 1.5], [43.5, 2, .5], [44, 4, 4], [48, 5], [49, 5], [50, 5, 1.5], [51.5, 5, .5], [52, 5], [53, 4], [54, 4], [55, 4, .5], [55.5, 4, .5], [56, 7], [57, 7], [58, 5], [59, 2], [60, 0, 3.5]], JBC = 'CCCCFCDGCCCCFCGC';
const DA = [[0, 7, 1.5], [1.5, 5, .5], [2, 4], [3, 2], [4, 0], [5, 2], [6, 4], [7, 0], [8, 2, .5], [8.5, 4, .5], [9, 5, .5], [9.5, 2, .5], [10, 4, 1.5], [11.5, 2, .5], [12, 0], [13, -1], [14, 0, 2]], DB = [[0, 2, 1.5], [1.5, 4, .5], [2, 5], [3, 2], [4, 4, 1.5], [5.5, 5, .5], [6, 7], [7, 2], [8, 4, .5], [8.5, 6, .5], [9, 7], [10, 9, .5], [10.5, 11, .5], [11, 12], [12, 11], [13, 9], [14, 7, 2]], DE = [[0, 7, 1.5], [1.5, 5, .5], [2, 4], [3, 2], [4, 0], [5, 2], [6, 4], [7, 0], [8, 9, .5], [8.5, 9, .5], [9, 9, .5], [9.5, 9, .5], [10, 7, 1.5], [11.5, 5, .5], [12, 4], [13, 2], [14, 0, 2]];
const DH = [...DA, ...DA.map(n => [n[0] + 16, n[1], n[2]]), ...DB.map(n => [n[0] + 32, n[1], n[2]]), ...DE.map(n => [n[0] + 48, n[1], n[2]])], DHC = 'CCGCCCGCGCDGCCFC', XC = { C: [0, 4, 7], F: [-3, 0, 5], G: [-1, 2, 7], D: [0, 2, 6] }, XB = { C: 0, F: 5, G: 7, D: 2 };
function score(name) {
  const ev = [], put = (i, b, d, n, v) => ev.push([i, b, d, n, v]); let bars = 16;
  const ch = (inst, b, d, ns, v, strum) => ns.forEach((n, i) => put(inst, b + i * (strum || 0), d, n, v));
  if (name === 'south') { // минор, 808, клап на третью, хэты с дробью
    bars = 24; const R = [42, 42, 38, 37], C = [[66, 69, 73], [66, 69, 73], [66, 69, 74], [65, 68, 73]];
    const riff = [[0, 78], [.75, 81], [1.5, 85], [2.5, 83], [3, 81], [4, 78], [4.75, 81], [5.5, 80], [6.5, 76], [7, 73]], riff2 = [[0, 85], [1.5, 83], [2.5, 81], [4, 80], [5.5, 81], [6.5, 78]];
    for (let q = 0; q < bars; q++) {
      const b = q * 4, r = R[(q >> 1) % 4], full = q >= 4;
      if (full || q % 4 === 0) { put('808', b, 1.4, r, .95); if (full) { put('808', b + 1.5, .8, r, .8); if (q % 2) { put('808', b + 2.75, .6, r + 12, .55); put('808', b + 3.5, .5, r, .75); } else put('808', b + 3, .8, r, .7); } }
      put('kick', b, .2, 0, .55); if (full) put('kick', b + 1.5, .2, 0, .4); put('clap', b + 2, .2, 0, .62); if (full) put('snare', b + 2, .2, 0, .3);
      if (q >= 2) for (let i = 0; i < 8; i++) put('hat', b + i / 2, .05, 0, i % 2 ? .11 : .17);
      if (q % 4 === 1) for (let i = 0; i < 3; i++) put('hat', b + 3 + i / 3, .05, 0, .12 + i * .03); if (q % 4 === 3) for (let i = 0; i < 8; i++) put('hat', b + 3 + i / 8, .04, 0, .06 + i * .016); if (q % 2 && full) put('ohat', b + 1, .3, 0, .12);
      if (full) for (const [t, n] of q % 4 < 2 ? [[0, 66], [.75, 66], [1.5, 69], [2.25, 66], [3, 64], [3.5, 66]] : [[0, 66], [.75, 73], [1.5, 71], [2.25, 69], [3, 68], [3.5, 65]]) put('cow', b + t, .2, n + 12, .1); if (q % 4 === 0) ch('pad', b, 15.5, [54, 57, 61], .05);
      if (q % 2 === 0) { for (const [t, n] of q % 8 < 4 ? riff : riff2) put('bell', b + t, .8, n, .16); ch('organ', b, 7.6, C[(q >> 1) % 4], .055); }
      if (q >= 8 && q % 4 === 0) ch('brass', b, .5, C[(q >> 1) % 4].map(n => n - 12), .15); if (q >= 8 && q % 4 === 2) { ch('brass', b + 1.5, .3, C[(q >> 1) % 4].map(n => n - 12), .13); ch('brass', b + 2.5, .6, C[(q >> 1) % 4].map(n => n - 12), .13); }
      if (full && q % 2) { put('hey', b + 3, .22, 57, .2); if (q % 4 === 3) put('hey', b + 1, .22, 57, .15); }
    }
  } else if (name === 'xmas') { // классика под бубенцы: колокольчики, контрабас, щётки
    bars = 52; const K = 60; for (let q = 0; q < bars; q++) { const b = q * 4, z = q - 4, c = q < 4 ? 'CFGG'[q] : z < 16 ? JBC[z] : z < 32 ? DHC[z - 16] : JBC[z - 32], r = 36 + XB[c]; for (const [t, n] of [[0, r], [2, r + 7]]) put('bass', b + t, .9, n, .55); if (q % 4 === 3) put('bass', b + 3, .8, r + 4, .4); ch('ep', b + 1, .5, XC[c].map(n => K + n), .1); ch('ep', b + 3, .5, XC[c].map(n => K + n), .1); for (let k = 0; k < 4; k++) { put('sleigh', b + k, .1, 0, .17); if (k % 2) { put('sleigh', b + k + .5, .1, 0, .08); put('shk', b + k, .1, 0, .13); put('snare', b + k, .1, 0, .08); } } if (!(q % 2)) ch('pad', b, 7.6, XC[c].map(n => K + n), .03); if (z >= 32) ch('brass', b, .4, XC[c].map(n => K + n), .06); }
    const pl = (L, at0, v2) => L.forEach(([t, n, d]) => { put('bell', at0 + t, d || 1, K + 12 + n, .3); put(v2, at0 + t, (d || 1) * .88, K + (v2 === 'sax' ? 0 : 12) + n, .13); }); pl(JB, 16, 'flute'); pl(DH, 80, 'sax'); pl(JB, 144, 'brass');
  } else if (name === 'slab') { // Хьюстон: медленно, вязко, бас из багажника, орган и колокольчик с «заеданием»
    bars = 8; const R = [30, 30, 33, 28], C = [[54, 57, 61], [54, 57, 61], [57, 61, 64], [56, 59, 64]];
    for (let q = 0; q < bars; q++) { const b = q * 4, i = q % 4, r = R[i], cut = q % 4 === 3; put('808', b, 1.4, r, 1); put('808', b + 1.5, .5, r, .8); put('808', b + 2.25, 1.1, r, .9); put('808', b + 3.5, .5, r + (cut ? 5 : 3), .7); for (const t of [0, 1.5, 2.25, 2.75]) put('kick', b + t, .2, 0, .5); for (const t of [1, 3]) { put('clap', b + t, .2, 0, .6); put('snare', b + t, .2, 0, .3); } for (let k = 0; k < 16; k++) put('hat', b + k / 4, .04, 0, k % 4 ? .07 : .14); for (let k = 0; k < 4; k++) put('hat', b + 1.75 + k / 16, .03, 0, .09); put('ohat', b + 3.75, .3, 0, .1);
      ch('organ', b, 1.7, C[i], .07); ch('organ', b + 2, cut ? .3 : 1.7, C[i], .07); if (cut) for (let k = 1; k < 6; k++) ch('organ', b + 2 + k / 3, .2, C[i], .07); ch('pad', b, 3.8, C[i], .03); const P = C[i]; for (const [t, n] of [[0, P[2] + 12], [.5, P[1] + 12], [.75, P[0] + 12], [1.25, P[1] + 12], [2, P[2] + 12], [2.25, P[2] + 12], [2.5, P[2] + 12], [3, P[1] + 12], [3.5, P[0] + 12]]) put('bell', b + t, .7, n, .17); if (q % 2) for (const [t, n, d] of [[0, 73, .9], [1, 71, .5], [1.5, 69, .5], [2, 66, 1.7]]) put('lead', b + t, d, n, .1); }
  } else if (name === 'lobby') { // трэп с триолями: ленивый щипок, флейта, глубокий бас
    const R = [38, 38, 34, 33], C = [[62, 65, 69], [62, 65, 69], [58, 62, 65], [57, 61, 64]];
    for (let q = 0; q < bars; q++) { const b = q * 4, i = (q >> 1) % 4, r = R[i] + 0, od = q % 2; put('808', b, 1.6, r, .95); if (od) { put('808', b + 1.75, .6, r, .7); put('808', b + 3.25, .6, r + 3, .65); } else { put('808', b + 2.5, .8, r, .75); } put('kick', b, .2, 0, .5); put('kick', b + (od ? 1.75 : 2.5), .2, 0, .4); put('clap', b + 2, .2, 0, .55); put('snare', b + 2, .2, 0, .22); for (let k = 0; k < 12; k++) put('hat', b + k / 3, .04, 0, k % 3 ? .08 : .15); if (q % 4 === 3) for (let k = 0; k < 6; k++) put('hat', b + 3 + k / 6, .03, 0, .08 + k * .015); if (q % 4 === 1) put('ohat', b + 3.5, .3, 0, .12);
      const P = C[i]; for (const [t, k, o] of od ? [[0, 2, 12], [2 / 3, 1, 12], [4 / 3, 0, 12], [2, 2, 0], [8 / 3, 1, 12], [10 / 3, 0, 12]] : [[0, 0, 12], [2 / 3, 1, 12], [4 / 3, 2, 12], [2, 1, 24], [8 / 3, 2, 12], [10 / 3, 1, 12]]) put('pluck', b + t, .5, P[k] + o, .2); if (!od) ch('pad', b, 7.6, P, .035); if (od) for (const t of [2 / 3, 1]) put('hey', b + t + 2, .16, 55, .13); }
    for (const o of [16, 48]) for (const [t, n, d] of [[0, 81, 1], [1.33, 82, .6], [2, 81, .6], [2.67, 77, 1.3], [4, 76, 2.6], [8, 77, 1], [9.33, 74, .6], [10, 77, .6], [10.67, 81, 1.3], [12, 80, 1.2], [13.33, 81, 2]]) put('flute', o + t, d, n, .15);
  } else if (name === 'rock') { // для Толи: рояль, скретчи и стена гитар
    const R = [40, 36, 43, 38], P = [[64, 71, 67, 71], [64, 72, 67, 72], [62, 71, 67, 71], [62, 69, 66, 69]];
    for (let q = 0; q < bars; q++) { const b = q * 4, i = q % 4, hv = q >= 8; for (let k = 0; k < 8; k++) put('bell', b + k / 2, .6, P[i][k % 4] + (k === 4 ? 12 : 0), hv ? .12 : .2); if (hv) { for (const [t, d] of [[0, 1.4], [1.5, .9], [2.5, 1.4]]) { put('gtr', b + t, d, R[i], .3); put('gtr', b + t, d, R[i] + 7, .22); put('gtr', b + t, d, R[i] + 12, .16); } put('sbass', b, 3.7, R[i] - 12, .35); } else put('pad', b, 3.7, R[i] + 24, .06);
      put('kick', b, .2, 0, .55); put('kick', b + 1.5, .2, 0, .4); put('kick', b + 2.5, .2, 0, .45); put('snare', b + 1, .2, 0, .5); put('snare', b + 3, .2, 0, .5); for (let k = 0; k < 8; k++) put(hv ? 'ohat' : 'hat', b + k / 2, .1, 0, hv ? .09 : .14); if (q % 4 === 3) for (let k = 0; k < 6; k++) put('snare', b + 3 + k / 6, .06, 0, .18 + k * .05); if (!hv && q % 2) for (const t of [1.5, 1.75, 2.25]) put('shk', b + t, .1, 0, .3); }
    for (const [t, n, d] of [[32, 76, 1.8], [34, 74, .9], [35, 71, 1], [36, 72, 3.4], [40, 74, 1.8], [42, 76, 1.8], [44, 74, 3.2], [48, 79, 1.8], [50, 78, .9], [51, 76, 1], [52, 76, 3.4], [56, 74, 1.8], [58, 71, 1.8], [60, 69, 3.4]]) put('lead', t, d, n, .16);
  } else if (name === 'smooth') { // мягкий соул: бас, электропиано, римшот, конги, саксофон
    const C = [[57, 60, 64, 67, 71], [52, 59, 62, 67, 71], [53, 60, 64, 67, 72], [52, 59, 62, 66, 71]], B = [45, 40, 41, 40];
    const sax = [[[1, 76, 1.3], [2.5, 74, .4], [3, 72, .8], [4, 71, 2.6]], [[8.5, 67, .4], [9, 69, .8], [10, 71, .4], [10.5, 72, 1.2], [12, 71, 2.8]], [[17, 79, 1.4], [18.5, 76, .4], [19, 74, .8], [20, 74, .4], [20.5, 71, 2.2]], [[24.5, 72, .4], [25, 71, .4], [25.5, 69, 1], [27, 67, .8], [28, 66, .7], [29, 64, 2.6]]];
    for (let q = 0; q < bars; q++) {
      const b = q * 4, i = q % 4, r = B[i]; ch('ep', b, 1.8, C[i], .115, .02); ch('ep', b + 2.5, 1.2, C[i].slice(1), .085, .015);
      for (const [t, n, v] of [[0, r, .6], [.75, r, .35], [1.5, r + 7, .45], [2, r + 12, .4], [2.75, r + 10, .35], [3.5, r + 7, .4]]) put('bass', b + t, .5, n, v);
      put('kick', b, .2, 0, .4); put('kick', b + 2.5, .2, 0, .3); put('rim', b + 1, .1, 0, .3); put('rim', b + 3, .1, 0, .3);
      for (let k = 0; k < 8; k++) put('shk', b + k / 2, .06, 0, k % 2 ? .09 : .045); for (const [t, n, v] of [[1.5, 62, .15], [1.75, 62, .11], [2.5, 57, .18], [3.25, 62, .13], [3.5, 57, .16]]) put('conga', b + t, .2, n, v);
      if (q % 4 === 0) ch('pad', b, 7.8, C[0].slice(1, 4), .04); if (q % 4 === 2) ch('pad', b, 7.8, C[2].slice(1, 4), .04);
    }
    sax.forEach(p => p.forEach(([t, n, d]) => { put('sax', 0 + t + (t < 16 ? 0 : 0), d, n, .2); put('sax', 32 + t, d, n, .2); }));
  } else if (name === 'night') { // R&B двухтысячных: рваная бочка, быстрые хэты, щипок
    const C = [[62, 65, 69, 72], [58, 65, 69, 74], [55, 62, 65, 70], [57, 61, 64, 67]], B = [38, 34, 31, 33];
    for (let q = 0; q < bars; q++) {
      const b = q * 4, i = (q >> 1) % 4, r = B[i], od = q % 2;
      for (const t of od ? [.5, 1.25, 3.25] : [0, .75, 2.75, 3.5]) { put('kick', b + t, .2, 0, .52); put('808', b + t, .45, r + 12, .42); } put('clap', b + 2, .2, 0, .42); put('snare', b + 2, .2, 0, .24);
      for (let k = 0; k < 8; k++) put('hat', b + k / 2, .04, 0, k % 2 ? .06 : .11); for (const t of od ? [2.5, 2.625, 2.75, 2.875] : [1.25, 1.375, 3.25, 3.375]) put('hat', b + t, .03, 0, .1); put('shk', b + 1, .05, 0, .1); put('shk', b + 3, .05, 0, .1);
      if (!od) { ch('ep', b, 6.6, C[i], .07, .03); ch('pad', b, 7.8, C[i].slice(0, 3), .035); }
      const P = C[i].map(n => n + 12); (od ? [[0, 3], [.75, 2], [1.5, 1], [2.25, 2], [3, 0]] : [[0, 0], [.75, 1], [1.5, 2], [2, 3], [2.75, 2], [3.5, 1]]).forEach(([t, k]) => put('pluck', b + t, .4, P[k], .16));
    }
    for (const o of [0, 32]) for (const [t, n, d] of [[2, 81, 1.4], [3.5, 79, .5], [4, 77, 2.6], [10, 77, .9], [11, 79, .9], [12, 81, 3], [18, 82, 1.4], [19.5, 81, .5], [20, 79, 1.8], [22, 77, 1.6], [26, 76, 1.4], [27.5, 77, .5], [28, 76, 3.2]]) put('flute', o + t, d, n, .13);
  } else if (name === 'synth') { // синтвейв для заставки
    const C = [[57, 60, 64], [53, 57, 60], [60, 64, 67], [55, 59, 62]], B = [33, 29, 36, 31];
    for (let q = 0; q < bars; q++) {
      const b = q * 4, i = (q >> 1) % 4; for (let k = 0; k < 8; k++) put('sbass', b + k / 2, .42, B[i] + (k % 4 === 3 ? 12 : 0), .3); for (let k = 0; k < 4; k++) { put('kick', b + k, .2, 0, .5); put('ohat', b + k + .5, .12, 0, .09); } put('snare', b + 1, .3, 0, .42); put('snare', b + 3, .3, 0, .42); put('clap', b + 1, .2, 0, .25); put('clap', b + 3, .2, 0, .25);
      if (q % 2 === 0) ch('pad', b, 7.8, C[i].map(n => n + 12), .06); for (let k = 0; k < 16; k++) put('pluck', b + k / 4, .22, C[i][[0, 1, 2, 1][k % 4]] + (k % 8 > 3 ? 24 : 12), .085);
    }
    for (const o of [0, 32]) for (const [t, n, d] of [[0, 76, 2.8], [3, 74, .9], [4, 72, 1.8], [6, 71, .9], [7, 72, .9], [8, 69, 5.5], [16, 79, 2.8], [19, 76, .9], [20, 74, 1.8], [22, 72, 1.8], [24, 74, 3], [27, 71, .9], [28, 67, 3.2]]) put('lead', o + t, d, n, .17);
  } else { // «В лесу родилась ёлочка» (мелодия Л. Бекмана, 1905) на южных басах
    bars = 44; const M = [[-1, 60, 1], [0, 69, 1], [1, 69, 1], [2, 67, 1], [3, 69, 1], [4, 65, 1], [5, 60, 1], [6, 60, 1], [7, 60, 1], [8, 69, 1], [9, 69, 1], [10, 70, 1], [11, 67, 1], [12, 72, 3], [15, 72, 1], [16, 74, 1], [17, 74, 1], [18, 70, 1], [19, 70, 1], [20, 69, 1], [21, 67, 1], [22, 65, 1], [23, 60, 1], [24, 69, 1], [25, 69, 1], [26, 67, 1], [27, 69, 1], [28, 65, 3]];
    const R = [41, 41, 43, 36, 46, 41, 36, 41], C = [[65, 69, 72], [65, 69, 72], [67, 70, 74], [64, 67, 72], [65, 70, 74], [65, 69, 72], [64, 67, 70], [65, 69, 72]];
    for (let q = 0; q < bars; q++) {
      const b = q * 4, jb = q >= 28 ? JBC[q - 28] : 0, i = q < 4 ? [0, 0, 6, 6][q] : (q - 4) % 8, r = jb ? 29 + XB[jb] : R[i] - (R[i] > 42 ? 12 : 0) + 0, v = q < 4 ? 0 : (q - 4) / 8 | 0; if (jb) C[i] = XC[jb].map(n => 65 + n);
      put('808', b, 1.4, r + (r < 34 ? 12 : 0), .85); put('808', b + 1.5, .7, r + (r < 34 ? 12 : 0), .7); if (q % 2) put('808', b + 3, .7, r + (r < 34 ? 12 : 0), .6); put('kick', b, .2, 0, .5); put('kick', b + 1.5, .2, 0, .36); put('clap', b + 2, .2, 0, .58); put('snare', b + 2, .2, 0, .24);
      for (let k = 0; k < 8; k++) put('hat', b + k / 2, .05, 0, k % 2 ? .1 : .15); if (q % 4 === 3) for (let k = 0; k < 6; k++) put('hat', b + 3 + k / 6, .04, 0, .07 + k * .02); for (let k = 0; k < 4; k++) put('sleigh', b + k, .1, 0, .09);
      ch('organ', b, 3.7, C[i], .05); if (v || q < 4) { ch('brass', b, .4, C[i].map(n => n - 12), .13); ch('brass', b + 1.5, .3, C[i].map(n => n - 12), .1); } if (q % 2) put('hey', b + 3, .22, 57, .17);
    }
    for (const [t, n, d] of JB) { put('bell', 112 + t, d || 1, 77 + n, .28); put('lead', 112 + t, (d || 1) * .9, 65 + n, .13); }
    for (let v = 0; v < 3; v++) for (const [t, n, d] of M) { const b = 16 + v * 32 + t; put('bell', b, d, n + 12, .26); if (v) put('lead', b, d * .9, n + (v === 2 ? 12 : 0), .11); }
  }
  return { ev, beats: bars * 4, bpm: BPM[name] };
}
const NOTE = {};
function wave(kind, f, cut, bp, Q) { const N = 1024, w = new Float32Array(N + 1), m = Math.min(48, SR * .45 / f | 0); for (let h = 1; h <= m; h++) { if (kind === 'sq' && h % 2 === 0) continue; const x = h * f; let a = 1 / h; if (bp) a *= bp.reduce((s, c) => s + 1 / Math.sqrt(1 + Math.pow((Q || 3) * (x / c - c / x), 2)), 0); else a *= 1 / Math.sqrt(1 + Math.pow(x / cut, 4)); a *= .62; if (a < .0015) continue; for (let i = 0; i <= N; i++) w[i] += a * Math.sin(i * h * 2 * Math.PI / N); } return w; }
function note(name, d, n) {
  const id = name + d.toFixed(2) + '|' + n; if (NOTE[id]) return NOTE[id]; const f = 440 * Math.pow(2, (n - 69) / 12), P = []; let L = .1;
  const sin = (fr, v, dec, sus, att, vib) => P.push({ w: 0, fr, v, dec, sus, att: att || .004, vib }), tab = (w, fr, v, dec, sus, att, vib) => P.push({ w, fr, v, dec, sus, att: att || .004, vib });
  if (name === 'bell') { sin(f, .7, 1.1); sin(f * 2.76, .16, .5); sin(f * 5.4, .06, .2); }
  else if (name === 'pluck') { tab(wave('saw', f, 2400), f, .55, .3); sin(f, .3, .35); }
  else if (name === 'ep') { sin(f, .75, .7 + d * .8); sin(f * 2, .14, .5); sin(f * 14, .035, .05); sin(f * 1.003, .2, .7 + d * .8); }
  else if (name === 'pad') { const w = wave('saw', f, 1100); for (const q of [.994, 1, 1.007]) tab(w, f * q, .4, 0, 1, .5); }
  else if (name === 'organ') { sin(f, .5, 0, 1, .03); sin(f * 2, .3, 0, 1, .03); sin(f * 3, .16, 0, 1, .03); sin(f * .5, .3, 0, 1, .03); }
  else if (name === 'brass') { const w = wave('saw', f, 2100); tab(w, f, .5, 0, 1, .02); tab(w, f * 1.007, .4, 0, 1, .02); tab(w, f * .5, .35, 0, 1, .02); }
  else if (name === 'sax') { const w = wave('saw', f, 0, [620, 1150, 2300], 1.6); tab(w, f, .5, 0, 1, .05, .009); tab(w, f * 1.003, .2, 0, 1, .07, .009); }
  else if (name === 'flute') { sin(f, .75, 0, 1, .06, .007); sin(f * 2, .14, 0, 1, .08, .007); sin(f * 3, .04, 0, 1, .08); }
  else if (name === 'lead') { const w = wave('saw', f, 2600); tab(w, f, .4, 0, 1, .02, .005); tab(w, f * 1.006, .35, 0, 1, .02, .005); }
  else if (name === 'gtr') { const w = wave('sq', f, 0, [420, 1300, 2600], .9); tab(w, f, .5, 0, 1, .006); tab(w, f * 1.008, .5, 0, 1, .006); }
  else if (name === 'cow') { tab(wave('sq', f, 3200), f, .4, .22); tab(wave('sq', f * 1.48, 3600), f * 1.48, .3, .2); }
  else if (name === 'sbass') { tab(wave('saw', f, 520), f, .9, 0, 1); tab(wave('sq', f, 380), f * .5, .3, 0, 1); }
  else if (name === 'bass') { tab(wave('tri', f, 700), f, .7, .35 + d); sin(f, .6, .4 + d); }
  else if (name === 'hey') { const w = wave('saw', f * 2, 0, [560, 1750, 2500], 5); for (const q of [.99, 1.01, 1.5]) tab(w, f * q, .5, .24); }
  else if (name === 'conga') { sin(f, .9, .22); sin(f * 1.52, .3, .1); }
  else if (name === 'rim') { sin(1750, .8, .035); sin(480, .5, .04); }
  for (const p of P) L = Math.max(L, p.sus ? d + .12 : p.dec); if (name === 'pad') L = d + .6;
  L = { 808: d + .25, kick: .28, clap: .22, snare: .26, hat: .07, ohat: .26, shk: .09, sleigh: .2 }[name] || L;
  const o = new Float32Array(Math.ceil(L * SR)), rel = name === 'pad' ? .5 : .1;
  for (const p of P) { const M = Math.min(o.length, Math.ceil((p.sus ? d + rel : p.dec) * SR)), A = p.att * SR, E = d * SR, k = p.sus ? 1 : Math.pow(.0008, 1 / (p.dec * SR)); let ph = 0, e = p.v; for (let i = 0; i < M; i++) { ph += p.fr / SR * (p.vib ? 1 + p.vib * Math.min(1, i / 9000) * Math.sin(i * .00104) : 1); if (ph >= 1) ph -= ph | 0; e *= k; const a = (i < A ? i / A : 1) * (p.sus && i > E ? Math.max(0, 1 - (i - E) / (rel * SR)) : !p.sus && i > M - 200 ? (M - i) / 200 : 1); let y; if (p.w) { const x = ph * 1024, j = x | 0; y = p.w[j] + (p.w[j + 1] - p.w[j]) * (x - j); } else y = Math.sin(ph * 6.283185307); o[i] += y * e * a; } }
  const T = o.length;
  if (name === '808') { let ph = 0; for (let i = 0; i < T; i++) { const t = i / SR; ph += f * (1 + 2.6 * Math.exp(-t * 55)) / SR; const e = Math.min(1, i / 40) * Math.exp(-t * 1.5) * (t > d ? Math.max(0, 1 - (t - d) / .25) : 1); o[i] = Math.tanh(Math.sin(ph * 6.2832) * 2.1 * e) * .8; } }
  else if (name === 'kick') { let ph = 0; for (let i = 0; i < T; i++) { const t = i / SR; ph += (48 + 130 * Math.exp(-t * 36)) / SR; o[i] = Math.sin(ph * 6.283) * Math.exp(-t * 15) * Math.min(1, i / 40) + NZ[i] * .16 * Math.exp(-t * 400); } }
  else if (name === 'hat' || name === 'ohat' || name === 'shk' || name === 'sleigh') { const q = { hat: 95, ohat: 17, shk: 55, sleigh: 24 }[name]; let p1 = 0, p2 = 0; for (let i = 0; i < T; i++) { const x = NZ[i * 3 + 11], h = x - p1; p1 = x; const u = h - p2; p2 = h; const t = i / SR; o[i] = (u * .32 + (name === 'sleigh' ? Math.sin(i * 1.03) * .3 + Math.sin(i * 1.31) * .3 : 0)) * Math.exp(-t * q) * Math.min(1, i / (name === 'shk' ? 300 : 10)); } }
  else if (name === 'clap') { let lo = 0, hi = 0; for (let i = 0; i < T; i++) { const x = NZ[i + 777]; lo += (x - lo) * .4; hi += (lo - hi) * .14; const t = i / SR, b = t < .03 ? Math.exp(-((t % .01) * 260)) : Math.exp(-(t - .03) * 24); o[i] = (lo - hi) * 2 * b; } }
  else if (name === 'snare') { let lo = 0, ph = 0; for (let i = 0; i < T; i++) { const x = NZ[i + 4001]; lo += (x - lo) * .6; const t = i / SR; ph += (185 + 90 * Math.exp(-t * 60)) / SR; o[i] = lo * .8 * Math.exp(-t * 19) + Math.sin(ph * 6.283) * .5 * Math.exp(-t * 26); } }
  return NOTE[id] = o;
}
function render(name) {
  const { ev, beats, bpm } = score(name), sp = 60 / bpm, N = Math.round(beats * sp * SR), z = new Float32Array(N), wet = new Float32Array(N), W = { sax: .5, ep: .3, bell: .35, flute: .5, lead: .4, pad: .4, pluck: .3, clap: .16, snare: .2, hey: .25, organ: .2, brass: .2, conga: .15, rim: .25 };
  // хвост последних нот ложится на начало, поэтому круг без щелчка
  for (const [i, b, d, n, v] of ev) { const a = note(i, Math.round(d * sp * 50) / 50, n), s = W[i] || 0; let p = ((Math.round(b * sp * SR) % N) + N) % N; for (let j = 0; j < a.length; j++) { const y = a[j] * v; z[p] += y; if (s) wet[p] += y * s; if (++p === N) p = 0; } }
  const w = new Float32Array(N); for (const [D, fb] of [[1187, .78], [1433, .76], [1733, .74], [2011, .72]]) { const q = new Float32Array(D); let p = 0, lp = 0; for (let c = 0; c < 2; c++) for (let i = c ? 0 : Math.max(0, N - SR); i < N; i++) { const y = q[p]; lp += (y - lp) * .5; q[p] = wet[i] + lp * fb; if (++p === D) p = 0; if (c) w[i] += y; } }
  const ec = Math.round(sp * .75 * SR); let e = 0; for (let i = 0; i < N; i++) { z[i] += w[i] * .3 + wet[(i - ec + N) % N] * .35; e += z[i] * z[i]; } const q = .17 / Math.sqrt(e / N || 1); for (let i = 0; i < N; i++) { const s = z[i] * q, a = Math.abs(s); z[i] = a > .5 ? Math.sign(s) * (.5 + .45 * Math.tanh((a - .5) / .45)) : s; }
  for (const q in NOTE) delete NOTE[q]; return z;
}
return { render, score, BPM, SR };
}
const SONGS = {}, WAIT = {}; let WK = null, CORE = null;
try { WK = new Worker(URL.createObjectURL(new Blob(['const M=(' + musicCore + ')();onmessage=e=>{const z=M.render(e.data);postMessage([e.data,z],[z.buffer])}'], { type: 'text/javascript' }))); WK.onmessage = e => { WAIT[e.data[0]](e.data[1]); }; WK.onerror = () => { WK = null; for (const n in WAIT) if (!WAIT[n].ok) WAIT[n](here(n)); }; } catch (e) { WK = null; }
const here = n => (CORE = CORE || musicCore()).render(n);
function song(name) {
  return SONGS[name] || (SONGS[name] = new Promise(ok => { WAIT[name] = z => { WAIT[name].ok = 1; ok(z); }; if (WK) WK.postMessage(name); else setTimeout(() => WAIT[name](here(name)), 30); }).then(z => { const b = AC.createBuffer(1, z.length, 32000); b.getChannelData(0).set(z); return b; }));
}
/* радио в машине */
const RADIO = [['xmas', 'Christmas FM', 'та самая классика'], ['south', 'Мемфис FM', 'в духе Three 6 Mafia'], ['smooth', 'Гладко FM', 'в духе Sade'], ['night', 'Ночь FM', 'в духе Aaliyah'], ['lobby', 'Лобби FM', 'в духе Hotel Lobby'], ['rock', 'Толя FM', 'в духе Linkin Park']];
const PLACE = { crate: 'night', bridge: 'lobby', studio: 'south', smooth: 'smooth', cinema: 'synth', mama: 'xmas' };
const PL = { on: null, busy: false, src: null, gain: null, t0: 0, st: 0 };
function stopSong(f) { if (PL.src) { const s = PL.src, q = PL.gain, t = AC.currentTime; q.gain.cancelScheduledValues(t); q.gain.setValueAtTime(q.gain.value, t); q.gain.linearRampToValueAtTime(0, t + f); try { s.stop(t + f + .05); } catch (e) {} } PL.src = PL.gain = null; PL.on = null; }
function wantSong() { if (scene === home) return home.needle ? null : home.tv ? 'lobby' : 'xmas'; if (scene === party) return 'elka'; if (scene === play) return S && S.sad ? null : PLACE[cur]; return scene === map ? RADIO[PL.st][0] : 'xmas'; }
function music() {
  if (!AC || AC.state !== 'running') return; const w = wantSong(); if (w === PL.on) return; if (!w) { if (PL.on) stopSong(.25); return; } if (PL.busy) return;
  PL.busy = true; song(w).then(b => {
    PL.busy = false; if (wantSong() !== w) return; stopSong(.4); const s = AC.createBufferSource(), q = AC.createGain(), t = AC.currentTime; s.buffer = b; s.loop = true; q.gain.setValueAtTime(0, t); q.gain.linearRampToValueAtTime(scene === play ? .85 : .8, t + .2); s.connect(q); q.connect(mGain); s.start(t); PL.on = w; PL.src = s; PL.gain = q; PL.t0 = t;
    const nx = ['south', 'night', 'smooth', 'lobby', 'elka', 'synth', 'rock'].find(n => !SONGS[n]); if (nx) setTimeout(() => song(nx), 1200);
  }).catch(() => { PL.busy = false; });
}

/* лоурайдер: свой бит и перекличка из VOX, громкость по расстоянию, радио притихает */
const SLAB = { on: false, a: null, tok: 0 };
function voxBuf() { const s = atob(VOX), b = AC.createBuffer(1, s.length, 12000), d = b.getChannelData(0); for (let i = 0; i < s.length; i++) { const y = s.charCodeAt(i) / 127.5 - 1; d[i] = Math.sign(y) * (Math.pow(256, Math.abs(y)) - 1) / 255; } return b; }
function slabOn() { if (!AC || AC.state !== 'running') return; SLAB.on = true; const tok = ++SLAB.tok; song('slab').then(b => { if (!SLAB.on || tok !== SLAB.tok) return; const t = AC.currentTime + .05, lp = AC.createBiquadFilter(), q = AC.createGain(), s = AC.createBufferSource(), v = AC.createBufferSource(), vg = AC.createGain(); lp.type = 'lowpass'; lp.frequency.value = 300; q.gain.value = 0; s.buffer = b; s.loop = true; v.buffer = SLAB.v = SLAB.v || voxBuf(); v.loop = true; vg.gain.value = .6; s.connect(lp); v.connect(vg); vg.connect(lp); lp.connect(q); q.connect(mGain); s.start(t); v.start(t); SLAB.a = { lp, q, s, v, t }; }).catch(() => {}); }
function slabVol(n) { const a = SLAB.a; if (!a) return; const t = AC.currentTime; a.q.gain.setTargetAtTime(n * .82, t, .12); a.lp.frequency.setTargetAtTime(220 + Math.pow(n, 1.6) * 9000, t, .12); if (PL.gain && t > PL.t0 + .5) PL.gain.gain.setTargetAtTime(.8 * (1 - .9 * Math.min(1, n * 1.4)), t, .2); }
function slabOff() { SLAB.on = false; SLAB.tok++; const a = SLAB.a; SLAB.a = null; if (!a) return; const t = AC.currentTime; a.q.gain.cancelScheduledValues(t); a.q.gain.setTargetAtTime(0, t, .12); try { a.s.stop(t + .8); a.v.stop(t + .8); } catch (e) {} if (PL.gain && scene === map) PL.gain.gain.setTargetAtTime(.8, t, .4); }
