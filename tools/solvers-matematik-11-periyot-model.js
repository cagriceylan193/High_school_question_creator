// Matematik · questions/matematik-11-periyot-model.js için bağımsız çözümler: kural sayısal olarak taranır, süreler ölçülür, olaylar sayılır.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
const TAU = 2 * Math.PI, D = Math.PI / 180;
// [a, b] üzerinde koşulun sağlandığı toplam süre (ince tarama)
const sure = (ok, a, b, n = 600000) => { const h = (b - a) / n; let t = 0; for (let i = 0; i < n; i++) if (ok(a + (i + 0.5) * h)) t += h; return t; };
// g'nin ilk periyodu: ardışık iki yükselen orta doğru geçişinin farkı
const kokler = (g, a, b, n = 200000) => { const l = []; let p = g(a); for (let i = 1; i <= n; i++) { const t = a + ((b - a) * i) / n, q = g(t); if (p < 0 && q >= 0) l.push(t); p = q; } return l; };
const periyot = (g, maks = 2000) => { const l = kokler(g, 0.0001234, maks); return l[1] - l[0]; };
const enB = (g, a, b, n = 200000) => { let v = -Infinity, x = a; for (let i = 0; i <= n; i++) { const t = a + ((b - a) * i) / n, u = g(t); if (u > v + 1e-12) { v = u; x = t; } } return [x, v]; };
const bul = (ok, a, b, adim) => { for (let i = 0; a + i * adim <= b; i++) { const t = a + i * adim; if (ok(t)) return t; } return NaN; };
S["mat-11-periyot-model-kolay"] = (s) => {
  if (s.kurgu === 1) { const g = (t) => Math.sin((TAU * t) / s.P); const l = kokler(g, -0.5, 1440 - 0.5, 1440000); return l.length; }
  if (s.kurgu === 2) { const y = (t) => s.c + s.a * Math.sin(2 * s.n * Math.PI * t); let top = 0, p = y(0); const N = 400000; for (let i = 1; i <= N; i++) { const q = y(i / N); top += Math.abs(q - p); p = q; } return Math.round(top); }
  if (s.kurgu === 3) return yuv(-enB((t) => -((s.c - s.d) + 2 * s.a * Math.sin((Math.PI * t) / 4)), 0, 8)[1], 4);
  if (s.kurgu === 4) { const x = (t) => s.a * Math.sin((Math.PI * t) / s.k); const t1 = enB(x, 0, 2 * s.k)[0], t2 = enB((t) => -x(t), 0, 2 * s.k)[0]; return yuv(Math.abs(t2 - t1), 2); }
  { const d = 1.5 * s.P; for (let T = 0.5; T < 100; T += 0.5) { const g = (t) => Math.cos((TAU * t) / T); let n = 0, x = 0; for (let t = 0.0003; t <= 5 * T; t += 0.001) if (g(t) < g(t - 0.001) && g(t) < g(t + 0.001)) { n++; if (n === 2) { x = t; break; } } if (Math.abs(x - d) < 0.01) return T; } return NaN; }
};
S["mat-11-periyot-model-orta"] = (s) => {
  if (s.kurgu === 1) { for (let T = 1; T <= 100; T++) if (Math.abs(sure((t) => s.c + s.a * Math.sin((TAU * t) / T) >= s.c + s.a / 2 - 1e-9, 0, T, 60000) - s.s) < 0.01) return T; return NaN; }
  if (s.kurgu === 2) { const T = 60 / s.n; return yuv(bul((b) => Math.abs(periyot((t) => Math.sin(b * Math.PI * t), 4 * T) - T) < 0.002, 0.1, 3, 0.1), 2); }
  if (s.kurgu === 3) { const p = s.c + s.a / 2, q = s.c - s.a; for (let c = 0; c <= 200; c++) for (let a = 1; a <= 100; a++) { if (Math.abs(c + a * Math.sin(30 * D) - p) < 1e-9 && Math.abs(c + a * Math.sin(270 * D) - q) < 1e-9) return Math.round(enB((t) => c + a * Math.sin(30 * t * D), 0, 12, 12000)[1]); } return NaN; }
  if (s.kurgu === 4) { for (let d = 0; d < 24; d++) { const g = (t) => -Math.cos((Math.PI * (t - d)) / 12); const ilk = bul((t) => g(t) > 1 - 1e-9, 0, 23.99, 0.01); if (Math.abs(ilk - s.s) < 0.005) return d; } return NaN; }
  return yuv(bul((b) => Math.abs(bul((t) => s.a * Math.sin(b * t * D) >= s.a / 2 - 1e-9, 0, 100, 0.001) - s.x) < 0.0015, 1, 70, 0.5), 2);
};
S["mat-11-periyot-model-zor"] = (s) => {
  if (s.kurgu === 1) { const h = (t) => s.c + s.a * Math.sin((TAU * t) / s.P); return yuv(sure((t) => h(t) >= s.c - s.a / 2, -s.P / 4, (3 * s.P) / 4), 2); }
  if (s.kurgu === 2) { const Z = [[3, 2], [6, 4], [5, 2], [9, 6], [4, 8], [6, 12], [10, 4], [15, 6], [12, 8], [5, 10], [7, 2], [15, 10], [21, 6], [20, 8]][s.i - 1], p = s.k * Z[0], q = s.k * Z[1]; return bul((t) => Math.cos((TAU * t) / p) > 1 - 1e-9 && Math.cos((TAU * t) / q) < -1 + 1e-9, 0.5, 500, 0.5); }
  if (s.kurgu === 3) return yuv(s.c + s.a * Math.cos((TAU * (s.n * s.P + (s.j * s.P) / 6)) / s.P), 4);
  if (s.kurgu === 4) return yuv(sure((t) => Math.abs(s.a * Math.sin((Math.PI * t) / s.k)) >= s.a / 2, 0, s.k * s.m), 2);
  return yuv(enB((t) => s.c + s.a * Math.sin((Math.PI * t) / 12) - (s.d - s.b * Math.sin((Math.PI * t) / 12)), 0, 24)[1], 4);
};
const PED = (s) => [[3, 2], [5, 2], [4, 3], [6, 4], [9, 6], [6, 4]][s.i - 1];
S["yazili-mat-11-periyot-model"] = { parts: {
  0: (s) => yuv([() => periyot((t) => s.a * Math.sin((Math.PI * t) / s.k), 200), () => (enB((t) => s.c + s.a * Math.sin((TAU * t) / s.P), 0, s.P)[1] + -enB((t) => -(s.c + s.a * Math.sin((TAU * t) / s.P)), 0, s.P)[1]) / 2, () => enB((t) => s.c - s.a * Math.cos((TAU * t) / PED(s)[0]), 0, PED(s)[0])[1], () => periyot((x) => Math.sin(s.q * x * D), 800), () => bul((m) => Math.abs(Math.sin((Math.PI * 7) / m) - Math.sin(s.w * 7 * D)) < 1e-9 && Math.abs(Math.sin((Math.PI * 1) / m) - Math.sin(s.w * D)) < 1e-9, 1, 100, 1)][s.kurgu - 1](), 1),
  1: (s) => yuv([() => { const g = (t) => s.a * Math.sin((Math.PI * t) / s.k); let n = 0; for (let t = 0.001; t < 60; t += 0.001) if (g(t) > g(t - 0.001) && g(t) >= g(t + 0.001)) n++; return n; }, () => enB((t) => s.c + s.a * Math.sin((TAU * t) / s.P), 0, s.P)[1] - s.c, () => enB((t) => -Math.cos((TAU * t) / PED(s)[0]), 0, PED(s)[0] - 0.01)[0], () => s.c + s.a * Math.sin(s.q * (30 / s.q) * D), () => periyot((t) => Math.sin(s.w * t * D), 200)][s.kurgu - 1](), 1),
  2: (s) => yuv([() => sure((t) => Math.abs(s.a * Math.sin((Math.PI * t) / s.k)) >= s.a / 2, 0, 2 * s.k), () => periyot((t) => Math.sin((TAU * t) / s.P), 400) / 2, () => { const [p, q] = PED(s); return bul((t) => t % p === 0 && t % q === 0, 1, 500, 1); }, () => bul((x) => Math.sin(s.q * x * D) < -1 + 1e-9, 0, 360, 1), () => s.a + s.a * Math.sin(s.w * (150 / s.w) * D)][s.kurgu - 1](), 2),
} };
module.exports = S;
