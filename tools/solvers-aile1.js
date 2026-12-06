// Soru aileleri 1 (questions/fizik-elektrostatik-aile1.js) için bağımsız çözümler: şablonun formüllerini
// kullanmaz, durumu adım adım benzetir (yük paylaşımı; elektroskop durum makinesi).
"use strict";

// ---- İletken küreler: dokunma = toplam yük eşit paylaşılır ----
function touch(a, idx) { const t = idx.reduce((x, i) => x + a[i], 0) / idx.length; idx.forEach((i) => { a[i] = t; }); return a; }
// f(x) doğrusal ise f(x) = sonuç denkleminin kökü (ters soru için): x = (hedef − f(0)) / (f(1) − f(0))
const invert = (f, hedef) => (hedef - f(0)) / (f(1) - f(0));
const E_C = 1.6e-19;

const S = {};
S["fiz10-kure-dokunma-yuk-paylasimi"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return touch([s.q1, s.q2], [0, 1])[0];
  if (k === 2) return touch([s.q, 0], [0, 1])[1];
  if (k === 3) return touch([s.q1, -s.q2], [0, 1])[0];
  if (k === 4) { const a = [s.q1, s.q2]; const once = a[0]; touch(a, [0, 1]); return once - a[0]; }
  const a = [-s.q, 0]; touch(a, [0, 1]); return (a[1] - 0 < 0 ? -(a[1]) : a[1]) * 1e-6 / E_C / 1e12; // K'den L'ye geçen elektron (10¹²)
};
S["fiz10-kure-dokunma-ters-baslangic-yuk"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return invert((x) => touch([x, s.q2], [0, 1])[0], s.qf);
  if (k === 2) return invert((x) => touch([x, 0], [0, 1])[0], s.qf);
  if (k === 3) return invert((x) => touch([x, -s.q2], [0, 1])[0], s.qf);
  if (k === 4) return invert((x) => { const a = [x, s.q2]; const once = a[0]; touch(a, [0, 1]); return once - a[0]; }, s.d);
  // k5: K'den L'ye geçen yük = n·10¹²·e; K ilk yük büyüklüğü
  const moved = s.n * 1e12 * E_C * 1e6; // μC
  return invert((x) => { const a = [x, 0]; touch(a, [0, 1]); return x - a[0]; }, moved);
};
S["fiz10-kure-dokunma-uc-kure-ardisik"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const a = [s.q1, s.q2, 0]; touch(a, [0, 1]); touch(a, [1, 2]); return a[2]; }
  if (k === 2) { const a = [s.q1, -s.q2, s.q3]; touch(a, [0, 1, 2]); return a[1]; }
  if (k === 3) { const a = [s.q1, s.q2]; touch(a, [0, 1]); a[1] = 0; touch(a, [0, 1]); return a[0]; }
  if (k === 4) { const a = [s.q1, -s.q2, s.q3]; touch(a, [0, 1]); touch(a, [1, 2]); return a[1]; }
  const a = [s.q, 0, 0]; touch(a, [0, 1]); touch(a, [0, 2]); touch(a, [1, 2]); return a[2];
};

// ---- Elektroskop: yaprak açıklığı ∝ |yaprak yükü| = |Q + s·c| (Q: elektroskop yükü, s: çubuk işareti, c: etki) ----
const sgnOf = (r) => (r === 0 ? 1 : -1);          // r = 0: pozitif çubuk
const opens = (Q, s, c) => Math.abs(Q + s * c) > Math.abs(Q);
const zQ = (z, sr) => (z === 0 ? 0 : z === 1 ? 3 * sr : -3 * sr);
// iddia "işaret" biçimi: a = 0 → (+), a = 1 → (−)
const claimSign = (a) => (a === 0 ? 1 : -1);

S["fiz10-elektroskop-cubuk-yaklastirma-yargi"] = {
  statements: (s) => {
    const k = s.kurgu, sr = sgnOf(s.r);
    if (k <= 3) {
      const Q = k === 1 ? 0 : k === 2 ? 3 * sr : -3 * sr, leaf = Q + sr * 1;
      return [(s.a1 === 1) === opens(Q, sr, 1),
        claimSign(s.a2) === -sr,
        s.v3 === 0 ? s.a3 === 1 : (s.a3 === 1) === (Math.sign(leaf) === sr)];
    }
    const Q = zQ(s.z, sr);
    if (k === 4) return [(s.a1 === 1) === opens(Q, sr, 1), s.a2 === 1, (s.a3 === 1) === (Q === 0)];
    const far = Math.abs(Q + sr * 1), near = Math.abs(Q + sr * 2);
    return [(s.a1 === 1) === (near > far), s.a2 === 1, s.a3 === 1];
  },
};
S["fiz10-elektroskop-etki-baslangic-yuk-yargi"] = {
  statements: (s) => {
    const k = s.kurgu;
    if (k === 1 || k === 3) {
      // gözlemden başlangıç yükü: k1 azalma → zıt işaretli; k3 kapanıp yeniden açılma → zıt işaretli (küçük yük)
      const sr = sgnOf(s.r), Q = k === 1 ? -3 * sr : -1 * sr;
      // doğrulama: gözlem gerçekten bu Q ile oluşuyor mu
      if (k === 1 && opens(Q, sr, 1)) throw new Error("k1 gözlemi tutmuyor");
      if (k === 3 && !(Math.abs(Q + sr * 2) > 0 && Math.sign(Q + sr * 2) === sr)) throw new Error("k3 gözlemi tutmuyor");
      return [(s.a1 === 1) === (Q === 0), Q !== 0 && (s.a2 === 1) === (Q * sr < 0), Q !== 0 && (s.a3 === 1) === (Q < 0)];
    }
    if (k === 2) return [s.a1 === 1, s.a2 === 1, s.a3 === 1];                       // yüksüz; yapraklar çubukla aynı, topuz zıt
    if (k === 4) { const sr = s.m === 0 ? -1 : 1; return [claimSign(s.a1) === sr, claimSign(s.a2) === sr, s.a3 === 1]; }
    const nK = s.sw === 0;                                                           // K yüksüz mü
    return [(s.a1 === 1) === nK, nK && s.a2 === 1, (s.a3 === 0) === nK];             // a3 = 0 → "yüklü olan L"
  },
};
S["fiz10-elektroskop-iki-adim-yargi"] = {
  statements: (s) => {
    const k = s.kurgu, s1 = sgnOf(s.r);
    if (k === 1) { const s2 = s.g === 0 ? s1 : -s1, Q = 3 * s1; return [claimSign(s.a1) === s1, (s.a2 === 1) === opens(Q, s2, 1), claimSign(s.a3) === -s2]; }
    if (k === 2) { const s2 = s.g === 0 ? s1 : -s1, Q = -2 * s1; return [claimSign(s.a1) === -s1, (s.a2 === 1) === opens(Q, s2, 1), s.a3 === 1]; }
    if (k === 3) { const s2 = s.g === 0 ? s1 : -s1, Q = 2 * s1; return [s.a1 === 1, (s.a2 === 1) === opens(Q, s2, 1), s.a3 === 1]; }
    if (k === 4) { const s2 = s.g === 0 ? -s1 : s1, Q = -2 * s1; return [s.a1 === 1, claimSign(s.a2) === -s1, (s.a3 === 1) === opens(Q, s2, 1)]; }
    const s2 = s.g === 0 ? s1 : -s1;
    return [s.a1 === 1, claimSign(s.a2) === s2, s.a3 === 1];
  },
};
module.exports = S;
