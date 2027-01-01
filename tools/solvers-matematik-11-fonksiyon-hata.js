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
S["mat-11-fonksiyon-hata-orta"] = (s) => {
  if (s.kurgu === 1) { const f = (x) => x * x + s.d, g = (x) => x - s.c; return tara((t) => esit(f(g(t)), g(f(t))), -100, 100, 0.5); }
  if (s.kurgu === 2) { const D = (s.a - 1) * s.j; return tara((b) => { const ters = (x) => { const y = tara((t) => esit(s.a * t + b, x), -300, 300, 0.5); return y; }; return [b, s.a * 3 + b].every((x) => esit(ters(x) - (x / s.a - b), D)); }, 1, 200); }
  if (s.kurgu === 3) { const W = s.k * s.t * (s.t + s.c), f = (x) => s.k * x, c = tara((c) => esit(f(s.t) * (s.t + c), W), -50, 100); return f(s.t + c); }
  if (s.kurgu === 4) { const F = [0, 1, 2, 3, 4, 5, 6, 7].map((i) => s["f" + i]), ters = (y) => 1 + F.indexOf(y); return aralik(1, 8).filter((x) => F[x - 1] === ters(x)).length; }
  return tara((q) => { if (q % s.k !== 0) return false; const dogru = aralik(-50, 900).filter((x) => s.k * x >= s.p && s.k * x <= q), ogr = (x) => x >= s.k * s.p && x <= s.k * q; return dogru.filter(ogr).length === s.N; }, 1, 400);
};
S["mat-11-fonksiyon-hata-zor"] = (s) => {
  if (s.kurgu === 1) { // (t, d) çifti tüm adaylar taranarak bulunur
    for (let d = -40; d <= 40; d++) for (let t = -60; t <= 60; t++) { const f = (x) => s.a * x + s.b, g = (x) => x + d; if (g(f(t)) === s.a * s.t + s.b + s.d && f(g(t)) - g(f(t)) === (s.a - 1) * s.d) return t + d; } return NaN; }
  if (s.kurgu === 2) { const f = (x) => s.m * x, g = (x) => x + s.m * s.j, ft = (y) => tara((x) => esit(f(x), y), -300, 300), gt = (y) => tara((x) => esit(g(x), y), -400, 400), k = tara((k) => esit((k - s.m * s.j) / s.m, s.W), -100, 600); return tara((x) => esit(f(g(x)), k), -400, 400); }
  if (s.kurgu === 3) { const W = s.m * s.L, h = s.m * s.e, f = (x) => (x < 0 || x > W ? 0 : s.H * (1 - Math.abs(x - W / 2) / (W / 2))), dogru = (x) => f(s.m * x - h), yanlis = (x) => f(s.m * (x - h)), n = 400000, A = 0, B = 40; let t = 0; for (let i = 0; i < n; i++) { const x = A + ((i + 0.5) * (B - A)) / n; t += Math.min(dogru(x), yanlis(x)); } return yuv((t * (B - A)) / n, 3); }
  if (s.kurgu === 4) { const g = (y) => 1 / (y - s.k), tanimli = (x) => x >= s.a && Number.isFinite(g(Math.sqrt(x - s.a))), ogr = (x) => x >= s.a && x !== s.k, l = aralik(0, 200); return top(l.filter((x) => tanimli(x) !== ogr(x))); }
  { const yk = 2 * s.b + s.e * s.t, d = tara((d) => s.b + d === yk, -100, 300), c = 0, a = s.e + c, h = (x) => a * x + s.b - (c * x + d); return tara((x) => esit(h(x), 0), -100, 100, 0.25); }
};
const tekF = (s) => new Map([-3, -2, -1, 0, 1, 2, 3].map((x, i) => [x, [s.c3, s.c2, s.c1, s.c0, s.d1, s.d2, s.d3][i]]));
const kareF = (s) => [0, 1, 2, 3, 4, 5, 6].map((i) => s["h" + i]);
const dogrusalKume = (s) => aralik(-300, 300).filter((x) => Number.isFinite(Math.sqrt(x - s.a)) && Number.isFinite(Math.sqrt(s.a + s.w - x)));
const birlesim = (s) => aralik(-s.N, s.N).filter((x) => x - s.a >= 0 || s.a + s.w - x >= 0);
const gor = (s) => aralik(s.p, s.a * s.p + s.b + s.g).map((x) => s.a * x + s.b);
const par = (s, i) => {
  const k = s.kurgu;
  if (i === 0) return [() => { const f = (x) => s.m * x + s.n; return f(s.p + s.q); }, () => Math.min(...gor(s)), () => tekF(s).get(-s.p), () => kareF(s)[kareF(s)[s.a]], () => dogrusalKume(s).length][k - 1]();
  if (i === 1) return [() => { const f = (x) => s.m * x + s.n; return f(s.p) + f(s.q); }, () => Math.max(...gor(s)), () => -tekF(s).get(s.p), () => kareF(s)[s.a] ** 2, () => birlesim(s).length][k - 1]();
  return [
    () => { const f = (x) => s.m * x + s.n; return tara((c) => [[1, 2], [3, 7]].every(([p, q]) => esit(f(p + q) - c, f(p) - c + f(q) - c)), -100, 100); },
    () => { const g = gor(s), lo = Math.min(...g), hi = Math.max(...g); return aralik(s.p, s.a * s.p + s.b + s.g).filter((x) => x >= lo && x <= hi).length; },
    () => { const F = tekF(s); return [...F.keys()].filter((x) => F.get(-x) === -F.get(x)).length; },
    () => { const F = kareF(s); return aralik(0, 6).filter((x) => F[F[x]] === F[x] * F[x]).length; },
    () => { const d = new Set(dogrusalKume(s)); return birlesim(s).filter((x) => !d.has(x)).length; },
  ][k - 1]();
};
S["yazili-mat-11-fonksiyon-hata"] = { parts: { 0: (s) => par(s, 0), 1: (s) => par(s, 1), 2: (s) => par(s, 2) } };
module.exports = S;
