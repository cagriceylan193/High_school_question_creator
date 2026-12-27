// Matematik · questions/matematik-12-cember-saha.js için bağımsız çözümler: kapalı formül yerine deneme, sayma ve sayısal yöntem.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
// [lo, hi] aralığında işaret değiştiren g'nin kökü (ikiye bölme)
const kok = (g, lo, hi) => { let a = lo, b = hi; const isa = Math.sign(g(a)) || 1; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (Math.sign(g(m)) === isa) a = m; else b = m; } return (a + b) / 2; };
const integral = (g, a, b, n = 4000) => { const h = (b - a) / n; let t = g(a) + g(b); for (let i = 1; i < n; i++) t += (i % 2 ? 4 : 2) * g(a + i * h); return (t * h) / 3; };
const turev = (g, x, h = 1e-4) => (g(x + h) - g(x - h)) / (2 * h);
// g'yi [a, b] üzerinde en büyük yapan x (kaba tarama + üçe bölme)
const enBuyuk = (g, a, b) => { let bx = a, bv = -Infinity; for (let i = 0; i <= 2000; i++) { const x = a + ((b - a) * i) / 2000, t = g(x); if (t > bv) { bv = t; bx = x; } } let lo = Math.max(a, bx - (b - a) / 2000), hi = Math.min(b, bx + (b - a) / 2000); for (let i = 0; i < 100; i++) { const p = lo + (hi - lo) / 3, q = hi - (hi - lo) / 3; if (g(p) < g(q)) lo = p; else hi = q; } return (lo + hi) / 2; };
// noktalar koordinatla kurulur; açılar ölçülür, yarıçaplar ikiye bölmeyle, alanlar sayısal olarak bulunur
const U = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [9, 12, 15], [8, 15, 17], [12, 16, 20], [7, 24, 25], [15, 20, 25], [20, 21, 29], [18, 24, 30], [10, 24, 26], [21, 28, 35], [12, 35, 37], [24, 32, 40]];
const P2 = (() => { const l = []; for (let R = 7; R <= 25; R++) for (let d = 3; d < R - 1; d++) for (let a = R - d + 1; a * a < R * R - d * d; a++) if ((R * R - d * d) % a === 0) l.push([a, (R * R - d * d) / a, d]); return l.filter((_, i) => i % 3 === 0).slice(0, 24); })();
const D = Math.PI / 180, nk = (a, R = 1) => [R * Math.cos(a * D), R * Math.sin(a * D)];
const uz = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const ac = (A, V, B) => { const a = [A[0] - V[0], A[1] - V[1]], b = [B[0] - V[0], B[1] - V[1]]; return Math.acos((a[0] * b[0] + a[1] * b[1]) / (Math.hypot(...a) * Math.hypot(...b))) / D; };
S["mat-12-cember-saha-kolay"] = (s) => {
  if (s.kurgu === 1) return yuv(kok((x) => ac(nk(90 + x), nk(90), nk(90 - x)) - s.a, 0.01, 179.9), 4);
  if (s.kurgu === 2) return yuv(kok((x) => 6 * x - (3 * s.C + s.c), 0, 999) - kok((x) => 6 * x - 3 * s.C, 0, 999), 4);
  if (s.kurgu === 3) return s.a + s.b + (s.b + s.c) + (s.c + s.a);
  if (s.kurgu === 4) return yuv((3 * s.b * s.b * (s.a * s.a * s.n)) / (3 * s.a * s.a), 4);
  // CD kirişi yatay olana dek C'den D'ye ilerlenir
  return yuv(kok((x) => nk(90 + s.s / 2 + x)[1] - nk(90 + s.s / 2 + x + s.t)[1], 1, 180), 4);
};
S["mat-12-cember-saha-orta"] = (s) => {
  const [p, q, r] = U[(s.i || 1) - 1] || U[0];
  if (s.kurgu === 1) { const h = s.w === 1 ? p : q, e = r - (s.w === 1 ? q : p); return yuv(kok((R) => R * R - (R - e) ** 2 - h * h, e, 999), 4); }
  if (s.kurgu === 2) { const T = s.w === 1 ? q : p, a = s.a, b = T - a, t = Math.acos(T / r), K1 = nk(t / D, b), n = nk(t / D, a), L = [r - n[0], -n[1]]; return yuv(uz(K1, L), 4); }
  if (s.kurgu === 3) { const x = kok((x) => Math.hypot(x, 2 * x) - s.R, 0, s.R); return yuv(4 * x * x, 4); }
  if (s.kurgu === 4) return yuv(ac(nk(180), nk(285), nk(2 * s.a)), 4);
  { const [a, b, d] = P2[s.i - 1], R = Math.sqrt(a * b + d * d), pa = s.w === 1 ? a : b, P = [d, 0]; const t = kok((t) => uz(P, nk(t, R)) - pa, 0, 180), A = nk(t, R), v = [(P[0] - A[0]) / pa, (P[1] - A[1]) / pa]; return yuv(kok((x) => Math.hypot(P[0] + v[0] * x, P[1] + v[1] * x) - R, 0, 3 * R), 4); }
};
S["mat-12-cember-saha-zor"] = (s) => {
  if (s.kurgu === 1) return yuv(kok((r) => r / s.a + r / s.b - 1, 0, s.a), 4); // (r, r) noktası BC üzerinde
  if (s.kurgu === 2) { const R = 3 * s.k; return yuv(kok((x) => Math.hypot(R / 2, R - x) - R / 2 - x, 0, R / 2), 4); }
  if (s.kurgu === 3) { const [p, q, r] = U[s.i - 1], a = s.k * (r - p), b = s.k * (r - q); return yuv(kok((R) => Math.hypot(R - a, R - b) - R, Math.max(a, b), 9999), 4); }
  if (s.kurgu === 4) { const R = s.a / 2, dilim = (3 * R * R) / 4, ucgen = (R * R) / 2; return yuv(4 * 2 * (dilim - ucgen), 4); }
  return yuv(kok((x) => { const y = 2 * s.k - x; return (x - y) / 2 - s.s; }, 0, 360), 4);
};
S["yazili-mat-12-cember-saha"] = { parts: {
  0: (s) => yuv([() => kok((x) => x * s.b - s.n * s.a, 0, 1e4), () => 2 * s.r * s.n * (2 * s.r * s.m), () => { const O = [0, 0], T = [s.R, 0], M = [s.R - s.t, 0]; return uz(O, T) - uz(M, T); }, () => ((2 * 3 * (s.r + s.w)) / 360) * s.a, () => ac(nk(90 + s.m), [0, 0], nk(90 - s.m))][s.kurgu - 1](), 4),
  1: (s) => yuv([() => (2 * 3 * s.R * kok((x) => x * s.b - s.n * s.a, 0, 1e4)) / 100, () => { let t = 0; for (let i = 0; i < s.m * s.n; i++) t += 4 * s.r * s.r - 3 * s.r * s.r; return t; }, () => 3 * s.R * s.R - 3 * s.t * s.t, () => (integral((x) => (2 * 3 * x * s.a) / 360, s.r, s.r + s.w, 100)), () => ac([0, 0], nk(90 + s.m), nk(90 - s.m))][s.kurgu - 1](), 4),
  2: (s) => yuv([() => kok((x) => x * s.a - s.k * s.a * s.b, 0, 1e5), () => { let k = s.m * s.n * s.r * s.r, n = 0; while (k > 1e-9) { k -= 3 * s.r * s.r; n++; } return n; }, () => 2 * 3 * s.R + 2 * 3 * s.t, () => { const y = (R) => (2 * 3 * R * s.a) / 360; return y(s.r) + y(s.r + s.w) + s.w + s.w; }, () => (2 * 3 * s.r * ac(nk(90 + s.m), [0, 0], nk(90 - s.m))) / 360][s.kurgu - 1](), 4),
} };
module.exports = S;
