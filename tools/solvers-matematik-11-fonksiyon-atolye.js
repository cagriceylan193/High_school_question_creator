// Matematik · questions/matematik-11-fonksiyon-atolye.js için bağımsız çözümler: kapalı formül yerine deneme, sayma ve sayısal yöntem.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
// [lo, hi] aralığında işaret değiştiren g'nin kökü (ikiye bölme)
const kok = (g, lo, hi) => { let a = lo, b = hi; const isa = Math.sign(g(a)) || 1; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (Math.sign(g(m)) === isa) a = m; else b = m; } return (a + b) / 2; };
const integral = (g, a, b, n = 4000) => { const h = (b - a) / n; let t = g(a) + g(b); for (let i = 1; i < n; i++) t += (i % 2 ? 4 : 2) * g(a + i * h); return (t * h) / 3; };
const turev = (g, x, h = 1e-4) => (g(x + h) - g(x - h)) / (2 * h);
// g'yi [a, b] üzerinde en büyük yapan x (kaba tarama + üçe bölme)
const enBuyuk = (g, a, b) => { let bx = a, bv = -Infinity; for (let i = 0; i <= 2000; i++) { const x = a + ((b - a) * i) / 2000, t = g(x); if (t > bv) { bv = t; bx = x; } } let lo = Math.max(a, bx - (b - a) / 2000), hi = Math.min(b, bx + (b - a) / 2000); for (let i = 0; i < 100; i++) { const p = lo + (hi - lo) / 3, q = hi - (hi - lo) / 3; if (g(p) < g(q)) lo = p; else hi = q; } return (lo + hi) / 2; };
// fonksiyonlar adım adım uygulanır; tersler ve kökler ikiye bölmeyle, sayımlar tek tek, alan toplanarak bulunur
S["mat-11-fonksiyon-atolye-kolay"] = (s) => {
  if (s.kurgu === 1) { const f = { [s.a]: s.q, [s.a + 1]: s.r, [s.a + 2]: s.p }, g = { [s.p]: s.w, [s.q]: s.x, [s.r]: s.z }; return g[f[s.a]] + g[f[s.a + 2]]; }
  if (s.kurgu === 2) { let e = 0; for (let x = -200; x <= 200; x++) if (x * x - (s.p + s.q) * x + s.p * s.q === 0) e = x; return e; }
  if (s.kurgu === 3) { const f = (x) => (x === s.p ? s.q : NaN); return f(-(-s.p)) + s.c; }
  if (s.kurgu === 4) { const h = [0, s.a, s.b, s.c].reduce((l, d) => l.concat(l[l.length - 1] + d), [s.h]).slice(1); return yuv((h[3] - h[1]) / (3 * s.t - s.t), 6); }
  { let e = 0; for (let v = -s.m; v <= s.M; v++) e = Math.max(e, Math.abs(v) + s.c); return e; }
};
S["mat-11-fonksiyon-atolye-orta"] = (s) => {
  if (s.kurgu === 1) return yuv((s.a * 1e13 + s.b) / (s.c * 1e13 - s.d), 6);
  if (s.kurgu === 2) return yuv(kok((x) => turev((t) => s.a * t * t - 2 * s.a * s.p * t + s.c, x), -99, 199), 3);
  if (s.kurgu === 3) { const x = kok((x) => x + 1 / x - s.t, 1, 99); return yuv(x * x + 1 / (x * x) + s.c, 5); }
  if (s.kurgu === 4) { const f = (x) => s.a * x - s.k * (s.a - 1); return yuv(kok((t) => f(f(f(t))) - t, -500, 500), 4); }
  { let n = 0; const git = (i, d) => { if (i === s.k) { if (d.has(0)) n++; return; } for (let j = 0; j < s.n; j++) if (!d.has(j)) { d.add(j); git(i + 1, d); d.delete(j); } }; git(0, new Set()); return n; }
};
S["mat-11-fonksiyon-atolye-zor"] = (s) => {
  if (s.kurgu === 1) { let f = s.k; for (let n = 1; n < 2 * s.m + 1; n++) f = s.a * n + s.b - f; return f; }
  if (s.kurgu === 2) { const b = kok((b) => { let t = 1; for (let i = 0; i < s.m; i++) t *= b; return t - Math.pow(s.b, s.m); }, 0, 50); let t = 1; for (let i = 0; i < s.n; i++) t *= b; return yuv(t, 3); }
  if (s.kurgu === 3) { let n = 0; for (let x = -200; x <= 200; x++) if (s.N - (x * x - 2 * s.h * x + s.h * s.h) >= 0) n++; return n; }
  if (s.kurgu === 4) return yuv([[-s.a - s.k, -s.a], [-s.a, 0], [0, s.a], [s.a, s.a + s.k]].reduce((t, [p, q]) => t + integral((x) => s.k - Math.abs(Math.abs(x) - s.a), p, q), 0), 4);
  { const f = (n) => (n === 1 ? s.c : n % 2 ? f((n - 1) / 2) + s.b : f(n / 2) + s.a); return f(16 + 8 * s.p + 4 * s.q + 2 * s.r + s.t); }
};
S["yazili-mat-11-fonksiyon-atolye"] = { parts: (() => {
  const f1 = (s) => (x) => s.h + s.b * s.t - s.b * x, g1 = (s) => (x) => s.h + s.d * s.t - s.d * x, son = (s) => kok(f1(s), 0, 999);
  const sif = (s) => (x) => { let r = x + s.k; while (r > 26) r -= 26; return r; };
  const yk = (s) => { const p = s.H / s.a, q = p + s.c, r = q + s.H / s.d; return { r, h: (t) => (t < p ? (s.H * t) / p : t < q ? s.H : (s.H * (r - t)) / (r - q)) }; };
  const T = (s) => (t) => 20 + s.a * Math.min(t, s.n), g = (h) => 63 - 2 * h;
  return {
    0: (s) => yuv([() => kok((x) => f1(s)(x) - g1(s)(x), 0, 999), () => sif(s)(s.x), () => yk(s).h(1) - yk(s).h(0), () => T(s)(s.t), () => g((s.n * s.h) / s.n)][s.kurgu - 1](), 4),
    1: (s) => yuv([() => son(s), () => { for (let x = 1; x <= 26; x++) if (sif(s)(x) === s.z) return x; }, () => yk(s).h(yk(s).r - s.H / s.d / 2), () => T(s)(s.n + s.k), () => { let t = 0; for (let i = 0; i < s.n; i++) t += g(s.h); return t; }][s.kurgu - 1](), 4),
    2: (s) => yuv([() => g1(s)(son(s)), () => { for (let e = 1; e < 26; e++) { let ok = true; for (let x = 1; x <= 26; x++) if (((sif(s)(sif(s)(x)) + e - 1) % 26) + 1 !== x) ok = false; if (ok) return e; } }, () => { const { h, r } = yk(s); return kok((t) => h(t) - s.H / 2, s.H / s.a + s.c / 2, r) - kok((t) => h(t) - s.H / 2, 0, s.H / s.a + s.c / 2); }, () => kok((t) => T(s)(t) - (T(s)(99) - s.a * s.k), 0, s.n), () => kok((h) => g(h) - (63 - 2 * s.z), 0, 60)][s.kurgu - 1](), 4),
  };
})() };
module.exports = S;
