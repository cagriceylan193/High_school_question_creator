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
        s.add(f.text(102, 62, L(f, "paket (" + v.Q + " GB dahil)", "plan (" + v.Q + " GB included)", "Tarif (" + v.Q + " GB inklusive)"), { size: 11, a: "start" }), f.text(302, 80, v.F + " TL", { size: 11, cls: "b", a: "end" }));
        s.add(f.text(102, 100, L(f, "paket aşımı, her 1 GB", "extra, per 1 GB", "Zusatz, je 1 GB"), { size: 11, a: "start" }), f.text(302, 116, v.b + " TL", { size: 11, cls: "b", a: "end" }));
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
        s.add(f.line(10, taban, 310, taban, "ln"), f.polyline([[112, taban], [yam(28), 28], [308, 96]], "ln thick"), f.text(14, 196, L(f, "deniz seviyesi", "sea level", "Meeresspiegel"), { size: 11, cls: "mut", a: "start" }));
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
        s.add(f.table(8, 30, [96, 52, 52, 52, 52], 36, [
          [L(f, "yol (km)", "distance (km)", "Strecke (km)"), 100, 200, 300, "?"],
          [L(f, "kalan yakıt (L)", "fuel left (L)", "Restsprit (L)"), v.m * (v.r - 1), v.m * (v.r - 2), v.m * (v.r - 3), v.m * (v.r - v.x)],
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
        const t = kaydir([v.u1, v.f1, v.d1, v.u2, v.f2, v.d2]), y = [0, v.h1, v.h1, v.h2, v.h3, v.h3, 0];
        return kareli(f, t.map((x, i) => [x, 10 * y[i]]), v.u1 + v.f1 + v.d1 + v.u2 + v.f2 + v.d2, (i) => String(10 * i), 0, 60, 10, L(f, "süre (s)", "time (s)", "Zeit (s)"), L(f, "yükseklik (m)", "height (m)", "Höhe (m)"));
      },
      (v, f) => kareli(f, [v.a, v.b, v.c, v.d, v.e, v.g].map((y, i) => [i, -20 * y]), 5, (i) => String(10 * i), -180, 0, 20, L(f, "süre (dk)", "time (min)", "Zeit (min)"), L(f, "denizaltının konumu (m)", "submarine position (m)", "Position des U-Boots (m)")),
      (v, f) => {
        const t = kaydir([v.w1, v.w2, v.w3, v.w4]), nx = t[4], s = kareli(f, [v.y0, v.y1, v.y2, v.y3, v.y4].map((y, i) => [t[i], y]), nx, (i) => (i - v.o < 0 ? "−" : "") + Math.abs(i - v.o), -4, 5, 1, "x", "y");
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
})();
