// Matematik · questions/matematik-11-log-surec.js için bağımsız çözümler: süreçler adım adım yürütülür, hedefler
// deneyerek ya da büyük tam sayılarla sayılarak bulunur.
"use strict";
const S = {};
// koşul ilk kez sağlanan n
const ilk = (kosul, n = 0) => { while (!kosul(n)) { n++; if (n > 100000) return NaN; } return n; };
const B = (x) => BigInt(x);

S["mat-11-log-surec-kolay"] = (s) => {
  if (s.kurgu === 1) { let w = s.w, h = s.h; const hedef = s.w * s.h * Math.pow(s.b, 2 * s.n); return ilk((n) => (s.w * Math.pow(s.b, n)) * (s.h * Math.pow(s.b, n)) >= hedef); }
  if (s.kurgu === 2) return ilk((n) => s.d * (Math.log(n + 2) / Math.log(s.b)) > s.d * s.k + 1e-9);
  if (s.kurgu === 3) { let e = Math.pow(2, s.k), n = 0; while (e > 1) { e /= 2; n++; } return n; }
  if (s.kurgu === 4) { const hedef = B(Math.pow(s.b, s.p)) ** B(s.t), c = B(Math.pow(s.b, s.q)); let x = 1n, n = 0; while (x < hedef) { x *= c; n++; } return n; }
  return ilk((N) => N * Math.pow(Math.pow(2, s.r), s.t) >= Math.pow(2, s.g), 1);
};
S["mat-11-log-surec-orta"] = (s) => {
  if (s.kurgu === 1) { const K = (t) => B(2) ** B(s.r * t), L = (t) => B(2) ** B(s.s * (t - s.d)); return ilk((t) => t >= s.d && L(t) >= K(t), 0); }
  if (s.kurgu === 2) {
    const P = s.c * Math.pow(s.b, s.p), Q = s.c * Math.pow(s.b, s.q), hedef = s.c * Math.pow(s.b, s.w), k = Math.sqrt(Q / P);
    let g = Q, n = s.q; while (g < hedef - 1e-6) { g *= k; n++; } return n;
  }
  if (s.kurgu === 3) { const cikis = (u) => { for (let i = 0; i < 3; i++) u = 2 * u - 1; return u; }; return ilk((u) => cikis(u) === 8 * s.w + 1, -50); }
  if (s.kurgu === 4) { const hedef = s.a * s.h + s.c * (s.T - s.h); for (let w = 0; w <= s.T; w++) { let e = 0; for (let i = 0; i < s.T; i++) e += i < w ? s.a : s.c; if (e === hedef) return w; } return NaN; }
  const eski = B(Math.pow(2, s.m)) ** B(s.L) * B(2) ** B(s.m * s.k); return ilk((n) => B(Math.pow(2, s.m)) ** B(n) >= eski);
};
S["mat-11-log-surec-zor"] = (s) => {
  if (s.kurgu === 1) { let e = s.p, t = 0, ikinci = 0; const oran = ((s.m + 2 * s.s) - s.m) / 2; while (e < s.n) { e += e < s.m ? s.r : oran; t++; } return t; }
  if (s.kurgu === 2) { let x = B(s.a), n = 0; while (x.toString().length <= s.D) { x *= x; n++; } return n; }
  if (s.kurgu === 3) {
    const K = (t) => s.A + s.r * (t - 2), L = (t) => s.A + s.G + s.s * (t - 2);
    return ilk((t) => K(t) - L(t) >= s.k, 0);
  }
  if (s.kurgu === 4) { let en = Infinity; for (let a = 0; a <= 25; a++) for (let b = 0; b <= 25; b++) if (Math.pow(4, a) * Math.pow(8, b) >= Math.pow(2, s.N)) en = Math.min(en, a * s.p + b * s.q); return en; }
  return ilk((t) => B(s.c) * B(s.a) ** B(t) > B(s.c * s.M) * B(s.b) ** B(t));
};
S["yazili-mat-11-log-surec"] = { parts: {
  0: (s) => {
    if (s.kurgu === 1) { let km = s.s * Math.pow(2, s.m); for (let i = 0; i < s.j; i++) km /= 2; return km; }
    if (s.kurgu === 2) return Math.round(Math.pow(Math.pow(2, s.g + 3 * s.r) / Math.pow(2, s.g), 1 / 3));
    if (s.kurgu === 3) return (B(Math.pow(2, s.m)) ** B(s.L)).toString(2).length - 1;
    if (s.kurgu === 4) { let a = s.a0; for (let i = 0; i < s.d; i++) a *= 4; return a; }
    return Math.round(1 / Math.pow(1 / s.d, 2));
  },
  1: (s) => {
    if (s.kurgu === 1) return ilk((n) => s.s * Math.pow(2, s.m) / Math.pow(2, n) <= s.s);
    if (s.kurgu === 2) { let N = Math.pow(2, s.g); N /= Math.pow(2, s.r); return N; }
    if (s.kurgu === 3) { const toplam = B(Math.pow(2, s.m)) ** B(s.L); return Number(toplam / (B(2) ** B(s.c))); }
    if (s.kurgu === 4) return ilk((t) => s.a0 * Math.pow(4, t) >= s.a0 * Math.pow(2, s.j) * Math.pow(2, t));
    return ilk((n) => Math.pow(s.d, n) >= Math.pow(s.d, s.k));
  },
  2: (s) => {
    if (s.kurgu === 1) return ilk((n) => s.s * Math.pow(2, s.m) / Math.pow(4, n) <= s.s);
    if (s.kurgu === 2) { const okuma = (t) => s.g + s.r * (t - 1); return ilk((t) => okuma(t) >= s.g + s.r * (s.h - 1), 1); }
    if (s.kurgu === 3) return ilk((n) => B(Math.pow(2, s.m)) ** B(n) >= B(2) ** B(s.T + s.c), 1);
    if (s.kurgu === 4) return ilk((t) => s.a0 * Math.pow(4, t) >= Math.pow(2, s.k) * s.a0 * Math.pow(2, s.j) * Math.pow(2, t));
    return ilk((n) => B(s.d) ** B(n) > B(10) ** B(s.z));
  },
} };
module.exports = S;
