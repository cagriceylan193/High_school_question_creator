// Bağımsız çözümler: questions/fizik-12-cembersel.js (#222).
// Karşılaşma: iki cismin açıları küçük zaman adımlarıyla ilerletilir; göreli açının hedefe (2π ya da verilen ara) ilk ulaştığı an
// adımlar arasında doğrusal ara değerle bulunur. Ters sorularda bilinmeyen, benzetilen süre ölçülene eşitlenerek ikiye bölmeyle aranır.
"use strict";
const S = {};
const r = (x, k) => Math.round(x * Math.pow(10, k)) / Math.pow(10, k);
const TAM = 2 * Math.PI;
// w1, w2: açısal hızlar (zıt yönde dolanan için w2 negatif). 1, 2'ye göre "hedef" kadar açı kazandığında buluşma.
const bulus = (w1, w2, hedef = TAM) => {
  const n = 4000, dt = hedef / Math.abs(w1 - w2) * 1.5 / n; let a1 = 0, a2 = 0, t = 0;
  for (let i = 0; i < n; i++) {
    const n1 = a1 + w1 * dt, n2 = a2 + w2 * dt, g = a1 - a2 - hedef, gn = n1 - n2 - hedef;
    if (g <= 0 && gn >= 0) return t + dt * (-g) / (gn - g);
    a1 = n1; a2 = n2; t += dt;
  }
  return NaN;
};
const W = (T) => TAM / T;
S["fiz12-cembersel-karsilasma-ayni-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 5) return r(bulus(s.v1 / s.L * TAM, s.v2 / s.L * TAM), 1);
  return r(bulus(W(s.T1), W(s.T2)), k === 2 || k === 4 ? 2 : 1);
};
// ters sorular: bilinmeyen x için benzetilen buluşma süresi = ölçülen (ikiye bölme; f(x) − olc işaret değiştirir)
const kok = (olc, f, lo, hi) => { const g = (x) => f(x) - olc, glo = g(lo); for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if ((g(m) > 0) === (glo > 0)) lo = m; else hi = m; } return (lo + hi) / 2; };
S["fiz12-cembersel-karsilasma-periyot-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return r(kok(s.t, (T1) => bulus(W(T1), W(s.T2)), s.T2 * 0.05, s.T2 * 0.999), 1);
  if (k === 2) return r(kok(s.t, (T2) => bulus(W(s.T1), -W(T2)), s.t * 1.001, 1e4), 1);
  if (k === 3) return r(kok(s.t, (T2) => bulus(W(s.T1), W(T2)), s.T1 * 1.0001, 1e3), 1);
  if (k === 4) return r(kok(s.S, (T) => bulus(W(1), W(T)), 1.0001, 1e3), 1);
  return r(kok(s.t, (v2) => bulus(s.v1 / s.L * TAM, v2 / s.L * TAM), 0, s.v1 * 0.9999), 1);
};
S["fiz12-cembersel-karsilasma-cozumle-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1 || k === 2) {
    // iki bilinmeyen: T1'i tara, her T1 için T2'yi zıt yön ölçümünden bul, aynı yön ölçümü tutana kadar ikiye böl
    const T2den = (T1) => kok(s.to, (T2) => bulus(W(T1), -W(T2)), s.to * 1.0001, 1e5);
    const T1 = kok(s.ts, (T1) => bulus(W(T1), W(T2den(T1))), s.to * 1.01, 2 * s.to * 0.9999);
    return r(k === 1 ? T1 : T2den(T1), 1);
  }
  if (k === 3) {
    // benzetim: başlangıçtan sonraki tur bindirmeleri say
    const n = 200000, dt = s.tau / n, w1 = W(s.T1), w2 = W(s.T2); let a = 0, say = 0;
    for (let i = 0; i < n; i++) { const yeni = a + (w1 - w2) * dt; if (Math.floor(yeni / TAM) > Math.floor(a / TAM)) say++; a = yeni; }
    return say;
  }
  if (k === 4) return r(bulus(W(s.T1), W(s.T2), TAM / s.q), 1);
  // saat: yelkovan ve akrebin açıları (derece/dk); akrep başlangıçta 30·h derece önde
  return r(bulus(360 / 60, 360 / 720, 30 * s.h), 1);
};
S["fiz12-cembersel-karsilasma-acik"] = { parts: { 0: (s) => r(bulus(W(s.T1), W(s.T2)), 1), 1: (s) => r(bulus(W(s.T1), -W(s.T2)), 1) } };
// Kase: topun konumu θ için kuvvetler toplanır (N merkeze doğru, mg aşağı); yatay bileşke = m·ω²·r. sin/cos yuvarlak değerler.
const KS = { 37: 0.6, 53: 0.8 }, KC = { 37: 0.8, 53: 0.6 }, gK = 10;
const kase = (R, th) => { const N1 = gK / KC[th]; /* birim kütle için tepki */ const yatay = N1 * KS[th], r0 = R * KS[th]; return { N1, w: Math.sqrt(yatay / r0), r0, yatay }; };
S["fiz12-cembersel-kase-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return r(kase(s.R, s.th).w, 1);
  if (k === 2) return r(s.m * kase(1, s.th).N1, 2);
  if (k === 3) { const q = kase(s.R, s.th); return r(q.w * q.r0, 2); }
  if (k === 4) return r(2 * 3 / kase(s.R, s.th).w, 2);
  return r(s.m * kase(1, s.th).yatay, 2);
};
// Kase, açı bilinmiyorsa: g·tan θ = ω²·R·sin θ denkleminin sıfırdan farklı kökü ikiye bölmeyle (0 < θ < 90°)
const kaseAci = (R, w) => { let lo = 1e-6, hi = Math.PI / 2 - 1e-9; for (let i = 0; i < 100; i++) { const m = (lo + hi) / 2, f = gK * Math.tan(m) - w * w * R * Math.sin(m); if (f < 0) lo = m; else hi = m; } return (lo + hi) / 2; };
S["fiz12-cembersel-kase-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const t = kaseAci(s.R, s.w); return Math.round(100 * s.R * (1 - Math.cos(t))); }
  if (k === 2) { let lo = 0, hi = 100; for (let i = 0; i < 100; i++) { const w = (lo + hi) / 2, t = kaseAci(s.R, w), N = s.m * gK / Math.cos(t); if (N < s.N) lo = w; else hi = w; } return r((lo + hi) / 2, 1); }
  if (k === 3) { let lo = 1e-3, hi = 100; for (let i = 0; i < 100; i++) { const R = (lo + hi) / 2, q = kase(R, s.th); if (q.w * q.r0 < s.v) lo = R; else hi = R; } return r((lo + hi) / 2, 3); }
  if (k === 4) { let lo = 1e-3, hi = 100; for (let i = 0; i < 100; i++) { const R = (lo + hi) / 2; if (kase(R, s.th).w > s.w) lo = R; else hi = R; } return r((lo + hi) / 2, 3); }
  return [37, 53].find((a) => Math.abs(s.m * kase(1, a).yatay - s.F) < 0.006);
};
S["fiz12-cembersel-kase-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const w = 2 * 3 / s.T, t = kaseAci(s.R, w); return Math.round(100 * s.R * (1 - Math.cos(t))); }
  if (k === 2) { let lo = 0, hi = 1000; for (let i = 0; i < 100; i++) { const w = (lo + hi) / 2, t = kaseAci(s.R, w); if (t < 1e-3) lo = w; else hi = w; } return r((lo + hi) / 2, 2); }
  if (k === 3) { const t = kaseAci(s.R, s.w); return r(s.m * gK / Math.cos(t), 1); }
  if (k === 4) { const t = kaseAci(s.R, s.w); return r(s.w * s.R * Math.sin(t), 2); }
  const w1 = kase(s.R, s.th).w, t2 = kaseAci(s.R, 2 * w1); return Math.round(100 * s.R * (1 - Math.cos(t2)));
};
S["fiz12-cembersel-kase-acik"] = { parts: { 0: (s) => { const t = kaseAci(s.R, s.w); return Math.round(100 * s.R * (1 - Math.cos(t))); }, 1: (s) => { const t = kaseAci(s.R, s.w); return r(s.m * gK / Math.cos(t), 1); } } };
// iki/üç cisim tek ipte: ivme, konumun sayısal ikinci türevinden (x = r·cos ωt, y = r·sin ωt); gerilmeler dıştan içe Newton 2. yasasıyla
const ivme = (r, w) => { const h = 1e-4, P = (t) => [r * Math.cos(w * t), r * Math.sin(w * t)], a = P(-h), b = P(0), c = P(h); return Math.hypot(a[0] - 2 * b[0] + c[0], a[1] - 2 * b[1] + c[1]) / (h * h); };
const gerilmeler = (ms, rs, w) => { const T = new Array(ms.length).fill(0); let dis = 0; for (let i = ms.length - 1; i >= 0; i--) { dis += ms[i] * ivme(rs[i], w); T[i] = dis; } return T; };
const yuz = (x) => Math.round(x * 100) / 100, on = (x) => Math.round(x * 10) / 10;
const wBul = (hedef, g) => { let lo = 0, hi = 100; for (let i = 0; i < 100; i++) { const m = (lo + hi) / 2; if (g(m) < hedef) lo = m; else hi = m; } return (lo + hi) / 2; };
S["fiz12-cembersel-iki-kutle-kolay"] = (s) => {
  const k = s.kurgu, ms = [s.m1, s.m2], rs = [s.r1, s.r1 + s.d];
  if (k === 1) return yuz(gerilmeler(ms, rs, s.w)[1]);
  if (k === 2) return yuz(gerilmeler(ms, rs, s.w)[0]);
  if (k === 3) return yuz(gerilmeler(ms, rs, s.v2 / rs[1])[0]);
  if (k === 4) return yuz(gerilmeler(ms, rs, 2 * 3 / s.T)[0]);
  const T = gerilmeler(ms, rs, 1); return yuz(T[0] / T[1]);
};
S["fiz12-cembersel-iki-kutle-orta"] = (s) => {
  const k = s.kurgu, rs = [s.r1, s.r1 + (s.d || 0)];
  if (k === 1) return on(wBul(s.T1, (w) => gerilmeler([s.m1, s.m2], rs, w)[0]));
  if (k === 2) { let lo = 0, hi = 100; for (let i = 0; i < 100; i++) { const m = (lo + hi) / 2, T = gerilmeler([m, s.m2], rs, 1); if (T[0] / T[1] < s.o) lo = m; else hi = m; } return yuz((lo + hi) / 2); }
  if (k === 3) return on(wBul(s.Tm, (w) => Math.max(...gerilmeler([s.m1, s.m2], rs, w))));
  if (k === 4) return yuz((s.T1 - s.T2) / ivme(s.r1, s.w));
  let lo = 0, hi = s.r2; for (let i = 0; i < 100; i++) { const m = (lo + hi) / 2, T = gerilmeler([s.m1, s.m2], [m, s.r2], 1); if (T[0] / T[1] < s.o) lo = m; else hi = m; } return yuz((lo + hi) / 2);
};
S["fiz12-cembersel-iki-kutle-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return yuz(gerilmeler([s.m, s.m, s.m], [s.r, 2 * s.r, 3 * s.r], s.w)[0]);
  if (k === 2) { const w = wBul(s.T1, (x) => gerilmeler([1, 1, 1], [1, 2, 3], x)[0]); return yuz(gerilmeler([1, 1, 1], [1, 2, 3], w)[1]); }
  const ms = [s.m1, s.m2], rs = [s.r1, s.r1 + s.d];
  if (k === 3) return on(wBul(0.5, (w) => { const T = gerilmeler(ms, rs, w); return T[0] > s.Ta || T[1] > s.Tb ? 1 : 0; }));
  if (k === 4) { const w = wBul(s.T1, (x) => gerilmeler(ms, rs, x)[0]); return yuz(0.5 * (ms[0] * (w * rs[0]) ** 2 + ms[1] * (w * rs[1]) ** 2)); }
  const once = gerilmeler(ms, rs, 1)[0], sonra = gerilmeler([s.m1], [s.r1], 1)[0]; return on(100 * (once - sonra) / once);
};
S["fiz12-cembersel-iki-kutle-acik"] = { parts: { 0: (s) => yuz(gerilmeler([s.m1, s.m2], [s.r1, s.r1 + s.d], s.w)[1]), 1: (s) => yuz(gerilmeler([s.m1, s.m2], [s.r1, s.r1 + s.d], s.w)[0]) } };
// teğetsel ivme: konum benzetimi; θ(t) yolu boyunca küçük adımlarla hız ve ivme; hız v(t) = a_t·t (durgun başlangıç)
const ivmeler = (v, r, at) => { const am = v * v / r; return [at, am, Math.hypot(at, am)]; };
const tBul = (g, lo, hi) => { const a = g(lo) > 0; for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if ((g(m) > 0) === a) lo = m; else hi = m; } return (lo + hi) / 2; };
const turSonra = (at, r, s) => { let v = 0, x = 0; const dt = 1e-3; while (x < s) { x += v * dt + 0.5 * at * dt * dt; v += at * dt; } return v; };
const ACI = { 37: 0.75, 53: 4 / 3, 45: 1 };
const aciDan = (tn) => [37, 53, 45].find((a) => Math.abs(ACI[a] - tn) < 0.005);
S["fiz12-cembersel-tegetsel-ivme-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return yuz(ivmeler(s.v, s.r, s.at)[2]);
  if (k === 2) return yuz(ivmeler(s.at * s.t, s.r, s.at)[1]);
  if (k === 3) return aciDan(Math.round(1e6 * ivmeler(Math.sqrt(s.am * s.r), s.r, s.at)[1] / s.at) / 1e6);
  if (k === 4) return on(tBul((t) => ivmeler(s.at * t, s.r, s.at)[1] - s.at, 0, 1000));
  return Math.round(tBul((x) => turSonra(s.at, s.r, x) ** 2 / s.r - s.at, 0.1, 10 * s.r));
};
S["fiz12-cembersel-tegetsel-ivme-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return on(tBul((v) => ivmeler(v, s.r, s.at)[2] - s.a, 0, 1000));
  if (k === 2) { const tn = [0.75, 4 / 3, 1][s.i - 1]; return yuz(tBul((at) => ivmeler(s.v, s.r, at)[1] / at - tn, 0.001, 1000)); }
  if (k === 3) return Math.round(tBul((r) => ivmeler(s.at * s.t, r, s.at)[1] - s.am, 0.1, 1e5));
  if (k === 4) return yuz(tBul((at) => ivmeler(at * s.t, s.r, at)[1] - at, 0.001, 1000));
  return yuz(s.at / s.r);
};
S["fiz12-cembersel-tegetsel-ivme-zor"] = (s) => {
  const k = s.kurgu, lim = s.mu * 10;
  if (k === 1) return yuz(tBul((at) => ivmeler(s.v, s.r, at)[2] - lim, 0, lim));
  if (k === 2) return on(tBul((v) => ivmeler(v, s.r, s.at)[2] - lim, 0, 1000));
  if (k === 3) { const r = 50, v = turSonra(s.at, r, 2 * 3 * r); return yuz(ivmeler(v, r, s.at)[2]); }
  if (k === 4) return on(tBul((t) => ivmeler(s.at * t, s.r, s.at)[2] - lim, 0, 1000));
  { const at = 1, v = turSonra(at, s.r, s.s); return aciDan(ivmeler(v, s.r, at)[1] / at); }
};
S["fiz12-cembersel-tegetsel-ivme-acik"] = { parts: { 0: (s) => yuz(ivmeler(s.v, s.r, s.at)[1]), 1: (s) => yuz(ivmeler(s.v, s.r, s.at)[2]) } };
// c12-yapay-cekim: ivmeler a = ω²r tanımından; ters sorular ikiye bölmeyle; düşen top eylemsiz çerçevede düz çizgi benzetimi.
const P314 = 3.14, gY = 10;
const ikiye = (h, lo, hi) => { const a = h(lo) > 0; for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if ((h(m) > 0) === a) lo = m; else hi = m; } return (lo + hi) / 2; };
S["fiz12-cembersel-yapay-cekim-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const w = 2 * P314 / s.T; return r(w * w * s.r, 2); }
  if (k === 2) return r(ikiye((n) => Math.pow(2 * P314 * n / 60, 2) * s.r - gY, 0, 100), 2);
  if (k === 3) return r(s.w * s.w * s.r, 1);
  if (k === 4) return r(ikiye((v) => v * v / s.r - gY, 0, 1000), 1);
  return r(s.m * s.w * s.w * s.r, 0);
};
S["fiz12-cembersel-yapay-cekim-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return r(ikiye((R) => Math.pow(2 * P314 * s.n / 60, 2) * R - gY, 0, 1e5), 0);
  if (k === 2) { const w2 = gY / s.r; return r(100 * (w2 * s.r - w2 * (s.r - s.h)) / (w2 * s.r), 1); }
  if (k === 3) { const w2 = gY / s.r1; return r(w2 * s.k * s.r1, 2); }
  if (k === 4) return r(ikiye((T) => 4 * P314 * P314 * s.r / (T * T) - gY, 0.1, 1e4), 1);
  { const v = Math.sqrt(gY * s.r); return r((v + s.u) * (v + s.u) / s.r, 2); }
};
S["fiz12-cembersel-yapay-cekim-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const v = Math.sqrt(gY * s.r); return r(ikiye((u) => (v - u) * (v - u) / s.r - 5, 0, v), 1); }
  if (k === 2) { const w = Math.sqrt(gY / s.r), x0 = s.r - s.h, vy = w * x0; return r(ikiye((t) => Math.hypot(x0, vy * t) - s.r, 0, 100), 2); }
  if (k === 3) { const w2 = gY / s.r, n = 20000, dx = s.r / n; let W = 0; for (let i = 0; i < n; i++) W += s.m * w2 * (i + 0.5) * dx * dx; return r(W / 1000, 1); }
  if (k === 4) { const R = s.h / (s.p / 100); return r(ikiye((T) => 4 * P314 * P314 * R / (T * T) - gY, 0.1, 1e4), 1); }
  { const L = 100, r1 = L * s.m2 / (s.m1 + s.m2), r2 = L - r1, w2 = gY / r1; return r(w2 * r2, 2); }
};
S["fiz12-cembersel-yapay-cekim-acik"] = { parts: { 0: (s) => { const w = 2 * P314 / s.T; return r(w * w * s.r, 2); }, 1: (s) => r(2 * P314 / s.T * s.r, 1) } };

// c12-acisal-momentum: ip deliğe yavaşça çekilirken disk sayısal olarak izlenir (merkezcil kuvvet, yarıçap adım adım küçülür);
// yörünge soruları açısal momentum + enerji denkleminin ikiye bölmeyle çözümü.
const cekIp = (v1, r1, r2) => { // yarıçap r1 → r2 küçük adımlarla; her adımda teğetsel hız, merkezcil kuvvetin dik olmasından korunan L ile değil,
  // dönen çerçevede Coriolis benzeri ivmeyle güncellenir: dv/dr = −v/r (radyal yavaş çekme limiti)
  let v = v1, r = r1; const n = 20000, dr = (r2 - r1) / n;
  for (let i = 0; i < n; i++) { const rm = r + dr / 2, vm = v - (v / r) * dr / 2; v -= (vm / rm) * dr; r += dr; }
  return v;
};
S["fiz12-cembersel-acisal-momentum-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return r(s.m * s.v * s.r, 2);
  if (k === 2) return r(cekIp(s.v1, s.r1, s.k * s.r1), 2);
  if (k === 3) return r(cekIp(s.vp, s.rp, s.ra), 2);
  if (k === 4) return r(s.m * (s.w * s.r) * s.r, 2);
  { const v2 = cekIp(1, 1, s.k); return r((v2 / s.k) / 1, 2); }
};
S["fiz12-cembersel-acisal-momentum-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const v2 = cekIp(1, 1, s.k); return r(v2 * v2, 2); }
  if (k === 2) { const v2 = cekIp(s.v1, 1, s.k); return r(0.5 * s.m * (v2 * v2 - s.v1 * s.v1), 2); }
  if (k === 3) { const v2 = cekIp(s.v1, s.r1, s.k * s.r1); return r(s.m * v2 * v2 / (s.k * s.r1), 1); }
  if (k === 4) return r(ikiye((ra) => cekIp(s.vp, s.rp, ra) - s.va, s.rp, 1000), 2);
  return r(ikiye((r2) => cekIp(s.v1, s.r1, r2) - s.v2, 0.01, s.r1), 1);
};
S["fiz12-cembersel-acisal-momentum-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return r(100 * ikiye((R) => { const v = cekIp(s.v1, s.r1, R); return s.m * v * v / R - s.Tm; }, 0.001, s.r1), 1);
  if (k === 2) return r(cekIp(s.vp, 6400 + s.hp, 6400 + s.ha), 2);
  if (k === 3) { const GM = 4e14, rp = s.rp * 1e6, ra = s.ra * 1e6; return r(ikiye((vp) => { const va = vp * rp / ra; return (0.5 * vp * vp - GM / rp) - (0.5 * va * va - GM / ra); }, Math.sqrt(GM / rp), Math.sqrt(2 * GM / rp)) / 1000, 2); }
  if (k === 4) { const v2 = cekIp(1, s.r1, s.r2); return r(s.n1 * (v2 / s.r2) / (1 / s.r1), 2); }
  { const vp = cekIp(1, s.ra, s.rp); return r(vp * vp, 1); }
};
S["fiz12-cembersel-acisal-momentum-acik"] = { parts: { 0: (s) => r(cekIp(s.v1, 1, s.k), 2), 1: (s) => { const v2 = cekIp(s.v1, 1, s.k); return r(0.5 * s.m * (v2 * v2 - s.v1 * s.v1), 2); } } };

// c12-surtunmeli-viraj: araç için yatay (N·sinθ + f·cosθ = m·v²/r) ve düşey (N·cosθ − f·sinθ = m·g) Newton denklemleri
// 2×2 doğrusal sistem olarak çözülür (f eğim boyunca aşağı +); sınır süratler f/N = ±μ koşulundan ikiye bölmeyle bulunur.
const virajKuv = (m, v, r, tn) => { const c = 1 / Math.sqrt(1 + tn * tn), s = tn * c, a = m * v * v / r, b = m * 10; // [s c; c -s][N f] = [a b]
  const det = -s * s - c * c; return { N: (a * -s - c * b) / det, f: (s * b - a * c) / det }; };
const vSinir = (r, tn, mu, ust) => { const h = (v) => { const k = virajKuv(1, v, r, tn); return k.f / k.N - (ust ? mu : -mu); }; let lo = 0, hi = 500; for (let i = 0; i < 200; i++) { const md = (lo + hi) / 2; if (h(md) > 0) hi = md; else lo = md; } return (lo + hi) / 2; };
const muBul = (r, tn, v) => Math.abs(virajKuv(1, v, r, tn).f / virajKuv(1, v, r, tn).N);
S["fiz12-cembersel-surtunmeli-viraj-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return r(vSinir(s.r, s.t, s.mu, true), 1);
  if (k === 2) return r(vSinir(s.r, s.t, s.mu, false), 1);
  if (k === 3) return r(vSinir(s.r, 0, s.mu, true), 1);
  if (k === 4) return Math.round(3.6 * vSinir(s.r, s.t, s.mu, true));
  return r(muBul(s.r, 0, s.v), 2);
};
S["fiz12-cembersel-surtunmeli-viraj-orta"] = (s) => {
  const k = s.kurgu, bol = (g, lo, hi) => { const a = g(lo) > 0; for (let i = 0; i < 200; i++) { const md = (lo + hi) / 2; if ((g(md) > 0) === a) lo = md; else hi = md; } return (lo + hi) / 2; };
  if (k === 1) return Math.round(bol((R) => vSinir(R, s.t, s.mu, true) - s.v, 0.1, 1e4));
  if (k === 2) return r(muBul(s.r, s.t, s.v), 2);
  if (k === 3) { const R = s.v1 * s.v1 / (s.m1 * 10); return r(vSinir(R, 0, s.m2, true), 1); }
  if (k === 4) return Math.round(bol((R) => virajKuv(1, s.v, R, s.t).f, 0.1, 1e4));
  return r(muBul(s.r, s.t, s.vn), 2);
};
S["fiz12-cembersel-surtunmeli-viraj-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return r(vSinir(s.r, s.t, s.mu, true) - vSinir(s.r, s.t, s.mu, false), 1);
  if (k === 2) return Math.round(virajKuv(s.m, s.v, s.r, s.t).f);
  if (k === 3) return r(vSinir(s.r, s.t, s.mu, true) / vSinir(s.r, s.t, s.mu, false), 2);
  if (k === 4) return Math.round(3.6 * (vSinir(s.r, s.t, s.mu, true) - vSinir(s.r, s.t, s.m2, true)));
  return Math.round(virajKuv(s.m, vSinir(100, s.t, s.mu, true), 100, s.t).N);
};
S["fiz12-cembersel-surtunmeli-viraj-acik"] = { parts: { 0: (s) => r(vSinir(s.r, s.t, s.mu, true), 1), 1: (s) => r(vSinir(s.r, s.t, s.mu, false), 1) } };

// c12-donen-sivi: yüzeyde her küçük sıvı parçası için eğim dz/dr = ω²r/g (Newton: tanθ = a_merkezcil/g); yüzey yüksekliği
// bu eğimin r boyunca sayısal toplamıyla, merkezin inmesi hacim korunumunun sayısal tümleviyle bulunur.
const yuzeyZ = (w, R, g = 10) => { const N = 4000, dr = R / N; let z = 0; for (let i = 0; i < N; i++) { const r = (i + 0.5) * dr; z += w * w * r / g * dr; } return z; };
const merkezInme = (w, R) => { const N = 4000, dr = R / N; let z = 0, V = 0; for (let i = 0; i < N; i++) { const r0 = i * dr, r1 = r0 + dr, z1 = z + w * w * (r0 + dr / 2) / 10 * dr; V += (z + z1) / 2 * 2 * Math.PI * (r0 + dr / 2) * dr; z = z1; } return V / (Math.PI * R * R); }; // yüzeyin ortalama yüksekliği (merkezden), tek geçişte
const dsBol = (g, lo, hi) => { const a = g(lo) > 0; for (let i = 0; i < 100; i++) { const m = (lo + hi) / 2; if ((g(m) > 0) === a) lo = m; else hi = m; } return (lo + hi) / 2; };
S["fiz12-cembersel-donen-sivi-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1 || k === 5) return r(yuzeyZ(s.w, s.R) * 100, 1);
  if (k === 2) return r(s.w * s.w * s.r / 10, 2);
  if (k === 3) return r(yuzeyZ(2 * Math.PI * s.n / 60, s.R) * 100, 1);
  return r(merkezInme(s.w, s.R) * 100, 1);
};
S["fiz12-cembersel-donen-sivi-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return r(dsBol((w) => yuzeyZ(w, s.R) - s.h / 100, 0.01, 200), 2);
  if (k === 2) return r(dsBol((R) => yuzeyZ(s.w, R) - s.h / 100, 0.001, 5) * 100, 1);
  if (k === 3) return Math.round(dsBol((w) => yuzeyZ(w, s.R) - s.h / 100, 0.01, 200) * 60 / (2 * Math.PI));
  if (k === 4) return r(dsBol((rr) => s.w * s.w * rr / 10 - 1, 0, 10) * 100, 1);
  return r(yuzeyZ(s.w2, 0.1) / yuzeyZ(s.w1, 0.1), 2);
};
S["fiz12-cembersel-donen-sivi-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return r(dsBol((w) => merkezInme(w, s.R) - s.H0 / 100, 0.01, 200), 2);
  if (k === 2) return r(dsBol((w) => yuzeyZ(w, s.R) - merkezInme(w, s.R) - (s.Hc - s.H0) / 100, 0.01, 200), 2);
  if (k === 3) return Math.round(1000 * 10 * yuzeyZ(s.w, s.R));
  if (k === 4) return r((yuzeyZ(s.w, s.r2) - yuzeyZ(s.w, s.r1)) * 100, 1);
  { const w = 2 * Math.PI * s.n / 60, R = 1, z = yuzeyZ(w, R); return r(R * R / (4 * z), 2); }
};
S["fiz12-cembersel-donen-sivi-acik"] = { parts: { 0: (s) => r(yuzeyZ(s.w, s.R) * 100, 1), 1: (s) => r(s.w * s.w * s.R / 10, 2) } };

// --- c12-acisal-ivme: dönme adım adım ilerletilir (yamuk kuralı; sabit α'da tam), ters sorular ikiye bölmeyle ---
const aiSim = (w0, al, T, n = 2000) => { const dt = T / n; let w = w0, th = 0; for (let i = 0; i < n; i++) { const w2 = w + al * dt; th += (w + w2) / 2 * dt; w = w2; } return { w, th }; };
const aiRpm = (n) => n * 2 * Math.PI / 60, aiTur = (th) => th / (2 * Math.PI);
const aiBis = (fn, hedef, lo, hi) => { const art = fn(hi) > fn(lo); for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if ((fn(m) < hedef) === art) lo = m; else hi = m; } return (lo + hi) / 2; };
const ai = (x, k) => Math.round(x * Math.pow(10, k)) / Math.pow(10, k);
S["fiz12-cembersel-acisal-ivme-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return ai(aiBis((al) => aiSim(aiRpm(s.n), -al, s.t).w, 0, 0, 1000), 2);
  if (k === 2) return ai(aiTur(aiSim(0, s.a, s.t).th), 1);
  if (k === 3) return ai(aiSim(0, s.a, s.t).w * 60 / (2 * Math.PI), 0);
  if (k === 4) { const w0 = aiRpm(s.n); return ai(aiBis((al) => aiTur(aiSim(w0, -al, w0 / al).th), s.N, 1e-4, 1000), 2); }
  return ai(aiSim(0, s.a, s.t).w * s.r, 2);
};
S["fiz12-cembersel-acisal-ivme-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const w0 = aiRpm(s.n); return ai(aiTur(aiSim(w0, -w0 / s.t, s.t).th), 1); }
  if (k === 2) return ai(aiBis((T) => aiTur(aiSim(0, s.a, T).th), s.N, 0, 1e4), 2);
  if (k === 3) { const w1 = aiRpm(s.n1), w2 = aiRpm(s.n2); return ai(aiBis((al) => aiTur(aiSim(w1, al, (w2 - w1) / al).th), s.N, 1e-4, 1e4), 2); }
  if (k === 4) return ai(aiBis((T) => aiSim(0, s.a, T).w, aiRpm(s.n), 0, 1e4), 2);
  const al = s.a / s.r, T = aiBis((T) => aiSim(0, al, T).th * s.r, s.d, 0, 1e4); return ai(aiSim(0, al, T).w, 2);
};
S["fiz12-cembersel-acisal-ivme-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const w = aiSim(0, s.a, s.t).w, at = s.a * s.r, am = w * w * s.r; return ai(Math.hypot(at, am), 2); }
  if (k === 2) { const w = aiRpm(s.n); return ai(aiTur(aiSim(0, w / s.t1, s.t1).th + aiSim(w, 0, s.t2).th + aiSim(w, -w / s.t3, s.t3).th), 0); }
  if (k === 3) { const w0 = aiRpm(s.n), al = w0 / s.T, onceki = aiSim(w0, -al, s.T - 1).th, tum = aiSim(w0, -al, s.T).th; return ai(aiTur(tum - onceki), 3); }
  if (k === 4) { const al = 1, tanp = { 37: 0.75, 45: 1, 53: 4 / 3 }[s.ph], t = aiBis((t) => Math.pow(aiSim(0, al, t).w, 2) / al, tanp, 0, 100); return ai(aiSim(0, al, t).th * s.r, 2); }
  const alB = s.a * s.ra / s.rb; return ai(aiTur(aiSim(0, alB, s.t).th), 1);
};
S["fiz12-cembersel-acisal-ivme-acik"] = { parts: {
  0: (s) => ai(aiRpm(s.n) / s.t, 2),
  1: (s) => { const w0 = aiRpm(s.n); return ai(aiTur(aiSim(w0, -w0 / s.t, s.t).th), 1); },
  2: (s) => { const w0 = aiRpm(s.n); return ai(aiSim(w0, -w0 / s.t, s.t / 2).w * s.r, 2); },
} };

// --- c12-zincirli-salincak: verilen ω için zincirin denge açısı ikiye bölmeyle bulunur (tan θ = ω²(r₀ + L sin θ)/g); ters sorular ω üzerinden ---
const zsAci = { 37: Math.asin(0.6), 53: Math.asin(0.8) };
const zsDenge = (w, r0, L) => { let lo = 0, hi = Math.PI / 2 - 1e-9; for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (Math.tan(m) - w * w * (r0 + L * Math.sin(m)) / 10 < 0) lo = m; else hi = m; } return (lo + hi) / 2; };
const zsW = (th, r0, L) => { let lo = 0, hi = 50; for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (zsDenge(m, r0, L) < th) lo = m; else hi = m; } return (lo + hi) / 2; };
const zsr = (x, k) => Math.round(x * Math.pow(10, k)) / Math.pow(10, k);
S["fiz12-cembersel-zincirli-salincak-kolay"] = (s) => {
  const k = s.kurgu, th = zsAci[s.th];
  if (k === 1) return zsr(s.r0 + s.L * Math.sin(th), 1);
  if (k === 2) return zsr(Math.hypot(s.m * 10, s.m * 10 * Math.tan(th)), 0);
  if (k === 3) { const w = zsW(th, s.r0, s.L); return zsr(w * (s.r0 + s.L * Math.sin(th)), 2); }
  if (k === 4) return zsr(zsW(th, s.r0, s.L), 2);
  return zsr(2 * Math.PI / zsW(th, s.r0, s.L), 2);
};
S["fiz12-cembersel-zincirli-salincak-orta"] = (s) => {
  const k = s.kurgu, th = zsAci[s.th];
  if (k === 1) { const w = s.v / s.R; return zsr(Math.tan(zsDenge(w, s.R, 0)), 2); }
  if (k === 2) return zsr(s.m * Math.pow(zsW(th, 3, 4), 2) * (3 + 4 * Math.sin(th)), 0);
  if (k === 3) return zsr(zsW(th, s.r0, s.L) * 60 / (2 * Math.PI), 1);
  if (k === 4) return zsr(s.L - s.L * Math.cos(th), 2);
  const w = zsW(th, s.r0, s.L), R = s.r0 + s.L * Math.sin(th); return zsr(0.5 * s.m * w * w * R * R, 0);
};
S["fiz12-cembersel-zincirli-salincak-zor"] = (s) => {
  const k = s.kurgu, th = zsAci[s.th];
  if (k === 1) { const w = zsW(th, s.r0, s.L), R = s.r0 + s.L * Math.sin(th); return zsr(0.5 * s.m * w * w * R * R + s.m * 10 * s.L * (1 - Math.cos(th)), 0); }
  if (k === 2) { const w = 2 * Math.PI / s.T; let lo = 0, hi = 100; for (let i = 0; i < 200; i++) { const r0 = (lo + hi) / 2; if (zsDenge(w, r0, s.L) < th) lo = r0; else hi = r0; } return zsr((lo + hi) / 2, 2); }
  if (k === 3) { const thm = Math.acos(s.m * 10 / s.Tm); return zsr(zsW(thm, s.r0, s.L), 2); }
  if (k === 4) { let lo = 0, hi = 100; for (let i = 0; i < 200; i++) { const L = (lo + hi) / 2; if (zsDenge(s.w, s.r0, L) < th) lo = L; else hi = L; } return zsr((lo + hi) / 2, 2); }
  return zsr(zsW(zsAci[37], s.r0, s.L) / zsW(zsAci[53], s.r0, s.L), 2);
};
S["fiz12-cembersel-zincirli-salincak-acik"] = { parts: {
  0: (s) => zsr(s.r0 + s.L * Math.sin(zsAci[s.th]), 1),
  1: (s) => { const th = zsAci[s.th], w = zsW(th, s.r0, s.L); return zsr(w * (s.r0 + s.L * Math.sin(th)), 2); },
  2: (s) => zsr(s.m * 10 / Math.cos(zsAci[s.th]), 0),
} };

// --- c12-egilme: kuvvetler bileşen bileşen kurulur (N = mg, f = m·a_merkezcil) ve yerin tepkisinin doğrultusu
//     ağırlık merkezinden geçme koşulundan açı bulunur; ters sorular ikiye bölmeyle. ---
const elG = 10, elTn = { 37: 0.75, 45: 1, 53: 4 / 3 }, elCs = { 37: 0.8, 45: 0.71, 53: 0.6 };
const elTan = (v, r) => { const N = elG, f = v * v / r; return f / N; }; // birim kütle için
const elBis = (fn, hedef, a, b) => { let fa = fn(a) - hedef; for (let i = 0; i < 200; i++) { const m = (a + b) / 2, fm = fn(m) - hedef; if ((fa < 0) === (fm < 0)) { a = m; fa = fm; } else b = m; } return (a + b) / 2; };
const elr = (x, k) => Math.round(x * Math.pow(10, k)) / Math.pow(10, k);
S["fiz12-cembersel-egilme-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1 || k === 4) return elr(elTan(s.v, s.r), 2);
  if (k === 2) return elr(elBis((v) => elTan(v, s.r), elTn[s.th], 0, 1000), 1);
  if (k === 3) return elr(elBis((r) => elTan(s.v, r), elTn[s.th], 1e5, 0.01), 1);
  return elr(s.m * s.v * s.v / s.r, 0);
};
S["fiz12-cembersel-egilme-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return elr(elBis((v) => elTan(v, s.r), s.mu, 0, 1000), 1);
  if (k === 2) { const N = s.m * elG, f = N * elTn[s.th]; return elr(Math.hypot(N, f), 0); }
  if (k === 3) { const v = elBis((x) => elTan(x, 10), elTn[s.th], 0, 1000); return elr(elTan(s.k * v, s.n * 10), 2); }
  if (k === 4) return elr(s.m * elG * elTn[s.th], 0);
  { const v = elBis((x) => elTan(x, s.r), elTn[s.th], 0, 1000); return elr(2 * Math.PI * s.r / v, 1); }
};
S["fiz12-cembersel-egilme-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return elr(elBis((r) => elTan(s.v, r), s.mu, 1e5, 0.01), 1);
  if (k === 2) return elr(Math.hypot(s.v * s.v / s.r, s.a) / elG, 2);
  if (k === 3) return elr(elBis((v) => elTan(v, s.r), s.mu, 0, 1000) - s.v, 1);
  if (k === 4) return elr(elBis((v) => elTan(v, s.r), elTn[s.th], 0, 1000) * 3.6, 0);
  { const w = Math.sqrt(elG * 0.75 / s.rA); return elr(elTan(w * s.rB, s.rB), 2); }
};
S["fiz12-cembersel-egilme-acik"] = { parts: {
  0: (s) => elr(elTan(s.v, s.r), 2),
  1: (s) => elr(s.m * s.v * s.v / s.r, 0),
  2: (s) => elr(Math.hypot(s.m * elG, s.m * s.v * s.v / s.r), 0),
} };

// c12-yarim-kure: cismin yüzey üzerindeki hareketi açısal denklemle sayısal benzetilir: θ̈ = (g/R)·sin θ (yüzeyde kalırken),
// her adımda N = mg·cos θ − mRθ̇² denetlenir; N sıfıra indiği an ayrılma anıdır. Uçuş ayrıca adım adım hesaplanır.
const yrR = (x, k) => Math.round(x * Math.pow(10, k)) / Math.pow(10, k);
const yrKay = (R, v0 = 0, th0 = 0, g = 10, Nhedef = 0) => { // Nhedef: N/mg eşiği
  let th = th0, w = v0 / R; const h = 2e-5 * Math.sqrt(R);
  for (let i = 0; i < 5e6; i++) {
    const N = g * Math.cos(th) - R * w * w; if (N <= Nhedef * g) return { th, v: R * w };
    const a1 = (g / R) * Math.sin(th); w += a1 * h; th += w * h;
  }
  return { th: NaN, v: NaN };
};
const yrUcus = (R, th, v, g = 10) => { // merkez orijinde, zemin y = 0
  let x = R * Math.sin(th), y = R * Math.cos(th), vx = v * Math.cos(th), vy = -v * Math.sin(th); const h = 1e-5;
  while (y > 0) { vy -= g * h; x += vx * h; y += vy * h; }
  return { x, v: Math.hypot(vx, vy) };
};
const yrDer = (th) => (th * 180) / Math.PI;
S["fiz12-cembersel-yarim-kure-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const a = yrKay(s.R, 1e-6); return yrR(s.R * Math.cos(a.th), 2); }
  if (k === 2) return yrR(yrKay(s.R, 1e-6).v, 2);
  if (k === 3) { const th = Math.acos(0.8), v2 = 2 * 10 * s.R * (1 - 0.8); return yrR(s.m * 10 * 0.8 - (s.m * v2) / s.R, 1); }
  if (k === 4) { let lo = 0, hi = 100; for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2; if (10 * Math.cos(0) - (m * m) / s.R > 0) lo = m; else hi = m; } return yrR(hi, 1); } // tepede N = mg − mv₀²/R ≤ 0
  return yrR(s.R - s.R * Math.cos(yrKay(s.R, 1e-6).th), 2);
};
S["fiz12-cembersel-yarim-kure-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return yrR(yrDer(yrKay(s.R, s.v0).th), 1);
  if (k === 2) { const c = s.h / s.R, v2 = 10 * s.R * c; return yrR(Math.sqrt(v2 - 2 * 10 * s.R * (1 - c)), 2); } // ayrılmada N = 0 ve enerji korunumu
  if (k === 3) { const c = Math.cos(yrKay(1, 1e-6).th); return yrR(s.h / c, 2); }
  if (k === 4) { const a = yrKay(s.R, 1e-6); return yrR(a.v * Math.cos(a.th), 2); }
  { const a = yrKay(s.R, 1e-6); return yrR(0.5 * s.m * a.v * a.v, 2); }
};
S["fiz12-cembersel-yarim-kure-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const a = yrKay(s.R, 1e-6); return yrR(yrUcus(s.R, a.th, a.v).x, 2); }
  if (k === 2) return yrR(yrKay(s.R, s.v0).v, 2);
  if (k === 3) { const th0 = Math.acos(s.c0), a = yrKay(s.R, 0, th0); return yrR(s.R * (s.c0 - Math.cos(a.th)), 2); }
  if (k === 4) return yrR(yrDer(yrKay(s.R, 1e-6, 0, 10, s.p).th), 1);
  { const a = yrKay(s.R, Math.max(s.v0, 1e-6)); return yrR(yrUcus(s.R, a.th, a.v).v, 2); }
};
S["fiz12-cembersel-yarim-kure-acik"] = { parts: {
  0: (s) => yrR(yrDer(yrKay(s.R, 1e-6).th), 1),
  1: (s) => yrR(s.R * Math.cos(yrKay(s.R, 1e-6).th), 2),
  2: (s) => yrR(yrKay(s.R, 1e-6).v, 2),
} };

// c12-iki-ipli-donme: topun konumu çubuk geometrisinden; ip birim vektörleri toptan bağlantı noktalarına. Newton'un
// 2. yasası a = −ω²r (merkeze doğru) ile 2×2 sistem (coz) çözülür; ters sorular ikiye bölme ile.
const iprCz = (u1, u2, Fx, Fy) => { const d = u1[0] * u2[1] - u1[1] * u2[0]; return [(-Fx * u2[1] + Fy * u2[0]) / d, (-u1[0] * Fy + u1[1] * Fx) / d]; };
const iprR = (x, k) => Math.round(x * Math.pow(10, k)) / Math.pow(10, k);
const iprCoz = (m, w, L, s, yatayAlt = false, sn0 = 0.6) => {
  const sn = yatayAlt ? sn0 : s / (2 * L), cs = Math.sqrt(1 - sn * sn), r = L * cs;
  const u1 = [-cs, sn], u2 = yatayAlt ? [-1, 0] : [-cs, -sn];
  const [T1, T2] = iprCz(u1, u2, m * w * w * (yatayAlt ? L * cs : r), -m * 10); return { T1, T2, r };
};
const iprBul = (fn, hedef, lo, hi) => { for (let i = 0; i < 100; i++) { const m = (lo + hi) / 2; if (fn(m) < hedef) lo = m; else hi = m; } return (lo + hi) / 2; };
S["fiz12-cembersel-iki-ipli-donme-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return iprR(iprCoz(s.m, s.w, s.L, s.s).T1, 1);
  if (k === 2) return iprR(iprCoz(s.m, s.w, s.L, s.s).T2, 1);
  if (k === 3) return iprR(iprCoz(1, 1, s.L, s.s).r, 2);
  if (k === 4) return iprR(s.w * iprCoz(1, s.w, s.L, s.s).r, 2);
  return iprR(iprBul((w) => iprCoz(1, w, s.L, s.s).T2, 0, 0, 100), 2);
};
S["fiz12-cembersel-iki-ipli-donme-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return iprR(iprBul((w) => iprCoz(s.m, w, s.L, s.s).T1, s.T1, 0, 200), 2);
  if (k === 2) { const q = iprCoz(s.m, s.w, s.L, s.s); return iprR(q.T1 - q.T2, 1); }
  if (k === 3) { const q = iprCoz(s.m, s.w, s.L, s.s); return iprR(q.T1 / q.T2, 2); }
  if (k === 4) return iprR(iprCoz(s.m, 6 / s.T, s.L, s.s).T2, 1);
  return iprR(iprBul((w) => iprCoz(s.m, w, s.L, s.s).T1, s.Tm, 0, 200), 2);
};
S["fiz12-cembersel-iki-ipli-donme-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return iprR(iprCoz(s.m, s.w, s.L, s.s).T1, 1);
  if (k === 2) { const al = iprBul((a) => -(s.w * s.w * s.L * Math.cos(a) - 10), 0, 0, Math.PI / 2); return iprR(s.L * Math.sin(al), 2); }
  if (k === 3) return iprR(iprBul((w) => { const q = iprCoz(1, w, s.L, s.s); return q.T2 / q.T1; }, 0.5, Math.sqrt(10 / (s.L * s.sn)) * 1.0001, 100), 2);
  if (k === 4) { const sn = s.s / (2 * s.L), m = ((s.T1 - s.T2) * sn) / 10; return iprR(iprBul((w) => { const q = iprCoz(m, w, s.L, s.s); return q.T1 + q.T2; }, s.T1 + s.T2, 0, 200), 2); }
  return iprR(iprCoz(s.m, s.w, s.L, 0, true, 0.6).T2, 1);
};
S["fiz12-cembersel-iki-ipli-donme-acik"] = { parts: {
  0: (s) => iprR(iprCoz(1, 1, 1, 1.2).r, 2),
  1: (s) => iprR(iprCoz(s.m, s.w, 1, 1.2).T1, 1),
  2: (s) => iprR(iprCoz(s.m, s.w, 1, 1.2).T2, 1),
} };

// c12-yuvarlanma: eğik düzlemde öteleme ve dönme ayrı ayrı adım adım ilerletilir; her adımda kaymama koşulunu (v = ωr)
// sağlayan sürtünme kuvveti o adım için çözülür. Enerji payları ve süreler benzetimden okunur; v = √(2gh/(1 + k)) kullanılmaz.
const yvR = (x, k) => Math.round(x * Math.pow(10, k)) / Math.pow(10, k);
const yvKos = (k, thDeg, Lyol) => { // m = 1, r = 1, I = k; yol boyunca kaydırmadan yuvarlanma
  const g = 10, sn = Math.sin((thDeg * Math.PI) / 180), I = k, dt = 2e-5; let x = 0, v = 0, w = 0, t = 0;
  for (let i = 0; i < 5e7; i++) {
    const fr = (v + g * sn * dt - w) / (dt + dt / I); // v' = ω' koşulu
    const nv = v + (g * sn - fr) * dt, nw = w + (fr / I) * dt, nx = x + 0.5 * (v + nv) * dt;
    if (nx >= Lyol) { const p = (Lyol - x) / (nx - x); return { v: v + p * (nv - v), w: w + p * (nw - w), t: t + p * dt }; }
    x = nx; v = nv; w = nw; t += dt;
  }
  return { v: NaN, w: NaN, t: NaN };
};
const yvIn = (k, h) => yvKos(k, 30, h / Math.sin(Math.PI / 6)); // yükseklik h, 30° rampa (sonuç açıdan bağımsız)
S["fiz12-cembersel-yuvarlanma-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return yvR(yvIn(0.5, s.h).v, 2);
  if (k === 2) return yvR(yvIn(1, s.h).v, 2);
  if (k === 3) return yvR(yvIn(0.4, s.h).v, 2);
  if (k === 4) { const r = yvIn(s.k, 1); const Er = 0.5 * s.k * r.w * r.w, Et = 0.5 * r.v * r.v; return yvR((100 * Er) / (Er + Et), 1); }
  { const r = yvIn(0.5, s.h); return yvR(0.5 * 0.5 * s.m * r.w * r.w, 1); } // I = ½m·1², ω = v/1
};
S["fiz12-cembersel-yuvarlanma-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { let lo = 0.01, hi = 10; for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; if (yvIn(0.4, m).v < s.v) lo = m; else hi = m; } return yvR((lo + hi) / 2, 2); }
  if (k === 2) { let lo = 0.01, hi = 3; for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; if (yvIn(m, s.h).v > s.v) lo = m; else hi = m; } return yvR((lo + hi) / 2, 2); }
  if (k === 3) return yvR(yvIn(s.ka, 1).v / yvIn(s.kb, 1).v, 3);
  if (k === 4) return yvR(yvIn(0.5, s.h).v / (s.r / 100), 1);
  return yvR(yvKos(0.4, s.th, s.Lr).t, 2);
};
S["fiz12-cembersel-yuvarlanma-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return yvR(yvKos(1, s.th, s.Lr).t - yvKos(0.5, s.th, s.Lr).t, 2);
  if (k === 2) { // döngü tepesindeki hız, rampadan (h − 2R) inişe denk; v² ≥ gR koşulu
    let lo = 2 * s.R, hi = 10 * s.R; for (let i = 0; i < 30; i++) { const m = (lo + hi) / 2, v = yvIn(s.k, m - 2 * s.R).v; if (v * v < 10 * s.R) lo = m; else hi = m; } return yvR((lo + hi) / 2, 2);
  }
  if (k === 3) { const v = yvIn(0.4, s.h).v; let y = s.Hm, x = 0, vy = 0; const dt = 1e-5; while (y > 0) { vy += 10 * dt; y -= vy * dt; x += v * dt; } return yvR(x, 2); }
  if (k === 4) { let lo = 0.01, hi = 3; for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2, t = yvKos(m, s.th, 1).t, a = 2 / (t * t); if (a > s.a) lo = m; else hi = m; } return yvR((lo + hi) / 2, 2); }
  return yvR(0.5 * s.m * s.v * s.v + 0.5 * s.k * s.m * (s.v / 1) * (s.v / 1), 1);
};
S["fiz12-cembersel-yuvarlanma-acik"] = { parts: {
  0: (s) => yvR(yvIn(0.4, s.h).v, 2),
  1: (s) => { const r = yvIn(0.4, s.h); return yvR(0.5 * s.m * r.v * r.v, 1); },
  2: (s) => { const r = yvIn(0.4, s.h); return yvR(0.5 * 0.4 * s.m * r.w * r.w, 1); },
} };

// c12-yayli-donme: verilen ω'da düzgün çembersel hareketin ivmesi, konumun (r cos ωt, r sin ωt) sayısal ikinci türeviyle bulunur;
// yay kuvveti (k·uzama) ile m·a'yı eşitleyen yarıçap ikiye bölmeyle aranır. Kapalı r = kL₀/(k − mω²) kullanılmaz.
const ydR = (x, k) => Math.round(x * Math.pow(10, k)) / Math.pow(10, k);
const ydIvme = (r, w) => { const h = 1e-4 / w, p = (t) => [r * Math.cos(w * t), r * Math.sin(w * t)], a = p(-h), b = p(0), c = p(h); return Math.hypot((a[0] - 2 * b[0] + c[0]) / (h * h), (a[1] - 2 * b[1] + c[1]) / (h * h)); };
const ydYaricap = (m, k, L, w) => { // L, sonuç: m
  let lo = L, hi = L * 1000; for (let i = 0; i < 100; i++) { const r = (lo + hi) / 2; if (k * (r - L) < m * ydIvme(r, w)) lo = r; else hi = r; } return (lo + hi) / 2;
};
const ydOmega = (m, k, L, x) => { let lo = 1e-6, hi = Math.sqrt(k / m); for (let i = 0; i < 100; i++) { const w = (lo + hi) / 2; if (m * ydIvme(L + x, w) < k * x) lo = w; else hi = w; } return (lo + hi) / 2; };
S["fiz12-cembersel-yayli-donme-kolay"] = (s) => {
  const k = s.kurgu, L = s.L / 100, x = s.x / 100;
  if (k === 1) return ydR(ydOmega(s.m, s.k, L, x), 2);
  if (k === 2) return ydR(ydOmega(s.m, s.k, L, x) * (L + x), 2);
  if (k === 3) return ydR(((s.m * ydIvme(s.r / 100, s.w)) / s.k) * 100, 2);
  if (k === 4) return ydR((2 * Math.PI) / ydOmega(s.m, s.k, L, x), 2);
  return ydR((60 * ydOmega(s.m, s.k, L, x)) / (2 * Math.PI), 1);
};
S["fiz12-cembersel-yayli-donme-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return ydR((ydYaricap(s.m, s.k, s.L / 100, s.w) - s.L / 100) * 100, 2);
  if (k === 2) return ydR((s.m * ydIvme((s.L + s.x) / 100, s.w)) / (s.x / 100), 1);
  if (k === 3) { const R = 1e9; let lo = 0, hi = 1e4; for (let i = 0; i < 80; i++) { const w = (lo + hi) / 2; if (s.k * (R - 1) > s.m * ydIvme(R, w)) lo = w; else hi = w; } return ydR((lo + hi) / 2, 2); } // çok büyük yarıçapta bile denge kurulabilen en büyük ω
  if (k === 4) return ydR(ydYaricap(s.m, s.k, s.L / 100, (2 * Math.PI * s.n) / 60) * 100, 2);
  { const x = ydYaricap(s.m, s.k, s.L / 100, s.w) - s.L / 100; return ydR(0.5 * s.k * x * x, 3); }
};
S["fiz12-cembersel-yayli-donme-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const r = ydYaricap(s.m, s.k, s.L / 100, s.w), x = r - s.L / 100; return ydR(0.5 * s.m * s.w * s.w * r * r + 0.5 * s.k * x * x, 3); }
  if (k === 2) { const x1 = ydYaricap(s.m, s.k, 0.3, s.w) - 0.3, x2 = ydYaricap(s.m, s.k, 0.3, 2 * s.w) - 0.3; return ydR(x2 / x1, 2); }
  if (k === 3) return ydR((60 * ydOmega(s.m, s.k, s.L / 100, s.xm / 100)) / (2 * Math.PI), 1);
  if (k === 4) { const r = ydYaricap(s.m, s.k, s.L / 100, s.w); return ydR(s.m * r * r * s.w, 3); }
  { // L₀ ve k/m bilinmiyor: her L₀ adayı için ilk ölçümden k/m, ikinci ölçümle tutarlılık
    const g = (L) => { const km = (s.w1 * s.w1 * s.r1) / (s.r1 - L); return km * (s.r2 - L) - s.w2 * s.w2 * s.r2; };
    let lo = 0.001, hi = s.r1 - 1e-6; for (let i = 0; i < 100; i++) { const m = (lo + hi) / 2; if (g(lo) * g(m) <= 0) hi = m; else lo = m; } return ydR((lo + hi) / 2, 1);
  }
};
S["fiz12-cembersel-yayli-donme-acik"] = { parts: {
  0: (s) => ydR((ydYaricap(s.m, s.k, s.L / 100, s.w) - s.L / 100) * 100, 2),
  1: (s) => ydR(s.w * ydYaricap(s.m, s.k, s.L / 100, s.w), 2),
  2: (s) => ydR(s.k * (ydYaricap(s.m, s.k, s.L / 100, s.w) - s.L / 100), 2),
} };

// c12-tumsek: araç, yarıçapı R olan çember yayında. Newton'un 2. yasası merkeze doğru doğrultuda yazılır: tepede merkez
// aşağıda (n̂ = −ŷ), çukurda yukarıda (n̂ = +ŷ): N⃗ + mg⃗ = m·(v²/R)·n̂. Hız, rayda küçük adımlarla iş-enerji (sayısal) ile;
// ters sorular ikiye bölme ile bulunur.
const tcN = (m, v, R, tepe) => { const n = tepe ? -1 : 1, Ny = m * (v * v / R) * n + m * 10; return Ny; }; // N⃗ = m·a⃗ − m·g⃗ (y bileşeni)
const tcBol = (fn, lo, hi) => { for (let i = 0; i < 200; i++) { const md = (lo + hi) / 2; if (fn(lo) * fn(md) <= 0) hi = md; else lo = md; } return (lo + hi) / 2; };
const tcHiz = (dh) => { let v2 = 0; const n = 1000; for (let i = 0; i < n; i++) v2 += 2 * 10 * dh / n; return Math.sqrt(v2); }; // dh yükseklik kaybı boyunca W = mgΔh adım adım
S["fiz12-cembersel-tumsek-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return Math.round(tcN(s.m, s.v, s.R, true));
  if (k === 2) return Math.round(tcN(s.m, s.v, s.R, false));
  if (k === 3) return r(tcBol((v) => tcN(1, v, s.R, true), 0, 1000), 1);
  if (k === 4) return r(tcN(1, s.v, s.R, true) / 10, 2);
  return r(tcBol((v) => tcN(s.m, v, s.R, false) - s.k * s.m * 10, 0, 1000), 1);
};
S["fiz12-cembersel-tumsek-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return r(tcBol((v) => tcN(s.m, v, s.R, true) - s.N, 0, Math.sqrt(10 * s.R)), 1);
  if (k === 2) return r(tcBol((v) => tcN(1, v, s.R, false) - s.q * tcN(1, v, s.R, true), 0, Math.sqrt(10 * s.R) * 0.99999), 1);
  if (k === 3) return Math.round(tcN(s.m, tcHiz(s.H), s.R, false));
  if (k === 4) return r(tcBol((R) => tcN(1, s.v, R, true) - s.p * 10, 1e-3, 1e5), 1);
  return r(s.mu * tcN(1, s.v, s.R, true), 2);
};
S["fiz12-cembersel-tumsek-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return Math.round(tcN(s.m, tcHiz(s.H - s.h), s.R, true));
  if (k === 2) return Math.round(tcBol((R) => tcN(1, tcHiz(s.H - s.h), R, true), 1e-3, 1e4));
  if (k === 3) return Math.round(tcN(s.m, s.v, s.R1, false) - tcN(s.m, s.v, s.R2, true));
  if (k === 4) return r(tcBol((v) => tcN(1, v, s.R, true) - s.p * 10, 0, 1000), 1);
  return r(Math.hypot(s.at, s.v * s.v / s.R), 2);
};
S["fiz12-cembersel-tumsek-acik"] = { parts: {
  0: (s) => Math.round(tcN(s.m, s.v, s.R, true)),
  1: (s) => Math.round(tcN(s.m, s.v, s.R, false)),
  2: (s) => r(tcBol((v) => tcN(1, v, s.R, true), 0, 1000), 1),
} };

// c12-vites: zincir boyunca çevre hızları eşitlenir (diş adımı p ile r = N·p/(2π)), tekerlek kaymadan yuvarlanır (v = ωR).
// Açılar adım adım biriktirilerek (tur sayıları) ve sayısal türevle (hızlar) bulunur.
const bvP = 0.0127; // zincir adımı (m) — oranlarda sadeleşir
const bvRad = (N) => N * bvP / (2 * Math.PI);
const bvArka = (n, N1, N2) => { const w1 = 2 * Math.PI * n / 60, vz = w1 * bvRad(N1); return vz / bvRad(N2) * 60 / (2 * Math.PI); }; // dev/dk
const bvHiz = (n, N1, N2, R) => bvArka(n, N1, N2) * 2 * Math.PI / 60 * R;
const bvBol = (fn, lo, hi) => { for (let i = 0; i < 200; i++) { const md = (lo + hi) / 2; if (fn(lo) * fn(md) <= 0) hi = md; else lo = md; } return (lo + hi) / 2; };
S["fiz12-cembersel-vites-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return Math.round(bvArka(s.n, s.N1, s.N2));
  if (k === 2) return r(bvHiz(s.n, s.N1, s.N2, s.R), 1);
  if (k === 3) return Math.round(2 * Math.PI * s.n / 60 * s.r1);
  if (k === 4) return Math.round(bvBol((n) => bvHiz(n, 1, 1, s.R) - s.v, 0, 1e5));
  return Math.round(bvBol((n) => bvHiz(n, s.N1, s.N2, s.R) - s.v, 0, 1e5));
};
S["fiz12-cembersel-vites-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return r(bvHiz(70, 48, s.N2b, 0.35) / bvHiz(70, 48, s.N2a, 0.35), 2);
  if (k === 2) { const w = s.v / s.R, dt = 1e-5, p = (t) => [s.R * Math.cos(w * t), s.R * Math.sin(w * t)], a = p(-dt), b = p(0), c = p(dt); return Math.round(Math.hypot((a[0] - 2 * b[0] + c[0]) / (dt * dt), (a[1] - 2 * b[1] + c[1]) / (dt * dt))); }
  if (k === 3) return r(bvHiz(60, s.N1, s.N2, s.R), 2); // 60 dev/dk = 1 tur/s ⇒ 1 s'deki yol
  if (k === 4) { const zh = 2 * Math.PI * s.n / 60 * bvRad(s.N1); return r(zh / bvP, 1); } // zincir hızı / adım
  { const w = s.v / 0.3, R = 0.3, dt = 1e-6, pos = (t) => [s.v * t + R * Math.sin(w * t), R + R * Math.cos(w * t)]; const a = pos(-dt), c = pos(dt); return r(Math.hypot((c[0] - a[0]) / (2 * dt), (c[1] - a[1]) / (2 * dt)), 1); }
};
S["fiz12-cembersel-vites-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return Math.round(bvBol((n) => bvHiz(n, s.N1b, s.N2b, 0.35) - bvHiz(s.n, s.N1a, s.N2a, 0.35), 0, 1e5));
  if (k === 2) { const a = s.v / s.t, M = 100000, dt = s.t / M; let x = 0, v = 0; for (let i = 0; i < M; i++) { x += (v + a * dt / 2) * dt; v += a * dt; } return r(x / (2 * Math.PI * s.R), 1); }
  if (k === 3) { const w = 2 * Math.PI * s.n / 60; return r(w * w * s.l, 1); }
  if (k === 4) { const wp = 1, u = wp * s.l, v = bvHiz(60 / (2 * Math.PI), s.N1, s.N2, s.R); return r(u / v, 3); }
  return Math.round(s.d / (2 * Math.PI * s.R) / (bvArka(1, s.N1, s.N2)));
};
S["fiz12-cembersel-vites-acik"] = { parts: {
  0: (s) => Math.round(bvArka(s.n, s.N1, s.N2)),
  1: (s) => r(bvHiz(s.n, s.N1, s.N2, s.R), 1),
  2: (s) => r(bvHiz(60, s.N1, s.N2, s.R), 2),
} };

// c12-optik-disk: sarmal iz r(θ) = r₁ + pθ/(2π) olarak alınır; iz uzunluğu ds = √(r² + (p/2π)²)dθ sayısal toplanarak
// bulunur (Simpson). Yarı süre yarıçapı ikiye bölmeyle, devir ve hızlar ω = v/r ile hesaplanır.
const odR = (x, k) => Math.round(x * Math.pow(10, k)) / Math.pow(10, k);
const odUzun = (r1, r2, p) => { const k = p / (2 * Math.PI), T = (r2 - r1) / k, n = 20000, h = T / n; const g = (t) => Math.hypot(r1 + k * t, k); let s = g(0) + g(T); for (let i = 1; i < n; i++) s += (i % 2 ? 4 : 2) * g(i * h); return s * h / 3; }; // m
const odBol = (fn, lo, hi) => { for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (fn(lo) * fn(m) <= 0) hi = m; else lo = m; } return (lo + hi) / 2; };
const odN = (v, rcm) => v / (rcm / 100) * 60 / (2 * Math.PI);
S["fiz12-cembersel-optik-disk-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return Math.round(odN(s.v, s.r));
  if (k === 2) return odR(s.v / (s.r / 100), 1);
  if (k === 3) { const w = s.v / (s.r / 100); return odR(w * w * s.r / 100, 1); }
  if (k === 4) return odR(odN(1, s.r1) / odN(1, s.r2), 2);
  return odR(60 / odN(s.v, s.r) * 1000, 1);
};
S["fiz12-cembersel-optik-disk-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return odR(odBol((r) => odN(s.v, r) - s.n, 0.01, 100), 2);
  if (k === 2) return odR(odUzun(s.r1 / 100, s.r2 / 100, s.p * 1e-6) / 1000, 2);
  if (k === 3) return odR(s.L * 1000 / s.v / 60, 1);
  if (k === 4) return odR(s.n / 60 * 2 * Math.PI * s.r / 100, 2);
  return Math.round((s.r2 - s.r1) / 100 / (s.p * 1e-6));
};
S["fiz12-cembersel-optik-disk-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return odR((s.v / (s.r1 / 100) - s.v / (s.r2 / 100)) / (s.t * 60) * 1000, 2);
  if (k === 2) return odR(odUzun(s.r1 / 100, s.r2 / 100, s.p * 1e-6) / s.v / 60, 1);
  if (k === 3) return odR(s.n / 60 * 2 * Math.PI * s.r / 100 / (s.b * 1e-6) / 1e6, 2);
  if (k === 4) { const p = 1.6e-6, top = odUzun(s.r1 / 100, s.r2 / 100, p); return odR(odBol((r) => odUzun(s.r1 / 100, r, p) - top / 2, s.r1 / 100 + 1e-4, s.r2 / 100) * 100, 2); }
  return odR(s.v / (s.r / 100) * s.Rk / 100, 2);
};
S["fiz12-cembersel-optik-disk-acik"] = { parts: {
  0: (s) => Math.round(odN(s.v, s.r1)),
  1: (s) => Math.round(odN(s.v, s.r2)),
  2: (s) => odR(odUzun(s.r1 / 100, s.r2 / 100, s.p * 1e-6) / s.v / 60, 1),
} };

module.exports = S;
