// Matematik · questions/matematik-12-cember-atolye.js için bağımsız çözümler: kapalı formül yerine deneme, sayma ve sayısal yöntem.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
// [lo, hi] aralığında işaret değiştiren g'nin kökü (ikiye bölme)
const kok = (g, lo, hi) => { let a = lo, b = hi; const isa = Math.sign(g(a)) || 1; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (Math.sign(g(m)) === isa) a = m; else b = m; } return (a + b) / 2; };
const integral = (g, a, b, n = 4000) => { const h = (b - a) / n; let t = g(a) + g(b); for (let i = 1; i < n; i++) t += (i % 2 ? 4 : 2) * g(a + i * h); return (t * h) / 3; };
const turev = (g, x, h = 1e-4) => (g(x + h) - g(x - h)) / (2 * h);
// g'yi [a, b] üzerinde en büyük yapan x (kaba tarama + üçe bölme)
const enBuyuk = (g, a, b) => { let bx = a, bv = -Infinity; for (let i = 0; i <= 2000; i++) { const x = a + ((b - a) * i) / 2000, t = g(x); if (t > bv) { bv = t; bx = x; } } let lo = Math.max(a, bx - (b - a) / 2000), hi = Math.min(b, bx + (b - a) / 2000); for (let i = 0; i < 100; i++) { const p = lo + (hi - lo) / 3, q = hi - (hi - lo) / 3; if (g(p) < g(q)) lo = p; else hi = q; } return (lo + hi) / 2; };
// noktalar koordinatla kurulur; açılar ölçülür, yarıçaplar ikiye bölmeyle, alan ve yollar sayısal toplamla bulunur
const YM = []; for (let a = 4; a <= 30; a++) for (let b = 2; b < a; b++) for (let c = Math.ceil((a - b) / 2) + 1; c <= 26; c++) { const d = Math.sqrt(c * c + a * b); if (Number.isInteger(d) && d <= 32 && c * 2.2 > a - b && (a + b + c) % 3 === 0) YM.push([a, b, c]); }
const DY = []; for (let a = 3; a <= 90; a++) for (let b = 2; b < a; b++) if ((a * b) % (a + b) === 0 && a <= 4 * b) DY.push([a, b]);
const D = Math.PI / 180, nk = (a, R = 1) => [R * Math.cos(a * D), R * Math.sin(a * D)], O = [0, 0];
const uz = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const ac = (A, V, B) => { const a = [A[0] - V[0], A[1] - V[1]], b = [B[0] - V[0], B[1] - V[1]]; return Math.acos((a[0] * b[0] + a[1] * b[1]) / (Math.hypot(...a) * Math.hypot(...b))) / D; };
S["mat-12-cember-atolye-kolay"] = (s) => {
  if (s.kurgu === 1) return yuv(kok((t) => (t / 360) * 100 + s.p + s.q - 100, 0, 360), 4);
  if (s.kurgu === 2) return yuv(kok((t) => ac(O, [1 / Math.cos(t * D), 0], nk(t)) - s.a, 0.01, 89.99), 4);
  if (s.kurgu === 3) return yuv(integral((x) => 3 * x, 0, kok((r) => 3 * r + 2 * r - 5 * s.r, 0, 999), 100), 4);
  if (s.kurgu === 4) { const M = [s.R + s.r + s.e, 0], t = enBuyuk((t) => -uz(M, nk(t, s.R)), -90, 90); return yuv(uz(M, nk(t, s.R)) - s.r, 4); }
  return yuv(integral((x) => (6 * x * (360 - s.a)) / 360, 0, s.R, 100), 4);
};
S["mat-12-cember-atolye-orta"] = (s) => {
  if (s.kurgu === 1) return yuv(ac(nk(720 / s.n), nk(0), nk(-720 / s.n)), 4);
  if (s.kurgu === 2) { const B = nk(270 - 2 * s.a), A = nk(270 + 2 * s.a + 2 * s.b), t = kok((t) => ac(B, A, nk(t)) - s.a, 270 - 2 * s.a + 0.01, 270 + 2 * s.a - 0.01); return yuv(ac(A, B, nk(t)), 4); }
  if (s.kurgu === 3) { const m = (t) => [(s.L * Math.sin(t)) / 2, (s.L * Math.cos(t)) / 2]; let y = 0; for (let i = 0; i < 20000; i++) y += uz(m((i * Math.PI) / 40000), m(((i + 1) * Math.PI) / 40000)); return yuv((y * 3) / Math.PI, 4); }
  if (s.kurgu === 4) { let y = 0; for (let k = 0; k < 2; k++) for (let i = 0; i < s.a; i++) y += (2 * 3 * s.R) / 360; return yuv(y, 4); }
  return yuv(integral((x) => (6 * x) / 4, 0, 2 * s.r, 100) - integral((x) => 3 * x, 0, s.r, 100), 4);
};
S["mat-12-cember-atolye-zor"] = (s) => {
  if (s.kurgu === 1) { const [a, b, c] = YM[s.i - 1], h = kok((h) => Math.hypot((a - b) / 2, h) - c, 0, 99); return yuv(uz([-a / 2, 0], [b / 2, h]), 4); }
  if (s.kurgu === 2) { const [a, b] = DY[s.i - 1]; return yuv(kok((r) => { const A = [a, 0], B = [b, 2 * r], n = uz(A, B); return Math.abs((B[0] - A[0]) * (r - A[1]) - (B[1] - A[1]) * (r - A[0])) / n - r; }, 0.01, b), 4); }
  if (s.kurgu === 3) return yuv(kok((R) => Math.sqrt(R * R - s.c * s.c) - (R - s.s), s.c, 1e4), 4);
  if (s.kurgu === 4) return yuv(kok((r) => uz([0, 2 * s.a - r], [s.a, 0]) - s.a - r, 0, 2 * s.a), 4);
  const t = 180 - 3 * s.x, T = nk(90), kur = (u) => { const A = nk(90 + u), B = nk(90 + u + 2 * t), k = (1 - A[1]) / (A[1] - B[1]); return [[A[0] + k * (A[0] - B[0]), 1], B]; };
  const u = kok((u) => { const [P, B] = kur(u); return uz(P, T) - uz(T, B); }, 0.01, 180 - t - 0.01), [P, B] = kur(u);
  return yuv(ac(T, P, B), 4);
};
S["yazili-mat-12-cember-atolye"] = { parts: {
  0: (s) => yuv([() => kok((c) => (c * s.a) / 360 - s.d, 0, 1e6), () => { let y = 0; for (let i = 0; i < s.t * s.n; i++) y += 2 * 3 * s.r; return y; }, () => { let t = s.a * s.a; for (let k = 0; k < 2; k++) t += integral((x) => 3 * x, 0, s.a / 2, 100); return t; }, () => kok((x) => (x * s.T) / 360 - s.t, 0, 360), () => ac(nk(270 - s.a), O, nk(270 + s.a))][s.kurgu - 1](), 4),
  1: (s) => yuv([() => kok((r) => (2 * 3 * r * s.a) / 360 - s.d, 0, 1e6), () => 2 * 3 * (s.r + s.e) - 2 * 3 * s.r, () => s.a + s.a + 3 * s.a, () => integral((x) => (6 * x * s.t) / s.T, 0, s.R, 100), () => ac(O, nk(270 - s.a), nk(270 + s.a))][s.kurgu - 1](), 4),
  2: (s) => yuv([() => { let y = 0; for (let i = 0; i < s.z; i++) y += s.d / s.a; return y; }, () => { let y = 0; for (let i = 0; i < s.w; i++) y += (360 * s.n) / 60; return y; }, () => kok((a) => 2 * a + 3 * a - 5 * s.z, 0, 999), () => integral((x) => 6 * x, s.d, s.R, 100), () => ac(nk(270 + s.a + 2 * s.b), O, nk(270 - s.a))][s.kurgu - 1](), 4),
} };
module.exports = S;
