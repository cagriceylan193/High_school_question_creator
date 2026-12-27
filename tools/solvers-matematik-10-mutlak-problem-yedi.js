// Matematik · questions/matematik-10-mutlak-problem-yedi.js için bağımsız çözümler: aday değerler taranır,
// grafikler nokta nokta örneklenir, havuz/yol/karışım küçük adımlarla benzetilir.
"use strict";
const S = {};
const yuv = (v) => Math.round(v * 1e6) / 1e6;
const esit = (a, b) => Math.abs(a - b) < 1e-6;
const tam = (ok, a, b) => { const o = []; for (let x = a; x <= b; x++) if (ok(x)) o.push(x); return o; };

S["mat-10-mutlak-orta-yedi"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return tam((x) => Math.abs(Math.abs(x - s.a) - s.b) <= s.c, -200, 200).length;
  if (k === 2) {
    const p = [s.y1, s.y2, s.y3, s.y4, s.y5];
    const f = (x) => { const i = Math.min(3, Math.floor((x + 6) / 3)); return p[i] + ((p[i + 1] - p[i]) * (x + 6 - 3 * i)) / 3; };
    const kok = (g) => { let n = 0, son = g(-6); for (let j = 1; j <= 12000; j++) { const y = g(-6 + j / 1000 + 1e-7 * (j < 12000)); if (son * y < 0) n++; son = y; } return n; };
    return kok((x) => Math.abs(f(x)) - s.k > 0 ? 1 : -1) + kok((x) => f(Math.abs(x)) - s.k);
  }
  if (k === 3) {
    for (let t10 = 0; t10 <= 4000; t10++) {
      const t = t10 / 120, en = s.n * (s.m + t) + (s.n - 1) * (s.q + s.s), mer = s.n * s.m + (s.n - 1) * s.q;
      if (esit(en - mer, s.B)) return yuv(t);
    }
    return NaN;
  }
  if (k === 4) return tam((x) => Math.abs(x - s.a) < Math.abs(x - s.b) && Math.abs(x - s.p) <= s.r, -100, 200).length;
  const n = 100000, d = s.c / n; let t = 0;
  for (let i = 0; i < n; i++) t += (Math.abs((i + 0.5) * d - s.a) + s.b) * d;
  return Math.round(t * 100) / 100;
};

const model = (s) => {
  const k = s.kurgu || 1;
  const u = [s.u1, s.u2, s.u3, s.u4, s.u5, s.u6];
  if (k === 1) {
    const uygun = tam((T) => Math.abs(T - s.m) <= s.d, -100, 100);
    let T = uygun[0], acik = true, dk = 0;
    do { T += acik ? s.up / 4 : -s.dn / 4; dk += 0.25; if (T >= uygun[uygun.length - 1]) acik = false; if (!acik && T <= uygun[0]) break; } while (dk < 1000);
    return [uygun[0], dk, u.filter((v) => !uygun.includes(v)).length];
  }
  if (k === 2) {
    const f = (x) => s.p * Math.abs(x - s.a) + s.q * Math.abs(x - s.b);
    let en = Infinity; for (let i = 0; i <= 3000; i++) en = Math.min(en, f(i / 100));
    return [f(s.a), yuv((f(s.a + 2) - f(s.a + 1))), yuv(en)];
  }
  if (k === 3) {
    const C = (t) => (t < s.t0 ? (s.t0 - t) * s.e : (t - s.t0) * s.g);
    let uz = 0; for (let i = -100000; i < 100000; i++) if (C(s.t0 + (i + 0.5) / 1000) <= s.W) uz++;
    return [C(s.t0 - s.z), C(s.t0 + s.z), yuv(uz / 1000)];
  }
  if (k === 4) {
    const kenar = tam((x) => Math.abs(x - s.s) <= s.e, 0, 200), alan = kenar.map((x) => x * x), mn = Math.min(...alan), mx = Math.max(...alan);
    return [4 * Math.max(...kenar), mx - mn, (mx + mn) / 2];
  }
  const sap = u.map((v) => Math.abs(v - s.m));
  return [sap.filter((d) => d <= s.t).length, yuv(sap.reduce((a, b) => a + b, 0) / 6), tam((kk) => sap.every((d) => d <= kk), 0, 100)[0]];
};

S["yazili-mat-10-mutlak-model-yedi"] = { parts: Object.fromEntries([0, 1, 2].map((i) => [i, (s) => model(s)[i]])) };

S["mat-10-problem-yargi-yedi"] = { statements: (s) => {
  const k = s.kurgu || 1, sec = (b, d, y) => (b === 1 ? d : y);
  if (k === 1) {
    const sure = (hiz) => 1 / hiz;
    const Tb = sec(s.s1, s.Tb, s.Tb + 1), Tu = sec(s.s2, s.Tu, s.Tu + 2), R = sec(s.s3, s.R, s.b - s.h);
    return [esit(Tb, sure(1 / s.a + 1 / s.b)), esit(Tu, sure(1 / s.a + 1 / s.b - 1 / s.c)), esit(s.h / s.a + R / s.b, 1)];
  }
  if (k === 2) {
    // konum dakika dakika benzetilir
    let x = 0, dur = 0, ilk = 0; const top = (s.t1 + s.m + s.t3) * 60;
    for (let n = 0; n < top; n++) { const h = n < s.t1 * 60 ? s.v1 : n < (s.t1 + s.m) * 60 ? 0 : s.v2; if (h === 0) dur++; x += h / 60; if (n === 59) ilk = x; }
    return [esit(ilk, sec(s.s1, s.v1, s.v1 + 10)), esit(dur / 60, sec(s.s2, s.m, s.t1)), esit(x / (top / 60), sec(s.s3, x / (top / 60), (s.v1 + s.v2) / 2))];
  }
  if (k === 3) {
    const tuz = (s.V1 * s.p) / 100 + (s.V2 * s.q) / 100, hac = s.V1 + s.V2;
    return [esit((100 * tuz) / hac, sec(s.s1, s.M, (s.p + s.q) / 2)), esit(tuz, sec(s.s2, s.tz, s.tz + 2)), esit((100 * tuz) / (hac + s.W), sec(s.s3, s.N, s.N + 5))];
  }
  if (k === 4) {
    const g = (x) => -(x - s.r) * (x - s.r - 2 * s.h), ad = tam((x) => g(x) > 0, 0, 100);
    let en = 0; for (let x = 0; x <= 100; x++) if (g(x) > g(en)) en = x;
    return [en === sec(s.s1, s.M, s.M + 1), g(en) === sec(s.s2, s.K, 2 * s.K), ad.length === sec(s.s3, 2 * s.h - 1, 2 * s.h + 1)];
  }
  const y1 = tam((y) => s.a + y === s.b + s.c + 2 * y, 0, 100)[0];
  return [y1 === sec(s.s1, s.t, s.t + 2), s.a - sec(s.s2, s.k, s.k + 1) === s.n * (s.b - sec(s.s2, s.k, s.k + 1)), [s.a, s.b, s.c].reduce((t, v) => t + v + 5, 0) === sec(s.s3, s.a + s.b + s.c + 15, s.a + s.b + s.c + 5)];
} };
module.exports = S;
