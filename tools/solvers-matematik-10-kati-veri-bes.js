// Matematik · questions/matematik-10-kati-veri-bes.js için bağımsız çözümler: hacim ve alanlar ince dilim toplamıyla,
// yargılar sayıların tek tek sayılmasıyla sınanır.
"use strict";
const S = {};
const yuv = (v) => Math.round(v * 1e3) / 1e3;
const N = 4000;
const dilim = (kesit, h) => { let t = 0; for (let i = 0; i < N; i++) t += kesit(((i + 0.5) / N) * h) * (h / N); return t; };
const yk = (a, b) => Math.abs(a - b) < 1e-6 * Math.max(1, Math.abs(a));

S["mat-10-kati-kolay-iki"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) return yuv(dilim((z) => (s.a * (1 - z / s.b)) * s.h, s.b));
  if (k === 2) { let alan = 0; for (let i = 0; i < 1000; i++) alan += ((2 * 3 * s.r) / 1000) * s.h; return yuv(alan); }
  if (k === 3) return yuv(Math.round(dilim((z) => s.a * (1 - z / s.h) * s.b * (1 - z / s.h), s.h) * 100) / 100);
  if (k === 4) return yuv(Math.round(dilim((z) => ((s.D / 2) * (1 - z / s.h)) ** 2, s.h) * 100) / 100);
  // yarım küre: enlem halkalarının alanları toplanır (π = 3)
  let alan = 0; for (let i = 0; i < N; i++) { const t = ((i + 0.5) / N) * (Math.PI / 2); alan += 2 * 3 * s.r * Math.cos(t) * s.r * (Math.PI / 2 / N); }
  return Math.round(alan * 100) / 100;
};

S["mat-10-kati-yargi-bes"] = { statements: (s) => {
  const k = s.kurgu || 1;
  if (k === 1) {
    const V = (r, h) => dilim(() => 3 * r * r, h), Y = (r, h) => 6 * r * h, T = (r) => 3 * r * r;
    const v = V(2 * s.r, s.h / 2) / V(s.r, s.h), y = Y(2 * s.r, s.h / 2) / Y(s.r, s.h), t = T(2 * s.r) / T(s.r);
    return [yk(v, s.s1 ? 2 : 1), yk(y, s.s2 ? 1 : 2), yk(t, s.s3 ? 4 : 2)];
  }
  if (k === 2) {
    const yuzler = [[s.a, s.b], [s.a, s.c], [s.a, s.c], [s.b, s.c], [s.b, s.c]], alan = yuzler.reduce((t, [p, q]) => t + p * q, 0);
    let hacim = 0; for (let x = 0; x < s.a; x++) for (let y = 0; y < s.b; y++) for (let z = 0; z < s.c; z++) hacim++;
    const atik = (s.a + 2 * s.c) * (s.b + 2 * s.c) - alan;
    return [(s.s1 ? s.a * s.b * s.c : 2 * s.a * s.b * s.c) === hacim, (s.s2 ? s.a * s.b + 2 * s.a * s.c + 2 * s.b * s.c : 2 * (s.a * s.b + s.a * s.c + s.b * s.c)) === alan, (s.s3 ? 4 * s.c * s.c : 2 * s.c * s.c) === atik];
  }
  if (k === 3) {
    const a = s.a, u = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]);
    const kosegen = u([0, 0, 0], [a, a, 0]) * u([0, 0, 0], [0, 0, a]), ucgen = u([a, 0, 0], [0, a, 0]);
    return [yk(kosegen, s.s1 ? a * a * Math.SQRT2 : 2 * a * a), yk(u([0, 0, 1], [a, 0, 1]) * u([0, 0, 1], [0, a, 1]), s.s2 ? a * a : (a * a) / 2), yk(ucgen, s.s3 ? a * Math.SQRT2 : a * Math.sqrt(3))];
  }
  if (k === 4) {
    const su = s.p * s.q * s.h0, kup = s.e ** 3, yeni = (su + kup) / (s.p * s.q), artis = yeni - s.h0;
    return [yk(s.s1 ? (s.e ** 3) / (s.p * s.q) : (2 * s.e ** 3) / (s.p * s.q), artis), ((2 * s.e) ** 3) / kup === (s.s2 ? 8 : 2), yeni * s.p * s.q - kup - su < 1e-6 && !!s.s3];
  }
  const V = (r, h) => dilim(() => 3 * r * r, h), Y = (r, h) => 6 * r * h;
  return [yk(V(s.b, s.a), s.s1 ? 3 * s.b * s.b * s.a : 3 * s.a * s.a * s.b), (Y(s.b, s.a) === Y(s.a, s.b)) === !!s.s2, (s.s3 ? 3 * s.a * s.a : 3 * s.b * s.b) === 3 * s.a * s.a];
} };

S["mat-10-veri-yargi-bes"] = { statements: (s) => {
  const k = s.kurgu || 1;
  const liste = (n, v) => Array.from({ length: n }, () => v);
  if (k === 1) {
    const o = [...liste(s.a, [1, 1]), ...liste(s.n1 - s.a, [1, 0]), ...liste(s.c, [0, 1]), ...liste(s.n2 - s.c, [0, 0])];
    const say = (f) => o.filter(f).length, var1 = say(([x]) => x === 1), yuk = say(([, y]) => y === 1);
    const yz = (100 * say(([x, y]) => x && y)) / var1, fark = Math.abs(yuk - (o.length - yuk)), sutun = Math.round((100 * s.a) / yuk);
    const r2 = (100 * say(([x, y]) => !x && y)) / say(([x]) => !x);
    return [yk(s.s1 ? s.p : sutun, yz), (s.s2 ? fark : fark + 4) === fark, (Math.abs(yz - r2) > 1e-9) === !!s.s3];
  }
  if (k === 2) {
    const es = [s.e1, s.e2, s.e3, s.e4, s.e5], P = es.map((e, i) => [i + 1, s.m * (i + 1) + s.n + e]);
    const ust = P.filter(([x, y]) => y > s.m * x + s.n).length, tahmin = s.n + s.m * s.x0;
    const egim = (s.n + s.m * 2) - (s.n + s.m);
    const boz = s.say >= 3 ? s.say - 1 : s.say + 1;
    return [(s.s1 ? s.m * s.x0 + s.n : s.m * s.x0 - s.n) === tahmin, (s.s2 ? s.say : boz) === ust, (s.s3 ? s.m : s.n) === egim];
  }
  if (k === 3) {
    const o = [...liste(s.a, [0, 1]), ...liste(s.N1 - s.a, [0, 0]), ...liste(s.c, [1, 1]), ...liste(s.N2 - s.c, [1, 0])];
    const say = (f) => o.filter(f).length, yg = say(([g, y]) => !g && y), gg = say(([g, y]) => g && y), oran = (100 * (yg + gg)) / o.length;
    const fazla = yg > gg;
    return [(s.s1 ? s.c : s.q) === gg, (s.s2 ? fazla : !fazla) === fazla, yk(s.s3 ? s.yz : s.ort, oran)];
  }
  if (k === 4) {
    const o = [...liste(s.a, "Ao"), ...liste(s.b, "Ay"), ...liste(s.c, "Bo"), ...liste(s.d, "By")], say = (t) => o.filter((x) => x === t).length;
    const A = (100 * say("Ao")) / (say("Ao") + say("Ay")), B = (100 * say("Bo")) / (say("Bo") + say("By")), ot = say("Ao") + say("Bo");
    const buyuk = A > B ? "A" : "B", iddia = s.s3 ? buyuk : buyuk === "A" ? "B" : "A";
    return [yk(s.s1 ? A : Math.round((100 * s.a) / (s.a + s.c)), A), (s.s2 ? ot : s.a + s.b) === ot, iddia === buyuk];
  }
  const genc = [s.a, s.b, s.c], adlar = ["roman", "bilim", "tarih"], en = adlar[genc.indexOf(Math.max(...genc))];
  const idd = s.s1 ? en : adlar[(adlar.indexOf(en) + 1) % 3];
  const satir = genc.reduce((t, v) => t + v, 0), roman = Math.round((100 * s.a) / (s.a + s.d));
  return [idd === en, (s.s2 ? s.a + s.b + s.c : s.a + s.b + s.c + s.d + s.e + s.g) === satir, (s.s3 ? Math.round((100 * s.a) / (s.a + s.d)) : Math.round((100 * s.a) / satir)) === roman];
} };

module.exports = S;
