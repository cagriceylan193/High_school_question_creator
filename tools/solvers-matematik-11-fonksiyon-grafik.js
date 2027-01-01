// Matematik · questions/matematik-11-fonksiyon-grafik.js için bağımsız çözümler: grafiği parçalı doğrusal kurup ince ızgarada tarama, sayma ve ikiye bölme.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
const dizi = (s, ad, n) => Array.from({ length: n }, (_, i) => s[ad + i]);
const pl = (P) => (x) => { for (let i = 0; i + 1 < P.length; i++) if (x <= P[i + 1][0] || i === P.length - 2) { const [a, b] = P[i], [c, d] = P[i + 1]; return b + ((d - b) * (x - a)) / (c - a); } return NaN; };
const F = (s, ad, n) => pl(dizi(s, ad, n).map((v, i) => [i, v]));
const N = 2000; // birim başına adım: kesişimler 0,5 ve 0,05 katlarında düştüğü için düğümlerine denk gelir
const tara = (a, b, g) => { for (let k = 0; k <= (b - a) * N; k++) g(a + k / N); };
const tam = (a, b, g) => { const L = []; for (let x = a; x <= b; x++) if (g(x)) L.push(x); return L; };
const top = (L) => L.reduce((t, x) => t + x, 0);
// monoton f için f(x) = y
const coz = (f, y, a, b) => { const art = f(b) > f(a); let p = a, q = b; for (let i = 0; i < 100; i++) { const m = (p + q) / 2; if ((f(m) < y) === art) p = m; else q = m; } return yuv((p + q) / 2); };
// g'nin [a, b] içindeki yalıtık sıfırları
const kokler = (g, a, b) => { const Z = []; let once = null; tara(a, b, (x) => { let v = g(x); if (Math.abs(v) < 1e-9) v = 0; if (v === 0) Z.push(yuv(x, 3)); else if (once !== null && once * v < 0) Z.push(yuv(x - 0.5 / N, 2)); once = v; }); return Z; };
const olcu = (kosul, a, b) => { let n = 0; for (let k = 0; k < (b - a) * N; k++) if (kosul(a + (k + 0.5) / N)) n++; return yuv(n / N, 2); };
const enbuyuk = (g, a, b) => { let m = -Infinity; tara(a, b, (x) => { m = Math.max(m, g(x)); }); return yuv(m, 4); };
S["mat-11-fonksiyon-grafik-kolay"] = (s) => {
  if (s.kurgu === 1) { const f = F(s, "f", 7); return yuv(Math.abs(f(s.a) - coz(f, s.a, 0, 6)), 4); }
  if (s.kurgu === 2) { const g = F(s, "g", 9); return tam(0, 8, (x) => g(x) >= 0 && g(x) <= s.p).length; }
  if (s.kurgu === 3) { const g = F(s, "g", 7); return enbuyuk((x) => s.k - s.m * g(x), 0, 6); }
  if (s.kurgu === 4) { const f = F(s, "f", 7), c = f(s.i), d = f(s.k); return yuv((coz(f, d, 0, 6) - coz(f, c, 0, 6)) / (d - c), 6); }
  { const ters = F(s, "v", 7), g = F(s, "g", 7); return yuv(coz(ters, g(s.a), 0, 6), 4); }
};
S["mat-11-fonksiyon-grafik-orta"] = (s) => {
  if (s.kurgu === 1) { const f = F(s, "f", 7), g = F(s, "g", 7); return yuv(top(kokler((x) => f(x) - g(x), 0, 6)), 4); }
  if (s.kurgu === 2) { const f = F(s, "f", 7), g = F(s, "g", 7); return yuv(coz(f, coz(g, s.k, 0, 6), 0, 6), 4); }
  if (s.kurgu === 3) { const f = F(s, "f", 9), g = F(s, "g", 9); return tam(0, 8, (x) => g(x) !== 0 && f(x) / g(x) > 1).length; }
  if (s.kurgu === 4) { const h = F(s, "h", 5), g = (x) => s.m * x + s.c; return yuv(h(coz(g, s.a, 0, 4)), 4); }
  { const f = F(s, "f", 8), g = F(s, "g", 8); return olcu((x) => f(x) - g(x) >= 0, 0, 7); }
};
S["mat-11-fonksiyon-grafik-zor"] = (s) => {
  if (s.kurgu === 1) { const f = pl([[0, s.a], [s.p, s.q], [8, s.r]]), h = (x) => f(f(x)), X = []; for (let k = 1; k < 160; k++) { const x = k / 20, sol = (h(x) - h(x - 1e-5)) / 1e-5, sag = (h(x + 1e-5) - h(x)) / 1e-5; if (Math.abs(sol - sag) > 1e-3) X.push(x); } return yuv(top(X), 4); }
  if (s.kurgu === 2) { const f = pl([[0, s.y0], [s.x1, s.y1], [s.x2, s.y2], [8, s.y3]]), ters = (y) => coz(f, y, 0, 8); return yuv(top(kokler((x) => f(x) - ters(x), s.y3, s.y0).map((t) => Math.round(t * 2) / 2).filter((t, i, L) => L.indexOf(t) === i)), 4); }
  if (s.kurgu === 3) { const f = pl([[0, 0], [s.x1, s.y1], [s.x2, s.y2], [8, 8]]); let m = -Infinity; for (let k = 0; k <= 1600; k++) m = Math.max(m, f(k / 200) - coz(f, k / 200, 0, 8)); return yuv(m, 4); }
  if (s.kurgu === 4) { const f = F(s, "f", 9), g = F(s, "g", 7); let lo = Infinity, hi = -Infinity; tara(0, 6, (x) => { const v = f(g(x)); lo = Math.min(lo, v); hi = Math.max(hi, v); }); return tam(-20, 20, (y) => y >= lo - 0.02 && y <= hi + 0.02).length; }
  { const f = F(s, "f", 7); return enbuyuk((x) => f(x) + f(6 - x), 0, 6); }
};
S["yazili-mat-11-fonksiyon-grafik"] = { parts: (() => {
  const f7 = (s) => F(s, "f", 7), g7 = (s) => F(s, "g", 7);
  const A = (s) => [s.a, f7(s)(s.a)];
  const yol = (s) => (t) => { const w = (x) => s.m * x, y = (x) => s.c * x; return y(w(t)); };
  const oran = (g, s) => (g(s.b) - g(s.a)) / (s.b - s.a);
  return {
    0: (s) => yuv([() => coz(f7(s), f7(s)(s.i), 0, 6), () => f7(s)(s.a) - s.a, () => 2 * f7(s)(s.a), () => yol(s)(s.a), () => f7(s)(s.a) / g7(s)(s.a)][s.kurgu - 1](), 4),
    1: (s) => yuv([() => { const [x, y] = A(s); return (x - y) ** 2 + (y - x) ** 2; }, () => { const f = f7(s); return top(kokler((x) => f(x) - x, 0, 6)); }, () => { const f = f7(s); return olcu((x) => f(x) + Math.abs(f(x)) < 1e-9, 0, 6); }, () => yol(s)(1), () => oran((x) => f7(s)(x) + g7(s)(x), s)][s.kurgu - 1](), 4),
    2: (s) => yuv([() => { const [x, y] = A(s); return Math.abs(x * x - y * y) / 2; /* ayakkabı bağı: O, (x, y), (y, x) */ }, () => { const f = f7(s); return enbuyuk((x) => f(x) - x, 0, 6); }, () => { const f = f7(s); return enbuyuk((x) => f(x) + Math.abs(f(x)), 0, 6); }, () => coz(yol(s), s.m * s.c * s.t, 0, 1000), () => oran((x) => f7(s)(g7(s)(x)), s)][s.kurgu - 1](), 4),
  };
})() };
module.exports = S;
