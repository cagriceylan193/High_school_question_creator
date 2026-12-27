// Matematik · questions/matematik-12-dizi-uygulama.js için bağımsız çözümler: kapalı formül yerine deneme, sayma ve sayısal yöntem.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
// [lo, hi] aralığında işaret değiştiren g'nin kökü (ikiye bölme)
const kok = (g, lo, hi) => { let a = lo, b = hi; const isa = Math.sign(g(a)) || 1; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (Math.sign(g(m)) === isa) a = m; else b = m; } return (a + b) / 2; };
const integral = (g, a, b, n = 4000) => { const h = (b - a) / n; let t = g(a) + g(b); for (let i = 1; i < n; i++) t += (i % 2 ? 4 : 2) * g(a + i * h); return (t * h) / 3; };
const turev = (g, x, h = 1e-4) => (g(x + h) - g(x - h)) / (2 * h);
// g'yi [a, b] üzerinde en büyük yapan x (kaba tarama + üçe bölme)
const enBuyuk = (g, a, b) => { let bx = a, bv = -Infinity; for (let i = 0; i <= 2000; i++) { const x = a + ((b - a) * i) / 2000, t = g(x); if (t > bv) { bv = t; bx = x; } } let lo = Math.max(a, bx - (b - a) / 2000), hi = Math.min(b, bx + (b - a) / 2000); for (let i = 0; i < 100; i++) { const p = lo + (hi - lo) / 3, q = hi - (hi - lo) / 3; if (g(p) < g(q)) lo = p; else hi = q; } return (lo + hi) / 2; };
// terimler ve toplamlar tek tek üretilip sayılır, aranan sıra ve terim denemeyle bulunur
const top = (a, b, g) => { let t = 0; for (let i = a; i <= b; i++) t += g(i); return t; };
const ilk = (g) => { for (let k = 1; k < 5000; k++) if (g(k)) return k; };
S["mat-12-dizi-uygulama-kolay"] = (s) => {
  if (s.kurgu === 1) return ilk((k) => s.a * k - s.b === s.a * s.n - s.b);
  if (s.kurgu === 2) { const u = s.a * s.r * s.r, w = u * s.r; let t = w; for (let i = 5; i <= 6; i++) t = (t * w) / u; return yuv(t, 6); }
  if (s.kurgu === 3) { let t = 2 * s.k + 2; for (let i = 2; i <= s.n; i++) t += 2 * s.k + 2 - 2; return t; }
  if (s.kurgu === 4) { let t = s.a; for (let i = 1; i < s.m; i++) t += s.k * i; return t; }
  const a1 = kok((a) => 2 * a + (s.p - s.q - 1 + s.p + s.q - 1) * s.d - 2 * s.x, -2000, 2000); return yuv(a1 + (s.p - 1) * s.d, 5);
};
S["mat-12-dizi-uygulama-orta"] = (s) => {
  if (s.kurgu === 1) return top(s.t, s.b, (i) => i);
  if (s.kurgu === 2) { let t = 100 * s.a; for (let z = s.h; z <= s.h * s.k; z += s.h) t += t; return t; }
  if (s.kurgu === 3) { let t = 0; for (let x = s.a; x <= s.L; x *= s.r) t += x; return t; }
  if (s.kurgu === 4) { const f = (s.b - s.a) / (s.k + 1); return yuv(top(1, s.k, (i) => s.a + i * f), 6); }
  let t = s.P; for (let i = 0; i < s.n; i++) t -= t / s.q; return yuv(t, 6);
};
S["mat-12-dizi-uygulama-zor"] = (s) => {
  if (s.kurgu === 1) { let t = 0, m = 0; for (let x = s.a, i = 0; i < 200; i++, x -= s.d) { t += x; m = Math.max(m, t); } return m; }
  if (s.kurgu === 2) return 2 * ilk((k) => Math.abs(s.A / (k + 1) - s.B / k) < 1e-9) + 1;
  if (s.kurgu === 3) { let t = 10 * s.a; for (let i = 0; i < s.n; i++) t = t * s.r - s.c; return t; }
  if (s.kurgu === 4) { const C = s.m * (s.m * s.m - s.d * s.d); for (let z = 1; z < 200; z++) for (let e = 1; e < z; e++) if (3 * z - 3 * e === 3 * s.m && z * (z - e) * (z - 2 * e) === C) return z; }
  return top(1, 2 * s.n, (i) => s.a * Math.ceil(i / 2));
};
S["yazili-mat-12-dizi-uygulama"] = { parts: {
  0: (s) => { if (s.kurgu === 1) { let h = s.H; for (let i = 0; i < s.n; i++) h /= 2; return h; } if (s.kurgu === 2) return top(1, s.n, () => s.w); if (s.kurgu === 3) return yuv(s.P - s.P / s.q, 4); if (s.kurgu === 4) { let t = 6; for (let i = 2; i <= s.n; i++) t += 4; return t; } return top(1, s.n, (i) => i); },
  1: (s) => { if (s.kurgu === 1) { let h = s.H, t = s.H; for (let i = 1; i < s.n; i++) { h /= 2; t += 2 * h; } return t; } if (s.kurgu === 2) return top(1, s.n, (i) => s.w * i); if (s.kurgu === 3) { let t = s.P; for (let i = 0; i < s.n; i++) t -= t / s.q; return yuv(t, 4); } if (s.kurgu === 4) return ilk((k) => 6 + 4 * (k - 1) === 4 * s.m + 2); let x = -1; for (let i = 1; i <= s.n; i++) for (let j = 0; j < i; j++) x += 2; return x; },
  2: (s) => { if (s.kurgu === 1) return ilk((k) => s.H / 2 ** k < 2); if (s.kurgu === 2) return ilk((k) => top(1, k, (i) => s.w * i) === (s.w * s.m * (s.m + 1)) / 2); if (s.kurgu === 3) { let t = 1; for (let i = 0; i < s.n; i++) t -= t / s.q; return 1 - t; } if (s.kurgu === 4) return top(1, s.k, (i) => 6 + 4 * (i - 1)); let x = -1, t = 0; for (let i = 1; i <= s.m; i++) { t = 0; for (let j = 0; j < i; j++) { x += 2; t += x; } } return t; },
} };
module.exports = S;
