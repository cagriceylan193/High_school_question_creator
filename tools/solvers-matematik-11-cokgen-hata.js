// Matematik · questions/matematik-11-cokgen-hata.js için bağımsız çözümler: köşegenler köşe çiftleri sayılarak,
// bilinmeyen açı ve sayılar taranarak, alanlar koordinatla (bağcık yöntemi) bulunur.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
const ara = (kosul, bas, son, adim = 1) => { for (let x = bas; x <= son + 1e-9; x += adim) if (kosul(x)) return x; return NaN; };
const kosegen = (n) => { let c = 0; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (j - i !== 1 && !(i === 0 && j === n - 1)) c++; return c; };
const ic = (n) => { let t = 0; for (let i = 2; i < n; i++) t += 180; return t; };
const alan = (P) => Math.abs(P.reduce((t, [x, y], i) => { const [u, v] = P[(i + 1) % P.length]; return t + x * v - u * y; }, 0)) / 2;
const altigen = (r) => [0, 1, 2, 3, 4, 5].map((i) => [r * Math.cos((i * Math.PI) / 3), r * Math.sin((i * Math.PI) / 3)]);
const uzaklik = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
const topla = (l) => l.reduce((t, x) => t + x, 0);

S["mat-11-cokgen-hata-kolay"] = (s) => {
  if (s.kurgu === 1) { const P = altigen(1), k = (2 * s.s) / uzaklik(P[0], P[3]), Q = P.map(([x, y]) => [x * k, y * k]); return yuv(topla(Q.map((p, i) => uzaklik(p, Q[(i + 1) % 6]))), 4); }
  if (s.kurgu === 2) { const dis = ara((d) => 720 - (360 - d) === s.W, 1, 179); return 180 - dis; }
  if (s.kurgu === 3) return ara((e) => s.a + s.b + s.c + (360 - s.t) + e === ic(5), 1, 359);
  if (s.kurgu === 4) { const A = ara((x) => x + s.B + s.C + s.D === ic(4), 1, 359); return Math.abs(topla([A, A, A, A]) - 360); }
  if (s.kurgu === 5) { const diger = ara((t) => t + s.p + s.W === ic(5), 0, 540); return ara((e) => s.p + s.q + diger + e === ic(5), 1, 359); }
};
S["mat-11-cokgen-hata-orta"] = (s) => {
  if (s.kurgu === 1) { const r = ara((r) => s.p * s.a + r * s.W === 180 * (s.p + r - 1), 1, 100); return yuv(ara((x) => Math.abs(s.p * s.a + r * x - ic(s.p + r)) < 1e-7, 0, 180, 0.5)); }
  if (s.kurgu === 2) { const yazilan = [s.a, s.b, 180 - s.c, s.d, s.e]; const bul = []; yazilan.forEach((m, i) => { if (topla(yazilan) - m + (180 - m) === ic(5)) bul.push(180 - m); }); return bul.length === 1 ? bul[0] : NaN; }
  if (s.kurgu === 3) { const P = altigen(1), ACE = alan([P[0], P[2], P[4]]), k = (s.W * Math.sqrt(3)) / 3 / ACE; return yuv((alan([P[0], P[1], P[2]]) * k) / Math.sqrt(3), 4); }
  if (s.kurgu === 4) { const n = ara((n) => ic(n) + 360 * s.I === s.W, 3, 100); return kosegen(n); }
  if (s.kurgu === 5) { const k = ara((k) => kosegen(k) === s.W, 4, 100); return kosegen(ara((n) => { let u = 0; for (let i = 1; i < n - 1; i++) u++; return u === k; }, 3, 200)); }
};
S["mat-11-cokgen-hata-zor"] = (s) => {
  if (s.kurgu === 1) { const q = ara((q) => Math.abs(s.p * s.a + q * (180 - s.b) - 360) < 1e-9, 1, 100); return s.p + q; }
  if (s.kurgu === 2) { const n = new Set(); for (let k = 3; k <= 40; k++) for (let x = 1; x < 180; x++) { const b = x % 10, a = Math.floor(x / 10) % 10, z = x - 10 * a - b + 10 * b + a; if (z !== x && ic(k) - x + z === s.W) n.add(k); } return n.size === 1 ? kosegen([...n][0]) : NaN; }
  if (s.kurgu === 3) { return yuv(ara((x) => { const r = (ic(2 * s.k) - s.k * x) / s.k; return Math.abs(s.k * x + s.k * (360 - r) - s.W) < 1e-6; }, 1, 179, 0.5)); }
  if (s.kurgu === 4) { const k = ara((k) => kosegen(k) === s.W, 5, 100), q = k - s.p; return kosegen(s.p + q - 2); }
  if (s.kurgu === 5) { let x = 0, y = 0; const P = [[0, 0]]; [s.a, s.b, s.a, s.b, s.a].forEach((L, i) => { x += L * Math.cos((i * Math.PI) / 3); y += L * Math.sin((i * Math.PI) / 3); P.push([x, y]); }); return yuv(((alan(P) - alan(altigen(s.a))) * 4) / Math.sqrt(3), 4); }
};
S["yazili-mat-11-cokgen-hata"] = { parts: (() => {
  const nKos = (s) => ara((n) => 2 * kosegen(n) === s.W, 4, 100);
  const oda = (s) => [[0, 0], [s.a, 0], [s.a, s.b - s.d], [s.a - s.c, s.b - s.d], [s.a - s.c, s.b], [0, s.b]];
  const parca = (s) => ara((k) => Math.abs((ic(k) / k) / 2 - s.b) < 1e-9, 3, 100);
  const alti = (s) => { const x = ara((x) => 2 * x * x === s.W, 1, 100), P = altigen(x); return { x, P }; };
  const ok = (s) => { const h = ara((h) => alan([[0, 0], [s.b / 2, s.H], [s.b, 0]]) + alan([[0, 0], [s.b / 2, h], [s.b, 0]]) === s.W, 0, 50); return { h, gercek: alan([[0, 0], [s.b / 2, s.H], [s.b, 0], [s.b / 2, h]]) }; };
  const F = [
    [(s) => nKos(s), (s) => kosegen(nKos(s)), (s) => { const n = nKos(s); let c = 0; for (let i = 1; i < n; i++) for (let j = i + 2; j < n; j++) c++; return c; }],
    [(s) => alan(oda(s)), (s) => oda(s).reduce((t, p, i, l) => t + uzaklik(p, l[(i + 1) % l.length]), 0), (s) => alan([[0, s.b - s.d], oda(s)[3], oda(s)[4], oda(s)[5]])],
    [(s) => ic(s.n) / s.n / 2, (s) => parca(s), (s) => Math.abs(ic(s.n) / s.n / 2 - s.b)],
    [(s) => alti(s).x, (s) => uzaklik(alti(s).P[0], alti(s).P[2]) ** 2, (s) => { const { P } = alti(s); return alan([P[0], P[2], P[3], P[5]]) / Math.sqrt(3); }],
    [(s) => ok(s).h, (s) => ok(s).gercek, (s) => s.W - ok(s).gercek],
  ];
  return [0, 1, 2].map((i) => (s) => yuv(F[s.kurgu - 1][i](s), 4));
})() };
module.exports = S;
