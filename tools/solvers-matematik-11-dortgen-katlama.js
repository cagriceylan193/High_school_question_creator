// Matematik · questions/matematik-11-dortgen-katlama.js için bağımsız çözümler: koordinat kurma, yansıtma, sayma ve sayısal arama.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
const uz = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
const alan = (P) => Math.abs(P.reduce((t, p, i) => { const q = P[(i + 1) % P.length]; return t + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2;
// p noktasının a–b doğrusuna göre yansıması
const yans = (p, a, b) => { const d = [b[0] - a[0], b[1] - a[1]], t = ((p[0] - a[0]) * d[0] + (p[1] - a[1]) * d[1]) / (d[0] ** 2 + d[1] ** 2); return [2 * (a[0] + t * d[0]) - p[0], 2 * (a[1] + t * d[1]) - p[1]]; };
const aci = (o, p, q) => (Math.acos(((p[0] - o[0]) * (q[0] - o[0]) + (p[1] - o[1]) * (q[1] - o[1])) / uz(o, p) / uz(o, q)) * 180) / Math.PI;
// artan/azalan f için f(x) = hedef kökü
const kok = (f, hedef, lo, hi) => { const artan = f(hi) > f(lo); for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if ((f(m) < hedef) === artan) lo = m; else hi = m; } return (lo + hi) / 2; };
// iki çemberin üst kesişim noktası
const kesis = (A, ra, B, rb) => { const d = uz(A, B), x = (ra * ra - rb * rb + d * d) / (2 * d), h = Math.sqrt(Math.max(0, ra * ra - x * x)), u = [(B[0] - A[0]) / d, (B[1] - A[1]) / d]; return [A[0] + x * u[0] - h * u[1], A[1] + x * u[1] + h * u[0]]; };
// dışbükey kesişim alanı (Sutherland–Hodgman)
const kirp = (P, Q) => { let R = P; Q.forEach((a, i) => { const b = Q[(i + 1) % Q.length], ic = (p) => (b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]) >= -1e-9, giris = R; R = []; giris.forEach((p, j) => { const q = giris[(j + 1) % giris.length]; if (ic(p)) R.push(p); if (ic(p) !== ic(q)) { const g = (r) => (b[0] - a[0]) * (r[1] - a[1]) - (b[1] - a[1]) * (r[0] - a[0]), t = g(p) / (g(p) - g(q)); R.push([p[0] + t * (q[0] - p[0]), p[1] + t * (q[1] - p[1])]); } }); }); return R.length ? alan(R) : 0; };
const dik = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];

S["mat-11-dortgen-katlama-kolay"] = (s) => {
  if (s.kurgu === 1) { let n = 0; for (let i = 0; i < s.a + s.p; i++) for (let j = 0; j < s.b + s.q; j++) if ((i < s.a && j < s.b) || (i >= s.p && j >= s.q)) n++; return n; }
  if (s.kurgu === 2) { const D = [0, 1], T = [Math.cos((s.a * Math.PI) / 180), Math.sin((s.a * Math.PI) / 180)]; const x = kok((e) => uz([e, 1], T) - e, 0, 0, 50); return yuv(aci([x, 1], [0, 0], D), 4); }
  if (s.kurgu === 3) { const gor = new Set(); for (let t = 1; t <= 18000; t++) { const A = alan([[0, 0], [s.a, 0], [s.a + s.b * Math.cos((t * Math.PI) / 18000), s.b * Math.sin((t * Math.PI) / 18000)], [s.b * Math.cos((t * Math.PI) / 18000), s.b * Math.sin((t * Math.PI) / 18000)]]); for (let n = Math.ceil(A - 1.5); n <= A + 1e-9; n++) if (n >= 1) gor.add(n); } return gor.size; }
  if (s.kurgu === 4) { let n = 0; for (let d = 1; d <= s.a + s.b + 2; d++) if (s.a + d > s.b && s.a + s.b > d && s.b + d > s.a) n++; return n; }
  { const A = [-s.a, 0], B = [s.a, 0], C = [0, s.b]; return yuv(uz(A, B) + uz(B, C) + uz(C, A), 4); }
};
S["mat-11-dortgen-katlama-orta"] = (s) => {
  if (s.kurgu === 1) return yuv(kok((c) => { const g = (s.a - c) / 2, h = s.h, ic = (y) => s.a - (2 * g * y) / h; let tek = 0; const n = 2000; for (let i = 0; i < n; i++) { const y = ((i + 0.5) * (h / 2)) / n; tek += (ic(y) - ic(h - y)) * (h / 2 / n); } return tek; }, s.S, 0, s.a), 4);
  if (s.kurgu === 2) return yuv(kok((t) => { const D = yans([0, 1], [0, 0], [Math.tan((t * Math.PI) / 180), 1]); return aci([1, 0], [1, 1], D); }, s.b, 0.01, 44.99), 4);
  if (s.kurgu === 3) return yuv(kok((h) => { const m = s.w / 2; return alan([[0, 0], [s.w, 0], [s.w, h - m], [m, h], [0, h - m]]); }, s.A, s.w / 2, 500), 4);
  if (s.kurgu === 4) { const B = [0, s.m], D = [0, -s.m], A = [-Math.sqrt(s.p ** 2 - s.m ** 2), 0], C = [Math.sqrt(s.q ** 2 - s.m ** 2), 0]; return yuv(uz(yans(A, B, D), C), 4); }
  { const T = (x) => [[x, 0], [s.a + x, 0], [s.a - s.g + x, s.h], [s.g + x, s.h]]; return yuv(kok((x) => kirp(T(0), T(x)), s.S, 0, s.c), 4); }
};
S["mat-11-dortgen-katlama-zor"] = (s) => {
  if (s.kurgu === 1) { const K = [0, 0], L = [Math.sqrt(s.k ** 2 - s.w ** 2), s.w], uzak = yans([1e4, 0], K, L), t = s.w / uzak[1], M = [uzak[0] * t, s.w]; return yuv(alan([K, L, M]), 4); }
  if (s.kurgu === 2) { const D = yans([0, s.a], [0, 0], [s.t, s.a]); return yuv(alan([[0, 0], [s.a, 0], D]), 4); }
  if (s.kurgu === 3) { const d = Math.sqrt(s.H), m = kok((x) => x * x + (x + d) ** 2, s.s * s.s, 0, s.s); return yuv(2 * (m + m + d), 4); }
  if (s.kurgu === 4) { const C = kesis([0, 0], s.q, [s.a, 0], s.b); return yuv(alan([[0, 0], [s.a, 0], C, [C[0] - s.a, C[1]]]), 4); }
  { const A = [0, 0], B = [s.a, 0], C = [s.a, s.b], D = [0, s.b]; const e = kok((y) => { const T = yans(B, A, [s.a, y]); return T[0] * s.b - T[1] * s.a; }, 0, 1e-6, s.b), f = kok((y) => { const T = yans(D, C, [0, y]); return T[0] * s.b - T[1] * s.a; }, 0, 0, s.b - 1e-6); return yuv(alan([A, [s.a, e], C, [0, f]]), 4); }
};
// yazılı: her madde için koordinatla hesap
const Y = {
  1: (s) => { const R = [[s.q, 0], [2 * s.q, s.p], [s.q, 2 * s.p], [0, s.p]]; return [uz(R[0], R[1]), alan(R), alan(R) / uz(R[0], R[1])]; },
  2: (s) => { const A = [0, 0], M = [s.m, s.b], B = [2 * s.m, 0], k = uz(A, M); const rombus = [A, M, B, [s.m, -s.b]]; const cevre = rombus.reduce((t, p, i) => t + uz(p, rombus[(i + 1) % 4]), 0); return [k, cevre, alan(rombus) / uz(rombus[0], rombus[1])]; },
  3: (s) => { const x = s.a / 2, P = [[0, 0], [s.a, 0], [s.a, s.b], [x + s.p, s.b], [x, s.b - s.q], [x - s.p, s.b], [0, s.b]]; const cevre = P.reduce((t, p, i) => t + uz(p, P[(i + 1) % P.length]), 0); let ac = 0; P.forEach((p, i) => { const o = P[(i + P.length - 1) % P.length], n = P[(i + 1) % P.length], d = aci(p, o, n), donus = (p[0] - o[0]) * (n[1] - p[1]) - (p[1] - o[1]) * (n[0] - p[0]); ac += donus >= 0 ? d : 360 - d; }); return [alan(P), cevre, ac]; },
  4: (s) => { const A = [0, s.t], B = [s.r, 2 * s.t], C = [s.e, s.t], D = [s.r, 0], R = [A, B, C, D]; const cevre = R.reduce((t, p, i) => t + uz(p, R[(i + 1) % 4]), 0); return [alan(R), cevre, alan([B, [s.e, 2 * s.t], C]) + alan([C, [s.e, 0], D])]; },
  5: (s) => { const u = (s.a - s.c) / 2, h = Math.sqrt(s.l ** 2 - u * u), U = [[-u, 0], [u, 0], [0, h]]; return [h, alan(dik(0, 0, s.c, h)), U.reduce((t, p, i) => t + uz(p, U[(i + 1) % 3]), 0)]; },
};
S["yazili-mat-11-dortgen-katlama"] = { parts: { 0: (s) => yuv(Y[s.kurgu](s)[0], 4), 1: (s) => yuv(Y[s.kurgu](s)[1], 4), 2: (s) => yuv(Y[s.kurgu](s)[2], 4) } };
module.exports = S;
