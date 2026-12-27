// Matematik · 11. sınıf serpme diyagramı ve korelasyon yorumu, paralelkenar ve dikdörtgen, grafikten fonksiyonlarla işlem
// (questions/matematik-11-korelasyon-paralel-islem.js) için bağımsız çözümler: noktaları ve katsayıları tek tek sayarak;
// aykırı noktayı diğerlerine uydurulan doğrudan uzaklığa göre seçerek; dörtgeni koordinatlarla kurup uzunlukları
// hesaplayarak; fonksiyonları grafikteki iki noktadan yeniden kurup değerleri hesaplayarak.
"use strict";
const S = {};
const yuv = (v) => Math.round(v * 1e6) / 1e6;
S["mat-11-korelasyon-yorum"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) {
    // panel noktalarını yeniden üret ve eğimin işaretine bak
    const tip = (t, i) => { const x = 1 + i; return t === 1 ? [x, x + ((i * 7) % 3) - 1] : t === 2 ? [x, 9 - x + ((i * 5) % 3) - 1] : [x, [6, 2, 7, 3, 5, 8, 2, 5][i]]; };
    const egim = (pts) => { const mx = pts.reduce((a, p) => a + p[0], 0) / pts.length, my = pts.reduce((a, p) => a + p[1], 0) / pts.length; let sxy = 0, sxx = 0, syy = 0; for (const [x, y] of pts) { sxy += (x - mx) * (y - my); sxx += (x - mx) ** 2; syy += (y - my) ** 2; } return sxy / Math.sqrt(sxx * syy); };
    return [s.t1, s.t2, s.t3, s.t4].filter((t) => egim(Array.from({ length: 8 }, (_, i) => tip(t, i))) > 0.7).length;
  }
  if (kk === 2) return [[1, s.y1], [3, s.y2], [4, s.y3], [6, s.y4], [7, s.y5], [9, s.y6]].filter(([x, y]) => y > x + 1).length;
  if (kk === 3) return [s.k1, s.k2, s.k3, s.k4, s.k5].filter((k) => Math.abs(k / 10) >= 0.7 - 1e-12).length;
  if (kk === 4) {
    const pts = [1, 2, 3, 4, 5, 6].map((i) => (i === s.o ? [i + 1, i + 1 > 5 ? 1 : 9] : [i + 1, i + 1 + (i % 2 ? 0.5 : -0.5)]));
    // her noktayı çıkarıp kalanların korelasyonuna bak
    const r = (P) => { const n = P.length, mx = P.reduce((a, p) => a + p[0], 0) / n, my = P.reduce((a, p) => a + p[1], 0) / n; let a = 0, b = 0, c = 0; for (const [x, y] of P) { a += (x - mx) * (y - my); b += (x - mx) ** 2; c += (y - my) ** 2; } return a / Math.sqrt(b * c); };
    let en = -2, idx = 0; pts.forEach((_, i) => { const v = r(pts.filter((__, j) => j !== i)); if (v > en) { en = v; idx = i + 1; } });
    return idx;
  }
  const m = (s.b - s.a) / 6; return yuv(s.a + m * 3);
};
const uz = (P, Q) => Math.hypot(P[0] - Q[0], P[1] - Q[1]);
S["mat-11-paralelkenar-ozellik"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) {
    // A açısı 60° olan bir paralelkenar kur, açıortayın DC ile kesişimini bul
    const al = Math.PI / 3, A = [0, 0], B = [s.q, 0], D = [s.p * Math.cos(al), s.p * Math.sin(al)], C = [B[0] + D[0], D[1]];
    const yon = [Math.cos(al / 2), Math.sin(al / 2)], t = D[1] / yon[1], E = [A[0] + t * yon[0], D[1]];
    return yuv(uz(E, C));
  }
  if (kk === 2) { for (let t = 0; t <= 50; t++) if (s.p * t + s.q2 === s.r * t + s.s) return 2 * (s.p * t + s.q2); return NaN; }
  if (kk === 3) { const alan = s.a * s.ha; return yuv(alan / s.b); }
  if (kk === 4) { const A = [0, 0], B = [6 * s.j, 0], C = [6 * s.j, 8 * s.j], O = [(A[0] + C[0]) / 2, (A[1] + C[1]) / 2]; return yuv(uz(A, O) + uz(B, O) + uz(A, B)); }
  const a = s.d / Math.SQRT2; return yuv(a * a);
};
S["mat-11-fonk-grafik-islem"] = (s) => {
  const kk = s.kurgu || 1;
  const kur = (y0, y1) => (x) => y0 + (y1 - y0) * x;
  if (kk === 5) { const G = (q) => s.p * q, M = (q) => s.c * q + s.F; return G(10) - M(10); }
  const f = kur(s.n1, s.m1 + s.n1), g = kur(s.n2, s.m2 + s.n2);
  if (kk === 1) return yuv(f(s.a) + g(s.a));
  if (kk === 2) return yuv(f(s.a) * g(s.a));
  if (kk === 3) { for (let i = -2000; i <= 2000; i++) { const x = i / 100; if (Math.abs(f(x) - g(x)) < 1e-9) return yuv(x); } return NaN; }
  return yuv(f(s.a) / g(s.a));
};
module.exports = S;
