// Matematik · 9. sınıf büyük açı karşısında büyük kenar, benzerlik ve eşlikle ölçme, aralıklarla işlemler
// (questions/matematik-9-aci-kenar-benzer-aralik.js) için bağımsız çözümler: kenarlardan kosinüs teoremiyle açıları
// hesaplayıp sıralayarak; benzer üçgenleri koordinatlara yerleştirip oranlardan uzunlukları bularak; aralıklardaki tam
// sayıları tek tek deneyerek.
"use strict";
const S = {};
const yuv = (v) => Math.round(v * 1e6) / 1e6;
const acilar = (p, q, r) => [Math.acos((q * q + r * r - p * p) / (2 * q * r)), Math.acos((p * p + r * r - q * q) / (2 * p * r)), Math.acos((p * p + q * q - r * r) / (2 * p * q))];
S["mat-9-buyuk-aci-kenar"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) {
    // kenarların her yerleşimini dene; açıları verilenlerle aynı sıralamayı veren yerleşimde BC'yi al
    const K = [s.s1, s.s2, s.s3], A = [s.a, s.b, 180 - s.a - s.b];
    for (const [i, j, k] of [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]]) {
      const ac = acilar(K[i], K[j], K[k]).map((r) => (r * 180) / Math.PI);
      const sira = (L) => L.map((v) => L.filter((w) => w < v).length).join();
      if (sira(ac) === sira(A)) return K[i];
    }
    return NaN;
  }
  if (kk === 2) { const A = [s.a, s.b, 180 - s.a - s.b].sort((x, y) => x - y); return A[1]; }
  if (kk === 3) { for (let t = 1; t < s.p + s.q; t++) { const cosA = (s.p * s.p + s.q * s.q - t * t) / (2 * s.p * s.q); if (cosA < 0 && t > Math.abs(s.p - s.q)) return t; } return NaN; }
  if (kk === 4) { let say = 0; for (let t = 1; t < s.b + s.c; t++) { if (t <= Math.abs(s.b - s.c)) continue; const [A, B] = acilar(t, s.b, s.c); if (A > B + 1e-12) say++; } return say; }
  const B = s.d - s.a, C = 180 - s.d; return Math.min(s.a, B, C);
};
S["mat-9-benzer-olcum"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) { const egim = s.h1 / s.s1; return yuv(egim * s.s2); }
  if (kk === 2) { const tanA = s.e / s.p; return yuv(tanA * s.q); }
  if (kk === 3) { const egim = s.w / (s.m * s.u); return yuv(egim * (s.k + s.m) * s.u); }
  if (kk === 4) { const ABC = { AB: s.a, BC: s.b }, DEF = { DF: s.c }; return ABC.AB + ABC.BC + DEF.DF; }
  { const P = [[0, 0], [4, 0], [1, 3]], Q = P.map(([x, y]) => [x * s.k, y * s.k]); const alan = (T) => Math.abs((T[1][0] - T[0][0]) * (T[2][1] - T[0][1]) - (T[2][0] - T[0][0]) * (T[1][1] - T[0][1])) / 2; return yuv((s.S * alan(Q)) / alan(P)); }
};
S["mat-9-aralik-islem"] = (s) => {
  const kk = s.kurgu || 1;
  const say = (kosul, a, b) => { let n = 0; for (let x = a; x <= b; x++) if (kosul(x)) n++; return n; };
  if (kk === 1) return say((x) => x >= s.a && x < s.b && x > s.c && x <= s.d, -50, 50);
  if (kk === 2) return say((x) => (x >= s.a && x <= s.b) || (x > s.c && x < s.d), -50, 50);
  if (kk === 3) return say((x) => x > s.a && x <= s.b && !(x >= s.c && x <= s.d), -50, 50);
  if (kk === 4) return say((x) => x >= s.m && x <= s.n && !(x >= s.a && x < s.b), -50, 50);
  return [s.t1, s.t2, s.t3, s.t4, s.t5, s.t6, s.t7].filter((t) => t >= s.lo && t <= s.hi).length;
};
module.exports = S;
