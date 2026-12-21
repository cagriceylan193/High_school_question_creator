// Matematik · aritmetik yığın, deprem ve logaritma, özel açılar (questions/matematik-11-yigin-deprem-rampa.js) için
// bağımsız çözümler: sıraları tek tek sayıp toplayarak; 10 ve 32 ile çarpmayı tekrarlayarak, 2'nin kuvvetini büyük tam
// sayıyla hesaplayıp basamaklarını sayarak; üçgeni açıyla koordinat düzlemine kurup kenarlarını ölçerek.
"use strict";
const S = {};
const yuv = (v) => Math.round(v * 1e4) / 1e4;
S["mat-11-aritmetik-yigin"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) { let t = 0; for (let i = 0; i < s.n; i++) t += s.a + i; return t; }
  if (kk === 2) { let k = s.s; for (let i = 2; i <= s.n; i++) k += s.d; return k; }
  if (kk === 3) { let t = 0, h = s.a; for (let i = 0; i < s.n; i++) { t += h; h += s.d; } return t; }
  if (kk === 4) { let t = 0; for (let n = 1; n <= 200; n++) { t += n; if (t === s.T) return n; } return NaN; }
  const d = (s.Sq - s.Sp) / (s.q - s.p); let k = s.Sp; for (let i = s.p; i < s.r; i++) k += d; return k;
};
S["mat-11-deprem-log"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) { let r = 1; for (let m = s.M2; m < s.M1; m++) r *= 10; return r; }
  if (kk === 2) { let m = s.M1, r = s.R; while (r > 1) { r /= 10; m--; } return m; }
  if (kk === 3) { let r = 1; for (let m = s.M2; m < s.M1; m++) r *= 32; return r; }
  if (kk === 4) return (2n ** BigInt(s.n)).toString().length;
  return yuv((s.c / (Math.log10(1000) - Math.log10(10))) * (s.k - Math.log10(100)));
};
const R = Math.PI / 180;
// A(0,0) noktasından yerle a açısı yapan L uzunluğunda kenar: uç nokta
const uc = (L, a) => [L * Math.cos(a * R), L * Math.sin(a * R)];
S["mat-11-ozel-aci-rampa"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) return yuv(uc(s.L, 30)[1]);
  if (kk === 2) return yuv(uc(s.L, 60)[0]);
  if (kk === 3) { for (let L = 0.5; L <= 200; L += 0.5) if (Math.abs(uc(L, 30)[1] - s.h) < 1e-9) return L; return NaN; }
  if (kk === 4) return yuv(uc(s.d * 1000, 30)[1]);
  // iki ucu (0,0) ve (w,0) olan, 45° eğimli iki doğrunun kesişimi
  const t = Math.tan(45 * R), x = (s.w * t) / (2 * t); return yuv(x * t);
};
module.exports = S;
