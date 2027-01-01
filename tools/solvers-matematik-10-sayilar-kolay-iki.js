// Matematik · 10. sınıf kolay sayılar, ikinci dosya (questions/matematik-10-sayilar-kolay-iki.js) için bağımsız
// çözümler: bölenleri deneme bölmesiyle listeler, kalanı tekrarlı çıkarmayla bulur, asal sayıları Eratosthenes
// kalburuyla üretir.
"use strict";
const S = {};
const bolenler = (N) => { const L = []; for (let d = 1; d <= N; d++) if (N % d === 0) L.push(d); return L; };
const kalan = (a, b) => { while (a >= b) a -= b; return a; };
const kalbur = (n) => { const A = Array(n + 1).fill(true); A[0] = A[1] = false; for (let i = 2; i * i <= n; i++) if (A[i]) for (let j = i * i; j <= n; j += i) A[j] = false; return A; };
const P = kalbur(500);
S["mat-10-bolen-liste-kolay"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const N = 6 * s.t; return bolenler(N).find((d) => d * 3 === N); }
  if (k === 2) { const N = [2, 2, 2, 3, 2, 2, 3, 2][s.it - 1] * [3, 3, 5, 5, 3, 5, 5, 7][s.it - 1] * [5, 7, 7, 7, 11, 11, 11, 11][s.it - 1]; return bolenler(N).filter((d) => P[d]).reduce((a, b) => a + b, 0); }
  if (k === 3) { const N = [12, 18, 20, 24, 30, 36, 40, 48][s.in - 1]; return bolenler(N).filter((g) => g >= 2 && N / g >= 2).length; }
  if (k === 4) { const N = s.s * s.t, B = bolenler(N); return B[1] * B[B.length - 2]; }
  const g = [4, 6, 8, 9, 10, 12][s.ig - 1], A = g * [2, 3, 2, 3, 4][s.iu - 1], B = g * [3, 4, 5, 5, 5][s.iu - 1]; return bolenler(A).filter((d) => B % d === 0).length;
};
S["mat-10-kalan-kolay"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { for (let A = 0; A < 10000; A++) if (Math.floor(A / s.b) === s.q && kalan(A, s.b) === s.r) return A; return NaN; }
  if (k === 2) { for (let A = 1; A < 500; A++) if (kalan(A, s.b) === s.r) return kalan(s.k * A, s.b); return NaN; }
  if (k === 3) return kalan(5 * s.q + s.r, 7);
  if (k === 4) { let best = -1; for (let N = 0; N < 10000; N++) if (Math.floor(N / s.b) === s.q) best = N; return best; }
  for (let e = 1; e < 100; e++) if (kalan(s.N + e, s.k) === 0) return e; return NaN;
};
S["mat-10-asal-sayi-kolay"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const a = [1, 10, 20, 30, 40, 50, 1, 10, 20, 30, 40, 60][s.ii - 1], b = [10, 20, 30, 40, 50, 60, 20, 30, 40, 50, 60, 80][s.ii - 1]; let n = 0; for (let i = a; i <= b; i++) if (P[i]) n++; return n; }
  if (k === 2) { const N = [5, 7, 9, 13, 15, 19, 21, 25, 33, 39][s.iN - 1]; for (let p = 2; p < N; p++) if (P[p] && P[N - p] && p < N - p) return p * (N - p); return NaN; }
  if (k === 3) { const N = [20, 24, 30, 32, 38, 42, 44, 48, 54, 60, 62, 68][s.iN - 1]; for (let i = N + 1; ; i++) if (P[i]) return i; }
  if (k === 4) { const N = [10, 20, 30, 40, 50, 60][s.iN - 1]; let n = 0; for (let i = 1; i <= N; i++) if (!P[i]) n++; return n; }
  const N = [20, 32, 45, 62, 75][s.iN - 1]; let n = 0; for (let p = 2; p + 2 < N; p++) if (P[p] && P[p + 2]) n++; return n;
};
module.exports = S;
