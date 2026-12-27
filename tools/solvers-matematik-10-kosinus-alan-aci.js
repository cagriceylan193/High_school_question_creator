// Matematik · kosinüs iki adım, sinüsle alan, özel açılar (questions/matematik-10-kosinus-alan-aci.js) için bağımsız
// çözümler: üçgenler koordinatla kurulur, uzunluk ve alanlar ölçülür (köşe çarpımı), bilinmeyenler ikiye bölmeyle aranır.
"use strict";
const S = {};
const rad = (d) => (d * Math.PI) / 180;
const nok = (r, d) => [r * Math.cos(rad(d)), r * Math.sin(rad(d))];
const uz = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
const yuv = (v) => Math.round(v * 1e6) / 1e6;
// artan f için f(x) = 0
const bul = (f, lo, hi) => { for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (f(m) > 0) hi = m; else lo = m; } return (lo + hi) / 2; };
// çokgen alanı (ayakkabı bağı)
const alan = (P) => Math.abs(P.reduce((t, p, i) => { const q = P[(i + 1) % P.length]; return t + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2;

S["mat-10-kosinus-iki-adim"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return yuv(bul((t) => uz(nok(s.v1 * t, 0), nok(s.v2 * t, s.th)) - s.D, 0, 100));
  if (k === 2) {
    // açı büyüdükçe BD artar: |BD| = e olan açı aranır, sonra |AC| ölçülür
    const A = bul((d) => uz([s.a, 0], nok(s.b, d)) - s.e, 0, 180), D = nok(s.b, A);
    return yuv(uz([0, 0], [s.a + D[0], D[1]]));
  }
  if (k === 3) {
    const b = s.m + s.n, A = bul((d) => uz([s.c, 0], nok(b, d)) - s.a, 0, 180);
    return yuv(uz([s.c, 0], nok(s.m, A)));
  }
  if (k === 4) {
    const bd = uz(nok(s.p, 0), nok(s.q, 60));
    const cd = bul((c) => uz(nok(s.u, 0), nok(c, 120)) - bd, 0, 1000);
    return yuv(s.p + s.q + s.u + cd);
  }
  // saat: 12 → 90°, 4 → −30°
  const hr = bul((h) => uz(nok(h + s.m, 90), nok(h, -30)) - s.r, 0, 1000);
  return yuv(hr + s.m);
};
S["mat-10-sinusle-alan"] = (s) => {
  const k = s.kurgu || 1;
  const tri = (a, b, A) => alan([[0, 0], [a, 0], nok(b, A)]);
  const aciSin = (y) => (Math.asin(y) * 180) / Math.PI;
  if (k === 1) return yuv(tri(s.a, s.b, aciSin(s.pay / s.hip)) * s.f);
  if (k === 2) { const A = bul((d) => tri(s.a, s.b, d) - s.S, 0, 90); return Math.sin(rad(A)); }
  if (k === 3) { const b = bul((x) => alan([[0, 0], [s.a, 0], [s.a + nok(x, s.ac)[0], nok(x, s.ac)[1]], nok(x, s.ac)]) - s.S, 0, 1000); return yuv(2 * (s.a + b)); }
  if (k === 4) { const P = [[0, 0]]; for (let i = 0; i <= s.k; i++) P.push(nok(s.r, 30 * i)); return yuv(alan(P)); }
  // alanı S olan üçgeni kuran açı bulunur, sonra eklenen dörtgen ölçülür
  const A = bul((d) => tri(s.p, s.u, d) - s.S, 0, 90);
  return yuv(alan([nok(s.p, 0), nok(s.p + s.q, 0), nok(s.u + s.w, A), nok(s.u, A)]));
};
S["mat-10-ozel-aci"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return yuv(nok(s.L, 30)[1]);
  if (k === 2) { const h = s.a * Math.SQRT2; return yuv(alan([[0, 0], nok(h, 45), [nok(h, 45)[0], 0]])); }
  if (k === 3) return yuv(bul((L) => nok(L, 60)[0] - s.d, 0, 1000));
  if (k === 4) { const h = s.a * Math.sqrt(3), kenar = bul((c) => nok(c, 60)[1] - h, 0, 1000); return yuv(3 * kenar); }
  return yuv(bul((L) => nok(L, 30)[0] - s.a * Math.sqrt(3), 0, 1000));
};
module.exports = S;
