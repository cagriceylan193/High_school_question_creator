// Matematik · parabol yargıları ve fonksiyon kalıpları (questions/matematik-10-fonksiyon-yargi-donusum.js) için bağımsız çözümler:
// katsayılar doğrusal denklem çözülerek, kökler ve uç değerler tarama/ikiye bölme ile bulunur.
"use strict";
const S = {};
// üç noktadan ax² + bx + c (Cramer)
const det = (m) => m[0][0] * (m[1][1] * m[2][2] - m[1][2] * m[2][1]) - m[0][1] * (m[1][0] * m[2][2] - m[1][2] * m[2][0]) + m[0][2] * (m[1][0] * m[2][1] - m[1][1] * m[2][0]);
const uydur = (pts) => {
  const M = pts.map(([x]) => [x * x, x, 1]), D = det(M);
  return [0, 1, 2].map((i) => det(M.map((r, j) => r.map((v, k) => (k === i ? pts[j][1] : v)))) / D);
};
const par = ([a, b, c]) => (x) => a * x * x + b * x + c;
const kokSay = (g) => { let n = 0, onceki = g(-60); for (let i = -5999; i <= 6000; i++) { const y = g(i / 100 + 0.0013); if (y * onceki < 0) n++; onceki = y; } return n; };
const uc = (g, max) => { let m = max ? -Infinity : Infinity; for (let i = -4000; i <= 4000; i++) { const y = g(i / 100); m = max ? Math.max(m, y) : Math.min(m, y); } return m; };
const ikiye = (g, lo, hi) => { for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2; if (g(lo) * g(m) <= 0) hi = m; else lo = m; } return (lo + hi) / 2; };
const eq = (a, b) => Math.abs(a - b) < 1e-6;

S["mat-10-parabol-yargi"] = { statements: (s) => {
  const k = s.kurgu || 1;
  if (k === 1) {
    const [a, b, c] = uydur([[s.r1, 0], [s.r2, 0], [s.r1 - 1, s.sa * (s.r2 - s.r1 + 1)]]);
    return [s.s1 ? a * b > 0 : a * b < 0, s.s2 ? c > 0 : c < 0, s.s3 ? a + b + c > 0 : a + b + c < 0];
  }
  if (k === 2) {
    const f = (x) => s.sa * (x - s.h) ** 2 + s.k, m = s.k + (s.s2 ? 1 : -1) * s.sa * s.d;
    const artar = f(s.h + 2.5) > f(s.h + 1.5);
    return [eq(f(s.h - s.t), f(s.h + s.t + 1 - s.s1)), kokSay((x) => f(x) - m) === 2, s.s3 ? artar : !artar];
  }
  if (k === 3) {
    const f = par(uydur([[s.h1, s.k1], [s.h1 - 1, s.k1 + s.a1], [s.h1 + 1, s.k1 + s.a1]]));
    const g = par(uydur([[s.h2, s.k2], [s.h2 - 1, s.k2 - s.a2], [s.h2 + 1, s.k2 - s.a2]]));
    const lead = (p) => Math.abs((p(1) + p(-1)) / 2 - p(0));
    const n = kokSay((x) => f(x) - g(x));
    return [s.s1 ? lead(f) > lead(g) : lead(f) < lead(g), s.h2 - s.h1 + 1 - s.s2 === s.h2 - s.h1, s.s3 ? n === 2 : n === 0];
  }
  if (k === 4) {
    const h = par(uydur([[0, s.h0], [s.T, s.h0 + 5 * s.T * s.T], [2 * s.T, s.h0]]));
    const tepe = uc(h, true);
    return [eq(h(2 * s.T + 1 - s.s1), s.h0), eq(h(s.T - s.u), h(s.T + s.u + 1 - s.s2)), eq(s.s3 ? s.h0 + 5 * s.T * s.T - s.h0 : s.h0 + 5 * s.T * s.T, tepe - h(0))];
  }
  const f = par(uydur([[s.h - 2, s.k + 4 * s.a], [s.h - 1, s.k + s.a], [s.h, s.k]]));
  const x0 = s.h + 1 - s.s1;
  return [eq(f(x0 - 3), f(x0 + 3)), eq(f(s.h + 3), s.k + (7 + 2 * s.s2) * s.a), eq(uc(f, !s.s3), s.k)];
} };

S["mat-10-parabol-kural-yazma"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return par(uydur([[s.h, s.k], [s.h + s.e, s.q], [s.h - s.e, s.q]]))(s.h + s.g);
  if (k === 2) return uc(par(uydur([[0, 0], [s.L, 0], [s.p, s.q]])), true);
  if (k === 3) {
    // b: f(p) = f(q) koşulundan, c: f(r) = s koşulundan
    const b = -(s.q * s.q - s.p * s.p) / (s.q - s.p), c = s.s - s.r * s.r - b * s.r;
    return uc((x) => x * x + b * x + c, false);
  }
  if (k === 4) return ikiye((r) => s.a * (0 - r) ** 2 + s.k - s.c, 0, 100);
  return par(uydur([[0, s.c], [1, s.y1], [2, s.y2]]))(s.n);
};

S["mat-10-ters-rasyonel-karekok-zor"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) {
    const F = (x) => Math.sqrt(x + s.a) + s.b;
    return ikiye((x) => F(x) - x, Math.max(-s.a, 0), 200);
  }
  if (k === 2) {
    // y tam sayısı f'nin görüntüsünde mi ve f(u) = y olan u en çok c mi?
    let n = 0;
    for (let y = -50; y <= 100; y++) { if (y < s.b) continue; const u = (y - s.b) ** 2 + s.a; if (u <= s.c) n++; }
    return n;
  }
  if (k === 3) {
    const f = (x) => (s.a * x + s.b) / (x - s.c);
    let m = null;
    for (let x = -20; x <= 20; x++) if (!Number.isFinite(f(x))) m = x;
    const nn = Math.round(f(1e9) * 1000) / 1000;
    return Math.hypot(m - s.p, nn - s.r);
  }
  if (k === 4) return ikiye((a) => Math.sqrt(s.m + a) - (s.n + Math.sqrt(a)), 0, 2000);
  return ikiye((x) => (Math.sqrt(x) + s.e) ** 2 - x - s.E, 0, 5000);
};
module.exports = S;
