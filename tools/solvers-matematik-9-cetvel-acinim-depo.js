// Matematik · cetvel okuma, küp açınımı, su deposu (questions/matematik-9-cetvel-acinim-depo.js) için bağımsız çözümler:
// cetvelde iki uç arasındaki milimetre çizgilerini tek tek sayarak; açınımı 3B'de gerçekten katlayarak (her kareye bir
// yüz yönü verip komşu kareye geçerken küpü yuvarlayarak) karşılıklı yüzleri bularak, çevreyi açınımın birim kenarlarını
// sayarak; depoyu 1 dm³'lük küplerle doldurarak ve litre litre akıtarak.
"use strict";
const S = {};
const yuv = (v) => Math.round(v * 1e6) / 1e6;
const mmSay = (a, b) => { let n = 0; for (let m = a; m < b; m++) n++; return n; };
S["mat-9-cetvel-okuma"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) return mmSay(0, s.L);
  if (kk === 2) return mmSay(s.A, s.B);
  if (kk === 3) return yuv(mmSay(s.A, s.B) / 10);
  if (kk === 4) return mmSay(s.p, s.p + s.q);
  return mmSay(10 * s.s, 10 * s.s + s.L);
};
// artı biçimli açınım: hücreler (i, j); j aşağı doğru artar
const HUCRE = { ust: [1, 0], sol: [0, 1], on: [1, 1], sag: [2, 1], arka: [3, 1], alt: [1, 2] };
const eksi = (v) => v.map((x) => -x);
const katla = () => {
  const yon = {}, bas = "on", kuyruk = [[bas, [0, 0, -1], [1, 0, 0], [0, 1, 0]]];
  yon[bas] = [0, 0, -1];
  const ad = (i, j) => Object.keys(HUCRE).find((k) => HUCRE[k][0] === i && HUCRE[k][1] === j);
  while (kuyruk.length) {
    const [k, n, r, u] = kuyruk.shift(), [i, j] = HUCRE[k];
    for (const [di, dj, f] of [[1, 0, () => [r, eksi(n), u]], [-1, 0, () => [eksi(r), n, u]], [0, 1, () => [eksi(u), r, n]], [0, -1, () => [u, r, eksi(n)]]]) {
      const m = ad(i + di, j + dj);
      if (m && !yon[m]) { const [n2, r2, u2] = f(); yon[m] = n2; kuyruk.push([m, n2, r2, u2]); }
    }
  }
  return yon;
};
const karsi = (yon, k) => Object.keys(yon).find((m) => yon[m].every((x, t) => x === -yon[k][t]));
S["mat-9-kup-acinim"] = (s) => {
  const kk = s.kurgu || 1, yon = katla();
  const deger = { ust: s.t, on: s.fr, alt: s.bo, sol: s.le, sag: s.ri, arka: s.ba };
  if (kk === 1) return deger[karsi(yon, "on")];
  if (kk === 2) { const d = { ust: s.a, alt: 7 - s.a, sol: s.b, sag: 7 - s.b, on: s.c }; return 7 - d[karsi(yon, "arka")]; }
  if (kk === 3) { // açınımın sınırındaki birim kenarlar
    let n = 0; const var_ = (i, j) => Object.values(HUCRE).some(([a, b]) => a === i && b === j);
    for (const [i, j] of Object.values(HUCRE)) for (const [di, dj] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (!var_(i + di, j + dj)) n++;
    return n * s.a;
  }
  if (kk === 4) { for (let a = 1; a <= 50; a++) if (6 * a * a === 6 * s.a * s.a) return a; return NaN; }
  const ka = karsi(yon, "on"); return Object.keys(deger).filter((k) => k !== "on" && k !== ka).reduce((t, k) => t + deger[k], 0);
};
const kup = (a, b, c) => { let n = 0; for (let i = 0; i < a; i++) for (let j = 0; j < b; j++) for (let k = 0; k < c; k++) n++; return n; };
S["mat-10-su-deposu"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) return kup(s.a, s.b, s.w);
  if (kk === 2) { const V = kup(s.a, s.b, s.h); let dk = 0, dolu = 0; while (dolu < V) { dolu += s.q; dk++; } return dk; }
  if (kk === 3) return kup(s.a, s.b, s.w + s.e) - kup(s.a, s.b, s.w);
  if (kk === 4) { const V = kup(s.a, s.b, s.w); let y = 0; while (kup(s.a2, s.b2, y) < V) y++; return y; }
  const V = kup(s.a, s.b, s.h); return (3 * V) / 4 - V / 2;
};
module.exports = S;
