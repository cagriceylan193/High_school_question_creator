// Matematik · 9. sınıf zar, göreli sıklık ve kart olasılıkları (questions/matematik-9-zar-siklik-kart.js) için bağımsız
// çözümler: zar ve para deneylerinin bütün sonuçlarını iç içe döngülerle üretip olayı sayar; göreli sıklığı oranlayarak
// tahmin yapar; kartları 1'den n'ye tek tek dener (asallığı bölen arayarak bulur).
"use strict";
const S = {};
const yuv = (v) => Math.round(v * 1e6) / 1e6;
const zarlar = (kosul) => { let c = 0; for (let a = 1; a <= 6; a++) for (let b = 1; b <= 6; b++) if (kosul(a, b)) c++; return c; };
const asal = (n) => { if (n < 2) return false; for (let d = 2; d * d <= n; d++) if (n % d === 0) return false; return true; };
S["mat-9-iki-zar"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) return zarlar((a, b) => a + b === s.s);
  if (kk === 2) { const t = [7, 8, 9, 10, 11][s.j - 1]; return zarlar((a, b) => a + b >= t); }
  if (kk === 3) { const k = [2, 3, 4, 5, 6][s.j - 1]; return zarlar((a, b) => (a * b) % k === 0); }
  if (kk === 4) return zarlar((k, m) => k - m === s.dd);
  let c = 0; for (const p of ["Y", "T"]) for (let z = 1; z <= 6; z++) if (p === "Y" && z > s.m) c++; return c;
};
S["mat-9-goreli-siklik"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) { const n = [20, 25, 40, 50][s.t - 1], N = [100, 200, 500, 1000][s.u - 1]; return yuv((s.r / n) * N); }
  if (kk === 2) return yuv(Math.abs((100 * s.h) / 50 - 50));
  if (kk === 3) { const f6 = 50 - s.f1 - s.f2 - s.f3 - s.f4 - s.f5; return yuv((100 * f6) / 50); }
  if (kk === 4) { for (let N = s.m; N < 100000; N++) if (Math.abs(s.m / N - s.k / s.c) < 1e-12) return N; return NaN; }
  const T = [10, 20, 30, 40][s.t - 1], n = [50, 100][s.u - 1]; return yuv((T * s.r) / n);
};
S["mat-9-kart-olay"] = (s) => {
  const kk = s.kurgu || 1, n = kk === 4 ? 99 : s.n; let c = 0;
  for (let k = 1; k <= n; k++) {
    const r = String(k).split("").map(Number);
    if (kk === 1 && asal(k)) c++;
    if (kk === 2 && r.length === 2 && r[0] !== r[1]) c++;
    if (kk === 3 && Number.isInteger(Math.sqrt(k))) c++;
    if (kk === 4 && r.reduce((a, b) => a + b, 0) === s.s) c++;
    if (kk === 5 && k % 2 === 1 && k > s.k) c++;
  }
  return c;
};
module.exports = S;
