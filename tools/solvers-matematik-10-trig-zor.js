// Bağımsız çözücüler: questions/matematik-10-trig-zor.js. Üçgenler koordinatla kurulur, uzunluk ve açılar
// noktalar arası ölçümle ya da sayısal taramayla bulunur; kalıptaki formüller kullanılmaz.
const S = {};
const uz = (P, Q) => Math.hypot(Q[0] - P[0], Q[1] - P[1]);
const dr = (a) => (a * Math.PI) / 180;
const uclu = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25]];
// iki kenar ve aradaki açıyla kurulan üçgende üçüncü kenar (koordinatla)
const ucuncu = (b, c, A) => uz([c, 0], [b * Math.cos(dr(A)), b * Math.sin(dr(A))]);
// üç noktanın belirlediği üçgenin alanı
const alan = (P, Q, R) => Math.abs((Q[0] - P[0]) * (R[1] - P[1]) - (R[0] - P[0]) * (Q[1] - P[1])) / 2;
S["mat-10-trig-kenar-kolay"] = (s) => {
  if (s.kurgu === 1 || s.kurgu === 3) { const [p, q, c] = uclu[s.i - 1], aA = Math.atan2(p, q); if (s.kurgu === 1) { const h = s.k * c; return h * Math.sin(aA); } const b = s.k * q; return b * Math.tan(aA); }
  if (s.kurgu === 2) { const B = [s.L * Math.cos(dr(60)), s.L * Math.sin(dr(60))]; return B[0]; }
  if (s.kurgu === 4) return alan([0, 0], [s.a, 0], [s.b * Math.cos(dr(30)), s.b * Math.sin(dr(30))]);
  const x = [3, 5, 7, 8, 5, 16][s.i - 1], y = [8, 8, 15, 15, 21, 21][s.i - 1]; return Math.round(ucuncu(y, x, 60) * 1e9) / 1e9;
};
S["mat-10-trig-karma-zor"] = (s) => {
  if (s.kurgu === 1) { // h'yi tara: BD = h·q/p, BC = h·r/p, DC bilinen
    const DC = s.k * (s.r - s.q); for (let h = 1; h <= 200; h++) { const D = h / (s.p / s.q), C = h / (s.p / s.r); if (Math.abs(C - D - DC) < 1e-9) return h; } return NaN; }
  if (s.kurgu === 2) { const sA = [3 / 5, 1 / 2, 4 / 5, 5 / 13, 12 / 13][s.i - 1], sB = [4 / 5, 3 / 5, 1 / 2, 12 / 13, 3 / 5][s.i - 1], A = Math.asin(sA), B = Math.asin(sB), b = s.t * [4, 6, 5, 12, 13][s.i - 1];
    // A orijinde, C (b, 0) da; B noktası A'dan A açısıyla, C'den C = π − A − B açısıyla çıkan ışınların kesişimi
    const C = Math.PI - A - B, Ap = [0, 0], Cp = [b, 0]; const t = (b * Math.sin(C)) / Math.sin(A + C); const Bp = [t * Math.cos(A), t * Math.sin(A)]; return Math.round(uz(Bp, Cp) * 1e9) / 1e9; }
  if (s.kurgu === 3) { const x = [5, 3, 7, 3, 7, 5][s.i - 1] * s.k, y = [8, 8, 15, 5, 8, 16][s.i - 1] * s.k, z = [7, 7, 13, 7, 13, 19][s.i - 1] * s.k; for (let a = 1; a < 180; a++) if (Math.abs(ucuncu(x, y, a) - z) < 1e-9) return a; return NaN; }
  if (s.kurgu === 4) { const sA = [1 / 2, 3 / 5, 4 / 5][s.i - 1], A = Math.asin(sA), S2 = s.a * s.t * [1, 3, 2][s.i - 1]; for (let b = 1; b <= 400; b++) if (Math.abs(alan([0, 0], [s.a, 0], [b * Math.cos(A), b * Math.sin(A)]) - S2) < 1e-9) return b; return NaN; }
  const sB = [3 / 5, 4 / 5][s.j - 1], B = Math.asin(sB), BC = 25 * s.t, Bp = [0, 0], AB = BC * Math.cos(B), A = [AB * Math.cos(B), AB * Math.sin(B)]; return Math.round(A[1] * 1e9) / 1e9;
};
S["mat-10-trig-model-zor"] = (s) => {
  if (s.kurgu === 1) { const [p, q, c] = uclu[s.i - 1], a = Math.atan(p / q), L = s.k * c; return Math.round(L * Math.sin(a) * 1e9) / 1e9; }
  if (s.kurgu === 2) { const a = s.k * [3, 7, 5, 11][s.i - 1], b = s.k * [5, 8, 16, 24][s.i - 1], G = [a + b * Math.cos(dr(60)), b * Math.sin(dr(60))]; return Math.round(uz([0, 0], G) * 1e9) / 1e9; }
  if (s.kurgu === 3) { const R = s.t * [5, 5, 13][s.j - 1], sA = [3 / 5, 4 / 5, 5 / 13][s.j - 1], th = 2 * Math.asin(sA); return Math.round(uz([R, 0], [R * Math.cos(th), R * Math.sin(th)]) * 1e9) / 1e9; }
  if (s.kurgu === 4) { const a = s.k * [5, 3, 7, 8, 5][s.i - 1], b = s.k * [8, 8, 15, 15, 21][s.i - 1], A = [0, 0], B = [b, 0], D = [a * Math.cos(dr(60)), a * Math.sin(dr(60))], C = [b + D[0], D[1]]; return Math.round(Math.min(uz(D, B), uz(A, C)) * 1e9) / 1e9; }
  return Math.round(alan([0, 0], [s.a, 0], [s.b * Math.cos(dr(150)), s.b * Math.sin(dr(150))]) * 1e9) / 1e9;
};
S["mat-10-trig-oran-zor"] = (s) => {
  if (s.kurgu === 1 || s.kurgu === 2) { const [p, q, c] = uclu[s.i - 1], A = [q, 0], B = [0, p], C = [0, 0], aA = Math.atan2(p, q), sa = uz(B, C) / uz(A, B), ca = uz(A, C) / uz(A, B); if (s.kurgu === 1) return Math.round(c * (Math.sin(aA) + Math.cos(aA)) * 1e9) / 1e9; return Math.round(s.k * c * (ca - sa) * 1e9) / 1e9; }
  if (s.kurgu === 3) { const c = [3 / 5, 4 / 5, 5 / 13][s.j - 1], L = s.t * [5, 5, 13][s.j - 1], B = [0, 0], A = [L * c, L * Math.sqrt(1 - c * c)], C = [2 * A[0], 0]; return Math.round(uz(B, C) * 1e9) / 1e9; }
  if (s.kurgu === 4) { const g1 = s.a * s.a, g2 = s.b * s.b; for (let h = 1; h <= 100; h++) { const a1 = Math.atan(h / g1), a2 = Math.atan(h / g2); if (Math.abs(a1 + a2 - Math.PI / 2) < 1e-9) return h; } return NaN; }
  const [p, q, c] = uclu[s.i - 1], x = Math.atan2(p, q); return Math.round(c * c * Math.sin(x) * Math.cos(x) * 1e9) / 1e9;
};
S["mat-10-bolen-kesisim-zor"] = (s) => {
  if (s.kurgu === 1) { // P = B + (B − A) t doğrusunda |PA| = 2|PB| olan B'nin ötesindeki nokta taranır
    for (let t = 0.01; t <= 3; t += 0.01) { const P = [s.b1 + (s.b1 - s.a1) * t, s.b2 + (s.b2 - s.a2) * t]; if (Math.abs(uz(P, [s.a1, s.a2]) - 2 * uz(P, [s.b1, s.b2])) < 1e-6) return Math.round((P[0] + P[1]) * 1e6) / 1e6; } return NaN; }
  if (s.kurgu === 2) { for (let x = -30; x <= 30; x++) for (let y = -30; y <= 30; y++) if (x - s.a1 === s.c1 - s.b1 && y - s.a2 === s.c2 - s.b2) return x + y; return NaN; }
  if (s.kurgu === 3) { const c1 = s.v - s.m * s.u, c2 = s.v + s.n * s.u; for (let x = -50; x <= 50; x++) if (s.m * x + c1 === -s.n * x + c2) return x + (s.m * x + c1); return NaN; }
  if (s.kurgu === 4) { const Y = 1 + s.s * s.t; for (let k = -50; k <= 50; k++) if (k !== 2 && Math.abs((Y - 1) / (k - 2) - s.s) < 1e-12) return k; return NaN; }
  const C0 = [[3, 4], [6, 8], [5, 12], [8, 6], [4, 3]][s.i - 1], B = [3 * s.g1 - s.a1 - C0[0], 3 * s.g2 - s.a2 - C0[1]]; for (let x = -50; x <= 50; x++) for (let y = -50; y <= 50; y++) if (s.a1 + B[0] + x === 3 * s.g1 && s.a2 + B[1] + y === 3 * s.g2) return Math.round(uz([0, 0], [x, y]) * 1e9) / 1e9; return NaN;
};
S["mat-10-analitik-model-zor"] = (s) => {
  if (s.kurgu === 1) { const d1 = [3, 4, 5, 12][s.i - 1], e1 = [4, 3, 12, 5][s.i - 1], A = [s.c - d1, e1], B = [s.c + e1, d1]; for (let x = -50; x <= 50; x++) if (Math.abs(uz([x, 0], A) - uz([x, 0], B)) < 1e-9) return x; return NaN; }
  if (s.kurgu === 2) { const A = [s.a1, s.a2], B = [s.a1 + 3 * s.d1, s.a2 + 3 * s.d2]; for (let t = 0; t <= 1; t += 1 / 300) { const D = [A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t]; if (Math.abs(2 * uz(A, D) - uz(D, B)) < 1e-6) return Math.round((D[0] + D[1]) * 1e6) / 1e6; } return NaN; }
  if (s.kurgu === 3) { const P = [[0, s.c], [s.w, s.m * s.w + s.c], [s.w, s.m * s.w + s.c + s.h], [0, s.c + s.h]]; let a = 0; for (let i = 0; i < 4; i++) { const [x1, y1] = P[i], [x2, y2] = P[(i + 1) % 4]; a += x1 * y2 - x2 * y1; } return Math.abs(a) / 2; }
  if (s.kurgu === 4) { const A = [s.x0 + s.t1, s.s * s.t1], B = [s.x0 + s.t2, s.s * s.t2]; for (let x = -50; x <= 50; x++) if (Math.abs((A[1] - 0) * (B[0] - x) - (B[1] - 0) * (A[0] - x)) < 1e-9) return x; return NaN; }
  const p = [3, 5, 8, 6][s.i - 1] * s.k, q = [4, 12, 6, 8][s.i - 1] * s.k, A = [s.a1, s.a2], B = [s.a1 + p, s.a2], C = [s.a1, s.a2 + q]; return Math.round((uz(A, B) + uz(B, C) + uz(C, A)) * 1e9) / 1e9;
};
S["mat-10-trig-aci-kolay"] = (s) => {
  if (s.kurgu === 1) { const h = 2 * s.k, B = [h * Math.cos(dr(30)), h * Math.sin(dr(30))]; return Math.round(B[1] * 1e9) / 1e9; }
  if (s.kurgu === 2) return Math.round(s.d * Math.tan(dr(45)) * 1e9) / 1e9;
  if (s.kurgu === 3) { const [p, q, c] = uclu[s.i - 1], B = [0, s.k * p], A = [s.k * q, 0]; return Math.round((c * uz(B, [0, 0])) / uz(A, B) * 1e9) / 1e9; }
  if (s.kurgu === 4) { const A = dr(30), B = dr(90), C = Math.PI - A - B, Ap = [0, 0], Cp = [s.b, 0], t = (s.b * Math.sin(C)) / Math.sin(A + C), Bp = [t * Math.cos(A), t * Math.sin(A)]; return Math.round(uz(Bp, Cp) * 1e9) / 1e9; }
  const [p, q, c] = uclu[s.i - 1], a = Math.acos(q / c); return Math.round(s.k * c * Math.sin(a) * 1e9) / 1e9;
};
module.exports = S;
