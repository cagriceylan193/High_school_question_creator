// Matematik · questions/matematik-11-dort-islem-durum.js için bağımsız çözümler: kapalı formül yerine sayma, tarama ve adım adım benzetme.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
// [lo, hi] aralığında işaret değiştiren g'nin kökü (ikiye bölme)
const kok = (g, lo, hi) => { let a = lo, b = hi; const isa = Math.sign(g(a)) || 1; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (Math.sign(g(m)) === isa) a = m; else b = m; } return (a + b) / 2; };
// tek tepeli g'nin [a, b] üzerindeki en küçük değeri (üçe bölme)
const enKucuk = (g, a, b) => { for (let i = 0; i < 300; i++) { const p = a + (b - a) / 3, q = b - (b - a) / 3; if (g(p) < g(q)) b = q; else a = p; } return g((a + b) / 2); };

S["mat-11-dort-islem-durum-kolay"] = (s) => {
  if (s.kurgu === 1) { let alan = s.q * (s.c * s.t + s.d) - s.a * s.t, nufus = s.d; for (let i = 0; i < s.t; i++) { alan += s.a; nufus += s.c; } return yuv(alan / nufus); }
  if (s.kurgu === 2) { let n = 0; for (let t = 0; t <= 60; t++) if (t >= s.p && t <= s.p + s.e && t >= s.p + s.r && t <= s.p + s.e + s.s) n++; return n; }
  if (s.kurgu === 3) { // dişleri say: B ve D'den geçen diş sayısı kendi dişine bölünür
    const B = (s.x * s.m * s.b) / s.b; return (B * s.n * s.d) / s.d; }
  if (s.kurgu === 4) { let top = 0; for (let i = 0; i < s.a * s.n + s.b; i++) top += s.n + s.c; return top; }
  { let saat = s.h; for (let i = 0; i < s.a; i++) saat++; for (let i = 0; i < s.d; i++) saat--; return saat; }
};
S["mat-11-dort-islem-durum-orta"] = (s) => {
  if (s.kurgu === 1) { let x = 1; while ((s.F + s.c * x) / x > s.c + s.k + 1e-9) x++; return x; }
  if (s.kurgu === 2) { const T = (60 * s.k * s.x) / s.v + s.m; return yuv(kok((x) => (60 * (s.k * x)) / s.v + s.m - T, 0, 1000), 4); }
  if (s.kurgu === 3) { const T = (x) => (s.a + x) * (s.b * (s.a + s.s) - s.b * x); for (let x = 0; x <= s.s; x++) if (x !== s.p && T(x) === T(s.p)) return x; }
  if (s.kurgu === 4) { const n = [s.n1, s.n2, s.n3, s.n4, s.n5], d = [0, s.d1, s.d2, s.d3, s.d4]; const su = n.map((m, i) => (s.t - d[(s.j + i) % 5]) * m); return Math.max(...su.map((v, i) => v / n[i])); }
  { const H = 400 + s.D, h = (t) => (t <= s.p ? 400 + (s.D * t) / s.p : H - (s.D * (t - s.p)) / s.q), sic = (y) => s.Ts - 2 + ((y - 400) * (s.Ts - H / 200 - (s.Ts - 2))) / (H - 400), T = s.Ts - (400 + (s.D * s.k) / 4) / 200;
    const t1 = kok((t) => sic(h(t)) - T, 0, s.p), t2 = kok((t) => sic(h(t)) - T, s.p, s.p + s.q); return yuv(t2 - t1, 4); }
};
S["mat-11-dort-islem-durum-zor"] = (s) => {
  if (s.kurgu === 1) return yuv(enKucuk((v) => (s.D / v) * ((s.vs * s.vs) / s.m + (v * v) / s.m), 1, 500), 4);
  if (s.kurgu === 2) { const f = (x) => (x - s.c) / s.s, g = (e) => (s.s - s.h) * e - s.c, L = 50 * s.n * s.h + 2 * s.c; return yuv(kok((x) => x - g(f(x)) - L, 0, 1e6), 4); }
  if (s.kurgu === 3) { const p = (2 * s.a * s.m * s.u) / s.u, k = (s.F + s.a * s.u * s.u - s.F) / (s.u * s.u); return yuv(-enKucuk((x) => -(p * x - (k * x * x + s.F)), 0, 100), 4); }
  if (s.kurgu === 4) { const A = s.w * (s.N + s.D * s.y0) - (s.w * s.D + 10 * s.e) * s.y0, B = s.w * s.D + 10 * s.e; return yuv(kok((t) => (A + B * t) / (s.N + s.D * t) - s.w, 0, 1000), 4); }
  { const R = (T) => s.M - (T - s.o) ** 2, f = (t) => R(s.T0 + s.k * t), L = s.M - s.d * s.d; let n = 0; const h = 0.001; for (let i = 0; i < 200000; i++) if (f((i + 0.5) * h) >= L) n++; return yuv(n * h, 2); }
};
S["yazili-mat-11-dort-islem-durum"] = { parts: (() => {
  const boy = (s) => s.k * (s.a * s.a - s.e * s.e) * 4;
  return {
    0: (s) => yuv([() => s.a + s.e, () => (s.a * s.t * 1) / 3, () => s.r * s.n1 + s.r * s.n2, () => { let y = 0; for (let i = 0; i < 2; i++) for (let j = 0; j < 1; j++) y += 0.75 * s.h * s.h; return y; }, () => { let n = 0; for (let i = 0; i < s.a + s.p; i++) n += s.a - s.p; return n; }][s.kurgu - 1](), 4),
    1: (s) => yuv([() => boy(s) / (s.a + s.e) + boy(s) / (s.a - s.e), () => s.p * ((s.a * s.t) / 3) + 5 * s.F, () => s.r * s.n1 + 10 * s.x + 10 * s.w - (s.r * s.n1 + 10 * s.x + 10 * s.w - 10 * s.q), () => 1.5 * (s.c * s.t) ** 2, () => s.a * s.a - (s.a + s.q) * (s.a - s.q)][s.kurgu - 1](), 4),
    2: (s) => yuv([() => { const t = boy(s) / (s.a + s.e); return boy(s) - s.a * t; }, () => kok((t) => s.p * ((s.a * t) / 3) + 5 * s.F - ((s.p * s.a * s.z) / 3 + 5 * s.F), 0, 999), () => (s.r * (s.n1 + s.n2)) / (s.n1 + s.n2), () => kok((t) => 1.5 * (s.c * t) ** 2 - 1.5 * (s.c * s.z) ** 2, 0, 999), () => { let x = 0; while ((s.a + x + 1) * (s.a - x - 1) >= s.a * s.a - s.z * s.z - s.z) x++; return x; }][s.kurgu - 1](), 4),
  };
})() };
module.exports = S;
