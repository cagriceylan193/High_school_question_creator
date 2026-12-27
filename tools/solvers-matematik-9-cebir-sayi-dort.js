// questions/matematik-9-cebir-sayi-dort.js için bağımsız çözümler: bilinmeyenler aday değerler denenerek, tam sayılar
// tek tek sayılarak, devirli ondalık uzun bölmeyle ve eşitsizlikler sık aralıklı tarama ile sınanır.
"use strict";
const S = {};
const seq = (a, b) => Array.from({ length: Math.max(0, b - a + 1) }, (_, i) => a + i);
const top = (l) => l.reduce((a, b) => a + b, 0);
const esit = (a, b) => Math.abs(a - b) < 1e-7;
const ilk = (kosul) => { let i = 0; while (!kosul(i)) i++; return i; };
const tara = (a, b) => seq(a * 20, b * 20).map((i) => i / 20);

const model = [
  (s) => { const yeni = (x) => (x + s.a) * (x + s.b), ek = (x) => yeni(x) - x * x; return [() => yeni(s.k), () => ek(s.k), () => ilk((x) => ek(x) === s.S)]; },
  (s) => { let y, c; for (let i = 1; i <= 200; i++) for (let j = 1; j <= 200; j++) if (s.p * i + s.q * j === s.T1 && s.r * i + s.s * j === s.T2) { y = i; c = j; } return [() => c, () => y, () => top([y, y, y, y, c, c, c, c, c, c])]; },
  (s) => { const A = (x) => top(Array(x).fill(s.ma)), B = (x) => s.fb + top(Array(x).fill(s.mb)); return [() => B(s.t), () => ilk((x) => B(x) < A(x)), () => ilk((x) => A(x + 1) > s.but)]; },
  (s) => { const cop = (n) => { let t = 0; for (let i = 0; i < n; i++) t += i ? 5 : 6; return t; }; return [() => cop(s.a), () => ilk((n) => cop(n) === s.N), () => s.M - cop(ilk((n) => cop(n + 1) > s.M))]; },
  (s) => { const F = (C) => (C * 18) / 10 + 32; return [() => F(s.c), () => ilk((C) => esit(F(C), s.F2)), () => ilk((C) => esit(F(C) - C, s.D))]; },
];
S["yazili-mat-9-cebir-model"] = { parts: Object.fromEntries([0, 1, 2].map((i) => [i, (s) => model[(s.kurgu || 1) - 1](s)[i]()])) };

S["mat-9-sayi-zor-uc"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return seq(1, 100).filter((n) => n * n > s.P && n * n < s.Q).length;
  if (k === 2) {
    // x ve y sık aralıkla taranır: 2x − y'nin tam sayı olduğu değerler toplanır
    const g = new Set();
    for (const x of tara(s.a, s.b).filter((v) => v < s.b)) for (const y of tara(s.c, s.d).filter((v) => v > s.c)) { const z = 2 * x - y; if (esit(z, Math.round(z))) g.add(Math.round(z)); }
    return g.size;
  }
  if (k === 3) {
    // p/q'nun uzun bölmesi 0,mnnn… veren en küçük paydalı kesir
    const basamak = (p, q) => { let r = p; return seq(1, 8).map(() => { r *= 10; const d = Math.floor(r / q); r %= q; return d; }).join(""); };
    const hedef = String(s.m) + String(s.n).repeat(7);
    for (let q = 1; q <= 90; q++) for (let p = 1; p < q; p++) if (basamak(p, q) === hedef) return p + q;
    return NaN;
  }
  if (k === 4) { let say = 2 ** s.a, dk = 0; while (say < 8 ** s.b) { say *= 4; dk += s.t; } return say === 8 ** s.b ? dk : NaN; }
  const uz = Math.sqrt(s.Q) - -Math.sqrt(s.P);
  return seq(0, 100).find((n) => n < uz && uz < n + 1);
};

S["mat-9-esitsizlik-yargi"] = { statements: (s) => {
  const k = s.kurgu || 1;
  if (k === 1) {
    const K = tara(-30, 30).filter((x) => x > s.p && x <= s.q);
    const araligi = s.s1 === 1 ? tara(-30, 30).filter((x) => x > -s.h && x <= s.q) : tara(-30, 30).filter((x) => x >= -s.h && x < s.q);
    return [araligi.join() === K.join(), K.filter(Number.isInteger).length === s.N, K.every((x) => 2 * x - 1 <= s.V + 1e-9)];
  }
  if (k === 2) {
    const saglar = (x) => s.Lo < 2 * x + s.c && 2 * x + s.c <= s.Hi, C = tara(-40, 60).filter(saglar);
    return [C.join() === tara(-40, 60).filter((x) => x > s.u && x <= s.v2).join(), saglar(s.z), C.filter(Number.isInteger)[0] === s.en];
  }
  if (k === 3) {
    const agir = (x) => s.a * x + s.b > s.c * x + s.d, C = tara(0, 60).filter(agir);
    const kalan = tara(0, 60).filter((x) => (s.a - s.c) * x + s.b > s.d);
    return [C.every((x) => x > s.u), agir(s.wv), s.s3 === 1 ? kalan.join() === C.join() : C.every((x) => esit((s.a - s.c) * x + s.b, s.d))];
  }
  if (k === 4) {
    const enCok = (m) => ilk((n) => s.P + (n + 1) * m > s.C);
    return [enCok(s.m) === s.N, 2 * enCok(s.m) === s.M, enCok(s.m + 5) === s.V];
  }
  const f = (x) => s.n - (s.n / s.r) * x, X = tara(-20, 30);
  const ayni = (a, b) => X.filter(a).join() === X.filter(b).join();
  return [ayni((x) => f(x) > 1e-9, s.s1 === 1 ? (x) => x < s.r : (x) => x > s.r), ayni((x) => f(x) <= s.h + 1e-9, s.s2 === 1 ? (x) => x >= s.j : (x) => x <= s.j), Math.max(...tara(0, s.r).map(f)) === s.mx];
} };

module.exports = S;
