// questions/fizik-tork-aile5.js ve questions/fizik-momentum-aile5.js için bağımsız çözümler (K14 parti 2).
// Şablon formüllerini kullanmaz: tork sorularında denge denklemleri başka bir noktaya göre kurulur
// (kuvvet noktasına / çubuk ucuna göre tork + kuvvet dengesi) ya da ikili aramayla çözülür; momentum
// sorularında çarpışma/ayrılma zaman adımlarıyla (ya da korunum denklemlerinin iki bilinmeyenli sistemiyle) çözülür.
"use strict";
const G = 10;
const S = {};

// Düşey kaldıraç: xR'de yukarı R (dayanak), xF'de dirF (+1 yukarı, −1 aşağı) yönünde F; yükler [{x, W}] aşağı.
// R, F noktasına göre tork dengesinden; F, düşey kuvvet dengesinden bulunur.
function lever(xR, xF, dirF, loads) {
  let SW = 0, M = 0;
  for (const l of loads) { SW += l.W; M += l.W * (l.x - xF); }
  const R = M / (xR - xF), F = (SW - R) / dirF;
  return { R, F };
}
// İki yukarı kuvvet (xA, xB) – 2×2 sistem (Cramer): FA + FB = ΣW ; xA·FA + xB·FB = Σ W·x
function iki(xA, xB, loads) {
  let SW = 0, SM = 0;
  for (const l of loads) { SW += l.W; SM += l.W * l.x; }
  const det = xB - xA;
  return { FA: (SW * xB - SM) / det, FB: (SM - SW * xA) / det };
}
// Duvara menteşeli çubuk + eğik ip: çubuk ucuna göre tork → V; düşey denge → ipin düşey bileşeni; yatay denge → H
function rodRope(sn, cs, L, loads) {
  let SW = 0, M = 0;
  for (const l of loads) { SW += l.W; M += l.W * (L - l.x); }
  const V = M / L, Ty = SW - V, T = Ty / sn, H = T * cs;
  return { T, H, V, Ty, SW };
}
const bis = (g, lo, hi) => { for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (g(m) < 0) lo = m; else hi = m; } return (lo + hi) / 2; };
// 5 tür düzenekten kuvvet/tepki (el arabası ailesi): "F" ya da "R" döner
function kaldirac(k, s) {
  if (k === 1) return lever(0, -1.4, 1, [{ x: -0.4, W: G * s.M }]);
  if (k === 2) return lever(0, s.d2, -1, [{ x: -s.d1, W: G * s.m }]);
  if (k === 3) return lever(0, s.d2, 1, [{ x: s.d1, W: s.R }]);
}
// kantar: dayanak (hook) T yukarı x=0; çuval W (bilinmeyen) x=−d1, gezer ağırlık x=+d2 → hook kuvveti T; W'yi ikili aramayla bul
function kantar(s) {
  // çuvalın ağırlığı W bilinmiyor: gezer ağırlığın noktasına göre tork dengesinden hook kuvveti T = W(d1+d2)/d2, düşey dengeden T = W + G·m
  const W = bis((w) => w * (s.d1 + s.d2) / s.d2 - (w + G * s.m) - 0, 0, 1e5) ;
  return { W, T: W + G * s.m };
}
S["fiz11-tork-el-arabasi-kolay"] = (s) => {
  const k = s.kurgu;
  if (k <= 3) return kaldirac(k, s).F;
  if (k === 4) return kantar(s).W;
  // şadduf: karşı ağırlık kütlesi (kg): kovanın noktasına göre tork dengesini sıfırlayan m (ikili arama)
  let lo = 0, hi = 1e4;
  for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; const g = G * (s.mk + m) * s.d1 - G * m * (s.d1 + s.d2); if (g > 0) lo = m; else hi = m; }
  return (lo + hi) / 2;
};
S["fiz11-tork-el-arabasi-zor"] = (s) => {
  const k = s.kurgu;
  if (k <= 3) return kaldirac(k, s).R; // tekerlek / taş / yer tepkisi
  if (k === 4) return kantar(s).T;
  return iki(0, s.L, [{ x: s.x, W: G * s.m }]).FA; // A işçisi
};
// açık uçlu: kurgu → denge (d2 çarpanı ile)
const acikEl = (s, f2 = 1) => {
  const k = s.kurgu;
  if (k === 1) return lever(0, -1.4 * f2, 1, [{ x: -0.4, W: G * s.M }]);
  if (k === 2) return lever(0, s.d2 * f2, -1, [{ x: -s.d1, W: G * s.m }]);
  if (k === 3) return lever(0, s.d2 * f2, 1, [{ x: s.d1, W: s.R }]);
  if (k === 4) return lever(0, s.d2 * f2, 1, [{ x: s.d1, W: G * s.m }]);
  return lever(0, s.d2 * f2, -1, [{ x: -s.d1, W: G * s.m }]);
};
S["fiz11-tork-el-arabasi-acik"] = { parts: { 0: (s) => acikEl(s).F, 1: (s) => acikEl(s).R, 3: (s) => acikEl(s, 2).F } };

// ---- çubuk–ip ailesi ----
const sc = (th) => ({ 30: [0.5, Math.sqrt(3) / 2], 37: [0.6, 0.8], 45: [Math.SQRT1_2, Math.SQRT1_2], 53: [0.8, 0.6] }[th]);
S["fiz11-tork-cubuk-ip-kolay"] = (s) => {
  const k = s.kurgu, c = (th, L, loads) => rodRope(sc(th)[0], sc(th)[1], L, loads).T;
  if (k === 1) return c(37, 1, [{ x: 1, W: G * s.m }]);
  if (k === 2) return c(53, 1, [{ x: 0.5, W: G * s.m }]);
  if (k === 3) return c(37, 1, [{ x: 0.5, W: G * s.M }]);
  if (k === 4) return c(53, s.L, [{ x: 0.75 * s.L, W: G * s.m }]);
  return c(30, 1, [{ x: 0.5, W: G * s.m1 }, { x: 1, W: G * s.m2 }]);
};
S["fiz11-tork-cubuk-ip-zor"] = (s) => {
  const k = s.kurgu, r = (th, L, loads) => rodRope(sc(th)[0], sc(th)[1], L, loads);
  if (k === 1) return r(37, 1, [{ x: 1, W: G * s.m }]).H;
  if (k === 2) return r(53, s.L, [{ x: s.L / 2, W: G * s.M }, { x: 0.75 * s.L, W: G * s.m }]).V;
  if (k === 3) return r(45, 1, [{ x: 0.5, W: G * s.M }, { x: 0.5, W: G * s.m }]).H;
  if (k === 4) return r(53, 1, [{ x: 0.25, W: G * s.m1 }, { x: 0.75, W: G * s.m2 }]).H;
  const m = 0.4 * s.M, q = r(37, 1, [{ x: 0.5, W: G * s.M }, { x: 1, W: G * m }]);
  return Math.hypot(q.H, q.V);
};
const acikRod = (s) => {
  const k = s.kurgu, r = (th, L, loads) => rodRope(sc(th)[0], sc(th)[1], L, loads);
  if (k === 1) return r(37, 1, [{ x: 0.5, W: G * s.M }, { x: 1, W: G * s.m }]);
  if (k === 2) return r(53, 1, [{ x: 0.5, W: G * s.M }, { x: 0.5, W: G * s.m }]);
  if (k === 3) return r(37, 1, [{ x: 0.5, W: G * s.m1 }, { x: 1, W: G * s.m2 }]);
  if (k === 4) return r(53, 1, [{ x: 0.5, W: G * s.M }]);
  return r(37, 1, [{ x: 0.5, W: G * s.M }, { x: 0.75, W: G * s.m }]);
};
S["fiz11-tork-cubuk-ip-acik"] = { parts: { 0: (s) => acikRod(s).T, 1: (s) => acikRod(s).H, 2: (s) => acikRod(s).V } };

// ======================== momentum ========================
// İki cisimli merkezî çarpışma: bağıl hızdan indirgenmiş kütleyle impuls (e = 0 yapışma, e = 1 esnek)
function imp(m1, u1, m2, u2, e) {
  const mu = m1 * m2 / (m1 + m2), J = (1 + e) * mu * (u1 - u2);
  return [u1 - J / m1, u2 + J / m2];
}
// itişme: sinüs darbeli eşit-zıt iç kuvvet; 1. cismin hızı v1 olacak biçimde genlik ikili aramayla bulunur → [a, b]
function push(m1, m2, v1) {
  const n = 4000, dt = 0.02 / n;
  const run = (A) => { let a = 0, b = 0; for (let i = 0; i < n; i++) { const F = A * Math.sin(Math.PI * (i + 0.5) / n); a += F / m1 * dt; b += F / m2 * dt; } return [a, b]; };
  let lo = 0, hi = 1e7;
  for (let i = 0; i < 200; i++) { const mid = (lo + hi) / 2; if (run(mid)[0] < v1) lo = mid; else hi = mid; }
  return run((lo + hi) / 2);
}
// yapışma kurguları: ikinci cismin işaretli hızı (kurgu 1, 3, 5 zıt yön)
const zitK = (k) => k === 1 || k === 3 || k === 5;
S["fiz12-momentum-yapisma-hareketli-kolay"] = (s) => imp(s.m1, s.v1, s.m2, zitK(s.kurgu) ? -s.v2 : s.v2, 0)[0];
const zitA = (k) => k === 1 || k === 3;
const yapAcik = (s) => { const u = zitA(s.kurgu) ? -s.v2 : s.v2, [a, b] = imp(s.m1, s.v1, s.m2, u, 0); return { u, a, b }; };
S["fiz12-momentum-yapisma-hareketli-acik"] = { parts: {
  0: (s) => yapAcik(s).a,
  1: (s) => { const { u } = yapAcik(s); return s.m1 * s.v1 + s.m2 * u; },
  2: (s) => { const { u, a, b } = yapAcik(s); return 0.5 * s.m1 * s.v1 ** 2 + 0.5 * s.m2 * u ** 2 - 0.5 * s.m1 * a ** 2 - 0.5 * s.m2 * b ** 2; },
} };
S["fiz12-momentum-itisme-kolay"] = (s) => push(s.m1, s.m2, s.v1)[1];
S["fiz12-momentum-itisme-acik"] = { parts: {
  0: (s) => push(s.m1, s.m2, s.v1)[1],
  1: (s) => { const [a] = push(s.m1, s.m2, s.v1); return s.m1 * a; },
  2: (s) => { const [a, b] = push(s.m1, s.m2, s.v1); return 0.5 * s.m1 * a * a + 0.5 * s.m2 * b * b; },
} };
S["fiz12-momentum-esnek-bilye-kolay"] = (s) => {
  const k = s.kurgu;
  if (k === 1) return imp(s.m, s.v1, s.m, 0, 1)[1];
  if (k === 2) return Math.abs(imp(s.m, s.v1, s.m, -s.v2, 1)[0]);
  if (k === 3) return imp(s.m, s.v1, s.m, s.v2, 1)[1];
  if (k === 4) { const b = imp(s.m, s.v1, s.m, 0, 1)[1]; return 0.5 * s.m * b * b; }
  const [a, b] = imp(s.m, s.v1, s.m, -s.v2, 1); return b - a;
};
const esAcik = (s) => { const m1 = 2 * s.m2, [a, b] = imp(m1, s.v, s.m2, 0, 1); return { m1, a, b }; };
S["fiz12-momentum-esnek-bilye-acik"] = { parts: {
  0: (s) => esAcik(s).a,
  1: (s) => esAcik(s).b,
  2: (s) => { const { m1, a, b } = esAcik(s); return 0.5 * m1 * a * a + 0.5 * s.m2 * b * b; },
} };

module.exports = S;
