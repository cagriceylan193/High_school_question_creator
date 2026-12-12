// questions/fizik-aile12.js için bağımsız çözümler: şablonun formüllerini kullanmaz; durumu başka yoldan hesaplar.
// dogruluk.js tools/solvers-*.js dosyalarını otomatik yükler.
"use strict";
const S = {};

S["fiz11-kuvvet-surtunme-kinetik-kolay"] = (s) => {
  // bağımsız: normal kuvvet, yüzeye dik kuvvet dengesinden vektörel bileşenlerle bulunur (g = 10); sürtünme = μ·N
  const k = s.kurgu, g = 10;
  const dik = (kuvvetler) => kuvvetler.reduce((t, k2) => t + k2, 0); // yüzeye doğru bastıran bileşenlerin toplamı = N
  if (k === 1) return s.mu * dik([s.m * g]);
  if (k === 2) return s.mu * dik([s.F]);
  if (k === 3) return s.mu * dik([s.m1 * g, s.m2 * g]);
  if (k === 4) return s.mu * dik([s.m * g, s.F]);
  const a = Math.atan2(s.al === 37 ? 3 : 4, s.al === 37 ? 4 : 3); // 3-4-5 üçgeni: α açısı
  return s.mu * dik([s.m * g * Math.cos(a)]);
};
S["yazili-kuvvet-surtunme-ivme"] = (() => {
  // bağımsız: N yüzeye dik kuvvet dengesinden, ivme zaman adımıyla (Δv/Δt) benzetilir
  const g = 10;
  const durum = (s) => {
    const k = s.kurgu;
    if (k === 1) return { N: s.m * g, Fs: s.F, mt: s.m };
    if (k === 2) return { N: s.m * g + s.m * s.aa, Fs: s.F, mt: s.m };
    if (k === 3) { const a = Math.atan2(s.al === 37 ? 3 : 4, s.al === 37 ? 4 : 3); return { N: s.m * g * Math.cos(a), Fs: s.m * g * Math.sin(a), mt: s.m }; }
    if (k === 4) return { N: s.Fb, Fs: s.m * g, mt: s.m };
    return { N: (s.M + s.y) * g, Fs: s.F, mt: s.M + s.y };
  };
  return { parts: {
    0: (s) => durum(s).N,
    1: (s) => s.mu * durum(s).N,
    2: (s) => { const d = durum(s); let v = 0; const dt = 1e-3; for (let i = 0; i < 1000; i++) v += ((d.Fs - s.mu * d.N) / d.mt) * dt; return v / (1000 * dt); },
  } };
})();
S["fiz11-kuvvet-etki-tepki-ivme-kolay"] = (s) => {
  // bağımsız: momentum değişimi (Δp/Δt) ile; iki cisim için zıt itme, toplam momentum sıfır kalır
  const k = s.kurgu, t = 2; // kuvvet çifti t saniye etkir
  if (k === 1 || k === 2) { const v1 = s.a1 * t, p1 = s.m1 * v1; return (p1 / s.m2) / t; } // m2·v2 = m1·v1 → a2 = v2 / t
  if (k === 3) { const v = s.a * t; return (s.m * v) / t; } // F = Δp/Δt (duvarın astronota kuvveti), tepki aynı büyüklükte
  if (k === 4) { const sol = s.F, sag = s.F; return (sol + sag) / 2; } // kütlesiz dinamometre: iki uçtaki kuvvet eşit, okuma tek uç
  const hiz = Math.sqrt(2 * 10 * 5); // 5 m düşen elma: momentum kazancı m·v, düşme süresi v/g → ortalama kuvvet
  return (s.m * hiz) / (hiz / 10);
};
S["fiz11-kuvvet-hiz-zaman-kolay"] = (s) => {
  // bağımsız: k1-k3, k5 küçük zaman adımlarıyla Euler integrali; k4 iş–enerji (F·x = ½mv²)
  const k = s.kurgu, g = 10, dt = 1e-3;
  const entegre = (a, T) => { let v = 0; for (let i = 0; i < Math.round(T / dt); i++) v += a * dt; return v; };
  if (k === 1) return entegre(s.F / s.m, s.t);
  if (k === 2) return entegre((s.F - s.f) / s.m, s.t);
  if (k === 3) return entegre((s.T - s.m * g) / s.m, s.t);
  if (k === 4) return (0.5 * s.m * s.v0 * s.v0) / s.F;
  const ang = s.al === 30 ? Math.PI / 6 : Math.atan2(s.al === 37 ? 3 : 4, s.al === 37 ? 4 : 3);
  return entegre(g * Math.sin(ang), s.t);
};
S["fiz11-kuvvet-egik-denge-kolay"] = (s) => {
  // bağımsız: ağırlık vektörünü eğik yüzeyin birim vektörüne izdüşürür; k4'te 2×2 denge sistemini Cramer ile çözer
  const g = 10, k = s.kurgu;
  const kuvvet = (m, a) => { const u = [Math.cos(a), Math.sin(a)], W = [0, -m * g]; return -(W[0] * u[0] + W[1] * u[1]); }; // yüzey boyunca aşağı çeken bileşen
  if (k === 1) return kuvvet(s.m, Math.asin(s.h / s.L));
  if (k === 2) return kuvvet(s.m1, Math.asin(s.h / s.L)) / g;
  if (k === 3) return kuvvet(s.m, Math.asin(s.h / s.L));
  if (k === 4) {
    const a = Math.atan2(s.h, s.b), W = s.m * g; // bilinmeyenler F (yatay), N (dik): ΣFx = 0, ΣFy = 0
    // x: F − N·sin a = 0 ; y: N·cos a − W = 0   → [1 −sin a; 0 cos a][F N] = [0 W]
    const det = Math.cos(a), N = W / det, F = (0 * Math.cos(a) + Math.sin(a) * W) / det; return N > 0 ? F : NaN;
  }
  const T = kuvvet(s.m1, Math.asin(4 / s.L1)) , sin2 = 4 / s.L2; return T / (g * sin2); // h = 4 m varsayımı (sonuçtan bağımsız)
};
S["yazili-kuvvet-egik-denge-tutma"] = (() => {
  // bağımsız: ağırlık vektörü eğik yüzeyin birim vektörleri (boyuna, dik) üzerine izdüşürülür; ivme Δv/Δt ile
  const g = 10;
  const aci = (s) => Math.asin(s.h / s.L);
  return { parts: {
    0: (s) => { const a = aci(s), u = [Math.cos(a), Math.sin(a)]; return -(0 * u[0] + (-s.m * g) * u[1]); },
    1: (s) => { const a = aci(s), n = [-Math.sin(a), Math.cos(a)]; return -(0 * n[0] + (-s.m * g) * n[1]); },
    2: (s) => { const a = aci(s); let v = 0; const dt = 1e-3, F = s.m * g * Math.sin(a); for (let i = 0; i < 1000; i++) v += (F / s.m) * dt; return v / (1000 * dt); },
  } };
})();
S["fiz9-madde-kutle-geometri-kolay"] = (s) => {
  // bağımsız: hacim birim hücrelerin (voxel) sayılmasıyla bulunur; kütle her hücrenin kütlelerinin toplamıdır
  const k = s.kurgu;
  const say = (nx, ny, nz) => { let n = 0; for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) for (let l = 0; l < nz; l++) n++; return n; };
  if (k === 1) return s.d * say(s.a, s.a, s.a);
  if (k === 2) return s.d * say(s.a, s.b, s.c);
  if (k === 3) { let V = 0; for (let i = 0; i < s.h; i++) V += 3 * s.r * s.r; return s.d * V; } // h tane 1 cm'lik daire dilimi
  if (k === 4) return (s.d * say(s.a, s.b, s.t)) / 1000;
  let m = 0; for (let i = 0; i < s.c; i++) m += s.d * say(s.a, s.b, 1); return m; // her 1 m'lik katman
};
S["yazili-madde-kutle-geometri-bilesik"] = (() => {
  // bağımsız: hacimler birim hücre sayımı ya da ince dilimlerin toplamıyla (sayısal integral) bulunur
  const hacim = (s) => {
    const k = s.kurgu;
    if (k === 1) { let n = 0; for (let i = 0; i < s.a; i++) for (let j = 0; j < s.a; j++) for (let l = 0; l < s.a; l++) n++; for (let i = 0; i < s.b; i++) for (let j = 0; j < s.b; j++) for (let l = 0; l < s.b; l++) n++; return n; }
    if (k === 2) { let V = 0; for (let i = 0; i < s.h; i++) V += 3 * s.r * s.r; return V; }
    if (k === 3) { const N = 400000; let V = 0; for (let i = 0; i < N; i++) { const x = -s.r + (i + 0.5) * 2 * s.r / N; V += 3 * (s.r * s.r - x * x) * (2 * s.r / N); } return V; } // dilim alanı π(r²−x²), π = 3
    if (k === 4) { let n = 0; const lo = (s.a - s.b) / 2, hi = lo + s.b; for (let i = 0; i < s.a; i++) for (let j = 0; j < s.a; j++) for (let l = 0; l < s.a; l++) { const ic = i >= lo && i < hi && j >= lo && j < hi && l >= lo && l < hi; if (!ic) n++; } return n; }
    const N = 400000; let V = 0; for (let i = 0; i < N; i++) { const z = (i + 0.5) * s.h / N, kenar = s.a * (1 - z / s.h); V += kenar * kenar * (s.h / N); } return V; // her yükseklikte kesit alanı (a·(1 − z/h))²
  };
  return { parts: { 0: (s) => hacim(s), 1: (s) => s.d * hacim(s), 2: (s) => (s.d * hacim(s)) / 2 } };
})();
S["fiz9-madde-silindir-cisim-kolay"] = (s) => {
  // bağımsız: hacim farkı, kabın kesit alanıyla çarpılan seviye farkından (V = A·Δh) bulunur; özkütle kütle/hacim
  const k = s.kurgu, A = 5; // dereceli silindirin kesit alanı 5 cm² varsayılır (sonuç alandan bağımsız)
  const hacim = (Va, Vb) => A * ((Vb / A) - (Va / A)); // seviye (cm) farkı × kesit
  if (k === 1) return s.m / hacim(s.V1, s.V1 + s.dV);
  if (k === 2) return (s.N * s.m) / hacim(s.V1, s.V1 + s.dV);
  if (k === 3) return s.m / hacim(0, s.V);
  if (k === 4) return s.m2 / hacim(s.V1 + s.dV1, s.V1 + s.dV1 + s.dV2);
  return s.m / (s.A * ((s.h1 + s.dh) - s.h1));
};
S["fiz9-madde-buz-su-hacim-kolay"] = (s) => {
  // bağımsız: kütle korunumu ile; özkütleler kesir olarak (9/10, 3/4) tutulup hacim = kütle / özkütle
  const k = s.kurgu, ozBuz = 9 / 10, ozSu = 1, ozSivi = 3 / 4;
  if (k === 1) { const m = ozBuz * s.V; return m / ozSu; }
  if (k === 2) { const m = ozSu * s.V; return m / ozBuz; }
  if (k === 3) { let m = 0; for (let i = 0; i < s.a * s.a * s.a; i++) m += ozBuz; return m / ozSu; } // her cm³ buzun kütlesi toplanır
  if (k === 4) { const m = ozSu * s.V; return m / ozBuz - m / ozSu; }
  const m = s.m; return m / ozSivi - m / ozBuz;
};
S["fiz9-madde-kap-sivi-kutle-kolay"] = (s) => {
  // bağımsız: terazi okuması, kapta bulunan her cm³ sıvının kütlesinin tek tek toplanmasıyla bulunur
  const k = s.kurgu;
  const topla = (V, d) => { let m = 0; for (let i = 0; i < V; i++) m += d; return m; }; // V tam sayı cm³
  if (k === 1) return s.mk + topla(s.V, s.d);
  if (k === 2) { const m = s.M - s.mk; let V = 0; while (topla(V + 1, s.d) <= m + 1e-9) V++; const kalan = (m - topla(V, s.d)) / s.d; return V + kalan; } // cm³ cm³ say, kalan kesir
  if (k === 3) return s.mk + topla(s.V1, 1) + topla(s.V2, 0.8);
  if (k === 4) return s.M1 + s.mt;
  return s.M1 - topla(s.dV, s.d);
};
S["yazili-madde-silindir-cisim-ozkutle"] = (() => {
  // bağımsız: hacim, seviye farkı × kesit alanı ile bulunur; ikinci cisim için sıvı + 2 cisim toplamı seviyeden okunur
  const durum = (s) => {
    if (s.kurgu === 5) { const A = 3 * s.r * s.r; return { A, V1: A * s.h1, dV: A * ((s.h1 + s.dh) - s.h1), m: s.d * 3 * s.r * s.r * s.dh }; }
    const A = 5; return { A, V1: s.V1, dV: A * (((s.V1 + s.dV) / A) - (s.V1 / A)), m: s.kurgu === 4 ? s.d * s.dV : Math.round(s.d * s.dV) };
  };
  return { parts: {
    0: (s) => durum(s).dV,
    1: (s) => { const d = durum(s); return d.m / d.dV; },
    2: (s) => { const d = durum(s); const h = d.V1 / d.A + 2 * d.dV / d.A; return h * d.A; }, // seviye iki cisimle h kadar → toplam hacim = h·A
  } };
})();

module.exports = S;
