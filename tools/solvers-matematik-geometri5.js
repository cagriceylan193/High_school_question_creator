// Matematik · Geometri 5 (questions/matematik-geometri5.js) için bağımsız çözümler:
// çember, noktalar ve doğrular koordinatla kurulur; kesişimler ve uzunluklar ölçülür (bağıntı formülleri kullanılmaz).
"use strict";
const S = {};
const kesir = (v) => { for (let q = 1; q <= 400; q++) { const p = Math.round(v * q); if (Math.abs(p / q - v) < 1e-6) return p / q; } return v; };
const uz = (P, Q) => Math.hypot(P[0] - Q[0], P[1] - Q[1]);
// O = (0, 0), yarıçap R çemberi ile P'den u yönündeki doğrunun kesişim parametreleri (küçükten büyüğe)
// P = (d, 0) noktasından, +x ekseniyle φ açısı yapan doğru: P + t·u ile R yarıçaplı çemberin kesişim parametreleri
const par = (d, R, phi) => { const b = d * Math.cos(phi), D = b * b - d * d + R * R; if (D < 0) return null; return [-b - Math.sqrt(D), -b + Math.sqrt(D)]; };
// içteki P: φ, 0'dan π'ye giderken ileri parça (t2) R − d'den R + d'ye artar; ileri = hedef olunca geri parçayı (−t1) verir
const icTara = (d, R, hedef) => { let lo = 0, hi = Math.PI; for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (par(d, R, m)[1] < hedef) lo = m; else hi = m; } return -par(d, R, lo)[0]; };
// dıştaki P: merkez yönünden ψ sapmayla (φ = π − ψ) yakın kesişim artar; yakın = hedef olunca uzak kesişimi verir
const disTara = (d, R, hedef) => { let lo = 0, hi = Math.asin(R / d); for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; const k = par(d, R, Math.PI - m); if (!k || k[0] > hedef) hi = m; else lo = m; } return par(d, R, Math.PI - lo)[1]; };
// A dik açılı üçgen: A = (0, 0), B = (c, 0), C = (0, b); H yüksekliğin ayağı
const dik = (b, c) => { const A = [0, 0], B = [c, 0], C = [0, b]; const t = ((A[0] - B[0]) * (C[0] - B[0]) + (A[1] - B[1]) * (C[1] - B[1])) / uz(B, C) ** 2; const H = [B[0] + t * (C[0] - B[0]), B[1] + t * (C[1] - B[1])]; return { A, B, C, H }; };
// BH = p, HC = k olan dik üçgen: H = (0, 0), B = (−p, 0), C = (k, 0), A = (0, √(pk))
const dikPK = (p, k) => ({ A: [0, Math.sqrt(p * k)], B: [-p, 0], C: [k, 0], H: [0, 0] });

S["mat-ayt-cember-kuvvet"] = (s) => {
  const k = s.kurgu || 1;
  // çember, verilen ilk kirişi (ya da keseni) taşıyacak biçimde kurulur; ikinci doğru taranarak ölçülür
  if (k === 1) { const R = 100, d = Math.sqrt(R * R - s.a * s.b); return kesir(icTara(d, R, s.c)); }
  if (k === 2) { const R = 100, d = Math.sqrt(R * R + s.a * (s.a + s.e)); return kesir(disTara(d, R, s.c) - s.c); }
  if (k === 3) { const R = 100, d = Math.sqrt(R * R + s.t * s.t); return kesir(disTara(d, R, s.a) - s.a); }
  if (k === 4) { const R = (s.p + s.q) / 2, xH = -R + s.p, y = Math.sqrt(R * R - xH * xH); return kesir(2 * y); }
  const y = Math.sqrt(s.r * s.r - s.d * s.d); return kesir(uz([-y, -s.d], [y, -s.d]));
};
S["mat-tyt-oklid"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const T = dikPK(s.p, s.k); return kesir(uz(T.A, T.H)); }
  if (k === 2) { const T = dikPK(s.p, s.a - s.p); return kesir(uz(T.A, T.B)); }
  if (k === 3) { const T = dik(s.b, s.c); return kesir(uz(T.A, T.H)); }
  if (k === 4) { for (let kk = 0.5; kk <= 300; kk += 0.5) { const T = dikPK(s.p, kk); if (Math.abs(uz(T.A, T.H) - s.h) < 1e-9) return kk; } return NaN; }
  for (let a = s.p + 0.5; a <= 300; a += 0.5) { const T = dikPK(s.p, a - s.p); if (Math.abs(uz(T.A, T.B) - s.c) < 1e-9) return a; } return NaN;
};
S["mat-tyt-kenarortay"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const T = dik(s.c, s.b); const D = [(T.B[0] + T.C[0]) / 2, (T.B[1] + T.C[1]) / 2]; return kesir(uz(T.A, D)); }
  if (k === 2) { const A = [1, 7], B = [0, 0], C = [6, 0], D = [3, 0], G = [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3]; return kesir((uz(A, G) / uz(A, D)) * s.m); }
  if (k === 3) { const B = [0, 0], C = [s.a, 0], x = (s.a * s.a + s.c * s.c - s.b * s.b) / (2 * s.a), A = [x, Math.sqrt(s.c * s.c - x * x)]; return kesir(uz(A, [s.a / 2, 0]) ** 2); }
  if (k === 4) { const A = [2, 5], B = [0, 0], C = [s.a, 0]; const D = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], E = [(A[0] + C[0]) / 2, (A[1] + C[1]) / 2]; return kesir(uz(D, E)); }
  // alan oranı: koordinatla alan
  const A = [1, 5], B = [0, 0], C = [4, 0], G = [5 / 3, 5 / 3]; const alan = (P, Q, R) => Math.abs((Q[0] - P[0]) * (R[1] - P[1]) - (R[0] - P[0]) * (Q[1] - P[1])) / 2;
  return kesir((alan(G, B, C) / alan(A, B, C)) * s.S);
};
module.exports = S;
