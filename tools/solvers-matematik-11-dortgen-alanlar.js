// Matematik · questions/matematik-11-dortgen-alanlar.js için bağımsız çözümler: dörtgenler koordinatla kurulur,
// alanlar köşe koordinatlarından ölçülür, bilinmeyenler tarama ya da ikiye bölme ile bulunur.
"use strict";
const S = {};
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
const alan = (l) => Math.abs(l.reduce((a, p, i) => { const q = l[(i + 1) % l.length]; return a + p[0] * q[1] - q[0] * p[1]; }, 0)) / 2;
const uz = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
const ara = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
// artan ya da azalan f için f(x) = 0 kökü
const kok = (f, a, b) => { const s = Math.sign(f(a)); for (let i = 0; i < 80; i++) { const m = (a + b) / 2; if (Math.sign(f(m)) === s) a = m; else b = m; } return (a + b) / 2; };
// dışbükey çokgeni x*cos + y*sin <= c yarım düzlemiyle kırp
const kirp = (l, n, c) => { const r = []; l.forEach((p, i) => { const q = l[(i + 1) % l.length], u = p[0] * n[0] + p[1] * n[1] - c, v = q[0] * n[0] + q[1] * n[1] - c; if (u <= 0) r.push(p); if (u * v < 0) r.push(ara(p, q, u / (u - v))); }); return r; };

S["mat-11-dortgen-alanlar-kolay"] = (s) => {
  if (s.kurgu === 1) { // O'da köşesi olan dik açılı bölgeyle kareyi kırp
    const h = s.a / 2, t = 0.3, kare = [[-h, -h], [h, -h], [h, h], [-h, h]];
    return yuv(alan(kirp(kirp(kare, [-Math.cos(t), -Math.sin(t)], 0), [Math.sin(t), -Math.cos(t)], 0)), 4);
  }
  if (s.kurgu === 2) return yuv(alan([[s.p, 0], [s.a, s.q], [s.p, s.b], [0, s.q]]));
  if (s.kurgu === 3) { const h = (2 * s.S) / (s.a + s.c); return yuv(alan([[0, 0], [s.a, 0], [0.37 * s.c, h]])); }
  if (s.kurgu === 4) { // kesişme yerini ve açıyı tara
    let en = 0;
    for (let d = 30; d <= 150; d++) for (const o of [0.25, 0.5, 0.7]) for (const w of [0.3, 0.6]) {
      const r = (d * Math.PI) / 180, O = [s.e * o, 0], u = [Math.cos(r), Math.sin(r)];
      en = Math.max(en, alan([[0, 0], [O[0] - u[0] * s.g * w, -u[1] * s.g * w], [s.e, 0], [O[0] + u[0] * s.g * (1 - w), u[1] * s.g * (1 - w)]]));
    }
    return yuv(en, 3);
  }
  const h = 10, hedef = alan([[0, 0], [s.p, 0], [s.p + 3, h], [3, h]]);
  return yuv(kok((x) => alan([[0, 0], [s.q, 0], [2 + x, h], [2, h]]) - hedef, 0, 500), 4);
};
S["mat-11-dortgen-alanlar-orta"] = (s) => {
  if (s.kurgu === 1) { // eşit alanlı E, F'yi ara, CEF'i birim paralelkenarda ölç
    const A = [0, 0], B = [6, 0], C = [8, 5], D = [2, 5], T = alan([A, B, C, D]);
    const E = ara(B, C, kok((t) => alan([A, B, ara(B, C, t)]) - T / 3, 0, 1)), F = ara(D, C, kok((t) => alan([A, ara(D, C, t), D]) - T / 3, 0, 1));
    return yuv((s.s * T) / alan([C, E, F]), 3);
  }
  if (s.kurgu === 2) { for (let x = 0; x <= 20; x++) if (Math.abs(alan([[0, 0], [s.p, 0], [s.r, s.q], [x, s.k]]) - s.S) < 1e-9 && x < s.r) return x; return -1; }
  if (s.kurgu === 3) { // noktayı yürüt
    const yol = [[s.a, 0], [s.a, s.b], [0, s.b], [0, 0]]; let onceki = 0, kez = 0, gecen = 0;
    for (let i = 0; i < 3; i++) {
      const L = uz(yol[i], yol[i + 1]);
      for (let k = 1; k <= L; k++) { const v = alan([[0, 0], [s.a, 0], ara(yol[i], yol[i + 1], k / L)]); gecen++; if (v === s.S && onceki !== s.S) { if (++kez === 2) return gecen; } onceki = v; }
    }
    return -1;
  }
  if (s.kurgu === 4) return yuv(kok((h) => alan([[0, 0], [s.c + h, 0], [s.c, h], [0, h]]) - s.S, 0, 500), 4);
  const A = [0, 0], D = [3, 7], C = [15, 7], E = [(12 * s.m) / (s.m + s.n), 0], B = [12, 0];
  const oran = (alan([E, B, C, D]) - alan([A, E, D])) / alan([A, B, C, D]);
  return yuv(s.F / oran, 3);
};
S["mat-11-dortgen-alanlar-zor"] = (s) => {
  if (s.kurgu === 1) { let en = Infinity; const ust = Math.min(s.a, s.b); for (let i = 0; i <= ust * 100; i++) { const x = i / 100; en = Math.min(en, alan([[x, 0], [s.a, x], [s.a - x, s.b], [0, s.b - x]])); } return yuv(en, 3); }
  if (s.kurgu === 2) { let en = 0; for (let i = 0; i <= s.W * 100; i++) { const x = i / 100, y = x <= s.W - s.p ? s.H : s.H - (x - (s.W - s.p)); en = Math.max(en, x * y); } return yuv(en, 3); }
  if (s.kurgu === 3) { // E'nin yerini alan oranından ara, sonra ölçekle
    const A = [0, 0], B = [8, 0], C = [10, 6], D = [2, 6];
    const olc = (t) => { const E = ara(B, C, t), F = [E[0] / t, 6]; return [alan([A, B, E]), alan([C, E, F])]; };
    const t = kok((x) => { const [u, v] = olc(x); return u * s.Y - v * s.X; }, 0.001, 0.999);
    return yuv((s.X * alan([A, B, C, D])) / olc(t)[0], 3);
  }
  if (s.kurgu === 4) { const AB = [[0, 0], [10, 0]], D = [-1, s.P / 5], C = [11.5, s.Q / 5]; return yuv(alan([...AB, ara(D, C, s.m / (s.m + s.n))]), 4); }
  return yuv(kok((x) => alan([[0, x], [s.a, 0], [s.c, s.h]]) - s.S, 0, s.h), 4);
};

const YAZILI = [
  (s) => { const A = [0, 0], B = [12, 0], C = [16, 8], D = [4, 8], P = ara(A, C, s.m / (s.m + s.n)), k = s.S / alan([A, B, C, D]); return [alan([A, B, C]) * k, alan([P, A, B]) * k, alan([P, B, C, D]) * k]; },
  (s) => { const dx = Math.sqrt(s.d * s.d - s.h * s.h), A = [0, 0], B = [s.a, 0], D = [dx, s.h], C = [dx + s.c, s.h], M = ara(A, D, 0.5), N = ara(B, C, 0.5), don = (p) => [2 * N[0] - p[0], 2 * N[1] - p[1]], par = [A, don(D), don(M), M]; return [uz(par[0], par[1]), alan(par), par.reduce((t, p, i) => t + uz(p, par[(i + 1) % 4]), 0)]; },
  (s) => { const sol = alan([[0, 0], [s.k, 0], [s.l, s.v], [s.m, s.H], [0, s.H]]), x = kok((t) => alan([[0, 0], [s.k, 0], [t, s.H], [0, s.H]]) - sol, 0, s.W * 3); return [sol, x, x - s.m]; },
  (s) => { const c = 25 * s.k, l = 15 * s.k; // C: A'ya ve B'ye uzaklığı, C açısı dik olacak biçimde
    const x = kok((t) => t * (t - c) + l * l - (c - t) * (c - t), c - l + 1e-9, c);
    const C = [x, Math.sqrt(l * l - (c - x) * (c - x))], D = [c - x, C[1]]; return [uz([0, 0], C), C[1], alan([[0, 0], [c, 0], C, D])]; },
  (s) => { const AC = Math.hypot(s.a, s.b), C = [AC, 0], Bx = (s.a * s.a) / AC, B = [Bx, -(s.a * s.b) / AC], x = (s.g * s.g - s.e * s.e + AC * AC) / (2 * AC), D = [x, Math.sqrt(s.g * s.g - x * x)]; const u = [-C[0], 0], v = [D[0] - C[0], D[1]]; return [uz([0, 0], C), (Math.acos((u[0] * v[0] + u[1] * v[1]) / (uz([0, 0], C) * uz(C, D))) * 180) / Math.PI, alan([[0, 0], B, C, D])]; },
];
S["yazili-mat-11-dortgen-alanlar"] = { parts: Object.fromEntries([0, 1, 2].map((j) => [j, (s) => yuv(YAZILI[s.kurgu - 1](s)[j], 3)])) };
module.exports = S;
