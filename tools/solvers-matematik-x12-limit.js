// x12 limit, asimptot ve süreklilik kalıpları (questions/matematik-x12-limit.js) için bağımsız çözümler: sayısal limit, deneme.
"use strict";
const { yuv, turev, lim1, lim, ilk, yakin } = require("./_x12-yardim.js");
const S = {}, UZ = 1e9, b = (x) => x === 1;
const parca = (...l) => (x) => l.find(([k]) => k(x))[1](x); // parçalı fonksiyon: [koşul, kural]
const dogru = (x1, y1, x2, y2) => (x) => y1 + ((y2 - y1) * (x - x1)) / (x2 - x1);
const suz = (g, l, r) => yuv(lim1(g, l, r), 4);
const uzak = (g) => yuv(g(UZ), 4);
S["mat-12x-limit-grafik-oku"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const g = parca([(x) => x <= s.a, () => s.p], [() => true, () => s.q]); return 10 * (suz(g, s.a, 1) - suz(g, s.a, -1)); }
  if (k === 2) return lim((x) => (x === s.a ? s.V : dogru(0, s.L - s.a * s.m, 8, s.L + (8 - s.a) * s.m)(x)), s.a);
  if (k === 3) { const g = parca([(x) => x <= s.a, () => s.p], [(x) => x < s.b, dogru(s.a, s.q, s.b, s.r)], [() => true, () => s.t]); return yuv(suz(g, s.a, 1) + suz(g, s.b, -1), 3); }
  if (k === 4) return lim((x) => s.c * dogru(0, s.L > 4 ? 1 : 7, s.a, s.L)(x) + s.e, s.a);
  return lim((x) => dogru(0, s.p + 1, s.a, s.p)(x) * dogru(0, s.q - 1, s.a, s.q)(x), s.a);
};
S["mat-12x-limit-asimptot-model"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return uzak((x) => (s.F + s.c * x) / x);
  if (k === 2) { const N = (t) => (s.k * t + s.b) / (t + s.d); return uzak(N) - N(0); }
  if (k === 3) return uzak((t) => (s.s * s.r * t) / (s.V + s.r * t));
  if (k === 4) { const g = (x) => (s.k * x + s.b) / (x - s.d); return uzak(g) + ilk((x) => !Number.isFinite(g(x)), 0, 50); }
  return ilk((o) => yakin((s.L * s.t + o * s.d) / (s.t + s.d), s.w));
};
S["mat-12x-limit-asimptot-yargi"] = { statements: (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const g = (x) => s.k + s.r / (x - s.d); return [Math.abs(g((b(s.s1) ? s.d : s.k) + 1e-9)) > 1e6, uzak(g) === (b(s.s2) ? s.k : s.d), b(s.s3) ? g(s.d + 1e-9) > 1e6 : g(s.d + 1e-9) < -1e6]; }
  if (k === 2) { const M = (x) => (s.F + s.c * x) / x; return [yakin(M(s.n), s.F / s.n + s.c + 5 * (1 - s.s1)), yuv(M(UZ), 4) === (b(s.s2) ? s.c : 0), b(s.s3) === M(1e6) > s.c]; }
  if (k === 3) { const g = (t) => s.c + s.A * Math.pow(0.5, t); return [g(0) === (b(s.s1) ? s.c + s.A : s.A), yuv(g(200)) === (b(s.s2) ? s.c : 0), g(2) === s.c + (s.A / 4) * (2 - s.s3)]; }
  if (k === 4) { const g = (x) => ((x - s.a) * (x + s.b)) / (x - s.a), l = lim(g, s.a); return [b(s.s1) ? Number.isNaN(g(s.a)) : g(s.a) === s.a + s.b, l === (b(s.s2) ? s.a + s.b : s.b - s.a), b(s.s3) === Number.isFinite(l)]; }
  const g = (x) => s.L / x; return [b(s.s1) ? g(1e-9) > 1e6 : yakin(g(1e-9), 0), uzak(g) === (b(s.s2) ? 0 : s.L), b(s.s3) ? g(100) === g(50) / 2 : [10, 20, 50].every((x) => g(x) - g(2 * x) === 2)];
} };
S["mat-12x-sureklilik-parametre"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return ilk((q) => s.m * s.c + q === s.a * s.c + s.b);
  if (k === 2) return ilk((q) => suz((x) => x * x + q, s.c, -1) === s.n * s.c);
  if (k === 3) return lim((x) => (x * x - s.r * s.r) / (x - s.r) + s.p, s.r);
  if (k === 4) return yuv(dogru(s.a, s.p, s.b, s.q)(1));
  return ilk((q) => q * s.c * s.c === 2 * q * s.c + s.n);
};
const sur = (g, a) => yakin(lim(g, a), g(a), 1e-3);
S["mat-12x-sureklilik-yargi"] = { statements: (s) => {
  const k = s.kurgu || 1;
  if (k === 1) {
    const g = parca([(x) => x <= s.a, dogru(0, 1, s.a, s.p)], [(x) => x === s.b, () => s.w], [(x) => x < s.b, dogru(s.a, s.q, s.b, s.r)], [() => true, dogru(s.b, s.r, 8, 3)]);
    return [Number.isNaN(lim(g, b(s.s1) ? s.a : s.b)), yakin(lim(g, s.b), b(s.s2) ? s.r : s.w, 1e-3), b(s.s3) ? !sur(g, s.b) : sur(g, s.b)];
  }
  if (k === 2) { const g = (x) => (x <= s.g ? s.p : s.p + s.e); return [suz(g, s.g, -1) === s.p + s.e * (1 - s.s1), !sur(g, b(s.s2) ? s.g : s.g / 2), suz(g, s.g, 1) - suz(g, s.g, -1) === (b(s.s3) ? s.e : s.p)]; }
  if (k === 3) { const g = (x) => (x < s.c ? s.m * x + s.n : x + (s.m - 1) * s.c + s.n + s.z); return [suz(g, s.c, -1) === s.m * s.c + s.n + 1 - s.s1, g(s.c) === s.m * s.c + s.n + s.z + 2 * (1 - s.s2), b(s.s3) === sur(g, s.c)]; }
  if (k === 4) { const F = (x) => (x <= s.a ? s.p : s.p + s.e), G = (x) => (x <= s.a ? s.q + s.e : s.q), t = (x) => F(x) + G(x); return [b(s.s1) === !sur(F, s.a), lim(t, s.a) === (b(s.s2) ? s.p + s.q + s.e : s.p + s.q), b(s.s3) === sur(t, s.a)]; }
  const g = (x) => (x === s.r ? s.r + s.k + s.z : ((x - s.r) * (x + s.k)) / (x - s.r));
  return [lim(g, s.r) === (b(s.s1) ? s.r + s.k : s.k), b(s.s2) === sur(g, s.r), yakin(g(s.r + 1), b(s.s3) ? s.r + 1 + s.k : s.r + s.k)];
} };
S["mat-12x-limit-degisim-orani"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return yuv(turev((t) => s.a * t * t + s.b * t, s.t), 4);
  if (k === 2) return yuv(lim1((h) => s.L + s.a * h, 0, 1), 4);
  if (k === 3) return yuv(turev((x) => s.c * x * x, s.a), 4);
  if (k === 4) return yuv(Math.abs(turev((t) => s.V - s.c * t * t, s.t)), 4);
  return yuv(-turev((x) => s.A / x, s.a), 4);
};
module.exports = S;
