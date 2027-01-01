// Matematik · questions/matematik-11-dortgen-sinama.js için bağımsız çözümler: köşeler koordinatla kurulur, istenen
// uzunluk, alan ve açı ölçülür; bilinmeyen konumlar ikiye bölme ya da taramayla bulunur.
"use strict";
const S = {};
const uz = (P, Q) => Math.hypot(P[0] - Q[0], P[1] - Q[1]);
const alan = (ps) => Math.abs(ps.reduce((t, [x, y], i) => t + x * ps[(i + 1) % ps.length][1] - ps[(i + 1) % ps.length][0] * y, 0)) / 2;
const yuv = (x, k = 6) => Math.round(x * 10 ** k) / 10 ** k;
const orta = (P, Q) => [(P[0] + Q[0]) / 2, (P[1] + Q[1]) / 2];
const aci = (A, O, B) => { const u = [A[0] - O[0], A[1] - O[1]], v = [B[0] - O[0], B[1] - O[1]]; return (Math.acos((u[0] * v[0] + u[1] * v[1]) / Math.hypot(...u) / Math.hypot(...v)) * 180) / Math.PI; };
// f işaret değiştiren aralıkta kök
const kok = (f, a, b) => { const s = f(a) > 0; for (let i = 0; i < 100; i++) { const o = (a + b) / 2; if (f(o) > 0 === s) a = o; else b = o; } return (a + b) / 2; };
// merkezleri P, Q; yarıçapları r, s olan iki çemberin üst kesişimi (P–Q yatay kabul edilmeden)
const kes = (P, r, Q, s) => { const d = uz(P, Q), t = (r * r - s * s + d * d) / (2 * d), h = Math.sqrt(Math.max(r * r - t * t, 0)), e = [(Q[0] - P[0]) / d, (Q[1] - P[1]) / d]; return [P[0] + e[0] * t - e[1] * h, P[1] + e[1] * t + e[0] * h]; };

S["mat-11-dortgen-sinama-kolay"] = (s) => {
  const A = [0, 0];
  if (s.kurgu === 1) { // köşegen boyu, B açısı 90° yapılınca ölçülür
    const dik = [[s.a, 0], [s.a, s.b]]; return yuv(s.d - uz(A, dik[1])); }
  if (s.kurgu === 2) { let en = Infinity; for (let x = s.a; x <= 200; x++) for (let y = s.b; y <= 200; y++) { // yeni |AB| = |CD| = x, |BC| = |DA| = y
        if (x < s.c || y < s.d) continue; const t = x - s.a + (y - s.b) + (x - s.c) + (y - s.d); if (t < en) en = t; } return en; }
  if (s.kurgu === 3) { const M = [0, 0], N = [s.p, 0], w = 1.1, P = [s.p + s.q * Math.cos(w), s.q * Math.sin(w)], R = [P[0] - s.p, P[1]];
    // orta noktalardan köşeler: A serbest seçilir, B, C, D yansıtmayla
    const A0 = [-3, -5], yan = (X, Y) => [2 * Y[0] - X[0], 2 * Y[1] - X[1]], B = yan(A0, M), C = yan(B, N), D = yan(C, P); if (uz(orta(D, A0), R) > 1e-6) return NaN; return yuv(Math.abs(uz(A0, C) - uz(B, D))); }
  if (s.kurgu === 4) { const ayak = (k) => [s.p + k, s.h], sol = (k) => uz(A, ayak(k)), sag = (k) => uz([s.a, 0], [ayak(k)[0] + s.c, s.h]); return yuv(Math.abs(kok((k) => sol(k) - sag(k), -s.p, 2 * s.a))); }
  if (s.kurgu === 5) { // eşkenar dörtgen: |AB| = |BC| = 1, köşegen açısı koordinattan ölçülür
    const b = (s.B * Math.PI) / 180, B = [1, 0], C = [1 - Math.cos(b), Math.sin(b)]; return yuv(Math.abs(aci(B, A, C) - s.T)); }
};
S["mat-11-dortgen-sinama-orta"] = (s) => {
  if (s.kurgu === 1) { // AB ∥ DC olacak biçimde |DC| taranır
    const A = [0, 0], B = [s.a, 0]; return kok((c) => { const D = [1, 5], C = [1 + c, 5]; return uz(orta(A, D), orta(B, C)) - s.m; }, 0.001, 100).toFixed(6) * 1; }
  if (s.kurgu === 2) { const B = kes([-s.p, 0], s.s, [s.p, 0], s.s), D = [B[0], -B[1]]; return yuv(s.s ** 2 - alan([[-s.p, 0], D, [s.p, 0], B]), 4); }
  if (s.kurgu === 3) { let top = 0; for (let x = 1; x < 90; x++) { const A = 2 * x, B = x + s.q, D = 3 * x - s.s, C = 360 - A - B - D; if ([A, B, C, D].every((t) => t > 0 && t < 180) && (A + B === 180 || A + D === 180)) top += x; } return top; }
  if (s.kurgu === 4) { const h = kok((t) => alan([[0, 0], [s.a, 0], [s.a + Math.sqrt(s.b ** 2 - t * t), t], [Math.sqrt(s.b ** 2 - t * t), t]]) - s.S, 0, s.b); return yuv(Math.sqrt(s.b ** 2 - h * h), 5); }
  if (s.kurgu === 5) { const h = (2 * s.S1 / (s.p * s.m)), ao = kok((t) => (t * h) / 2 - s.S1, 0, s.L); const oc = s.L - ao; return yuv((oc * h) / 2 - s.S2, 4) === 0 ? yuv(Math.abs(oc - ao), 5) : NaN; }
};
S["mat-11-dortgen-sinama-zor"] = (s) => {
  if (s.kurgu === 1) { const A = [0, 0], B = [s.a, 0];
    // D'nin yatay yeri, köşegen farkı tutana kadar aranır; sonra köşegenleri eşitleyen kayma
    const fark = (x) => { const h2 = s.d1 ** 2 - (x + s.c) ** 2; return h2 - (s.d2 ** 2 - (s.a - x) ** 2); }; const x = kok(fark, -200, 200), h = Math.sqrt(s.d1 ** 2 - (x + s.c) ** 2);
    const t = kok((k) => uz(A, [x + k + s.c, h]) - uz(B, [x + k, h]), -200, 200); return yuv(Math.abs(t), 4); }
  if (s.kurgu === 2) { const O = [0, 0], hB = 2, A = [(-2 * s.P) / hB, 0], B = [0, -hB], C = [(2 * s.Q) / hB, 0];
    const Dy = (2 * s.R) / -A[0], D = [0, Dy]; const eski = alan([A, B, C, D]);
    const k = kok((t) => { const Y = [0, t]; return (C[0] - Y[0]) * (B[1] - A[1]) - (C[1] - Y[1]) * (B[0] - A[0]); }, 0, 1e4); return yuv(alan([A, B, C, [0, k]]) - eski, 4); }
  if (s.kurgu === 3) { const B = [s.a, 0], C = kes([0, 0], s.e, B, s.b), yuk = Math.abs(C[1]); return yuv(s.a * s.b - s.a * yuk, 3); }
  if (s.kurgu === 4) { // köşegenler dik: O başlangıç, A(-oa,0), B(0,-ob), C(oc,0), D(0,od)
    // |OA|, dört kenarı sağlayacak biçimde aralıktan seçilir
    const alt0 = Math.sqrt(Math.max(s.a ** 2 - s.b ** 2, 0)), ust = Math.min(s.a, Math.sqrt(s.a ** 2 - s.b ** 2 + s.c ** 2)), oa = (alt0 + ust) / 2;
    const ob = Math.sqrt(s.a ** 2 - oa * oa), oc = Math.sqrt(Math.max(s.b ** 2 - ob * ob, 0)), od = Math.sqrt(Math.max(s.c ** 2 - oc * oc, 0)); return yuv(Math.abs(s.d - uz([-oa, 0], [0, od])), 4); }
  if (s.kurgu === 5) { const r = Math.PI / 180; // B köşesi A açısı seçilip açıortaylar çizilerek bulunur
    const A = 2 * s.al, E = (b) => { const t = Math.tan((A / 2) * r), u = Math.tan((b / 2) * r), x = u / (t + u); return [x, x * t]; };
    const B = kok((b) => aci([0, 0], E(b), [1, 0]) - s.ph, 1, 179); return yuv(360 - A - B - s.D, 5); }
};
S["yazili-mat-11-dortgen-sinama"] = { parts: (() => {
  const ucurtma = (s) => { const B = [-s.h, 0], D = [s.h, 0], A = [0, Math.sqrt(s.s ** 2 - s.h ** 2)], C = [0, -Math.sqrt(s.t ** 2 - s.h ** 2)]; return { A, B, C, D }; };
  const karo = (s) => [[-s.x, 0], [0, -s.y0], [s.x, 0], [0, s.y0]];
  const ikiz = (s) => { const x = (s.a - s.c) / 2, h = Math.sqrt(s.l ** 2 - x * x); return [[0, 0], [s.a, 0], [x + s.c, h], [x, h]]; };
  const yamuk = (s) => [[0, 0], [s.a, 0], [s.c, s.h], [0, s.h]];
  const F = [
    [(s) => ucurtma(s).A[1], (s) => uz(ucurtma(s).A, ucurtma(s).C), (s) => { const K = ucurtma(s); return alan([K.A, K.B, K.C, K.D]); }],
    ["q", "r", "s"].map((ad) => (s) => Math.abs(kok((t) => uz([0, 0], [t, 0]) - uz([0, 0], [-s.p, 0]), 0, 1000) - s[ad])),
    [(s) => { const K = karo(s), L = K.map((P, i) => uz(P, K[(i + 1) % 4])); return Math.max(...L) - Math.min(...L) < 1e-9 ? L[0] : NaN; }, (s) => alan(karo(s)), (s) => { const K = karo(s); return alan(K) / uz(K[0], K[1]); }],
    [(s) => ikiz(s)[3][1], (s) => { const K = ikiz(s); return uz(K[0], K[2]); }, (s) => alan(ikiz(s))],
    [(s) => { const K = yamuk(s); return uz(K[1], K[2]); }, (s) => { const K = yamuk(s); return Math.abs(s.g - uz(K[1], K[2])); }, (s) => alan(yamuk(s))],
  ];
  return [0, 1, 2].map((i) => (s) => yuv(F[s.kurgu - 1][i](s), 2));
})() };
module.exports = S;
