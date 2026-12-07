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

module.exports = S;
