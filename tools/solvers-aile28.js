// questions/fizik-*-aile28.js (#40, 11. sınıf açık uçlu) için bağımsız çözümler.
// Şablon formüllerini kullanmaz: hareket adım adım (sayısal tümlev) ya da başka bir yoldan
// (kinematik, kuvvet/tork dengesi başka noktaya göre, korunum denklemlerinin sistemi) çözülür.
"use strict";
const G = 10;
const S = {};

// ---------- enerji ----------
// Durma: sabit yavaşlatan kuvvet → a = F/m; kinematikle d = v²/(2a); x metredeki hız v_x² = v² − 2ax.
const durma = (s) => {
  const k = s.kurgu, mu = [0, 0.7, 0.1, 0.1, 0.4][k];
  const F = k === 5 ? s.Fk * 1000 : mu * s.m * G, a = F / s.m, birim = k === 1 || k === 5 ? 1000 : 1;
  const vx2 = s.v * s.v - 2 * a * s.x;
  return { E: 0.5 * s.m * s.v * s.v / birim, d: (s.v * s.v) / (2 * a), Q: 0.5 * s.m * (s.v * s.v - vx2) / birim };
};
S["fiz11-enerji-durma-mesafesi-acik"] = { parts: { 0: (s) => durma(s).E, 1: (s) => durma(s).d, 2: (s) => durma(s).Q } };

// Sarkaç: θ'' = −(g/L)·sin θ denklemi RK4 ile başlangıç açısından (cos θ0 = c) θ = 0'a kadar tümlenir.
// Başlangıç açısal hızı v0/L (alt noktaya doğru).
const sarkac = (s) => {
  const L = s.L, th0 = Math.acos(s.c), w0 = -(s.v0 || 0) / L, f = (th) => -(G / L) * Math.sin(th);
  let th = th0, w = w0, dt = 1e-4;
  for (let i = 0; i < 1e7; i++) {
    const k1t = w, k1w = f(th), k2t = w + k1w * dt / 2, k2w = f(th + k1t * dt / 2), k3t = w + k2w * dt / 2, k3w = f(th + k2t * dt / 2), k4t = w + k3w * dt, k4w = f(th + k3t * dt);
    const nth = th + (k1t + 2 * k2t + 2 * k3t + k4t) * dt / 6, nw = w + (k1w + 2 * k2w + 2 * k3w + k4w) * dt / 6;
    if (nth <= 0) { const u = th / (th - nth); w = w + (nw - w) * u; break; }
    th = nth; w = nw;
  }
  const v = Math.abs(w) * L;
  return { h: L - L * Math.cos(th0), v, E: 0.5 * s.m * v * v };
};
S["fiz11-enerji-sarkac-ip-acik"] = { parts: { 0: (s) => sarkac(s).h, 1: (s) => sarkac(s).E, 2: (s) => sarkac(s).v } };

// ---------- momentum ----------
// Ayrılma: A'ya Δt boyunca sabit F, B'ye −F (Newton III) uygulanır; F, A'nın v0'dan vA'ya çıkmasından bulunur;
// hızlar adım adım güncellenir (sayısal), enerji farkı sonda hesaplanır.
const ayril = (s) => {
  const v0 = s.v0 || 0, n = 20000, h = s.dt / n;
  let F = 0, a = v0; // A'nın hızı adım adım, F ikili aramayla
  let lo = 0, hi = 1e6;
  for (let it = 0; it < 80; it++) { const mid = (lo + hi) / 2; let va = v0; for (let i = 0; i < 200; i++) va += (mid / s.mA) * (s.dt / 200); if (va < s.vA) lo = mid; else hi = mid; }
  F = (lo + hi) / 2;
  let vb = v0; a = v0;
  for (let i = 0; i < n; i++) { a += (F / s.mA) * h; vb -= (F / s.mB) * h; }
  const dE = 0.5 * s.mA * a * a + 0.5 * s.mB * vb * vb - 0.5 * (s.mA + s.mB) * v0 * v0;
  return { vB: Math.abs(vb), F, dE: dE * (s.kurgu === 1 || s.kurgu === 5 ? 1000 : 1) };
};
S["fiz11-momentum-geri-tepme-acik"] = { parts: { 0: (s) => ayril(s).vB, 1: (s) => ayril(s).F, 2: (s) => ayril(s).dE } };

// Sekme / delip geçme: işaretli hızlarla (çarpma yönü +) Δp = m·(v_son − v_ilk).
const sekme = (s) => {
  const vi = s.v1, vs = s.kurgu === 5 ? s.v2 : -s.v2, dp = Math.abs(s.m * (vs - vi));
  return { dp, F: dp / s.dt, dE: 0.5 * s.m * vi * vi - 0.5 * s.m * vs * vs };
};
S["fiz11-momentum-sekme-itme-acik"] = { parts: { 0: (s) => sekme(s).dp, 1: (s) => sekme(s).F, 2: (s) => sekme(s).dE } };

// ---------- tork ----------
// İki destek: B'ye göre tork dengesinden N_A, kuvvet dengesinden N_B; x′ ikili aramayla (N_A = 2·N_B).
const destek = (s, x) => { const Wk = s.mk * G, W = s.m * G, NA = (Wk * s.L / 2 + W * (s.L - x)) / s.L; return { NA, NB: Wk + W - NA }; };
S["fiz11-tork-iki-destek-kiris-acik"] = { parts: {
  0: (s) => destek(s, s.x).NB, 1: (s) => destek(s, s.x).NA,
  3: (s) => { let lo = 0, hi = s.L; for (let i = 0; i < 100; i++) { const mid = (lo + hi) / 2, r = destek(s, mid); if (r.NA > 2 * r.NB) lo = mid; else hi = mid; } return (lo + hi) / 2; } } };

// Açılı kuvvet: tork r × F vektörel çarpımla; gereken F ikili aramayla bulunur (θ = asin(sn)).
const torkAci = (d, F, sn) => { const th = Math.asin(sn), r = [d, 0], Fv = [F * Math.cos(th), F * Math.sin(th)]; return r[0] * Fv[1] - r[1] * Fv[0]; };
const gerekenF = (tau, d, sn) => { let lo = 0, hi = 1e6; for (let i = 0; i < 120; i++) { const mid = (lo + hi) / 2; if (torkAci(d, mid, sn) < tau) lo = mid; else hi = mid; } return (lo + hi) / 2; };
S["fiz11-tork-acili-kuvvet-acik"] = { parts: { 0: (s) => gerekenF(s.tau, s.d, 1), 1: (s) => gerekenF(s.tau, s.d, s.sn), 2: (s) => gerekenF(s.tau, s.d2, 1) } };

// --- vektör: bağıl hız bileşenlerle (yağmur − gözlemci) ---
const bagil = (s) => { const yag = [0, -s.vy], goz = [s.vx, 0], r = [yag[0] - goz[0], yag[1] - goz[1]]; return { mag: Math.hypot(r[0], r[1]), tan: Math.abs(r[0]) / Math.abs(r[1]), kay: Math.abs(r[0]) * (s.h / Math.abs(r[1])) }; };
S["fiz11-vektor-yagmur-bagil-acik"] = { parts: { 0: (s) => bagil(s).mag, 1: (s) => bagil(s).tan, 2: (s) => bagil(s).kay } };
// --- vektör: iki kuvvetin bileşkesi bileşenlerle; en küçük değer açı taranarak ---
const bileske = (F1, F2, th) => Math.hypot(F1 + F2 * Math.cos(th), F2 * Math.sin(th));
const enKucuk = (F1, F2) => { let m = Infinity; for (let i = 0; i <= 3600; i++) m = Math.min(m, bileske(F1, F2, (i / 3600) * Math.PI)); return m; };
S["fiz11-vektor-iki-halat-bileske-acik"] = { parts: { 0: (s) => bileske(s.F1, s.F2, Math.PI / 2), 1: (s) => bileske(s.F1, s.F2, Math.PI / 3), 2: (s) => enKucuk(s.F1, s.F2) } };

// --- manyetizma: F = I·L⃗ × B⃗ vektörel çarpımla; gereken akım ikiye bölmeyle ---
const capraz = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const telF = (B, I, L, sn) => { const th = Math.asin(sn), Lv = [L * Math.cos(th), L * Math.sin(th), 0], Bv = [B, 0, 0], F = capraz(Lv, Bv); return I * Math.hypot(F[0], F[1], F[2]); };
const telI = (B, L, F) => { let lo = 0, hi = 1e6; for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (telF(B, m, L, 1) < F) lo = m; else hi = m; } return (lo + hi) / 2; };
S["fiz11-manyetizma-tel-kuvvet-acik"] = { parts: { 0: (s) => s.c * telF(s.B, s.I, s.L, 1), 2: (s) => s.c * telF(s.B, s.I, s.L, s.sn), 3: (s) => telI(s.B, s.L, s.Fh / s.c) } };
// --- manyetizma: transformatör; sarım başına gerilim ve güç dengesi (P₁ = P₂ / η) ---
const trafo = (s) => { const vSarim = s.V1 / s.N1, V2 = vSarim * s.N2, P1 = s.P2 / s.eta; return { V2, I2: (s.q * s.P2) / V2, I1: (s.q * P1) / s.V1 }; };
S["fiz11-manyetizma-trafo-verim-acik"] = { parts: { 0: (s) => trafo(s).V2, 1: (s) => trafo(s).I2, 2: (s) => trafo(s).I1 } };

// --- elektrostatik: levhalar arası alan SI birimlerinde; iş, kuvvetin yol boyunca toplamıyla ---
const levhaSI = (s) => { const q = s.q * 1e-9, U = s.V * 1e3, dm = s.d / 100, E = U / dm, F = q * E; let W = 0; const n = 1000; for (let i = 0; i < n; i++) W += F * (dm / n); return { E: E / 1e3, F: F * 1e6, W: W * 1e6 }; };
S["fiz11-elektrostatik-levha-alan-acik"] = { parts: { 0: (s) => levhaSI(s).E, 1: (s) => levhaSI(s).F, 2: (s) => levhaSI(s).W } };
// --- elektrostatik: sığaç enerjisi, yükleme işi dq·(q/C) toplanarak ---
const sigacIs = (C, Q1, Q2) => { let W = 0; const n = 20000, dq = (Q2 - Q1) / n; for (let i = 0; i < n; i++) { const qm = Q1 + (i + 0.5) * dq; W += (qm / C) * dq; } return W; };
S["fiz11-elektrostatik-sigac-enerji-acik"] = { parts: { 0: (s) => s.cQ * s.C * s.V, 1: (s) => s.cE * sigacIs(s.C, 0, s.C * s.V), 2: (s) => s.cE * sigacIs(s.C, s.C * s.V / 2, s.C * s.V) } };

module.exports = S;
