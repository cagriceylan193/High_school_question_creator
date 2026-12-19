// Matematik · Üstel ve logaritmik fonksiyonlar (questions/matematik-logaritma.js) için bağımsız çözümler:
// logaritmayı üsleri tek tek deneyerek bulur, büyümeyi adım adım uygular, basamak sayısını BigInt ile sayar.
"use strict";
const S = {};
const eq = (x, y) => Math.abs(x - y) < 1e-9;
const kesir = (v) => { for (let q = 1; q <= 5000; q++) { const p = Math.round(v * q); if (Math.abs(p / q - v) < 1e-9) return p / q; } return v; };
// b^y = N olan y'yi (kesirli olabilir) payda 1..6 ile dener
const logBul = (b, N) => { for (let q = 1; q <= 6; q++) for (let p = -60; p <= 60; p++) if (eq(Math.pow(b, p / q), N)) return p / q; return NaN; };
const dene = (f, alt = -500, ust = 20000) => { for (let i = alt; i <= ust; i++) if (f(i)) return i; return NaN; };
S["mat-ayt-log-deger"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return logBul(s.b, s.N);
  if (k === 2) return logBul(s.b, 1 / s.N);
  if (k === 3) return logBul(10, s.M) + logBul(10, Math.pow(10, -s.k));
  if (k === 4) return kesir(logBul(s.b, s.N));
  return logBul(0.5, s.N);
};
S["mat-ayt-log-ozellik"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return logBul(10, s.a * s.b);
  if (k === 2) return logBul(s.b, s.A / s.c);
  if (k === 3) return logBul(s.b, Math.pow(s.N, s.k));
  if (k === 4) return Math.round(s.c * (Math.log(s.b) / Math.log(s.a)) * (Math.log(s.a) / Math.log(s.b)) * 1e9) / 1e9;
  return Math.round(Math.pow(s.b, Math.log(s.n) / Math.log(s.b)) * 1e9) / 1e9;
};
S["mat-ayt-log-denklem"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return dene((x) => x + s.a > 0 && eq(Math.log2(x + s.a), s.n));
  if (k === 2) return dene((x) => 2 * x - s.c > 0 && eq(Math.log(2 * x - s.c) / Math.log(s.b), s.n));
  if (k === 3) return dene((x) => 3 ** (x - s.a) === s.N, -20, 50);
  if (k === 4) return dene((x) => x > 0 && eq(Math.log2(x) + 2, s.n), 1);
  return dene((x) => x - s.c > 0 && eq(Math.log10(x - s.c), s.n));
};
S["mat-ayt-ustel-buyume"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { let n = s.N0; for (let t = s.t; t <= s.T0; t += s.t) n *= 2; return n; }
  if (k === 2) { let m = s.m; for (let t = s.t; t <= s.T0; t += s.t) m /= 2; return m; }
  if (k === 3) { let p = s.P; for (let y = 0; y < 2; y++) p += (p * s.p) / 100; return Math.round(p * 1e6) / 1e6; }
  if (k === 4) { let n = 1, h = 0; while (n < s.R) { n *= 2; h += s.t; } return h; }
  let p = s.P; for (let y = 0; y < s.k; y++) p /= 2; return p;
};
S["mat-ayt-basamak-log"] = (s) => {
  const k = s.kurgu || 1;
  const b = [2n, 3n, 5n, 6n, 4n][k - 1];
  return String(b ** BigInt(s.n)).length;
};
S["mat-ayt-ustel-fonksiyon"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const f = (x) => s.b ** x; return f(s.n) + f(0); }
  if (k === 2) { // a = 2 seçip p = log_2 m, q = log_2 n ile dene
    const p = Math.log2(s.m), q = Math.log2(s.n); return Math.round(2 ** (p + q) * 1e9) / 1e9; }
  if (k === 3) { const f = (x) => s.b ** x; return f(1.7 + s.k) / f(1.7); }
  if (k === 4) return dene((x) => s.b ** x === s.N, 0, 50);
  return kesir(s.b ** -s.n);
};
module.exports = S;
