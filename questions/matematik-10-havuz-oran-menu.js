// MATEMATİK · 10. sınıf (Maarif MAT.10 Geometrik Cisimler, MAT.10 Üçgenler, MAT.10 Sayma): kesiti yamuk olan havuzun
// hacmi; üçgende tabanı bölen noktalarla alan oranları; menüden yemek seçme sayıları (şekilli) (#277). Kalıplar TYT'de
// çıkar; Maarif eşlemesi _mufredat-matematik.js'te. Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır.
// Tüm metinler bu proje için özgün olarak yazılmıştır. Cevaplar kodla hesaplanır;
// tools/solvers-matematik-10-havuz-oran-menu.js havuzu ince dilimlere bölüp toplayarak, üçgen alanlarını köşe
// koordinatlarından (ayakkabı bağı formülü) hesaplayarak, menüleri tek tek sayarak bağımsız olarak hesaplar.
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
  // havuz kesiti: sığ derinlik h1 (sol), derin h2 (sağ), uzunluk Lu; et: {L, h1, h2, w, egik}
  const havuz = (f, Lu, h1, h2, et, o = {}) => {
    const W = 320, H = 200, x0 = 40, y0 = 50, sx = 230 / Lu, sy = Math.min(110 / h2, 30), s = f.svg(W, H), P = [[x0, y0], [x0 + Lu * sx, y0], [x0 + Lu * sx, y0 + h2 * sy], [x0, y0 + h1 * sy]];
    s.add(f.poly(P, "liq"), f.polyline([P[0], P[3], P[2], P[1]], "ln thick"), f.line(x0 - 20, y0, x0, y0, "ln"), f.line(x0 + Lu * sx, y0, x0 + Lu * sx + 20, y0, "ln"));
    if (et.L) s.add(f.text(x0 + (Lu * sx) / 2, y0 - 12, et.L, { size: 12 }));
    if (et.h1) s.add(f.text(x0 - 6, y0 + (h1 * sy) / 2, et.h1, { size: 12, a: "end" }));
    if (et.h2) s.add(f.text(x0 + Lu * sx + 6, y0 + (h2 * sy) / 2, et.h2, { size: 12, a: "start" }));
    if (et.egik) s.add(f.text(x0 + (Lu * sx) / 2, y0 + ((h1 + h2) / 2) * sy + 16, et.egik, { size: 12, halo: true }));
    if (et.w) s.add(f.text(W / 2, H - 10, et.w, { size: 11, cls: "mut" }));
    if (o.pompa) s.add(f.rect(x0 + Lu * sx - 30, 12, 26, 18, "obj", 3), f.rect(x0 + Lu * sx - 30, 12, 26, 18, "ln", 3), f.arrow(x0 + Lu * sx - 17, 30, x0 + Lu * sx - 17, y0 + 14, "acc", 6), f.text(x0 + Lu * sx - 36, 21, o.pompa, { size: 11, a: "end" }));
    return s;
  };
  // üçgen: A tepe, B sol alt, C sağ alt; D BC üzerinde (oran t), E başka bir nokta; tara: [[nokta adları]] çokgenleri
  const ucgen = (f, o) => {
    const A = [150, 24], B = [30, 190], C = [290, 190], ara = (P, Q, t) => [P[0] + (Q[0] - P[0]) * t, P[1] + (Q[1] - P[1]) * t], N = { A, B, C };
    if (o.d !== undefined) N.D = ara(B, C, o.d);
    if (o.e !== undefined) N.E = o.eAD ? ara(A, N.D, o.e) : o.eAB ? ara(A, B, o.e) : ara(A, C, o.e);
    if (o.f !== undefined) N.F = ara(A, C, o.f);
    const s = f.svg(320, 230);
    (o.tara || []).forEach((ad, i) => s.add(f.poly(ad.split("").map((k) => N[k]), i ? "liq2" : "liq")));
    s.add(f.poly([A, B, C], "ln"));
    (o.cizgi || []).forEach((ad) => s.add(f.line(...N[ad[0]], ...N[ad[1]], "ln")));
    Object.entries(N).forEach(([k, P]) => { const dy = k === "A" ? -10 : P[1] >= 189 ? 16 : 0, dx = k === "B" ? -10 : k === "C" ? 10 : P[1] < 189 && k !== "A" ? (P[0] > 150 ? 12 : -12) : 0; s.add(f.dot(...P, 3), f.text(P[0] + dx, P[1] + dy, k, { size: 12, cls: "b" })); });
    (o.et || []).forEach(([P, Q, yazi, alt]) => { const M = ara(N[P], N[Q], 0.5); s.add(f.text(M[0] + (alt ? 0 : M[0] < 150 ? -16 : 16), M[1] + (alt ? 16 : 0), yazi, { size: 12, halo: true })); });
    if (o.yazi) o.yazi.forEach(([x, y, t]) => s.add(f.text(x, y, t, { size: 12, halo: true })));
    return s;
  };
  // menü kartı: sütunlar [[başlık, adet, isteğe bağlı mı]]
  const menu = (f, sut, o = {}) => {
    const W = 320, n = sut.length, cw = 280 / n, s = f.svg(W, o.alt ? 226 : 206), km = Math.max(...sut.map((c) => c[1])), dy = Math.min(22, 116 / km);
    s.add(f.rect(14, 10, 292, 190, "obj", 8), f.rect(14, 10, 292, 190, "ln", 8), f.text(160, 28, L(f, "MENÜ", "MENU", "SPEISEKARTE"), { size: 13, cls: "b" }));
    sut.forEach(([bas, k, ist], i) => {
      const x = 20 + i * cw + cw / 2;
      s.add(f.text(x, 52, bas, { size: 12, cls: "b" }));
      for (let j = 0; j < k; j++) s.add(f.rect(x - 34, 64 + j * dy, 68, dy - 3, ["liq", "liq2", "liq3"][i % 3], 4), f.text(x, 64 + j * dy + (dy - 3) / 2, String(j + 1), { size: dy < 18 ? 10 : 11 }));
      if (k === 0) s.add(f.text(x, 110, "?", { size: 20, cls: "b" }));
      if (ist) s.add(f.text(x, 192, L(f, "(isteğe bağlı)", "(optional)", "(optional)"), { size: 10, cls: "mut" }));
    });
    if (o.alt) s.add(f.text(160, 216, o.alt, { size: 11, cls: "mut" }));
    return s;
  };
  const CORBA = (f) => L(f, "Çorba", "Soup", "Suppe"), ANA = (f) => L(f, "Ana yemek", "Main", "Hauptgang"), TATLI = (f) => L(f, "Tatlı", "Dessert", "Nachtisch");

  const SEKIL = {
    "mat-10-yamuk-havuz": [
      (v, f) => havuz(f, v.L, v.h1, v.h2, { L: v.L + " m", h1: v.h1 + " m", h2: v.h2 + " m", w: L(f, "genişlik " + v.w + " m", "width " + v.w + " m", "Breite " + v.w + " m") }),
      (v, f) => havuz(f, v.L, v.h1, v.h2, { L: v.L + " m", h1: v.h1 + " m", h2: v.h2 + " m", egik: L(f, "yan duvar = ?", "side wall = ?", "Seitenwand = ?") }),
      (v, f) => havuz(f, v.L, v.h1, v.h2, { L: v.L + " m", h1: v.h1 + " m", h2: v.h2 + " m", w: L(f, "genişlik " + v.w + " m", "width " + v.w + " m", "Breite " + v.w + " m") }, { pompa: v.q + " m³/h" }),
      (v, f) => havuz(f, v.L, v.h1, v.h1 + 2, { L: v.L + " m", h1: v.h1 + " m", h2: "?", w: L(f, "genişlik " + v.w + " m", "width " + v.w + " m", "Breite " + v.w + " m") }),
      (v, f) => havuz(f, v.L, v.h1, v.h2, { L: v.L + " m", h1: v.h1 + " m", h2: v.h2 + " m", egik: "?" }),
    ],
    "mat-10-ucgen-alan-oran": [
      (v, f) => ucgen(f, { d: v.p / (v.p + v.q), tara: ["ABD"], cizgi: ["AD"], et: [["B", "D", v.p, true], ["D", "C", v.q, true]], yazi: [[70 + 30 * (v.p / (v.p + v.q)), 150, v.S + " cm²"]] }),
      (v, f) => ucgen(f, { d: v.p / (v.p + v.q), tara: ["ADC"], cizgi: ["AD"], et: [["B", "D", v.p + "k", true], ["D", "C", v.q + "k", true]] }),
      (v, f) => ucgen(f, { d: 0.5, e: 0.5, eAD: true, tara: ["BDE"], cizgi: ["AD", "BE"] }),
      (v, f) => ucgen(f, { d: v.p / (v.p + v.q), e: v.r / (v.r + v.s), tara: ["DCE"], cizgi: ["DE"], et: [["B", "D", v.p + "k", true], ["D", "C", v.q + "k", true], ["A", "E", v.r + "m"], ["E", "C", v.s + "m"]] }),
      (v, f) => ucgen(f, { e: v.p / (v.p + v.q), eAB: true, f: v.p / (v.p + v.q), tara: ["AEF"], cizgi: ["EF"], et: [["A", "E", v.p + "k"], ["E", "B", v.q + "k"]] }),
    ],
    "mat-10-menu-secim": [
      (v, f) => menu(f, [[CORBA(f), v.c], [ANA(f), v.a], [TATLI(f), v.t]]),
      (v, f) => menu(f, [[CORBA(f), v.c], [ANA(f), v.a], [TATLI(f), v.t]], { alt: L(f, "çorba ya da tatlıdan yalnız biri", "soup or dessert, not both", "Suppe oder Nachtisch, nicht beides") }),
      (v, f) => menu(f, [[ANA(f), v.a], [TATLI(f), v.t]], { alt: L(f, "iki farklı ana yemek + bir tatlı", "two different mains + one dessert", "zwei verschiedene Hauptgänge + ein Nachtisch") }),
      (v, f) => menu(f, [[CORBA(f), v.c, true], [ANA(f), v.a], [TATLI(f), v.t, true]]),
      (v, f) => menu(f, [[CORBA(f), v.c], [ANA(f), 0], [TATLI(f), v.t]], { alt: L(f, "ana yemek sayısı = ?", "number of mains = ?", "Anzahl der Hauptgänge = ?") }),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 10, ...t }));
  const HV = { h1: { min: 1, max: 2 }, h2: { min: 2, max: 4 }, L: { min: 10, max: 25 }, w: { min: 4, max: 10 } };

  // ---------- 1) Yamuk kesitli havuz ----------
  add({
    id: "mat-10-yamuk-havuz", topic: "mat-kati", level: 2,
    ...K({ ...HV, x: "(h1 + h2) * L * w / 2", d1: "h2 * L * w", d2: "(h1 + h2) * L * w", d3: "h1 * L * w", d4: "(h1 + h2) * (L + w)" }, ["h2 > h1"],
      T("Şekilde yandan görünüşü verilen havuzun sığ ucu {h1} m, derin ucu {h2} m derinliğindedir; havuzun uzunluğu {L} m, genişliği {w} m'dir. Havuz tamamen dolunca içinde kaç m³ su olur?",
        "The side view of a pool is shown: the shallow end is {h1} m deep, the deep end {h2} m; the pool is {L} m long and {w} m wide. How many m³ of water does the full pool hold?",
        "Die Seitenansicht eines Beckens ist abgebildet: flaches Ende {h1} m tief, tiefes Ende {h2} m; das Becken ist {L} m lang und {w} m breit. Wie viele m³ Wasser fasst das volle Becken?"),
      S(["Yan yüz bir yamuktur: alan = ({h1} + {h2}) / 2 · {L} = {=(h1+h2)*L/2} m².", "Havuz, bu yamuk tabanlı ve {w} m yüksekliğinde bir prizmadır.", "Hacim = {=(h1+h2)*L/2} · {w} = {x} m³."],
        ["The side face is a trapezium: area = ({h1} + {h2}) / 2 · {L} = {=(h1+h2)*L/2} m².", "The pool is a prism with this trapezium as base and length {w} m.", "Volume = {=(h1+h2)*L/2} · {w} = {x} m³."],
        ["Die Seitenfläche ist ein Trapez: Fläche = ({h1} + {h2}) / 2 · {L} = {=(h1+h2)*L/2} m².", "Das Becken ist ein Prisma mit diesem Trapez als Grundfläche und {w} m Länge.", "Volumen = {=(h1+h2)*L/2} · {w} = {x} m³."]), { unit: "m³" }),
    // Kurgular: hacim, yan duvar alanı, pompayla dolma süresi, hacimden derin uç, eğimli taban uzunluğu
    scenarios: [
      {},
      K({ ...HV, x: "(h1 + h2) * L / 2", d1: "(h1 + h2) * L", d2: "h2 * L", d3: "h1 * L + h2", d4: "(h1 + h2) * L / 2 + L" }, ["h2 > h1"],
        T("Şekilde yandan görünüşü verilen havuzun sığ ucu {h1} m, derin ucu {h2} m derinliğinde ve uzunluğu {L} m'dir. Havuzun yamuk biçimli yan duvarının alanı kaç m²'dir?",
          "The side view of a pool is shown: shallow end {h1} m, deep end {h2} m, length {L} m. What is the area of the trapezium-shaped side wall in m²?",
          "Die Seitenansicht eines Beckens ist abgebildet: flaches Ende {h1} m, tiefes Ende {h2} m, Länge {L} m. Wie groß ist die trapezförmige Seitenwand in m²?"),
        S(["Yan duvar, paralel kenarları {h1} m ve {h2} m, yüksekliği {L} m olan bir yamuktur.", "Alan = ({h1} + {h2}) / 2 · {L}.", "Alan = {x} m²."],
          ["The side wall is a trapezium with parallel sides {h1} m and {h2} m and height {L} m.", "Area = ({h1} + {h2}) / 2 · {L}.", "Area = {x} m²."],
          ["Die Seitenwand ist ein Trapez mit den parallelen Seiten {h1} m und {h2} m und der Höhe {L} m.", "Fläche = ({h1} + {h2}) / 2 · {L}.", "Fläche = {x} m²."]), { unit: "m²" }),
      K({ ...HV, j: { min: 1, max: 6 }, q: "pick(j, 20, 25, 30, 40, 50, 60)", V: "(h1 + h2) * L * w / 2", x: "V / q", d1: "V / q + 1", d2: "2 * V / q", d3: "V / (2 * q)", d4: "V / q - 1" }, ["h2 > h1", "V % q == 0", "V / q >= 4"],
        T("Şekildeki havuzun sığ ucu {h1} m, derin ucu {h2} m derinliğinde; uzunluğu {L} m, genişliği {w} m'dir. Boş havuz saatte {q} m³ su basan bir pompayla dolduruluyor. Havuz kaç saatte dolar?",
          "The pool is {h1} m deep at the shallow end and {h2} m at the deep end; it is {L} m long and {w} m wide. The empty pool is filled by a pump delivering {q} m³ per hour. How many hours does it take?",
          "Das Becken ist am flachen Ende {h1} m, am tiefen Ende {h2} m tief, {L} m lang und {w} m breit. Eine Pumpe füllt das leere Becken mit {q} m³ pro Stunde. Wie viele Stunden dauert es?"),
        S(["Hacim = ({h1} + {h2}) / 2 · {L} · {w} = {V} m³.", "Pompa her saat {q} m³ basar.", "Süre = {V} ÷ {q} = {x} saat."],
          ["Volume = ({h1} + {h2}) / 2 · {L} · {w} = {V} m³.", "The pump delivers {q} m³ each hour.", "Time = {V} ÷ {q} = {x} hours."],
          ["Volumen = ({h1} + {h2}) / 2 · {L} · {w} = {V} m³.", "Die Pumpe liefert {q} m³ pro Stunde.", "Zeit = {V} ÷ {q} = {x} Stunden."]), { unit: { tr: "saat", en: "h", de: "h" } }),
      K({ ...HV, h2: { min: 2, max: 6 }, V: "(h1 + h2) * L * w / 2", x: "h2", d1: "2 * V / (L * w)", d2: "V / (L * w)", d3: "h2 + 1", d4: "2 * h2" }, ["h2 > h1", "(2 * V) % (L * w) == 0"],
        T("Şekildeki havuzun sığ ucu {h1} m derinliğinde, uzunluğu {L} m, genişliği {w} m'dir. Havuz tamamen dolunca {V} m³ su aldığına göre derin ucu kaç metredir?",
          "The pool is {h1} m deep at the shallow end, {L} m long and {w} m wide. The full pool holds {V} m³. How deep is the deep end in metres?",
          "Das Becken ist am flachen Ende {h1} m tief, {L} m lang und {w} m breit. Voll fasst es {V} m³. Wie tief ist das tiefe Ende in Metern?"),
        S(["({h1} + h) / 2 · {L} · {w} = {V}.", "{h1} + h = 2 · {V} ÷ ({L} · {w}) = {=2*V/(L*w)}.", "h = {=2*V/(L*w)} − {h1} = {x} m."],
          ["({h1} + h) / 2 · {L} · {w} = {V}.", "{h1} + h = 2 · {V} ÷ ({L} · {w}) = {=2*V/(L*w)}.", "h = {=2*V/(L*w)} − {h1} = {x} m."],
          ["({h1} + h) / 2 · {L} · {w} = {V}.", "{h1} + h = 2 · {V} ÷ ({L} · {w}) = {=2*V/(L*w)}.", "h = {=2*V/(L*w)} − {h1} = {x} m."]), { unit: "m" }),
      K({ i: { min: 1, max: 4 }, h1: { min: 1, max: 2 }, L: "pick(i, 12, 15, 24, 8)", D: "pick(i, 5, 8, 7, 6)", h2: "h1 + D", x: "pick(i, 13, 17, 25, 10)", d1: "L + D", d2: "L", d3: "x + 1", d4: "L + h1" }, [],
        T("Şekildeki dalış havuzunun sığ ucu {h1} m, derin ucu {h2} m derinliğinde ve uzunluğu {L} m'dir. Havuzun eğimli tabanının uzunluğu kaç metredir?",
          "The diving pool is {h1} m deep at the shallow end, {h2} m at the deep end and {L} m long. How long is its sloping floor in metres?",
          "Das Sprungbecken ist am flachen Ende {h1} m, am tiefen Ende {h2} m tief und {L} m lang. Wie lang ist der schräge Boden in Metern?"),
        S(["Taban, dik kenarları {L} m ve {h2} − {h1} = {D} m olan dik üçgenin hipotenüsüdür.", "Taban² = {L}² + {D}² = {=L*L+D*D}.", "Taban = {x} m."],
          ["The floor is the hypotenuse of a right triangle with legs {L} m and {h2} − {h1} = {D} m.", "Floor² = {L}² + {D}² = {=L*L+D*D}.", "Floor = {x} m."],
          ["Der Boden ist die Hypotenuse eines rechtwinkligen Dreiecks mit den Katheten {L} m und {h2} − {h1} = {D} m.", "Boden² = {L}² + {D}² = {=L*L+D*D}.", "Boden = {x} m."]), { unit: "m" }),
    ],
  });

  // ---------- 2) Üçgende alan oranı ----------
  add({
    id: "mat-10-ucgen-alan-oran", topic: "mat-geometri", level: 2,
    ...K({ p: { min: 1, max: 5 }, q: { min: 1, max: 5 }, k: { min: 2, max: 9 }, S: "p * k", x: "q * k", d1: "(p + q) * k", d2: "p * k / q", d3: "q * k + p", d4: "(q + 1) * k" }, ["p != q"],
      T("Şekildeki ABC üçgeninde D noktası BC kenarı üzerindedir; |BD| = {p} cm, |DC| = {q} cm ve ABD üçgeninin alanı {S} cm²'dir. ADC üçgeninin alanı kaç cm²'dir?",
        "In triangle ABC the point D lies on BC; |BD| = {p} cm, |DC| = {q} cm and the area of ABD is {S} cm². What is the area of ADC in cm²?",
        "Im Dreieck ABC liegt D auf BC; |BD| = {p} cm, |DC| = {q} cm und die Fläche von ABD ist {S} cm². Wie groß ist die Fläche von ADC in cm²?"),
      S(["ABD ve ADC üçgenlerinin A'dan BC'ye inen yüksekliği ortaktır.", "Yüksekliği aynı olan üçgenlerin alanları tabanlarıyla orantılıdır: A(ADC) / {S} = {q} / {p}.", "A(ADC) = {S} · {q} / {p} = {x} cm²."],
        ["Triangles ABD and ADC share the height from A to BC.", "With equal heights the areas are in the ratio of the bases: A(ADC) / {S} = {q} / {p}.", "A(ADC) = {S} · {q} / {p} = {x} cm²."],
        ["Die Dreiecke ABD und ADC haben dieselbe Höhe von A auf BC.", "Bei gleicher Höhe verhalten sich die Flächen wie die Grundseiten: A(ADC) / {S} = {q} / {p}.", "A(ADC) = {S} · {q} / {p} = {x} cm²."]), { unit: "cm²" }),
    // Kurgular: komşu üçgenin alanı, toplam alandan parça, kenarortayın orta noktası, iki kenarı bölen noktalar, paralel kesit
    scenarios: [
      {},
      K({ p: { min: 1, max: 5 }, q: { min: 1, max: 5 }, k: { min: 2, max: 8 }, Tp: "(p + q) * k", x: "q * k", d1: "p * k", d2: "(p + q) * k / 2", d3: "q * k + p", d4: "(p + q) * k - 1" }, ["p != q", "gcd(p, q) == 1"],
        T("Şekildeki ABC üçgeninin alanı {Tp} cm²'dir. D noktası BC üzerindedir ve |BD| ile |DC| uzunluklarının oranı {p} : {q} olarak verilmiştir. Taralı ADC üçgeninin alanı kaç cm²'dir?",
          "The area of triangle ABC is {Tp} cm². D lies on BC with |BD| : |DC| = {p} : {q}. What is the area of the shaded triangle ADC in cm²?",
          "Das Dreieck ABC hat die Fläche {Tp} cm². D liegt auf BC mit |BD| : |DC| = {p} : {q}. Wie groß ist die Fläche des markierten Dreiecks ADC in cm²?"),
        S(["ABD ve ADC'nin yüksekliği ortak; alanları {p} : {q} oranında paylaşılır.", "Toplam {=p+q} pay {Tp} cm² ⇒ bir pay {k} cm².", "A(ADC) = {q} · {k} = {x} cm²."],
          ["ABD and ADC share a height, so the area is split in the ratio {p} : {q}.", "{=p+q} parts make {Tp} cm² ⇒ one part is {k} cm².", "A(ADC) = {q} · {k} = {x} cm²."],
          ["ABD und ADC haben dieselbe Höhe; die Fläche teilt sich im Verhältnis {p} : {q}.", "{=p+q} Teile sind {Tp} cm² ⇒ ein Teil ist {k} cm².", "A(ADC) = {q} · {k} = {x} cm²."]), { unit: "cm²" }),
      K({ k: { min: 3, max: 20 }, Tp: "4 * k", x: "k", d1: "2 * k", d2: "k / 2", d3: "3 * k", d4: "k + 4" }, [],
        T("Şekildeki ABC üçgeninde D, BC kenarının orta noktası; E de AD doğru parçasının orta noktasıdır. ABC üçgeninin alanı {Tp} cm² olduğuna göre taralı BDE üçgeninin alanı kaç cm²'dir?",
          "In triangle ABC, D is the midpoint of BC and E is the midpoint of AD. The area of ABC is {Tp} cm². What is the area of the shaded triangle BDE in cm²?",
          "Im Dreieck ABC ist D der Mittelpunkt von BC und E der Mittelpunkt von AD. Die Fläche von ABC ist {Tp} cm². Wie groß ist die Fläche des markierten Dreiecks BDE in cm²?"),
        S(["AD kenarortay olduğundan A(ABD) = {Tp} / 2 = {=2*k} cm².", "ABD üçgeninde BE de kenarortaydır: A(BDE) = A(ABD) / 2.", "A(BDE) = {=2*k} / 2 = {x} cm²."],
          ["AD is a median, so A(ABD) = {Tp} / 2 = {=2*k} cm².", "In triangle ABD, BE is a median too: A(BDE) = A(ABD) / 2.", "A(BDE) = {=2*k} / 2 = {x} cm²."],
          ["AD ist Seitenhalbierende, also A(ABD) = {Tp} / 2 = {=2*k} cm².", "Im Dreieck ABD ist BE ebenfalls Seitenhalbierende: A(BDE) = A(ABD) / 2.", "A(BDE) = {=2*k} / 2 = {x} cm²."]), { unit: "cm²" }),
      K({ p: { min: 1, max: 3 }, q: { min: 1, max: 3 }, r: { min: 1, max: 3 }, s: { min: 1, max: 3 }, k: { min: 1, max: 3 }, Tp: "(p + q) * (r + s) * k", x: "q * s * k", d1: "p * r * k", d2: "q * (r + s) * k", d3: "(p + q) * s * k", d4: "q * s * k + k" }, ["gcd(p, q) == 1", "gcd(r, s) == 1"],
        T("Şekildeki ABC üçgeninin alanı {Tp} cm²'dir. D noktası BC üzerinde, E noktası AC üzerindedir; |BD| : |DC| = {p} : {q} ve |AE| : |EC| = {r} : {s} oranları verilmiştir. Taralı DCE üçgeninin alanı kaç cm²'dir?",
          "The area of triangle ABC is {Tp} cm². D is on BC with |BD| : |DC| = {p} : {q}; E is on AC with |AE| : |EC| = {r} : {s}. What is the area of the shaded triangle DCE in cm²?",
          "Das Dreieck ABC hat die Fläche {Tp} cm². D liegt auf BC mit |BD| : |DC| = {p} : {q}; E liegt auf AC mit |AE| : |EC| = {r} : {s}. Wie groß ist die Fläche des markierten Dreiecks DCE in cm²?"),
        S(["A(ADC) = {Tp} · {q} / {=p+q} = {=Tp*q/(p+q)} cm² (yükseklik ortak).", "ADC üçgeninde E, AC'yi {r} : {s} böler: A(DCE) = A(ADC) · {s} / {=r+s}.", "A(DCE) = {=Tp*q/(p+q)} · {s} / {=r+s} = {x} cm²."],
          ["A(ADC) = {Tp} · {q} / {=p+q} = {=Tp*q/(p+q)} cm² (same height).", "In triangle ADC, E divides AC in the ratio {r} : {s}: A(DCE) = A(ADC) · {s} / {=r+s}.", "A(DCE) = {=Tp*q/(p+q)} · {s} / {=r+s} = {x} cm²."],
          ["A(ADC) = {Tp} · {q} / {=p+q} = {=Tp*q/(p+q)} cm² (gleiche Höhe).", "Im Dreieck ADC teilt E die Seite AC im Verhältnis {r} : {s}: A(DCE) = A(ADC) · {s} / {=r+s}.", "A(DCE) = {=Tp*q/(p+q)} · {s} / {=r+s} = {x} cm²."]), { unit: "cm²" }),
      K({ p: { min: 1, max: 4 }, q: { min: 1, max: 4 }, k: { min: 1, max: 4 }, Tp: "(p + q) * (p + q) * k", x: "p * p * k", d1: "p * (p + q) * k", d2: "p * q * k", d3: "(p + q) * k", d4: "p * p * k + k" }, ["p != q", "gcd(p, q) == 1"],
        T("Şekildeki ABC üçgeninde E noktası AB üzerinde, F noktası AC üzerindedir ve EF ∥ BC'dir. |AE| : |EB| = {p} : {q} ve A(ABC) = {Tp} cm² olduğuna göre taralı AEF üçgeninin alanı kaç cm²'dir?",
          "In triangle ABC, E is on AB and F is on AC with EF ∥ BC. |AE| : |EB| = {p} : {q} and A(ABC) = {Tp} cm². What is the area of the shaded triangle AEF in cm²?",
          "Im Dreieck ABC liegt E auf AB und F auf AC mit EF ∥ BC. |AE| : |EB| = {p} : {q} und A(ABC) = {Tp} cm². Wie groß ist die Fläche des markierten Dreiecks AEF in cm²?"),
        S(["EF ∥ BC olduğundan AEF ile ABC benzerdir; benzerlik oranı |AE| / |AB| = {p} / {=p+q}.", "Alanlar oranı, benzerlik oranının karesidir: ({p} / {=p+q})² = {=p*p} / {=(p+q)*(p+q)}.", "A(AEF) = {Tp} · {=p*p} / {=(p+q)*(p+q)} = {x} cm²."],
          ["Since EF ∥ BC, triangles AEF and ABC are similar with ratio |AE| / |AB| = {p} / {=p+q}.", "The ratio of areas is the square of that: ({p} / {=p+q})² = {=p*p} / {=(p+q)*(p+q)}.", "A(AEF) = {Tp} · {=p*p} / {=(p+q)*(p+q)} = {x} cm²."],
          ["Wegen EF ∥ BC sind AEF und ABC ähnlich mit dem Verhältnis |AE| / |AB| = {p} / {=p+q}.", "Die Flächen verhalten sich wie das Quadrat davon: ({p} / {=p+q})² = {=p*p} / {=(p+q)*(p+q)}.", "A(AEF) = {Tp} · {=p*p} / {=(p+q)*(p+q)} = {x} cm²."]), { unit: "cm²" }),
    ],
  });

  // ---------- 3) Menüden seçim ----------
  add({
    id: "mat-10-menu-secim", topic: "mat-olasilik", level: 1,
    ...K({ c: { min: 2, max: 5 }, a: { min: 3, max: 6 }, t: { min: 2, max: 5 }, x: "c * a * t", d1: "c + a + t", d2: "c * a + t", d3: "c * a * t - 1", d4: "(c + a + t) * 2" }, [],
      T("Şekildeki menüde {c} çeşit çorba, {a} çeşit ana yemek ve {t} çeşit tatlı vardır. Her gruptan birer yemek seçen biri kaç farklı menü oluşturabilir?",
        "The menu has {c} soups, {a} main courses and {t} desserts. Choosing one dish from each group, how many different meals are possible?",
        "Die Speisekarte hat {c} Suppen, {a} Hauptgänge und {t} Nachtische. Wie viele verschiedene Menüs gibt es, wenn man aus jeder Gruppe genau ein Gericht wählt?"),
      S(["Çorba {c}, ana yemek {a}, tatlı {t} biçimde seçilir.", "Seçimler birbirinden bağımsızdır: çarpma ilkesi.", "Menü sayısı = {c} · {a} · {t} = {x}."],
        ["Soup: {c} ways, main: {a} ways, dessert: {t} ways.", "The choices are independent: multiply.", "Meals = {c} · {a} · {t} = {x}."],
        ["Suppe: {c}, Hauptgang: {a}, Nachtisch: {t} Möglichkeiten.", "Die Wahlen sind unabhängig: Produktregel.", "Menüs = {c} · {a} · {t} = {x}."])),
    // Kurgular: her gruptan bir, çorba ya da tatlıdan yalnız biri, iki ana yemek + tatlı, isteğe bağlı gruplar, ana yemek sayısını bulma
    scenarios: [
      {},
      K({ c: { min: 2, max: 5 }, a: { min: 3, max: 6 }, t: { min: 2, max: 5 }, x: "a * (c + t)", d1: "c * a * t", d2: "a + c + t", d3: "a * c + t", d4: "a * (c + t) + a" }, [],
        T("Şekildeki menüde {c} çorba, {a} ana yemek ve {t} tatlı vardır. Bir ana yemek ile birlikte çorba ya da tatlıdan yalnız biri seçilecektir. Kaç farklı menü oluşturulabilir?",
          "The menu has {c} soups, {a} mains and {t} desserts. A main course is chosen together with either a soup or a dessert, but not both. How many different meals are possible?",
          "Die Karte hat {c} Suppen, {a} Hauptgänge und {t} Nachtische. Zum Hauptgang wählt man entweder eine Suppe oder einen Nachtisch, nicht beides. Wie viele verschiedene Menüs gibt es?"),
        S(["Yanına çorba ya da tatlı: {c} + {t} = {=c+t} seçenek (toplama ilkesi).", "Ana yemek {a} biçimde seçilir.", "Menü sayısı = {a} · {=c+t} = {x}."],
          ["Soup or dessert: {c} + {t} = {=c+t} choices (addition rule).", "The main course: {a} choices.", "Meals = {a} · {=c+t} = {x}."],
          ["Suppe oder Nachtisch: {c} + {t} = {=c+t} Möglichkeiten (Summenregel).", "Hauptgang: {a} Möglichkeiten.", "Menüs = {a} · {=c+t} = {x}."])),
      K({ a: { min: 3, max: 7 }, t: { min: 2, max: 5 }, x: "a * (a - 1) / 2 * t", d1: "a * (a - 1) * t", d2: "a * a * t", d3: "a * (a - 1) / 2 + t", d4: "a * t" }, [],
        T("Şekildeki menüde {a} ana yemek ve {t} tatlı vardır. Bir grup, iki farklı ana yemek ve bir tatlı sipariş edecektir (ana yemeklerin sırası önemsiz). Kaç farklı sipariş verilebilir?",
          "The menu has {a} main courses and {t} desserts. A group orders two different mains and one dessert (the order of the mains does not matter). How many different orders are possible?",
          "Die Karte hat {a} Hauptgänge und {t} Nachtische. Eine Gruppe bestellt zwei verschiedene Hauptgänge und einen Nachtisch (Reihenfolge der Hauptgänge egal). Wie viele Bestellungen sind möglich?"),
        S(["{a} ana yemekten 2'si C({a}, 2) = {a} · {=a-1} / 2 = {=a*(a-1)/2} biçimde seçilir.", "Tatlı {t} biçimde seçilir.", "Sipariş sayısı = {=a*(a-1)/2} · {t} = {x}."],
          ["Two of the {a} mains: C({a}, 2) = {a} · {=a-1} / 2 = {=a*(a-1)/2} ways.", "The dessert: {t} ways.", "Orders = {=a*(a-1)/2} · {t} = {x}."],
          ["Zwei der {a} Hauptgänge: C({a}, 2) = {a} · {=a-1} / 2 = {=a*(a-1)/2} Möglichkeiten.", "Nachtisch: {t} Möglichkeiten.", "Bestellungen = {=a*(a-1)/2} · {t} = {x}."])),
      K({ c: { min: 2, max: 5 }, a: { min: 3, max: 6 }, t: { min: 2, max: 5 }, x: "a * (c + 1) * (t + 1)", d1: "c * a * t", d2: "a * (c + t + 1)", d3: "(c + 1) * (a + 1) * (t + 1)", d4: "a * c * (t + 1)" }, [],
        T("Şekildeki menüde {c} çorba, {a} ana yemek ve {t} tatlı vardır. Ana yemek mutlaka seçilecek; çorba ve tatlı isteğe bağlıdır (en çok birer tane). Kaç farklı menü oluşturulabilir?",
          "The menu has {c} soups, {a} mains and {t} desserts. A main course must be chosen; soup and dessert are optional (at most one of each). How many different meals are possible?",
          "Die Karte hat {c} Suppen, {a} Hauptgänge und {t} Nachtische. Ein Hauptgang ist Pflicht; Suppe und Nachtisch sind freiwillig (höchstens je eins). Wie viele Menüs gibt es?"),
        S(["Çorba için {c} seçenek ya da hiç almamak: {=c+1} seçenek; tatlı için {=t+1} seçenek.", "Ana yemek {a} biçimde seçilir.", "Menü sayısı = {a} · {=c+1} · {=t+1} = {x}."],
          ["Soup: one of {c} or none, {=c+1} choices; dessert: {=t+1} choices.", "The main course: {a} choices.", "Meals = {a} · {=c+1} · {=t+1} = {x}."],
          ["Suppe: eine von {c} oder keine, {=c+1} Möglichkeiten; Nachtisch: {=t+1}.", "Hauptgang: {a} Möglichkeiten.", "Menüs = {a} · {=c+1} · {=t+1} = {x}."])),
      K({ c: { min: 2, max: 5 }, a: { min: 3, max: 8 }, t: { min: 2, max: 5 }, M: "c * a * t", x: "a", d1: "M / c", d2: "M / t", d3: "a + 1", d4: "c + t" }, [],
        T("Şekildeki menüde {c} çorba ve {t} tatlı vardır; ana yemeklerin sayısı silinmiştir. Her gruptan birer yemek seçilerek {M} farklı menü oluşturulabildiğine göre menüde kaç ana yemek vardır?",
          "The menu has {c} soups and {t} desserts; the number of mains has been rubbed out. Choosing one dish from each group gives {M} different meals. How many main courses are there?",
          "Die Karte hat {c} Suppen und {t} Nachtische; die Zahl der Hauptgänge ist unleserlich. Mit je einem Gericht pro Gruppe gibt es {M} verschiedene Menüs. Wie viele Hauptgänge gibt es?"),
        S(["Menü sayısı = {c} · a · {t} = {=c*t} · a.", "{=c*t} · a = {M}.", "a = {M} ÷ {=c*t} = {x}."],
          ["Meals = {c} · a · {t} = {=c*t} · a.", "{=c*t} · a = {M}.", "a = {M} ÷ {=c*t} = {x}."],
          ["Menüs = {c} · a · {t} = {=c*t} · a.", "{=c*t} · a = {M}.", "a = {M} ÷ {=c*t} = {x}."])),
    ],
  });
})();
