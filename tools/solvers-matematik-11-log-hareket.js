// Matematik · questions/matematik-11-log-hareket.js için bağımsız çözümler: eğriler nokta nokta kurulur, dönüşüm noktaya uygulanır,
// kesişimler ikiye bölme ile, alanlar sayısal toplama ya da ayakkabı bağı formülüyle bulunur.
"use strict";
const S = {};
const lg = (b, x) => Math.log(x) / Math.log(b);
const es = (a, b) => Math.abs(a - b) <= 1e-7 * Math.max(1, Math.abs(b));
// [lo, hi] aralığında işaret değiştiren kök (ikiye bölme); sonucu 1e-7 hassasiyetine yuvarlar
const kok = (f, lo, hi) => { const s = Math.sign(f(lo)); for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (Math.sign(f(m)) === s) lo = m; else hi = m; } return Math.round(((lo + hi) / 2) * 1e7) / 1e7; };
const tam = (kos, a = -20000, b = 40000) => { for (let n = a; n <= b; n++) if (kos(n)) return n; return NaN; };
const alanP = (P) => Math.abs(P.reduce((t, p, i) => { const q = P[(i + 1) % P.length]; return t + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2;

S["mat-11-log-hareket-kolay"] = (s) => {
  if (s.kurgu === 1) { const x = s.b ** s.p, P = [x + s.h, lg(s.b, x) + s.k]; return Math.round(P[0] + P[1]); }
  if (s.kurgu === 2) { const g = (x) => lg(s.b, -(x - s.h)); return kok((x) => g(x) - s.p, -1000, s.h - 1e-9); }
  if (s.kurgu === 3) { const d = [1, 3, 7].map((x) => lg(s.b, s.b ** s.m * x) - lg(s.b, x)); return d.every((v) => es(v, d[0])) ? Math.round(d[0] * 1e6) / 1e6 : NaN; }
  if (s.kurgu === 4) { const f = (x) => lg(s.b, x) + s.k; return kok((x) => f(x) - (s.k + s.n), 1e-6, 1e6); }
  let n = 0; for (let x = -200; x <= 200; x++) if (x + s.a > 0 && -x + s.a > 0) n++; return n;
};
S["mat-11-log-hareket-orta"] = (s) => {
  if (s.kurgu === 1) { const x0 = s.h + s.b ** s.y0; return tam((h) => x0 - h > 0 && es(lg(s.b, x0 - h), s.y0), 0); }
  if (s.kurgu === 2) { const X = 2 * s.s - s.b ** s.p; return tam((t) => { const u = t / 2; return 2 * u - X > 0 && es(lg(s.b, 2 * u - X), s.p); }, 0) / 2; }
  if (s.kurgu === 3) { const T = s.b ** s.n + s.r * s.n; return tam((h) => es(h + s.r * lg(s.b, h), T), 1); }
  if (s.kurgu === 4) { const x = s.b ** s.m; return kok((a) => a * lg(s.b, x) - (lg(s.b, x) + s.d), 0, 100); }
  const q = s.b ** s.m + s.h; return tam((m) => es(lg(s.b, q - s.h) - m, 0), 0);
};
S["mat-11-log-hareket-zor"] = (s) => {
  if (s.kurgu === 1) { const N = 2000, c = s.b ** s.m, dx = s.w / N; let A = 0; for (let i = 0; i < N; i++) { const x = s.u + (i + 0.5) * dx; A += (lg(s.b, c * x) - lg(s.b, x)) * dx; } return Math.round(A * 1e6) / 1e6; }
  if (s.kurgu === 2) { const g = (x) => s.r * lg(s.b, x + s.b ** s.n) - s.r * (s.n + s.j); const K = kok(g, -(s.b ** s.n) + 1e-9, 1e6), L = g(0); return Math.round(alanP([[0, 0], [K, 0], [0, L]]) * 1e4) / 1e4; }
  if (s.kurgu === 3) { const t = s.n; // noktayı dönüşümlerden geçir: (u, b^u) → (u + h, b^u) → (b^u, u + h) → (b^u, u + h + k)
    const hedef = s.n + s.h + s.k; const g = (x) => { const u = lg(s.b, x); const p = [u, s.b ** u], q = [p[0] + s.h, p[1]], r = [q[1], q[0]]; return r[1] + s.k; }; return kok((x) => g(x) - hedef, 1e-6, s.b ** (t + 2)); }
  if (s.kurgu === 4) { const D = s.b ** s.n * (s.b ** s.m - 1); return tam((n) => es(kok((x) => lg(s.b, x) - s.m - n, 1e-6, 1e9) - kok((x) => lg(s.b, x) - n, 1e-6, 1e9), D), 0, 12); }
  return tam((c) => c > s.a && es(lg(s.b, (c + s.a) / 2 - s.a), s.n) && es(lg(s.b, c - (c + s.a) / 2), s.n), 0, 5000);
};
S["yazili-mat-11-log-hareket"] = { parts: {
  0: (s) => {
    if (s.kurgu === 1) return kok((x) => s.b ** -40 + s.c - x, 0, 100);
    if (s.kurgu === 2) return Math.round(-lg(s.b, s.b ** s.n) * 1e6) / 1e6;
    if (s.kurgu === 3) return tam((t) => -(t - 1e-6) - s.h > 0 && !(-(t + 1e-6) - s.h > 0), -100, 100);
    if (s.kurgu === 4) return 1 + s.h - 1;
    const f = (x) => lg(s.b, x) + s.d, m = s.d + s.e; return kok((x) => f(x) - (2 * m - f(x)), 1e-6, 1e9);
  },
  1: (s) => {
    if (s.kurgu === 1) return kok((x) => s.b ** x + s.c - (s.b ** s.n + s.c), -50, 50);
    if (s.kurgu === 2) { const x = s.b ** s.m; return Math.round(Math.hypot(0, lg(s.b, x) - -lg(s.b, x)) * 1e6) / 1e6; }
    if (s.kurgu === 3) { const p = tam((t) => -(t - 1e-6) - s.h > 0 && !(-(t + 1e-6) - s.h > 0), -100, 100), q = tam((t) => s.h - (t - 1e-6) > 0 && !(s.h - (t + 1e-6) > 0), -100, 100); return q - p; }
    if (s.kurgu === 4) return s.m + (s.k - 0);
    return 2 * (s.d + s.e) - (lg(s.b, 1) + s.d);
  },
  2: (s) => {
    if (s.kurgu === 1) return kok((x) => lg(s.b, x - s.c), s.c + 1e-9, s.c + 100);
    if (s.kurgu === 2) return kok((x) => 2 * lg(s.b, x) - 2 * s.r, 1, 1e9);
    if (s.kurgu === 3) return Math.round(lg(s.b, s.h - (s.h - s.b ** s.n)) * 1e6) / 1e6;
    if (s.kurgu === 4) { const x = s.b ** s.m; return alanP([[1, 0], [x, s.m], [x + s.h, s.m + s.k], [1 + s.h, s.k]]); }
    const m = s.d + s.e; return kok((x) => 2 * m - (lg(s.b, x) + s.d), 1e-6, 1e12);
  },
} };
module.exports = S;
