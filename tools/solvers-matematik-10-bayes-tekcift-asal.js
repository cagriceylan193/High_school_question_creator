// Matematik · 10. sınıf Bayes, tek/çift fonksiyon ve aralarında asal sayılar
// (questions/matematik-10-bayes-tekcift-asal.js) için bağımsız çözümler: olasılıkları 10000 kişilik bir topluluğu dal dal
// sayarak, fonksiyon değerlerini tek/çift tanımından kurulan fonksiyonla, aralarında asal sayıları EBOB'u tek tek
// hesaplayarak, köşegenin geçtiği kareleri ve kafes noktalarını kafesi tarayarak bulur.
"use strict";
const S = {};
const yuv = (v) => Math.round(v * 1e6) / 1e6;
const ebob = (a, b) => (b ? ebob(b, a % b) : Math.abs(a));
S["mat-10-bayes-agac"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1 || kk === 4) {
    const p = 10 * s.i, a = kk === 1 ? s.a : 10 * s.ja, b = kk === 1 ? s.b : 10 * s.jb;
    let ilk = 0, top = 0;
    for (let k = 0; k < 10000; k++) { const A = k % 100 < p, kalan = Math.floor(k / 100), olay = A ? kalan < a : kalan < b; const hedef = kk === 1 ? olay : !olay; if (hedef) { top++; if (A) ilk++; } }
    return yuv((100 * ilk) / top);
  }
  if (kk === 2) { const p = 10 * s.i; let c = 0; for (let k = 0; k < 1000; k++) { const bir = k < 10 * p, sira = bir ? k : k - 10 * p, n = bir ? 10 * p : 1000 - 10 * p, oran = bir ? s.a : s.b; if (sira < (n * oran) / 100) c++; } return c; }
  const h = 10 * s.i, r1 = kk === 3 ? 10 * s.u : 5 * s.u;
  let hp = 0, sp = 0;
  for (let k = 0; k < 1000; k++) { if (k < h) { if (k < (h * r1) / 100) hp++; } else if (k - h < ((1000 - h) * s.r2) / 100) sp++; }
  return kk === 3 ? hp + sp : yuv((100 * hp) / (hp + sp));
};
S["mat-10-tek-cift-fonk"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) { const sag = (x) => (s.v * x) / s.a, f = (x) => sag(Math.abs(x)); return yuv(f(-s.a) + f(s.a)); }
  if (kk === 2) { const sag = (x) => (s.v * x * x) / (s.a * s.a), f = (x) => (x >= 0 ? sag(x) : -sag(-x)); return yuv(f(s.a) - f(-s.a)); }
  if (kk === 3) { for (let m = -50; m <= 50; m++) { const f = (x) => x * x + (m - s.k) * x + s.c; if ([1, 2, 3.5].every((x) => Math.abs(f(x) - f(-x)) < 1e-9)) return m; } return NaN; }
  if (kk === 4) { const g = (x) => (x >= 0 ? (s.v * x) / 2 : -(s.v * -x) / 2), h = (x) => g(x) + s.c; return yuv(h(2) + h(-2)); }
  const f = (x) => Math.abs(Math.abs(x) - s.a); return f(-s.t);
};
S["mat-10-aralarinda-asal"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) { let c = 0; for (let k = 1; k <= s.N; k++) if (ebob(k, s.n) === 1) c++; return c; }
  if (kk === 2) { let c = 0; for (let a = 1; a < s.S - a; a++) if (ebob(a, s.S - a) === 1) c++; return c; }
  if (kk === 3) { for (let t = 1; ; t++) if (t % s.n === 0 && t % (s.n + 1) === 0) return t; }
  if (kk === 4) { let c = 0; for (let i = 0; i < s.a; i++) for (let j = 0; j < s.b; j++) { const y1 = (s.b * i) / s.a, y2 = (s.b * (i + 1)) / s.a; if (Math.max(y1, j) < Math.min(y2, j + 1) - 1e-12) c++; } return c; }
  let c = 0; for (let i = 1; i < s.a; i++) { const y = (s.b * i) / s.a; if (Math.abs(y - Math.round(y)) < 1e-12) c++; } return c;
};
module.exports = S;
