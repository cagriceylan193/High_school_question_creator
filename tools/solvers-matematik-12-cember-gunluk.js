// Matematik · questions/matematik-12-cember-gunluk.js için bağımsız çözümler: kapalı formül yerine deneme, sayma ve sayısal yöntem.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
// [lo, hi] aralığında işaret değiştiren g'nin kökü (ikiye bölme)
const kok = (g, lo, hi) => { let a = lo, b = hi; const isa = Math.sign(g(a)) || 1; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (Math.sign(g(m)) === isa) a = m; else b = m; } return (a + b) / 2; };
const integral = (g, a, b, n = 4000) => { const h = (b - a) / n; let t = g(a) + g(b); for (let i = 1; i < n; i++) t += (i % 2 ? 4 : 2) * g(a + i * h); return (t * h) / 3; };
const turev = (g, x, h = 1e-4) => (g(x + h) - g(x - h)) / (2 * h);
// g'yi [a, b] üzerinde en büyük yapan x (kaba tarama + üçe bölme)
const enBuyuk = (g, a, b) => { let bx = a, bv = -Infinity; for (let i = 0; i <= 2000; i++) { const x = a + ((b - a) * i) / 2000, t = g(x); if (t > bv) { bv = t; bx = x; } } let lo = Math.max(a, bx - (b - a) / 2000), hi = Math.min(b, bx + (b - a) / 2000); for (let i = 0; i < 100; i++) { const p = lo + (hi - lo) / 3, q = hi - (hi - lo) / 3; if (g(p) < g(q)) lo = p; else hi = q; } return (lo + hi) / 2; };
// noktalar koordinatla yerleştirilir; uzunluk ve açılar ölçülür, alanlar sayısal toplanır (π = 3)
const D = Math.PI / 180, uz = (P, Q) => Math.hypot(P[0] - Q[0], P[1] - Q[1]), nk = (R, a) => [R * Math.cos(a * D), R * Math.sin(a * D)];
const ac = (V, P, Q) => { const d = (Math.abs(Math.atan2(P[1] - V[1], P[0] - V[0]) - Math.atan2(Q[1] - V[1], Q[0] - V[0])) / D) % 360; return d > 180 ? 360 - d : d; };
const dai = (r) => 3 * r * r;
S["mat-12-cember-gunluk-kolay"] = (s) => {
  if (s.kurgu === 1) return yuv(6 * kok((r) => dai(r) - 3 * s.r * s.r, 0, 1000), 4);
  if (s.kurgu === 2) return yuv(ac(nk(1, 200), nk(1, 0), nk(1, 360 / s.n)), 4);
  if (s.kurgu === 3) return yuv(kok((x) => x + s.r - s.R, 0, 100), 5);
  if (s.kurgu === 4) return yuv(Math.max(...Array.from({ length: 720 }, (_, i) => uz([-s.d, 0], nk(s.R, i / 2)))), 4);
  const t = kok((t) => uz(nk(s.R, 90 - t), nk(s.R, 90 + t)) - 2 * s.a, 0, 90); return yuv(s.R - nk(s.R, 90 - t)[1], 4);
};
S["mat-12-cember-gunluk-orta"] = (s) => {
  if (s.kurgu === 1) { const t = kok((t) => 2 * Math.atan2(Math.sin(t * D), 1 / Math.cos(t * D) - Math.cos(t * D)) / D - s.p, 0.01, 89.99); return yuv(ac(nk(1, 170), nk(1, t), nk(1, -t)), 3); }
  if (s.kurgu === 2) { const r = 7, R = kok((R) => 2 * Math.sqrt(Math.max(0, R * R - r * r)) - 2 * s.t, r, 1000); return yuv(dai(R) - dai(r), 3); }
  if (s.kurgu === 3) { const a = kok((a) => Math.hypot(a, a) - s.r, 0, s.r); return yuv(dai(s.r) / 4 - a * a, 3); }
  if (s.kurgu === 4) { const o = kok((o) => 2 * s.r + o * 6 * s.r - 2 * s.r - s.l, 0, 1); return yuv(o * dai(s.r), 4); }
  return yuv(dai(uz([s.a, 0], [0, s.b]) / 2), 3);
};
S["mat-12-cember-gunluk-zor"] = (s) => {
  if (s.kurgu === 1) return yuv((dai((s.a + s.b) / 2) - dai(s.a / 2) - dai(s.b / 2)) / 2, 4);
  if (s.kurgu === 2) { const r = kok((r) => (s.R - r) * Math.sin(30 * D) - r, 0, s.R); return yuv(dai(s.R) / 6 - dai(r), 3); }
  if (s.kurgu === 3) { const t = kok((t) => uz(nk(1, 210 + t), nk(1, 210)) / uz(nk(1, 210 + t), nk(1, 330)) - s.a / s.b, 0, 119.9), P = nk(1, 210 + t); return yuv((s.a / uz(P, nk(1, 210))) * uz(P, nk(1, 90)), 3); }
  if (s.kurgu === 4) return yuv(kok((r) => uz([0, s.R], [s.t, r]) - s.R - r, 0, 1000), 4);
  const boy = (t) => 2 * Math.sqrt(Math.max(0, s.R ** 2 - (s.d * Math.sin(t)) ** 2)), yon = new Set(); // t: kirişin OP ile yaptığı açı
  for (let L = 1; L <= 2 * s.R; L++) { if (L < boy(Math.PI / 2) - 1e-9) continue; if (Math.abs(L - boy(0)) < 1e-9) { yon.add("0"); continue; } if (Math.abs(L - boy(Math.PI / 2)) < 1e-9) { yon.add("d"); continue; } const t = kok((t) => boy(t) - L, 0, Math.PI / 2); yon.add(t.toFixed(7)).add((Math.PI - t).toFixed(7)); }
  return yon.size;
};
S["yazili-mat-12-cember-gunluk"] = { parts: {
  0: (s) => yuv([() => dai(s.r) * (90 / 360), () => dai(s.R + s.s), () => ac(nk(1, 90 - 30 * s.q), nk(1, 90), nk(1, 90 - 30 * s.p)), () => { const t = kok((t) => uz(nk(s.R, t), nk(s.R, 180 - t)) - 2 * s.a, 0, 90); return nk(s.R, t)[1]; }, () => kok((x) => uz([0, s.R], [x, s.R - s.d]) - s.R, 0, s.R)][s.kurgu - 1](), 4),
  1: (s) => yuv([() => 6 * s.r * (90 / 360), () => dai(s.R + s.s) - dai(s.R), () => ac(nk(1, 90), nk(1, 90 - 30 * s.p), nk(1, 90 - 30 * s.q)), () => { const t = kok((t) => uz(nk(s.R, t), nk(s.R, 180 - t)) - 2 * s.a, 0, 90), P = nk(s.R, t), Q = nk(s.R, 180 - t); return Math.abs(P[0] * Q[1] - P[1] * Q[0]) / 2; }, () => 6 * s.R][s.kurgu - 1](), 3),
  2: (s) => yuv([() => { let t = 0; for (let i = 0; i < s.n; i++) t += (6 * s.r) / 10; return t; }, () => 6 * (s.R + s.s), () => ac(nk(1, 90 - 30 * s.p), nk(1, 90), nk(1, 90 - 30 * s.q)), () => { const t = kok((t) => uz(nk(s.R, t), nk(s.R, 180 - t)) - 2 * s.a, 0, 90), y = nk(s.R, t)[1]; return Math.max(...Array.from({ length: 361 }, (_, a) => Math.abs(nk(s.R, a)[1] - y))); }, () => { let t = 0; for (let i = 0; i < s.n; i++) t += (6 * s.R) / 100; return t; }][s.kurgu - 1](), 3),
} };
module.exports = S;
