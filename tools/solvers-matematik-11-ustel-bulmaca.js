// Matematik · questions/matematik-11-ustel-bulmaca.js için bağımsız çözümler: deneme, sayma ve adım adım benzetme.
"use strict";
const S = {};
const E = 1e-7;
const es = (a, b) => Math.abs(a - b) <= E * Math.max(1, Math.abs(b));
const ilk = (kos, a = 0, b = 100000) => { for (let n = a; n <= b; n++) if (kos(n)) return n; return NaN; };
const say = (a, b, kos) => { let c = 0; for (let n = a; n <= b; n++) if (kos(n)) c++; return c; };
// b^n sayısının birler basamağı, çarparak
const birler = (b, n) => { let d = 1; for (let i = 0; i < n; i++) d = (d * b) % 10; return d; };
const kuvvet = (b, n) => { let v = 1; for (let i = 0; i < n; i++) v *= b; return v; };
// artan f için f(x) = hedef (ikiye bölme)
const coz = (f, h, lo = -60, hi = 60) => { for (let i = 0; i < 100; i++) { const m = (lo + hi) / 2; if (f(m) < h) lo = m; else hi = m; } return Math.round(lo * 1e6) / 1e6; };

S["mat-11-ustel-bulmaca-kolay"] = (s) => {
  if (s.kurgu === 1) { const h = (s.b ** (s.p + 2 * s.n)) / s.b ** s.p; return ilk((q) => es((s.b * s.b) ** q, h)); }
  if (s.kurgu === 2) { const x = Math.log(s.m) / Math.log(s.a), y = coz((t) => s.m ** t, s.a ** s.n); return Math.round(x * y * 1e5) / 1e5; }
  if (s.kurgu === 3) return ilk((x) => es((s.b ** x) ** s.m, s.b ** ((s.m - 1) * s.n) * s.b ** x), 1);
  if (s.kurgu === 4) { let uc = 1, kat = 0; const N = kuvvet(s.b, s.k); while (uc < N) { uc *= s.b; kat++; } return kat; }
  let k = s.p; for (let i = 0; i < s.n; i++) k = k + k; return k;
};
S["mat-11-ustel-bulmaca-orta"] = (s) => {
  if (s.kurgu === 1) { const d = birler(s.b, s.j); return say(1, s.N, (n) => birler(s.b, n) === d); }
  if (s.kurgu === 2) { const T = kuvvet(s.b, s.n) * (1 + s.b + s.b * s.b); const x = ilk((t) => s.b ** t + s.b ** (t + 1) + s.b ** (t + 2) === T); return kuvvet(s.b, x + 2); }
  if (s.kurgu === 3) { const M = (s.b ** s.k - 1) / (s.b - 1); const mac = (N) => { let n = N, c = 0; while (n > 1) { if (n % s.b) return NaN; n /= s.b; c += n; } return c; }; return ilk((N) => mac(N) === M, 2); }
  if (s.kurgu === 4) { for (let x = -20; x <= 20; x++) for (let y = -20; y <= 20; y++) if (x + y === s.u + s.v && x - y === s.u - s.v) return x * y; return NaN; }
  return ilk((n) => s.m * s.k * Math.log(s.a) < s.r * s.k * Math.log(n) - 1e-9, 1);
};
S["mat-11-ustel-bulmaca-zor"] = (s) => {
  if (s.kurgu === 1) { const a = [2, 8, 2][s.i - 1], c = [7, 3, 3][s.i - 1], f = (n) => (birler(a, n) + birler(c, n)) % 10; const d = f(s.j); return say(1, s.N, (n) => f(n) === d); }
  if (s.kurgu === 2) { const M = s.b ** s.K + Math.floor((s.b ** s.K * (s.b - 1) * s.w) / 10); return say(-200, 200, (x) => s.b ** x < M && s.b ** (s.S - x) < M); }
  if (s.kurgu === 3) { const x = Math.log(s.m) / Math.log(s.b), y = Math.log(s.r) / Math.log(s.b); return Math.round(s.b ** (2 * x - y + s.k) * 100) / 100; }
  if (s.kurgu === 4) { const H = (s.b + 1) ** s.K + Math.floor(((s.b + 1) ** s.K * s.b * s.w) / 10); let bilen = 1, gun = 0; while (bilen < H) { bilen += bilen * s.b; gun++; } return gun; }
  let A = s.P, B = s.P * s.K, t = 0; const a = [3, 5, 4][s.i - 1], c = [2, 3, 3][s.i - 1]; while (A <= B) { A *= a; B *= c; t++; } return t;
};
S["yazili-mat-11-ustel-bulmaca"] = { parts: (() => {
  const tahta = (s) => { const l = []; let v = 1; for (let k = 1; k <= 60; k++) { l.push(v); v *= s.b; } return l; };
  const adimlar = (s, n) => { const l = []; let uc = 1; for (let i = 0; i < n; i++) { uc *= s.b; l.push(uc); } return l; };
  const cikan = (s, x) => (s.b ** x) ** 2 * s.b ** s.p;
  const taban = [[2, 3, 7], [2, 5, 11], [3, 4, 17], [2, 4, 7], [3, 5, 30]];
  const uclu = (s) => { const [a, b, c] = taban[s.i - 1]; return [3 * s.k * Math.log(a), 2 * s.k * Math.log(b), s.k * Math.log(c)]; };
  return {
    0: (s) => [() => ilk((t) => es(s.b ** t, tahta(s)[s.m * s.m - 1])), () => adimlar(s, s.n)[s.n - 1], () => ilk((k) => es(cikan(s, s.q), s.b ** k)), () => adimlar(s, s.n)[s.n - 1], () => ilk((n) => es(n ** s.k, taban[s.i - 1][0] ** (3 * s.k)), 1)][s.kurgu - 1](),
    1: (s) => [() => tahta(s)[s.m] / tahta(s)[0], () => adimlar(s, s.n).reduce((a, b) => a + b, 0), () => ilk((x) => es(cikan(s, x), s.b ** (2 * s.m + s.p))), () => { let al = s.b ** s.s; for (let i = 0; i < s.n; i++) al /= s.b; return al; }, () => { const l = uclu(s); return l.indexOf(Math.max(...l)) + 1; }][s.kurgu - 1](),
    2: (s) => [() => { const N = s.b ** s.q + Math.floor((s.b ** s.q * s.w) / 10); return tahta(s).findIndex((v) => v > N) + 1; }, () => { const N = s.b ** s.K + Math.floor((s.b ** s.K * s.w) / 10); return adimlar(s, 30).findIndex((v) => v > N) + 1; }, () => ilk((x) => es(cikan(s, x), (s.b ** x) ** 3)), () => { let al = s.b ** s.s, k = 0; while (al >= s.b ** s.u + 1) { al /= s.b; k++; } return k; }, () => { const l = uclu(s); return ilk((m) => l.every((v) => 2 * s.k * Math.log(m) > v + 1e-9), 1); }][s.kurgu - 1](),
  };
})() };
module.exports = S;
