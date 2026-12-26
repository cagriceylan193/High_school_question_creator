// Matematik · parça parça kural, iki veriden kural, girdi bulma, grafik özellikleri (questions/matematik-9-parcali-kural-okuma.js)
// için bağımsız çözümler: tarifeyi birim birim biriktirerek, hareketi/dolumu dakika dakika benzeterek,
// kuralı aday değerleri deneyerek, grafik özelliklerini küçük adımlarla tarayarak.
"use strict";
const S = {};
const yuv = (v) => Math.round(v * 1e3) / 1e3;
const esit = (a, b) => Math.abs(a - b) < 1e-6;

S["mat-9-parcali-tarife"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) { let u = 0; for (let m = 1; m <= s.t; m++) u += m <= s.q ? s.a : s.b; return u; }
  if (kk === 2) { let tl = s.F, gb = s.Q; while (tl < s.F + s.m * s.b) { tl += s.b; gb++; } return gb; }
  if (kk === 3) { let x = 0; for (let d = 1; d <= s.t1 + s.w + s.m; d++) x += d <= s.t1 ? s.D / s.t1 : d <= s.t1 + s.w ? 0 : -s.D / s.r; return yuv(x); }
  if (kk === 4) {
    const V1 = s.a * s.t1, V2 = V1 + (s.a + s.b) * s.dt;
    for (let d = 1; d <= 2000; d++) if (esit(V1 + (V1 / s.t1 + d) * s.dt, V2)) return d;
    return NaN;
  }
  let tl = s.F, km = s.q; while (tl < s.F + s.m * s.b) { tl += s.b; km++; } return km;
};
module.exports = S;
