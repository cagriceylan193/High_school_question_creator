// Matematik · questions/matematik-12-veri-tahmin.js için bağımsız çözümler: örneklem oranı kitleye uygulanır; eğilim
// yıl yıl ilerletilir ve eşik tarama ile bulunur; işaretle-yakalada N, m / n = M / N eşitliğini sağlayan sayı aranır;
// ağırlıklı tahminler grup grup toplanarak bulunur.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
const top = (l) => l.reduce((a, b) => a + b, 0);
const yakalaN = (M, n, m) => { for (let N = M; N <= 1e6; N++) if (Math.abs(m / n - M / N) < 1e-12) return N; return NaN; };
const esikYil = (a, d, T) => { let n = 1, t = a; while (t <= T) { n++; t += d; } return n; };

S["mat-12-veri-tahmin-kolay"] = (s) => {
  if (s.kurgu === 1) return yuv((s.k / s.n) * s.N);
  if (s.kurgu === 2) { let t = s.b4; const d = s.b2 - s.b1; for (let yil = 5; yil <= 6; yil++) t += d; return t; }
  if (s.kurgu === 3) { const oran = top([s.u1, s.u2, s.u3, s.u4]) / (4 * 500); return yuv(oran * s.B); }
  if (s.kurgu === 4) return yakalaN(s.M, s.n, s.m);
  const dk = s.c1 / 10; return yuv((dk * 60 * 24) / 1000);
};
S["mat-12-veri-tahmin-orta"] = (s) => {
  if (s.kurgu === 1) { const l = [s.n9, s.n10, s.n11, s.n12].map((x) => 20 * x); return yuv((s.S * l[2]) / top(l)); }
  if (s.kurgu === 2) { const q = s.b2 / s.b1; let t = s.b3; for (let ay = 4; ay <= 5; ay++) t *= q; return yuv(t); }
  if (s.kurgu === 3) return yuv((s.M / s.Nt) * s.n);
  if (s.kurgu === 4) { const kisi = 1000, genc = (kisi * s.g) / 100; return yuv((100 * ((genc * s.A) / 100 + ((kisi - genc) * s.B) / 100)) / kisi); }
  const gec = [0, 5, 10, 15], sik = [s.f0, s.f5, s.f10, s.f15]; return yuv(top(gec.map((g, i) => g * sik[i])) / top(sik));
};
S["mat-12-veri-tahmin-zor"] = (s) => {
  if (s.kurgu === 1) { const d = (s.b3 - s.b1) / 2; return esikYil(s.b1, d, s.T); }
  if (s.kurgu === 2) { const evet = (s.N * (10 * s.k)) / 100; return yuv((evet * s.q) / 100); }
  if (s.kurgu === 3) { const N1 = yakalaN(s.M1, s.n1, s.m1), N2 = yakalaN(s.M2, s.n2, s.m2); return yuv((100 * (N2 - N1)) / N1); }
  if (s.kurgu === 4) return yuv((100 * ((s.nK * s.pK) / 100 + (s.nR * s.pR) / 100)) / (s.nK + s.nR));
  let A = s.a, B = s.a; for (let y = 2025; y <= 2028; y++) { A += (s.a * s.p) / 100; B *= 1 + s.p / 100; } return yuv(B - A, 4);
};
S["yazili-mat-12-veri-tahmin"] = { parts: {
  0: (s) => {
    if (s.kurgu === 1) return yuv((100 * s.k) / s.n);
    if (s.kurgu === 2) return s.d;
    if (s.kurgu === 3) return yakalaN(s.M, s.n, s.m);
    if (s.kurgu === 4) return yuv((s.g * s.A + (100 - s.g) * s.B) / 100);
    return yuv((100 * s.k) / s.n);
  },
  1: (s) => {
    if (s.kurgu === 1) return yuv((s.N * s.k) / s.n);
    if (s.kurgu === 2) { let t = s.a; for (let y = 2; y <= 10; y++) t += s.d; return t; }
    if (s.kurgu === 3) { const N = yakalaN(s.M, s.n, s.m); return yuv((100 * s.M) / N); }
    if (s.kurgu === 4) { const og = s.g * s.A, di = (100 - s.g) * s.B; return yuv((100 * og) / (og + di)); }
    return yuv((s.B * s.k) / s.n);
  },
  2: (s) => {
    if (s.kurgu === 1) return yuv(s.N - (s.N * s.k) / s.n);
    if (s.kurgu === 2) return esikYil(s.a, s.d, s.T);
    if (s.kurgu === 3) { const N = yakalaN(s.M, s.n, s.m) + s.e; return yuv((s.n * (N - s.M)) / N, 4); }
    if (s.kurgu === 4) return yuv((s.A + s.B) / 2);
    return yuv((s.c * s.B * s.k) / s.n);
  },
} };
module.exports = S;
