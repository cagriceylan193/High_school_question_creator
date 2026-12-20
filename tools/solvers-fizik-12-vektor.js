// Bağımsız çözümler: questions/fizik-12-vektor.js (#222).
// Düğüm dengesi: kuvvetler birim vektörlerle yazılır ve 2×2 doğrusal sistem (Cramer) çözülür; açılar derece ile verilir,
// sin/cos soru metnindeki yuvarlak değerler (0,6 / 0,8) olarak alınır.
"use strict";
const S = {};
const r = (x, k) => Math.round(x * Math.pow(10, k)) / Math.pow(10, k);
const SIN = { 37: 0.6, 53: 0.8 }, COS = { 37: 0.8, 53: 0.6 };
// Düğüme etki eden iki bilinmeyen büyüklükte kuvvet (birim vektörler u1, u2) ve bilinen kuvvetlerin toplamı (Fx, Fy):
// a·u1 + b·u2 + F = 0 → [a, b]
const coz = (u1, u2, Fx, Fy) => { const d = u1[0] * u2[1] - u1[1] * u2[0]; return [(-Fx * u2[1] + Fy * u2[0]) / d, (-u1[0] * Fy + u1[1] * Fx) / d]; };
// sağ yukarı (düşeyle th): (sin, cos); sol yatay: (−1, 0); sol yukarı (düşeyle a): (−sin, cos). y yukarı.
const sagU = (th) => [SIN[th], COS[th]], solYatay = [-1, 0], solU = (a) => [-SIN[a], COS[a]];
const g = 10;
S["fiz12-vektor-ip-yay-kolay"] = (s) => {
  const k = s.kurgu, W = s.m * g, [sag, sol] = coz(sagU(s.th), solYatay, 0, -W);
  if (k === 1) return r(sol / s.k * 100, 1);
  if (k === 2) return r(sag, 1);
  if (k === 3) return r(sag / s.k * 100, 1);
  return r(sol, 1);
};
const TAN = (th) => SIN[th] / COS[th];
const COS3 = { 37: 0.8, 53: 0.6, 60: 0.5 };
S["fiz12-vektor-ip-yay-ters-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const [sag, sol] = coz(sagU(s.th), solYatay, 0, -1); return r(s.k * s.x / 100 / (sol * g), 2); } // birim ağırlıkta yay kuvveti
  if (k === 2) { const c = s.m * g / s.T; return Object.keys(COS3).map(Number).find((a) => Math.abs(COS3[a] - c) < 1e-6); }
  if (k === 3) { const [sag] = coz(sagU(s.th), solYatay, 0, -s.m * g); return Math.round(sag / (s.x / 100)); }
  if (k === 4) return Math.round(Math.atan2(s.F, s.m * g) * 180 / Math.PI);
  return r(Math.hypot(s.m * g, s.k * s.x / 100), 1);
};
S["fiz12-vektor-ip-yay-iki-adim-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const [yay] = coz(sagU(s.th), solU(90 - s.th), 0, -s.m * g); return r(yay / s.k * 100, 1); }
  if (k === 2) { const [sag, sol] = coz(sagU(s.th), solYatay, 0, -1), W = s.Tm / sag; return r(sol * W / s.k * 100, 1); }
  if (k === 3) { const [N, F] = coz([-SIN[s.th], COS[s.th]], [1, 0], 0, -s.m * g); return r(F / s.k * 100, 1); }
  if (k === 4) { const [sag, sol] = coz(sagU(s.th), solYatay, 0, -1); return r(s.k * s.x / 100 / sol * sag, 1); }
  const [yay] = coz(sagU(s.th), solYatay, 0, -s.m * g), x = yay / s.k; return r(0.5 * s.k * x * x, 2);
};
S["fiz12-vektor-ip-yay-acik"] = { parts: { 0: (s) => { const [, sol] = coz(sagU(s.th), solYatay, 0, -s.m * g); return r(sol, 1); }, 1: (s) => { const [, sol] = coz(sagU(s.th), solYatay, 0, -s.m * g); return r(r(sol, 1) / s.k * 100, 1); } } };
// Römorkör: kuvvetler ileri (x) ve yan (y) bileşenlere ayrılıp toplanır; sabit hız ⇒ toplam sıfır.
const bilesen = (T, a) => [T * COS[a], T * SIN[a]];
S["fiz12-vektor-romorkor-kolay"] = (s) => {
  const k = s.kurgu, [x, y] = bilesen(s.T, s.th);
  if (k === 5) return r(y, 1);
  const ileri = x + x + (k === 4 ? s.T : 0), yan = y - y;
  if (Math.abs(yan) > 1e-9) return NaN;
  return r(ileri, 1);
};
// bilinmeyen T2 (alt halat, eksenle b açısı) ve direnç F: T1 (üst, a) bilinir. Kuvvetler: T1(cos a, sin a), T2(cos b, −sin b), F(−1, 0)
const ikiHalat = (T1, a, b) => coz([COS[b], -SIN[b]], [-1, 0], T1 * COS[a], T1 * SIN[a]);
S["fiz12-vektor-romorkor-ters-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return r(s.F / (bilesen(1, s.th)[0] * 2), 1);
  if (k === 2) return [37, 53].find((a) => Math.abs(2 * s.T * COS[a] - s.F) < 1e-6);
  if (k === 3) return r(s.F / (1 + 2 * bilesen(1, s.th)[0]), 1);
  if (k === 4) return r(ikiHalat(s.T1, s.th, 90 - s.th)[0], 1);
  return r(s.mu * s.m * g / (2 * bilesen(1, s.th)[0]), 1);
};
S["fiz12-vektor-romorkor-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return r(ikiHalat(s.T1, s.th, 90 - s.th)[1], 1);
  if (k === 2) { const uygun = [37, 53].filter((a) => s.F / (2 * COS[a]) <= s.Tm + 1e-9); return 2 * Math.max(...uygun); }
  if (k === 3) return r(2 * bilesen(s.T, s.th)[0] * s.v, 1);
  if (k === 4) return r(bilesen(s.T, s.th)[0] * s.d / 1000, 2);
  return r((s.F - s.T0) / (2 * bilesen(1, s.th)[0]), 1);
};
S["fiz12-vektor-romorkor-acik"] = { parts: { 0: (s) => r(2 * bilesen(s.T, s.th)[0], 1), 1: (s) => r(bilesen(s.T, s.th)[1], 1) } };
module.exports = S;
