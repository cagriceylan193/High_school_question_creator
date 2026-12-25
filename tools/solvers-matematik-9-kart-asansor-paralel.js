// Matematik · sayı kartları, asansör, paralel doğrular ve kesen (questions/matematik-9-kart-asansor-paralel.js) için bağımsız
// çözümler: kartların bütün dizilişlerini tek tek yazıp seçerek; asansörü kat kat yürüterek; açıları koordinatta doğrular
// kurup vektörlerle ölçerek, bilinmeyenli açılarda t'yi tek tek deneyerek.
"use strict";
const S = {};
const dizilis = (dizi, k) => { if (k === 0) return [[]]; const out = []; dizi.forEach((d, i) => dizilis(dizi.filter((_, j) => j !== i), k - 1).forEach((r) => out.push([d, ...r]))); return out; };
const sayi = (r) => r.reduce((a, d) => 10 * a + d, 0);
S["mat-9-sayi-kartlari"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) { const t = dizilis([s.a, s.b, s.c, s.d], 4).map(sayi); return Math.max(...t) - Math.min(...t); }
  if (kk === 2) return dizilis([s.a, s.b, s.c, s.d], 4).filter((r) => r[3] % 2 === 0).length;
  if (kk === 3) { const t = dizilis([s.a, s.b, s.c, s.d], 2).map(sayi); return Math.max(...t) + Math.min(...t); }
  if (kk === 4) return Math.min(...dizilis([0, s.a, s.b, s.c], 4).filter((r) => r[0] !== 0).map(sayi));
  const kart = Array.from({ length: s.n }, (_, i) => i);
  return new Set(dizilis(kart, 3).filter((r) => r[0] !== 0).map(sayi)).size;
};
S["mat-9-asansor"] = (s) => {
  const kk = s.kurgu || 1;
  const yuru = (bas, adim) => { let k = bas, say = 0; const yon = Math.sign(adim); for (let i = 0; i < Math.abs(adim); i++) { k += yon; say++; } return [k, say]; };
  if (kk === 1) { let k = s.s, say = 0; while (k < s.e) { k++; say++; } return say; }
  if (kk === 2) { let k = s.s, m = 0; while (k < s.e) { k++; m += s.h; } return m; }
  if (kk === 3) { let k = s.s; k = yuru(k, s.u)[0]; k = yuru(k, -s.w)[0]; k = yuru(k, s.z)[0]; return k; }
  if (kk === 4) { let say = 0; for (let k = -s.B; k <= s.U; k++) say++; return say; }
  let k = s.a, say = 0; while (k < s.b) { k++; say++; } return say;
};
// açı ölçümü: iki yön vektörü arasındaki açı (derece)
const aci = (u, v) => (Math.acos((u[0] * v[0] + u[1] * v[1]) / Math.hypot(...u) / Math.hypot(...v)) * 180) / Math.PI;
const yuv = (v) => Math.round(v * 1e6) / 1e6;
S["mat-9-paralel-kesen"] = (s) => {
  const kk = s.kurgu || 1;
  // d1: y = 1, d2: y = 0, kesen eğimi açısı phi; kesişimler P1 (üstte), P2 (altta)
  const kur = (phi) => { const t = (phi * Math.PI) / 180, k = [Math.cos(t), Math.sin(t)]; return { k, sag: [1, 0], sol: [-1, 0], ileri: k, geri: [-k[0], -k[1]] }; };
  if (kk === 1) { const g = kur(s.a); return yuv(aci(g.sol, g.geri)); } // P2'de sol ile aşağı yön arası
  if (kk === 2) { const g = kur(s.a); return yuv(aci(g.sag, g.geri)); } // P1'de sağ ile aşağı yön arası
  if (kk === 3) { for (let t = 1; t < 90; t++) { if (2 * t + s.p === 3 * t - s.q) { const g = kur(2 * t + s.p); if (Math.abs(aci(g.sol, g.geri) - aci(g.sag, g.ileri)) < 1e-9) return t; } } return NaN; }
  if (kk === 4) { const q = 180 - 5 * s.t - s.p; for (let t = 1; t < 90; t++) { const g = kur(2 * t + s.p); if (Math.abs(aci(g.sag, g.geri) - (3 * t + q)) < 1e-9) return t; } return NaN; }
  // zikzak: A (d1 üstünde), M arada, B (d2 üstünde); A'dan sağa d1 ile AM arası a, B'den sağa d2 ile BM arası b
  const ta = Math.tan((s.a * Math.PI) / 180), tb = Math.tan((s.b * Math.PI) / 180), yM = 0.5;
  const M = [0, yM], A = [-(1 - yM) / ta, 1], B = [-yM / tb, 0];
  return yuv(Math.round(aci([A[0] - M[0], A[1] - M[1]], [B[0] - M[0], B[1] - M[1]]) * 1e6) / 1e6);
};
module.exports = S;
