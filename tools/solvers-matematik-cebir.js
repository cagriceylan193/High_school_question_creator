// Matematik · Denklemler ve çarpanlara ayırma (questions/matematik-cebir.js) için bağımsız çözümler:
// denklemleri tam sayıları tek tek deneyerek çözer, özdeşlik sorularında sayıları bularak doğrudan hesaplar.
"use strict";
const S = {};
const eq = (x, y) => Math.abs(x - y) < 1e-9;
const dene = (f, alt = -500, ust = 500) => { for (let i = alt; i <= ust; i++) if (f(i)) return i; return NaN; };
const kokler = (b, c) => { const k = []; for (let x = -200; x <= 200; x++) if (x * x + b * x + c === 0) k.push(x); return k; };
S["mat-tyt-birinci-derece-denklem"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return dene((x) => s.a * x + s.b === s.c);
  if (k === 2) return dene((x) => s.a * (x - s.b) === s.c);
  if (k === 3) return dene((x) => s.a * x - s.b === s.c * x + s.d);
  if (k === 4) { for (let x = -200; x <= 200; x++) for (let y = -200; y <= 200; y++) if (x + y === s.s && x - y === s.f) return x; return NaN; }
  return dene((x) => s.a * x - s.b === s.c);
};
S["mat-tyt-carpanlara-ayirma"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return s.a * s.a - s.b * s.b;
  if (k === 2) { // a ile b'yi bul (a + b = s, ab = c), sonra karelerini topla
    const [u, v] = kokler(-s.s, s.c); return u * u + v * v; }
  if (k === 3) { // x − 1/x = t'nin pozitif kökünü sayısal bul, sonra hesapla
    let lo = 1, hi = 100; for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (m - 1 / m < s.t) lo = m; else hi = m; }
    const x = (lo + hi) / 2; return Math.round((x * x + 1 / (x * x)) * 1e6) / 1e6; }
  if (k === 4) return (s.k * s.k - s.a * s.a) / (s.k - s.a);
  return (s.n + s.k) * (s.n + s.k) - s.n * s.n;
};
S["mat-tyt-ikinci-derece"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return kokler(-s.s, s.p).reduce((a, b) => a + b, 0);
  if (k === 2) return Math.max(...kokler(-s.s, s.p));
  if (k === 3) return kokler(-s.s, s.p).find((r) => r !== s.r);
  if (k === 4) { for (let b = -100; b <= 100; b++) for (let c = -200; c <= 200; c++) { const kk = kokler(b, c); if (kk.length === 2 && kk.includes(s.r) && kk.includes(s.t)) return c; } return NaN; }
  return dene((x) => x * (x + s.k) === s.A, 1, 500);
};
module.exports = S;
