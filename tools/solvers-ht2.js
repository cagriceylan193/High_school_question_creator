// questions/fizik-*-ht2.js için bağımsız çözümler (#165): SI birimlerinde, şablonun kısa formüllerini kullanmaz.
"use strict";
const S = {};

// ---- 9 bilim: iki aletle ölçüm; mutlak hata = en küçük bölmenin yarısı ----
const XA = { 1: [14, 15, 16, 17, 18], 2: [40, 50, 60, 70, 80], 3: [36, 38, 40, 42, 44], 4: [150, 170, 190, 210, 230], 5: [12, 14, 15, 16, 18] };
const XB = { 1: [14.3, 15.2, 16.4, 17.1, 18.3], 2: [42, 52, 58, 72, 78], 3: [36.4, 37.8, 40.6, 41.8, 44.2], 4: [153, 168, 192, 207, 231], 5: [12.4, 13.7, 15.2, 16.3, 17.8] };
const DAB = { 1: [1, 0.1], 2: [10, 2], 3: [2, 0.2], 4: [10, 1], 5: [1, 0.1] };
S["yazili-bilim-duyarlik-okuma-bagil-hata"] = { parts: {
  0: (s) => DAB[s.kurgu][1] / 2,
  1: (s) => (DAB[s.kurgu][0] / 2) / XA[s.kurgu][s.p - 1] * 100,
  2: (s) => (DAB[s.kurgu][1] / 2) / XB[s.kurgu][s.p - 1] * 100,
} };

module.exports = S;
