// Matematik · EBOB ile kesme, otobüs yolcuları, merdiven halısı (questions/matematik-9-ebob-otobus-merdiven.js) için
// bağımsız çözümler: parça boyunu en kısa çubuktan başlayıp 1'e kadar azaltarak ilk ortak böleni bularak (parçaları ve
// kesimleri tek tek sayarak); yolcuları durak durak sayarak (bilinmeyende değer deneyerek); merdiveni basamak basamak
// köşe noktalarıyla çizip uzunlukları toplayarak.
"use strict";
const S = {};
const yuv = (v) => Math.round(v * 1e6) / 1e6;
const ortak = (...u) => { for (let p = Math.min(...u); p >= 1; p--) if (u.every((x) => x % p === 0)) return p; return 1; };
S["mat-9-ebob-kesme"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) return ortak(s.a, s.b);
  if (kk === 2) { const p = ortak(s.a, s.b); let n = 0; for (const u of [s.a, s.b]) for (let x = 0; x < u; x += p) n++; return n; }
  if (kk === 3) return ortak(s.a, s.b, s.c);
  if (kk === 4) { const p = ortak(s.a, s.b); let n = 0; for (let x = 0; x < s.a; x += p) for (let y = 0; y < s.b; y += p) n++; return n; }
  const p = ortak(s.a, s.b); let k = 0; for (const u of [s.a, s.b]) for (let x = p; x < u; x += p) k++; return k;
};
const yolculuk = (bas, d) => { let y = bas; for (const [b, i] of d) { y += b; y -= i; } return y; };
S["mat-9-otobus-yolcu"] = (s) => {
  const kk = s.kurgu || 1, d = [[s.b1, s.i1], [s.b2, s.i2], [s.b3, s.i3]], son = yolculuk(s.p, d);
  if (kk === 1) return son;
  if (kk === 2) return d.reduce((t, [, i]) => t + i, 0);
  if (kk === 3) { for (let k = 0; k <= 100; k++) if (yolculuk(s.p, [[s.b1, s.i1], [k, s.i2], [s.b3, s.i3]]) === son) return k; return NaN; }
  if (kk === 4) { for (let p = 0; p <= 200; p++) if (yolculuk(p, d) === son) return p; return NaN; }
  return s.C - son;
};
S["mat-10-merdiven-hali"] = (s) => {
  const kk = s.kurgu || 1;
  const nokta = (n) => { const P = [[0, 0]]; for (let i = 0; i < n; i++) { const [x, y] = P[P.length - 1]; P.push([x, y + s.h], [x + s.w, y + s.h]); } return P; };
  const uzun = (P) => P.slice(1).reduce((t, p, i) => t + Math.hypot(p[0] - P[i][0], p[1] - P[i][1]), 0);
  if (kk === 1) return yuv(uzun(nokta(s.n)));
  if (kk === 2) return nokta(s.n).slice(-1)[0][1];
  if (kk === 3) { const P = nokta(s.n), E = P[P.length - 1]; return yuv(Math.hypot(E[0], E[1])); }
  if (kk === 4) return yuv((uzun(nokta(s.n)) * s.Wh) / 10000);
  for (let n = 1; n < 200; n++) if (nokta(n).slice(-1)[0][1] === s.x * s.h) return n; return NaN;
};
module.exports = S;
