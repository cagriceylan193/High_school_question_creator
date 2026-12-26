// MATEMATİK · 9. sınıf, orta: parça parça doğrusal kurallar, iki veriden kural, girdi bulma, grafik özellikleri (#303).
// Her kalıpta 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// tools/solvers-matematik-9-parcali-kural-okuma.js cevapları adım adım benzetme ve taramayla bağımsız hesaplar.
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
  const nf = (f, v) => { const a = String(Math.round(v * 100) / 100); return L(f, a.replace(".", ","), a, a.replace(".", ",")); };
  const et = (f, x, y, s, o) => f.text(x, y, s, { size: 11, cls: "b", halo: true, ...(o || {}) });
  const olcuH = (s, f, x1, x2, y, t) => s.add(f.line(x1, y, x2, y, "thin"), f.line(x1, y - 4, x1, y + 4, "thin"), f.line(x2, y - 4, x2, y + 4, "thin"), et(f, (x1 + x2) / 2, y + 12, t));
  const olcuV = (s, f, x, y1, y2, t, sol) => s.add(f.line(x, y1, x, y2, "thin"), f.line(x - 4, y1, x + 4, y1, "thin"), f.line(x - 4, y2, x + 4, y2, "thin"), et(f, sol ? x - 7 : x + 7, (y1 + y2) / 2, t, { a: sol ? "end" : "start" }));
  // parçalı doğrusal grafik: köşe noktalarının koordinatları eksenlerde yazar (kesikli kılavuzlar)
  const parca = (f, p, xmax, ymax, xad, yad) => {
    const s = f.svg(320, 208), X = (v) => 56 + (v / xmax) * 236, Y = (v) => 166 - (v / ymax) * 132;
    s.add(f.arrow(56, 166, 310, 166, "ln"), f.arrow(56, 166, 56, 20, "ln"), f.text(48, 176, "0", { size: 11 }));
    s.add(f.text(8, 9, yad, { size: 11, a: "start" }), f.text(310, 198, xad, { size: 11, a: "end" }));
    const xs = [...new Set(p.map((q) => q[0]))], ys = [...new Set(p.map((q) => q[1]))];
    p.forEach(([a, b]) => { if (a > 0 && b > 0) s.add(f.line(X(a), 166, X(a), Y(b), "dash"), f.line(56, Y(b), X(a), Y(b), "dash")); });
    xs.forEach((a) => { if (a > 0) s.add(f.line(X(a), 163, X(a), 169, "ln"), f.text(X(a), 179, nf(f, a), { size: 11, cls: "b" })); });
    ys.forEach((b) => { if (b > 0) s.add(f.line(53, Y(b), 59, Y(b), "ln"), f.text(49, Y(b), nf(f, b), { size: 11, cls: "b", a: "end" })); });
    s.add(f.polyline(p.map(([a, b]) => [X(a), Y(b)]), "plot"));
    p.forEach(([a, b]) => s.add(f.circle(X(a), Y(b), 3, "dot")));
    return s;
  };
  // kareli zeminde kırık çizgi grafiği; değerler eksenlerden okunur
  const kareli = (f, p, nx, xlab, ymin, ymax, ystep, xad, yad) => {
    const s = f.svg(320, 224), X = (v) => 48 + (v / nx) * 260, Y = (v) => 30 + ((ymax - v) / (ymax - ymin)) * 150;
    for (let i = 0; i <= nx; i++) s.add(f.line(X(i), 30, X(i), 180, "grid"), f.text(X(i), 192, xlab(i), { size: 10 }));
    for (let v = ymin; v <= ymax; v += ystep) s.add(f.line(48, Y(v), 308, Y(v), "grid"), f.text(41, Y(v), (v < 0 ? "−" : "") + Math.abs(v), { size: 10, a: "end" }));
    s.add(f.line(48, 26, 48, 180, "ln"), f.line(48, Y(Math.max(ymin, 0)), 312, Y(Math.max(ymin, 0)), "ln"));
    s.add(f.text(8, 11, yad, { size: 11, a: "start" }), f.text(312, 212, xad, { size: 11, a: "end" }));
    s.add(f.polyline(p.map(([a, b]) => [X(a), Y(b)]), "plot"));
    p.forEach(([a, b]) => s.add(f.circle(X(a), Y(b), 2.6, "dot")));
    return s;
  };
  const kaydir = (d) => d.reduce((a, v) => [...a, a[a.length - 1] + v], [0]);

  const SEKIL = {
    "mat-9-parcali-tarife": [
      (v, f) => parca(f, [[0, 0], [v.q, v.q * v.a], [v.q + v.n, v.q * v.a + v.n * v.b]], (v.q + v.n) * 1.06, (v.q * v.a + v.n * v.b) * 1.04, L(f, "tüketim (m³)", "usage (m³)", "Verbrauch (m³)"), L(f, "ücret (TL)", "charge (TL)", "Betrag (TL)")),
      (v, f) => {
        const s = f.svg(320, 176);
        s.add(f.rect(14, 20, 62, 124, "obj", 10), f.rect(20, 34, 50, 90, "ghost"), f.circle(45, 134, 5, "ln"), f.text(45, 70, "GB", { size: 15, cls: "b" }), f.text(45, 90, "?", { size: 17, cls: "b" }));
        s.add(f.rect(92, 16, 220, 144, "ln", 4), f.rect(92, 16, 220, 28, "thead"), f.text(202, 30, L(f, "aylık fatura", "monthly bill", "Monatsrechnung"), { size: 12, cls: "b" }));
        s.add(f.text(102, 62, L(f, "paket (" + v.Q + " GB dahil)", "plan (" + v.Q + " GB included)", "Tarif (" + v.Q + " GB inklusive)"), { size: 11, a: "start" }), f.text(302, 62, v.F + " TL", { size: 11, cls: "b", a: "end" }));
        s.add(f.text(102, 100, L(f, "paket aşımı, her 1 GB", "extra, per 1 GB", "Zusatz, je 1 GB"), { size: 11, a: "start" }), f.text(302, 100, v.b + " TL", { size: 11, cls: "b", a: "end" }));
        s.add(f.line(98, 128, 306, 128, "thin"), f.text(102, 144, L(f, "toplam", "total", "Summe"), { size: 12, cls: "b", a: "start" }), f.text(302, 144, v.F + v.m * v.b + " TL", { size: 13, cls: "b", a: "end" }));
        return s;
      },
      (v, f) => parca(f, [[0, 0], [v.t1, v.D], [v.t1 + v.w, v.D], [v.t1 + v.w + v.r, 0]], (v.t1 + v.w + v.r) * 1.06, v.D * 1.06, L(f, "süre (dk)", "time (min)", "Zeit (min)"), L(f, "evden uzaklık (m)", "distance from home (m)", "Entfernung von zu Hause (m)")),
      (v, f) => parca(f, [[0, 0], [v.t1, v.a * v.t1], [v.t1 + v.dt, v.a * v.t1 + (v.a + v.b) * v.dt]], (v.t1 + v.dt) * 1.06, (v.a * v.t1 + (v.a + v.b) * v.dt) * 1.04, L(f, "süre (saat)", "time (h)", "Zeit (h)"), L(f, "depodaki su (L)", "water in tank (L)", "Wasser im Tank (L)")),
      (v, f) => parca(f, [[0, v.F], [v.q, v.F], [v.q + v.n, v.F + v.n * v.b]], (v.q + v.n) * 1.06, (v.F + v.n * v.b) * 1.04, L(f, "yol (km)", "distance (km)", "Strecke (km)"), L(f, "ücret (TL)", "fare (TL)", "Fahrpreis (TL)")),
    ],
    "mat-9-iki-veriden-kural": [
      (v, f) => {
        const s = f.svg(320, 210), k = 140 / (v.H + (v.n2 - 1) * v.s), taban = 172;
        const yigin = (cx, n) => {
          for (let i = n - 1; i >= 0; i--) {
            const y = taban - i * v.s * k, top = y - v.H * k;
            s.add(f.poly([[cx - 26, top], [cx + 26, top], [cx + 17, y], [cx - 17, y]], "obj"), f.line(cx - 29, top, cx + 29, top, "ln thick"));
          }
          olcuV(s, f, cx + 40, taban - (v.H + (n - 1) * v.s) * k, taban, v.H + (n - 1) * v.s + " cm");
          s.add(f.text(cx, 190, L(f, n + " bardak", n + " cups", n + " Becher"), { size: 11, cls: "b" }));
        };
        s.add(f.line(14, taban, 306, taban, "ln"));
        yigin(64, v.n1); yigin(204, v.n2);
        return s;
      },
      (v, f) => {
        const s = f.svg(320, 210), k = 130 / (v.L0 + v.j * v.sm);
        s.add(f.line(30, 20, 290, 20, "ln thick"));
        [[92, v.i], [212, v.j]].forEach(([cx, c]) => {
          const boy = (v.L0 + c * v.sm) * k, p = [[cx, 20]];
          for (let n = 1; n <= 12; n++) p.push([cx + (n % 2 ? -9 : 9), 20 + (boy * (n - 0.5)) / 12]);
          p.push([cx, 20 + boy]);
          s.add(f.polyline(p, "ln"), f.rect(cx - 24, 20 + boy, 48, 26, "obj", 3), et(f, cx, 33 + boy, c * 100 + " g"));
          olcuV(s, f, cx + 34, 20, 20 + boy, v.L0 + c * v.sm + " cm");
        });
        return s;
      },
      (v, f) => {
        const s = f.svg(320, 210), c2 = v.c1 + v.g, k = 120 / c2, Y = (c) => 170 - c * k;
        [110, 210].forEach((x, i) => {
          s.add(f.rect(x - 7, 36, 14, 140, "ln", 7), f.circle(x, 182, 12, "liq2"), f.circle(x, 182, 12, "ln"));
          s.add(f.text(x, 20, i ? "°Z" : "°C", { size: 13, cls: "b" }));
        });
        [[v.c1, v.y0 + v.k * v.c1, "①"], [c2, v.y0 + v.k * c2, "②"]].forEach(([c, y, no]) => {
          s.add(f.line(103, Y(c), 217, Y(c), "dash"), et(f, 160, Y(c) - 9, no, { size: 12 }), et(f, 94, Y(c), c + " °C", { a: "end" }), et(f, 226, Y(c), y + " °Z", { a: "start" }));
        });
        return s;
      },
      (v, f) => {
        const s = f.svg(320, 210), h3 = 500 * v.i3, k = 140 / h3, taban = 182, yam = (y) => 112 + (taban - y) * 1.25;
        s.add(f.line(10, taban, 310, taban, "ln"), f.polyline([[112, taban], [yam(28), 28], [304, taban]], "ln thick"), f.text(14, 196, L(f, "deniz seviyesi", "sea level", "Meeresspiegel"), { size: 11, cls: "mut", a: "start" }));
        [[v.i1, v.T1 + " °C"], [v.i2, v.T1 - v.d * (v.i2 - v.i1) + " °C"], [v.i3, "? °C"]].forEach(([i, t]) => {
          const y = taban - 500 * i * k;
          s.add(f.circle(yam(y), y, 4, "dot"), et(f, yam(y) - 14, y, 500 * i + " m: " + t, { a: "end" }));
        });
        return s;
      },
      (v, f) => {
        const s = f.svg(320, 196);
        s.add(f.circle(108, 76, 30, "ln thick"), f.circle(212, 76, 30, "ln thick"), f.circle(108, 76, 3, "dot"), f.circle(212, 76, 3, "dot"));
        s.add(f.polyline([[108, 76], [142, 34], [198, 34], [160, 76], [108, 76]], "ln"), f.line(142, 34, 160, 76, "ln"), f.line(212, 76, 194, 22, "ln"), f.line(184, 20, 204, 20, "ln thick"), f.line(132, 30, 152, 30, "ln thick"));
        [[20, v.t1, v.F + v.r * v.t1], [168, v.t1 + v.dt, v.F + v.r * (v.t1 + v.dt)]].forEach(([x, t, p]) => {
          s.add(f.rect(x, 122, 132, 60, "ln", 4), f.rect(x, 122, 132, 22, "thead"), f.text(x + 66, 133, L(f, "kiralama fişi", "rental receipt", "Leihbeleg"), { size: 11, cls: "b" }), f.text(x + 66, 157, t + L(f, " dakika", " minutes", " Minuten"), { size: 11 }), f.text(x + 66, 172, p + " TL", { size: 12, cls: "b" }));
        });
        return s;
      },
    ],
    "mat-9-girdi-bulma": [
      (v, f) => {
        const s = f.svg(320, 140), y = v.c * (v.a * v.z + v.b) - v.d;
        s.add(f.circle(24, 72, 17, "ghost"), f.text(24, 72, "?", { size: 16, cls: "b" }), f.arrow(43, 72, 62, 72, "ln"));
        [[64, "× " + v.a, "+ " + v.b, 1], [172, "× " + v.c, "− " + v.d, 2]].forEach(([x, u, w, n]) => {
          s.add(f.rect(x, 36, 86, 72, "obj", 8), f.text(x + 43, 58, u, { size: 14, cls: "b" }), f.text(x + 43, 86, L(f, "sonra ", "then ", "dann ") + w, { size: 12 }), f.text(x + 43, 22, L(f, "makine ", "machine ", "Maschine ") + n, { size: 11, cls: "mut" }));
        });
        s.add(f.arrow(151, 72, 171, 72, "ln"), f.arrow(259, 72, 276, 72, "ln"), f.text(296, 72, String(y), { size: 14, cls: "b" }));
        return s;
      },
      (v, f) => {
        const s = f.svg(320, 200), giris = [v.x1, v.x1 + v.g, "?"], cikis = [v.x1, v.x1 + v.g, v.x1 + v.g + v.h].map((t) => v.m * t + v.n);
        s.add(f.path("M82,28 C34,28 34,188 82,188 C130,188 130,28 82,28 Z", "ln"), f.path("M238,28 C190,28 190,188 238,188 C286,188 286,28 238,28 Z", "ln"));
        s.add(f.text(82, 14, "A", { size: 13, cls: "b" }), f.text(238, 14, "B", { size: 13, cls: "b" }), f.text(160, 24, "f", { size: 14, cls: "b" }));
        giris.forEach((g, i) => { const y = 62 + i * 46; s.add(f.text(82, y, String(g), { size: 14, cls: "b" }), f.arrow(104, y, 214, y, "ln"), f.text(238, y, String(cikis[i]), { size: 14, cls: "b" })); });
        return s;
      },
      (v, f) => {
        const y0 = v.k + v.m * v.x, y1 = y0 - v.m * v.p;
        return parca(f, [[0, y0], [v.p, y1]], v.p * 1.5, y0 * 1.08, "x", "y");
      },
      (v, f) => {
        const s = f.svg(320, 130);
        s.add(f.table(4, 30, [124, 47, 47, 47, 47], 36, [
          [L(f, "yol (km)", "distance (km)", "Strecke (km)"), 100, 200, 300, "?"],
          [L(f, "kalan yakıt (L)", "fuel left (L)", "Restsprit (L)"), v.m * (v.r - 1), v.m * (v.r - 2), v.m * (v.r - 3), v.m * (v.r - v.q)],
        ]));
        return s;
      },
      (v, f) => {
        const s = f.svg(320, 196), uzun = v.z + 3 * v.e, k = Math.min(232 / uzun, 108 / v.z), W = k * uzun, H = k * v.z, x0 = 160 - W / 2, y0 = 40;
        s.add(f.rect(x0, y0, W, H, "liq3"), f.line(x0 - 16, y0, x0 + W + 16, y0, "ln thick"));
        for (let x = x0 - 12; x <= x0 + W + 16; x += 11) s.add(f.line(x, y0 - 1, x + 7, y0 - 8, "thin"));
        s.add(f.polyline([[x0, y0], [x0, y0 + H], [x0 + W, y0 + H], [x0 + W, y0]], "ln thick"));
        s.add(f.text(160, 20, L(f, "duvar", "wall", "Mauer"), { size: 11 }), et(f, x0 - 9, y0 + H / 2, "x", { a: "end" }), et(f, x0 + W + 9, y0 + H / 2, "x", { a: "start" }), et(f, 160, y0 + H + 15, "y"), f.text(160, 186, L(f, "çit: ", "fence: ", "Zaun: ") + (3 * v.z + 3 * v.e) + " m", { size: 12, cls: "b" }));
        return s;
      },
    ],
    "mat-9-grafik-ozellik": [
      (v, f) => {
        const t = kaydir([v.t, v.p, v.q, v.r, v.s, v.u]), y = [2 * v.a, 0, -2 * v.b, 0, 2 * v.c, 0, -2 * v.e];
        return kareli(f, t.map((x, i) => [x, y[i]]), 12, (i) => String(2 * i), -6, 6, 2, L(f, "saat", "hour", "Uhrzeit"), L(f, "sıcaklık (°C)", "temperature (°C)", "Temperatur (°C)"));
      },
      (v, f) => {
        const t = kaydir([v.u1, v.f1, v.a1, v.u2, v.f2, v.a2]), y = [0, v.h1, v.h1, v.h2, v.h3, v.h3, 0];
        return kareli(f, t.map((x, i) => [x, 10 * y[i]]), v.u1 + v.f1 + v.a1 + v.u2 + v.f2 + v.a2, (i) => String(5 * i), 0, 60, 10, L(f, "süre (s)", "time (s)", "Zeit (s)"), L(f, "yükseklik (m)", "height (m)", "Höhe (m)"));
      },
      (v, f) => kareli(f, [v.a, v.b, v.c, v.d, v.e, v.g].map((y, i) => [i, -20 * y]), 5, (i) => String(10 * i), -180, 0, 20, L(f, "süre (dk)", "time (min)", "Zeit (min)"), L(f, "denizaltının konumu (m)", "submarine position (m)", "Position des U-Boots (m)")),
      (v, f) => {
        const t = kaydir([v.w1, v.w2, v.w3, v.w4]), nx = t[4], s = kareli(f, [v.y0, v.y1, v.y2, v.y3, v.y4].map((y, i) => [t[i], y]), nx, (i) => (i - v.o < 0 ? "−" : "") + Math.abs(i - v.o), -4, 5, 1, "x", "y");
        if (v.o > 0) s.add(f.line(48 + (v.o / nx) * 260, 30, 48 + (v.o / nx) * 260, 180, "ln"));
        return s;
      },
      (v, f) => {
        const t = kaydir([v.t, v.p, v.q, v.r, v.s, v.u]), y = [v.h0, 40, v.lo, 40, v.hi, 40, v.son];
        return kareli(f, t.map((x, i) => [x, y[i]]), t[6], (i) => String(i), 0, 100, 20, L(f, "süre (saat)", "time (h)", "Zeit (h)"), L(f, "şarj (%)", "charge (%)", "Akku (%)"));
      },
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 9, level: 2, ...t }));

  // ---------- 1) Parça parça doğrusal kural ----------
  add({
    id: "mat-9-parcali-tarife", topic: "mat-fonksiyon",
    ...K({ i: { min: 1, max: 4 }, q: "pick(i, 10, 12, 15, 20)", a: { min: 8, max: 16 }, u: { min: 4, max: 14 }, b: "a + u", n: { min: 6, max: 20 }, m: { min: 2, max: 14 }, t: "q + m", x: "q * a + m * b", d1: "t * b", d2: "t * a", d3: "q * a + t * b", d4: "m * b" }, ["m < n - 1", "n * b >= q * a / 3", "q * a >= n * b / 3", "(q + n) - q >= (q + n) / 4"],
      T("Grafik, bir abonenin aylık su tüketimine göre ödeyeceği ücreti gösteriyor; her iki aralıkta da ücret tüketimle doğrusal artıyor. {t} m³ su kullanan abone kaç TL öder?",
        "The graph shows the monthly water charge for the amount used; the charge grows linearly on each of the two intervals. How much, in TL, does a household pay for {t} m³?",
        "Das Diagramm zeigt die monatlichen Wasserkosten je nach Verbrauch; in beiden Abschnitten steigen die Kosten linear. Wie viel TL zahlt ein Haushalt für {t} m³?"),
      S(["İlk {q} m³ için {=q*a} TL ödenir.", "İkinci parçada birim fiyat: ({=q*a+n*b} − {=q*a}) ÷ ({=q+n} − {q}) = {b} TL.", "Ücret = {=q*a} + ({t} − {q}) · {b} = {x} TL."],
        ["The first {q} m³ cost {=q*a} TL.", "Unit price on the second part: ({=q*a+n*b} − {=q*a}) ÷ ({=q+n} − {q}) = {b} TL.", "Charge = {=q*a} + ({t} − {q}) · {b} = {x} TL."],
        ["Die ersten {q} m³ kosten {=q*a} TL.", "Preis je m³ im zweiten Abschnitt: ({=q*a+n*b} − {=q*a}) ÷ ({=q+n} − {q}) = {b} TL.", "Kosten = {=q*a} + ({t} − {q}) · {b} = {x} TL."]), { unit: "TL" }),
    // Kurgular: su faturası grafiği, telefon faturası, yürüyüşçü grafiği, iki musluklu depo, taksi grafiği
    scenarios: [
      {},
      K({ i: { min: 2, max: 5 }, Q: "5 * i", b: { min: 10, max: 25 }, p: { min: 8, max: 20 }, F: "b * p", m: { min: 2, max: 12 }, x: "Q + m", d1: "p + m", d2: "m", d3: "Q + p", d4: "Q + p + m" }, ["p != Q", "m != p", "m != Q"],
        T("Bir telefon tarifesinde sabit paket ücreti belli bir internet kotasını kapsıyor; kota aşılınca her 1 GB için ek ücret alınıyor (şekil). Faturada toplam {=F+m*b} TL yazdığına göre o ay kaç GB internet kullanılmıştır?",
          "A phone plan has a fixed fee that covers a data allowance; every extra GB is charged on top (figure). The bill totals {=F+m*b} TL. How many GB were used that month?",
          "Bei einem Handytarif deckt die Grundgebühr ein Datenvolumen ab; jedes weitere GB kostet extra (Abbildung). Die Rechnung beträgt {=F+m*b} TL. Wie viele GB wurden in diesem Monat verbraucht?"),
        S(["Aşım ücreti: {=F+m*b} − {F} = {=m*b} TL.", "Aşılan miktar: {=m*b} ÷ {b} = {m} GB.", "Toplam kullanım = {Q} + {m} = {x} GB."],
          ["Extra charge: {=F+m*b} − {F} = {=m*b} TL.", "Extra data: {=m*b} ÷ {b} = {m} GB.", "Total use = {Q} + {m} = {x} GB."],
          ["Zusatzkosten: {=F+m*b} − {F} = {=m*b} TL.", "Zusätzliches Volumen: {=m*b} ÷ {b} = {m} GB.", "Gesamtverbrauch = {Q} + {m} = {x} GB."]), { unit: "GB" }),
      K({ i: { min: 2, max: 6 }, t1: "5 * i", j: { min: 2, max: 3 }, w: "5 * j", k: { min: 2, max: 6 }, r: "5 * k", h: { min: 4, max: 10 }, v: "10 * h", D: "v * r", m: { min: 2, max: 25 }, x: "D - m * v", d1: "m * v", d2: "D", d3: "D + m * v", d4: "(D - m * v) / 2" }, ["m <= r - 2", "D >= 40 * t1", "D <= 100 * t1", "w * 236 >= 26 * (t1 + w + r) * 1.06", "r * 236 >= 26 * (t1 + w + r) * 1.06"],
        T("Grafik, evinden parka yürüyen, orada bir süre oturup aynı yoldan sabit hızla dönen Selin'in evine uzaklığını gösteriyor. Selin, yola çıktıktan {=t1+w+m} dakika sonra evinden kaç metre uzaktadır?",
          "The graph shows how far Selin is from home while she walks to a park, rests there and walks back at a constant speed. How many metres from home is she {=t1+w+m} minutes after setting out?",
          "Das Diagramm zeigt Selins Entfernung von zu Hause: Sie geht in den Park, ruht sich aus und geht mit konstanter Geschwindigkeit zurück. Wie viele Meter ist sie {=t1+w+m} Minuten nach dem Start von zu Hause entfernt?"),
        S(["Dönüş {=t1+w}. dakikada başlar; {D} m yolu {r} dakikada alır: hız = {v} m/dk.", "{=t1+w+m}. dakikada dönüşte {m} dakika geçmiştir: {m} · {v} = {=m*v} m yürümüştür.", "Eve uzaklık = {D} − {=m*v} = {x} m."],
          ["The return starts at minute {=t1+w}; {D} m take {r} minutes, so the speed is {v} m/min.", "At minute {=t1+w+m} she has been walking back for {m} minutes: {m} · {v} = {=m*v} m.", "Distance from home = {D} − {=m*v} = {x} m."],
          ["Der Rückweg beginnt bei Minute {=t1+w}; {D} m in {r} Minuten ergeben {v} m/min.", "Bei Minute {=t1+w+m} geht sie seit {m} Minuten zurück: {m} · {v} = {=m*v} m.", "Entfernung von zu Hause = {D} − {=m*v} = {x} m."]), { unit: "m" }),
      K({ t1: { min: 2, max: 5 }, dt: { min: 2, max: 5 }, i: { min: 5, max: 20 }, a: "20 * i", j: { min: 5, max: 20 }, b: "20 * j", x: "b", d1: "a + b", d2: "a", d3: "2 * a + b", d4: "(a + b) / 2" }, ["a != b", "b != 3 * a", "a <= 2 * b", "b <= 2 * a"],
        T("Boş bir depoya önce yalnız birinci musluk açılıyor, bir süre sonra ikinci musluk da açılıyor. Muslukların debisi sabittir ve grafik depodaki su miktarını gösteriyor. İkinci musluk tek başına saatte kaç litre su akıtır?",
          "Water flows into an empty tank from the first tap; later the second tap is opened as well. Both taps flow at constant rates, and the graph shows the water in the tank. How many litres per hour does the second tap deliver on its own?",
          "In einen leeren Tank fließt zuerst Wasser aus dem ersten Hahn; später wird auch der zweite geöffnet. Beide Hähne fließen gleichmäßig, das Diagramm zeigt die Wassermenge im Tank. Wie viele Liter pro Stunde liefert der zweite Hahn allein?"),
        S(["Birinci musluk: {=a*t1} ÷ {t1} = {a} L/saat.", "İki musluk birlikte: ({=a*t1+(a+b)*dt} − {=a*t1}) ÷ ({=t1+dt} − {t1}) = {=a+b} L/saat.", "İkinci musluk = {=a+b} − {a} = {x} L/saat."],
          ["First tap: {=a*t1} ÷ {t1} = {a} L/h.", "Both taps together: ({=a*t1+(a+b)*dt} − {=a*t1}) ÷ ({=t1+dt} − {t1}) = {=a+b} L/h.", "Second tap = {=a+b} − {a} = {x} L/h."],
          ["Erster Hahn: {=a*t1} ÷ {t1} = {a} L/h.", "Beide Hähne zusammen: ({=a*t1+(a+b)*dt} − {=a*t1}) ÷ ({=t1+dt} − {t1}) = {=a+b} L/h.", "Zweiter Hahn = {=a+b} − {a} = {x} L/h."]), { unit: "L/h" }),
      K({ q: { min: 2, max: 5 }, i: { min: 4, max: 8 }, b: "5 * i", p: { min: 2, max: 6 }, F: "b * p", n: { min: 5, max: 12 }, m: { min: 2, max: 10 }, x: "q + m", d1: "m", d2: "q + p + m", d3: "p + m", d4: "q + n - m" }, ["m < n - 1", "n != 2 * m", "p != q", "m != p", "F >= n * b / 3", "n * b >= F / 3", "q * 236 >= 30 * (q + n) * 1.06"],
        T("Bir takside açılış ücreti ilk kilometreleri kapsıyor, sonraki her kilometre için sabit bir ücret ekleniyor (grafik). Yolculuk sonunda {=F+m*b} TL ödeyen yolcu kaç kilometre yol gitmiştir?",
          "In a taxi the flag-fall fee covers the first few kilometres and every further kilometre adds a fixed amount (graph). A passenger paid {=F+m*b} TL. How many kilometres was the ride?",
          "Bei einem Taxi deckt der Grundpreis die ersten Kilometer ab, jeder weitere Kilometer kostet einen festen Betrag (Diagramm). Ein Fahrgast zahlte {=F+m*b} TL. Wie viele Kilometer lang war die Fahrt?"),
        S(["{q} km sonrası her kilometre: ({=F+n*b} − {F}) ÷ ({=q+n} − {q}) = {b} TL.", "Açılıştan sonrası: ({=F+m*b} − {F}) ÷ {b} = {m} km.", "Toplam yol = {q} + {m} = {x} km."],
          ["Each kilometre after {q} km: ({=F+n*b} − {F}) ÷ ({=q+n} − {q}) = {b} TL.", "Beyond the flag fall: ({=F+m*b} − {F}) ÷ {b} = {m} km.", "Total distance = {q} + {m} = {x} km."],
          ["Jeder Kilometer nach {q} km: ({=F+n*b} − {F}) ÷ ({=q+n} − {q}) = {b} TL.", "Über den Grundpreis hinaus: ({=F+m*b} − {F}) ÷ {b} = {m} km.", "Gesamtstrecke = {q} + {m} = {x} km."]), { unit: "km" }),
    ],
  });
  // ---------- 2) İki veriden doğrusal kural ----------
  add({
    id: "mat-9-iki-veriden-kural", topic: "mat-fonksiyon",
    ...K({ H: { min: 8, max: 14 }, s: { min: 1, max: 3 }, n1: { min: 2, max: 4 }, g: { min: 2, max: 5 }, n2: "n1 + g", e: { min: 3, max: 12 }, n3: "n2 + e", h1: "H + (n1 - 1) * s", h2: "H + (n2 - 1) * s", x: "H + (n3 - 1) * s", d1: "n3 * s", d2: "H + n3 * s", d3: "h2 + (n3 - n2) * (h2 - h1)", d4: "h2 + n3 * s" }, [],
      T("Eş bardaklar iç içe geçirilerek diziliyor. {n1} bardaklık yığının yüksekliği {h1} cm, {n2} bardaklık yığınınki {h2} cm'dir (şekil). {n3} bardaklık yığının yüksekliği kaç cm olur?",
        "Identical cups are stacked inside one another. A stack of {n1} cups is {h1} cm high and a stack of {n2} cups is {h2} cm high (figure). How high, in cm, is a stack of {n3} cups?",
        "Gleiche Becher werden ineinander gestapelt. Ein Stapel aus {n1} Bechern ist {h1} cm hoch, ein Stapel aus {n2} Bechern {h2} cm (Abbildung). Wie hoch ist in cm ein Stapel aus {n3} Bechern?"),
      S(["Her yeni bardak yüksekliği ({h2} − {h1}) ÷ ({n2} − {n1}) = {s} cm artırır.", "Tek bardağın yüksekliği: {h1} − ({n1} − 1) · {s} = {H} cm.", "{n3} bardak: {H} + ({n3} − 1) · {s} = {x} cm."],
        ["Each extra cup adds ({h2} − {h1}) ÷ ({n2} − {n1}) = {s} cm.", "One cup is {h1} − ({n1} − 1) · {s} = {H} cm high.", "{n3} cups: {H} + ({n3} − 1) · {s} = {x} cm."],
        ["Jeder weitere Becher erhöht den Stapel um ({h2} − {h1}) ÷ ({n2} − {n1}) = {s} cm.", "Ein Becher ist {h1} − ({n1} − 1) · {s} = {H} cm hoch.", "{n3} Becher: {H} + ({n3} − 1) · {s} = {x} cm."]), { unit: "cm" }),
    // Kurgular: bardak yığını, yaya asılan kütle, iki termometre, yükseklikle soğuyan hava, bisiklet kiralama
    scenarios: [
      {},
      K({ L0: { min: 10, max: 25 }, sm: { min: 2, max: 5 }, i: { min: 1, max: 3 }, g: { min: 1, max: 3 }, j: "i + g", e: { min: 1, max: 3 }, c: "j + e", L1: "L0 + i * sm", L2: "L0 + j * sm", x: "L0 + c * sm", d1: "c * sm", d2: "L2 + (c - j) * (L2 - L1)", d3: "(c - j) * sm + L0", d4: "L2 + c * sm" }, [],
        T("Bir yaya {=100*i} g asılınca yayın boyu {L1} cm, {=100*j} g asılınca {L2} cm oluyor (şekil). Boydaki uzama asılan kütleyle doğru orantılı olduğuna göre {=100*c} g asılınca yayın boyu kaç cm olur?",
          "With {=100*i} g on it a spring is {L1} cm long, and with {=100*j} g it is {L2} cm long (figure). The extension is proportional to the hanging mass. How long, in cm, is the spring with {=100*c} g?",
          "Mit {=100*i} g ist eine Feder {L1} cm lang, mit {=100*j} g ist sie {L2} cm lang (Abbildung). Die Verlängerung ist proportional zur angehängten Masse. Wie lang ist die Feder in cm mit {=100*c} g?"),
        S(["Her 100 g için uzama: ({L2} − {L1}) ÷ ({j} − {i}) = {sm} cm.", "Yayın yüksüz boyu: {L1} − {i} · {sm} = {L0} cm.", "{=100*c} g için boy: {L0} + {c} · {sm} = {x} cm."],
          ["Extension per 100 g: ({L2} − {L1}) ÷ ({j} − {i}) = {sm} cm.", "Unloaded length: {L1} − {i} · {sm} = {L0} cm.", "Length with {=100*c} g: {L0} + {c} · {sm} = {x} cm."],
          ["Verlängerung je 100 g: ({L2} − {L1}) ÷ ({j} − {i}) = {sm} cm.", "Länge ohne Last: {L1} − {i} · {sm} = {L0} cm.", "Länge mit {=100*c} g: {L0} + {c} · {sm} = {x} cm."]), { unit: "cm" }),
      K({ k: { min: 2, max: 3 }, i: { min: 2, max: 8 }, y0: "5 * i", j: { min: 2, max: 6 }, c1: "5 * j", h: { min: 2, max: 4 }, g: "10 * h", m: { min: 1, max: 3 }, e: "10 * m", c3: "c1 + g + e", x: "y0 + k * c3", d1: "k * c3", d2: "y0 + k * c1 + k * g + e", d3: "y0 + k * (c3 - c1)", d4: "y0 + c3" }, [],
        T("Z ölçekli bir termometre ile °C ölçekli bir termometre aynı suya daldırılıyor; iki farklı sıcaklıkta okunan değerler şekildeki gibidir. İki ölçek arasında doğrusal bir ilişki olduğuna göre sıcaklık {c3} °C iken Z termometresi kaç gösterir?",
          "A thermometer with a Z scale and one with a °C scale are put into the same water; the readings at two temperatures are shown in the figure. The two scales are linearly related. What does the Z thermometer read at {c3} °C?",
          "Ein Thermometer mit Z-Skala und eines mit °C-Skala stehen im selben Wasser; die Abbildung zeigt die Werte bei zwei Temperaturen. Die Skalen hängen linear zusammen. Was zeigt das Z-Thermometer bei {c3} °C?"),
        S(["1 °C'lik artış Z'de ({=y0+k*(c1+g)} − {=y0+k*c1}) ÷ ({=c1+g} − {c1}) = {k} birimdir.", "0 °C'ye karşılık gelen değer: {=y0+k*c1} − {c1} · {k} = {y0} °Z.", "{c3} °C için: {y0} + {k} · {c3} = {x} °Z."],
          ["A rise of 1 °C is ({=y0+k*(c1+g)} − {=y0+k*c1}) ÷ ({=c1+g} − {c1}) = {k} units on Z.", "0 °C corresponds to {=y0+k*c1} − {c1} · {k} = {y0} °Z.", "At {c3} °C: {y0} + {k} · {c3} = {x} °Z."],
          ["1 °C mehr sind ({=y0+k*(c1+g)} − {=y0+k*c1}) ÷ ({=c1+g} − {c1}) = {k} Einheiten auf Z.", "0 °C entspricht {=y0+k*c1} − {c1} · {k} = {y0} °Z.", "Bei {c3} °C: {y0} + {k} · {c3} = {x} °Z."]), { unit: "°Z" }),
      K({ d: { min: 2, max: 4 }, i1: { min: 1, max: 3 }, g: { min: 1, max: 3 }, i2: "i1 + g", e: { min: 1, max: 3 }, i3: "i2 + e", T1: { min: 16, max: 30 }, T2: "T1 - d * g", x: "T1 - d * (i3 - i1)", d1: "T2 - (T1 - T2)", d2: "T1 - d * i3", d3: "T2 + d * e", d4: "d * (i3 - i1)" }, ["x >= 1", "g != e", "i3 <= 7", "T1 + d * i1 <= 36"],
        T("Bir dağda yükseldikçe hava sıcaklığı yüksekliğe göre doğrusal olarak azalıyor. {=500*i1} m yükseklikte sıcaklık {T1} °C, {=500*i2} m yükseklikte {T2} °C olarak ölçülüyor (şekil). {=500*i3} m yükseklikte sıcaklık kaç °C olur?",
          "On a mountain the air temperature falls linearly with altitude. It is {T1} °C at {=500*i1} m and {T2} °C at {=500*i2} m (figure). What is the temperature, in °C, at {=500*i3} m?",
          "An einem Berg sinkt die Lufttemperatur linear mit der Höhe. In {=500*i1} m Höhe sind es {T1} °C, in {=500*i2} m Höhe {T2} °C (Abbildung). Wie warm ist es in {=500*i3} m Höhe in °C?"),
        S(["Her 500 m'de düşüş: ({T1} − {T2}) ÷ {g} = {d} °C.", "{=500*i2} m'den {=500*i3} m'ye {e} tane 500 m'lik yükselme vardır.", "Sıcaklık = {T2} − {e} · {d} = {x} °C."],
          ["Drop per 500 m: ({T1} − {T2}) ÷ {g} = {d} °C.", "From {=500*i2} m to {=500*i3} m there are {e} steps of 500 m.", "Temperature = {T2} − {e} · {d} = {x} °C."],
          ["Abnahme je 500 m: ({T1} − {T2}) ÷ {g} = {d} °C.", "Von {=500*i2} m bis {=500*i3} m sind es {e} Schritte zu je 500 m.", "Temperatur = {T2} − {e} · {d} = {x} °C."]), { unit: "°C" }),
      K({ r: { min: 2, max: 5 }, i: { min: 3, max: 8 }, F: "5 * i", j: { min: 2, max: 4 }, t1: "5 * j", h: { min: 1, max: 4 }, dt: "5 * h", m: { min: 2, max: 6 }, e: "5 * m", t2: "t1 + dt", t3: "t2 + e", x: "F + r * t3", d1: "r * t3", d2: "2 * F + r * (t1 + t2)", d3: "2 * F + r * t2 + r * e", d4: "F + r * e" }, [],
        T("Bir bisiklet kiralama noktasında sabit bir açılış ücreti ile kullanılan her dakika için eşit ücret alınıyor. İki kiralama fişi şekildedir. {t3} dakikalık bir kiralama kaç TL tutar?",
          "A bike rental charges a fixed start fee plus the same amount for every minute used. Two receipts are shown in the figure. What does a rental of {t3} minutes cost, in TL?",
          "Ein Fahrradverleih verlangt eine feste Grundgebühr und je Minute denselben Betrag. Die Abbildung zeigt zwei Belege. Wie viel TL kostet eine Fahrt von {t3} Minuten?"),
        S(["Dakika ücreti: ({=F+r*t2} − {=F+r*t1}) ÷ ({t2} − {t1}) = {r} TL.", "Açılış ücreti: {=F+r*t1} − {t1} · {r} = {F} TL.", "{t3} dakika: {F} + {t3} · {r} = {x} TL."],
          ["Price per minute: ({=F+r*t2} − {=F+r*t1}) ÷ ({t2} − {t1}) = {r} TL.", "Start fee: {=F+r*t1} − {t1} · {r} = {F} TL.", "{t3} minutes: {F} + {t3} · {r} = {x} TL."],
          ["Preis je Minute: ({=F+r*t2} − {=F+r*t1}) ÷ ({t2} − {t1}) = {r} TL.", "Grundgebühr: {=F+r*t1} − {t1} · {r} = {F} TL.", "{t3} Minuten: {F} + {t3} · {r} = {x} TL."]), { unit: "TL" }),
    ],
  });
  // ---------- 3) Girdiyi bulma ----------
  add({
    id: "mat-9-girdi-bulma", topic: "mat-fonksiyon",
    ...K({ a: { min: 2, max: 5 }, b: { min: 1, max: 9 }, c: { min: 2, max: 4 }, j: { min: 1, max: 8 }, d: "c * j", z: { min: 3, max: 15 }, x: "z", d1: "a * z + b", d2: "a * z", d3: "a * z + 2 * b", d4: "a * a * z" }, ["c * (a * z + b) - d > 0", "d != c * (a * z + b)"],
      T("Birinci makine girilen sayıyı {a} ile çarpıp {b} ekliyor; çıkan sayıyı alan ikinci makine {c} ile çarpıp {d} çıkarıyor (şekil). İkinci makineden {=c*(a*z+b)-d} çıktığına göre birinci makineye hangi sayı girilmiştir?",
        "The first machine multiplies the input by {a} and adds {b}; the second machine multiplies that result by {c} and subtracts {d} (figure). The second machine outputs {=c*(a*z+b)-d}. Which number was put into the first machine?",
        "Die erste Maschine multipliziert die Eingabe mit {a} und addiert {b}; die zweite multipliziert das Ergebnis mit {c} und subtrahiert {d} (Abbildung). Die zweite Maschine gibt {=c*(a*z+b)-d} aus. Welche Zahl wurde in die erste Maschine eingegeben?"),
      S(["İkinci makine geri alınır: ({=c*(a*z+b)-d} + {d}) ÷ {c} = {=a*z+b}.", "Birinci makine geri alınır: ({=a*z+b} − {b}) ÷ {a} = {x}."],
        ["Undo the second machine: ({=c*(a*z+b)-d} + {d}) ÷ {c} = {=a*z+b}.", "Undo the first machine: ({=a*z+b} − {b}) ÷ {a} = {x}."],
        ["Zweite Maschine rückgängig: ({=c*(a*z+b)-d} + {d}) ÷ {c} = {=a*z+b}.", "Erste Maschine rückgängig: ({=a*z+b} − {b}) ÷ {a} = {x}."])),
    // Kurgular: iki makine, eşleme diyagramı, azalan doğru grafiği, değer tablosu, duvar kenarında çit
    scenarios: [
      {},
      K({ m: { min: 2, max: 6 }, n: { min: 1, max: 12 }, x1: { min: 1, max: 5 }, g: { min: 1, max: 4 }, h: { min: 2, max: 9 }, x: "x1 + g + h", d1: "x1 + g + m * h", d2: "g + h", d3: "h", d4: "x1 + 2 * g" }, [],
        T("Şekildeki eşleme diyagramı, A kümesinden B kümesine tanımlı doğrusal f fonksiyonunu gösteriyor. \"?\" ile gösterilen eleman kaçtır?",
          "The mapping diagram shows a linear function f from set A to set B. Which number stands at the \"?\"?",
          "Das Pfeildiagramm zeigt eine lineare Funktion f von der Menge A in die Menge B. Welche Zahl steht an der Stelle \"?\"?"),
        S(["f(x) = mx + n. Eğim: ({=m*(x1+g)+n} − {=m*x1+n}) ÷ ({=x1+g} − {x1}) = {m}.", "n = {=m*x1+n} − {m} · {x1} = {n}.", "Aranan elemana t denirse {m}t + {n} = {=m*x+n}, t = {x}."],
          ["f(x) = mx + n. Slope: ({=m*(x1+g)+n} − {=m*x1+n}) ÷ ({=x1+g} − {x1}) = {m}.", "n = {=m*x1+n} − {m} · {x1} = {n}.", "For the missing element t: {m}t + {n} = {=m*x+n}, so t = {x}."],
          ["f(x) = mx + n. Steigung: ({=m*(x1+g)+n} − {=m*x1+n}) ÷ ({=x1+g} − {x1}) = {m}.", "n = {=m*x1+n} − {m} · {x1} = {n}.", "Für das gesuchte Element t: {m}t + {n} = {=m*x+n}, also t = {x}."])),
      K({ m: { min: 2, max: 5 }, p: { min: 2, max: 6 }, e: { min: 1, max: 6 }, k: { min: 2, max: 20 }, x: "p + e", d1: "e", d2: "p + m * e", d3: "k + m * (p + e) - k", d4: "p + e + k" }, ["m * p * 10 >= (k + m * (p + e)) * 2", "(k + m * e) * 10 >= (k + m * (p + e)) * 2", "d3 > x"],
        T("Şekilde doğrusal bir fonksiyonun grafiğinin bir parçası verilmiştir. Doğru aynı biçimde uzatılırsa ordinatı {k} olan noktanın apsisi kaç olur?",
          "The figure shows part of the graph of a linear function. If the line is continued, what is the x-coordinate of its point whose y-coordinate is {k}?",
          "Die Abbildung zeigt einen Teil des Graphen einer linearen Funktion. Welche x-Koordinate hat bei verlängerter Gerade der Punkt mit der y-Koordinate {k}?"),
        S(["x bir arttığında y değişimi: ({=k+m*e} − {=k+m*(p+e)}) ÷ {p} = −{m}.", "Doğrunun denklemi: y = {=k+m*(p+e)} − {m}x.", "{k} = {=k+m*(p+e)} − {m}x eşitliğinden x = {x}."],
          ["Change in y per unit of x: ({=k+m*e} − {=k+m*(p+e)}) ÷ {p} = −{m}.", "Equation of the line: y = {=k+m*(p+e)} − {m}x.", "From {k} = {=k+m*(p+e)} − {m}x we get x = {x}."],
          ["Änderung von y je x-Schritt: ({=k+m*e} − {=k+m*(p+e)}) ÷ {p} = −{m}.", "Geradengleichung: y = {=k+m*(p+e)} − {m}x.", "Aus {k} = {=k+m*(p+e)} − {m}x folgt x = {x}."])),
      K({ m: { min: 3, max: 8 }, r: { min: 7, max: 12 }, q: { min: 5, max: 10 }, x: "100 * q", d1: "100 * (q - 3)", d2: "100 * (q - 1)", d3: "100 * (q + 3)", d4: "100 * r" }, ["q < r"],
        T("Bir otomobilin deposunda kalan yakıt, gidilen yolun doğrusal fonksiyonudur. Ölçülen değerler tablodadır. Depoda {=m*(r-q)} L yakıt kaldığında otomobil kaç km yol gitmiş olur?",
          "The fuel left in a car's tank is a linear function of the distance driven. The table shows the measured values. How many km has the car driven when {=m*(r-q)} L are left?",
          "Der Restsprit im Tank eines Autos hängt linear von der gefahrenen Strecke ab. Die Tabelle zeigt die Messwerte. Wie viele km ist das Auto gefahren, wenn noch {=m*(r-q)} L im Tank sind?"),
        S(["Her 100 km'de {=m*(r-1)} − {=m*(r-2)} = {m} L yakıt harcanıyor.", "100 km noktasından sonra harcanan: {=m*(r-1)} − {=m*(r-q)} = {=m*(q-1)} L.", "Yol = 100 + {=m*(q-1)} ÷ {m} · 100 = {x} km."],
          ["Every 100 km uses {=m*(r-1)} − {=m*(r-2)} = {m} L.", "Used after the 100 km mark: {=m*(r-1)} − {=m*(r-q)} = {=m*(q-1)} L.", "Distance = 100 + {=m*(q-1)} ÷ {m} · 100 = {x} km."],
          ["Je 100 km werden {=m*(r-1)} − {=m*(r-2)} = {m} L verbraucht.", "Verbrauch nach der 100-km-Marke: {=m*(r-1)} − {=m*(r-q)} = {=m*(q-1)} L.", "Strecke = 100 + {=m*(q-1)} ÷ {m} · 100 = {x} km."]), { unit: "km" }),
      K({ z: { min: 6, max: 18 }, e: { min: 1, max: 5 }, x: "z + 3 * e", d1: "z", d2: "z + e", d3: "2 * z + 3 * e", d4: "z + 2 * e" }, ["3 * e <= 2 * z"],
        T("Bir duvarın önüne dikdörtgen biçiminde bir bahçe yapılıyor; duvar tarafına çit çekilmiyor. {=3*z+3*e} m çit kullanılıyor ve duvara paralel kenar y, duvara dik x kenarlarının her birinden {=3*e} m uzun oluyor (şekil). y kaç metredir?",
          "A rectangular garden is built against a wall, with no fence along the wall. {=3*z+3*e} m of fence is used, and the side y parallel to the wall is {=3*e} m longer than each side x perpendicular to it (figure). How long is y in metres?",
          "Vor einer Mauer entsteht ein rechteckiger Garten; an der Mauerseite wird kein Zaun gesetzt. Verbraucht werden {=3*z+3*e} m Zaun, die Seite y parallel zur Mauer ist {=3*e} m länger als jede der Seiten x senkrecht dazu (Abbildung). Wie lang ist y in Metern?"),
        S(["Çit: x + x + y = {=3*z+3*e} ve y = x + {=3*e}.", "3x + {=3*e} = {=3*z+3*e}, buradan x = {z}.", "y = {z} + {=3*e} = {x} m."],
          ["Fence: x + x + y = {=3*z+3*e} and y = x + {=3*e}.", "3x + {=3*e} = {=3*z+3*e}, so x = {z}.", "y = {z} + {=3*e} = {x} m."],
          ["Zaun: x + x + y = {=3*z+3*e} und y = x + {=3*e}.", "3x + {=3*e} = {=3*z+3*e}, also x = {z}.", "y = {z} + {=3*e} = {x} m."]), { unit: "m" }),
    ],
  });
  // ---------- 4) Grafikten özellik okuma ----------
  add({
    id: "mat-9-grafik-ozellik", topic: "mat-fonksiyon",
    ...K({ t: { min: 1, max: 3 }, p: { min: 1, max: 3 }, q: { min: 1, max: 3 }, r: { min: 1, max: 2 }, s: { min: 1, max: 2 }, u: "12 - t - p - q - r - s", a: { min: 1, max: 3 }, b: { min: 1, max: 3 }, c: { min: 1, max: 3 }, e: { min: 1, max: 3 }, x: "2 * (p + q + u)", d1: "2 * (p + q)", d2: "2 * u", d3: "24 - x", d4: "24 - 2 * t" }, ["u >= 1", "u <= 4"],
      T("Grafik, bir kentte bir gün boyunca ölçülen hava sıcaklığını gösteriyor. Sıcaklık toplam kaç saat 0 °C'nin altında kalmıştır?",
        "The graph shows the air temperature in a town over one day. For how many hours in total was the temperature below 0 °C?",
        "Das Diagramm zeigt die Lufttemperatur in einer Stadt während eines Tages. Wie viele Stunden lag die Temperatur insgesamt unter 0 °C?"),
      S(["Grafik sıfır çizgisinin altına {=2*t}. saatte iniyor, {=2*(t+p+q)}. saatte çıkıyor: {=2*(p+q)} saat.", "İkinci kez {=2*(12-u)}. saatte altına iniyor ve gün sonuna kadar altında kalıyor: {=2*u} saat.", "Toplam {=2*(p+q)} + {=2*u} = {x} saat."],
        ["The graph goes below zero at hour {=2*t} and comes back at hour {=2*(t+p+q)}: {=2*(p+q)} hours.", "It goes below again at hour {=2*(12-u)} and stays below until the end of the day: {=2*u} hours.", "Total {=2*(p+q)} + {=2*u} = {x} hours."],
        ["Bei Stunde {=2*t} sinkt die Kurve unter null und kehrt bei Stunde {=2*(t+p+q)} zurück: {=2*(p+q)} Stunden.", "Bei Stunde {=2*(12-u)} sinkt sie erneut und bleibt bis Tagesende darunter: {=2*u} Stunden.", "Insgesamt {=2*(p+q)} + {=2*u} = {x} Stunden."])),
    // Kurgular: sıcaklık, dron, denizaltı, görüntü kümesi, batarya
    scenarios: [
      {},
      K({ u1: { min: 1, max: 3 }, f1: { min: 1, max: 2 }, a1: { min: 1, max: 2 }, u2: { min: 1, max: 3 }, f2: { min: 1, max: 2 }, a2: { min: 1, max: 3 }, h1: { min: 2, max: 4 }, h2: { min: 1, max: 3 }, h3: { min: 3, max: 6 }, x: "5 * (u1 + u2)", d1: "5 * (u1 + f1 + u2)", d2: "5 * (u1 + f1 + u2 + f2)", d3: "5 * (a1 + a2)", d4: "5 * u2" }, ["h2 < h1", "h3 > h2", "u1 + f1 + a1 + u2 + f2 + a2 <= 12"],
        T("Grafik, bir dronun kalkışından inişine kadarki yüksekliğini gösteriyor. Dron uçuş boyunca toplam kaç saniye yükselmiştir?",
          "The graph shows the height of a drone from take-off to landing. For how many seconds in total was the drone climbing?",
          "Das Diagramm zeigt die Höhe einer Drohne vom Start bis zur Landung. Wie viele Sekunden stieg die Drohne insgesamt?"),
        S(["Yükselme, grafiğin yukarı gittiği aralıklardır; yatay parçalar sayılmaz.", "İlk yükselme: 0 s ile {=5*u1} s arası, {=5*u1} s.", "İkinci yükselme: {=5*(u1+f1+a1)} s ile {=5*(u1+f1+a1+u2)} s arası, {=5*u2} s; toplam {x} s."],
          ["Climbing means the graph goes up; flat parts do not count.", "First climb: from 0 s to {=5*u1} s, {=5*u1} s.", "Second climb: from {=5*(u1+f1+a1)} s to {=5*(u1+f1+a1+u2)} s, {=5*u2} s; total {x} s."],
          ["Steigen heißt, die Kurve geht nach oben; waagerechte Stücke zählen nicht.", "Erster Steigflug: von 0 s bis {=5*u1} s, also {=5*u1} s.", "Zweiter Steigflug: von {=5*(u1+f1+a1)} s bis {=5*(u1+f1+a1+u2)} s, also {=5*u2} s; zusammen {x} s."]), { unit: "s" }),
      K({ a: { min: 1, max: 9 }, b: { min: 1, max: 9 }, c: { min: 1, max: 9 }, d: { min: 1, max: 9 }, e: { min: 1, max: 9 }, g: { min: 1, max: 9 }, hi: "max(a, b, c, d, e, g)", lo: "min(a, b, c, d, e, g)", st: "max(abs(a - b), abs(b - c), abs(c - d), abs(d - e), abs(e - g))", x: "20 * (hi - lo)", d1: "20 * hi", d2: "20 * abs(g - a)", d3: "20 * (hi + lo)", d4: "20 * st" }, ["hi - lo >= 3", "a != b", "b != c", "c != d", "d != e", "e != g"],
        T("Bir denizaltının deniz yüzeyine göre konumu grafikte verilmiştir (yüzeyin altı negatif). Denizaltının bu süre boyunca ulaştığı en derin ve en sığ konumlar arasında kaç metre fark vardır?",
          "The graph shows the position of a submarine relative to the sea surface (below is negative). By how many metres do the deepest and the shallowest positions it reached differ?",
          "Das Diagramm zeigt die Position eines U-Boots relativ zum Meeresspiegel (darunter negativ). Wie viele Meter liegen zwischen der tiefsten und der flachsten erreichten Position?"),
        S(["En sığ konum grafiğin en üst noktası: −{=20*lo} m.", "En derin konum grafiğin en alt noktası: −{=20*hi} m.", "Fark: −{=20*lo} − (−{=20*hi}) = {x} m."],
          ["The shallowest position is the highest point of the graph: −{=20*lo} m.", "The deepest position is the lowest point: −{=20*hi} m.", "Difference: −{=20*lo} − (−{=20*hi}) = {x} m."],
          ["Die flachste Position ist der höchste Punkt: −{=20*lo} m.", "Die tiefste Position ist der tiefste Punkt: −{=20*hi} m.", "Unterschied: −{=20*lo} − (−{=20*hi}) = {x} m."]), { unit: "m" }),
      K({ o: { min: 1, max: 5 }, w1: { min: 1, max: 3 }, w2: { min: 1, max: 3 }, w3: { min: 1, max: 3 }, w4: { min: 1, max: 3 }, y0: { min: -4, max: 5 }, y1: { min: -4, max: 5 }, y2: { min: -4, max: 5 }, y3: { min: -4, max: 5 }, y4: { min: -4, max: 5 }, hi: "max(y0, y1, y2, y3, y4)", lo: "min(y0, y1, y2, y3, y4)", x: "hi - lo + 1", d1: "hi - lo", d2: "hi - lo - 1", d3: "w1 + w2 + w3 + w4 + 1", d4: "hi" }, ["y0 != y1", "y1 != y2", "y2 != y3", "y3 != y4", "lo < 0", "hi > 0", "o < w1 + w2 + w3 + w4"],
        T("Grafiği verilen f fonksiyonunun görüntü kümesinde kaç tane tam sayı vardır?",
          "How many integers are in the range of the function f whose graph is shown?",
          "Wie viele ganze Zahlen enthält die Wertemenge der dargestellten Funktion f?"),
        S(["Görüntü kümesi grafiğin y eksenindeki izdüşümüdür: [{lo}, {hi}].", "Bu aralıktaki tam sayılar: {hi} − ({lo}) + 1 = {x}."],
          ["The range is the projection of the graph onto the y-axis: [{lo}, {hi}].", "Integers in it: {hi} − ({lo}) + 1 = {x}."],
          ["Die Wertemenge ist die Projektion des Graphen auf die y-Achse: [{lo}, {hi}].", "Ganze Zahlen darin: {hi} − ({lo}) + 1 = {x}."])),
      K({ t: { min: 2, max: 4 }, p: { min: 1, max: 2 }, q: { min: 1, max: 2 }, r: { min: 1, max: 2 }, s: { min: 1, max: 2 }, u: { min: 1, max: 2 }, i: { min: 3, max: 5 }, h0: "20 * i", j: { min: 0, max: 1 }, lo: "20 * j", k: { min: 3, max: 5 }, hi: "20 * k", m: { min: 0, max: 1 }, son: "20 * m", T1: "t + p + q + r + s + u", x: "t + r + s", d1: "T1 - x", d2: "t", d3: "r + s", d4: "t + p + q + r + s" }, [],
        T("Grafik, bir telefonun şarj düzeyinin zamana göre değişimini gösteriyor. Şarj düzeyi toplam kaç saat %40'ın üzerinde kalmıştır?",
          "The graph shows how a phone's battery level changes over time. For how many hours in total was it above 40%?",
          "Das Diagramm zeigt den Akkustand eines Handys im Zeitverlauf. Wie viele Stunden lag er insgesamt über 40 %?"),
        S(["%40 çizgisinin üstündeki ilk bölüm: 0 ile {t}. saat arası, {t} saat.", "İkinci bölüm: {=t+p+q}. saat ile {=t+p+q+r+s}. saat arası, {=r+s} saat.", "Toplam {t} + {=r+s} = {x} saat."],
          ["First part above the 40% line: from hour 0 to hour {t}, {t} hours.", "Second part: from hour {=t+p+q} to hour {=t+p+q+r+s}, {=r+s} hours.", "Total {t} + {=r+s} = {x} hours."],
          ["Erster Abschnitt über der 40-%-Linie: von Stunde 0 bis {t}, also {t} Stunden.", "Zweiter Abschnitt: von Stunde {=t+p+q} bis {=t+p+q+r+s}, also {=r+s} Stunden.", "Insgesamt {t} + {=r+s} = {x} Stunden."])),
    ],
  });
})();
