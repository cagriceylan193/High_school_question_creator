// Matematik · 11. sınıf teğet parçaları ve koordinatta çember (questions/matematik-11-cember-teget.js) için bağımsız
// çözümler: üçgeni kenarlarından koordinatla kurup iç teğet çemberin değme noktasını ölçerek, dik üçgende yarıçapı
// alan ÷ yarı çevre ile, çemberle x ekseninin kesişimini ikinci derece denklemi çözerek hesaplar.
"use strict";
const S = {};
const yuv = (v) => Math.round(v * 1e6) / 1e6;
S["mat-11-cember-teget"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) { // B = (0,0), C = (a,0); A'nın yeri; iç merkez; A'dan değme noktasına uzaklık = √(|AI|² − r²)
    const a = s.y + s.z, b = s.x + s.z, c = s.x + s.y, Ax = (a * a + c * c - b * b) / (2 * a), Ay = Math.sqrt(c * c - Ax * Ax);
    const p = a + b + c, Ix = (a * Ax + b * 0 + c * a) / p, Iy = (a * Ay) / p, ss = p / 2, alanU = (a * Ay) / 2, r = alanU / ss;
    return yuv(Math.sqrt((Ax - Ix) ** 2 + (Ay - Iy) ** 2 - r * r));
  }
  if (kk === 2) return yuv(Math.sqrt(s.d * s.d - s.r * s.r));
  if (kk === 3) { const AB = s.w + s.x0, BC = s.x0 + s.y, CD = s.y + s.z; return AB + CD - BC; }
  if (kk === 4) { // dörtgen PAOB: açıları teğetlerin dikliğinden
    const aci = 360 - 90 - 90 - s.al; return aci;
  }
  const alan = (s.a * s.b) / 2, ss = (s.a + s.b + s.c) / 2; return yuv(alan / ss);
};
S["mat-11-cember-koordinat"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) return (s.ox) ** 2 + (s.oy) ** 2;
  if (kk === 2) { const D = -2 * s.a, E = -2 * s.b, F = s.c; return yuv(Math.sqrt((D * D + E * E) / 4 - F)); }
  if (kk === 3) { const r = s.b; return s.a * s.a + s.b * s.b - r * r; }
  // x ekseni (y = 0): (x − a)² = r² − b²
  const kok = Math.sqrt(s.r * s.r - s.b * s.b), x1 = s.a - kok, x2 = s.a + kok;
  if (kk === 4) return yuv(x2 - x1);
  return yuv(((x2 - x1) * s.b) / 2);
};
module.exports = S;
