// Matematik · 9. sınıf parçalı doğrusal fonksiyonda uç değerler, yıldız ve ok ucu açıları, başa baş noktası
// (questions/matematik-9-parcali-yildiz-basabas.js) için bağımsız çözümler: fonksiyonu sık aralıkla tarayarak, yıldızı
// ve ok ucunu verilen açılarla koordinatta kurup bilinmeyen açıyı ölçerek, başa baş noktasını adet adet deneyerek bulur.
"use strict";
const S = {};
const yuv = (v) => Math.round(v * 1e6) / 1e6;
const kirik = (K) => (x) => { for (let i = 0; i < K.length - 1; i++) { const [a, b] = [K[i], K[i + 1]]; if (x >= a[0] - 1e-9 && x <= b[0] + 1e-9) return a[1] + ((b[1] - a[1]) * (x - a[0])) / (b[0] - a[0]); } return NaN; };
const tara = (f, a, b) => { const v = []; for (let i = 0; i <= 9000; i++) v.push(f(a + ((b - a) * i) / 9000)); return v.filter(Number.isFinite); };
S["mat-9-parcali-maks-min"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 5) { const f = (x) => (x <= s.p ? s.m * x + s.b : s.q - x); return yuv(Math.max(...tara(f, 0, s.q))); }
  const f = kirik([[0, s.y0], [s.x1, s.y1], [s.x2, s.y2], [s.x3, s.y3]]), d = tara(f, 0, s.x3);
  if (kk === 1) return yuv(Math.max(...d));
  if (kk === 2) return yuv(Math.min(...d));
  if (kk === 3) return yuv(Math.max(...d) - Math.min(...d));
  let en = -Infinity, yer = NaN; for (let i = 0; i <= 900; i++) { const x = (s.x3 * i) / 900, y = f(x); if (y > en + 1e-9) { en = y; yer = x; } } return yuv(yer);
};
// Ok ucu: A tepe, B ve C taban köşeleri; B'den ve C'den verilen açılarla çizilen ışınların kesişimi D.
const okD = (a, b, c) => {
  const R = Math.PI / 180, B = [0, 0], C = [10, 0];
  // A: B ve C'deki taban açıları α, β olan üçgenin tepesi; α + β = 180 − a, α > b, β > c olacak biçimde seç
  const al = (180 - a) / 2 + (b - c) / 2, be = 180 - a - al;
  const tA = Math.tan(al * R), tB = Math.tan(be * R), Ax = (10 * tB) / (tA + tB), A = [Ax, Ax * tA];
  const BA = Math.atan2(A[1] - B[1], A[0] - B[0]), CA = Math.atan2(A[1] - C[1], A[0] - C[0]);
  const r1 = BA - b * R, r2 = CA + c * R; // BA'dan b kadar aşağı, CA'dan c kadar aşağı döndür
  const d1 = [Math.cos(r1), Math.sin(r1)], d2 = [Math.cos(r2), Math.sin(r2)];
  const det = d1[0] * -d2[1] - d1[1] * -d2[0], t = ((C[0] - B[0]) * -d2[1] - (C[1] - B[1]) * -d2[0]) / det, D = [B[0] + t * d1[0], B[1] + t * d1[1]];
  const u = [B[0] - D[0], B[1] - D[1]], w = [C[0] - D[0], C[1] - D[1]];
  return (Math.acos((u[0] * w[0] + u[1] * w[1]) / (Math.hypot(...u) * Math.hypot(...w))) / R);
};
S["mat-9-yildiz-aci"] = (s) => {
  const kk = s.kurgu || 1;
  // Yıldız: düzgün olmayan beş noktalı yıldızda uç açıları toplamı; uçlardan biri bilinmiyorsa toplamı sayısal kurulan bir yıldızdan ölç
  const yildizToplam = () => { const P = [[0, 9], [8.5, 2.6], [5.3, -7.3], [-5.9, -7.1], [-8.9, 3.1]], sira = [0, 2, 4, 1, 3]; let top = 0; for (let i = 0; i < 5; i++) { const O = P[sira[i]], a = P[sira[(i + 4) % 5]], b = P[sira[(i + 1) % 5]]; const u = [a[0] - O[0], a[1] - O[1]], w = [b[0] - O[0], b[1] - O[1]]; top += (Math.acos((u[0] * w[0] + u[1] * w[1]) / (Math.hypot(...u) * Math.hypot(...w))) * 180) / Math.PI; } return top; };
  const T = Math.round(yildizToplam());
  if (kk === 1) return yuv(okD(s.a, s.b, s.c));
  if (kk === 2) return yuv((T - s.t) / 4);
  if (kk === 3) { const r = [s.r1, s.r2, s.r3, s.r4, s.r5], k = T / r.reduce((t, x) => t + x, 0); return yuv(Math.max(...r) * k); }
  if (kk === 4) { for (let x = 0; x <= 180; x++) if (5 * x + 10 * s.d === T) return x + 4 * s.d; return NaN; }
  for (let c = 1; c < 180; c++) if (Math.abs(okD(s.a, s.b, c) - s.x0) < 1e-6) return c; return NaN;
};
S["mat-9-basa-bas"] = (s) => {
  const kk = s.kurgu || 1;
  const bas = (F, c, p) => { for (let x = 0; x <= 10000; x++) if (p * x >= F + c * x) return x; return NaN; };
  if (kk === 1) return bas(s.F, s.c, s.p);
  if (kk === 2) return (s.p - s.c) * s.n - s.F;
  if (kk === 3) return bas(s.F, s.c, s.p);
  if (kk === 4) { for (let x = 0; x <= 10000; x++) if ((s.p - s.c) * x - s.F >= s.kar) return x; return NaN; }
  return s.p * bas(s.F, s.c, s.p);
};
module.exports = S;
