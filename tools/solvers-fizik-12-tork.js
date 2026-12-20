// Bağımsız çözümler: questions/fizik-12-tork.js (#225). Kalıptaki kapalı formüller kopyalanmaz; g = 10.
"use strict";
const S = {};
const g = 10;
void g;

// ---- t12b-disli: çark yarıçapı = diş sayısı × modül; çevresel (zincir/diş) kuvveti ortak, tork = kuvvet × yarıçap ----
const MOD = 0.0015; // modül (m/diş), yalnız yarıçap için; sonuçta sadeleşir
const giris = (s) => (s.kurgu === 4 ? s.T : s.F * s.lc / 100);
const cikis = (s) => { const r1 = s.N1 * MOD, r2 = s.N2 * MOD, Tz = giris(s) / r1; return Tz * r2; }; // diş kuvveti × sürülen yarıçap
S["fiz12-tork-t12b-disli-cikis-kolay"] = (s) => cikis(s);

S["fiz12-tork-t12b-disli-orta"] = (s) => { // ters: hangi N2 aynı tork oranını verir (tam sayı arama)
  const t1 = giris(s), t2 = cikis(s); // yalnız hedef tork; N2'yi taramayla bul
  let en = 0, ef = 1e9;
  for (let n = 1; n <= 400; n++) { const r = Math.abs(t1 * (n * MOD) / (s.N1 * MOD) - t2); if (r < ef) { ef = r; en = n; } }
  return en;
};
S["fiz12-tork-t12b-disli-kuvvet-zor"] = (s) => cikis(s) * s.eta / 100 / (s.Rcm / 100);
S["fiz12-tork-t12b-disli-aktarim-acik"] = {
  parts: { 0: (s) => cikis(s), 1: (s) => { const v1 = s.rpm * s.N1 * MOD; return v1 / (s.N2 * MOD); }, 2: (s) => cikis(s) * s.eta / 100 / (s.Rcm / 100) },
};

// ---- t12b-eylemsizlik: noktalar tek tek konumlandırılır (m, x, y); I, eksen noktasına uzaklıkların karelerinden toplanır ----
const Itop = (pts, ax) => pts.reduce((a, p) => a + p[0] * ((p[1] - ax[0]) ** 2 + (p[2] - ax[1]) ** 2), 0);
function duzen(s, mu) { // mu: bilinmeyen kütlenin değeri (orta soruda aranır); dönüş {pts, ax1, ax2}
  const k = s.kurgu, M2 = mu === undefined ? s.m2 : mu, M3 = mu === undefined ? s.m3 : mu;
  if (k === 1) { const L = s.L / 100; return { pts: [[s.m1, 0, 0], [M2, L, 0]], ax1: [L / 2, 0], ax2: [0, 0] }; }
  if (k === 2) { const d2 = s.d2 / 100, d3 = s.d3 / 100; return { pts: [[s.m1, 0, 0], [s.m2, d2, 0], [M3, d3, 0]], ax1: [0, 0], ax2: [d3, 0] }; }
  if (k === 3) { const a = s.a / 100; return { pts: [[s.m1, 0, 0], [M2, a, 0], [s.m1, a, a], [M2, 0, a]], ax1: [a / 2, a / 2], ax2: [0, 0] }; }
  if (k === 4) { const d = [s.d1 / 100, s.d2 / 100, s.d3 / 100]; return { pts: [[s.m1, 0, d[0]], [s.m2, 0, d[1]], [M3, 0, d[2]]], ax1: [0, 0], ax2: [0, d[1]] }; }
  return { pts: [[s.m1, -s.r1, 0], [M2, s.r2, 0]], ax1: [0, 0], ax2: [s.r2, 0] };
}
S["fiz12-tork-t12b-eylemsizlik-eksen-kolay"] = (s) => { const d = duzen(s); return Itop(d.pts, d.ax1); };
S["fiz12-tork-t12b-eylemsizlik-kutle-orta"] = (s) => { // I(m) doğrusal; hedef I'yi veren m ikiye bölmeyle aranır
  const hedef = (() => { const d = duzen(s); return Itop(d.pts, d.ax1); })();
  let a = 0, b = 1000;
  for (let i = 0; i < 200; i++) { const m = (a + b) / 2, d = duzen(s, m); if (Itop(d.pts, d.ax1) < hedef) a = m; else b = m; }
  return (a + b) / 2;
};
S["fiz12-tork-t12b-eylemsizlik-eksen-kayma-zor"] = (s) => { // τ1 = I1·α ⇒ α; τ2 = I2·α
  const d = duzen(s), al = s.tq1 / Itop(d.pts, d.ax1);
  return Itop(d.pts, d.ax2) * al;
};
S["fiz12-tork-t12b-eylemsizlik-iki-eksen-acik"] = { parts: { 0: (s) => { const d = duzen(s); return Itop(d.pts, d.ax1); }, 1: (s) => { const d = duzen(s); return Itop(d.pts, d.ax2); }, 2: (s) => { const d = duzen(s); return s.tqA / Itop(d.pts, d.ax2); } } };

// ---- t12b-iskele: iki ipli çubuk. Kuvvet dengesi ve sol uca göre tork dengesi 2×2 sistem olarak çözülür (Cramer) ----
const iplerT = (L, p1, p2, M, m, x) => { // [T1, T2]
  const W = (M + m) * g, N = M * g * L / 2 + m * g * x; // T1 + T2 = W ; p1·T1 + p2·T2 = N
  const det = p2 - p1, T2 = (N - p1 * W) / det, T1 = W - T2;
  return [T1, T2];
};
const L_p = (s) => [s.L, s.p1, s.L - { 1: s.p1, 2: 0.2, 3: 1.5, 4: s.p1, 5: 0.5 }[s.kurgu]];
S["fiz12-tork-t12b-iskele-ip-gerilme-kolay"] = (s) => { const [L, p1, p2] = L_p(s); return iplerT(L, p1, p2, s.M, s.m, s.x)[0]; };
S["fiz12-tork-t12b-iskele-konum-orta"] = (s) => { // yükü x'e taşıyıp T1 hedefe eşitleninceye kadar ikiye bölme
  const [L, p1, p2] = L_p(s), hedef = iplerT(L, p1, p2, s.M, s.m, s.x)[0];
  let a = 0, b = L; for (let i = 0; i < 200; i++) { const x = (a + b) / 2; if (iplerT(L, p1, p2, s.M, s.m, x)[0] > hedef) a = x; else b = x; } // T1 x ile azalır
  return (a + b) / 2;
};
S["fiz12-tork-t12b-iskele-yuk-kaydirma-zor"] = (s) => { const [L, p1, p2] = L_p(s); return iplerT(L, p1, p2, s.M, s.m, s.x1)[0] - iplerT(L, p1, p2, s.M, s.m, s.x2)[0]; };
S["fiz12-tork-t12b-iskele-sinir-konum-acik"] = { parts: {
  0: (s) => { const [L, p1, p2] = L_p(s); return iplerT(L, p1, p2, s.M, s.m, s.x)[0]; },
  1: (s) => { const [L, p1, p2] = L_p(s); return iplerT(L, p1, p2, s.M, s.m, s.x)[1]; },
  2: (s) => { const [L, p1, p2] = L_p(s); let a = 0, b = L; for (let i = 0; i < 200; i++) { const x = (a + b) / 2; if (iplerT(L, p1, p2, s.M, s.m, x)[1] < s.Tm) a = x; else b = x; } return (a + b) / 2; },
} };

module.exports = S;
