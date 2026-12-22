// MATEMATİK · 12. sınıf (Maarif MAT.12 Geometrik Cisimler, MAT.12 Diziler): düzlemsel bölgeleri bir eksen etrafında
// döndürerek oluşan cisimler; orta noktaları birleştirerek iç içe çizilen kareler ve üçgenlerde geometrik dizi ve sonsuz
// toplam; bileşik faizle yıllara göre birikim grafiği (şekilli) (#277). Kalıplar AYT'de çıkar; Maarif eşlemesi
// _mufredat-matematik.js'te. Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje
// için özgün olarak yazılmıştır. Cevaplar kodla hesaplanır; tools/solvers-matematik-12-donel-kare-faiz.js cisimleri
// eksene dik ince dilimlere (diskler) bölüp toplayarak, kareleri köşe koordinatlarından tek tek çizip alanlarını
// toplayarak, parayı yıl yıl büyüterek bağımsız olarak hesaplar.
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
  const PC = (f, p) => L(f, "%" + p, p + "%", p + " %");
  // dönel: eksen x = ex (dikey); bölge çokgeni (birim: cm, sağ yarı); yansıması hayalet; et: [[x, y, yazı]]
  const donel = (f, bolge, et, o = {}) => {
    const W = 320, H = 220, xm = Math.max(...bolge.map((p) => p[0])), ym = Math.max(...bolge.map((p) => p[1])), sc = Math.min(110 / xm, 170 / ym), ex = 150, yb = 195, P = (p) => [ex + p[0] * sc, yb - p[1] * sc], s = f.svg(W, H);
    if (o.yarim) { const yol = []; for (let i = 0; i <= 30; i++) { const t = -Math.PI / 2 + (Math.PI * i) / 30; yol.push(P([o.yarim * Math.cos(t), o.yarim + o.yarim * Math.sin(t)])); } s.add(f.poly(yol.map((p) => [2 * ex - p[0], p[1]]), "ghost"), f.poly(yol, "liq"), f.polyline(yol, "ln thick")); }
    else s.add(f.poly(bolge.map((p) => P([-p[0], p[1]])), "ghost"), f.poly(bolge.map(P), "liq"), f.poly(bolge.map(P), "ln thick"));
    s.add(f.line(ex, yb + 14, ex, 10, "dash"), f.text(ex + 6, 12, L(f, "eksen", "axis", "Achse"), { size: 10, cls: "mut", a: "start" }));
    s.add(f.path(`M${ex - 18},26 A18,6 0 1 0 ${ex + 18},26`, "acc"), f.arrow(ex + 17, 24, ex + 19, 28, "acc", 6));
    et.forEach(([x, y, t, a]) => { const [px, py] = P([x, y]); s.add(f.text(Math.min(Math.max(px, 30), W - 30), Math.min(py, yb + 16), t, { size: 12, a: a || "middle", halo: true })); });
    if (o.alt) s.add(f.text(W - 10, H - 6, o.alt, { size: 11, cls: "mut", a: "end" }));
    return s;
  };
  // iç içe kareler (ya da üçgenler): n tane; tara: taralı olanların sırası
  const icice = (f, n, ucgen, o = {}) => {
    const s = f.svg(320, 220), cx = 160, cy = ucgen ? 130 : 112, R = 96;
    let P = ucgen ? [0, 1, 2].map((i) => [cx + R * Math.cos(-Math.PI / 2 + (2 * Math.PI * i) / 3), cy + R * Math.sin(-Math.PI / 2 + (2 * Math.PI * i) / 3)]) : [[cx - 96, cy - 96], [cx + 96, cy - 96], [cx + 96, cy + 96], [cx - 96, cy + 96]];
    for (let k = 0; k < n; k++) {
      s.add(f.poly(P, k % 2 ? "liq" : "obj"), f.poly(P, "ln"));
      if (o.et && o.et[k]) s.add(f.text(P[0][0] + (ucgen ? 0 : 14), P[0][1] + (ucgen ? 22 : 14), o.et[k], { size: 11, cls: "b", halo: true }));
      P = P.map((p, i) => { const q = P[(i + 1) % P.length]; return [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]; });
    }
    if (o.alt) s.add(f.text(160, 214, o.alt, { size: 11, cls: "mut" }));
    return s;
  };
  // birikim sütunları: degerler (null → "?")
  const sutun = (f, degerler, o = {}) => {
    const W = 320, H = 210, n = degerler.length, bw = Math.min(44, 240 / n - 8), x0 = 46, y0 = 180, ym = o.ym || Math.max(o.tahmin || 0, ...degerler.filter((v) => v !== null)) * 1.15, s = f.svg(W, H), yaz = (v) => String(Math.round(v * 100) / 100);
    s.add(f.arrow(x0, y0, W - 10, y0, "thin", 7), f.arrow(x0, y0, x0, 12, "thin", 7), f.text(x0 + 6, 12, L(f, "birikim (TL)", "balance (TL)", "Guthaben (TL)"), { size: 11, cls: "mut", a: "start" }), f.text(W - 12, y0 + 26, L(f, "yıl", "year", "Jahr"), { size: 11, cls: "mut", a: "end" }));
    degerler.forEach((v, i) => {
      const x = x0 + 12 + i * (bw + 8), h = ((v === null ? o.tahmin || ym / 1.15 : v) / ym) * (y0 - 34);
      s.add(f.rect(x, y0 - h, bw, h, v === null ? "liq2" : "liq"), f.rect(x, y0 - h, bw, h, "ln"), f.text(x + bw / 2, y0 + 12, String(i), { size: 10 }));
      if (v === null || n <= 5 || i === 0) s.add(f.text(x + bw / 2, y0 - h - 8, v === null ? "?" : yaz(v), { size: 10, cls: "b" }));
    });
    if (o.ust) s.add(f.text(W - 12, 12, o.ust, { size: 11, a: "end", halo: true }));
    return s;
  };

  const SEKIL = {
    "mat-12-donel-cisim": [
      (v, f) => donel(f, [[0, 0], [v.a, 0], [v.a, v.b], [0, v.b]], [[v.a / 2, -0.06 * v.b - 0.4, v.a + " cm"], [v.a, v.b / 2, "  " + v.b + " cm", "start"]]),
      (v, f) => donel(f, [[0, 0], [v.a, 0], [0, v.h]], [[v.a / 2, -0.06 * v.h - 0.4, v.a + " cm"], [0, v.h / 2, v.h + " cm  ", "end"]]),
      (v, f) => donel(f, [[0, 0], [v.r, v.r], [0, 2 * v.r]], [[v.r / 2, v.r + 0.1 * v.r, "r = " + v.r + " cm"]], { yarim: v.r }),
      (v, f) => donel(f, [[v.d, 0], [v.d + v.a, 0], [v.d + v.a, v.h], [v.d, v.h]], [[v.d + v.a / 2, -0.06 * v.h - 0.4, v.a + " cm"], [v.d / 2, v.h / 2, v.d + " cm"], [v.d + v.a, v.h / 2, "  " + v.h + " cm", "start"]]),
      (v, f) => donel(f, [[0, 0], [v.r, 0], [v.r, v.h1], [0, v.h1 + v.h2]], [[v.r / 2, -0.06 * (v.h1 + v.h2) - 0.4, v.r + " cm"], [v.r, v.h1 / 2, "  " + v.h1 + " cm", "start"], [v.r / 2, v.h1 + v.h2 / 2 + 0.6, v.h2 + " cm", "start"]]),
    ],
    "mat-12-ic-ice-kareler": [
      (v, f) => icice(f, 4, false, { et: ["1", "2", "3", "4?"] }),
      (v, f) => icice(f, v.n, false, { et: ["1", "2", "3", "4", "5", "6"].slice(0, v.n), alt: "Σ = ?" }),
      (v, f) => icice(f, 7, false, { alt: L(f, "... sonsuza kadar", "... forever", "... unendlich oft") }),
      (v, f) => icice(f, 6, true, { alt: L(f, "... sonsuza kadar", "... forever", "... unendlich oft") }),
      (v, f) => icice(f, 6, false, { et: ["1", "2", "3"], alt: L(f, "alan < 1 cm² olan ilk kare?", "first square with area < 1 cm²?", "erstes Quadrat mit Fläche < 1 cm²?") }),
    ],
    "mat-12-bilesik-faiz": [
      (v, f) => sutun(f, [v.P, v.P1, ...(v.n === 3 ? [v.P2] : []), null], { tahmin: v.x, ust: PC(f, v.r) }),
      (v, f) => sutun(f, [v.P, ...Array.from({ length: v.n - 1 }, () => 0).map((_, i) => Math.round(v.P * Math.pow(1 + v.r / 100, i + 1))), v.P + v.x], { ust: PC(f, v.r) }),
      (v, f) => sutun(f, [v.P, v.P + v.P * v.r / 100, v.P + 2 * v.P * v.r / 100], { ust: L(f, "basit faiz %" + v.r, "simple interest " + v.r + "%", "einfache Zinsen " + v.r + " %") }),
      (v, f) => sutun(f, [v.P, v.P1, v.P2], { ust: PC(f, "?") }),
      (v, f) => sutun(f, Array.from({ length: v.x + 1 }, (_, i) => (i === v.x ? null : Math.round(1000 * Math.pow(1 + v.r / 100, i)))), { tahmin: 2000, ust: PC(f, v.r) }),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 12, ...t }));

  // ---------- 1) Dönel cisim ----------
  add({
    id: "mat-12-donel-cisim", topic: "mat-kati", level: 2,
    ...K({ a: { min: 2, max: 6 }, b: { min: 3, max: 10 }, x: "3 * a * a * b", d1: "a * a * b", d2: "3 * a * b * b", d3: "6 * a * b", d4: "6 * a * a * b" }, ["a != b"],
      T("Şekildeki {a} cm × {b} cm boyutlarındaki dikdörtgen, {b} cm'lik kenarı eksen olacak biçimde 360° döndürülüyor. Oluşan cismin hacmi kaç cm³'tür? (π = 3 alınız.)",
        "The {a} cm × {b} cm rectangle is turned through 360° about its {b} cm side. What is the volume of the solid formed in cm³? (π = 3)",
        "Das Rechteck {a} cm × {b} cm wird um seine {b} cm lange Seite um 360° gedreht. Wie groß ist das Volumen des entstehenden Körpers in cm³? (π = 3)"),
      S(["Dönen dikdörtgen bir silindir oluşturur: yarıçap {a} cm, yükseklik {b} cm.", "Hacim = π · r² · h = 3 · {a}² · {b}.", "Hacim = {x} cm³."],
        ["The rotating rectangle forms a cylinder: radius {a} cm, height {b} cm.", "Volume = π · r² · h = 3 · {a}² · {b}.", "Volume = {x} cm³."],
        ["Das Rechteck erzeugt einen Zylinder: Radius {a} cm, Höhe {b} cm.", "Volumen = π · r² · h = 3 · {a}² · {b}.", "Volumen = {x} cm³."]), { unit: "cm³" }),
    // Kurgular: silindir, koni, küre, borulu silindir (halka), silindir + koni (kalem)
    scenarios: [
      {},
      K({ a: { min: 2, max: 8 }, h: { min: 3, max: 12 }, x: "a * a * h", d1: "3 * a * a * h", d2: "a * h * h", d3: "a * a * h / 3", d4: "a * h" }, ["a != h"],
        T("Dik kenarları {a} cm ve {h} cm olan şekildeki dik üçgen, {h} cm'lik dik kenarı etrafında 360° döndürülüyor. Oluşan cismin hacmi kaç cm³'tür? (π = 3 alınız.)",
          "The right triangle with legs {a} cm and {h} cm is turned through 360° about its {h} cm leg. What is the volume of the solid in cm³? (π = 3)",
          "Das rechtwinklige Dreieck mit den Katheten {a} cm und {h} cm wird um die {h} cm lange Kathete um 360° gedreht. Wie groß ist das Volumen in cm³? (π = 3)"),
        S(["Dönen dik üçgen bir koni oluşturur: taban yarıçapı {a} cm, yükseklik {h} cm.", "Hacim = (1/3) · π · r² · h = (1/3) · 3 · {a}² · {h}.", "Hacim = {x} cm³."],
          ["The rotating right triangle forms a cone: base radius {a} cm, height {h} cm.", "Volume = (1/3) · π · r² · h = (1/3) · 3 · {a}² · {h}.", "Volume = {x} cm³."],
          ["Das Dreieck erzeugt einen Kegel: Radius {a} cm, Höhe {h} cm.", "Volumen = (1/3) · π · r² · h = (1/3) · 3 · {a}² · {h}.", "Volumen = {x} cm³."]), { unit: "cm³" }),
      K({ r: { min: 1, max: 8 }, x: "4 * r * r * r", d1: "2 * r * r * r", d2: "3 * r * r * r", d3: "12 * r * r", d4: "6 * r * r * r" }, [],
        T("Yarıçapı {r} cm olan şekildeki yarım daire, çapı eksen olacak biçimde 360° döndürülüyor. Oluşan cismin hacmi kaç cm³'tür? (π = 3 alınız.)",
          "The semicircle of radius {r} cm is turned through 360° about its diameter. What is the volume of the solid in cm³? (π = 3)",
          "Der Halbkreis mit Radius {r} cm wird um seinen Durchmesser um 360° gedreht. Wie groß ist das Volumen in cm³? (π = 3)"),
        S(["Yarım daire, çapı etrafında dönünce küre oluşur; kürenin yarıçapı {r} cm.", "Hacim = (4/3) · π · r³ = (4/3) · 3 · {r}³.", "Hacim = {x} cm³."],
          ["A semicircle turned about its diameter gives a sphere of radius {r} cm.", "Volume = (4/3) · π · r³ = (4/3) · 3 · {r}³.", "Volume = {x} cm³."],
          ["Ein Halbkreis um den Durchmesser gedreht ergibt eine Kugel mit Radius {r} cm.", "Volumen = (4/3) · π · r³ = (4/3) · 3 · {r}³.", "Volumen = {x} cm³."]), { unit: "cm³" }),
      K({ d: { min: 1, max: 4 }, a: { min: 1, max: 4 }, h: { min: 3, max: 10 }, x: "3 * ((d + a) * (d + a) - d * d) * h", d1: "3 * a * a * h", d2: "3 * (d + a) * (d + a) * h", d3: "3 * (a * a + d * d) * h", d4: "3 * ((d + a) * (d + a) - d * d) * h / 2" }, [],
        T("Şekildeki {a} cm × {h} cm boyutlarındaki dikdörtgen, kendisinden {d} cm uzakta ve {h} cm'lik kenarına paralel olan eksen etrafında 360° döndürülüyor. Oluşan boru biçimli cismin hacmi kaç cm³'tür? (π = 3 alınız.)",
          "The {a} cm × {h} cm rectangle is turned through 360° about an axis parallel to its {h} cm side at a distance of {d} cm. What is the volume of the tube formed in cm³? (π = 3)",
          "Das Rechteck {a} cm × {h} cm wird um eine Achse gedreht, die parallel zur {h} cm langen Seite im Abstand {d} cm liegt. Wie groß ist das Volumen des entstehenden Rohres in cm³? (π = 3)"),
        S(["Dış yarıçap {d} + {a} = {=d+a} cm, iç yarıçap {d} cm, yükseklik {h} cm.", "Hacim = π · ({=d+a}² − {d}²) · {h} = 3 · {=(d+a)*(d+a)-d*d} · {h}.", "Hacim = {x} cm³."],
          ["Outer radius {d} + {a} = {=d+a} cm, inner radius {d} cm, height {h} cm.", "Volume = π · ({=d+a}² − {d}²) · {h} = 3 · {=(d+a)*(d+a)-d*d} · {h}.", "Volume = {x} cm³."],
          ["Außenradius {d} + {a} = {=d+a} cm, Innenradius {d} cm, Höhe {h} cm.", "Volumen = π · ({=d+a}² − {d}²) · {h} = 3 · {=(d+a)*(d+a)-d*d} · {h}.", "Volumen = {x} cm³."]), { unit: "cm³" }),
      K({ r: { min: 1, max: 4 }, h1: { min: 4, max: 10 }, h2: { min: 2, max: 6 }, x: "3 * r * r * h1 + r * r * h2", d1: "3 * r * r * (h1 + h2)", d2: "3 * r * r * h1", d3: "r * r * (h1 + h2)", d4: "3 * r * r * h1 + 3 * r * r * h2 / 2" }, [],
        T("Şekildeki bölge (bir dikdörtgen ve üstünde bir dik üçgen), dikey kenarı etrafında 360° döndürülerek kalem biçimli bir cisim elde ediliyor. Yarıçap {r} cm, gövde {h1} cm, uç {h2} cm olduğuna göre cismin hacmi kaç cm³'tür? (π = 3 alınız.)",
          "The region (a rectangle with a right triangle on top) is turned through 360° about its vertical side to make a pencil-shaped solid. With radius {r} cm, body {h1} cm and tip {h2} cm, what is the volume in cm³? (π = 3)",
          "Die Fläche (ein Rechteck mit einem rechtwinkligen Dreieck darauf) wird um ihre senkrechte Seite um 360° gedreht, es entsteht ein bleistiftförmiger Körper. Radius {r} cm, Schaft {h1} cm, Spitze {h2} cm: Wie groß ist das Volumen in cm³? (π = 3)"),
        S(["Dikdörtgen silindir oluşturur: 3 · {r}² · {h1} = {=3*r*r*h1} cm³.", "Üçgen koni oluşturur: (1/3) · 3 · {r}² · {h2} = {=r*r*h2} cm³.", "Hacim = {=3*r*r*h1} + {=r*r*h2} = {x} cm³."],
          ["The rectangle forms a cylinder: 3 · {r}² · {h1} = {=3*r*r*h1} cm³.", "The triangle forms a cone: (1/3) · 3 · {r}² · {h2} = {=r*r*h2} cm³.", "Volume = {=3*r*r*h1} + {=r*r*h2} = {x} cm³."],
          ["Das Rechteck ergibt einen Zylinder: 3 · {r}² · {h1} = {=3*r*r*h1} cm³.", "Das Dreieck ergibt einen Kegel: (1/3) · 3 · {r}² · {h2} = {=r*r*h2} cm³.", "Volumen = {=3*r*r*h1} + {=r*r*h2} = {x} cm³."]), { unit: "cm³" }),
    ],
  });

  // ---------- 2) İç içe kareler ----------
  add({
    id: "mat-12-ic-ice-kareler", topic: "mat-diziler", level: 2,
    ...K({ m: { min: 1, max: 12 }, A: "8 * m", x: "m", d1: "2 * m", d2: "4 * m", d3: "3 * m", d4: "m + 1" }, [],
      T("Şekilde alanı {A} cm² olan bir karenin kenarlarının orta noktaları birleştirilerek ikinci kare, onun orta noktalarından üçüncü kare çiziliyor ve bu böyle sürüyor. Dördüncü karenin alanı kaç cm²'dir?",
        "Joining the midpoints of the sides of a square of area {A} cm² gives a second square; its midpoints give a third square, and so on. What is the area of the fourth square in cm²?",
        "Verbindet man die Seitenmitten eines Quadrats mit der Fläche {A} cm², entsteht ein zweites Quadrat; aus dessen Mitten ein drittes usw. Wie groß ist die Fläche des vierten Quadrats in cm²?"),
      S(["Orta noktalar birleştirilince yeni karenin alanı öncekinin yarısıdır (ortak çarpan 1/2).", "Alanlar: {A}, {=A/2}, {=A/4}, ...", "Dördüncü kare = {A} · (1/2)³ = {x} cm²."],
        ["Joining the midpoints halves the area each time (common ratio 1/2).", "Areas: {A}, {=A/2}, {=A/4}, ...", "Fourth square = {A} · (1/2)³ = {x} cm²."],
        ["Durch das Verbinden der Mitten halbiert sich die Fläche jedes Mal (Quotient 1/2).", "Flächen: {A}, {=A/2}, {=A/4}, ...", "Viertes Quadrat = {A} · (1/2)³ = {x} cm²."]), { unit: "cm²" }),
    // Kurgular: dördüncü karenin alanı, ilk n karenin alanları toplamı, sonsuz toplam, iç içe eşkenar üçgenlerde sonsuz toplam, alanın 1'in altına indiği ilk kare
    scenarios: [
      {},
      K({ n: { min: 3, max: 6 }, m: { min: 1, max: 5 }, A: "m * pow(2, n - 1)", x: "2 * A - 2 * A / pow(2, n)", d1: "2 * A", d2: "A * n", d3: "A + m", d4: "A + A / 2" }, [],
        T("Şekilde alanı {A} cm² olan karenin orta noktaları birleştirilerek iç içe {n} kare çiziliyor (her kare bir öncekinin orta noktalarından). Bu {n} karenin alanları toplamı kaç cm²'dir?",
          "Starting with a square of area {A} cm², {n} nested squares are drawn by joining midpoints each time. What is the total area of these {n} squares in cm²?",
          "Ausgehend von einem Quadrat mit {A} cm² werden durch Verbinden der Seitenmitten {n} ineinander liegende Quadrate gezeichnet. Wie groß ist die Summe ihrer Flächen in cm²?"),
        S(["Alanlar ilk terimi {A}, ortak çarpanı 1/2 olan geometrik dizidir.", "İlk n terim toplamı = a₁ · (1 − rⁿ) / (1 − r) = {A} · (1 − (1/2)^{n}) / (1/2).", "Toplam = {x} cm²."],
          ["The areas form a geometric sequence with first term {A} and ratio 1/2.", "Sum of the first n terms = a₁ · (1 − rⁿ) / (1 − r) = {A} · (1 − (1/2)^{n}) / (1/2).", "Sum = {x} cm²."],
          ["Die Flächen bilden eine geometrische Folge mit dem ersten Glied {A} und dem Quotienten 1/2.", "Summe der ersten n Glieder = a₁ · (1 − qⁿ) / (1 − q) = {A} · (1 − (1/2)^{n}) / (1/2).", "Summe = {x} cm²."]), { unit: "cm²" }),
      K({ A: { min: 4, max: 60 }, x: "2 * A", d1: "A", d2: "3 * A / 2", d3: "4 * A", d4: "2 * A + 2" }, [],
        T("Şekilde alanı {A} cm² olan kareden başlanarak orta noktaları birleştirme işlemi sonsuza kadar sürdürülüyor. Bütün karelerin alanları toplamı kaç cm²'dir?",
          "Starting with a square of area {A} cm², the midpoint construction is repeated forever. What is the total area of all the squares in cm²?",
          "Ausgehend von einem Quadrat mit {A} cm² wird die Mittelpunkt-Konstruktion unendlich oft wiederholt. Wie groß ist die Summe aller Quadratflächen in cm²?"),
        S(["Alanlar {A}, {=A/2}, {=A/4}, ... sonsuz geometrik dizidir (r = 1/2).", "Sonsuz toplam = a₁ / (1 − r) = {A} / (1/2).", "Toplam = {x} cm²."],
          ["The areas {A}, {=A/2}, {=A/4}, ... form an infinite geometric sequence (r = 1/2).", "Infinite sum = a₁ / (1 − r) = {A} / (1/2).", "Sum = {x} cm²."],
          ["Die Flächen {A}, {=A/2}, {=A/4}, ... bilden eine unendliche geometrische Folge (q = 1/2).", "Unendliche Summe = a₁ / (1 − q) = {A} / (1/2).", "Summe = {x} cm²."]), { unit: "cm²" }),
      K({ m: { min: 2, max: 20 }, A: "3 * m", x: "4 * m", d1: "6 * m", d2: "3 * m", d3: "5 * m", d4: "8 * m" }, [],
        T("Şekilde alanı {A} cm² olan bir eşkenar üçgenin kenarlarının orta noktaları birleştirilerek içte yeni bir üçgen çiziliyor ve işlem sonsuza kadar sürdürülüyor. Bütün üçgenlerin alanları toplamı kaç cm²'dir?",
          "Joining the midpoints of an equilateral triangle of area {A} cm² gives a smaller triangle inside; this is repeated forever. What is the total area of all the triangles in cm²?",
          "Verbindet man die Seitenmitten eines gleichseitigen Dreiecks mit {A} cm², entsteht innen ein kleineres Dreieck; dies wird unendlich oft wiederholt. Wie groß ist die Summe aller Dreiecksflächen in cm²?"),
        S(["Orta noktalardan çizilen üçgen, büyük üçgenin dörtte biridir (benzerlik oranı 1/2, alan oranı 1/4).", "Alanlar {A}, {=A/4}, ... sonsuz geometrik dizi; toplam = {A} / (1 − 1/4) = {A} · 4/3.", "Toplam = {x} cm²."],
          ["The midpoint triangle is a quarter of the big one (scale 1/2, area 1/4).", "Areas {A}, {=A/4}, ... form an infinite geometric sequence; sum = {A} / (1 − 1/4) = {A} · 4/3.", "Sum = {x} cm²."],
          ["Das Mittendreieck ist ein Viertel des großen (Maßstab 1/2, Fläche 1/4).", "Flächen {A}, {=A/4}, ... bilden eine unendliche geometrische Folge; Summe = {A} / (1 − 1/4) = {A} · 4/3.", "Summe = {x} cm²."]), { unit: "cm²" }),
      K({ k: { min: 4, max: 8 }, j: { min: 1, max: 4 }, mm: "pick(j, 1, 3, 5, 7)", A: "mm * pow(2, k)", x: "k + pick(j, 0, 1, 2, 2) + 2", d1: "k + pick(j, 0, 1, 2, 2) + 1", d2: "k", d3: "k + pick(j, 0, 1, 2, 2) + 3", d4: "2 * k" }, [],
        T("Şekilde alanı {A} cm² olan kareden başlanarak her seferinde orta noktalar birleştirilip yeni kareler çiziliyor (ilk kare 1. kare). Alanı ilk kez 1 cm²'den küçük olan kare kaçıncı karedir?",
          "Starting with a square of area {A} cm² (the 1st square), new squares are drawn by joining midpoints each time. Which square is the first one with area less than 1 cm²?",
          "Ausgehend von einem Quadrat mit {A} cm² (dem 1. Quadrat) werden immer wieder durch Verbinden der Mitten neue Quadrate gezeichnet. Welches ist das erste Quadrat mit weniger als 1 cm² Fläche?"),
        S(["n. karenin alanı {A} · (1/2)^(n − 1).", "{A} · (1/2)^(n − 1) &lt; 1 ⇔ 2^(n − 1) > {A}; {A} sayısından büyük ilk ikinin kuvveti 2^{=x-1} = {=pow(2,x-1)}.", "n − 1 = {=x-1} ⇒ n = {x}."],
          ["The n-th square has area {A} · (1/2)^(n − 1).", "{A} · (1/2)^(n − 1) &lt; 1 ⇔ 2^(n − 1) > {A}; the first power of two above {A} is 2^{=x-1} = {=pow(2,x-1)}.", "n − 1 = {=x-1} ⇒ n = {x}."],
          ["Das n-te Quadrat hat die Fläche {A} · (1/2)^(n − 1).", "{A} · (1/2)^(n − 1) &lt; 1 ⇔ 2^(n − 1) > {A}; die erste Zweierpotenz über {A} ist 2^{=x-1} = {=pow(2,x-1)}.", "n − 1 = {=x-1} ⇒ n = {x}."])),
    ],
  });

  // ---------- 3) Bileşik faiz ----------
  const FZ = { i: { min: 1, max: 3 }, r: "pick(i, 10, 20, 50)", k: { min: 1, max: 9 }, P: "1000 * k" };
  add({
    id: "mat-12-bilesik-faiz", topic: "mat-diziler", level: 2,
    ...K({ ...FZ, n: { min: 2, max: 3 }, P1: "P * (1 + r / 100)", P2: "P * pow(1 + r / 100, 2)", x: "P * pow(1 + r / 100, n)", d1: "P * (1 + n * r / 100)", d2: "P * pow(1 + r / 100, n - 1)", d3: "P * pow(1 + r / 100, n + 1)", d4: "P * pow(1 + r / 100, n) + P * r / 100" }, [],
      T("Bir bankaya yatırılan {P} TL, yıllık %{r} bileşik faizle büyüyor; şekildeki grafik yıllara göre birikimi gösteriyor. {n} yılın sonunda birikim kaç TL olur?",
        "{P} TL is deposited at {r}% compound interest per year; the graph shows the balance year by year. What is the balance after {n} years in TL?",
        "{P} TL werden zu {r} % Zinseszins pro Jahr angelegt; der Graph zeigt das Guthaben Jahr für Jahr. Wie hoch ist das Guthaben nach {n} Jahren in TL?"),
      S(["Her yıl birikim {=1+r/100} ile çarpılır (geometrik dizi).", "{n} yıl sonra: {P} · {=1+r/100}^{n}.", "Birikim = {x} TL."],
        ["Each year the balance is multiplied by {=1+r/100} (geometric sequence).", "After {n} years: {P} · {=1+r/100}^{n}.", "Balance = {x} TL."],
        ["Jedes Jahr wird das Guthaben mit {=1+r/100} multipliziert (geometrische Folge).", "Nach {n} Jahren: {P} · {=1+r/100}^{n}.", "Guthaben = {x} TL."]), { unit: "TL" }),
    // Kurgular: n yıl sonra birikim, toplam faiz, basit ve bileşik faiz farkı, grafikten faiz oranı, ikiye katlanma süresi
    scenarios: [
      {},
      K({ ...FZ, n: { min: 2, max: 3 }, x: "P * pow(1 + r / 100, n) - P", d1: "P * n * r / 100", d2: "P * pow(1 + r / 100, n)", d3: "P * r / 100", d4: "P * pow(1 + r / 100, n) - P + P * r / 100" }, [],
        T("Bir bankaya yatırılan {P} TL, yıllık %{r} bileşik faizle büyüyor (şekil). {n} yılın sonunda toplam kaç TL faiz kazanılmış olur?",
          "{P} TL is deposited at {r}% compound interest per year (figure). How much interest in total has been earned after {n} years, in TL?",
          "{P} TL werden zu {r} % Zinseszins pro Jahr angelegt (Abbildung). Wie viel Zinsen sind nach {n} Jahren insgesamt angefallen, in TL?"),
        S(["{n} yıl sonra birikim: {P} · {=1+r/100}^{n} = {=P*pow(1+r/100,n)} TL.", "Faiz = birikim − yatırılan para.", "Faiz = {=P*pow(1+r/100,n)} − {P} = {x} TL."],
          ["After {n} years: {P} · {=1+r/100}^{n} = {=P*pow(1+r/100,n)} TL.", "Interest = balance − deposit.", "Interest = {=P*pow(1+r/100,n)} − {P} = {x} TL."],
          ["Nach {n} Jahren: {P} · {=1+r/100}^{n} = {=P*pow(1+r/100,n)} TL.", "Zinsen = Guthaben − Einlage.", "Zinsen = {=P*pow(1+r/100,n)} − {P} = {x} TL."]), { unit: "TL" }),
      K({ ...FZ, x: "P * r * r / 10000", d1: "P * r / 100", d2: "2 * P * r / 100", d3: "P * r * r / 5000", d4: "P * r * r / 10000 + 100" }, [],
        T("{P} TL, yıllık %{r} faizle 2 yıl değerlendiriliyor. Şekildeki grafik basit faizle birikimi gösteriyor. Aynı para bileşik faizle değerlendirilseydi 2. yılın sonunda kaç TL daha fazla birikirdi?",
          "{P} TL is invested for 2 years at {r}% per year. The graph shows the balance with simple interest. How many TL more would there be after 2 years with compound interest?",
          "{P} TL werden 2 Jahre zu {r} % pro Jahr angelegt. Der Graph zeigt das Guthaben mit einfachen Zinsen. Um wie viele TL wäre das Guthaben nach 2 Jahren mit Zinseszins höher?"),
        S(["Basit faiz: {P} + 2 · {P} · {r}/100 = {=P+2*P*r/100} TL.", "Bileşik faiz: {P} · {=1+r/100}² = {=P*pow(1+r/100,2)} TL.", "Fark = {=P*pow(1+r/100,2)} − {=P+2*P*r/100} = {x} TL."],
          ["Simple interest: {P} + 2 · {P} · {r}/100 = {=P+2*P*r/100} TL.", "Compound interest: {P} · {=1+r/100}² = {=P*pow(1+r/100,2)} TL.", "Difference = {=P*pow(1+r/100,2)} − {=P+2*P*r/100} = {x} TL."],
          ["Einfache Zinsen: {P} + 2 · {P} · {r}/100 = {=P+2*P*r/100} TL.", "Zinseszins: {P} · {=1+r/100}² = {=P*pow(1+r/100,2)} TL.", "Unterschied = {=P*pow(1+r/100,2)} − {=P+2*P*r/100} = {x} TL."]), { unit: "TL" }),
      K({ i: { min: 1, max: 5 }, r: "pick(i, 10, 20, 25, 40, 50)", k: { min: 1, max: 9 }, P: "1000 * k", P1: "P * (1 + r / 100)", P2: "P * pow(1 + r / 100, 2)", x: "r", d1: "r / 2", d2: "2 * r", d3: "100 * P1 / P", d4: "r + 5" }, ["P2 == round(P2)"],
        T("Şekildeki grafik, bileşik faizle büyüyen bir birikimin ilk üç yıldaki değerlerini gösteriyor: {P} TL, {P1} TL ve {P2} TL. Yıllık faiz oranı yüzde kaçtır?",
          "The graph shows a balance growing with compound interest over the first years: {P} TL, {P1} TL and {P2} TL. What is the yearly interest rate in percent?",
          "Der Graph zeigt ein Guthaben mit Zinseszins in den ersten Jahren: {P} TL, {P1} TL und {P2} TL. Wie hoch ist der jährliche Zinssatz in Prozent?"),
        S(["Ardışık yılların oranı sabittir: {P1} ÷ {P} = {=P1/P}.", "Çarpan 1 + r/100 = {=P1/P} ⇒ r/100 = {=P1/P-1}.", "Faiz oranı = %{x}."],
          ["The ratio of consecutive years is constant: {P1} ÷ {P} = {=P1/P}.", "Factor 1 + r/100 = {=P1/P} ⇒ r/100 = {=P1/P-1}.", "Rate = {x}%."],
          ["Das Verhältnis aufeinanderfolgender Jahre ist konstant: {P1} ÷ {P} = {=P1/P}.", "Faktor 1 + r/100 = {=P1/P} ⇒ r/100 = {=P1/P-1}.", "Zinssatz = {x} %."]), { unit: "%" }),
      K({ i: { min: 1, max: 5 }, r: "pick(i, 10, 15, 20, 30, 50)", x: "pick(i, 8, 5, 4, 3, 2)", d1: "x - 1", d2: "x + 1", d3: "x + 2", d4: "2 * x" }, [],
        T("Bir birikim yıllık %{r} bileşik faizle büyüyor; şekildeki grafik 1000 TL ile başlayan birikimi gösteriyor. Birikim ilk kez kaçıncı yılın sonunda başlangıçtaki paranın iki katını aşar?",
          "A balance grows at {r}% compound interest per year; the graph starts at 1000 TL. At the end of which year does it first exceed twice the starting amount?",
          "Ein Guthaben wächst mit {r} % Zinseszins pro Jahr; der Graph beginnt bei 1000 TL. Am Ende welchen Jahres übersteigt es erstmals das Doppelte des Anfangsbetrags?"),
        S(["n yıl sonra birikim 1000 · {=1+r/100}^n.", "{=1+r/100}^{=x-1} ≤ 2 fakat {=1+r/100}^{x} > 2.", "Birikim ilk kez {x}. yılın sonunda iki katını aşar."],
          ["After n years the balance is 1000 · {=1+r/100}^n.", "{=1+r/100}^{=x-1} ≤ 2 but {=1+r/100}^{x} > 2.", "The balance first doubles at the end of year {x}."],
          ["Nach n Jahren beträgt das Guthaben 1000 · {=1+r/100}^n.", "{=1+r/100}^{=x-1} ≤ 2, aber {=1+r/100}^{x} > 2.", "Es übersteigt erstmals am Ende von Jahr {x} das Doppelte."])),
    ],
  });
})();
