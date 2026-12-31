'use strict';
/* Рисование: всё векторное, без картинок */
const W = 400; let H = 760;
const cv = document.getElementById('c');
let g = cv.getContext('2d', { alpha: false });
const TAU = Math.PI * 2, INK = '#150d2b';
const rnd = (a, b) => a + Math.random() * (b - a);
const pick = a => a[Math.random() * a.length | 0];
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const lerp = (a, b, t) => a + (b - a) * t;
function seeded(s) { const f = () => { f.id = 0; return (s = (s * 16807) % 2147483647) / 2147483647; }; f.id = s; return f; }
/* Сложные рисунки рисуются один раз и дальше берутся готовыми, чтобы не тормозило на планшете */
const BANK = {}; let CHIM = null;
function stamp(key, x, y, l, t, w, h, f) {
  let c = BANK[key];
  if (!c) { c = BANK[key] = document.createElement('canvas'); c.width = Math.ceil(w * 2.5); c.height = Math.ceil(h * 2.5); const keep = g; g = c.getContext('2d'); g.scale(2.5, 2.5); g.translate(l, t); f(); relight(-l, -t, w, h, 1); g = keep; }
  g.drawImage(c, x - l, y - t, w, h);
}

function rr(x, y, w, h, r) {
  r = Math.max(0, Math.min(r, w / 2, h / 2));
  g.beginPath(); g.moveTo(x + r, y);
  g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r);
  g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath();
}
function box(x, y, w, h, r, fill, stroke, lw) {
  rr(x, y, w, h, r);
  if (fill) { g.fillStyle = fill; g.fill(); }
  if (stroke) { g.strokeStyle = stroke; g.lineWidth = lw || 2; g.stroke(); }
}
function circ(x, y, r, fill, stroke, lw) {
  g.beginPath(); g.arc(x, y, r, 0, TAU);
  if (fill) { g.fillStyle = fill; g.fill(); }
  if (stroke) { g.strokeStyle = stroke; g.lineWidth = lw || 2; g.stroke(); }
}
function ell(x, y, a, b, fill, stroke, lw) {
  g.beginPath(); g.ellipse(x, y, a, b, 0, 0, TAU);
  if (fill) { g.fillStyle = fill; g.fill(); }
  if (stroke) { g.strokeStyle = stroke; g.lineWidth = lw || 2; g.stroke(); }
}
function poly(p, fill, stroke, lw) {
  g.beginPath(); for (let i = 0; i < p.length; i += 2) i ? g.lineTo(p[i], p[i + 1]) : g.moveTo(p[0], p[1]);
  g.closePath();
  if (fill) { g.fillStyle = fill; g.fill(); }
  if (stroke) { g.strokeStyle = stroke; g.lineWidth = lw || 2; g.lineJoin = 'round'; g.stroke(); }
}
function line(p, stroke, lw) {
  g.beginPath(); for (let i = 0; i < p.length; i += 2) i ? g.lineTo(p[i], p[i + 1]) : g.moveTo(p[0], p[1]);
  g.strokeStyle = stroke; g.lineWidth = lw; g.lineCap = 'round'; g.lineJoin = 'round'; g.stroke();
}
function txt(s, x, y, size, fill, o) {
  o = o || {};
  g.font = (o.w || 800) + ' ' + size + 'px Man,system-ui,sans-serif';
  g.textAlign = o.a || 'center'; g.textBaseline = 'middle';
  if (o.s) { g.strokeStyle = o.s; g.lineWidth = o.lw || 5; g.lineJoin = 'round'; g.strokeText(s, x, y); }
  g.fillStyle = fill; g.fillText(s, x, y);
}
function vgrad(y0, y1, ...cs) {
  const q = g.createLinearGradient(0, y0, 0, y1);
  cs.forEach((c, i) => q.addColorStop(i / (cs.length - 1), c)); return q;
}
function at(x, y, s, f, rot) { g.save(); g.translate(x, y); if (rot) g.rotate(rot); if (s !== 1) g.scale(s, s); f(); g.restore(); }

/* Свет, тени, свечение. Всё тяжёлое рисуется один раз и берётся готовым */
const GL = {};
function glow(x, y, r, col, a) {
  let c = GL[col];
  if (!c) {
    c = GL[col] = document.createElement('canvas'); c.width = c.height = 128; const q = c.getContext('2d'), z = q.createRadialGradient(64, 64, 0, 64, 64, 64);
    z.addColorStop(0, 'rgba(' + col + ',1)'); z.addColorStop(.25, 'rgba(' + col + ',.5)'); z.addColorStop(.6, 'rgba(' + col + ',.12)'); z.addColorStop(1, 'rgba(' + col + ',0)'); q.fillStyle = z; q.fillRect(0, 0, 128, 128);
  }
  const p = g.globalAlpha, m = g.globalCompositeOperation; g.globalAlpha = p * (a === undefined ? .6 : a); g.globalCompositeOperation = 'lighter'; g.drawImage(c, x - r, y - r, r * 2, r * 2); g.globalAlpha = p; g.globalCompositeOperation = m;
}
const WARM = '255,190,96', PINK = '255,90,150', CYAN = '90,225,255', GOLD = '255,215,110', MOON = '190,205,255';
/* свет слева сверху, тень справа снизу поверх уже нарисованного */
function relight(x, y, w, h, k) {
  g.globalCompositeOperation = 'source-atop'; const q = g.createLinearGradient(x + w * .15, y, x + w * .85, y + h);
  q.addColorStop(0, `rgba(255,246,225,${.34 * k})`); q.addColorStop(.42, 'rgba(255,240,230,0)'); q.addColorStop(.58, 'rgba(60,30,110,0)'); q.addColorStop(1, `rgba(46,24,104,${.42 * k})`);
  g.fillStyle = q; g.fillRect(x, y, w, h); g.globalCompositeOperation = 'source-over';
}
/* живой персонаж со светом: рисуется в свой холст, затем кладётся на сцену */
const buf = document.createElement('canvas'), bufG = buf.getContext('2d');
function lit(x, y, s, l, t, w, h, f) {
  if (s < .86 || QF <= .6) return at(x, y, s, f); // мелким фигурам на карте отдельный холст не нужен
  const z = Math.min(6, Math.max(1.5, s * k * dpr)), bw = Math.ceil(w * z), bh = Math.ceil(h * z);
  if (buf.width < bw || buf.height < bh) { buf.width = Math.max(buf.width, bw); buf.height = Math.max(buf.height, bh); }
  const keep = g; g = bufG; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, bw + 1, bh + 1); g.setTransform(z, 0, 0, z, l * z, t * z); f(); relight(-l, -t, w, h, .8); g = keep;
  g.drawImage(buf, 0, 0, bw, bh, x - l * s, y - t * s, w * s, h * s);
}
const FL = [];
function snowfall(t, n, a) {
  if (!FL.length) for (const r of [3, 5, 9]) { const c = document.createElement('canvas'); c.width = c.height = r * 8; const q = c.getContext('2d'), m = r * 4, z = q.createRadialGradient(m, m, 0, m, m, m); z.addColorStop(0, 'rgba(255,255,255,1)'); z.addColorStop(r > 6 ? .2 : .45, 'rgba(255,255,255,.85)'); z.addColorStop(1, 'rgba(255,255,255,0)'); q.fillStyle = z; q.fillRect(0, 0, m * 2, m * 2); FL.push(c); }
  const p = g.globalAlpha; n = n * QF | 0;
  for (let i = 0; i < n; i++) {
    const L = i % 9 === 0 ? 2 : i % 3 === 0 ? 1 : 0, r = [2.2, 3.6, 9][L], sp = [26, 44, 82][L] + i * 37 % 16, x = ((i * 97.3 + Math.sin(t * .7 + i) * 18 + t * (6 + L * 7)) % (W + 40) + W + 40) % (W + 40) - 20, y = (i * 61.7 + t * sp) % (H + 40) - 20;
    g.globalAlpha = p * [.85, .8, .28][L] * (a || .9); g.drawImage(FL[L], x - r, y - r, r * 2, r * 2);
  }
  g.globalAlpha = p;
}
function stars(t, n, h) { for (let i = 0; i < n; i++) { const p = g.globalAlpha; g.globalAlpha = p * (.45 + .5 * Math.sin(t * 1.6 + i * 1.7)); g.fillStyle = '#fff'; const r = 1 + i % 3 * .45; g.fillRect((i * 83.3) % W, (i * 57.7) % h, r, r); g.globalAlpha = p; } }
function aurora(t, y, a) {
  const p = g.globalAlpha; g.save(); g.globalCompositeOperation = 'lighter';
  for (let j = 0; j < 3; j++) { g.globalAlpha = p * a * (.7 + .3 * Math.sin(t * .5 + j)); g.beginPath(); for (let x = -20; x <= W + 20; x += 20) g.lineTo(x, y + j * 34 + Math.sin(x * .013 + t * .35 + j * 1.4) * 26); for (let x = W + 20; x >= -20; x -= 20) g.lineTo(x, y + j * 34 + 105 + Math.sin(x * .013 + t * .35 + j * 1.4 + .5) * 26); g.closePath(); const q = g.createLinearGradient(0, y + j * 34 - 26, 0, y + j * 34 + 130), c = ['80,255,190', '110,170,255', '255,110,200'][j]; q.addColorStop(0, `rgba(${c},0)`); q.addColorStop(.35, `rgba(${c},.5)`); q.addColorStop(1, `rgba(${c},0)`); g.fillStyle = q; g.fill(); }
  g.restore(); g.globalAlpha = p;
}
/* гирлянда между двумя точками */
function garland(x0, y0, x1, y1, sag, n, t) {
  g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo((x0 + x1) / 2, (y0 + y1) / 2 + sag * 2, x1, y1); g.strokeStyle = '#2a2f63'; g.lineWidth = 1.6; g.stroke();
  for (let i = 1; i < n; i++) { const u = i / n, x = (1 - u) * (1 - u) * x0 + 2 * u * (1 - u) * (x0 + x1) / 2 + u * u * x1, y = (1 - u) * (1 - u) * y0 + 2 * u * (1 - u) * ((y0 + y1) / 2 + sag * 2) + u * u * y1 + 3, c = i % 4, on = .45 + .55 * Math.max(0, Math.sin(t * 3 + i * 1.9)); glow(x, y, 13, [GOLD, PINK, CYAN, '120,240,160'][c], on * .75); circ(x, y, 2.6, ['#ffe08a', '#ff8fb8', '#9cecff', '#a8f0bd'][c]); }
}
let vigH = 0, vig = null;
function vignette() {
  if (vigH !== H) { vigH = H; vig = document.createElement('canvas'); vig.width = 200; vig.height = Math.round(H / 2); const q = vig.getContext('2d'), z = q.createRadialGradient(100, H * .23, 60, 100, H * .25, H * .34); z.addColorStop(0, 'rgba(20,12,60,0)'); z.addColorStop(1, 'rgba(14,4,40,.42)'); q.fillStyle = z; q.fillRect(0, 0, 200, H / 2); }
  g.drawImage(vig, 0, 0, W, H);
}
/* качество: если устройство не успевает, картинка чуть мягче, зато плавно.
   Берётся середина замеров, поэтому одна заминка ничего не портит. Если мягкая картинка скорости не добавила
   (телефон сам держит 30 кадров, например при экономии заряда), чёткость возвращается */
let QF = 1; const QA = []; let q0 = null, qlock = 0, qok = 0, qup = 0;
const qsave = () => { try { localStorage.setItem(KEY + 'q', cap + ',' + QF); } catch (e) {} };
function quality(ms) {
  if (ms > 400 || document.hidden || T < .6) return; QA.push(ms); if (QA.length < 60 && !(QA.length >= 15 && ms > 90) && !(QA.length >= 24 && ms > 30)) return;
  const m = QA.sort((a, b) => a - b)[QA.length >> 1]; QA.length = 0;
  if (m <= 23) { q0 = null; if (cap < 2.5 && m < 18 && qup < 2 && scene !== play && ++qok >= 8) { qok = 0; qup++; cap += .5; QF = Math.min(1, QF + .25); fit(); qsave(); } return; } qok = 0; if (m < qlock * 1.35) return;
  if (cap > 1) { if (!q0) q0 = { m, cap, QF }; cap = Math.max(1, Math.min(cap, dpr) - .5); QF = Math.max(.4, QF - .25); fit(); qsave(); }
  else if (q0 && m > q0.m * .85) { cap = q0.cap; QF = q0.QF; qlock = m; q0 = null; fit(); qsave(); }
  else { qlock = m; q0 = null; }
}
/* телефон выгрузил графику, пока игра была свёрнута: готовые рисунки нарисовать заново */
function redrawAll() { for (const o of [BANK, GL]) for (const n in o) delete o[n]; FL.length = 0; vigH = 0; map0 = null; }
