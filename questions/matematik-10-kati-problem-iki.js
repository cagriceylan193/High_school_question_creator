// MATEMATİK · 10. sınıf: birleşik katı cisimler, tek adımlı problem modelleri ve karar problemleri (#306).
// Her kalıpta 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-10-kati-problem-iki.js dilim toplama, sayma ve deneme ile bulur.
(function () {
  "use strict";
  const { L3 } = QB.ORTAK;
  const T = (tr, en, de) => ({ tr, en, de });
  const distinct = (exprs) => {
    const out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(1000000 * (${exprs[i]})) != round(1000000 * (${exprs[j]}))`);
    return out;
  };
  const ANS = ["x", "d1", "d2", "d3", "d4"];
  const K = (vars, where, text, steps, extra) => ({ vars, where: [...ANS.map((v) => `${v} > 0`), ...distinct(ANS), ...where], answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"], text, steps, ...(extra || {}) });

  // ---------- şekil yardımcıları ----------
  const L = (f, tr, en, de) => f.t({ tr, en, de });
  const et = (f, x, y, s, o) => f.text(x, y, s, { size: 11, cls: "b", halo: true, ...(o || {}) });
  const eksi = (n) => (n < 0 ? "−" + -n : String(n));
  const kutu = (f, s, x, y, w, h, cls) => s.add(f.rect(x, y, w, h, cls || "obj"), f.rect(x, y, w, h, "ln"));
  // koordinat düzlemi: veri aralığını kutuya oturtur, eksenleri çizer
  const duzlem = (f, s, xmin, xmax, ymin, ymax, o = {}) => {
    const x0 = o.x0 || 40, y0 = o.y0 || 24, w = o.w || 240, h = o.h || 150;
    const X = (x) => x0 + ((x - xmin) / (xmax - xmin)) * w, Y = (y) => y0 + h - ((y - ymin) / (ymax - ymin)) * h;
    s.add(f.arrow(x0 - 12, Y(0), x0 + w + 18, Y(0), "thin"), f.text(x0 + w + 16, Y(0) + 13, o.xad || "x", { size: 11 }), f.arrow(X(0), y0 + h + 10, X(0), y0 - 12, "thin"), f.text(X(0) - 8, y0 - 8, o.yad || "y", { size: 11, a: "end" }));
    const egri = (fn, a, b, cls) => f.polyline(Array.from({ length: 81 }, (_, i) => { const x = a + ((b - a) * i) / 80; return [X(x), Y(fn(x))]; }), cls || "plot");
    const iz = (x, y) => s.add(f.line(X(x), Y(0), X(x), Y(y), "dash"), f.line(X(0), Y(y), X(x), Y(y), "dash"));
    return { X, Y, P: (x, y) => [X(x), Y(y)], egri, iz };
  };
  const nokta = (f, s, p, bos) => s.add(f.circle(p[0], p[1], 3.5, bos ? "obj" : "dot"));
  const tablo = (f, s, x, y, w, rows, h) => s.add(f.table(x, y, w, h || 26, rows));
  const PI = T("(π = 3 alınız.)", "(Take π = 3.)", "(Nimm π = 3.)");
  const Tp = (tr, en, de) => T(tr + " " + PI.tr, en + " " + PI.en, de + " " + PI.de);
  const elips = (f, cx, cy, rx, ry, cls) => f.path(`M${cx - rx},${cy} A${rx},${ry} 0 1 0 ${cx + rx},${cy} A${rx},${ry} 0 1 0 ${cx - rx},${cy} Z`, cls || "ln");

  // ---------- 1) Birleşik cisimler (zor) ----------
  const TRP = [[3, 4, 5], [4, 3, 5], [6, 8, 10], [8, 6, 10], [5, 12, 13], [12, 5, 13], [8, 15, 17], [9, 12, 15], [12, 9, 15]];
  const sira = (i) => TRP.map((t, k) => String(t[i])).reduceRight((acc, val, k) => (acc === null ? val : `if(t == ${k}, ${val}, ${acc})`), null);
  const KT = [
    // --- kum saati ---
    K({ r: { min: 2, max: 8 }, h: { min: 4, max: 15 }, q: { values: [2, 3, 4, 6, 8, 9, 12] }, x: "r * r * h / q", d1: "2 * r * r * h / q", d2: "3 * r * r * h / q", d3: "r * h / q", d4: "r * r * h / (2 * q)" }, ["(r * r * h) % (2 * q) == 0", "(r * h) % q == 0", "r != 3"],
      Tp("Şekildeki kum saati, tepeleri birleşen iki eş dik koniden oluşuyor. Konilerin taban yarıçapı {r} cm, yüksekliği {h} cm'dir. Üstteki koni ağzına kadar kumla doludur ve kum alttaki koniye saniyede {q} cm³ akmaktadır. Üstteki koni kaç saniyede boşalır?",
        "The hourglass in the figure consists of two congruent right cones joined at their tips, each with base radius {r} cm and height {h} cm. The upper cone is full of sand, which flows down at {q} cm³ per second. After how many seconds is the upper cone empty?",
        "Die Sanduhr besteht aus zwei gleichen geraden Kegeln, die sich an den Spitzen berühren, mit Grundradius {r} cm und Höhe {h} cm. Der obere Kegel ist voll Sand, der mit {q} cm³ pro Sekunde nach unten rieselt. Nach wie vielen Sekunden ist der obere Kegel leer?"),
      L3(["Üst koninin hacmi π · r² · h / 3 = 3 · {=r*r} · {h} / 3 = {=r*r*h} cm³.", "Süre {=r*r*h} / {q} = {x} saniye."], ["Volume of the upper cone π · r² · h / 3 = 3 · {=r*r} · {h} / 3 = {=r*r*h} cm³.", "Time {=r*r*h} / {q} = {x} s."], ["Volumen des oberen Kegels π · r² · h / 3 = 3 · {=r*r} · {h} / 3 = {=r*r*h} cm³.", "Zeit {=r*r*h} / {q} = {x} s."]),
      { figure: (v, f) => {
        const k = Math.min(90 / v.h, 70 / v.r), R = v.r * k, H = v.h * k, cx = 150, y = 36 + H, s = f.svg(320, 2 * H + 36 + R * 0.22 + 12);
        s.add(f.poly([[cx - R, y - H], [cx + R, y - H], [cx, y]], "liq2"), f.polyline([[cx - R, y - H], [cx, y], [cx + R, y - H]], "ln"), elips(f, cx, y - H, R, R * 0.22));
        s.add(f.polyline([[cx - R, y + H], [cx, y], [cx + R, y + H]], "ln"), elips(f, cx, y + H, R, R * 0.22), f.line(cx, y - H, cx + R, y - H, "dash"));
        s.add(et(f, cx + R / 2, y - H - R * 0.22 - 8, v.r + " cm"), f.dimV(cx + R + 18, y - H, y, v.h + " cm"), f.dimV(cx + R + 18, y, y + H, v.h + " cm"));
        return s;
      } }),
    // --- dondurma külahı ve yarım küre ---
    K({ r: { min: 2, max: 6 }, h: { min: 7, max: 18 }, x: "r * r * h + 2 * r * r * r", d1: "r * r * h + 4 * r * r * r", d2: "3 * r * r * h + 2 * r * r * r", d3: "r * r * h", d4: "r * r * h + 3 * r * r * r" }, ["h > 2 * r"],
      Tp("Yarıçapı {r} cm, yüksekliği {h} cm olan dik koni biçimindeki külah dondurmayla tamamen doldurulup üstüne aynı yarıçaplı yarım küre biçiminde dondurma ekleniyor (şekil). Toplam dondurma kaç cm³'tür?",
        "A right-cone wafer with radius {r} cm and height {h} cm is filled completely with ice cream and topped with a hemisphere of the same radius (figure). What is the total volume of ice cream in cm³?",
        "Eine kegelförmige Waffel mit Radius {r} cm und Höhe {h} cm wird ganz mit Eis gefüllt und mit einer Halbkugel desselben Radius gekrönt (Abbildung). Wie viel cm³ Eis sind das insgesamt?"),
      L3(["Koni: 3 · {=r*r} · {h} / 3 = {=r*r*h} cm³.", "Yarım küre: (4 · 3 · {=r*r*r} / 3) / 2 = {=2*r*r*r} cm³.", "Toplam {x} cm³."], ["Cone: 3 · {=r*r} · {h} / 3 = {=r*r*h} cm³.", "Hemisphere: (4 · 3 · {=r*r*r} / 3) / 2 = {=2*r*r*r} cm³.", "Total {x} cm³."], ["Kegel: 3 · {=r*r} · {h} / 3 = {=r*r*h} cm³.", "Halbkugel: (4 · 3 · {=r*r*r} / 3) / 2 = {=2*r*r*r} cm³.", "Zusammen {x} cm³."]),
      { unit: "cm³", figure: (v, f) => {
        const s = f.svg(320, 232), k = Math.min(180 / (v.h + v.r), 60 / v.r), R = v.r * k, H = v.h * k, cx = 140, y = 14 + R;
        s.add(f.path(`M${cx - R},${y} A${R},${R} 0 0 1 ${cx + R},${y} Z`, "liq3"), f.path(`M${cx - R},${y} A${R},${R} 0 0 1 ${cx + R},${y}`, "ln"), f.poly([[cx - R, y], [cx + R, y], [cx, y + H]], "liq2"), f.polyline([[cx - R, y], [cx, y + H], [cx + R, y]], "ln"), elips(f, cx, y, R, R * 0.2));
        s.add(f.line(cx, y, cx + R, y, "dash"), et(f, cx + R + 8, y - 8, "r = " + v.r + " cm", { a: "start" }), f.dimV(cx + R + 18, y, y + H, v.h + " cm"));
        return s;
      } }),
    // --- küreyi eritip koni döküm ---
    K({ R: { values: [3, 6, 9, 12] }, r: { values: [1, 2, 3] }, h: { values: [1, 2, 3, 4, 6, 8, 9] }, x: "4 * R * R * R / (r * r * h)", d1: "3 * x", d2: "x / 3", d3: "3 * x / 4", d4: "x / 4" }, ["(4 * R * R * R) % (r * r * h) == 0", "x % 12 == 0", "x <= 1000", "r < R"],
      Tp("Yarıçapı {R} cm olan metal bir küre eritilip, taban yarıçapı {r} cm ve yüksekliği {h} cm olan eş dik konilere dönüştürülüyor. Hiç metal artmadığına göre kaç koni elde edilir?",
        "A metal sphere of radius {R} cm is melted and cast into identical right cones with base radius {r} cm and height {h} cm. No metal is left over. How many cones are obtained?",
        "Eine Metallkugel mit Radius {R} cm wird eingeschmolzen und zu gleichen geraden Kegeln mit Grundradius {r} cm und Höhe {h} cm gegossen. Es bleibt nichts übrig. Wie viele Kegel entstehen?"),
      L3(["Küre hacmi 4 · 3 · {=R*R*R} / 3 = {=4*R*R*R} cm³.", "Bir koni 3 · {=r*r} · {h} / 3 = {=r*r*h} cm³.", "Sayı {=4*R*R*R} / {=r*r*h} = {x}."], ["Sphere 4 · 3 · {=R*R*R} / 3 = {=4*R*R*R} cm³.", "One cone 3 · {=r*r} · {h} / 3 = {=r*r*h} cm³.", "Number {=4*R*R*R} / {=r*r*h} = {x}."], ["Kugel 4 · 3 · {=R*R*R} / 3 = {=4*R*R*R} cm³.", "Ein Kegel 3 · {=r*r} · {h} / 3 = {=r*r*h} cm³.", "Anzahl {=4*R*R*R} / {=r*r*h} = {x}."]),
      { figure: (v, f) => {
        const s = f.svg(320, 150), R = 46, cr = 24, ch = Math.min(70, Math.max(24, (cr * v.h) / v.r)), x2 = 230, yb = 108;
        s.add(f.circle(70, 70, R, "liq"), f.circle(70, 70, R, "ln"), elips(f, 70, 70, R, 11, "dash"), f.line(70, 70, 70 + R, 70, "dash"), et(f, 70 + R / 2, 58, v.R + " cm"));
        s.add(f.arrow(134, 70, 176, 70, "ln", 8), f.poly([[x2 - cr, yb], [x2 + cr, yb], [x2, yb - ch]], "liq2"), f.polyline([[x2 - cr, yb], [x2, yb - ch], [x2 + cr, yb]], "ln"), elips(f, x2, yb, cr, 6), f.dimH(x2, x2 + cr, yb + 18, v.r + " cm", true), f.dimV(x2 + cr + 14, yb - ch, yb, v.h + " cm"));
        s.add(f.text(194, 22, "× ?", { size: 16, cls: "b" }));
        return s;
      } }),
    // --- sirk çadırı: silindir ve koni yanal alanları ---
    K({ t: { min: 0, max: 8 }, H: { min: 2, max: 6 }, r: sira(0), c: sira(1), l: sira(2), x: "6 * r * H + 3 * r * l", d1: "6 * r * H + 3 * r * c", d2: "3 * r * l", d3: "6 * r * H + 3 * r * l + 3 * r * r", d4: "6 * r * (H + c) + 3 * r * l" }, [],
      Tp("Silindir biçimli bir gövdenin üstüne dik koni biçimli çatı oturtulmuş bir sirk çadırı yapılacaktır (şekil). Gövdenin taban yarıçapı {r} m, yüksekliği {H} m; çadırın tepesinin yerden yüksekliği {=H+c} m'dir. Gövdenin yan yüzü ve çatı için kaç m² kumaş gerekir?",
        "A circus tent is a cylinder topped by a right-cone roof (figure). The cylinder has radius {r} m and height {H} m; the top of the tent is {=H+c} m above the ground. How many m² of fabric are needed for the side wall and the roof?",
        "Ein Zirkuszelt ist ein Zylinder mit kegelförmigem Dach (Abbildung). Der Zylinder hat Radius {r} m und Höhe {H} m; die Spitze liegt {=H+c} m über dem Boden. Wie viel m² Stoff braucht man für Wand und Dach?"),
      L3(["Koninin yüksekliği {=H+c} − {H} = {c} m, ana doğrusu √({=r*r} + {=c*c}) = {l} m.", "Yan yüz 2 · 3 · {r} · {H} = {=6*r*H} m², çatı 3 · {r} · {l} = {=3*r*l} m².", "Toplam {x} m²."], ["Cone height {=H+c} − {H} = {c} m, slant √({=r*r} + {=c*c}) = {l} m.", "Wall 2 · 3 · {r} · {H} = {=6*r*H} m², roof 3 · {r} · {l} = {=3*r*l} m².", "Total {x} m²."], ["Kegelhöhe {=H+c} − {H} = {c} m, Mantellinie √({=r*r} + {=c*c}) = {l} m.", "Wand 2 · 3 · {r} · {H} = {=6*r*H} m², Dach 3 · {r} · {l} = {=3*r*l} m².", "Zusammen {x} m²."]),
      { unit: "m²", figure: (v, f) => {
        const s = f.svg(320, 216), k = Math.min(100 / v.r, 165 / (v.H + v.c)), R = v.r * k, H = v.H * k, C = v.c * k, cx = 150, yb = 18 + C + H;
        s.add(f.poly([[cx - R, yb - H], [cx - R, yb], [cx + R, yb], [cx + R, yb - H]], "liq"), f.poly([[cx - R, yb - H], [cx, yb - H - C], [cx + R, yb - H]], "liq2"));
        s.add(f.polyline([[cx - R, yb], [cx - R, yb - H], [cx, yb - H - C], [cx + R, yb - H], [cx + R, yb]], "ln"), elips(f, cx, yb, R, Math.min(9, R * 0.14)), elips(f, cx, yb - H, R, Math.min(9, R * 0.14), "dash"), f.line(cx, yb, cx, yb - H - C, "dash"), f.line(cx, yb, cx + R, yb, "dash"));
        s.add(et(f, cx + R / 2, yb + Math.min(9, R * 0.14) + 10, v.r + " m"), f.dimV(cx + R + 16, yb - H, yb, v.H + " m"), f.dimV(cx - R - 16, yb - H - C, yb, (v.H + v.c) + " m", true));
        return s;
      } }),
    // --- kesik koni biçimli bardak ---
    K({ r: { min: 2, max: 5 }, R: { min: 3, max: 9 }, h: { min: 6, max: 15 }, e: "r * h / (R - r)", x: "h * (R * R + R * r + r * r)", d1: "R * R * (h + e)", d2: "3 * R * R * h", d3: "h * (R * R - r * r)", d4: "h * (R * R + r * r)" }, ["R >= r + 1", "R <= r + 4", "(r * h) % (R - r) == 0"],
      Tp("Şekildeki bardak, bir dik koninin tabana paralel bir düzlemle kesilmesiyle elde edilen kesik koni biçimindedir. Ağız yarıçapı {R} cm, taban yarıçapı {r} cm, yüksekliği {h} cm'dir. Bardağın hacmi kaç cm³'tür?",
        "The cup in the figure is a truncated cone, cut from a right cone by a plane parallel to the base. Its mouth radius is {R} cm, bottom radius {r} cm and height {h} cm. What is its volume in cm³?",
        "Der Becher ist ein Kegelstumpf, der durch einen Schnitt parallel zur Grundfläche entsteht. Öffnungsradius {R} cm, Bodenradius {r} cm, Höhe {h} cm. Wie groß ist sein Volumen in cm³?"),
      L3(["Benzerlikten kesilen küçük koninin yüksekliği k: k / (k + {h}) = {r} / {R}, k = {e} cm.", "Hacim = 3 · {=R*R} · {=h+e} / 3 − 3 · {=r*r} · {e} / 3 = {x} cm³."], ["By similarity the removed cone has height k: k / (k + {h}) = {r} / {R}, so k = {e} cm.", "Volume = 3 · {=R*R} · {=h+e} / 3 − 3 · {=r*r} · {e} / 3 = {x} cm³."], ["Ähnlichkeit: Höhe des abgeschnittenen Kegels k mit k / (k + {h}) = {r} / {R}, k = {e} cm.", "Volumen = 3 · {=R*R} · {=h+e} / 3 − 3 · {=r*r} · {e} / 3 = {x} cm³."]),
      { unit: "cm³", figure: (v, f) => {
        const s = f.svg(320, 206), k = Math.min(75 / v.R, 140 / v.h), R = v.R * k, r = v.r * k, H = v.h * k, cx = 140, y = 36;
        s.add(f.poly([[cx - R, y], [cx + R, y], [cx + r, y + H], [cx - r, y + H]], "liq"), f.polyline([[cx - R, y], [cx - r, y + H], [cx + r, y + H], [cx + R, y]], "ln"), elips(f, cx, y, R, R * 0.2), elips(f, cx, y + H, r, r * 0.2, "dash"));
        s.add(f.line(cx, y, cx + R, y, "dash"), et(f, cx + R / 2, y - R * 0.2 - 8, v.R + " cm"), f.dimH(cx - r, cx, y + H + r * 0.2 + 12, v.r + " cm", true), f.dimV(cx + R + 18, y, y + H, v.h + " cm"));
        return s;
      } }),
  ];
  QB.add({ subject: "matematik", grade: 10, id: "mat-10-kati-birlesik-iki", topic: "mat-kati", level: 3, ...KT[0], scenarios: [{}, ...KT.slice(1)] });

  // ---------- 2) Tek adımlı modelleme (kolay) ----------
  const PK = [
    // --- eşit kollu terazi ---
    K({ n: { min: 2, max: 6 }, m: { min: 6, max: 40 }, k: { values: [1, 2, 3, 4, 5] }, a: "10 * n * k", b: "10 * n * m + 10 * n * k", x: "10 * m", d1: "b / n", d2: "b - a", d3: "(b + a) / n", d4: "10 * m + a" }, [],
      T("Eşit kollu terazinin sol kefesinde {n} özdeş kutu ile {a} g'lık bir ağırlık, sağ kefesinde {b} g'lık ağırlık vardır ve terazi dengededir (şekil). Bir kutunun kütlesi kaç gramdır?",
        "A balance holds {n} identical boxes and a {a} g weight in the left pan and a {b} g weight in the right pan; it is level (figure). What is the mass of one box in grams?",
        "In der linken Schale einer Waage liegen {n} gleiche Kisten und ein Gewicht von {a} g, rechts ein Gewicht von {b} g; die Waage ist im Gleichgewicht (Abbildung). Wie viel Gramm wiegt eine Kiste?"),
      L3(["{n}x + {a} = {b} denklemi kurulur.", "x = ({b} − {a}) / {n} = {x} g."], ["The model is {n}x + {a} = {b}.", "x = ({b} − {a}) / {n} = {x} g."], ["Ansatz: {n}x + {a} = {b}.", "x = ({b} − {a}) / {n} = {x} g."]),
      { unit: "g", figure: (v, f) => {
        const s = f.svg(320, 150);
        s.add(f.poly([[160, 76], [144, 134], [176, 134]], "obj"), f.line(22, 76, 298, 76, "ln"), f.line(22, 100, 138, 100, "ln"), f.line(182, 100, 298, 100, "ln"), f.line(22, 76, 22, 100, "thin"), f.line(298, 76, 298, 100, "thin"), f.line(112, 134, 208, 134, "ln"));
        const w = Math.min(19, 72 / v.n);
        for (let i = 0; i < v.n; i++) { kutu(f, s, 30 + i * w, 100 - 24, w - 2, 24, "liq2"); s.add(f.text(30 + i * w + (w - 2) / 2, 88, "x", { size: 11 })); }
        kutu(f, s, 104, 78, 30, 22, "liq"); s.add(f.text(119, 64, v.a + " g", { size: 11, cls: "b" }));
        kutu(f, s, 214, 66, 52, 34, "liq"); s.add(f.text(240, 52, v.b + " g", { size: 11, cls: "b" }));
        return s;
      } }),
    // --- fiyat listesi ---
    K({ s: { values: [12, 15, 18, 20, 25] }, y: { min: 8, max: 30 }, n: { min: 2, max: 6 }, Tt: "n * s + y", x: "y", d1: "Tt - s", d2: "n * s", d3: "Tt - n", d4: "Tt + n * s" }, [],
      T("Kantinin fiyat listesinde ayranın fiyatı silinmiştir (şekil). {n} simit ve 1 ayran alan Mert {Tt} TL ödediğine göre bir ayran kaç TL'dir?",
        "The price of ayran is missing from the canteen price list (figure). Mert paid {Tt} TL for {n} bagels and 1 ayran. What does one ayran cost in TL?",
        "Auf der Preisliste der Mensa fehlt der Ayran-Preis (Abbildung). Mert zahlte {Tt} TL für {n} Sesamringe und 1 Ayran. Was kostet ein Ayran in TL?"),
      L3(["{n} · {s} + a = {Tt} denklemi kurulur.", "a = {Tt} − {=n*s} = {x} TL."], ["Model: {n} · {s} + a = {Tt}.", "a = {Tt} − {=n*s} = {x} TL."], ["Ansatz: {n} · {s} + a = {Tt}.", "a = {Tt} − {=n*s} = {x} TL."]),
      { unit: "TL", figure: (v, f) => {
        const s = f.svg(320, 112);
        tablo(f, s, 60, 10, [110, 90], [[L(f, "ürün", "item", "Artikel"), L(f, "fiyat", "price", "Preis")], [L(f, "simit", "bagel", "Sesamring"), v.s + " TL"], [L(f, "ayran", "ayran", "Ayran"), "?"], [L(f, "su", "water", "Wasser"), "10 TL"]], 24);
        return s;
      } }),
    // --- tarif tablosu ---
    K({ p: { values: [4, 5, 6, 8] }, u: { values: [40, 50, 60, 75, 80] }, q: { values: [10, 12, 15, 16, 20, 24] }, a: "p * u", x: "q * u", d1: "a * p / q", d2: "a + q - p", d3: "u", d4: "(q - p) * u" }, ["q > p", "(a * p) % q == 0", "q != 2 * p"],
      T("Bir kek tarifinde {p} kişilik ölçü tabloda verilmiştir. Malzemeler kişi sayısıyla doğru orantılı olarak artırılacaktır. {q} kişilik kek için kaç gram un gerekir?",
        "The table gives a cake recipe for {p} people. The ingredients increase in direct proportion to the number of people. How many grams of flour are needed for {q} people?",
        "Die Tabelle zeigt ein Kuchenrezept für {p} Personen. Die Zutaten wachsen direkt proportional zur Personenzahl. Wie viel Gramm Mehl braucht man für {q} Personen?"),
      L3(["Kişi başına un {a} / {p} = {u} g.", "{q} kişi için {q} · {u} = {x} g."], ["Flour per person {a} / {p} = {u} g.", "For {q} people {q} · {u} = {x} g."], ["Mehl pro Person {a} / {p} = {u} g.", "Für {q} Personen {q} · {u} = {x} g."]),
      { unit: "g", figure: (v, f) => {
        const s = f.svg(320, 108);
        tablo(f, s, 50, 10, [110, 110], [[L(f, "malzeme", "ingredient", "Zutat"), v.p + " " + L(f, "kişilik", "people", "Personen")], [L(f, "un", "flour", "Mehl"), v.a + " g"], [L(f, "süt", "milk", "Milch"), v.p * 30 + " mL"], [L(f, "yumurta", "eggs", "Eier"), String(Math.ceil(v.p / 2))]], 22);
        return s;
      } }),
    // --- dişli çarklar ---
    K({ a: { values: [20, 24, 30, 36, 40, 45, 48] }, b: { values: [12, 15, 16, 18, 24, 30] }, r: { min: 6, max: 30 }, x: "a * r / b", d1: "b * r / a", d2: "a * r", d3: "r", d4: "r + a - b" }, ["a != b", "(a * r) % b == 0", "(b * r) % a == 0", "r + a - b > 0"],
      T("Birbirine geçmiş iki dişli çarktan A çarkında {a}, B çarkında {b} diş vardır (şekil). A çarkı {r} tur döndüğünde B çarkı kaç tur döner?",
        "Two meshed gears have {a} teeth (A) and {b} teeth (B) (figure). How many turns does B make while A turns {r} times?",
        "Zwei Zahnräder greifen ineinander: A hat {a}, B hat {b} Zähne (Abbildung). Wie viele Umdrehungen macht B, während A {r} Umdrehungen macht?"),
      L3(["Temas noktasından geçen diş sayısı eşittir: {a} · {r} = {b} · x.", "x = {=a*r} / {b} = {x} tur."], ["The same number of teeth passes the contact point: {a} · {r} = {b} · x.", "x = {=a*r} / {b} = {x} turns."], ["Durch den Berührpunkt laufen gleich viele Zähne: {a} · {r} = {b} · x.", "x = {=a*r} / {b} = {x} Umdrehungen."]),
      { figure: (v, f) => {
        const s = f.svg(320, 150), k = Math.min(108 / (v.a + v.b), 56 / Math.max(v.a, v.b)), ra = v.a * k, rb = v.b * k, cy = 68, ax = 160 - rb, bx = ax + ra + rb;
        const cark = (cx, rad, n, cls) => { const P = []; for (let i = 0; i < n; i++) { const t = (2 * Math.PI) / n; [[0, -3], [0.25, 3], [0.55, 3], [0.8, -3]].forEach(([u, d]) => P.push([cx + (rad + d) * Math.cos((i + u) * t), cy + (rad + d) * Math.sin((i + u) * t)])); } s.add(f.poly(P, cls), f.polyline([...P, P[0]], "thin"), f.circle(cx, cy, 4, "dot")); };
        cark(ax, ra, v.a, "liq"); cark(bx, rb, v.b, "liq2");
        s.add(et(f, ax, cy - 16, "A"), et(f, bx, cy - 16, "B"), et(f, ax, 142, "A: " + v.a + " " + L(f, "diş", "teeth", "Zähne")), et(f, bx + 14, 142, "B: " + v.b + " " + L(f, "diş", "teeth", "Zähne")));
        return s;
      } }),
    // --- iki parçaya bölünen kurdele ---
    K({ x: { min: 12, max: 45 }, e: { min: 4, max: 30 }, Lt: "2 * x + e", d1: "Lt / 2", d2: "x + e", d3: "Lt - e", d4: "Lt / 2 - e" }, ["Lt % 2 == 0", "Lt / 2 - e > 0"],
      T("{Lt} cm uzunluğundaki bir kurdele iki parçaya kesiliyor. Uzun parça kısa parçadan {e} cm daha uzundur (şekil). Kısa parça kaç cm'dir?",
        "A ribbon {Lt} cm long is cut into two pieces. The longer piece is {e} cm longer than the shorter one (figure). How long is the shorter piece in cm?",
        "Ein {Lt} cm langes Band wird in zwei Stücke geschnitten. Das längere ist {e} cm länger als das kürzere (Abbildung). Wie lang ist das kürzere Stück in cm?"),
      L3(["x + (x + {e}) = {Lt} denklemi kurulur.", "2x = {=Lt-e}, x = {x} cm."], ["Model: x + (x + {e}) = {Lt}.", "2x = {=Lt-e}, x = {x} cm."], ["Ansatz: x + (x + {e}) = {Lt}.", "2x = {=Lt-e}, x = {x} cm."]),
      { unit: "cm", figure: (v, f) => {
        const s = f.svg(320, 112), W = 280, a = (W * v.x) / v.Lt;
        kutu(f, s, 20, 34, a, 26, "liq"); kutu(f, s, 20 + a, 34, W - a, 26, "liq2");
        s.add(f.dimH(20, 300, 20, v.Lt + " cm"), f.dimH(20, 20 + a, 78, "x", true), f.dimH(20 + a, 300, 78, "x + " + v.e, true));
        return s;
      } }),
  ];
  QB.add({ subject: "matematik", grade: 10, id: "mat-10-problem-kolay", topic: "mat-problemler", level: 1, ...PK[0], scenarios: [{}, ...PK.slice(1)] });

  // ---------- 3) Açık uçlu: iki seçenek arasında karar ----------
  const say = (points, answer, text, solution, extra) => ({ kind: "number", points, unit: "", answer, text: L3(...text), solution: L3(...solution), partial: undefined, model: undefined, rubric: undefined, kesir: false, ...(extra || {}) });
  const yazi = (text, model, rubric) => ({ kind: "text", points: undefined, unit: undefined, answer: undefined, text: L3(...text), solution: undefined, partial: undefined, model: L3(...model), rubric: rubric.map((r) => ({ points: 1, text: L3(...r) })) });
  const SON = ["Aşağıdaki soruları cevaplayınız.", "Answer the questions below.", "Beantworte die folgenden Fragen."];
  const gir = (tr, en, de) => T(tr + " " + SON[0], en + " " + SON[1], de + " " + SON[2]);
  const AC = [
    // --- kargo tarifesi ---
    {
      vars: { e: { values: [8, 10, 12, 15] }, fark: { values: [4, 5, 6, 8, 10] }, m0: { min: 9, max: 18 }, m: { min: 6, max: 8 }, M: { values: [20, 24, 30, 36] }, p: "e + fark", F: "fark * m0 + 5 * e" },
      where: ["M > 2 * m0 - 10", "F > 5 * p"],
      text: gir("A kargo firması 5 kg'a kadar olan bir koli için {F} TL alıyor, 5 kg'dan sonraki her kg için {e} TL ekliyor. B firması her kg için {p} TL alıyor. Kütleler tam sayıdır.",
        "Courier A charges {F} TL for a parcel of up to 5 kg plus {e} TL for every further kg. Courier B charges {p} TL per kg. Masses are whole numbers.",
        "Kurier A verlangt {F} TL für ein Paket bis 5 kg und {e} TL für jedes weitere kg. Kurier B verlangt {p} TL pro kg. Die Massen sind ganzzahlig."),
      figure: (v, f) => {
        const s = f.svg(320, 92);
        tablo(f, s, 20, 10, [60, 120, 100], [[L(f, "firma", "courier", "Kurier"), L(f, "ilk 5 kg", "first 5 kg", "bis 5 kg"), L(f, "ek kg", "extra kg", "je weiteres kg")], ["A", v.F + " TL", v.e + " TL"], ["B", v.p + " TL/kg", v.p + " TL"]], 24);
        return s;
      },
      parts: [
        say(2, "F + e * (m - 5)", ["{m} kg'lık bir koli A firmasıyla kaç TL'ye gönderilir?", "What does it cost in TL to send a {m} kg parcel with A?", "Was kostet ein {m}-kg-Paket bei A in TL?"], ["{F} + {=m-5} · {e} = {=F+e*(m-5)} TL.", "{F} + {=m-5} · {e} = {=F+e*(m-5)} TL.", "{F} + {=m-5} · {e} = {=F+e*(m-5)} TL."]),
        say(2, "m0", ["Kaç kg'lık kolide iki firmanın ücreti eşit olur?", "For which mass in kg do both couriers charge the same?", "Bei welcher Masse in kg sind beide Preise gleich?"], ["m &gt; 5 için {F} + {e}(m − 5) = {p}m, m = {m0}.", "For m &gt; 5: {F} + {e}(m − 5) = {p}m, so m = {m0}.", "Für m &gt; 5: {F} + {e}(m − 5) = {p}m, also m = {m0}."]),
        say(2, "m0 + 1", ["A firmasının B'den kesin olarak ucuz olduğu en küçük koli kütlesi kaç kg'dır?", "What is the smallest mass in kg for which A is strictly cheaper than B?", "Ab welcher kleinsten Masse in kg ist A echt billiger als B?"], ["B'nin her kg artışı daha büyüktür: {m0} kg üstünde A ucuzdur, en küçük değer {=m0+1}.", "B rises faster per kg, so above {m0} kg A is cheaper; smallest value {=m0+1}.", "B steigt je kg schneller: über {m0} kg ist A billiger, kleinster Wert {=m0+1}."]),
        say(2, "F - 5 * e", ["{M} kg'lık yük, A firmasıyla tek koli yerine {=M/2} kg'lık iki koli hâlinde gönderilirse kaç TL fazla ödenir?", "How much more in TL is paid if a {M} kg load goes with A as two parcels of {=M/2} kg instead of one?", "Wie viel TL zahlt man bei A mehr, wenn {M} kg als zwei Pakete zu {=M/2} kg statt als eines verschickt werden?"], ["Tek koli: {=F+e*(M-5)} TL; iki koli: 2 · {=F+e*(M/2-5)} = {=2*(F+e*(M/2-5))} TL.", "One parcel: {=F+e*(M-5)} TL; two: 2 · {=F+e*(M/2-5)} = {=2*(F+e*(M/2-5))} TL.", "Ein Paket: {=F+e*(M-5)} TL; zwei: 2 · {=F+e*(M/2-5)} = {=2*(F+e*(M/2-5))} TL."]),
        yazi(["Ayşe \"A firmasının sabit ücreti yüksek olduğu için A her zaman pahalıdır\" diyor. Koli kütlesine göre hangi firmayı seçmesi gerektiğini gerekçesiyle açıklayınız.", "Ayşe says: because A's base fee is high, A is always more expensive. Explain which courier she should choose depending on the mass.", "Ayşe sagt: A ist wegen der hohen Grundgebühr immer teurer. Begründe, welchen Kurier sie je nach Masse wählen sollte."],
          ["Görüş yanlıştır. {m0} kg'dan hafif kolilerde B, {m0} kg'da iki firma eşit, {m0} kg'dan ağır kolilerde A ucuzdur; çünkü A'da ek kg ücreti {e} TL, B'de ise {p} TL'dir.", "False. Below {m0} kg B is cheaper, at {m0} kg they are equal and above {m0} kg A is cheaper, since each extra kg costs {e} TL with A but {p} TL with B.", "Falsch. Unter {m0} kg ist B billiger, bei {m0} kg sind beide gleich, darüber ist A billiger, weil jedes weitere kg bei A {e} TL, bei B {p} TL kostet."],
          [["Görüşün yanlış olduğunu söyler.", "States that the claim is wrong.", "Sagt, dass die Behauptung falsch ist."], ["Sınır kütle olarak {m0} kg değerini kullanır.", "Uses {m0} kg as the break-even mass.", "Nutzt {m0} kg als Grenze."], ["Her iki durum için doğru firmayı seçer.", "Names the right courier for both cases.", "Nennt für beide Fälle den richtigen Kurier."]]),
      ],
    },
    // --- güneş paneli seçimi ---
    {
      vars: { F: { values: [800, 1000, 1200, 1500, 2000, 2400] }, pa: { values: [60, 70, 80, 90] }, pb: { values: [30, 40, 50] }, ma: { values: [48, 54, 60, 66, 72] }, mb: { values: [30, 36, 40, 42] }, Tm: { values: [120, 144, 180] }, sa: "F * pa / 100", sb: "F * pb / 100", CA: "sa * ma", CB: "sb * mb" },
      where: ["sa * (Tm - ma) > sb * (Tm - mb)"],
      text: gir("Bir ailenin aylık elektrik faturası {F} TL'dir. K panel sistemi {CA} TL'ye kuruluyor ve faturayı %{pa} azaltıyor; L sistemi {CB} TL'ye kuruluyor ve faturayı %{pb} azaltıyor. Fiyatlar değişmiyor, sistemlerin kurulum dışında maliyeti yoktur.",
        "A family's monthly electricity bill is {F} TL. Solar system K costs {CA} TL and cuts the bill by {pa} %; system L costs {CB} TL and cuts it by {pb} %. Prices stay constant and there are no other costs.",
        "Die monatliche Stromrechnung einer Familie beträgt {F} TL. Die Solaranlage K kostet {CA} TL und senkt die Rechnung um {pa} %; Anlage L kostet {CB} TL und senkt sie um {pb} %. Die Preise bleiben gleich, weitere Kosten gibt es nicht."),
      figure: (v, f) => {
        const s = f.svg(320, 92);
        tablo(f, s, 30, 10, [60, 110, 90], [[L(f, "sistem", "system", "Anlage"), L(f, "kurulum", "price", "Preis"), L(f, "tasarruf", "saving", "Ersparnis")], ["K", v.CA + " TL", "%" + v.pa], ["L", v.CB + " TL", "%" + v.pb]], 24);
        return s;
      },
      parts: [
        say(2, "sa", ["K sistemi ile ayda kaç TL tasarruf edilir?", "How much in TL does system K save per month?", "Wie viel TL spart Anlage K pro Monat?"], ["{F} · %{pa} = {sa} TL.", "{F} · {pa} % = {sa} TL.", "{F} · {pa} % = {sa} TL."]),
        say(2, "ma", ["K sistemi kurulum bedelini kaç ayda çıkarır?", "After how many months has system K paid for itself?", "Nach wie vielen Monaten hat sich Anlage K bezahlt?"], ["{CA} / {sa} = {ma} ay.", "{CA} / {sa} = {ma} months.", "{CA} / {sa} = {ma} Monate."]),
        say(2, "mb", ["L sistemi kurulum bedelini kaç ayda çıkarır?", "After how many months has system L paid for itself?", "Nach wie vielen Monaten hat sich Anlage L bezahlt?"], ["{CB} / {sb} = {mb} ay.", "{CB} / {sb} = {mb} months.", "{CB} / {sb} = {mb} Monate."]),
        say(2, "sa * (Tm - ma) - sb * (Tm - mb)", ["{Tm} ay sonunda K sisteminin net kazancı (tasarruf − kurulum) L sisteminden kaç TL fazladır?", "After {Tm} months, by how many TL does K's net gain (savings minus price) exceed L's?", "Um wie viel TL übertrifft nach {Tm} Monaten der Reingewinn (Ersparnis minus Preis) von K den von L?"], ["K: {sa} · {Tm} − {CA} = {=sa*(Tm-ma)} TL; L: {sb} · {Tm} − {CB} = {=sb*(Tm-mb)} TL; fark {=sa*(Tm-ma)-sb*(Tm-mb)} TL.", "K: {sa} · {Tm} − {CA} = {=sa*(Tm-ma)} TL; L: {sb} · {Tm} − {CB} = {=sb*(Tm-mb)} TL; difference {=sa*(Tm-ma)-sb*(Tm-mb)} TL.", "K: {sa} · {Tm} − {CA} = {=sa*(Tm-ma)} TL; L: {sb} · {Tm} − {CB} = {=sb*(Tm-mb)} TL; Differenz {=sa*(Tm-ma)-sb*(Tm-mb)} TL."]),
        yazi(["Aile evde en çok {=ma-6} ay daha oturacağını biliyor. Hangi sistemi (ya da hiçbirini) önerirsiniz? Net kazançları karşılaştırarak açıklayınız.", "The family will stay in the house for at most {=ma-6} more months. Which system (or none) would you recommend? Compare the net gains.", "Die Familie bleibt höchstens noch {=ma-6} Monate im Haus. Welche Anlage (oder keine) empfiehlst du? Vergleiche die Reingewinne."],
          ["{=ma-6} ayda K'nin net kazancı {=sa*(ma-6)-CA} TL (zarar), L'ninki {=sb*(ma-6)-CB} TL olur. {if:sb * (ma - 6) - CB > 0|L sistemi kurulmalıdır; çünkü bu sürede kendini ödeyen tek sistemdir.|İkisi de bu sürede kendini ödemez, sistem kurulmamalıdır.}", "In {=ma-6} months K's net gain is {=sa*(ma-6)-CA} TL (a loss) and L's is {=sb*(ma-6)-CB} TL. {if:sb * (ma - 6) - CB > 0|Choose L, the only system that pays off in time.|Neither pays off in time, so install nothing.}", "In {=ma-6} Monaten beträgt der Reingewinn von K {=sa*(ma-6)-CA} TL (Verlust), von L {=sb*(ma-6)-CB} TL. {if:sb * (ma - 6) - CB > 0|Wähle L, die einzige Anlage, die sich rechnet.|Keine rechnet sich rechtzeitig, also keine einbauen.}"],
          [["K için süre sonundaki net kazancı hesaplar.", "Computes K's net gain at the end.", "Berechnet K's Reingewinn."], ["L için süre sonundaki net kazancı hesaplar.", "Computes L's net gain at the end.", "Berechnet L's Reingewinn."], ["Sayılarla tutarlı bir öneri verir.", "Gives a recommendation consistent with the numbers.", "Gibt eine zahlenmäßig begründete Empfehlung."]]),
      ],
    },
    // --- etkinlik bileti ---
    {
      vars: { k: { values: [2, 3, 4, 5] }, h: { values: [30, 40, 50, 60] }, j: { values: [5, 10, 15] }, d: { values: [5, 10] }, N: "2 * k * h", C: "k * h - k * j", p1: "h - d" },
      where: ["C > 0"],
      text: gir("Bir okul tiyatrosunda bilet fiyatı x TL olduğunda {N} − {k}x kişinin bilet alacağı tahmin ediliyor. Gelir, fiyat ile satılan bilet sayısının çarpımıdır.",
        "For a school play it is estimated that at a ticket price of x TL, {N} − {k}x people buy a ticket. The revenue is price times tickets sold.",
        "Für ein Schultheater rechnet man bei x TL Eintritt mit {N} − {k}x Käufern. Die Einnahme ist Preis mal Anzahl."),
      figure: (v, f) => {
        const s = f.svg(320, 156);
        s.add(f.arrow(40, 124, 300, 124, "ln", 7), f.arrow(52, 134, 52, 16, "ln", 7), f.text(300, 140, L(f, "fiyat x", "price x", "Preis x"), { size: 11, a: "end" }), f.text(60, 16, L(f, "gelir", "revenue", "Einnahme"), { size: 11, a: "start" }));
        s.add(f.polyline(Array.from({ length: 41 }, (_, i) => { const t = i / 40; return [52 + t * 220, 124 - 4 * t * (1 - t) * 90]; }), "plot"), f.text(162, 24, "x · (" + v.N + " − " + v.k + "x)", { size: 12, cls: "b" }));
        return s;
      },
      parts: [
        say(2, "p1 * (N - k * p1)", ["Bilet {p1} TL olursa gelir kaç TL olur?", "What is the revenue in TL at {p1} TL per ticket?", "Wie hoch ist die Einnahme bei {p1} TL pro Karte?"], ["{p1} · ({N} − {=k*p1}) = {=p1*(N-k*p1)} TL.", "{p1} · ({N} − {=k*p1}) = {=p1*(N-k*p1)} TL.", "{p1} · ({N} − {=k*p1}) = {=p1*(N-k*p1)} TL."]),
        say(2, "h", ["Geliri en büyük yapan bilet fiyatı kaç TL'dir?", "Which ticket price in TL maximises the revenue?", "Welcher Preis in TL maximiert die Einnahme?"], ["Kökler 0 ve {=2*h}; tepe noktası x = {h}.", "The zeros are 0 and {=2*h}; the vertex is at x = {h}.", "Nullstellen 0 und {=2*h}; Scheitel bei x = {h}."]),
        say(2, "h * k * h", ["Elde edilebilecek en büyük gelir kaç TL'dir?", "What is the largest possible revenue in TL?", "Wie groß ist die höchstmögliche Einnahme in TL?"], ["{h} · ({N} − {=k*h}) = {=h*k*h} TL.", "{h} · ({N} − {=k*h}) = {=h*k*h} TL.", "{h} · ({N} − {=k*h}) = {=h*k*h} TL."]),
        say(2, "(h + j) * C", ["Salon yalnız {C} kişiliktir ve bilet alan herkes salona sığmalıdır. Bu durumda en büyük gelir kaç TL olur?", "The hall holds only {C} people and every buyer must fit. What is then the largest revenue in TL?", "Der Saal fasst nur {C} Personen, alle Käufer müssen hineinpassen. Wie groß ist dann die höchste Einnahme in TL?"], ["{N} − {k}x ≤ {C} ise x ≥ {=h+j}; tepenin sağında gelir azaldığından x = {=h+j}: {=h+j} · {C} = {=(h+j)*C} TL.", "{N} − {k}x ≤ {C} gives x ≥ {=h+j}; right of the vertex revenue falls, so x = {=h+j}: {=(h+j)*C} TL.", "{N} − {k}x ≤ {C} ergibt x ≥ {=h+j}; rechts vom Scheitel sinkt die Einnahme, also x = {=h+j}: {=(h+j)*C} TL."]),
        yazi(["Kulüp başkanı \"Fiyat ne kadar yüksek olursa gelir o kadar artar\" diyor. Modele göre bu görüşü değerlendiriniz.", "The club president says: the higher the price, the higher the revenue. Evaluate this using the model.", "Der Vorsitzende sagt: Je höher der Preis, desto höher die Einnahme. Bewerte das mit dem Modell."],
          ["Yanlıştır. Gelir x = {h} TL'ye kadar artar, sonra azalır; x = {=2*h} TL olduğunda hiç bilet satılmaz ve gelir sıfır olur.", "False. Revenue rises up to x = {h} TL and then falls; at x = {=2*h} TL no tickets are sold and revenue is zero.", "Falsch. Die Einnahme steigt bis x = {h} TL und fällt dann; bei x = {=2*h} TL wird keine Karte verkauft, die Einnahme ist null."],
          [["Görüşün yanlış olduğunu söyler.", "States that the claim is wrong.", "Sagt, dass die Behauptung falsch ist."], ["Gelirin x = {h} TL'den sonra azaldığını belirtir.", "States that revenue falls after x = {h} TL.", "Nennt den Rückgang nach x = {h} TL."], ["Sayısal bir örnekle ya da parabol ile gerekçelendirir.", "Justifies with a numerical example or the parabola.", "Begründet mit Zahlenbeispiel oder Parabel."]]),
      ],
    },
    // --- depo doldurma ---
    {
      vars: { a: { values: [1, 2, 3] }, b: { values: [3, 4, 5] }, n: { min: 1, max: 4 }, g: { values: [5, 10] }, c1: { values: [2, 3, 4, 5] }, c2: { values: [4, 5, 6, 8, 9] }, rA: "g * a", rB: "g * b", V: "g * n * a * b * (a + b)", tA: "n * b * (a + b)", tB: "n * a * (a + b)", ts: "n * a * b" },
      where: ["a < b", "gcd(a, b) == 1", "c1 < c2", "c1 * b != c2 * a", "V <= 6000", "V >= 120"],
      text: gir("{V} litrelik boş bir depo iki pompayla doldurulabiliyor. K pompası dakikada {rA} L su basıyor ve dakikası {c1} TL elektrik harcıyor; L pompası dakikada {rB} L su basıyor ve dakikası {c2} TL elektrik harcıyor.",
        "An empty {V} L tank can be filled by two pumps. Pump K delivers {rA} L per minute and costs {c1} TL of electricity per minute; pump L delivers {rB} L per minute and costs {c2} TL per minute.",
        "Ein leerer Tank mit {V} L kann mit zwei Pumpen gefüllt werden. Pumpe K fördert {rA} L pro Minute und kostet {c1} TL Strom je Minute; Pumpe L fördert {rB} L pro Minute und kostet {c2} TL je Minute."),
      figure: (v, f) => {
        const s = f.svg(320, 150);
        kutu(f, s, 110, 40, 100, 90, "obj"); s.add(f.text(160, 85, v.V + " L", { size: 13, cls: "b" }));
        [[20, "K", v.rA, v.c1], [234, "L", v.rB, v.c2]].forEach(([x, ad, r, c]) => { kutu(f, s, x, 66, 66, 36, "liq"); s.add(f.text(x + 33, 84, ad, { size: 14, cls: "b" }), f.text(x + 33, 118, r + " L/" + L(f, "dk", "min", "min"), { size: 11 }), f.text(x + 33, 136, c + " TL/" + L(f, "dk", "min", "min"), { size: 11 })); });
        s.add(f.arrow(86, 76, 108, 62, "ln", 7), f.arrow(234, 76, 212, 62, "ln", 7));
        return s;
      },
      parts: [
        say(2, "tA", ["Depo yalnız K pompasıyla kaç dakikada dolar?", "How many minutes does pump K alone need?", "Wie viele Minuten braucht Pumpe K allein?"], ["{V} / {rA} = {tA} dakika.", "{V} / {rA} = {tA} minutes.", "{V} / {rA} = {tA} Minuten."]),
        say(2, "ts", ["İki pompa birlikte çalışırsa depo kaç dakikada dolar?", "How many minutes do both pumps together need?", "Wie viele Minuten brauchen beide zusammen?"], ["{V} / ({rA} + {rB}) = {ts} dakika.", "{V} / ({rA} + {rB}) = {ts} minutes.", "{V} / ({rA} + {rB}) = {ts} Minuten."]),
        say(2, "c1 * tA", ["Yalnız K pompası kullanılırsa toplam elektrik maliyeti kaç TL olur?", "What is the total electricity cost in TL using only K?", "Wie hoch sind die Stromkosten in TL nur mit K?"], ["{tA} · {c1} = {=c1*tA} TL.", "{tA} · {c1} = {=c1*tA} TL.", "{tA} · {c1} = {=c1*tA} TL."]),
        say(2, "(c1 + c2) * ts", ["İki pompa birlikte çalışırsa toplam elektrik maliyeti kaç TL olur?", "What is the total electricity cost in TL using both pumps?", "Wie hoch sind die Stromkosten in TL mit beiden Pumpen?"], ["{ts} · ({c1} + {c2}) = {=(c1+c2)*ts} TL.", "{ts} · ({c1} + {c2}) = {=(c1+c2)*ts} TL.", "{ts} · ({c1} + {c2}) = {=(c1+c2)*ts} TL."]),
        yazi(["Depo en geç {tB} dakikada dolmalıdır. Hangi çalışma biçimini önerirsiniz? Uygun seçeneklerin maliyetlerini karşılaştırarak açıklayınız.", "The tank must be full within {tB} minutes. Which way of running the pumps would you recommend? Compare the costs of the feasible options.", "Der Tank muss spätestens nach {tB} Minuten voll sein. Welche Betriebsart empfiehlst du? Vergleiche die Kosten der möglichen Optionen."],
          ["K tek başına {tA} dakikada doldurduğu için yetişmez. L tek başına {tB} dakikada, {=c2*tB} TL'ye; ikisi birlikte {ts} dakikada, {=(c1+c2)*ts} TL'ye doldurur. {if:(c1 + c2) * ts < c2 * tB|İki pompa birlikte çalıştırılmalıdır (daha ucuz).|Yalnız L pompası kullanılmalıdır (daha ucuz).}", "K alone needs {tA} minutes and is too slow. L alone needs {tB} minutes and costs {=c2*tB} TL; both need {ts} minutes and cost {=(c1+c2)*ts} TL. {if:(c1 + c2) * ts < c2 * tB|Run both pumps (cheaper).|Use only pump L (cheaper).}", "K allein braucht {tA} Minuten und ist zu langsam. L allein braucht {tB} Minuten und kostet {=c2*tB} TL; beide brauchen {ts} Minuten und kosten {=(c1+c2)*ts} TL. {if:(c1 + c2) * ts < c2 * tB|Beide Pumpen laufen lassen (billiger).|Nur Pumpe L nehmen (billiger).}"],
          [["K pompasının tek başına süreye yetmediğini belirtir.", "States that K alone is too slow.", "Stellt fest, dass K allein zu langsam ist."], ["Uygun iki seçeneğin maliyetini hesaplar.", "Computes the cost of both feasible options.", "Berechnet beide Kosten."], ["Ucuz olanı gerekçeyle seçer.", "Chooses the cheaper one with a reason.", "Wählt begründet die billigere."]]),
      ],
    },
    // --- boya kutusu seçimi ---
    {
      vars: { c: { values: [8, 10, 12] }, q: { min: 2, max: 5 }, rem: { values: [2, 4, 6] }, s: { values: [120, 140, 150, 160] }, Bk: { values: [500, 540, 560, 600] }, Lt: "10 * q + rem", A: "Lt * c / 2" },
      where: ["5 * s > Bk", "rem / 2 * s < Bk", "(Lt * c) % 2 == 0"],
      text: gir("Toplam {A} m² duvar iki kat boyanacaktır. 1 litre boya bir katta {c} m² alanı kaplar. Boya 2 litrelik küçük kutularda {s} TL'ye, 10 litrelik büyük kutularda {Bk} TL'ye satılıyor. Kutular bölünemez.",
        "A total of {A} m² of wall gets two coats of paint. One litre covers {c} m² per coat. Paint is sold in 2 L cans for {s} TL and 10 L cans for {Bk} TL. Cans cannot be split.",
        "Insgesamt {A} m² Wand werden zweimal gestrichen. 1 Liter deckt pro Anstrich {c} m². Farbe gibt es in 2-L-Dosen für {s} TL und in 10-L-Eimern für {Bk} TL. Gebinde sind nicht teilbar."),
      figure: (v, f) => {
        const s = f.svg(320, 120);
        kutu(f, s, 46, 52, 44, 46, "liq2"); s.add(f.text(68, 75, "2 L", { size: 13, cls: "b" }), f.text(68, 112, v.s + " TL", { size: 12 }));
        kutu(f, s, 190, 20, 80, 78, "liq"); s.add(f.text(230, 59, "10 L", { size: 15, cls: "b" }), f.text(230, 112, v.Bk + " TL", { size: 12 }));
        return s;
      },
      parts: [
        say(2, "Lt", ["İki kat boya için kaç litre boya gerekir?", "How many litres are needed for two coats?", "Wie viele Liter braucht man für zwei Anstriche?"], ["2 · {A} / {c} = {Lt} L.", "2 · {A} / {c} = {Lt} L.", "2 · {A} / {c} = {Lt} L."]),
        say(2, "Lt / 2 * s", ["Yalnız küçük kutu alınırsa kaç TL ödenir?", "What does it cost in TL using only small cans?", "Was kostet es in TL nur mit kleinen Dosen?"], ["{=Lt/2} kutu · {s} = {=Lt/2*s} TL.", "{=Lt/2} cans · {s} = {=Lt/2*s} TL.", "{=Lt/2} Dosen · {s} = {=Lt/2*s} TL."]),
        say(2, "(q + 1) * Bk", ["Yalnız büyük kutu alınırsa kaç TL ödenir?", "What does it cost in TL using only large cans?", "Was kostet es in TL nur mit großen Eimern?"], ["{=q+1} kutu gerekir: {=(q+1)*Bk} TL.", "{=q+1} cans are needed: {=(q+1)*Bk} TL.", "{=q+1} Eimer: {=(q+1)*Bk} TL."]),
        say(2, "q * Bk + rem / 2 * s", ["Küçük ve büyük kutular birlikte alınabildiğine göre en az kaç TL ödenir?", "If both sizes may be mixed, what is the lowest price in TL?", "Wenn man mischen darf: Was ist der niedrigste Preis in TL?"], ["{q} büyük kutu ({=10*q} L) ve {=rem/2} küçük kutu: {=q*Bk} + {=rem/2*s} = {=q*Bk+rem/2*s} TL.", "{q} large ({=10*q} L) plus {=rem/2} small: {=q*Bk+rem/2*s} TL.", "{q} große ({=10*q} L) und {=rem/2} kleine: {=q*Bk+rem/2*s} TL."]),
        yazi(["Usta \"Litre fiyatı ucuz olduğu için yalnız büyük kutu almak her zaman en hesaplısıdır\" diyor. Bu görüşü bu duvar için değerlendiriniz.", "The painter says: since the price per litre is lower, buying only large cans is always cheapest. Evaluate this for this wall.", "Der Maler sagt: Da der Literpreis niedriger ist, sind nur große Eimer immer am günstigsten. Bewerte das für diese Wand."],
          ["Büyük kutunun litre fiyatı gerçekten daha düşüktür, ama gereken {Lt} L, 10'un katı değildir. Yalnız büyük kutuyla {=(q+1)*Bk} TL, karışık alımla {=q*Bk+rem/2*s} TL ödenir; {=(q+1)*Bk-q*Bk-rem/2*s} TL tasarruf vardır. Görüş yanlıştır.", "Large cans are cheaper per litre, but {Lt} L is not a multiple of 10. Only large cans cost {=(q+1)*Bk} TL, a mix costs {=q*Bk+rem/2*s} TL, saving {=Bk-rem/2*s} TL. The claim is false.", "Große Eimer sind je Liter billiger, aber {Lt} L ist kein Vielfaches von 10. Nur große: {=(q+1)*Bk} TL, gemischt: {=q*Bk+rem/2*s} TL, Ersparnis {=Bk-rem/2*s} TL. Die Aussage ist falsch."],
          [["Gereken miktarın 10 L'nin katı olmadığını belirtir.", "Notes that the amount is not a multiple of 10 L.", "Stellt fest, dass die Menge kein Vielfaches von 10 L ist."], ["İki alımın tutarını karşılaştırır.", "Compares the two totals.", "Vergleicht die beiden Summen."], ["Görüşün yanlış olduğunu söyler.", "Rejects the claim.", "Verwirft die Aussage."]]),
      ],
    },
  ];
  QB.add({ subject: "matematik", grade: 10, id: "yazili-mat-10-problem-karar", topic: "mat-problemler", level: 2, type: "yazili", ...AC[0], scenarios: [{}, ...AC.slice(1)] });
})();
