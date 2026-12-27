// Matematik · 10. sınıf grafikten nitel özellikler, rasyonel fonksiyon ve fonksiyon sayıları
// (questions/matematik-10-nitel-rasyonel-sayma.js) için bağımsız çözümler: parçalı doğrusal grafiği 0,001 adımla tarayarak
// sıfırları, artan bölümleri ve en büyük–en küçük değeri bularak; rasyonel fonksiyonu çok yakın ve çok uzak noktalarda
// değerlendirerek ve tersini tarayarak; fonksiyonları tek tek üretip sayarak.
"use strict";
const S = {};
const yuv = (v) => Math.round(v * 1e6) / 1e6;
const kur = (s) => { const Y = [s.y0, s.y1, s.y2, s.y3, s.y4, s.y5, s.y6]; return (x) => { const i = Math.min(5, Math.max(0, Math.floor(x + 3))); return Y[i] + (Y[i + 1] - Y[i]) * (x + 3 - i); }; };
S["mat-10-nitel-grafik"] = (s) => {
  const kk = s.kurgu || 1, f = kur(s), h = 0.001;
  if (kk === 1) { const k = new Set(); for (let i = 0; i <= 6000; i++) { const x = -3 + i * h, a = f(x), b = f(Math.min(3, x + h)); if (Math.abs(a) < 1e-9) k.add(Math.round(x * 1000)); else if (i < 6000 && a * b < 0) k.add(Math.round((x + h / 2) * 1000)); } let say = 0, son = -1e9; [...k].sort((p, q) => p - q).forEach((v) => { if (v - son > 5) say++; son = v; }); return say; }
  if (kk === 2) { let L = 0; for (let i = 0; i < 6000; i++) { const x = -3 + i * h; if (f(x + h) > f(x) + 1e-12) L += h; } return Math.round(L); }
  if (kk === 3) { let M = -Infinity, m = Infinity; for (let i = 0; i <= 6000; i++) { const v = f(-3 + i * h); M = Math.max(M, v); m = Math.min(m, v); } return yuv(M - m); }
  if (kk === 4) { const a = s.ia - 4; return yuv(f(f(a))); }
  let say = 0; for (let x = -3; x <= 3; x++) if (f(x) > 0) say++; return say;
};
S["mat-10-rasyonel-donusum"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) { const f = (x) => s.a / (x - s.h) + s.k, yatay = Math.round(f(1e9) * 1e6) / 1e6; let dikey = NaN; for (let i = -1000; i <= 1000; i++) { const x = i / 100; if (Math.abs(f(x + 1e-9)) > 1e6) { dikey = Math.round(x); break; } } return yuv(dikey + yatay); }
  if (kk === 2) return yuv(s.a / (s.c - s.h) + s.k);
  if (kk === 3) { const f = (x) => s.a / (x - s.h) + s.k; for (let i = -3000; i <= 3000; i++) { const x = i / 100; if (Math.abs(x - s.h) > 1e-9 && Math.abs(f(x) - s.v) < 1e-9) return yuv(x); } return NaN; }
  if (kk === 4) { const px = s.h + s.u, py = s.k + s.z; return yuv((py - s.k) * (px - s.h)); }
  const t = (n) => s.W / n; return yuv(t(s.n) - t(s.n + 2));
};
const fonksiyonlar = (m, n) => { const L = []; const kur2 = (i, f) => { if (i === m) { L.push(f.slice()); return; } for (let b = 0; b < n; b++) { f.push(b); kur2(i + 1, f); f.pop(); } }; kur2(0, []); return L; };
S["mat-10-fonksiyon-sayisi"] = (s) => {
  const kk = s.kurgu || 1, F = fonksiyonlar(s.m, s.n), bireBir = (f) => new Set(f).size === f.length;
  if (kk === 1) return F.filter(bireBir).length;
  if (kk === 2) return F.length;
  if (kk === 3) return F.filter((f) => bireBir(f) && f[0] === 0).length;
  if (kk === 4) return F.filter((f) => new Set(f).size > 1).length;
  return F.filter((f) => f.every((v, i) => i === 0 || v > f[i - 1])).length;
};
module.exports = S;
