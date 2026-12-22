// Matematik · 9-10. sınıf kâğıt katlama ve silindire sarılan ip (questions/matematik-10-katlama-sargi.js) için
// bağımsız çözümler: katlamayı koordinatlarla kurar (D'nin AE'ye göre yansıması BC üzerine düşecek E noktasını ikiye
// bölerek arar), silindiri açınımına çevirip uzunlukları Math.hypot ile ölçer (π = 3).
"use strict";
const S = {};
const yuv = (v) => Math.round(v * 1e6) / 1e6;
const yansit = (P, A, E) => { const dx = E[0] - A[0], dy = E[1] - A[1], t = ((P[0] - A[0]) * dx + (P[1] - A[1]) * dy) / (dx * dx + dy * dy), H = [A[0] + t * dx, A[1] + t * dy]; return [2 * H[0] - P[0], 2 * H[1] - P[1]]; };
const katla = (W, H) => { // E = (e, H); D' x koordinatı W olacak e'yi bul
  let lo = 0, hi = W;
  for (let i = 0; i < 200; i++) { const e = (lo + hi) / 2, F = yansit([0, H], [0, 0], [e, H]); if (F[0] < W) lo = e; else hi = e; }
  const e = (lo + hi) / 2; return { e, F: yansit([0, H], [0, 0], [e, H]) };
};
S["mat-10-kagit-katlama"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 5) return s.w * s.l - s.w * s.w; // sol w × w kare katlanır, sağda w × (l − w) kalır
  const { e, F } = katla(s.W, s.H);
  if (kk === 1) return yuv(F[1]);
  if (kk === 2) return yuv(s.H - F[1]);
  if (kk === 3) { const v = e; for (let q = 1; q <= 500; q++) { const p = Math.round(v * q); if (Math.abs(p / q - v) < 1e-7) return p / q; } return v; }
  return yuv((s.W * F[1]) / 2);
};
S["mat-10-silindir-sargi"] = (s) => {
  const kk = s.kurgu || 1, cevre = 2 * 3 * s.r;
  if (kk === 1) return yuv(Math.hypot(cevre * s.n, s.h));
  if (kk === 2) return yuv(Math.sqrt(s.L * s.L - (cevre * s.n) ** 2));
  if (kk === 3) return yuv(Math.hypot(cevre / 2, s.h));
  if (kk === 4) return cevre * s.h;
  return (cevre + s.p) * s.h;
};
module.exports = S;
