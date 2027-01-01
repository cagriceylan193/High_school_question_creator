// Matematik · questions/matematik-11-ustel-surec.js için bağımsız çözümler: süreç adım adım yürütülür (döngü),
// bilinmeyen anlar ve üsler ikiye bölmeyle aranır; metinde verilen logaritma yaklaşıkları aynen kullanılır.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
const kok = (g, lo, hi) => { let a = lo, b = hi; const s = Math.sign(g(a)) || 1; for (let i = 0; i < 200; i++) { const m = (a + b) / 2; if (Math.sign(g(m)) === s) a = m; else b = m; } return (a + b) / 2; };
const tekrar = (n, x, f) => { for (let i = 0; i < n; i++) x = f(x); return x; };
const ilk = (kosul) => { let n = 0; while (!kosul(n) && n < 1000) n++; return n; };
const L2 = 0.301, L3 = 0.477, LOG = { 2: L2, 3: L3, 4: 2 * L2, 5: 1 - L2, 6: L2 + L3, 8: 3 * L2, 9: 2 * L3, 10: 1, 12: 2 * L2 + L3, 15: L3 + 1 - L2, 18: L2 + 2 * L3, 20: L2 + 1, 25: 2 * (1 - L2), 30: L3 + 1, 40: 2 * L2 + 1, 50: 2 - L2 };

S["mat-11-ustel-surec-kolay"] = (s) => {
  if (s.kurgu === 1) return yuv(tekrar(s.n, s.M, (x) => x - x / s.k));
  if (s.kurgu === 2) { let parca = 3, boy = s.a; for (let i = 0; i < s.n; i++) { parca *= 4; boy /= 3; } return yuv(parca * boy); }
  if (s.kurgu === 3) return yuv(tekrar(s.n, s.r, (x) => x * s.m));
  if (s.kurgu === 4) { let eksik = 100 - s.p; for (let d = 0; d < s.t; d += s.T) eksik /= 2; return yuv(100 - eksik); }
  let bilen = s.s; for (let h = 0; h < s.n; h++) { let yeni = 0; for (let k = 0; k < bilen; k++) yeni += s.m; bilen += yeni; } return bilen;
};
S["mat-11-ustel-surec-orta"] = (s) => {
  if (s.kurgu === 1) return yuv(100 * (1 - kok((q) => s.D * q ** s.n - s.M, 0, 1)), 2);
  if (s.kurgu === 2) { // doz D: her 12 saatte kalan ölçülür, birçok dozdan sonra tepe M olmalı
    const tepe = (D) => tekrar(200, D, (x) => x * 0.5 ** (12 / s.h) + D); return yuv(kok((D) => tepe(D) - s.M, 0, s.M), 4); }
  if (s.kurgu === 3) return yuv(kok((N) => { let x = N; for (let g = 0; g < s.n; g++) x = (x * s.p) / 2; return x * s.p - s.V; }, 0, s.V), 4);
  if (s.kurgu === 4) { for (let k = 0; k <= s.n; k++) { let I = 1; for (let i = 0; i < s.n; i++) I *= i < k ? 0.5 : 1 / 2 ** s.lb; if (Math.abs(I * 2 ** s.m - 1) < 1e-9) return k; } return NaN; }
  const T = kok((t) => s.m1 * 0.5 ** ((s.t2 - s.t1) / t) - s.m2, 0.01, 1000); return yuv(s.m1 * 2 ** (s.t1 / T), 4);
};
S["mat-11-ustel-surec-zor"] = (s) => {
  if (s.kurgu === 1) return ilk((n) => s.a * s.p ** n > s.b * s.q ** n);
  if (s.kurgu === 2) return ilk((n) => tekrar(n, s.x0, (x) => x - x / s.k + s.c / s.k) < s.L);
  if (s.kurgu === 3) { const t = kok((t) => s.D1 * 0.5 ** (t / s.h1) - s.D2 * 0.5 ** (t / s.h2), 0, 10000); return yuv(s.D1 * 0.5 ** (t / s.h1), 4); }
  if (s.kurgu === 4) { // yüzeyin %90'ı suya girer; derinlik metre metre artırılır, koşul metindeki yaklaşık loglarla sınanır
    const l90 = LOG[9] + 1, lP = s.P === 1 ? 0 : s.P === 10 ? 1 : s.P === 15 ? L3 + 1 - L2 : LOG[s.P]; let x = 0; while (((x + 1) / s.d) * L2 <= l90 - lP) x++; return x; }
  const T = kok((t) => s.A0 * 0.5 ** (s.t1 / t) - s.A1, 0.01, 1000); return yuv(ilk((h) => s.A1 * 0.5 ** (h / T) <= s.c * (1 + 1e-9)), 4);
};
S["yazili-mat-11-ustel-sureci"] = { parts: {
  0: (s) => [
    () => tekrar(s.k, s.N, (x) => 2 * x),
    () => yuv(tekrar(1, s.N0, (x) => ((x * s.up1) / s.up2) * s.kp / s.kd)),
    () => yuv(tekrar(s.k, 100, (x) => x / 2), 2),
    () => tekrar(1, s.C, (x) => x / 2 + s.C),
    () => yuv(tekrar(s.k, 10000, (x) => x / 2), 2),
  ][s.kurgu - 1](),
  1: (s) => [
    () => ilk((h) => s.N * 2 ** (h / s.p) >= s.N * 2 ** s.m - 1e-9),
    () => yuv(tekrar(2, s.N0, (x) => ((x * s.up1) / s.up2) * s.kp / s.kd)),
    () => yuv(kok((t) => 0.5 ** (t / 5730) - 1 / 2 ** s.m, 0, 1e6), 0),
    () => yuv(tekrar(2, 1.5 * s.C, (x) => x / 2)),
    () => ilk((n) => 10000 / 2 ** n < s.X),
  ][s.kurgu - 1](),
  2: (s) => [
    () => yuv(kok((t) => (t / s.p) * L2 - 1, 0, 1000), 1),
    () => { const lm = s.M === 5 ? 1 - L2 : LOG[s.M], ln = s.ln; return ilk((n) => n * ln > lm); },
    () => Math.round(kok((t) => (t / 5730) * L2 - s.lp, 0, 1e6)),
    () => s.h * ilk((n) => 1.5 * s.C / 2 ** n <= 3 * s.C / 2 ** (s.m + 1) + 1e-9),
    () => { let g = 0; for (let i = 0; i < 500; i++) g += s.G / 2 ** s.j; return yuv(g, 2); },
  ][s.kurgu - 1](),
} };
module.exports = S;
