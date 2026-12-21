// Matematik · AYT diziler ve logaritma uygulamaları (questions/matematik-diziler2.js) için bağımsız çözümler:
// diziler terim terim kurulup toplanır, logaritmalar Math.log10 ve Math.log2 ile hesaplanır.
"use strict";
const S = {};
const kesir = (v) => { for (let q = 1; q <= 400; q++) { const p = Math.round(v * q); if (Math.abs(p / q - v) < 1e-7) return p / q; } return v; };
const yakin = (v) => (Math.abs(v - Math.round(v)) < 1e-6 ? Math.round(v) : v);

S["mat-ayt-dizi-toplam-terim"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const Sn = (n) => s.a * n * n + s.b * n; return Sn(s.k) - Sn(s.k - 1); }
  if (k === 2) { const Sn = (n) => s.c ** n - 1; return Sn(s.k) - Sn(s.k - 1); }
  if (k === 3) { const Sn = (n) => s.a * n * n + s.b * n, t = [1, 2, 3].map((n) => Sn(n) - Sn(n - 1)); return t[1] - t[0]; }
  if (k === 4) { // ortanca terim v, fark rastgele bir d: terimleri tek tek üretip toplar
    const d = 3, n = s.n, orta = (n + 1) / 2; let t = 0; for (let i = 1; i <= n; i++) t += s.v + (i - orta) * d; return t; }
  const q = s.q, a1 = s.a3 / (q * q); let p = 1; for (let i = 0; i < 5; i++) p *= a1 * q ** i; return yakin(p);
};
S["mat-ayt-log-uygulama"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return yakin(-Math.log10(10 ** -s.k));
  if (k === 2) return yakin(10 ** -s.p1 / 10 ** -s.p2);
  if (k === 3) { const I = (L) => 10 ** (L / 10); return yakin(I(s.L2) / I(s.d1v)); }
  if (k === 4) { const A = (M) => 10 ** M; return yakin(A(s.m2) / A(s.m1)); }
  return yakin(s.T0 * Math.log2(s.K2));
};
module.exports = S;
