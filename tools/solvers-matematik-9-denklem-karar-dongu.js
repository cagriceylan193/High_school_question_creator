// Matematik · iki bilinmeyen, eşitsizlik, mantık ve algoritma (questions/matematik-9-denklem-karar-dongu.js) için
// bağımsız çözümler: bilinmeyenleri tarayarak, eşitsizliği sağlayan tam sayıları tek tek deneyerek, doğruluk
// durumlarını listeleyerek ve algoritmaları adım adım çalıştırarak.
"use strict";
const S = {};
const bitler = (n) => Array.from({ length: 1 << n }, (_, m) => Array.from({ length: n }, (_, i) => !!(m & (1 << i))));
const tara = (kosul, hi) => { for (let a = 1; a <= hi; a++) for (let b = 1; b <= hi; b++) if (kosul(a, b)) return [a, b]; return [NaN, NaN]; };

S["mat-9-iki-denklem-sekil"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) return tara((k, t) => s.a1 * k + s.b1 * t === s.W1 && s.a2 * k + s.b2 * t === s.W2, 1000)[0];
  if (kk === 2) { for (let h = 1; h <= 200; h++) for (let f = -100; f <= 100; f++) if (h + f === s.P && h - f === s.Q) return h; return NaN; }
  if (kk === 3) { const [m, n] = tara((m, n) => s.a1 * m + s.b1 * n === s.T1 && s.a2 * m + s.b2 * n === s.T2, 100); return s.c * m + n; }
  if (kk === 4) { const [a, b] = tara((a, b) => s.m * a === s.n * b && a + b === s.H, 400); return a * b; }
  for (let N = 1; N <= 2000; N++) for (let g = 1; g <= 100; g++) if (s.p * g + s.r === N && s.q * g - s.s === N) return N;
  return NaN;
};
S["mat-9-esitsizlik-karar"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) { let n = 1; while (!(s.U + s.g * n < s.t * n)) n++; return n; }
  if (kk === 2) { let n = 0; while (s.K + s.m * (n + 1) <= s.C) n++; return n; }
  if (kk === 3) { let n = 0; while (!(s.p * n > s.F + s.c * n)) n++; return n; }
  if (kk === 4) { let en = NaN; for (let n = 0; n <= s.N; n++) if (s.p2 * n + s.p1 * (s.N - n) <= s.B) en = n; return en; }
  for (let d = 0; d <= s.N; d++) if (s.a * d - s.b * (s.N - d) >= s.P) return d;
  return NaN;
};
const DEVRE = [
  (A, B, C, D, E) => (A && B) || (C && D) || E,
  (A, B, C, D, E) => (A || B) && (C || D) && E,
  (A, B, C, D, E) => A && ((B && C) || D || E),
  (A, B, C, D, E) => (A || (B && C)) && (D || E),
];
const BAG = [(a, b) => a && b, (a, b) => a || b, (a, b) => !a || b];
S["mat-9-mantik-kosul"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) return bitler(5).filter((d) => d[s.k - 1] === (s.z === 1) && DEVRE[s.t - 1](...d)).length;
  if (kk === 2) {
    const kural = [(k, p, c) => k && (p || c), (k, p, c) => (k && p) || c, (k, p, c) => k || (p && c)][s.i - 1];
    return ["111", "110", "101", "100", "011", "010", "001"].reduce((t, r, i) => t + (kural(...[...r].map((c) => c === "1")) ? s["n" + (i + 1)] : 0), 0);
  }
  if (kk === 3) return bitler(4).filter(([p, q, r, t]) => {
    const sol = BAG[s.i1 - 1](p, q) !== (s.g1 === 1), sag = BAG[s.i3 - 1](r, t) !== (s.g2 === 1);
    return BAG[s.i2 - 1](sol, sag);
  }).length;
  if (kk === 4) {
    // her kart için gizli yüz iki türlü olabilir: kuralı bozabilen kartlar çevrilmelidir
    const kartlar = [];
    for (let i = 0; i < s.ce; i++) kartlar.push({ cift: true });
    for (let i = 0; i < s.co; i++) kartlar.push({ cift: false });
    for (let i = 0; i < s.cv; i++) kartlar.push({ sesli: true });
    for (let i = 0; i < s.cc; i++) kartlar.push({ sesli: false });
    return kartlar.filter((k) => [true, false].some((g) => { const cift = "cift" in k ? k.cift : g, sesli = "sesli" in k ? k.sesli : g; return cift && !sesli; })).length;
  }
  const say = { k: [s.kb, s.ky], d: [s.db, s.dy], u: [s.ub, s.uy] };
  const [bir, iki] = [["k", "d"], ["u", "k"], ["d", "u"]][s.i - 1];
  const sekiller = [];
  for (const t of ["k", "d", "u"]) { for (let i = 0; i < say[t][0]; i++) sekiller.push([t, true]); for (let i = 0; i < say[t][1]; i++) sekiller.push([t, false]); }
  // her şekil için en az değişiklik: istenen boya durumuna uymuyorsa 1
  return sekiller.reduce((n, [t, boyali]) => n + ((t === bir && !boyali) || (t === iki && boyali) ? 1 : 0), 0);
};
S["mat-9-algoritma-dongu"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) {
    let x = 0, y = 0, yon = s.d;
    for (let t = 0; t < s.n; t++) for (const m of [s.a, s.b, s.c]) {
      for (let i = 0; i < m; i++) { if (yon === 0) y++; else if (yon === 1) x++; else if (yon === 2) y--; else x--; }
      yon = (yon + 1) % 4;
    }
    return Math.abs(x) + Math.abs(y);
  }
  if (kk === 2) { let N = s.N, T = s.bas; while (N > 0) { const r = N % 10; T = r % 2 ? T + r : 2 * T; N = (N - r) / 10; } return T; }
  if (kk === 3) {
    const d = [s.v1, s.v2, s.v3, s.v4, s.v5]; let n = 0, degisti = true;
    while (degisti) { degisti = false; for (let i = 0; i < 4; i++) if (d[i] > d[i + 1]) { [d[i], d[i + 1]] = [d[i + 1], d[i]]; n++; degisti = true; } }
    return n;
  }
  if (kk === 4) { let n = s.N, adim = 0; while (n !== 1 && adim < 100) { n = n % 2 ? n + 1 : n / 2; adim++; } return adim; }
  let top = 0; for (let u = s.a; u <= s.M; u += s.d) top += u;
  return top;
};
module.exports = S;
