// Matematik · Limit, türev ve integral 2 (questions/matematik-analiz2.js) için bağımsız çözümler:
// limiti noktaya çok yakın değerlerle ya da çok büyük x ile, türevi simetrik küçük farkla, integrali Simpson toplamıyla,
// en büyük/en küçük değeri ve ekstremum yerlerini ince taramayla sayısal olarak bulur; sonuç en yakın sade kesre yuvarlanır.
"use strict";
const S = {};
const kesir = (v) => { for (let q = 1; q <= 400; q++) { const p = Math.round(v * q); if (Math.abs(p / q - v) < 1e-5) return p / q; } return v; };
const lim = (f, a) => { const h = 1e-6; return kesir((f(a + h) + f(a - h)) / 2); };
const limSol = (f, a) => kesir(f(a - 1e-7));
const limSonsuz = (f) => kesir(f(1e8));
const turev = (f, a) => { const h = 1e-4; return kesir((f(a + h) - f(a - h)) / (2 * h)); };
const integral = (f, a, b) => { const n = 4000, h = (b - a) / n; let t = f(a) + f(b); for (let i = 1; i < n; i++) t += f(a + i * h) * (i % 2 ? 4 : 2); return kesir((t * h) / 3); };
const tara = (f, a, b, enBuyuk, adim = 0.001) => { let enX = a, enY = f(a); for (let x = a; x <= b; x += adim) { const y = f(x); if (enBuyuk ? y > enY : y < enY) { enY = y; enX = x; } } return { x: kesir(enX), y: kesir(enY) }; };
// türevin işaret değiştirdiği noktalar (ekstremum yerleri)
const isaretDegisim = (fp, a, b) => { const out = []; const h = 0.0005; let onceki = fp(a); for (let x = a + h; x <= b; x += h) { const y = fp(x); if (Math.abs(y) > 1e-9 && Math.abs(onceki) > 1e-9 && Math.sign(y) !== Math.sign(onceki)) out.push({ x: Math.round(x), yon: Math.sign(y) - Math.sign(onceki) }); if (Math.abs(y) > 1e-9) onceki = y; } return out; };

S["mat-ayt-limit-2"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return limSonsuz((x) => ((s.a * x + s.b) * (x + s.c)) / (s.d * x * x + s.e));
  if (k === 2) return lim((x) => Math.sin(s.a * x) / (s.b * x), 0);
  if (k === 3) return limSol((x) => s.m * Math.abs(x - s.a) / (x - s.a) + s.n, s.a);
  if (k === 4) { const x = 1e10; return kesir(s.a * x / (Math.sqrt(x * x + s.a * x) + x)); }
  return lim((x) => (s.a * x * x + s.b * x) / (s.c * x), 0);
};
S["mat-ayt-turev-kural"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return turev((x) => (s.a * x + s.b) / (x + s.d), 0);
  if (k === 2) return turev((x) => s.a * Math.exp(s.c * x) + s.b * x, 0);
  if (k === 3) return turev((x) => s.a * Math.log(x) + s.b * x * x, s.k);
  if (k === 4) return turev((x) => (s.a * x + s.b) ** 3, s.k);
  const fp = (x) => turev((u) => s.a * Math.sin(u) + s.b * Math.cos(u), x);
  return kesir(fp(0) - fp(Math.PI / 2));
};
S["mat-ayt-monotonluk"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const f = (x) => x ** 3 - 3 * s.a * s.a * x + s.c; let n = 0; for (let t = -50; t <= 50; t++) if (f(t + 1e-3) < f(t - 1e-3)) n++; return n; }
  if (k === 2) return tara((x) => x * x - 2 * s.a * x + s.c, -50, 50, false).x;
  if (k === 3) { const fp = (x) => 6 * x * x - 6 * (s.a + s.b) * x + 6 * s.a * s.b; return isaretDegisim(fp, -20, 20).reduce((t, p) => t + p.x, 0); }
  if (k === 4) { const fp = (x) => (x - s.a) * (x - s.b) ** 2; const d = isaretDegisim(fp, -20, 20); return d.length === 1 ? d[0].x : NaN; }
  const fp = (x) => -3 * x * x + 3 * s.k * s.k; const d = isaretDegisim(fp, -20, 20).filter((p) => p.yon < 0); return d.length === 1 ? d[0].x : NaN;
};
S["mat-ayt-optimizasyon"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const L = 8 * s.m; return Math.round(tara((x) => x * (L - 2 * x), 0, L / 2, true, 0.01).y); }
  if (k === 2) { const S2 = 4 * s.m; return Math.round(tara((y) => (S2 - 2 * y) * y, 0, S2 / 2, true, 0.01).y); }
  if (k === 3) { const a = 6 * s.m; return Math.round(tara((x) => x * (a - 2 * x) ** 2, 0, a / 2, true, 0.0005).x * 100) / 100; }
  if (k === 4) { const kk = s.m * s.m; return Math.round(tara((x) => x + kk / x, 0.01, 100, false, 0.001).y * 1000) / 1000; }
  const b = 2 * s.h; return Math.round(tara((x) => -x * x + b * x - s.c, 0, 100, true, 0.01).y);
};
S["mat-ayt-integral-alan"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return integral((x) => Math.abs(s.k * x - x * x), 0, s.k);
  if (k === 2) return integral((x) => s.a * x * x, 0, s.b);
  if (k === 3) return integral((x) => Math.abs(s.a * s.a - x * x), -s.a, s.a);
  if (k === 4) { const b = 2 * s.a * s.j; return integral((x) => Math.max(0, -s.a * x + b), 0, b / s.a); }
  return integral((x) => Math.abs(x), -s.a, s.b);
};
S["mat-ayt-integral-ozellik"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return s.p + s.q; // tanım gereği; aralıkların toplanması
  if (k === 2) return s.m * s.p - s.n * s.q;
  if (k === 3) return -s.m * s.p;
  if (k === 4) return integral((x) => x ** 3 + s.c * x + s.k, -s.a, s.a);
  const V = s.a * s.a + s.k * s.a; for (let a = 0.5; a <= 60; a += 0.5) if (Math.abs(integral((x) => 2 * x + s.k, 0, a) - V) < 1e-6) return a; return NaN;
};
S["mat-ayt-integral-uygulama"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return integral((t) => s.a * t + s.b, 0, s.T0);
  if (k === 2) return integral((t) => s.c - s.d * t, 0, s.T0);
  if (k === 3) return integral((x) => 2 * s.a * x + s.b, 0, s.n);
  if (k === 4) return kesir(s.v0 + integral(() => s.c, 0, s.T0));
  return integral((t) => 3 * s.k * t * t, 0, s.T0);
};
S["mat-ayt-anlik-hiz"] = (s) => {
  const k = s.kurgu || 1;
  const h = (t) => -5 * t * t + s.v * t;
  if (k === 1) return turev(h, s.t0);
  if (k === 2) return tara(h, 0, 30, true).x;
  if (k === 3) return Math.round(tara(h, 0, 30, true).y);
  if (k === 4) { const p = (u) => u ** 3 - s.a * u * u, h2 = 1e-3; return kesir((p(s.t0 + h2) - 2 * p(s.t0) + p(s.t0 - h2)) / (h2 * h2)); }
  return turev((r) => 3 * r * r, s.r);
};
module.exports = S;
