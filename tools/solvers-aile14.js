// questions/fizik-aile14.js için bağımsız çözümler: şablonun formüllerini kullanmaz; küre dokunma/topraklama durum makinesiyle benzetir.
// dogruluk.js tools/solvers-*.js dosyalarını otomatik yükler.
"use strict";
const S = {};

// küre durum makinesi: yükler {K, L, ...}; T(a, b) dokunma + ayırma; G(a) topraklama (bağlantı sonra kesilir)
const mak = (yuk) => {
  const y = { ...yuk };
  return {
    y,
    T(a, b) { const t = (y[a] + y[b]) / 2; y[a] = t; y[b] = t; return this; },
    G(a) { y[a] = 0; return this; },
  };
};

S["fiz10-kure-dokunma-sonra-topraklama"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return mak({ K: s.a, L: s.b }).T("K", "L").G("K").y.L;
  if (k === 2) return mak({ K: -s.a, L: -s.b }).T("K", "L").G("L").y.K;
  if (k === 3) return mak({ K: s.a, L: -s.b }).T("K", "L").G("K").y.L;
  if (k === 4) return mak({ K: s.a, L: s.b, M: -s.c }).T("K", "L").G("M").y.L;
  return mak({ K: s.a, L: s.b, M: s.c }).G("L").T("K", "L").y.K;
};

S["fiz10-kure-topraklama-uc-adim"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return mak({ K: s.a, L: s.b, M: s.c }).T("K", "L").G("K").T("L", "M").y.M;
  if (k === 2) return mak({ K: -s.a, L: s.b, M: -s.c }).T("K", "L").G("L").T("K", "M").y.K;
  if (k === 3) return mak({ K: s.a, L: -s.b, M: s.c }).G("L").T("L", "K").T("L", "M").y.M;
  if (k === 4) return mak({ K: s.a, L: s.b, M: 0 }).T("K", "L").T("L", "M").G("L").T("L", "K").y.L;
  return mak({ K: s.a, L: 0, M: s.c }).T("K", "L").G("L").T("L", "M").T("K", "M").y.K;
};

S["yazili-kure-topraklama-dokunma-dizisi"] = (() => {
  // bağımsız: küre durum makinesi + elektron akış yönü yükün işaretinden (L'nin topraklanmadan önceki yükü)
  const yuk = (s) => {
    const k = s.kurgu;
    if (k === 1) return { K: s.a, L: s.b, M: s.c };
    if (k === 2) return { K: -s.a, L: -s.b, M: -s.c };
    if (k === 3) return { K: s.a, L: -s.b, M: s.c };
    if (k === 4) return { K: s.a, L: -s.b, M: -s.c };
    return { K: -s.a, L: s.b, M: s.c };
  };
  return { parts: {
    0: (s) => mak(yuk(s)).T("K", "L").y.L,
    2: (s) => mak(yuk(s)).T("K", "L").G("L").T("L", "M").y.M,
  } };
})();

// etkiyle ayrılma benzetimi: çubuk yakın uçta zıt işaretli yük ayırır; sistem toplamı 0, ölçülen küre c ile verilir
const etki = (olculen, c) => ({ [olculen]: c, [olculen === "K" ? "L" : "K"]: -c });
S["fiz10-etki-ayrilan-kure-dokunma"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const y = { ...etki("K", -s.c), M: 0 }; return mak(y).T("L", "M").y.M; }
  if (k === 2) { const y = { ...etki("K", s.c), M: 0 }; return mak(y).T("L", "M").y.M; }
  if (k === 3) { const y = { ...etki("L", -s.c), M: 0 }; return mak(y).T("K", "M").y.M; }
  if (k === 4) { const y = { ...etki("K", -s.c), M: s.m }; return mak(y).T("L", "M").y.L; }
  const y = { ...etki("L", s.c), M: s.m }; return mak(y).T("K", "M").y.K;
};

S["fiz10-etki-ayirma-iki-asamali"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return mak({ ...etki("K", -s.c), M: s.m }).T("K", "M").T("K", "L").y.L;
  if (k === 2) return mak({ ...etki("K", s.c), M: 0 }).T("L", "M").T("M", "K").y.M;
  if (k === 3) return mak({ ...etki("L", -s.c), M: -s.m }).T("K", "M").T("L", "M").y.L;
  if (k === 4) return mak({ ...etki("K", s.c), M: s.m }).G("K").T("K", "L").T("L", "M").y.M;
  return mak({ ...etki("K", -s.c), M: s.m, N: 0 }).T("K", "M").T("L", "N").T("M", "N").y.M;
};

S["yazili-etki-ayirma-yuk-dagilimi"] = (() => {
  // bağımsız: etki benzetimi (ölçülen küre c, ötekinin yükü −c) + dokunma durum makinesi
  const durum = (s) => {
    const k = s.kurgu;
    if (k === 1) return { olc: "K", c: -s.c, M: s.m };
    if (k === 2) return { olc: "K", c: s.c, M: -s.m };
    if (k === 3) return { olc: "L", c: -s.c, M: 0 };
    if (k === 4) return { olc: "L", c: s.c, M: s.m };
    return { olc: "K", c: -s.c, M: -s.m };
  };
  return { parts: {
    0: (s) => { const d = durum(s); return etki(d.olc, d.c)[d.olc === "K" ? "L" : "K"]; },
    2: (s) => { const d = durum(s); return mak({ ...etki(d.olc, d.c), M: d.M }).T(d.olc, "M").y.M; },
  } };
})();

// elektron sayacı benzetimi: yük nC değil, tam sayı elektron fazlası/eksiği (birim 10¹⁰ elektron); yük = −(elektron fazlası)
const el = (fazla) => {
  const y = { ...fazla };           // y[x] > 0: x'te fazla elektron (negatif yük)
  return {
    y,
    T(...adlar) { const t = adlar.reduce((a, x) => a + y[x], 0) / adlar.length; adlar.forEach((x) => { y[x] = t; }); return this; },
    G(a) { y[a] = 0; return this; },
  };
};
S["fiz10-kure-dokunma-elektron-gecisi"] = (s) => {
  const k = s.kurgu;
  // geçen elektron = başlangıç fazlası − son fazla (K'dan çıkan)
  if (k === 1) { const b = { K: s.a, L: 0 }; const m = el(b).T("K", "L"); return b.K - m.y.K; }
  if (k === 2) { const b = { K: s.a, L: -s.b }; const m = el(b).T("K", "L"); return b.K - m.y.K; }
  if (k === 3) { const b = { K: -s.a, L: 0 }; const m = el(b).T("K", "L"); return m.y.K - b.K; } // K elektron eksiği: K'ya gelen elektron
  if (k === 4) { const b = { K: s.a }; const m = el(b).G("K"); return b.K - m.y.K; }
  const b = { K: s.a, L: 0, M: 0 }; const m = el(b).T("K", "L", "M"); return b.K - m.y.K;
};

S["fiz10-kure-elektron-gecisi-iki-adim"] = (s) => {
  // bağımsız: tam sayı elektron fazlası (negatif = elektron eksiği); geçişler adım adım sayılır
  const k = s.kurgu;
  if (k === 1) { const m = el({ K: s.a, L: -s.b, M: 0 }).T("K", "L"); const L1 = m.y.L; m.T("L", "M"); return L1 - m.y.L; }
  if (k === 2) { const m = el({ K: -s.a, L: s.b }).T("K", "L"); const once = m.y.K; m.G("K"); return m.y.K - once; } // K elektron eksiği; toprak verir → fark = gelen elektron (negatif eksikten 0'a)
  if (k === 3) { const m = el({ K: s.a, L: s.b, M: -s.c }).T("K", "L"); const M0 = m.y.M; m.T("L", "M"); return m.y.M - M0; }
  if (k === 4) { const m = el({ K: s.a, L: -s.b }); const e0 = m.y.K; m.G("K"); const e1 = m.y.K; m.T("K", "L"); return (e0 - e1) + (e1 - m.y.K); }
  const m = el({ K: s.a, L: 0, M: 0 }).T("K", "L").T("K", "M"); return m.y.M;
};

S["yazili-kure-elektron-sayisi-dokunma-topraklama"] = (() => {
  // bağımsız: tam sayı elektron fazlası (negatif yük = elektron fazlası); geçişler adım adım sayılır
  const bas = (s) => {
    const k = s.kurgu;
    if (k === 1) return { K: s.a, L: -s.b };
    if (k === 2) return { K: -s.a, L: s.b };
    if (k === 3) return { K: s.a, L: s.b };
    if (k === 4) return { K: -s.a, L: -s.b };
    return { K: 0, L: s.b };
  };
  return { parts: {
    0: (s) => { const b = bas(s), m = el(b).T("K", "L"); return Math.abs(b.K - m.y.K); },
    2: (s) => { const m = el(bas(s)).T("K", "L"), once = m.y.K; m.G("K"); return Math.abs(m.y.K - once); },
  } };
})();

S["yazili-isi-isitici-su-kaynama-buharlasma"] = (() => {
  // bağımsız: enerji dengesi saniye saniye benzetilir (her saniye P joule verilir); önce ısınma, sonra buharlaşma
  const sim = (s) => {
    let T = s.T0, E = 0, t = 0, kalan = s.m * 1000; // kalan: g su
    const c = 4200, Lb = 2250000; // J/kg°C, J/kg
    while (T < 100 - 1e-9) { const dT = (s.P) / (s.m * c); if (T + dT >= 100) { const f = (100 - T) / dT; t += f; T = 100; } else { T += dT; t += 1; } }
    const ts = t;
    const mbuhar = (s.P * s.t2 * 60) / Lb * 1000; // g
    return { ts, mb: mbuhar, Q1: s.m * c * (100 - s.T0) / 1000 };
  };
  return { parts: {
    0: (s) => sim(s).Q1,
    1: (s) => Math.round(sim(s).ts),
    2: (s) => sim(s).mb,
  } };
})();

S["yazili-isi-sicak-metal-soguk-su-denge"] = (() => {
  // bağımsız: önce metalin öz ısısı Td denge koşulundan (enerji korunumu) çözülür; sonra denge sıcaklığı ileri yönde doğrulanır
  const coz = (s) => {
    const Qsu = s.ms * 4.2 * (s.Td - s.Ts);                 // kJ
    const c = Qsu / (s.mm * (s.Tm - s.Td));                 // kJ/kg°C
    const Tdn = (s.mm * c * s.Tm + s.ms * 4.2 * s.Ts) / (s.mm * c + s.ms * 4.2); // ileri hesap
    if (Math.abs(Tdn - s.Td) > 1e-9) throw new Error("denge sıcaklığı tutmuyor");
    return { Qsu, c, CJ: s.mm * c * 1000 };
  };
  return { parts: { 0: (s) => coz(s).Qsu, 1: (s) => coz(s).c, 2: (s) => coz(s).CJ } };
})();

S["yazili-isi-ayni-isi-iki-cisim-ic-enerji"] = (() => {
  // bağımsız: her saniye P joule verilir; cismin sıcaklığı Δ(T) = P·dt / (m·c) adımlarıyla toplanır
  const c = { 1: [4.2, 2.0], 2: [4.2, 4.2], 3: [0.9, 0.45], 4: [2.4, 4.2], 5: [0.45, 4.2] };
  const sim = (s, m, cc, t) => { let T = 0, E = 0; for (let i = 0; i < t; i++) { E += s.P; T += s.P / (m * cc * 1000); } return { T, E }; };
  return { parts: {
    0: (s) => sim(s, s.mA, c[s.kurgu][0], s.tA).E / 1000,
    1: (s) => sim(s, s.mA, c[s.kurgu][0], s.tA).T,
    2: (s) => sim(s, s.mB, c[s.kurgu][1], s.tB === undefined ? s.tA : s.tB).T,
  } };
})();

module.exports = S;
