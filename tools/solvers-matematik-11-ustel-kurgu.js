// Matematik · questions/matematik-11-ustel-kurgu.js için bağımsız çözümler: adım adım benzetme, sayma, tarama, koordinat ve sayısal kök bulma.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
const kok = (g, lo, hi) => { let a = lo, b = hi; const isa = Math.sign(g(a)) || 1; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (Math.sign(g(m)) === isa) a = m; else b = m; } return (a + b) / 2; };
const alan = (P) => Math.abs(P.reduce((t, p, i) => { const q = P[(i + 1) % P.length]; return t + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2;
// kosul ilk kez sağlanana kadar adım sayar
const say = (bas, adim, kosul) => { let x = bas, n = 0; while (!kosul(x) && n < 1000) { x = adim(x); n++; } return n; };
const tl = (y, b) => Math.log(y) / Math.log(b);

S["mat-11-ustel-kurgu-kolay"] = (s) => {
  if (s.kurgu === 1) { let a = s.N; for (let yil = 0; yil < s.h * s.k; yil += s.h) a /= s.b; return yuv(a); }
  if (s.kurgu === 2) { const r = kok((t) => s.V * t * t - s.W, 1, 20); return yuv(s.V * r, 4); }
  if (s.kurgu === 3) { const w = s.b ** s.p + s.c; return yuv(alan([[0, 0], [s.p, w], [w, s.p]]), 6); }
  if (s.kurgu === 4) return yuv(kok((x) => Math.log10(s.a) + Math.log10(s.c) + Math.log10(x) - s.k, 1e-6, 1e6), 6);
  { let K = s.A, L = s.B; for (let i = 0; i < s.n; i++) { K += s.d; L *= s.b; } return L - K; }
};
S["mat-11-ustel-kurgu-orta"] = (s) => {
  if (s.kurgu === 1) { const r = kok((t) => s.u * t ** 3 - s.w, 0, 1); return yuv(s.u / r / r, 4); }
  if (s.kurgu === 2) return s.h * say(s.c, (x) => (x * s.p) / s.q, (x) => x < s.e);
  if (s.kurgu === 3) { const g = (y) => kok((x) => s.b ** x + s.d - y, -20, 20); return yuv(g(s.w) - g(s.u), 6); }
  if (s.kurgu === 4) return yuv(kok((x) => tl(x, s.b) * tl(s.b ** s.m * x, s.b) - s.A, 1, 1e5), 6);
  { const hedef = BigInt(s.a) ** BigInt(s.m), c = BigInt(s.c); let n = 0, x = 1n; while (x < hedef) { x *= c; n++; } return n; }
};
S["mat-11-ustel-kurgu-zor"] = (s) => {
  if (s.kurgu === 1) { let adet = 0; const dt = 0.01, son = 12 * s.h; for (let i = 0; i <= son / dt; i++) { const u = 2 ** ((i * dt) / s.h); if ((s.p + s.q) * u - u * u >= s.p * s.q - 1e-9) adet++; } return yuv((adet - 1) * dt, 1); }
  if (s.kurgu === 2) { const g = (x) => s.b ** (x / s.s) - s.c - x, x = kok(g, 0, 60); return yuv(x * x, 5); }
  if (s.kurgu === 3) { const hedef = (s.n * s.n + 1) / s.n; for (let b = 2; b <= 1000; b++) { const a = s.N / b; if (a > b && Number.isInteger(a) && Math.abs(tl(b, a) + tl(a, b) - hedef) < 1e-9) return a + b; } return NaN; }
  if (s.kurgu === 4) return yuv(kok((t) => s.N * 2 ** (t / s.h) - s.R * s.M * 2 ** (-t / s.h), 0, 200), 6);
  { const n = 4000, dy = s.d / n; let t = 0; for (let i = 0; i < n; i++) { const y = s.u + (i + 0.5) * dy, sag = kok((x) => s.b ** x - y, -30, 30), sol = kok((x) => s.b ** s.m * s.b ** x - y, -30, 30); t += (sag - sol) * dy; } return yuv(t, 4); }
};
const ters = (s, y) => kok((x) => s.b ** (x - s.h) + s.k - y, -60, 60);
const tuz = (s, n) => { let m = s.M; for (let i = 0; i < n; i++) m -= m / s.n; return m; };
const kenar = (s) => [Math.round(tl(2 ** s.i, 2)), Math.round(tl(4 ** s.j, 4)), Math.round(tl(8 ** s.k, 8))];
S["yazili-mat-11-ustel-kurgu"] = { parts: {
  0: (s) => yuv([
    () => { let a = s.a; for (let i = 0; i < 2; i++) a *= s.r; return a; },
    () => s.b ** (s.h + 2 - s.h) + s.k,
    () => kenar(s).reduce((t, x) => t + x, 0),
    () => 2 ** kok((y) => y - (s.c + (s.m * 0) / s.T), -50, 50),
    () => tuz(s, 1),
  ][s.kurgu - 1](), 3),
  1: (s) => yuv([
    () => { const a = s.a * s.r * s.r; return (a * a) / (s.a * s.a); },
    () => ters(s, s.b ** 3 + s.k),
    () => { const [a, b, c] = kenar(s), K = [[a, b], [a, b], [a, c], [a, c], [b, c], [b, c]]; return K.reduce((t, [p, q]) => t + p * q, 0); },
    () => { const lg = (t) => s.c + (s.m * t) / s.T; return say(0, (t) => t + 1, (t) => Math.abs(2 ** lg(t) - 2 * 2 ** lg(0)) < 1e-6); },
    () => s.M - tuz(s, 3),
  ][s.kurgu - 1](), 4),
  2: (s) => yuv([
    () => say(s.a * s.a, (A) => A * s.r * s.r, (A) => A > s.K * s.a * s.a),
    () => { let x = s.k - 3; while (!(x - s.k > 0)) x++; return x; },
    () => { const [a, b, c] = kenar(s); let v = 0; for (let x = 0; x < a; x++) for (let y = 0; y < b; y++) for (let z = 0; z < c; z++) v++; return v; },
    () => kok((t) => 2 ** (s.c + (s.m * t) / s.T) - 2 ** (s.c + s.e), 0, 200),
    () => say(s.M, (m) => m - m / s.n, (m) => m < s.M / s.d - 1e-9),
  ][s.kurgu - 1](), 3),
} };
module.exports = S;
