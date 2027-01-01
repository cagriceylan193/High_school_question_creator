// Matematik · questions/matematik-11-trig-sayma.js için bağımsız çözümler: kapalı formül yerine tarama ve sayma.
"use strict";
const S = {};
const RD = Math.PI / 180, esit = (a, b) => Math.abs(a - b) < 1e-9, tam = (y) => esit(y, Math.round(y));
const say = (a, b, kos) => { let c = 0; for (let i = a; i <= b; i++) if (kos(i)) c++; return c; };
const topla = (l) => l.reduce((t, x) => t + x, 0);
// [a, b) aralığında g(x) = 0 kökleri: ince ızgarada (derecenin 1/240'ı) tam değer denetimi
const kokler = (g, a, b, kapali = false) => { const l = []; for (let i = Math.round(a * 240); i <= Math.round(b * 240) - (kapali ? 0 : 1); i++) if (Math.abs(g(i / 240)) < 1e-9) l.push(i / 240); return l; };
const C = [0.5, Math.SQRT1_2, Math.sqrt(3) / 2];
S["mat-11-trig-sayma-kolay"] = (s) => {
  if (s.kurgu === 1) return say(-s.N, s.N, (b) => { for (let x = 0; x < 360; x++) { const p = b + s.a * Math.cos(x * RD), q = b + s.a * Math.cos((x + 1) * RD); if (Math.abs(p) < 1e-9 || p * q < 0) return false; } return true; });
  if (s.kurgu === 2) return say(1, s.N, (n) => { let T = 1; for (; T <= 360; T++) { let ok = true; for (let x = 0; x < 40 && ok; x++) ok = Math.abs(Math.sin(n * (x + T) * RD) - Math.sin(n * x * RD)) < 1e-9; if (ok) break; } let en = true; for (let x = 0; x < 40 && en; x++) en = Math.abs(Math.sin(n * (x + 360 / n) * RD) - Math.sin(n * x * RD)) < 1e-9; return en && 360 % n === 0 && T === 360 / n && T % s.p === 0; });
  if (s.kurgu === 3) { let c = 0; for (let k = -s.n; k <= s.n; k++) { const y = k / s.n, x = Math.sqrt(1 - y * y); if (-x < -1e-12) c++; } return c; }
  if (s.kurgu === 4) return say(1, s.N, (d) => { let e = d; while (e >= 360) e -= 360; return e < s.L; });
  return say(0, s.n - 1, (k) => { const t = (360 * k) / s.n * RD; return Math.sin(t) - Math.cos(t) > 1e-9; });
};
S["mat-11-trig-sayma-orta"] = (s) => {
  if (s.kurgu === 1) { const c = C[s.j - 1], t = Math.round(Math.asin(c) / RD); let top = 0; for (let n = 1; n <= 200; n++) { let k = 0; for (let u = 0; u <= 180 * n; u += 15) if (esit(Math.sin(u * RD), c)) k++; if (k === 2 * s.h) top += n; } return t && top; }
  if (s.kurgu === 2) { for (let a = 1; a <= 40; a++) for (let b = 1; b <= 80; b++) { const l = []; for (let y = -200; y <= 200; y++) if (Math.abs((y - b) / a) <= 1) l.push(y); if (l.length === 2 * s.a + 1 && topla(l) === (2 * s.a + 1) * s.b) return a * b; } }
  if (s.kurgu === 3) return say(1, 4 * s.L + 4, (T) => say(0, 40, (j) => T / 4 + j * T <= s.L + 1e-9) === s.K);
  if (s.kurgu === 4) { const r = []; for (let x = 0; x <= 3000; x++) if (esit(Math.sin(x * RD), Math.sin(s.a * RD))) r.push(x); return say(1, 3000, (th) => r.filter((x) => x <= th).length === s.K); }
  for (let a = s.b + 1; a < 100; a++) { const k = say(-200, 200, (y) => { let c = 0; const g = (x) => Math.abs(a * Math.sin(x * RD) - s.b) - y; const N = 7200; for (let i = 0; i < N; i++) { const p = g((i * 360) / N + 0.0123), q = g(((i + 1) * 360) / N + 0.0123); if (p * q < 0) c++; } return c === 4; }); if (k === s.K) { let m = 0; for (let x = 0; x < 360; x++) m = Math.max(m, Math.abs(a * Math.sin(x * RD) - s.b)); return Math.round(m); } }
};
const PQ = [[1, 5], [1, 9], [3, 7], [5, 9], [3, 11], [1, 13], [7, 11], [5, 13], [5, 1], [9, 1], [7, 3], [9, 5]];
S["mat-11-trig-sayma-zor"] = (s) => {
  if (s.kurgu === 1) { const [p, q] = PQ[s.i - 1], a = s.g * p, b = s.g * q; return say(0, s.L, (t) => esit(Math.sin((2 * Math.PI * t) / a), 1) && esit(Math.sin((2 * Math.PI * t) / b), 1)); }
  if (s.kurgu === 2) { let c = 0; for (let k = -100; k <= 100; k++) { const u = (k * s.m - s.b) / s.a; if (u < -1 || u > 1) continue; c += new Set([Math.asin(u) / RD, 180 - Math.asin(u) / RD].map((x) => Math.round((((x % 360) + 360) % 360) * 1e6))).size; } return c; }
  if (s.kurgu === 3) { let lo = Infinity, hi = -Infinity; for (let i = 0; i <= 200000; i++) { const u = -1 + i / 100000, y = s.a * u * u + s.b * u + s.c; lo = Math.min(lo, y); hi = Math.max(hi, y); } return say(-500, 500, (k) => k >= lo - 1e-9 && k <= hi + 1e-9); }
  if (s.kurgu === 4) { const c = [0.5, -0.5, Math.SQRT1_2, Math.sqrt(3) / 2][s.j - 1]; let k = 0; for (let u = 0; u < 360 * s.n; u += 15) if (esit(Math.sin(u * RD), c) && u > 90 * s.n && u < 270 * s.n) k++; return k; }
  return say(1, s.N, (t) => { const h = s.r + s.d + s.r * Math.sin(30 * t * RD); return h > s.r + s.d + 1e-9 && tam(h); });
};
S["yazili-mat-11-trig-sayma"] = { parts: (() => {
  const isik = (s) => { const l = []; for (let i = 0; i < 100000; i++) l.push(s.a * Math.sin((i * 360 / 100000) * RD) ** 2 + s.b); return l; };
  const dalga = (s, t) => 150 + s.d * Math.sin((30 / s.m) * t * RD);
  const kon = (s, n) => (n * s.d) % 360;
  const mut = (s) => kokler((x) => Math.abs(Math.cos(s.n * x * RD)) - C[s.j - 1], 0, 90 * s.m, true);
  const kosk = (s) => { const l = []; for (let k = -2 * s.n; k <= 2 * s.n; k++) { const u = k / s.n; if (Math.abs(u) > 1) continue; const t = Math.acos(u) / RD; l.push(Math.abs(u) === 1 ? [t] : [t, 360 - t]); } return l; };
  return {
    0: (s) => [() => { const l = isik(s); return Math.round(Math.max(...l) - Math.min(...l)); }, () => s.m * 12, () => { let a = 0; for (let i = 1; i <= s.N; i++) a = (a + s.d) % 360; return a; }, () => { const g = (x) => Math.abs(Math.cos(s.n * x * RD)); for (let i = 1; i <= 360 * 10; i++) { const T = i / 10; let ok = true; for (let x = 0; x < 50 && ok; x++) ok = Math.abs(g(x + T) - g(x)) < 1e-9; if (ok) return T; } }, () => kosk(s).length][s.kurgu - 1](),
    1: (s) => [() => { const l = isik(s), lo = Math.min(...l), hi = Math.max(...l); return say(-200, 200, (k) => k >= lo - 1e-6 && k <= hi + 1e-6); }, () => say(0, s.L, (t) => esit(dalga(s, t), 150 + s.d)), () => { let n = 1; while (kon(s, n) !== 0) n++; return n; }, () => mut(s).length, () => kosk(s).filter((l) => l.length === 2).length][s.kurgu - 1](),
    2: (s) => [() => { let t = 0; for (let k = 0; k <= s.a; k++) { const r = Math.asin(Math.sqrt(k / s.a)) / RD; t += new Set([r, 180 - r, 180 + r, 360 - r].map((x) => Math.round((((x % 360) + 360) % 360) * 1e6) % 360000000)).size; } return t; }, () => say(0, s.L, (t) => dalga(s, t) >= 150 + s.d / 2 - 1e-9), () => say(1, s.N, (n) => kon(s, n) % 90 === 0), () => Math.round(topla(mut(s))), () => Math.round(topla(kosk(s).flat()))][s.kurgu - 1](),
  };
})() };
module.exports = S;
