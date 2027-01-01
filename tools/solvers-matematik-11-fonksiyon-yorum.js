// Matematik · questions/matematik-11-fonksiyon-yorum.js için bağımsız çözümler: grafik köşelerden ara değerlenir, fonksiyonlar uygulanıp taranır.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
const ara = (P) => (x) => { for (let i = 1; i < P.length; i++) { const [a, b] = P[i - 1], [c, d] = P[i]; if (x >= a - 1e-9 && x <= c + 1e-9) return b + ((d - b) * (x - a)) / (c - a); } return NaN; };
const tam = (l, dx = 1) => ara(l.map((u, i) => [i * dx, u]));
const dizi = (s, p, n) => Array.from({ length: n }, (_, i) => s[p + i]);
const bir = (t, d) => d.reduce((l, x) => [...l, l[l.length - 1] + x], [t]);
const tara = (a, b, h = 0.01) => Array.from({ length: Math.round((b - a) / h) + 1 }, (_, i) => a + i * h);
const enb = (l) => Math.max(...l), enk = (l) => Math.min(...l);
// artan (ya da tek çözümlü) g için g(x) = y kökü
const kok = (g, y, a, b) => { let lo = a, hi = b; const art = g(b) > g(a); for (let i = 0; i < 100; i++) { const m = (lo + hi) / 2; if ((g(m) < y) === art) lo = m; else hi = m; } return (lo + hi) / 2; };
S["mat-11-fonksiyon-yorum-kolay"] = (s) => {
  if (s.kurgu === 1) { const f = (x) => s.m * x + s.n; return f(s.x) - s.a - f(s.x - s.a); }
  if (s.kurgu === 2) { const h = [-2, 0, 2, 2, 0, -2], xs = [0, s.p, s.p + 1, s.q - 1, s.q, 10], f = ara(xs.map((x, i) => [x, s.c + x + h[i]])); let n = 0; for (let x = 0.0005; x < 10; x += 0.001) if (f(x) - (s.c + x) > 0) n++; return Math.round(n / 1000); }
  if (s.kurgu === 3) { const H = bir(s.h, dizi(s, "d", 6)), f = tam(H); return yuv(kok(f, H[s.j], 0, 6) - kok(f, H[s.i], 0, 6), 5); }
  if (s.kurgu === 4) { const F = bir(s.b, dizi(s, "d", 5)); return enb(F.slice(1).map((x, i) => x - F[i])); }
  { const f = ara([[0, 0], [s.k * s.w, s.M], [8, s.z]]), g = (t) => s.m * f(s.k * t); let bx = 0; for (const t of tara(0, 8 / s.k, 0.001)) if (g(t) > g(bx)) bx = t; return yuv(bx + g(bx), 3); }
};
S["mat-11-fonksiyon-yorum-orta"] = (s) => {
  if (s.kurgu === 1) { const k = tam(dizi(s, "h", 5), 2), g = tam(dizi(s, "g", 5), 2), f = (x) => k(x) + g(x); return f(2 * s.j) - f(2 * s.i); }
  if (s.kurgu === 2) { const g = tam(bir(0, dizi(s, "d", 6))), G = g(s.j), h = (t) => s.T - s.k * g(t); return yuv(kok(h, s.T - s.k * G, 0, 6), 4); }
  if (s.kurgu === 3) { const P = [[0, s.q], [2, s.p + s.q], [3, s.q], [4, s.q + 1]], f = ara(P), g = ara(P.map(([x, y]) => [x + s.a, y + s.b])); for (let a = 0; a <= 8; a++) for (let b = -2; b <= 8; b++) if ([0, 1, 2, 3, 4].every((x) => g(x + a) === f(x) + b)) return a + b; }
  if (s.kurgu === 4) { const A = (r) => r * r, r = (t) => s.s * t; let t = 0; const h = 1e-5; for (let x = s.n - 1; x < s.n - h / 2; x += h) t += A(r(x + h)) - A(r(x)); return yuv(t, 3); }
  { const f = tam(dizi(s, "f", 9)), g = (x) => f(8 - x); return g(s.a) + g(s.b); }
};
S["mat-11-fonksiyon-yorum-zor"] = (s) => {
  if (s.kurgu === 1) { const f = tam(dizi(s, "a", 7)), g = tam(dizi(s, "b", 7)), l = tara(0, 6).map((x) => f(x) - g(x)); return yuv(enb(l) - enk(l), 6); }
  if (s.kurgu === 2) { const f = ara([[0, 0], [s.H / s.a, s.H], [12 - s.H / s.b, s.H], [12, 0]]); let n = 0; for (let t = 0.0005; t < 12; t += 0.001) if (s.c + s.k * f(t) >= s.c + s.k * s.L) n++; return yuv(n / 1000, 1); }
  if (s.kurgu === 3) { const F = bir(1, dizi(s, "d", 5)), f = tam(F), g = (x) => s.k * f(x - s.a); return yuv(kok(g, s.k * F[s.i], s.a, s.a + 5) + g(s.a + s.j), 5); }
  if (s.kurgu === 4) { let gelir = 0, maliyet = s.F; for (let i = 0; i < s.N - s.r * s.p; i++) { gelir += s.p; maliyet += s.c; } return gelir - maliyet; }
  { const f = tam(bir(0, dizi(s, "d", 8))); return enb([2, 3, 4, 5, 6, 7, 8].map((t) => f(t) - f(t - 2))); }
};
S["yazili-mat-11-fonksiyon-yorum"] = { parts: (() => {
  const depo = (s) => { const f = tam(bir(0, dizi(s, "p", 6))), g = tam(bir(0, dizi(s, "q", 6))); return (t) => f(t) - g(t); };
  const enDolu = (h) => { let b = 1; for (let t = 1; t <= 6; t++) if (h(t) > h(b)) b = t; return b; };
  const magaza = (s) => { const M0 = s.h + s.d0 + s.d1 + s.d2, f = tam([s.h, s.h + s.d0, s.h + s.d0 + s.d1, M0, M0 - s.e, M0 - 2 * s.e, M0 - 3 * s.e]); return (x) => f(x - s.a) + s.b; };
  const tepe = (g, a, b) => { let bx = a; for (const x of tara(a, b)) if (g(x) > g(bx)) bx = x; return bx; };
  const bos = (s) => { const f = tam(dizi(s, "y", 9)); return (x) => s.M - 5 * f(x); };
  const kargo = (s) => (n) => s.u + s.m * (s.s + n);
  const yakit = (s) => (t) => (s.k * s.s * t) / 100;
  return {
    0: (s) => yuv([() => depo(s)(s.a), () => kargo(s)(s.i + 8), () => magaza(s)(s.t + s.a), () => bos(s)(s.a), () => yakit(s)(s.t)][s.kurgu - 1](), 4),
    1: (s) => yuv([() => enDolu(depo(s)), () => { for (let n = 1; n <= 20; n++) if (kargo(s)(n) === s.u + s.m * (s.s + s.j + 9)) return n; }, () => tepe(magaza(s), s.a, s.a + 6), () => { const B = bos(s); let b = 0; for (let x = 0; x <= 8; x++) if (B(x) < B(b)) b = x; return b; }, () => kok(yakit(s), (s.k * s.s * s.n) / 100, 0, 20)][s.kurgu - 1](), 4),
    2: (s) => yuv([() => { const h = depo(s); return h(enDolu(h)) - h(6); }, () => kargo(s)(3 + s.w) - kargo(s)(3), () => { const g = magaza(s); return g(tepe(g, s.a, s.a + 6)); }, () => bos(s)(s.b) - bos(s)(s.a), () => s.f * yakit(s)(8) - s.f * yakit(s)(7)][s.kurgu - 1](), 4),
  };
})() };
module.exports = S;
