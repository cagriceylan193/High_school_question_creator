// Matematik · questions/matematik-12-polinom-tablo.js için bağımsız çözümler: polinom tablodaki değerlerden yeniden
// kurulur (doğrusal denklem sistemi ya da deneme), işaret değişimleri tablo değerleri sayılarak, sonraki değerler farklar
// tablosu uzatılarak bulunur.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
const sira = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
// Gauss yok etmesiyle katsayılar (küçükten büyüğe); noktalar [[x, y]]
const uydur = (pts) => { const n = pts.length, A = pts.map(([x, y]) => [...Array(n).keys()].map((k) => x ** k).concat([y]));
  for (let c = 0; c < n; c++) { let p = c; for (let r = c + 1; r < n; r++) if (Math.abs(A[r][c]) > Math.abs(A[p][c])) p = r; [A[c], A[p]] = [A[p], A[c]];
    for (let r = 0; r < n; r++) if (r !== c) { const k = A[r][c] / A[c][c]; for (let j = c; j <= n; j++) A[r][j] -= k * A[c][j]; } }
  return A.map((r, i) => r[n] / r[i]); };
const deger = (k, x) => k.reduce((t, c, i) => t + c * x ** i, 0);
// değer listesinde en az kök: sıfırlar + sıfır olmayan ardışık değerler arasındaki işaret değişimleri
const enAz = (l) => { let n = l.filter((y) => y === 0).length; for (let i = 1; i < l.length; i++) if (l[i] !== 0 && l[i - 1] !== 0 && Math.sign(l[i]) !== Math.sign(l[i - 1])) n++; return n; };
const kup = (a, r1, r2, r3) => (x) => a * (x - r1) * (x - r2) * (x - r3);
const yarim = (k1, k2, k3) => (x) => (2 * x - 2 * k1 - 1) * (2 * x - 2 * k2 - 1) * (2 * x - 2 * k3 - 1);
// sıfırları bilinen kübikte bilinmeyen kök ve baş katsayı: iki değerden
const ucuncu = (r1, r2, [x1, y1], [x2, y2]) => { for (let t = -40; t <= 40; t++) { const k1 = (x1 - r1) * (x1 - r2) * (x1 - t); if (!k1) continue; const a = y1 / k1; if (Math.abs(a * (x2 - r1) * (x2 - r2) * (x2 - t) - y2) < 1e-9) return { a, t }; } return null; };

S["mat-12-polinom-tablo-kolay"] = (s) => {
  if (s.kurgu === 1) { const xs = sira(s.r1 - 1, s.r3 + 1), P = kup(s.a, s.r1, s.r2, s.r3), z = xs.filter((x) => P(x) === 0); return yuv(s.a * z.reduce((p, r) => p * (s.t - r), 1)); }
  if (s.kurgu === 2) { const l = sira(0, 6).map(yarim(s.k1, s.k2, s.k3)); return enAz(l); }
  if (s.kurgu === 3) { const c = s.p0, b = s.p1 - 1 - c; return 9 + 3 * b + c; }
  if (s.kurgu === 4) { const k = uydur(sira(1, 5).slice(0, 2).map((x) => [x, s.m * x + s.n])); return yuv((s.t - s.a) * deger(k, s.t)); }
  return s.p2 * s.q2 - (s.p0 + s.q0);
};
S["mat-12-polinom-tablo-orta"] = (s) => {
  if (s.kurgu === 1) { const P = kup(1, s.r1, s.r2, s.r3), z = sira(0, 4).filter((x) => P(x) === 0); const w = sira(0, 3).find((x) => P(x) !== 0); return ucuncu(z[0], z[1], [4, P(4)], [w, P(w)]).t; }
  if (s.kurgu === 2) { const P = (x) => (2 * x - 2 * s.k1 - 1) * (x - s.z) * (2 * x - 2 * s.k2 - 1); return enAz(sira(0, 6).map(P)); }
  if (s.kurgu === 3) { const k = uydur([[0, s.P0], [1, s.P1], [2, s.P2]]); return yuv(deger(k, 5)); }
  if (s.kurgu === 4) { const d = s.P0; return yuv(s.P1 - 1 - d); }
  const l = sira(1, 5).map((x) => s.a * x * x + s.b * x + s.c), d1 = l.slice(1).map((y, i) => y - l[i]), d2 = d1.slice(1).map((y, i) => y - d1[i]); return yuv(d2[0] / 2);
};
S["mat-12-polinom-tablo-zor"] = (s) => {
  if (s.kurgu === 1) { const r = ucuncu(s.r1, s.r2, [s.m, s.Pm], [s.t, s.Pt]); return yuv(r.a * (s.s - s.r1) * (s.s - s.r2) * (s.s - r.t)); }
  if (s.kurgu === 2) { const P = (x) => (x - s.p) * (x - s.q) * (x - s.s) + s.m * x + s.n, m = (P(s.q) - P(s.p)) / (s.q - s.p); return yuv(P(s.p) - m * s.p); }
  if (s.kurgu === 3) { const l = sira(0, 6).map((x) => yarim(s.k1, s.k2, s.k3)(x)); return enAz(l); }
  if (s.kurgu === 4) { const P = uydur([0, 1, 2].map((x) => [x, s.a * x * x + s.b * x + s.c])), Q = uydur([[0, s.n], [1, s.m + s.n]]); return yuv(deger(P, s.t) * deger(Q, s.t)); }
  let l = sira(0, 4).map((x) => s.a * x ** 3 + s.b * x * x + s.c * x + s.d); const kat = [l]; while (kat[kat.length - 1].length > 1) { const q = kat[kat.length - 1]; kat.push(q.slice(1).map((y, i) => y - q[i])); }
  for (let i = kat.length - 1; i >= 0; i--) { const q = kat[i]; q.push(i === kat.length - 1 ? q[q.length - 1] : q[q.length - 1] + kat[i + 1][kat[i + 1].length - 1]); } return kat[0][kat[0].length - 1];
};
S["yazili-mat-12-polinom-tablo"] = { parts: {
  0: (s) => {
    if (s.kurgu === 1) return s.c;
    if (s.kurgu === 2) { const P = kup(1, s.r1, s.r2, s.r3), z = sira(0, 4).filter((x) => P(x) === 0); const w = sira(0, 3).find((x) => P(x) !== 0); return ucuncu(z[0], z[1], [4, P(4)], [w, P(w)]).t; }
    if (s.kurgu === 3) return enAz(sira(0, 6).map(yarim(s.k1, s.k2, s.k3)));
    if (s.kurgu === 4) { const P = (x) => s.a * x * x + s.b * x + s.c; return P(3) - P(2); }
    return yuv(deger(uydur([0, 1, 2].map((x) => [x, s.a * x * x + s.b * x + s.c])), 3));
  },
  1: (s) => {
    if (s.kurgu === 1) return yuv(uydur([0, 1, 2].map((x) => [x, s.a * x * x + s.b * x + s.c]))[2]);
    if (s.kurgu === 2) return kup(1, s.r1, s.r2, s.r3)(s.r3 + 1);
    if (s.kurgu === 3) { const l = sira(0, 6).map(yarim(s.k1, s.k2, s.k3)); for (let i = 1; i < l.length; i++) if (Math.sign(l[i]) !== Math.sign(l[i - 1])) return i - 1; return NaN; }
    if (s.kurgu === 4) { const l = sira(1, 4).map((x) => s.a * x * x + s.b * x + s.c), d1 = l.slice(1).map((y, i) => y - l[i]); return d1[1] - d1[0]; }
    return yuv(deger(uydur([[0, s.n], [1, s.m + s.n]]), 3));
  },
  2: (s) => {
    if (s.kurgu === 1) return yuv(deger(uydur([0, 1, 2].map((x) => [x, s.a * x * x + s.b * x + s.c])), 4));
    if (s.kurgu === 2) { let n = 0; for (let x = s.r2 + 1; x < 100; x++) if (kup(1, s.r1, s.r2, s.r3)(x) < 0) n++; return n; }
    if (s.kurgu === 3) { const l = sira(0, 6).map(yarim(s.k1, s.k2, s.k3)); let son = NaN; for (let i = 1; i < l.length; i++) if (Math.sign(l[i]) !== Math.sign(l[i - 1])) son = i; return son; }
    if (s.kurgu === 4) { const l = sira(1, 4).map((x) => s.a * x * x + s.b * x + s.c), d1 = l.slice(1).map((y, i) => y - l[i]), d2 = d1[1] - d1[0]; return l[3] + d1[2] + d2; }
    return yuv(deger(uydur([0, 1, 2].map((x) => [x, s.a * x * x + s.b * x + s.c])), 3) * deger(uydur([[0, s.n], [1, s.m + s.n]]), 3));
  },
} };
module.exports = S;
