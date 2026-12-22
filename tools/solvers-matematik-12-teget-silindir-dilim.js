// Matematik · teğet uzunluğu, en az malzemeli silindir, daire dilimi (questions/matematik-12-teget-silindir-dilim.js)
// için bağımsız çözümler: çemberi orijine koyup P noktasından teğeti açıyla kurarak uzunlukları ölçerek; yüzey alanını
// yarıçap üzerinde ince adımlarla tarayarak (π = 3); dilimi çok sayıda ince üçgene bölüp alan ve yay uzunluğunu
// toplayarak.
"use strict";
const S = {};
const yuv = (v) => Math.round(v * 1e6) / 1e6;
const kur = (r, d) => { const al = Math.acos(r / d), A = [r * Math.cos(al), r * Math.sin(al)], B = [A[0], -A[1]]; return { O: [0, 0], P: [d, 0], A, B }; };
const uz = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
const shoe = (P) => Math.abs(P.reduce((t, p, i) => { const q = P[(i + 1) % P.length]; return t + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2;
S["mat-12-teget-uzunluk"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) { const g = kur(s.r, s.d); return yuv(uz(g.P, g.A)); }
  if (kk === 2) { for (let d = s.r + 1; d < 500; d++) { const g = kur(s.r, d); if (Math.abs(uz(g.P, g.A) - s.t) < 1e-9) return d; } return NaN; }
  if (kk === 3) { for (let r = 1; r < s.d; r++) { const g = kur(r, s.d); if (Math.abs(uz(g.P, g.A) - s.t) < 1e-9) return s.d - r; } return NaN; }
  const g = kur(s.r, s.d);
  if (kk === 4) return yuv(shoe([g.P, g.A, g.O, g.B]));
  return yuv(uz(g.P, g.A) + uz(g.A, g.O) + uz(g.O, g.B) + uz(g.B, g.P));
};
const enKucuk = (S_) => { let br = 0, bs = Infinity; for (let i = 1; i <= 400000; i++) { const r = i / 10000, v = S_(r); if (v < bs) { bs = v; br = r; } } return [br, bs]; };
S["mat-12-silindir-min"] = (s) => {
  const kk = s.kurgu || 1;
  const kapali = (r) => 2 * 3 * r * r + 2 * 3 * r * (s.V / (3 * r * r)), acik = (r) => 3 * r * r + 2 * 3 * r * (s.V / (3 * r * r));
  if (kk === 1) return Math.round(enKucuk(kapali)[0] * 1000) / 1000;
  if (kk === 2) { const r = Math.round(enKucuk(kapali)[0] * 1000) / 1000; return yuv(s.V / (3 * r * r)); }
  if (kk === 3) return Math.round(enKucuk(kapali)[1] * 100) / 100;
  if (kk === 4) { const r = Math.round(enKucuk(acik)[0] * 1000) / 1000; return yuv(s.V / (3 * r * r)); }
  const h = 1e-5, r0 = 2 * s.R; return Math.round(((kapali(r0 + h) - kapali(r0 - h)) / (2 * h)) * 1000) / 1000;
};
// π = 3 ile: dilimi N ince üçgene böl; çember çevresi 6r olacak biçimde ölçekle (gerçek π yerine 3)
const dilim = (r, th) => { const N = 3600, k = 3 / Math.PI; let A = 0, Y = 0; for (let i = 0; i < N; i++) { const a = ((th * Math.PI) / 180) * (i / N), b = ((th * Math.PI) / 180) * ((i + 1) / N); A += 0.5 * r * r * (b - a); Y += r * (b - a); } return { alan: A * k, yay: Y * k }; };
S["mat-12-daire-dilimi"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 1) return yuv(dilim(s.r, s.th).alan);
  if (kk === 2) return yuv(dilim(s.r, s.th).yay);
  if (kk === 3) return yuv(2 * s.r + dilim(s.r, s.th).yay);
  if (kk === 4) { for (let r = 1; r < 200; r++) if (Math.abs(dilim(r, s.th).alan - s.A) < 1e-6) return r; return NaN; }
  return yuv(dilim(s.R, s.th).alan - dilim(s.ri, s.th).alan);
};
module.exports = S;
