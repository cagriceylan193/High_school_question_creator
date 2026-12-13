// questions/fizik-atom-aile41-12.js için bağımsız çözümler (tools/iskelet.js, 2026-12-13): şablonun formüllerini kullanmaz; durumu benzetir.
// dogruluk.js tools/solvers-*.js dosyalarını otomatik yükler.
"use strict";
const S = {};

// ---- fiz12-atom-spektrum-seri-acik ----
// Düzey tablosu kurulur, n_üst'ten aşağı tüm (i, j) çiftlerinin fotonları sayılır; eşit enerjili fotonlar tek çizgi.
// λ = hc/ΔE (hc = 1240 eV·nm); en kısa/en uzun λ çiftler arasından aranır (formül kopyalanmaz).
const A41_HC = 1240;
const A41_duzeyler = (k, s) => {
  if (k === 5) return [null, ...{ 1: [-10, -6, -4, -2, -1.2], 2: [-12, -8.4, -6, -3.6, -2.4], 3: [-9, -5.4, -3.6, -1.8, -0.9] }[s.s]];
  const Z = k === 4 ? 2 : 1, D = [null];
  for (let n = 1; n <= 12; n++) D.push((-13.6 * Z * Z) / (n * n));
  return D;
};
const A41_fotonlar = (D, ust, alt) => { // ust'ten (dahil) alt'a kadar tüm aşağı geçişlerin enerjileri (alt verilirse yalnız o düzeye inenler)
  const E = [];
  for (let i = 2; i <= ust; i++) for (let j = 1; j < i; j++) if (alt == null || j === alt) E.push(D[i] - D[j]);
  return E;
};
const A41_farkli = (E) => { const u = []; for (const e of E) if (!u.some((x) => Math.abs(x - e) < 1e-6)) u.push(e); return u.length; };
function a41Spektrum(s, madde) {
  const k = s.kurgu, D = A41_duzeyler(k, s);
  let ust = s.n, alt = null;
  if (k === 2) alt = 2;
  if (k === 4) alt = 4;
  if (k === 3) { // soğurulan fotonun enerjisine en yakın 1 → n geçişi
    const Ef = A41_HC / s.lu; let best = 2;
    for (let n = 2; n <= 12; n++) if (Math.abs(D[n] - D[1] - Ef) < Math.abs(D[best] - D[1] - Ef)) best = n;
    ust = best;
  }
  if (k === 5) ust = s.nt;
  const E = A41_fotonlar(D, ust, alt);
  if (madde === 0) return A41_farkli(E);
  const lams = E.map((e) => A41_HC / e);
  return k === 3 || k === 5 ? Math.max(...lams) : Math.min(...lams);
}
S["fiz12-atom-spektrum-seri-acik"] = { parts: { 0: (s) => a41Spektrum(s, 0), 1: (s) => a41Spektrum(s, 1) } };

// ---- fiz12-atom-gunes-kutle-kaybi-acik ----
// Önce toplam yayılan enerji (J) bulunur, sonra E = m·c² ile kütleye çevrilir (saniye, yıl, puls).
const A41_C = 3e8, A41_YIL = 3.15e7;
const A41_kutle = (E) => E / (A41_C * A41_C);
function a41Kutle(s, madde) {
  const k = s.kurgu;
  if (k === 1) { const P = 3.83e26; return madde === 0 ? A41_kutle(P * 1) / 1e9 : A41_kutle(P * s.t * 1e9 * A41_YIL) / 5.97e24; }
  if (k === 2) { const P = 9.7e27; return madde === 0 ? A41_kutle(P) / 1e10 : A41_kutle(P * s.t * 1e6 * A41_YIL) / 1e26; }
  if (k === 3) { const P = s.P * 1e24; return madde === 0 ? A41_kutle(P) / 1e7 : (A41_kutle(P * 1e12 * A41_YIL) / (s.M * 1e29)) * 100; }
  if (k === 4) { const Pisil = (s.Pe * 1e6 * 100) / s.eta; return madde === 0 ? A41_kutle(Pisil) * 1e9 : A41_kutle(Pisil * A41_YIL); }
  const P = s.P * 1e6; return madde === 0 ? A41_kutle(P) * 1e9 : A41_kutle(P * s.tp) * 1e6; // mg
}
S["fiz12-atom-gunes-kutle-kaybi-acik"] = { parts: { 0: (s) => a41Kutle(s, 0), 1: (s) => a41Kutle(s, 1) } };

// ---- fiz12-bhh-tunel-dunya-acik ----
// Tünel salınımının periyodu, yüzeye sıyırarak dolanan uydunun periyoduna eşittir (ikisinde de ω² = g/R):
// yarım periyot = π·R / v_yörünge, v_yörünge = √(g·R). Sürat enerjiden: ½v² = ½(g/R)(A² − x²) (yay benzeri potansiyel).
// Küçük gezegende g yüzeyde G·M/R² ile kütleden (M = ρ·4/3·π·R³) bulunur. π = 3,14 (metindeki gibi).
const A41_PI = 3.14;
const A41_yarim = (g, R) => (A41_PI * R) / Math.sqrt(g * R);
function a41Tunel(s, madde) {
  const k = s.kurgu;
  const cisim = { 1: [9.8, 6.37e6], 2: [1.62, 1.737e6], 3: [3.71, 3.39e6], 4: [9.8, 6.37e6] }[k];
  let g, R;
  if (k === 5) { R = s.R * 1000; const M = s.rho * (4 / 3) * A41_PI * R * R * R; g = (6.67e-11 * M) / (R * R); } else [g, R] = cisim;
  if (madde === 0) return A41_yarim(g, R) / 60;
  const w2 = g / R, hiz = (A, x) => Math.sqrt(w2 * (A * A - x * x));
  if (k === 1) return hiz(R, s.r * 1000) / 1000;
  if (k === 2) return w2 * s.r * 1000;                       // kuvvet/kütle = (g/R)·r
  if (k === 3) return hiz(R - s.d * 1000, 0) / 1000;
  if (k === 4) return hiz((s.L * 1000) / 2, 0);
  return hiz(R, 0);
}
S["fiz12-bhh-tunel-dunya-acik"] = { parts: { 0: (s) => a41Tunel(s, 0), 1: (s) => a41Tunel(s, 1) } };

// ---- fiz12-bhh-kutle-olcer-acik ----
// Periyottan kütle: verilen periyodu veren kütle ikiye bölme aramasıyla bulunur (T(m) = 2π√(m/k) artan); k de aramayla.
const A41_T = (m, k) => 2 * A41_PI * Math.sqrt(m / k);
const A41_bul = (f, hedef, lo, hi) => { for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (f(m) < hedef) lo = m; else hi = m; } return (lo + hi) / 2; };
function a41Olcer(s, madde) {
  const k = s.kurgu;
  if (k === 1) {
    const kk = A41_bul((x) => -A41_T(s.m0, x), -s.T0, 1e-3, 1e6);   // T, k arttıkça azalır
    return madde === 0 ? kk : A41_bul((m) => A41_T(s.m0 + m, kk), s.T, 0, 1e4);
  }
  if (k === 2) {
    const keq = s.k + s.k, mt = A41_bul((m) => A41_T(m, keq), s.T0, 0, 1e3);
    return madde === 0 ? mt : A41_bul((m) => A41_T(mt + m, keq), s.T, 0, 1e3);
  }
  if (k === 3) { // k bilinmez: k = 1 kabul edip ölçek oranını ayar kütlesiyle bul
    const u0 = A41_bul((m) => A41_T(m, 1), s.T0, 0, 1e3), u1 = A41_bul((m) => A41_T(m, 1), s.T1, 0, 1e3), u2 = A41_bul((m) => A41_T(m, 1), s.T2, 0, 1e3);
    const olcek = s.mk / (u1 - u0);                                  // g / (birim kütle)
    return madde === 0 ? u0 * olcek : (u2 - u0) * olcek;
  }
  if (k === 4) {
    const kk = A41_bul((x) => -A41_T(s.m / 1000, x), -s.t1 / 10, 1e-3, 1e5);
    return madde === 0 ? kk : A41_bul((m) => A41_T((s.m + m) / 1000, kk), s.t2 / 10, 0, 1e5) * 1;
  }
  const kk = (s.mt * 9.8) / (s.x / 100);
  if (madde === 0) return kk;
  const M = A41_bul((m) => -1 / A41_T(m, kk), -s.fr, 1e-6, 1e4);    // frekans = 1/T, kütle arttıkça azalır
  return M - 0.5;
}
S["fiz12-bhh-kutle-olcer-acik"] = { parts: { 0: (s) => a41Olcer(s, 0), 1: (s) => a41Olcer(s, 1) } };

// ---- fiz12-modern-gunes-yelkeni-acik ----
// Foton foton: 1 eV'lik bir foton için saniyedeki foton sayısı ve tek fotonun momentum değişimi (vektörel) toplanır.
const A41_EV = 1.6e-19, A41_GUN = 86400;
function a41Isik(guc, yansit, aciDer) { // guc (W) → yelkene dik kuvvet (N)
  const Ef = A41_EV, n = guc / Ef, p = Ef / A41_C;               // saniyedeki foton sayısı, foton momentumu
  const a = (aciDer * Math.PI) / 180, gelen = [p * Math.cos(a), p * Math.sin(a)];  // normal bileşeni, teğet bileşeni
  const giden = yansit ? [-gelen[0], gelen[1]] : [0, 0];
  return n * (gelen[0] - giden[0]);
}
function a41Yelken(s, madde) {
  const k = s.kurgu;
  if (k === 2) {
    const F = a41Isik(s.P * 1e9, true, 0);
    return madde === 0 ? F : ((F / (s.m * 1e-3)) * s.tl) / 1000;
  }
  const I = k === 5 ? 1360 * Math.pow(1 / 1.52, 2) : 1360;
  const aci = k === 4 ? s.th : 0;
  const F = a41Isik(I * s.A * Math.cos((aci * Math.PI) / 180), k !== 3, aci);  // eğik gelişte yakalanan güç A·cosθ ile
  if (madde === 0) return F * 1e6;
  const a = F / s.m;
  if (k === 3) return a * s.h * 3600 * 100;
  if (k === 4) return a * 1e6;
  return a * s.d * A41_GUN;
}
S["fiz12-modern-gunes-yelkeni-acik"] = { parts: { 0: (s) => a41Yelken(s, 0), 1: (s) => a41Yelken(s, 1) } };

// ---- fiz12-modern-gece-gorus-acik ----
// Enerjiyi J'den eV'ye çevirip foton enerjisine (eV) böl; yükü elektron sayısı × e olarak topla.
const A41_fotonEv = (nm) => A41_HC / nm;
const A41_say = (jul, nm) => jul / A41_EV / A41_fotonEv(nm);     // verilen enerjideki foton sayısı
function a41Gece(s, madde) {
  const k = s.kurgu, q = s.eta / 100;
  if (k === 1) {
    const pe = A41_say(s.P * 1e-12, s.lam) * q;
    return madde === 0 ? pe / 1e6 : pe * s.G * 1e4 * A41_EV * 1e9;
  }
  if (k === 2) {
    const pe = A41_say(s.P * 1e-15, 500) * q;
    let n = pe; for (let i = 0; i < 10; i++) n *= s.dl;
    return madde === 0 ? pe : n * A41_EV * 1e9;
  }
  if (k === 3) {
    const pe = ((511e3 * s.y) / 100 / A41_fotonEv(420)) * q;
    return madde === 0 ? pe : s.R * 1e3 * pe * 1e6 * A41_EV * 1e6;
  }
  if (k === 4) {
    const pe = A41_say(s.Ef * 1e-17, 390) * q;
    return madde === 0 ? pe : (pe * 1e7 * A41_EV) / (s.dt * 1e-9) * 1e3;
  }
  const cikis = (s.I * 1e-9) / A41_EV, pe = cikis / (s.G * 1e4);  // saniyede çıkan elektron → fotoelektron
  if (madde === 0) return pe / 1e6;
  return (pe / q) * A41_fotonEv(850) * A41_EV * 1e12;
}
S["fiz12-modern-gece-gorus-acik"] = { parts: { 0: (s) => a41Gece(s, 0), 1: (s) => a41Gece(s, 1) } };

S["fiz12-tork-cubuk-destek-orta"] = (s) => {
  const k = s.kurgu; // TODO: bağımsız hesap (şablon formülünü kopyalama; durumu benzet/ters yoldan hesapla), kurguya göre dallan
  return NaN;
};

S["fiz12-tork-anahtar-uzatma-orta"] = (s) => {
  const k = s.kurgu; // TODO: bağımsız hesap (şablon formülünü kopyalama; durumu benzet/ters yoldan hesapla), kurguya göre dallan
  return NaN;
};

S["fiz12-momentum-mermi-blok-yay-zor"] = (s) => {
  const k = s.kurgu; // TODO: bağımsız hesap (şablon formülünü kopyalama; durumu benzet/ters yoldan hesapla), kurguya göre dallan
  return NaN;
};

S["fiz12-momentum-bilardo-dik-zor"] = (s) => {
  const k = s.kurgu; // TODO: bağımsız hesap (şablon formülünü kopyalama; durumu benzet/ters yoldan hesapla), kurguya göre dallan
  return NaN;
};

S["fiz12-tork-merdiven-duvar-acik"] = {
  parts: {
    0: (s) => NaN, // TODO: 1. madde (0 tabanlı)
    1: (s) => NaN, // TODO: 2. madde
  },
};

S["fiz12-tork-vinc-kol-acik"] = {
  parts: {
    0: (s) => NaN, // TODO: 1. madde (0 tabanlı)
    1: (s) => NaN, // TODO: 2. madde
  },
};

module.exports = S;
