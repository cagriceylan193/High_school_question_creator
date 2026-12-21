// Matematik · 9. sınıf harita ölçeği ve EKOK periyotları (questions/matematik-9-olcek-disli.js) için bağımsız çözümler:
// ölçeği santimetreden kilometreye çevirerek ve dişlileri / ışıkları / otobüsleri zamanı adım adım ilerletip ilk
// buluşmayı arayarak hesaplar.
"use strict";
const S = {};
const yuv = (v) => Math.round(v * 1e6) / 1e6;
S["mat-9-harita-olcek"] = (s) => {
  const kk = s.kurgu || 1, cmKm = (cm, k) => cm * k;
  if (kk === 1) return cmKm(s.d, s.k);
  if (kk === 2) { for (let cm = 1; cm <= 1000; cm++) if (cmKm(cm, s.k) === s.R) return cm; return NaN; }
  if (kk === 3) { const kenar = cmKm(s.s, s.k); return kenar * kenar; }
  if (kk === 4) return yuv(cmKm(s.d, 10 * s.t) / s.kB);
  return yuv(cmKm(s.d, s.k) / s.v);
};
const ilkBulusma = (periyotlar) => { for (let t = 1; t <= 100000; t++) if (periyotlar.every((p) => t % p === 0)) return t; return NaN; };
S["mat-9-ekok-periyot"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk <= 2) { const a = s.g * s.p, b = s.g * s.q; let dis = 0; do { dis++; } while (dis % a !== 0 || dis % b !== 0); return kk === 1 ? dis / b : dis / a; }
  if (kk === 3) return ilkBulusma([s.g * s.p, s.g * s.q]);
  if (kk === 4) { const a = s.g * s.p, b = s.g * s.q, son = s.n * s.g * s.p * s.q; let n = 0; for (let t = 0; t <= son; t++) if (t % a === 0 && t % b === 0) n++; return n; }
  return ilkBulusma([s.a, s.b, s.c]);
};
module.exports = S;
