// Matematik · questions/matematik-11-ustel-oran.js için bağımsız çözümler: süreci adım adım yürütme, tarama ve ikiye bölme.
"use strict";
const S = {};
const yakin = (a, b) => Math.abs(a - b) <= 1e-7 * Math.max(1, Math.abs(b));
// artan (ya da azalan) g için [lo, hi] içinde g(t) = h kökü
const kok = (g, h, lo, hi) => { const art = g(hi) > g(lo); for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if ((g(m) < h) === art) lo = m; else hi = m; } return Math.round(((lo + hi) / 2) * 1e6) / 1e6; };
const R = Math.round;
S["mat-11-ustel-oran-kolay"] = (s) => {
  if (s.kurgu === 1) { const c = Math.pow(Math.pow(s.b, s.p), 1 / (s.p * s.h)); return kok((t) => c ** t, Math.pow(s.b, s.q), 0, 1000); }
  if (s.kurgu === 2) { const c = Math.pow(s.r, 1 / s.d); let n = s.u; for (let t = s.a; t < s.a + 2 * s.d; t++) n *= c; return R(n); }
  if (s.kurgu === 3) { let a = s.g * s.j, b = s.g * s.k; while (a < s.g * s.j * 2 ** s.e) { a *= 2; b *= 2; } return b; }
  if (s.kurgu === 4) { let a = s.c, b = 1; for (let i = 0; i < s.n; i++) { a *= s.rb * s.m; b *= s.rb; } return a / b; }
  const al = (n) => s.r ** n - s.r ** (n - 1); return al(s.k + s.d) / al(s.k);
};
S["mat-11-ustel-oran-orta"] = (s) => {
  if (s.kurgu === 1) for (let c = 1; c <= 200; c++) { let K = 1, L = s.m ** s.i; for (let t = 0; t < s.n; t++) { K *= s.q * s.m; L *= c; } if (yakin(K / L, s.m ** (s.n - s.i))) return c; }
  if (s.kurgu === 2) { const R0 = 20, A = s.B + s.D * 2 ** s.n - R0, B = s.B - R0; return kok((T) => (A - B) * 2 ** (-(s.n * s.h) / T), s.D, 0.1, 500); }
  if (s.kurgu === 3) { const p = s.q * s.w, t = (s.k * s.q * s.w) / (s.w - 1), A = 2 ** (t / p); return kok((T) => 2 ** -s.k * 2 ** (t / T), A, 0.1, 500); }
  if (s.kurgu === 4) { const d1 = s.a * (s.r - 1), d3 = d1 * s.r * s.r; for (let N = 1; N <= 5000; N++) for (let c = 2; c <= 12; c++) if (N * c - N === d1 && N * c ** 3 - N * c ** 2 === d3) return N; }
  { const t2 = s.t + (s.i - s.j) * s.u, r1 = s.m ** -s.i, r2 = s.m ** -s.j, c = (r2 / r1) ** (1 / (t2 - s.t)); return kok((d) => r1 * c ** (d - s.t), s.m ** s.k, 0, 500); }
};
S["mat-11-ustel-oran-zor"] = (s) => {
  if (s.kurgu === 1) { let N = 1; for (let i = 0; i < s.m; i++) N *= s.w * s.v ** (s.m + s.n); for (let i = 0; i < s.n; i++) N *= s.w; return kok((c) => c ** (s.m + s.n), N, 1, 1000); }
  if (s.kurgu === 2) { const pay = (t) => { const a = 2 ** (t / s.p), b = 2 ** s.c * 2 ** (t / (s.s * s.p)); return a / (a + b); }; return kok(pay, 2 ** s.k / (2 ** s.k + 1), 0, 2000); }
  if (s.kurgu === 3) { const d = s.j * s.h, fark = (t) => s.N * 2 ** (t / s.h) - s.N * 2 ** ((t - d) / s.h); return kok(fark, s.N * (2 ** s.j - 1) * 2 ** s.e, d, 200); }
  if (s.kurgu === 4) { const T = 2 * s.g + s.n * s.h, kal = (x) => 0.5 ** (x / s.h); return kok((x) => kal(x) / kal(T - x), 2 ** -s.n, 0, T); }
  let K = s.x, L = s.x; for (let i = 0; i < s.n; i++) K *= 2; for (let i = 0; i < s.m; i++) K += s.d; for (let i = 0; i < s.m; i++) L += s.d; for (let i = 0; i < s.n; i++) L *= 2; return L - K;
};
S["yazili-mat-11-ustel-oran"] = { parts: (() => {
  const yos = (s) => { const A = (t) => s.a * (s.q * s.m) ** t, B = (t) => s.a * s.m ** s.k * s.q ** t; return { A, B }; };
  const ic = (s) => (t) => s.R - s.u * 2 ** s.n * 2 ** (-t / s.h);
  const ari = (s, kat) => { const T = 5 * s.j; return kok((t) => 2 ** (t / T), kat, 0, 5000); };
  const f = (s, t) => s.c * 2 ** (t / s.h), g = (s, t) => s.c * 2 ** s.j * 2 ** (t / s.h);
  const yil = (s) => kok((c) => c ** s.m, s.s ** (2 * s.m), 1, 100);
  return {
    0: (s) => [() => yos(s).A(1) / yos(s).A(0), () => R(ic(s)(s.h) * 1e6) / 1e6, () => { let t = 0, n = 1; while (n < 2 ** s.a) { n *= 2; t += 5 * s.j; } return t; }, () => R((g(s, 7) / f(s, 7)) * 1e6) / 1e6, () => yil(s)][s.kurgu - 1](),
    // log₂ 3 ≈ 1,6 alındığı için 3 katına çıkma süresi yaklaşık 1,6 katlanma süresidir
    1: (s) => [() => yos(s).B(1) / yos(s).B(0), () => { const v = ic(s); return R(((v(s.h) - v(0)) / (v(s.e * s.h) - v((s.e - 1) * s.h))) * 1e6) / 1e6; }, () => R((ari(s, 3) / (5 * s.j)) * 10) / 10 * 5 * s.j, () => R(kok((d) => f(s, 3 + d), g(s, 3), 0, 500)), () => Math.sqrt(yil(s))][s.kurgu - 1](),
    2: (s) => [() => { const { A, B } = yos(s); let t = 0; while (!yakin(A(t), B(t)) && t < 50) t++; return t; }, () => kok(ic(s), s.R - s.u, 0, 500), () => { const uc = R((ari(s, 3) / (5 * s.j)) * 10) / 10 * 5 * s.j; let t = 0; for (let i = 0; i < s.s; i++) t += uc; return t + ari(s, 2 ** s.a); }, () => R(g(s, s.m * s.h) - f(s, s.m * s.h)), () => { const c = Math.sqrt(yil(s)); let ay = 0, N = 100 * s.P; while (N < 100 * s.P * s.s ** s.j - 0.5) { N *= c; ay += 6; } return ay; }][s.kurgu - 1](),
  };
})() };
module.exports = S;
