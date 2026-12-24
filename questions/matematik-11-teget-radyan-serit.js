// MATEMATİK · 9-11. sınıf (Maarif MAT.11 Çember, MAT.11 Trigonometri, MAT.9 Oran ve Yüzde): iki çemberin ortak
// teğetleri ve kayış uzunluğu; radyan ile yay uzunluğu ve daire dilimi; %100'lük yüzde şeridiyle bütçe problemleri
// (şekilli) (#273). Kalıplar TYT/AYT'de çıkar; Maarif eşlemesi _mufredat-matematik.js'te. Her kalıp kendi ailesidir;
// 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır. Cevaplar kodla hesaplanır;
// tools/solvers-matematik-11-teget-radyan-serit.js teğet noktalarını koordinatla bulup aradaki uzaklığı ölçerek, yayı
// küçük parçalara bölüp toplayarak, yüzdeleri lira lira paylaştırarak bağımsız olarak hesaplar.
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
  // iki çember ve ortak teğet: ic = iç teğet; o.et: teğet yazısı; o.etD: merkezler arası yazı
  const teget = (f, R, r, d, o = {}) => {
    const c = (o.ic ? R + r : R - r) / d, sn = Math.sqrt(Math.max(0, 1 - c * c)), sg = o.ic ? -1 : 1;
    const N = { O: [0, 0], P: [d, 0], A: [R * c, R * sn], B: [d + sg * r * c, sg * r * sn] };
    return f.geoSahne({
      noktalar: N, cemberler: [{ m: "O", r: R }, { m: "P", r }],
      kenarlar: [["A", "B"], { s: ["O", "A"], kesik: true }, { s: ["P", "B"], kesik: true }, { s: ["O", "P"], kesik: true }],
      acilar: [{ k: ["O", "A", "B"], dik: true }, { k: ["P", "B", "A"], dik: true }],
      etiket: [{ s: ["A", "B"], et: o.et || "?" }, ...(o.ic ? [] : [{ s: ["O", "P"], et: o.etD || d + " cm", taraf: -1 }])],
      konum: { O: [-6, 16], P: [0, (o.ic ? -1 : 1) * (r * Math.min(250 / (d + R + r), 170 / (2 * R)) + 12)], A: [c * 14, -sn * 14], B: o.ic ? [-c * 14, sn * 14] : [c * 14, -sn * 14] }, yazi: [{ p: [d / 2, -R - 0.8], et: o.ic ? f.et("iç ortak teğet", "internal common tangent", "innere gemeinsame Tangente") : f.et("dış ortak teğet", "external common tangent", "äußere gemeinsame Tangente") }, ...(o.ic ? [{ p: [d * 0.22, -0.7], et: o.etD || d + " cm" }] : [])], w: 310, h: 230,
    });
  };
  // iki eş kasnak ve kayış
  const kayis = (f, r, d) => f.geoSahne({
    noktalar: { _O: [0, 0], _P: [d, 0], _A: [0, r], _B: [d, r], _C: [0, -r], _D: [d, -r] },
    cemberler: [{ m: "_O", r, dolgu: true }, { m: "_P", r, dolgu: true }], isaret: ["_O", "_P"],
    kenarlar: [["_A", "_B"], ["_C", "_D"], { s: ["_O", "_P"], kesik: true }],
    yaylar: [{ m: "_O", r, a1: 90, a2: 270 }, { m: "_P", r, a1: -90, a2: 90 }],
    etiket: [{ s: ["_O", "_P"], et: d + " cm", taraf: -1 }], yazi: [{ p: [-r * 0.45, -r * 0.45], et: "r = " + r }], w: 310, h: 200,
  });
  // daire dilimi: açı derece cinsinden çizilir; et: açı yazısı; o.yay: yay yazısı
  const dilim = (f, r, aci, o = {}) => {
    const t = (aci * Math.PI) / 180, B = [r * Math.cos(t), r * Math.sin(t)];
    return f.geoSahne({
      noktalar: { O: [0, 0], A: [r, 0], B, _Y: [r * 1.12 * Math.cos(t / 2), r * 1.12 * Math.sin(t / 2)] },
      dilimler: [{ m: "O", r, a1: 0, a2: aci, cls: o.dolu ? "liq" : "obj" }], yaylar: [{ m: "O", r, a1: 0, a2: aci }],
      kenarlar: [["O", "A"], ["O", "B"]], acilar: [{ k: ["A", "O", "B"], et: o.et, r: 22 }],
      etiket: [{ s: ["O", "A"], et: o.etR || r + " cm", taraf: -1 }], yazi: o.yay ? [{ p: [r * 1.28 * Math.cos(t / 2), r * 1.28 * Math.sin(t / 2)], et: o.yay }] : [], w: 300, h: 220,
    });
  };
  // yüzde şeridi: dilimler = [[ad, yüzde yazısı, pay]], o.ust: başlık
  const serit = (f, satirlar, o = {}) => {
    const W = 330, s = f.svg(W, 40 + satirlar.length * 78 + (o.alt ? 18 : 0)), x0 = 20, L = W - 40, sinif = ["liq", "liq2", "liq3", "obj"];
    satirlar.forEach((sat, k) => {
      const y = 34 + k * 78;
      if (sat.baslik) s.add(f.text(x0, y - 12, sat.baslik, { size: 12, cls: "b", a: "start" }));
      let x = x0;
      sat.parca.forEach(([ad, et, pay], i) => {
        const w = (L * pay) / 100;
        s.add(f.rect(x, y, w, 34, sinif[i % 4]), f.rect(x, y, w, 34, "ln"), f.text(x + w / 2, y + 17, et, { size: 12, cls: "b" }), f.text(x + w / 2, y + 48, ad, { size: 11, cls: "mut" }));
        x += w;
      });
    });
    if (o.alt) s.add(f.text(W / 2, 40 + satirlar.length * 78 + 4, o.alt, { size: 12, cls: "mut" }));
    return s;
  };

  const DIS = { i: { min: 1, max: 6 }, R: "pick(i, 7, 6, 7, 10, 10, 8)", r: "pick(i, 1, 1, 2, 1, 2, 1)", d: "pick(i, 10, 13, 13, 15, 17, 25)", L: "pick(i, 8, 12, 12, 12, 15, 24)" };
  const BUT = { p1: { values: [20, 25, 30, 35, 40] }, p2: { values: [10, 15, 20, 25] }, p3: { values: [10, 15] }, k: { min: 2, max: 9 }, T: "1000 * k" };
  const kira = (f) => f.et("kira", "rent", "Miete"), gida = (f) => f.et("gıda", "food", "Essen"), yol = (f) => f.et("ulaşım", "transport", "Fahrt"), diger = (f) => f.et("diğer", "other", "Sonstiges");
  const sp = (f, v) => [[kira(f), "%" + v.p1, v.p1], [gida(f), "%" + v.p2, v.p2], [yol(f), "%" + v.p3, v.p3], [diger(f), "?", 100 - v.p1 - v.p2 - v.p3]];

  const SEKIL = {
    "mat-11-ortak-teget": [
      (v, f) => teget(f, v.R, v.r, v.d),
      (v, f) => teget(f, v.R, v.r, v.d, { ic: true }),
      (v, f) => teget(f, v.R, v.r, v.d, { et: v.L + " cm", etD: "?" }),
      (v, f) => kayis(f, v.r, v.d),
      (v, f) => teget(f, v.R, v.r, v.R + v.r, { etD: " " }),
    ],
    "mat-11-radyan-yay": [
      (v, f) => dilim(f, v.r, (v.t * 180) / Math.PI, { et: v.t + " rad", yay: "?" }),
      (v, f) => dilim(f, v.r, (v.t * 180) / Math.PI, { et: "θ", yay: v.s + " cm" }),
      (v, f) => dilim(f, 5, v.D, { et: v.D + "°", etR: "r" }),
      (v, f) => dilim(f, v.r, (v.t * 180) / Math.PI, { et: v.t + " rad", dolu: true }),
      (v, f) => dilim(f, v.r, (v.t * 180) / Math.PI, { et: v.t + " rad", yay: f.et("Çevre = ?", "perimeter = ?", "Umfang = ?") }),
    ],
    "mat-9-yuzde-seridi": [
      (v, f) => serit(f, [{ baslik: f.et("Aylık gelir: ", "monthly income: ", "Monatseinkommen: ") + v.T + " TL", parca: sp(f, v) }]),
      (v, f) => serit(f, [{ baslik: f.et("Aylık gelir: ? TL", "monthly income: ? TL", "Monatseinkommen: ? TL"), parca: [[kira(f), "%" + v.p1, v.p1], [gida(f), v.G + " TL", v.p2], [yol(f), "%" + v.p3, v.p3], [diger(f), "", 100 - v.p1 - v.p2 - v.p3]] }], { alt: f.et("gıdanın payı %", "share of food %", "Anteil Essen %") + v.p2 }),
      (v, f) => serit(f, [{ baslik: f.et("Aylık gelir: ", "monthly income: ", "Monatseinkommen: ") + v.T + " TL", parca: [[kira(f), "%" + v.p1, v.p1], [gida(f), "%" + v.p2, v.p2], [yol(f), "%" + v.p3, v.p3], [diger(f), "", 100 - v.p1 - v.p2 - v.p3]] }], { alt: f.et("kira − gıda = ? TL", "rent − food = ? TL", "Miete − Essen = ? TL") }),
      (v, f) => serit(f, [{ baslik: f.et("Ocak: ", "January: ", "Januar: ") + v.T + " TL", parca: [[kira(f), "%" + v.p, v.p], [diger(f), "", 100 - v.p]] }, { baslik: f.et("Şubat: ? TL", "February: ? TL", "Februar: ? TL"), parca: [[kira(f), "%" + v.q, v.q], [diger(f), "", 100 - v.q]] }]),
      (v, f) => serit(f, [{ baslik: f.et("Bütçe dağılımı", "budget", "Budget"), parca: sp(f, v) }], { alt: f.et("daire grafiğine çevrilecek", "to become a pie chart", "wird zum Kreisdiagramm") }),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", ...t }));

  // ---------- 1) Ortak teğet ----------
  add({
    id: "mat-11-ortak-teget", topic: "mat-geometri", grade: 11, level: 3,
    ...K({ ...DIS, x: "L", d1: "d", d2: "L + R - r", d3: "d - r", d4: "L + 2" }, ["d3 != x"],
      T("Şekilde O ve P merkezli çemberlerin yarıçapları {R} cm ve {r} cm, merkezler arası uzaklık {d} cm'dir. AB doğru parçası iki çembere A ve B noktalarında teğettir ve çemberler doğrunun aynı tarafındadır. |AB| kaç cm'dir?",
        "Circles centred at O and P have radii {R} cm and {r} cm, and the centres are {d} cm apart. Segment AB touches the circles at A and B, with both circles on the same side of it. How long is AB in cm?",
        "Die Kreise um O und P haben die Radien {R} cm und {r} cm, die Mittelpunkte sind {d} cm voneinander entfernt. Die Strecke AB berührt die Kreise in A und B, beide Kreise liegen auf derselben Seite. Wie lang ist AB in cm?"),
      S(["Yarıçaplar teğete diktir: OA ⊥ AB ve PB ⊥ AB; OABP bir dik yamuktur.", "P'den OA'ya paralel çizilince dik üçgen oluşur: kenarlar {R} − {r} = {=R-r}, |AB| ve hipotenüs {d}.", "|AB| = √({d}² − {=R-r}²) = √{=L*L} = {x} cm."],
        ["Radii are perpendicular to the tangent: OA ⊥ AB and PB ⊥ AB; OABP is a right trapezium.", "Drawing from P parallel to AB gives a right triangle with legs {R} − {r} = {=R-r}, |AB| and hypotenuse {d}.", "|AB| = √({d}² − {=R-r}²) = √{=L*L} = {x} cm."],
        ["Radien stehen senkrecht auf der Tangente: OA ⊥ AB und PB ⊥ AB; OABP ist ein rechtwinkliges Trapez.", "Eine Parallele zu AB durch P ergibt ein rechtwinkliges Dreieck mit den Katheten {R} − {r} = {=R-r}, |AB| und der Hypotenuse {d}.", "|AB| = √({d}² − {=R-r}²) = √{=L*L} = {x} cm."]), { unit: "cm" }),
    // Kurgular: dış ortak teğet, iç ortak teğet, teğetten merkezler arası uzaklık, iki kasnağın kayışı, birbirine teğet çemberlerde dış teğet
    scenarios: [
      {},
      K({ i: { min: 1, max: 6 }, R: "pick(i, 2, 4, 3, 5, 6, 7)", r: "pick(i, 1, 2, 2, 3, 3, 5)", d: "pick(i, 5, 10, 13, 17, 15, 20)", x: "pick(i, 4, 8, 12, 15, 12, 16)", d1: "d", d2: "x + R + r", d3: "d - r", d4: "x + 2" }, ["d3 != x"],
        T("Yarıçapları {R} cm ve {r} cm olan, merkezleri O ve P arasındaki uzaklık {d} cm olan iki çemberin arasından bir iç ortak teğet geçiyor; çemberler bu teğetin iki ayrı yanında kalıyor ve teğet çemberlere A ve B noktalarında değiyor. |AB| kaç cm'dir?",
          "Circles centred at O and P have radii {R} cm and {r} cm, with centres {d} cm apart. Segment AB touches both circles, which lie on opposite sides of it. How long is AB in cm?",
          "Die Kreise um O und P haben die Radien {R} cm und {r} cm, die Mittelpunkte sind {d} cm entfernt. Die Strecke AB berührt beide Kreise, die auf verschiedenen Seiten liegen. Wie lang ist AB in cm?"),
        S(["Yarıçaplar teğete diktir ve AB'nin iki yanındadır.", "OA uzatılıp P'den AB'ye paralel çizilince dik üçgenin kenarları {R} + {r} = {=R+r}, |AB| ve hipotenüs {d} olur.", "|AB| = √({d}² − {=R+r}²) = {x} cm."],
          ["The radii are perpendicular to the tangent and lie on either side of AB.", "Extending OA and drawing from P parallel to AB gives a right triangle with legs {R} + {r} = {=R+r}, |AB| and hypotenuse {d}.", "|AB| = √({d}² − {=R+r}²) = {x} cm."],
          ["Die Radien stehen senkrecht auf der Tangente und liegen auf beiden Seiten von AB.", "OA verlängern und durch P parallel zu AB zeichnen ergibt ein rechtwinkliges Dreieck mit {R} + {r} = {=R+r}, |AB| und der Hypotenuse {d}.", "|AB| = √({d}² − {=R+r}²) = {x} cm."]), { unit: "cm" }),
      K({ ...DIS, x: "d", d1: "L + R - r", d2: "L", d3: "R + r + L", d4: "d + 1" }, ["d1 != x", "d3 != x"],
        T("Şekilde yarıçapları {R} cm ve {r} cm olan iki çemberin, çemberleri aynı tarafta bırakan ortak teğet parçası |AB| = {L} cm'dir. Çemberlerin merkezleri arasındaki uzaklık kaç cm'dir?",
          "Two circles have radii {R} cm and {r} cm. Their common tangent segment AB, with both circles on the same side, is {L} cm. How far apart are the centres in cm?",
          "Zwei Kreise haben die Radien {R} cm und {r} cm. Ihre gemeinsame Tangentenstrecke AB (beide Kreise auf derselben Seite) ist {L} cm. Wie weit sind die Mittelpunkte voneinander entfernt (cm)?"),
        S(["Dik üçgenin kenarları: {R} − {r} = {=R-r} ve |AB| = {L}.", "Merkezler arası uzaklık hipotenüstür: √({=R-r}² + {L}²).", "= √{=d*d} = {x} cm."],
          ["The right triangle has legs {R} − {r} = {=R-r} and |AB| = {L}.", "The distance between the centres is the hypotenuse: √({=R-r}² + {L}²).", "= √{=d*d} = {x} cm."],
          ["Das rechtwinklige Dreieck hat die Katheten {R} − {r} = {=R-r} und |AB| = {L}.", "Der Mittelpunktsabstand ist die Hypotenuse: √({=R-r}² + {L}²).", "= √{=d*d} = {x} cm."]), { unit: "cm" }),
      K({ r: { min: 2, max: 8 }, d: { min: 10, max: 40 }, x: "2 * d + 6 * r", d1: "2 * d + 3 * r", d2: "2 * d", d3: "d + 6 * r", d4: "2 * d + 12 * r" }, ["d > 2 * r + 2"],
        T("Şekilde yarıçapları {r} cm olan iki eş kasnak, merkezleri arası {d} cm olacak biçimde yerleştirilmiş ve gergin bir kayışla sarılmıştır. Kayışın uzunluğu kaç cm'dir? (π = 3 alınız.)",
          "Two equal pulleys of radius {r} cm are placed with centres {d} cm apart and wrapped with a tight belt. How long is the belt in cm? (π = 3)",
          "Zwei gleiche Riemenscheiben mit Radius {r} cm stehen mit {d} cm Mittelpunktsabstand und sind straff mit einem Riemen umspannt. Wie lang ist der Riemen in cm? (π = 3)"),
        S(["Düz kısımlar ortak dış teğetlerdir; eşit çemberlerde her biri merkezler arası uzaklığa eşittir: 2 · {d} = {=2*d} cm.", "Kasnaklara sarılı iki yarım çember bir tam çember eder: 2 · π · {r} = {=6*r} cm.", "Kayış = {=2*d} + {=6*r} = {x} cm."],
          ["The straight parts are external tangents; for equal circles each equals the distance between centres: 2 · {d} = {=2*d} cm.", "The two half circles around the pulleys make one full circle: 2 · π · {r} = {=6*r} cm.", "Belt = {=2*d} + {=6*r} = {x} cm."],
          ["Die geraden Stücke sind äußere Tangenten; bei gleichen Kreisen ist jedes so lang wie der Mittelpunktsabstand: 2 · {d} = {=2*d} cm.", "Die zwei Halbkreise um die Scheiben ergeben einen Vollkreis: 2 · π · {r} = {=6*r} cm.", "Riemen = {=2*d} + {=6*r} = {x} cm."]), { unit: "cm" }),
      K({ i: { min: 1, max: 7 }, R: "pick(i, 9, 8, 4, 9, 16, 12, 18)", r: "pick(i, 1, 2, 1, 4, 1, 3, 2)", x: "pick(i, 6, 8, 4, 12, 8, 12, 12)", d1: "R + r", d2: "R - r", d3: "x + 2", d4: "2 * x" }, ["d2 != x", "d1 != x"],
        T("Şekilde yarıçapları {R} cm ve {r} cm olan iki çember dıştan teğettir. Çemberleri aynı tarafta bırakan ortak teğetin değme noktaları arasındaki uzaklık |AB| kaç cm'dir?",
          "Two circles with radii {R} cm and {r} cm touch each other externally. How long is their common tangent segment AB (both circles on the same side), between the points of contact?",
          "Zwei Kreise mit den Radien {R} cm und {r} cm berühren sich von außen. Wie lang ist die gemeinsame Tangentenstrecke AB (beide Kreise auf derselben Seite) zwischen den Berührpunkten?"),
        S(["Teğet çemberlerde merkezler arası uzaklık {R} + {r} = {=R+r}.", "|AB|² = ({R} + {r})² − ({R} − {r})² = 4 · {R} · {r} = {=4*R*r}.", "|AB| = {x} cm."],
          ["For touching circles the centres are {R} + {r} = {=R+r} apart.", "|AB|² = ({R} + {r})² − ({R} − {r})² = 4 · {R} · {r} = {=4*R*r}.", "|AB| = {x} cm."],
          ["Bei sich berührenden Kreisen ist der Mittelpunktsabstand {R} + {r} = {=R+r}.", "|AB|² = ({R} + {r})² − ({R} − {r})² = 4 · {R} · {r} = {=4*R*r}.", "|AB| = {x} cm."]), { unit: "cm" }),
    ],
  });

  // ---------- 2) Radyan ve yay ----------
  add({
    id: "mat-11-radyan-yay", topic: "mat-trigonometri", grade: 11, level: 2,
    ...K({ r: { min: 2, max: 12 }, t: { min: 1, max: 3 }, x: "r * t", d1: "r + t", d2: "r * t * t", d3: "2 * r * t", d4: "r * t / 2" }, ["d4 != t"],
      T("Şekildeki O merkezli, {r} cm yarıçaplı daire diliminin merkez açısı {t} radyandır. AB yayının uzunluğu kaç cm'dir?",
        "The sector with centre O and radius {r} cm has a central angle of {t} radians. How long is arc AB in cm?",
        "Der Kreisausschnitt um O mit Radius {r} cm hat einen Mittelpunktswinkel von {t} Radiant. Wie lang ist der Bogen AB in cm?"),
      S(["Radyan tanımı: 1 radyanlık açı, yarıçap uzunluğunda yay görür.", "Yay = yarıçap · açı (radyan) = {r} · {t}.", "Yay = {x} cm."],
        ["By definition an angle of 1 radian cuts off an arc as long as the radius.", "Arc = radius · angle (radians) = {r} · {t}.", "Arc = {x} cm."],
        ["Nach Definition gehört zu 1 Radiant ein Bogen von Radiuslänge.", "Bogen = Radius · Winkel (Radiant) = {r} · {t}.", "Bogen = {x} cm."]), { unit: "cm" }),
    // Kurgular: yay uzunluğu, yaydan açı, dereceden radyan (π katsayısı), dilim alanı, dilimin çevresi
    scenarios: [
      {},
      K({ r: { min: 2, max: 12 }, t: { min: 1, max: 3 }, s: "r * t", x: "t", d1: "r / s", d2: "s - r", d3: "t + 1", d4: "s * r" }, ["d2 != x"],
        T("Şekildeki {r} cm yarıçaplı daire diliminde AB yayının uzunluğu {s} cm'dir. Merkez açı θ kaç radyandır?",
          "In the sector of radius {r} cm the arc AB is {s} cm long. How many radians is the central angle θ?",
          "Im Kreisausschnitt mit Radius {r} cm ist der Bogen AB {s} cm lang. Wie viel Radiant beträgt der Mittelpunktswinkel θ?"),
        S(["Yay = r · θ (θ radyan).", "θ = yay ÷ r = {s} ÷ {r}.", "θ = {x} radyan."],
          ["Arc = r · θ (θ in radians).", "θ = arc ÷ r = {s} ÷ {r}.", "θ = {x} radians."],
          ["Bogen = r · θ (θ im Bogenmaß).", "θ = Bogen ÷ r = {s} ÷ {r}.", "θ = {x} Radiant."]), { unit: "rad" }),
      K({ D: { values: [30, 45, 60, 90, 120, 135, 150, 210, 240, 270, 300, 330] }, x: "D / 180", d1: "D / 360", d2: "180 / D", d3: "D / 90", d4: "D / 180 + 1 / 2" }, [],
        T("Şekildeki daire diliminin merkez açısı {D}°'dir. Bu açı kπ radyan olarak yazılırsa k kaçtır?",
          "The central angle of the sector is {D}°. Written as kπ radians, what is k?",
          "Der Mittelpunktswinkel des Kreisausschnitts beträgt {D}°. Als kπ Radiant geschrieben: wie groß ist k?"),
        S(["180° = π radyan.", "{D}° = {D}/180 · π radyan.", "k = {=x:k}."],
          ["180° = π radians.", "{D}° = {D}/180 · π radians.", "k = {=x:k}."],
          ["180° = π Radiant.", "{D}° = {D}/180 · π Radiant.", "k = {=x:k}."]), { kesir: true }),
      K({ r: { values: [2, 4, 6, 8, 10] }, t: { min: 1, max: 3 }, x: "r * r * t / 2", d1: "r * t", d2: "r * r * t", d3: "r * t / 2", d4: "r * r / 2" }, ["d4 != x"],
        T("Şekildeki O merkezli daire diliminin yarıçapı {r} cm, merkez açısı {t} radyandır. Dilimin alanı kaç cm²'dir?",
          "The sector centred at O has radius {r} cm and a central angle of {t} radians. What is its area in cm²?",
          "Der Kreisausschnitt um O hat den Radius {r} cm und den Mittelpunktswinkel {t} Radiant. Wie groß ist seine Fläche in cm²?"),
        S(["Tam daire 2π radyan, alanı πr²; θ radyanlık dilim bunun θ/(2π) katıdır.", "Alan = πr² · θ/(2π) = r² · θ / 2 = {r}² · {t} / 2.", "Alan = {x} cm²."],
          ["A full circle is 2π radians with area πr²; a sector of θ radians is θ/(2π) of it.", "Area = πr² · θ/(2π) = r² · θ / 2 = {r}² · {t} / 2.", "Area = {x} cm²."],
          ["Der Vollkreis hat 2π Radiant und die Fläche πr²; ein Ausschnitt von θ Radiant ist der Anteil θ/(2π).", "Fläche = πr² · θ/(2π) = r² · θ / 2 = {r}² · {t} / 2.", "Fläche = {x} cm²."]), { unit: "cm²" }),
      K({ r: { min: 2, max: 12 }, t: { min: 1, max: 3 }, x: "2 * r + r * t", d1: "r * t", d2: "r + r * t", d3: "2 * r * t", d4: "2 * r + t" }, ["d3 != x"],
        T("Şekildeki daire diliminin yarıçapı {r} cm, merkez açısı {t} radyandır. Dilimin çevresi (iki yarıçap ve yay) kaç cm'dir?",
          "The sector has radius {r} cm and a central angle of {t} radians. What is its perimeter (two radii and the arc) in cm?",
          "Der Kreisausschnitt hat den Radius {r} cm und den Mittelpunktswinkel {t} Radiant. Wie groß ist sein Umfang (zwei Radien und Bogen) in cm?"),
        S(["Yay = {r} · {t} = {=r*t} cm.", "İki yarıçap = 2 · {r} = {=2*r} cm.", "Çevre = {=2*r} + {=r*t} = {x} cm."],
          ["Arc = {r} · {t} = {=r*t} cm.", "Two radii = 2 · {r} = {=2*r} cm.", "Perimeter = {=2*r} + {=r*t} = {x} cm."],
          ["Bogen = {r} · {t} = {=r*t} cm.", "Zwei Radien = 2 · {r} = {=2*r} cm.", "Umfang = {=2*r} + {=r*t} = {x} cm."]), { unit: "cm" }),
    ],
  });

  // ---------- 3) Yüzde şeridi ----------
  add({
    id: "mat-9-yuzde-seridi", topic: "mat-problemler", grade: 9, level: 1,
    ...K({ ...BUT, q: "100 - p1 - p2 - p3", x: "T * q / 100", d1: "T * (p1 + p2 + p3) / 100", d2: "T * p3 / 100", d3: "q", d4: "T * q / 100 + 100" }, ["q >= 10"],
      T("Şekildeki yüzde şeridi, aylık geliri {T} TL olan bir ailenin harcamalarının dağılımını gösteriyor: kira %{p1}, gıda %{p2}, ulaşım %{p3}, kalanı diğer harcamalar. Diğer harcamalara kaç TL ayrılmıştır?",
        "The percentage bar shows how a family with a monthly income of {T} TL spends it: rent {p1}%, food {p2}%, transport {p3}%, and the rest on other things. How many TL go to other things?",
        "Der Prozentstreifen zeigt, wie eine Familie mit {T} TL Monatseinkommen es ausgibt: Miete {p1} %, Essen {p2} %, Fahrt {p3} %, der Rest für Sonstiges. Wie viele TL entfallen auf Sonstiges?"),
      S(["Şeridin tamamı %100'dür; diğer = 100 − {p1} − {p2} − {p3} = %{q}.", "%{q} = {q}/100.", "Diğer = {T} · {q}/100 = {x} TL."],
        ["The whole bar is 100%; other = 100 − {p1} − {p2} − {p3} = {q}%.", "{q}% = {q}/100.", "Other = {T} · {q}/100 = {x} TL."],
        ["Der ganze Streifen ist 100 %; Sonstiges = 100 − {p1} − {p2} − {p3} = {q} %.", "{q} % = {q}/100.", "Sonstiges = {T} · {q}/100 = {x} TL."]), { unit: "TL" }),
    // Kurgular: kalan kısmın tutarı, bir parçadan bütün, iki parçanın farkı, aynı kiranın iki aydaki payı, daire grafiğindeki açı
    scenarios: [
      {},
      K({ ...BUT, G: "T * p2 / 100", x: "T", d1: "G * p2", d2: "G * 100 / p1", d3: "T + G", d4: "T / 2" }, ["100 - p1 - p2 - p3 >= 10", "d2 != x"],
        T("Şekildeki şeritte bir ailenin aylık harcamaları gösterilmiştir. Gıdaya ayrılan {G} TL, gelirin %{p2} kadarıdır. Ailenin aylık geliri kaç TL'dir?",
          "The bar shows a family's monthly spending. The {G} TL spent on food is {p2}% of the income. What is the monthly income in TL?",
          "Der Streifen zeigt die Monatsausgaben einer Familie. Die {G} TL für Essen sind {p2} % des Einkommens. Wie hoch ist das Monatseinkommen in TL?"),
        S(["Gelirin %{p2} kadarı = {G} TL.", "%1'i = {G} ÷ {p2} = {=G/p2} TL.", "%100 = {=G/p2} · 100 = {x} TL."],
          ["{p2}% of the income = {G} TL.", "1% = {G} ÷ {p2} = {=G/p2} TL.", "100% = {=G/p2} · 100 = {x} TL."],
          ["{p2} % des Einkommens = {G} TL.", "1 % = {G} ÷ {p2} = {=G/p2} TL.", "100 % = {=G/p2} · 100 = {x} TL."]), { unit: "TL" }),
      K({ ...BUT, x: "T * (p1 - p2) / 100", d1: "p1 - p2", d2: "T * p1 / 100", d3: "T * (p1 + p2) / 100", d4: "T * p2 / 100" }, ["p1 > p2", "100 - p1 - p2 - p3 >= 10"],
        T("Şekildeki şeritte aylık geliri {T} TL olan bir ailenin harcamaları gösterilmiştir: kira %{p1}, gıda %{p2}, ulaşım %{p3}. Aile kiraya gıdadan kaç TL fazla ödemektedir?",
          "The bar shows the spending of a family with a monthly income of {T} TL: rent {p1}%, food {p2}%, transport {p3}%. How many TL more does the family spend on rent than on food?",
          "Der Streifen zeigt die Ausgaben einer Familie mit {T} TL Monatseinkommen: Miete {p1} %, Essen {p2} %, Fahrt {p3} %. Wie viele TL gibt die Familie mehr für Miete als für Essen aus?"),
        S(["Yüzde farkı: {p1} − {p2} = %{=p1-p2}.", "Bu fark gelirin {=p1-p2}/100'üdür.", "Fark = {T} · {=p1-p2}/100 = {x} TL."],
          ["Percentage gap: {p1} − {p2} = {=p1-p2}%.", "That is {=p1-p2}/100 of the income.", "Difference = {T} · {=p1-p2}/100 = {x} TL."],
          ["Prozentunterschied: {p1} − {p2} = {=p1-p2} %.", "Das sind {=p1-p2}/100 des Einkommens.", "Unterschied = {T} · {=p1-p2}/100 = {x} TL."]), { unit: "TL" }),
      K({ j: { min: 1, max: 4 }, p: "pick(j, 30, 40, 25, 50)", q: "pick(j, 25, 32, 20, 40)", k: { min: 1, max: 4 }, T: "4000 * k", x: "T * p / q", d1: "T * q / p", d2: "T + 1000 * (p - q)", d3: "T * p / 100", d4: "T * 2" }, ["d4 != x"],
        T("Bir ailenin ocak ayındaki geliri {T} TL'dir ve kira gelirin %{p} kadarıdır. Şubatta gelir arttı, kira aynı kaldı ve kira artık gelirin %{q} kadarı oldu (şekil). Ailenin şubat ayındaki geliri kaç TL'dir?",
          "In January a family's income is {T} TL and rent is {p}% of it. In February the income went up, the rent stayed the same and is now {q}% of the income (figure). What is February's income in TL?",
          "Im Januar beträgt das Einkommen einer Familie {T} TL, die Miete {p} % davon. Im Februar stieg das Einkommen, die Miete blieb gleich und ist nun {q} % des Einkommens (Bild). Wie hoch ist das Februareinkommen in TL?"),
        S(["Kira = {T} · {p}/100 = {=T*p/100} TL.", "Şubatta {=T*p/100} TL, gelirin %{q} kadarıdır.", "Gelir = {=T*p/100} · 100 / {q} = {x} TL."],
          ["Rent = {T} · {p}/100 = {=T*p/100} TL.", "In February {=T*p/100} TL is {q}% of the income.", "Income = {=T*p/100} · 100 / {q} = {x} TL."],
          ["Miete = {T} · {p}/100 = {=T*p/100} TL.", "Im Februar sind {=T*p/100} TL {q} % des Einkommens.", "Einkommen = {=T*p/100} · 100 / {q} = {x} TL."]), { unit: "TL" }),
      K({ ...BUT, x: "36 * p1 / 10", d1: "p1", d2: "36 * p2 / 10", d3: "180 * p1 / 100", d4: "36 * p1 / 10 + 18" }, ["100 - p1 - p2 - p3 >= 10", "d2 != x"],
        T("Şekildeki yüzde şeridi bir daire grafiğine çevrilecektir. Kira payı %{p1} olduğuna göre daire grafiğinde kira diliminin merkez açısı kaç derece olur?",
          "The percentage bar is to be turned into a pie chart. Rent is {p1}%. What central angle does the rent slice get, in degrees?",
          "Der Prozentstreifen soll in ein Kreisdiagramm umgewandelt werden. Die Miete hat {p1} %. Welchen Mittelpunktswinkel bekommt der Mietanteil in Grad?"),
        S(["Tam daire %100 ve 360°'dir: %1 = 3,6°.", "Kira: {p1} · 3,6°.", "= {x}°."],
          ["A full circle is 100% and 360°: 1% = 3.6°.", "Rent: {p1} · 3.6°.", "= {x}°."],
          ["Ein Vollkreis ist 100 % und 360°: 1 % = 3,6°.", "Miete: {p1} · 3,6°.", "= {x}°."]), { unit: "°" }),
    ],
  });
})();
