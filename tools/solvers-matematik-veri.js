// Matematik · Veri ve istatistik (questions/matematik-veri.js) için bağımsız çözümler:
// veriyi diziye koyar, sıralar, sayar; problemlerde toplamları tek tek kurar.
"use strict";
const S = {};
const top = (d) => d.reduce((a, b) => a + b, 0);
const ort = (d) => top(d) / d.length;
const ortanca = (d) => { const s = d.slice().sort((a, b) => a - b), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const tepe = (d) => { const c = new Map(); d.forEach((v) => c.set(v, (c.get(v) || 0) + 1)); let en = null; for (const [v, k] of c) if (en === null || k > c.get(en)) en = v; return en; };
S["mat-tyt-aritmetik-ortalama"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return ort([s.v4, s.v1, s.v5, s.v3, s.v2]);
  if (k === 2) { for (let d = 0; d <= 100; d++) if (ort([s.a, s.b, s.c, d]) === s.o) return d; return NaN; }
  if (k === 3) return ort([...new Array(s.n).fill(s.o), s.y]);
  if (k === 4) return ort([...new Array(s.m).fill(s.a), ...new Array(s.n).fill(s.b)]);
  const d = new Array(s.n - 1).fill(0); d.push(0); const toplam = s.n * s.o; return (toplam - s.y) / (s.n - 1);
};
S["mat-tyt-ortanca-tepe"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return ortanca([s.v2, s.v5, s.v3, s.v1, s.v4]);
  if (k === 2) return ortanca([s.v4, s.v1, s.v6, s.v3, s.v5, s.v2]);
  if (k === 3) return tepe([s.a, s.b, s.c, s.b, s.a, s.c, s.b, s.a, s.b, s.c]);
  if (k === 4) { const d = [s.v3, s.v5, s.v1, s.v4, s.v2]; return Math.max(...d) - Math.min(...d); }
  const d = [s.v2, s.v5, s.v1, s.v4, s.v3]; return ort(d) - ortanca(d);
};
S["mat-tyt-ortalama-problem"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return (2 * s.d) / (s.d / s.v1 + s.d / s.v2);
  if (k === 2) { for (let n = 0; n <= 100; n++) if (ort([...new Array(s.n).fill(s.o), n]) === s.o + s.h) return n; return NaN; }
  if (k === 3) { const d = []; for (let i = 0; i < s.n; i++) d.push(s.a + i); return ort(d); }
  if (k === 4) { for (let y = 0; y <= 150; y++) if ((s.n * s.o - y) / (s.n - 1) === s.o - s.k) return y; return NaN; }
  const d = [...new Array(s.p).fill(s.a), ...new Array(s.q).fill(s.b), ...new Array(s.r).fill(s.c)]; return ort(d);
};
module.exports = S;
