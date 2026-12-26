// Matematik · questions/matematik-12-cember-daire.js için bağımsız çözümler: kapalı formül yerine deneme, sayma ve sayısal yöntem.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
// [lo, hi] aralığında işaret değiştiren g'nin kökü (ikiye bölme)
const kok = (g, lo, hi) => { let a = lo, b = hi; const isa = Math.sign(g(a)) || 1; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (Math.sign(g(m)) === isa) a = m; else b = m; } return (a + b) / 2; };
const integral = (g, a, b, n = 4000) => { const h = (b - a) / n; let t = g(a) + g(b); for (let i = 1; i < n; i++) t += (i % 2 ? 4 : 2) * g(a + i * h); return (t * h) / 3; };
const turev = (g, x, h = 1e-4) => (g(x + h) - g(x - h)) / (2 * h);
// g'yi [a, b] üzerinde en büyük yapan x (kaba tarama + üçe bölme)
const enBuyuk = (g, a, b) => { let bx = a, bv = -Infinity; for (let i = 0; i <= 2000; i++) { const x = a + ((b - a) * i) / 2000, t = g(x); if (t > bv) { bv = t; bx = x; } } let lo = Math.max(a, bx - (b - a) / 2000), hi = Math.min(b, bx + (b - a) / 2000); for (let i = 0; i < 100; i++) { const p = lo + (hi - lo) / 3, q = hi - (hi - lo) / 3; if (g(p) < g(q)) lo = p; else hi = q; } return (lo + hi) / 2; };
const nokt = (a, R = 1, cx = 0, cy = 0) => [cx + R * Math.cos((a * Math.PI) / 180), cy + R * Math.sin((a * Math.PI) / 180)];
const aciD = (V, A, B) => { const p = [A[0] - V[0], A[1] - V[1]], q = [B[0] - V[0], B[1] - V[1]]; return (Math.acos((p[0] * q[0] + p[1] * q[1]) / Math.hypot(...p) / Math.hypot(...q)) * 180) / Math.PI; };
// π = 3 dünyasında yay ve dilim: küçük parçaların toplamı
const yayU = (R, a) => { let t = 0; for (let i = 0; i < 3600; i++) t += ((6 * R) / 360) * (a / 3600); return t; };
const dilimA = (R, a) => integral((r) => (6 * r * a) / 360, 0, R, 200);
S["mat-12-cember-aci-kolay"] = (s) => {
  if (s.kurgu === 1) return yuv(aciD(nokt(80), nokt(-90 - s.m), nokt(-90 + s.m)), 4);
  if (s.kurgu === 2) { const C = kok((t) => aciD(nokt(180), nokt(0), nokt(t)) - s.a, 1, 179); return yuv(aciD(nokt(0), nokt(180), nokt(C)), 3); }
  if (s.kurgu === 3) return yuv(kok((t) => aciD(nokt(0), [0, 0], nokt(t)) - s.a, 1, 179), 3);
  if (s.kurgu === 4) return yuv(2 * kok((t) => aciD([1 / Math.cos((t * Math.PI) / 180), 0], nokt(t), nokt(-t)) - s.p, 1, 89), 3);
  const k = 360 / (s.a + s.b + s.c); return yuv(aciD(nokt(k * (s.a + s.b)), nokt(0), nokt(k * s.a)), 4);
};
S["mat-12-daire-bolge-model"] = (s) => {
  if (s.kurgu === 1) return yuv(integral((r) => (6 * r * s.a) / 360, s.r, s.R, 200), 4);
  if (s.kurgu === 2) return yuv(yayU(s.L, 6 * s.t), 4);
  if (s.kurgu === 3) return yuv(dilimA(s.L, 360) - dilimA(s.L, 90), 4);
  if (s.kurgu === 4) return yuv(2 * s.L + yayU(s.r + s.w, 360) - 2 * s.L - yayU(s.r, 360), 4);
  const p = nokt(0, s.d / 2), q = nokt(90, s.d / 2); return yuv(dilimA(s.d / 2, 360) - Math.hypot(p[0] - q[0], p[1] - q[1]) ** 2, 4);
};
S["mat-12-cember-uzunluk-zor"] = (s) => {
  if (s.kurgu === 1) { const k = (L) => kok((z) => 2 * Math.sqrt(Math.max(0, s.R ** 2 - z * z)) - L, 0, s.R), L1 = Math.round(2 * Math.sqrt(s.R ** 2 - s.p ** 2)), L2 = Math.round(2 * Math.sqrt(s.R ** 2 - s.q ** 2)); return yuv(k(L1) + k(L2), 3); }
  if (s.kurgu === 2) return yuv(kok((R) => { const y = Math.sqrt(Math.max(0, R * R - s.h * s.h)), x = s.a + y; return x * x + s.h * s.h - R * R - s.t * s.t; }, s.h, 200), 3); // |PO|² − R² = t²
  if (s.kurgu === 3) return (s.r * (s.a + s.b + s.c + (s.a + s.c - s.b))) / 2;
  if (s.kurgu === 4) { const R = (s.M - s.m) / 2, P = [s.m + R, 0]; const t = kok((a) => { const T = nokt(a, R); return (P[0] - T[0]) * T[0] + (P[1] - T[1]) * T[1]; }, 0.001, 179.9), T = nokt(t, R); return yuv(Math.hypot(P[0] - T[0], P[1] - T[1]), 3); }
  // A(−a,0), B(b,0), C(0,c) noktalarından geçen çemberin merkezi: x = (b − a)/2, y aranır
  const x = (s.b - s.a) / 2, y = kok((q) => Math.hypot(x + s.a, q) - Math.hypot(x, q - s.c), -100, s.c); return yuv(dilimA(Math.hypot(x + s.a, y), 360), 3);
};
S["yazili-mat-12-daire-model"] = { parts: {
  0: (s) => yuv(yayU(s.R, s.a), 4), 1: (s) => yuv(dilimA(s.R, s.a), 4),
  2: (s) => [0, () => yuv(yayU(s.R, s.a) + s.R + s.R, 4), () => yuv(dilimA(s.R, s.a) * s.h, 4), () => { let t = 0; for (let i = 0; i < 5 * s.n; i++) t += yayU(s.R, s.a); return yuv(t, 3); }, () => { let t = 0; while (s.a + t < 360) t++; return t; }, () => { let t = 0; for (let i = 0; i < 10; i++) t += yayU(s.R, s.a) + yayU(s.R, s.a); return yuv(t, 4); }][s.kurgu](),
} };
module.exports = S;
