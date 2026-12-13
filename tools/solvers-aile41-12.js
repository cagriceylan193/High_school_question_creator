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

// ---- fiz12-tork-cubuk-destek-orta ----
// Kiriş üzerindeki kuvvetler [büyüklük (yukarı +), konum] listesi; net kuvvet ve herhangi bir noktaya göre net tork sıfır olmalı.
// Bilinmeyen (konum ya da kütle) için "denge bozukluğu" fonksiyonu kurulur; o, bilinmeyene göre doğrusal olduğundan iki deneme
// noktasından kökü bulunur (formül yazılmaz).
const T41_G = 10;
const T41_tork = (kuvvetler, o) => kuvvetler.reduce((t, [F, x]) => t + F * (x - o), 0);
const T41_net = (kuvvetler) => kuvvetler.reduce((t, [F]) => t + F, 0);
const T41_dogrusal = (h) => { const a = h(0), b = h(1); return -a / (b - a); };   // h(u) = 0 kökü (h doğrusal)
S["fiz12-tork-cubuk-destek-orta"] = (s) => {
  const k = s.kurgu, g = T41_G;
  if (k === 1) { // F_A = r·F_B ve F_A + F_B = ağırlık; x için A'ya göre tork
    const FB = ((s.m + s.M) * g) / (s.r + 1), FA = s.r * FB;
    return T41_dogrusal((x) => T41_tork([[FA, 0], [FB, s.L], [-s.m * g, s.L / 2], [-s.M * g, x]], 0));
  }
  if (k === 2) { // B'nin kuvveti dikey dengeden (n'e bağlı); A ucuna göre tork
    const xb = s.L - 1;
    return T41_dogrusal((n) => {
      const yukler = [[-s.m * g, s.L / 2], [-s.M * g, s.p], [-n * g, s.L]], FB = -T41_net(yukler) - s.FA;
      return T41_tork([[s.FA, 0], [FB, xb], ...yukler], 0);
    });
  }
  if (k === 3) { // B'nin yeri bilinmez: F_B dikey dengeden, sonra A'ya göre tork; b'de doğrusal
    const FB = (s.m + s.M) * g - s.FA;
    return 100 * T41_dogrusal((b) => T41_tork([[s.FA, 0], [FB, b], [-s.m * g, s.L / 2], [-s.M * g, s.p]], 0));
  }
  if (k === 4) { // ön tutma yeri x = 0, arka x = L; G'nin önden uzaklığı
    const FR = (s.m + s.M) * g - s.F1;
    return T41_dogrusal((x) => T41_tork([[s.F1, 0], [FR, s.L], [-s.m * g, s.L / 2], [-s.M * g, x]], s.L / 3));
  }
  return T41_dogrusal((M) => { // dalış tahtası: cıvata kuvveti dikey dengeden; B'ye göre tork
    const Fciv = s.FB - (s.m + M) * g;                                             // cıvata aşağı çeker
    return T41_tork([[-Fciv, 0], [s.FB, s.b], [-s.m * g, s.L / 2], [-M * g, s.L]], s.b);
  });
};

// ---- fiz12-tork-anahtar-uzatma-orta ----
// Tork vektörel: τ = r × F (2B çapraz çarpım); kuvvet ve konum vektörleri kurulur, gereken büyüklük torkun doğrusallığından bulunur.
const T41_capraz = ([rx, ry], [Fx, Fy]) => rx * Fy - ry * Fx;
const T41_sinTab = { 37: 0.6, 53: 0.8 };
S["fiz12-tork-anahtar-uzatma-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { // kol boyu Δ'da doğrusal olmayan değil: τ(Δ) = F·(d0 + Δ) → τ(Δ) − τ_gerek = 0
    return 100 * T41_dogrusal((D) => T41_capraz([s.d0 + D, 0], [0, s.F]) - s.tau);
  }
  if (k === 2) { const tau = T41_capraz([s.d0, 0], [0, s.F0]); return tau / T41_capraz([s.d0 + s.p, 0], [0, 1]); }
  if (k === 3) { // kuvvet sapla θ açı yapar: birim kuvvet vektörü (−cos θ, sin θ)
    const sn = T41_sinTab[s.th], cs = T41_sinTab[90 - s.th];
    return s.tau / T41_capraz([s.d, 0], [-cs, sn]);
  }
  if (k === 4) { // eksen: cıvata (0), anahtar kafası (e), el (e + d); F'yi cıvata torkundan bul, kafaya göre torku ölç
    const F = s.tau / T41_capraz([s.e + s.d, 0], [0, 1]);
    return T41_capraz([s.d, 0], [0, F]);
  }
  // vana çarkı: üst noktada +x yönünde, alt noktada −x yönünde birer F (merkez orijin, y yukarı)
  const birim = T41_capraz([0, s.D / 2], [-1, 0]) + T41_capraz([0, -s.D / 2], [1, 0]);
  return s.tau / birim;
};

// ---- fiz12-momentum-mermi-blok-yay-zor ----
// Çarpışma: sistemin (yatay) momentumu toplam kütleye bölünür. Yay: enerji farkı fonksiyonunun kökü ikiye bölmeyle aranır
// (sıkışma arttıkça yay enerjisi − (kinetik + yerçekimi) artar). Sürtünme: kinetik enerji / (μ·m·g) iş–enerji ile.
const M41_G = 10;
const M41_ortak = (parcalar) => { let p = 0, m = 0; for (const [mi, vi] of parcalar) { p += mi * vi; m += mi; } return [p / m, m]; };
const M41_kok = (f, lo, hi) => { for (let i = 0; i < 200; i++) { const x = (lo + hi) / 2; if (f(x) < 0) lo = x; else hi = x; } return (lo + hi) / 2; };
S["fiz12-momentum-mermi-blok-yay-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1 || k === 2) {
    const [V, mt] = k === 1 ? M41_ortak([[s.m / 1000, s.v], [s.M, 0]]) : M41_ortak([[s.M, s.u], [s.m, 0]]);   // kilin yatay hızı 0
    const K = 0.5 * mt * V * V;
    return 100 * M41_kok((x) => 0.5 * s.k * x * x - K, 0, 10);
  }
  if (k === 4) {
    const [V, mt] = M41_ortak([[s.m, s.v], [s.M, 0]]), x0 = (s.M * M41_G) / s.k;   // tabla başta dengede: x0 sıkışık
    const fark = (y) => (0.5 * s.k * (x0 + y) ** 2 - 0.5 * s.k * x0 * x0) - (0.5 * mt * V * V + mt * M41_G * y);
    return 100 * M41_kok(fark, 0, 10);
  }
  const vx = k === 5 ? s.v * 0.8 : s.v, mm = k === 5 ? s.m / 1000 : s.m;        // ok: yalnız yatay bileşen (cos 37° = 0,8)
  const [V, mt] = M41_ortak([[mm, vx], [s.M, 0]]);
  const yol = (0.5 * mt * V * V) / (s.mu * mt * M41_G);
  return k === 5 ? yol * 100 : yol;
};

// ---- fiz12-momentum-bilardo-dik-zor ----
// İki bilinmeyenli momentum denklemi (x: gelen doğrultu, y: dik) Cramer kuralıyla çözülür: A, +θ yönünde; B, −(90° − θ) yönünde.
// sin/cos değerleri metindeki gibi (37° → 0,6/0,8). k3'te v0 bilinmez: v0 = 1 için çözüp A'nın ölçülen hızına ölçeklenir.
const M41_trig = (d) => (d === 37 ? [0.6, 0.8] : d === 53 ? [0.8, 0.6] : [NaN, NaN]);
function M41_dik(v0, th) {
  const [sA, cA] = M41_trig(th), [sB, cB] = M41_trig(90 - th);
  // vA·cA + vB·cB = v0 ;  vA·sA − vB·sB = 0
  const det = cA * -sB - cB * sA;
  return [(v0 * -sB - cB * 0) / det, (cA * 0 - v0 * sA) / det];
}
S["fiz12-momentum-bilardo-dik-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 3) {
    const [a1, b1] = M41_dik(1, s.th), v0 = s.v1 / a1, vB = b1 * v0;
    return 0.5 * (s.m / 1000) * vB * vB * 1000;
  }
  const [vA, vB] = M41_dik(s.v0, s.th);
  if (k === 1) return vB * s.t * 100;
  if (k === 2) return Math.hypot(vA * s.t, vB * s.t);
  if (k === 4) { const v = vB * 1e6; return (0.5 * 1.67e-27 * v * v) / 1.6e-19 / 1000; }
  return (vB * vB) / (2 * s.mu * M41_G);                                         // B: a = μg ile durur
};

// merdiven: ayak (0,0), duvara değen tepe (a,h). Yükler [W, t] (t: ayaktan merdiven boyunca oran).
// Bilinmeyenler: duvar N_w (−x yönünde, tepede), zemin N_z (+y) ve f (+x) ayakta. Tork TEPEYE göre (2B çapraz çarpım).
const T41_merdiven = (a, h, yukler) => {
  const Nz = yukler.reduce((t, [W]) => t + W, 0);
  // tepeye göre: ayaktaki (f, Nz) + yüklerin torku = 0; N_w tepede olduğu için düşer. f bilinmeyen → doğrusal kök.
  const torkTepe = (f) => T41_capraz([-a, -h], [f, Nz]) + yukler.reduce((t, [W, u]) => t + T41_capraz([a * (u - 1), h * (u - 1)], [0, -W]), 0);
  const f = T41_dogrusal(torkTepe);
  return { Nw: f, Nz, f };                                                      // yatay denge: N_w = f
};
S["fiz12-tork-merdiven-duvar-acik"] = {
  parts: {
    0: (s) => {
      const k = s.kurgu, g = T41_G;
      if (k === 1) return T41_merdiven(s.a, s.h, [[s.m * g, 0.5], [s.M * g, s.d / s.L]]).Nw;
      if (k === 2) return T41_merdiven(s.a, s.h, [[s.m * g, 0.5]]).Nw;
      if (k === 3) return T41_merdiven(s.a, s.h, [[s.m * g, 0.5], [s.M * g, s.d0 / s.L]]).Nw;
      if (k === 4) { const h = Math.sqrt(s.L ** 2 - s.a1 ** 2); return T41_merdiven(s.a1, h, [[s.m * g, 0.5]]).Nw; }
      return T41_merdiven(s.a, s.h, [[s.m * g, s.c / s.L], [s.M * g, 1]]).Nw;
    },
    1: (s) => {
      const k = s.kurgu, g = T41_G;
      if (k === 1) { const r = T41_merdiven(s.a, s.h, [[s.m * g, 0.5], [s.M * g, s.d / s.L]]); return r.f / r.Nz; }
      if (k === 2) return T41_merdiven(s.a, s.h, [[s.m * g, 0.5], [s.M * g, 1]]).f;
      if (k === 3) { // sınırda f = μ·N_z; d (metre) için doğrusal kök
        return T41_dogrusal((d) => { const r = T41_merdiven(s.a, s.h, [[s.m * g, 0.5], [s.M * g, d / s.L]]); return r.f - s.mu * r.Nz; });
      }
      if (k === 4) { const h = Math.sqrt(s.L ** 2 - s.a2 ** 2), r = T41_merdiven(s.a2, h, [[s.m * g, 0.5]]); return r.f / r.Nz; }
      return T41_merdiven(s.a, s.h, [[s.m * g, s.c / s.L], [s.M * g, s.d2 / s.L]]).f;
    },
  },
};

// vinç/kollar: konumlar eksen üzerinde (sağ/ön +), kuvvetler yukarı +; T41_tork ile dayanağa göre denge.
S["fiz12-tork-vinc-kol-acik"] = {
  parts: {
    0: (s) => {
      const k = s.kurgu, g = T41_G;
      if (k === 1) return T41_dogrusal((x) => T41_tork([[-s.C * g, -x], [-s.M * g, s.d1], [-s.mk * g, s.rk]], 0));
      if (k === 2) { const tCubuk = s.mp * g * s.r0; // boşta: çubuk torku + topuzun r0'daki torku = 0
        return T41_dogrusal((x) => tCubuk + T41_tork([[-s.M * g, -s.b], [-s.mp * g, x]], 0)); }
      if (k === 3) return T41_dogrusal((C) => T41_tork([[-C * g, -s.lt], [-s.Md * g, s.lk], [-s.ms * g, (s.lk - s.lt) / 2]], 0));
      if (k === 4) return T41_dogrusal((C) => T41_tork([[-C * g, -s.b], [-s.ma * g, s.l / 2]], 0));
      // omuz: ön uca (0) göre; omuz kuvveti S = toplam ağırlık x'te
      const W = (s.M1 + s.M2 + s.ms) * g;
      return T41_dogrusal((x) => T41_tork([[W, x], [-s.M1 * g, 0], [-s.ms * g, s.l / 2], [-s.M2 * g, s.l]], 0));
    },
    1: (s) => {
      const k = s.kurgu, g = T41_G;
      if (k === 1) return T41_dogrusal((x) => T41_tork([[-s.C * g, -x], [-s.M * g, s.d2], [-s.mk * g, s.rk]], 0));
      if (k === 2) return -T41_net([[-s.M * g], [-s.mp * g], [-s.mb * g]]);
      if (k === 3) {
        const C = T41_dogrusal((c) => T41_tork([[-c * g, -s.lt], [-s.Md * g, s.lk], [-s.ms * g, (s.lk - s.lt) / 2]], 0));
        const yarim = 2 + (s.Md - 2) / 2;
        return T41_dogrusal((x) => T41_tork([[-C * g, -x], [-yarim * g, s.lk], [-s.ms * g, (s.lk - s.lt) / 2]], 0));
      }
      if (k === 4) {
        const C = T41_dogrusal((c) => T41_tork([[-c * g, -s.b], [-s.ma * g, s.l / 2]], 0));
        return -T41_net([[-s.ma * g], [-C * g], [-s.sm * g]]);
      }
      const W = (s.M1 + s.M2 + s.ms) * g;
      const x = T41_dogrusal((u) => T41_tork([[W, u], [-s.M1 * g, 0], [-s.ms * g, s.l / 2], [-s.M2 * g, s.l]], 0));
      // döküldükten sonra omza göre; el omzun ee önünde (ön uca doğru) aşağı F
      return T41_dogrusal((F) => T41_tork([[-(s.M1 - s.dm) * g, 0], [-s.ms * g, s.l / 2], [-s.M2 * g, s.l], [-F, x - s.ee]], x));
    },
  },
};

module.exports = S;
