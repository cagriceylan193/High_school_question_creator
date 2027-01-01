// Matematik · questions/matematik-11-trig-denklem.js için bağımsız çözümler: açı taraması, sayma, ikiye bölme ve benzetme.
"use strict";
const S = {};
const RD = Math.PI / 180;
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
const U = [[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [8, 15, 17], [15, 8, 17], [7, 24, 25], [24, 7, 25], [20, 21, 29], [21, 20, 29], [12, 35, 37], [35, 12, 37], [9, 40, 41], [40, 9, 41], [28, 45, 53], [45, 28, 53], [33, 56, 65], [56, 33, 65]];
const sinD = (x) => Math.sin(x * RD), cosD = (x) => Math.cos(x * RD), tanD = (x) => Math.tan(x * RD);
// [a, b] aralığında işaret değiştiren kök
const ikile = (g, a, b) => { const sa = Math.sign(g(a)); for (let i = 0; i < 100; i++) { const m = (a + b) / 2; if (Math.sign(g(m)) === sa) a = m; else b = m; } return (a + b) / 2; };
// [a, b) aralığında sürekli g'nin kökleri
const kokler = (g, a, b, h = 0.37) => { const l = []; let x = a - 0.0113; while (x < b) { const y = Math.min(x + h, b - 1e-7); if (g(x) * g(y) < 0) l.push(ikile(g, x, y)); if (y >= b - 1e-7) break; x = y; } return l.filter((t) => t > a - 1e-6); };
const tamSay = (kosul) => { let n = 0; for (let x = 0; x < 360; x++) if (kosul(x)) n++; return n; };
const top = (l) => l.reduce((t, x) => t + x, 0);

S["mat-11-trig-denklem-kolay"] = (s) => {
  if (s.kurgu === 1) { const h = sinD(s.a); let n = 0; for (let i = 0; i < 36000; i++) if (sinD((i + 0.5) / 100) >= h) n++; return n / 100; }
  if (s.kurgu === 2) { const l = [s.d + s.m, 4 * s.d + s.m, -s.m, 3 * s.d + s.m, -2 * s.d - s.m].map((t) => 90 + s.s * t); return l.reduce((e, x) => (sinD(x) < sinD(e) ? x : e)); }
  if (s.kurgu === 3) { const g = (x) => Math.log(tanD(s.p * x + s.a) * tanD(s.q * x + s.b)), ust = Math.min((90 - s.a) / s.p, (90 - s.b) / s.q); return yuv(ikile(g, 0, ust - 1e-9), 5); }
  if (s.kurgu === 4) return yuv(Math.max(...kokler((x) => sinD(x) + cosD(s.a), 0, 360)), 5);
  { const x = ikile((t) => s.a * sinD(t) - s.b * cosD(t), 0, 90); return sinD(x) ** 2; }
};
S["mat-11-trig-denklem-orta"] = (s) => {
  if (s.kurgu === 1) return tamSay((x) => cosD(x) < -cosD(s.a) - 1e-9);
  if (s.kurgu === 2) { const t = tanD([45, 60, 30, 135, 120, 150][s.j - 1]); let T = 0; for (let x = 180 * s.m; x < 180 * (s.m + s.n); x++) if (Math.abs(cosD(x)) > 1e-9 && Math.abs(sinD(x) * tanD(x) - t * sinD(x)) < 1e-9) T += x; return T; }
  if (s.kurgu === 3) { let T = 0; for (let i = 0; i < 2160; i++) { const x = i / 6, u = (s.p * x - s.a) * RD, w = (x + s.b) * RD; if (Math.abs(Math.sin(u)) < 1e-9 || Math.abs(Math.sin(w)) < 1e-9) continue; if (Math.abs(Math.cos(u) / Math.sin(u) - Math.cos(w) / Math.sin(w)) < 1e-9) T += x; } return yuv(T, 4); }
  if (s.kurgu === 4) { const [, b, h] = U[s.i - 1], d = (2 * b) / h; const k = ikile((t) => { const a = Math.asin(t); return Math.hypot(Math.cos(a) - Math.cos(Math.PI - a), Math.sin(a) - Math.sin(Math.PI - a)) - d; }, 0, 1 - 1e-12); return s.s * k; }
  { const [a, , h] = U[s.i - 1], x = 45 + 1e-9, t = ikile((y) => sinD(y) - a / h, x, 90); return Math.sqrt(1 - 2 * sinD(t) * cosD(t)) + s.a * cosD(t); }
};
const obeb = (a, b) => (b ? obeb(b, a % b) : a);
S["mat-11-trig-denklem-zor"] = (s) => {
  if (s.kurgu === 1) { const N = (s.a - s.b) * (s.a + s.b); let n = 0; for (let k = 0; k < N; k++) { const x = (2 * Math.PI * k) / N; if (Math.abs(Math.cos(s.a * x) - Math.cos(s.b * x)) < 1e-8) n++; } return n; }
  if (s.kurgu === 2) return tamSay((x) => sinD(x) >= sinD(s.a) - 1e-9 && cosD(x) <= -sinD(s.b) + 1e-9);
  if (s.kurgu === 3) { const g = (x) => s.m * s.k * sinD(x) ** 2 - (s.m * s.l + s.n * s.k) * sinD(x) * cosD(x) + s.n * s.l * cosD(x) ** 2; const l = kokler(g, 0, 90, 0.05); if (l.length !== 2) return NaN; return top(l.map((x) => sinD(x) ** 2)); }
  if (s.kurgu === 4) { let T = 0; for (let n = 1; n <= s.N; n++) T += s.a * cosD(60 * n) + s.b; return yuv(T, 4); }
  { const g = (t) => cosD((360 * t) / s.T) - cosD((360 * t) / s.T - (360 * s.j) / s.N); const l = kokler(g, 1e-4, 2 * s.T, s.T / 997); return yuv(l[1], 2); }
};
S["yazili-mat-11-trig-denklem"] = { parts: (() => {
  const yuk = (s, t) => s.r / 2 + s.r * cosD((360 * t) / s.T);
  const ucuncu = (s) => ikile((x) => s.A * sinD(x) ** 2 + s.B * cosD(x) ** 2 - s.C, 0, 90);
  const hepsi = (s, ust) => kokler((x) => s.A * sinD(x) ** 2 + s.B * cosD(x) ** 2 - s.C, 0, ust);
  // II. bölgede |tan x| > 1: x, (90°, 135°) aralığında
  const x2 = (s) => ikile((x) => tanD(x) + 1 / tanD(x) + (s.p * s.p + s.q * s.q) / (s.p * s.q), 90 + 1e-7, 135);
  return {
    0: (s) => [
      () => { let m = 0; for (let i = 0; i < 3600; i++) m = Math.max(m, -yuk(s, (i * s.T) / 3600)); return yuv(m, 3); },
      () => sinD(ucuncu(s)) ** 2,
      () => { const x = x2(s); return sinD(x) * cosD(x); },
      () => yuv(ikile((y) => sinD(y) - sinD(s.a), 0, 90), 4),
      () => { let d = s.a; for (let i = 0; i < s.t; i++) d = (d + s.w) % 360; return d; },
    ][s.kurgu - 1](),
    1: (s) => [
      () => { const N = 36000; let n = 0; for (let i = 0; i < N; i++) if (yuk(s, ((i + 0.5) * s.T) / N) < 0) n++; return yuv((n * s.T) / N, 2); },
      () => yuv(Math.max(...hepsi(s, 360)), 4),
      () => tanD(x2(s)),
      () => yuv(ikile((y) => cosD(y) + cosD(s.b), 0, 90), 4),
      () => { for (let k = 1; k < 100000; k++) { const x = s.a + (s.w * k) / 100; if (Math.abs(cosD(x) - sinD(x)) < 1e-9) return k / 100; } return NaN; },
    ][s.kurgu - 1](),
    2: (s) => [
      () => { let n = 0, once = yuk(s, 0); for (let i = 1; i <= 60 * s.M * 100; i++) { const y = yuk(s, i / 100 + 0.0013); if (once >= 0 && y < 0) n++; once = y; } return n; },
      () => hepsi(s, 360 * s.n).length,
      () => sinD(x2(s)) ** 2,
      () => yuv(kokler((x) => sinD(x) * cosD(s.c) - cosD(x) * sinD(s.c), 0, 360)[0], 4),
      () => { const N = 3600 * s.M; let n = 0; for (let i = 0; i < N; i++) { const x = s.a + (360 * s.M * (i + 0.5)) / N; if (sinD(x) > cosD(x)) n++; } return yuv((n * 360 * s.M) / N / s.w, 1); },
    ][s.kurgu - 1](),
  };
})() };
module.exports = S;
