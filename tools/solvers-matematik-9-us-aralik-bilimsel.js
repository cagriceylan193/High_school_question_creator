// Matematik · üslü-köklü, aralık ve bilimsel gösterim (questions/matematik-9-us-aralik-bilimsel.js) için bağımsız
// çözümler: kâğıdı tek tek katlayarak, sarmalı üçgen üçgen kurarak, tam sayıları aralıkta tek tek deneyerek,
// bölünmeleri ve aktarımı adım adım benzeterek.
"use strict";
const S = {};
const say = (kosul, lo = -300, hi = 300) => { let n = 0; for (let t = lo; t <= hi; t++) if (kosul(t)) n++; return n; };
const icinde = (t, l, h, k1, k2) => (k1 ? t >= l : t > l) && (k2 ? t <= h : t < h);

S["mat-9-us-kok-iki-adim"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) { let d = s.t, n = 0; while (d <= s.H) { d += d; n++; } return n; }
  if (kk === 2) {
    const ic = Math.sqrt(s.a * s.a * s.m), dis = Math.sqrt(s.b * s.b * s.m);
    for (let k = 1; k <= 50; k++) if (Math.abs(ic + 2 * k * Math.sqrt(s.m) - dis) < 1e-9) return k;
    return NaN;
  }
  if (kk === 3) {
    let h = s.a * s.u, cevre = h;
    while (h < s.b * s.u - 1e-9 && cevre < 1e4) { h = Math.hypot(h, s.u); cevre += s.u; }
    return Math.abs(h - s.b * s.u) < 1e-9 ? Math.round((cevre + h) * 1e6) / 1e6 : NaN;
  }
  if (kk === 4) {
    let toplam = 0; for (let i = 0; i < s.m * 2 ** s.b; i++) toplam += 2 ** s.g;
    let kart = 0; while (toplam > 0) { toplam -= 2 ** s.c * 1024; kart++; }
    return kart;
  }
  for (let a = 0; a <= 60; a++) for (let b = 0; b <= 30; b++) if (2 ** a * 4 ** b === 2 ** s.s && 2 ** a / 4 ** b === 2 ** s.d) return a + b;
  return NaN;
};
S["mat-9-aralik-iki-adim"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) return say((t) => icinde(t, s.a, s.b, true, false) && !icinde(t, s.c, s.d, s.p === 1, s.q === 1));
  if (kk === 2) return say((t) => icinde(t, s.l1, s.h1, true, true) && icinde(t, s.l2, s.h2, true, false) && icinde(t, s.l3, s.h3, false, true));
  if (kk === 3) {
    const A = (t) => icinde(t, s.a, s.b, true, false);
    for (let m = s.b + 1; m <= 200; m++) {
      const B = (t) => icinde(t, s.c, m, false, true);
      if (say((t) => A(t) || B(t)) === s.N) return say((t) => B(t) && !A(t));
    }
    return NaN;
  }
  if (kk === 4) return say((t) => (t >= 0 ? t * t < s.q : t * t < s.p));
  let en = -Infinity;
  for (let i = 2 * s.a; i <= 2 * s.b; i++) for (let j = 2 * s.c; j <= 2 * s.d; j++) en = Math.max(en, 2 * (i / 2) - j / 2);
  return en;
};
S["mat-9-bilimsel-iki-adim"] = (s) => {
  const kk = s.kurgu || 1;
  const yuv = (v) => Math.round(v * 1e6) / 1e6;
  if (kk === 1) { const yol = 18 * s.n * 1e6; for (let dk = 0.5; dk <= 100; dk += 0.5) if (Math.abs(dk * 60 * 3e5 - yol) < 1) return dk; return NaN; }
  if (kk === 2) { const G = (s.x0 * s.oc * s.ob) / 1000; return yuv((G * 1e3) / s.ob / s.oc); }
  if (kk === 3) { let mm = 0; for (let k = 0; k < s.n * s.pk; k++) mm += 500 * s.t; return yuv(mm / 1000); }
  if (kk === 4) { let sayi = s.a; for (let dk = s.T; dk <= s.h * 60; dk += s.T) sayi *= 2; return sayi; }
  let kalan = Math.round(s.S * 1000), sn = 0; while (kalan > 0) { kalan -= s.hz; sn++; }
  return yuv(sn / 60);
};
module.exports = S;
