// Matematik · questions/matematik-11-cokgen-hareket.js için bağımsız çözümler: hareket adım adım benzetilir, köşeler
// koordinata yerleştirilir, uzunluk ve alanlar noktalardan ölçülür.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
const uz = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
const alan = (...P) => Math.abs(P.reduce((t, p, i) => { const q = P[(i + 1) % P.length]; return t + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2;
// kenarı a olan düzgün n-gen: A orijinde, [AB] x ekseninde
const cokgen = (n, a) => { const P = [[0, 0]]; for (let i = 0; i < n - 1; i++) { const [x, y] = P[i], t = (2 * Math.PI * i) / n; P.push([x + a * Math.cos(t), y + a * Math.sin(t)]); } return P; };
// A'dan çevre boyunca s kadar gidildiğinde bulunulan nokta
const yer = (n, a, s) => { const P = cokgen(n, a), L = n * a, u = ((s % L) + L) % L, i = Math.floor(u / a + 1e-9) % n, t = u / a - Math.floor(u / a + 1e-9), Q = P[(i + 1) % n]; return [P[i][0] + t * (Q[0] - P[i][0]), P[i][1] + t * (Q[1] - P[i][1])]; };
// deg derece döndürülen düzgün n-genin bir köşesi eski bir köşenin üstüne geliyor mu
const cakisir = (n, deg) => Array.from({ length: n }, (_, j) => (360 / n) * j).some((a) => uz([Math.cos((a * Math.PI) / 180), Math.sin((a * Math.PI) / 180)], [Math.cos((deg * Math.PI) / 180), Math.sin((deg * Math.PI) / 180)]) < 1e-9);
const ebob = (a, b) => (b ? ebob(b, a % b) : a);
// kare/üçgen kartonun devrilmesi: A köşesinin izlediği yol ve çizgiyle arasındaki alan, dönme adımlarıyla hesaplanır
const devril = (n, a, tur) => { let P = cokgen(n, a), yol = 0, al = 0, A = P[0]; const iz = [A]; let pivot = 1; for (let k = 0; k < n * tur; k++) { const C = P[pivot % n]; for (let j = 1; j <= 400; j++) { const t = (-2 * Math.PI) / n / 400, Q = P.map(([x, y]) => [C[0] + (x - C[0]) * Math.cos(t) - (y - C[1]) * Math.sin(t), C[1] + (x - C[0]) * Math.sin(t) + (y - C[1]) * Math.cos(t)]); yol += uz(Q[0], P[0]); al += ((Q[0][0] - P[0][0]) * (Q[0][1] + P[0][1])) / 2; P = Q; } pivot++; } return { yol, al }; };

S["mat-11-cokgen-hareket-kolay"] = (s) => {
  if (s.kurgu === 1) { const L = s.n * s.a; let t = 0; while ((s.u + s.w) * t < L - 1e-9) t++; return uz(yer(s.n, s.a, s.u * t), yer(s.n, s.a, -s.w * t)) < 1e-6 ? t : NaN; }
  if (s.kurgu === 2) { let say = 0; for (let i = 1; i <= 60 * s.m * s.n; i++) if (cakisir(s.n, (360 * i) / (s.n * s.T))) say++; return say; } // adım: 1/n saniye
  if (s.kurgu === 3) { let yol = 0, aci = 0; while (yol < s.k * s.a - 1e-9) { yol += s.a; aci += 360 / s.n; } return yuv(aci, 6); }
  if (s.kurgu === 4) { const P = cokgen(6, s.a), Q = [P[1][0] + 0.37 * (P[2][0] - P[1][0]), P[1][1] + 0.37 * (P[2][1] - P[1][1])]; return yuv(alan(Q, P[4], P[5]) / Math.sqrt(3), 4); }
  let c = 0; for (let m = 1; m <= s.w * s.t; m++) if (m % s.a === 0) c++; return c;
};
S["mat-11-cokgen-hareket-orta"] = (s) => {
  if (s.kurgu === 1) { // P'nin k kenar gittiği anda Q'nun A'nın öbür yanından aynı köşeye geldiği kenar sayısı aranır
    const k = s.m * s.p, t = k / (s.h * s.p); for (let n = k + 1; n <= 60; n++) if (uz(yer(n, 1, s.h * s.p * t), yer(n, 1, -s.h * s.q * t)) < 1e-6) return n; return NaN; }
  if (s.kurgu === 2) { const w = 360 / (s.n * s.s); for (let n = 3; n < 100; n++) { let t = 1; while (!cakisir(n, w * t) && t < 400) t++; if (t === s.s && cakisir(n, w * t)) { let d = 0; for (let i = 0; i < n; i++) for (let j = i + 2; j < n; j++) if (!(i === 0 && j === n - 1)) d++; return d; } } return NaN; }
  if (s.kurgu === 3) { const birim = devril(3, 1, 1).yol * (3 / Math.PI); return yuv((4 * s.a * s.m) / (s.m * birim), 3); }
  if (s.kurgu === 4) { const t = (s.k * s.a) / s.d; for (let L = 1; L <= 400; L++) if (uz(yer(8, L, (s.w + s.d) * t), yer(8, L, s.k * L + s.w * t)) < 1e-6 && (s.w + s.d) * t - s.w * t === s.k * L) return L; return NaN; }
  const P = cokgen(6, s.a), hedef = (s.a * s.x) / 4 * Math.sqrt(3); let lo = 0, hi = s.a; for (let i = 0; i < 100; i++) { const m = (lo + hi) / 2, Q = yer(6, s.a, s.a + m); if (alan(P[0], P[1], Q) < hedef) lo = m; else hi = m; } return yuv(lo, 5);
};
S["mat-11-cokgen-hareket-zor"] = (s) => {
  if (s.kurgu === 1) { let say = 0; for (let k = 1; ; k++) { const u = (s.n * s.p * k) / (s.p + s.q), tam = Math.abs(u - Math.round(u)) < 1e-9; if (tam && Math.round(u) % s.n === 0) return say; if (tam) say++; } }
  if (s.kurgu === 2) { const sektor = Math.abs(devril(4, 1, s.m).al) - s.m; return Math.round((sektor * (3 / Math.PI) + s.m) * s.a * s.a); } // yaylar π = 3 ile, üçgenler tam
  if (s.kurgu === 3) { const yanan = new Set(); let i = 0; do { yanan.add(i); i = (i + s.k) % s.n; } while (i !== 0); const K = [...yanan].sort((a, b) => a - b).map((j) => [Math.cos((2 * Math.PI * j) / s.n), Math.sin((2 * Math.PI * j) / s.n)]), m = K.length, v0 = [K[m - 1][0] - K[0][0], K[m - 1][1] - K[0][1]], v1 = [K[1][0] - K[0][0], K[1][1] - K[0][1]]; return yuv((Math.acos((v0[0] * v1[0] + v0[1] * v1[1]) / Math.hypot(...v0) / Math.hypot(...v1)) * 180) / Math.PI, 4); }
  if (s.kurgu === 4) { const P = cokgen(6, s.a), en = (s.a * s.a * Math.sqrt(3)) / 2, N = 120000, dt = (6 * s.a) / s.w / N; let t = 0; for (let i = 0; i < N; i++) if (alan(P[0], P[1], yer(6, s.a, s.w * (i + 0.5) * dt)) >= (s.q / 4) * en - 1e-9) t += dt; return yuv(t, 2); }
  for (let t = 1; ; t++) if (t % ((s.n * s.p) / s.n) === 0 && t % ((s.m * s.r) / s.m) === 0) return yuv((360 * t) / (s.n * s.p), 6);
};
S["yazili-mat-11-cokgen-hareket"] = { parts: {
  0: (s) => [
    () => { let t = 0; while (s.w * t < 6 * s.a) t++; return t; },
    () => s.k * s.a / s.a,
    () => yuv((Math.acos(Math.cos((2 * Math.PI) / s.n)) * 180) / Math.PI, 6),
    () => { let t = 0; while ((s.u + s.w) * t < 8 * s.a) t++; return t; },
    () => 360 / s.T,
  ][s.kurgu - 1](),
  1: (s) => [
    () => yuv(uz([0, 0], yer(6, s.a, s.w * (((6 * s.m + 2) * s.a) / s.w))) / Math.sqrt(3), 5),
    () => { let d = 0; for (let i = 0; i < s.k; i++) d += 360 / s.n; return yuv(d, 6); },
    () => (s.n * s.t) / s.n,
    () => { let t = 0; while (s.u * t - s.w * t < 8 * s.a) t++; return t; },
    () => { let t = 0; while ((360 / s.T) * t < 360 / 12 - 1e-9) t++; return t; },
  ][s.kurgu - 1](),
  2: (s) => [
    () => yuv(uz([0, 0], yer(6, s.a, s.w * (((6 * s.m + 3) * s.a) / s.w))), 5),
    () => { let ek = 0; while ((s.k + ek) % s.n !== 0) ek++; return ek * s.a; },
    () => { const N = 20000; let yol = 0, p = [s.R, 0]; for (let i = 1; i <= N * s.m; i++) { const a = (2 * Math.PI * i) / N, q = [s.R * Math.cos(a), s.R * Math.sin(a)]; yol += uz(p, q); p = q; } return yuv(yol * (3 / Math.PI), 3); },
    () => { let say = 0; const T = s.c * s.u; for (let i = 1; i <= T * 1000; i++) { const h = i / 1000, y = (h * s.w) / s.u; if (Math.floor(h - y + 1e-9) > say) say = Math.floor(h - y + 1e-9); } return say; },
    () => { const A = [s.R, 0], B = [s.R * Math.cos(Math.PI / 6), s.R * Math.sin(Math.PI / 6)]; return yuv(alan([0, 0], A, B), 5); },
  ][s.kurgu - 1](),
} };
module.exports = S;
