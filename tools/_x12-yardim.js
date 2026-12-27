// x12 matematik çözücülerinin (tools/solvers-matematik-x12-*.js) ortak sayısal yardımcıları: veri listesi kurma, sayma,
// kök arama, sayısal türev ve limit. Kalıp dosyalarındaki formülleri kullanmaz.
"use strict";
const yuv = (x, k = 6) => Math.round(x * 10 ** k) / 10 ** k;
// [[değer, adet], …] → veri listesi
const liste = (c) => c.flatMap(([d, n]) => Array(Math.round(n)).fill(d));
const top = (l) => l.reduce((a, b) => a + b, 0);
const ort = (l) => top(l) / l.length;
const sirala = (l) => [...l].sort((a, b) => a - b);
const med = (l) => { const s = sirala(l), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
// çeyrekler: ortanca dışarıda bırakılarak alt ve üst yarının ortancası
const ceyrek = (l) => { const s = sirala(l), h = Math.floor(s.length / 2); return [med(s.slice(0, h)), med(s), med(s.slice(s.length - h))]; };
// g(x) = 0 kökleri: ızgara taraması + ikiye bölme
const kokler = (g, a, b, n = 4000) => { const r = [], d = (b - a) / n; const ekle = (x) => { if (!r.some((y) => Math.abs(x - y) < 1e-5)) r.push(x); }; for (let i = 0; i < n; i++) { let p = a + i * d, q = p + d, u = g(p), w = g(q); if (Math.abs(u) < 1e-11) { ekle(p); continue; } if (Math.abs(w) < 1e-11) { ekle(q); continue; } if (u * w < 0) { for (let j = 0; j < 80; j++) { const m = (p + q) / 2, z = g(m); if (u * z <= 0) q = m; else { p = m; u = z; } } const x = (p + q) / 2; if (Math.abs(g(x)) < 1e-3) ekle(x); } } return r; };
const kok = (g, a, b) => kokler(g, a, b)[0];
const turev = (g, x, h = 1e-4) => (g(x + h) - g(x - h)) / (2 * h);
// tek yanlı limit: yaklaşan noktalarda doğrusal dışkestirim. yon: 1 sağdan, −1 soldan
const lim1 = (g, a, yon, h = 1e-4) => 2 * g(a + yon * h) - g(a + 2 * yon * h);
const lim = (g, a) => { const p = lim1(g, a, -1), q = lim1(g, a, 1); return Math.abs(p - q) < 1e-3 * (1 + Math.abs(p)) ? yuv((p + q) / 2, 4) : NaN; };
// en küçük / en büyük değerin yeri: ızgara + daraltma
const enb = (g, a, b, n = 2000) => { for (let t = 0; t < 6; t++) { let e = a, d = (b - a) / n; for (let i = 0; i <= n; i++) if (g(a + i * d) > g(e)) e = a + i * d; const l = Math.max(a, e - 2 * d), r = Math.min(b, e + 2 * d); a = l; b = r; n = 200; } return (a + b) / 2; };
const enk = (g, a, b, n) => enb((x) => -g(x), a, b, n);
const integral = (g, a, b, n = 4000) => { const h = (b - a) / n; let s = 0; for (let i = 0; i < n; i++) s += g(a + (i + 0.5) * h); return s * h; };
// tam sayı araması: koşulu sağlayan ilk n
const ilk = (k, a = 1, b = 100000, d = 1) => { for (let n = a; n <= b; n += d) if (k(n)) return n; return NaN; };
const uzk = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
const yakin = (a, b, e = 1e-6) => Math.abs(a - b) < e;
module.exports = { yuv, liste, top, ort, sirala, med, ceyrek, kokler, kok, turev, lim1, lim, enb, enk, integral, ilk, uzk, yakin };
