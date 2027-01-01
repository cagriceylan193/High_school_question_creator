// Matematik · questions/matematik-11-dortgen-hata.js için bağımsız çözümler: şekil verilen ölçülerden koordinatla
// kurulur (bilinmeyen uzunluk ikiye bölmeyle bulunur), istenen büyüklük kurulan şekilde ölçülür.
"use strict";
const S = {};
const R = Math.PI / 180;
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
const uz = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
const alan = (P) => Math.abs(P.reduce((t, [x, y], i) => { const [u, v] = P[(i + 1) % P.length]; return t + x * v - u * y; }, 0)) / 2;
const cevre = (P) => P.reduce((t, p, i) => t + uz(p, P[(i + 1) % P.length]), 0);
// [lo, hi] aralığında artan ya da azalan g için g(x) = 0
const ikiye = (g, lo, hi) => { const i = Math.sign(g(lo)); for (let k = 0; k < 200; k++) { const m = (lo + hi) / 2; if (Math.sign(g(m)) === i) lo = m; else hi = m; } return (lo + hi) / 2; };
const kes = (p, q, r, s) => { const d = [q[0] - p[0], q[1] - p[1]], e = [s[0] - r[0], s[1] - r[1]], t = ((r[0] - p[0]) * e[1] - (r[1] - p[1]) * e[0]) / (d[0] * e[1] - d[1] * e[0]); return [p[0] + t * d[0], p[1] + t * d[1]]; };
const yon = (a) => [Math.cos(a * R), Math.sin(a * R)];
const art = (p, v, L = 1) => [p[0] + L * v[0], p[1] + L * v[1]];
// birim kare sayımı yerine: sayılarak köşegen adedi
const kosegen = (n) => { let c = 0; for (let i = 0; i < n; i++) for (let j = i + 2; j < n; j++) if (!(i === 0 && j === n - 1)) c++; return c; };
// paralelkenar: taban a, öbür kenar b, AB'ye yükseklik h
const pk = (a, b, h) => { const x = Math.sqrt(b * b - h * h); return [[0, 0], [a, 0], [a + x, h], [x, h]]; };

S["mat-11-dortgen-hata-kolay"] = (s) => {
  if (s.kurgu === 1) return yuv(s.a * s.b - alan(pk(s.a, s.b, s.h)), 4);
  if (s.kurgu === 2) {
    // D iç açısı dış açıdan bulunur; dış açılar toplamı 360° olacak biçimde E köşesindeki dönüş ölçülür
    const ic = [s.a, s.b, s.c, 180 - s.e], donus = ic.reduce((t, a) => t + (180 - a), 0);
    return yuv(180 - (360 - donus), 4);
  }
  if (s.kurgu === 3) { const B = [Math.sin((s.A - s.t) * R), 0], D = art([0, 0], yon(s.A), Math.sin(s.t * R)), C = [B[0] + D[0], D[1]]; const ca = Math.atan2(-C[1], -C[0]), cb = Math.atan2(B[1] - C[1], B[0] - C[0]); return yuv(Math.abs(ca - cb) / R, 4); }
  if (s.kurgu === 4) { const h = s.p / 2, A = [0, 0], B = [Math.sqrt(s.p * s.p - h * h), -h], D = [B[0], h], C = [B[0] + Math.sqrt(s.q * s.q - h * h), 0]; return yuv(cevre([A, B, C, D]) - 4 * uz(A, B), 4); }
  if (s.kurgu === 5) { const a = ikiye((x) => (x - s.c) / 2 - s.d, s.c, 500), E = [0, 0], A = [0, -1], D = [2, 1], B = [a, -1], C = [2 + s.c, 1]; const m = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]; void E; return yuv(uz(m(A, D), m(B, C)), 4); }
};
S["mat-11-dortgen-hata-orta"] = (s) => {
  if (s.kurgu === 1) { const x = (s.a - s.c) / 2, l = ikiye((t) => ((s.a + s.c) / 2) * t - s.W, 0, 1e5), h = ikiye((t) => Math.hypot(x, t) - l, 0, l); return yuv(alan([[0, 0], [s.a, 0], [x + s.c, h], [x, h]]), 4); }
  if (s.kurgu === 2) { for (let n = 3; n < 60; n++) if (n * 180 === s.S) return kosegen(n); }
  if (s.kurgu === 3) { const a = 10, c = ikiye((t) => a / t - s.W / s.S, 0.01, a), h = 6, A = [0, 0], B = [a, 0], C = [1 + c, h], D = [1, h], O = kes(A, C, B, D); return yuv(alan([A, B, O]) * (s.S / alan([D, O, C])), 4); }
  if (s.kurgu === 4) { const g = s.W / s.a, co = Math.sqrt(1 - (g / s.a) ** 2), A = [0, 0], B = [s.a, 0], D = [-s.b * co, (s.b * g) / s.a], C = [s.a + D[0], D[1]]; return yuv(alan([A, B, C, D]), 4); }
  if (s.kurgu === 5) { const yari = s.s, AO = ikiye((t) => (2 * t * 2 * yari) / 2 - s.W, 0, 1e5), OC = ikiye((t) => Math.hypot(t, yari) - s.l, 0, s.l); return yuv(alan([[0, 0], [AO, -yari], [AO + OC, 0], [AO, yari]]), 4); }
};
S["mat-11-dortgen-hata-zor"] = (s) => {
  if (s.kurgu === 1) {
    const a = ikiye((x) => (x + s.c) / 2 - s.m, 0, 500), h = ikiye((t) => ((a + s.c) / 2) * t - 2 * s.T, 0, 1e4), A = [0, 0], B = [a, 0], C = [1 + s.c, h], D = [1, h], m = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
    return yuv(alan([A, B, m(B, C), m(A, D)]), 4);
  }
  if (s.kurgu === 2) { const x = s.p, y = ikiye((t) => Math.hypot(x, t) - s.r, 0, s.r); return yuv(s.r * s.r - alan([[-x, 0], [0, -y], [x, 0], [0, y]]), 4); }
  if (s.kurgu === 3) {
    const A = [0, 0], B = [10, 0], C = [13, 7], D = [3, 7], o = s.m / (s.m + s.n), E = [D[0] + 10 * o, 7];
    const kat = ikiye((k) => k * alan([A, D, C]) * o * o - s.W, 0, 1e6);
    return yuv(kat * alan([A, B, C, E]), 4);
  }
  if (s.kurgu === 4) {
    const d = Math.sqrt(2 * s.W), th = Math.asin(s.h / s.b) / R, a = s.b + d, A = [0, 0], B = [a, 0], D = art(A, yon(th), s.b), C = [a + D[0], D[1]];
    const L = (p, aci) => [p, art(p, yon(aci))];
    const la = L(A, th / 2), lb = L(B, 90 + th / 2), lc = L(C, 180 + th / 2), ld = L(D, -90 + th / 2);
    return yuv(alan([kes(...la, ...lb), kes(...lb, ...lc), kes(...lc, ...ld), kes(...ld, ...la)]), 4);
  }
  if (s.kurgu === 5) { const x = ikiye((t) => (s.b * s.b - t * t) - (s.d * s.d - (s.a - t) ** 2), 0, s.b), h = Math.sqrt(s.b * s.b - x * x); return yuv(s.a * s.d - alan([[0, 0], [s.a, 0], [s.a + x, h], [x, h]]), 4); }
};
S["yazili-mat-11-dortgen-hata"] = { parts: (() => {
  const olc = (s) => { const p = s.p + s.s - s.s, q = s.q; return { p, q, r: uz([0, 0], [p, q]) }; };
  const dort = (s) => { const A = 180 - (180 - s.A); return { A, D: 360 - A - s.B - s.C, yanlisD: 360 - (180 - s.A) - s.B - s.C }; };
  const plan = (s) => { const P = pk(s.b, s.h * 2, s.h).map(([x, y]) => [x * s.k, y * s.k]); return { taban: uz(P[0], P[1]), alan: alan(P), plan: alan(pk(s.b, s.h * 2, s.h)) }; };
  const nokta = (s) => { const A = [0, 0], B = [12, 0], C = [15, 8], D = [3, 8], E = [3 + 12 / s.n, 8], F = kes(A, E, B, D), W = (s.n * s.n - 1) * s.t, k = W / (alan([B, C, D]) - alan([A, D, E])); return { tum: k * alan([A, B, C, D]), dfe: k * alan([D, F, E]), bcef: k * alan([B, C, E, F]) }; };
  const oda = (s) => { let tum = 0, ortak = 0; for (let x = 0; x < s.a; x++) for (let y = 0; y < s.d; y++) { const p = y < s.b, q = x < s.c; if (p || q) tum++; if (p && q) ortak++; } return { tum, ortak, cev: cevre([[0, 0], [s.a, 0], [s.a, s.b], [s.c, s.b], [s.c, s.d], [0, s.d]]) }; };
  const F = [
    [(s) => olc(s).p, (s) => olc(s).p * olc(s).q, (s) => olc(s).r],
    [(s) => dort(s).A, (s) => dort(s).D, (s) => Math.abs(dort(s).yanlisD - dort(s).D)],
    [(s) => plan(s).taban, (s) => plan(s).alan, (s) => plan(s).alan / (plan(s).plan * s.k)],
    [(s) => nokta(s).tum, (s) => nokta(s).dfe, (s) => nokta(s).bcef],
    [(s) => oda(s).ortak, (s) => oda(s).tum, (s) => oda(s).cev],
  ];
  return [0, 1, 2].map((i) => (s) => yuv(F[s.kurgu - 1][i](s), 4));
})() };
module.exports = S;
