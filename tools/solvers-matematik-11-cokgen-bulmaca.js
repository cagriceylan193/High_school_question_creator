// Matematik · questions/matematik-11-cokgen-bulmaca.js için bağımsız çözümler: köşegenler tek tek sayılır, yürüyüşler adım adım
// benzetilir, bilinmeyenler tarama ile bulunur.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
const yakin = (a, b) => Math.abs(a - b) < 1e-6;
const tara = (f, bas, son, adim = 1) => { for (let i = 0; bas + i * adim <= son + 1e-9; i++) if (f(bas + i * adim)) return yuv(bas + i * adim); return NaN; };
const acıToplam = (n) => { let t = 0; for (let i = 0; i < n - 2; i++) t += 180; return t; };
// komşu olmayan köşe çiftlerini say
const kosegen = (n) => { let c = 0; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (j - i !== 1 && !(i === 0 && j === n - 1)) c++; return c; };
// dönüş dizisini tekrarlayarak başlangıç konumu ve yönüne ilk dönüşü bul: [hareket sayısı, toplam dönüş]
const yuru = (donus) => { let x = 0, y = 0, yon = 0, top = 0; for (let i = 1; i <= 5000; i++) { x += Math.cos((yon * Math.PI) / 180); y += Math.sin((yon * Math.PI) / 180); const t = donus[(i - 1) % donus.length]; yon -= t; top += t; if (i % donus.length === 0 && Math.hypot(x, y) < 1e-7 && yakin(((yon % 360) + 360) % 360 % 360, 0)) return [i, top]; } return [NaN, NaN]; };

S["mat-11-cokgen-bulmaca-kolay"] = (s) => {
  if (s.kurgu === 1) return tara((n) => kosegen(n + 1) - kosegen(n) === s.k, 3, 200);
  if (s.kurgu === 2) { const T = acıToplam(s.n) - s.x; return tara((a) => a + T === acıToplam(s.n), 1, 359); }
  if (s.kurgu === 3) { const n = tara((k) => yakin((k * s.t) % 360, 0), 1, 100) ; return yuv(n * s.a); }
  if (s.kurgu === 4) { const n = s.n; return tara((t) => { const [h] = yuru([t]); return h === n; }, 1, 179, 0.5); }
  { const n = tara((k) => k - 2 === s.T, 3, 100); return kosegen(n); }
};
S["mat-11-cokgen-bulmaca-orta"] = (s) => {
  if (s.kurgu === 1) { const n = tara((k) => { const P = [0, 1, 2].map((i) => [Math.cos((2 * Math.PI * i) / k), Math.sin((2 * Math.PI * i) / k)]); const u = [P[1][0] - P[0][0], P[1][1] - P[0][1]], v = [P[2][0] - P[0][0], P[2][1] - P[0][1]]; return Math.abs((Math.acos((u[0] * v[0] + u[1] * v[1]) / (Math.hypot(...u) * Math.hypot(...v))) * 180) / Math.PI - s.t) < 1e-6; }, 3, 100); return yuv(n * s.a); }
  if (s.kurgu === 2) { const n = tara((k) => acıToplam(2 * k) === 180 * (2 * s.n - 2), 3, 100); return kosegen(n); }
  if (s.kurgu === 3) { const P = s.a * (s.n + 2); const n = tara((k) => (3 + (k - 1)) * s.a === P, 3, 100); return yuv(acıToplam(n) / n); }
  if (s.kurgu === 4) { const q = s.k + 1 - s.u; return tara((n) => acıToplam(n) === s.u * 180 + q * 360, 3, 200); }
  { const t = 180 - 180 / s.n; const n = tara((k) => yakin(180 - (360 / k) / 2, t), 3, 100); return kosegen(n + s.c); }
};
S["mat-11-cokgen-bulmaca-zor"] = (s) => {
  if (s.kurgu === 1) return yuru([s.t])[0] * s.a;
  if (s.kurgu === 2) return yuv(yuru([s.p, s.q])[1] / 360);
  if (s.kurgu === 3) { const T = 540 * (s.n - 2); const n = tara((k) => [k - 1, k, k + 1].reduce((t, m) => t + acıToplam(m), 0) === T, 4, 200); return kosegen(n); }
  if (s.kurgu === 4) { const T = 180 * s.n - 2 * s.x; return tara((a) => acıToplam(s.n) - a + (360 - a) === T, 181, 359); }
  { const n = 2 * s.p + s.d - 2, L = (s.p - 2) * (s.p + s.d - 2) + 1; for (let a = Math.ceil((n + 2) / 2); a < n; a++) if (kosegen(n) - kosegen(a) - kosegen(n + 2 - a) === L) return kosegen(a); return NaN; }
};
const besli = (s) => [s.a, s.b, s.c, s.d, tara((e) => s.a + s.b + s.c + s.d + e === 360, 1, 359)];
const masaN = (s) => tara((n) => yakin((180 - 360 / n) / 2, 90 - 180 / s.n), 3, 100);
S["yazili-mat-11-cokgen-bulmaca"] = { parts: {
  0: (s) => yuv([() => { let n = s.n; for (let i = 0; i < s.k; i++) n++; return n; }, () => besli(s)[4], () => 360 / masaN(s), () => s.n - s.k + 1, () => tara((R) => (R - s.L) * 90 === 360, 0, 200)][s.kurgu - 1](), 4),
  1: (s) => yuv([() => acıToplam(s.n + s.k) - acıToplam(s.n), () => 180 - besli(s)[4], () => masaN(s), () => acıToplam(s.n - s.k + 1), () => 2 * s.L + 4][s.kurgu - 1](), 4),
  2: (s) => yuv([() => kosegen(s.n + s.k) - kosegen(s.n), () => { const ic = besli(s).map((t) => 180 - t); return Math.max(...ic) - Math.min(...ic); }, () => masaN(s) * s.S, () => kosegen(s.n - s.k + 1) + kosegen(s.k + 1), () => acıToplam(2 * s.L + 4)][s.kurgu - 1](), 4),
} };
module.exports = S;
