// Bağımsız çözümler: questions/fizik-kuvvet-k9p1.js (#186).
// Kuvvetler işaretli bileşenlerle (+ bir yön, − karşı yön) tek tek toplanır; bilinmeyen kuvvet
// bileşke denkleminden kök bularak (ikiye bölme) bulunur. Kalıptaki formüller kopyalanmaz.
"use strict";
const S = {};
const top = (xs) => xs.reduce((a, b) => a + b, 0);
const kok = (f, a, b) => { const fa = f(a) < 0; for (let i = 0; i < 100; i++) { const m = (a + b) / 2; if ((f(m) < 0) === fa) a = m; else b = m; } return (a + b) / 2; };
const g = 10;

S["fiz9-kuvvet-net-kuvvet-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return Math.abs(top([-s.A1, -s.A2, s.B1, s.B2]));
  if (k === 2) return top([s.F1, s.F2, -s.R]);
  if (k === 3) return top([s.F1, s.F2, -s.s]);
  if (k === 4) return top([...Array(s.n).fill(s.F), -s.s]);
  return top([s.Tg, -s.W]);
};
S["fiz9-kuvvet-net-kuvvet-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const net = s.A1 + s.A2 - s.B1 - s.B2; return kok((x) => top([s.A1, s.A2, -s.B1, -x]) - net, 0, 5000); }
  if (k === 2) { const net = s.F1 + s.F2 - s.R; return kok((x) => top([s.F1, s.F2, -x]) - net, 0, 5000); }
  if (k === 3) { const sur = s.F1 + s.F2; return kok((x) => top([s.F1, x, -sur]), 0, 5000); }
  if (k === 4) { const net = s.n * s.F - s.s; let c = 0, F = -s.s; while (F < net - 1e-9) { F += s.F; c++; } return c; }
  return kok((x) => top([x, -s.W]) - s.Fn, 0, 1e5);
};
S["fiz9-kuvvet-net-kuvvet-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return Math.abs(top([s.A1, s.A2, -s.B1, -s.B2, -s.A3]));
  if (k === 2) return top([s.Tm, s.Wr, -s.R]);
  if (k === 3) return top([s.F1, -(s.m * g) / 10]);
  if (k === 4) return top([...Array(s.n).fill(s.F), -(s.m * g) / 5]);
  return top([s.Tg, -s.M * g, ...Array(s.k).fill(-s.mp * g)]);
};

// Ağırlık: kütle, ağırlık–kütle tablosundan doğrusal orantıyla (1 kg için G = g) bulunur.
const agirlik = (m, gg) => { let G = 0; for (let i = 0; i < 1000; i++) G += (m / 1000) * gg; return G; };
const kutle = (G, gg) => kok((m) => agirlik(m, gg) - G, 0, 1e5);
S["fiz9-kuvvet-agirlik-gezegen-kolay"] = (s) => agirlik(s.m, s.g);
S["fiz9-kuvvet-agirlik-gezegen-orta"] = (s) => {
  if (s.kurgu === 3) { const G = s.m * s.gx; return kok((gg) => agirlik(s.m, gg) - G, 0, 100); }
  return kutle(s.m * s.g, s.g);
};
S["fiz9-kuvvet-agirlik-gezegen-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return agirlik(kutle(s.m * 10, 10), 1.6);
  if (k === 2) return agirlik(kutle(s.m * 3.7, 3.7), 10);
  if (k === 3) return agirlik(s.m, 10) - agirlik(s.m, 3.7);
  if (k === 4) return kutle(s.Wm, 1.6) - kutle(s.Wm, 10);
  return agirlik(kutle(s.m * 1.4, 1.4), 1.3);
};

// Temel kuvvet oranları: kuvvetler gerçek sayı olarak (10 ** üs) çarpılıp bölünür, sonuç log10 ile üsse çevrilir.
const us = (x) => Math.round(Math.log10(x));
S["fiz9-kuvvet-temel-kuvvet-oran-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1 || k === 2) return us(10 ** s.a / 10 ** s.b);
  if (k === 3) return us(10 ** s.a / 10 ** (s.a - s.r));
  if (k === 4) return us(1e-2 / 10 ** s.c);
  return us(1 / 10 ** s.c);
};
S["fiz9-kuvvet-temel-kuvvet-oran-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1 || k === 2) return us(10 ** s.a / 10 ** s.n);
  if (k === 3) return us(10 ** s.b * 10 ** s.n);
  if (k === 4) return us(1e-2 / 10 ** s.n);
  return us(10 ** s.w / 10 ** s.n);
};
S["fiz9-kuvvet-temel-kuvvet-oran-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return us(10 ** s.p * 10 ** s.q);
  if (k === 2) return us(10 ** s.p / 10 ** s.q);
  if (k === 3) { const Fe = 1, Fg = 1 / 10 ** s.p; return us(Fe / (Fg * 10 ** -s.k)); }
  if (k === 4) { const em = 10 ** s.b, guclu = em * 10 ** s.p; return us(guclu / 10 ** s.c); }
  return us(10 ** s.p * 10 ** s.q * 10 ** s.r);
};

// Ağırlığı yenme: kuvvetler newtona çevrilir, sınırda "kuvvet = toplam ağırlık" kökten bulunur.
const W = (kg, gg) => agirlik(kg, gg);
S["fiz9-kuvvet-cekimi-yenme-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1 || k === 4) return W(s.m / 1000, 10) * 1000;
  if (k === 2) return W(s.m / 1e6, 10) * 1000;
  if (k === 3) return W(s.m, 10);
  return W(s.m / 1000, 1.6) * 1000;
};
S["fiz9-kuvvet-cekimi-yenme-orta"] = (s) => {
  const k = s.kurgu;
  if (k === 1 || k === 4) { const Fmax = s.n * s.m * 10 / 1000; let c = 0; while (W(((c + 1) * s.m) / 1000, 10) <= Fmax + 1e-9) c++; return c; }
  if (k === 2) return kutle(s.F / 1000, 10) * 1e6;
  if (k === 3) return kutle(s.F, 10);
  return kutle(s.F / 1000, 1.6) * 1000;
};
S["fiz9-kuvvet-cekimi-yenme-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const Fmax = W((s.n * s.m) / 1000, 10); let c = 0; while (W(((c + 1) * s.m) / 1000, 1.6) <= Fmax + 1e-9) c++; return c; }
  if (k === 2) return (s.F / 1000 - W(s.m / 1e6, 10)) * 1000;
  if (k === 3) return kutle(s.F, 10) - s.m;
  if (k === 4) return W(s.m, 10) + s.F;
  return kutle(W(s.m / 1000, 10), 3.7) * 1000;
};
module.exports = S;
