// Matematik · questions/matematik-11-trig-parca.js için bağımsız çözümler: süreler zaman ekseni taranıp sınırlar
// ikiye bölmeyle bulunarak, uç değerler ince taramayla, sabitler parçalar sayısal olarak buluşturularak hesaplanır.
"use strict";
const S = {};
const sn = (d) => Math.sin((d * Math.PI) / 180), cs = (d) => Math.cos((d * Math.PI) / 180);
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
// [a, b] içinde koşulun sağlandığı toplam süre
const sure = (k, a, b, n = 4801) => {
  const h = (b - a) / n; let top = 0;
  for (let i = 0; i < n; i++) {
    let l = a + i * h, r = l + h; const x = k(l + h * 1e-7), y = k(r - h * 1e-7);
    if (x && y) top += h;
    else if (x !== y) { let u = l, v = r; for (let j = 0; j < 40; j++) { const m = (u + v) / 2; if (k(m) === x) u = m; else v = m; } top += x ? u - l : r - u; }
  }
  return yuv(top, 4);
};
// [a, b] içinde en büyük ve en küçük değer (360'a bölünen ağ, özel açıları içerir)
const uclar = (g, a, b) => { let M = -1e18, m = 1e18; for (let i = 0; i <= 7200; i++) { const v = g(a + ((b - a) * i) / 7200); M = Math.max(M, v); m = Math.min(m, v); } return [yuv(M), yuv(m)]; };
// artan kök: g(a) < 0 < g(b) ya da tersi
const kok = (g, a, b) => { const s = g(a) < 0; for (let j = 0; j < 80; j++) { const m = (a + b) / 2; if (g(m) < 0 === s) a = m; else b = m; } return (a + b) / 2; };
const ilk = (k, a, adim, b) => { for (let t = a; t <= b; t += adim) if (k(t)) return kok((x) => (k(x) ? 1 : -1), t - adim, t); return NaN; };

S["mat-11-trig-parca-kolay"] = (s) => {
  if (s.kurgu === 1) return sure((t) => s.a * sn((180 * t) / s.k) > 0, 0, s.W);
  if (s.kurgu === 2) { const V = (t) => Math.max(0, s.A * sn(30 * t)); return yuv(V(s.t1) + V(s.t2) + V(s.t3)); }
  if (s.kurgu === 3) { const [M, m] = uclar((t) => s.b + s.a * sn(30 * t), s.p, s.q); return yuv(M - m, 5); }
  if (s.kurgu === 4) { const D = (x) => Math.max(s.b + s.a * sn(x), s.b); return yuv(D(s.x) + D(s.z)); }
  // sıcaklığın azaldığı anlar küçük bir ileri adımla sınanır
  const T = (t) => (t <= s.P ? s.c + s.a * sn((360 * t) / s.P) : s.c);
  return yuv(sure((t) => T(t + 1e-7) < T(t), 0, s.P + s.Q, 9600), 2);
};
S["mat-11-trig-parca-orta"] = (s) => {
  if (s.kurgu === 1) { const e = s.i === 1 ? s.c + s.a / 2 : s.c - s.a / 2, pay = sure((x) => s.c + s.a * sn(x) > e, 0, 360) / 360; return yuv(s.D / pay, 3); }
  if (s.kurgu === 2) return yuv(kok((c) => c - s.z / 10 - (s.b + s.a * sn(s.z)), 0, 1000), 5);
  if (s.kurgu === 3) return yuv(sure((t) => s.a * cs((360 * t) / s.T) < 0, 0, s.W), 3);
  if (s.kurgu === 4) { const g = (t) => s.c + s.a * sn(30 * t), d = kok((x) => x + s.b * cs(180) - g(6), -100, 200), [M1, m1] = uclar(g, 0, 6), [M2, m2] = uclar((t) => d + s.b * cs(30 * t), 6, 12); return yuv(Math.max(M1, M2) - Math.min(m1, m2), 4); }
  // T = 1 birim için kosinüse dönüş anı bulunur
  const sinBuyuk = (t) => sn(360 * t) > cs(360 * t), a = ilk(sinBuyuk, 0, 0.001, 1), b = ilk((t) => !sinBuyuk(t), a + 0.001, 0.001, 2);
  return yuv(s.s / b, 4);
};
S["mat-11-trig-parca-zor"] = (s) => {
  if (s.kurgu === 1) return yuv(sure((t) => sn((360 * t) / s.T) > 0 && sn((360 * t) / (s.r * s.T)) > 0, 0, s.W, 9600), 3);
  if (s.kurgu === 2) { const m = kok((x) => x - s.k * sn(90), -100, 200), n = kok((x) => m + x * cs(180) - s.e, -200, 200); return yuv(s.k * sn(30) + m + n * cs(120), 5); }
  if (s.kurgu === 3) return yuv(sure((t) => s.A * sn((180 * (t - s.s)) / s.L) >= s.A / 2, s.s, s.s + s.L) * s.V * s.G, 1);
  if (s.kurgu === 4) {
    const r = [0.5, Math.SQRT1_2, Math.sqrt(3) / 2], ust = s.c + s.a * r[s.i - 1], alt = s.c - s.b * r[s.j - 1];
    return yuv(sure((t) => { const v = s.c + (t <= 12 ? s.a : s.b) * sn(15 * t); return v > ust || v < alt; }, 0, 24), 3);
  }
  // p ve q ölçülen iki uç değerden çözülür
  const g = (t) => -cs((360 * t) / s.T), [cM, cm] = uclar(g, s.T / 6, (2 * s.T) / 3), q = (s.M - s.L) / (cM - cm), p = s.M - q * cM;
  return yuv(p - q * cs(0), 4);
};
const yp = (s) => {
  if (s.kurgu === 1) { const y = (t) => s.h - s.a * cs((360 * t) / s.T); return [uclar(y, 0, s.T)[0], yuv(ilk((t) => y(t) > 0, 0, s.T / 1000, s.T), 4), yuv(sure((t) => y(t) < 0, 0, s.N * s.T), 3)]; }
  if (s.kurgu === 2) { const y = (t) => s.a * sn((360 * t) / s.T), yesil = (t) => y(t) >= -s.h - 1e-12 && y(t) <= s.h + 1e-12; return [yuv(ilk((t) => !yesil(t), 0, s.T / 997, s.T), 4), yuv(sure(yesil, 0, s.T), 3), yuv(sure((t) => y(t) > s.h, 0, s.N * s.T), 3)]; }
  if (s.kurgu === 3) { const y = (t) => s.a * cs((360 * t) / s.T), calisir = (t) => y(t) > 0 && y(t + 1e-7) > y(t), [M1, m1] = uclar(y, 0, s.T); return [yuv(ilk(calisir, 0, s.T / 997, s.T), 3), yuv(sure(calisir, 0, s.N * s.T), 3), yuv(M1 - m1)]; }
  if (s.kurgu === 4) { const f = (t) => sn((360 * t) / s.T), g = (t) => cs((360 * t) / s.T); return [yuv(sure((t) => f(t) > 0 && g(t) > 0, 0, s.T), 3), yuv(sure((t) => f(t) > 0 || g(t) > 0, 0, s.N * s.T), 3), yuv(kok((t) => f(t) - g(t), s.T / 4, s.T), 4)]; }
  const y = (t) => (t <= s.P ? s.a * sn((360 * t) / s.P) : s.a * sn((360 * (t - s.P)) / s.Q));
  let en = 0, at = s.P; for (let i = 0; i <= s.Q * 100; i++) { const t = s.P + i / 100; if (y(t) < en) { en = y(t); at = t; } }
  return [yuv(y(s.P + s.Q / 4)), yuv(at, 3), yuv(sure((t) => y(t) > 0, 0, s.P + s.Q), 3)];
};
S["yazili-mat-11-trig-parca"] = { parts: { 0: (s) => yp(s)[0], 1: (s) => yp(s)[1], 2: (s) => yp(s)[2] } };
module.exports = S;
