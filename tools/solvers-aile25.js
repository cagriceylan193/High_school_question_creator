// Bağımsız çözücüler — aile-25 (#34). Kalıp formüllerini kopyalamaz; vektörleri bileşenleriyle, yolları adım adım yeniden kurar.
"use strict";
const S = {};
const g = 10;
const V = (x, y) => ({ x, y });
const top = (...vs) => vs.reduce((a, b) => V(a.x + b.x, a.y + b.y), V(0, 0));
const fark = (a, b) => V(a.x - b.x, a.y - b.y);
const boy = (a) => Math.hypot(a.x, a.y);
const kutup = (r, deg) => V(r * Math.cos(deg * Math.PI / 180), r * Math.sin(deg * Math.PI / 180));

S["fiz9-vektor-yol-yer-degistirme-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return boy(fark(kutup(s.r, 180), kutup(s.r, 0)));
  if (k === 2) return Math.round(boy(fark(kutup(s.r, 90), kutup(s.r, 0))) / s.r * 10) / 10 * s.r; // √2 ≈ 1,4
  if (k === 3) { let p = V(0, 0); for (const d of [V(s.a, 0), V(0, s.a), V(-s.a, 0)]) p = top(p, d); return boy(p); }
  if (k === 4) return boy(top(V(s.b, 0), V(0, s.a)));
  const r = s.d / 2; return 3 * r; // yarım çevre, π = 3
};
S["fiz9-vektor-bilesen-toplam-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return boy(top(V(s.a1, s.b1), V(s.a2, s.b2)));
  if (k === 2) return boy(top(V(s.vx, s.vy), V(s.c, 0)));
  if (k === 3) return boy(top(V(s.a, 0), V(0, s.b), V(-s.c, 0)));
  if (k === 4) { let lo = 0, hi = s.R; for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (boy(V(s.Rx, m)) < s.R) lo = m; else hi = m; } return lo; }
  return boy(fark(V(s.a1, s.b1), V(s.a2, s.b2)));
};
S["fiz9-vektor-bileske-sinir-kolay"] = (s) => {
  const k = s.kurgu;
  // F1 + F2 = M, F1 − F2 = m çözümü (doğrusal sistem, Cramer)
  const coz = (M, m) => { const F1 = (M * -1 - 1 * m) / (1 * -1 - 1 * 1), F2 = M - F1; return [F1, F2]; };
  if (k === 1) return Math.max(...coz(s.M, s.m));
  if (k === 2) return Math.min(...coz(s.M, s.m));
  if (k === 3) { const [F1, F2] = coz(s.M, s.m); return boy(top(V(F1, 0), V(0, F2))); }
  if (k === 4) { let en = Infinity; for (const a of [1, -1]) for (const b of [1, -1]) en = Math.min(en, Math.abs(a * s.F1 + b * s.F2 + s.F3)); return en; }
  return boy(top(V(-s.v, 0), V(s.c, 0)));
};

// köklü sonucu sorudaki yaklaşık değerle yazar (√2 = 1,4; √3 = 1,7)
const yakla = (x) => {
  for (const [kok, y] of [[1, 1], [Math.SQRT2, 1.4], [Math.sqrt(3), 1.7]]) { const n = x / kok; if (Math.abs(n - Math.round(n)) < 1e-6) return Math.round(n) * y; }
  return x;
};
const altigenK = (a) => [180, 240, 300, 0, 60, 120].map((d) => kutup(a, d));
S["fiz9-vektor-cokgen-toplam-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const P = altigenK(s.a); return yakla(boy(top(...P.slice(1).map((q) => fark(q, P[0]))))); }
  if (k === 2) { const A = V(0, 0), B = V(s.a, 0), C = V(s.a, s.a), D = V(0, s.a); return yakla(boy(top(fark(B, A), fark(C, A), fark(D, A)))); }
  if (k === 3) { const A = V(0, 0), B = V(s.a, 0), C = kutup(s.a, 60); return yakla(boy(top(fark(B, A), fark(C, A)))); }
  if (k === 4) { const A = V(0, 0), B = V(s.b, 0), C = V(s.b, s.c), D = V(0, s.c); return boy(top(fark(B, A), fark(C, A), fark(D, A))); }
  const P = altigenK(s.a); return yakla(boy(top(fark(P[1], P[0]), fark(P[2], P[1]), fark(P[3], P[2]), fark(P[4], P[3]))));
};
S["fiz9-vektor-dogrultu-sart-zor"] = (s) => {
  const k = s.kurgu;
  const sn = { 37: 0.6, 53: 0.8, 60: Math.sqrt(3) / 2 }, cs = { 37: 0.8, 53: 0.6, 60: 0.5 };
  const yon = (r, aci) => V(r * cs[aci], r * sn[aci]); // aci: x ekseninden, tablo değerleriyle
  // bilinmeyen büyüklüğü ikiye bölmeyle bulur: g(x) = 0
  const kok = (gf, lo, hi) => { for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (gf(lo) * gf(m) <= 0) hi = m; else lo = m; } return (lo + hi) / 2; };
  if (k === 1) { const F2 = kok((x) => s.F1 - yon(x, 53).x, 0, 1000); return boy(top(V(s.F1, 0), V(-yon(F2, 53).x, yon(F2, 53).y))); }
  if (k === 2) { const a = yon(s.F1, 37), F2 = kok((x) => a.y - yon(x, 53).y, 0, 1000), b = yon(F2, 53); return boy(top(a, V(b.x, -b.y))); }
  if (k === 3) { const u = yon(s.F3, 53), F2 = kok((x) => (s.a - u.x) - (x + u.y), -1000, 1000); return Math.round(F2 * 1e6) / 1e6; }
  if (k === 4) { const F2 = kok((x) => s.F1 - yon(x, 60).x, 0, 1000), R = top(V(s.F1, 0), V(-yon(F2, 60).x, yon(F2, 60).y)); return Math.round(R.y / s.F1 / (Math.sqrt(3)) ) * 1.7 * s.F1; }
  const th = kok((t) => s.v * Math.sin(t) - s.c, 0, Math.PI / 2); return boy(top(V(-s.v * Math.sin(th), s.v * Math.cos(th)), V(s.c, 0)));
};
S["fiz9-vektor-hiz-degisim-zor"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return yakla(boy(fark(V(0, s.v), V(s.v, 0))));
  if (k === 2) { const v1 = V(s.v * 0.8, -s.v * 0.6), v2 = V(s.v * 0.8, s.v * 0.6); return boy(fark(v2, v1)); }
  if (k === 3) return yakla(boy(fark(kutup(s.v, 90 + 120), kutup(s.v, 90))));
  if (k === 4) return boy(fark(V(0, s.v2), V(s.v1, 0)));
  return boy(fark(kutup(s.v, 60), kutup(s.v, 0))) / s.t;
};

module.exports = S;
