// questions/fizik-elektrik-aile104.js için bağımsız çözümler (tools/iskelet.js, 2026-12-14): şablonun formüllerini kullanmaz; durumu benzetir.
// dogruluk.js tools/solvers-*.js dosyalarını otomatik yükler.
"use strict";
const S = {};

// ---- 10 elektrik: ölçer okumalarından bilinmeyen direnç (her kurgu: önce R_x'in gerilimi ve akımı, sonra R_x, R_eş, P) ----
const olcer = (s) => {
  let Vx, Ix, E, I;
  if (s.kurgu === 1) { I = s.I; Vx = s.Vx; Ix = I; E = I * s.R1 + Vx; }
  else if (s.kurgu === 2) { Vx = s.I1 * s.R1; Ix = s.I - s.I1; I = s.I; E = Vx; }
  else if (s.kurgu === 3) { I = s.V1 / s.R1; Vx = s.E - s.V1; Ix = I; E = s.E; }
  else if (s.kurgu === 4) { const Vp = s.I1 * s.R1; I = s.I1 + Vp / s.R2; Vx = s.Vx; Ix = I; E = Vx + Vp; }
  else { I = s.I; const Vp = s.E - I * s.R1; Vx = Vp; Ix = I - Vp / s.R2; E = s.E; }
  return { Rx: Vx / Ix, Re: E / I, Px: Vx * Ix };
};
S["yazili-elektrik-olcer-okumasi-bilinmeyen-direnc"] = { parts: {
  0: (s) => olcer(s).Rx,
  1: (s) => olcer(s).Re,
  2: (s) => olcer(s).Px,
} };

// ---- 10 kaldırma: sıvıdan yoğun malzemeden kap (SI: kg, m³, m²; malzeme ve sıvı kurguya göre tablodan) ----
const g104 = 10;
const SAC = { 1: [7800, 1000], 2: [2400, 1000], 3: [8900, 1000], 4: [7200, 1200], 5: [7800, 1000] }; // [malzeme, sıvı] kg/m³
const sacKap = (s) => {
  const [dm, ds] = SAC[s.kurgu];
  let Vm, A, yuk = 0;                                   // m³, m², kg
  if (s.kurgu === 1) { const a = s.a / 100, H = s.H / 100, t = s.t / 1000; Vm = (a * a + 4 * a * H) * t; A = a * a; }
  else if (s.kurgu === 2) { Vm = s.VL / 1000; A = (s.L / 100) * (s.b / 100); yuk = s.M; }
  else if (s.kurgu === 5) { Vm = s.Vm * 1e-6; A = (s.L / 100) * 0.10; yuk = s.my / 1000; }
  else { Vm = s.Vm * 1e-6; A = 3 * (s.r / 100) ** 2; if (s.kurgu === 3) yuk = s.my / 1000; }
  const mTop = dm * Vm + yuk;
  return { G: mTop * g104, h: mTop / (ds * A), Fkt: ds * Vm * g104 };
};
S["yazili-kaldirma-sac-tekne"] = { parts: {
  0: (s) => sacKap(s).G,
  1: (s) => sacKap(s).h * 100,
  2: (s) => sacKap(s).Fkt,
} };

// ---- 10 elektrik: etiketli lambalar normal yansın diye gereken direnç (lamba direnci R = V²/P'den devre çözümü) ----
const lamba = (s) => {
  const Rl = (V, P) => V * V / P, In = (V, P) => Math.sqrt(P / Rl(V, P));
  let I, Rn, PR;
  if (s.kurgu === 1) { I = In(s.V0, s.P0); Rn = s.E / I - Rl(s.V0, s.P0); }
  else if (s.kurgu === 2) { I = In(s.V0, s.P0); Rn = s.E / I - 2 * Rl(s.V0, s.P0); }
  else if (s.kurgu === 3) { const i1 = In(s.V0, s.P0); I = 2 * i1; Rn = s.E / I - Rl(s.V0, s.P0) / 2; }
  else if (s.kurgu === 4) { I = In(s.V0, s.PK); const VL = s.E - I * Rl(s.V0, s.PK), IR = I - VL / Rl(s.V0, s.PL); Rn = VL / IR; PR = VL * IR; }
  else { I = In(s.V0, s.P1); const Rp = Rl(s.V0, s.P2) / 2; Rn = s.E / I - Rl(s.V0, s.P1) - Rp; }
  if (PR === undefined) PR = I * I * Rn;
  return { I, Rn, PR };
};
S["yazili-elektrik-etiketli-lamba-on-direnc"] = { parts: {
  0: (s) => lamba(s).I,
  1: (s) => lamba(s).Rn,
  2: (s) => lamba(s).PR,
} };

// ---- 10 elektrik: etiketli ampullerin gerçek gücü (direnç → akım/gerilim → güç) ----
const gercek = (s) => {
  const RK = s.V0 ** 2 / s.PK, RL = s.VL ** 2 / s.PL;
  let VK;
  if (s.kurgu === 2) VK = s.E;
  else if (s.kurgu === 4) { const G = 1 / RK + 1 / RL; VK = s.E / (1 + s.R0 * G); }
  else if (s.kurgu === 5) VK = s.E * RK / (RK + RL / 2);
  else VK = s.E * RK / (RK + RL);
  return { RK, PK: VK * VK / RK };
};
S["yazili-elektrik-etiketli-ampul-gercek-guc"] = { parts: {
  0: (s) => gercek(s).RK,
  1: (s) => gercek(s).PK,
} };

// ---- 10 kaldırma: sıvı dibinde sürüklenen cisim (SI; kuvvet dengesi düşeyde, sürtünme yatayda) ----
const DIP = { 1: [2400, 1000], 2: [2500, 1200], 3: [7800, 1000], 4: [2400, 1000], 5: [7800, 1000] }; // [cisim, sıvı] kg/m³
const dipte = (s) => {
  const [dc, ds] = DIP[s.kurgu];
  const Vt = s.kurgu === 4 ? 0.3 * 0.4 * 0.5 : s.kurgu === 1 || s.kurgu === 5 ? s.V / 1000 : s.V * 1e-6; // m³
  const Vb = s.kurgu === 4 ? 0.3 * 0.4 * (s.hs / 100) : Vt;
  const W = dc * Vt * g104, B = ds * Vb * g104, N = W - B - (s.kurgu === 5 ? s.T : 0);
  return { B, N };
};
S["yazili-kaldirma-dipte-surukleme"] = { parts: {
  0: (s) => dipte(s).B,
  1: (s) => dipte(s).N,
  2: (s) => (s.kurgu === 2 ? s.Fo / dipte(s).N : (s.kurgu === 5 ? 0.3 : s.k) * dipte(s).N),
} };

// ---- 10 elektrik: anahtar açık/kapalı (düğüm gerilimi yöntemiyle; şablonun eşdeğer direnç formüllerini kullanmaz) ----
const anahtar = (s) => {
  const { E, R1, R2, R3, R4 } = s; let I1, I2, V2;
  if (s.kurgu === 1) { I1 = E / (R1 + R2); const Vn = (E / R1) / (1 / R1 + 1 / R2 + 1 / R3); I2 = (E - Vn) / R1; V2 = Vn; }
  else if (s.kurgu === 2) { I1 = E / (R1 + R2 + R3); I2 = E / (R1 + R3); V2 = I2 * R3; }
  else if (s.kurgu === 3) { const ia = E / (R1 + R2); I1 = ia; I2 = ia + E / R3; V2 = ia * R2; }
  else if (s.kurgu === 4) { I1 = E / (R1 + R2) + E / (R3 + R4); const Vm = (E / R1 + E / R3) / (1 / R1 + 1 / R2 + 1 / R3 + 1 / R4); I2 = Vm / R2 + Vm / R4; V2 = Vm; }
  else { I1 = E / (R1 + R2); const Vn = (E / R1) / (1 / R1 + 1 / R2 + 1 / (R3 + R4)); I2 = (E - Vn) / R1; V2 = Vn * R4 / (R3 + R4); }
  return { I1, I2, V2 };
};
S["yazili-elektrik-anahtar-iki-durum-olcer"] = { parts: {
  0: (s) => anahtar(s).I1,
  1: (s) => anahtar(s).I2,
  2: (s) => anahtar(s).V2,
} };

// ---- 10 kaldırma: sıvıda ivmeli hareket (SI; enerji ile giriş hızı, Newton 2 ile ivme, kinematik) ----
const DAL = { 1: [600, 1000], 2: [400, 1000], 3: [250, 1000], 5: [2500, 1000] }; // [cisim, sıvı] kg/m³
const dalma = (s) => {
  const k = s.kurgu;
  if (k === 4) {                                         // ters: ölçülen derinlikten özkütle (iş-enerji: m g (h + d) = F_k d)
    const v = Math.sqrt(2 * g104 * s.h), dKg = 1200 * s.d / (s.h + s.d);
    return { v, a: (1200 / dKg - 1) * g104, x: dKg / 1000 };
  }
  const [dc, ds] = DAL[k], V = 1e-3, m = dc * V, Fnet = Math.abs(ds - dc) * V * g104, a = Fnet / m;
  if (k === 2) { const v = Math.sqrt(2 * a * s.D); return { v, a, x: (m * v * v / 2) / (m * g104) }; }
  if (k === 5) { const t = Math.sqrt(2 * s.D / a); return { v: a * t, a, x: t }; }
  const Ek = m * g104 * s.h, v = Math.sqrt(2 * Ek / m), derin = Ek / Fnet;   // iş-enerji: F_net · x = ½ m v²
  return { v, a, x: k === 3 ? derin * 100 : derin };
};
S["yazili-kaldirma-dalma-yukselme"] = { parts: {
  0: (s) => dalma(s).v,
  1: (s) => dalma(s).a,
  2: (s) => dalma(s).x,
} };

// ---- 10 elektrostatik: elektroskop dokunması (C cinsinden yük korunumu; elektron sayısı e ile) ----
const ESK = (s) => {
  const nc = 1e-9, e = 1.6e-19;
  const ilkE = { 1: s.a, 2: s.a, 3: 0, 4: 0, 5: -s.a }[s.kurgu] * nc;          // ölçülen cismin (elektroskop; k4: Y) ilk yükü
  const ilkD = { 1: s.b, 2: -s.b, 3: -s.b, 4: s.a, 5: s.b }[s.kurgu] * nc;      // diğer cismin (K; k4: X) ilk yükü
  const sonE = s.c * nc, sonD = ilkE + ilkD - sonE;
  return { qD: sonD / nc, n: Math.abs(sonE - ilkE) / e / 1e9 };
};
S["yazili-elektrostatik-elektroskop-dokunma-yuk-korunumu"] = { parts: {
  0: (s) => ESK(s).qD,
  1: (s) => ESK(s).n,
} };

// ---- 10 kaldırma (zor): şamandıralı tıpa/vana; SI birimleriyle bağımsız hesap ----
function tipa(s) {
  const k = s.kurgu, cm = 0.01, cm2 = 1e-4;
  const rho = (k === 5 ? 800 : 1000), g = g104;
  if (k === 3) {
    const Fp = 1000 * g * s.hd * s.Av * cm2, Fk = (s.m / 1000) * g + Fp;
    const H = s.L * cm + Fk / (rho * g * s.Af * cm2);
    return { x: H / cm, Fp, Fk };
  }
  let H, Af = s.Af * cm2, Ap = s.Ap * cm2, L = s.L * cm, m, x;
  if (k === 1) { m = s.m / 1000; H = (m / rho + Af * L) / (Af - Ap); x = H / cm; }
  else if (k === 2) { m = s.m / 1000; H = s.H * cm; Af = (m / rho + H * Ap) / (H - L); x = Af / cm2; }
  else if (k === 4) {
    const H1 = s.H1 * cm; H = (s.H1 + s.dH) * cm;
    const m1 = rho * (Af * (H1 - L) - H1 * Ap); m = rho * (Af * (H - L) - H * Ap); x = (m - m1) * 1000;
  } else { H = s.H * cm; m = rho * (Af * (H - L) - H * Ap); x = m * 1000; }
  const Fp = rho * g * H * Ap, Fk = rho * g * Af * (H - L);
  return { x, Fp, Fk };
}
S["yazili-kaldirma-samandirali-tipa"] = { parts: {
  0: (s) => tipa(s).x,
  1: (s) => tipa(s).Fp,
  2: (s) => tipa(s).Fk,
} };

// σ = q / (4πr²) SI'da; sonuç μC/m². Birimler: k1–k3 μC & cm, k4 pC & mm, k5 fC & μm.
const SIG = (s) => {
  const [qb, rb] = [[1e-6, 1e-2], [1e-6, 1e-2], [1e-6, 1e-2], [1e-12, 1e-3], [1e-15, 1e-6]][s.kurgu - 1];
  const qK = s.qK * qb, rK = s.rK * rb;
  let qL, rL;
  if (s.kurgu === 2) { qL = s.qK * s.m * qb; rL = rK; } // aynı dış yarıçap
  else if (s.kurgu === 3) { qL = qK; rL = s.rL * rb; } // aynı balon, şişirilmiş
  else if (s.kurgu === 4) { qL = 8 * qK; rL = Math.cbrt(8 * rK ** 3); } // hacim korunur
  else { qL = s.qL * qb; rL = s.rL * rb; }
  const sg = (q, r) => (q / (4 * Math.PI * r * r)) * 1e6;
  return { K: sg(qK, rK), L: sg(qL, rL) };
};
S["yazili-elektrostatik-yuzey-yuk-yogunlugu-karsilastirma"] = {
  parts: {
    0: (s) => SIG(s).K,
    1: (s) => SIG(s).L,
  },
};

// İçten dokunma: tüm yük kovaya; dıştan dokunma / telle bağlama: Q·r / Σr; özdeş küreler: yarı yarıya.
const KOVA = (s) => {
  const pay = (Q, r, R) => (Q * r) / (r + R);
  switch (s.kurgu) {
    case 1: { const K = s.qL; return [K, pay(K, s.rM, s.RK)]; }
    case 2: { const K = s.q0 + s.qL; return [K, pay(K, s.rL, s.RK)]; }
    case 3: { const K = s.a; return [K, K + s.b]; }
    case 4: { const L = pay(s.q0, s.rL, s.RK); return [L, s.m0 + L]; }
    default: { const K = pay(s.qL, s.RK, s.RM), M = s.qL - K; return [K, M / 2]; }
  }
};
S["yazili-elektrostatik-ici-bos-kure-iki-islem"] = {
  parts: {
    0: (s) => KOVA(s)[0],
    1: (s) => KOVA(s)[1],
  },
};

// Telle bağlı uzak küreler eşit potansiyelde: kq₁/r₁ = kq₂/r₂ ⇒ her küre Q·r/Σr alır. Elektron: |Δq| / e.
const AP = (s) => {
  const pay = (Q, rs) => rs.map((r) => (Q * r) / rs.reduce((a, b) => a + b, 0));
  let a, b, d;
  switch (s.kurgu) {
    case 1: { const [, L] = pay(s.qK, [s.rK, s.rL]); const [, M] = pay(L, [s.rL, s.rM]); a = L; b = M; d = M; break; }
    case 2: { const [K] = pay(s.qK + s.qL, [s.rK, s.rL]); const [K2] = pay(K, [s.rK, s.rM]); a = K; b = K2; d = K - K2; break; }
    case 3: { const [K, , M] = pay(s.qK, [s.rK, s.rL, s.rM]); const [K2, N] = pay(K, [s.rK, s.rN]); a = M; b = K2; d = N; break; }
    case 4: { const [, L] = pay(s.qK + s.qL, [s.rK, s.rL]); const [L2, M2] = pay(L + s.qM, [s.rL, s.rM]); a = L; b = L2; d = M2 - s.qM; break; }
    default: { const [, L] = pay(s.qK, [s.rK, s.rL]); const [, , M] = pay(s.qK, [s.rK, s.rL, s.rM]); a = L; b = M; d = M; }
  }
  return [a, b, Math.abs(d * 1e-9) / 1.6e-19 / 1e9];
};
S["yazili-elektrostatik-anahtarli-ardisik-paylasim"] = {
  parts: {
    0: (s) => AP(s)[0],
    1: (s) => AP(s)[1],
    2: (s) => AP(s)[2],
  },
};

module.exports = S;
