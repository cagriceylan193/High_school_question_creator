// Matematik · questions/matematik-11-bileske-model.js için bağımsız çözümler: fonksiyonlar tek tek uygulanır, denklemler tarama ve sayma ile çözülür.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
const PER = [[2, 4, 1, 5, 3], [3, 1, 5, 2, 4], [4, 5, 2, 3, 1], [5, 3, 4, 1, 2], [2, 5, 4, 3, 1], [3, 4, 2, 5, 1], [4, 1, 5, 3, 2], [5, 4, 1, 2, 3], [3, 5, 1, 4, 2], [4, 3, 5, 1, 2]];
const DON = [[1, 3, 2, 5, 4], [1, 4, 2, 3, 5], [1, 5, 3, 2, 4], [1, 2, 4, 5, 3], [1, 4, 5, 2, 3], [1, 3, 5, 4, 2], [1, 5, 2, 4, 3], [1, 2, 5, 3, 4]];
const BES = [1, 2, 3, 4, 5];
const kok = (g, lo, hi) => { let a = lo, b = hi; const isa = Math.sign(g(a)) || 1; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (Math.sign(g(m)) === isa) a = m; else b = m; } return (a + b) / 2; };
// düğümleri x = 0, 2, 4, … olan parçalı doğrusal fonksiyon
const dugum = (V) => (x) => { const i = Math.min(Math.floor(x / 2), V.length - 2); return V[i] + ((V[i + 1] - V[i]) * (x - 2 * i)) / 2; };

S["mat-11-bileske-model-kolay"] = (s) => {
  if (s.kurgu === 1) { const f = (x) => (x < s.c ? x + s.p : 2 * x - s.q); return f(f(s.x0)); }
  if (s.kurgu === 2) return BES.filter((x) => s[`f${x}`] * s[`g${x}`] === s.N)[0];
  if (s.kurgu === 3) { const f = dugum([s.f0, s.r * s.t, s.fb, s.f6]), g = dugum([s.g0, s.t, s.gb, s.g6]); return yuv(f(2) / g(2) + f(4) - g(4)); }
  if (s.kurgu === 4) { const h = (x) => { const u = s.a * x + s.c; return u * u + s.p * u + s.q; }, c = h(0), a2 = (h(1) + h(-1)) / 2 - c, a1 = (h(1) - h(-1)) / 2; return a2 + a1 + c; }
  { let su = s.b; for (let i = 0; i < s.t; i++) su += s.a - s.c; return su; }
};
S["mat-11-bileske-model-orta"] = (s) => {
  if (s.kurgu === 1) { const g = PER[s.gi - 1], h = PER[s.hi - 1], f = (v) => h[g.indexOf(v)]; return f(f(g[s.j - 1])); }
  if (s.kurgu === 2) { const V = [s.v0]; [s.d1, s.d2, s.d3, s.d4].forEach((d) => V.push(V[V.length - 1] + d)); const f = dugum(V); return yuv(kok((m) => f(s.a + m) - s.N, -s.a, 8 - s.a), 5); }
  if (s.kurgu === 3) { const c = DON[s.i - 1], f = (x) => c[(c.indexOf(x) + 1) % 5]; let x = c[s.p - 1]; for (let k = 0; k < s.n; k++) x = f(x); return x; }
  if (s.kurgu === 4) { const x1 = s.p * s.n1 + s.q, x2 = s.p * s.n2 + s.q, m = (s.E2 - s.E1) / (x2 - x1); return yuv(s.E1 + m * (s.M - x1)); }
  { const f = (x) => s.c / x, g = (x) => x * x - 2 * s.h * x + s.q; let ust = -Infinity; for (let x = -20; x <= 20; x += 0.5) ust = Math.max(ust, f(g(x))); let n = 0; for (let k = 1; k <= 200; k++) if (k <= ust + 1e-9) n++; return n; }
};
S["mat-11-bileske-model-zor"] = (s) => {
  if (s.kurgu === 1) { const f = (x) => (x < 0 ? 2 * x + s.p : x - s.q); let top = 0; for (let k = -4000; k <= 8000; k++) { const x = k / 4; if (Math.abs(f(f(x)) - s.r) < 1e-9) top += x; } return yuv(top); }
  if (s.kurgu === 2) { let en = -Infinity, hafta = 0; for (let t = 0; t <= 200; t++) { const p = s.a + s.b * t, g = p * Math.max(0, s.M - s.c * p); if (g > en) { en = g; hafta = t; } } return hafta; }
  if (s.kurgu === 3) { const f = PER[s.fi - 1], g = PER[s.gi - 1], bos = [g[s.c - 1], s.j], kalan = BES.filter((v) => !f.filter((_, k) => !bos.includes(k + 1)).includes(v)), sonuc = new Set(); kalan.forEach((a) => kalan.forEach((b) => { if (a === b) return; const h = [...f]; h[bos[0] - 1] = a; h[bos[1] - 1] = b; if (h[g[s.c - 1] - 1] === s.d) sonuc.add(h[h[s.j - 1] - 1]); })); return sonuc.size === 1 ? [...sonuc][0] : NaN; }
  if (s.kurgu === 4) { const f = (x) => x / 2 + s.c; return yuv(kok((x) => f(f(f(x))) - s.V, -1e5, 1e5), 5); }
  { const f = (x) => (s.a * x + s.b) / (x - s.c); const x2 = kok((x) => (s.a * x + s.b) - s.c * (x - s.c), -1e5, 1e5); void f; return yuv(s.c + x2, 5); }
};
S["yazili-mat-11-bileske-model"] = { parts: (() => {
  const h = (s) => (t) => s.T - (s.v * t) / 150;
  const P = (s) => dugum([s.v0, s.v1, s.v2, s.v3, s.v4]);
  // y = N doğrusunun parçalı doğrusal grafiği kestiği nokta sayısı ince tarama ile
  const say = (s) => { const f = P(s); let n = 0, o = Math.sign(f(0) - s.N); for (let k = 1; k <= 8000; k++) { const i = Math.sign(f(k / 1000) - s.N); if (i !== 0) { if (i !== o) n++; o = i; } } return n; };
  const g = (s) => (x) => (s.a * x * x - 2 * s.a * s.h * x + s.a * s.n + s.b - s.b) / s.a; // (f∘g − b) / a
  const k = (s) => (x) => (s.a * x + s.b) / (x - s.a);
  const b = (s) => (t) => { const u = s.a + s.b * t; return u >= s.L ? u - s.k : u; };
  return {
    0: (s) => yuv([() => h(s)(s.t), () => P(s)(2 * s.a), () => g(s)(s.w), () => kok((x) => k(s)(x) - s.v, s.a + 1e-9, s.a + 1e4), () => b(s)(s.t1)][s.kurgu - 1](), 5),
    1: (s) => yuv([() => h(s)(0) - h(s)(1), () => { const f = P(s); let m = Infinity, M = -Infinity; for (let i = 0; i <= 8000; i++) { const u = f(i / 1000); m = Math.min(m, u); M = Math.max(M, u); } return M - m; }, () => g(s)(s.a * s.z + s.b), () => { const r = [kok((x) => k(s)(x) - x, -1e4, s.a - 1e-9), kok((x) => k(s)(x) - x, s.a + 1e-9, 1e4)]; return r[0] + r[1]; }, () => b(s)(s.t0)][s.kurgu - 1](), 5),
    2: (s) => yuv([() => kok((t) => h(s)(t), 0, 1e4), () => say(s), () => { let m = Infinity; for (let i = -2000; i <= 2000; i++) m = Math.min(m, g(s)(i / 100)); return m; }, () => k(s)(k(s)(k(s)(s.u))), () => { for (let t = 1; t <= 60; t++) if (b(s)(t) === s.a + s.b * s.t2 - s.k) return t; return NaN; }][s.kurgu - 1](), 5),
  };
})() };
module.exports = S;
