// Matematik · questions/matematik-11-trig-hata.js için bağımsız çözümler: kökler açı adımlanarak sayılır, doğru değerler
// öğrencinin hatalı sonucundan geriye doğru aranır ve trigonometrik değerler sayısal olarak hesaplanır.
"use strict";
const S = {};
const R = Math.PI / 180;
const yuv = (t, k = 6) => Math.round(t * 10 ** k) / 10 ** k;
const sn = (a) => Math.sin(a * R), cs = (a) => Math.cos(a * R);
const U = [[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [8, 15, 17], [15, 8, 17], [7, 24, 25], [24, 7, 25], [20, 21, 29], [21, 20, 29]];
const U2 = [[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [15, 8, 17], [8, 15, 17], [21, 20, 29], [20, 21, 29], [45, 28, 53], [28, 45, 53], [33, 56, 65], [56, 33, 65], [55, 48, 73], [48, 55, 73], [77, 36, 85], [36, 77, 85], [39, 80, 89], [80, 39, 89], [65, 72, 97], [72, 65, 97], [91, 60, 109], [60, 91, 109], [117, 44, 125], [44, 117, 125], [105, 88, 137], [88, 105, 137], [51, 140, 149], [140, 51, 149], [85, 132, 157], [132, 85, 157], [119, 120, 169], [120, 119, 169]];
// (90°, 180°) aralığında tek yönlü g için ikiye bölme
const ikiye = (g) => { let a = 90, b = 180; const i = Math.sign(g(a)); for (let k = 0; k < 80; k++) { const m = (a + b) / 2; if (Math.sign(g(m)) === i) a = m; else b = m; } return (a + b) / 2; };
const es = (a, b) => Math.abs(a - b) < 1e-9;
// [0, ust) aralığında g(x) = 0 köklerini 0,25° adımla tarar
const kokler = (g, ust) => { const K = []; for (let i = 0; i < ust * 4; i++) { const x = i / 4; if (Math.abs(g(x)) < 1e-9) K.push(x); } return K; };
const topla = (l) => l.reduce((t, x) => t + x, 0);
// u noktası için birim çemberde θ'yı verilen koşulla arar
const aci = (kosul, adim = 0.001) => { for (let a = 0; a < 360; a += adim) if (kosul(a)) return a; return NaN; };

S["mat-11-trig-hata-kolay"] = (s) => {
  if (s.kurgu === 1) { const d = [cs(180 + s.r), sn(180 + s.r)], o = [-sn(s.r), -cs(s.r)]; return yuv(Math.acos(d[0] * o[0] + d[1] * o[1]) / R, 4); }
  if (s.kurgu === 2) { let L = 0; const th = (s.d / 180) * 3; for (let i = 0; i < 1000; i++) L += (s.r * th) / 1000; return yuv(L, 4); }
  if (s.kurgu === 3) { let en = -1e9, az = 1e9; for (let x = 0; x < 360; x++) { const y = s.a * sn(x) + s.c; en = Math.max(en, y); az = Math.min(az, y); } return yuv((en - az) / 2); }
  if (s.kurgu === 4) { const bolme = (s.n * s.s) / s.s; return bolme * s.d; }
  if (s.kurgu === 5) { const K = []; for (let x = 0; x < 360; x++) if (es(cs(x), cs(s.a))) K.push(x); return K.filter((x) => x !== s.a)[0]; }
};
S["mat-11-trig-hata-orta"] = (s) => {
  if (s.kurgu === 1) { const [p, q, c] = U[s.i - 1]; const th = 360 - Math.acos(q / c) / R; return yuv(s.m * cs(th) + s.n * sn(th), 9); }
  if (s.kurgu === 2) { const yanlis = s.d * 180; const derece = yanlis / 180; return yuv((derece * R) / Math.PI, 9); }
  if (s.kurgu === 3) { let n = 0; for (let x = 0; x <= 360 * s.m * 4; x++) if (Math.abs(cs((s.b * x) / 4)) < 1e-9) n++; return n; }
  if (s.kurgu === 4) return yuv(s.q * sn(30) + s.p, 9);
  if (s.kurgu === 5) { const [, q, c] = U2[s.i - 1]; return yuv(sn(ikiye((a) => sn(a - 90) - q / c)), 9); }
};
S["mat-11-trig-hata-zor"] = (s) => {
  if (s.kurgu === 1) { const deg = [0.5, -0.5, Math.sqrt(3) / 2, -Math.sqrt(3) / 2][s.j - 1]; let t = 0; for (let i = 0; i < 360 * 120; i++) { const x = i / 120; if (Math.abs(sn(s.k * x) - deg) < 1e-9) t += x; } return yuv(t, 4); }
  if (s.kurgu === 2) { const fn = s.h === 1 ? sn : cs, a = [30, 45, 60][s.g - 1], c = Math.abs(s.h === 1 ? sn(a) : cs(a)); return yuv(topla(kokler((x) => fn(x) + c, 360 * s.n)), 4); }
  if (s.kurgu === 3) { const Ts = 360 / s.q, T = (Ts / 45) * 30, b = 360 / T, x = [30, 90, 150, 210, 270][s.t - 1] / (1.5 * s.q); return yuv(s.r * s.d + s.p * s.d * sn(b * x), 6); }
  if (s.kurgu === 4) { const S0 = (s.r * s.r * s.d) / 2, d = (2 * S0) / (s.r * s.r); let L = 0; for (let i = 0; i < d; i++) L += (s.r * 3) / 180; return yuv(2 * s.r + L, 4); }
  if (s.kurgu === 5) { const [p, q, c] = U2[s.i - 1], u = (p - q) / c, th = ikiye((a) => sn(a) + cs(a) - u); return yuv(Math.tan(th * R), 9); }
};
S["yazili-mat-11-trig-hata"] = { parts: (() => {
  const dogru = (s) => { for (let d = 0; d < 360; d++) if (s.m * d === s.m * s.d) return d; };
  const ref = (d) => Math.min(...[0, 180, 360].map((x) => Math.abs(d - x)));
  const a3 = (s) => [30, 45, 60][s.g - 1], K3 = (s) => { const c = -sn(a3(s)); return kokler((x) => sn(x) - c, 360 * s.n); };
  const th4 = (s) => { const [p, , c] = U[s.i - 1]; return 180 + Math.asin(p / c) / R; };
  return {
    0: (s) => yuv([() => dogru(s), () => { let en = -1e9, az = 1e9; for (let x = 0; x < 360; x += 0.5) { const y = s.c + s.a * sn(s.m * x); en = Math.max(en, y); az = Math.min(az, y); } return (en - az) / 2; }, () => K3(s)[0], () => cs(th4(s)), () => aci((T) => T > 0.5 && es(sn(30 * T), 0) && es(cs(30 * T), 1), 1) ][s.kurgu - 1](), 12),
    1: (s) => yuv([() => ref(s.d), () => { for (let T = 1; T <= 360; T++) { let ok = true; for (let x = 0; x < 360; x += 7) if (Math.abs(sn(s.m * (x + T)) - sn(s.m * x)) > 1e-9) { ok = false; break; } if (ok) return T; } }, () => K3(s).length, () => Math.tan(th4(s) * R), () => { let en = -1e9; for (let t = 0; t <= 24; t++) en = Math.max(en, s.c + s.a * sn(30 * t)); return en; }][s.kurgu - 1](), 12),
    2: (s) => yuv([() => 4 * cs(s.d) ** 2, () => s.c + s.a * sn(s.m * (30 / s.m)), () => topla(K3(s)), () => sn(th4(s)) + s.m * cs(th4(s)), () => { let a = 0; for (let i = 0; i < s.s; i++) a += 30; return s.c + s.a * sn(a); }][s.kurgu - 1](), 12),
  };
})() };
module.exports = S;
