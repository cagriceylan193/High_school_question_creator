// Matematik · questions/matematik-12-kati-gunluk.js için bağımsız çözümler: kapalı formül yerine deneme, sayma ve sayısal yöntem.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
// [lo, hi] aralığında işaret değiştiren g'nin kökü (ikiye bölme)
const kok = (g, lo, hi) => { let a = lo, b = hi; const isa = Math.sign(g(a)) || 1; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (Math.sign(g(m)) === isa) a = m; else b = m; } return (a + b) / 2; };
const integral = (g, a, b, n = 4000) => { const h = (b - a) / n; let t = g(a) + g(b); for (let i = 1; i < n; i++) t += (i % 2 ? 4 : 2) * g(a + i * h); return (t * h) / 3; };
const turev = (g, x, h = 1e-4) => (g(x + h) - g(x - h)) / (2 * h);
// g'yi [a, b] üzerinde en büyük yapan x (kaba tarama + üçe bölme)
const enBuyuk = (g, a, b) => { let bx = a, bv = -Infinity; for (let i = 0; i <= 2000; i++) { const x = a + ((b - a) * i) / 2000, t = g(x); if (t > bv) { bv = t; bx = x; } } let lo = Math.max(a, bx - (b - a) / 2000), hi = Math.min(b, bx + (b - a) / 2000); for (let i = 0; i < 100; i++) { const p = lo + (hi - lo) / 3, q = hi - (hi - lo) / 3; if (g(p) < g(q)) lo = p; else hi = q; } return (lo + hi) / 2; };
// hacimler kesit alanlarının sayısal toplamıyla, yüzeyler parça parça, uzunluklar aranarak bulunur (π = 3)
const hac = (A, h, n = 400) => integral(A, 0, h, n);
const dai = (r) => 3 * r * r;
const kure = (R) => hac((z) => dai(Math.sqrt(Math.max(0, R * R - (z - R) ** 2))), 2 * R);
const koni = (r, h) => hac((z) => dai((r * z) / h), h);
S["mat-12-kati-gunluk-kolay"] = (s) => {
  if (s.kurgu === 1) { let t = 0; for (let x = 0; x + s.a <= s.m * s.a; x += s.a) for (let y = 0; y + s.b <= s.n * s.b; y += s.b) for (let z = 0; z + s.c <= s.k * s.c; z += s.c) t++; return t; }
  if (s.kurgu === 2) { const r = kok((r) => koni(r, 10) - s.V, 0, 100); return yuv(hac(() => dai(r), 10), 2); }
  if (s.kurgu === 3) return yuv(kure(s.r), 2);
  if (s.kurgu === 4) return yuv(4 * integral((z) => s.a * (1 - z / s.l), 0, s.l, 200), 3);
  let t = 0; for (let i = 0; i < s.n; i++) t += 2 * 3 * s.r * s.L; return t;
};
S["mat-12-kati-gunluk-orta"] = (s) => {
  if (s.kurgu === 1) { const V = s.A * 100 * (s.h / 100); return yuv(10 * kok((d) => dai(10 * s.r) * d - V, 0, 1000), 3); } // dm³, dm
  if (s.kurgu === 2) return yuv(kure(s.R) - kure(s.r), 2);
  if (s.kurgu === 3) { const r = kok((r) => dai(r) * 2 * r - 3 * s.k, 0, 100); return yuv(3 * s.k - kure(r), 2); }
  if (s.kurgu === 4) { const { a, c } = s; return 3 * a * a + 3 * (a * a - c * c) + 3 * c * c; }
  const { r, h } = s; return yuv(integral((t) => { const x = r * Math.sin(t); return (h * (x + r)) / (2 * r) * 2 * r * Math.cos(t) * r * Math.cos(t); }, -Math.PI / 2, Math.PI / 2, 2000) * (3 / Math.PI), 2);
};
S["mat-12-kati-gunluk-zor"] = (s) => {
  if (s.kurgu === 1) return yuv(koni(Math.sqrt(s.R ** 2 - (s.h - s.R) ** 2), s.h), 2);
  if (s.kurgu === 2) return yuv(s.a ** 3 - 8 * integral((z) => (s.t - z) ** 2 / 2, 0, s.t, 400), 2);
  if (s.kurgu === 3) return yuv(integral((z) => dai((s.R * z) / s.H), 2 * s.m * s.h, s.H, 600), 2);
  if (s.kurgu === 4) return yuv(s.L - Math.max(...Array.from({ length: 721 }, (_, i) => Math.hypot((s.d / 2) * (1 - Math.cos((i * Math.PI) / 360)), (s.d / 2) * Math.sin((i * Math.PI) / 360), s.h))), 3);
  return yuv(kok((x) => s.a * (1 - x / s.h) - x, 0, s.h), 5);
};
S["yazili-mat-12-kati-gunluk"] = { parts: {
  0: (s) => yuv([() => hac(() => dai(s.r), s.a), () => hac(() => dai(s.r), s.h), () => hac(() => s.a * s.a, s.h), () => (integral((t) => 2 * 3 * s.R * Math.cos(t) * s.R, -Math.PI / 2, Math.PI / 2, 2000) * s.p) / 100, () => koni(s.r, s.h)][s.kurgu - 1](), 2),
  1: (s) => { if (s.kurgu === 1) return yuv(hac(() => dai(s.r), s.a) + hac(() => dai(s.r), s.b), 3); if (s.kurgu === 2) return yuv(kok((t) => s.h - s.c * t, 0, 1000), 4); if (s.kurgu === 3) return s.a * s.a + s.a * s.a + s.a * s.h * 4; if (s.kurgu === 4) return yuv(kure(s.R), 2); return yuv(kok((t) => koni(s.r, s.h) - s.q * t, 0, 10000), 3); },
  2: (s) => { if (s.kurgu === 1) return yuv((100 * dai(s.r) * s.a) / (dai(s.r) * s.a + dai(s.r) * s.b), 6); if (s.kurgu === 2) return yuv(dai(s.r) * (s.h - s.c * s.t), 3); if (s.kurgu === 3) { let k = s.a * s.a * s.h, n = 0; while (k >= s.b) { k -= s.b; n++; } return n; } if (s.kurgu === 4) return yuv((2 * s.R) ** 3 - kure(s.R), 2); return yuv(integral((z) => dai((s.r * z) / s.h), 0, s.h / 2, 400), 3); },
} };
module.exports = S;
