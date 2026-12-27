// Matematik · questions/matematik-11-mutlak-atolye.js için bağımsız çözümler: kapalı formül yerine deneme, sayma ve sayısal yöntem.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
// [lo, hi] aralığında işaret değiştiren g'nin kökü (ikiye bölme)
const kok = (g, lo, hi) => { let a = lo, b = hi; const isa = Math.sign(g(a)) || 1; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (Math.sign(g(m)) === isa) a = m; else b = m; } return (a + b) / 2; };
const integral = (g, a, b, n = 4000) => { const h = (b - a) / n; let t = g(a) + g(b); for (let i = 1; i < n; i++) t += (i % 2 ? 4 : 2) * g(a + i * h); return (t * h) / 3; };
const turev = (g, x, h = 1e-4) => (g(x + h) - g(x - h)) / (2 * h);
// g'yi [a, b] üzerinde en büyük yapan x (kaba tarama + üçe bölme)
const enBuyuk = (g, a, b) => { let bx = a, bv = -Infinity; for (let i = 0; i <= 2000; i++) { const x = a + ((b - a) * i) / 2000, t = g(x); if (t > bv) { bv = t; bx = x; } } let lo = Math.max(a, bx - (b - a) / 2000), hi = Math.min(b, bx + (b - a) / 2000); for (let i = 0; i < 100; i++) { const p = lo + (hi - lo) / 3, q = hi - (hi - lo) / 3; if (g(p) < g(q)) lo = p; else hi = q; } return (lo + hi) / 2; };
// tam sayılar taranır, kökler ikiye bölmeyle bulunur, alanlar ızgara toplamı yerine şerit toplamıyla hesaplanır
const say = (g, a = -400, b = 400) => { let n = 0; for (let x = a; x <= b; x++) if (g(x)) n++; return n; };
const kokler = (g, a, b, n = 4001) => { const l = []; for (let i = 0; i < n; i++) { const p = a + ((b - a) * i) / n, q = a + ((b - a) * (i + 1)) / n; if (g(p) * g(q) < 0) l.push(kok(g, p, q)); } return l; };
const A = Math.abs, daire = (L, p, q) => { let en = Infinity; for (let k = -2; k <= 2; k++) en = Math.min(en, A(p - q + k * L)); return en; };
S["mat-11-mutlak-atolye-kolay"] = (s) => {
  if (s.kurgu === 1) return yuv(A(Math.sqrt(s.N) - s.m) + A(Math.sqrt(s.N) - s.n), 6);
  if (s.kurgu === 2) return yuv(-kok((x) => A(x) + A(s.k * x) - s.m * x - (s.k + 1 + s.m) * s.t, -500, 0), 4);
  if (s.kurgu === 3) return daire(s.L, s.p, s.q);
  if (s.kurgu === 4) { let e = -Infinity, x0; for (let x = -100; x <= 100; x++) { const y = s.h - A(x - s.a); if (y > e) { e = y; x0 = x; } } return x0 + e; }
  for (let x = s.g + 1; ; x++) if (s.P - s.k * A(x - s.g) === s.P - s.k * s.d) return x;
};
S["mat-11-mutlak-atolye-orta"] = (s) => {
  if (s.kurgu === 1) { const b = s.a + (s.k * s.k - 1) * s.t, l = kokler((x) => A(x - s.a) - s.k * A(x - b), s.a - 200.137, s.a + 300.211); return yuv(l[1] - l[0], 3); }
  if (s.kurgu === 2) { let e = -Infinity; for (const p of [s.s, -s.s]) for (const q of [s.d, -s.d]) e = Math.max(e, (p + q) / 2); return e; }
  if (s.kurgu === 3) return yuv(kok((x) => A(x - s.a) + A(x - s.a - s.w) - s.w - 2 * s.e, s.a + s.w, 200), 4);
  if (s.kurgu === 4) { const L = (s.u + s.w) * s.t, l = kokler((t) => A(L - s.w * t - s.u * t) - (s.u + s.w) * s.n, 0.0131, 60.0177); return yuv(l[1], 3); }
  return say((x) => A(x - s.a) <= s.b && A(x - s.a - s.e) <= s.d);
};
S["mat-11-mutlak-atolye-zor"] = (s) => {
  if (s.kurgu === 1) { const g = (x) => A(x - s.a) - A(x - s.a - s.w); return say((k) => { for (let x = -100; x <= 100; x += 0.5) if (g(x) === k) return true; return false; }, -60, 60); }
  if (s.kurgu === 2) { let e = Infinity; for (let i = -100; i <= 400; i++) { const x = i / 10; e = Math.min(e, s.p * A(x) + s.q * A(x - s.x) + s.r * A(x - s.x - s.e)); } return yuv(e, 4); }
  if (s.kurgu === 3) return yuv(integral((x) => (2 * (s.c - A(x))) / s.k, -s.c, 0) + integral((x) => (2 * (s.c - A(x))) / s.k, 0, s.c), 4);
  if (s.kurgu === 4) return say((x) => A(A(x - s.a) - s.b) < s.c);
  const l = kokler((x) => x * A(x - s.a) - s.n * (s.n - s.a), -50.0133, 60.0171); return l.length === 1 ? yuv(l[0], 3) : NaN;
};
const puan = (s) => (x) => Math.max(0, s.P - s.k * A(x - s.g)), gel = (s) => (t) => s.k * A(t - s.a) + s.c, ve = (s) => (x) => A(x - s.a) + s.c, bis = (s) => (t) => A((s.u + s.w) * s.t - s.u * t - s.w * t);
S["yazili-mat-11-mutlak-atolye"] = { parts: {
  0: (s) => yuv([() => puan(s)(s.g - s.d), () => daire(s.L, s.p, s.q), () => gel(s)(0), () => { const l = kokler((x) => ve(s)(x) - s.c - s.e, -40.0131, 60.0173); return l[1] - l[0]; }, () => bis(s)(s.z)][s.kurgu - 1](), 3),
  1: (s) => yuv([() => { for (let x = s.g + 1; ; x++) if (puan(s)(x) === s.P - s.k * s.e) return x; }, () => { let e = 0; for (let x = 0; x < s.L; x++) e = Math.max(e, daire(s.L, 0, x)); return e; }, () => { let e = Infinity; for (let t = 0; t <= 2 * s.a + 4; t++) e = Math.min(e, gel(s)(t)); return e; }, () => integral((x) => s.c + s.e - ve(s)(x), s.a - s.e, s.a) + integral((x) => s.c + s.e - ve(s)(x), s.a, s.a + s.e), () => { for (let t = 0; ; t++) if (bis(s)(t) === 0) return t; }][s.kurgu - 1](), 3),
  2: (s) => yuv([() => say((x) => puan(s)(x) > 0, 0, 900), () => { let e = 0, m; for (let x = 0; x < s.L; x++) if (daire(s.L, s.p, x) > e) { e = daire(s.L, s.p, x); m = x; } return m; }, () => { for (let t = 1; ; t++) if (gel(s)(t) === gel(s)(0)) return t; }, () => ve(s)(s.x), () => { let c = 0; for (let t = 0; ; t++) if (bis(s)(t) === (s.u + s.w) * s.n && ++c === 2) return t; }][s.kurgu - 1](), 3),
} };
module.exports = S;
