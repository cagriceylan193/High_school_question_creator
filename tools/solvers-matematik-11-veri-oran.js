// Matematik · questions/matematik-11-veri-oran.js için bağımsız çözümler: tarama, deneme, adım adım ilerletme ve sayısal arama.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
const aralik = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
const tara = (kosul, a = 0, b = 5000, adim = 1) => { for (let i = 0; a + i * adim <= b + 1e-9; i++) { const t = a + i * adim; if (kosul(t)) return yuv(t); } return NaN; };
const esit = (x, y) => Math.abs(x - y) < 1e-7;
const dizi = (s, ad, n) => Array.from({ length: n }, (_, i) => s[ad + i]);
// artan g'nin sıfırı (ikiye bölme)
const kok = (g, a, b) => { for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (g(m) < 0) a = m; else b = m; } return (a + b) / 2; };
S["mat-11-veri-oran-kolay"] = (s) => {
  if (s.kurgu === 1) { const m = dizi(s, "m", 5), p = dizi(s, "p", 5); return tara((b) => m.some((v, i) => p[i] <= b * v + 1e-9), 0, 60, 0.5); }
  if (s.kurgu === 2) { const a = dizi(s, "a", 4), b = dizi(s, "b", 4); return tara((k) => a.every((v, i) => v * k >= b[i] - 1e-9), 1, 20, 0.5); }
  if (s.kurgu === 3) { const ort = (x) => { let y = s.c; for (let i = 0; i < x; i++) y += s.m; return y / x; }; return yuv(ort(s.a) - ort(s.a * s.h), 4); }
  if (s.kurgu === 4) { let yol = 0; for (let t = 0; t < 3600; t++) yol += (s.w * s.t) / s.t; return yuv(yol / 1000); }
  { const t = dizi(s, "t", 5), h = dizi(s, "h", 5); return tara((v) => [0, 1, 2, 3].every((i) => h[i] + v * (t[i + 1] - t[i]) >= h[i + 1] - 1e-9), 0, 40); }
};
S["mat-11-veri-oran-orta"] = (s) => {
  if (s.kurgu === 1) { const haftalikKg = Math.round((7 * s.m) / 100 * 100) / 100; return yuv(tara((g) => esit((g * 7) / 100, haftalikKg), 0, 200)); }
  if (s.kurgu === 2) { const oran = (V) => Math.round((s.i / 10 + (20 * s.q) / V) * 100) / 100, M = (V) => oran(V) * V; return yuv(kok((d) => M(s.V1) + d * (s.V2 - s.V1) - M(s.V2), 0, 100), 4); }
  if (s.kurgu === 3) { const V = s.a + s.k * s.g, b = s.a + (s.k - 1) * s.g, hA = (V - s.a) / s.T, hB = (V - b) / s.T; return tara((k) => esit(hB * k, hA), 0, 20, 0.5); }
  if (s.kurgu === 4) { const ort = Math.round((10 * (s.p * s.t1 + s.q * s.t2)) / (s.t1 + s.t2)); return tara((v) => { let n = 0; for (let h = 0; h < s.t1 + s.t2; h++) n += h < s.t1 ? 10 * s.p : v; return esit(n / (s.t1 + s.t2), ort); }, 0, 500); }
  { const d = (100 * s.L) / s.c, cA = (s.L / d) * 100, cB = cA - s.f; return yuv(kok((km) => (cB * km) / 100 - s.L, 0, 100000), 4); }
};
S["mat-11-veri-oran-zor"] = (s) => {
  if (s.kurgu === 1) { const x2 = s.x1 + s.d, y1 = 10 * s.n + s.m * s.x1, y2 = 10 * s.n + s.m * x2, m = (y2 - y1) / s.d, c = y1 - m * s.x1; return tara((x) => (c + m * x) / x < s.m + s.r - 1e-9, 1, 2000); }
  if (s.kurgu === 2) { const F = (C) => 1.8 * C + 32, A = (C) => s.a * C, B = (C) => s.b * F(C); return yuv(B(20 + s.D) - B(20) - (A(20 + s.D) - A(20)), 4); }
  if (s.kurgu === 3) { const u = (s.n5 - s.n0) / 5, v = (s.a5 - s.a0) / 5; return tara((t) => esit((s.a0 + v * t) / (s.n0 + u * t), s.r), 0, 100, 0.5); }
  if (s.kurgu === 4) { const B = s.a * s.t1 + s.b * s.w, vana = s.a - s.b; let su = B, t = 0; while (su > 1e-9) { su -= vana / 100; t++; } return yuv(t / 100, 2); }
  { const L1 = s.k * s.z + s.k * s.p, L2 = L1 + s.k * s.d, e = (L2 - L1) / s.d, L0 = L1 - e * s.p; return yuv(kok((m) => L0 + e * m - 2 * L0, 0, 100), 4); }
};
const yazi = (s, i) => {
  const k = s.kurgu;
  if (k === 1) { const t1 = s.w + s.a, t2 = t1 + s.d, y1 = s.r * s.a, y2 = s.r * (s.a + s.d), r = (y2 - y1) / (t2 - t1); return [() => r, () => tara((w) => esit(r * (t1 - w), y1), 0, t1, 0.5), () => { let n = 0; for (let dk = 1; dk <= t2; dk++) if (dk > t1 - y1 / r) n += r; return n / t2; }][i](); }
  if (k === 2) { const vA = s.c / (s.q * s.c), vB = s.e / (s.p * s.e); return [() => kok((d) => vA * d - 1, 0, 100), () => vB * 60, () => { let x = 0, z = 0; for (let m = 0; m < s.q * s.c; m++) { x += vA; z += vB; } return z - x; }][i](); }
  if (k === 3) { const aK = 10 * s.x, aL = 10 * s.b, nK = 100 * s.x * s.a, nL = 100 * s.b * (s.a + s.d); return [() => nK / aK, () => (nK + nL) / (aK + aL), () => tara((n) => esit((nK + n) / aK, (nL - n) / aL), 0, 20000)][i](); }
  if (k === 4) { const y = (kwh) => s.m * kwh + 10 * s.n, yz = (mwh) => y(1000 * mwh) / 100; return [() => yz(1) - yz(0), () => yz(0), () => yz(s.x / 10) * 100][i](); }
  { const e = (100 * 0 + (s.m * s.a + s.n) - s.n) / s.a, h = (x) => e * x + s.n, olc = [1, 2, 3, 4, 5, 6].map((x) => [x, s.m * x + s.n + s["e" + x]]); return [() => h(1) - h(0), () => h(6) / h(0), () => { let t = 0; for (let i = 1; i < 6; i++) t += olc[i][1] - olc[i - 1][1]; return t / 5; }][i](); }
};
S["yazili-mat-11-veri-oran"] = { parts: { 0: (s) => yuv(yazi(s, 0), 4), 1: (s) => yuv(yazi(s, 1), 4), 2: (s) => yuv(yazi(s, 2), 4) } };
module.exports = S;
