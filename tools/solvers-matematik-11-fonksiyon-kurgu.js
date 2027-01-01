// Matematik · questions/matematik-11-fonksiyon-kurgu.js için bağımsız çözümler: fonksiyonları kurup tek tek deneme, sayma ve sayısal tarama.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
const kok = (g, lo, hi) => { let a = lo, b = hi; const isa = Math.sign(g(a)) || 1; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (Math.sign(g(m)) === isa) a = m; else b = m; } return (a + b) / 2; };
// köşeleri 0, 2, 4, … apsislerinde olan parçalı doğrusal fonksiyon
const parca = (v) => (x) => { const i = Math.min(Math.floor(x / 2), v.length - 2); return v[i] + ((v[i + 1] - v[i]) * (x - 2 * i)) / 2; };
// g(x) = L eşitliğinin [0, son] aralığındaki çözümleri, ince tarama ile (köşeler L değerini almaz)
const gecis = (g, L, son) => { const c = []; const n = son * 1000; for (let i = 0; i < n; i++) { const a = (i + 0.37) / 1000, b = (i + 1.37) / 1000; if (b <= son && (g(a) - L) * (g(b) - L) <= 0 && !(g(a) === L)) c.push((a + b) / 2); } return c; };
const PF = [[2, 3, 4, 5, 1], [3, 1, 2, 5, 4], [2, 1, 4, 3, 5], [5, 4, 3, 2, 1], [1, 3, 2, 5, 4], [4, 5, 1, 2, 3]];
const PG = [[2, 1, 3, 5, 4], [3, 4, 5, 1, 2], [1, 2, 4, 5, 3], [4, 3, 1, 2, 5], [5, 1, 2, 3, 4], [3, 2, 1, 4, 5]];

S["mat-11-fonksiyon-kurgu-kolay"] = (s) => {
  if (s.kurgu === 1) {
    const F = new Map([[1, s.a1], [2, s.a2], [3, s.a3], [4, s.a4]]), G = new Map([[3, s.b1], [4, s.b2], [5, s.b3], [6, s.b4]]), R = new Set();
    for (const [x, y] of F) if (G.has(x)) R.add(y + G.get(x));
    return [...R].reduce((a, b) => a + b, 0);
  }
  if (s.kurgu === 2) {
    const f = (x) => (x <= s.z1 - 1 ? 2 : x <= s.z1 + 1 ? 2 * (s.z1 - x) : x <= s.z2 - 1 ? -2 : x <= s.z2 + 1 ? 2 * (x - s.z2) : 2), g = (x) => Math.max(-3, Math.min(3, x - s.w));
    let t = 0; for (let i = 0; i <= 800; i++) { const x = i / 100; if (Math.abs(f(x) * g(x)) < 1e-9) t += x; } return yuv(t, 4);
  }
  if (s.kurgu === 3) { const R = new Set(); for (let x = -s.m; x <= s.n; x++) R.add(s.a * (x * x) + s.c); return R.size; }
  if (s.kurgu === 4) {
    const P = []; for (let i = 0; i <= 6; i++) { const z = i === s.a || i === s.b || i === s.c, r = (i > s.a) + (i > s.b) + (i > s.c), g = [s.s1, s.s2, s.s3, s.s4][r], mm = 1 + (((s.m * 5 + i * 3) >> 1) % 2); P.push(z ? i : i + g * mm); }
    let t = 0; for (let i = 0; i <= 600; i++) { const x = i / 100, k = Math.min(Math.floor(x), 5), y = P[k] + (P[k + 1] - P[k]) * (x - k); if (Math.abs(y - x) < 1e-9) t += x; } return yuv(t, 4);
  }
  const N = s.q * (s.c * s.k + s.d) - s.a * s.k; let n = N, a = s.d; for (let y = 0; y < s.k; y++) { n += s.a; a += s.c; } return yuv(n / a, 4);
};
S["mat-11-fonksiyon-kurgu-orta"] = (s) => {
  if (s.kurgu === 1) { const g = parca([s.p0, s.p1, s.p2, s.p3, s.p4]); return gecis((x) => s.a * g(x) + s.c, s.a * s.L + s.c, 8).length; }
  if (s.kurgu === 2) { for (let m = -50; m <= 400; m++) { let ok = true; for (let x = -200; x <= 200; x++) if (x * x - 2 * s.p * x + m - s.c < 0) { ok = false; break; } if (ok) return m; } return NaN; }
  if (s.kurgu === 3) { let en = Infinity; for (let i = -60000; i <= 60000; i++) { const u = i / 1000, x = (u + s.b) / s.a; en = Math.min(en, x * x - 2 * s.h * x + s.c); } return yuv(en, 3); }
  if (s.kurgu === 4) { const g = (x) => s.g0 + s.k * x, h = (x) => s.g0 + s.n + (s.m + s.k) * x, f = (x) => h(x) - g(x); return yuv(kok((x) => f(x) - (s.m * s.x0 + s.n), -100, 200), 5); }
  const M = s.c * (s.a + s.t) ** 2 + s.d; return yuv(kok((t) => s.c * (s.a + t) ** 2 + s.d - M, -s.a, 100), 5);
};
S["mat-11-fonksiyon-kurgu-zor"] = (s) => {
  if (s.kurgu === 1) {
    const f = parca([s.s0, s.s1, s.s2, s.s3].map((e) => s.t + 2 * e)), g = parca([s.g0, s.g1, s.g2, s.g3, s.g4]);
    const U = gecis(f, s.t, 6).map((u) => Math.round(u)); return U.reduce((n, u) => n + gecis(g, u, 8).length, 0);
  }
  if (s.kurgu === 2) { const f = parca([s.w0, s.w1, s.w2, s.w3, s.w4]); let lo = Infinity, hi = -Infinity; for (let i = 0; i <= (s.L + s.R) * 1000; i++) { const x = s.h - s.L + i / 1000, y = f(Math.abs(x - s.h)); lo = Math.min(lo, y); hi = Math.max(hi, y); } let n = 0; for (let k = -10; k <= 10; k++) if (k >= lo - 1e-9 && k <= hi + 1e-9) n++; return n; }
  if (s.kurgu === 3) { let n = 0; const g = (x) => s.a * x - s.k; for (let x = -500; x <= 500; x++) if (g(x) ** 2 <= g(x * x)) n++; return n; }
  if (s.kurgu === 4) {
    const F = [].concat(Array(s.n1).fill("p"), Array(s.n2).fill("q"), Array(s.n3).fill("r")), H = [].concat(Array(s.e1).fill("p"), Array(s.e2).fill("q"), Array(s.e3).fill("r"));
    const say = (i) => (i === H.length ? 1 : F.reduce((t, c) => t + (c === H[i] ? say(i + 1) : 0), 0));
    return say(0);
  }
  const f = parca([s.f0, s.f1, s.f2, s.f3, s.f4]), g = parca([s.g0, s.g1, s.g2, s.g3, s.g4]); let n = 0; for (let x = 0; x <= 8; x++) if (Number.isFinite(Math.sqrt(f(x)) / g(x))) n++; return n;
};
const tersBul = (f, v) => yuv(kok((x) => f(x) - v, -1000, 1000), 5);
S["yazili-mat-11-fonksiyon-kurgu"] = { parts: {
  0: (s) => [() => (s.n + s.m * s.a) + (s.g0 + s.k * s.a), () => s.c * (s.a * s.t) + s.d, () => PG[s.j - 1][PF[s.i - 1][s.p - 1] - 1], () => { let e = -Infinity; for (let x = -100; x <= 100; x++) if (Number.isFinite(Math.sqrt(s.a - x))) e = Math.max(e, x); return e; }, () => (s.b - Math.abs(s.c - s.a))][s.kurgu - 1](),
  1: (s) => [() => { const g = (x) => s.g0 + s.k * x; return s.n + s.m * g(s.b); }, () => s.e * (s.c * (s.a * s.t) + s.d) + s.s, () => { for (let x = 1; x <= 5; x++) if (PG[s.j - 1][PF[s.i - 1][x - 1] - 1] === s.q) return x; return NaN; }, () => { let n = 0; for (let x = 1; x <= 200; x++) if (Number.isFinite(Math.sqrt(s.a - x) / (x - s.c))) n++; return n; }, () => { let p = 1; for (let x = -50; x <= 100; x++) if (s.b - Math.abs(x - s.a) === 0) p *= x; return p; }][s.kurgu - 1](),
  2: (s) => [() => { const h = (x) => s.n + s.m * (s.g0 + s.k * x); return tersBul(h, h(s.t)); }, () => { const P = s.e * (s.c * s.a * s.r + s.d) + s.s; return tersBul((t) => s.e * (s.c * s.a * t + s.d) + s.s, P); }, () => { const f = PF[s.i - 1], g = PG[s.j - 1]; let n = 0; for (let x = 0; x < 5; x++) if (f[g[x] - 1] === g[f[x] - 1]) n++; return n; }, () => { const x = s.a - s.r * s.r; return yuv(Math.sqrt(s.a - x) / (x - s.c), 3); }, () => { let t = 0; const n = 200000, lo = s.a - 20, h = 40 / n; for (let i = 0; i < n; i++) t += Math.max(0, s.b - Math.abs(lo + (i + 0.5) * h - s.a)) * h; return yuv(t, 3); }][s.kurgu - 1](),
} };
module.exports = S;
