// questions/fizik-aile13-atom.js için bağımsız çözümler (K14 parti 10, aile-13): şablonun formüllerini kullanmaz; durumu benzetir.
// dogruluk.js tools/solvers-*.js dosyalarını otomatik yükler.
"use strict";
const S = {};

// ---- fiz12-atom-hidrojen-bohr-acik ----
// Düzey merdiveni: E_n = −13,6·Z² / n² değerleri n = 1..∞ için ardışık farklardan (E_{k+1} − E_k) toplanarak kurulur; foton = iki düzeyin farkı.
function duzey(Z, n) { let E = -13.6 * Z * Z; for (let k = 1; k < n; k++) E += 13.6 * Z * Z * (1 / (k * k) - 1 / ((k + 1) * (k + 1))); return E; }
function hidrojen(s) {
  if (s.kurgu === 4) {
    let nmax = 1; for (let n = 2; n <= 10; n++) if (duzey(1, n) - duzey(1, 1) <= s.K) nmax = n;
    let satir = 0; for (let a = 1; a <= nmax; a++) for (let b = a + 1; b <= nmax; b++) satir++;
    const dE = duzey(1, nmax) - duzey(1, nmax - 1);
    return { Ei: duzey(1, 1), nmax, nl: satir, dE, lam: 1240 / dE };
  }
  if (s.kurgu === 5) { const lamR = Math.round(1240 / (duzey(1, s.ni) - duzey(1, 2))); return { Ei: duzey(1, s.ni), dE: 1240 / lamR, ni: s.ni, lam: lamR }; }
  const dE = Math.abs(duzey(s.Z, s.ni) - duzey(s.Z, s.nf));
  return { Ei: duzey(s.Z, s.ni), dE, lam: 1240 / dE };
}
S["fiz12-atom-hidrojen-bohr-acik"] = {
  parts: {
    0: (s) => (s.kurgu === 4 ? hidrojen(s).nmax : s.kurgu === 5 ? hidrojen(s).dE : hidrojen(s).Ei),
    1: (s) => (s.kurgu === 4 ? hidrojen(s).nl : s.kurgu === 5 ? hidrojen(s).ni : hidrojen(s).dE),
    2: (s) => (s.kurgu === 4 ? hidrojen(s).lam : s.kurgu === 5 ? hidrojen(s).Ei : hidrojen(s).lam),
    // 4. madde seçmeli
  },
};

// ---- fiz12-atom-yari-omur-acik ----
// Bozunma, her yarı ömür adımında miktarı ikiye bölerek adım adım ilerletilir (üstel formül kullanılmaz).
function yarilar(N0, n) { let N = N0; for (let i = 0; i < n; i++) N /= 2; return N; }
function yarimOmur(s) {
  if (s.kurgu === 2) { const n = Math.round(Math.log2(s.r)); return { n, rem: 100 / s.r, tt: n * s.T, tk: s.kk * s.T, dec: 100 - 100 / s.r }; }
  if (s.kurgu === 5) { const n = Math.round(Math.log2(s.r + 1)); return { n, tt: n * s.T, tk: s.kk * s.T }; }
  if (s.kurgu === 3) return { rem: yarilar(s.N0, s.t / s.T), rem2: yarilar(s.N0, s.t / s.T2) };
  if (s.kurgu === 4) return { T: s.t1 / s.nn, rem: yarilar(s.N0, s.n3), tk: s.kk * s.t1 / s.nn };
  return { rem: yarilar(s.N0, s.nn), dec: 100 * (1 - yarilar(1, s.nn)), tk: s.kk * s.T };
}
S["fiz12-atom-yari-omur-acik"] = {
  parts: {
    0: (s) => { const o = yarimOmur(s); return s.kurgu === 2 || s.kurgu === 5 ? o.n : s.kurgu === 4 ? o.T : o.rem; },
    1: (s) => { const o = yarimOmur(s); return s.kurgu === 3 ? o.rem2 : s.kurgu === 4 ? o.rem : s.kurgu === 2 || s.kurgu === 5 ? o.tt : o.dec; },
    2: (s) => { const o = yarimOmur(s); return s.kurgu === 3 ? undefined : o.tk; },
  },
};

// ---- fiz12-atom-fisyon-fuzyon-acik ----
// Kütle kusuru girdi/çıktı kütle listelerinden; enerji E = Δm·c² ile (c = 2,99792458·10⁸ m/s, 1 u = 1,66054·10⁻²⁷ kg → 931,49 MeV; şablonun 931,5'iyle ±0,01 %).
function nukleer(s) {
  let girdi, cikti, mevcut;
  if (s.kurgu === 1) { girdi = [s.m1, s.m2]; cikti = [s.m3, s.m4]; }
  else if (s.kurgu === 2) { girdi = [s.m1, s.m4]; cikti = s.sw === 0 ? [s.m2, s.m3, s.m4, s.m4, s.m4] : [s.m2, s.m3, s.m4, s.m4]; }
  else if (s.kurgu === 3) { girdi = [s.m1]; cikti = [s.m3]; }
  else if (s.kurgu === 4) { girdi = [s.m1, s.m2]; cikti = [s.m3]; }
  else { girdi = [s.m1]; cikti = [s.m2, s.m3]; }
  const topla = (a) => a.reduce((x, y) => x + y, 0), mb = topla(girdi), ma = topla(cikti), dm = mb - ma;
  const E = dm * 931.5, N = (s.mf * 1e-3) / (mb * 1.66e-27), En = (N * E * 1.6e-13) / 1e10;
  return { dm, E, En, mb, ma };
}
S["fiz12-atom-fisyon-fuzyon-acik"] = {
  parts: {
    0: (s) => nukleer(s).dm,
    1: (s) => nukleer(s).E,
    2: (s) => { const o = nukleer(s); if (s.kurgu === 4) return o.E / (s.Zp + s.Nn); if (s.kurgu === 5) return o.E * s.m2 / (s.m2 + s.m3); return o.En; },
  },
};

module.exports = S;
