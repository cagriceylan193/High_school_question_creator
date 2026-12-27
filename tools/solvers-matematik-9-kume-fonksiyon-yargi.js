// Matematik 9 · küme yargıları, tek adımlık küme ve iki adımlı doğrusal fonksiyon (questions/matematik-9-kume-fonksiyon-
// yargi.js) için bağımsız çözümler: kümeler eleman eleman kurulur, fonksiyonlar noktalardan yeniden bulunur.
"use strict";
const S = {};
const araligi = (lo, hi) => Array.from({ length: hi - lo + 1 }, (_, i) => lo + i);
const bol = (n, sayilar) => { let k = 0; return sayilar.map((c) => araligi(1, c).map(() => ++k)); };

S["mat-9-kume-yargi"] = { statements: (s) => {
  const k = s.kurgu || 1;
  if (k === 1) {
    const E = [[false, false], [true, false], [false, true], [true, true]];
    const esit = (f, g) => E.every(([a, b]) => f(a, b) === g(a, b));
    const b1 = s.s1 ? (a, b) => !a && !b : (a, b) => !a || !b, b2 = s.s2 ? (a, b) => !a || !b : (a, b) => !a && !b;
    const kume = [(a, b) => a && !b, (a, b) => b && !a, (a, b) => a && b, (a, b) => !(a || b)];
    const adSirasi = [0, 1, 2, 3], yazilan = s.s3 ? adSirasi[s.r] : (s.r + 1) % 4;
    return [esit((a, b) => !(a || b), b1), esit((a, b) => !(a && b), b2), esit(kume[s.r], kume[yazilan])];
  }
  if (k === 2) {
    const [onlyA, ortak, onlyB, dis] = bol(4, [s.a, s.b, s.c, s.d]), A = [...onlyA, ...ortak], B = [...ortak, ...onlyB], E = [...A, ...onlyB, ...dis];
    return [new Set([...A, ...B]).size === s.U, E.filter((x) => !A.includes(x)).length === s.V, B.filter((x) => !A.includes(x)).length === s.W];
  }
  if (k === 3) {
    const yar = araligi(s.a * 2, s.d * 2).map((x) => x / 2), A = (x) => x >= s.a && x < s.b, B = (x) => x > s.c && x <= s.d;
    const esit = (f, g) => yar.every((x) => f(x) === g(x));
    const I = s.s1 ? (x) => x > s.c && x < s.b : (x) => x >= s.c && x <= s.b, F = s.s2 ? (x) => x >= s.a && x <= s.c : (x) => x >= s.a && x < s.c;
    return [esit((x) => A(x) && B(x), I), esit((x) => A(x) && !B(x), F), yar.filter((x) => Number.isInteger(x) && (A(x) || B(x))).length === s.N];
  }
  if (k === 4) {
    const [Ak, Cm, ABn, Bo] = bol(4, [s.k, s.m, s.n, s.o]), A = [...Ak, ...Cm, ...ABn], B = [...ABn, ...Bo], C = Cm;
    const alt = (X, Y) => X.every((x) => Y.includes(x)), kes = (X, Y) => X.filter((x) => Y.includes(x));
    let altSayisi = 0; for (let m = 0; m < 1 << A.length; m++) altSayisi++;
    return [s.s1 ? alt(C, A) : alt(B, A), altSayisi === s.V, (s.s3 ? kes(B, C) : kes(A, B)).length === 0];
  }
  const E = araligi(1, s.N), A = E.filter((x) => x % s.m === 0), B = E.filter((x) => x % s.k === 0);
  return [A.filter((x) => B.includes(x)).length === s.V, E.filter((x) => !A.includes(x) && !B.includes(x)).length === s.Y, A.filter((x) => !B.includes(x)).length === s.Z];
} };

S["mat-9-kume-kolay"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const [x, y, z] = bol(3, [s.a, s.b, s.c]); return new Set([...x, ...y, ...y, ...z]).size; }
  if (k === 2) return araligi(1, s.N).filter((i) => i > s.a + s.b + s.c).length;
  if (k === 3) { const A = araligi(s.c, s.c + s.m - 1), B = araligi(s.c + s.m - s.t, s.c + s.m - s.t + s.n - 1); return A.filter((x) => !B.includes(x)).length; }
  if (k === 4) { let n = 0; for (let m = 1; m < 1 << s.n; m++) n++; return n; }
  return araligi(-50, 50).filter((x) => x >= s.a && x < s.b).length;
};

S["mat-9-fonksiyon-zor"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) {
    const A = [1, s.c - s.m], B = [3, s.c - 3 * s.m], e = (B[1] - A[1]) / (B[0] - A[0]), f = (x) => A[1] + e * (x - 1);
    const d = araligi(0, 1000).map((i) => f(s.p + ((s.q - s.p) * i) / 1000));
    return Math.max(...d) + Math.min(...d);
  }
  if (k === 2) {
    for (let b = 1; b <= 200; b++) if (Math.abs((b * (b / s.m)) / 2 - s.S) < 1e-9) return b - s.m * s.k;
    return NaN;
  }
  if (k === 3) return araligi(-100, 200).find((x) => s.c * (s.a * x + s.b) - s.d === s.y);
  if (k === 4) {
    const P = [s.p, s.m * s.w], g = (x) => P[1] + s.m * (x - P[0]);
    return araligi(-200, 200).map((i) => i / 4).find((x) => Math.abs(g(x)) < 1e-9);
  }
  const e = (s.f3 - s.f1) / 2, f = (x) => s.f1 + e * (x - 1);
  return f(6) + araligi(0, 100).find((b) => f(b) === s.T);
};
module.exports = S;
