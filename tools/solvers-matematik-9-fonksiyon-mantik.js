// Matematik 9 · doğrusal/parçalı modeller ve mantıksal çıkarım (questions/matematik-9-fonksiyon-mantik.js) için bağımsız
// çözümler: kurallar grafikte verilen noktalardan kurulur, zaman küçük adımlarla taranır, önermeler bütün durumlar
// denenerek sınanır.
"use strict";
const S = {};
const es = (a, b) => Math.abs(a - b) < 1e-7;
const y4 = (v) => Math.round(v * 1e4) / 1e4;
// noktalardan parçalı doğrusal fonksiyon
const par = (p) => (x) => { let i = 1; while (i < p.length - 1 && x > p[i][0]) i++; const [a, b] = [p[i - 1], p[i]]; return a[1] + ((b[1] - a[1]) * (x - a[0])) / (b[0] - a[0]); };
// f(t) = g(t) olan ilk t (dakika/60 gibi küçük adımlarla)
const ilk = (f, lo, hi, adim) => { for (let i = 0; lo + i * adim <= hi; i++) { const t = lo + i * adim; if (f(t) >= -1e-9) return t; } return NaN; };

S["mat-9-dogrusal-yargi"] = { statements: (s) => {
  const k = s.kurgu || 1;
  if (k === 1) {
    const N = s.c + 4, A = par([[0, s.b1], [N, s.b1 + s.m1 * N]]), B = par([[0, s.b2], [N, s.b2 + s.m2 * N]]), t = ilk((x) => A(x) - B(x), 0, N, 1);
    return [es(A(3) - A(2), s.Q), t === s.R, s.s3 ? B(s.c + 2) < A(s.c + 2) : A(s.c + 2) < B(s.c + 2)];
  }
  if (k === 2) {
    const Ktab = [0, 2, 4, 6].map((t) => [t, s.u + s.p * t]), Mtab = [0, 2, 4, 6].map((t) => [t, s.w - s.q * t]), K = par(Ktab), M = par(Mtab);
    const t = ilk((x) => K(x) - M(x), 0, 60, 1);
    return [es((Mtab[1][1] - Mtab[2][1]) / 2, s.Q), t === s.R, es(K(0), 0) && es(K(6) / 6, K(2) / 2)];
  }
  if (k === 3) {
    const A = par([[0, s.h1], [s.T1, 0]]), B = par([[0, s.h2], [s.T2, 0]]), t = ilk((x) => B(x) - A(x), 0, s.T1, 0.5);
    let ta = 0; while (A(ta) > 1e-9) ta += 0.5; let tb = 0; while (B(tb) > 1e-9) tb += 0.5;
    return [es(A(0) - A(1), s.Q), es(t, s.R), s.s3 ? ta < tb : tb < ta];
  }
  if (k === 4) {
    const A = par([[0, 0], [s.N, s.v1 * s.N]]), B = par([[0, s.d0], [s.N, s.d0 + s.v2 * s.N]]), t = ilk((x) => A(x) - B(x), 0, 20, 0.5);
    return [es(B(1) - B(0), s.Q), es(t, s.R), es(B(1) - A(1), s.S)];
  }
  const A = (x) => s.pa * x, B = par([[0, s.F], [8, s.F + 8 * s.pb]]);
  return [es(B(3) - B(2), s.Q), A(s.R) < B(s.R), s.s3 ? A(2) - A(1) > B(2) - B(1) : B(2) - B(1) > A(2) - A(1)];
} };

S["mat-9-parcali-iki-adim"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) {
    const vb = (s.D - (s.D - 2 * s.v2)) / 2, va = (s.v1 * s.t1) / s.t1;
    let a = 0, b = s.D; const dt = 1 / 600;
    for (let i = 1; a < b - 1e-9 && i < 1e5; i++) { const t = i * dt; if (!(t > s.t1 + 1e-9 && t <= s.t1 + 1 + 1e-9)) a += va * dt; b -= vb * dt; }
    return Math.round(a);
  }
  if (k === 2) { const f = par([[0, s.s], [s.p, s.a], [s.q, s.b]]); return y4(ilk((t) => f(t) - s.th, 0, s.q, 1 / 4)); }
  if (k === 3) { const f = par([[0, s.sb], [s.Lm, s.c1], [s.M, s.c2]]), hedef = s.m * f(s.u); return ilk((x) => f(x) - hedef, 0, s.M, 1); }
  if (k === 4) {
    const p = [[0, s.T0], [2, s.T1], [5, s.T2], [8, s.T3]], hiz = [1, 2, 3].map((i) => (p[i][1] - p[i - 1][1]) / (p[i][0] - p[i - 1][0]));
    return y4(Math.max(...hiz) - (p[3][1] - p[0][1]) / 8);
  }
  const T = s.p + s.q + 5; let a = 0, b = 0, en = 0;
  for (let t = 1; t <= T; t++) { a += s.v; b += t <= s.p ? s.u : t <= s.p + s.q ? 0 : s.w; en = Math.max(en, Math.abs(a - b)); }
  return en;
};

const TF = [true, false];
const imp = (a, b) => !a || b;
S["mat-9-mantik-cikarim"] = { statements: (s) => {
  const k = s.kurgu || 1;
  if (k === 1) {
    // kural yalnız arkası kuralı bozabilecek kartlar için sınanır: görünen yüz (p değeri ya da q değeri) sabit
    const gerek = (p, q) => (p === null ? TF.some((x) => !imp(x, q)) : TF.some((x) => !imp(p, x)));
    const gecerli = (f) => TF.every((p) => TF.every((q) => !imp(p, q) || f(p, q)));
    return [gerek(s.s1 === 1, null), gerek(null, s.s2 !== 1), gecerli(s.s3 ? (p, q) => imp(!q, !p) : (p, q) => imp(q, p))];
  }
  if (k === 2) {
    const L = [];
    const ekle = (n, M, Sp, T) => { for (let i = 0; i < n; i++) L.push({ M, S: Sp, T }); };
    ekle(s.mo, 1, 0, 0); ekle(s.so, 0, 1, 0); ekle(s.a, 1, 1, 0); ekle(s.b, 1, 1, 1); ekle(s.mt, 1, 0, 1); ekle(s.t, 0, 0, 1); ekle(s.sT, 0, 1, 1); ekle(s.dis, 0, 0, 0);
    return [L.every((o) => !o.T || o.M), L.some((o) => o.M && o.S), L.every((o) => o.M || o.S || o.T)];
  }
  if (k === 3) {
    const T = [[1, 1, s.b11], [1, 0, s.b10], [0, 1, s.b01], [0, 0, s.b00]], v = (p, q) => T.find((r) => r[0] === p && r[1] === q)[2];
    return [T.filter((r) => r[2]).every((r) => r[0] || r[1]), [0, 1].every((q) => v(1, q) === 1), v(1, 1) !== v(0, 1)];
  }
  if (k === 4) {
    const uy = [];
    for (const p of TF) for (const q of TF) for (const r of TF) if ((s.t === 0 ? !(p || !q) : p && !q) && !(q === r)) uy.push([p, q, r]);
    const hep = (f) => uy.every((u) => f(...u));
    return [hep((p, q, r) => (s.s1 !== s.t ? !r : r)), hep((p, q, r) => (s.s2 ? q || r : q && r)), hep((p, q, r) => (s.s3 ? p === r : p !== r))];
  }
  const L = [[s.g1, s.h1], [s.g2, s.h2], [s.g3, s.h3], [s.g4, s.h4]];
  return [!L.every(([g]) => g >= s.m), L.some(([g, h]) => g < 4 && h > 0), L.every(([g, h]) => imp(h === 0, g <= 3))];
} };
module.exports = S;
