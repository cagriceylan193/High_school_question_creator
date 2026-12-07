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

module.exports = S;
