// Matematik · Maarif 11 istatistik: serpme diyagramı, eğilim doğrusu, korelasyon (questions/matematik-11-istatistik.js)
// için bağımsız çözümler: noktaları tek tek tarayıp koşula uyanları seçer, eğilim doğrusunu çizilen iki ucundan kurup
// tahmin yapar (ters soruda x'i 0,01 adımla tarar), Pearson katsayısını tanımından (ortalama, sapma, kareler toplamı) hesaplar.
"use strict";
const S = {};
const nok = (s, n = 6) => { const p = []; for (let i = 1; i <= n; i++) p.push([s["x" + i], s["y" + i]]); return p; };
const topla = (a) => a.reduce((x, y) => x + y, 0);

S["mat-11-serpme-okuma"] = (s) => {
  const k = s.kurgu || 1, p = nok(s);
  if (k === 1) { const sec = p.filter(([x]) => x > s.t); return topla(sec.map((q) => q[1])) / sec.length; }
  if (k === 2) { const esik = 19 + 2 * s.t; return topla(p.filter(([x]) => x < esik).map((q) => q[1])); }
  if (k === 3) { const yeni = p.reduce((a, b) => (b[0] < a[0] ? b : a)), eski = p.reduce((a, b) => (b[0] > a[0] ? b : a)); return yeni[1] - eski[1]; }
  if (k === 4) return p.filter(([, y]) => y < s.u).length;
  return topla(p.filter(([, y]) => y > s.s).map((q) => q[0]));
};

S["mat-11-egilim-dogrusu"] = (s) => {
  const k = s.kurgu || 1;
  const egim = (s.Ly1 - s.Ly0) / (s.Lx1 - s.Lx0), L = (x) => s.Ly0 + egim * (x - s.Lx0);
  if (k === 1 || k === 3) return L(s.a);
  if (k === 2) return L(s.q);
  if (k === 4) { for (let i = 0; i <= 2000; i++) { const x = i / 100; if (Math.abs(L(x) - s.P) < 1e-9) return x; } return NaN; }
  return egim;
};

S["mat-11-korelasyon-katsayisi"] = (s) => {
  const p = nok(s, 5), n = p.length;
  const mx = topla(p.map((q) => q[0])) / n, my = topla(p.map((q) => q[1])) / n;
  const sxy = topla(p.map(([x, y]) => (x - mx) * (y - my))), sxx = topla(p.map(([x]) => (x - mx) ** 2)), syy = topla(p.map(([, y]) => (y - my) ** 2));
  return Math.round((sxy / Math.sqrt(sxx * syy)) * 1e9) / 1e9;
};

module.exports = S;
