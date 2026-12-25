// MATEMATİK · 10. sınıf (Maarif MAT.10 Geometrik Cisimler): kare piramit çatıda hacim, yan yüz yüksekliği ve kaplama;
// odanın duvarlarını boyamada yüzey alanı; hediye kutusunda kurdele, ambalaj kâğıdı ve hacim (şekilli) (#279). Kalıplar
// TYT'de çıkar; Maarif eşlemesi _mufredat-matematik.js'te. Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli
// vardır. Tüm metinler bu proje için özgün olarak yazılmıştır. Cevaplar kodla hesaplanır;
// tools/solvers-matematik-10-cati-oda-kutu.js piramidi köşe koordinatlarıyla kurup üçgen yüzleri vektörlerle, hacmi
// dilimlerle hesaplayarak; odayı ve kutuyu yüzlerine ayırıp tek tek toplayarak bağımsız olarak hesaplar.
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
  // eğik izdüşüm: (x, y, z) → ekran; z derinlik
  const izd = (cx, cy, sc) => (p) => [cx + (p[0] + p[2] * 0.45) * sc, cy - (p[1] + p[2] * 0.3) * sc];
  // kare piramit: taban a, yükseklik h; et: {a, h, s}
  const piramit = (f, a, h, et, o = {}) => {
    const s = f.svg(320, 220), sc = Math.min(170 / (a * 1.45), 160 / (h + a * 0.3)), P = izd(160 - (a * 1.45 * sc) / 2, 196, sc);
    const A = P([0, 0, 0]), B = P([a, 0, 0]), C = P([a, 0, a]), D = P([0, 0, a]), Tp = P([a / 2, h, a / 2]), O = P([a / 2, 0, a / 2]), M = P([a / 2, 0, 0]);
    s.add(f.poly([A, B, Tp], "liq2"), f.poly([B, C, Tp], "liq3"), f.line(...A, ...B, "ln"), f.line(...B, ...C, "ln"), f.line(...C, ...D, "dash"), f.line(...D, ...A, "dash"), ...[A, B, C].map((p) => f.line(...p, ...Tp, "ln")), f.line(...D, ...Tp, "dash"));
    if (o.yukseklik !== false) s.add(f.line(...O, ...Tp, "dash"), f.dot(...O, 2.5));
    if (o.yanYuk) s.add(f.line(...M, ...Tp, "acc"));
    if (et.a) s.add(f.text((A[0] + B[0]) / 2, A[1] + 16, et.a, { size: 12 }));
    if (et.h) s.add(f.text(O[0] + 8, (O[1] + Tp[1]) / 2 + 8, et.h, { size: 12, a: "start", halo: true }));
    if (et.s) s.add(f.text((M[0] + Tp[0]) / 2 - 8, (M[1] + Tp[1]) / 2, et.s, { size: 12, a: "end", halo: true }));
    if (o.ust) s.add(f.text(310, 16, o.ust, { size: 11, a: "end", cls: "mut" }));
    return s;
  };
  // oda: L × W × H, ön duvar açık; kapı ve pencere
  const oda = (f, Lu, Wi, H, et, o = {}) => {
    const s = f.svg(320, 210), sc = Math.min(190 / (Lu + Wi * 0.45), 150 / (H + Wi * 0.3)), P = izd(30, 190, sc);
    const p = (x, y, z) => P([x, y, z]);
    s.add(f.poly([p(0, 0, Wi), p(Lu, 0, Wi), p(Lu, H, Wi), p(0, H, Wi)], "liq"), f.poly([p(0, 0, 0), p(0, 0, Wi), p(0, H, Wi), p(0, H, 0)], "liq3"), f.poly([p(Lu, 0, 0), p(Lu, 0, Wi), p(Lu, H, Wi), p(Lu, H, 0)], "liq3"));
    if (o.tavan) s.add(f.poly([p(0, H, 0), p(Lu, H, 0), p(Lu, H, Wi), p(0, H, Wi)], "liq2"));
    s.add(f.poly([p(0, 0, 0), p(Lu, 0, 0), p(Lu, H, 0), p(0, H, 0)], "ln"), f.poly([p(0, 0, Wi), p(Lu, 0, Wi), p(Lu, H, Wi), p(0, H, Wi)], "ln"));
    [[0, 0], [Lu, 0], [Lu, H], [0, H]].forEach(([x, y]) => s.add(f.line(...p(x, y, 0), ...p(x, y, Wi), "ln")));
    if (o.kapi) { const [kw, kh] = o.kapi; s.add(f.poly([p(Lu * 0.15, 0, Wi), p(Lu * 0.15 + kw, 0, Wi), p(Lu * 0.15 + kw, kh, Wi), p(Lu * 0.15, kh, Wi)], "obj"), f.poly([p(Lu * 0.15, 0, Wi), p(Lu * 0.15 + kw, 0, Wi), p(Lu * 0.15 + kw, kh, Wi), p(Lu * 0.15, kh, Wi)], "ln")); }
    if (o.pencere) { const [pw, ph] = o.pencere, x = Lu * 0.6, y = H * 0.4; s.add(f.poly([p(x, y, Wi), p(x + pw, y, Wi), p(x + pw, y + ph, Wi), p(x, y + ph, Wi)], "obj"), f.poly([p(x, y, Wi), p(x + pw, y, Wi), p(x + pw, y + ph, Wi), p(x, y + ph, Wi)], "ln")); }
    const [a1, a2] = [p(0, 0, 0), p(Lu, 0, 0)]; s.add(f.text((a1[0] + a2[0]) / 2, a1[1] + 14, et.L, { size: 12 }));
    const [b2] = [p(Lu, 0, Wi)]; s.add(f.text((a2[0] + b2[0]) / 2 + 12, (a2[1] + b2[1]) / 2 + 6, et.W, { size: 12, a: "start" }));
    const [c1, c2] = [p(0, 0, 0), p(0, H, 0)]; s.add(f.text(c1[0] - 4, (c1[1] + c2[1]) / 2, et.H, { size: 12, a: "end" }));
    if (o.ust) s.add(f.text(310, 14, o.ust, { size: 11, a: "end", cls: "mut" }));
    return s;
  };
  // kutu: a × b × c; kurdele çaprazı; o.tel: kenarlar vurgulu
  const kutu = (f, a, b, c, et, o = {}) => {
    const s = f.svg(320, 210), sc = Math.min(200 / (a + b * 0.45), 150 / (c + b * 0.3)), P = izd(160 - ((a + b * 0.45) * sc) / 2, 186, sc), p = (x, y, z) => P([x, y, z]);
    s.add(f.poly([p(0, 0, 0), p(a, 0, 0), p(a, c, 0), p(0, c, 0)], "liq"), f.poly([p(a, 0, 0), p(a, 0, b), p(a, c, b), p(a, c, 0)], "liq3"), f.poly([p(0, c, 0), p(a, c, 0), p(a, c, b), p(0, c, b)], "liq2"));
    const kn = [[p(0, 0, 0), p(a, 0, 0)], [p(a, 0, 0), p(a, c, 0)], [p(a, c, 0), p(0, c, 0)], [p(0, c, 0), p(0, 0, 0)], [p(a, 0, 0), p(a, 0, b)], [p(a, 0, b), p(a, c, b)], [p(a, c, b), p(a, c, 0)], [p(0, c, 0), p(0, c, b)], [p(0, c, b), p(a, c, b)]];
    kn.forEach(([u, w]) => s.add(f.line(...u, ...w, o.tel ? "acc" : "ln")));
    if (o.kurdele) { s.add(f.polyline([p(a / 2, 0, 0), p(a / 2, c, 0), p(a / 2, c, b)], "ln thick"), f.polyline([p(0, c, b / 2), p(a, c, b / 2), p(a, 0, b / 2)], "ln thick")); const t = p(a / 2, c, b / 2); s.add(f.circle(t[0] - 8, t[1] - 6, 6, "liq2"), f.circle(t[0] + 8, t[1] - 6, 6, "liq2"), f.circle(t[0] - 8, t[1] - 6, 6, "ln"), f.circle(t[0] + 8, t[1] - 6, 6, "ln")); }
    const [u1, u2] = [p(0, 0, 0), p(a, 0, 0)]; if (et.a) s.add(f.text((u1[0] + u2[0]) / 2, u1[1] + 14, et.a, { size: 12 }));
    const u3 = p(a, 0, b); if (et.b) s.add(f.text((u2[0] + u3[0]) / 2 + 10, (u2[1] + u3[1]) / 2 + 6, et.b, { size: 12, a: "start" }));
    const u4 = p(0, c, 0); if (et.c) s.add(f.text(u1[0] - 4, (u1[1] + u4[1]) / 2, et.c, { size: 12, a: "end" }));
    if (o.ust) s.add(f.text(310, 14, o.ust, { size: 11, a: "end", cls: "mut" }));
    return s;
  };

  const SEKIL = {
    "mat-10-piramit-cati": [
      (v, f) => piramit(f, v.a, v.h, { a: v.a + " m", h: v.h + " m" }),
      (v, f) => piramit(f, v.a, v.h, { a: v.a + " m", s: v.s + " m" }, { yukseklik: false, yanYuk: true }),
      (v, f) => piramit(f, v.a, v.h, { a: v.a + " m", h: v.h + " m", s: "?" }, { yanYuk: true }),
      (v, f) => piramit(f, v.a, v.h, { a: v.a + " m", s: v.s + " m" }, { yukseklik: false, yanYuk: true, ust: L(f, "taban dahil", "base included", "mit Grundfläche") }),
      (v, f) => piramit(f, v.a, v.h, { a: v.a + " m", h: v.h + " m" }, { yanYuk: true, ust: v.c + L(f, " TL/m²", " TL/m²", " TL/m²") }),
    ],
    "mat-10-oda-boya": [
      (v, f) => oda(f, v.L, v.W, v.H, { L: v.L + " m", W: v.W + " m", H: v.H + " m" }),
      (v, f) => oda(f, v.L, v.W, v.H, { L: v.L + " m", W: v.W + " m", H: v.H + " m" }, { tavan: true }),
      (v, f) => oda(f, v.L, v.W, v.H, { L: v.L + " m", W: v.W + " m", H: v.H + " m" }, { kapi: [1, 2], pencere: [v.p, v.q] }),
      (v, f) => oda(f, v.L, v.W, v.H, { L: v.L + " m", W: v.W + " m", H: v.H + " m" }, { ust: L(f, "1 kutu = " + v.c + " m²", "1 tin = " + v.c + " m²", "1 Eimer = " + v.c + " m²") }),
      (v, f) => oda(f, v.L, v.W, v.H, { L: v.L + " m", W: v.W + " m", H: v.H + " m" }, { tavan: true, ust: v.t + " TL/m²" }),
    ],
    "mat-10-kutu-kurdele": [
      (v, f) => kutu(f, v.a, v.b, v.c, { a: v.a + " cm", b: v.b + " cm", c: v.c + " cm" }, { kurdele: true }),
      (v, f) => kutu(f, v.a, v.b, v.c, { a: v.a + " cm", b: v.b + " cm", c: v.c + " cm" }),
      (v, f) => kutu(f, v.a, v.b, v.c, { a: v.a + " cm", b: v.b + " cm", c: v.c + " cm" }, { ust: "V = ?" }),
      (v, f) => kutu(f, v.e, v.e, v.e, { a: "?", b: "?", c: "?" }, { kurdele: true, ust: v.R + " cm" }),
      (v, f) => kutu(f, v.a, v.b, v.c, { a: v.a + " cm", b: v.b + " cm", c: v.c + " cm" }, { tel: true }),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 10, ...t }));
  const PR = { i: { min: 1, max: 7 }, m: "pick(i, 3, 6, 5, 8, 4, 9, 12)", h: "pick(i, 4, 8, 12, 6, 3, 12, 5)", s: "pick(i, 5, 10, 13, 10, 5, 15, 13)", a: "2 * m" };

  // ---------- 1) Piramit çatı ----------
  add({
    id: "mat-10-piramit-cati", topic: "mat-kati", level: 2,
    ...K({ ...PR, x: "a * a * h / 3", d1: "a * a * h", d2: "a * a * h / 2", d3: "a * h", d4: "a * a * s / 3" }, [],
      T("Şekildeki kare piramit biçimli çatının taban ayrıtı {a} m, yüksekliği {h} m'dir. Çatının içindeki hacim kaç m³'tür?",
        "The roof is a square pyramid with base edge {a} m and height {h} m. What is the volume inside the roof in m³?",
        "Das Dach ist eine quadratische Pyramide mit der Grundkante {a} m und der Höhe {h} m. Wie groß ist das Volumen unter dem Dach in m³?"),
      S(["Piramidin hacmi = (taban alanı · yükseklik) / 3.", "Taban alanı: {a}² = {=a*a} m².", "Hacim = {=a*a} · {h} / 3 = {x} m³."],
        ["Pyramid volume = (base area · height) / 3.", "Base area: {a}² = {=a*a} m².", "Volume = {=a*a} · {h} / 3 = {x} m³."],
        ["Pyramidenvolumen = (Grundfläche · Höhe) / 3.", "Grundfläche: {a}² = {=a*a} m².", "Volumen = {=a*a} · {h} / 3 = {x} m³."]), { unit: "m³" }),
    // Kurgular: hacim, kaplanacak yan yüzler, yan yüz yüksekliği, taban dahil yüzey, kaplama maliyeti
    scenarios: [
      {},
      K({ ...PR, x: "2 * a * s", d1: "4 * a * s", d2: "a * s", d3: "2 * a * s + a * a", d4: "2 * a * h" }, [],
        T("Şekildeki kare piramit çatının taban ayrıtı {a} m, yan yüzlerinin yüksekliği {s} m'dir. Çatının dört yan yüzü kiremitle kaplanacaktır. Kaç m² kiremit gerekir?",
          "The square-pyramid roof has base edge {a} m and slant height {s} m. Its four sloping faces will be tiled. How many m² of tiles are needed?",
          "Das quadratische Pyramidendach hat die Grundkante {a} m und die Seitenhöhe {s} m. Die vier Dachflächen werden gedeckt. Wie viele m² Ziegel braucht man?"),
        S(["Her yan yüz, tabanı {a} m ve yüksekliği {s} m olan bir üçgendir: {a} · {s} / 2 = {=a*s/2} m².", "Dört yan yüz var.", "Kaplanacak alan = 4 · {=a*s/2} = {x} m²."],
          ["Each face is a triangle with base {a} m and height {s} m: {a} · {s} / 2 = {=a*s/2} m².", "There are four faces.", "Area to tile = 4 · {=a*s/2} = {x} m²."],
          ["Jede Dachfläche ist ein Dreieck mit Grundseite {a} m und Höhe {s} m: {a} · {s} / 2 = {=a*s/2} m².", "Es gibt vier Flächen.", "Zu deckende Fläche = 4 · {=a*s/2} = {x} m²."]), { unit: "m²" }),
      K({ ...PR, x: "s", d1: "h", d2: "m + h", d3: "s + 1", d4: "a" }, ["s != a", "m + h != a"],
        T("Şekildeki kare piramit çatının taban ayrıtı {a} m, yüksekliği {h} m'dir. Bir yan yüzün yüksekliği (tabanın orta noktasından tepeye uzaklık) kaç metredir?",
          "The square-pyramid roof has base edge {a} m and height {h} m. What is the slant height of a face (from the midpoint of a base edge to the top) in metres?",
          "Das quadratische Pyramidendach hat die Grundkante {a} m und die Höhe {h} m. Wie groß ist die Höhe einer Dachfläche (von der Mitte einer Grundkante zur Spitze) in Metern?"),
        S(["Tabanın merkezinden bir kenarın ortasına uzaklık {a} / 2 = {m} m.", "Bu uzaklık, yükseklik ve yan yüz yüksekliği bir dik üçgen oluşturur: s² = {m}² + {h}² = {=m*m+h*h}.", "s = {x} m."],
          ["From the centre of the base to the middle of an edge: {a} / 2 = {m} m.", "This, the height and the slant height form a right triangle: s² = {m}² + {h}² = {=m*m+h*h}.", "s = {x} m."],
          ["Vom Mittelpunkt der Grundfläche zur Kantenmitte: {a} / 2 = {m} m.", "Diese Strecke, die Höhe und die Seitenhöhe bilden ein rechtwinkliges Dreieck: s² = {m}² + {h}² = {=m*m+h*h}.", "s = {x} m."]), { unit: "m" }),
      K({ ...PR, x: "a * a + 2 * a * s", d1: "2 * a * s", d2: "a * a + 4 * a * s", d3: "a * a + a * s", d4: "a * a * s" }, [],
        T("Şekildeki kare piramidin taban ayrıtı {a} m, yan yüz yüksekliği {s} m'dir. Taban da dahil olmak üzere piramidin bütün yüzeyinin alanı kaç m²'dir?",
          "The square pyramid has base edge {a} m and slant height {s} m. What is the total surface area including the base, in m²?",
          "Die quadratische Pyramide hat die Grundkante {a} m und die Seitenhöhe {s} m. Wie groß ist die gesamte Oberfläche einschließlich Grundfläche in m²?"),
        S(["Taban: {a}² = {=a*a} m².", "Dört yan yüz: 4 · {a} · {s} / 2 = {=2*a*s} m².", "Toplam = {=a*a} + {=2*a*s} = {x} m²."],
          ["Base: {a}² = {=a*a} m².", "Four faces: 4 · {a} · {s} / 2 = {=2*a*s} m².", "Total = {=a*a} + {=2*a*s} = {x} m²."],
          ["Grundfläche: {a}² = {=a*a} m².", "Vier Seitenflächen: 4 · {a} · {s} / 2 = {=2*a*s} m².", "Gesamt = {=a*a} + {=2*a*s} = {x} m²."]), { unit: "m²" }),
      K({ ...PR, j: { min: 1, max: 4 }, c: "pick(j, 20, 25, 40, 50)", x: "2 * a * s * c", d1: "2 * a * h * c", d2: "a * s * c", d3: "4 * a * s * c", d4: "(a * a + 2 * a * s) * c" }, [],
        T("Şekildeki kare piramit çatının taban ayrıtı {a} m, yüksekliği {h} m'dir. Dört yan yüzün kaplaması metrekaresi {c} TL'den yapılacaktır. Kaplama kaç TL tutar?",
          "The square-pyramid roof has base edge {a} m and height {h} m. Covering the four sloping faces costs {c} TL per m². What is the total cost in TL?",
          "Das quadratische Pyramidendach hat die Grundkante {a} m und die Höhe {h} m. Das Decken der vier Dachflächen kostet {c} TL pro m². Wie viel kostet es insgesamt in TL?"),
        S(["Yan yüz yüksekliği: s² = {m}² + {h}² ⇒ s = {s} m.", "Yan yüzlerin alanı: 4 · {a} · {s} / 2 = {=2*a*s} m².", "Maliyet = {=2*a*s} · {c} = {x} TL."],
          ["Slant height: s² = {m}² + {h}² ⇒ s = {s} m.", "Area of the faces: 4 · {a} · {s} / 2 = {=2*a*s} m².", "Cost = {=2*a*s} · {c} = {x} TL."],
          ["Seitenhöhe: s² = {m}² + {h}² ⇒ s = {s} m.", "Fläche der Dachflächen: 4 · {a} · {s} / 2 = {=2*a*s} m².", "Kosten = {=2*a*s} · {c} = {x} TL."]), { unit: "TL" }),
    ],
  });

  // ---------- 2) Oda boyama ----------
  const ODA = { L: { min: 4, max: 8 }, W: { min: 3, max: 6 }, H: { min: 2, max: 3 } };
  add({
    id: "mat-10-oda-boya", topic: "mat-kati", level: 2,
    ...K({ ...ODA, x: "2 * (L + W) * H", d1: "(L + W) * H", d2: "2 * (L + W) * H + L * W", d3: "L * W * H", d4: "4 * L * H" }, ["L > W"],
      T("Şekildeki odanın tabanı {L} m × {W} m, yüksekliği {H} m'dir. Odanın dört duvarı boyanacaktır (kapı ve pencere yok sayılıyor). Boyanacak alan kaç m²'dir?",
        "The room has a floor of {L} m × {W} m and a height of {H} m. Its four walls will be painted (ignore doors and windows). How many m² will be painted?",
        "Der Raum hat eine Grundfläche von {L} m × {W} m und ist {H} m hoch. Die vier Wände werden gestrichen (Türen und Fenster bleiben unbeachtet). Wie viele m² werden gestrichen?"),
      S(["Karşılıklı iki duvar {L} m × {H} m, diğer iki duvar {W} m × {H} m'dir.", "Duvarlar = 2 · {L} · {H} + 2 · {W} · {H} = 2 · ({L} + {W}) · {H}.", "Alan = {x} m²."],
        ["Two opposite walls are {L} m × {H} m, the other two {W} m × {H} m.", "Walls = 2 · {L} · {H} + 2 · {W} · {H} = 2 · ({L} + {W}) · {H}.", "Area = {x} m²."],
        ["Zwei gegenüberliegende Wände sind {L} m × {H} m, die anderen beiden {W} m × {H} m.", "Wände = 2 · {L} · {H} + 2 · {W} · {H} = 2 · ({L} + {W}) · {H}.", "Fläche = {x} m²."]), { unit: "m²" }),
    // Kurgular: dört duvar, duvar + tavan, kapı ve pencere çıkarılarak, boya kutusu sayısı, duvar + tavan maliyeti
    scenarios: [
      {},
      K({ ...ODA, x: "2 * (L + W) * H + L * W", d1: "2 * (L + W) * H", d2: "2 * (L + W) * H + 2 * L * W", d3: "L * W * H", d4: "(L + W) * H + L * W" }, ["L > W"],
        T("Bir boyacı, şekildeki {L} m × {W} m tabanlı ve {H} m yüksekliğindeki odada yalnız duvarları değil tavanı da boyayacaktır; kapı ve pencere yok sayılıyor. Boyacı toplam kaç m² boyar?",
          "A painter will paint not only the walls but also the ceiling of the room, which has a {L} m × {W} m floor and is {H} m high; ignore doors and windows. How many m² does the painter paint in all?",
          "Ein Maler streicht im Raum mit {L} m × {W} m Grundfläche und {H} m Höhe nicht nur die Wände, sondern auch die Decke; Türen und Fenster bleiben unbeachtet. Wie viele m² streicht er insgesamt?"),
        S(["Duvarlar: 2 · ({L} + {W}) · {H} = {=2*(L+W)*H} m².", "Tavan, taban kadardır: {L} · {W} = {=L*W} m².", "Toplam = {=2*(L+W)*H} + {=L*W} = {x} m²."],
          ["Walls: 2 · ({L} + {W}) · {H} = {=2*(L+W)*H} m².", "The ceiling equals the floor: {L} · {W} = {=L*W} m².", "Total = {=2*(L+W)*H} + {=L*W} = {x} m²."],
          ["Wände: 2 · ({L} + {W}) · {H} = {=2*(L+W)*H} m².", "Die Decke ist so groß wie der Boden: {L} · {W} = {=L*W} m².", "Gesamt = {=2*(L+W)*H} + {=L*W} = {x} m²."]), { unit: "m²" }),
      K({ ...ODA, p: { min: 1, max: 2 }, q: { min: 1, max: 1 }, x: "2 * (L + W) * H - 2 - p * q", d1: "2 * (L + W) * H", d2: "2 * (L + W) * H - 2", d3: "2 * (L + W) * H - p * q", d4: "2 * (L + W) * H - 2 * p * q - 2" }, ["L > W", "H >= 3"],
        T("Şekildeki odanın tabanı {L} m × {W} m, yüksekliği {H} m'dir. Duvarlarda 1 m × 2 m'lik bir kapı ve {p} m × {q} m'lik bir pencere vardır. Dört duvarda boyanacak alan kaç m²'dir?",
          "The room has a floor of {L} m × {W} m and a height of {H} m. The walls have a door of 1 m × 2 m and a window of {p} m × {q} m. How many m² of wall will be painted?",
          "Der Raum hat eine Grundfläche von {L} m × {W} m und ist {H} m hoch. In den Wänden sind eine Tür von 1 m × 2 m und ein Fenster von {p} m × {q} m. Wie viele m² Wand werden gestrichen?"),
        S(["Duvarlar: 2 · ({L} + {W}) · {H} = {=2*(L+W)*H} m².", "Boyanmayacak yerler: kapı 2 m², pencere {=p*q} m².", "Boyanacak alan = {=2*(L+W)*H} − 2 − {=p*q} = {x} m²."],
          ["Walls: 2 · ({L} + {W}) · {H} = {=2*(L+W)*H} m².", "Not painted: door 2 m², window {=p*q} m².", "Area to paint = {=2*(L+W)*H} − 2 − {=p*q} = {x} m²."],
          ["Wände: 2 · ({L} + {W}) · {H} = {=2*(L+W)*H} m².", "Nicht gestrichen: Tür 2 m², Fenster {=p*q} m².", "Zu streichen = {=2*(L+W)*H} − 2 − {=p*q} = {x} m²."]), { unit: "m²" }),
      K({ ...ODA, j: { min: 1, max: 3 }, c: "pick(j, 8, 10, 12)", A: "2 * (L + W) * H", x: "floor(A / c) + 1", d1: "floor(A / c)", d2: "floor(A / c) + 2", d3: "floor(A / (2 * c)) + 1", d4: "A" }, ["L > W", "A % c != 0"],
        T("Şekildeki odanın tabanı {L} m × {W} m, yüksekliği {H} m'dir. Dört duvar boyanacak; bir kutu boya {c} m² boyuyor. En az kaç kutu boya alınmalıdır?",
          "The room has a floor of {L} m × {W} m and a height of {H} m. The four walls will be painted; one tin covers {c} m². What is the least number of tins needed?",
          "Der Raum hat eine Grundfläche von {L} m × {W} m und ist {H} m hoch. Die vier Wände werden gestrichen; ein Eimer reicht für {c} m². Wie viele Eimer braucht man mindestens?"),
        S(["Duvarlar: 2 · ({L} + {W}) · {H} = {A} m².", "{A} ÷ {c} = {=floor(A/c)} kutu ve biraz daha; kalan alan için bir kutu daha gerekir.", "En az {x} kutu."],
          ["Walls: 2 · ({L} + {W}) · {H} = {A} m².", "{A} ÷ {c} = {=floor(A/c)} tins and a bit more; the rest needs one more tin.", "At least {x} tins."],
          ["Wände: 2 · ({L} + {W}) · {H} = {A} m².", "{A} ÷ {c} = {=floor(A/c)} Eimer und etwas mehr; für den Rest braucht man noch einen.", "Mindestens {x} Eimer."])),
      K({ ...ODA, j: { min: 1, max: 4 }, t: "pick(j, 20, 25, 30, 40)", x: "(2 * (L + W) * H + L * W) * t", d1: "2 * (L + W) * H * t", d2: "(2 * (L + W) * H + 2 * L * W) * t", d3: "L * W * H * t", d4: "(2 * (L + W) * H + L * W) * t / 2" }, ["L > W"],
        T("Şekildeki odanın tabanı {L} m × {W} m, yüksekliği {H} m'dir. Dört duvar ile tavanın boyanması metrekare başına {t} TL'dir. Boya işi kaç TL tutar?",
          "The room has a floor of {L} m × {W} m and a height of {H} m. Painting the four walls and the ceiling costs {t} TL per m². What is the total cost in TL?",
          "Der Raum hat eine Grundfläche von {L} m × {W} m und ist {H} m hoch. Das Streichen von vier Wänden und Decke kostet {t} TL pro m². Wie viel kostet es insgesamt in TL?"),
        S(["Duvarlar: {=2*(L+W)*H} m²; tavan: {=L*W} m².", "Toplam alan: {=2*(L+W)*H+L*W} m².", "Maliyet = {=2*(L+W)*H+L*W} · {t} = {x} TL."],
          ["Walls: {=2*(L+W)*H} m²; ceiling: {=L*W} m².", "Total area: {=2*(L+W)*H+L*W} m².", "Cost = {=2*(L+W)*H+L*W} · {t} = {x} TL."],
          ["Wände: {=2*(L+W)*H} m²; Decke: {=L*W} m².", "Gesamtfläche: {=2*(L+W)*H+L*W} m².", "Kosten = {=2*(L+W)*H+L*W} · {t} = {x} TL."]), { unit: "TL" }),
    ],
  });

  // ---------- 3) Hediye kutusu ----------
  const KT = { a: { min: 10, max: 30 }, b: { min: 6, max: 20 }, c: { min: 4, max: 15 } };
  add({
    id: "mat-10-kutu-kurdele", topic: "mat-kati", level: 2,
    ...K({ ...KT, k: { min: 15, max: 30 }, x: "2 * a + 2 * b + 4 * c + k", d1: "2 * a + 2 * b + 2 * c + k", d2: "2 * a + 2 * b + 4 * c", d3: "4 * a + 4 * b + 4 * c + k", d4: "a + b + 2 * c + k" }, ["a > b"],
      T("Şekildeki {a} cm × {b} cm × {c} cm boyutlarındaki kutu, iki yönde de üstten ve alttan geçen bir kurdeleyle bağlanıyor; fiyonk için ayrıca {k} cm kurdele kullanılıyor. Toplam kaç cm kurdele gerekir?",
        "The {a} cm × {b} cm × {c} cm box is tied with a ribbon going round it in both directions (over the top and under the bottom); another {k} cm is used for the bow. How many cm of ribbon are needed in all?",
        "Die Schachtel {a} cm × {b} cm × {c} cm wird mit einem Band in beide Richtungen umwickelt (über Deckel und Boden); für die Schleife braucht man noch {k} cm. Wie viele cm Band braucht man insgesamt?"),
      S(["Birinci tur: 2 · {a} + 2 · {c} = {=2*a+2*c} cm; ikinci tur: 2 · {b} + 2 · {c} = {=2*b+2*c} cm.", "Turlar: {=2*a+2*b+4*c} cm.", "Toplam = {=2*a+2*b+4*c} + {k} = {x} cm."],
        ["First loop: 2 · {a} + 2 · {c} = {=2*a+2*c} cm; second loop: 2 · {b} + 2 · {c} = {=2*b+2*c} cm.", "Loops: {=2*a+2*b+4*c} cm.", "Total = {=2*a+2*b+4*c} + {k} = {x} cm."],
        ["Erste Runde: 2 · {a} + 2 · {c} = {=2*a+2*c} cm; zweite Runde: 2 · {b} + 2 · {c} = {=2*b+2*c} cm.", "Runden: {=2*a+2*b+4*c} cm.", "Gesamt = {=2*a+2*b+4*c} + {k} = {x} cm."]), { unit: "cm" }),
    // Kurgular: kurdele, ambalaj kâğıdı, hacim, küp kutunun ayrıtı, kenarlara tel
    scenarios: [
      {},
      K({ ...KT, x: "2 * (a * b + b * c + a * c)", d1: "a * b + b * c + a * c", d2: "a * b * c", d3: "2 * a * b + b * c + a * c", d4: "4 * (a + b + c)" }, ["a > b"],
        T("Şekildeki {a} cm × {b} cm × {c} cm boyutlarındaki kutunun bütün yüzleri ambalaj kâğıdıyla kaplanacaktır (üst üste binme yok sayılıyor). Kaç cm² kâğıt gerekir?",
          "All faces of the {a} cm × {b} cm × {c} cm box will be covered with wrapping paper (ignore overlaps). How many cm² of paper are needed?",
          "Alle Flächen der Schachtel {a} cm × {b} cm × {c} cm werden mit Geschenkpapier beklebt (ohne Überlappung). Wie viele cm² Papier braucht man?"),
        S(["Karşılıklı yüzler eştir: {a} · {b} = {=a*b}, {b} · {c} = {=b*c}, {a} · {c} = {=a*c} (her birinden iki tane).", "Yüzey alanı = 2 · ({=a*b} + {=b*c} + {=a*c}).", "Alan = {x} cm²."],
          ["Opposite faces are equal: {a} · {b} = {=a*b}, {b} · {c} = {=b*c}, {a} · {c} = {=a*c} (two of each).", "Surface area = 2 · ({=a*b} + {=b*c} + {=a*c}).", "Area = {x} cm²."],
          ["Gegenüberliegende Flächen sind gleich: {a} · {b} = {=a*b}, {b} · {c} = {=b*c}, {a} · {c} = {=a*c} (je zweimal).", "Oberfläche = 2 · ({=a*b} + {=b*c} + {=a*c}).", "Fläche = {x} cm²."]), { unit: "cm²" }),
      K({ ...KT, x: "a * b * c", d1: "2 * (a * b + b * c + a * c)", d2: "a * b + c", d3: "a * b * c / 2", d4: "(a + b) * c" }, ["a > b"],
        T("Şekildeki kutunun boyutları {a} cm × {b} cm × {c} cm'dir. Kutunun hacmi kaç cm³'tür?",
          "The box measures {a} cm × {b} cm × {c} cm. What is its volume in cm³?",
          "Die Schachtel misst {a} cm × {b} cm × {c} cm. Wie groß ist ihr Volumen in cm³?"),
        S(["Dikdörtgenler prizmasının hacmi = en · boy · yükseklik.", "{a} · {b} · {c}.", "Hacim = {x} cm³."],
          ["Volume of a cuboid = length · width · height.", "{a} · {b} · {c}.", "Volume = {x} cm³."],
          ["Volumen eines Quaders = Länge · Breite · Höhe.", "{a} · {b} · {c}.", "Volumen = {x} cm³."]), { unit: "cm³" }),
      K({ x: { min: 6, max: 25 }, e: "x", k: { min: 15, max: 30 }, R: "8 * x + k", d1: "(R - k) / 6", d2: "(R - k) / 4", d3: "x + 2", d4: "R / 8" }, [],
        T("Küp biçimli şekildeki hediye kutusu iki yönde de kurdeleyle bağlanıyor ve fiyonk için {k} cm ayrılıyor. Toplam {R} cm kurdele kullanıldığına göre kutunun bir ayrıtı kaç cm'dir?",
          "The cube-shaped gift box is tied with ribbon in both directions and {k} cm is kept for the bow. {R} cm of ribbon is used in all. How long is an edge of the box, in cm?",
          "Die würfelförmige Geschenkschachtel wird in beide Richtungen mit Band umwickelt, {k} cm sind für die Schleife. Insgesamt werden {R} cm Band benutzt. Wie lang ist eine Kante der Schachtel in cm?"),
        S(["Küpte her tur 4 ayrıt boyundadır; iki tur 8 ayrıt eder: 8e + {k} = {R}.", "8e = {=R-k}.", "e = {x} cm."],
          ["On a cube each loop is 4 edges long; two loops make 8 edges: 8e + {k} = {R}.", "8e = {=R-k}.", "e = {x} cm."],
          ["Beim Würfel ist jede Runde 4 Kanten lang; zwei Runden sind 8 Kanten: 8e + {k} = {R}.", "8e = {=R-k}.", "e = {x} cm."]), { unit: "cm" }),
      K({ ...KT, x: "4 * (a + b + c)", d1: "2 * (a + b + c)", d2: "a + b + c", d3: "8 * (a + b + c)", d4: "4 * (a + b) + 2 * c" }, ["a > b"],
        T("Şekildeki {a} cm × {b} cm × {c} cm boyutlarındaki kutunun bütün ayrıtları boyunca süs teli geçirilecektir. Kaç cm tel gerekir?",
          "A decorative wire runs along every edge of the {a} cm × {b} cm × {c} cm box. How many cm of wire are needed?",
          "Entlang aller Kanten der Schachtel {a} cm × {b} cm × {c} cm wird ein Zierdraht gelegt. Wie viele cm Draht braucht man?"),
        S(["Prizmanın 12 ayrıtı vardır: dördü {a} cm, dördü {b} cm, dördü {c} cm.", "Toplam = 4 · {a} + 4 · {b} + 4 · {c} = 4 · {=a+b+c}.", "Tel = {x} cm."],
          ["The cuboid has 12 edges: four of {a} cm, four of {b} cm and four of {c} cm.", "Total = 4 · {a} + 4 · {b} + 4 · {c} = 4 · {=a+b+c}.", "Wire = {x} cm."],
          ["Der Quader hat 12 Kanten: je vier mit {a} cm, {b} cm und {c} cm.", "Gesamt = 4 · {a} + 4 · {b} + 4 · {c} = 4 · {=a+b+c}.", "Draht = {x} cm."]), { unit: "cm" }),
    ],
  });
})();
