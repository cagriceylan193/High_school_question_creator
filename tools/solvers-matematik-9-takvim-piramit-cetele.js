// Matematik · 9. sınıf takvim, sayı piramidi ve çetele (questions/matematik-9-takvim-piramit-cetele.js) için bağımsız
// çözümler: takvimi gün gün yürüyerek (hafta günü 7'den sonra 1'e döner) ve takvim tablosunu satır-sütun olarak kurup
// kutulardaki sayıları toplayarak; piramidi kat kat toplayarak, bilinmeyen kutuda değer deneyerek; çeteleyi çizgi çizgi
// sayarak.
"use strict";
const S = {};
const ilerle = (gun, adim) => { let g = gun; for (let i = 0; i < adim; i++) g = g === 7 ? 1 : g + 1; return g; };
// takvim tablosu: hücre (satır, sütun) → gün; ay bas. günle başlar
const tablo = (bas, n) => { const T = {}; for (let d = 1; d <= n; d++) { const k = bas - 1 + d - 1; T[Math.floor(k / 7) + "," + (k % 7)] = d; } return T; };
const konum = (bas, d) => { const k = bas - 1 + d - 1; return [Math.floor(k / 7), k % 7]; };
S["mat-9-takvim"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) return ilerle(s.d, s.n - 1);
  if (kk === 2) { let cuma = 0; for (let d = 1; d <= 31; d++) if (ilerle(s.d, d - 1) === 5 && ++cuma === 3) return d; return NaN; }
  if (kk === 3) return ilerle(s.b, s.N);
  const T = tablo(s.d, 30);
  if (kk === 4) { // 3 × 3 karelerden toplamı 9c olanın ortası
    for (let d = 1; d <= 30; d++) { const [r, c] = konum(s.d, d); let top = 0, tam = true; for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) { const v = T[(r + i) + "," + (c + j)]; if (v === undefined) tam = false; else top += v; } if (tam && top === 9 * s.c) return d; }
    return NaN;
  }
  const [r, c] = konum(s.d, s.a); return [[0, 0], [0, 1], [1, 0], [1, 1]].reduce((t, [i, j]) => t + T[(r + i) + "," + (c + j)], 0);
};
const tepe = (taban) => { let r = taban.slice(); while (r.length > 1) r = r.slice(1).map((v, i) => v + r[i]); return r[0]; };
S["mat-9-sayi-piramidi"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) return tepe([s.a, s.b, s.c]);
  if (kk === 2) { for (let t = -50; t <= 100; t++) if (tepe([s.a, t, s.c]) === s.T) return t; return NaN; }
  if (kk === 3) return tepe([s.a, s.b, s.c, s.e]);
  if (kk === 4) { for (let x = -50; x <= 100; x++) if (tepe([x, x + 1, x + 2]) === s.T) return x; return NaN; }
  for (let b = -50; b <= 100; b++) for (let c = -50; c <= 100; c++) if (s.a + b === s.m1 && b + c === s.m2) return c;
  return NaN;
};
const say = (n) => { let t = 0; for (let i = 0; i < n; i++) t++; return t; };
S["mat-9-cetele"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) return [s.a, s.b, s.c, s.e].map(say).reduce((x, y) => x + y, 0);
  if (kk === 2) { const l = [s.a, s.b, s.c, s.e].map(say).sort((x, y) => x - y); return l[l.length - 1] - l[0]; }
  if (kk === 3) return Math.round((say(s.a) / (say(s.a) + say(s.b) + say(s.c))) * 100 * 1e6) / 1e6;
  if (kk === 4) { const l = [s.a, s.b, s.c, s.e]; let t = 0; l.forEach((n, kardes) => { for (let i = 0; i < n; i++) t += kardes; }); return t; }
  return 2 * [s.a, s.b, s.c].map(say).reduce((x, y) => x + y, 0);
};
module.exports = S;
