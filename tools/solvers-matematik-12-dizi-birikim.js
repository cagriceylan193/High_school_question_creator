// Matematik · questions/matematik-12-dizi-birikim.js için bağımsız çözümler: kapalı formül yerine deneme, sayma ve sayısal yöntem.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
// [lo, hi] aralığında işaret değiştiren g'nin kökü (ikiye bölme)
const kok = (g, lo, hi) => { let a = lo, b = hi; const isa = Math.sign(g(a)) || 1; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (Math.sign(g(m)) === isa) a = m; else b = m; } return (a + b) / 2; };
const integral = (g, a, b, n = 4000) => { const h = (b - a) / n; let t = g(a) + g(b); for (let i = 1; i < n; i++) t += (i % 2 ? 4 : 2) * g(a + i * h); return (t * h) / 3; };
const turev = (g, x, h = 1e-4) => (g(x + h) - g(x - h)) / (2 * h);
// g'yi [a, b] üzerinde en büyük yapan x (kaba tarama + üçe bölme)
const enBuyuk = (g, a, b) => { let bx = a, bv = -Infinity; for (let i = 0; i <= 2000; i++) { const x = a + ((b - a) * i) / 2000, t = g(x); if (t > bv) { bv = t; bx = x; } } let lo = Math.max(a, bx - (b - a) / 2000), hi = Math.min(b, bx + (b - a) / 2000); for (let i = 0; i < 100; i++) { const p = lo + (hi - lo) / 3, q = hi - (hi - lo) / 3; if (g(p) < g(q)) lo = p; else hi = q; } return (lo + hi) / 2; };
// diziler terim terim yazılır; toplamlar tek tek eklenir
const yaz_ = (a, ileri, n) => { const l = [a]; while (l.length < n) l.push(ileri(l[l.length - 1], l)); return l; };
const top_ = (l) => l.reduce((x, y) => x + y, 0);
S["mat-12-dizi-terim-kolay"] = (s) => {
  if (s.kurgu === 1) return yaz_(s.a + s.b, (x) => x + s.a, s.n).pop();
  if (s.kurgu === 2) return yaz_(s.a, (x) => x * s.r, s.n).pop();
  if (s.kurgu === 3) { let c = s.k; for (let i = 2; i <= s.n; i++) c += s.k - 1; return c; }
  if (s.kurgu === 4) return yaz_(s.a, (x) => x + s.d, s.n).pop();
  const l = [s.p, s.q]; while (l.length < s.n) l.push(l[l.length - 1] + l[l.length - 2]); return l.pop();
};
S["mat-12-dizi-toplam-formul"] = (s) => {
  if (s.kurgu === 1) { const T = (n) => s.a * n * n + s.b * n; let l = []; for (let i = 1; i <= s.n; i++) l.push(T(i) - top_(l)); return l.pop(); }
  if (s.kurgu === 2) { const l = []; for (let i = 1; i <= s.n; i++) l.push(s.c * (s.r ** i - 1) - top_(l)); return l.pop(); }
  if (s.kurgu === 3) return top_(yaz_(s.a, (x) => x + s.d, s.m + s.k).slice(s.m));
  if (s.kurgu === 4) { let t = 0; for (let k = 1; k <= s.n; k++) t += s.p * k + s.q; return t; }
  const A = 2 * s.x + 8 * s.d, B = 2 * s.x + 14 * s.d; for (let x = -50; x < 100; x++) for (let d = -20; d < 40; d++) { const l = yaz_(x, (q) => q + d, Math.max(11, s.n)); if (l[2] + l[6] === A && l[4] + l[10] === B) return l[s.n - 1]; }
};
S["mat-12-dizi-karma-zor"] = (s) => {
  if (s.kurgu === 1) { for (let r = 2; r < 30; r++) { const t = [s.g, s.g * r, s.g * r * r - s.m]; if (t[1] - t[0] === t[2] - t[1]) return top_(t); } }
  if (s.kurgu === 2) return top_(yaz_(s.a, (x) => x + s.d, s.n).map((r) => 3 * r));
  if (s.kurgu === 3) { let c = 0; for (let i = 1; i <= s.N; i++) if ((i % s.p === 0) !== (i % s.q === 0)) c++; return c; }
  if (s.kurgu === 4) { let y = s.a, t = s.a; while (t < s.T) { y += 2 * s.a; t += y; } return y; }
  for (let a = 1; a < 60; a++) for (let r = 1; r < 12; r++) { const l = yaz_(a, (x) => x * r, 7); if (top_(l.slice(0, 3)) === s.S3 && top_(l.slice(0, 6)) === s.S6) return l[6]; }
};
S["yazili-mat-12-dizi-iki-plan"] = { parts: { 0: (s) => top_(yaz_(s.a, (x) => x + s.d, s.n)), 1: (s) => top_(yaz_(s.b, (x) => x + x, s.n)), 2: (s) => { let A = s.a, B = s.b, i = 1; while (B <= A) { A += s.d; B *= 2; i++; } return i; } } };
module.exports = S;
