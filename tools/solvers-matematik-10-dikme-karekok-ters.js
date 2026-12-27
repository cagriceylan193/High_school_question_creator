// Matematik · 10. sınıf kenar orta dikme, karekök modelleri ve ters fonksiyonla modelleme
// (questions/matematik-10-dikme-karekok-ters.js) için bağımsız çözümler: eşitlikleri ve uzaklıkları tamsayı taramasıyla,
// ters değerleri f(c) = v denklemini sağlayan c'yi tarayarak bulur.
"use strict";
const S = {};
const tara = (f, hedef, a, b, adim = 1) => { for (let c = a; c <= b + 1e-9; c += adim) if (Math.abs(f(c) - hedef) < 1e-9) return Math.round(c * 1e6) / 1e6; return NaN; };
S["mat-10-kenar-orta-dikme"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) { const t = tara((t) => 2 * t + s.q - (s.r * t - s.s), 0, 0, 100); return 2 * t + s.q; }
  if (kk === 2) { const A = [0, 0], B = [8 * s.k, 0], C = [0, 6 * s.k]; // O: üç köşeye eşit uzak nokta, ızgarada ara
    for (let x = 0; x <= 8 * s.k; x += 0.5) for (let y = 0; y <= 6 * s.k; y += 0.5) { const d = (P) => Math.hypot(P[0] - x, P[1] - y); if (Math.abs(d(A) - d(B)) < 1e-9 && Math.abs(d(A) - d(C)) < 1e-9) return d(A); }
    return NaN; }
  if (kk === 3) return tara((p) => (p - s.a1) ** 2 + s.a2 ** 2 - (p - s.b1) ** 2 - s.b2 ** 2, 0, -50, 50);
  if (kk === 4) return 180 - 2 * s.a;
  return tara((p) => Math.hypot(p, s.h1) - Math.hypot(s.d - p, s.h2), 0, 0, s.d);
};
S["mat-10-karekok-model"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) return s.k * Math.sqrt(s.L);
  if (kk === 2) return s.k * Math.sqrt(s.d);
  if (kk === 3) return tara((a) => Math.sqrt(a - s.h) + s.k, s.c, s.h, s.h + 200);
  if (kk === 4) return tara((h) => s.c * Math.sqrt(h), s.D, 0, 1000);
  return 2 * Math.sqrt(s.A);
};
S["mat-10-ters-model"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) return tara((C) => 1.8 * C + 32, s.F, -50, 100);
  if (kk === 2) return tara((km) => s.a + s.b * km, s.P, 0, 200);
  if (kk === 3) return tara((x) => x * x + s.k, s.c, 0, 100);
  if (kk === 4) return tara((t) => s.c - s.r * t, s.w, 0, 500);
  return tara((n) => s.p * n - s.F, s.kar, 0, 1000);
};
module.exports = S;
