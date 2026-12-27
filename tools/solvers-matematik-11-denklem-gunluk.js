// Matematik · questions/matematik-11-denklem-gunluk.js için bağımsız çözümler: kapalı formül yerine deneme, sayma ve sayısal yöntem.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
// [lo, hi] aralığında işaret değiştiren g'nin kökü (ikiye bölme)
const kok = (g, lo, hi) => { let a = lo, b = hi; const isa = Math.sign(g(a)) || 1; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (Math.sign(g(m)) === isa) a = m; else b = m; } return (a + b) / 2; };
const integral = (g, a, b, n = 4000) => { const h = (b - a) / n; let t = g(a) + g(b); for (let i = 1; i < n; i++) t += (i % 2 ? 4 : 2) * g(a + i * h); return (t * h) / 3; };
const turev = (g, x, h = 1e-4) => (g(x + h) - g(x - h)) / (2 * h);
// g'yi [a, b] üzerinde en büyük yapan x (kaba tarama + üçe bölme)
const enBuyuk = (g, a, b) => { let bx = a, bv = -Infinity; for (let i = 0; i <= 2000; i++) { const x = a + ((b - a) * i) / 2000, t = g(x); if (t > bv) { bv = t; bx = x; } } let lo = Math.max(a, bx - (b - a) / 2000), hi = Math.min(b, bx + (b - a) / 2000); for (let i = 0; i < 100; i++) { const p = lo + (hi - lo) / 3, q = hi - (hi - lo) / 3; if (g(p) < g(q)) lo = p; else hi = q; } return (lo + hi) / 2; };
// kökler tam sayı taramasıyla ya da sayısal çözümle bulunur, sayma soruları sayılarak yanıtlanır
const kk = (g, a, b) => { const l = []; for (let x = a; x <= b; x++) if (Math.abs(g(x)) < 1e-9) l.push(x); return l; };
const iki = (S, P) => { const m = S / 2, g = (x) => x * x - S * x + P; return [kok(g, m - 1000, m), kok(g, m, m + 1000)]; };
const kos = (n) => { let t = 0; for (let i = 0; i < n; i++) for (let j = i + 2; j < n; j++) if (!(i === 0 && j === n - 1)) t++; return t; };
const Dm = (x) => (3 * x) / 10 + (x * x) / 100;
S["mat-11-denklem-gunluk-kolay"] = (s) => {
  if (s.kurgu === 1) return Math.max(...kk((x) => x * x - (s.a + s.b) * x + s.a * s.b, -10, 100));
  if (s.kurgu === 2) { const [u, w] = iki(s.b / s.a, s.c / s.a); return yuv(u * w, 4); }
  if (s.kurgu === 3) return kk((x) => x * (x + s.g) - s.w * (s.w + s.g), 1, 200)[0];
  if (s.kurgu === 4) { const [u, w] = iki(-s.b, s.c); return yuv((u - w) ** 2, 4); }
  const m = s.p + (s.p * s.q) / s.p; return kk((x) => x * x - m * x + s.p * s.q, 0, 200).find((x) => x !== s.p);
};
S["mat-11-denklem-gunluk-orta"] = (s) => {
  if (s.kurgu === 1) { const [u, w] = iki(s.S, s.P); return +(1 / u + 1 / w).toFixed(8); }
  if (s.kurgu === 2) { let t = 0, n = 1; while (t < (s.n * (s.n - 1)) / 2) { t += n; n++; } return n; }
  if (s.kurgu === 3) { const l = kk((x) => x * x - (s.q - s.p) * x - s.p * s.q, -50, 50); return l[1] - l[0]; }
  if (s.kurgu === 4) { let n = 0; for (let x = -100; x <= 200; x++) if (x * x - (s.a + s.b) * x + s.a * s.b < 0) n++; return n; }
  return kk((x) => x * (x - s.k) - s.n * (s.n + s.k), s.k, 300)[0];
};
S["mat-11-denklem-gunluk-zor"] = (s) => {
  if (s.kurgu === 1) return kk((x) => (s.P + x) * (s.A - s.k * x) - (s.P + s.u) * (s.A - s.k * s.u), 1, 300)[0];
  if (s.kurgu === 2) { const [u, w] = iki(s.S, s.P); return yuv((u + s.k) * (w + s.k), 3); }
  if (s.kurgu === 3) return kk((x) => (x + s.a < 0 ? 1 : x - Math.sqrt(x + s.a) - s.b), -500, 500)[0];
  if (s.kurgu === 4) { const K = new Set(); for (let x = 1; x <= s.n; x++) for (let z = 1; z <= s.n; z++) if (x * z === s.n) K.add(x + z); return K.size; }
  return Math.max(...kk((x) => x * x + (s.a + s.b - x) ** 2 - s.a * s.a - s.b * s.b, 1, 100));
};
S["yazili-mat-11-denklem-gunluk"] = { parts: {
  0: (s) => { if (s.kurgu === 1) return Math.max(...kk((x) => (x * (s.L - x)) / s.k, 0, 200)); if (s.kurgu === 2) return kos(s.n); if (s.kurgu === 3) return yuv(Dm(10 * s.a), 5); if (s.kurgu === 4) return s.t * (s.t - s.c) + s.c * (s.t - s.c); const l = kk((x) => x * x - (s.a + s.b) * x + s.a * s.b, 0, 100); return l[0] ** 2 + l[1] ** 2; },
  1: (s) => { if (s.kurgu === 1) return yuv(Math.max(...Array.from({ length: 2 * s.L + 1 }, (_, i) => ((i / 2) * (s.L - i / 2)) / s.k)), 5); if (s.kurgu === 2) { let n = 4; while (kos(n) < (s.m * (s.m - 3)) / 2) n++; return n; } if (s.kurgu === 3) return yuv(kok((x) => Dm(x) - 3 * s.b - s.b * s.b, 0, 1000), 4); if (s.kurgu === 4) return kk((x) => x * x - s.c * s.c - (s.x * s.x - s.c * s.c), 1, 200)[0]; const l = kk((x) => x * x - (s.a + s.b) * x + s.a * s.b, 0, 100); return l[1] - l[0]; },
  2: (s) => { if (s.kurgu === 1) { const h = (s.x * (s.L - s.x)) / s.k, l = kk((x) => (x * (s.L - x)) / s.k - h, 0, 200); return l[1] - l[0]; } if (s.kurgu === 2) { let n = 4; while (kos(n) !== n) n++; return n; } if (s.kurgu === 3) return yuv(Dm(20 * s.a) - Dm(10 * s.a), 5); if (s.kurgu === 4) return s.t + s.t + (s.t - s.c) + s.c + s.c + (s.t - s.c); const l = kk((x) => x * x - (s.a + s.b) * x + s.a * s.b, 0, 100); return (l[0] + s.g) * (l[1] + s.g); },
} };
module.exports = S;
