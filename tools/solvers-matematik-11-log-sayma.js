// Matematik · questions/matematik-11-log-sayma.js için bağımsız çözümler: logaritma kuralı yerine tam sayılarla sayma ve deneme.
"use strict";
const S = {};
// n, b'nin tam kuvveti mi; üs ya da −1
const us = (n, b) => { let k = 0; while (n % b === 0) { n /= b; k++; } return n === 1 ? k : -1; };
// [log_b n] (tam sayılarla)
const taban = (n, b) => { let k = 0, p = b; while (p <= n) { p *= b; k++; } return k; };
const say = (N, f) => { let c = 0; for (let n = 1; n <= N; n++) if (f(n)) c++; return c; };
const basamakli = (n) => String(n).length;
S["mat-11-log-sayma-kolay"] = (s) => {
  if (s.kurgu === 1) {
    const ic = [1, 2, 4, 8][s.i - 1], T = new Set([0]);
    for (let d = 0; d < s.N; d++) { for (let j = 1; j <= ic; j++) T.add(d + j / 20); T.add(d + 1); }
    return T.size;
  }
  if (s.kurgu === 2) { const b = [6, 10, 14, 15, 21, 22, 26, 33][s.i - 1], M = b ** s.k; let c = 0; for (let x = 1; x * x <= M; x++) if (M % x === 0) c += x * x === M ? 1 : 2; return c; }
  if (s.kurgu === 3) {
    const M = BigInt(s.p) ** BigInt(s.g * s.m), N = BigInt(s.p) ** BigInt(s.g * s.n), kuv = (a, X) => { let t = 1n; while (t < X) t *= a; return t === X; };
    let c = 0;
    for (let d = 1; d <= s.g * Math.max(s.m, s.n); d++) { const a = BigInt(s.p) ** BigInt(d); if (kuv(a, M) && kuv(a, N)) c++; }
    return c;
  }
  if (s.kurgu === 4) return say(s.N, (n) => us(n, 2) >= 0 || us(n, 3) >= 0);
  { let t = 0; for (let x = 1; x <= s.b ** s.k; x++) { const j = us(x, s.b); if (j >= s.s && j <= s.k) t += x; } return t; }
};
S["mat-11-log-sayma-orta"] = (s) => {
  if (s.kurgu === 1) return say(s.b ** (s.k + 1) + 5, (n) => taban(n, s.b) === s.k && n % s.d === 0);
  if (s.kurgu === 2) { const a = BigInt([2, 3, 5, 6, 7][s.i - 1]), lo = 10n ** BigInt(s.p), hi = 10n ** BigInt(s.p + s.t); let c = 0; for (let v = 1n, n = 0; v < hi; v *= a, n++) if (v > lo) c++; return c; }
  if (s.kurgu === 3) {
    const adet = (s.b - 1) * s.b ** s.k;
    for (let b = 2; b <= 20; b++) { let c = 0, son = 0; for (let x = s.c + 1; x <= s.c + b ** (s.k + 1) + 3; x++) if (taban(x - s.c, b) === s.k) { c++; son = x; } if (c === adet) return son; }
    return NaN;
  }
  if (s.kurgu === 4) { let c = 0; for (let x = 1; x <= s.M; x++) for (let y = 1; y <= s.M; y++) if (x * y <= s.M) c++; return c; }
  { let c = 0; for (let m = 1; m <= s.N; m++) for (let n = m * s.b; n <= s.N; n *= s.b) c++; return c; }
};
S["mat-11-log-sayma-zor"] = (s) => {
  if (s.kurgu === 1) return say(s.N, (n) => taban(n, s.b) % 2 === 0);
  if (s.kurgu === 2) { let c = 0; for (let a = 2; a <= s.N; a++) for (let v = a * a; v <= s.N; v *= a) c++; return c; }
  if (s.kurgu === 3) {
    const X = {}, Y = {};
    for (let x = 1; x < s.b ** (s.s + 1); x++) { const i = taban(x, s.b); X[i] = (X[i] || 0) + 1; }
    for (let y = 1; y < s.c ** (s.s + 1); y++) { const i = taban(y, s.c); Y[i] = (Y[i] || 0) + 1; }
    let t = 0;
    for (let i = 0; i <= s.s; i++) t += X[i] * Y[s.s - i];
    return t;
  }
  if (s.kurgu === 4) { let n = s.N0, saat = 0; while (n <= s.M) { n *= 2; saat++; } while (n >= s.F) { n /= s.r; saat++; } return saat; }
  {
    const b = BigInt(s.b), tam = (n, q) => { let t = 1n; while (t < n) t *= q; return t === n; };
    let c = 0;
    for (let j = 1, n = b; j <= s.M; j++, n *= b) if ([b, b * b, b * b * b].filter((q) => tam(n, q)).length === 2) c++;
    return c;
  }
};
S["yazili-mat-11-log-sayma"] = { parts: (() => {
  const bol = (N) => { const d = []; for (let i = 1; i <= N; i++) if (N % i === 0) d.push(i); return d; };
  const N6 = (s) => 2 ** (s.g * s.m) * 3 ** (s.g * s.n);
  const bolen = (N) => { const d = []; for (let i = 1; i * i <= N; i++) if (N % i === 0) { d.push(i); if (i * i !== N) d.push(N / i); } return d; };
  const kartlar = (s) => { const k = []; for (let n = 1; n <= s.N; n++) if (us(n, 2) >= 0) k.push(n); return k; };
  const ilk = (kosul) => { let k = 0; while (!kosul(k)) k++; return k; };
  const kesisim = (s, f) => say(Math.max(s.b ** (s.p + 1), s.c ** (s.q + 1)) + 5, f);
  const K10 = (s, q) => { let c = 0; for (let v = 1; v <= s.A * s.r * s.r; v *= q) if (v >= s.A) c++; return c; };
  return {
    0: (s) => [() => kartlar(s).length, () => bolen(N6(s)).length, () => { let h = Math.round(s.t * 10); for (let i = 0; i < s.n; i++) h += h; return h / 10; }, () => kesisim(s, (x) => taban(x, s.b) === s.p), () => K10(s, 10)][s.kurgu - 1](),
    1: (s) => [() => kartlar(s).reduce((t, n) => t + n, 0), () => bolen(N6(s)).filter((d) => us(d, 2) >= 0 || us(d, 3) >= 0).length, () => ilk((k) => Math.round(s.t * 10) * 2 ** k > s.H * 10), () => kesisim(s, (x) => taban(x, s.c) === s.q), () => K10(s, 2)][s.kurgu - 1](),
    2: (s) => [() => say(s.N, (n) => taban(n, 2) === taban(s.N, 2)), () => { const N = N6(s); return bolen(N).filter((d) => { if (d < 2) return false; let v = d; while (v < N) v *= d; return v === N; }).length; }, () => ilk((k) => s.en * s.boy < s.S * 2 ** k), () => kesisim(s, (x) => taban(x, s.b) === s.p && taban(x, s.c) === s.q), () => { let x = 1; while (x * x < s.A * (s.A * s.r * s.r)) x++; return x; }][s.kurgu - 1](),
  };
})() };
module.exports = S;
