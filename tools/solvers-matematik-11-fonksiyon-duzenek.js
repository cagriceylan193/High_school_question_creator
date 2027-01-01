// Matematik · questions/matematik-11-fonksiyon-duzenek.js için bağımsız çözümler: adım adım benzetme, sayma, tarama, ikiye bölme.
"use strict";
const S = {};
const yuv = (t, k = 4) => Math.round(t * 10 ** k) / 10 ** k;
const kok = (g, lo, hi) => { let a = lo, b = hi; const sa = Math.sign(g(a)); for (let i = 0; i < 100; i++) { const m = (a + b) / 2; if (Math.sign(g(m)) === sa) a = m; else b = m; } return (a + b) / 2; };
// köşe listesinden parçalı doğrusal fonksiyon
const parcali = (P) => (x) => { for (let i = 1; i < P.length; i++) if (x <= P[i][0] + 1e-9) { const [a, p] = P[i - 1], [b, q] = P[i]; return p + ((q - p) * (x - a)) / (b - a); } return P[P.length - 1][1]; };
const topla = (l) => l.reduce((a, b) => a + b, 0);

S["mat-11-fonksiyon-duzenek-kolay"] = (s) => {
  if (s.kurgu === 1) { const ekran = (x) => ((x * 100000) / s.b) * (s.a / 100000); return yuv(kok((x) => ekran(x) - (s.m * s.a) / 100, 0, 1000)); }
  if (s.kurgu === 2) { const A = [s.a, s.m * s.a + s.n], B = [s.b, s.m * s.b + s.n], f = (x) => A[1] + ((B[1] - A[1]) * (x - A[0])) / (B[0] - A[0]); return yuv(kok((x) => f(x) - (s.m * s.t + s.n), -100, 100)); }
  if (s.kurgu === 3) { const n = [s.j === 1 ? 60 : 80], h = [s.g]; [s.d1, s.d2, s.d3].forEach((d) => n.push(n[n.length - 1] + d)); [s.e1, s.e2, s.e3].forEach((e) => h.push(h[h.length - 1] + e)); let ml = 0; for (let atim = 0; atim < n[s.s - 1]; atim++) ml += h[s.s - 1]; return yuv(ml / 1000); }
  if (s.kurgu === 4) { for (let k = 1; k <= 1000; k++) if ((s.p * s.a + k) / s.b === s.q) return k; return NaN; }
  const g = parcali([10, s.g1, s.g2, s.g3, s.g4, s.g5, 40].map((w, i) => [100 * i, w])), f = parcali([[0, s.c], [600, s.c + 60]]);
  const h = Array.from({ length: 6001 }, (_, i) => f(i / 10) - g(i / 10)); return yuv(Math.max(...h) + Math.min(...h));
};

S["mat-11-fonksiyon-duzenek-orta"] = (s) => {
  if (s.kurgu === 1) { const gercek = kok((r) => (s.a / 60) * r - s.a * s.t, 0, 100000); return yuv((s.b / 60) * gercek); }
  if (s.kurgu === 2) { const f = parcali([[0, s.p], [100, s.p + 100 * s.q]]), g = parcali([[0, s.r], [100, s.r + 100 * s.s]]); return yuv(kok((m) => f(m) + g(m) - (s.p + s.r + (s.q + s.s) * s.m), 0, 100)); }
  if (s.kurgu === 3) { const S0 = s.K * s.d - s.j * s.t; const T = (t) => S0 + (s.K * s.c + s.j) * t, V = (t) => s.d + s.c * t; return yuv(kok((t) => T(t) / V(t) - s.K, 0, 100)); }
  if (s.kurgu === 4) { const q = 100 + s.p - s.d, R = (T) => s.p + ((q - s.p) * T) / 100; return yuv(kok((T) => R(T) - T, 0, 200)); }
  const P = [[0, 0]]; let t = 0, h = 0;
  const git = (yeni) => { t += Math.abs(yeni - h); h = yeni; P.push([t, h]); }, bekle = () => { t += s.w; P.push([t, h]); };
  git(s.u1); bekle(); git(s.u2); bekle(); git(s.u3);
  const f = parcali(P), fark = (x) => f(x) - (60 - f(x)), anlar = [];
  for (let i = 0; i < t * 4; i++) { const a = i / 4 + 0.1, b = a + 0.25; if (Math.sign(fark(a)) !== Math.sign(fark(b))) anlar.push(kok(fark, a, b)); }
  return yuv(topla(anlar), 3);
};

S["mat-11-fonksiyon-duzenek-zor"] = (s) => {
  if (s.kurgu === 1) { const kopya = (x) => s.p + s.l - x / s.k; return yuv(kok((x) => kopya(x) - x, 0, s.k * s.l)); }
  if (s.kurgu === 2) { const d = (s.m * s.n - 1) * s.j; let x = d / 2; for (let i = 0; i < 200; i++) { const u = x / s.m; x = d - (d - u) / s.n; } return yuv(x); }
  if (s.kurgu === 3) { const c = new Set(); for (let x = 0; x <= 255; x++) c.add(Math.max(Math.min(2 * x, 255) - 2 * s.h, 0)); return c.size; }
  if (s.kurgu === 4) { const c = s.L - s.e; let t = 0; for (let p = 0; p <= s.L; p++) { let u = p > c ? 2 * c - p : p; if (u > s.d) u = 2 * s.d - u; if (u === s.x) t += p; } return t; }
  const I = parcali([[0, s.I], [s.a, s.I], [s.b, 0]]); let en = 0; for (let i = 0; i <= s.b * 1000; i++) { const V = i / 1000; en = Math.max(en, V * I(V)); } return yuv(en, 3);
};

const ara = (f, lo, hi) => { for (let x = lo; x <= hi; x++) if (f(x)) return x; return NaN; };
const R = [14, 21, 17, 23, 28, 34], R0 = [2, 3, 7, 7, 4, 14];
const kagit = (s, r) => 3 * (r * r - R0[s.i - 1] ** 2);
const yari = (s) => kok((r) => kagit(s, r) - kagit(s, R[s.i - 1]) / 2, R0[s.i - 1], R[s.i - 1]);
const vinc = (s, R_, t) => { let h = 0; for (let tur = 0; tur < s.q * t; tur++) h += (2 * 3 * R_) / 2; return h; };
S["yazili-mat-11-fonksiyon-duzenek"] = { parts: {
  0: (s) => [() => (s.a * s.t + s.b) / s.k, () => { let px = 0; for (let u = s.s; u < s.s + s.w; u++) px += s.k; return px; }, () => vinc(s, s.R, s.t), () => kagit(s, R[s.i - 1]), () => { let h = s.H; for (let n = 1; n < s.m; n++) h += s.d; return h; }][s.kurgu - 1](),
  1: (s) => [() => ara((T) => (s.a * T + s.b) / s.k === (s.a * s.u + s.b) / s.k, -50, 500), () => ara((x) => s.m * (x - s.s - s.e) === s.m * s.z, 0, 5000), () => ara((t) => vinc(s, s.R, t) === 3 * s.R * s.q * s.h, 1, 1000), () => yuv(yari(s), 3), () => { let n = 1; while (s.G + s.e * n <= s.G + s.e * s.k + 1) n++; return n; }][s.kurgu - 1](),
  2: (s) => [() => ara((d) => (s.a * (20 + d) + s.b) / s.k - (s.a * 20 + s.b) / s.k === 10 * s.j, 1, 5000), () => yuv(kok((u) => s.k * (u - s.s) - s.m * (u - s.s - s.e), -10000, 10000), 3), () => yuv(kok((r) => 3 * r * s.q * s.w - 3 * s.R * s.q * s.h, 0, 10000), 3), () => yuv((kagit(s, R[s.i - 1]) - kagit(s, yari(s))) / s.w, 3), () => ara((n) => s.H + s.d * (n - 1) === s.G + s.e * (n - 1), 1, 100)][s.kurgu - 1](),
} };
module.exports = S;
