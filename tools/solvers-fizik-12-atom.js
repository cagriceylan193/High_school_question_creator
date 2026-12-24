// Bağımsız çözümler: questions/fizik-12-atom.js (#222).
// Enerjiler SI birimlerinde (joule) yürütülür ve dalga boyu λ = h·c / E bağıntısından hesaplanır. Soruda verilen veri
// (hc = 1240 eV·nm) J·m'ye çevrilerek kullanılır: h·c = 1240·10⁻⁹ m · e; e = 1,6·10⁻¹⁹ C. Kalıptaki formüller kopyalanmaz.
"use strict";
const S = {};
const e = 1.6e-19, h = 6.62607e-34, c = (1240e-9 * e) / h; // h·c = 1240 eV·nm (soruda verilen)
const lamPm = (EJ) => (h * c / EJ) * 1e12;
const kev = (k) => k * 1000 * e; // keV → J
const R = (x) => Math.round(x);

// X ışını tüpü: e·V enerjili elektronun tek fotona dönüşmesi
S["fiz12-atom-xisini-kesim-kolay"] = (s) => R(lamPm(kev(s.kurgu === 5 ? s.V1 * 2 : s.V)));
// ters: λ_min'den elektronun enerjisi (J) → gerilim (kV) = E / e / 1000
const kvOf = (lp) => (h * c / (lp * 1e-12)) / e / 1000;
S["fiz12-atom-xisini-gerilim-orta"] = (s) => R(s.kurgu === 4 ? kvOf(s.lnm * 1000) : s.kurgu === 5 ? kvOf(s.l2) - kvOf(s.l1) : kvOf(s.lam));
// güç: P = V·I (V volt, I amper); k4 %1'i X ışını; k5 akım = P / V
S["fiz12-atom-xisini-guc-zor"] = (s) => {
  const V = kvOf(s.lam) * 1000;
  if (s.kurgu === 5) return R(s.P / V * 1000);
  const P = V * s.I / 1000;
  return R(s.kurgu === 4 ? P * 0.01 : P);
};
S["fiz12-atom-xisini-tup-acik"] = { parts: { 0: (s) => R(lamPm(kev(s.V))), 1: (s) => R(s.V * 1000 * s.I / 1000) } };

// Tek elektronlu iyon: düzey enerjileri J cinsinden (E_n = −13,6·Z²/n² eV · e), farklar alınır
const Ry = 13.6 * e;
const dz = (Z, n) => -Ry * Z * Z / (n * n);
const r1 = (x) => Math.round(x * 10) / 10;
S["fiz12-atom-hidrojenimsi-iyonlasma-kolay"] = (s) => r1((s.kurgu === 5 ? dz(s.Z, 2) - dz(s.Z, 1) : 0 - dz(s.Z, s.n)) / e);
// Z: aday tam sayılar denenir, ölçülen nicelik hangi Z ile tutuyorsa o
S["fiz12-atom-hidrojenimsi-z-bulma-orta"] = (s) => {
  const k = s.kurgu;
  for (let Z = 1; Z <= 10; Z++) {
    const q = k === 1 ? -dz(Z, 1) / e : k === 2 ? -dz(Z, 2) / e : k === 3 ? (dz(Z, 2) - dz(Z, 1)) / e : k === 4 ? 0.053 / Z : null;
    if (k === 5) { for (let n = 1; n <= 10; n++) if (Math.abs(dz(s.Z, n) - dz(1, 1)) < 1e-25) return n; }
    else if (Math.abs(q - (k === 4 ? s.r : s.E)) < 1e-6 * Math.max(1, q)) return Z;
  }
  return NaN;
};
S["fiz12-atom-hidrojenimsi-dalgaboyu-zor"] = (s) => {
  if (s.kurgu === 5) { const EH = h * c / (s.LH * 1e-9); return r1(h * c / (EH * s.Z * s.Z) * 1e9); }
  return r1(h * c / Math.abs(dz(s.Z, s.b) - dz(s.Z, s.a)) * 1e9);
};
S["fiz12-atom-hidrojenimsi-iyon-acik"] = { parts: { 0: (s) => r1(-dz(s.Z, 1) / e), 1: (s) => r1(h * c / (dz(s.Z, 2) - dz(s.Z, 1)) * 1e9) } };

// Çekirdek: R = 1,2·A^(1/3) fm (küp kök sayısal); A, kök R/1,2'nin küpü olarak tam sayı taranarak; U = k·q1·q2/d SI'de
const Rfm = (A) => 1.2 * Math.cbrt(A);
// Coulomb enerjisi: soruda verilen k·e² = 1,44 MeV·fm → J·m'ye çevrilip U = (k·e²)·Z1·Z2 / d (J) hesaplanır, MeV'e döndürülür
const ke2 = 1.44 * 1e6 * e * 1e-15; // J·m
const Umev = (Z1, Z2, dfm) => (ke2 * Z1 * Z2 / (dfm * 1e-15)) / (1e6 * e);
S["fiz12-atom-cekirdek-yaricap-kolay"] = (s) => r1(s.kurgu === 5 ? 2 * Rfm(s.A) : Rfm(s.A));
S["fiz12-atom-cekirdek-kutle-no-orta"] = (s) => {
  if (s.kurgu === 5) { for (let A = 1; A < 400; A++) if (Math.abs(Rfm(A) / Rfm(s.A1) - s.m) < 1e-9) return A; return NaN; }
  const R = s.kurgu === 4 ? s.d / 2 : s.R;
  for (let A = 1; A < 400; A++) if (Math.abs(Rfm(A) - R) < 1e-9) return A;
  return NaN;
};
const Uc = (s) => r1(Umev(s.Z1, s.Z2, Rfm(s.A1) + Rfm(s.A2)));
S["fiz12-atom-cekirdek-engel-zor"] = Uc;
S["fiz12-atom-cekirdek-boyut-acik"] = { parts: { 0: (s) => r1(Rfm(s.A1)), 1: Uc } };

// Tarihleme: bozunma sabiti λ = ln2/T½; N = N₀·e^(−λt) (üstel biçim; şablondaki 2'nin kuvvetleri kullanılmaz). Ters sorular ikiye bölmeyle.
const kalan = (T, t) => Math.exp(-Math.LN2 / T * t);
const yasBul = (oran, T) => { let lo = 0, hi = 100 * T; for (let i = 0; i < 100; i++) { const m = (lo + hi) / 2; if (kalan(T, m) > oran) lo = m; else hi = m; } return (lo + hi) / 2; };
S["fiz12-atom-tarihleme-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return Math.round(yasBul(1 / s.k, 5730));
  if (k === 2) return Math.round(s.A0 * kalan(6, s.t));
  if (k === 3) return Math.round(s.m0 * kalan(8, s.t) * 10) / 10;
  if (k === 4) return Math.round(100 * kalan(10, s.t) * 100) / 100;
  return Math.round(yasBul(1 - s.b / 100, 5.3) * 10) / 10;
};
const yoBul = (oran, t) => { let lo = 1e-6, hi = 1e6; for (let i = 0; i < 200; i++) { const m = Math.sqrt(lo * hi); if (kalan(m, t) < oran) lo = m; else hi = m; } return Math.sqrt(lo * hi); };
S["fiz12-atom-tarihleme-orta"] = (s) => {
  const k = s.kurgu, r1 = (x) => Math.round(x * 10) / 10;
  if (k === 1) return r1(yoBul(s.A / s.A0, s.t));
  if (k === 2) return r1(yoBul(s.m / s.m0, s.t));
  if (k === 3) return Math.round(yoBul(s.C / s.C0, s.t));
  if (k === 4) return r1(yasBul(1 / s.k, 12.3));
  return Math.round(yasBul(s.A / s.A0, 8));
};
S["fiz12-atom-tarihleme-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return Math.round(1000 * kalan(s.T1, s.t) / kalan(s.T2, s.t)) / 10;
  if (k === 2) return Math.round(s.A / kalan(6, s.t));
  if (k === 3) return Math.round(yasBul(1 / (1 + s.DP), 0.7) * 10) / 10;
  if (k === 4) return Math.round(yoBul((s.M2 - s.B) / (s.M1 - s.B), s.t) * 10) / 10;
  return Math.round(10000 * (kalan(15, s.t1) - kalan(15, s.t2))) / 100;
};
S["fiz12-atom-tarihleme-acik"] = { parts: { 0: (s) => Math.round(s.m0 * kalan(s.T, s.t)), 1: (s) => Math.round(s.m0 * (1 - kalan(s.T, s.t))) } };
// Moseley: perdelenmiş hidrojen benzeri model, enerji düzeyleri Eₙ = −13,6·(Z − 1)²/n² eV; foton = düzey farkı
const duzey = (Z, n) => -13.6 * (Z - 1) * (Z - 1) / (n * n);
const kAlfa = (Z) => duzey(Z, 2) - duzey(Z, 1), kBeta = (Z) => duzey(Z, 3) - duzey(Z, 1);
const zBul = (g, hedef) => { let en = 0, fark = Infinity; for (let Z = 2; Z <= 100; Z++) { const d = Math.abs(g(Z) - hedef); if (d < fark) { fark = d; en = Z; } } return en; };
const y2 = (x) => Math.round(x * 100) / 100, y1 = (x) => Math.round(x * 10) / 10;
S["fiz12-atom-moseley-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return y2(kAlfa(s.Z) / 1000);
  if (k === 2) return y1(1240 / kAlfa(s.Z) * 1000);
  if (k === 3) return y2(kAlfa(s.Z2) / kAlfa(s.Z1));
  if (k === 4) return y2(kBeta(s.Z) / 1000);
  return y2(kAlfa(s.Z) / 4.14e-15 / 1e18);
};
S["fiz12-atom-moseley-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return zBul((Z) => kAlfa(Z) / 1000, s.E);
  if (k === 2) return zBul((Z) => 1240000 / kAlfa(Z), s.lam);
  if (k === 3) return zBul((Z) => kAlfa(Z) / kAlfa(s.Z1), s.o);
  if (k === 4) return zBul((Z) => kBeta(Z) / 1000, s.E);
  return zBul((Z) => kAlfa(Z) / 4.14e-15 / 1e18, s.fq);
};
S["fiz12-atom-moseley-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return y2(-duzey(s.Z, 1) / 1000);
  if (k === 2) return zBul((Z) => kAlfa(Z) / 1000, s.E2) - zBul((Z) => kAlfa(Z) / 1000, s.E1);
  if (k === 3) { const EA = 1240000 / s.lA; const oran = kAlfa(s.ZB) / kAlfa(s.ZA); return y1(1240000 / (EA * oran)); }
  if (k === 4) return Math.round(kBeta(s.Z) - kAlfa(s.Z));
  let Z = 2; while (-duzey(Z + 1, 1) <= s.V * 1000) Z++; return Z;
};
S["fiz12-atom-moseley-acik"] = { parts: { 0: (s) => y2(kAlfa(s.Z) / 1000), 1: (s) => y1(1240000 / kAlfa(s.Z)) } };
// aktivite: N(t) = N₀·e^(−λt), λ = ln2/T½ (sorudaki 0,693 kullanılır); A = λN; ters sorular ikiye bölmeyle
const L2A = 0.693;
const kalanA = (t, T) => Math.pow(0.5, t / T);
const bolAk = (g, lo, hi) => { const a = g(lo) > 0; for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if ((g(m) > 0) === a) lo = m; else hi = m; } return (lo + hi) / 2; };
S["fiz12-atom-aktivite-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return y1(s.A0 * kalanA(s.t, s.T));
  if (k === 2) return y2(L2A / (s.T * 3600) * s.N * 1e16 / 1e10);
  if (k === 3) return y2(L2A / (s.T * 86400) * 1e6);
  if (k === 4) return y2(100 * kalanA(s.n, 1));
  return Math.round(bolAk((t) => kalanA(t, s.T) - 1 / s.k, 0, 1000));
};
S["fiz12-atom-aktivite-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return y1(bolAk((T) => kalanA(s.t, T) - s.A2 / s.A1, 0.01, 1000));
  if (k === 2) return y2(s.A * 1e10 / (L2A / (s.T * 3600)) / 1e14);
  if (k === 3) return Math.round(s.A / kalanA(s.t, 6));
  if (k === 4) { const N = s.A * 1e6 / (L2A / (8 * 86400)); return y1(N * 131 / 6e23 * 1e9); }
  return y2(s.N0 * (1 - kalanA(s.n, 1)));
};
S["fiz12-atom-aktivite-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return y1(bolAk((t) => s.r * kalanA(t, s.T1) - kalanA(t, s.T2), 0, 1000));
  if (k === 2) return y2(L2A / (s.T * 3.15e7) * s.m * 6e23 / s.M / 1e10);
  if (k === 3) return y1((L2A / s.T1 / s.M1) / (L2A / s.T2 / s.M2));
  return y1(bolAk((t) => kalanA(t, s.T) - 1 / s.r, 0, 1e5));
};
S["fiz12-atom-aktivite-acik"] = { parts: { 0: (s) => Math.round(s.A0 * kalanA(s.t, s.T)), 1: (s) => Math.round(1000 * L2A / s.T) / 1000 } };
// a12-q-degeri: Q kütle tablosundan ayrıca hesaplanır; kinetik enerji paylaşımı momentum korunumu ile sayısal çözülür.
const KT = { "1H": 1.007825, n: 1.008665, "2H": 2.014102, "3H": 3.016049, "3He": 3.016029, "4He": 4.002603, "6Li": 6.015123, "7Li": 7.016004, "14N": 14.003074, "17O": 16.999132, "226Ra": 226.02541, "222Rn": 222.017578, "210Po": 209.982874, "206Pb": 205.974465 };
const qOf = (a, b) => (a.reduce((x, k) => x + KT[k], 0) - b.reduce((x, k) => x + KT[k], 0)) * 931.5;
const TEP = { dt: [["2H", "3H"], ["4He", "n"]], dd: [["2H", "2H"], ["3He", "n"]], dhe3: [["2H", "3He"], ["4He", "1H"]], li6n: [["6Li", "n"], ["4He", "3H"]], pli7: [["1H", "7Li"], ["4He", "4He"]], ra: [["226Ra"], ["222Rn", "4He"]], po: [["210Po"], ["206Pb", "4He"]], n14: [["14N", "4He"], ["17O", "1H"]], tp: [["3H", "1H"], ["3He", "n"]] };
const qT = (k) => qOf(...TEP[k]);
const q2 = (x) => Math.round(x * 100) / 100;
// Durgun ananın iki parçaya bölünmesi: p eşit; K1 + K2 = Q ⇒ K1 bulunur (kökle)
const payK = (Q, m1, m2) => bolAk((K1) => K1 + K1 * m1 / m2 - Q, 0, Q);
S["fiz12-atom-q-degeri-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return q2(qT(["dt", "dd", "dhe3"][s.i - 1]));
  if (k === 2) return q2(qT(["ra", "po"][s.i - 1]));
  if (k === 3) return q2(s.x * 1e-3 * 931.5);
  if (k === 4) return q2(qT(["pli7", "li6n"][s.i - 1]));
  const key = ["dt", "dd", "dhe3"][s.i - 1];
  const nuk = { dt: 5, dd: 4, dhe3: 5 }[key];
  return q2((s.Q / nuk) / (173.3 / 236));
};
S["fiz12-atom-q-degeri-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return q2(s.Q / 931.5 * 1000);
  if (k === 2) return q2(-qT(["n14", "tp"][s.i - 1]));
  if (k === 3) return q2(payK(s.Q, 4, s.Ad));
  if (k === 4) return q2(s.P * 1e6 / (s.Q * 1.6e-13) / 1e18);
  const key = ["dt", "dd", "dhe3"][s.i - 1], mk = TEP[key][0].reduce((x, n) => x + KT[n], 0);
  return q2(s.Q * 1.6e-13 / (mk * 1.66e-27) / 1e14);
};
S["fiz12-atom-q-degeri-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const N = s.m * 1e-3 / ((KT["2H"] + KT["3H"]) * 1.66e-27); return q2(N * s.Q * 1.6e-13 / 1e11); }
  if (k === 2) return Math.round(1000 * (s.Q - payK(s.Q, 4, s.Ad)));
  if (k === 3) { const N = s.P * 1e6 * 86400 / (200 * 1.6e-13); return Math.round(N / 6e23 * 235); }
  if (k === 4) { const N = s.k * 3.8e26 / (26.7 * 1.6e-13); return q2(4 * N * 1.67e-27 / 1e11); }
  // eşik: kütle merkezi çerçevesinde kullanılabilir enerji = K·m_X/(m_a + m_X) = |Q|
  return q2(bolAk((K) => K * s.mX / (s.ma + s.mX) - s.A, 0, 100));
};
S["fiz12-atom-q-degeri-acik"] = { parts: { 0: (s) => q2(qT(["dt", "dd", "dhe3"][s.i - 1]) / 0.9315), 1: (s) => q2(qT(["dt", "dd", "dhe3"][s.i - 1])) } };

// a12-elektron-dalgasi: λ = h/p; elektronda metinde verilen λ = 1,23/√V nm ilişkisi, Bohr'da çevrenin dalga boyuna bölünmesi
// (n tam sayısı aranarak), kırınımda yol farkının dalga boyuna eşitlendiği açı ikiye bölmeyle bulunur.
const hP = 6.6e-34, meP = 9.1e-31;
const lamV = (V) => 1.23 / Math.sqrt(V); // nm
const cevre = (n, Z) => 2 * 3.14 * 0.053 * n * n / Z;
S["fiz12-atom-elektron-dalgasi-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return y1(lamV(s.V) * 1000);
  if (k === 2) return Math.round(1000 * hP / (meP * s.v * 1e6) * 1e9) / 1000;
  if (k === 3) return y2(hP / (s.m * s.v) / 1e-34);
  if (k === 4) return Math.round(1000 * cevre(s.n, 1) / s.n) / 1000;
  return y2(hP / (s.L * 1e-9) / 1e-24);
};
S["fiz12-atom-elektron-dalgasi-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return Math.round(bolAk((V) => lamV(V) - s.L, 0.01, 1e7));
  if (k === 2) return y1(Math.sqrt(s.M));
  if (k === 3) return y2(1 / (s.k * s.k));
  if (k === 4) return y2(hP / (meP * s.L * 1e-9) / 1e6);
  for (let n = 1; n < 20; n++) if (Math.abs(0.053 * n * n - s.r) < 1e-9) return n;
  return NaN;
};
S["fiz12-atom-elektron-dalgasi-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const lam = lamV(s.V); return y1(bolAk((t) => s.d * Math.sin(t * Math.PI / 180) - lam, 0, 90)); }
  if (k === 2) return Math.round((1240 / s.L) / Math.pow(1.23 / s.L, 2));
  if (k === 3) return Math.round(1000 * cevre(s.n, s.Z) / s.n) / 1000;
  if (k === 4) return y1(hP / Math.sqrt(2 * 1.67e-27 * s.K * 1.6e-19) * 1e12);
  return y2(lamV(s.V1) / lamV(s.k * s.V1));
};
S["fiz12-atom-elektron-dalgasi-acik"] = { parts: { 0: (s) => y1(lamV(s.V) * 1000), 1: (s) => y2(hP / (lamV(s.V) * 1e-9) / 1e-24) } };

// a12-yari-kalinlik: üstel soğurma I = I₀·e^(−μx), μ = ln2/x½ tanımından; ters sorular ikiye bölmeyle (μ ya da x aranır).
const gecen = (x, xh) => Math.exp(-Math.LN2 / xh * x);
const ykBol = (g, lo, hi) => { const a = g(lo) > 0; for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if ((g(m) > 0) === a) lo = m; else hi = m; } return (lo + hi) / 2; };
const xhBul = (x, oran) => ykBol((xh) => gecen(x, xh) - oran, 1e-4, 1e4);
const kal = (oran, xh) => ykBol((x) => gecen(x, xh) - oran, 0, 1e4);
const yr = (x, k) => Math.round(x * Math.pow(10, k)) / Math.pow(10, k);
S["fiz12-atom-yari-kalinlik-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return Math.round(s.I0 * gecen(s.x, s.xh));
  if (k === 2) return yr(100 * gecen(s.x, s.xh), 1);
  if (k === 3) return yr(kal(Math.pow(2, -s.n), s.xh), 1);
  if (k === 4) return yr(kal(0.1, s.xh), 2);
  return yr(Math.LN2 / s.xh, 3);
};
S["fiz12-atom-yari-kalinlik-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return yr(xhBul(s.x, s.I / s.I0), 2);
  if (k === 2) return Math.round(s.I / gecen(s.x, s.xh));
  if (k === 3) return yr(kal(gecen(s.x1, s.h1), s.h2), 1);
  if (k === 4) return yr(ykBol((mu) => Math.exp(-mu * s.x) - 1 / s.r, 1e-6, 100), 3);
  return yr(xhBul(s.x10, 0.1), 2);
};
S["fiz12-atom-yari-kalinlik-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return yr(100 * gecen(s.x1, s.h1) * gecen(s.x2, s.h2), 2);
  if (k === 2) return Math.round(s.I1 * Math.pow(s.d1 / s.d2, 2) * gecen(s.x, s.xh));
  if (k === 3) return yr(kal(s.Dl / s.D0, s.xh), 2);
  if (k === 4) { const a = Math.pow(0.5, s.t / s.T); return yr(kal(a, s.xh), 1); } // etkinlik a katına iner; aynı şiddet için zırhın geçirgenliği 1/a kat artabilir
  return yr(xhBul(s.x, (s.N1 - s.B) / (s.N0 - s.B)), 2);
};
S["fiz12-atom-yari-kalinlik-acik"] = { parts: { 0: (s) => Math.round(s.I0 * gecen(s.x, s.xh)), 1: (s) => yr(kal(1 / 16, s.xh), 1) } };

// a12-doz: enerji muhasebesi adım adım (parçacık sayısı → J → J/kg → Gy → ağırlıkla Sv); ters sorular ikiye bölmeyle.
const MEVJ = 1.6e-13, WR = { 1: 1, 2: 10, 3: 20 };
const dozGy = (EJ, m) => EJ / m;
const dzr = (x, k) => Math.round(x * Math.pow(10, k)) / Math.pow(10, k);
S["fiz12-atom-doz-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return dzr(dozGy(s.E, s.m) * 1000, 2);
  if (k === 2) return Math.round(WR[s.k] * s.D);
  if (k === 3) { let H = 0; for (let i = 0; i < s.t; i++) H += s.r; return dzr(H / 1000, 2); }
  if (k === 4) return Math.round(ykBol((E) => dozGy(E, s.m) * 1000 - s.D, 0, 100) * 1000);
  return dzr(dozGy(s.N8 * 1e8 * s.E * MEVJ, s.m) * 1e6, 1);
};
S["fiz12-atom-doz-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return Math.round(ykBol((t) => s.r * t / 1000 - s.L, 0, 1e7));
  if (k === 2) return dzr(ykBol((D) => WR[s.k] * D - s.H, 0, 1e4), 1);
  if (k === 3) return dzr(ykBol((m) => dozGy(s.E, m) * 1000 - s.D, 1e-3, 1e4), 1);
  if (k === 4) return dzr(ykBol((N) => dozGy(N * 1e9 * s.E * MEVJ, s.m) * 1000 - s.D, 0, 1e6), 2);
  return dzr(WR[3] * s.Da + WR[1] * s.Dg, 1);
};
S["fiz12-atom-doz-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const bozunma = s.A * 1e6 * s.t * 3600; return dzr(dozGy(bozunma * s.E * MEVJ * s.fr, s.m) * 1e6, 2); }
  if (k === 2) return dzr(s.r1 * Math.pow(1 / s.d, 2) * s.t, 1);
  if (k === 3) return dzr(s.r * s.t * gecen(s.n, 1), 1);
  if (k === 4) return dzr(ykBol((dT) => 4200 * dT - s.D, 0, 1) * 1000, 3);
  return dzr(WR[3] * dozGy(s.A * s.t * 86400 * s.E * MEVJ, s.m) * 1000, 1);
};
S["fiz12-atom-doz-acik"] = { parts: { 0: (s) => dzr(dozGy(s.E, s.m) * 1000, 2), 1: (s) => dzr(WR[3] * dozGy(s.E, s.m) * 1000, 2) } };

// --- a12-bragg: alttaki düzlemden yansıyan ışının fazladan yolu geometriyle (2d/sin θ − 2·(d/tan θ)·cos θ), açılar ikiye bölmeyle ---
const brSin = { 30: 0.5, 37: 0.6, 53: 0.8 };
const brYol = (d, th) => 2 * d / Math.sin(th) - 2 * (d / Math.tan(th)) * Math.cos(th);
const brAci = (d, yol) => { let lo = 1e-9, hi = Math.PI / 2; for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (brYol(d, m) < yol) lo = m; else hi = m; } return (lo + hi) / 2; };
const brTh = (deg) => Math.asin(brSin[deg]);
const brr = (x, k) => Math.round(x * Math.pow(10, k)) / Math.pow(10, k);
const brDB = (V) => 1.226 / Math.sqrt(V);
S["fiz12-atom-bragg-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return brr(brYol(s.d, brTh(s.th)), 0);
  if (k === 2) return brr(s.l / brYol(1, brTh(s.th)), 0);
  if (k === 3) { const d = 1, l = brYol(d, Math.asin(s.s1)); return brr(Math.sin(brAci(d, 2 * l)), 2); }
  if (k === 4) { let n = 0; while (2 * s.d >= (n + 1) * s.l) n++; return n; }
  return brr(Math.sin(brAci(s.d, s.l)), 3);
};
S["fiz12-atom-bragg-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return brr(Math.sin(brAci(s.d, 1240 / s.V)), 3);
  if (k === 2) return brr(brYol(s.d, brTh(s.th)) / 2, 0);
  if (k === 3) return brr(Math.sin(brAci(s.d, brDB(s.V))), 3);
  if (k === 4) { const lam = 100, dA = lam / brYol(1, brTh(s.t1)), dB = lam / brYol(1, brTh(s.t2)); return brr(dA / dB, 2); }
  return brr(1240 / brYol(s.d, brTh(s.th)), 2);
};
S["fiz12-atom-bragg-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { let lo = 0.01, hi = 1e4; for (let i = 0; i < 200; i++) { const V = (lo + hi) / 2; if (s.n * 1240 / V > brYol(s.d, Math.PI / 2)) lo = V; else hi = V; } return brr((lo + hi) / 2, 2); }
  if (k === 2) { const l = brYol(s.d, brTh(s.th)) / 2; let lo = 0.01, hi = 1e6; for (let i = 0; i < 200; i++) { const V = (lo + hi) / 2; if (brDB(V) > l) lo = V; else hi = V; } return brr((lo + hi) / 2, 0); }
  if (k === 3) return brr((brAci(s.d, 2 * s.l) - brAci(s.d, s.l)) * 180 / Math.PI, 1);
  if (k === 4) { const d = 1, l = brYol(d, Math.asin(s.s1)); return brr(Math.sin(brAci(d, 2 * s.k * l)), 3); }
  const l = 6.6e-34 / (1.67e-27 * s.v) * 1e12; return brr(Math.sin(brAci(s.d, l)), 3);
};
S["fiz12-atom-bragg-acik"] = { parts: {
  0: (s) => brr(brYol(s.d, Math.asin(s.sn)), 0),
  1: (s) => brr(1240 / brr(brYol(s.d, Math.asin(s.sn)), 0), 2),
  2: (s) => brr(Math.sin(brAci(s.d, 2 * brYol(s.d, Math.asin(s.sn)))), 3),
} };

// --- a12-franck-hertz: elektron yol boyunca adım adım hızlanır, enerjisi E₁'e ulaşınca bir uyarma yapıp E₁ kaybeder (döngüyle sayım) ---
const fhYol = (V, E, n = 20000) => { let K = 0, say = 0, konum = []; for (let i = 1; i <= n; i++) { K += V / n; if (K >= E - 1e-12) { K -= E; say++; konum.push(i / n); } } return { K, say, konum }; };
const fhCukur = (E, c, k) => { let V = c, adim = 0; while (adim < k) { V += E; adim++; } return V; };
const fhr = (x, k) => Math.round(x * Math.pow(10, k)) / Math.pow(10, k);
const FH_E = [2.1, 4.9, 6.7, 10.2];
S["fiz12-atom-franck-hertz-kolay"] = (s) => {
  const k = s.kurgu, E = FH_E[s.j - 1];
  if (k === 1) return fhr((s.Vb - s.Va), 2);
  if (k === 2) return fhr(1240 / E, 0);
  if (k === 3) return fhYol(s.V, E).say;
  if (k === 4) return fhr(fhYol(s.V, E).K, 2);
  return fhr(fhCukur(E, s.c, s.n), 2);
};
S["fiz12-atom-franck-hertz-orta"] = (s) => {
  const k = s.kurgu, E = s.j ? FH_E[s.j - 1] : 0;
  if (k === 1) return fhr(1240 / s.l, 2);
  if (k === 2) return fhr((s.Vb - s.Va) / s.m, 2);
  if (k === 3) return fhr(s.V1 - E, 2);
  if (k === 4) return fhr(Math.sqrt(2 * E * 1.6e-19 / 9.1e-31) / 1e6, 2);
  let n = 0; while (fhCukur(E, s.c, n + 1) <= s.V) n++; return n;
};
S["fiz12-atom-franck-hertz-zor"] = (s) => {
  const k = s.kurgu, E = s.j ? FH_E[s.j - 1] : 0;
  if (k === 1) return fhr(fhYol(s.V, E).K - s.Ur, 2);
  if (k === 2) return fhr(fhYol(s.V, E).konum[1] * s.D, 1);
  if (k === 3) return fhYol(s.V, 1240 / s.l).say;
  if (k === 4) { const K = s.V - E; return fhr(Math.sqrt(2 * K * 1.6e-19 / 9.1e-31) / 1e6, 2); }
  return fhr((s.Vb - s.Va) / 2 * 1.6e-19 / 6.6e-34 / 1e15, 2);
};
S["fiz12-atom-franck-hertz-acik"] = { parts: {
  0: (s) => fhYol(s.V, FH_E[s.j - 1]).say,
  1: (s) => fhr(fhYol(s.V, FH_E[s.j - 1]).K, 2),
  2: (s) => fhr(1240 / FH_E[s.j - 1], 0),
} };

// --- a12-rtg: çekirdek sayısı N(t) = N₀·e^(−λt) (λ = ln 2/T) ile izlenir, güç P = λ·N·E; ters sorular ikiye bölmeyle. ---
const rtY = 3.15e7, rtE = 5.6 * 1.6e-13, rtNA = 6e23, rtLn2 = 0.69;
const rtLam = (T) => rtLn2 / (T * rtY);
const rtN = (N0, T, t) => N0 * Math.exp(-rtLam(T) * t * rtY * Math.log(2) / rtLn2);
const rtBis = (fn, hedef, a, b) => { let fa = fn(a) - hedef; for (let i = 0; i < 300; i++) { const m = (a + b) / 2, fm = fn(m) - hedef; if ((fa < 0) === (fm < 0)) { a = m; fa = fm; } else b = m; } return (a + b) / 2; };
const rtr = (x, k) => Math.round(x * Math.pow(10, k)) / Math.pow(10, k);
const rtPg = (N, T, E = rtE) => rtLam(T) * N * E;
S["fiz12-atom-rtg-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const N0 = s.P0 / rtPg(1, 88); return rtr(rtPg(rtN(N0, 88, s.t), 88), 1); }
  if (k === 2) return rtr(rtBis((t) => rtN(1, s.T, t), 1 / s.k, 0, 1e5), 1);
  if (k === 3) return rtr(s.A * 1e15 * rtE, 0);
  if (k === 4) return rtr(s.P / rtE / 1e15, 2);
  return rtr(s.A * 1e15 / rtLam(88) / 1e24, 2);
};
S["fiz12-atom-rtg-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return rtr(s.P / rtPg(1, 88) / rtNA * 0.238, 2);
  if (k === 2) { const N0 = s.P0 / rtPg(1, 88); return rtr(s.eta / 100 * rtPg(rtN(N0, 88, s.t), 88), 0); }
  if (k === 3) return rtr(rtBis((t) => s.P0 * rtN(1, 88, t), s.Pm, 0, 1e5), 1);
  if (k === 4) return rtr(rtN(1, 28.8, s.t) / rtN(1, 88, s.t), 2);
  return rtr(rtPg(1000 / s.M * rtNA, s.T, s.E * 1.6e-13), 0);
};
S["fiz12-atom-rtg-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const N0 = s.m / 0.238 * rtNA; return rtr((N0 - rtN(N0, 88, s.t)) * rtE / 1e12, 2); }
  if (k === 2) return rtr(rtBis((T) => rtN(s.P1, T, s.dt), s.P2, 0.01, 1e6), 1);
  if (k === 3) { const Pr = s.Pr * rtN(1, 88, s.t); return rtr(rtBis((r) => s.Ps / (r * r), Pr, 0.01, 1e4), 2); }
  if (k === 4) { const n0 = s.m / 0.238; return rtr((n0 - rtN(n0, 88, s.t)) * 22.4, 2); }
  { const P0 = s.Pm / (s.eta / 100) / rtN(1, 88, s.t); return rtr(P0 / rtPg(1, 88) / rtNA * 0.238, 2); }
};
S["fiz12-atom-rtg-acik"] = { parts: {
  0: (s) => rtr(rtPg(s.m / 0.238 * rtNA, 88), 0),
  1: (s) => rtr(s.eta / 100 * rtPg(rtN(s.m / 0.238 * rtNA, 88, s.t), 88), 0),
  2: (s) => rtr(rtBis((t) => rtN(1, 88, t), 0.1, 0, 1e5), 1),
} };

// --- a12-moderator: esnek çarpışmalar momentum ve enerji korunumuyla sayısal çözülür (1B için ikinci dereceden
//     denklemin kökü, 2B için kütle merkezi çerçevesinde açı taraması); çarpışma sayıları tek tek sayılır. ---
const mor = (x, k) => Math.round(x * Math.pow(10, k)) / Math.pow(10, k);
// 1B merkezî esnek çarpışma: m1 = 1, hız v; m2 = A durgun. Sonuç [v1', v2'] (ikinci kök; v1' = v çözümü atılır)
const mo1B = (A, v) => { // momentum: v = a + A·b; enerji: v² = a² + A·b² ⇒ b'yi ikiye bölmeyle bul (b > 0)
  const g = (b) => { const a = v - A * b; return a * a + A * b * b - v * v; };
  let lo = 1e-12 * v, hi = 2 * v / A * 1.5; for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (g(m) < 0) lo = m; else hi = m; }
  const b = (lo + hi) / 2; return [v - A * b, b]; };
// 2B: laboratuvar saçılma açısı θ için nötronun enerji oranı (KM çerçevesinde χ taranır)
const mo2B = (A, th) => { const vc = 1 / (A + 1), u = A / (A + 1); // KM hızı ve nötronun KM'ye göre hızı (v = 1)
  const lab = (chi) => { const x = vc + u * Math.cos(chi), y = u * Math.sin(chi); return [Math.atan2(y, x) * 180 / Math.PI, x * x + y * y]; };
  let lo = 0, hi = Math.PI; for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (lab(m)[0] < th) lo = m; else hi = m; } return lab((lo + hi) / 2)[1]; };
const moXi = (k) => [1, 0.725, 0.158][k - 1];
const moA = (j) => [2, 9, 12, 16][j - 1];
S["fiz12-atom-moderator-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const [a] = mo1B(moA(s.j), 1); return mor(s.E0 * a * a, 2); }
  if (k === 2) { const A = moA(s.j), [, b] = mo1B(A, 1); return mor(s.E0 * A * b * b, 2); }
  if (k === 3) { const [a] = mo1B(s.A, 1); return mor(Math.abs(a), 2); }
  if (k === 4) return mor(Math.sqrt(2 * s.E * 1.6e-19 / 1.67e-27), 0);
  { const LN = mor(Math.log(s.E0 * 1e6 / 0.025), 1); return mor(LN / moXi(s.k), 0); }
};
S["fiz12-atom-moderator-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const A = [2, 9, 12][s.i - 1]; let E = 2e6, n = 0; const [a] = mo1B(A, 1); while (E >= s.El) { E *= a * a; n++; } return n; }
  if (k === 2) { const q = s.q / 100; let lo = 1.01, hi = 100; for (let i = 0; i < 100; i++) { const m = (lo + hi) / 2; const [a] = mo1B(m, 1); if (a * a < q) lo = m; else hi = m; } return mor((lo + hi) / 2, 0); }
  if (k === 3) { const xa = [0.158, 0.158, 0.725][s.i - 1], xb = [1, 0.725, 1][s.i - 1]; return mor(xb / xa, 2); }
  if (k === 4) return mor(s.E0 * mo2B(1.0000001, s.th), 2);
  return mor(2e6 * Math.exp(-s.n * 0.725), 0);
};
S["fiz12-atom-moderator-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return mor(s.E0 * mo2B(moA(s.j), 90), 2);
  if (k === 2) { const A = moA(s.j), v = Math.sqrt(2 * s.E0 * 1.6e-13 / 1.67e-27), [, b] = mo1B(A, v); return mor(b / 1e6, 2); }
  if (k === 3) { const c = [2, 2, 1][s.j - 1], s1 = [20, 3.4, 6.1][s.j - 1], x1 = [1, 0.725, 0.209][s.j - 1]; const p1 = c * s1 / (c * s1 + 3.8); return mor(18.2 / (p1 * x1 + (1 - p1) * 0.12), 0); }
  if (k === 4) { const E1 = s.E0 * mo2B(1.0000001, s.th), [a] = mo1B(12, 1); return mor(E1 * a * a, 3); }
  return mor(Math.sqrt(2 * 1.38e-23 * s.T / 1.67e-27), 0);
};
S["fiz12-atom-moderator-acik"] = { parts: {
  0: (s) => { const A = [2, 12][s.i - 1], [a] = mo1B(A, 1); return mor(s.E0 * a * a, 3); },
  1: (s) => { const A = [2, 12][s.i - 1], [, b] = mo1B(A, 1); return mor(s.E0 * A * b * b, 3); },
  2: (s) => mor(mor(Math.log(s.E0 * 1e6 / 0.025), 1) / [0.725, 0.158][s.i - 1], 0),
} };

// a12-zincir-denge: çekirdek sayıları küçük zaman adımlarıyla (dN/dt = −λN, ürün +λN) sayısal ilerletilir; denge,
// uzun benzetim sonundaki N_Y/N_X oranından; birikme ise benzetimle okunur. λ = ln 2/T½ (verilen 0,693 ile).
const zdR = (x, k) => Math.round(x * Math.pow(10, k)) / Math.pow(10, k);
const zdSim = (lam, N0, tSon, adim = 20000) => { // lam: [λ1, λ2, ...] zincir; N0: başlangıç dizisi
  let N = N0.slice(); const h = tSon / adim;
  for (let i = 0; i < adim; i++) { const d = N.map((n, j) => -lam[j] * n + (j > 0 ? lam[j - 1] * N[j - 1] : 0)); N = N.map((n, j) => n + h * d[j]); }
  return N;
};
const zdDenge = (Tlist) => { // Tlist: yarı ömürler (aynı birim); dengedeki N_j/N_0
  const lam = Tlist.map((T) => Math.log(2) / T), tSon = 40 * Math.max(...Tlist.slice(1)), N = zdSim(lam, [1].concat(Tlist.slice(1).map(() => 0)), tSon, 40000);
  return N.map((n) => n / N[0]);
};
const zdBirik = (TY, t) => { const lam = [1e-12, Math.log(2) / TY], N = zdSim(lam, [1, 0], t, 20000); return (lam[1] * N[1]) / (lam[0] * N[0]); }; // A_Y/A_X
S["fiz12-atom-zincir-denge-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return zdR(s.NX * 1e4 * zdDenge([s.TX * 365, s.TY])[1], 2);
  if (k === 2) return zdR((0.693 * s.NX * 1e20) / (s.TX * 365 * 86400) / 1e6, 2);
  if (k === 3) return zdR(100 * zdBirik(s.TY, s.t), 1);
  if (k === 4) { let lo = 0, hi = 50 * s.TY; for (let i = 0; i < 50; i++) { const m = (lo + hi) / 2; if (zdBirik(s.TY, m) < s.fr) lo = m; else hi = m; } return zdR(lo, 1); }
  return zdR(s.mX * 1e6 * zdDenge([s.TX * 365, s.TY])[1] * (s.AY / s.AX), 2);
};
S["fiz12-atom-zincir-denge-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { let lo = 1, hi = 1e5; for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2; if (s.TY / (m * 365) * s.NX * 1e4 > s.NY) lo = m; else hi = m; } return zdR(lo, 0); }
  if (k === 2) { let lo = 0.01, hi = 100; for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if (zdBirik(m, s.t) > s.r) lo = m; else hi = m; } return zdR(lo, 2); }
  if (k === 3) return zdR((2 * 0.693 * s.NX * 1e20) / (s.TX * 365 * 86400) / 1e6, 2);
  if (k === 4) return zdR(s.AXv * zdBirik(s.TY, s.t), 2);
  { const AY = s.AXv * 1e6 * zdBirik(s.TY, s.n * s.TY); return zdR((AY * s.TY * 86400) / 0.693 / 1e12, 2); }
};
S["fiz12-atom-zincir-denge-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return zdR((s.TYd / (s.TX * 365 * 24 * 60)) * 1e9, 2);
  if (k === 2) return zdR(s.NX * 1e4 * zdDenge([s.TX * 365, s.TY, s.TZ])[2], 2);
  if (k === 3) return zdR(1 + zdBirik(s.TY, s.t), 2);
  if (k === 4) { let lo = 0, hi = 50 * s.TY; for (let i = 0; i < 50; i++) { const m = (lo + hi) / 2; if (100 * (1 - zdBirik(s.TY, m)) > s.p) lo = m; else hi = m; } return zdR(lo, 1); }
  { const NXNY = ((s.mX * 1e6) / s.AX) / (s.mY / s.AY); return zdR((s.TY * NXNY) / 365, 0); }
};
S["fiz12-atom-zincir-denge-acik"] = { parts: {
  0: (s) => zdR((0.693 * s.NX * 1e20) / (s.TX * 365 * 86400) / 1e6, 2),
  1: (s) => zdR(s.NX * 1e4 * zdDenge([s.TX * 365, s.TY])[1], 2),
  2: (s) => { let lo = 0, hi = 50 * s.TY; for (let i = 0; i < 50; i++) { const m = (lo + hi) / 2; if (zdBirik(s.TY, m) < 0.9) lo = m; else hi = m; } return zdR(lo, 1); },
} };

// a12-bohr-akim: elektronun yörüngedeki konumu zamanla ilerletilip bir referans yarı doğrudan geçiş sayısı sayılır
// (periyot ve akım bu sayımdan), çekirdekteki alan Biot–Savart toplamıyla, manyetik moment yörünge çokgeninin alanıyla bulunur.
const bkR = (x, k) => Math.round(x * Math.pow(10, k)) / Math.pow(10, k);
const bkYor = (n, Z) => ({ r: (5.3e-11 * n * n) / Z, v: (2.2e6 * Z) / n });
const bkPer = (n, Z) => { // geçiş sayımı: θ = v·t/r; 0 açısından geçişler
  const { r, v } = bkYor(n, Z), dt = r / v / 200; let th = 0, t = 0, gec = [];
  while (gec.length < 6) { const nt = th + (v * dt) / r; if (Math.floor(nt / (2 * Math.PI)) > Math.floor(th / (2 * Math.PI))) gec.push(t + (dt * (2 * Math.PI * Math.ceil(th / (2 * Math.PI) + 1e-12) - th)) / (nt - th)); th = nt; t += dt; }
  return (gec[5] - gec[0]) / 5;
};
const bkAkim = (n, Z) => 1.6e-19 / bkPer(n, Z);
const bkB = (n, Z) => { const { r } = bkYor(n, Z), I = bkAkim(n, Z), N = 4000; let B = 0; for (let i = 0; i < N; i++) { const a = (2 * Math.PI * i) / N, dl = (2 * Math.PI * r) / N; B += (1e-7 * I * dl) / (r * r); } return B; }; // dl ⊥ r̂
const bkMu = (n, Z) => { const { r } = bkYor(n, Z), N = 4000; let A = 0; for (let i = 0; i < N; i++) { const a1 = (2 * Math.PI * i) / N, a2 = (2 * Math.PI * (i + 1)) / N; A += 0.5 * r * r * (Math.cos(a1) * Math.sin(a2) - Math.cos(a2) * Math.sin(a1)); } return bkAkim(n, Z) * A; };
S["fiz12-atom-bohr-akim-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return bkR(bkPer(s.n, 1) * 1e16, 2);
  if (k === 2) return bkR(bkAkim(s.n, 1) * 1e3, 3);
  if (k === 3) return bkR(bkYor(s.n, 1).v / 1e6, 3);
  if (k === 4) return bkR(1 / bkPer(s.n, 1) / 1e15, 3);
  return bkR(bkYor(s.n, s.Z).r * 1e9, 3);
};
S["fiz12-atom-bohr-akim-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return bkR(bkMu(s.n, 1) * 1e24, 2);
  if (k === 2) return bkR(bkB(s.n, 1), 3);
  if (k === 3) return bkR(bkAkim(s.n1, 1) / bkAkim(s.n2, 1), 0);
  if (k === 4) return bkR((s.tau * 1e-9) / bkPer(s.n, 1) / 1e6, 2);
  { const { r, v } = bkYor(s.n, 1); return bkR(9.1e-31 * v * r * 1e34, 2); }
};
S["fiz12-atom-bohr-akim-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return bkR(bkAkim(s.n, s.Z) * 1e3, 3);
  if (k === 2) return bkR(bkB(s.n, s.Z), 1);
  if (k === 3) return bkR((bkMu(s.n1, 1) - bkMu(s.n2, 1)) * 1e24, 2);
  if (k === 4) { const K = (13.6 / (s.n * s.n)) * 1.6e-19; return bkR(Math.sqrt((2 * K) / 9.1e-31) / 1e6, 2); }
  { let best = 1, e = 1e9; for (let n = 1; n <= 10; n++) { const d = Math.abs(bkMu(n, 1) * 1e24 - s.mu); if (d < e) { e = d; best = n; } } return best; }
};
S["fiz12-atom-bohr-akim-acik"] = { parts: {
  0: (s) => bkR(bkPer(s.n, 1) * 1e16, 2),
  1: (s) => bkR(bkAkim(s.n, 1) * 1e3, 3),
  2: (s) => bkR(bkB(s.n, 1), 3),
} };

// a12-pozitronyum: hidrojen verilerinden (13,6 eV, 0,053 nm; çekirdek sonsuz ağır) indirgenmiş kütle oranıyla ölçeklenir:
// μ = m₁m₂/(m₁ + m₂); E ∝ μ, yarıçap ∝ 1/μ. Hız ve kuvvet, kütle merkezi çevresinde Coulomb kuvveti = merkezcil kuvvet ile bulunur.
const pzR = (x, k) => Math.round(x * Math.pow(10, k)) / Math.pow(10, k);
const pzMu = (m1, m2) => m1 * m2 / (m1 + m2); // m_e biriminde
const pzE = (n, m = 1) => 13.6 * pzMu(m, m) / (n * n); // bağlanma enerjisi (eV), parçacık + karşıt parçacık (kütle m·m_e)
const pzD = (n) => 0.053 * n * n / pzMu(1, 1); // nm
const pzFoton = (a, b) => pzE(b) - pzE(a); // a → b (a > b), eV
S["fiz12-atom-pozitronyum-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return pzR(pzE(s.n), 2);
  if (k === 2) return pzR(pzD(s.n), 3);
  if (k === 3) return pzR(pzFoton(s.n2, s.n1), 2);
  if (k === 4) { const EH = 1240 / s.lh, EPs = EH * pzMu(1, 1) / 1; return Math.round(1240 / EPs); }
  return Math.round(1240 / pzFoton(s.n2, s.n1));
};
S["fiz12-atom-pozitronyum-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { for (let n = s.n1 + 1; n < 50; n++) if (Math.abs(pzFoton(n, s.n1) - s.E) < 0.002) return n; return -1; }
  if (k === 2) return pzR(pzE(s.n) * pzMu(1, 1) / 1 * 1, 2); // eşit kütleler: K_e = |E|/2 = |E|·μ/m_e
  if (k === 3) return Math.round(1240 / pzE(s.n));
  if (k === 4) return 2 * 511 - s.E1 - s.E2;
  return pzR(s.v * 1e6 * 142e-9 * 100, 1);
};
S["fiz12-atom-pozitronyum-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return pzR(pzFoton(s.n2, 1) - 13.6 / (s.m * s.m), 2);
  if (k === 2) { const d = pzD(s.n) * 1e-9, ke2 = 9e9 * 1.6e-19 * 1.6e-19; return pzR(Math.sqrt(ke2 / (2 * 9.1e-31 * d)) / 1e6, 2); } // m v²/(d/2) = ke²/d²
  if (k === 3) { const d = pzD(s.n) * 1e-9; return pzR(9e9 * 1.6e-19 * 1.6e-19 / (d * d) / 1e-9, 2); }
  if (k === 4) return pzR(pzE(s.n, s.q), 1);
  return pzR(pzFoton(s.i + 1, 1) - s.W, 2);
};
S["fiz12-atom-pozitronyum-acik"] = { parts: {
  0: (s) => pzR(pzE(s.n), 2),
  1: (s) => pzR(pzD(s.n), 3),
  2: (s) => Math.round(1240 / pzFoton(s.n, 1)),
} };

// a12-zeeman: alt düzey enerjileri E(m) = m·μ_B·B tek tek hesaplanır; çizgilerin dalga boyları λ = hc/E farkından
// (yaklaşıklık kullanmadan) bulunur ve ayrılma iki dalga boyunun farkı olarak alınır. μ_B = 5,79·10⁻⁵ eV/T.
const zmMu = 5.79e-5, zmH = 4.14e-15, zmHC = 1240, zmK = 8.62e-5;
const zmR = (x, k) => Math.round(x * Math.pow(10, k)) / Math.pow(10, k);
const zmBol = (fn, lo, hi) => { for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (fn(lo) * fn(m) <= 0) hi = m; else lo = m; } return (lo + hi) / 2; };
const zmE = (m, B) => m * zmMu * B;
// λ (nm) ve B için komşu bileşenlerin dalga boyu farkı (pm): E₀ = hc/λ; bileşenler E₀ + m·μ_B·B
const zmDl = (lam, B) => { const E0 = zmHC / lam; return (zmHC / (E0 - zmE(1, B) / 2) - zmHC / (E0 + zmE(1, B) / 2)) * 1000; };
S["fiz12-atom-zeeman-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return zmR((zmE(1, s.B) - zmE(0, s.B)) / 1e-5, 2);
  if (k === 2) { let n = 0; for (let m = -s.l; m <= s.l; m++) n++; return n; }
  if (k === 3) return zmR((zmE(1, s.B) - zmE(0, s.B)) / zmH / 1e9, 1);
  if (k === 4) return zmR((zmE(s.m2, s.B) - zmE(s.m1, s.B)) / 1e-5, 2);
  return zmR(zmDl(s.lam, s.B), 1);
};
S["fiz12-atom-zeeman-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return zmR(zmBol((B) => zmDl(s.lam, B) - s.dl, 0, 100), 2);
  if (k === 2) return zmR(zmBol((B) => zmE(1, B) / zmH / 1e9 - s.df, 0, 100), 2);
  if (k === 3) return zmR(zmBol((B) => (zmE(0.5, B) - zmE(-0.5, B)) * 2 / zmH / 1e9 - s.fg, 0, 100), 3);
  if (k === 4) return zmR(3e8 / (zmE(1, s.B) / zmH) * 100, 2);
  return zmR(zmDl(s.l2, 1) / zmDl(s.l1, 1), 2);
};
S["fiz12-atom-zeeman-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const E0 = zmHC / s.lam; return zmR((zmHC / (E0 - zmE(1, s.B)) - zmHC / (E0 + zmE(1, s.B))) * 1000, 1); }
  if (k === 2) return zmR(s.lam / (zmDl(s.lam, s.B) / 1000) / 1000, 1);
  if (k === 3) return zmR(s.lam / (zmDl(s.lam, s.B) / 1000) / s.m / 1000, 1);
  if (k === 4) return zmR(zmBol((B) => zmE(1, B) - zmK * s.T, 0, 1000), 2);
  return zmR(zmBol((B) => 2 * zmDl(s.lam, B) - s.dt, 0, 100), 2);
};
S["fiz12-atom-zeeman-acik"] = { parts: {
  0: (s) => zmR(zmE(1, s.B) / 1e-5, 2),
  1: (s) => zmR(zmDl(s.lam, s.B), 1),
  2: (s) => zmR(zmE(1, s.B) / zmH / 1e9, 1),
} };

// a12-hidrojen-21cm: hidrojenin aşırı ince geçişi f₀ = 1420 MHz. Foton enerjisi hf₀; birinci mertebe Doppler
// (frekansla verilen soruda Δf/f₀ = v/c, dalga boyuyla verilende Δλ/λ₀ = v/c); dönme süresi 2πR/v; ısıl hız √(2kT/m);
// Hubble uzaklığı cz/H₀. Birimler SI'ya çevrilip hesaplanır.
const hiR = (x, k) => Math.round(x * Math.pow(10, k)) / Math.pow(10, k);
const hiC = 3e8, hiF0 = 1420e6, hiHJ = 6.63e-34, hiHE = 4.14e-15, hiL0 = hiC / hiF0;
S["fiz12-atom-hidrojen-21cm-kolay"] = (s) => {
  const q = s.kurgu;
  if (q === 1) return hiR((s.P * 1e-18) / (hiHJ * hiF0) / 1e6, 2);
  if (q === 2) return Math.round(hiF0 * (s.v * 1e3) / hiC / 1e3);
  if (q === 3) return hiR(s.e / (hiHE * hiF0) / 1e6, 2);
  if (q === 4) return hiR(hiC / (s.fp * 1e6) * 100, 3);
  return hiR(1.24e-6 / (s.lam / 100) * 1e6, 2); // metinde hc = 1,24·10⁻⁶ eV·m verilir
};
S["fiz12-atom-hidrojen-21cm-orta"] = (s) => {
  const q = s.kurgu;
  if (q === 1) return Math.round(hiC * (hiF0 - s.fp * 1e6) / hiF0 / 1e3);
  if (q === 2) return Math.round(hiC * (0.21127 - s.lp / 100) / 0.21127 / 1e3); // λ₀ metinde verilir
  if (q === 3) return hiR(hiC * (s.d * 1e6) / (2 * hiF0) / 1e3, 1);
  if (q === 4) return Math.round(s.E * 1e-6 / hiHE / 1e6);
  return hiR(0.21127 * (s.v * 1e3) / hiC * 1e6, 1);
};
S["fiz12-atom-hidrojen-21cm-zor"] = (s) => {
  const q = s.kurgu;
  if (q === 1) { const v = hiC * (s.d * 1e6) / (2 * hiF0); return Math.round(2 * Math.PI * s.R * 3.09e19 / v / 3.15e13); }
  if (q === 2) return hiR(hiF0 * (1 - (s.v - s.u) * 1e3 / hiC) / 1e6, 3);
  if (q === 3) { const v = Math.sqrt(2 * 1.38e-23 * s.T / 1.67e-27); return hiR(hiF0 * v / hiC / 1e3, 2); }
  if (q === 4) return hiR(hiHE * hiF0 / (8.62e-5 * s.T) / 1e-4, 2);
  const z = (s.lp / 100) / 0.21127 - 1; return hiR(hiC * z / 1e3 / 70, 1);
};
S["fiz12-atom-hidrojen-21cm-acik"] = { parts: {
  0: (s) => hiR((s.P * 1e-18) / (hiHJ * hiF0) / 1e6, 2),
  1: (s) => Math.round(hiC * (hiF0 - s.fp * 1e6) / hiF0 / 1e3),
  2: (s) => hiR((hiC / (s.fp * 1e6) - hiL0) * 1e6, 1),
} };

// a12-rydberg-atomu: Bohr modeli r_n = r₁n², E_n = −E₁/n², v_n = v₁/n (r₁ = 0,053 nm, E₁ = 13,6 eV, v₁ = 2,19·10⁶ m/s).
// Geçiş enerjisi düzey enerjilerinin farkından, foton λ = hc/ΔE ve f = ΔE/h; yörünge periyodu 2πr/v. Ters sorularda
// n tam sayıları taranır (koşulu sağlayan en büyük/en küçük ya da hedefe en yakın n).
const ryR = (x, k) => Math.round(x * Math.pow(10, k)) / Math.pow(10, k);
const ryE = (n) => -13.6 / (n * n), ryRad = (n) => 0.053e-9 * n * n, ryV = (n) => 2.19e6 / n, ryPer = (n) => 2 * Math.PI * ryRad(n) / ryV(n);
const ryEn = (fn) => { let b = 1, e = Infinity; for (let n = 1; n <= 2000; n++) { const d = Math.abs(fn(n)); if (d < e) { e = d; b = n; } } return b; };
S["fiz12-atom-rydberg-atomu-kolay"] = (s) => {
  const q = s.kurgu, n = s.n;
  if (q === 1) return ryR(ryRad(n) * 1e6, 2);
  if (q === 2) return ryR(-ryE(n) * 1000, 2);
  if (q === 3) return ryR(ryV(n) / 1000, 1);
  if (q === 4) return ryR((ryE(n + 1) - ryE(n)) * 1e6, 1);
  return ryR(Math.pow(ryRad(n) / ryRad(1), 2) / 1e6, 2);
};
S["fiz12-atom-rydberg-atomu-orta"] = (s) => {
  const q = s.kurgu;
  if (q === 1) return ryEn((n) => ryRad(n) * 1e6 - s.r);
  if (q === 2) return ryR(1240 / (ryE(s.n + 1) - ryE(s.n)) * 1e-6, 2);
  if (q === 3) return ryR((ryE(s.n + 1) - ryE(s.n)) / 4.14e-15 / 1e9, 2);
  if (q === 4) return ryEn((n) => -ryE(n) * 1000 - s.E);
  return ryR(ryPer(s.n) * 1e9, 3);
};
S["fiz12-atom-rydberg-atomu-zor"] = (s) => {
  const q = s.kurgu;
  if (q === 1) { const n = s.n, fp = (ryE(n) - ryE(n - 1)) / 4.14e-15; return ryR(fp / (1 / ryPer(n)), 3); }
  if (q === 2) { let n = 1; while (2 * ryRad(n + 1) <= s.d * 1e-6) n++; return n; }
  if (q === 3) return ryR(1240 / (ryE(s.n + s.dn) - ryE(s.n)) * 1e-6, 2);
  if (q === 4) return ryR((s.L / 100 / s.u) / ryPer(s.n) / 1e5, 2);
  let n = 1; while (-ryE(n) > 4.14e-15 * s.fg * 1e9) n++; return n;
};
S["fiz12-atom-rydberg-atomu-acik"] = { parts: {
  0: (s) => ryR(ryRad(s.n) * 1e6, 3),
  1: (s) => ryR(-ryE(s.n) * 1000, 2),
  2: (s) => ryR(1240 / (ryE(s.n + 1) - ryE(s.n)) * 1e-6, 2),
} };

module.exports = S;
