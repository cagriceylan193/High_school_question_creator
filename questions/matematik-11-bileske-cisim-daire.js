// MATEMATİK · 11. ve 12. sınıf (Maarif MAT.11 Fonksiyon, MAT.12 Katı cisimler ve Geometri): bileşke fonksiyon
// denklemi, iç içe katı cisimler ve boyalı bölge alanı (şekilli) (#301). Kalıplar zor düzeydedir; her kurgunun
// kendi düzeneği ve şekli vardır. Metinler bu proje için özgün olarak yazılmıştır;
// tools/solvers-matematik-11-bileske-cisim-daire.js cevapları deneme, dilimleyerek toplama ve koordinatta ölçme
// ile bağımsız olarak hesaplar.
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const S = (tr, en, de) => ({ tr, en, de });
  const distinct = (exprs) => {
    const out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(1000000 * (${exprs[i]})) != round(1000000 * (${exprs[j]}))`);
    return out;
  };
  const ANS = ["x", "d1", "d2", "d3", "d4"];
  const POS = ANS.map((v) => `${v} > 0`);
  const K = (vars, where, text, steps, extra) => ({ vars, where: [...POS, ...distinct(ANS), ...where], answer: "x", unit: "", decimals: 1, distractors: ["d1", "d2", "d3", "d4"], text, steps, ...(extra || {}) });
  const L = (f, tr, en, de) => f.t({ tr, en, de });


  // ---------- şekil yardımcıları ----------
  const yaz = (f, s, x, y, m, o = {}) => s.add(f.text(x, y, m, { size: 11, cls: "b", halo: true, ...o }));
  // yay noktaları (derece; matematik yönü, y yukarı)
  const yay = (cx, cy, R, a1, a2, n = 48) => Array.from({ length: n + 1 }, (_, i) => { const a = ((a1 + ((a2 - a1) * i) / n) * Math.PI) / 180; return [cx + R * Math.cos(a), cy - R * Math.sin(a)]; });
  const makine = (f, s, y, ad) => { s.add(f.rect(80, y, 160, 34, "obj", 6), f.text(160, y + 17, ad, { size: 12, cls: "b" })); };

  const SEKIL = {
    "mat-11-bileske-denklem": [
      (v, f) => {
        const s = f.svg(320, 214), X = [50, 160, 270], Y = (i) => 58 + i * 36;
        const A = [1, 2, 3, 4], B = [5, 6, 7, 8], C = [v.w, v.w + 3, v.w + 6, v.w + 9], g = [v.g1, v.g2, v.g3, v.g4], fz = [v.f1, v.f2, v.f3, v.f4];
        [["A", A], ["B", B], ["C", C]].forEach(([ad, l], k) => { s.add(f.rect(X[k] - 24, 34, 48, 156, "ghost", 22)); yaz(f, s, X[k], 20, ad, { size: 13 }); l.forEach((e, i) => s.add(f.text(X[k], Y(i), f.n(e), { size: 12, cls: "b" }))); });
        g.forEach((h, i) => s.add(f.arrow(X[0] + 12, Y(i), X[1] - 12, Y(h - 1), "thin", 7)));
        fz.forEach((h, i) => s.add(f.arrow(X[1] + 12, Y(i), X[2] - 12, Y(h - 1), "thin", 7)));
        yaz(f, s, 105, 34, "g"); yaz(f, s, 215, 34, "f");
        yaz(f, s, 160, 204, "(f∘g)(x) = " + f.n(v.c) + ",  x = ?", { size: 12 });
        return s;
      },
      (v, f) => {
        const s = f.svg(320, 130), satir = [["x", "1", "2", "3", "4", "5"], ["f(x)", ...[v.f1, v.f2, v.f3, v.f4, v.f5].map((e) => f.n(e))], ["g(x)", ...[v.g1, v.g2, v.g3, v.g4, v.g5].map((e) => f.n(e))]];
        s.add(f.table(16, 12, [58, 46, 46, 46, 46, 46], 30, satir));
        yaz(f, s, 160, 118, "(f∘g)(x) = " + f.n(v.c) + ",  x = ?", { size: 12 });
        return s;
      },
      (v, f) => {
        const s = f.svg(320, 250), x0 = 46, y0 = 212, ymax = v.y3 + 1, X = (x) => x0 + x * 30, Y = (y) => y0 - (y * 186) / ymax;
        for (let x = 1; x <= 8; x++) { s.add(f.line(X(x), y0, X(x), Y(ymax), "grid")); s.add(f.text(X(x), y0 + 13, f.n(x), { size: 10 })); }
        for (let y = 1; y <= ymax; y++) { s.add(f.line(x0, Y(y), X(8), Y(y), "grid")); if (y % 2 === 0) s.add(f.text(x0 - 7, Y(y), f.n(y), { size: 10, a: "end" })); }
        s.add(f.arrow(x0, y0, 304, y0, "thin"), f.arrow(x0, y0, x0, 12, "thin"), f.text(x0 - 7, y0 + 13, "0", { size: 10, a: "end" }));
        const P = [[0, v.b], [2, v.y1], [6, v.y2], [8, v.y3]].map(([x, y]) => [X(x), Y(y)]);
        s.add(f.polyline(P, "plot")); for (const p of P) s.add(f.dot(p[0], p[1]));
        yaz(f, s, 306, y0 - 12, "x", { a: "end" }); yaz(f, s, x0 + 10, 14, "y = f(x)", { a: "start" });
        return s;
      },
      (v, f) => {
        const s = f.svg(320, 236);
        yaz(f, s, 160, 16, L(f, "giriş x = ?", "input x = ?", "Eingabe x = ?"), { size: 12 });
        s.add(f.arrow(160, 28, 160, 56), f.arrow(160, 90, 160, 134), f.arrow(160, 168, 160, 204));
        makine(f, s, 56, "G: g(x) = " + f.n(2) + "x + " + f.n(v.b)); makine(f, s, 134, "F: f(x) = x² − " + f.n(v.dd));
        yaz(f, s, 160, 220, L(f, "çıktı: ", "output: ", "Ausgabe: ") + f.n(v.c), { size: 12 });
        return s;
      },
      (v, f) => {
        const s = f.svg(320, 232), K0 = 170, p = (v.w * K0) / v.kn, x0 = 75, y0 = 34;
        s.add(f.rect(x0, y0, K0, K0, "liq2"), f.rect(x0, y0, K0, K0, "ln"), f.rect(x0 + p, y0 + p, K0 - 2 * p, K0 - 2 * p, "obj"));
        yaz(f, s, 160, 18, L(f, "toplam alan ", "total area ", "Gesamtfläche ") + f.n(v.c) + " cm²", { size: 12 });
        yaz(f, s, 160, y0 + K0 / 2, "x = ?", { size: 13 });
        s.add(f.line(x0 + K0 + 10, y0, x0 + K0 + 10, y0 + p, "thin"), f.line(x0 + K0 + 5, y0, x0 + K0 + 15, y0, "thin"), f.line(x0 + K0 + 5, y0 + p, x0 + K0 + 15, y0 + p, "thin"));
        yaz(f, s, x0 + K0 + 20, y0 + p / 2, f.n(v.w) + " cm", { a: "start" });
        yaz(f, s, 160, 220, L(f, "f: kenar → alan", "f: side → area", "f: Seite → Fläche"), { cls: "mut" });
        return s;
      },
    ],
    "mat-12-ic-ice-cisim": [
      (v, f) => {
        const s = f.svg(320, 226), k = Math.min(200 / (2 * v.Rb), 130 / v.h), R = v.Rb * k, r = v.rk * k, H = v.h * k, cx = 140, y1 = 45, y2 = y1 + H;
        s.add(f.poly([[cx - R, y1], [cx + R, y1], [cx + r, y2], [cx - r, y2]], "liq"), f.poly([[cx - R, y1], [cx + R, y1], [cx + r, y2], [cx - r, y2]], "ln"));
        s.add(f.line(cx, y1, cx + R, y1, "dash"), f.line(cx, y2, cx + r, y2, "dash"), f.dot(cx, y1, 2.5), f.dot(cx, y2, 2.5));
        yaz(f, s, cx + R / 2, y1 - 11, f.n(v.Rb) + " cm"); yaz(f, s, cx + r / 2, y2 + 13, f.n(v.rk) + " cm");
        yaz(f, s, cx + (R + r) / 2 + 10, (y1 + y2) / 2 + 4, f.n(v.l) + " cm", { a: "start" });
        yaz(f, s, 160, 214, L(f, "hacim = ?", "volume = ?", "Volumen = ?"), { size: 12 });
        return s;
      },
      (v, f) => {
        const s = f.svg(320, 246), k = Math.min(220 / (2 * v.Rb), 160 / v.h), R = v.Rb * k, H = v.h * k, q = v.rho * k, cx = 170, y2 = 186, y1 = y2 - H;
        s.add(f.poly([[cx - R, y2], [cx + R, y2], [cx, y1]], "obj"), f.circle(cx, y2 - q, q, "liq"), f.circle(cx, y2 - q, q, "ln"));
        s.add(f.line(cx - R - 14, y1, cx - R - 14, y2, "thin"), f.line(cx - R - 19, y1, cx - R - 9, y1, "thin"), f.line(cx - R - 19, y2, cx - R - 9, y2, "thin"));
        yaz(f, s, cx - R - 20, (y1 + y2) / 2, f.n(v.h) + " cm", { a: "end" });
        s.add(f.line(cx, y2 + 9, cx + R, y2 + 9, "thin"), f.line(cx, y2 + 4, cx, y2 + 14, "thin"), f.line(cx + R, y2 + 4, cx + R, y2 + 14, "thin"));
        yaz(f, s, cx + R / 2, y2 + 24, f.n(v.Rb) + " cm");
        yaz(f, s, 160, 236, L(f, "küre hacmi = ?", "sphere volume = ?", "Kugelvolumen = ?"), { size: 12 });
        return s;
      },
      (v, f) => {
        const s = f.svg(320, 250), k = 92 / v.Rb, R = v.Rb * k, r = v.rk * k, q = v.hy * k, cx = 160, cy = 110;
        s.add(f.rect(cx - r, cy - q, 2 * r, 2 * q, "liq"), f.circle(cx, cy, R, "ln"), f.rect(cx - r, cy - q, 2 * r, 2 * q, "ln"));
        s.add(f.line(cx, cy, cx + r, cy - q, "dash"), f.dot(cx, cy, 2.5), f.line(cx, cy + q, cx, cy, "dash"));
        yaz(f, s, cx - 6, cy - 14, "R = " + f.n(v.Rb) + " cm", { a: "end" });
        s.add(f.line(cx, cy + R + 8, cx + r, cy + R + 8, "thin"), f.line(cx, cy + R + 3, cx, cy + R + 13, "thin"), f.line(cx + r, cy + R + 3, cx + r, cy + R + 13, "thin"));
        yaz(f, s, cx + r / 2, cy + R + 22, "r = " + f.n(v.rk) + " cm");
        yaz(f, s, 160, 242, L(f, "silindir hacmi = ?", "cylinder volume = ?", "Zylindervolumen = ?"), { size: 12 });
        return s;
      },
      (v, f) => {
        const s = f.svg(320, 252), k = Math.min(210 / (2 * v.Rb), 160 / v.H), R = v.Rb * k, H = v.H * k, r = v.rk * k, h = v.hs * k, cx = 170, y2 = 180, y1 = y2 - H;
        s.add(f.poly([[cx - R, y2], [cx + R, y2], [cx, y1]], "obj"), f.rect(cx - r, y2 - h, 2 * r, h, "liq"), f.rect(cx - r, y2 - h, 2 * r, h, "ln"), f.line(cx, y1, cx, y2, "dash"));
        s.add(f.line(cx - R - 14, y1, cx - R - 14, y2, "thin"), f.line(cx - R - 19, y1, cx - R - 9, y1, "thin"), f.line(cx - R - 19, y2, cx - R - 9, y2, "thin"));
        yaz(f, s, cx - R - 20, (y1 + y2) / 2, f.n(v.H) + " cm", { a: "end" });
        for (const [y, w, m] of [[y2 + 9, r, "r = " + f.n(v.rk) + " cm"], [y2 + 34, R, "R = " + f.n(v.Rb) + " cm"]]) {
          s.add(f.line(cx, y, cx + w, y, "thin"), f.line(cx, y - 5, cx, y + 5, "thin"), f.line(cx + w, y - 5, cx + w, y + 5, "thin"));
          yaz(f, s, cx + w + 6, y + 5, m, { a: "start" });
        }
        yaz(f, s, 160, 240, L(f, "silindir hacmi = ?", "cylinder volume = ?", "Zylindervolumen = ?"), { size: 12 });
        return s;
      },
      (v, f) => {
        const s = f.svg(320, 232), a = 120 + v.hh, t = 36, x0 = 160 - (a + t) / 2, y0 = 66;
        const cx = x0 + (a + t) / 2, cy = y0 + (a - t) / 2;
        s.add(f.circle(cx, cy, a / 2, "liq"), f.circle(cx, cy, a / 2, "ln"));
        s.add(f.poly([[x0, y0], [x0 + t, y0 - t], [x0 + a + t, y0 - t], [x0 + a, y0]], "ln"), f.poly([[x0 + a, y0], [x0 + a + t, y0 - t], [x0 + a + t, y0 + a - t], [x0 + a, y0 + a]], "ln"), f.rect(x0, y0, a, a, "ln"));
        s.add(f.line(x0, y0 + a, x0 + t, y0 + a - t, "dash"), f.line(x0 + t, y0 + a - t, x0 + a + t, y0 + a - t, "dash"), f.line(x0 + t, y0 + a - t, x0 + t, y0 - t, "dash"));
        yaz(f, s, cx, cy, "V = ?", { size: 13 });
        yaz(f, s, 160, 220, L(f, "küpün yüzey alanı ", "surface area of the cube ", "Würfeloberfläche ") + f.n(v.Sa) + " cm²", { size: 12 });
        return s;
      },
    ],
    "mat-12-boyali-bolge": [
      (v, f) => {
        const s = f.svg(320, 236), cx = 160, cy = 112, R = 100, q = [0.45, 0.62, 0.78][v.m - 1], r = R * q, c = Math.sqrt(R * R - r * r);
        s.add(f.circle(cx, cy, R, "liq"), f.circle(cx, cy, R, "ln"), f.circle(cx, cy, r, "obj"), f.line(cx - c, cy + r, cx + c, cy + r, "plot"), f.dot(cx - c, cy + r), f.dot(cx + c, cy + r), f.dot(cx, cy + r, 2.5), f.dot(cx, cy, 2.5));
        yaz(f, s, cx - c - 7, cy + r + 8, "A", { a: "end" }); yaz(f, s, cx + c + 7, cy + r + 8, "B", { a: "start" }); yaz(f, s, cx, cy + r + 12, "T");
        yaz(f, s, 160, 228, "|AB| = " + f.n(2 * v.t) + " cm", { size: 12 });
        return s;
      },
      (v, f) => {
        const s = f.svg(320, 196), k = Math.min(270 / (v.dm + 2 * v.r), 130 / (2 * v.r)), R = v.r * k, D = v.dm * k, x1 = 160 - D / 2, x2 = 160 + D / 2, cy = 82;
        const dis = [...yay(x2, cy, R, -90, 90), ...yay(x1, cy, R, 90, 270)];
        s.add(f.poly(dis, "liq"), f.circle(x1, cy, R, "obj"), f.circle(x2, cy, R, "obj"), f.poly(dis, "ln"), f.dot(x1, cy, 2.5), f.dot(x2, cy, 2.5), f.line(x1, cy, x1, cy - R, "dash"), f.line(x1, cy, x2, cy, "dash"));
        yaz(f, s, x1 - 6, cy - R / 2, "r", { a: "end" }); yaz(f, s, 160, cy + 13, f.n(v.dm) + " cm");
        yaz(f, s, 160, 180, L(f, "r = " + v.r + " cm,  boyalı alan = ?", "r = " + v.r + " cm,  shaded area = ?", "r = " + v.r + " cm,  Fläche = ?"), { size: 12 });
        return s;
      },
      (v, f) => {
        const s = f.svg(320, 216), k = 270 / (2 * (v.a + v.b)), A = 25, B = 295, C = A + 2 * v.a * k, cy = 160;
        s.add(f.poly(yay(160, cy, 135, 0, 180), "liq"), f.poly(yay(A + v.a * k, cy, v.a * k, 0, 180), "obj"), f.poly(yay(C + v.b * k, cy, v.b * k, 0, 180), "obj"), f.polyline(yay(160, cy, 135, 0, 180), "ln"), f.line(A, cy, B, cy), f.dot(A, cy), f.dot(C, cy), f.dot(B, cy));
        yaz(f, s, A, cy + 13, "A"); yaz(f, s, C, cy + 13, "C"); yaz(f, s, B, cy + 13, "B");
        yaz(f, s, 160, 194, "|AC| = " + f.n(2 * v.a) + " cm,  |AB| = " + f.n(2 * (v.a + v.b)) + " cm", { size: 12 });
        return s;
      },
      (v, f) => {
        const s = f.svg(320, 240), cx = 160, cy = 110, Rp = 96, n = v.n, P = Array.from({ length: n }, (_, i) => { const a = -Math.PI / 2 - Math.PI / n + (2 * Math.PI * i) / n; return [cx + Rp * Math.cos(a), cy - Rp * Math.sin(a)]; });
        const kenar = 2 * Rp * Math.sin(Math.PI / n), rs = kenar / 2.6;
        s.add(f.poly(P, "obj"));
        let ilk = null;
        for (let i = 0; i < n; i++) {
          const V = P[i], U = P[(i + 1) % n], W = P[(i + n - 1) % n];
          const a1 = (Math.atan2(V[1] - U[1], U[0] - V[0]) * 180) / Math.PI; let a2 = (Math.atan2(V[1] - W[1], W[0] - V[0]) * 180) / Math.PI;
          let fark = ((a2 - a1) % 360 + 360) % 360, bas = a1; if (fark > 180) { bas = a2; fark = 360 - fark; }
          s.add(f.poly([V, ...yay(V[0], V[1], rs, bas, bas + fark, 24)], "liq"), f.polyline(yay(V[0], V[1], rs, bas, bas + fark, 24), "ln"));
          if (i === 0) ilk = [V, U];
        }
        s.add(f.poly(P, "ln"));
        const [V, U] = ilk, ux = (U[0] - V[0]) / kenar, uy = (U[1] - V[1]) / kenar;
        s.add(f.line(V[0], V[1], V[0] + ux * rs, V[1] + uy * rs, "plot"));
        yaz(f, s, 160, 228, "r = " + f.n(v.r) + " cm", { size: 12 });
        const om = [V[0] + (ux * rs) / 2, V[1] + (uy * rs) / 2], nx = om[0] - cx, ny = om[1] - cy, nn = Math.hypot(nx, ny);
        yaz(f, s, om[0] + (nx / nn) * 11, om[1] + (ny / nn) * 11, "r");
        return s;
      },
      (v, f) => {
        const s = f.svg(320, 244), cx = 160, cy = 112, R = 96, big = yay(cx, cy, R, 135, 405);
        s.add(f.poly(big, "liq"), f.circle(cx, cy, R, "ghost"), f.poly(big, "ln"));
        const P = yay(cx, cy, R, 45, 135, 1);
        s.add(f.line(cx, cy, P[0][0], P[0][1], "dash"), f.line(cx, cy, P[1][0], P[1][1], "dash"), f.line(cx, cy, cx, cy + R, "dash"), f.dot(cx, cy, 2.5));
        s.add(f.polyline([[cx - 10, cy - 10], [cx, cy - 20], [cx + 10, cy - 10]], "thin"));
        yaz(f, s, cx, cy - 34, "90°"); yaz(f, s, cx + 8, cy + R / 2, f.n(v.r) + " cm", { a: "start" });
        yaz(f, s, 160, 232, L(f, "boyalı parçanın alanı = ?", "area of the shaded piece = ?", "Fläche des gefärbten Stücks = ?"), { size: 12 });
        return s;
      },
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", ...t }));

  // ---------- 1) Bileşke fonksiyon denklemi ----------
  add({
    id: "mat-11-bileske-denklem", topic: "mat-fonksiyon", grade: 11, level: 3,
    ...K({ i: { min: 1, max: 4 }, pg: { min: 1, max: 8 }, pf: { min: 1, max: 8 }, w: { min: 10, max: 14 }, g1: "pick(pg, 2, 3, 4, 2, 3, 4, 2, 3)", g2: "pick(pg, 4, 1, 3, 1, 4, 1, 3, 4)", g3: "pick(pg, 1, 4, 2, 4, 1, 2, 4, 2)", g4: "pick(pg, 3, 2, 1, 3, 2, 3, 1, 1)", f1: "pick(pf, 2, 3, 4, 2, 3, 4, 2, 3)", f2: "pick(pf, 4, 1, 3, 1, 4, 1, 3, 4)", f3: "pick(pf, 1, 4, 2, 4, 1, 2, 4, 2)", f4: "pick(pf, 3, 2, 1, 3, 2, 3, 1, 1)", y: "pick(i, g1, g2, g3, g4)", u: "pick(y, f1, f2, f3, f4)", c: "w + 3 * (u - 1)", x: "i", d1: "y + 4", d2: "(i % 4) + 1", d3: "((i + 1) % 4) + 1", d4: "((i + 2) % 4) + 1" }, ["pg != pf"],
      T("Ok diyagramında g: A → B ve f: B → C fonksiyonları verilmiştir. (f∘g)(x) = {c} eşitliğini sağlayan x değeri kaçtır (şekil)?",
        "The arrow diagram shows the functions g: A → B and f: B → C. For which x is (f∘g)(x) = {c} (figure)?",
        "Das Pfeildiagramm zeigt die Funktionen g: A → B und f: B → C. Für welches x gilt (f∘g)(x) = {c} (Abbildung)?"),
      S(["Önce dıştaki f: C'deki {c} sayısına B'deki {=y+4} elemanından ok gelir, yani g(x) = {=y+4}.", "Sonra g: B'deki {=y+4} elemanına A'daki {x} elemanından ok gelir; x = {x}."],
        ["Outer function first: the arrow to {c} in C starts at {=y+4} in B, so g(x) = {=y+4}.", "Then g: the arrow to {=y+4} starts at {x} in A, so x = {x}."],
        ["Zuerst die äußere Funktion: Der Pfeil zu {c} in C beginnt bei {=y+4} in B, also g(x) = {=y+4}.", "Dann g: Der Pfeil zu {=y+4} beginnt bei {x} in A, also x = {x}."])),
    // Kurgular: ok diyagramı, değer tablosu, parçalı doğrusal grafik, art arda iki makine, çerçeveli fotoğrafta alan
    scenarios: [
      {},
      K({ i: { min: 1, max: 5 }, pg: { min: 1, max: 8 }, pf: { min: 1, max: 8 }, g1: "pick(pg, 2, 3, 5, 4, 2, 5, 3, 4)", g2: "pick(pg, 4, 5, 1, 3, 1, 4, 1, 5)", g3: "pick(pg, 1, 4, 2, 5, 4, 1, 5, 2)", g4: "pick(pg, 5, 2, 3, 1, 5, 2, 2, 3)", g5: "pick(pg, 3, 1, 4, 2, 3, 3, 4, 1)", f1: "pick(pf, 2, 3, 5, 4, 2, 5, 3, 4)", f2: "pick(pf, 4, 5, 1, 3, 1, 4, 1, 5)", f3: "pick(pf, 1, 4, 2, 5, 4, 1, 5, 2)", f4: "pick(pf, 5, 2, 3, 1, 5, 2, 2, 3)", f5: "pick(pf, 3, 1, 4, 2, 3, 3, 4, 1)", gi1: "pick(pg, 3, 5, 2, 4, 2, 3, 2, 5)", gi2: "pick(pg, 1, 4, 3, 5, 1, 4, 4, 3)", gi3: "pick(pg, 5, 1, 4, 2, 5, 5, 1, 4)", gi4: "pick(pg, 2, 3, 5, 1, 3, 2, 5, 1)", gi5: "pick(pg, 4, 2, 1, 3, 4, 1, 3, 2)", fi1: "pick(pf, 3, 5, 2, 4, 2, 3, 2, 5)", fi2: "pick(pf, 1, 4, 3, 5, 1, 4, 4, 3)", fi3: "pick(pf, 5, 1, 4, 2, 5, 5, 1, 4)", fi4: "pick(pf, 2, 3, 5, 1, 3, 2, 5, 1)", fi5: "pick(pf, 4, 2, 1, 3, 4, 1, 3, 2)", y: "pick(i, g1, g2, g3, g4, g5)", c: "pick(y, f1, f2, f3, f4, f5)", z: "pick(c, gi1, gi2, gi3, gi4, gi5)", x: "i", d1: "y", d2: "pick(z, fi1, fi2, fi3, fi4, fi5)", d3: "pick(c, f1, f2, f3, f4, f5)", d4: "pick(c, g1, g2, g3, g4, g5)" }, [],
        T("f ve g fonksiyonlarının değerleri tabloda verilmiştir. (f∘g)(x) = {c} eşitliğini sağlayan x değeri kaçtır?",
          "The table gives the values of the functions f and g. For which x is (f∘g)(x) = {c}?",
          "Die Tabelle gibt die Werte der Funktionen f und g an. Für welches x gilt (f∘g)(x) = {c}?"),
        S(["f satırında {c} değeri {y} sütunundadır: g(x) = {y}.", "g satırında {y} değeri {x} sütunundadır: x = {x}."],
          ["In the row of f the value {c} is in column {y}: g(x) = {y}.", "In the row of g the value {y} is in column {x}: x = {x}."],
          ["In der Zeile von f steht {c} in Spalte {y}: g(x) = {y}.", "In der Zeile von g steht {y} in Spalte {x}: x = {x}."])),
      K({ b: { min: 0, max: 2 }, i1: { min: 1, max: 2 }, h1: "2 * i1", i2: { min: 1, max: 2 }, h2: "2 * i2", i3: { min: 1, max: 2 }, h3: "2 * i3", y1: "b + h1", y2: "y1 + h2", y3: "y2 + h3", t: { min: 1, max: 5 }, u: "pick(t, 1, 3, 4, 5, 7)", c: "pick(t, b + h1 / 2, y1 + h2 / 4, y1 + h2 / 2, y1 + 3 * h2 / 4, y2 + h3 / 2)", n: { min: 1, max: 9 }, x: "(u + n) / 2", d1: "u", d2: "u + n", d3: "2 * u - n", d4: "c" }, ["(u + n) % 2 == 0", "c % 1 == 0"],
        T("Şekilde f fonksiyonunun grafiği verilmiştir ve g(x) = 2x − {n} olarak veriliyor. (f∘g)(x) = {c} eşitliğini sağlayan x değeri kaçtır?",
          "The figure shows the graph of f, and g(x) = 2x − {n}. For which x is (f∘g)(x) = {c}?",
          "Die Abbildung zeigt den Graphen von f, und es ist g(x) = 2x − {n}. Für welches x gilt (f∘g)(x) = {c}?"),
        S(["Grafikten f(u) = {c} olan nokta u = {u}; o halde g(x) = {u}.", "2x − {n} = {u} denkleminden x = {x}."],
          ["From the graph f(u) = {c} at u = {u}, so g(x) = {u}.", "2x − {n} = {u} gives x = {x}."],
          ["Aus dem Graphen: f(u) = {c} bei u = {u}, also g(x) = {u}.", "Aus 2x − {n} = {u} folgt x = {x}."])),
      K({ x: { min: 1, max: 9 }, b: { min: 1, max: 7 }, dd: { min: 1, max: 12 }, u: "2 * x + b", c: "u * u - dd", d1: "u", d2: "(u * u - b) / 2", d3: "u - b", d4: "(u + b) / 2" }, ["c > 0"],
        T("Şekildeki düzenekte pozitif bir x sayısı önce G makinesine, G'nin çıktısı da F makinesine giriyor. Sonuç {c} olduğuna göre x kaçtır?",
          "In the figure a positive number x goes into machine G, and the output of G goes into machine F. If the final result is {c}, what is x?",
          "In der Abbildung wird eine positive Zahl x in die Maschine G gegeben, deren Ausgabe in die Maschine F. Das Endergebnis ist {c}. Wie groß ist x?"),
        S(["F'nin girdisi u için u² − {dd} = {c}, u² = {=c+dd}, u > 0 olduğundan u = {u}.", "G'de 2x + {b} = {u}; x = {x}."],
          ["For the input u of F: u² − {dd} = {c}, u² = {=c+dd}; since u > 0, u = {u}.", "In G: 2x + {b} = {u}; x = {x}."],
          ["Für die Eingabe u von F: u² − {dd} = {c}, u² = {=c+dd}; wegen u > 0 ist u = {u}.", "In G: 2x + {b} = {u}; x = {x}."])),
      K({ x: { min: 8, max: 30 }, w: { min: 2, max: 5 }, kn: "x + 2 * w", c: "kn * kn", d1: "kn", d2: "x + w", d3: "kn + 2 * w", d4: "c - 2 * w" }, [],
        T("Kenarı x cm olan kare bir fotoğrafın çevresine {w} cm genişliğinde çerçeve takılıyor. g(x) çerçeveli karenin kenar uzunluğunu, f(s) ise kenarı s olan karenin alanını versin. (f∘g)(x) = {c} olduğuna göre x kaçtır (şekil)?",
          "A frame {w} cm wide is put around a square photo of side x cm. Let g(x) be the side of the framed square and f(s) the area of a square of side s. If (f∘g)(x) = {c}, what is x (figure)?",
          "Um ein quadratisches Foto mit der Seite x cm kommt ein {w} cm breiter Rahmen. g(x) sei die Seite des gerahmten Quadrats, f(s) die Fläche eines Quadrats mit Seite s. Es gilt (f∘g)(x) = {c}. Wie groß ist x (Abbildung)?"),
        S(["g(x) = x + {=2*w} ve f(s) = s² olduğundan (x + {=2*w})² = {c}; kenar pozitiftir: x + {=2*w} = {kn}.", "x = {kn} − {=2*w} = {x}."],
          ["g(x) = x + {=2*w} and f(s) = s², so (x + {=2*w})² = {c}; a side is positive: x + {=2*w} = {kn}.", "x = {kn} − {=2*w} = {x}."],
          ["g(x) = x + {=2*w} und f(s) = s², also (x + {=2*w})² = {c}; eine Seite ist positiv: x + {=2*w} = {kn}.", "x = {kn} − {=2*w} = {x}."]), { unit: "cm" }),
    ],
  });

  // ---------- 2) İç içe katı cisimler ----------
  const CM3 = { unit: "cm³" };
  add({
    id: "mat-12-ic-ice-cisim", topic: "mat-kati", grade: 12, level: 3,
    ...K({ j: { min: 1, max: 5 }, rk: { min: 3, max: 8 }, fk: "pick(j, 3, 6, 5, 8, 9)", h: "pick(j, 4, 8, 12, 15, 12)", l: "pick(j, 5, 10, 13, 17, 15)", Rb: "rk + fk", Q: "Rb * Rb + Rb * rk + rk * rk", x: "h * Q", d1: "l * Q", d2: "3 * h * Q", d3: "h * (Rb * Rb + rk * rk)", d4: "h * Rb * Rb" }, [],
      T("Kesik koni biçimli bir saksının üst taban yarıçapı {Rb} cm, alt taban yarıçapı {rk} cm, yan ayrıtı (eğik kenarı) {l} cm'dir (şekil). Saksının hacmi kaç cm³'tür? (π = 3 alınız.)",
        "A flower pot shaped like a truncated cone has top radius {Rb} cm, bottom radius {rk} cm and slant height {l} cm (figure). What is its volume in cm³? (Take π = 3.)",
        "Ein kegelstumpfförmiger Blumentopf hat oben den Radius {Rb} cm, unten {rk} cm und die Mantellinie {l} cm (Abbildung). Wie groß ist sein Volumen in cm³? (Rechne mit π = 3.)"),
      S(["Önce yükseklik: h² = {l}² − ({Rb} − {rk})², h = {h} cm.", "V = π·h·(R² + Rr + r²)/3 = {h} · ({=Rb*Rb} + {=Rb*rk} + {=rk*rk}) = {x} cm³."],
        ["Height first: h² = {l}² − ({Rb} − {rk})², so h = {h} cm.", "V = π·h·(R² + Rr + r²)/3 = {h} · ({=Rb*Rb} + {=Rb*rk} + {=rk*rk}) = {x} cm³."],
        ["Zuerst die Höhe: h² = {l}² − ({Rb} − {rk})², also h = {h} cm.", "V = π·h·(R² + Rr + r²)/3 = {h} · ({=Rb*Rb} + {=Rb*rk} + {=rk*rk}) = {x} cm³."]), CM3),
    // Kurgular: kesik koni saksı, koninin iç küresi, küre içinde silindir, koni içinde silindir, küp içinde küre
    scenarios: [
      {},
      K({ j: { min: 1, max: 3 }, k: { min: 1, max: 16 }, Rb: "pick(j, 3, 12, 15) * k", h: "pick(j, 4, 9, 36) * k", l: "pick(j, 5, 15, 39) * k", rho: "pick(j, 1.5, 4, 10) * k", x: "4 * rho * rho * rho", d1: "4 * Rb * Rb * Rb", d2: "h * h * h / 2", d3: "Rb * Rb * h", d4: "12 * rho * rho" }, ["Rb <= 48"],
        T("Taban yarıçapı {Rb} cm, yüksekliği {h} cm olan bir dik koninin içine, tabana ve yan yüzeye değen bir küre yerleştiriliyor (şekil). Kürenin hacmi kaç cm³'tür? (π = 3 alınız.)",
          "A sphere is placed inside a right cone of base radius {Rb} cm and height {h} cm so that it touches the base and the lateral surface (figure). What is the volume of the sphere in cm³? (Take π = 3.)",
          "In einen geraden Kegel mit Grundradius {Rb} cm und Höhe {h} cm wird eine Kugel gelegt, die Grundfläche und Mantel berührt (Abbildung). Wie groß ist das Kugelvolumen in cm³? (Rechne mit π = 3.)"),
        S(["Eksen kesitinde ikizkenar üçgenin iç yarıçapı: eğik kenar {l}, ρ = alan / yarı çevre = {Rb}·{h} / ({l} + {Rb}) = {rho} cm.", "V = (4/3)·π·ρ³ = 4 · {rho}³ = {x} cm³."],
          ["In the axial section the inradius of the isosceles triangle (slant side {l}) is ρ = area / semiperimeter = {Rb}·{h} / ({l} + {Rb}) = {rho} cm.", "V = (4/3)·π·ρ³ = 4 · {rho}³ = {x} cm³."],
          ["Im Achsenschnitt ist der Inkreisradius des gleichschenkligen Dreiecks (Schenkel {l}) ρ = Fläche / halber Umfang = {Rb}·{h} / ({l} + {Rb}) = {rho} cm.", "V = (4/3)·π·ρ³ = 4 · {rho}³ = {x} cm³."]), CM3),
      K({ j: { min: 1, max: 10 }, m: { min: 1, max: 2 }, Rb: "pick(j, 5, 5, 10, 10, 13, 13, 17, 17, 15, 15) * m", rk: "pick(j, 3, 4, 6, 8, 5, 12, 8, 15, 9, 12) * m", hy: "pick(j, 4, 3, 8, 6, 12, 5, 15, 8, 12, 9) * m", x: "6 * rk * rk * hy", d1: "3 * rk * rk * hy", d2: "2 * rk * rk * hy", d3: "6 * rk * rk * Rb", d4: "4 * Rb * Rb * Rb" }, ["Rb <= 34"],
        T("Yarıçapı {Rb} cm olan bir kürenin içine, taban yarıçapı {rk} cm olan bir dik silindir, taban çemberleri küre yüzeyinde olacak biçimde yerleştiriliyor (şekil). Silindirin hacmi kaç cm³'tür? (π = 3 alınız.)",
          "A right cylinder of base radius {rk} cm is placed inside a sphere of radius {Rb} cm so that both of its rims lie on the sphere (figure). What is the volume of the cylinder in cm³? (Take π = 3.)",
          "In eine Kugel mit Radius {Rb} cm wird ein gerader Zylinder mit Grundradius {rk} cm so eingesetzt, dass beide Randkreise auf der Kugel liegen (Abbildung). Wie groß ist das Zylindervolumen in cm³? (Rechne mit π = 3.)"),
        S(["Yarım yükseklik: √({Rb}² − {rk}²) = {hy}, silindirin yüksekliği {=2*hy} cm.", "V = π·r²·h = 3 · {=rk*rk} · {=2*hy} = {x} cm³."],
          ["Half height: √({Rb}² − {rk}²) = {hy}, so the cylinder is {=2*hy} cm high.", "V = π·r²·h = 3 · {=rk*rk} · {=2*hy} = {x} cm³."],
          ["Halbe Höhe: √({Rb}² − {rk}²) = {hy}, der Zylinder ist also {=2*hy} cm hoch.", "V = π·r²·h = 3 · {=rk*rk} · {=2*hy} = {x} cm³."]), CM3),
      K({ rk: { min: 2, max: 8 }, e: { min: 1, max: 6 }, t: { min: 2, max: 3 }, Rb: "rk + e", H: "Rb * t", hs: "e * t", x: "3 * rk * rk * hs", d1: "3 * rk * rk * H", d2: "Rb * Rb * H", d3: "rk * rk * hs", d4: "3 * rk * rk * rk * t" }, [],
        T("Taban yarıçapı {Rb} cm, yüksekliği {H} cm olan bir dik koninin içine, alt tabanı koninin tabanında olan ve üst çemberi yan yüzeye değen, taban yarıçapı {rk} cm olan bir silindir yerleştiriliyor (şekil). Silindirin hacmi kaç cm³'tür? (π = 3 alınız.)",
          "A cylinder of radius {rk} cm stands inside a right cone of base radius {Rb} cm and height {H} cm: its bottom is on the base of the cone and its top rim touches the lateral surface (figure). What is the volume of the cylinder in cm³? (Take π = 3.)",
          "In einem geraden Kegel (Grundradius {Rb} cm, Höhe {H} cm) steht ein Zylinder mit Radius {rk} cm auf der Grundfläche; sein oberer Rand berührt den Mantel (Abbildung). Wie groß ist das Zylindervolumen in cm³? (Rechne mit π = 3.)"),
        S(["Benzerlikten silindirin yüksekliği: h/{H} = ({Rb} − {rk})/{Rb}, h = {hs} cm.", "V = π·r²·h = 3 · {=rk*rk} · {hs} = {x} cm³."],
          ["By similar triangles h/{H} = ({Rb} − {rk})/{Rb}, so the cylinder height is h = {hs} cm.", "V = π·r²·h = 3 · {=rk*rk} · {hs} = {x} cm³."],
          ["Mit ähnlichen Dreiecken: h/{H} = ({Rb} − {rk})/{Rb}, also h = {hs} cm.", "V = π·r²·h = 3 · {=rk*rk} · {hs} = {x} cm³."]), CM3),
      K({ hh: { min: 2, max: 24 }, a: "2 * hh", Sa: "6 * a * a", x: "4 * hh * hh * hh", d1: "4 * a * a * a", d2: "a * a * a", d3: "3 * a * a", d4: "3 * hh * hh * hh" }, [],
        T("Yüzey alanı {Sa} cm² olan küp biçimli bir kutunun içine, altı yüze de değen bir top yerleştiriliyor (şekil). Topun hacmi kaç cm³'tür? (π = 3 alınız.)",
          "A ball touching all six faces is placed in a cube-shaped box with surface area {Sa} cm² (figure). What is the volume of the ball in cm³? (Take π = 3.)",
          "In eine würfelförmige Schachtel mit der Oberfläche {Sa} cm² wird ein Ball gelegt, der alle sechs Flächen berührt (Abbildung). Wie groß ist sein Volumen in cm³? (Rechne mit π = 3.)"),
        S(["6a² = {Sa}, küpün ayrıtı a = {a} cm; topun yarıçapı a/2 = {hh} cm.", "V = (4/3)·π·r³ = 4 · {hh}³ = {x} cm³."],
          ["6a² = {Sa}, so the edge is a = {a} cm and the ball's radius is a/2 = {hh} cm.", "V = (4/3)·π·r³ = 4 · {hh}³ = {x} cm³."],
          ["6a² = {Sa}, also Kante a = {a} cm; der Ballradius ist a/2 = {hh} cm.", "V = (4/3)·π·r³ = 4 · {hh}³ = {x} cm³."]), CM3),
    ],
  });

  // ---------- 3) Boyalı bölge ----------
  const CM2 = { unit: "cm²" };
  add({
    id: "mat-12-boyali-bolge", topic: "mat-geometri", grade: 12, level: 3,
    ...K({ t: { min: 3, max: 24 }, m: { min: 1, max: 3 }, x: "3 * t * t", d1: "12 * t * t", d2: "6 * t", d3: "t * t", d4: "3 * t * t / 2" }, [],
      T("Aynı merkezli iki çember arasındaki halka boyanmıştır. Büyük çemberin AB kirişi küçük çembere T noktasında teğettir ve uzunluğu {=2*t} cm'dir (şekil). Boyalı halkanın alanı kaç cm²'dir? (π = 3 alınız.)",
        "The ring between two concentric circles is shaded. The chord AB of the large circle touches the small circle at T and is {=2*t} cm long (figure). What is the area of the shaded ring in cm²? (Take π = 3.)",
        "Der Ring zwischen zwei konzentrischen Kreisen ist gefärbt. Die Sehne AB des großen Kreises berührt den kleinen Kreis in T und ist {=2*t} cm lang (Abbildung). Wie groß ist die Ringfläche in cm²? (Rechne mit π = 3.)"),
      S(["T kirişin orta noktasıdır ve OT ⊥ AB: R² − r² = {t}² = {=t*t}.", "Halka alanı = π·(R² − r²) = 3 · {=t*t} = {x} cm²."],
        ["T is the midpoint of the chord and OT ⊥ AB: R² − r² = {t}² = {=t*t}.", "Ring area = π·(R² − r²) = 3 · {=t*t} = {x} cm²."],
        ["T ist der Mittelpunkt der Sehne und OT ⊥ AB: R² − r² = {t}² = {=t*t}.", "Ringfläche = π·(R² − r²) = 3 · {=t*t} = {x} cm²."]), CM2),
    // Kurgular: kirişten halka, iki makara kayışı arası, iki küçük yarım daire çıkarılmış yarım daire, çokgen köşelerinde daire dilimleri, 90°'lik kirişle kesilmiş daire
    scenarios: [
      {},
      K({ r: { min: 2, max: 9 }, dm: { min: 10, max: 30 }, x: "2 * r * dm - 3 * r * r", d1: "2 * r * dm + 3 * r * r", d2: "2 * r * dm - 6 * r * r", d3: "2 * r * dm", d4: "2 * r * dm - 3 * r * r / 2" }, ["dm > 3 * r"],
        T("Yarıçapları {r} cm olan iki eş makaranın merkezleri arasında {dm} cm vardır ve ikisinin çevresine gergin bir kayış geçirilmiştir. Kayışın içinde kalan, makaraların dışındaki boyalı bölgenin alanı kaç cm²'dir (şekil)? (π = 3 alınız.)",
          "Two equal pulleys of radius {r} cm have their centres {dm} cm apart, and a tight belt runs around both. What is the area in cm² of the shaded region inside the belt but outside the pulleys (figure)? (Take π = 3.)",
          "Zwei gleiche Rollen mit Radius {r} cm haben Mittelpunkte im Abstand {dm} cm; um beide läuft ein straffer Riemen. Wie groß ist in cm² die gefärbte Fläche innerhalb des Riemens, aber außerhalb der Rollen (Abbildung)? (Rechne mit π = 3.)"),
        S(["Kayışın çevrelediği bölge: dikdörtgen {dm} · {=2*r} = {=2*r*dm} ve iki yarım daire (bir tam daire) 3 · {=r*r}.", "İki makara 6 · {=r*r} çıkarılır: {=2*r*dm} + {=3*r*r} − {=6*r*r} = {x} cm²."],
          ["The belt encloses a rectangle {dm} · {=2*r} = {=2*r*dm} and two semicircles (one full disc) 3 · {=r*r}.", "Subtract the two pulleys, 6 · {=r*r}: {=2*r*dm} + {=3*r*r} − {=6*r*r} = {x} cm²."],
          ["Der Riemen umschließt ein Rechteck {dm} · {=2*r} = {=2*r*dm} und zwei Halbkreise (ein Vollkreis) 3 · {=r*r}.", "Die zwei Rollen 6 · {=r*r} abziehen: {=2*r*dm} + {=3*r*r} − {=6*r*r} = {x} cm²."]), CM2),
      K({ a: { min: 2, max: 10 }, b: { min: 2, max: 10 }, x: "3 * a * b", d1: "12 * a * b", d2: "6 * a * b", d3: "a * b", d4: "3 * (a * a + b * b) / 2" }, ["a != b"],
        T("C noktası [AB] üzerindedir; [AB], [AC] ve [CB] çaplı yarım daireler şekildeki gibi aynı tarafa çizilmiştir. |AC| = {=2*a} cm, |AB| = {=2*(a+b)} cm olduğuna göre boyalı bölgenin alanı kaç cm²'dir? (π = 3 alınız.)",
          "C lies on [AB]; semicircles with diameters [AB], [AC] and [CB] are drawn on the same side as in the figure. With |AC| = {=2*a} cm and |AB| = {=2*(a+b)} cm, what is the shaded area in cm²? (Take π = 3.)",
          "C liegt auf [AB]; über [AB], [AC] und [CB] sind wie in der Abbildung Halbkreise auf derselben Seite gezeichnet. Es ist |AC| = {=2*a} cm und |AB| = {=2*(a+b)} cm. Wie groß ist die gefärbte Fläche in cm²? (Rechne mit π = 3.)"),
        S(["|CB| = {=2*(a+b)} − {=2*a} = {=2*b}; yarıçaplar {=a+b}, {a} ve {b} cm.", "Alan = (3/2) · ({=a+b}² − {a}² − {b}²) = {x} cm²."],
          ["|CB| = {=2*(a+b)} − {=2*a} = {=2*b}; the radii are {=a+b}, {a} and {b} cm.", "Area = (3/2) · ({=a+b}² − {a}² − {b}²) = {x} cm²."],
          ["|CB| = {=2*(a+b)} − {=2*a} = {=2*b}; die Radien sind {=a+b}, {a} und {b} cm.", "Fläche = (3/2) · ({=a+b}² − {a}² − {b}²) = {x} cm²."]), CM2),
      K({ n: { min: 4, max: 8 }, r: { min: 2, max: 10 }, x: "3 * (n - 2) * r * r / 2", d1: "3 * n * r * r", d2: "3 * (n - 2) * r * r", d3: "3 * n * r * r / 2", d4: "(n - 2) * r * r / 2" }, [],
        T("Şekildeki {n} kenarlı düzgün çokgenin her köşesi merkez alınarak çokgenin içinde {r} cm yarıçaplı bir daire dilimi boyanmıştır; dilimler birbirine değmemektedir. Boyalı bölgelerin toplam alanı kaç cm²'dir? (π = 3 alınız.)",
          "In the figure, a circular sector of radius {r} cm is shaded inside a regular polygon with {n} sides at each of its vertices; the sectors do not touch. What is the total shaded area in cm²? (Take π = 3.)",
          "In der Abbildung ist in einem regelmäßigen Vieleck mit {n} Seiten an jeder Ecke ein Kreissektor mit Radius {r} cm gefärbt; die Sektoren berühren sich nicht. Wie groß ist die gefärbte Fläche insgesamt in cm²? (Rechne mit π = 3.)"),
        S(["İç açılar toplamı ({n} − 2) · 180° = {=(n-2)*180}°; bu, {=(n-2)/2} tam daire eder.", "Alan = {=(n-2)/2} · 3 · {r}² = {x} cm²."],
          ["The interior angles add up to ({n} − 2) · 180° = {=(n-2)*180}°, which is {=(n-2)/2} full turn(s).", "Area = {=(n-2)/2} · 3 · {r}² = {x} cm²."],
          ["Die Innenwinkelsumme ist ({n} − 2) · 180° = {=(n-2)*180}°, das sind {=(n-2)/2} Vollkreise.", "Fläche = {=(n-2)/2} · 3 · {r}² = {x} cm²."]), CM2),
      K({ hh: { min: 2, max: 22 }, r: "2 * hh", x: "11 * hh * hh", d1: "hh * hh", d2: "9 * hh * hh", d3: "10 * hh * hh", d4: "7 * hh * hh" }, [],
        T("Yarıçapı {r} cm olan daire biçimli bir kartondan, merkezi 90°'lik açıyla gören bir kiriş boyunca düz kesilerek küçük parça ayrılıyor (şekil). Kalan boyalı büyük parçanın alanı kaç cm²'dir? (π = 3 alınız.)",
          "From a circular piece of card of radius {r} cm the smaller part is cut off along a chord that subtends 90° at the centre (figure). What is the area in cm² of the larger shaded part that remains? (Take π = 3.)",
          "Von einer kreisförmigen Pappe mit Radius {r} cm wird entlang einer Sehne mit dem Mittelpunktswinkel 90° das kleinere Stück abgeschnitten (Abbildung). Wie groß ist in cm² das verbleibende gefärbte größere Stück? (Rechne mit π = 3.)"),
        S(["Kesilen parça = çeyrek daire − dik üçgen: 3 · {r}²/4 − {r}²/2 = {=3*hh*hh} − {=2*hh*hh} = {=hh*hh} cm².", "Kalan = 3 · {r}² − {=hh*hh} = {=12*hh*hh} − {=hh*hh} = {x} cm²."],
          ["Cut-off part = quarter disc − right triangle: 3 · {r}²/4 − {r}²/2 = {=3*hh*hh} − {=2*hh*hh} = {=hh*hh} cm².", "Remaining = 3 · {r}² − {=hh*hh} = {=12*hh*hh} − {=hh*hh} = {x} cm²."],
          ["Abgeschnitten = Viertelkreis − rechtwinkliges Dreieck: 3 · {r}²/4 − {r}²/2 = {=3*hh*hh} − {=2*hh*hh} = {=hh*hh} cm².", "Rest = 3 · {r}² − {=hh*hh} = {=12*hh*hh} − {=hh*hh} = {x} cm²."]), CM2),
    ],
  });
})();
