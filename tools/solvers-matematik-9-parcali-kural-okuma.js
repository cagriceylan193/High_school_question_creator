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

// girdi bulma: aday girdileri tek tek deneyerek
const dene = (f, hedef, ust = 3000, adim = 1) => { for (let x = 0; x <= ust; x += adim) if (esit(f(x), hedef)) return x; return NaN; };
S["mat-9-girdi-bulma"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) return dene((x) => s.c * (s.a * x + s.b) - s.d, s.c * (s.a * s.z + s.b) - s.d);
  if (kk === 2) {
    const x2 = s.x1 + s.g, y1 = s.m * s.x1 + s.n, y2 = s.m * x2 + s.n, y3 = s.m * (x2 + s.h) + s.n, m = (y2 - y1) / s.g;
    return dene((x) => y1 + m * (x - s.x1), y3);
  }
  if (kk === 3) { const y0 = s.k + s.m * (s.p + s.e), y1 = s.k + s.m * s.e; return dene((x) => y0 + ((y1 - y0) / s.p) * x, s.k); }
  if (kk === 4) { let yakit = s.m * (s.r - 1), km = 100; while (yakit > s.m * (s.r - s.q) + 1e-9) { yakit -= s.m / 100; km++; } return km; }
  const cit = 3 * s.z + 3 * s.e;
  for (let x = 1; x <= 500; x++) if (x + x + (x + 3 * s.e) === cit) return x + 3 * s.e;
  return NaN;
};
module.exports = S;
