// Matematik · questions/matematik-10-trig-kati-uc.js için bağımsız çözümler: üçgenler koordinat düzleminde kurulup
// uzunluk/alan ölçülür, hacimler ince dilimlerle toplanır, fonksiyon yargıları değerleri tek tek hesaplayarak sınanır.
"use strict";
const S = {};
const yuv = (v) => Math.round(v * 1e6) / 1e6;
const uz = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const ikiye = (g, a, b) => { for (let i = 0; i < 100; i++) { const m = (a + b) / 2; if (g(a) * g(m) <= 0) b = m; else a = m; } return yuv((a + b) / 2); };

S["mat-10-trig-orta-uc"] = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) {
    const al = Math.asin(s.p / s.q), alan = (bd) => { const P = [[-s.d / 2, 0], [(-bd / 2) * Math.cos(al), (-bd / 2) * Math.sin(al)], [s.d / 2, 0], [(bd / 2) * Math.cos(al), (bd / 2) * Math.sin(al)]]; let t = 0; P.forEach((p, i) => { const q = P[(i + 1) % 4]; t += p[0] * q[1] - q[0] * p[1]; }); return Math.abs(t) / 2; };
    return ikiye((bd) => alan(bd) - s.S, 0.001, 100000);
  }
  if (k === 2) {
    // C tepesinin yüksekliği iki telden de aynıdır
    return ikiye((ac) => ac * (s.p / s.q) - s.a * (s.r / s.w), 0, 100000);
  }
  if (k === 3) { const al = Math.acos(s.cp / s.cq); return yuv(uz([s.a * Math.cos(al), s.a * Math.sin(al)], [s.b, 0])); }
  if (k === 4) {
    // BC kirişini gören merkez açının yarısı A açısına eşittir
    const al = Math.asin(s.p / s.q);
    return ikiye((R) => uz([R * Math.cos(-Math.PI / 2 - al), R * Math.sin(-Math.PI / 2 - al)], [R * Math.cos(-Math.PI / 2 + al), R * Math.sin(-Math.PI / 2 + al)]) - s.a, 0.001, 100000);
  }
  return ikiye((x) => x * (s.p / s.q) - (s.g + s.Hp), 0, 100000);
};

// dönel/prizma hacmi: kesit alanını yükseklik boyunca topla (Simpson)
const hacim = (alan, h) => { const n = 200, d = h / n; let t = 0; for (let i = 0; i <= n; i++) t += (i === 0 || i === n ? 1 : i % 2 ? 4 : 2) * alan(i * d); return (t * d) / 3; };
const coz = (s) => {
  const k = s.kurgu || 1;
  if (k === 1) {
    const sil = hacim(() => 3 * s.r * s.r, s.h), huni = hacim((z) => 3 * ((s.r * z) / s.c) ** 2, s.c);
    return [() => yuv(sil), () => yuv(huni), () => yuv((sil + huni) / s.q), () => yuv(2 * 3 * s.r * s.h)];
  }
  if (k === 2) {
    const y = s.a / 2, l = uz([0, s.h], [y, 0]), yuz = (s.a * l) / 2;
    return [() => yuv(l), () => yuv(4 * yuz), () => Math.round(hacim((z) => (s.a * (1 - z / s.h)) ** 2, s.h)), () => yuv(4 * yuz * s.n)];
  }
  if (k === 3) {
    const L = 2 * s.r * s.n, W = 2 * s.r * s.m, H = 2 * s.r, kutu = L * W * H;
    const kure = hacim((z) => 3 * (s.r * s.r - (z - s.r) ** 2), H);
    let top = 0; for (let i = 0; i < s.n; i++) for (let j = 0; j < s.m; j++) top += kure;
    return [() => kutu, () => yuv(top), () => { let a = 0; const N = 2000; for (let i = 0; i < N; i++) { const th = ((i + 0.5) * Math.PI) / N; a += 2 * 3 * s.r * Math.sin(th) * s.r * (Math.PI / N); } return Math.round(a); }, () => 2 * (L * W + L * H + W * H)];
  }
  if (k === 4) {
    const su = (h) => hacim((z) => 3 * ((s.R * z) / s.H) ** 2, h);
    const bardak = Math.round(su(s.H));
    let n = 0, kalan = s.V * 1000; while (kalan >= bardak) { kalan -= bardak; n++; }
    return [() => bardak, () => yuv(su(s.H / 2)), () => n, () => kalan];
  }
  const vol = () => hacim(() => s.a * s.a, s.p) + hacim(() => s.b * s.b, s.h);
  let acik = 0; for (let i = 0; i < s.a * 2; i++) for (let j = 0; j < s.a * 2; j++) { const x = (i + 0.5) / 2 - s.a / 2, y = (j + 0.5) / 2 - s.a / 2; if (Math.max(Math.abs(x), Math.abs(y)) > s.b / 2) acik += 0.25; }
  return [() => yuv(vol()), () => yuv(3 * vol()), () => yuv(acik), () => yuv(acik + s.b * s.b + 4 * s.a * s.p + 4 * s.b * s.h)];
};
S["yazili-mat-10-kati-model"] = { parts: Object.fromEntries([0, 1, 2, 3].map((i) => [i, (s) => coz(s)[i]()])) };

const PF = [[2, 4, 6, 1, 3, 5], [3, 1, 5, 6, 2, 4], [4, 6, 2, 5, 1, 3], [5, 3, 1, 2, 6, 4], [6, 5, 4, 3, 2, 1], [2, 5, 1, 6, 4, 3]];
const PG = [[3, 5, 2, 6, 1, 4], [6, 4, 1, 3, 5, 2], [2, 6, 5, 1, 4, 3], [4, 1, 6, 2, 3, 5], [5, 2, 4, 6, 3, 1], [1, 3, 6, 5, 2, 4]];
S["mat-10-fonksiyon-yargi-uc"] = { statements: (s) => {
  const k = s.kurgu || 1, say = (b, yanlis, dogru) => (b === 1 ? dogru : yanlis);
  if (k === 1) {
    const f = (x) => PF[s.i - 1][x - 1], g = (x) => PG[s.j - 1][x - 1];
    let ti = 0; for (let x = 1; x <= 6; x++) if (f(x) === s.z) ti = x;
    const iddia = (flag, v) => (flag === 1 ? v : (v % 6) + 1);
    return [iddia(s.s1, f(g(s.u))) === f(g(s.u)), iddia(s.s2, g(f(s.w))) === g(f(s.w)), iddia(s.s3, ti) === ti];
  }
  if (k === 2) {
    const f = (x) => s.m * x + s.n, inv = (y) => ikiye((x) => f(x) - y, -1000, 1000);
    const c = f(f(0)), kes = ikiye((x) => f(x) - inv(x), -100, 100);
    return [Math.abs(inv(s.m * s.t + s.n) - (s.t + 1 - s.s1)) < 1e-6, f(f(1)) === s.m * s.m + s.m * s.n + s.n * s.s2 && c === s.m * s.n + s.n * s.s2, Math.abs(kes - (1 - 2 * s.s3) * s.w) < 1e-6];
  }
  if (k === 3) {
    const sag = (x) => (x <= 2 ? (s.p * x) / 2 : s.p + ((s.q - s.p) * (x - 2)) / 3), f = (x) => (x < 0 ? -sag(-x) : sag(x)), g = (x) => x * f(x);
    const cift = [1, 2.5, 4].every((x) => Math.abs(g(-x) - g(x)) < 1e-9), tek = [1, 2.5, 4].every((x) => Math.abs(g(-x) + g(x)) < 1e-9);
    return [Math.abs(f(-2) + f(5) - (s.q - s.p + (1 - s.s1) * 2 * s.p)) < 1e-9, say(s.s2, tek, cift), Math.abs(f(say(s.s3, 5, -5)) + s.q) < 1e-9];
  }
  if (k === 4) {
    const f = (x) => (x < 0 || x > 6 ? NaN : x <= 2 ? (s.h * x) / 2 : x <= 4 ? s.h : (s.h * (6 - x)) / 2), g = (x) => -f(x - s.a) + s.b;
    const tanim = []; let en = -Infinity; for (let i = -100; i <= 200; i++) { const x = i / 10; if (!Number.isNaN(g(x))) { tanim.push(x); en = Math.max(en, g(x)); } }
    const lo = say(s.s3, -s.a, s.a), hi = say(s.s3, 6 - s.a, s.a + 6);
    return [Math.abs(g(s.a + 2) - (s.b - s.h + (1 - s.s1) * 2 * s.h)) < 1e-9, Math.abs(en - (s.b + (1 - s.s2) * s.h)) < 1e-9, tanim[0] === lo && tanim[tanim.length - 1] === hi];
  }
  let ilk = NaN; for (let x = -50; x <= 50; x++) if (!Number.isNaN(Math.sqrt(x - s.a))) { ilk = x; break; }
  const inv = ikiye((x) => Math.sqrt(x - s.a) + s.b - (s.b + s.c), s.a, s.a + 1000);
  const g = (x) => (s.m * x + s.r) / (x - s.e), eksik = say(s.s3, s.e, s.m);
  let ulasilir = false; if (eksik !== s.m) { const x = (s.r + eksik * s.e) / (eksik - s.m); ulasilir = Math.abs(g(x) - eksik) < 1e-9; }
  return [ilk === say(s.s1, s.b, s.a), Math.abs(inv - (s.a + s.c * s.c + (1 - s.s2) * (s.c - s.c * s.c))) < 1e-6, !ulasilir];
} };
module.exports = S;
