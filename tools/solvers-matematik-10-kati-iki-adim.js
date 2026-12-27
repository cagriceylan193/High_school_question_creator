// Matematik · birleşik cisimler ve cisimde trigonometri (questions/matematik-10-kati-iki-adim.js) için bağımsız çözümler:
// yüzeyler birim şeritlere ayrılıp toplanır, bilinmeyen ayrıt ikiye bölmeyle aranır, noktalar uzayda kurulup ölçülür.
"use strict";
const S = {};
const bul = (f, lo, hi) => { for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (f(m) > 0) hi = m; else lo = m; } return (lo + hi) / 2; };
const yuv = (v) => Math.round(v * 1e6) / 1e6;
const uz = (p, q) => Math.hypot(...p.map((x, i) => x - q[i]));

S["mat-10-kati-birlesik"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) {
    // 1 dm genişliğinde sütunlar: ön-arka, üst ve yükseklik farklarından doğan yan yüzler
    const sutun = [];
    for (const h of [s.h2, s.h1, s.h3]) for (let i = 0; i < s.w; i++) sutun.push(h);
    let alan = 0, once = 0;
    for (const h of sutun) { alan += 2 * h + s.d + Math.abs(h - once) * s.d; once = h; }
    return alan + once * s.d;
  }
  if (k === 2) { const x = bul((t) => s.h * (t * (t + s.m) - s.c * s.c) - s.V, 0, 1e4); return yuv(x + s.m); }
  if (k === 3) {
    const r = bul((t) => Math.hypot(s.yr, t) - s.l, 0, 100);
    // çatı kesiti ince yatay şeritlerle toplanır
    let kesit = 0; const n = 1000; for (let i = 0; i < n; i++) kesit += 2 * s.yr * (1 - (i + 0.5) / n) * (r / n);
    return yuv((2 * s.yr * s.h + kesit) * s.b);
  }
  if (k === 4) return yuv(bul((h) => (s.p * s.t + (h - s.t) * s.t) * s.U - s.V, 0, 100));
  return yuv(bul((h) => s.a * s.b * (h - s.w) - s.s ** 3 - s.t ** 3, s.w, s.w + 100));
};
S["mat-10-kati-trig"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const tb = uz([0, 0], [s.a, s.b]), h = bul((z) => Math.atan(z / tb) - Math.atan(s.tn / s.td), 0, 1e4); return yuv(s.a * s.b * h); }
  if (k === 2) {
    const a = 2 * s.k, h = bul((z) => uz([a / 2, a / 2, z], [0, 0, 0]) - s.l, 0, 1e4), T = [a / 2, a / 2, h], M = [a / 2, 0, 0];
    return uz([a / 2, a / 2, 0], M) / uz(T, M);
  }
  if (k === 3) {
    const al = Math.asin(s.pay / s.hip), don = ([u, v]) => u * Math.sin(al) + v * Math.cos(al);
    return yuv(s.h0 + Math.max(...[[0, 0], [s.boy, 0], [s.boy, s.yan], [0, s.yan]].map(don)));
  }
  if (k === 4) { const al = Math.asin(s.pay / s.hip), boy = bul((t) => t * Math.sin(al) - s.H, 0, 1e4), yat = boy * Math.cos(al); return yuv(uz([0, 0], [yat, s.H]) + s.sah + uz([yat + s.sah, s.H], [s.sah, 2 * s.H])); }
  // ayrıtı a olan küpte üçgenin alanı vektörel çarpımla ölçülür
  const alan = (a) => { const u = [-a, 0, a], v = [0, a, a], c = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]; return Math.hypot(...c) / 2; };
  return yuv(bul((a) => alan(a) - s.alan * Math.sqrt(3), 0, 1e4) ** 3);
};
module.exports = S;
