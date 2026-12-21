// Matematik · 9. sınıf termometre, fonksiyon makinesi ve kat planı (questions/matematik-9-termometre-makine-plan.js)
// için bağımsız çözümler: sıcaklık farkını birer derece sayarak, süreyi saat saat düşürerek; makinede sayıyı kutulardan
// tek tek geçirerek, ters işlemde olası girdileri deneyerek; planları 1 m'lik (fayansta 1 cm'lik) karelere bölüp
// içerideki kareleri, çevreyi de kenarı paylaşmayan birim kenarları sayarak.
"use strict";
const S = {};
S["mat-9-termometre"] = (s) => {
  const kk = s.kurgu || 1, adim = (a, b) => { let n = 0; for (let t = Math.min(a, b); t < Math.max(a, b); t++) n++; return n; };
  if (kk === 1) return adim(-s.a, s.b);
  if (kk === 2) return adim(-s.a, -s.c);
  if (kk === 3) { let t = s.s, saat = 0; while (t > -s.t) { t -= s.k; saat++; } return t === -s.t ? saat : NaN; }
  if (kk === 4) { const l = [-s.a, s.b, -s.c, s.d]; return l.reduce((x, y) => x + y, 0) / l.length; }
  let cent = 0; for (let t = 0; t > -s.a; t -= 2) cent++; return cent * 2;
};
const makine = (kutular, x) => kutular.reduce((v, [op, k]) => (op === "*" ? v * k : op === "+" ? v + k : v - k), x);
S["mat-9-fonksiyon-makinesi"] = (s) => {
  const kk = s.kurgu || 1, f = [["*", s.a], ["+", s.b]];
  if (kk === 1) return makine(f, s.n);
  if (kk === 2) { for (let g = -100; g <= 100; g++) if (makine(f, g) === s.y) return g; return NaN; }
  if (kk === 3) return makine([["*", s.c], ["-", s.d]], makine(f, s.n));
  if (kk === 4) { const t = [[1, s.a + s.b], [2, 2 * s.a + s.b], [3, 3 * s.a + s.b]], e = t[1][1] - t[0][1], b = t[0][1] - e; return e * s.m + b; }
  return makine(f, makine(f, s.n));
};
// birim kare ızgarasında çokgenin (eksenlere paralel kenarlı) içini sayar; çevre = komşusu dışarıda olan kenarlar
const izgara = (icinde, W, H) => {
  let alan = 0, cevre = 0;
  for (let i = 0; i < W; i++) for (let j = 0; j < H; j++) {
    if (!icinde(i + 0.5, j + 0.5)) continue;
    alan++;
    for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const x = i + 0.5 + a, y = j + 0.5 + b; if (x < 0 || y < 0 || x > W || y > H || !icinde(x, y)) cevre++; }
  }
  return { alan, cevre };
};
const Lic = (s) => (x, y) => x < s.W && y < s.H && !(x > s.W - s.w && y > s.H - s.h);
S["mat-9-kat-plani"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) return izgara(Lic(s), s.W, s.H).alan;
  if (kk === 2) return izgara(Lic(s), s.W, s.H).cevre;
  if (kk === 3) { const n = 100 / s.s; return izgara(() => true, s.W * n, s.H * n).alan; }
  if (kk === 4) return izgara(Lic(s), s.W, s.H).alan * s.p;
  const a = (s.W - s.w) / 2;
  return izgara((x, y) => x < s.W && y < s.H && !(x > a && x < a + s.w && y > s.H - s.h), s.W, s.H).cevre;
};
module.exports = S;
