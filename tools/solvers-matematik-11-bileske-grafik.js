// Matematik · questions/matematik-11-bileske-grafik.js için bağımsız çözümler: grafiği parçalı doğrusal fonksiyon olarak kurup deneme, tarama ve sayma.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
const dizi = (s, ad, n) => Array.from({ length: n }, (_, i) => s[ad + i]);
// düğümleri 0, 1, 2, … olan parçalı doğrusal fonksiyon
const pl = (L) => (x) => { const i = Math.max(0, Math.min(L.length - 2, Math.floor(x))); return L[i] + (L[i + 1] - L[i]) * (x - i); };
const AD = 1 / 1000;
const tara = (a, b, g) => { for (let k = 0; k <= Math.round((b - a) / AD); k++) g(a + k * AD); };
const tam = (a, b, g) => { const L = []; for (let x = a; x <= b; x++) if (g(x)) L.push(x); return L; };
const top = (L) => L.reduce((t, x) => t + x, 0);
// artan f için f(x) = y olan x
const terscoz = (f, y, a, b) => { let p = a, q = b; for (let i = 0; i < 100; i++) { const m = (p + q) / 2; if (f(m) < y) p = m; else q = m; } return yuv((p + q) / 2, 6); };
const coz = (P, x) => tam(1, P.length, (t) => P[t - 1] === x)[0];
S["mat-11-bileske-grafik-kolay"] = (s) => {
  if (s.kurgu === 1) { const F = [s.a1, s.a2, s.a3, s.a4, s.a5], T = F.map((v, i) => v + [s.g1, s.g2, s.g3, s.g4, s.g5][i]); return Math.max(...T.map((v, i) => v - F[i])); }
  if (s.kurgu === 2) { const b = s.a + s.p + s.q; return tam(0, 30, (x) => x >= s.a && x <= b && x >= s.a + s.p && x <= b + s.r).length; }
  if (s.kurgu === 3) { const ters = pl(dizi(s, "v", 7)); return yuv(terscoz(ters, ters(s.i), 0, 6) + terscoz(ters, ters(s.k), 0, 6), 4); }
  if (s.kurgu === 4) { const f = pl(dizi(s, "f", 7)), h = (x) => x * f(x); return h(s.a) + h(s.b); }
  { const f = pl(dizi(s, "f", 7)), g = pl(dizi(s, "g", 7)); return yuv(terscoz(g, f(s.a), 0, 6), 4); }
};
S["mat-11-bileske-grafik-orta"] = (s) => {
  if (s.kurgu === 1) { const f = pl(dizi(s, "f", 9)), g = pl(dizi(s, "g", 9)); return tam(0, 8, (x) => f(x) * g(x) < 0).length; }
  if (s.kurgu === 2) { const g = pl(dizi(s, "g", 7)), h = pl(dizi(s, "h", 7)); return yuv(terscoz(g, h(s.a), 0, 6) + terscoz(g, h(s.b), 0, 6), 4); }
  if (s.kurgu === 3) { const f = pl(dizi(s, "f", 7)), g = pl(dizi(s, "g", 7)); let n = 0, once = null, sifirda = false; tara(0, 6, (x) => { const d = f(x) + g(x) - s.k, z = Math.abs(d) < 1e-9, isaret = z ? 0 : Math.sign(d); if (z) { if (!sifirda) n++; } else if (once !== null && once !== 0 && isaret !== once) n++; sifirda = z; once = isaret; }); return n; }
  if (s.kurgu === 4) { const dogru = (p, q) => (x) => p[1] + ((q[1] - p[1]) / (q[0] - p[0])) * (x - p[0]); const f = dogru([0, s.n], [2, s.n + 2 * s.m]), g = dogru([0, s.s], [2, s.s + 2 * s.r]); return f(g(s.N)); }
  { const P = dizi(s, "f", 6); return top(tam(1, 6, (x) => P[x - 1] + coz(P, x) === s.k)); }
};
S["mat-11-bileske-grafik-zor"] = (s) => {
  if (s.kurgu === 1) {
    // 6⁶ fonksiyonun hepsi denenir
    const P = dizi(s, "f", 6);
    for (let n = 0; n < 46656; n++) { const g = []; let t = n; for (let i = 0; i < 6; i++) { g.push((t % 6) + 1); t = Math.floor(t / 6); } if (g[0] === s.v && P.every((fx, i) => P[g[i] - 1] === g[fx - 1])) return g[s.a - 1] + g[s.b - 1]; }
  }
  if (s.kurgu === 2) { const f = pl(dizi(s, "f", 9)); return tam(0, 8, (x) => Math.abs(f(f(x)) - f(x)) < 1e-9).length; }
  if (s.kurgu === 3) { const f = pl(dizi(s, "f", 9)), g = pl(dizi(s, "g", 7)); let t = 0; for (let k = 0; k < 6000; k++) { const x = k * AD; if (f(g(x + AD)) < f(g(x)) - 1e-12) t += AD; } return yuv(t, 2); }
  if (s.kurgu === 4) { const F = dizi(s, "f", 5), c = F[4] - F[0]; const f = (x) => { let t = x, ek = 0; while (t >= 4) { t -= 4; ek += c; } return pl(F)(t) + ek; }; return f(f(s.a)); }
  { const f = pl(dizi(s, "f", 7)), g = pl(dizi(s, "g", 7)); return tam(0, 6, (x) => f(g(x)) > g(f(x))).length; }
};
S["yazili-mat-11-bileske-grafik"] = { parts: (() => {
  const F = (s, ad = "f", n = 7) => pl(dizi(s, ad, n));
  const tablo = (s) => [dizi(s, "f", 5), dizi(s, "g", 5)];
  return {
    0: (s) => yuv([() => F(s)(2) + F(s, "g")(2), () => { const [f, g] = tablo(s); return g[f[s.a - 1] - 1]; }, () => F(s, "h")(4) / s.A * s.A, () => terscoz(F(s), F(s)(s.i), 0, 6), () => F(s, "h")(s.a) - F(s)(s.a)][s.kurgu - 1](), 4),
    1: (s) => yuv([() => F(s)(F(s, "g")(4)), () => { const [f, g] = tablo(s); return coz(g, f[s.b - 1]); }, () => { const V = (t) => s.A * F(s, "h")(t); return terscoz((t) => V(t) / s.A, F(s, "h")(s.m), 0, 6); }, () => tam(-5, 20, (y) => y >= F(s)(0) && y <= F(s)(6)).length, () => { const f = F(s), h = F(s, "h"); return h(f(s.b)) - f(f(s.b)); }][s.kurgu - 1](), 4),
    2: (s) => yuv([() => { const g = F(s, "g"); return tam(0, 6, (x) => Math.abs(g(x)) > 1e-9).length; }, () => { const [f, g] = tablo(s); return tam(1, 5, (x) => f[g[x - 1] - 1] === x).length; }, () => { const h = F(s, "h"); return (h(s.b) - h(s.a)) / (s.b - s.a); }, () => { const f = F(s); return terscoz((x) => f(x) + x, f(s.k) + s.k, 0, 6); }, () => { const f = F(s), h = F(s, "h"); return tam(0, 6, (x) => h(x) - f(x) > 0).length; }][s.kurgu - 1](), 4),
  };
})() };
module.exports = S;
