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

// iki veriden kural: artışı ve başlangıcı küçük adımlarla arar (her iki veriyi de sağlayan çift), sonra adım adım ilerler
const kural = (x1, y1, x2, y2, x3) => {
  for (let m = -100; m <= 100; m++) for (let b = -200; b <= 300; b++)
    if (esit(b + m * x1, y1) && esit(b + m * x2, y2)) { let v = b; for (let i = 0; i < x3; i++) v += m; return v; }
  return NaN;
};
S["mat-9-iki-veriden-kural"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) return kural(s.n1, s.h1, s.n2, s.h2, s.n3);
  if (kk === 2) return kural(s.i, s.L1, s.j, s.L2, s.c);
  if (kk === 3) return kural(s.c1, s.y0 + s.k * s.c1, s.c1 + s.g, s.y0 + s.k * (s.c1 + s.g), s.c3);
  if (kk === 4) return kural(s.i1, s.T1, s.i2, s.T2, s.i3);
  return kural(s.t1, s.F + s.r * s.t1, s.t2, s.F + s.r * s.t2, s.t3);
};
module.exports = S;
