// Matematik · 11. sınıf eğilim doğrusu, bölgelere göre sayım ve bileşke (questions/matematik-11-egilim-bolge-bileske.js)
// için bağımsız çözümler: doğruyu iki noktadan kurup değer okuyarak; şekildeki gibi yerleştirilen noktaları ortalama
// çizgilerine göre tek tek bölgelere ayırıp sayarak; bileşkeyi tablodan ve grafikten adım adım okuyarak.
"use strict";
const S = {};
const yuv = (v) => Math.round(v * 1e6) / 1e6;
const dogru = (x1, y1, x2, y2) => (x) => y1 + ((y2 - y1) / (x2 - x1)) * (x - x1);
S["mat-11-egilim-tahmin"] = (s) => {
  const kk = s.kurgu || 1, d = dogru(s.x1, s.y1, s.x2, s.y2);
  if (kk === 1 || kk === 4) return yuv(d(s.x0));
  if (kk === 2) return yuv(d(s.x1 + 1) - d(s.x1));
  if (kk === 3) return yuv(s.yr - d(s.xr));
  for (let x = 0; x <= 200; x++) if (Math.abs(d(x) - s.yt) < 1e-9) return x;
  return NaN;
};
// noktaları bölgelere yerleştirip say (şekildeki yerleşimle aynı mantık: her bölgeye verilen sayıda nokta)
const noktalar = (sayi) => { const kutu = [[5, 5, 10, 10], [0, 5, 5, 10], [0, 0, 5, 5], [5, 0, 10, 5]], out = []; sayi.forEach((k, b) => { for (let i = 0; i < k; i++) { const [ax, ay, bx, by] = kutu[b]; out.push([ax + (bx - ax) * (0.1 + (0.8 * (i + 1)) / (k + 1)), ay + (by - ay) * 0.5]); } }); return out; };
const say = (pts) => { const mx = 5, my = 5, c = [0, 0, 0, 0]; pts.forEach(([x, y]) => { if (x > mx && y > my) c[0]++; else if (x < mx && y > my) c[1]++; else if (x < mx && y < my) c[2]++; else c[3]++; }); return c; };
S["mat-11-bolge-sayim"] = (s) => {
  const kk = s.kurgu || 1;
  if (kk === 5) { const xs = [s.p1, s.p2, s.p3, s.p4, s.p5], ys = [s.q1, s.q2, s.q3, s.q4, s.q5]; return yuv(xs.reduce((a, b) => a + b, 0) / 5 + ys.reduce((a, b) => a + b, 0) / 5); }
  if (kk === 4) { const [a, b, c] = say(noktalar([s.a, s.b, s.c, 0])); for (let d = 0; d <= 40; d++) if (Math.abs((a + c) / (b + d) - s.r) < 1e-9) return d; return NaN; }
  const [a, b, c, d] = say(noktalar([s.a, s.b, s.c, s.d])), n = a + b + c + d;
  if (kk === 1) return yuv(((a + c) / n) * 100);
  if (kk === 2) return a + c - b - d;
  return yuv(((b + d) / n) * 100);
};
S["mat-11-bileske-tablo"] = (s) => {
  const kk = s.kurgu || 1, f = (x) => s["f" + x], g = (x) => s["g" + x];
  if (kk === 1) return f(g(s.a)) + g(f(s.b));
  if (kk === 2) { const F = (x) => x - s.d, G = (x) => s.k * x; return F(G(s.p)) - G(F(s.p)); }
  if (kk === 3) { const pts = [[0, s.y0], [3, s.y3], [6, s.y6]], F = (x) => (x <= 3 ? pts[0][1] + ((pts[1][1] - pts[0][1]) * x) / 3 : pts[1][1] + ((pts[2][1] - pts[1][1]) * (x - 3)) / 3), G = (x) => x + s.c; return yuv(F(G(s.a)) + G(F(s.b))); }
  if (kk === 4) return f(f(s.a)) + f(f(s.b));
  const y = g(3); for (let t = -50; t <= 200; t++) if (s.k * t + s.b === y) return t; return NaN;
};
module.exports = S;
