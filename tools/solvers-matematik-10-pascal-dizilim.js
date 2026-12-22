// Matematik · 10. sınıf Pascal üçgeni ve dairesel dizilişler (questions/matematik-10-pascal-dizilim.js) için bağımsız
// çözümler: Pascal üçgenini toplama kuralıyla satır satır kurarak, masada bir kişiyi sabitleyip kalanları tek tek
// yerleştirerek, bileklikte ise bütün sıralamaları üretip dönme ve ters çevirmeyi aynı sayan bir kanonik biçimle ayıklayarak.
"use strict";
const S = {};
const ucgen = (R) => { const t = [[1]]; for (let n = 1; n <= R; n++) { const o = t[n - 1], y = [1]; for (let r = 1; r < n; r++) y.push(o[r - 1] + o[r]); y.push(1); t.push(y); } return t; };
S["mat-10-pascal"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) return ucgen(s.n)[s.n][s.r];
  if (kk === 2) return ucgen(s.n)[s.n].reduce((a, b) => a + b, 0);
  if (kk === 3) { // (x + 2y)^n açılımını polinom çarparak kur: katsayılar y'nin kuvvetine göre
    let p = [1];
    for (let i = 0; i < s.n; i++) { const q = new Array(p.length + 1).fill(0); p.forEach((c, j) => { q[j] += c; q[j + 1] += 2 * c; }); p = q; }
    return p[s.n - s.r];
  }
  if (kk === 4) { const t = ucgen(s.n); let top = 0; for (let k = 2; k <= s.n; k++) top += t[k][2]; return top; }
  for (let n = 2; n <= 100; n++) { const sat = ucgen(n)[n]; if (sat[2] === s.c) return sat[1]; }
  return NaN;
};
const permler = (a) => (a.length <= 1 ? [a] : a.flatMap((x, i) => permler([...a.slice(0, i), ...a.slice(i + 1)]).map((p) => [x, ...p])));
const kanon = (p, ters) => {
  const adaylar = [];
  const ekle = (q) => { for (let i = 0; i < q.length; i++) adaylar.push([...q.slice(i), ...q.slice(0, i)].join(",")); };
  ekle(p); if (ters) ekle([...p].reverse());
  return adaylar.sort()[0];
};
// ilk kişiyi 0. sandalyeye sabitleyip (dönmeleri bir kez saymak için) kalanları tek tek yerleştirerek say
const sabitSay = (n, kosul) => {
  const p = [0], kul = new Array(n).fill(false); kul[0] = true; let top = 0;
  const yerlestir = () => {
    if (p.length === n) { if (kosul(p)) top++; return; }
    for (let x = 1; x < n; x++) if (!kul[x]) { kul[x] = true; p.push(x); yerlestir(); p.pop(); kul[x] = false; }
  };
  yerlestir();
  return top;
};
const say = (kisiler, kosul, ters) => { if (!ters) return sabitSay(kisiler.length, kosul); const g = new Set(); for (const p of permler(kisiler)) if (kosul(p)) g.add(kanon(p, ters)); return g.size; };
const yanyana = (p, a, b) => { const i = p.indexOf(a), j = p.indexOf(b), n = p.length; return (i - j + n) % n === 1 || (j - i + n) % n === 1; };
S["mat-10-dairesel-dizilim"] = (s) => {
  const kk = s.kurgu || 1, K = (n) => Array.from({ length: n }, (_, i) => i);
  if (kk === 1) return say(K(s.n), () => true, false);
  if (kk === 2) return say(K(s.n), (p) => yanyana(p, 0, 1), false);
  if (kk === 3) return say(K(s.n), (p) => !yanyana(p, 0, 1), false);
  if (kk === 4) return say(K(s.n), () => true, true);
  // erkekler 0..n-1, kadınlar n..2n-1; sırayla
  return say(K(2 * s.n), (p) => p.every((x, i) => (x < s.n) !== (p[(i + 1) % p.length] < s.n)), false);
};
module.exports = S;
