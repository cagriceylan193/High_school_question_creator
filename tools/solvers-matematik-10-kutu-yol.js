// Matematik · açık kutu, kutu ve silindir yüzeyinde en kısa yol, yürüme yolu (questions/matematik-10-kutu-yol.js) için
// bağımsız çözümler: kutunun hacmini birim küpleri katman katman sayarak, kartonu birim karelere bölüp köşeleri çıkararak;
// en kısa yolu kutunun üç açınımını (ve silindirde açınımı) deneyip en kısasını alarak, yüksekliği deneme ile bularak;
// yolları birim karelere bölüp sayarak (yol genişliğini deneyerek).
"use strict";
const S = {};
const yuv = (v) => Math.round(v * 1e6) / 1e6;
// a × b kartondan c × c köşeleri çıkarınca kalan birim kareler
const kalanKarton = (a, b, c) => { let n = 0; for (let i = 0; i < a; i++) for (let j = 0; j < b; j++) { const kose = (i < c || i >= a - c) && (j < c || j >= b - c); if (!kose) n++; } return n; };
S["mat-10-acik-kutu"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 5) { // tabandan geri: karton kenarları denenir
    for (let A = s.p; A <= s.p + 20; A++) for (let B = s.q; B <= s.q + 20; B++) if (A - 2 * s.c === s.p && B - 2 * s.c === s.q) return A * B;
    return NaN;
  }
  const { a, b, c } = s, en = a - 2 * c, boy = b - 2 * c;
  if (kk === 1) { let n = 0; for (let k = 0; k < c; k++) for (let i = 0; i < en; i++) for (let j = 0; j < boy; j++) n++; return n; }
  if (kk === 2) { let n = 0; for (let i = 0; i < en; i++) for (let j = 0; j < boy; j++) n++; return n; }
  if (kk === 3) return kalanKarton(a, b, c);
  return en + boy + en + boy;
};
// kutu üzerinde en kısa yol: üç açınım
const kutuYol = (a, b, c) => Math.min(Math.hypot(a + b, c), Math.hypot(a + c, b), Math.hypot(b + c, a));
S["mat-10-karinca-kutu"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) return yuv(kutuYol(s.p, s.q, s.L));
  if (kk === 2) return yuv(Math.hypot((s.r * 2 * 3) / 2, s.h)); // yarım çevre, π = 3
  if (kk === 3) return yuv(Math.hypot(s.a + s.b + s.a + s.b, s.h));
  if (kk === 4) { for (let h = 1; h <= 60; h++) if (Math.abs(Math.hypot(s.p + s.q, h) - s.d) < 1e-9) return h; return NaN; }
  return yuv(Math.hypot(2 * 3 * s.r, s.h));
};
const say = (W, H, ic) => { let n = 0; for (let i = 0; i < W; i++) for (let j = 0; j < H; j++) if (ic(i + 0.5, j + 0.5)) n++; return n; };
S["mat-9-yuruyus-yolu"] = (s) => {
  const kk = s.kurgu || 1, { a, b, w } = s;
  if (kk === 1) return say(a + 2 * w, b + 2 * w, (x, y) => !(x > w && x < w + a && y > w && y < w + b));
  if (kk === 2) { const x0 = (a - w) / 2, y0 = (b - w) / 2; // yollar ortada; yarım birimlik kayma olabilir, iki katı ızgarada say
    let n = 0; for (let i = 0; i < 2 * a; i++) for (let j = 0; j < 2 * b; j++) { const x = (i + 0.5) / 2, y = (j + 0.5) / 2; if (!(x > x0 && x < x0 + w) && !(y > y0 && y < y0 + w)) n++; } return n / 4; }
  if (kk === 3) return say(a, b, (x, y) => x < w || x > a - w || y < w || y > b - w);
  if (kk === 4) { const A = a + 2 * w, B = b + 2 * w; return A + B + A + B; }
  for (let g = 1; g <= 20; g++) if (say(a + 2 * g, a + 2 * g, (x, y) => !(x > g && x < g + a && y > g && y < g + a)) === s.A) return g;
  return NaN;
};
module.exports = S;
