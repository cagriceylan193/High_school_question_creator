// Matematik · questions/matematik-11-ters-kurgu.js için bağımsız çözümler: fonksiyonlar yeniden kurulur, tersler deneme, sayma ve ikiye bölme ile bulunur.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
// artan g(x) = v denklemi
const coz = (g, v, a, b, n = 100) => { for (let i = 0; i < n; i++) { const m = (a + b) / 2; if (g(m) < v) a = m; else b = m; } return (a + b) / 2; };
const dg = (P) => (x) => { let i = 0; while (i < P.length - 2 && x > P[i + 1][0]) i++; const [a, b] = P[i], [c, d] = P[i + 1]; return b + ((d - b) * (x - a)) / (c - a); };
const alan = (l) => Math.abs(l.reduce((t, p, i) => { const q = l[(i + 1) % l.length]; return t + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2;
const permler = (l) => (l.length < 2 ? [l] : l.flatMap((x, i) => permler(l.filter((_, j) => j !== i)).map((r) => [x, ...r])));
const P6 = permler([1, 2, 3, 4, 5, 6]);
const kurallar = (s, ad) => [1, 2, 3, 4, 5].map((i) => s[ad + i]);

S["mat-11-ters-kurgu-kolay"] = (s) => {
  if (s.kurgu === 1) return yuv(alan([[0, 0], [s.p, s.q], [s.q, s.p]]));
  if (s.kurgu === 2) { const l = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].filter((x) => (s.a * x + s.b) % 10 === s.r); return l.length === 1 ? l[0] : NaN; }
  if (s.kurgu === 3) return yuv(coz((x) => -(Math.abs(x - s.h) + s.k), -s.w, -1000, s.h));
  if (s.kurgu === 4) { const f = (u) => s.c * ((u + s.b) / s.a) + s.d; return yuv(coz(f, s.c * s.t + s.d, -1000, 1000)); }
  { // f(x) = m·x + n: f(p) = q, f(q) = p koşullarını sağlayan eğim taranır
    for (let m = -50; m <= 50; m++) { const n = s.q - (m / 10) * s.p, f = (x) => (m / 10) * x + n; if (m !== 10 && Math.abs(f(f(1.7)) - 1.7) < 1e-9 && Math.abs(f(f(-4)) + 4) < 1e-9) return yuv(f(s.r)); } return NaN; }
};
S["mat-11-ters-kurgu-orta"] = (s) => {
  if (s.kurgu === 1) { const f = (x) => s.a * x + s.b, fters = (y) => coz(f, y, -1000, 1000), h = (x) => x * x - s.c; const w = coz(fters, s.k, -1000, 1000); return yuv(h(w), 4); }
  if (s.kurgu === 2) { const l = P6.filter((p) => p.every((v, i) => v !== i + 1 && p[v - 1] === i + 1) && p[s.a - 1] === s.b && p[s.c - 1] === s.d); return l.length === 1 ? s.m * l[0][s.e - 1] + l[0][s.b - 1] : NaN; }
  if (s.kurgu === 3) { // alan(q) = iki grafik arasındaki sayısal integral
    const al = (q) => { const f = dg([[0, 0], [s.p, q], [s.m, s.m]]); const N = 400; let T = 0; for (let i = 0; i < N; i++) { const x = (s.m * (i + 0.5)) / N; T += (f(x) - coz(f, x, 0, s.m, 50)) * (s.m / N); } return T; };
    return yuv(coz(al, s.m * s.d, s.p, s.m, 50), 2); }
  if (s.kurgu === 4) { const fg = (t) => coz((v) => (v - s.p) / s.q, t, -1000, 10000), g = (t) => s.r * t + s.s; return yuv(fg(coz(g, s.r * s.n + s.s, -1000, 1000)), 4); }
  { const f = (x) => s.p * x + s.q * Math.abs(x); return coz(f, (s.p + s.q) * s.m, -1000, 1000) - coz(f, -(s.p - s.q) * s.n, -1000, 1000); }
};
S["mat-11-ters-kurgu-zor"] = (s) => {
  if (s.kurgu === 1) { const f = (x) => x * x, g = (x) => s.a * x + s.b; return yuv(coz((x) => f(g(x)), (s.a * s.t + s.b) ** 2, 0, 1000) + coz((x) => g(f(x)), s.a * s.m * s.m + s.b, 0, 1000), 5); }
  if (s.kurgu === 2) { const f = (x) => s.c - (x * x) / s.k, son = Math.sqrt(s.c * s.k); // f(f(x)) = x köklerinden f(x) ≠ x olanlar
    const g = (x) => f(f(x)) - x, l = []; const N = 20000; for (let i = 0; i < N; i++) { let a = (son * i) / N, b = (son * (i + 1)) / N; if (g(a) * g(b) < 0 || g(a) === 0) { const sa = Math.sign(g(a)); for (let j = 0; j < 100; j++) { const m = (a + b) / 2; if (Math.sign(g(m)) === sa) a = m; else b = m; } if (Math.abs(f(a) - a) > 1e-5) l.push(a); } }
    return l.length === 2 ? yuv(l[0] ** 2 + l[1] ** 2, 4) : NaN; }
  if (s.kurgu === 3) { const f = dg([[0, 0], [s.x1, s.y1], [s.a, s.a], [s.x2, s.y2], [s.b, s.b], [s.x3, s.y3], [12, 12]]); let T = 0; for (let x = 0; x <= 12; x++) if (f(x) >= coz(f, x, 0, 12) - 1e-9) T += x; return T; }
  if (s.kurgu === 4) { const f = (x) => x * x - (s.r1 + s.r2 - 1) * x + s.r1 * s.r2, tepe = (s.r1 + s.r2 - 1) / 2; // f(a) = a, a ≥ tepe
    const a = coz((x) => f(x) - x, 0, Math.max(tepe, (s.r1 + s.r2) / 2), 1000); return yuv(a + coz(f, s.v, a, 1000), 5); }
  { const g = (x) => s.a * x + s.b, gt = (y) => coz(g, y, -1e4, 1e4), h = (x) => g(s.k / gt(x)); return yuv(h(h(h(s.b + s.d))), 4); }
};
S["yazili-mat-11-ters-kurgu"] = { parts: (() => {
  const gf = (s, C) => s.m * (C / s.k + s.b);
  const par = (s) => dg([[0, s.b], [s.x1, s.y1], [s.m, s.y2]]);
  const rf = (s) => (x) => (s.a * x + s.b) / (x - s.a);
  const F = (s) => kurallar(s, "f"), G = (s) => kurallar(s, "g");
  const bul = (h, v) => [1, 2, 3, 4, 5].find((x) => h(x) === v);
  return {
    0: (s) => [
      () => yuv(gf(s, s.k * s.j)),
      () => { // a'nın en küçüğü: g'nin artmaya başladığı yer
        const g = (x) => x * x - 2 * s.p * x + s.q; let en = 0; for (let i = -2000; i <= 2000; i++) if (g(i / 100) < g(en)) en = i / 100; return yuv(en, 2); },
      () => yuv(coz(par(s), s.y1, 0, s.m), 4),
      () => { // hangi a için f(f(x)) = x
        for (let a = -20; a <= 20; a++) { const f = (x) => (s.a * x + s.b) / (x - a); if ([0.37, 11.3, -7.9].every((x) => Math.abs(f(f(x)) - x) < 1e-7)) return a; } return NaN; },
      () => bul((x) => F(s)[G(s)[x - 1] - 1], s.fg),
    ][s.kurgu - 1](),
    1: (s) => [
      () => yuv(coz((C) => gf(s, C), s.m * (s.h + s.b), -10000, 10000), 4),
      () => { const g = (x) => x * x - 2 * s.p * x + s.q; let m = Infinity; for (let i = 0; i <= 4000; i++) m = Math.min(m, g(s.p + i / 200)); return yuv(m, 3); },
      () => { const f = par(s), t = (y) => coz(f, y, 0, s.m); return (t(s.y2) - t(s.y1)) / (s.y2 - s.y1); },
      () => rf(s)(s.a + s.d),
      () => bul((x) => G(s)[F(s)[x - 1] - 1], s.gf),
    ][s.kurgu - 1](),
    2: (s) => [
      () => yuv(coz((C) => gf(s, C), gf(s, 100) + s.m * s.e, -10000, 10000) - 100, 4),
      () => yuv(coz((x) => x * x - 2 * s.p * x + s.q, s.n * s.n + s.r, s.p, 1000), 4),
      () => { const f = par(s); let n = 0; for (let v = -5; v <= 40; v++) if (v >= f(0) && v <= f(s.m)) n++; return n; },
      () => yuv(coz((x) => x - rf(s)(x), 0, s.a + 1e-9, 1000), 5),
      () => { const f = F(s), g = G(s), v = g[s.d - 1]; return bul((x) => g[bul((y) => f[y - 1], x) - 1], v); },
    ][s.kurgu - 1](),
  };
})() };
module.exports = S;
