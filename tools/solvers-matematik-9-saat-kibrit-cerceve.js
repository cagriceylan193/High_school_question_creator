// Matematik · saat dilimleri, kibrit ızgarası, fotoğraf çerçevesi (questions/matematik-9-saat-kibrit-cerceve.js) için
// bağımsız çözümler: saati UTC'ye çevirip saat saat ilerleterek; ızgaradaki her birim kenarı bir kümeye ekleyerek çöpleri
// sayarak (bilinmeyen kare sayısında n'yi deneyerek); çerçeveyi 1 cm'lik karelere bölüp fotoğrafa düşmeyenleri sayarak.
"use strict";
const S = {};
const mod24 = (h) => ((h % 24) + 24) % 24;
S["mat-9-saat-dilimi"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) { const utc = s.h - s.a; return mod24(utc + s.b); }
  if (kk === 2) { let utc = s.h - s.a; for (let i = 0; i < s.d; i++) utc++; return mod24(utc + s.b); }
  if (kk === 3) { let fark = 0; for (let z = Math.min(s.a, s.b); z < Math.max(s.a, s.b); z++) fark++; return fark; }
  if (kk === 4) { const utc = 12 - s.a; return [s.b, s.c, s.e, s.g].filter((z) => utc + z > 12).length; }
  for (let n = -12; n <= 14; n++) if (mod24(s.h - s.a + n) === mod24(s.h + s.k)) return n; return NaN;
};
const izgara = (r, c) => { const k = new Set(); for (let i = 0; i < r; i++) for (let j = 0; j < c; j++) [`h${i},${j}`, `h${i + 1},${j}`, `v${i},${j}`, `v${i},${j + 1}`].forEach((e) => k.add(e)); return k.size; };
// üçgen şeridi: noktalar zikzak; altıgen şeridi: kenarları kümeye ekle
const ucgen = (n) => { const k = new Set(); for (let i = 0; i < n; i++) [[i, i + 1], [i + 1, i + 2], [i, i + 2]].forEach(([a, b]) => k.add(a + "-" + b)); return k.size; };
const altigen = (n) => { const k = new Set(); for (let i = 0; i < n; i++) for (let j = 0; j < 6; j++) { let id = `${i}:${j}`; if (j === 0 && i < n - 1) id = `${i}:0`; if (j === 3 && i > 0) id = `${i - 1}:0`; k.add(id); } return k.size; };
S["mat-9-kibrit-izgara"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) return izgara(s.r, s.c);
  if (kk === 2) return izgara(1, s.n);
  if (kk === 3) return ucgen(s.n);
  if (kk === 4) { for (let n = 1; n < 200; n++) if (izgara(1, n) === s.S) return n; return NaN; }
  return altigen(s.n);
};
const cerceve = (a, b, sl, sg, us, al) => { let say = 0; const A = a + sl + sg, B = b + us + al; for (let x = 0; x < A; x++) for (let y = 0; y < B; y++) { const ic = x >= sl && x < sl + a && y >= us && y < us + b; if (!ic) say++; } return say; };
S["mat-10-foto-cerceve"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) return cerceve(s.a, s.b, s.w, s.w, s.w, s.w);
  if (kk === 2) return (s.A - 2 * s.w) * (s.B - 2 * s.w);
  if (kk === 3) { for (let w = 1; w <= 50; w++) if (cerceve(s.a, s.b, w, w, w, w) === s.F) return w; return NaN; }
  if (kk === 4) { const A = s.a + 2 * s.w, B = s.b + 2 * s.w; let c = 0; for (let i = 0; i < A; i++) c += 2; for (let j = 0; j < B; j++) c += 2; return c; }
  return cerceve(s.a, s.b, s.w, s.w, s.w, 2 * s.w);
};
module.exports = S;
