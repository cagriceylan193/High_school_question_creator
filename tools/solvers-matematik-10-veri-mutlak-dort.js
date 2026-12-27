// Matematik · questions/matematik-10-veri-mutlak-dort.js için bağımsız çözümler: sayılar tek tek denenir,
// farklar nokta nokta toplanır, mutlak değer yargıları ince ızgarada taranarak sınanır.
"use strict";
const S = {};
const ara = (ok, a, b) => { for (let i = a; i <= b; i++) if (ok(i)) return i; return NaN; };
const esit = (a, b) => Math.abs(a - b) < 1e-9;

S["mat-10-veri-orta-dort"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return ara((n) => (s.e + n) * s.a === s.b * s.c, 0, 1000);
  if (k === 2) {
    let t = 0; [s.r1, s.r2, s.r3, s.r4, s.r5, s.r6].forEach((r, i) => { const y = s.m * (i + 1) + s.n + r, tahmin = s.m * (i + 1) + s.n; if (y > tahmin) t += y - tahmin; });
    return t;
  }
  if (k === 3) return ara((n) => s.N1 * s.p1 + n * s.p2 === s.P * (s.N1 + n), 0, 5000);
  if (k === 4) {
    const rom = s.r1 + s.r2 + s.r3 + s.r4, bil = s.k1 + s.k2 + s.k3 + s.k4;
    return ara((n) => (bil + n) * 100 === s.q * (rom + bil + n), 0, 5000);
  }
  // 100 öğrencilik okulda kart sahiplerini tek tek say
  let dokuz = 0, hepsi = 0;
  for (let i = 0; i < 100; i++) for (let j = 0; j < 100; j++) { const g9 = i < s.w1, kart = j < (g9 ? s.h1 : s.h2); if (kart) { hepsi++; if (g9) dokuz++; } }
  return (100 * dokuz) / hepsi;
};

S["mat-10-mutlak-kolay-iki"] = (s) => {
  const k = s.kurgu || 1, tara = (g, c, a, b) => { const out = []; for (let i = a * 4; i <= b * 4; i++) if (esit(g(i / 4), c)) out.push(i / 4); return out; };
  if (k === 1) { const g = (x) => s.m * Math.abs(x - s.h) + s.k; let en = null; for (let i = -40; i <= 80; i++) { const x = i / 4; if (en === null || g(x) < g(en)) en = x; } return en + g(en); }
  if (k === 2) { const r = tara((x) => s.m * (s.n - Math.abs(x - s.h)), 0, -30, 30); return r.reduce((a, b) => a + b, 0); }
  if (k === 3) { let y = s.k; for (let x = s.h; x < s.t; x++) y += s.m; return y; }
  if (k === 4) { let say = 0; for (let i = 0; i < 4000; i++) { const t = (i + 0.5) / 100; if (s.m * Math.abs(t - s.h) + s.k <= s.Lm) say++; } return Math.round(say) / 100; }
  return tara((x) => s.m * Math.abs(x - s.h) + s.k, s.c, -30, 30).reduce((a, b) => a * b, 1);
};

const tum = (a, b, adim) => Array.from({ length: Math.round((b - a) / adim) + 1 }, (_, i) => a + i * adim);
S["mat-10-mutlak-yargi-dort"] = { statements: (s) => {
  const k = s.kurgu || 1, X = tum(-40, 60, 0.25), pick = (b, d, y) => (b === 1 ? d : y);
  const kokler = (g, c) => X.filter((x) => esit(g(x), c));
  const top = (r) => r.reduce((a, b) => a + b, 0);
  if (k === 1) {
    const g = (x) => s.m * Math.abs(x - s.h) + s.k;
    return [esit(Math.min(...X.map(g)), pick(s.s1, s.k, s.h)), esit(top(kokler(g, s.c)), pick(s.s2, 2 * s.h, 2 * s.k)), esit(g(s.h - s.t), g(s.h + s.t + 1 - s.s3))];
  }
  if (k === 2) {
    const sol = X.filter((x) => x >= s.p && x <= s.q), m = (sol[0] + sol[sol.length - 1]) / 2, r = (sol[sol.length - 1] - sol[0]) / 2, g = (x) => Math.abs(x - m);
    return [esit(m, pick(s.s1, s.M, s.q - s.p)), X.filter((x) => Number.isInteger(x) && g(x) <= r).length === 2 * s.r + s.s2, g(s.q + s.s3) > r];
  }
  if (k === 3) {
    const g = (x) => Math.abs(x - s.a) + Math.abs(x - s.b), en = Math.min(...X.map(g)), adet = X.filter((x) => esit(g(x), en)).length;
    return [esit(en, pick(s.s1, s.d, s.a + s.b)), pick(s.s2, adet > 1, adet === 1), esit(top(kokler(g, s.c)), pick(s.s3, s.a + s.b, s.b - s.a))];
  }
  if (k === 4) {
    const g = (x) => Math.abs(x - s.a) - Math.abs(x - s.b), sifir = kokler(g, 0);
    return [esit(Math.max(...X.map(g)), pick(s.s1, s.b - s.a, s.b + s.a)), sifir.length === 1 && esit(sifir[0], pick(s.s2, s.M, s.b - s.a)), esit(g(s.a - s.t), pick(s.s3, -(s.b - s.a), s.b - s.a))];
  }
  const dA = (x) => Math.abs(x - s.a), dB = (x) => Math.abs(x - s.b), es = X.filter((x) => esit(dA(x), dB(x)));
  return [es.length === 1 && esit(es[0], pick(s.s1, s.M, s.d)), X.filter((x) => esit(dA(x), 2 * dB(x))).length === 1 + s.s2, X.filter((x) => Number.isInteger(x) && esit(dA(x) + dB(x), s.d)).length === s.d + s.s3];
} };
module.exports = S;
