// questions/fizik-cembersel-aile35.js için bağımsız çözümler (tools/iskelet.js, 2026-12-13): şablonun formüllerini kullanmaz; durumu benzetir.
// dogruluk.js tools/solvers-*.js dosyalarını otomatik yükler.
"use strict";
const S = {};

// Ortak: g = 10 m/s², π = 3 (sorularda verilen yuvarlak değerler); açılar soruda verilen sin/cos değerleriyle.
const G10 = 10, PI3 = 3;

// Yatayda yatarak dönüş: kuvvet bileşenleri (düşey: ağırlık, yatay: merkezcil) ayrı ayrı kurulur.
S["fiz12-cembersel-ucak-donus-acik"] = (() => {
  const SINCOS = { 37: [0.6, 0.8], 53: [0.8, 0.6] };
  const durum = (s) => {
    const k = s.kurgu || 1;
    if (k === 1) { const [sn, cs] = SINCOS[37]; const L = (s.m * G10) / cs, Fy = L * sn, r = (s.m * s.v * s.v) / Fy; return [r, L, (2 * PI3 * r) / s.v]; }
    if (k === 2) { const ac = (s.v * s.v) / s.r; return [ac, ac / G10, s.mp * Math.hypot(G10, ac)]; }
    if (k === 3) { const v = (2 * PI3 * s.r) / s.Tc, ac = (v * v) / s.r; return [v, ac, s.m * Math.hypot(G10, ac)]; }
    if (k === 4) { const [sn, cs] = SINCOS[s.ang]; const F = (s.m * G10) / cs, v = Math.sqrt((F * sn * s.r) / s.m); return [v, F, (2 * PI3 * s.r) / v]; }
    const omega = (2 * PI3) / s.Tt, r = s.v / omega, ac = omega * s.v; return [r, ac, ac / G10];
  };
  return { parts: { 0: (s) => durum(s)[0], 1: (s) => durum(s)[1], 2: (s) => durum(s)[2] } };
})();

// Dönen tekerlek/disk: devir → ω → çizgisel hız → ivme; zincir ve ip için çevre hızı eşitliği.
S["fiz12-cembersel-bisiklet-tekerlek-acik"] = (() => {
  const durum = (s) => {
    const k = s.kurgu || 1;
    if (k === 1) { const R = s.D / 2, T = (2 * PI3 * R) / s.v; return [(2 * PI3) / T, 60 / T, (4 * PI3 * PI3 * R) / (T * T)]; }
    if (k === 2) { const f = s.n / 60, R = s.D / 2 / 1000, om = 2 * PI3 * f; return [om, 2 * PI3 * R * f, om * om * R]; }
    if (k === 3) { const v = (s.kmh * 1000) / 3600, cevre = 2 * PI3 * s.r; return [v / s.r, (cevre / v) * 1000, (s.dk * 1000) / cevre]; }
    if (k === 4) { const om1 = (2 * PI3 * s.np) / 60, vz = (om1 * s.r1) / 100, om2 = vz / (s.r2 / 100); return [vz, om2, (om2 * s.R) / 100]; }
    const om = s.v / s.r; return [om, s.h / (2 * PI3 * s.r), om * s.Lk];
  };
  return { parts: { 0: (s) => durum(s)[0], 1: (s) => durum(s)[1], 2: (s) => durum(s)[2] } };
})();

// İki cisim: KM tanımı (kütle ağırlıklı ortalama konum) ve Newton–Kepler; birimler SI'ye çevrilip geri dönülür.
const GN = 6.67e-11, AU_KM = 1.5e8, YIL_S = 3e7, MSUN_AU_YIL = (4 * PI3 * PI3 * Math.pow(AU_KM * 1000, 3)) / (GN * YIL_S * YIL_S); // Dünya–Güneş: d = 1 AB, T = 1 yıl
S["fiz12-kc-ikili-yildiz-acik"] = (() => {
  const kmKonum = (ma, mb, d) => (mb * d) / (ma + mb);               // a cisminin KM'ye uzaklığı (a orijinde, b d'de)
  const periyot = (Mkg, dm) => 2 * PI3 * Math.sqrt((dm * dm * dm) / (GN * Mkg)); // s
  const durum = (s) => {
    const k = s.kurgu || 1;
    if (k === 1) {
      const M = (s.m1 + s.m2) * MSUN_AU_YIL, dm = s.d * AU_KM * 1000, r1m = kmKonum(s.m1, s.m2, dm), T = periyot(M, dm);
      return [r1m / (AU_KM * 1000), T / YIL_S, (2 * PI3 * r1m) / T / 1000];
    }
    if (k === 2) { const rE = kmKonum(81, 1, s.dE); return [rE, 6400 - rE, (2 * PI3 * rE * 1000) / (27 * 86400)]; }
    if (k === 3) {
      const T = s.Th * 3600, dm = s.dC * 1000, M = (4 * PI3 * PI3 * dm * dm * dm) / (GN * T * T), rC = kmKonum(1, 8, s.dC);
      return [rC, M / 1e22, (2 * PI3 * rC * 1000) / T];
    }
    if (k === 4) {
      const M = s.Ms * MSUN_AU_YIL, dm = s.dA * AU_KM * 1000, T = periyot(M, dm), m = s.mj * 0.001 * MSUN_AU_YIL, rs = (m * dm) / M;
      return [T / YIL_S, rs / 1000, (2 * PI3 * rs) / T];
    }
    const T = s.Ty * YIL_S, r1 = (s.v1 * 1000 * T) / (2 * PI3), r2 = (s.v2 * 1000 * T) / (2 * PI3), d = r1 + r2;
    const M = (4 * PI3 * PI3 * d * d * d) / (GN * T * T), m1 = (M * r2) / d;
    return [r2 / r1, d / (AU_KM * 1000), m1 / MSUN_AU_YIL];
  };
  return { parts: { 0: (s) => durum(s)[0], 1: (s) => durum(s)[1], 2: (s) => durum(s)[2] } };
})();

// Uydu yörüngesi: G·M·m/r² = m·ω²·r ile merkezdeki kütle; ardından g = GM/R², ρ = M/V, F = GMm/r² ya da Kepler 3.
S["fiz12-kc-uydu-gezegen-kutle-acik"] = (() => {
  const kutle = (rm, Ts) => { const om = (2 * PI3) / Ts; return (om * om * rm * rm * rm) / GN; };
  const durum = (s) => {
    const k = s.kurgu || 1;
    if (k === 1) { const rm = s.rk * 1000, T = s.Th * 3600, M = kutle(rm, T); return [(2 * PI3 * rm) / T / 1000, M / 1e27, (GN * M) / (7.15e7 * 7.15e7)]; }
    if (k === 2) { const rm = s.rk * 1000, T = s.Th * 3600, M = kutle(rm, T), R = 3.39e6; return [(2 * PI3 * rm) / T / 1000, M / 1e23, M / ((4 / 3) * PI3 * R * R * R)]; }
    if (k === 3) { const rm = (470 + s.h) * 1000, M = kutle(rm, s.Th * 3600); return [rm / 1000, M / 1e20, (GN * M) / (4.7e5 * 4.7e5)]; }
    if (k === 4) {
      const M = kutle(s.r1 * 1000, s.T1 * 86400), r2 = s.r2 * 1000, T2 = 2 * PI3 * Math.sqrt((r2 * r2 * r2) / (GN * M));
      return [M / 1e26, T2 / 86400, (2 * PI3 * r2) / T2 / 1000];
    }
    const rm = s.r8 * 1e11, T = s.Td * 86400, M = kutle(rm, T), m = s.mp * 1e24;
    return [(2 * PI3 * rm) / T / 1000, M / 1e30, (GN * M * m) / (rm * rm) / 1e22];
  };
  return { parts: { 0: (s) => durum(s)[0], 1: (s) => durum(s)[1], 2: (s) => durum(s)[2] } };
})();

S["fiz12-momentum-balistik-sarkac-acik"] = (() => {
  // kurguya göre: momentum korunumu (saplanma/delme) + sonraki hareket (sürtünme, yay, salınım, düşey atış, araba)
  const durum = (s) => {
    const k = s.kurgu, m = s.mg / 1000, ke = (kg, u) => (kg * u * u) / 2;
    if (k === 1) { const tot = m + s.M, V = (m * s.v) / tot, a = s.mu * G10; return [V, (V * V) / (2 * a), ke(m, s.v) - ke(tot, V)]; }
    if (k === 2) { const tot = m + s.M, V = (m * s.v) / tot, x = Math.sqrt((tot * V * V) / s.kk); return [V, x * 100, (100 * ke(tot, V)) / ke(m, s.v)]; }
    if (k === 3) { const V = (m * s.v - m * s.vp) / s.M; return [V, ((V * V) / (2 * G10)) * 100, ke(m, s.v) - ke(m, s.vp) - ke(s.M, V)]; }
    if (k === 4) { const tot = m + s.M, V = (m * s.v) / tot, tUp = V / G10; return [V, V * tUp - (G10 * tUp * tUp) / 2, 2 * tUp]; }
    const t1 = m + s.M1, V = (m * s.v) / t1, u = (t1 * V) / (t1 + s.M2); return [V, u, ke(t1, V) - ke(t1 + s.M2, u)];
  };
  return { parts: { 0: (s) => durum(s)[0], 1: (s) => durum(s)[1], 2: (s) => durum(s)[2] } };
})();

S["fiz12-momentum-carpisma-suresi-acik"] = (() => {
  // itme = Δp; ortalama kuvvet = Δp / Δt (kask: + ağırlık); eldiven: düzgün yavaşlama a = v² / 2s
  const durum = (s) => {
    const k = s.kurgu;
    if (k === 1) { const v = (s.kmh * 1000) / 3600, dp = s.m * v, F = dp / s.dt; return [dp, F, F / (s.m * G10)]; }
    if (k === 2) { const pi = -s.m * s.v1, pf = s.m * s.v2, dp = pf - pi; return [dp, dp / (s.dtm * 1e-3), (s.m * (s.v1 * s.v1 - s.v2 * s.v2)) / 2]; }
    if (k === 3) { const vi = Math.sqrt(2 * G10 * s.h), dp = s.m * vi; return [vi, dp, dp / (s.dtm * 1e-3) + s.m * G10]; }
    if (k === 4) { const sm = s.s / 100, a = (s.v * s.v) / (2 * sm), t = s.v / a; return [s.m * s.v, t * 1000, s.m * a]; }
    const J = s.F * s.dtm * 1e-3, v = J / s.m; return [J, v, (J * J) / (2 * s.m)];
  };
  return { parts: { 0: (s) => durum(s)[0], 1: (s) => durum(s)[1], 2: (s) => durum(s)[2] } };
})();

S["fiz12-tork-tahterevalli-kolay"] = (s) => {
  const k = s.kurgu; // TODO: bağımsız hesap (şablon formülünü kopyalama; durumu benzet/ters yoldan hesapla), kurguya göre dallan
  return NaN;
};

S["fiz12-tork-levye-kolay"] = (s) => {
  const k = s.kurgu; // TODO: bağımsız hesap (şablon formülünü kopyalama; durumu benzet/ters yoldan hesapla), kurguya göre dallan
  return NaN;
};

S["fiz12-tork-net-tork-kolay"] = (s) => {
  const k = s.kurgu; // TODO: bağımsız hesap (şablon formülünü kopyalama; durumu benzet/ters yoldan hesapla), kurguya göre dallan
  return NaN;
};

S["fiz12-tork-kutleli-makara-zor"] = (s) => {
  const k = s.kurgu; // TODO: bağımsız hesap (şablon formülünü kopyalama; durumu benzet/ters yoldan hesapla), kurguya göre dallan
  return NaN;
};

S["fiz12-tork-yuvarlanma-egik-zor"] = (s) => {
  const k = s.kurgu; // TODO: bağımsız hesap (şablon formülünü kopyalama; durumu benzet/ters yoldan hesapla), kurguya göre dallan
  return NaN;
};

S["fiz12-tork-fren-disk-zor"] = (s) => {
  const k = s.kurgu; // TODO: bağımsız hesap (şablon formülünü kopyalama; durumu benzet/ters yoldan hesapla), kurguya göre dallan
  return NaN;
};

module.exports = S;
