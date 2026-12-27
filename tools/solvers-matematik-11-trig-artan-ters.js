// Matematik · 11. sınıf kaydırılmış trigonometrik denklemler, trigonometrik fonksiyonların artan ve azalan aralıkları ve
// grafikten ters fonksiyon (questions/matematik-11-trig-artan-ters.js) için bağımsız çözümler: kökleri 0,01 derecelik açı
// taramasıyla işaret değişiminden, artan ve azalan bölümleri ardışık değerleri karşılaştırarak, ters değerleri f(c) = v
// denklemini ince bir ızgarada tarayarak bulur.
"use strict";
const S = {};
const yuv = (v) => Math.round(v * 1e6) / 1e6;
const rad = (d) => (d * Math.PI) / 180;
const kokler = (g, a, b, adim) => { const k = []; let o = g(a); for (let x = a + adim; x < b - 1e-9; x += adim) { const y = g(x); if (y === 0 || o * y < 0) k.push(Math.round(x)); o = y; } return [...new Set(k)]; };
S["mat-11-trig-denklem-kaydirma"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) return kokler((x) => Math.sin(rad(x - s.A)) - 0.5, 0, 360, 0.01).reduce((t, x) => t + x, 0);
  if (kk === 2) return kokler((t) => Math.sin(rad(t)) - 0.5, 0, 360 * s.n + 0.5, 0.01).length;
  if (kk === 3) { const k = kokler((x) => { const v = Math.tan(rad(x + s.A)); return Math.abs(v) > 1e3 ? NaN : v - 1; }, 0, 360, 0.01).filter((x) => Math.abs(Math.tan(rad(x + s.A)) - 1) < 1e-3); return Math.max(...k); }
  if (kk === 4) { let say = 0; for (let t = 0.5; t <= s.T + 1e-9; t += 0.5) if (Math.abs(Math.sin(rad(90 * t))) < 1e-9 && t > 0) say++; return say; }
  const k = kokler((x) => Math.sin(rad(x)) - Math.sin(rad(s.A)), 0, 720, 0.01);
  return Math.max(...k);
};
const artanUzunluk = (g, a, b, yon) => { let L = 0; const h = 0.01; for (let x = a; x < b - 1e-9; x += h) if (yon * (g(x + h) - g(x)) > 0) L += h; return Math.round(L); };
S["mat-11-trig-monotonluk"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) return artanUzunluk((x) => s.a * Math.sin(rad(s.b * x)), 0, 360 / s.b, -1);
  if (kk === 2) { let en = 0, d = Infinity; for (let x = 0; x < 360; x += 0.01) { const v = Math.cos(rad(x - s.A)); if (v < d) { d = v; en = x; } } return Math.round(en); }
  if (kk === 3) { let en = 0, d = -Infinity; for (let t = 0; t < 12; t += 0.001) { const v = 12 + s.Am * Math.sin(rad(30 * (t - s.s))); if (v > d) { d = v; en = t; } } return Math.round(en); }
  if (kk === 4) { let parca = 0, ici = false; for (let x = 0; x <= 180 * s.N + 1e-9; x += 0.5) { const tanimli = Math.abs(Math.cos(rad(x))) > 1e-9; if (tanimli && !ici) parca++; ici = tanimli; } return parca; }
  return artanUzunluk((x) => Math.sin(rad(x)), 0, 90 * s.n, 1);
};
S["mat-11-ters-grafik"] = (s) => {
  const kk = s.kurgu || 1;
  const ara = (f, v, a, b) => { for (let i = 0; i <= (b - a) * 1000; i++) { const c = a + i / 1000; if (Math.abs(f(c) - v) < 1e-9) return yuv(c); } return NaN; };
  if (kk === 1) { const m = s.b + s.m - s.b, f = (x) => s.b + m * x; return ara(f, s.V, -20, 20); }
  if (kk === 2) { const t = [s.f1, s.f2, s.f3, s.f4]; return t.indexOf(s.c) + 1 + t[s.c - 1]; }
  if (kk === 3) return ara((x) => x * x + s.k, s.v, 0, 20);
  if (kk === 4) return ara((x) => (Math.abs(x - s.p) < 1e-12 ? NaN : (s.u * s.v) / (x - s.p)), s.v, -20, 20);
  const f = (x) => s.m * x + s.n, g = (y) => (y - s.n) / s.m;
  for (let i = -20000; i <= 20000; i++) { const x = i / 1000; if (Math.abs(f(x) - g(x)) < 1e-9) return yuv(x); }
  return NaN;
};
module.exports = S;
