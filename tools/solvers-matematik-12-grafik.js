// Matematik · 12. sınıf grafikten limit ve türev (questions/matematik-12-grafik.js) için bağımsız çözümler:
// parçalı fonksiyonu kurup a'ya soldan ve sağdan çok yakın noktalarda değerlendirerek limiti, türevi sayısal fark
// bölümüyle alıp işaret değişimlerini tarayarak.
"use strict";
const S = {};
const yuv = (v) => Math.round(v * 1e6) / 1e6;
S["mat-12-limit-grafik"] = (s) => {
  const k = s.kurgu || 1, a = s.a, L2 = k === 4 ? s.L1 : s.L2;
  // sol parça (a − 2.4, y0) → (a, L1), sağ parça (a, L2) → (a + 2.6, y1), f(a) = c
  const f = (x) => (x < a ? s.y0 + ((s.L1 - s.y0) * (x - (a - 2.4))) / 2.4 : x > a ? L2 + ((s.y1 - L2) * (x - a)) / 2.6 : s.c);
  const sol = yuv(f(a - 1e-9)), sag = yuv(f(a + 1e-9));
  if (k === 1) return sol;
  if (k === 2) return sag;
  if (k === 3) return sol + sag + f(a);
  if (k === 4) return sol === sag ? sol : NaN;
  return Math.abs(sol - sag);
};
S["mat-12-turev-grafik"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 4) { const f = (x) => (x - s.hh) ** 2 + 7, d = 1e-6; return yuv((f(s.t + d) - f(s.t - d)) / (2 * d)); }
  const p = s.p, q = s.p + s.g, fp = (x) => (x - p) * (x - q);
  const deg = []; // f′ işaret değişimleri
  for (let x = -20; x <= 40; x += 0.5) { const a = fp(x - 0.25), b = fp(x + 0.25); if (a > 0 && b < 0) deg.push(["maks", x]); if (a < 0 && b > 0) deg.push(["min", x]); }
  if (k === 1) return deg.find((d) => d[0] === "maks")[1];
  if (k === 2) return deg.find((d) => d[0] === "min")[1];
  if (k === 3) { let n = 0; for (let x = -20; x <= 40; x += 0.001) if (fp(x + 0.0005) < 0) n += 0.001; return Math.round(n * 100) / 100; }
  let n = 0; for (let x = -20; x <= 40; x++) if (fp(x) < 0) n++; return n;
};
module.exports = S;
