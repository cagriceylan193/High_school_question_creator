// Matematik · üstel nüfus, sinüsle alan, sinüs teoremi (questions/matematik-11-nufus-sinusalan-sinusteo.js) için
// bağımsız çözümler: nüfusu yıl yıl çarparak (yıllık çarpan = katsayının d. kökü); şekilleri köşe koordinatlarıyla kurup
// alanı köşe (shoelace) formülüyle bularak; üçgeni iki açıdan koordinatla kurup kenarları ölçerek. 37° ve 53° için
// 3-4-5 üçgeninden elde edilen sin 37° = 0,6 ve sin 53° = 0,8 kullanılır.
"use strict";
const S = {};
const yuv = (v) => Math.round(v * 1e6) / 1e6;
S["mat-11-ustel-nufus"] = (s) => {
  const kk = s.kurgu || 1;
  const sim = (p0, kat, d, yil) => { let p = p0; const r = Math.pow(kat, 1 / d); for (let i = 0; i < yil; i++) p *= r; return p; };
  if (kk === 1) return Math.round(sim(s.P0, 2, s.d, s.n * s.d));
  if (kk === 2) { for (let y = 0; y < 1000; y++) if (Math.abs(sim(s.P0, 2, s.d, y) - s.N) < 1e-3) return y; return NaN; }
  if (kk === 3) return Math.round(sim(s.P0, 3, s.d, s.n * s.d));
  if (kk === 4) { for (let y = 1; y < 1000; y++) if (Math.abs(sim(s.P0, 2, s.d, y) - sim(s.PB, 2, 2 * s.d, y)) < 1e-3) return y; return NaN; }
  const b = (s.a * s.b) / s.a; return Math.round(sim(s.a, b, 1, 3));
};
const shoe = (P) => Math.abs(P.reduce((t, p, i) => { const q = P[(i + 1) % P.length]; return t + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2;
const nok = (r, deg) => [r * Math.cos((deg * Math.PI) / 180), r * Math.sin((deg * Math.PI) / 180)];
S["mat-11-ucgen-alan-sinus"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) return yuv(shoe([[0, 0], [s.a, 0], nok(s.b, 30)]));
  if (kk === 2) { for (let b = 1; b <= 400; b++) if (Math.abs(shoe([[0, 0], [s.a, 0], nok(b, 30)]) - s.A) < 1e-6) return b; return NaN; }
  if (kk === 3) { const C = nok(s.b, 30); return yuv(shoe([[0, 0], [s.a, 0], [s.a + C[0], C[1]], C])); }
  if (kk === 4) { const e1 = 0.3 * s.e, f1 = 0.7 * s.g; return yuv(shoe([[-e1, 0], nok(f1, 30), [s.e - e1, 0], nok(s.g - f1, 210)])); }
  let m = 0; for (let d = 1; d < 180; d++) m = Math.max(m, shoe([[0, 0], [s.a, 0], nok(s.b, d)])); return yuv(m);
};
const sinus = { 30: 0.5, 37: 0.6, 53: 0.8 };
// A orijinde, AB x ekseninde, |AB| = c; C, A'dan A açısıyla ve B'den B açısıyla çizilen ışınların kesişimi
const kur = (A, B, c) => { const ta = sinus[A] / Math.sqrt(1 - sinus[A] ** 2), tb = sinus[B] / Math.sqrt(1 - sinus[B] ** 2), x = (c * tb) / (ta + tb); return { A: [0, 0], B: [c, 0], C: [x, x * ta] }; };
const uz = (P, Q) => Math.hypot(P[0] - Q[0], P[1] - Q[1]);
S["mat-11-sinus-teoremi"] = (s) => {
  const kk = s.kurgu || 1, g = kur(s.A, s.B, 1), BC = uz(g.B, g.C), AC = uz(g.A, g.C);
  if (kk === 1) return yuv((AC * s.a) / BC);
  if (kk === 2) {
    const k = s.a / BC, P = [g.A, g.B, g.C].map((p) => [p[0] * k, p[1] * k]);
    // çevrel merkez: AB'nin orta dikmesi x = c/2 üzerinde, |OA| = |OC|
    const cx = P[1][0] / 2, cy = (P[2][0] ** 2 + P[2][1] ** 2 - 2 * cx * P[2][0]) / (2 * P[2][1]); return yuv(Math.hypot(cx, cy));
  }
  if (kk === 3) { for (let d = 1; d < 180; d++) { const ang = (d * Math.PI) / 180; if (Math.abs(Math.sin(ang) - (s.b * sinus[s.A]) / s.a) < 1e-9) return yuv(Math.sin(ang)); } return yuv((AC / BC) * sinus[s.A]); }
  if (kk === 4) return yuv(BC / AC);
  return yuv((BC * s.b) / AC);
};
module.exports = S;
