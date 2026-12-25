// Matematik · Maarif 11 bileşke ve fonksiyonlarda dört işlem (questions/matematik-11-fonksiyon.js) için bağımsız çözümler:
// fonksiyonları JavaScript işlevi olarak kurup uygular, bilinmeyenleri tam sayıları tek tek deneyerek bulur,
// tanım kümelerini tam sayıları tarayarak sayar.
"use strict";
const S = {};
const eq = (x, y) => Math.abs(x - y) < 1e-9;
const dene = (f, alt = -200, ust = 200) => { for (let i = alt; i <= ust; i++) if (f(i)) return i; return NaN; };
const dene2 = (f) => { for (let i = -400; i <= 400; i++) if (f(i / 2)) return i / 2; return NaN; }; // yarım adımlarla
const bilesk = (f, g) => (x) => f(g(x));
S["mat-11-bileske-deger"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return bilesk((x) => s.a * x + s.b, (x) => x * x - s.c)(s.k);
  if (k === 2) return bilesk((x) => x * x - s.c, (x) => s.a * x + s.b)(s.k);
  if (k === 3) { const f = { 1: s.p, 2: s.q, 3: s.r }, g = { 1: 3, 2: 1, 3: 2 }; return f[g[1]] + f[g[2]]; }
  if (k === 4) { const f = (x) => x - (x * s.p) / 100, g = (x) => x + (x * 20) / 100; return Math.round(g(f(s.E)) * 1e6) / 1e6; }
  const sf = (t) => s.v * t, y = (d) => (d / 100) * s.L; return Math.round(y(sf(s.t)) * 1e6) / 1e6;
};
S["mat-11-bileske-bilinmeyen"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return dene((m) => [0, 1, 5].every((x) => eq(s.a * (x + m) + s.b, s.a * x + s.R)));
  if (k === 2) return dene((m) => [0, 1, -3, 7].every((x) => eq(s.a * (s.c * x + m) + s.b, s.c * (s.a * x + s.b) + m)));
  if (k === 3) {
    // g(x) = u x + v olsun; f(g(x)) = A x + B olacak şekilde u, v aranır
    for (let u = -20; u <= 20; u++) for (let v = -60; v <= 60; v++)
      if ([0, 1, 2].every((x) => eq(s.a * (u * x + v) + s.b, s.A * x + s.B))) return u * s.k + v;
    return NaN;
  }
  if (k === 4) { const x = dene((t) => t + s.c === s.k); return s.a * x + s.R; }
  for (let a = 1; a <= 20; a++) for (let b = -60; b <= 60; b++)
    if ([0, 1, 2].every((x) => eq(a * (a * x + b) + b, s.A * x + s.B))) return a * s.k + b;
  return NaN;
};
S["mat-11-bileske-ters"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return dene((t) => s.a * (s.c * t + s.d) + s.b === s.R);
  if (k === 2) { const f = [null, s.f1, s.f2, s.f3, s.f4]; const u = dene((t) => t >= 1 && t <= 4 && f[t] === s.k, 1, 4); return s.m * u + s.n; }
  if (k === 3) return dene((x) => x > 0 && x * x - s.q - s.p === 0, 1);
  if (k === 4) return dene((t) => s.c * (s.a * t) + s.F === s.R, 0, 1000);
  return dene2((x) => eq((x * x) + s.p, (x + s.p) * (x + s.p)));
};
S["mat-11-fonk-dort-islem"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { const f = (x) => x * x - s.a, g = (x) => s.b * x + s.c; return f(s.k) + g(s.k); }
  if (k === 2) { const f = (x) => x + s.a, g = (x) => x - s.b; return f(s.k) * g(s.k); }
  if (k === 3) { const z = []; for (let x = -100; x <= 100; x++) if (x * x - s.p * s.p === 0) z.push(x); return z.reduce((p, q) => p * q, 1); }
  if (k === 4) return dene((x) => s.a * x + s.b - (s.c * x + s.d) === 0);
  const G = (x) => s.p * x, H = (x) => s.c * x + s.F; return G(s.n) - H(s.n);
};
S["mat-11-fonk-islem-tanim"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) { let n = 0; for (let x = -100; x <= 100; x++) if (x - s.a >= 0 && s.b - x >= 0) n++; return n; }
  if (k === 2) { let n = 0; for (let x = 1; x <= 100; x++) if (s.b - x >= 0 && x !== s.c) n++; return n; }
  if (k === 3) { let t = 0; for (let x = -100; x <= 100; x++) if (x * x - s.S * x + s.P === 0) t += x; return t; }
  if (k === 4) { const f = (x) => ((s.P * x + s.Q) + (s.U * x + s.V)) / 2; return f(s.k); }
  return dene((t) => s.A0 + s.a * t === s.B0 - s.b * t, 0, 1000);
};
module.exports = S;
