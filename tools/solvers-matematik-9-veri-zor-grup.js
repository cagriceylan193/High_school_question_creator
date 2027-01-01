// Matematik · 9. sınıf zor veri (questions/matematik-9-veri-zor-grup.js) için bağımsız çözümler: gruplanmış
// veride her kişiyi sınıf orta değeriyle tek tek listeleyip ortalama ve ortancayı bulur; dönüşümlerde örnek bir
// veri kümesi kurup dönüştürür; koşullu sorularda bütün olası sayı listelerini tarar.
"use strict";
const S = {};
const r = (v) => Math.round(v * 1e9) / 1e9;
const ort = (a) => a.reduce((p, q) => p + q, 0) / a.length;
const sirala = (a) => a.slice().sort((p, q) => p - q);
const liste = (s, f5) => { const fr = [s.f1, s.f2, s.f3, s.f4, f5 ?? s.f5], L = []; fr.forEach((fi, i) => { for (let k = 0; k < fi; k++) L.push(s.s0 + 10 * i + 4.5); }); return L; };
S["mat-9-gruplanmis-veri"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return r(ort(liste(s)));
  if (k === 2) { const L = liste(s); return r((100 * L.filter((v) => v >= s.s0 + 30).length) / L.length); }
  if (k === 3) { const L = sirala(liste(s)), med = L[(L.length - 1) / 2]; return med - 4.5; }
  if (k === 4) { for (let a = 0; a <= 30; a++) if (Math.abs(ort(liste(s, a)) - s.M) < 1e-9) return a; return NaN; }
  let c = 0; [s.f1, s.f2, s.f3, s.f4, s.f5].forEach((fi, i) => { for (let j = 0; j < fi; j++) { const v = s.s0 + 10 * i + (10 * (j + 0.5)) / fi; if (v < s.s0 + 25) c++; } }); return c;
};
S["mat-9-veri-donusum"] = (s) => {
  const k = s.kurgu || 1;
  const ceyrek = (a) => { const L = sirala(a), n = L.length, alt = L.slice(0, Math.floor(n / 2)), ust = L.slice(Math.ceil(n / 2)), md = (b) => (b.length % 2 ? b[(b.length - 1) / 2] : (b[b.length / 2 - 1] + b[b.length / 2]) / 2); return md(ust) - md(alt); };
  if (k === 1) { const D = [s.m - s.Q, s.m - s.Q / 2, s.m, s.m + s.Q / 2, s.m + s.Q]; const Y = D.map((v) => v + s.k); return r(ort(Y) + ceyrek(Y) * (s.Q / ceyrek(D))); }
  if (k === 2) { const D = [0, 1, 2, 3, 4, 5, 6, 7].map((i) => 10 + i * 3), q0 = ceyrek(D), Y = D.map((v) => s.c * v + s.d); return r((ceyrek(Y) / q0) * s.Q); }
  if (k === 3) { const D = [s.C - 4, s.C - 1, s.C, s.C + 2, s.C + 3]; return r(ort(D.map((c) => 1.8 * c + 32))); }
  if (k === 4) { const Y = [s.Lo, s.m, s.Up, s.m - s.a, s.m + s.a]; return Math.max(...Y) - Math.min(...Y); }
  for (let m0 = -500; m0 <= 500; m0++) if (2 * m0 - s.d === s.Y) return m0; return NaN;
};
S["mat-9-ortalama-kosul"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const T = 5 * s.m; let best = -Infinity; for (let a = 1; a < s.d; a++) for (let b = a + 1; b < s.d; b++) for (let c = s.d + 1; c < T; c++) { const e = T - a - b - s.d - c; if (e > c && e > best) best = e; } return best; }
  if (k === 2) { let best = -Infinity; for (let a = 1; a < 60; a++) for (let b = a + 1; b < 60; b++) for (let d = b + 1; d < s.e; d++) for (let c = d + 1; c < s.e; c++) if (a + b + d + c + s.e === s.S5 && d > best) best = d; return best; }
  if (k === 3) { for (let n = -200; n <= 400; n += 2) { let t = 0; for (let i = 0; i < 7; i++) t += n + 2 * i; if (t === s.S) return n + 12; } return NaN; }
  if (k === 4) { for (let x = s.v5 + 1; x < 500; x++) { const L = sirala([s.v1, s.v2, s.v3, s.v4, s.v5, x]); if (Math.abs(ort(L) - (L[2] + L[3]) / 2) < 1e-9) return x; } return NaN; }
  return (s.n + 1) * (s.m + s.u) - s.n * s.m;
};
module.exports = S;
