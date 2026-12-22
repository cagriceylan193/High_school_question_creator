// Matematik · 9. sınıf çubuklarla üçgen ve sihirli kare (questions/matematik-9-cubuk-sihirli.js) için bağımsız
// çözümler: olası üçüncü kenarları ve üçlüleri tek tek deneyerek; sihirli karede satır, sütun ve köşegen denklemlerini
// eksik kutu için deneme yoluyla çözerek.
"use strict";
const S = {};
const ucgen = (x, y, z) => x + y > z && x + z > y && y + z > x;
S["mat-9-ucgen-cubuk"] = (s) => {
  const kk = s.kurgu || 1;
  const c = []; for (let k = 1; k <= 100; k++) if (ucgen(s.a, s.b, k)) c.push(k);
  if (kk === 1) return c.length;
  if (kk === 2) return Math.max(...c);
  if (kk === 3) return c.reduce((t, k) => t + k, 0);
  if (kk === 4) { let n = 0; for (let x = 1; x <= s.n; x++) for (let y = x + 1; y <= s.n; y++) for (let z = y + 1; z <= s.n; z++) if (ucgen(x, y, z)) n++; return n; }
  return c.filter((k) => k >= Math.max(s.a, s.b) && k * k > s.a * s.a + s.b * s.b).length;
};
// kare: dizi (9 hücre), boş = null; tüm satır/sütun/köşegen toplamları eşit olacak biçimde soru hücresini dene
const cizgiler = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];
const tam = (v) => [v.c - v.b, v.c + v.a + v.b, v.c - v.a, v.c - v.a + v.b, v.c, v.c + v.a - v.b, v.c + v.a, v.c - v.a - v.b, v.c + v.b];
const tutarli = (h) => { const t = cizgiler.map((l) => l.reduce((s, i) => s + h[i], 0)); return t.every((x) => x === t[0]); };
const coz = (v, soru) => { const h = tam(v); for (let x = -200; x <= 200; x++) { const k = h.slice(); k[soru] = x; if (tutarli(k)) return x; } return NaN; };
S["mat-9-sihirli-kare"] = (s) => {
  const kk = s.kurgu || 1, h = tam(s);
  if (!tutarli(h)) return NaN;
  if (kk === 1) return coz(s, 0);
  if (kk === 2) return h[0] + h[1] + h[2];
  if (kk === 3) return h.reduce((t, x) => t + x, 0);
  if (kk === 4) return coz(s, 4);
  return coz(s, 6);
};
module.exports = S;
