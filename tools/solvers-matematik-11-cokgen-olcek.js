// Matematik · questions/matematik-11-cokgen-olcek.js için bağımsız çözümler: çokgenler koordinatla kurulup
// kenar ve alanları ölçülür, karolar tek tek sayılır, istenen değerler taranır.
"use strict";
const S = {};
const rad = (a) => (a * Math.PI) / 180;
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
// kenarı a olan düzgün n-gen
const duz = (n, a) => { const R = a / (2 * Math.sin(Math.PI / n)); return Array.from({ length: n }, (_, i) => [R * Math.cos(rad((360 * i) / n)), R * Math.sin(rad((360 * i) / n))]); };
const cevre = (P) => P.reduce((t, p, i) => t + Math.hypot(P[(i + 1) % P.length][0] - p[0], P[(i + 1) % P.length][1] - p[1]), 0);
const alan = (P) => Math.abs(P.reduce((t, p, i) => { const q = P[(i + 1) % P.length]; return t + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2;
// alan oranı: düzgün n-gende kenar a ve b
const oran = (n, a, b) => alan(duz(n, b)) / alan(duz(n, a));
const bul = (a, b, kosul, adim = 1) => { for (let x = a; x <= b; x += adim) if (kosul(x)) return x; return NaN; };
// kenarı k birim olan altıgendeki birim eşkenar üçgenleri üçgen örgüde tek tek sayar
const karo = (k) => {
  const h = Math.sqrt(3) / 2, icinde = (x, y) => Math.abs(y) < k * h - 1e-9 && Math.abs(y) / h / 2 + Math.abs(x) < k - 1e-9;
  let c = 0;
  for (let j = -k - 1; j <= k; j++) for (let i = -2 * k - 2; i <= 2 * k + 2; i++) {
    const x = i + j / 2, y = j * h;
    if (icinde(x + 0.5, y + h / 3)) c++;
    if (icinde(x + 1, y + (2 * h) / 3)) c++;
  }
  return c;
};

S["mat-11-cokgen-olcek-kolay"] = (s) => {
  if (s.kurgu === 1) return yuv(cevre(duz(5, s.a).map(([x, y]) => [(x * s.s) / 100, (y * s.s) / 100])), 5);
  if (s.kurgu === 2) { let n = 0; for (let i = 0; i < 3; i++) n += 180; return n - [s.A, s.B, s.C, s.D].reduce((t, x) => t + x, 0); }
  if (s.kurgu === 3) return karo(s.k);
  if (s.kurgu === 4) return bul(1, 400, (p) => Math.abs(cevre(duz(s.n, (s.a * p) / 100)) - s.Q) < 1e-7);
  const L = [s.a, s.b, s.c, s.d, s.e], k = s.P / L.reduce((t, x) => t + x, 0);
  return Math.max(...L.map((x) => x * k));
};
S["mat-11-cokgen-olcek-orta"] = (s) => {
  if (s.kurgu === 1) return yuv(s.S * oran(5, s.a, s.b) - s.S, 4);
  if (s.kurgu === 2) { const A = duz(6, s.a), B = duz(6, s.k * s.a); return yuv((s.F / cevre(A)) * cevre(B) + (s.G / alan(A)) * alan(B), 4); }
  if (s.kurgu === 3) { const P = duz(6, s.L * 100), gen = Math.max(...P.map((p) => p[0])) - Math.min(...P.map((p) => p[0])); return bul(50, 100000, (d) => gen / d <= s.w + 1e-9, 50); }
  if (s.kurgu === 4) { let P = duz(6, 2); const ilk = alan(P); for (let i = 0; i < 2; i++) P = P.map((p, j) => [(p[0] + P[(j + 1) % 6][0]) / 2, (p[1] + P[(j + 1) % 6][1]) / 2]); return yuv((s.T * ilk) / alan(P), 4); }
  return bul(1, 2000, (c) => Math.abs((c * s.b) / s.a - c - s.D) < 1e-9);
};
S["mat-11-cokgen-olcek-zor"] = (s) => {
  if (s.kurgu === 1) { const n = bul(1, 60, (x) => karo(x + s.m) - karo(x) === s.D); return yuv(cevre(duz(6, (n + s.m) * s.a)), 5); }
  if (s.kurgu === 2) return karo((s.p * s.s) / s.t);
  if (s.kurgu === 3) { const a1 = Math.sqrt(s.S1 / alan(duz(5, 1))), gercek = a1 * s.a, a2 = Math.sqrt(s.S2 / alan(duz(5, 1))); return yuv(gercek / a2, 4); }
  if (s.kurgu === 4) {
    const K = [1, 2, 3].map((k) => [cevre(duz(6, k * s.a)), alan(duz(6, k * s.a))]), [[p1, a1], [p2, a2], [p3, a3]] = K, det = p1 * a2 - p2 * a1;
    const w = (s.C1 * a2 - s.C2 * a1) / det, b = (p1 * s.C2 - p2 * s.C1) / det;
    return yuv(w * p3 + b * a3, 4);
  }
  const buyuk = s.S * oran(8, s.P / 8, s.Q / 8);
  return bul(1, 100000, (n) => n * s.c >= buyuk - 1e-6);
};
const yp = (s) => [
  () => { const a = (s.p * s.s) / 100; let n = 0; for (let i = 0; i < 6; i++) for (let x = 0; x < a - 1e-9; x += s.g) n++; return [a, n, yuv(alan(duz(6, s.s)) / alan(duz(6, 1)), 3)]; },
  () => { const k = (s.a * s.k) / s.a; return [yuv(s.P * k), yuv(s.S * oran(5, s.a, s.a * s.k), 5), s.h]; },
  () => [yuv(s.S * (oran(6, s.a, 2 * s.a) - 1), 4), yuv(s.S * (oran(6, s.a, 3 * s.a) - oran(6, s.a, 2 * s.a)) * s.q, 3), yuv(cevre(duz(6, s.a)) + cevre(duz(6, 2 * s.a)) + cevre(duz(6, 3 * s.a)), 5)],
  () => { const otur = (a) => { const C = cevre(duz(8, a)); let n = 0; while ((n + 1) * s.c <= C + 1e-6) n++; return n; }; return [otur(s.a), otur(s.b), yuv(oran(8, s.a, s.b), 5)]; },
  () => { const g = cevre(duz(6, s.x * s.s)) / 100; return [yuv(g, 5), yuv((s.x * s.s) / s.t, 5), yuv(oran(6, (s.x * s.s) / s.t, s.x), 6)]; },
][s.kurgu - 1]();
S["yazili-mat-11-cokgen-olcek"] = { parts: { 0: (s) => yp(s)[0], 1: (s) => yp(s)[1], 2: (s) => yp(s)[2] } };
module.exports = S;
