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
module.exports = S;
