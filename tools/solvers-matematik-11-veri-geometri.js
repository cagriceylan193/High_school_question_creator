// Matematik · questions/matematik-11-veri-geometri.js için bağımsız çözümler: sayma, tarama ve adım adım yürütme.
"use strict";
const S = {};
const E = 1e-7;
const esit = (a, b) => Math.abs(a - b) < E;
const ara = (a, b, kos, adim = 1) => { for (let i = 0; i <= Math.round((b - a) / adim); i++) { const x = a + i * adim; if (kos(x)) return +x.toFixed(6); } return NaN; };
// iki noktadan geçen doğru
const dogru = (x1, y1, x2, y2) => { const m = (y2 - y1) / (x2 - x1); return (x) => y1 + m * (x - x1); };

S["mat-11-veri-geometri-kolay"] = (s) => {
  if (s.kurgu === 1) return [s.t1, s.t2, s.t3, s.t4, s.t5].map((t, i) => { const cap = 20 + 5 * i, cevre = (t * cap) / 100; return cevre >= 3 * cap - E && cevre <= 3.2 * cap + E; }).filter(Boolean).length;
  if (s.kurgu === 2) { const boyCm = s.L / 10, enCm = (s.m / 10) * boyCm + s.b / 10; return ara(0, 500, (mm) => esit(mm / 10, enCm)); }
  if (s.kurgu === 3) return dogru(0, 0, 2, s.S)(s.H);
  if (s.kurgu === 4) { const kal = (x) => (s.p / 100) * x + s.c / 10; return kal(s.b) - kal(s.a); }
  const nokta = [1, 2, 3, 4, 5].map((i) => [i === s.j ? s.w : 2 * i, 6 * i]), kotu = nokta.filter(([x, y]) => !esit(y, 3 * x));
  return kotu.length === 1 ? ara(0, 40, (x) => esit(3 * x, kotu[0][1])) : NaN;
};
S["mat-11-veri-geometri-orta"] = (s) => {
  if (s.kurgu === 1) { const g = dogru(2, s.y1, s.x2, s.y2); let n = 0; while (g(n + 1) <= s.H + E) n++; return n; }
  if (s.kurgu === 2) { const a = dogru(0, 0, 10, s.p), b = dogru(0, 0, 10, s.q); return ara(0, 60, (h) => esit(a(h) - b(h), s.D), 0.5); }
  if (s.kurgu === 3) return ara(1, 60, (x) => esit(s.C - (3.1 * x + s.n / 10), -s.r / 10));
  if (s.kurgu === 4) { const gercek = (s.p * 5) / s.c; return (s.m / 10) * gercek + s.b / 10; }
  const tahmin = (x) => (s.m / 10) * x + s.n / 10, en = 20, boy = (artik) => ara(0, 60, (x) => esit(en - tahmin(x), artik), 0.05);
  return +(boy(-s.r2 / 10) - boy(s.r1 / 10)).toFixed(6);
};
S["mat-11-veri-geometri-zor"] = (s) => {
  if (s.kurgu === 1) {
    // direk tepesinden gelen ışın duvara W yüksekliğinde çarpar: eğim 1 / (k/10)
    const egim = 10 / s.k; return ara(0, 30, (h) => esit(h - egim * s.g, s.W), 0.5);
  }
  if (s.kurgu === 2) { const en = (s.m / 10) * s.l + s.b / 10; let t = 0; for (let i = 0; i < s.n; i++) t += (2 / 3) * s.l * en; return +t.toFixed(6); }
  if (s.kurgu === 3) { const g = dogru(20, s.yK, 50, s.yL), halka = g(0), cevre = g(s.D) - halka; let tur = 0, yol = 0; while (yol + cevre <= 100 * s.L + E) { yol += cevre; tur++; } return tur; }
  if (s.kurgu === 4) { const g = dogru(9, s.yK, 25, s.yL); return g((s.D1 / 2) ** 2) - g((s.D2 / 2) ** 2); }
  const veri = [[6, (186 + s.e1) / 10], [10, (310 + s.e2) / 10], [12, s.Co / 10], [14, (434 - s.e1) / 10], [20, (620 - s.e2) / 10]];
  // oranı ortanca orandan en uzak olan ölçüm atılır
  const oran = veri.map(([d, c]) => c / d), ort = [...oran].sort((a, b) => a - b)[2];
  const atilan = oran.map((r) => Math.abs(r - ort)); const i = atilan.indexOf(Math.max(...atilan));
  const kalan = veri.filter((_, j) => j !== i), m = kalan.reduce((t, q) => t + q[1], 0) / kalan.reduce((t, q) => t + q[0], 0);
  return +(m * s.D).toFixed(6);
};
const y = [
  (s) => { const veri = [[50, s.r1], [80, s.r2], [120, s.r3], [150, s.r4]].map(([x, r]) => [x, (s.k * x) / 10 + r]), t = (x) => (s.k * x) / 10; return [veri[2][1] - t(120), veri.filter(([x, v]) => v > t(x) + E).length, ara(0, 40, (h) => esit(t(h), s.G))]; },
  (s) => { const g = dogru(4, 4 * s.m + s.n, 10, 10 * s.m + s.n), pts = [[3, s.a], [6, s.b], [8, s.c], [12, s.d]].map(([x, z]) => [x, s.m * x + s.n + 4 * z]); return [g(5) - g(4), g(s.X), pts.filter(([x, v]) => v > g(x) + E).length]; },
  (s) => { const y1 = 3 * s.d * s.x1 + s.n, y2 = 3 * s.d * s.x2 + s.n, g = dogru(s.x1, y1, s.x2, y2), tur = g(1) - g(0); let n = 0; while (g(n + 1) <= s.M1 + E) n++; return [tur, ara(1, 20, (d) => esit(3 * d, tur)), n]; },
  (s) => { const x = [154, 162, 168, 175, 183], r = [s.r1, s.r2, s.r3, s.r4, s.r5], yv = x.map((a, i) => a + s.n + r[i]), t = (a) => a + s.n; return [t(s.X), yv[2] - t(x[2]), yv.filter((v, i) => v > x[i]).length]; },
  (s) => { const K = (x) => s.a * x + s.c1, L = (x) => s.a2 * x + s.c; return [K(s.N), 100 * ara(0, 30, (x) => esit(K(x), L(x))), L(s.N) - K(s.N)]; },
];
S["yazili-mat-11-veri-geometri"] = { parts: { 0: (s) => y[s.kurgu - 1](s)[0], 1: (s) => y[s.kurgu - 1](s)[1], 2: (s) => y[s.kurgu - 1](s)[2] } };
module.exports = S;
