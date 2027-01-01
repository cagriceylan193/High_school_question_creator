// Matematik · questions/matematik-11-trig-tablo.js için bağımsız çözümler: açıları tarayarak, periyodik veriyi adım adım sürdürerek bulur.
"use strict";
const S = {};
const D = Math.PI / 180;
const sn = (x) => Math.sin(x * D), cs = (x) => Math.cos(x * D), tn = (x) => Math.tan(x * D);
const ilk = (kos, a = 0, b = 100000) => { for (let n = a; n <= b; n++) if (kos(n)) return n; return NaN; };
const iki = (x) => Math.round(x * 100) / 100;
const es = (a, b, e = 0.006) => Math.abs(a - b) < e;
// koşulu sağlayan açıyı 10'ar derece tarar
const tara = (kos) => ilk((x) => x % 10 === 0 && kos(x), 1, 359);
const isaret = (v) => (v > 0 ? 1 : -1);
const temsil = [0, 45, 135, 225, 315];
// periyodik dizi: ölçümleri tekrar ederek n. adımdaki değer
const surdur = (dizi, n) => { let i = 0; for (let k = 0; k < n; k++) i = (i + 1) % dizi.length; return dizi[i]; };
const periyot = (dizi) => ilk((p) => dizi.every((v, i) => es(v, dizi[i % p], 1e-9)), 1, dizi.length);
const ekok = (a, b) => ilk((t) => t % a === 0 && t % b === 0, 1);

S["mat-11-trig-tablo-kolay"] = (s) => {
  if (s.kurgu === 1) { const isr = [isaret(sn(temsil[s.q])), isaret(tn(temsil[s.q]))]; const uy = (x) => isaret(sn(x)) === isr[0] && isaret(tn(x)) === isr[1]; return [s.r, 180 - s.r, 180 + s.r, 360 - s.r].find(uy); }
  if (s.kurgu === 2) { const hedef = iki(sn(10 * s.i)); return tara((x) => x > 90 && x < 180 && es(sn(x), hedef)); }
  if (s.kurgu === 3) { const d = [0, 1, 0, -1, 0, 1, 0].map((k) => s.m + k * s.a); return periyot(d) * s.d; }
  if (s.kurgu === 4) { const tum = [[30, 45, 60, 90], [120, 135, 150, 180], [210, 225, 240, 270], [300, 315, 330, 360]][s.s - 1]; return (tum[s.w - 1] * D) / Math.PI; }
  const tab = s.t === 1 ? [0, s.m, 0] : [s.m, 0, -s.m];
  const g = [sn, cs].find((h) => [0, 90, 180].every((x, i) => es(s.m * h(x), tab[i], 1e-9)));
  return iki(s.m * g(s.t === 1 ? [150, 210, 330][s.j - 1] : [120, 240, 300][s.j - 1]));
};
S["mat-11-trig-tablo-orta"] = (s) => {
  if (s.kurgu === 1) { const h = iki(sn(10 * s.i)) * s.r; return tara((x) => cs(x) < 0 && es(s.r * sn(x), -h, 0.006 * s.r)); }
  if (s.kurgu === 2) { const h0 = s.c + 2 * s.p, hk = s.c - 2 * s.p, c = (h0 + hk) / 2, a = h0 - c; return Math.round((c + a * Math.cos((Math.PI * (s.j * s.k) / 3) / s.k)) * 1000) / 1000; }
  if (s.kurgu === 3) { const x = [90 + 10 * s.i, 270 - 10 * s.i, 270 + 10 * s.i][s.s - 1]; const v = cs(x); const t = [0.17, 0.34, 0.5, 0.64, 0.77, 0.87, 0.94, 0.98].find((q) => es(Math.abs(v), q)); return isaret(v) * t; }
  if (s.kurgu === 4) { const d = [1, 0.5, -0.5, -1, -0.5, 0.5].map((k) => s.c + k * s.A); return surdur(d, (6 * s.n + s.r)); }
  const F = s.t === 1 ? sn : cs, hedef = s.c + s.s * s.p; return ilk((x) => es(s.c + 2 * s.p * F(x), hedef, 1e-7), 1, 359);
};
S["mat-11-trig-tablo-zor"] = (s) => {
  if (s.kurgu === 1) { const m = temsil[s.q], sc = isaret(sn(m) * cs(m)), st = isaret(sn(m) * tn(m)), v = iki(sn(10 * s.i)); return tara((x) => x % 90 !== 0 && isaret(sn(x) * cs(x)) === sc && isaret(sn(x) * tn(x)) === st && es(Math.abs(sn(x)), v)); }
  if (s.kurgu === 2) { const c = s.c, a = 2 * s.p, T = 4 * s.d, h = c + s.s * s.p; let t = 0; const f = (u) => c + a * Math.cos((2 * Math.PI * u) / T) - h; while (f(t + 0.01) * f(0) > 0) t += 0.01; let lo = t, hi = t + 0.01; for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if (f(m) * f(0) > 0) lo = m; else hi = m; } return Math.round(lo * 1e4) / 1e4; }
  if (s.kurgu === 3) { const A = periyot([90, 50, 10, 50]) * s.d, B = periyot([80, 20, 80, 20]) * s.e; return ekok(A, B); }
  if (s.kurgu === 4) { let a = 30 * s.u % 360; for (let k = 0; k < s.N; k++) a = (a + 30 * s.w) % 360; return a; }
  const h1 = s.c + s.p, h9 = s.c - 2 * s.p; let c, a; for (a = 1; a <= 100; a++) { c = h1 - a * sn(30); if (es(c + a * sn(270), h9, 1e-7)) break; } return Math.round((c + a * sn(30 * [3, 7, 6][s.j - 1])) * 1000) / 1000;
};
const SINDEG = (v) => [0.17, 0.34, 0.5, 0.64, 0.77, 0.87, 0.94, 0.98].find((q) => es(Math.abs(v), q));
const aci = (s) => { const m = temsil[s.q], v = iki(sn(10 * s.i)); return tara((x) => x % 90 !== 0 && isaret(sn(x)) === isaret(sn(m)) && isaret(tn(x)) === isaret(tn(m)) && es(Math.abs(sn(x)), v)); };
const satirlar = (s) => { const L = [[0, s.a, 0], [s.a, 0, -s.a], [s.a, 2 * s.a, s.a]]; return [[0, 1, 2], [1, 2, 0], [2, 0, 1]][s.p - 1].map((j) => L[j]); };
S["yazili-mat-11-trig-tablo"] = { parts: {
  0: (s) => [() => ilk((q) => { const x = aci(s); return x > 90 * (q - 1) && x < 90 * q; }, 1, 4), () => periyot([0, 1, 0, -1].map((k) => s.c + k * s.a)) * s.d, () => (15 * s.m * D) / Math.PI, () => SINDEG(sn(180 - 10 * s.i)), () => satirlar(s).findIndex((r) => [0, 90, 180].every((x, i) => es(r[i], s.a * cs(x), 1e-9))) + 1][s.kurgu - 1](),
  1: (s) => [() => aci(s), () => { const d = [0, 1, 0, -1].map((k) => s.c + k * s.a); return (Math.max(...d) - Math.min(...d)) / 2; }, () => ((s.n * Math.PI) / 12) / D, () => -SINDEG(cs(90 + 10 * s.j)), () => iki(s.a * sn(s.h))][s.kurgu - 1](),
  2: (s) => [() => { const v = cs(aci(s)); return isaret(v) * SINDEG(v); }, () => surdur([0, 1, 0, -1].map((k) => s.c + k * s.a), 4 * s.k + s.r), () => { let a = 0; for (let k = 0; k < s.m + s.n; k++) a = (a + 15) % 360; return a; }, () => tara((x) => x > 270 && es(sn(x), -iki(sn(10 * s.k)))), () => { let son = NaN; for (let x = 1; x < 360; x++) if (es(sn(x), cs(x), 1e-9)) son = x; return son; }][s.kurgu - 1](),
} };
module.exports = S;
