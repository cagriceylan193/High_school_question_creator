// Matematik · 9. sınıf cebirsel modelleme ve özdeşlikler (questions/matematik-9-cebir-model-zor.js) için bağımsız
// çözümler: bilinmeyen deneme ile taranır, alanlar birim kareler sayılarak ölçülür.
"use strict";
const S = {};
const ara = (f, lo = 0, hi = 3000, adim = 1) => { for (let v = lo; v <= hi; v += adim) if (f(v)) return v; return NaN; };
// (xmax × ymax) dikdörtgeninde orta noktası koşulu sağlayan birim kare sayısı
const birim = (w, h, f) => { let c = 0; for (let i = 0; i < w; i++) for (let j = 0; j < h; j++) if (f(i + 0.5, j + 0.5)) c++; return c; };
const kare = (s) => birim(s, s, () => true);

S["mat-9-denklem-model-zor"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) { const x = ara((v) => 4 * v + 4 * (v + 2 * s.w) === s.P); return kare(x + 2 * s.w); }
  if (kk === 2) { const x = ara((v) => 2 * v + s.a + v + s.b + 3 * v - s.c === 180); return Math.max(2 * x + s.a, x + s.b, 3 * x - s.c); }
  if (kk === 3) { const x = ara((v) => 3 * v - s.a === v + s.b); return birim(x + s.b, x + s.e, () => true); }
  if (kk === 4) { let en = 0; for (let x = 1; x < 500; x++) if (2 * (x + x + s.a) <= s.Lm) en = Math.max(en, x * (x + s.a)); return en; }
  const x = ara((v) => v + (2 * v - s.a) + (v + s.b) === s.Lc);
  const p = [x, 2 * x - s.a, x + s.b].sort((a, b) => a - b);
  return p[2] - p[0];
};

S["mat-9-ozdeslik-hesap"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) return ara((a) => a > 2 * s.w && a * a - (a - 2 * s.w) * (a - 2 * s.w) === s.Ar);
  if (kk === 2) return ara((n) => n > s.dd && (n + s.dd) * (n - s.dd) === s.N);
  if (kk === 3) { const n = ara((v) => birim(v + s.kk, v + s.kk, (x, y) => x > v || y > v) === s.D, 1, 200); return kare(n + s.kk); }
  if (kk === 4) { const b = ara((v) => v * (v + s.d) === s.Ar, 1); return Math.hypot(b, b + s.d); }
  const k = ara((v) => v * v + (v + 2 * s.d) * (v + 2 * s.d) === s.S, 1);
  return 4 * (k + 2 * s.d);
};

// --- açık uçlu ---
const am = (s) => [() => birim(s.m, s.a, () => true), () => kare(s.m) + kare(s.a), () => kare(s.m + s.a), () => ara((x) => kare(x + s.a) - kare(x) === s.S, 1)];
const kg = (s) => {
  const gor = (x, y) => x < s.a - s.b && y < s.a - s.b;
  return [() => birim(s.a, s.a, gor), () => kare(s.a) - birim(s.a, s.a, gor), () => birim(s.a, s.a, (x, y) => x > s.a - s.b && y > s.a - s.b), () => ara((y) => y > s.b && birim(y, y, (i, j) => i < y - s.b && j < y - s.b) === s.n * s.n, 1, 200)];
};
const yol = (s) => {
  const t = s.g + 2 * s.w, m = () => birim(t, t, (x, y) => x < s.w || x > s.w + s.g || y < s.w || y > s.w + s.g);
  return [() => ara((v) => v - 2 * s.w === s.g), m, () => m() * s.c, () => ara((y) => (y + 2 * s.w) * (y + 2 * s.w) - y * y === s.S2, 1)];
};
const kr = (s) => {
  const u = s.a + s.b, karo = (x, y) => (x < s.a && y < s.b) || (x > s.a && y < s.a) || (x > s.b && y > s.a) || (x < s.b && y > s.b);
  const d = birim(u, u, karo);
  return [() => kare(u), () => kare(u) - d, () => d, () => ara((A) => 4 * A === s.s * s.s - s.t * s.t, 1)];
};
const lv = (s) => {
  const alan = birim(s.a, s.a, (x, y) => !(x > s.a - s.b && y < s.b));
  return [() => alan, () => alan / (s.a - s.b), () => 2 * (alan / (s.a - s.b) + (s.a - s.b)), () => ara((p) => p > s.d && kare(p) - kare(p - s.d) === s.S, 1)];
};
S["yazili-mat-9-ozdeslik-alan"] = { parts: Object.fromEntries([0, 1, 2, 3].map((k) => [k, (s) => [am, kg, yol, kr, lv][(s.kurgu || 1) - 1](s)[k]()])) };
module.exports = S;
