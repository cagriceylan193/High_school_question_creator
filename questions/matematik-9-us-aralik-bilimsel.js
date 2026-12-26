// MATEMATİK · 9. sınıf, zor: üslü ve köklü gösterim, aralıklar, bilimsel gösterim (iki adımlı, şekilli) (#303).
// Maarif eşlemesi _mufredat-matematik.js'te. Her kalıpta 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler
// bu proje için özgün olarak yazılmıştır. Cevaplar kodla hesaplanır;
// tools/solvers-matematik-9-us-aralik-bilimsel.js katlayarak, tek tek sayarak ve adım adım benzeterek
// bağımsız olarak hesaplar.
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
  const K = (vars, where, text, steps, extra) => ({ vars, where: [...POS, ...distinct(ANS), ...where], answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"], text, steps, ...(extra || {}) });

  // ---------- şekil yardımcıları ----------
  const L = (f, tr, en, de) => f.t({ tr, en, de });
  const nf = (f, v) => { const a = String(Math.round(v * 100) / 100).replace("-", "−"); return L(f, a.replace(".", ","), a, a.replace(".", ",")); };
  const et = (f, x, y, s, o) => f.text(x, y, s, { size: 11, cls: "b", halo: true, ...(o || {}) });
  const olcuH = (s, f, x1, x2, y, t) => s.add(f.line(x1, y, x2, y, "thin"), f.line(x1, y - 4, x1, y + 4, "thin"), f.line(x2, y - 4, x2, y + 4, "thin"), et(f, (x1 + x2) / 2, y + 12, t));
  const us = (n) => String(n).split("").map((c) => "⁰¹²³⁴⁵⁶⁷⁸⁹"[+c]).join("");
  // sayı doğrusundaki aralık: uçlar dolu (kapalı) ya da boş (açık) nokta
  const aralik = (s, f, x1, x2, y, k1, k2) => s.add(f.line(x1, y, x2, y, "ln thick"), f.circle(x1, y, 4.5, k1 ? "dot" : "obj"), f.circle(x2, y, 4.5, k2 ? "dot" : "obj"));
  const olcek = (lo, hi, x1, x2) => (v) => x1 + ((v - lo) / (hi - lo)) * (x2 - x1);
  const eksen = (s, f, y) => s.add(f.arrow(14, y, 312, y, "thin"));
  const cent = (s, f, x, y, v) => s.add(f.line(x, y - 4, x, y + 4, "thin"), f.text(x, y + 16, v, { size: 11, cls: "b" }));

  const SEKIL = {
    "mat-9-us-kok-iki-adim": [
      // katlanan kâğıdın yandan görünüşü: her katlamada boy yarıya iner, katman sayısı iki katına çıkar
      (v, f) => {
        const s = f.svg(320, 170), x = [16, 140, 214, 264], w = [112, 62, 38, 28], ad = [0, 1, 2, 3];
        ad.forEach((n, i) => {
          for (let k = 0; k < Math.pow(2, n); k++) s.add(f.line(x[i], 104 - k * 7, x[i] + w[i], 104 - k * 7, "ln"));
          s.add(f.text(x[i] + w[i] / 2, 122, String(n), { size: 12, cls: "b" }));
        });
        s.add(f.text(160, 140, L(f, "katlama sayısı", "number of folds", "Anzahl der Faltungen"), { size: 11, cls: "mut" }));
        s.add(et(f, 16, 16, L(f, "kâğıdın kalınlığı: ", "paper thickness: ", "Papierdicke: ") + nf(f, v.t) + " mm", { a: "start" }), et(f, 16, 158, L(f, "hedef kalınlık: ", "target thickness: ", "Zieldicke: ") + v.H + " mm", { a: "start" }));
        return s;
      },
      (v, f) => {
        const s = f.svg(320, 214), R = 156, r = (R * v.a) / v.b, x0 = 160 - R / 2, y0 = 30, e = (R - r) / 2;
        s.add(f.rect(x0, y0, R, R, "liq2"), f.rect(x0, y0, R, R, "ln thick"), f.rect(x0 + e, y0 + e, r, r, "obj"));
        s.add(et(f, 160, y0 + R / 2, v.a * v.a * v.m + " cm²"), et(f, 160, 14, L(f, "dış karenin alanı: ", "area of outer square: ", "Fläche außen: ") + v.b * v.b * v.m + " cm²"));
        s.add(f.line(x0, y0 + R / 2, x0 + e, y0 + R / 2, "ln"), f.line(x0, y0 + R / 2 - 5, x0, y0 + R / 2 + 5, "ln"), f.line(x0 + e, y0 + R / 2 - 5, x0 + e, y0 + R / 2 + 5, "ln"), et(f, x0 - 8, y0 + R / 2, "k√" + v.m, { a: "end" }));
        s.add(f.text(160, y0 + R + 16, L(f, "boyalı bölge: çerçeve", "shaded region: frame", "gefärbt: Rahmen"), { size: 10, cls: "mut" }));
        return s;
      },
      (v, f) => {
        // ilk üç dik üçgen gerçek açılarıyla çizilir
        const s = f.svg(320, 210), P = [[v.a, 0]];
        for (let k = 0; k < 3; k++) { const [x, y] = P[k], r = Math.hypot(x, y); P.push([x - y / r, y + x / r]); }
        const xs = [0, ...P.map((p) => p[0])], ys = [0, ...P.map((p) => p[1])];
        const k = Math.min(200 / (Math.max(...xs) - Math.min(...xs)), 116 / (Math.max(...ys) - Math.min(...ys))), cx = 160 - (k * (Math.max(...xs) + Math.min(...xs))) / 2, by = 146 + k * Math.min(...ys);
        const Q = ([x, y]) => [cx + k * x, by - k * y], O = Q([0, 0]), pts = P.map(Q);
        for (let i = 0; i < 3; i++) s.add(f.poly([O, pts[i], pts[i + 1]], i % 2 ? "liq" : "liq2"), f.polyline([O, pts[i], pts[i + 1], O], "ln"));
        s.add(et(f, (O[0] + pts[0][0]) / 2, O[1] + 13, v.a * v.u + " cm"), et(f, pts[0][0] + 9, (pts[0][1] + pts[1][1]) / 2, v.u + " cm", { a: "start" }));
        s.add(f.text(pts[3][0] - 10, pts[3][1] - 6, "…", { size: 16, cls: "b" }));
        s.add(f.text(160, 178, L(f, "yalnız ilk üç üçgen çizilmiştir", "only the first three triangles are drawn", "nur die ersten drei Dreiecke sind gezeichnet"), { size: 11, cls: "mut" }), et(f, 160, 198, L(f, "en son hipotenüs: ", "final hypotenuse: ", "letzte Hypotenuse: ") + v.b * v.u + " cm"));
        return s;
      },
      (v, f) => {
        const s = f.svg(320, 176);
        s.add(f.rect(38, 30, 74, 62, "liq", 3), f.rect(30, 38, 74, 62, "liq", 3), f.rect(30, 38, 74, 62, "ln", 3), f.poly([[34, 94], [56, 66], [72, 84], [84, 74], [100, 94]], "liq3"), f.circle(86, 52, 6, "liq2"));
        s.add(f.arrow(130, 66, 182, 66, "ln"));
        s.add(f.path("M206,28 L262,28 L276,44 L276,104 L206,104 Z", "obj"), f.rect(216, 34, 8, 16, "thin"), f.rect(230, 34, 8, 16, "thin"), f.rect(244, 34, 8, 16, "thin"));
        s.add(et(f, 241, 76, v.c2 + " GB"), f.text(67, 118, v.m + " · 2" + us(v.b) + L(f, " fotoğraf", " photos", " Fotos"), { size: 12, cls: "b" }), f.text(67, 136, L(f, "her biri ", "each ", "je ") + v.f + " MB", { size: 11 }), f.text(241, 118, L(f, "bellek kartı", "memory card", "Speicherkarte"), { size: 12, cls: "b" }));
        s.add(f.text(160, 162, "1 GB = 2¹⁰ MB", { size: 11, cls: "mut" }));
        return s;
      },
      (v, f) => {
        const s = f.svg(320, 150);
        const kart = (x, bas, isaret, sag) => { s.add(f.rect(x, 34, 140, 74, "liq3", 8), f.rect(x, 34, 140, 74, "ln thick", 8), f.text(x + 70, 20, bas, { size: 11, cls: "mut" }), f.text(x + 70, 72, "2ᵃ " + isaret + " 4ᵇ = 2" + us(sag), { size: 17, cls: "b" })); };
        kart(10, L(f, "1. kart", "card 1", "Karte 1"), "·", v.s);
        kart(170, L(f, "2. kart", "card 2", "Karte 2"), ":", v.d);
        s.add(f.text(160, 132, L(f, "a ve b doğal sayılardır", "a and b are natural numbers", "a und b sind natürliche Zahlen"), { size: 11, cls: "mut" }));
        return s;
      },
    ],
    "mat-9-aralik-iki-adim": [
      (v, f) => {
        const s = f.svg(320, 140), X = olcek(v.a - 1.5, v.b + 1.5, 20, 300);
        eksen(s, f, 104);
        aralik(s, f, X(v.a), X(v.b), 70, true, false); aralik(s, f, X(v.c), X(v.d), 36, v.p === 1, v.q === 1);
        [v.a, v.c, v.d, v.b].forEach((n) => cent(s, f, X(n), 104, nf(f, n)));
        s.add(et(f, X(v.a) - 14, 70, "A"), et(f, X(v.c) - 14, 36, "B"));
        return s;
      },
      (v, f) => {
        const s = f.svg(320, 176), X = olcek(Math.min(v.l1, v.l2, v.l3), Math.max(v.h1, v.h2, v.h3), 58, 290);
        [[v.l1, v.h1, true, true], [v.l2, v.h2, true, false], [v.l3, v.h3, false, true]].forEach(([l, h, k1, k2], i) => {
          const y = 40 + i * 44;
          aralik(s, f, X(l), X(h), y, k1, k2);
          s.add(f.text(14, y, "ABC"[i], { size: 13, cls: "b" }), et(f, X(l), y - 15, nf(f, l)), et(f, X(h), y - 15, nf(f, h)));
        });
        s.add(f.text(160, 164, L(f, "çalışma sıcaklığı (°C)", "operating temperature (°C)", "Betriebstemperatur (°C)"), { size: 11, cls: "mut" }));
        return s;
      },
      (v, f) => {
        const s = f.svg(320, 140), X = olcek(v.a - 1.5, v.m + 1.5, 20, 300);
        eksen(s, f, 104);
        aralik(s, f, X(v.a), X(v.b), 70, true, false); aralik(s, f, X(v.c), X(v.m), 36, false, true);
        cent(s, f, X(v.a), 104, nf(f, v.a)); cent(s, f, X(v.c), 104, nf(f, v.c)); cent(s, f, X(v.b), 104, nf(f, v.b)); cent(s, f, X(v.m), 104, "m");
        s.add(et(f, X(v.a) - 14, 70, "A"), et(f, X(v.c) - 14, 36, "B"));
        return s;
      },
      (v, f) => {
        const s = f.svg(320, 110), u = -Math.sqrt(v.p), w = Math.sqrt(v.q), X = olcek(u - 1.2, w + 1.2, 24, 296);
        eksen(s, f, 64);
        aralik(s, f, X(u), X(w), 44, false, false);
        s.add(f.dashed(X(u), 49, X(u), 64), f.dashed(X(w), 49, X(w), 64));
        cent(s, f, X(u), 64, "−√" + v.p); cent(s, f, X(0), 64, "0"); cent(s, f, X(w), 64, "√" + v.q);
        s.add(et(f, (X(u) + X(w)) / 2, 24, "K"));
        return s;
      },
      (v, f) => {
        const s = f.svg(320, 170), lo = Math.min(v.a, v.c) - 1, hi = Math.max(v.b, v.d) + 1, X = olcek(lo, hi, 36, 296);
        [[v.a, v.b, "x", 46], [v.c, v.d, "y", 116]].forEach(([l, h, ad, y]) => {
          eksen(s, f, y + 16); aralik(s, f, X(l), X(h), y, true, true);
          s.add(f.dashed(X(l), y + 5, X(l), y + 16), f.dashed(X(h), y + 5, X(h), y + 16));
          cent(s, f, X(l), y + 16, nf(f, l)); cent(s, f, X(h), y + 16, nf(f, h));
          s.add(f.text(10, y, ad, { size: 13, cls: "b" }));
        });
        return s;
      },
    ],
    "mat-9-bilimsel-iki-adim": [
      (v, f) => {
        const s = f.svg(320, 150);
        s.add(f.circle(46, 76, 26, "liq"), f.circle(46, 76, 26, "ln"), f.text(46, 118, L(f, "Dünya", "Earth", "Erde"), { size: 11, cls: "b" }));
        s.add(f.rect(262, 66, 22, 20, "obj"), f.rect(236, 70, 22, 12, "liq3"), f.rect(236, 70, 22, 12, "ln"), f.rect(288, 70, 22, 12, "liq3"), f.rect(288, 70, 22, 12, "ln"), f.text(273, 118, L(f, "uzay aracı", "spacecraft", "Raumsonde"), { size: 11, cls: "b" }));
        s.add(f.arrow(78, 76, 230, 76, "acc"), et(f, 154, 58, nf(f, (18 * v.n) / 100) + " · 10⁸ km"), f.text(154, 96, L(f, "radyo sinyali", "radio signal", "Funksignal"), { size: 11, cls: "mut" }));
        s.add(f.text(160, 140, L(f, "sinyalin hızı: ", "signal speed: ", "Signalgeschwindigkeit: ") + "3 · 10⁵ km/s", { size: 11 }));
        return s;
      },
      (v, f) => {
        const s = f.svg(320, 180);
        s.add(f.circle(92, 90, 74, "obj"), f.rect(56, 76, 72, 28, "liq2", 14), f.rect(56, 76, 72, 28, "ln", 14));
        olcuH(s, f, 56, 128, 120, nf(f, (v.x0 * v.oc * v.ob) / 1000) + " mm");
        s.add(f.text(246, 56, L(f, "göz merceği", "eyepiece", "Okular"), { size: 11, cls: "mut" }), et(f, 246, 74, v.oc + "×"), f.text(246, 106, L(f, "objektif", "objective", "Objektiv"), { size: 11, cls: "mut" }), et(f, 246, 124, v.ob + "×"));
        s.add(f.text(92, 46, L(f, "görüntü", "image", "Bild"), { size: 11, cls: "mut" }));
        return s;
      },
      (v, f) => {
        const s = f.svg(320, 180);
        for (let i = 0; i < 14; i++) s.add(f.rect(34, 40 + i * 8, 76, 8, "obj"));
        s.add(f.line(128, 40, 128, 152, "thin"), f.line(123, 40, 133, 40, "thin"), f.line(123, 152, 133, 152, "thin"), et(f, 138, 96, "?", { size: 14, a: "start" }));
        s.add(f.rect(182, 56, 124, 80, "liq2", 4), f.rect(182, 56, 124, 80, "ln", 4));
        s.add(f.text(244, 78, L(f, "1 paket", "1 ream", "1 Packung"), { size: 12, cls: "b" }), f.text(244, 98, L(f, "500 yaprak", "500 sheets", "500 Blatt"), { size: 11 }), f.text(244, 118, L(f, "yaprak: ", "sheet: ", "Blatt: ") + nf(f, v.t) + " mm", { size: 11 }));
        s.add(f.text(160, 18, v.n + L(f, " koli, her kolide ", " cartons, each with ", " Kartons mit je ") + v.pk + L(f, " paket", " reams", " Packungen"), { size: 12, cls: "b" }), f.text(72, 168, L(f, "yığın", "stack", "Stapel"), { size: 11, cls: "mut" }));
        return s;
      },
      (v, f) => {
        const s = f.svg(320, 180);
        s.add(f.circle(72, 88, 56, "liq3"), f.circle(72, 88, 56, "ln thick"), f.circle(248, 88, 56, "liq3"), f.circle(248, 88, 56, "ln thick"));
        [[50, 70], [88, 66], [66, 98], [98, 100], [46, 108]].forEach(([x, y]) => s.add(f.rect(x, y, 12, 6, "obj", 3)));
        s.add(et(f, 248, 88, "?", { size: 18 }), f.arrow(134, 88, 186, 88, "ln"), et(f, 160, 72, v.h + L(f, " saat", " h", " h")));
        s.add(f.text(72, 16, v.a + " · 10³ " + L(f, "bakteri", "bacteria", "Bakterien"), { size: 12, cls: "b" }), f.text(160, 168, L(f, v.T + " dakikada bir ikiye bölünür", "they divide every " + v.T + " minutes", "Teilung alle " + v.T + " Minuten"), { size: 11 }));
        return s;
      },
      (v, f) => {
        const s = f.svg(320, 160);
        s.add(f.rect(20, 46, 78, 64, "liq", 6), f.rect(20, 46, 78, 64, "ln", 6), f.poly([[48, 64], [48, 92], [74, 78]], "liq2"), f.polyline([[48, 64], [48, 92], [74, 78], [48, 64]], "ln"));
        s.add(f.rect(224, 46, 76, 52, "obj", 3), f.line(214, 106, 310, 106, "ln thick"), f.arrow(112, 78, 210, 78, "acc"));
        s.add(et(f, 59, 28, nf(f, (v.k * 60 * v.hz) / 1000) + " GB"), et(f, 161, 60, v.hz + " MB/s"), f.text(59, 126, L(f, "film dosyası", "film file", "Filmdatei"), { size: 11 }), f.text(262, 126, L(f, "bilgisayar", "computer", "Computer"), { size: 11 }), f.text(160, 148, "1 GB = 10³ MB", { size: 11, cls: "mut" }));
        return s;
      },
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 9, level: 3, ...t }));

  // ---------- 9) Üslü ve köklü: iki adım ----------
  add({
    id: "mat-9-us-kok-iki-adim", topic: "mat-sayilar",
    ...K({ i: { min: 1, max: 6 }, t: "pick(i, 0.08, 0.1, 0.12, 0.15, 0.2, 0.25)", H: { min: 6, max: 60 }, x: "floor(log(H / t) / log(2)) + 1", d1: "x - 1", d2: "x + 1", d3: "ceil(H / (2 * t))", d4: "pow(2, x)" }, ["x >= 5", "x <= 9", "abs(t * pow(2, x - 1) - H) > 0.01", "abs(t * pow(2, x) - H) > 0.01"],
      T("Kalınlığı {t} mm olan büyük bir kâğıt her seferinde ortadan ikiye katlanıyor (şekil). Katlanmış kâğıdın kalınlığı ilk kez kaçıncı katlamada {H} mm'yi geçer?",
        "A large sheet of paper {t} mm thick is folded in half again and again (figure). After which fold is the folded paper thicker than {H} mm for the first time?",
        "Ein großes, {t} mm dickes Blatt Papier wird immer wieder in der Mitte gefaltet (Abbildung). Nach der wievielten Faltung ist das gefaltete Papier erstmals dicker als {H} mm?"),
      S(["n katlamada katman sayısı 2<sup>n</sup>, kalınlık {t} · 2<sup>n</sup> mm olur.", "{t} · 2<sup>n</sup> > {H} için 2<sup>n</sup> > {=H/t:2} gerekir.", "2<sup>{=x-1}</sup> = {=pow(2,x-1)} yetmez, 2<sup>{x}</sup> = {=pow(2,x)} yeter; n = {x}."],
        ["After n folds there are 2<sup>n</sup> layers, so the thickness is {t} · 2<sup>n</sup> mm.", "{t} · 2<sup>n</sup> > {H} requires 2<sup>n</sup> > {=H/t:2}.", "2<sup>{=x-1}</sup> = {=pow(2,x-1)} is not enough, 2<sup>{x}</sup> = {=pow(2,x)} is; n = {x}."],
        ["Nach n Faltungen gibt es 2<sup>n</sup> Lagen, die Dicke ist {t} · 2<sup>n</sup> mm.", "{t} · 2<sup>n</sup> > {H} verlangt 2<sup>n</sup> > {=H/t:2}.", "2<sup>{=x-1}</sup> = {=pow(2,x-1)} reicht nicht, 2<sup>{x}</sup> = {=pow(2,x)} reicht; n = {x}."])),
    // Kurgular: iç içe kareler, kök sarmalı, fotoğraf ve bellek kartı, iki üslü denklem
    scenarios: [
      {},
      K({ m: { values: [2, 3, 5, 6, 7] }, a: { min: 2, max: 9 }, x: { min: 1, max: 4 }, b: "a + 2 * x", d1: "b - a", d2: "(a + b) / 2", d3: "(b * b - a * a) / 2", d4: "b" }, ["a * 5 >= b * 2", "a * 4 <= b * 3", "b <= 15"],
        T("Merkezleri ortak iki karenin kenarları paraleldir; aralarında eşit genişlikte bir çerçeve kalıyor (şekil). İç karenin alanı {=a*a*m} cm², dış karenin alanı {=b*b*m} cm² ve çerçevenin genişliği k√{m} cm olduğuna göre k kaçtır?",
          "Two squares with a common centre and parallel sides leave a frame of equal width between them (figure). The inner square has area {=a*a*m} cm², the outer one {=b*b*m} cm², and the frame is k√{m} cm wide. What is k?",
          "Zwei Quadrate mit gemeinsamem Mittelpunkt und parallelen Seiten begrenzen einen gleich breiten Rahmen (Abbildung). Das innere hat {=a*a*m} cm², das äußere {=b*b*m} cm², und der Rahmen ist k√{m} cm breit. Wie groß ist k?"),
        S(["Kenarlar: √{=a*a*m} = {a}√{m} cm ve √{=b*b*m} = {b}√{m} cm.", "Çerçeve iki yanda da vardır: genişlik ({b}√{m} − {a}√{m}) ÷ 2 = {if:x==1||{x}}√{m} cm.", "k = {x}."],
          ["Sides: √{=a*a*m} = {a}√{m} cm and √{=b*b*m} = {b}√{m} cm.", "The frame is on both sides: width ({b}√{m} − {a}√{m}) ÷ 2 = {if:x==1||{x}}√{m} cm.", "k = {x}."],
          ["Seiten: √{=a*a*m} = {a}√{m} cm und √{=b*b*m} = {b}√{m} cm.", "Der Rahmen liegt auf beiden Seiten: Breite ({b}√{m} − {a}√{m}) ÷ 2 = {if:x==1||{x}}√{m} cm.", "k = {x}."])),
      K({ j: { min: 1, max: 11 }, u: { min: 1, max: 4 }, a: "pick(j, 1, 1, 2, 2, 3, 3, 4, 5, 6, 7, 8)", b: "pick(j, 3, 4, 3, 4, 4, 5, 5, 6, 7, 8, 9)", n: "b * b - a * a", x: "(a + n + b) * u", d1: "(n + b) * u", d2: "n * u", d3: "2 * b * u", d4: "(a + b * b + b) * u" }, [],
        T("Bir kök sarmalı çizilirken ilk dik üçgenin dik kenarları {=a*u} cm ve {u} cm alınıyor. Sonraki her üçgenin bir dik kenarı bir öncekinin hipotenüsü, öteki dik kenarı {u} cm oluyor (şekil). Sarmal, hipotenüsü {=b*u} cm olan üçgende bitiriliyor. Sarmalın dış sınırı ({=a*u} cm'lik kenar, {u} cm'lik kenarlar ve son hipotenüs) toplam kaç cm'dir?",
          "A spiral of right triangles starts with a triangle whose legs are {=a*u} cm and {u} cm. Each next triangle has the previous hypotenuse as one leg and {u} cm as the other (figure). The spiral ends at the triangle with hypotenuse {=b*u} cm. How long, in cm, is its outer boundary (the {=a*u} cm side, all {u} cm sides and the final hypotenuse)?",
          "Eine Wurzelschnecke beginnt mit einem rechtwinkligen Dreieck mit den Katheten {=a*u} cm und {u} cm. Jedes weitere Dreieck hat die vorige Hypotenuse als eine Kathete und {u} cm als andere (Abbildung). Sie endet beim Dreieck mit der Hypotenuse {=b*u} cm. Wie lang ist in cm der äußere Rand (die Seite {=a*u} cm, alle {u}-cm-Seiten und die letzte Hypotenuse)?"),
        S(["Her üçgende hipotenüsün karesi {u}² artar: n üçgen sonra {=a*u}² + n · {u}² olur.", "{=b*u}² = {=a*u}² + n · {u}² eşitliğinden n = {=b*b} − {=a*a} = {n}.", "Dış sınır = {=a*u} + {n} · {u} + {=b*u} = {x} cm."],
          ["With each triangle the square of the hypotenuse grows by {u}²: after n triangles it is {=a*u}² + n · {u}².", "From {=b*u}² = {=a*u}² + n · {u}² we get n = {=b*b} − {=a*a} = {n}.", "Boundary = {=a*u} + {n} · {u} + {=b*u} = {x} cm."],
          ["Mit jedem Dreieck wächst das Hypotenusenquadrat um {u}²: nach n Dreiecken {=a*u}² + n · {u}².", "Aus {=b*u}² = {=a*u}² + n · {u}² folgt n = {=b*b} − {=a*a} = {n}.", "Rand = {=a*u} + {n} · {u} + {=b*u} = {x} cm."]), { unit: "cm" }),
      K({ m: { values: [3, 5, 7] }, b: { min: 9, max: 13 }, g: { min: 1, max: 3 }, c: { min: 1, max: 6 }, f: "pow(2, g)", c2: "pow(2, c)", e: "g + b - 10 - c", x: "m * pow(2, e)", d1: "pow(2, e)", d2: "m * pow(2, e + 1)", d3: "m * (g + b - c)", d4: "m + pow(2, e)" }, ["e >= 1", "e <= 5"],
        T("Her biri {f} MB olan {m} · 2<sup>{b}</sup> fotoğraf, kapasitesi {c2} GB olan bellek kartlarına aktarılacaktır (1 GB = 2<sup>10</sup> MB, şekil). Bunun için kaç kart gerekir?",
          "{m} · 2<sup>{b}</sup> photos of {f} MB each are to be copied to memory cards holding {c2} GB (1 GB = 2<sup>10</sup> MB, figure). How many cards are needed?",
          "{m} · 2<sup>{b}</sup> Fotos zu je {f} MB sollen auf Speicherkarten mit {c2} GB kopiert werden (1 GB = 2<sup>10</sup> MB, Abbildung). Wie viele Karten braucht man?"),
        S(["Toplam boyut: {m} · 2<sup>{b}</sup> · 2<sup>{g}</sup> = {m} · 2<sup>{=b+g}</sup> MB.", "Bir kart: {c2} GB = 2<sup>{c}</sup> · 2<sup>10</sup> = 2<sup>{=c+10}</sup> MB.", "Kart sayısı = {m} · 2<sup>{=b+g}</sup> ÷ 2<sup>{=c+10}</sup> = {m} · 2<sup>{e}</sup> = {x}."],
          ["Total size: {m} · 2<sup>{b}</sup> · 2<sup>{g}</sup> = {m} · 2<sup>{=b+g}</sup> MB.", "One card: {c2} GB = 2<sup>{c}</sup> · 2<sup>10</sup> = 2<sup>{=c+10}</sup> MB.", "Cards = {m} · 2<sup>{=b+g}</sup> ÷ 2<sup>{=c+10}</sup> = {m} · 2<sup>{e}</sup> = {x}."],
          ["Gesamtgröße: {m} · 2<sup>{b}</sup> · 2<sup>{g}</sup> = {m} · 2<sup>{=b+g}</sup> MB.", "Eine Karte: {c2} GB = 2<sup>{c}</sup> · 2<sup>10</sup> = 2<sup>{=c+10}</sup> MB.", "Karten = {m} · 2<sup>{=b+g}</sup> ÷ 2<sup>{=c+10}</sup> = {m} · 2<sup>{e}</sup> = {x}."])),
      K({ q: { min: 1, max: 4 }, d: { min: 1, max: 9 }, p: "2 * q + d", s: "p + 2 * q", x: "p + q", d1: "s", d2: "p", d3: "p + 2 * q + d", d4: "p - q" }, [],
        T("İki kartta a ve b doğal sayıları için birer eşitlik yazılıdır: 2<sup>a</sup> · 4<sup>b</sup> = 2<sup>{s}</sup> ve 2<sup>a</sup> : 4<sup>b</sup> = 2<sup>{d}</sup> (şekil). Buna göre a + b kaçtır?",
          "Two cards show equations for the natural numbers a and b: 2<sup>a</sup> · 4<sup>b</sup> = 2<sup>{s}</sup> and 2<sup>a</sup> : 4<sup>b</sup> = 2<sup>{d}</sup> (figure). What is a + b?",
          "Auf zwei Karten stehen Gleichungen für die natürlichen Zahlen a und b: 2<sup>a</sup> · 4<sup>b</sup> = 2<sup>{s}</sup> und 2<sup>a</sup> : 4<sup>b</sup> = 2<sup>{d}</sup> (Abbildung). Wie groß ist a + b?"),
        S(["4<sup>b</sup> = 2<sup>2b</sup> yazılır: a + 2b = {s} ve a − 2b = {d}.", "Toplanırsa 2a = {=s+d}, a = {p}; buradan b = {q}.", "a + b = {x}."],
          ["Write 4<sup>b</sup> = 2<sup>2b</sup>: a + 2b = {s} and a − 2b = {d}.", "Adding gives 2a = {=s+d}, a = {p}; then b = {q}.", "a + b = {x}."],
          ["Mit 4<sup>b</sup> = 2<sup>2b</sup>: a + 2b = {s} und a − 2b = {d}.", "Addieren: 2a = {=s+d}, a = {p}; dann b = {q}.", "a + b = {x}."])),
    ],
  });

  // ---------- 10) Aralıklar: iki adım ----------
  add({
    id: "mat-9-aralik-iki-adim", topic: "mat-sayilar",
    ...K({ a: { min: -8, max: 0 }, m: { min: 2, max: 6 }, n: { min: 3, max: 6 }, r: { min: 2, max: 6 }, p: { min: 0, max: 1 }, q: { min: 0, max: 1 }, c: "a + m", d: "c + n", b: "d + r", x: "(c - a + 1 - p) + (b - d - q)", d1: "x + 1", d2: "x - 1", d3: "n - 1 + p + q", d4: "b - a" }, ["b - a <= 16"],
      T("A = [{a}, {b}) ve B = {if:p==1|[|(}{c}, {d}{if:q==1|]|)} aralıkları sayı doğrusunda gösterilmiştir (şekil). A \\ B kümesinde kaç tam sayı vardır?",
        "The intervals A = [{a}, {b}) and B = {if:p==1|[|(}{c}, {d}{if:q==1|]|)} are shown on the number line (figure). How many integers are in A \\ B?",
        "Die Intervalle A = [{a}; {b}) und B = {if:p==1|[|(}{c}; {d}{if:q==1|]|)} sind auf der Zahlengeraden dargestellt (Abbildung). Wie viele ganze Zahlen enthält A \\ B?"),
      S(["A \\ B = [{a}, {c}{if:p==1|)|]} ∪ {if:q==1|(|[}{d}, {b}).", "Sol parçada {=c-a+1-p}, sağ parçada {=b-d-q} tam sayı vardır.", "Toplam {x}."],
        ["A \\ B = [{a}, {c}{if:p==1|)|]} ∪ {if:q==1|(|[}{d}, {b}).", "The left part holds {=c-a+1-p} integers, the right part {=b-d-q}.", "Total {x}."],
        ["A \\ B = [{a}; {c}{if:p==1|)|]} ∪ {if:q==1|(|[}{d}; {b}).", "Links liegen {=c-a+1-p} ganze Zahlen, rechts {=b-d-q}.", "Zusammen {x}."])),
    // Kurgular: üç cihazın ortak aralığı, birleşimden bilinmeyen uç, köklü uçlar, 2x − y
    scenarios: [
      {},
      K({ l1: { min: -20, max: -2 }, l2: { min: -20, max: -2 }, l3: { min: -20, max: -2 }, h1: { min: 22, max: 45 }, h2: { min: 22, max: 45 }, h3: { min: 22, max: 45 }, lo: "max(l1, l2, l3)", hi: "min(h1, h2, h3)", x: "hi - lo + 1 - (lo == l3) - (hi == h2)", d1: "hi - lo + 1", d2: "x - 1", d3: "max(h1, h2, h3) - min(l1, l2, l3) + 1", d4: "hi" }, ["l1 != l2", "l1 != l3", "l2 != l3", "h1 != h2", "h1 != h3", "h2 != h3", "lo == l3 || hi == h2", "abs(l1 - l2) >= 2", "abs(h1 - h2) >= 2"],
        T("A, B, C sensörlerinin çalıştığı sıcaklık aralıkları (°C) sırasıyla [{l1}, {h1}], [{l2}, {h2}) ve ({l3}, {h3}] olarak veriliyor (şekil). Üç sensörün de çalıştığı kaç farklı tam sayı sıcaklık vardır?",
          "Sensors A, B and C work in the temperature ranges (°C) [{l1}, {h1}], [{l2}, {h2}) and ({l3}, {h3}] (figure). At how many integer temperatures do all three sensors work?",
          "Die Sensoren A, B und C arbeiten in den Temperaturbereichen (°C) [{l1}; {h1}], [{l2}; {h2}) und ({l3}; {h3}] (Abbildung). Bei wie vielen ganzzahligen Temperaturen arbeiten alle drei?"),
        S(["Ortak aralık, alt uçların en büyüğü {lo} ile üst uçların en küçüğü {hi} arasındadır.", "Bu uçlar ilgili sensörün aralığında açıksa sayılmaz: {if:lo==l3|{lo} dahil değil|{lo} dahil}, {if:hi==h2|{hi} dahil değil|{hi} dahil}.", "Tam sayı sayısı {x}."],
          ["The common range lies between the largest lower end {lo} and the smallest upper end {hi}.", "An open end does not count: {if:lo==l3|{lo} is excluded|{lo} is included}, {if:hi==h2|{hi} is excluded|{hi} is included}.", "Number of integers: {x}."],
          ["Der gemeinsame Bereich liegt zwischen der größten Untergrenze {lo} und der kleinsten Obergrenze {hi}.", "Offene Enden zählen nicht: {if:lo==l3|{lo} gehört nicht dazu|{lo} gehört dazu}, {if:hi==h2|{hi} gehört nicht dazu|{hi} gehört dazu}.", "Anzahl ganzer Zahlen: {x}."])),
      K({ a: { min: -6, max: 2 }, k: { min: 5, max: 9 }, j: { min: 1, max: 3 }, r: { min: 2, max: 8 }, b: "a + k", c: "b - j - 1", m: "b + r", N: "m - a + 1", x: "m - b + 1", d1: "m - b", d2: "m - b + 2", d3: "m - c", d4: "m" }, ["c > a + 1", "m >= 1", "N <= 18"],
        T("A = [{a}, {b}) ve B = ({c}, m] aralıkları veriliyor ve m, {b} sayısından büyük bir tam sayıdır (şekil). A ∪ B kümesinde {N} tam sayı bulunduğuna göre B \\ A kümesinde kaç tam sayı vardır?",
          "A = [{a}, {b}) and B = ({c}, m] are given, where m > {b} is an integer (figure). A ∪ B contains {N} integers. How many integers are in B \\ A?",
          "Gegeben sind A = [{a}; {b}) und B = ({c}; m] mit einer ganzen Zahl m > {b} (Abbildung). A ∪ B enthält {N} ganze Zahlen. Wie viele ganze Zahlen enthält B \\ A?"),
        S(["A ∪ B = [{a}, m]; tam sayı sayısı m − {if:a<0|({a})|{a}} + 1 = {N}, buradan m = {m}.", "B \\ A = [{b}, {m}].", "Tam sayı sayısı {m} − {b} + 1 = {x}."],
          ["A ∪ B = [{a}, m]; it contains m − {if:a<0|({a})|{a}} + 1 = {N} integers, so m = {m}.", "B \\ A = [{b}, {m}].", "Number of integers: {m} − {b} + 1 = {x}."],
          ["A ∪ B = [{a}; m] enthält m − {if:a<0|({a})|{a}} + 1 = {N} ganze Zahlen, also m = {m}.", "B \\ A = [{b}; {m}].", "Anzahl: {m} − {b} + 1 = {x}."])),
      K({ p: { min: 5, max: 63 }, q: { min: 5, max: 80 }, s: "floor(sqrt(p))", t: "floor(sqrt(q))", x: "s + t + 1", d1: "s + t", d2: "s + t + 3", d3: "s + t + 2", d4: "floor(p / 2) + floor(q / 2) + 1" }, ["sqrt(p) != s", "sqrt(q) != t", "abs(p - q) >= 4"],
        T("K = (−√{p}, √{q}) açık aralığı sayı doğrusunda gösterilmiştir (şekil). K aralığında kaç tam sayı vardır?",
          "The open interval K = (−√{p}, √{q}) is shown on the number line (figure). How many integers does K contain?",
          "Das offene Intervall K = (−√{p}; √{q}) ist auf der Zahlengeraden dargestellt (Abbildung). Wie viele ganze Zahlen enthält K?"),
        S(["{s}² < {p} < {=s+1}² olduğundan −√{p}, −{=s+1} ile −{s} arasındadır.", "{t}² < {q} < {=t+1}² olduğundan √{q}, {t} ile {=t+1} arasındadır.", "Tam sayılar −{s}, …, 0, …, {t} dizisidir: {s} + {t} + 1 = {x}."],
          ["Since {s}² < {p} < {=s+1}², −√{p} lies between −{=s+1} and −{s}.", "Since {t}² < {q} < {=t+1}², √{q} lies between {t} and {=t+1}.", "The integers run from −{s} to {t}: {s} + {t} + 1 = {x}."],
          ["Wegen {s}² < {p} < {=s+1}² liegt −√{p} zwischen −{=s+1} und −{s}.", "Wegen {t}² < {q} < {=t+1}² liegt √{q} zwischen {t} und {=t+1}.", "Ganze Zahlen von −{s} bis {t}: {s} + {t} + 1 = {x}."])),
      K({ a: { min: -3, max: 3 }, k: { min: 3, max: 7 }, c: { min: -8, max: -1 }, j: { min: 3, max: 8 }, b: "a + k", d: "c + j", x: "2 * b - c", d1: "2 * b - d", d2: "b - c", d3: "abs(2 * a - c)", d4: "2 * (b - c)" }, ["b >= 2", "b != c"],
        T("x ∈ [{a}, {b}] ve y ∈ [{c}, {d}] gerçek sayılardır (şekil). 2x − y ifadesinin alabileceği en büyük değer kaçtır?",
          "x ∈ [{a}, {b}] and y ∈ [{c}, {d}] are real numbers (figure). What is the largest value of 2x − y?",
          "Die reellen Zahlen x ∈ [{a}; {b}] und y ∈ [{c}; {d}] (Abbildung). Welchen größten Wert kann 2x − y annehmen?"),
        S(["2x, [{=2*a}, {=2*b}] aralığındadır.", "−y en büyük değerini y en küçükken alır: −({c}) = {=-c}.", "En büyük değer {=2*b} + {=-c} = {x}."],
          ["2x lies in [{=2*a}, {=2*b}].", "−y is largest when y is smallest: −({c}) = {=-c}.", "Largest value {=2*b} + {=-c} = {x}."],
          ["2x liegt in [{=2*a}; {=2*b}].", "−y ist am größten, wenn y am kleinsten ist: −({c}) = {=-c}.", "Größter Wert {=2*b} + {=-c} = {x}."])),
    ],
  });

  // ---------- 11) Bilimsel gösterim: iki adım ----------
  add({
    id: "mat-9-bilimsel-iki-adim", topic: "mat-sayilar",
    ...K({ n: { min: 6, max: 22, step: 0.5 }, x: "n", d1: "60 * n", d2: "n / 10", d3: "10 * n", d4: "2 * n" }, [],
      T("Dünya'dan {=18*n/100} · 10<sup>8</sup> km uzaktaki bir uzay aracına radyo sinyali gönderiliyor (şekil). Sinyal saniyede 3 · 10<sup>5</sup> km yol aldığına göre araca kaç dakikada ulaşır?",
        "A radio signal is sent to a spacecraft {=18*n/100} · 10<sup>8</sup> km from Earth (figure). The signal travels 3 · 10<sup>5</sup> km per second. After how many minutes does it reach the spacecraft?",
        "Ein Funksignal wird zu einer Raumsonde geschickt, die {=18*n/100} · 10<sup>8</sup> km von der Erde entfernt ist (Abbildung). Es legt 3 · 10<sup>5</sup> km pro Sekunde zurück. Nach wie vielen Minuten erreicht es die Sonde?"),
      S(["Süre = yol ÷ hız = ({=18*n/100} · 10<sup>8</sup>) ÷ (3 · 10<sup>5</sup>) = ({=18*n/100} ÷ 3) · 10<sup>3</sup> s.", "Bu süre {=60*n} saniyedir.", "Dakikaya çevrilir: {=60*n} ÷ 60 = {x} dk."],
        ["Time = distance ÷ speed = ({=18*n/100} · 10<sup>8</sup>) ÷ (3 · 10<sup>5</sup>) = ({=18*n/100} ÷ 3) · 10<sup>3</sup> s.", "That is {=60*n} seconds.", "In minutes: {=60*n} ÷ 60 = {x} min."],
        ["Zeit = Weg ÷ Geschwindigkeit = ({=18*n/100} · 10<sup>8</sup>) ÷ (3 · 10<sup>5</sup>) = ({=18*n/100} ÷ 3) · 10<sup>3</sup> s.", "Das sind {=60*n} Sekunden.", "In Minuten: {=60*n} ÷ 60 = {x} min."]), { unit: { tr: "dk", en: "min", de: "min" } }),
    // Kurgular: mikroskop, kâğıt yığını, bakteri kolonisi, veri aktarma
    scenarios: [
      {},
      K({ x0: { values: [2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 25] }, oc: { values: [5, 10, 15] }, ob: { values: [20, 40, 100] }, G: "x0 * oc * ob / 1000", x: "x0", d1: "x0 * oc", d2: "x0 * ob", d3: "G", d4: "round(10 * x0 * oc * ob / (oc + ob)) / 10" }, ["G >= 1", "G <= 30", "round(10 * G) == 10 * G"],
        T("Bir mikroskopta göz merceği {oc}×, objektif {ob}× büyütüyor. Bir hücrenin görüntüsünün boyu {G} mm olarak ölçülüyor (şekil). Toplam büyütme bu iki büyütmenin çarpımıdır. Hücrenin gerçek boyu kaç µm'dir? (1 mm = 10<sup>3</sup> µm)",
          "A microscope has a {oc}× eyepiece and a {ob}× objective. The image of a cell is {G} mm long (figure). The total magnification is the product of the two. What is the real length of the cell in µm? (1 mm = 10<sup>3</sup> µm)",
          "Ein Mikroskop hat ein {oc}×-Okular und ein {ob}×-Objektiv. Das Bild einer Zelle ist {G} mm lang (Abbildung). Die Gesamtvergrößerung ist das Produkt beider. Wie lang ist die Zelle in Wirklichkeit in µm? (1 mm = 10<sup>3</sup> µm)"),
        S(["Toplam büyütme = {oc} · {ob} = {=oc*ob}.", "Görüntü boyu {G} mm = {=1000*G} µm.", "Gerçek boy = {=1000*G} ÷ {=oc*ob} = {x} µm."],
          ["Total magnification = {oc} · {ob} = {=oc*ob}.", "Image length {G} mm = {=1000*G} µm.", "Real length = {=1000*G} ÷ {=oc*ob} = {x} µm."],
          ["Gesamtvergrößerung = {oc} · {ob} = {=oc*ob}.", "Bildlänge {G} mm = {=1000*G} µm.", "Wirkliche Länge = {=1000*G} ÷ {=oc*ob} = {x} µm."]), { unit: "µm" }),
      K({ n: { min: 4, max: 30 }, pk: { values: [4, 5, 8, 10] }, t: { values: [0.08, 0.1, 0.12] }, x: "n * pk * t / 2", d1: "10 * x", d2: "x / 10", d3: "n * t / 2", d4: "pk * t / 2" }, ["n != pk", "x <= 16"],
        T("Bir depoda {n} koli, her kolide {pk} paket fotokopi kâğıdı vardır. Her pakette 500 yaprak bulunur ve bir yaprağın kalınlığı {t} mm'dir (şekil). Bütün yapraklar üst üste konursa yığın kaç metre olur?",
          "A storeroom holds {n} cartons with {pk} reams of copy paper each. A ream has 500 sheets, and a sheet is {t} mm thick (figure). If all sheets are stacked, how many metres high is the stack?",
          "In einem Lager stehen {n} Kartons mit je {pk} Packungen Kopierpapier. Eine Packung hat 500 Blatt, ein Blatt ist {t} mm dick (Abbildung). Wie viele Meter hoch ist ein Stapel aus allen Blättern?"),
        S(["Yaprak sayısı = {n} · {pk} · 500 = {=n*pk*500}.", "Yükseklik = {=n*pk*500} · {t} mm = {=n*pk*500*t} mm.", "1 m = 10<sup>3</sup> mm olduğundan yığın {x} m olur."],
          ["Number of sheets = {n} · {pk} · 500 = {=n*pk*500}.", "Height = {=n*pk*500} · {t} mm = {=n*pk*500*t} mm.", "With 1 m = 10<sup>3</sup> mm the stack is {x} m."],
          ["Blattzahl = {n} · {pk} · 500 = {=n*pk*500}.", "Höhe = {=n*pk*500} · {t} mm = {=n*pk*500*t} mm.", "Mit 1 m = 10<sup>3</sup> mm ist der Stapel {x} m hoch."]), { unit: "m" }),
      K({ a: { min: 2, max: 9 }, j: { min: 1, max: 7 }, T: "pick(j, 20, 20, 30, 30, 30, 40, 20)", h: "pick(j, 1, 2, 1, 2, 3, 2, 3)", e: "60 * h / T", x: "a * pow(2, e)", d1: "2 * a * e", d2: "x / 2", d3: "2 * x", d4: "a + pow(2, e)" }, [],
        T("Bir kapta {a} · 10<sup>3</sup> bakteri vardır ve her bakteri {T} dakikada bir ikiye bölünür (şekil). Hiç bakteri ölmezse {h} saat sonra kaptaki bakteri sayısı N · 10<sup>3</sup> olur. N kaçtır?",
          "A dish holds {a} · 10<sup>3</sup> bacteria, and each divides in two every {T} minutes (figure). If none die, after {h} hours there are N · 10<sup>3</sup> bacteria. What is N?",
          "In einer Schale sind {a} · 10<sup>3</sup> Bakterien, jedes teilt sich alle {T} Minuten (Abbildung). Ohne Verluste sind es nach {h} Stunden N · 10<sup>3</sup> Bakterien. Wie groß ist N?"),
        S(["Bölünme sayısı = {=60*h} ÷ {T} = {e}.", "Her bölünmede sayı 2 katına çıkar: {a} · 10<sup>3</sup> · 2<sup>{e}</sup>.", "N = {a} · {=pow(2,e)} = {x}."],
          ["Number of divisions = {=60*h} ÷ {T} = {e}.", "Each one doubles the number: {a} · 10<sup>3</sup> · 2<sup>{e}</sup>.", "N = {a} · {=pow(2,e)} = {x}."],
          ["Anzahl der Teilungen = {=60*h} ÷ {T} = {e}.", "Jede verdoppelt die Zahl: {a} · 10<sup>3</sup> · 2<sup>{e}</sup>.", "N = {a} · {=pow(2,e)} = {x}."])),
      K({ k: { min: 2, max: 30 }, hz: { values: [5, 10, 20, 25, 40, 50] }, S: "k * 60 * hz / 1000", x: "k", d1: "60 * k", d2: "0.6 * k", d3: "8 * k", d4: "2 * k" }, ["S >= 1", "S <= 48"],
        T("Boyutu {S} GB olan bir film, saniyede {hz} MB hızla bilgisayara aktarılıyor (1 GB = 10<sup>3</sup> MB, şekil). Aktarma kaç dakika sürer?",
          "A {S} GB film is copied to a computer at {hz} MB per second (1 GB = 10<sup>3</sup> MB, figure). How many minutes does it take?",
          "Ein {S} GB großer Film wird mit {hz} MB pro Sekunde auf einen Computer übertragen (1 GB = 10<sup>3</sup> MB, Abbildung). Wie viele Minuten dauert das?"),
        S(["Dosya: {S} · 10<sup>3</sup> = {=1000*S} MB.", "Süre = {=1000*S} ÷ {hz} = {=60*k} saniye.", "Dakikaya çevrilir: {=60*k} ÷ 60 = {x} dk."],
          ["File: {S} · 10<sup>3</sup> = {=1000*S} MB.", "Time = {=1000*S} ÷ {hz} = {=60*k} seconds.", "In minutes: {=60*k} ÷ 60 = {x} min."],
          ["Datei: {S} · 10<sup>3</sup> = {=1000*S} MB.", "Zeit = {=1000*S} ÷ {hz} = {=60*k} Sekunden.", "In Minuten: {=60*k} ÷ 60 = {x} min."]), { unit: { tr: "dk", en: "min", de: "min" } }),
    ],
  });
})();
