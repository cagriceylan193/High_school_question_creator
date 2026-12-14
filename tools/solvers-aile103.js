// Bağımsız çözümler — aile103 (#158, açık uçlu 9 kalıp). Kalıp formüllerini kopyalamaz: konumları kurgunun
// metnindeki anlamından yeniden kurar, işleri/yer değiştirmeleri küçük adımlarla toplar. dogruluk.js tools/solvers-*.js'i otomatik yükler.
"use strict";
const S = {};
const G = 10;

// ---- yazili-enerji-referans-duzeyi-potansiyel: E_P(y; r) = y'den r'ye inerken yer çekiminin işi (adım adım toplanır) ----
S["yazili-enerji-referans-duzeyi-potansiyel"] = { parts: (() => {
  const konum = (s) => {
    const k = s.kurgu;
    const yA = k === 2 ? -s.d : s.hA, yB = k === 3 ? -3 : k === 4 ? -s.d : s.hB;
    return { yA, yB, r1: 0, r2: s.h2 };
  };
  // yer çekiminin y1'den y2'ye giderken yaptığı iş: 1 mm'lik adımlarla
  const isG = (m, y1, y2) => { const n = Math.round(Math.abs(y2 - y1) * 1000), dy = (y2 - y1) / (n || 1); let W = 0; for (let i = 0; i < n; i++) W += -m * G * dy; return W; };
  const ep = (s, y, r) => isG(s.m, y, r); // referansa göre potansiyel enerji = oradan referansa giderken yer çekiminin işi
  return {
    0: (s) => { const c = konum(s); return ep(s, c.yA, c.r1); },
    1: (s) => { const c = konum(s); return ep(s, c.yA, c.r2); },
    2: (s) => { const c = konum(s); return ep(s, c.yB, c.r2) - ep(s, c.yA, c.r2); },
    3: (s) => { const c = konum(s); return isG(s.m, c.yA, c.yB); },
  };
})() };

// ---- yazili-enerji-verim-iki-asamali-donusum: enerji paketleri aşama aşama izlenir; yükseklik 1 mm adımlarla bulunur ----
S["yazili-enerji-verim-iki-asamali-donusum"] = { parts: (() => {
  const akis = (s) => {
    let E = s.Ein * 1000; const kayip = [];            // J
    for (const yuzde of [s.e1, s.e2]) { const yararli = (E * yuzde) / 100; kayip.push(E - yararli); E = yararli; }
    let h = 0; while (s.m * G * (h + 0.001) <= E + 1e-6) h += 0.001; // E = m g h olana kadar yükselt
    return { E1: (s.Ein * 1000 - kayip[0]) / 1000, E2: E / 1000, kayip: (kayip[0] + kayip[1]) / 1000, h };
  };
  return { 0: (s) => akis(s).E1, 1: (s) => akis(s).E2, 2: (s) => (100 * akis(s).E2) / s.Ein, 3: (s) => akis(s).kayip, 4: (s) => akis(s).h };
})() };

// Salınım: ip boyu ve açıdan konumlar; enerji adım adım (açı ızgarasında yer çekiminin işi toplanır).
S["yazili-enerji-salinim-mekanik-kayip"] = {
  parts: {
    0: (s) => { const W = isGrav(s.H, 0); return Math.sqrt(2 * W); },
    1: (s) => { const W = isGrav(s.H, s.h1); return Math.sqrt(2 * W); },
    2: (s) => s.m * isGrav(s.H, s.H2),
    3: (s) => (100 * isGrav(s.H, s.H2)) / isGrav(s.H, 0),
  },
};
// Birim kütle başına, y1 yüksekliğinden y2 yüksekliğine inerken yer çekiminin yaptığı iş (1 mm adımlarla).
function isGrav(y1, y2) { let W = 0; const n = Math.round(Math.abs(y1 - y2) * 1000); for (let i = 0; i < n; i++) W += G * 0.001; return W; }

// Yatay yol: Newton'un 2. yasasıyla ivme, kinematikle son sürat (enerjiden bağımsız yol); işler tanımdan.
S["yazili-enerji-is-kinetik-teorem-yatay"] = {
  parts: {
    0: (s) => s.sF * s.F * s.d,
    1: (s) => -s.f * s.d,
    2: (s) => { const a = (s.sF * s.F - s.f) / s.m, v2 = s.v0 * s.v0 + 2 * a * s.d; return 0.5 * s.m * v2 - 0.5 * s.m * s.v0 * s.v0; },
    3: (s) => { const a = (s.sF * s.F - s.f) / s.m; return Math.sqrt(s.v0 * s.v0 + 2 * a * s.d); },
    4: (s) => { const a = (s.sF * s.F - s.f) / s.m, v = Math.sqrt(s.v0 * s.v0 + 2 * a * s.d), b = s.f / s.m; return (v * v) / (2 * b); },
  },
};

// Işık kapısı: kapılardaki süratler b/Δt; ivme ve uzaklık, sabit ivmeli hareketin T süre boyunca 1 ms adımlarla benzetiminden.
S["yazili-hareket-isik-kapisi-ivme"] = { parts: (() => {
  const vv = (s) => [(s.b / 100) / (s.t1 / 1000), (s.b / 100) / (s.t2 / 1000)];
  const yol = (s) => { const [u1, u2] = vv(s), a = (u2 - u1) / s.T; let x = 0, u = u1; const n = Math.round(s.T * 1000); for (let i = 0; i < n; i++) { x += (u + a * 0.0005) * 0.001; u += a * 0.001; } return x; };
  return { 0: (s) => vv(s)[0], 1: (s) => vv(s)[1], 2: (s) => (vv(s)[1] - vv(s)[0]) / s.T, 3: yol };
})() };

// a–t grafiği: 1 ms adımlarla sayısal tümlev (hız ve konum), en büyük sürat taranarak.
S["yazili-hareket-ivme-zaman-grafigi-hiz"] = { parts: (() => {
  const sim = (s) => { const T = [s.d1, s.d1 + s.d2, s.d1 + s.d2 + s.d3], A = [s.a1, s.a2, s.a3]; let v = s.v0, x = 0, vmax = v, vt1 = 0; const n = Math.round(T[2] * 1000);
    for (let i = 0; i < n; i++) { const t = (i + 0.5) / 1000, a = t < T[0] ? A[0] : t < T[1] ? A[1] : A[2]; x += (v + a * 0.0005) * 0.001; v += a * 0.001; if (v > vmax) vmax = v; if (i + 1 === Math.round(T[0] * 1000)) vt1 = v; }
    return { v, x, vmax, vt1 }; };
  return { 0: (s) => sim(s).vt1, 1: (s) => sim(s).vmax, 2: (s) => sim(s).v, 3: (s) => sim(s).x };
})() };

// Konum tablosu: tablodaki dört noktaya en küçük kareler doğrusu (eğim = v, kesişim = x₀), sonra modelden tahmin.
S["yazili-hareket-konum-tablosu-model"] = { parts: (() => {
  const fit = (s) => { const T = [0, 1, 2, 3].map((k) => s.ts + k * s.dt), Xv = T.map((t) => s.x0 + s.v * t), n = 4;
    const mt = T.reduce((a, b) => a + b) / n, mx = Xv.reduce((a, b) => a + b) / n; let sxy = 0, sxx = 0;
    for (let i = 0; i < n; i++) { sxy += (T[i] - mt) * (Xv[i] - mx); sxx += (T[i] - mt) ** 2; } const m = sxy / sxx; return { m, c: mx - m * mt }; };
  return { 0: (s) => fit(s).m, 1: (s) => fit(s).c, 2: (s) => { const { m, c } = fit(s); return c + m * s.tL; }, 3: (s) => { const { m, c } = fit(s); return (s.xL - c) / m; } };
})() };

// Hızlanma yolu: 1 ms adımlı benzetim (sürate ulaşma anı ve yolu); en küçük ivme ikiye bölme ile.
S["yazili-hareket-hizlanma-yolu-yeterlilik"] = { parts: (() => {
  const run = (v0, v, a) => { let u = v0, x = 0, t = 0; while (u < v - 1e-9) { const du = Math.min(a * 0.001, v - u), dt = du / a; x += (u + du / 2) * dt; u += du; t += dt; } return { t, x }; };
  const vv = (s) => [s.v0k / 3.6, s.vk / 3.6];
  return { 0: (s) => s.vk / 3.6, 1: (s) => run(...vv(s), s.a).t, 2: (s) => run(...vv(s), s.a).x,
    4: (s) => { let lo = 0.001, hi = 20; for (let k = 0; k < 40; k++) { const m = (lo + hi) / 2; if (run(...vv(s), m).x > s.Lp) lo = m; else hi = m; } return (lo + hi) / 2; } };
})() };

// x–t²: tablodaki noktalara (t², x) başlangıçtan geçen en küçük kareler doğrusu; eğimden ivme ve tahminler.
S["yazili-hareket-konum-t-kare-dogrusallastirma"] = { parts: (() => {
  const egim = (s) => { let sxy = 0, sxx = 0; for (let i = 1; i <= 4; i++) { const t = i * s.dt, X = (s.a * t * t * s.u) / 2 / s.u, q = t * t; sxy += q * X; sxx += q * q; } return sxy / sxx; };
  return { 0: egim, 1: (s) => 2 * egim(s), 2: (s) => 2 * egim(s) * 4 * s.dt, 3: (s) => egim(s) * s.tP * s.tP };
})() };

module.exports = S;
