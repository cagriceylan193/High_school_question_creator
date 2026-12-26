// Matematik · özdeşlikler, ortalama ve ortanca, iki adımlı olasılık (questions/matematik-9-ozdeslik-ortanca-torba.js)
// için bağımsız çözümler: kenar uzunluklarını verilen koşulları sağlayana dek tarayarak; verileri listeye dökup
// sıralayarak ve aday değerleri deneyerek; bütün sonuçları tek tek sayarak.
"use strict";
const S = {};
const yuv = (v) => Math.round(v * 1e3) / 1e3;
// yarım adımlı tam sayı taraması: koşulu sağlayan (a, b), a ≥ b
const ara = (kosul) => { for (let a = 1; a <= 200; a++) for (let b = 1; b <= a; b++) if (kosul(a, b)) return [a, b]; return [NaN, NaN]; };
const top = (L) => L.reduce((t, v) => t + v, 0);
const ortanca = (L) => { const c = [...L].sort((a, b) => a - b), n = c.length; return n % 2 ? c[(n - 1) / 2] : (c[n / 2 - 1] + c[n / 2]) / 2; };

S["mat-9-ozdeslik-sekil"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) { const [a, b] = ara((a, b) => a + b === s.top && a * a + b * b === s.A); return a * b; }
  if (kk === 2) { const [a] = ara((a, b) => a - b === s.d && a * a - b * b === s.A); return a * a; }
  if (kk === 3) { const P = 2 * (s.w + s.h) * s.k, c = s.c * s.k, [a, b] = ara((a, b) => 2 * (a + b) === P && a * a + b * b === c * c); return a * b; }
  const [a, b] = ara((a, b) => a * b === s.A && 2 * (a + b) === s.P);
  if (kk === 4) return a - b;
  // ortadaki boşluk: büyük karenin birim karelerinden dikdörtgenlerin örttükleri çıkarılır
  const n = a + b, kutu = [[0, 0, a, b], [a, 0, b, a], [b, a, a, b], [0, b, b, a]];
  let bos = 0;
  for (let x = 0; x < n; x++) for (let y = 0; y < n; y++) if (!kutu.some(([p, q, w, h]) => x >= p && x < p + w && y >= q && y < q + h)) bos++;
  return bos;
};
S["mat-9-ortalama-ortanca"] = (s) => {
  const kk = s.kurgu || 1, bes = [s.s1, s.s2, s.s3, s.s4, s.s5];
  if (kk === 1) {
    const bilinen = bes.filter((_, i) => i + 1 !== s.j);
    for (let v = 0; v <= 200; v++) if (Math.abs((top(bilinen) + v) / 5 - s.M) < 1e-9) return yuv(ortanca([...bilinen, v]));
    return NaN;
  }
  if (kk === 2) {
    const L = [];
    [s.c0, s.c1, s.c2, s.c3, s.c4].forEach((c, i) => { for (let n = 0; n < c; n++) L.push(s.w + s.s * i); });
    // eklenince tek tepe değeri t yapan veri
    for (let v = 0; v <= 100; v++) {
      const say = {}; [...L, v].forEach((x) => { say[x] = (say[x] || 0) + 1; });
      const en = Math.max(...Object.values(say)), tepe = Object.keys(say).filter((x) => say[x] === en);
      if (tepe.length === 1 && +tepe[0] === s.t) return yuv((top(L) + v) / 10);
    }
    return NaN;
  }
  if (kk === 3) { const L = [...bes]; L[L.indexOf(Math.max(...L))] += s.D; return yuv(top(L) / L.length - ortanca(L)); }
  if (kk === 4) {
    const L = [...bes, s.e];
    for (let v = 0; v <= 500; v++) if (Math.abs((top(L) + v) / 7 - s.M) < 1e-9 && v > Math.max(...L)) return Math.max(...L, v) - Math.min(...L, v);
    return NaN;
  }
  const fr = [s.f1, s.f2, s.f3, s.f4, s.f5], silik = s.N - top(fr.filter((_, i) => i + 1 !== s.q)), L = [];
  fr.forEach((c, i) => { const n = i + 1 === s.q ? silik : c; for (let j = 0; j < n; j++) L.push(s.w + i); });
  return ortanca(L);
};
S["mat-9-olasilik-iki-adim"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) { const hedef = (s.r + s.k) / s.N; for (let k = 0; k <= 500; k++) if (Math.abs((s.r + k) / (s.r + s.b + k) - hedef) < 1e-9) return k; return NaN; }
  if (kk === 2) { let n = 0; for (let t = 0; t < s.n; t++) { const aci = ((t + 0.5) * 360) / s.n; if (aci > s.a + s.b + s.c) n++; } return n; }
  if (kk === 3) {
    // sınıfı tek tek kur: her "ikisi de" sayısını dene
    for (let z = 0; z <= Math.min(s.F, s.B); z++) if (s.F + s.B - z + s.h === s.N) return yuv((100 * (s.F - z + (s.B - z))) / s.N);
    return NaN;
  }
  if (kk === 4) {
    const kosul = [(a, b) => (a * b) % 2 === 0, (a, b) => (a * b) % 2 === 1, (a, b) => a !== b, (a, b) => a > b][s.i - 1];
    let n = 0; for (let a = 1; a <= 6; a++) for (let b = 1; b <= 6; b++) if (a + b >= s.s && kosul(a, b)) n++;
    return n / 36;
  }
  for (let N = s.m; N <= 2000; N++) if (s.m * s.D === s.R * N) return N - s.m;
  return NaN;
};
module.exports = S;
