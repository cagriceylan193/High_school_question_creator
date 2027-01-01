// Matematik · questions/matematik-11-ustel-duzenek.js için bağımsız çözümler: düzenek adım adım benzetilir, bilinmeyen denenir.
"use strict";
const S = {};
const ara = (a, b, kos) => { for (let x = a; x <= b; x++) if (kos(x)) return x; return NaN; };
// art arda çarpan uygulama
const kat = (bas, carpan, n) => { let v = bas; for (let i = 0; i < n; i++) v *= carpan; return v; };
const us2 = (v) => { let n = 0; while (v > 1.5) { v /= 2; n++; } return n; };

S["mat-11-ustel-duzenek-kolay"] = (s) => {
  if (s.kurgu === 1) return ara(0, 60, (n) => kat(kat(1, 2, s.p), 0.5, n) === kat(1, 2, s.q));
  if (s.kurgu === 2) return us2(kat(kat(1, 2, s.a), 4, s.b));
  if (s.kurgu === 3) return ara(0, 100, (n) => Math.abs(kat(Math.pow(2, s.i), Math.pow(2, 1 / s.m), n) - Math.pow(2, s.j)) < 1e-6);
  if (s.kurgu === 4) return ara(-50, 50, (x) => Math.abs(kat(1, 3, x + s.a) - kat(1, 9, s.b)) < 1e-6 * kat(1, 9, s.b));
  const f = (t) => kat(1, 2, t); return f(s.T - s.h) + s.c;
};
S["mat-11-ustel-duzenek-orta"] = (s) => {
  if (s.kurgu === 1) return ara(0, s.N, (k) => { let v = s.a; for (let i = 0; i < s.N; i++) v += i < k ? 3 : -2; return v === s.c; });
  if (s.kurgu === 2) {
    // ip noktaları: n kez katlanmış demetin ortası ip üzerinde hangi konumlara düşer
    for (let n = 1; n <= 12; n++) { const boy = s.L / Math.pow(2, n), kes = []; for (let i = 0; i < Math.pow(2, n); i++) kes.push(i * boy + boy / 2); const p = [0, ...kes, s.L], par = p.slice(1).map((x, i) => x - p[i]); if (Math.abs(Math.min(...par) - s.s) < 1e-9) return par.length; }
    return NaN;
  }
  if (s.kurgu === 3) { let n = 0; for (let x = 1; x <= 100; x++) if (Math.pow(4, x - s.a) < Math.pow(2, x + s.b) && Math.pow(3, x) > Math.pow(9, s.c)) n++; return n; }
  if (s.kurgu === 4) return ara(0, 100, (t) => kat(Math.pow(2, s.a), 4, t) === Math.pow(2, s.m) * kat(Math.pow(2, s.b), 2, t));
  for (let c = 0; c <= 500; c++) { const A = (s.u - c) / 2; if (A > 0 && A * 8 + c === s.w) return c; } return NaN;
};
S["mat-11-ustel-duzenek-zor"] = (s) => {
  if (s.kurgu === 1) return ara(0, 12, (b) => { let delik = 0, kat_ = 1; for (let i = 0; i < s.a; i++) kat_ *= 2; delik += s.p * kat_; for (let i = 0; i < b; i++) kat_ *= 2; return delik + s.q * kat_ === s.H; });
  if (s.kurgu === 2) { const cikis = []; let g = Math.pow(2, s.n); for (let k = 1; k <= s.n; k++) { g /= 2; cikis[k] = g; } return ara(1, s.n - s.d, (x) => cikis[x] + cikis[x + s.d] === s.S); }
  if (s.kurgu === 3) { const h = ara(0, 20, (h) => s.C - Math.pow(2, h) === s.S); return ara(0, 100, (t) => Math.pow(2, h - t) < Math.pow(2, -s.m)); }
  if (s.kurgu === 4) return ara(0, 20, (a) => { let v = 1; for (let i = 0; i < a; i++) v += v; v += s.m; for (let i = 0; i < s.b; i++) v += v; return v === s.N; });
  let n = 0, u = s.s; for (;;) { u += s.p; if (u > s.M) return n; n++; u -= s.q; }
};
const y = [
  (s) => { let c = 0, v = Math.pow(2, s.a); for (let i = 0; i < s.c; i++) v *= 2; const dongu = (b) => { let x = b, n = 0; while (x < Math.pow(2, s.T)) { x *= 2; n++; } return n; }; const K = dongu(Math.pow(2, s.a)); for (let e = 0; e <= 40; e++) if (dongu(Math.pow(2, e)) === K - s.d) c = Math.pow(2, e) / Math.pow(2, s.a); return [us2(v), K, c]; },
  (s) => {
    const yanik = (m, t) => Math.floor(t / Math.pow(2, m - 1)) % 2 === 1;
    const periyot = ara(1, 1000, (P) => { for (let t = 0; t < 300; t++) if (yanik(s.k, t) !== yanik(s.k, t + P)) return false; return true; });
    let say = 0; for (let t = 1; t < Math.pow(2, s.N); t++) if (yanik(s.j, t) && !yanik(s.j, t - 1)) say++;
    return [periyot, say, ara(0, 2000, (t) => yanik(s.a, t) && yanik(s.b, t))];
  },
  (s) => {
    const agir = []; for (let i = 0; i < s.n; i++) agir.push(i ? 2 * agir[i - 1] : 1);
    let ust = 0; for (let m = 0; m < 1 << s.n; m++) { let t = 0, e = 0; for (let i = 0; i < s.n; i++) if (m & (1 << i)) { t += agir[i]; e += i; } if (t === s.m) ust = e; }
    const tartar = (k) => { const h = new Set([0]); for (let i = 0; i < k; i++) for (const v of [...h]) h.add(v + Math.pow(2, i)); for (let q = 1; q <= s.Q; q++) if (!h.has(q)) return false; return true; };
    return [Math.max(...agir), ust, ara(1, 14, tartar)];
  },
  (s) => { const h = ara(0, 30, (h) => Math.pow(2, s.p - h) + s.k === s.V), L = (t) => Math.pow(2, t - h) + s.k; return [h, L(s.q), ara(0, 60, (t) => L(t) === s.W)]; },
  (s) => { const kuvvet = (m) => kat(s.W, 0.5, m); return [kuvvet(s.n), kat(s.h, 2, s.n), ara(0, 20, (m) => kuvvet(m) <= s.F)]; },
];
S["yazili-mat-11-ustel-duzenek"] = { parts: { 0: (s) => y[s.kurgu - 1](s)[0], 1: (s) => y[s.kurgu - 1](s)[1], 2: (s) => y[s.kurgu - 1](s)[2] } };
module.exports = S;
