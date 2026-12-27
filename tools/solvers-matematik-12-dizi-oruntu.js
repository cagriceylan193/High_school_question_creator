// Matematik · questions/matematik-12-dizi-oruntu.js için bağımsız çözümler: kapalı formül yerine deneme, sayma ve sayısal yöntem.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
// [lo, hi] aralığında işaret değiştiren g'nin kökü (ikiye bölme)
const kok = (g, lo, hi) => { let a = lo, b = hi; const isa = Math.sign(g(a)) || 1; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (Math.sign(g(m)) === isa) a = m; else b = m; } return (a + b) / 2; };
const integral = (g, a, b, n = 4000) => { const h = (b - a) / n; let t = g(a) + g(b); for (let i = 1; i < n; i++) t += (i % 2 ? 4 : 2) * g(a + i * h); return (t * h) / 3; };
const turev = (g, x, h = 1e-4) => (g(x + h) - g(x - h)) / (2 * h);
// g'yi [a, b] üzerinde en büyük yapan x (kaba tarama + üçe bölme)
const enBuyuk = (g, a, b) => { let bx = a, bv = -Infinity; for (let i = 0; i <= 2000; i++) { const x = a + ((b - a) * i) / 2000, t = g(x); if (t > bv) { bv = t; bx = x; } } let lo = Math.max(a, bx - (b - a) / 2000), hi = Math.min(b, bx + (b - a) / 2000); for (let i = 0; i < 100; i++) { const p = lo + (hi - lo) / 3, q = hi - (hi - lo) / 3; if (g(p) < g(q)) lo = p; else hi = q; } return (lo + hi) / 2; };
// terimler tek tek üretilip sayılır ve toplanır
const art = (a, d, n) => { const l = [a]; while (l.length < n) l.push(l[l.length - 1] + d); return l; };
const geo = (a, r, n) => { const l = [a]; while (l.length < n) l.push(l[l.length - 1] * r); return l; };
const son = (l) => l[l.length - 1], tp = (l) => l.reduce((a, b) => a + b, 0);
S["mat-12-dizi-oruntu-kolay"] = (s) => {
  if (s.kurgu === 1) { for (let d = 0; d < 100; d++) if (son(art(s.u, d, s.q - s.p + 1)) === s.w) return d; return NaN; }
  if (s.kurgu === 2) { const a = s.k * s.m ** 2, c = s.k * s.n ** 2; return yuv(kok((x) => x / a - c / x, 0.01, 9999), 4); }
  if (s.kurgu === 3) { let t = 0; for (let i = 0; i < s.n; i++) for (let j = 0; j < s.n + s.c; j++) t++; return t; }
  if (s.kurgu === 4) return son(art(s.h, s.e, s.n));
  return son(geo(s.a, s.r, s.n));
};
S["mat-12-dizi-toplam-uygulama"] = (s) => {
  if (s.kurgu === 1) { for (let n = 2; n < 200; n++) if (Math.abs(tp(art(s.a, (s.z - s.a) / (n - 1), n)) - s.S) < 1e-6) return n; return NaN; }
  if (s.kurgu === 2) { let t = 0; for (let x = s.k * s.p; x < s.k * s.q + 1; x++) if (x % s.k === 0) t += x; return t; }
  if (s.kurgu === 3) return tp(geo(s.a, s.r, s.n));
  if (s.kurgu === 4) return 3 * son(geo(s.a, 0.5, s.n));
  return tp(art(s.a, -s.d, s.n));
};
S["mat-12-dizi-oruntu-zor"] = (s) => {
  if (s.kurgu === 1) return yuv(kok((x) => tp(art(x, -s.d, s.n)) - (s.n - 2) * 180, 0, 400), 4);
  if (s.kurgu === 2) { for (let d = 1; d < 200; d++) { const l = art(s.a, d, 40); if (l[s.p - 1] ** 2 === l[0] * l[s.q - 1]) return l[s.n - 1]; } return NaN; }
  if (s.kurgu === 3) { let t = 0; for (let k = s.m; k <= s.n; k++) t += 1 / (k * (k + 1)); return t; }
  if (s.kurgu === 4) { let x = 0; for (let i = 0; i < s.n; i++) x = x / s.r + s.D; return yuv(x, 6); }
  let t = 0; for (let k = s.p; k <= s.n; k++) t += k * k; return t;
};
const Sn = (s, k) => s.A * k * k + s.B * k;
const cop = (k) => { let t = 1; for (let i = 0; i < k; i++) t += 3; return t; };
const sier = (n) => { let l = 1, a = 1; for (let i = 0; i < n; i++) { a = (a / l / 4) * 3 * l; l *= 3; } return [l, a]; };
S["yazili-mat-12-dizi-oruntu"] = { parts: {
  0: (s) => (s.kurgu === 1 ? cop(s.n) : s.kurgu === 2 ? sier(s.n)[0] : s.kurgu === 3 ? son(geo(s.a, 0.5, s.n)) : s.kurgu === 4 ? son(art(s.a, s.d, s.n)) : Sn(s, 1)),
  1: (s) => (s.kurgu === 1 ? [...Array(99).keys()].find((k) => cop(k) === 3 * s.m + 1) : s.kurgu === 2 ? s.A * sier(2)[1] : s.kurgu === 3 ? tp(geo(s.a, 0.5, s.n)) : s.kurgu === 4 ? tp(art(s.a, s.d, s.n)) : Sn(s, 5) - 2 * Sn(s, 4) + Sn(s, 3)),
  2: (s) => (s.kurgu === 1 ? tp(Array.from({ length: s.n }, (_, i) => cop(i + 1))) : s.kurgu === 2 ? sier(s.n)[1] : s.kurgu === 3 ? tp(geo(s.a, 0.5, s.n).map((e) => e ** 3)) : s.kurgu === 4 ? art(s.a, s.d, 60).indexOf(s.a + (s.m - 1) * s.d) + 1 : Sn(s, s.n) - Sn(s, s.n - 1)),
} };
module.exports = S;
