// questions/fizik-kutlecekim-yeni.js için bağımsız çözümler: şablonların oran kısayollarını kullanmaz;
// gerçek G ve gerçek kütle/uzaklık değerleriyle F = G·m₁·m₂/r² hesaplar, ters sorularda ikili arama, üç cisimde
// konum vektörlerinden vektörel toplam, uydu kuvvetinde dairesel hareketten (m·v²/r, v = √(GM/r)) yürür.
"use strict";
const G = 6.67e-11;   // soru metnindeki değer
const S = {};
const Fk = (m1, m2, r) => G * m1 * m2 / (r * r);
const M1 = 5.97e24, M2 = 7.35e22, D = 3.84e8;           // kütle ve uzaklık için gerçek referans değerler
const cevre = (M, m, r) => { const v = Math.sqrt(G * M / r); return m * v * v / r; };   // dairesel yörüngede merkezcil kuvvet = çekim
// monoton azalan f(r) = hedef için r (ikili arama)
const kokR = (f, hedef, lo = 1e-3, hi = 1e16) => { for (let i = 0; i < 200; i++) { const mid = Math.sqrt(lo * hi); if (f(mid) > hedef) lo = mid; else hi = mid; } return Math.sqrt(lo * hi); };

S["fiz12-kc-cift-kuvvet"] = (s) => {
  const k = s.kurgu;
  if (k === 2) return cevre(M1, s.a * 1000, 7e6) / cevre(M1, 1000, 7e6);
  if (k === 5) return cevre(M1, s.a * 500, s.n * 7e6) / cevre(M1, 500, 7e6);
  const a = s.a || 1, b = s.b || 1, n = s.n || 1;
  return Fk(a * M1, b * M2, n * D) / Fk(M1, M2, D);
};

S["fiz12-kc-cift-uzaklik"] = (s) => {
  const k = s.kurgu;
  if (k === 1) { const r0 = 1e6, hedef = Fk(1e15, 1e15, r0); return kokR((r) => Fk(1e15, s.a * 1e15, r), hedef) / r0; }
  if (k === 2) { const r0 = 1.496e11, hedef = Fk(1.989e30, 1e3, r0) / s.k; return kokR((r) => Fk(1.989e30, 1e3, r), hedef) / r0; }
  if (k === 3) { const r0 = 0.25, hedef = Fk(150, 0.75, r0); return kokR((r) => Fk(s.a * 150, s.b * 0.75, r), hedef) / r0; }
  if (k === 4) { const m = 450, M = 6.42e23, hedef = s.k * Fk(M, m, s.r1 * 1e3); return kokR((r) => Fk(M, m, r), hedef) / 1e3; }
  const M = 2.2e24, mK = 100, r0 = 9e6, hedef = s.c * Fk(M, mK, r0);   // k5: F_L = c·F_K, m_L = a·m_K
  return kokR((r) => Fk(M, s.a * mK, r), hedef) / r0;
};

// L'ye etkiyen net kuvvet (G = 1 birimli vektör toplamı), K–L kuvvetine (ilk durumdaki) oranlanır
const net = (L, taraflar, f0) => { let fx = 0, fy = 0; for (const [p, m] of taraflar) { const dx = p[0] - L[0], dy = p[1] - L[1], r = Math.hypot(dx, dy), F = m * 1 / (r * r); fx += F * dx / r; fy += F * dy / r; } return Math.hypot(fx, fy) / f0; };
S["fiz12-kc-uc-cisim-net"] = (s) => {
  const k = s.kurgu, L = [0, 0];
  const fKL = (a, d) => a / (d * d);   // m_L = 1
  if (k === 1) return net(L, [[[-1, 0], s.a], [[s.c, 0], s.b]], fKL(s.a, 1));
  if (k === 2) return net(L, [[[1, 0], s.a], [[s.c, 0], s.b]], fKL(s.a, 1));
  if (k === 3) return net(L, [[[1, 0], s.a], [[0, s.c], s.b]], fKL(s.a, 1));
  if (k === 4) return net(L, [[[-1, 0], s.a], [[s.c * s.n, 0], s.b]], fKL(s.a, 1));
  // k5: aktarım sonrası; F: aktarımdan önceki K–L kuvveti
  return net(L, [[[-1, 0], s.a - s.e], [[1, 0], s.b + s.e]], fKL(s.a, 1));
};

S["yazili-kc-cekim-kuvveti"] = {
  parts: {
    0: (s) => Fk(s.A * 10 ** s.x1, s.B * 10 ** s.x2, s.R * 10 ** s.x3) / 10 ** s.ex,
    1: (s) => Fk(s.A * 10 ** s.x1, s.B * 10 ** s.x2, 2 * s.R * 10 ** s.x3) / 10 ** s.ex,
    2: (s) => { const r0 = s.R * 10 ** s.x3, hedef = Fk(s.A * 10 ** s.x1, s.B * 10 ** s.x2, r0); return kokR((r) => Fk(s.h * s.A * 10 ** s.x1, s.B * 10 ** s.x2, r), hedef, r0 / 100, r0 * 100) / r0; },
  },
};

// Kepler 2: günberiden başlayan eliptik yörüngeyi RK4 ile benzet (rp = 1; GM, vis-viva ile n = r_a/r_p ve v_p'den); günötede sürat, r_min, r_max
function yorunge(n, vp) {
  const GM = vp * vp / (2 - 2 / (1 + n));
  let x = 1, y = 0, vx = 0, vy = vp, rmin = 1, rmax = 1, sonY = 0;
  const acc = (px, py) => { const r = Math.hypot(px, py), k = -GM / (r * r * r); return [k * px, k * py]; };
  for (let i = 0; i < 4e6; i++) {
    const r = Math.hypot(x, y), dt = 2e-3 * Math.sqrt(r * r * r / GM);
    const a1 = acc(x, y), k2x = x + 0.5 * dt * vx, k2y = y + 0.5 * dt * vy, a2 = acc(k2x, k2y);
    const v2x = vx + 0.5 * dt * a1[0], v2y = vy + 0.5 * dt * a1[1], k3x = x + 0.5 * dt * v2x, k3y = y + 0.5 * dt * v2y, a3 = acc(k3x, k3y);
    const v3x = vx + 0.5 * dt * a2[0], v3y = vy + 0.5 * dt * a2[1], k4x = x + dt * v3x, k4y = y + dt * v3y, a4 = acc(k4x, k4y);
    const v4x = vx + dt * a3[0], v4y = vy + dt * a3[1];
    const nx = x + dt / 6 * (vx + 2 * v2x + 2 * v3x + v4x), ny = y + dt / 6 * (vy + 2 * v2y + 2 * v3y + v4y);
    const nvx = vx + dt / 6 * (a1[0] + 2 * a2[0] + 2 * a3[0] + a4[0]), nvy = vy + dt / 6 * (a1[1] + 2 * a2[1] + 2 * a3[1] + a4[1]);
    if (sonY > 0 && ny <= 0 && nx < 0) { const f = y / (y - ny); const sx = vx + f * (nvx - vx), sy = vy + f * (nvy - vy); return { va: Math.hypot(sx, sy), rmin, rmax: Math.max(rmax, Math.hypot(x + f * (nx - x), 0)) }; }
    x = nx; y = ny; vx = nvx; vy = nvy; sonY = y > 0 ? 1 : sonY;
    const rr = Math.hypot(x, y); if (rr > rmax) rmax = rr; if (rr < rmin) rmin = rr;
  }
  return { va: NaN };
}
S["fiz12-kc-kepler-hiz-oran"] = (s) => {
  const k = s.kurgu;
  const n = k === 3 ? 69 / 46 : k === 4 ? 50 / 30 : k === 5 ? 4 : s.n;
  return yorunge(n, s.vp).va;
};
S["yazili-kc-kepler-hiz"] = {
  parts: {
    0: (s) => yorunge(s.n, s.vp).va,
    1: (s) => (s.vp / yorunge(s.n, s.vp).va) ** 2,
    2: (s) => { const o = yorunge(s.n, s.vp); return (o.rmin + o.rmax) / 2; },
  },
};
module.exports = S;
