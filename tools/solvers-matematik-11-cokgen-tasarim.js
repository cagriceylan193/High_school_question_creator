// Matematik · questions/matematik-11-cokgen-tasarim.js için bağımsız çözümler: kenar sayıları ve açılar taranır,
// ip yürüyüşü adım adım izlenir, açılar koordinatlardan ölçülür, köşegenler tek tek sayılır.
"use strict";
const S = {};
const rad = (a) => (a * Math.PI) / 180;
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
const kose = (n, i, r = 1) => [r * Math.cos(rad((360 * i) / n)), r * Math.sin(rad((360 * i) / n))];
const aci = (P, A, B) => { const u = [A[0] - P[0], A[1] - P[1]], w = [B[0] - P[0], B[1] - P[1]]; return (Math.acos((u[0] * w[0] + u[1] * w[1]) / Math.hypot(...u) / Math.hypot(...w)) * 180) / Math.PI; };
const kosegen = (n) => { let c = 0; for (let i = 0; i < n; i++) for (let j = i + 2; j < n; j++) if (!(i === 0 && j === n - 1)) c++; return c; };
const ic = (n) => aci(kose(n, 0), kose(n, n - 1), kose(n, 1));
const topIc = (n) => { let t = 0; for (let i = 0; i < n; i++) t += aci(kose(n, i), kose(n, i + n - 1), kose(n, i + 1)); return yuv(t, 3); };
const bul = (a, b, kosul) => { for (let x = a; x <= b; x++) if (kosul(x)) return x; return NaN; };
// k atlayan ip bütün çivilere uğruyor mu
const tek = (n, k) => { let i = 0, c = 0; do { i = (i + k) % n; c++; } while (i !== 0); return c === n; };
const uc = (n, k) => aci(kose(n, 0), kose(n, k), kose(n, n - k));

S["mat-11-cokgen-tasarim-kolay"] = (s) => {
  if (s.kurgu === 1) return topIc(bul(3, 100, (n) => n + n === s.N));
  if (s.kurgu === 2) { const tepe = 180 - s.a - s.a; let n = 0, t = 0; while (t < 360 - 1e-9) { t += tepe; n++; } return n * s.u; }
  if (s.kurgu === 3) { let n = s.m, k = 0; while ((n - 2) * 180 < s.S) { n++; k++; } return k; }
  if (s.kurgu === 4) { const n = bul(3, 100, (x) => x * s.a === s.P); return yuv(90 - ic(n) / 2, 5); }
  let k = 0, t = 0; while (t < s.T - 1e-9) { t += aci([0, 0], kose(s.n, k), kose(s.n, k + 1)); k++; } return k;
};
S["mat-11-cokgen-tasarim-orta"] = (s) => {
  if (s.kurgu === 1) return bul(1, 5000, (L) => Math.abs(L / s.n - L / (s.n + s.k) - s.d) < 1e-9);
  if (s.kurgu === 2) return bul(3, 200, (n) => Math.abs(ic(n) - s.t) < 1e-6) * s.s;
  if (s.kurgu === 3) return bul(2, Math.floor((s.n - 1) / 2), (k) => Math.abs(uc(s.n, k) - s.t) < 1e-6);
  if (s.kurgu === 4) { const n = bul(3, 100, (x) => Math.abs(360 - 2 * ic(x) - s.g) < 1e-6); return (n - 1 + (n - 1)) * s.o; }
  return bul(3, 400, (n) => kosegen(n) >= s.D && Math.abs(ic(n) - Math.round(ic(n))) < 1e-7);
};
S["mat-11-cokgen-tasarim-zor"] = (s) => {
  if (s.kurgu === 1) {
    let en = null;
    for (let d = 1; d < 100; d++) for (let a1 = 1; a1 < 180; a1++) { const L = Array.from({ length: s.n }, (_, i) => a1 + i * d); if (a1 >= s.m && L[s.n - 1] < 180 && L.reduce((t, x) => t + x, 0) === (s.n - 2) * 180) en = L[s.n - 1]; }
    return en;
  }
  if (s.kurgu === 2) { // m-genler sırayla kenar kenara konur, ilk karoya dönene kadar sayılır
    const dis = 360 - 2 * ic(s.m); let adet = 0, yon = 0; do { yon += 180 - dis; adet++; } while (yon < 360 - 1e-6); let disKenar = 0; for (let i = 0; i < adet; i++) disKenar += s.m - 2 - 1; return disKenar * s.a; }
  if (s.kurgu === 3) { let en = 999; for (let k = 2; 2 * k < s.n; k++) if (tek(s.n, k) && uc(s.n, k) >= s.t - 1e-6) en = Math.min(en, uc(s.n, k)); return yuv(en, 5); }
  if (s.kurgu === 4) { let n = 3; while ((n + 1) * s.a + (n + 1) * s.c + (n + 1 - 3) * s.b <= s.B) n++; return topIc(n); }
  for (let n = s.p + 1; n < 400; n++) { const b = (360 - s.p * s.a) / (n - s.p); if (b > 0 && b < s.a && Math.abs(b - Math.round(b)) < 1e-9) return n; }
  return NaN;
};
// eşkenar üçgenden köşeler kesilince kalan altıgenin köşeleri
const alti = (L, k) => { const T = [[0, 0], [L, 0], [L / 2, (L * Math.sqrt(3)) / 2]], P = []; for (let i = 0; i < 3; i++) { const A = T[i], B = T[(i + 1) % 3]; for (const t of [k / L, 1 - k / L]) P.push([A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t]); } return P; };
const uzunluk = (P, i) => Math.hypot(P[i][0] - P[(i + 1) % P.length][0], P[i][1] - P[(i + 1) % P.length][1]);
// kemer taşı: dış yarıçap 2, iç yarıçap 1
const tas = (n) => { const a = 180 / n; return [[Math.cos(0), 0], [2, 0], [2 * Math.cos(rad(a)), 2 * Math.sin(rad(a))], [Math.cos(rad(a)), Math.sin(rad(a))]]; };
S["yazili-mat-11-cokgen-tasarim"] = { parts: {
  0: (s) => {
    if (s.kurgu === 1) { const T = tas(s.n); return yuv(aci(T[1], T[0], T[2]), 4); }
    if (s.kurgu === 2) { const P = alti(s.L, s.k); return yuv(aci(P[1], P[0], P[2]), 5); }
    if (s.kurgu === 3) { let t = 0; for (let i = 1; i < s.n; i++) t += s.a; return t; }
    if (s.kurgu === 4) { const O = (i) => { const A = kose(s.n, i), B = kose(s.n, i + 1); return [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2]; }; return yuv(aci(O(0), kose(s.n, 1), O(1)), 4); }
    return yuv(180 - ic(s.n), 4);
  },
  1: (s) => {
    if (s.kurgu === 1) { let t = 0; for (let i = 0; i < s.n; i++) t += s.c; return t; }
    if (s.kurgu === 2) { const P = alti(s.L, s.k); let t = 0; for (let i = 0; i < 6; i++) t += uzunluk(P, i); return yuv(t, 5); }
    if (s.kurgu === 3) return kosegen(s.n);
    if (s.kurgu === 4) { const O = (i) => { const A = kose(s.n, i), B = kose(s.n, i + 1); return [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2]; }; return yuv(aci(O(1), O(0), O(2)), 4); }
    return yuv(ic(s.N) - ic(s.n), 4);
  },
  2: (s) => {
    if (s.kurgu === 1) return topIc(s.n + 1);
    if (s.kurgu === 2) return bul(1, s.L, (x) => { const P = alti(s.L, x); return Math.abs(uzunluk(P, 0) - uzunluk(P, 1)) < 1e-6; });
    if (s.kurgu === 3) return yuv(ic(s.n), 4);
    if (s.kurgu === 4) { let t = 0; for (let i = 0; i < s.n; i++) t += s.a + s.a; return t; }
    return kosegen(s.N) - kosegen(s.n);
  },
} };
module.exports = S;
