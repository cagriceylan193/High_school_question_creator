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
module.exports = S;
