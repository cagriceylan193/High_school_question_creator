// Matematik · questions/matematik-10-problem-olasilik-alti.js için bağımsız çözümler: seçimler ve şifreler tek tek üretilip sayılır,
// en iyiler taramayla, denklemler deneyerek bulunur.
"use strict";
const S = {};
const say = (n, f) => { let c = 0; for (let i = 0; i < n; i++) if (f(i)) c++; return c; };
const ara = (kosul, a, b, adim) => { for (let v = a; v <= b + 1e-9; v += adim) if (kosul(v)) return Math.round(v * 1e6) / 1e6; return NaN; };
const zar = (kosul) => { let c = 0; for (let a = 1; a <= 6; a++) for (let b = 1; b <= 6; b++) if (kosul(a, b)) c++; return c; };
const altKume = (n, k) => { const r = []; for (let m = 0; m < 1 << n; m++) { const e = []; for (let i = 0; i < n; i++) if (m & (1 << i)) e.push(i); if (e.length === k) r.push(e); } return r; };

S["mat-10-problem-kolay-alti"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const b = ara((v) => v * s.a === s.S, 1, 500, 1); return b + b + s.a + s.a; }
  if (k === 2) return ara((n) => n % 2 === 1 && n + (n + 2) + (n + 4) === s.S, 1, 1000, 1) + 4;
  if (k === 3) return say(s.n, (i) => i >= (s.n * s.p) / 100);
  if (k === 4) { const e = ara((v) => v * v === s.S, 1, 100, 1); let t = 0; for (let i = 0; i < 4; i++) t += e * s.t; return t; }
  let kasa = -s.C; for (let i = 0; i < s.n; i++) kasa += s.p; return kasa;
};

const durma = (s, u) => u * s.t + (u * u) / (2 * s.d);
const tasarim = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) {
    const a = s.H / (s.w * s.w), y = (x) => s.H - a * x * x;
    return [() => { let lo = 0, hi = 100; for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2; if (s.H - m * s.w * s.w > 0) lo = m; else hi = m; } return lo; }, () => y(s.w / 3), () => 2 * ara((x) => y(x) <= (5 * s.H) / 9 + 1e-9, 0, s.w, 0.5)];
  }
  if (k === 2) {
    const R = (x) => (s.p0 + s.e * x) * (s.n0 - s.g * x);
    let en = 0, ix = 0; for (let x = 0; x <= s.n0 / s.g; x++) if (R(x) > en) { en = R(x); ix = x; }
    return [() => R(0), () => s.p0 + s.e * ix, () => en];
  }
  if (k === 3) {
    const alan = (x) => (s.a + 2 * x) * (s.b + 2 * x) - s.a * s.b;
    return [() => alan(1), () => ara((x) => Math.abs(alan(x) - s.Ar) < 1e-9, 0, 20, 0.5), () => s.Ar * s.tl];
  }
  if (k === 4) {
    return [() => ara((u) => Math.abs(u * 3.6 - s.v) < 1e-9, 1, 60, 1), () => { let yol = 0, hiz = s.u; yol += hiz * s.t; const dt = hiz / s.d / 100000; for (let i = 0; i < 100000; i++) { yol += (hiz - s.d * dt / 2) * dt; hiz -= s.d * dt; } return Math.round(yol * 1e4) / 1e4; }, () => ara((u) => Math.abs(durma(s, u) - durma(s, s.u2)) < 1e-9, 1, 60, 1)];
  }
  // kavanozlar: düzenin kenar uzunlukları çaplar toplanarak bulunur
  const kutu = (sat, sut) => { let w = 0, h = 0; for (let i = 0; i < sut; i++) w += 2 * s.r; for (let j = 0; j < sat; j++) h += 2 * s.r; return { taban: w * h, karton: w * h + 2 * w * s.h + 2 * h * s.h }; };
  return [() => kutu(3, 4).taban, () => kutu(3, 4).karton, () => kutu(2, 6).karton - kutu(3, 4).karton];
};
S["yazili-mat-10-problem-tasarim"] = { parts: Object.fromEntries([0, 1, 2].map((i) => [i, (s) => tasarim(s)[i]()])) };

const karar = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) {
    let tum = 0, farkli = 0;
    for (let h = 0; h < s.h; h++) for (let a = 0; a < s.n; a++) for (let b = 0; b < s.n; b++) for (let c = 0; c < s.n; c++) { tum++; if (new Set([a, b, c]).size === 3) farkli++; }
    return [() => tum, () => farkli, () => farkli / tum];
  }
  if (k === 2) {
    const hepsi = altKume(s.n, s.k), ikisi = hepsi.filter((e) => e.includes(0) && e.includes(1));
    return [() => hepsi.length, () => ikisi.length, () => ikisi.length / hepsi.length];
  }
  if (k === 3) {
    const p = []; for (let i = 0; i < s.N1; i++) p.push({ m: 1, kus: i < s.D1 }); for (let i = 0; i < s.N2; i++) p.push({ m: 2, kus: i < s.D2 });
    const kus = p.filter((x) => x.kus), m2 = p.filter((x) => x.m === 2);
    return [() => kus.length / p.length, () => kus.filter((x) => x.m === 1).length / kus.length, () => (100 * m2.filter((x) => x.kus).length) / m2.length];
  }
  if (k === 4) {
    const E = [(a, b) => (a * b) % 2 === 1, (a, b) => a + b <= 4, (a, b) => a + b === 7, (a, b) => a === 6 || b === 6, (a, b) => a + b >= 9, (a, b) => (a + b) % 4 === 0 || a === b];
    const c = zar(E[s.i - 1]);
    return [() => c / 36, () => (s.N * c) / 36, () => ara((pa) => Math.abs(pa * c - s.pB * (36 - c)) < 1e-9, 0, 2000, 1)];
  }
  const yollar = []; for (let a = 0; a < s.p; a++) for (let b = 0; b < s.q; b++) yollar.push([a, b]);
  let gd = 0; for (const g of yollar) for (const d of yollar) if (g[0] !== d[0] && g[1] !== d[1]) gd++;
  return [() => yollar.length, () => gd, () => gd / (yollar.length * yollar.length)];
};
S["yazili-mat-10-olasilik-karar"] = { parts: Object.fromEntries([0, 1, 2].map((i) => [i, (s) => karar(s)[i]()])) };
module.exports = S;
