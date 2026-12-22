// Matematik · kumbara, musluk ve havuz, oturma planı (questions/matematik-9-kumbara-musluk-oturma.js) için bağımsız
// çözümler: kumbarayı hafta hafta güncelleyerek; havuzu dakikalık adımlarla doldurup boşaltarak; oturma düzenlerini
// permütasyon olarak tek tek üretip koşulları sayarak.
"use strict";
const S = {};
const yuv = (v) => Math.round(v * 1e6) / 1e6;
S["mat-9-kumbara"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) { let p = s.s0; for (let i = 0; i < s.n; i++) p += s.w; return p; }
  if (kk === 2) { let p = s.s0; for (let i = 0; i < 500; i++) { if (p === s.G) return i; p += s.w; } return NaN; }
  if (kk === 3) { let a = s.sA, b = s.sB; for (let i = 0; i < 500; i++) { if (a === b) return i; a += s.wA; b += s.wB; } return NaN; }
  if (kk === 4) { let p = s.s0; for (let i = 0; i < 500; i++) { if (p === s.r) return i; p -= s.w; } return NaN; }
  const w = (s.y2 - s.y1) / (s.h2 - s.h1); let p = s.y1; for (let i = 0; i < s.h1; i++) p -= w; return yuv(p);
};
// dakikalık doldurma: oranlar havuz/saat
const doldur = (bas, hiz, hedef = 1) => { let v = bas; for (let dk = 1; dk <= 100 * 60; dk++) { v += hiz(dk / 60) / 60; if (v >= hedef - 1e-9) return dk / 60; } return NaN; };
S["mat-9-musluk-havuz"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) return yuv(doldur(0, () => 1 / s.a + 1 / s.b));
  if (kk === 2) return yuv(doldur(0, () => 1 / s.a - 1 / s.b));
  if (kk === 3) { for (let b = 1; b <= 200; b++) if (Math.abs(doldur(0, () => 1 / s.a + 1 / b) - s.t) < 1e-6) return b; return NaN; }
  if (kk === 4) return yuv(doldur(s.h / s.a, () => 1 / s.b));
  return yuv(doldur(1 / s.qv, () => 1 / s.a + 1 / s.b));
};
const perm = (a) => (a.length <= 1 ? [a] : a.flatMap((x, i) => perm([...a.slice(0, i), ...a.slice(i + 1)]).map((p) => [x, ...p])));
S["mat-10-oturma-plani"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 4) { const k = Array.from({ length: 2 * s.g }, (_, i) => i); return perm(k).filter((p) => p.every((x, i) => i === 0 || (x < s.g) !== (p[i - 1] < s.g))).length; }
  const P = perm(Array.from({ length: s.n }, (_, i) => i)), yan = (p) => Math.abs(p.indexOf(0) - p.indexOf(1)) === 1;
  if (kk === 1) return P.length;
  if (kk === 2) return P.filter(yan).length;
  if (kk === 3) return P.filter((p) => !yan(p)).length;
  // yuvarlak: dönmeyle eşdeğer olanları tek say
  const gor = new Set(); for (const p of P) { const i = p.indexOf(0); gor.add([...p.slice(i), ...p.slice(0, i)].join(",")); } return gor.size;
};
module.exports = S;
