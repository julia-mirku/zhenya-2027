'use strict';
/* Миссии. Каждая: init, update(dt), draw(), down/move/up/key */
let S = null; const keys = {};
const steer = (x, dt, v) => clamp(x + ((keys.ArrowRight || keys.KeyD ? 1 : 0) - (keys.ArrowLeft || keys.KeyA ? 1 : 0)) * v * dt, 40, W - 40);
/* после неудачи следующая попытка легче */
const tries = () => save.got[cur] ? 0 : Math.min(3, (save.fail || {})[cur] || 0), ease = () => 1 - tries() * .1, fresh = () => !save.got[cur];
const base = e => Object.assign({ t: 0, score: 0, lives: 3 + tries(), inv: 0, fx: [], shake: 0, end: 0, prog: 0 }, e);
function pop(x, y, s, col) { S.fx.push({ x, y, s, col: col || '#fff', t: 0 }); }
function burst(x, y, cols, n) { for (let i = 0; i < (n || 12); i++) S.fx.push({ p: 1, x, y, vx: rnd(-170, 170), vy: rnd(-240, 40), c: pick(cols), t: 0 }); }
const CF = [PK, TL, YE, OR, '#fff'];
function fxStep(dt) { S.t += dt; S.inv = Math.max(0, S.inv - dt); S.shake = Math.max(0, S.shake - dt); for (const f of S.fx) { f.t += dt; if (f.p) { f.x += f.vx * dt; f.y += f.vy * dt; f.vy += 420 * dt; } } S.fx = S.fx.filter(f => f.t < .9); if (S.end) { S.end += dt; if (S.end > .5) finish(); return true; } return false; }
function fxDraw() { for (const f of S.fx) { g.globalAlpha = clamp(1.6 - f.t * 1.8, 0, 1); f.p ? circ(f.x, f.y, 3.4, f.c) : txt(f.s, clamp(f.x, 60, W - 60), f.y - f.t * 45, 20, f.col, { s: INK, lw: 6 }); } g.globalAlpha = 1; }
function hurt(x, y, w) { if (S.inv || S.end || S.clear) return false; S.lives--; S.inv = 1.3; S.shake = .3; snd('bad'); if (navigator.vibrate) navigator.vibrate(60); pop(x, y, w || 'Ой!', '#ffb3cf'); if (S.lives <= 0) S.end = .01; return true; }
const blink = () => S.inv && !S.end && (S.t * 12 | 0) % 2;
function label(t, x, y, bg, col) { g.font = '800 15px Man'; const w = g.measureText(t).width + 24; x = clamp(x, w / 2 + 6, W - w / 2 - 6); box(x - w / 2, y - 16, w, 32, 9, bg || CR, INK, 2.5); txt(t, x, y + .5, 15, col || INK); }
const snowTop = (x, y, w) => { g.beginPath(); g.moveTo(x, y + 3); for (let i = 0; i <= w; i += 12) g.quadraticCurveTo(x + i + 3, y - 6 - (i * 7 % 5), Math.min(x + w, x + i + 12), y - 1); g.lineTo(x + w, y + 3); g.closePath(); g.fillStyle = '#fff'; g.fill(); };

const GAMES = {
  /* ---------- 0. К маме на шестой ---------- */
  mama: {
    name: 'К маме на шестой', aim: 'Поднимись и попробуй всё', how: 'Лифт не работает. Нажимай на экран, и Женя поднимается. А за столом бери то, что советует мама',
    init() { S = base({ lives: 0, p: 0, tp: 0, st: 0, u: 0, n: 0, need: 9, want: null, ord: [], fly: [], say: 'Со второго на шестой. Поехали', sayT: 2.6, bad: 0, wt: 0, taps: 0 }); },
    D: ['olivier', 'kotleta', 'shuba', 'pirog', 'banka', 'mand'], ASK: { olivier: 'Оливье бери!', kotleta: 'Котлету, пока горячая!', shuba: 'А шубу кто будет?', pirog: 'Пирог с капустой!', banka: 'Огурчик, сама солила!', mand: 'Мандаринку!' }, OBJ: { olivier: 'оливье', kotleta: 'котлету', shuba: 'шубу', pirog: 'пирог', banka: 'огурчик', mand: 'мандаринку' },
    spot(i) { return [75 + i % 3 * 125, H * .665 + (i / 3 | 0) * Math.min(118, H * .155)]; },
    ask() { if (!S.ord.length) { S.ord = this.D.slice().sort(() => Math.random() - .5); if (S.ord[0] === S.want) S.ord.reverse(); } S.want = S.ord.shift(); S.wt = 0; },
    update(dt) {
      if (fxStep(dt)) return; S.sayT -= dt; if (S.win) return;
      if (!S.st) { const o = Math.floor(S.p); S.p = Math.min(4, S.p + Math.min(S.tp - S.p, dt * 1.15)); S.go_ = S.tp - S.p > .012; if (Math.floor(S.p) > o) { snd('good'); S.say = ['', 'Третий. Тут сверлят даже 31-го', 'Четвёртый. Кот главный по подъезду', 'Пятый. Уже пахнет котлетами', 'Мама: «Женя! Разувайся и за стол!»'][Math.floor(S.p)]; S.sayT = 2.4; } S.prog = S.p / 4 * .35; if (S.p >= 4 && (S.u += dt) > 1.5) { S.st = 1; S.u = 0; S.say = ''; S.sayT = 0; snd('bell'); this.ask(); } return; }
      S.u += dt; S.wt += dt; S.bad -= dt; for (const f of S.fly) { f.t += dt * 2.2; if (f.t >= 1 && !f.d) { f.d = 1; S.eat = 1; S.n++; const p = 20 + Math.max(0, Math.round(30 - f.w * 10)); S.score += p; S.prog = .35 + .65 * Math.min(1, S.n / S.need); snd('good'); pop(292, H * .3, pick(['Вкусно!', 'Ммм!', 'Как в детстве!', 'Ещё!']) + ' +' + p, YE); if (S.n >= S.need) { S.want = null; S.say = 'Мама: «Ну вот. И с собой заверну»'; S.sayT = 5; S.full = .01; } else this.ask(); } } S.fly = S.fly.filter(f => !f.d); S.eat = Math.max(0, (S.eat || 0) - dt); if (S.full && (S.full += dt) > 1.6) { if (fresh()) S.win = 1; else if (!S.end) S.end = .01; }
    },
    at(p) { const f = p % 1, n = Math.floor(p), k = f < .5 ? clamp((f - .06) / .38, 0, 1) : clamp((f - .56) / .38, 0, 1); return f < .5 ? [lerp(62, 338, clamp((f - .0) / .5, 0, 1)), n + k * .5] : [lerp(338, 62, clamp((f - .5) / .5, 0, 1)), n + .5 + k * .5]; },
    draw() { S.st ? this.kitchen() : this.stairs(); },
    stairs() {
      const F = 196, me = this.at(S.p), oy = H * .66 + me[1] * F, Y = n => oy - n * F; g.fillStyle = vgrad(0, H, '#efd9b8', '#d9b08c'); g.fillRect(0, 0, W, H); for (let n = -1; n < 5; n++) for (const [a, b, u, v] of [[110, 290, Y(n), Y(n + .5)], [290, 110, Y(n + .5), Y(n + 1)]]) { if (n === 4) break; const e = a < b ? 0 : W; poly([a, u - 66, b, v - 66, b, v, a, u], '#8fbcae'); poly([e, u - 66, a, u - 66, a, u, e, u], '#8fbcae'); line([e, u - 66, a, u - 66, b, v - 66], '#5f8f84', 2.5); }
      for (let n = -1; n < 5; n++) { const y = Y(n), y2 = Y(n + .5); // площадка с дверью, окно на пролёте
        if (n > 4 || y < -260 || y2 > H + 260) continue; box(296, y2 - 146, 82, 76, 3, vgrad(y2 - 146, y2 - 70, '#1b1460', '#7a4fa8'), '#fff', 6); for (let i = 0; i < 9; i++) circ(302 + (i * 31 + S.t * 8) % 70, y2 - 142 + (i * 23 + S.t * 26) % 68, 1.7, '#fff'); line([337, y2 - 146, 337, y2 - 70], '#fff', 4); snowTop(298, y2 - 70, 78); garland(292, y2 - 150, 382, y2 - 150, 9, 7, S.t + n);
        const fl = n + 2; if (n >= 0) { const c = ['#8a5a3c', '#5a6a8a', '#7a4a5a', '#4a7a6a', '#a5513a'][n]; if (n === 4) { box(12, y - 112, 66, 112, 3, '#ffe9a8', INK, 2.4); glow(45, y - 60, 90, WARM, .7); mama(45, y - 14, 1.25, S.t, true); poly([78, y - 112, 96, y - 104, 96, y + 4, 78, y], c, INK, 2.2); } else { box(12, y - 112, 66, 112, 3, c, INK, 2.4); box(20, y - 103, 50, 42, 2, null, '#00000033', 2); box(20, y - 52, 50, 42, 2, null, '#00000033', 2); circ(70, y - 54, 3, YE, INK, 1.2); circ(45, y - 80, 11, null, '#2a8a5a', 6); for (let i = 0; i < 6; i++) circ(45 + Math.cos(i * 1.05) * 11, y - 80 + Math.sin(i * 1.05) * 11, 2.2, i % 2 ? PK : YE); }
          box(84, y - 134, 26, 24, 5, '#1b1036', YE, 2); txt(String(fl), 97, y - 121, 16, '#fff'); if (n === 1) { const z = S.t * 9 | 0; txt('Вжжж', 58 + z % 2 * 2, y - 124, 13, '#7a3a2a'); } if (n === 2) { at(84, y - 1, .95, () => { ell(0, -8, 13, 9, '#4a4658', INK, 1.8); circ(11, -20, 8, '#4a4658', INK, 1.8); poly([5, -25, 6, -33, 11, -27], '#4a4658', INK, 1.3); poly([12, -27, 17, -33, 18, -24], '#4a4658', INK, 1.3); circ(9, -21, 1.6, YE); circ(14, -21, 1.6, YE); g.beginPath(); g.moveTo(-12, -6); g.quadraticCurveTo(-26, -10, -22, -24 + Math.sin(S.t * 3) * 4); g.strokeStyle = INK; g.lineWidth = 5; g.stroke(); }); } if (n === 3) for (let i = 0; i < 3; i++) { const u = (S.t * .5 + i / 3) % 1; g.globalAlpha = 1 - u; g.beginPath(); g.moveTo(30 + i * 16, y - 112 - u * 24); g.quadraticCurveTo(36 + i * 16, y - 120 - u * 24, 30 + i * 16, y - 128 - u * 24); g.strokeStyle = '#fff'; g.lineWidth = 3; g.stroke(); } g.globalAlpha = 1; if (n === 0) { box(116, y - 112, 62, 112, 3, '#b9b3cc', INK, 2.4); line([147, y - 110, 147, y - 2], INK, 2);  } }
        for (const [a, b, u, v] of [[110, 290, y, y2], [290, 110, y2, Y(n + 1)]]) { if (n === 4) break; const N = 9; g.beginPath(); g.moveTo(a, u); for (let i = 0; i < N; i++) { const x1 = lerp(a, b, i / N), x2 = lerp(a, b, (i + 1) / N), h = lerp(u, v, (i + 1) / N); g.lineTo(x1, h); g.lineTo(x2, h); } g.lineTo(b, v + 20); g.lineTo(a, u + 20); g.closePath(); g.fillStyle = a < b ? '#c9bfe0' : '#b3a6d2'; g.fill(); g.strokeStyle = INK; g.lineWidth = 2; g.stroke(); line([a, u - 44, b, v - 44], INK, 6); line([a, u - 44, b, v - 44], '#c9694f', 3); for (let i = 0; i <= 6; i++) { const x = lerp(a, b, i / 6), h = lerp(u, v, i / 6); line([x, h - 43, x, h - 4], '#5a4a7a', 2); } }
        box(-6, y, 118, 20, 2, '#d8cfea', INK, 2); if (n < 4) box(288, y2, 120, 20, 2, '#d8cfea', INK, 2); }
      if (S.p < .9) { const y = Y(0) - 120; box(114, y, 104, 40, 4, '#fff', INK, 2); txt('Лифт устал', 166, y + 13, 14, INK); txt('С Новым годом!', 166, y + 29, 12, '#c02a5a'); }
      const f = S.p % 1; zh(me[0], Y(me[1]) + 5, 1.32, { t: S.t, pose: S.go_ ? 'walk' : S.p >= 4 ? 'cheer' : 'stand', flip: f >= .5 || S.p >= 4, home: 1, eyes: 1, happy: 1 });
      vignette(); if (S.sayT > 0 && S.say) label(S.say, W / 2, 128); if (S.p < 4) label(S.taps < 3 ? 'Нажимай, чтобы подниматься' : (Math.floor(S.p) + 2) + ' этаж', W / 2, H - 60, YE); if (S.taps < 3) finger(W / 2, H - 150, S.t);
    },
    kitchen() {
      const ty = H * .54; g.fillStyle = vgrad(0, ty, '#f7e3b0', '#efc793'); g.fillRect(0, 0, W, H); for (let r = 0; r < ty / 34; r++) for (let i = 0; i < 9; i++) star(22 + i * 46 + r % 2 * 23, 20 + r * 34, 4, 1, '#e8b07a66');
      box(26, H * .15, 96, 104, 4, vgrad(H * .15, H * .15 + 104, '#1b1460', '#8a4fa8'), '#fff', 7); for (let i = 0; i < 14; i++) circ(32 + (i * 37 + S.t * 9) % 84, H * .15 + 5 + (i * 29 + S.t * 24) % 94, 1.8, '#fff'); line([74, H * .15, 74, H * .15 + 104], '#fff', 4); snowTop(30, H * .15 + 102, 90); poly([16, H * .15 - 8, 40, H * .15 - 8, 28, H * .15 + 60, 16, H * .15 + 112], '#d9694f', INK, 1.8); poly([132, H * .15 - 8, 108, H * .15 - 8, 120, H * .15 + 60, 132, H * .15 + 112], '#d9694f', INK, 1.8); fancyTree(366, ty + 4, .92, S.t); garland(-6, 104, W + 6, 104, 14, 15, S.t);
      box(168, H * .2, 58, 58, 29, '#fff', INK, 2.6); circ(197, H * .2 + 29, 2.6, INK); line([197, H * .2 + 29, 197, H * .2 + 10], INK, 2.6); line([197, H * .2 + 29, 197 + Math.sin(S.t) * 15, H * .2 + 29 - Math.cos(S.t) * 15], PK, 1.6);
      mama(108, ty - 6, 2.05, S.t, S.full > 0 || S.bad > 0); zh(282, ty + 62, 2.05, { t: S.t * (S.eat ? 2 : 1), pose: S.full ? 'cheer' : 'stand', home: 1, eyes: 1, happy: 1, shadow: false });
      box(-8, ty, W + 16, H, 0, '#fff6ea', INK, 3); for (let i = 0; i < 14; i++) for (let r = 0; r < 12; r++) if ((i + r) % 2) { g.fillStyle = '#e8606a22'; g.fillRect(i * 30, ty + 4 + r * 30, 30, 30); } for (let i = 0; i < 14; i++) { g.beginPath(); g.arc(14 + i * 30, ty + 2, 14, 0, Math.PI); g.fillStyle = i % 2 ? '#fff' : '#e8606a'; g.fill(); g.strokeStyle = INK; g.lineWidth = 1.4; g.stroke(); }
      this.D.forEach((k, i) => { const [x, y] = this.spot(i), on = k === S.want; if (on && S.wt > 3.2) glow(x, y, 74, GOLD, .7 + .3 * Math.sin(S.t * 8)); const z = on ? 1.32 + Math.sin(S.t * 6) * .03 : 1.25; ell(x, y + 13, 47, 21, '#5a2a3a33'); ell(x, y + 9, 45, 20, '#fff', INK, 2.2); ell(x, y + 8, 36, 14.500, '#eef2ff'); at(x, y, z, FOOD[k === 'kotleta' ? 'patty' : k]); });
      for (const f of S.fly) { const u = clamp(f.t, 0, 1); at(lerp(f.x, 282, u), lerp(f.y, ty - 38, u) - Math.sin(u * Math.PI) * 60, 1.1 - u * .5, FOOD[f.k === 'kotleta' ? 'patty' : f.k], u * 2); }
      const s = S.bad > 0 ? 'Сначала ' + this.OBJ[S.want] + '!' : S.want ? this.ASK[S.want] : S.full ? 'Ну вот. И с собой заверну!' : ''; if (s) label(s, 118, ty - 142, S.bad > 0 ? '#ffd0de' : CR); label(S.full ? 'Наелся' : S.n + ' из ' + S.need, W - 62, 128, YE); if (S.n < 1 && S.want && S.u > 1) { const [x, y] = this.spot(this.D.indexOf(S.want)); finger(x + 10, y + 8, S.t); }
    },
    down(x, y) { if (S.end || S.win || S.full) return; if (!S.st) { if (S.p >= 4) return; S.taps++; S.tp = Math.min(4, S.tp + .17); if (S.tp > S.p + .5) S.tp = S.p + .5; snd('step'); return; } if (S.fly.length || !S.want) return; let b = -1; this.D.forEach((k, i) => { const p = this.spot(i); if (Math.hypot(p[0] - x, (p[1] - y) * 1.15) < 62 && (b < 0 || Math.hypot(p[0] - x, p[1] - y) < Math.hypot(this.spot(b)[0] - x, this.spot(b)[1] - y))) b = i; }); if (b < 0) return; if (this.D[b] === S.want) { const p = this.spot(b); S.fly.push({ k: S.want, x: p[0], y: p[1], t: 0, w: S.wt }); snd('click'); S.bad = 0; } else { S.bad = 1.4; snd('p0'); } },
    key(c) { if (!S.st) this.down(0, 0); }
  },

  /* ---------- 1. Винил: найти обложку ---------- */
  crate: {
    name: 'Раскопки', aim: 'Найди 9 пластинок', how: 'Сверху обложка. Найди такую же в ящике, пока не кончилась песня',
    init() { S = base({ n: 0, max: 9 }); this.deal(); },
    deal() {
      const lv = S.n, same = lv < 3 ? 0 : lv < 6 ? 2 : 4, want = Math.random() * CN * 4 | 0, m = want / 4 | 0, ids = new Set([want]); // похожие: тот же рисунок в других цветах
      const near = [0, 1, 2, 3].map(c => m * 4 + c).filter(c => c !== want).sort(() => Math.random() - .5); near.slice(0, Math.min(3, same)).forEach(c => ids.add(c)); while (ids.size < 12) { const q = Math.random() * CN * 4 | 0; if ((q / 4 | 0) !== m) ids.add(q); }
      S.want = want; S.cells = [...ids].sort(() => Math.random() - .5).map(id => ({ id, x: 0 })); S.lim = S.left = (9.5 - lv * .45) / ease(); S.in = 0; S.ok = 0;
    },
    geo(i) { const z = 92, gx = 9, x0 = (W - z * 3 - gx * 2) / 2, y0 = Math.max(272, H - 4 * (z + 10) - 34); return [x0 + i % 3 * (z + gx), y0 + (i / 3 | 0) * (z + 10), z]; },
    update(dt) { if (fxStep(dt)) return; S.in += dt; if (S.ok) { S.ok += dt; if (S.ok > .75) { S.n++; S.prog = S.n / S.max; if (S.n >= S.max) { if (fresh()) S.win = 1; else { S.max += 9; this.deal(); } } if (!S.win) this.deal(); else S.ok = 0; } return; } if (S.win) return; S.left -= dt; if (S.left <= 0) { hurt(W / 2, H * .4, 'Не успел'); if (!S.end) this.deal(); } },
    draw() {
      g.fillStyle = vgrad(0, H, '#6b2a5c', '#3a1c54'); g.fillRect(0, 0, W, H); for (let i = 0; i < 9; i++) line([i * 50, 0, i * 50, H], '#ffffff08', 2); glow(W / 2, 150, 260, WARM, .45); garland(-6, 62, W + 6, 62, 16, 17, S.t); snowTop(0, 240, 0);
      vinyl(W / 2 + 58, 170, 58, S.t * 1.6, null, TL); cover(S.want, W / 2 - 78, 112, 116); rr(W / 2 - 78, 112, 116, 116, 6); g.strokeStyle = '#fff'; g.lineWidth = 4; g.stroke();
      const p = clamp(S.left / S.lim, 0, 1); box(70, 242, 260, 13, 6, '#1b1036', '#ffffff66', 1.5); if (p > .03) box(72, 244, 256 * p, 9, 4, p > .35 ? TL : PK);
      const y0 = this.geo(0)[1]; box(16, y0 - 14, W - 32, H, 10, vgrad(y0, H, '#a5613f', '#6b3a3c'), INK, 3); for (let i = 1; i < 5; i++) line([18, y0 + i * 92, W - 18, y0 + i * 92], '#0a041a33', 3);
      S.cells.forEach((c, i) => { const [x, y, z] = this.geo(i), u = clamp((S.in - i * .025) * 6, 0, 1), sh = c.bad && S.t - c.bad < .35 ? Math.sin(S.t * 60) * 5 : 0, up = S.ok && c.id === S.want ? 1 + Math.sin(Math.min(1, S.ok * 2) * Math.PI) * .13 : 1; g.globalAlpha = S.ok && c.id !== S.want ? .3 : 1; at(x + z / 2 + sh, y + z / 2 + (1 - u) * 60, up, () => { box(-z / 2 + 3, -z / 2 + 5, z, z, 5, '#0a041a55'); cover(c.id, -z / 2, -z / 2, z); rr(-z / 2, -z / 2, z, z, 5); g.strokeStyle = S.ok && c.id === S.want ? YE : INK; g.lineWidth = S.ok && c.id === S.want ? 5 : 2.4; g.stroke(); }); g.globalAlpha = 1; });
      if (fresh() && !S.n && S.in > 1.2 && !S.ok) { const i = S.cells.findIndex(c => c.id === S.want), [x, y, z] = this.geo(i); finger(x + z * .6, y + z * .55, S.t); }
      txt(Math.min(S.max, S.n) + ' из ' + S.max, 48, 128, 17, CR);
    },
    down(x, y) { if (S.ok || S.end || S.win || S.in < .35) return; for (let i = 0; i < 12; i++) { const [a, b, z] = this.geo(i); if (x > a - 4 && x < a + z + 4 && y > b - 5 && y < b + z + 5) { const c = S.cells[i]; if (c.id === S.want) { S.ok = .01; const n = 50 + (S.left / S.lim * 100 | 0); S.score += n; snd('good'); pop(a + z / 2, b, '+' + n, YE); burst(a + z / 2, b + z / 2, CF, 16); } else { c.bad = S.t; hurt(a + z / 2, b, 'Не та'); } return; } } }
  },

  /* ---------- 2. Такси через Ворошиловский ---------- */
  bridge: {
    name: 'Такси до Левого берега', aim: 'Проедь весь мост', how: 'Веди пальцем: таксист едет, куда покажешь. Объезжай пробку и лови мандарины',
    init() { S = base({ x: 200, tx: 200, d: 0, ob: [], nx: 500, mv: 0, len: 7600, say: 'Опаздываем? Держись!', sayT: 2.5 }); },
    lanes: [98, 166, 234, 302],
    update(dt) {
      if (fxStep(dt)) return; const v = Math.min(420, 235 + S.t * 4.2) * ease(); S.v = v; S.d += v * dt; S.prog = S.d / S.len; if (S.prog >= 1 && fresh()) S.win = 1; S.score += v * dt / 40; S.sayT -= dt;
      S.tx = clamp(steer(S.tx, dt, 380), 78, 322); S.x += (S.tx - S.x) * Math.min(1, dt * 10);
      if ((S.nx -= v * dt) < 0) { const L = [0, 1, 2, 3].sort(() => Math.random() - .5), n = S.t < 7 ? 1 : Math.random() < .55 ? 2 : 1; for (let i = 0; i < n; i++) { const k = pick(['car', 'car', 'car', 'drift', S.t > 9 ? 'plow' : 'car']); S.ob.push({ k, l: L[i], x: this.lanes[L[i]], y: -90 - i * rnd(0, 60), v: k === 'drift' ? 0 : k === 'plow' ? 60 : rnd(70, 120), c: pick(['#8a6bff', '#2fb5c8', '#ff7a5a', '#f2f0ff', '#4bbf7a']) }); } const f = L[3]; for (let i = 0; i < 3; i++) S.ob.push({ k: i === 1 && Math.random() < .3 ? 'gift' : 'man', x: this.lanes[f], y: -70 - i * 48, v: 0 }); S.nx = v * rnd(.95, 1.3) * (n > 1 ? 1.12 : 1); }
      const by = H * .74; for (const o of S.ob) { o.y += (v - o.v) * dt; const dx = Math.abs(o.x - S.x), dy = Math.abs(o.y - by); if (o.off) continue; if (o.k === 'man' || o.k === 'gift') { if (dx < 38 && dy < 50) { o.off = 1; const n = o.k === 'gift' ? 50 : 10; S.score += n; snd('good'); pop(o.x, by - 60, '+' + n, YE); } } else { const w = o.k === 'plow' ? 52 : o.k === 'drift' ? 42 : 40, h = o.k === 'plow' ? 84 : o.k === 'drift' ? 44 : 72; if (dx < w && dy < h) { if (hurt(S.x, by - 60, { drift: 'Сугроб!', plow: 'Снегоуборщик!' }[o.k] || 'Бибип!')) o.off = o.k === 'drift' ? 1 : 0; } else if (!o.near && o.y > by + h && dx < w + 26 && !S.inv) { o.near = 1; S.score += 20; pop(S.x, by - 60, 'Впритирку! +20', TL); } } }
      for (const a of S.ob) if (a.v) for (const b of S.ob) if (a !== b && b.v !== undefined && a.x === b.x && a.y > b.y && a.y - b.y < 130 && b.k !== 'man' && b.k !== 'gift' && a.k !== 'man' && a.v !== b.v) a.v = b.v = Math.min(a.v, b.v); S.ob = S.ob.filter(o => o.y < H + 120 && !(o.off && o.k !== 'car'));
      if (S.sayT < -5) { S.say = pick(['Брат, я тут каждую кочку знаю', 'Музыку погромче?', 'С наступающим, кстати!', 'На Левбердон успеем, отвечаю', 'Снег в Ростове! Ты видел?']); S.sayT = 2.4; }
    },
    tcar(x, y, c, o) { at(x, y, 1, () => { box(-24 + 5, -42 + 6, 48, 86, 12, '#0a041a55'); for (const q of [[-25, -28], [19, -28], [-25, 16], [19, 16]]) box(q[0], q[1], 6, 17, 2, '#150d2b'); box(-22, -43, 44, 86, 12, c, INK, 2.6); box(-17, -20, 34, 17, 5, '#7fe3f2', INK, 2); box(-17, 23, 34, 10, 4, '#7fe3f2', INK, 2); box(-17, 1, 34, 20, 4, c, '#00000033', 2); if (!o) box(-14, 3, 28, 15, 5, '#fff'); for (const q of [-15, 15]) { circ(q, -40, 3.4, '#fff6c8', INK, 1.2); box(q - 4, 38, 8, 5, 1.5, '#ff3b52', INK, 1.2); } if (o) { for (let i = 0; i < 9; i++) for (const q of [-21, 17]) { g.fillStyle = i % 2 ? INK : CR; g.fillRect(q, -12 + i * 4.6, 4, 4.6); } box(-13, 5, 26, 11, 3, '#fff', INK, 2); txt('ТАКСИ', 0, 11, 7.4, INK); } }, o && o.r || 0); },
    draw() {
      const by = H * .74, off = S.d % 80; g.fillStyle = vgrad(0, H, '#1b2a6b', '#2b4fa0'); g.fillRect(0, 0, W, H); for (let i = 0; i < 34; i++) { const y = ((i * 57 + S.d * .55) % (H + 60)) - 30, x = i % 2 ? (i * 23) % 40 + 4 : W - 4 - (i * 31) % 40; if (i % 4 === 0) poly([x - 16, y, x - 5, y - 11, x + 13, y - 6, x + 15, y + 7, x - 7, y + 10], '#e6efff', '#8fb0ea', 1.5); else line([x - 8, y, x, y - 3, x + 8, y], '#ffffff55', 2.4); }
      box(46, -10, W - 92, H + 20, 0, '#fff', INK, 3); g.fillStyle = '#5a4f8f'; g.fillRect(62, 0, W - 124, H); g.fillStyle = '#6a5fa2'; for (const l of this.lanes) g.fillRect(l - 15, 0, 7, H), g.fillRect(l + 8, 0, 7, H);
      for (let l = 0; l < 3; l++) for (let y = -80 + off; y < H + 80; y += 80) { g.fillStyle = '#ffffffcc'; g.fillRect(this.lanes[l] + 32, y, 4, 34); } for (let i = 0; i < 14; i++) { const y = ((i * 83 + S.d) % (H + 80)) - 40, q = i % 2; ell(q ? 66 + i % 3 * 3 : W - 66 - i % 3 * 3, y, 15, 26, '#fff'); }
      for (let y = -160 + S.d % 160; y < H + 160; y += 160) for (const q of [-1, 1]) { const X = W / 2 + q * 163; box(X - 5, y - 5, 10, 10, 3, '#8a6bd0', INK, 2); line([X, y, X - q * 26, y - 6], INK, 5); line([X, y, X - q * 26, y - 6], '#c9b6ff', 2.4); glow(X - q * 30, y - 6, 62, WARM, .55); circ(X - q * 28, y - 6, 5, '#fff1b8', INK, 1.5); star(X, y - 74, 9, 1, [PK, TL, YE][(Math.floor((S.d - y) / 160) % 3 + 3) % 3]); line([X, y, X, y - 160], '#2b2250', 1.6); for (let i = 1; i < 8; i++) circ(X, y - i * 20, 2.6, [YE, PK, TL][(i + (S.t * 3 | 0)) % 3]); }
      for (const o of S.ob) if (!o.off || o.k === 'car') { if (o.k === 'man') mandarin(o.x, o.y, 1.1, S.t); else if (o.k === 'gift') gift(o.x, o.y, 1.1); else if (o.k === 'drift') { ell(o.x + 3, o.y + 6, 32, 24, '#0a041a44'); ell(o.x, o.y, 31, 23, '#fff', INK, 2.4); ell(o.x - 8, o.y - 7, 14, 8, '#fff'); ell(o.x + 7, o.y + 6, 16, 9, '#cfd8ff'); line([o.x + 6, o.y - 14, o.x + 14, o.y - 34], '#7a4a2c', 3); } else if (o.k === 'plow') { this.tcar(o.x, o.y, '#ff8a2a'); poly([o.x - 32, o.y - 46, o.x + 32, o.y - 54, o.x + 32, o.y - 42, o.x - 32, o.y - 34], '#e6e6f5', INK, 2.4); glow(o.x, o.y + 8, 50, (S.t * 5 | 0) % 2 ? WARM : GOLD, .9); circ(o.x, o.y + 8, 5, OR, INK, 2); } else this.tcar(o.x, o.y, o.c); }
      if (!blink()) { for (const q of [-13, 13]) { g.save(); g.globalCompositeOperation = 'lighter'; g.globalAlpha = .16; poly([S.x + q, by - 44, S.x + q * 3.4 - 22, by - 210, S.x + q * 3.4 + 22, by - 210], '#ffe9a0'); g.restore(); } this.tcar(S.x, by, YE, { r: clamp((S.tx - S.x) * .006, -.25, .25) }); for (let i = 0; i < 6; i++) { const u = (S.t * 3 + i / 6) % 1; g.globalAlpha = (1 - u) * .7; circ(S.x + (i % 2 ? 15 : -15), by + 46 + u * 46, 3 + u * 6, '#fff'); } g.globalAlpha = 1; }
      snowfall(S.t * 1.6, 90); if (S.sayT > 0) label(S.say, S.x, by - 96); if (S.mv < 60 && S.t < 7 && S.sayT < 0) { finger(W / 2 + Math.sin(S.t * 3) * 70, H - 110, 0); label('Веди пальцем', W / 2, H - 34, YE); }
    },
    down(x) { this.move(x, 0, 1); }, move(x, y, d) { if (d) { S.mv += Math.abs(x - S.tx); S.tx = clamp(x, 78, 322); } }
  },

  /* ---------- 3. Студия: бит ---------- */
  studio: {
    name: 'Качает Юг', aim: 'Попади в бит 40 раз', how: 'Жми на пэд, когда нота долетела до линии',
    init() { S = base({ hit: 0, notes: [], last: 0, combo: 0, best: 0, pad: [0, 0, 0, 0], en: 1, b0: null, need: 40 }); S.lives = 0; },
    clock() { if (AC && AC.state === 'running' && PL.on === 'south') return (AC.currentTime - PL.t0 - (AC.outputLatency || 0) * .6) * 144 / 60; return S.t > 5 && (!AC || AC.state !== 'running') ? S.t * 2.4 : null; },
    lx: i => 62 + i * 92, ly: () => H - 178,
    update(dt) {
      if (fxStep(dt)) return; for (let i = 0; i < 4; i++) S.pad[i] = Math.max(0, S.pad[i] - dt * 5); const b = this.clock(); if (b === null) return; if (S.b0 === null) { S.b0 = Math.ceil(b / 8) * 8 + 4; if (S.b0 - b < 5) S.b0 += 4; S.last = S.b0; } S.b = b;
      while (S.last < b + 8) { const q = Math.round(S.last - S.b0), bar = q / 8 | 0; if (q % 8 === 0) { const P = bar < 2 ? [[0, 0], [2, 1], [4, 0], [6, 1]] : bar < 5 ? [[0, 0], [2, 1], [3, 2], [4, 0], [5.5, 3], [6, 1]] : pick([[[0, 0], [1.5, 0], [2, 1], [3, 2], [4, 0], [5, 3], [6, 1], [7, 2]], [[0, 0], [2, 1], [2.5, 3], [3, 2], [4, 0], [5.5, 0], [6, 1], [7, 3]], [[0, 0], [1, 2], [2, 1], [3.5, 3], [4, 0], [5, 2], [6, 1], [7, 2], [7.5, 3]]]); for (const [t, l] of P) S.notes.push({ b: S.last + t, l }); } S.last++; }
      for (const n of S.notes) if (!n.s && n.b < b - .42) { n.s = 2; if (!S.win) { S.combo = 0; S.en = Math.max(0, S.en - .085 * ease()); S.miss = S.t; } } S.notes = S.notes.filter(n => n.b > b - 1.2 && n.s !== 1); if (S.en <= 0 && !S.win) { S.end = .01; snd('bad'); }
    },
    draw() { // сцена в парке Горького
      const b = S.b || 0, bt = S.b0 === null ? 0 : Math.pow(1 - (b % 2) / 2, 3); g.fillStyle = vgrad(0, H, '#2a1150', '#5b1d63', '#1b0d38'); g.fillRect(0, 0, W, H); garland(-6, 64, W + 6, 64, 20, 17, S.t);
      for (const q of [-1, 1]) { const X = W / 2 + q * 132; box(X - 52, 104, 104, 158, 8, '#1b1036', INK, 3); for (const [Y, r] of [[146, 24], [212, 36]]) { circ(X, Y, r + bt * 3, '#3a2a6a', INK, 3); circ(X, Y, (r + bt * 5) * .68, '#57409a'); circ(X, Y, (r + bt * 6) * .3, PK, INK, 2); } snowTop(X - 52, 104, 104); }
      glow(W / 2, 200, 120 + bt * 40, PINK, .5); elka(W / 2, 266, 1.18, bt > .4 ? S.t * 3 : S.t); zh(W / 2, 268, 1.3, { t: S.t, pose: bt > .3 || S.win ? 'cheer' : 'hold', phones: 1, happy: 1, coat: 1, scarf: 1 });
      const ly = this.ly(), top = 276, sp = 84; for (let i = 0; i < 4; i++) { const x = this.lx(i); g.fillStyle = `rgba(255,255,255,${.05 + S.pad[i] * .16})`; g.fillRect(x - 40, top, 80, ly - top); line([x, top, x, ly], '#ffffff1c', 2); } g.fillStyle = '#ffffffcc'; g.fillRect(20, ly - 2, W - 40, 4);
      g.save(); g.beginPath(); g.rect(0, top, W, H); g.clip(); for (const n of S.notes) { if (n.s === 1) continue; const y = ly - (n.b - b) * sp; if (y < top - 30) continue; g.globalAlpha = n.s ? .25 : 1; const x = this.lx(n.l); if (!n.s) glow(x, y, 34, [PINK, CYAN, GOLD, WARM][n.l], .5); vinyl(x, y, 23, b, null, TRC[n.l]); g.globalAlpha = 1; } g.restore();
      const NM = ['БАС', 'КЛАП', 'ХЭТ', 'ЭЙ!']; for (let i = 0; i < 4; i++) { const x = this.lx(i), p = S.pad[i]; if (p > 0) glow(x, ly + 62, 90, [PINK, CYAN, GOLD, WARM][i], p); box(x - 41, ly + 22 + p * 5, 82, 84, 14, INK); box(x - 41, ly + 18 + p * 7, 82, 80, 14, TRC[i], INK, 3); txt(NM[i], x, ly + 59 + p * 7, 16, INK); }
      box(20, H - 52, W - 40, 16, 8, '#1b1036', '#ffffff55', 1.5); if (S.en > .03) box(22, H - 50, (W - 44) * S.en, 12, 6, S.en > .35 ? TL : PK); txt('Бас', W / 2, H - 24, 13, '#ffffffcc'); snowfall(S.t, 60);
      if (S.combo > 3) txt('Комбо ' + S.combo, W / 2, 300, 18, YE, { s: INK, lw: 5 }); if (S.b0 === null) label('Настраиваем бас…', W / 2, ly - 90); else if (b < S.b0) label(fresh() ? 'Жми, когда пластинка на линии' : 'Поехали', W / 2, ly - 120, YE);
    },
    down(x, y) { if (y < this.ly() - 80) return; this.tap(clamp((x - 16) / 92 | 0, 0, 3)); },
    tap(l) { if (S.end || S.win) return; S.pad[l] = 1; if (S.b0 === null) return; let n = null, d = .5; for (const q of S.notes) if (!q.s && q.l === l && Math.abs(q.b - S.b) < d) { n = q; d = Math.abs(q.b - S.b); } const x = this.lx(l), y = this.ly(); if (n) { n.s = 1; S.hit++; S.combo++; S.best = Math.max(S.best, S.combo); S.en = Math.min(1, S.en + .05); const ok = d < .2, p = (ok ? 20 : 10) + Math.min(20, S.combo); S.score += p; S.prog = Math.min(1, S.hit / S.need); pop(x, y - 40, ok ? 'Чётко!' : 'Есть', ok ? YE : '#fff'); burst(x, y, [TRC[l], '#fff'], 7); if (S.hit >= S.need && fresh()) S.win = 1; } else if (S.b > S.b0 - 1) { S.combo = 0; S.en = Math.max(0, S.en - .02); } snd(['p0', 'p1', 'p2', 'p3'][l]); },
    key(c) { const i = ['KeyA', 'KeyS', 'KeyD', 'KeyF'].indexOf(c); if (i >= 0) this.tap(i); const j = ['ArrowLeft', 'ArrowDown', 'ArrowUp', 'ArrowRight'].indexOf(c); if (j >= 0) this.tap(j); }
  },

  /* ---------- 4. Игла: вести по дорожке ---------- */
  smooth: {
    name: 'Гладко', aim: 'Проведи иглу 26 секунд', how: 'Держи палец на экране и веди иглу по светящейся дорожке. Плавно, это соул',
    init() { S = base({ r: 110, tr: 110, on: 0, q: 1, sc: [], nx: 6, mv: 0, need: 26, ph: Math.random() * 9 }); S.lives = 0; },
    cx: W / 2, cy: () => Math.min(H * .43, 350), R: 178,
    path(u) { const a = clamp((u - 1.5) * .12, 0, 1); return 116 + a * (Math.sin(u * .9 + S.ph) * 27 + Math.sin(u * 1.63 + S.ph * 2) * 13 * Math.min(1.25, .5 + u * .03)); },
    update(dt) {
      if (fxStep(dt)) return; if (S.t < 1) { S.r = S.tr = this.path(S.t); return; } if (keys.ArrowUp || keys.KeyW) S.tr -= 120 * dt; if (keys.ArrowDown || keys.KeyS) S.tr += 120 * dt; S.tr = clamp(S.tr, 70, 168); S.r += (S.tr - S.r) * Math.min(1, dt * 13);
      const d = Math.abs(S.r - this.path(S.t)), ok = d < 15 / ease(); S.ok = ok; if (ok) { S.on += dt; S.q = Math.min(1, S.q + dt * .12); S.score += dt * (d < 6 ? 40 : 20); if (d < 6) S.gl = (S.gl || 0) + dt; else S.gl = 0; if (S.gl > 4) { S.gl = 0; S.score += 50; pop(W / 2, this.cy() - 210, pick(['Гладко +50', 'Как по маслу +50', 'Соул +50']), YE); snd('good'); } } else { S.q = Math.max(0, S.q - dt * .2 * ease()); if (Math.random() < dt * 14) { snd('scr'); S.fx.push({ p: 1, x: this.cx, y: this.cy() + S.r, vx: rnd(-90, 90), vy: rnd(-120, 0), c: '#fff', t: .3 }); } }
      if (PL.gain && AC) PL.gain.gain.setTargetAtTime(ok ? .85 : .3, AC.currentTime, .08); S.prog = Math.min(1, S.on / S.need); if (S.prog >= 1 && fresh()) S.win = 1; if (S.q <= 0) { S.end = .01; snd('bad'); }
    },
    draw() {
      const cy = this.cy(), cx = this.cx, R = this.R; g.fillStyle = vgrad(0, H, '#7a4a3a', '#4a2a3c'); g.fillRect(0, 0, W, H); stamp('shelf', 0, 0, 0, 0, W, Math.ceil(H), () => { for (let r = 0; r < H / 78; r++) { const y = 84 + r * 78; box(-6, y, W + 12, 8, 1, '#5a2f2c', INK, 2); const R = seeded(r + 5); let x = 4; while (x < W) { const w = 7 + R() * 9, h = 44 + R() * 20; box(x, y - h, w, h, 1, ['#c9795a', '#2f8f8a', '#e0b060', '#7a4a9a', '#d9486a', '#e9d3b4', '#3f5fa0'][R() * 7 | 0], INK, 1.3); g.fillStyle = '#ffffff44'; g.fillRect(x + 2, y - h + 8, w - 4, 2.5); x += w + (R() > .93 ? 16 : .5); } } }); g.fillStyle = 'rgba(30,10,40,.42)'; g.fillRect(0, 0, W, H); glow(cx, cy, 300, WARM, .5); garland(-6, 66, W + 6, 66, 16, 17, S.t); box(24, H - 92, W - 48, H, 10, '#6b3a34', INK, 3); at(62, H - 84, 1, () => pine(0, 0, 1.5, true)); label(S.ok === false ? 'Библиотекарь: «Тсс!»' : 'Публичка, музыкальный отдел', 234, H - 52, S.ok === false ? '#ffd0de' : CR);
      vinyl(cx, cy, R, S.t * 1.05, null, TL);
      g.lineCap = 'round'; for (let i = 0; i < 74; i++) { const u0 = S.t - .7 + i * .06, u1 = u0 + .066, an = u => Math.PI / 2 - (u - S.t) * 1.05, r0 = this.path(Math.max(0, u0)), r1 = this.path(Math.max(0, u1)); g.globalAlpha = i < 12 ? i / 14 : clamp(1.25 - (i - 12) / 62, 0, 1); g.beginPath(); g.moveTo(cx + Math.cos(an(u0)) * r0, cy + Math.sin(an(u0)) * r0); g.lineTo(cx + Math.cos(an(u1)) * r1, cy + Math.sin(an(u1)) * r1); g.strokeStyle = TL; g.lineWidth = 25; g.stroke(); g.strokeStyle = '#d8fffa'; g.lineWidth = 4; g.stroke(); } g.globalAlpha = 1;
      // тонарм
      const ny = cy + S.r, px = W - 22, py = cy + 212; line([px, py, cx + 42, ny + 34, cx + 5, ny + 3], INK, 13); line([px, py, cx + 42, ny + 34, cx + 5, ny + 3], '#e9e2ff', 7); circ(px, py, 20, '#cbbff0', INK, 3); circ(px, py, 8, PK, INK, 2); at(cx, ny, 1, () => box(-9, -9, 22, 18, 4, S.ok === false ? '#ff4a5c' : YE, INK, 3)); if (S.ok) glow(cx, ny, 44, CYAN, .7);
      box(70, cy - R - 42, 260, 14, 7, '#1b1036', '#ffffff66', 1.5); if (S.q > .03) box(72, cy - R - 40, 256 * S.q, 10, 5, S.q > .35 ? TL : PK);
      if (S.t < 6 && S.mv < 40) { label('Веди палец вверх и вниз', W / 2, cy + 260, YE); finger(cx - 70, cy + S.r - 10 + Math.sin(S.t * 3) * 26, 0); } else if (S.ok === false && !S.end) label('Вернись на дорожку', W / 2, cy + 260, PK, '#fff');
    },
    down(x, y) { S.py = y; S.pr = S.tr; }, move(x, y, d) { if (d && S.py !== undefined) { S.mv += Math.abs(y - S.py) * .2; S.tr = clamp(S.pr + (y - S.py), 70, 168); } }
  },

  /* ---------- 5. Кинотеатр «Большой» ---------- */
  cinema: {
    name: 'Не свети!', aim: 'Дойди до своего места', how: 'Держи палец, и Женя крадётся. Билетёрша светит фонариком? Отпускай',
    init() { S = base({ p: 0, go: false, m: 'off', mt: 2.6, held: 0, stop: 0, step: 0 }); },
    update(dt) {
      if (fxStep(dt)) return; const e = ease(); if (keys.Space || keys.ArrowRight || keys.KeyD) S.key = 1; else if (S.key) { S.key = 0; S.go = false; } if (S.key) S.go = true;
      S.walk = S.go && !S.inv; if (S.walk) { S.p += dt * (fresh() ? 36 : 38); S.held += dt; S.score += dt * 30; if ((S.step -= dt) < 0) { S.step = .34; snd('step'); } }
      S.prog = S.p / 760; if (S.prog >= 1 && fresh()) S.win = 1; S.stop = S.walk ? 0 : S.stop + dt;
      S.mt -= dt; if (S.mt <= 0) { if (S.m === 'off') { S.m = 'warn'; S.mt = Math.max(.5, .85 - S.t * .006) / e; snd('tick'); } else if (S.m === 'warn') { S.m = 'on'; S.mt = rnd(1.1, 2.2); snd('click'); } else { S.m = 'off'; S.mt = rnd(1.3, 3.2); S.score += 25; } }
      if (S.m === 'on' && S.walk && hurt(W / 2, H * .5, pick(['Молодой человек!', 'Женщина, он идёт!', 'Сядьте уже!']))) { S.p = Math.max(0, S.p - 25); S.go = false; }
    },
    draw() {
      g.fillStyle = vgrad(0, H, '#170b33', '#2a1150'); g.fillRect(0, 0, W, H); const sy = 78, sh = 196; // экран: погоня на закате
      glow(W / 2, sy + sh / 2, 300, PINK, .4); g.save(); rr(26, sy, W - 52, sh, 6); g.clip(); g.fillStyle = vgrad(sy, sy + sh, '#3b2a9a', '#ff5fa0', '#ffc06a'); g.fillRect(26, sy, W, sh); circ(W / 2 + 40, sy + 118, 46, '#fff0a8'); for (let i = 0; i < 7; i++) { const x = ((i * 74 - S.t * 26) % 520 + 520) % 520 - 60; box(x, sy + 90 + i * 17 % 40, 46, 150, 0, '#5a1f7a'); for (let j = 0; j < 6; j++) { g.fillStyle = '#ffd98a'; g.fillRect(x + 8 + j % 2 * 18, sy + 104 + i * 17 % 40 + (j / 2 | 0) * 18, 8, 8); } } g.fillStyle = '#2b1650'; g.fillRect(0, sy + 158, W, 60); for (let i = 0; i < 6; i++) { g.fillStyle = '#ffd23f'; g.fillRect(((i * 90 - S.t * 210) % 540 + 540) % 540 - 60, sy + 176, 40, 4); } for (let i = 0; i < 3; i++) palm(((i * 200 - S.t * 120) % 600 + 600) % 600 - 80, sy + 162, .9, S.t); car(150 + Math.sin(S.t) * 30, sy + 188, PK, 1); car(280 + Math.sin(S.t * 1.3) * 24, sy + 190, '#4a7dff', 1); if ((S.t * 5 | 0) % 2) glow(280 + Math.sin(S.t * 1.3) * 24, sy + 150, 26, '255,40,60', 1); g.restore(); rr(26, sy, W - 52, sh, 6); g.strokeStyle = '#0a041a'; g.lineWidth = 7; g.stroke();
      const fl = Math.max(H * .72, 520), hx = 52 + clamp(S.prog, 0, 1) * 250; // ряды кресел
      for (let r = 0; r < 4; r++) { const y = sy + sh + 54 + r * (fl - sy - sh - 96) / 4, z = .8 + r * .16; for (let i = -1; i < 9; i++) { const x = i * 58 * z + (r % 2 ? 26 : 0) - S.p * .12 * r; const X = ((x % 480) + 480) % 480 - 40; box(X - 20 * z, y - 10 * z, 40 * z, 60, 10, ['#5a1f5f', '#6a2468', '#7a2a70', '#8a3078'][r], INK, 2.4); if ((i * 7 + r * 3) % 3) { const nod = Math.sin(S.t * 1.4 + i * 2 + r) * 1.5; circ(X, y - 18 * z + nod, 12 * z, '#241041', INK, 2); if ((i + r) % 4 === 1) { poly([X - 11 * z, y - 24 * z + nod, X + 11 * z, y - 24 * z + nod, X + 3, y - 47 * z + nod], '#e8304f', INK, 2); circ(X + 3, y - 47 * z + nod, 4 * z, '#fff', INK, 1.5); } else if ((i + r) % 5 === 2) for (const q of [-1, 1]) line([X + q * 4 * z, y - 28 * z + nod, X + q * 10 * z, y - 42 * z + nod], '#c98a4a', 4); } } }
      g.fillStyle = vgrad(fl - 34, H, '#7a1f4a', '#4a1240'); g.fillRect(0, fl - 34, W, H); for (let i = 0; i < 9; i++) { glow(22 + i * 45, fl - 32, 18, GOLD, .7); circ(22 + i * 45, fl - 32, 2.6, '#fff1b8'); } g.fillStyle = '#ffffff10'; for (let i = 0; i < 9; i++) g.fillRect(((i * 60 - S.p * .9) % 540 + 540) % 540 - 60, fl + 26, 34, 5);
      // место, билетёрша
      box(322, fl - 40, 42, 50, 9, TL, INK, 3); txt('7', 343, fl - 19, 22, INK); label('Место', 343, fl - 62); const on = S.m === 'on', wr = S.m === 'warn'; const ux = W - 40, uy = H - 22;
      if (on) { g.save(); g.globalCompositeOperation = 'lighter'; const q = g.createLinearGradient(ux, uy, hx, fl); q.addColorStop(0, 'rgba(255,240,170,.75)'); q.addColorStop(1, 'rgba(255,240,170,.28)'); poly([ux - 34, uy - 56, hx - 74, fl - 98, hx - 62, fl + 22], q); g.restore(); glow(hx, fl - 34, 96, GOLD, .6); }
      if (!blink()) zh(hx, fl + 12, 1.55, { t: S.t, pose: S.win ? 'cheer' : S.walk ? 'sneak' : 'duck', happy: S.win, sad: S.end, home: 1, eyes: 1 });
      at(ux, uy, 1.3, () => { usher(S.t, on, wr); }); if (wr) { label('Обернулась…', 260, uy - 116, OR); } else if (on) label('Замри!', 268, uy - 116, PK, '#fff'); else if (S.held < 1.2) { label('Держи палец', 130, uy - 60, YE); finger(130, uy - 34, S.t); }
    },
    down() { S.go = true; }, up() { if (S) S.go = false; }
  }
};
function gift(x, y, s) { at(x, y, s, () => { box(-15, -9, 30, 24, 3, PK, INK, 2.2); box(-17, -14, 34, 9, 3, '#ff86b8', INK, 2.2); g.fillStyle = YE; g.fillRect(-3, -13, 6, 27); ell(-6, -18, 6, 4, YE, INK, 1.6); ell(6, -18, 6, 4, YE, INK, 1.6); }); }
function usher(t, on, wr) { const f = on || wr ? 1 : -1; g.save(); g.scale(-f, 1); g.beginPath(); g.moveTo(-13, -44); g.quadraticCurveTo(-24, -18, -20, 14); g.lineTo(20, 14); g.quadraticCurveTo(24, -18, 13, -44); g.closePath(); g.fillStyle = '#2b4fa0'; g.fill(); g.strokeStyle = INK; g.lineWidth = 2; g.stroke(); box(-13, -44, 26, 7, 3, '#fff', INK, 1.5); circ(0, -56, 13, SK2, INK, 2); g.beginPath(); g.arc(0, -61, 15, Math.PI * .95, Math.PI * 2.05); g.closePath(); g.fillStyle = '#b06ad0'; g.fill(); g.stroke(); circ(-3, -78, 9, '#b06ad0', INK, 2); if (f > 0) { for (const e of [1, 9]) circ(e, -56, 4, '#dff', INK, 1.6); line([1, -48, 7, -49], '#8a2a3a', 2); } line([8, -34, 24, -40], INK, 9); line([8, -34, 24, -40], '#2b4fa0', 6); box(22, -46, 15, 9, 2, '#ffd23f', INK, 1.8); if (on) glow(38, -42, 30, GOLD, 1); g.restore(); }

