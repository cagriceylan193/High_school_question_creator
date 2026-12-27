// Matematik · questions/matematik-12-polinom-saha.js için bağımsız çözümler: kapalı formül yerine deneme, sayma ve sayısal yöntem.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
// [lo, hi] aralığında işaret değiştiren g'nin kökü (ikiye bölme)
const kok = (g, lo, hi) => { let a = lo, b = hi; const isa = Math.sign(g(a)) || 1; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (Math.sign(g(m)) === isa) a = m; else b = m; } return (a + b) / 2; };
const integral = (g, a, b, n = 4000) => { const h = (b - a) / n; let t = g(a) + g(b); for (let i = 1; i < n; i++) t += (i % 2 ? 4 : 2) * g(a + i * h); return (t * h) / 3; };
const turev = (g, x, h = 1e-4) => (g(x + h) - g(x - h)) / (2 * h);
// g'yi [a, b] üzerinde en büyük yapan x (kaba tarama + üçe bölme)
const enBuyuk = (g, a, b) => { let bx = a, bv = -Infinity; for (let i = 0; i <= 2000; i++) { const x = a + ((b - a) * i) / 2000, t = g(x); if (t > bv) { bv = t; bx = x; } } let lo = Math.max(a, bx - (b - a) / 2000), hi = Math.min(b, bx + (b - a) / 2000); for (let i = 0; i < 100; i++) { const p = lo + (hi - lo) / 3, q = hi - (hi - lo) / 3; if (g(p) < g(q)) lo = p; else hi = q; } return (lo + hi) / 2; };
// değerler polinomlar doğrudan hesaplanarak, sayımlar tek tek denenerek bulunur
const bol = (n) => { const l = []; for (let k = 1; k <= n; k++) if (n % k === 0) l.push(k); return l; };
const BN = [12, 16, 18, 20, 24, 28, 30, 32, 36, 40, 42, 45, 48, 54, 60, 64, 72, 80, 84, 90, 96, 100, 120];
const KS3 = [[2, 3, 6], [1, 4, 8], [2, 6, 9], [3, 4, 12], [2, 5, 14], [2, 10, 11], [8, 9, 12], [1, 6, 18], [6, 10, 15], [4, 5, 20], [4, 8, 19], [4, 13, 16], [8, 11, 16], [3, 6, 22], [3, 14, 18], [6, 13, 18]];
const BL = []; [20, 28, 30, 36, 42, 45, 48, 60, 72, 84, 90, 96, 120, 144, 168, 180].forEach((R) => [2, 3, 5].forEach((c) => { const t = bol(R), n = t.filter((d) => d > c).length; if (n >= 3 && t.length !== n) BL.push([R, c]); }));
const say = (a, b, g) => { let n = 0; for (let x = a; x <= b; x++) if (g(x)) n++; return n; };
// kökleri verilen üçüncü derece denklemin tam sayı kökleri, katsayılardan taranır
const kok3 = (S1, Q, R) => { const l = []; for (let x = 1; x <= 60; x++) if (x ** 3 - S1 * x * x + Q * x - R === 0) l.push(x); return l; };
const kats = (p, q, r) => kok3(p + q + r, p * q + q * r + p * r, p * q * r);
S["mat-12-polinom-saha-kolay"] = (s) => {
  if (s.kurgu === 1) { const P = (x) => x ** 3 + s.a * x + s.b; return P(s.k) - P(-s.k); }
  if (s.kurgu === 2) { const x = 0, F = s.a / (x - s.p) + s.b / (x + s.q); return yuv(F * (x - s.p) * (x + s.q), 6); }
  if (s.kurgu === 3) { const p = s.a, q = p + s.d, r = q + s.e, P = (x) => (x - p) * (x - q) * (x - r); let t = 0; for (let x = -10; x < 60; x++) if (P(x - s.k) === 0) t += x; return t; }
  if (s.kurgu === 4) { const P = (x) => (s.a * x + s.b) * (x + s.c); return (P(1) - P(-1)) / 2; }
  return say(1, 5000, (n) => (n * n + s.a * n + BN[s.i - 1]) % n === 0);
};
S["mat-12-polinom-saha-orta"] = (s) => {
  if (s.kurgu === 1) { let c = [1, s.a, s.b, s.c, s.d]; for (let i = 0; i < 3; i++) c[i + 2] -= c[i]; return c[3] * s.t + c[4]; }
  if (s.kurgu === 2) { const B = s.a * s.b + s.b; for (let a = 1; a < 50; a++) if (a * a === s.a * s.a) return a * s.t + kok((b) => a * b + b - B, -500, 500); }
  if (s.kurgu === 3) { const x = s.a + 1e-7, F = ((s.A + s.B) * x - (s.A * s.b + s.B * s.a)) / ((x - s.a) * (x - s.b)); return yuv(F * (x - s.a), 3); }
  if (s.kurgu === 4) return say(1, 999, (x) => x * x + s.p * (s.p + s.d) <= (2 * s.p + s.d) * x);
  const g = (x) => s.k * x + (s.k * s.p * s.p) / x; return yuv(g(enBuyuk((x) => -g(x), 0.1, 60)), 4);
};
S["mat-12-polinom-saha-zor"] = (s) => {
  if (s.kurgu === 1) return yuv(Math.hypot(...kats(...KS3[s.i - 1])), 6);
  if (s.kurgu === 2) { let t = 0; for (let i = 0; i < s.n; i++) t += s.d / ((s.a + i * s.d) * (s.a + (i + 1) * s.d)); return t; }
  if (s.kurgu === 3) { const [a, b, c] = kats(s.p, s.q, s.r); return (a + b) * (b + c) * (c + a); }
  if (s.kurgu === 4) return yuv(integral((x) => (s.k / s.a / s.a) * x - (s.k / s.b / s.b) * x, 0, s.a, 2000) + integral((x) => s.k / s.a + ((x - s.a) * (s.k / s.b - s.k / s.a)) / (s.b - s.a) - (s.k / s.b / s.b) * x, s.a, s.b, 2000), 3);
  const [R, c] = BL[s.i - 1], b = R - c * c + s.a * c; return say(1, 5000, (n) => (n * n + s.a * n + b) % (n + c) === 0);
};
S["yazili-mat-12-polinom-saha"] = { parts: {
  0: (s) => yuv([() => { const A = (s.g * s.u * s.w) ** 2, x = s.g * s.u * s.u; return 2 * x + (2 * A) / x; }, () => { let t = s.F; for (let i = 0; i < s.n; i++) t += s.a; return t / s.n; }, () => { let t = 0; for (let i = 1; i <= s.n; i++) t += i * i; return t; }, () => { let t = 5 * s.m * s.n; for (let i = 0; i < s.k; i++) t += 100; return t / (s.n + s.k); }, () => boya(s.n, 1)][s.kurgu - 1](), 4),
  1: (s) => yuv([() => { const A = (s.g * s.u * s.w) ** 2, g = (x) => 2 * x + (2 * A) / x, t = g(s.g * s.u * s.u); return kok((x) => g(x) - t, Math.sqrt(A), 1e4); }, () => kok((x) => s.F + s.a * x - (s.a + s.d) * x, 0, 1e5), () => { let t = (s.m * (s.m + 1) * (2 * s.m + 1)) / 6, i = 0; while (t > 0) { i++; t -= i * i; } return i; }, () => kok((x) => (5 * s.m * s.n + 100 * x) / (s.n + x) - s.z, 0, 1e4), () => boya(s.n, 0)][s.kurgu - 1](), 4),
  2: (s) => yuv([() => { const A = (s.g * s.u * s.w) ** 2, g = (x) => 2 * x + (2 * A) / x; return g(enBuyuk((x) => -g(x), 0.5, 400)); }, () => kok((x) => (s.F + s.a * x) / x - s.a - s.z, 1e-3, 1e5), () => { const S1 = (n) => { let t = 0; for (let i = 1; i <= n; i++) t += i * i; return t; }; return S1(s.k) - S1(s.k - 1); }, () => { let t = 5 * s.m * s.n, n = s.n; while (t / n < s.z - 1e-9) { t += 100; n++; } return t; }, () => { for (let n = 2; n < 20; n++) if (boya(n, 2) === 12 * (s.m - 2) && n > 2) return n; }][s.kurgu - 1](), 4),
} };
function boya(n, k) { let t = 0; for (let x = 1; x <= n; x++) for (let y = 1; y <= n; y++) for (let z = 1; z <= n; z++) { let b = 0; for (const c of [x, y, z]) b += (c === 1) + (c === n); if (b === k) t++; } return t; }
module.exports = S;
