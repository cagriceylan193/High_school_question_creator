// Bağımsız çözücüler — aile-27 (#38). Kalıp formüllerini kopyalamaz: devreleri düğüm gerilimi
// yöntemiyle (doğrusal denklem sistemi) çözer, en büyük gücü sayısal tarama ile bulur; kaldırma
// sorularında kuvvet dengesini sıvı seviyesi ya da kütle üzerinden sayısal kök bulmayla kurar.
"use strict";
const S = {};
const g = 10;
// f(x) = 0 kökü, [lo, hi] aralığında ikiye bölme
const kok = (fn, lo, hi) => { let a = lo, b = hi, fa = fn(a); for (let i = 0; i < 200; i++) { const m = (a + b) / 2, fm = fn(m); if ((fm > 0) === (fa > 0)) { a = m; fa = fm; } else b = m; } return (a + b) / 2; };
// f'nin [lo, hi] aralığında en büyük değeri (altın oran araması)
const enBuyuk = (fn, lo, hi) => { const q = (Math.sqrt(5) - 1) / 2; let a = lo, b = hi; for (let i = 0; i < 300; i++) { const c = b - q * (b - a), d = a + q * (b - a); if (fn(c) > fn(d)) b = d; else a = c; } const x = (a + b) / 2; return { x, y: fn(x) }; };
// Gauss eleme
const coz = (A, B) => { const n = B.length, M = A.map((r, i) => [...r, B[i]]); for (let c = 0; c < n; c++) { let p = c; for (let r = c + 1; r < n; r++) if (Math.abs(M[r][c]) > Math.abs(M[p][c])) p = r; [M[c], M[p]] = [M[p], M[c]]; for (let r = 0; r < n; r++) if (r !== c) { const f = M[r][c] / M[c][c]; for (let k = c; k <= n; k++) M[r][k] -= f * M[c][k]; } } return M.map((r, i) => r[n] / r[i]); };
// Düğüm analizi: düğüm 0 toprak, düğüm 1 üretecin + ucu (gerilim E, iç direnç kaynak dirençleri listesinde
// "ic" ile ayrı bir düğüm üzerinden verilir). dirençler: [a, b, R]. Dönüş: düğüm gerilimleri.
const devre = (n, E, dirençler) => {
  // bilinmeyenler: V1..V(n-1); V1 = E sabit (ideal kaynak + iç direnç ayrı direnç olarak)
  const N = n - 2, idx = (k) => k - 2; // V2..V(n-1)
  const A = Array.from({ length: N }, () => Array(N).fill(0)), B = Array(N).fill(0);
  dirençler.forEach(([a, b, R]) => { const G = 1 / R; [[a, b], [b, a]].forEach(([p, q]) => { if (p < 2) return; A[idx(p)][idx(p)] += G; if (q >= 2) A[idx(p)][idx(q)] -= G; else if (q === 1) B[idx(p)] += G * E; }); });
  const V = coz(A, B); return (k) => (k === 0 ? 0 : k === 1 ? E : V[idx(k)]);
};
const akim = (V, a, b, R) => (V(a) - V(b)) / R;

// ---- 10 elektrik: en büyük güç
S["fiz10-elektrik-en-buyuk-guc-zor"] = (s) => {
  const k = s.kurgu, Pdis = (E, r, R) => { const I = E / (R + r); return I * I * R; };
  if (k === 1) return enBuyuk((R) => Pdis(s.E, s.r, R), 0, 100 * s.r).y;
  if (k === 2) return kok((r) => Pdis(1, r, s.R1) - Pdis(1, r, s.R2), 1e-6, 1000);
  if (k === 3) { const Pm = enBuyuk((R) => Pdis(1, s.r, R), 0, 100 * s.r).y; return 100 * Pdis(1, s.r, s.k * s.r) / Pm; }
  if (k === 4) return kok((R) => 100 * R / (R + s.r) - s.eta, 1e-6, 1000); // verim = I²R / I²(R+r)
  return kok((E) => enBuyuk((R) => Pdis(E, s.r, R), 0, 100 * s.r).y - s.P, 0, 1000);
};

// ---- 10 elektrik: kısa devre (düğüm analizi)
S["fiz10-elektrik-kisa-devre-zor"] = (s) => {
  const k = s.kurgu, KISA = 1e-9;
  if (k === 1) { // 1 -(r)- 2 -(R1)- 3 -(R2)- 0 ; S açık / kapalı
    const P = (R2) => { const V = devre(4, 1, [[1, 2, s.r], [2, 3, s.R1], [3, 0, R2]]); const I = akim(V, 2, 3, s.R1); return I * I * s.R1; };
    return P(KISA) / P(s.R2);
  }
  if (k === 2) { // 1 -(L1)- 2 ; 2 -(L2)- 0 ; 2 -(L3)- 0 ; S, L3'e paralel
    const I = (kisa) => { const d = [[1, 2, s.R], [2, 0, s.R], [2, 0, s.R]]; if (kisa) d.push([2, 0, KISA]); const V = devre(3, s.E, d); return akim(V, 1, 2, s.R); };
    return I(true) - I(false);
  }
  if (k === 3) { const r = (s.E - s.V) / s.I; const V = devre(3, s.E, [[1, 2, r], [2, 0, KISA]]); return akim(V, 1, 2, r); }
  if (k === 4) { const V = devre(4, s.E, [[1, 2, s.r], [2, 3, s.R2], [3, 0, KISA]]); const I = akim(V, 2, 3, s.R2); return I * I * s.R2; }
  const V = devre(3, 12, [[1, 2, s.r], [2, 0, s.Rk]]); const I = akim(V, 2, 0, s.Rk); return I * I * s.Rk;
};

// ---- 10 elektrik: köprü dengesi (C–D akımı sıfır olacak değeri kök bularak)
const kopruCD = (R1, R2, R3, R4, R5) => { // 1: üst düğüm (E=1), 0: alt; C=2 (R1 üstte, R2 altta), D=3 (R3 üstte, R4 altta)
  const V = devre(4, 1, [[1, 2, R1], [2, 0, R2], [1, 3, R3], [3, 0, R4], [2, 3, R5]]); return akim(V, 2, 3, R5);
};
S["fiz10-elektrik-kopru-dengesi-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return kok((Rx) => kopruCD(s.R1, s.R2, s.R3, Rx, 1), 1e-6, 1e5);
  if (k === 2) { const V = devre(4, s.E, [[1, 2, s.a], [2, 0, s.k * s.a], [1, 3, s.b], [3, 0, s.k * s.b], [2, 3, s.R5]]); return akim(V, 1, 2, s.a) + akim(V, 1, 3, s.b); }
  // tel köprü: tel 100 cm, birim boyu direnci ρ; sol aralık R, sağ aralık Rx; kayan uç x cm
  const tel = (R, Rx, x) => kopruCD(R, Rx, x * 0.1, (100 - x) * 0.1, 1);
  if (k === 3) return kok((Rx) => tel(s.R, Rx, s.x), 1e-6, 1e5);
  if (k === 4) return kok((Ra) => kopruCD(s.R1, s.R2, Ra, s.Rs, 1), 1e-6, 1e5);
  return kok((x) => tel(s.R, s.Rx, x), 1e-6, 100 - 1e-6);
};

// ---- 9 kaldırma: tabandaki cismin yüzmeye başlaması (sıvı seviyesi arttıkça N = G − F_k sıfırlanır)
const Ntaban = (G, dSivi, S_cm2, h_cm) => G - dSivi * S_cm2 * h_cm * g / 1000; // N; G (N)
S["fiz9-kaldirma-yuzmeye-baslama-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const S0 = 50, G = s.dc * S0 * s.H * g / 1000; return kok((h) => Ntaban(G, 1, S0, h), 0, s.H); }
  if (k === 2 || k === 5) {
    const A = k === 2 ? s.A : s.A, Sb = k === 2 ? s.S : 100, G = s.dc * Sb * s.H * g / 1000;
    const h = kok((h) => Ntaban(G, 1, Sb, h), 0, s.H), V = (A - Sb) * h;
    return k === 2 ? V : V / s.Q;
  }
  if (k === 3) { const G = (s.dc * s.S * s.H + s.m) * g / 1000; return kok((h) => Ntaban(G, 1, s.S, h), 0, s.H); }
  return kok((d) => Ntaban(d * 50 * s.H * g / 1000, 1, 50, s.h), 0, 1); // k4
};

// ---- 9 kaldırma: iki maddeli cisim
S["fiz9-kaldirma-iki-maddeli-cisim-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const M = s.G / g * 1000, V = (s.G - s.G2) / g * 1000; return kok((ma) => ma / 20 + (M - ma) / 10 - V, 0, M); }
  if (k === 2) return kok((m) => (s.mc + m) - 1 * (s.mc / 0.25 + m / 11), 0, 1e4); // net ağırlık = kaldırma
  if (k === 3) { for (let n = 0; n < 1000; n++) { const m = 0.6 * s.Vw + n * s.mn, V = s.Vw + n * s.mn / 8; if (m > V) return n; } return NaN; }
  if (k === 4) return kok((mc) => mc / 9 + (s.M - mc) / 3 - s.V, 0, s.M);
  return kok((V) => 1 * (s.M / 1.04 + V) - (s.M + 0.1 * V), 0, 100); // kg/L
};

// ---- 9 kaldırma: tabanın tepki kuvveti (ΣF = 0, yukarı pozitif)
S["fiz9-kaldirma-taban-tepki-zor"] = (s) => {
  const k = s.kurgu, kgN = (gram) => gram / 1000 * g;
  if (k === 1) { const V = s.a ** 3; return kgN(s.dc * V) - kgN(1 * V); }
  if (k === 2) return kgN(s.dc * 1000) - kgN(1 * 100 * s.h);
  if (k === 3) return s.G - kgN(0.8 * s.V) - s.T;
  if (k === 4) return kgN(s.dc * 1000) - kgN(1 * 100 * s.hw) - kgN(0.8 * 100 * (10 - s.hw));
  return 100 * (s.dc - 1) / s.dc;
};

// ---- 11 elektrostatik: levhalar arası yük hareketi (kinematikle: v² = 2·a·d, a = q·E/m; enerji korunumu kullanılmaz)
const ee = 1.6e-19;
// d uzaklıkta durgun hâlden v hızına çıkaran gerilim (V): a = v²/(2d), F = m·a, E = F/q, V = E·d
const gerilimHizdan = (m, q, v) => { const d = 0.01, a = v * v / (2 * d); return (m * a / q) * d; };
S["fiz11-elektrostatik-levha-hiz-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return gerilimHizdan(9.1e-31, ee, s.v * 1e6);
  if (k === 2) return gerilimHizdan(1.67e-27, ee, s.v * 1e3);
  if (k === 3) return gerilimHizdan(6.64e-27, 2 * ee, s.v * 1e3);
  if (k === 4) return gerilimHizdan(2.18e-25, ee, s.v * 1e3);
  return gerilimHizdan(s.m * 1e-6, s.q * 1e-9, s.v);
};

// iki bölge: bölge 1'de a1 = q·V1/(m·d1) ile v1; bölge 2'de ivme a2 = ±q·V2/(m·d2)
S["fiz11-elektrostatik-levha-iki-bolge-zor"] = (s) => {
  const k = s.kurgu, d1 = 0.02;
  const hizBolge1 = (m, q, V1) => Math.sqrt(2 * (q * V1 / (m * d1)) * d1);
  if (k === 1) { const m = 9.1e-31, v1 = hizBolge1(m, ee, s.V1), a2 = -ee * s.V2 / (m * s.d2 / 100); return 1000 * v1 * v1 / (2 * -a2); } // mm
  if (k === 2) { const m = 1.67e-27, v1 = hizBolge1(m, ee, s.V1), a2 = ee * s.V2 / (m * s.d2 / 100), xx = s.x / 100, v = Math.sqrt(v1 * v1 + 2 * a2 * xx); return 0.5 * m * v * v / ee; } // eV
  if (k === 3) { const m = 6.64e-27, v1 = hizBolge1(m, 2 * ee, s.V1), a2 = -2 * ee * s.V2 / (m * 0.05), v = Math.sqrt(v1 * v1 + 2 * a2 * 0.05); return 0.5 * m * v * v / ee / 1000; } // keV (ikinci bölge uzaklığı 5 cm alındı; sonuç uzaklıktan bağımsızdır)
  if (k === 4) { const m = 2.18e-25, v1 = hizBolge1(m, ee, s.V1), a2 = ee * s.V2 / (m * 0.03), v = Math.sqrt(v1 * v1 + 2 * a2 * 0.03); return v / 1000; } // km/s
  const m = 6.64e-27, v0 = Math.sqrt(2 * s.K0 * ee / m), a = -2 * ee * s.V2 / (m * s.d2 / 100); return 1000 * v0 * v0 / (2 * -a); // mm
};

// ---- 11 elektrostatik: potansiyel enerji. Orta: U(r) = k·q1·q2/r denkleminin sayısal kökü. Zor: indirgenmiş kütle (kütle merkezi çerçevesi).
const kC = 9e9;
const kokR = (qq, U) => kok((r) => kC * qq / r - U, 1e-18, 1e3); // r (m)
S["fiz11-elektrostatik-pot-enerji-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1 || k === 2) return 100 * kokR(s.q1 * 1e-6 * s.q2 * 1e-6, s.U * 1e-3); // cm
  if (k === 3) return 1e12 * kokR(1.6e-19 * 1.6e-19, s.U * 1.6e-19); // pm
  if (k === 4) return 1e3 * kokR(s.q1 * 1e-9 * s.q2 * 1e-9, s.U * 1e-6); // mm
  return 1e15 * kokR(2 * 1.6e-19 * 79 * 1.6e-19, s.K * 1e6 * 1.6e-19); // fm
};
// iki cisim: bağıl hız v = √(2ΔU/μ); cisim 1 hızı = v·m2/(m1 + m2)
const hizIkili = (m1, m2, dU) => { const mu = m1 * m2 / (m1 + m2); return Math.sqrt(2 * dU / mu) * m2 / (m1 + m2); };
S["fiz11-elektrostatik-pot-enerji-serbest-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return hizIkili(s.m1 * 1e-3, s.m2 * 1e-3, kC * s.q1 * 1e-6 * s.q2 * 1e-6 / (s.r1 / 100));
  if (k === 2) return hizIkili(s.m1 * 1.66e-27, s.m2 * 1.66e-27, kC * 1.6e-19 * 1.6e-19 / (s.r1 * 1e-9)) / 1000;
  if (k === 3) return hizIkili(s.m1 * 1e-3, s.m2 * 1e-3, kC * s.q1 * 1e-6 * s.q2 * 1e-6 * (100 / s.r1 - 100 / s.r2));
  if (k === 4) return hizIkili(s.m * 1e-6, s.m * 1e-6, kC * (s.q * 1e-9) ** 2 / (s.r1 * 1e-3));
  return hizIkili(s.m2, s.m1, kC * s.q1 * 1e-6 * s.q2 * 1e-6 / (s.r1 / 100)); // v2: indirgenmiş formülde roller yer değiştirir
};

// ---- 11 elektrostatik: sığaç. Orta: devre için ileri model (seri/paralel) + ikiye bölme ile bilinmeyen sığa. Zor: R üzerinden boşalmanın sayısal benzetimi.
const sigacCe = (k, c1, x, c2) => {
  if (k === 1 || k === 5) return c1 + x;
  if (k === 2) return c1 * x / (c1 + x);
  if (k === 3) { const p = c1 + c2; return p * x / (p + x); }
  const p = c2 + x; return c1 * p / (c1 + p);
};
S["fiz11-elektrostatik-sigac-esdeger-orta"] = (s) => {
  const k = s.kurgu;
  const hedef = k === 5 ? s.Q / s.V : s.Ce;
  return kok((x) => sigacCe(k, s.C1, x, s.C2) - hedef, 1e-6, 1e6);
};
// iki sığaç R = 1 Ω ile bağlanır; q1, q2 yükleri Euler adımlarıyla paylaştırılır (V2 işaretli: ters bağlamada negatif)
const paylas = (C1, C2, V1, V2) => {
  let q1 = C1 * V1, q2 = C2 * V2, kayip = 0;
  const tau = 1 * C1 * C2 / (C1 + C2), dt = tau / 4000;
  for (let i = 0; i < 4000 * 25; i++) { // Heun (ikinci mertebe)
    const I = (q1 / C1 - q2 / C2), a1 = q1 - I * dt, a2 = q2 + I * dt, J = (a1 / C1 - a2 / C2);
    q1 -= (I + J) / 2 * dt; q2 += (I + J) / 2 * dt; kayip += (I * I + J * J) / 2 * dt; }
  return { v: q1 / C1, q1, q2, kayip, e0: 0.5 * C1 * V1 * V1 + 0.5 * C2 * V2 * V2, e1: 0.5 * q1 * q1 / C1 + 0.5 * q2 * q2 / C2 };
};
S["fiz11-elektrostatik-sigac-yuk-paylasim-zor"] = (s) => {
  const k = s.kurgu, C1 = s.C1 * 1e-6, C2 = s.C2 * 1e-6;
  if (k === 1) return paylas(C1, C2, s.V1, 0).kayip * 1000;       // mJ
  if (k === 2) return paylas(C1, C2, s.V1, s.V2).v;               // V
  if (k === 3) return paylas(C1, C2, s.V1, -s.V2).v;              // V (ters bağlama)
  if (k === 4) return paylas(C1, C2, s.V1, 0).q2 * 1000;          // mC
  const r = paylas(C1, C2, s.V1, 0); return 100 * r.e1 / (0.5 * C1 * s.V1 * s.V1); // %
};

module.exports = S;
