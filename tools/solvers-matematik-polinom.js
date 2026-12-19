// Matematik · Polinomlar (questions/matematik-polinom.js) için bağımsız çözümler:
// polinomları katsayı dizileri olarak tutar (en yüksek dereceden başlayarak), çarpar ve uzun bölme ile böler.
"use strict";
const S = {};
const carp = (p, q) => { const r = new Array(p.length + q.length - 1).fill(0); p.forEach((a, i) => q.forEach((b, j) => { r[i + j] += a * b; })); return r; };
const deger = (p, x) => p.reduce((t, a) => t * x + a, 0); // yalnız karşılaştırma için Horner değil: aşağıda bölme ayrıca yapılır
const bol = (p, d) => { // p'yi d'ye uzun bölmeyle böler, kalanı döndürür
  const r = p.slice(); for (let i = 0; i <= r.length - d.length; i++) { const f = r[i] / d[0]; for (let j = 0; j < d.length; j++) r[i + j] -= f * d[j]; } return r.slice(r.length - d.length + 1);
};
const kalan = (p, k) => bol(p, [1, -k])[0];
S["mat-tyt-polinom-deger"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { let t = 0; const x = s.k; t += s.a * x * x; t += s.b * x; return t + s.c; }
  if (k === 2) return carp([s.a, s.b], [s.c, s.d]).reduce((a, b) => a + b, 0);
  if (k === 3) { const p = carp([1, -s.a], [1, s.b]); p[p.length - 1] += s.c; return p[p.length - 1]; }
  if (k === 4) { const p = carp([1, ...new Array(s.m).fill(0)], [1, ...new Array(s.n).fill(0)]); return p.length - 1; }
  const x = s.k - 1; return s.a * x + s.b;
};
S["mat-tyt-polinom-kalan"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return kalan([1, s.a, s.b, s.c], s.k);
  if (k === 2) { for (let m = -500; m <= 500; m++) if (kalan([1, -s.a, -s.b, m], s.k) === 0) return m; return NaN; }
  if (k === 3) return kalan([1, s.a, s.b], -s.k);
  if (k === 4) { const p = new Array(s.n + 1).fill(0); p[0] = 1; p[s.n - 3] += s.a; p[s.n - 1] += s.b; p[s.n] += s.c; return kalan(p, 1); }
  return (s.k + s.m - s.k) * s.q + s.r;
};
void deger;
module.exports = S;
