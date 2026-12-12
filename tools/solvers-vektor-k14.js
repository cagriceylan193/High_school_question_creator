// questions/fizik-vektor-k14.js için bağımsız çözümler (K14 parti 14, aile-17): şablonların kapalı formüllerini kullanmaz;
// konumu adım adım izler, açıyı tarar, bileşenleri toplar. dogruluk.js tools/solvers-*.js dosyalarını otomatik yükler.
"use strict";
const S = {};
const D = Math.PI / 180;
const topla = (...vs) => vs.reduce((t, v) => [t[0] + v[0], t[1] + v[1]], [0, 0]);
const boy = (v) => Math.hypot(v[0], v[1]);

// konum izleme: başlangıç 0; ileri +, geri −; yer değiştirme = son konum − ilk konum (büyüklük)
S["fiz9-vektor-gidis-donus-yer-degistirme"] = (s) => {
  let konum = 0;
  for (const adim of [s.a, -s.b, s.c]) konum += adim;
  return Math.abs(konum - 0);
};

// iki vektör arasındaki açıyı 0°–180° tarayıp bileşke büyüklüğünün aralığını bulur; seçeneklerden yalnız aralıktaki döner
S["fiz9-vektor-bileske-olabilecek-deger"] = (s) => {
  let mn = Infinity, mx = -Infinity;
  for (let ac = 0; ac <= 180; ac += 0.25) {
    const r = boy(topla([s.a, 0], [s.b * Math.cos(ac * D), s.b * Math.sin(ac * D)]));
    mn = Math.min(mn, r); mx = Math.max(mx, r);
  }
  const ic = [s.R, s.o1, s.o2, s.o3, s.o4].filter((x) => x >= mn - 1e-9 && x <= mx + 1e-9);
  if (ic.length !== 1) return NaN;
  return ic[0];
};

// denge: işaretli kuvvet toplamı sıfır olacak biçimde bilinmeyen bulunur (k5'te iki kuvvet sola, biri sağa)
S["fiz9-vektor-denge-bilinmeyen-kuvvet"] = (s) => {
  const yon = s.kurgu === 5 ? -1 : 1;
  const bilinen = [yon * s.R1, yon * s.R2, -yon * s.L1].reduce((t, x) => t + x, 0);
  return Math.abs(-bilinen);
};

// kareli zemin: bileşenleri toplayıp açıyı atan2 ile bulur (k4: +y eksenine göre, k5: fark)
S["fiz9-vektor-bileske-yon-aci"] = (s) => {
  const k = s.kurgu;
  let v;
  if (k === 3) v = topla([s.kx, s.ky], [s.lx, s.ly], [s.mx, s.my]);
  else if (k === 5) v = topla([s.kx, s.ky], [-s.lx, -s.ly]);
  else v = topla([s.kx, s.ky], [s.lx, s.ly]);
  if (k === 5) return Math.round(boy(v));
  const dx = Math.atan2(v[1], v[0]) / D; // +x'ten
  return Math.round(k === 4 ? 90 - dx : dx);
};

// denge: F3 = -(F1 + F2) vektörel; değişiklikten sonra net kuvvet vektörlerle hesaplanır (F1 → x, F2 → y)
S["fiz9-vektor-denge-bozulma"] = (s) => {
  const k = s.kurgu;
  let F1 = [0, 0], F2 = [0, 0], F3;
  if (k === 1 || k === 2 || k === 5) { F2 = [0, s.f2]; const f1 = Math.sqrt(s.f3 * s.f3 - s.f2 * s.f2); F1 = [f1, 0]; }
  else if (k === 3) { F1 = [s.f1, 0]; const f2 = Math.sqrt(s.f3 * s.f3 - s.f1 * s.f1); F2 = [0, f2]; }
  else { F1 = [s.f1, 0]; F2 = [0, s.f2]; }
  F3 = [-(F1[0] + F2[0]), -(F1[1] + F2[1])];
  let A = F1, B = F2, C = F3;
  if (k === 1) A = [-F1[0], 0];
  if (k === 2) A = [0, 0];
  if (k === 3) B = [0, 3 * F2[1]];
  if (k === 4) C = [0, 0];
  if (k === 5) A = [F1[0] / 2, 0];
  return boy(topla(A, B, C));
};

// eğik kuvvet: bileşenler vektörel; açılar 3-4-5 üçgeninden
S["fiz9-vektor-egik-kuvvet-denge"] = (s) => {
  const k = s.kurgu, a = s.ang === 37 ? Math.atan2(3, 4) : Math.atan2(4, 3), g = 10;
  if (k === 1) return g * s.m - s.F * Math.sin(a); // N + Fy = mg
  if (k === 2) return g * s.m + s.F * Math.sin(a);
  if (k === 3) return s.F * Math.cos(a);
  if (k === 4) { const F = (g * s.m) / Math.sin(a); return F * Math.cos(a); }
  return (s.F * Math.cos(a)) / s.m;
};

module.exports = S;
