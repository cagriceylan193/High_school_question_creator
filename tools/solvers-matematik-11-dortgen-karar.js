// Matematik · questions/matematik-11-dortgen-karar.js için bağımsız çözümler: şekiller koordinatla kurulup uzunluk ve alanlar
// ölçülür, seçenekler ve sayımlar tek tek taranır.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
const uz = (a, b) => Math.hypot(b[0] - a[0], b[1] - a[1]);
const alan = (P) => Math.abs(P.reduce((t, p, i) => { const q = P[(i + 1) % P.length]; return t + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2;
const cevre = (P) => P.reduce((t, p, i) => t + uz(p, P[(i + 1) % P.length]), 0);
const dik = (w, h) => [[0, 0], [w, 0], [w, h], [0, h]];
const orta = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
// kenarları x olan iki noktadan verilen uzaklıklardaki nokta (yukarıdaki)
const kesisim = (P, r, Q, s, isaret = 1) => { const d = uz(P, Q), a = (r * r - s * s + d * d) / (2 * d), h = Math.sqrt(r * r - a * a), ux = (Q[0] - P[0]) / d, uy = (Q[1] - P[1]) / d; return [P[0] + a * ux - isaret * h * uy, P[1] + a * uy + isaret * h * ux]; };
const tara = (f, bas, son, adim = 1) => { for (let i = 0; bas + i * adim <= son + 1e-9; i++) if (f(bas + i * adim)) return yuv(bas + i * adim); return NaN; };
// kenarları a ≤ b tam sayı dikdörtgenleri tek tek say
const sayDik = (kosul) => { let c = 0; for (let a = 1; a <= 100; a++) for (let b = a; b <= 100; b++) if (kosul(a, b)) c++; return c; };

S["mat-11-dortgen-karar-kolay"] = (s) => {
  if (s.kurgu === 1) return yuv(Math.abs(s.d - uz([s.a, 0], [0, s.b])));
  if (s.kurgu === 2) return Math.min(cevre(dik(s.a, s.a)) * s.p, cevre(dik(s.b, s.c)) * s.q);
  if (s.kurgu === 3) return Math.max(...[s.w1, s.w2, s.w3, s.w4].map((w) => alan(dik(w, s.h - w))));
  if (s.kurgu === 4) return sayDik((a, b) => 2 * (a + b) === 2 * s.h && a >= s.m);
  { const t = (d) => (d * Math.PI) / 180, B = [1, 0], A = [0, 1 / Math.tan(t(s.a / 2))], C = [0, -1 / Math.tan(t(s.c / 2))]; const u = [A[0] - B[0], A[1] - B[1]], v = [C[0] - B[0], C[1] - B[1]]; return yuv((Math.acos((u[0] * v[0] + u[1] * v[1]) / (Math.hypot(...u) * Math.hypot(...v))) * 180) / Math.PI, 4); }
};
S["mat-11-dortgen-karar-orta"] = (s) => {
  if (s.kurgu === 1) { const L = [s.e1, s.e2, s.e3, s.e4, s.e5]; let c = 0; for (let i = 0; i < 5; i++) for (let j = i + 1; j < 5; j++) if (alan([[-L[i] / 2, 0], [0, -L[j] / 2], [L[i] / 2, 0], [0, L[j] / 2]]) >= s.S - 1e-9) c++; return c; }
  if (s.kurgu === 2) { const x = tara((t) => Math.abs(cevre(dik(t, s.b)) * s.q - cevre(dik(s.a, s.a)) * s.p) < 1e-6, 1, 200); return alan(dik(x, s.b)); }
  if (s.kurgu === 3) { const bc = tara((t) => Math.abs(2 * alan([[0, s.a], [0, 0], [t, 0]]) - s.S) < 1e-9, 1, 200); const d = Math.hypot(s.a, bc), B = [(s.a * s.a) / d, (s.a * bc) / d]; return yuv(cevre([[0, 0], B, [d, 0], [B[0], -B[1]]])); }
  if (s.kurgu === 4) { const A = [0, s.a], B = [0, 0], C = [s.b, 0]; const yon = [s.a, s.b], L = Math.hypot(...yon), D = [C[0] + (s.a * yon[0]) / L, C[1] + (s.a * yon[1]) / L]; return yuv(alan([A, B, C, D]), 4); }
  { const e = tara((t) => { const P = [[0, 0], [-t / 3, t / 3], [0, t], [(2 * t) / 3, t / 3]], K = P.map((p, i) => orta(p, P[(i + 1) % 4])); return Math.abs(alan(K) - s.S) < 1e-6; }, 1, 200); return 2 * e; }
};
S["mat-11-dortgen-karar-zor"] = (s) => {
  if (s.kurgu === 1) { const a = 30 * (Math.PI / 180), A = [alan(dik(s.s, s.s)), alan(dik(s.x, 2 * s.s - s.x)), alan([[0, 0], [s.s, 0], [s.s + s.s * Math.cos(a), s.s * Math.sin(a)], [s.s * Math.cos(a), s.s * Math.sin(a)]])]; return yuv(Math.max(...A) - Math.min(...A)); }
  if (s.kurgu === 2) { const P = dik(s.w, s.h), kos = uz(P[0], P[2]) + uz(P[1], P[3]), M = uz(orta(P[0], P[1]), orta(P[2], P[3])) + uz(orta(P[1], P[2]), orta(P[3], P[0])); return yuv(Math.min(kos * s.p, M * s.q)); }
  if (s.kurgu === 3) return sayDik((a, b) => 2 * (a + b) <= 2 * s.h && a * b >= s.S);
  if (s.kurgu === 4) { const h = tara((y) => Math.abs(uz([0, 0], [(s.a + s.c) / 2, y]) - s.d) < 1e-9, 1, 100); const P = [[0, 0], [s.a, 0], [(s.a + s.c) / 2, h], [(s.a - s.c) / 2, h]]; return yuv(alan(P)); }
  { let en = Infinity; for (let x = 1; x <= s.S; x++) for (let y = 1; y <= s.S; y++) if (x * y === s.S) en = Math.min(en, s.p * x + s.q * y + s.q * y); return en; }
};
S["yazili-mat-11-dortgen-karar"] = { parts: {
  0: (s) => yuv([
    () => 2 * tara((y) => Math.abs(uz([s.p, 0], [0, y]) - s.s) < 1e-9, 1, 100),
    () => tara((t) => Math.abs(uz([0, 0], [s.a, t]) - s.e) < 1e-9, 1, 100),
    () => alan([[0, 0], [s.b, 0], [s.b + 2, s.h], [2, s.h]]),
    () => { const a = s.a * s.k, b = s.b * s.k; return tara((c) => Math.abs(b * b + c * c - 2 * a * a) < 1e-9, 1, 200); },
    () => uz(orta([0, 0], [s.p, s.q]), orta([s.p, s.q], [2 * s.p, 0])),
  ][s.kurgu - 1](), 4),
  1: (s) => yuv([
    () => alan([[-s.p, 0], [0, -s.q], [s.p, 0], [0, s.q]]),
    () => alan(dik(s.a, tara((t) => Math.abs(uz([0, 0], [s.a, t]) - s.e) < 1e-9, 1, 100))),
    () => alan([[-s.e / 2, 0], [0, -s.f / 2], [s.e / 2, 0], [0, s.f / 2]]),
    () => { const a = s.a * s.k, b = s.b * s.k, d = a * Math.SQRT2, B = [0, 0], D = [d, 0], A = [d / 2, d / 2], C = kesisim(B, b, D, Math.sqrt(d * d - b * b), -1); return alan([A, B, C, D]); },
    () => { const P = [[0, 0], [s.p, s.q], [2 * s.p, 0], [s.p, -s.q]]; return alan(P.map((p, i) => orta(p, P[(i + 1) % 4]))); },
  ][s.kurgu - 1](), 4),
  2: (s) => yuv([
    () => alan(dik(s.s, s.s)) - alan([[-s.p, 0], [0, -s.q], [s.p, 0], [0, s.q]]),
    () => alan([[-s.e / 2, 0], [0, -s.e / 2], [s.e / 2, 0], [0, s.e / 2]]) - alan(dik(s.a, s.b)),
    () => Math.max(alan(dik(s.a, s.a)), alan([[0, 0], [s.b, 0], [s.b + 1, s.h], [1, s.h]]), alan([[-s.e / 2, 0], [0, -s.f / 2], [s.e / 2, 0], [0, s.f / 2]])) * s.p,
    () => { const a = s.a * s.k, b = s.b * s.k, d = a * Math.SQRT2, B = [0, 0], D = [d, 0], A = [d / 2, d / 2], C = kesisim(B, b, D, Math.sqrt(d * d - b * b), -1); return cevre([A, B, C, D]); },
    () => { const P = [[0, 0], [s.p, s.q], [2 * s.p, 0], [s.p, -s.q]], K = P.map((p, i) => orta(p, P[(i + 1) % 4])); return uz(K[0], K[2]); },
  ][s.kurgu - 1](), 4),
} };
module.exports = S;
