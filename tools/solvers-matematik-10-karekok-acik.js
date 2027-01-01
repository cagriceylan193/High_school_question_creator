// Matematik · 10. sınıf karekök fonksiyonu ve ters fonksiyon (açık uçlu) için bağımsız çözücüler: fonksiyon değerini
// doğrudan hesaplar; ters fonksiyon istenen yerde girdiyi ince adımlarla tarayıp istenen çıktıyı veren değeri bulur.
const S = {};
const yuv = (x) => Math.round(x * 1e6) / 1e6;
// artan g için g(x) = y olan x'i ikiye bölmeyle bul
const ters = (g, y, lo, hi) => { for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (g(m) < y) lo = m; else hi = m; } return yuv((lo + hi) / 2); };
const coz = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const T = (L) => 2 * Math.sqrt(L), L = (s.q * s.q) / 4; return [() => yuv(T(L)), () => ters(T, s.p, 0, 1000), () => yuv(T(4 * L)), () => ters(T, 1, 0, 1000)]; }
  if (k === 2) { const d = (h) => 4 * Math.sqrt(h), h = s.u * s.u; const kat = ters((c) => d(c * h), 3 * d(h), 0, 1000); return [() => yuv(d(h)), () => ters(d, 4 * s.w, 0, 100000), () => yuv(d(s.w * s.w) - d(h)), () => kat]; }
  if (k === 3) { const P = (A) => 4 * Math.sqrt(A); return [() => yuv(P(s.s * s.s)), () => ters(P, 4 * s.t, 0, 100000), () => yuv(Math.abs(P(s.t * s.t) - P(s.s * s.s))), () => yuv(P(4 * s.s * s.s) - P(s.s * s.s))]; }
  if (k === 4) {
    const f = (x) => Math.sqrt(x - s.a) + s.b;
    let enK = null; for (let x = -100; x <= 100; x += 0.5) if (x - s.a >= 0) { enK = x; break; }
    let enKy = Infinity; for (let x = s.a; x <= s.a + 100; x += 0.01) enKy = Math.min(enKy, f(x));
    return [() => enK, () => yuv(f(s.a + s.c * s.c)), () => ters(f, s.b + s.d, s.a, s.a + 1000), () => yuv(enKy)];
  }
  const v = (x) => 8 * Math.sqrt(x), s1 = ters(v, 8 * s.r, 0, 10000), s2 = ters(v, 16 * s.r, 0, 10000);
  return [() => yuv(v(s.r * s.r)), () => ters(v, 8 * s.w, 0, 10000), () => yuv(s2 / s1), () => yuv(Math.abs(v(s.w * s.w) - v(s.r * s.r)))];
};
S["yazili-mat-10-karekok-model"] = { parts: Object.fromEntries([0, 1, 2, 3].map((i) => [i, (s) => coz(s)[i]()])) };
module.exports = S;
