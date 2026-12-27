// Matematik · questions/matematik-11-analitik-saha.js için bağımsız çözümler: kapalı formül yerine deneme, sayma ve sayısal yöntem.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
// [lo, hi] aralığında işaret değiştiren g'nin kökü (ikiye bölme)
const kok = (g, lo, hi) => { let a = lo, b = hi; const isa = Math.sign(g(a)) || 1; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (Math.sign(g(m)) === isa) a = m; else b = m; } return (a + b) / 2; };
const integral = (g, a, b, n = 4000) => { const h = (b - a) / n; let t = g(a) + g(b); for (let i = 1; i < n; i++) t += (i % 2 ? 4 : 2) * g(a + i * h); return (t * h) / 3; };
const turev = (g, x, h = 1e-4) => (g(x + h) - g(x - h)) / (2 * h);
// g'yi [a, b] üzerinde en büyük yapan x (kaba tarama + üçe bölme)
const enBuyuk = (g, a, b) => { let bx = a, bv = -Infinity; for (let i = 0; i <= 2000; i++) { const x = a + ((b - a) * i) / 2000, t = g(x); if (t > bv) { bv = t; bx = x; } } let lo = Math.max(a, bx - (b - a) / 2000), hi = Math.min(b, bx + (b - a) / 2000); for (let i = 0; i < 100; i++) { const p = lo + (hi - lo) / 3, q = hi - (hi - lo) / 3; if (g(p) < g(q)) lo = p; else hi = q; } return (lo + hi) / 2; };
// noktalar koordinatla kurulur; uzaklık ve alanlar ölçülür, kafes noktaları sayılır, en büyük değerler taranır
const U = [[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13], [12, 5, 13], [9, 12, 15], [12, 9, 15], [8, 15, 17], [15, 8, 17], [12, 16, 20], [16, 12, 20], [24, 7, 25], [20, 15, 25], [15, 20, 25]];
const KR = [[1, 3], [2, 6], [3, 9], [4, 12], [5, 15], [7, 5], [7, 8], [14, 10], [14, 16], [17, 7], [6, 18], [1, 20], [21, 15], [7, 21], [23, 12], [8, 24]];
const alan = (...P) => Math.abs(P.reduce((t, a, i) => { const b = P[(i + 1) % P.length]; return t + a[0] * b[1] - a[1] * b[0]; }, 0)) / 2;
const uz = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const orta = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
S["mat-11-analitik-saha-kolay"] = (s) => {
  if (s.kurgu === 1) { for (let x = -40; x < 60; x++) for (let y = -40; y < 60; y++) { const o = orta([s.a, s.b], [x, y]); if (o[0] === s.m && o[1] === s.n) return x + y; } }
  if (s.kurgu === 2) return yuv(s.b + (s.t - s.a) * Math.tan(Math.PI / 4), 6);
  if (s.kurgu === 3) { const [a, b] = U[s.i - 1].map((t) => t * s.k), A = [kok((x) => x / a - 1, 0, 999), 0], Q = [0, kok((y) => y / b - 1, 0, 999)]; return yuv(uz(A, Q), 4); }
  if (s.kurgu === 4) { const x = kok((x) => s.m * x + s.n - s.n - s.g, 0, 99); return yuv(alan([0, s.n], [0, s.n + s.g], [x, s.n + s.g]), 4); }
  const g = (x, y) => (x - s.c - s.a) ** 2 + (y + s.d - s.b) ** 2; let e = [1e9]; for (let x = -20; x <= 40; x++) for (let y = -20; y <= 40; y++) if (g(x, y) < e[0]) e = [g(x, y), x + y]; return e[1];
};
S["mat-11-analitik-saha-orta"] = (s) => {
  if (s.kurgu === 1) { const P = [s.e + s.h, s.h], x = (m) => kok((x) => P[1] + m * (x - P[0]), -500, 500); return yuv(alan([x(s.m), 0], [x(-1 / s.m), 0], P), 3); }
  if (s.kurgu === 2) { const x = kok((x) => (s.a + s.c + x) / 3 - s.g, -500, 500), y = kok((y) => (s.b + s.d + y) / 3 - s.h, -500, 500); return yuv(x + y, 4); }
  if (s.kurgu === 3) { const [p, q] = U[s.i - 1], P = [s.a + p, s.b + q], g = (t) => uz(P, [s.a + s.t * Math.cos(t), s.b + s.t * Math.sin(t)]); return yuv(g(enBuyuk(g, 0, 7)), 4); }
  if (s.kurgu === 4) return yuv(kok((y) => s.m * y + s.n - (s.m * s.s + s.n), -500, 500), 4);
  const A = 2 * s.a, Y = 2 * s.b; // üst kenarı x = z noktasında kesen doğru alanı ikiye böler
  const z = kok((z) => alan([0, 0], [s.t, 0], [z, Y], [0, Y]) - (A * Y) / 2, 0, A); return Y / (z - s.t);
};
S["mat-11-analitik-saha-zor"] = (s) => {
  if (s.kurgu === 1) { const [a, b] = KR[s.i - 1], v = [-a, b], n = [b, a]; return yuv(uz([0, 0], [0 + n[0], b + n[1]]) * (Math.abs(v[0] * n[0] + v[1] * n[1]) < 1e-9 ? 1 : NaN), 4); }
  if (s.kurgu === 2) { const D = (k) => [k + s.a, s.m * k - s.b, (s.s + s.m * s.t) * k + s.a * s.s - s.b * s.t], [a, b, e] = D(1), [c, d, f] = D(7), T = a * d - b * c; return yuv((e * d - b * f) / T + (a * f - e * c) / T, 4); }
  if (s.kurgu === 3) { let t = 0, o; for (let i = 0; i <= 3000; i++) { const a = (Math.PI / 2) * (i / 3000), M = [(s.L * Math.sin(a)) / 2, (s.L * Math.cos(a)) / 2]; if (o) t += uz(o, M); o = M; } return yuv((t * 3) / Math.PI, 3); }
  if (s.kurgu === 4) { const [p, q, r] = U[s.i - 1], M = [s.a + p, q], A = [kok((x) => uz([x, 0], M) - r, M[0] - r, M[0]), 0], Q = [kok((x) => uz([x, 0], M) - r, M[0], M[0] + r), 0], g = (t) => alan(A, Q, [M[0] + r * Math.cos(t), M[1] + r * Math.sin(t)]); return yuv(g(enBuyuk(g, 0, 6.3)), 3); }
  let n = 0; for (let x = 0; x <= s.a; x++) for (let y = 0; y <= s.b; y++) if (x * s.b + y * s.a <= s.a * s.b) n++; return n;
};
const golge = (s, d) => { const H = s.h * (s.k + 1), m = (s.h - H) / d; return kok((x) => H + m * x, 0, 1e4); };
const cevre = (K, L, r) => { const d = uz(K, L); return 2 * d + 2 * 3 * r; };
S["yazili-mat-11-analitik-saha"] = { parts: {
  0: (s) => { const [p, q] = U[(s.i || 1) - 1]; return yuv([() => golge(s, s.d), () => { const X = 2 * p + 2 * s.w; return uz([X / 2, 0], [2 * p + s.w, q]); }, () => uz([s.a, s.b], [s.a + p, s.b + q]), () => 5 * s.n * uz([s.a, s.b], [s.a + p, s.b + q]), () => { const P = [[p, 0], [0, q], [-p, 0], [0, -q]].map((t) => t.map((x) => x * s.n)); return P.reduce((t, a, i) => t + uz(a, P[(i + 1) % 4]), 0); }][s.kurgu - 1](), 4); },
  1: (s) => { const [p, q] = U[(s.i || 1) - 1]; return yuv([() => golge(s, s.d) - s.d, () => { const X = 2 * p + 2 * s.w; return alan([0, 0], [X / 2, 0], [2 * p + s.w, q]); }, () => cevre([s.a, s.b], [s.a + p, s.b + q], s.t), () => { const [c, d] = U[s.j - 1]; return (5 * s.n * (Math.hypot(c, d) - Math.hypot(p, q))) / 5; }, () => alan(...[[p, 0], [0, q], [-p, 0], [0, -q]].map((t) => t.map((x) => x * s.n)))][s.kurgu - 1](), 4); },
  2: (s) => { const [p, q] = U[(s.i || 1) - 1]; return yuv([() => golge(s, s.d + s.e) - (s.d + s.e) - golge(s, s.d) + s.d, () => { const X = 2 * p + 2 * s.w; return (0 + X + 2 * p + s.w) / 3 + q / 3; }, () => { const d = uz([0, 0], [p, q]); return integral((x) => 2 * s.t, 0, d, 100) + 3 * s.t * s.t; }, () => { const R = (5 * s.n * s.t) / (5 * s.n); return R * R; }, () => { const A = [p * s.n, 0], Q = [0, q * s.n], g = (t) => -uz([0, 0], [A[0] * (1 - t), Q[1] * t]); return -g(enBuyuk(g, 0, 1)); }][s.kurgu - 1](), 4); },
} };
module.exports = S;
