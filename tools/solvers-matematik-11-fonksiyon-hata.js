// Matematik · questions/matematik-11-fonksiyon-hata.js için bağımsız çözümler: bilinmeyeni tarayarak bulma, fonksiyonları adım adım uygulama, sayma ve sayısal alan hesabı.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
// [a, b] aralığında adım adım tarayıp koşulu sağlayan ilk değer
const tara = (kosul, a = -2000, b = 2000, adim = 1) => { for (let i = 0; a + i * adim <= b + 1e-9; i++) { const t = a + i * adim; if (kosul(t)) return yuv(t); } return NaN; };
const esit = (x, y) => Math.abs(x - y) < 1e-7;
const aralik = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
const top = (l) => l.reduce((t, x) => t + x, 0);
S["mat-11-fonksiyon-hata-kolay"] = (s) => {
  if (s.kurgu === 1) { const f = (x) => s.m * x, g = (x) => x + s.c, a = tara((t) => esit(g(f(t)), s.m * s.a + s.c)); return f(g(a)); }
  if (s.kurgu === 2) { // yanlış grafik w(x) = f(x + h); tepesi aranır, sonra g(x) = f(x − h) tepesi
    const w = (x) => -Math.abs(x - s.r), f = (x) => w(x - s.h), g = (x) => f(x - s.h); let en = -1e9, xe = 0; for (let x = -50; x <= 80; x++) if (g(x) > en) { en = g(x); xe = x; } return xe; }
  if (s.kurgu === 3) { const f = (x) => s.a * x + s.a * s.j, n = s.a * (s.a * s.t + s.a * s.j) + s.a * s.j, k = tara((t) => esit(1 / f(t), 1 / n), 0, 500); return tara((x) => esit(f(x), k), -500, 500); }
  if (s.kurgu === 4) { const A = aralik(1, s.N); return top(A.filter((x) => x - s.q !== 0)); }
  { const W = s.m * (s.q + s.k), fp = tara((t) => esit(s.m * (t + s.k), W), -100, 200); return s.m * fp + s.k; }
};
module.exports = S;
