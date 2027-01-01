// MATEMATİK · 9-10. sınıf (Maarif MAT.9 Üçgenler, MAT.10 Geometrik cisimler): dikdörtgen kâğıdı katlayınca oluşan
// uzunluklar; silindire sarılan ip ve silindir yüzeyinde en kısa yol (şekilli) (#271). Kalıplar TYT'de çıkar; Maarif
// eşlemesi _mufredat-matematik.js'te. Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu
// proje için özgün olarak yazılmıştır. Cevaplar kodla hesaplanır; tools/solvers-matematik-10-katlama-sargi.js katlamayı
// koordinatlarla (yansıma noktasını arayarak) kurar, silindiri açınımına çevirip uzunlukları Math.hypot ile ölçer.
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
  // katlama: dikdörtgen ABCD (A sol alt, AB = W, AD = H); AE boyunca katlanınca D, BC üzerinde F noktasına gelir
  const katlama = (f, W, H, o = {}) => {
    const bf = Math.sqrt(H * H - W * W), fc = H - bf, de = (W * W + fc * fc) / (2 * W);
    return f.geoSahne({
      noktalar: { A: [0, 0], B: [W, 0], C: [W, H], D: [0, H], E: [de, H], F: [W, bf] },
      dolgu: [{ p: ["A", "F", "E"], cls: "liq" }, ...(o.abf ? [{ p: ["A", "B", "F"], cls: "liq2" }] : [])],
      kenarlar: [["A", "B"], ["B", "C"], ["C", "D"], ["D", "A"], ["A", "E"], ["E", "F"], ["A", "F"]],
      etiket: o.etiket || [], acilar: o.dik ? [{ k: ["A", "B", "F"], dik: true }] : [], esit: o.esit || [], w: 230, h: 260,
    });
  };
  // ikiye katlanmış şerit: W × H dikdörtgenin sol kenarı alt kenar üzerine katlanır
  const serit45 = (f, W, H) => f.geoSahne({
    noktalar: { A: [0, 0], B: [H, 0], C: [H, W], D: [0, W], _E: [W, W], _G: [W, 0] },
    dolgu: [{ p: ["A", "_G", "_E"], cls: "liq" }, { p: ["_G", "B", "C", "_E"], cls: "liq2" }],
    kenarlar: [["A", "B"], ["B", "C"], ["C", "D"], ["D", "A"], { s: ["A", "_E"], kesik: true }, ["_E", "_G"]],
    etiket: [{ s: ["A", "B"], et: H + " cm" }, { s: ["D", "A"], et: W + " cm" }], w: 300, h: 180,
  });
  // silindir; o.sarim: tur sayısı (sarmal ip); o.karsi: alttan karşı üst noktaya yol
  const silindir = (f, r, h, o = {}) => {
    const s = f.svg(260, 240), k = Math.min(70 / r, 170 / h), R = Math.max(r * k, 40), ry = R * 0.28, H = h * k, cx = 120, yb = 192, yt = yb - H;
    s.add(f.path(`M${cx - R},${yt} L${cx - R},${yb} A${R},${ry} 0 0 0 ${cx + R},${yb} L${cx + R},${yt}`, "obj"));
    s.add(`<ellipse class="obj" cx="${cx}" cy="${yt}" rx="${R}" ry="${ry}"/>`, f.path(`M${cx - R},${yb} A${R},${ry} 0 0 1 ${cx + R},${yb}`, "dash"));
    if (o.sarim) {
      const n = o.sarim, N = 120 * n, P = [];
      for (let i = 0; i <= N; i++) { const t = (i / N) * n * 2 * Math.PI, x = cx + R * Math.sin(t), y = yb - (i / N) * H + ry * Math.cos(t); P.push([x, y, Math.cos(t) > 0]); }
      for (let i = 1; i <= N; i++) s.add(f.line(P[i - 1][0], P[i - 1][1], P[i][0], P[i][1], P[i][2] ? "acc" : "dash"));
    }
    if (o.karsi) s.add(f.path(`M${cx},${yb + ry} Q${cx + R * 1.05},${(yb + yt) / 2} ${cx},${yt - ry}`, "acc"), f.dot(cx, yb + ry, 3), f.dot(cx, yt - ry, 3), f.text(cx - 8, yb + ry + 12, "A", { size: 12, cls: "b" }), f.text(cx - 8, yt - ry - 10, "B", { size: 12, cls: "b" }));
    s.add(f.line(cx, yt, cx + R, yt, "thin"), f.text(cx + R / 2, yt - 6, "r = " + r, { size: 11, halo: true }), f.line(cx + R + 14, yb, cx + R + 14, yt, "thin"), f.text(cx + R + 20, (yb + yt) / 2, o.etH || "h = " + h, { size: 11, a: "start", halo: true }));
    if (o.alt) s.add(f.text(130, 234, o.alt, { size: 11, cls: "mut" }));
    return s;
  };
  // silindirin açınımı: dikdörtgen (en = çevre, boy = h)
  const acinim = (f, r, h, o = {}) => {
    const C = 6 * r + (o.pay || 0), k = Math.min(230 / C, 140 / h), s = f.svg(300, 200), x0 = (300 - C * k) / 2, y0 = 26;
    s.add(f.rect(x0, y0, C * k, h * k, "liq"), f.rect(x0, y0, C * k, h * k, "ln"));
    if (o.pay) s.add(f.rect(x0 + 6 * r * k, y0, o.pay * k, h * k, "liq2"), f.text(x0 + 6 * r * k + (o.pay * k) / 2, y0 - 9, "+" + o.pay, { size: 11 }));
    s.add(f.text(x0 + (C * k) / 2, y0 + h * k + 16, o.en || "2πr", { size: 12, halo: true }), f.text(x0 - 6, y0 + (h * k) / 2, String(h), { size: 12, a: "end" }));
    s.add(f.text(150, 192, "r = " + r + " cm, π = 3", { size: 11, cls: "mut" }));
    return s;
  };

  // Pisagor üçlüsü (W, BF, H): W² + BF² = H²
  const KT = { i: { min: 1, max: 6 }, W: "pick(i, 6, 8, 12, 15, 16, 24)", B: "pick(i, 8, 6, 5, 8, 12, 7)", H: "pick(i, 10, 10, 13, 17, 20, 25)" };
  // sarım: (r, n, h, L) ile (6 r n)² + h² = L²
  const SR = { j: { min: 1, max: 7 }, r: "pick(j, 1, 2, 4, 3, 2, 2, 5)", n: "pick(j, 1, 1, 1, 1, 1, 2, 1)", h: "pick(j, 8, 5, 7, 24, 16, 10, 16)", L: "pick(j, 10, 13, 25, 30, 20, 26, 34)" };

  const SEKIL = {
    "mat-10-kagit-katlama": [
      (v, f) => katlama(f, v.W, v.H, { etiket: [{ s: ["A", "B"], et: String(v.W) }, { s: ["D", "A"], et: String(v.H) }, { s: ["B", "F"], et: "?" }], dik: true }),
      (v, f) => katlama(f, v.W, v.H, { etiket: [{ s: ["A", "B"], et: String(v.W) }, { s: ["D", "A"], et: String(v.H) }, { s: ["F", "C"], et: "?" }], esit: [{ s: ["A", "D"], n: 1 }, { s: ["A", "F"], n: 1 }] }),
      (v, f) => katlama(f, v.W, v.H, { etiket: [{ s: ["A", "B"], et: String(v.W) }, { s: ["D", "A"], et: String(v.H) }, { s: ["D", "E"], et: "?" }], esit: [{ s: ["D", "E"], n: 2 }, { s: ["E", "F"], n: 2 }] }),
      (v, f) => katlama(f, v.W, v.H, { abf: true, etiket: [{ s: ["A", "B"], et: String(v.W) }, { s: ["D", "A"], et: String(v.H) }] }),
      (v, f) => serit45(f, v.w, v.l),
    ],
    "mat-10-silindir-sargi": [
      (v, f) => silindir(f, v.r, v.h, { sarim: v.n, alt: "π = 3" }),
      (v, f) => silindir(f, v.r, v.h, { sarim: v.n, etH: "h = ?", alt: f.et("ip ", "string ", "Schnur ") + v.L + " cm, π = 3" }),
      (v, f) => silindir(f, v.r, v.h, { karsi: true, alt: "π = 3" }),
      (v, f) => acinim(f, v.r, v.h, { en: "2π · " + v.r }),
      (v, f) => acinim(f, v.r, v.h, { pay: v.p, en: f.et("çevre + ", "circumference + ", "Umfang + ") + v.p + " cm" }),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 10, ...t }));

  // ---------- 1) Kâğıt katlama ----------
  add({
    id: "mat-10-kagit-katlama", topic: "mat-geometri", level: 2,
    ...K({ ...KT, x: "B", d1: "H - W", d2: "H - B", d3: "W", d4: "B + 1" }, ["d1 != x", "d2 != x"],
      T("Şekildeki ABCD dikdörtgeninde |AB| = {W} cm, |AD| = {H} cm'dir. Kâğıt AE doğrusu boyunca katlanınca D köşesi BC kenarı üzerindeki F noktasına geliyor. |BF| kaç cm'dir?",
        "In rectangle ABCD, |AB| = {W} cm and |AD| = {H} cm. Folding along AE puts corner D on point F of side BC. How long is |BF| in cm?",
        "Im Rechteck ABCD ist |AB| = {W} cm und |AD| = {H} cm. Faltet man entlang AE, landet die Ecke D im Punkt F auf BC. Wie lang ist |BF| in cm?"),
      S(["Katlama uzunlukları korur: |AF| = |AD| = {H}.", "ABF dik üçgeninde |BF|² = {H}² − {W}² = {=B*B}.", "|BF| = {x} cm."],
        ["Folding keeps lengths: |AF| = |AD| = {H}.", "In right triangle ABF, |BF|² = {H}² − {W}² = {=B*B}.", "|BF| = {x} cm."],
        ["Falten erhält Längen: |AF| = |AD| = {H}.", "Im rechtwinkligen Dreieck ABF ist |BF|² = {H}² − {W}² = {=B*B}.", "|BF| = {x} cm."]), { unit: "cm" }),
    // Kurgular: |BF|, |FC|, |DE| (kesir), ABF alanı, 45° katlamada kalan bölge
    scenarios: [
      {},
      K({ ...KT, x: "H - B", d1: "B", d2: "H - W", d3: "W - (H - B)", d4: "H - B + 1" }, [],
        T("Şekildeki ABCD dikdörtgeninde |AB| = {W} cm, |AD| = {H} cm'dir. AE boyunca katlanan kâğıtta D köşesi BC kenarındaki F noktasına geliyor. |FC| kaç cm'dir?",
          "In rectangle ABCD, |AB| = {W} cm and |AD| = {H} cm. After folding along AE, corner D lands on F on side BC. How long is |FC|?",
          "Im Rechteck ABCD ist |AB| = {W} cm und |AD| = {H} cm. Nach dem Falten entlang AE liegt D im Punkt F auf BC. Wie lang ist |FC|?"),
        S(["|AF| = |AD| = {H}; ABF dik üçgeninden |BF| = √({H}² − {W}²) = {B}.", "|BC| = |AD| = {H}.", "|FC| = {H} − {B} = {x} cm."],
          ["|AF| = |AD| = {H}; from right triangle ABF, |BF| = √({H}² − {W}²) = {B}.", "|BC| = |AD| = {H}.", "|FC| = {H} − {B} = {x} cm."],
          ["|AF| = |AD| = {H}; aus dem rechtwinkligen Dreieck ABF folgt |BF| = √({H}² − {W}²) = {B}.", "|BC| = |AD| = {H}.", "|FC| = {H} − {B} = {x} cm."]), { unit: "cm" }),
      K({ ...KT, x: "(W * W + (H - B) * (H - B)) / (2 * W)", d1: "W / 2", d2: "H - B", d3: "(W * W - (H - B) * (H - B)) / (2 * W)", d4: "W - (H - B)" }, [],
        T("Şekildeki ABCD dikdörtgeninde |AB| = {W} cm, |AD| = {H} cm'dir. AE boyunca katlanınca D köşesi BC üzerindeki F noktasına geliyor (E, DC kenarı üzerinde). |DE| kaç cm'dir?",
          "In rectangle ABCD, |AB| = {W} cm and |AD| = {H} cm. Folding along AE (E on side DC) puts D on F on side BC. How long is |DE|?",
          "Im Rechteck ABCD ist |AB| = {W} cm und |AD| = {H} cm. Beim Falten entlang AE (E auf DC) landet D im Punkt F auf BC. Wie lang ist |DE|?"),
        S(["|BF| = √({H}² − {W}²) = {B}, |FC| = {=H-B}.", "|DE| = |EF| = t dersek |EC| = {W} − t ve EFC dik üçgeninde t² = ({W} − t)² + {=H-B}².", "{=2*W}t = {=W*W} + {=(H-B)*(H-B)} ⇒ t = {=x:k} cm."],
          ["|BF| = √({H}² − {W}²) = {B}, |FC| = {=H-B}.", "With |DE| = |EF| = t, |EC| = {W} − t and in right triangle EFC t² = ({W} − t)² + {=H-B}².", "{=2*W}t = {=W*W} + {=(H-B)*(H-B)} ⇒ t = {=x:k} cm."],
          ["|BF| = √({H}² − {W}²) = {B}, |FC| = {=H-B}.", "Mit |DE| = |EF| = t ist |EC| = {W} − t und im rechtwinkligen Dreieck EFC gilt t² = ({W} − t)² + {=H-B}².", "{=2*W}t = {=W*W} + {=(H-B)*(H-B)} ⇒ t = {=x:k} cm."]), { kesir: true, unit: "cm" }),
      K({ ...KT, x: "W * B / 2", d1: "W * B", d2: "W * H / 2", d3: "H * B / 2", d4: "W * (H - B) / 2" }, [],
        T("Şekildeki ABCD dikdörtgeninde |AB| = {W} cm, |AD| = {H} cm'dir. AE boyunca katlanınca D köşesi BC üzerindeki F noktasına geliyor. Taralı ABF üçgeninin alanı kaç cm²'dir?",
          "In rectangle ABCD, |AB| = {W} cm and |AD| = {H} cm. Folding along AE puts D on F on side BC. What is the area of the shaded triangle ABF in cm²?",
          "Im Rechteck ABCD ist |AB| = {W} cm und |AD| = {H} cm. Beim Falten entlang AE landet D in F auf BC. Wie groß ist die Fläche des schraffierten Dreiecks ABF in cm²?"),
        S(["|AF| = |AD| = {H}.", "|BF| = √({H}² − {W}²) = {B}.", "Alan(ABF) = {W} · {B} / 2 = {x} cm²."],
          ["|AF| = |AD| = {H}.", "|BF| = √({H}² − {W}²) = {B}.", "Area(ABF) = {W} · {B} / 2 = {x} cm²."],
          ["|AF| = |AD| = {H}.", "|BF| = √({H}² − {W}²) = {B}.", "Fläche(ABF) = {W} · {B} / 2 = {x} cm²."]), { unit: "cm²" }),
      K({ w: { min: 3, max: 8 }, l: { min: 9, max: 16 }, x: "w * (l - w)", d1: "w * l", d2: "w * w / 2", d3: "w * (l - w) + w * w / 2", d4: "(l - w) * (l - w)" }, ["(w * w) % 2 == 0", "l > w + 2"],
        T("Şekildeki {w} cm × {l} cm boyutlu dikdörtgen kâğıdın sol kısa kenarı, A köşesinden geçen bir doğru boyunca katlanarak alt uzun kenarın üzerine yatırılıyor. Katlamadan etkilenmeyen sağdaki dörtgen bölgenin alanı kaç cm²'dir?",
          "The short left side of a {w} cm × {l} cm rectangle is folded along a line through corner A onto the long bottom side. What is the area of the region on the right that the fold does not touch, in cm²?",
          "Die kurze linke Seite eines Rechtecks von {w} cm × {l} cm wird entlang einer Linie durch A auf die lange untere Seite gefaltet. Wie groß ist die vom Falten unberührte Fläche rechts in cm²?"),
        S(["Kısa kenar uzun kenar üzerine yatınca katlama çizgisi 45°'lik açıortaydır; soldaki {w} × {w} karenin yarısı katlanır.", "Etkilenmeyen bölge, sağda kalan {w} × {=l-w} dikdörtgendir.", "Alan = {w} · {=l-w} = {x} cm²."],
          ["When the short side lies on the long side the crease is the 45° bisector; half of the {w} × {w} square on the left is folded.", "The untouched part is the {w} × {=l-w} rectangle on the right.", "Area = {w} · {=l-w} = {x} cm²."],
          ["Liegt die kurze Seite auf der langen, ist die Faltlinie die 45°-Winkelhalbierende; die Hälfte des {w} × {w}-Quadrats links wird gefaltet.", "Unberührt bleibt das {w} × {=l-w}-Rechteck rechts.", "Fläche = {w} · {=l-w} = {x} cm²."]), { unit: "cm²" }),
    ],
  });

  // ---------- 2) Silindire sarılan ip ----------
  add({
    id: "mat-10-silindir-sargi", topic: "mat-kati", level: 2,
    ...K({ ...SR, x: "L", d1: "6 * r * n + h", d2: "L + 2", d3: "h + 2 * r", d4: "2 * L" }, [],
      T("Taban yarıçapı {r} cm, yüksekliği {h} cm olan şekildeki silindirin alt kenarındaki bir noktadan başlayan ip, yan yüzeye {n} tam tur düzgünce sarılarak tam üstteki noktada bitiyor. İp kaç cm'dir? (π = 3 alınız.)",
        "A string starts at a point on the bottom rim of a cylinder with radius {r} cm and height {h} cm, wraps evenly {n} full time(s) around the side and ends right above its start. How long is the string? (Take π = 3.)",
        "Eine Schnur beginnt an einem Punkt des unteren Randes eines Zylinders (Radius {r} cm, Höhe {h} cm), wird {n}-mal gleichmäßig um die Mantelfläche gewickelt und endet genau darüber. Wie lang ist die Schnur? (π = 3)"),
      S(["Yan yüzeyi açınca ip bir dikdörtgenin köşegeni olur: yatay {n} · 2 · 3 · {r} = {=6*r*n}, dikey {h}.", "İp² = {=6*r*n}² + {h}² = {=L*L}.", "İp = {x} cm."],
        ["Unrolling the side turns the string into the diagonal of a rectangle: across {n} · 2 · 3 · {r} = {=6*r*n}, up {h}.", "String² = {=6*r*n}² + {h}² = {=L*L}.", "String = {x} cm."],
        ["Abgewickelt wird die Schnur zur Diagonale eines Rechtecks: waagerecht {n} · 2 · 3 · {r} = {=6*r*n}, senkrecht {h}.", "Schnur² = {=6*r*n}² + {h}² = {=L*L}.", "Schnur = {x} cm."]), { unit: "cm" }),
    // Kurgular: ip uzunluğu, ipten yükseklik, karşı noktaya en kısa yol, yanal alan, etiket alanı
    scenarios: [
      {},
      K({ ...SR, x: "h", d1: "L - 6 * r * n", d2: "h + 2", d3: "6 * r * n", d4: "L - h + 1" }, ["d1 != x"],
        T("Taban yarıçapı {r} cm olan şekildeki silindirin yan yüzeyine, alttaki bir noktadan tam üstteki noktaya {n} tam tur düzgünce sarılan ip {L} cm'dir. Silindirin yüksekliği kaç cm'dir? (π = 3 alınız.)",
          "A string of {L} cm wraps evenly {n} full time(s) around a cylinder of radius {r} cm, from a bottom point to the point right above it. How tall is the cylinder? (Take π = 3.)",
          "Eine {L} cm lange Schnur ist {n}-mal gleichmäßig um einen Zylinder mit Radius {r} cm gewickelt, von einem unteren Punkt bis genau darüber. Wie hoch ist der Zylinder? (π = 3)"),
        S(["Açınımda ip, yatay kenarı {=6*r*n} olan dik üçgenin hipotenüsüdür.", "h² = {L}² − {=6*r*n}² = {=h*h}.", "h = {x} cm."],
          ["In the net the string is the hypotenuse of a right triangle with horizontal leg {=6*r*n}.", "h² = {L}² − {=6*r*n}² = {=h*h}.", "h = {x} cm."],
          ["In der Abwicklung ist die Schnur die Hypotenuse eines rechtwinkligen Dreiecks mit waagerechter Kathete {=6*r*n}.", "h² = {L}² − {=6*r*n}² = {=h*h}.", "h = {x} cm."]), { unit: "cm" }),
      K({ k: { min: 1, max: 6 }, r: "pick(k, 1, 2, 3, 4, 5, 4)", h: "pick(k, 4, 8, 12, 5, 8, 16)", L: "pick(k, 5, 10, 15, 13, 17, 20)", x: "L", d1: "3 * r + h", d2: "6 * r + h", d3: "L + r", d4: "2 * r + h" }, [],
        T("Taban yarıçapı {r} cm, yüksekliği {h} cm olan şekildeki silindirin alt çemberindeki A noktasından, tam karşı taraftaki üst B noktasına yan yüzey üzerinden gidilecektir. En kısa yol kaç cm'dir? (π = 3 alınız.)",
          "On a cylinder with radius {r} cm and height {h} cm we go over the side from point A on the bottom rim to point B on the top rim on the opposite side. How long is the shortest path? (Take π = 3.)",
          "Auf einem Zylinder (Radius {r} cm, Höhe {h} cm) geht man über die Mantelfläche von A am unteren Rand zum gegenüberliegenden Punkt B am oberen Rand. Wie lang ist der kürzeste Weg? (π = 3)"),
        S(["Açınımda A ile B arasındaki yatay uzaklık yarım çevredir: 3 · {r} = {=3*r}.", "En kısa yol açınımdaki doğru parçasıdır: √({=3*r}² + {h}²).", "= √{=L*L} = {x} cm."],
          ["In the net the horizontal distance from A to B is half the circumference: 3 · {r} = {=3*r}.", "The shortest path is the straight segment in the net: √({=3*r}² + {h}²).", "= √{=L*L} = {x} cm."],
          ["In der Abwicklung ist der waagerechte Abstand von A zu B der halbe Umfang: 3 · {r} = {=3*r}.", "Der kürzeste Weg ist die Strecke in der Abwicklung: √({=3*r}² + {h}²).", "= √{=L*L} = {x} cm."]), { unit: "cm" }),
      K({ r: { min: 2, max: 8 }, h: { min: 3, max: 12 }, x: "6 * r * h", d1: "3 * r * h", d2: "6 * r * h + 6 * r * r", d3: "3 * r * r * h", d4: "2 * r * h" }, [],
        T("Taban yarıçapı {r} cm, yüksekliği {h} cm olan bir silindirin yan yüzeyi açılınca şekildeki dikdörtgen elde ediliyor. Bu dikdörtgenin alanı kaç cm²'dir? (π = 3 alınız.)",
          "Unrolling the side of a cylinder with radius {r} cm and height {h} cm gives the rectangle in the figure. What is its area in cm²? (Take π = 3.)",
          "Die abgewickelte Mantelfläche eines Zylinders (Radius {r} cm, Höhe {h} cm) ergibt das Rechteck der Abbildung. Wie groß ist seine Fläche in cm²? (π = 3)"),
        S(["Dikdörtgenin eni taban çevresidir: 2 · 3 · {r} = {=6*r}.", "Boyu silindirin yüksekliğidir: {h}.", "Alan = {=6*r} · {h} = {x} cm²."],
          ["The width of the rectangle is the base circumference: 2 · 3 · {r} = {=6*r}.", "Its height is the cylinder's height: {h}.", "Area = {=6*r} · {h} = {x} cm²."],
          ["Die Breite des Rechtecks ist der Grundkreisumfang: 2 · 3 · {r} = {=6*r}.", "Seine Höhe ist die Zylinderhöhe: {h}.", "Fläche = {=6*r} · {h} = {x} cm²."]), { unit: "cm²" }),
      K({ r: { min: 2, max: 6 }, h: { min: 4, max: 12 }, p: { min: 1, max: 3 }, x: "(6 * r + p) * h", d1: "6 * r * h", d2: "(3 * r + p) * h", d3: "(6 * r + p) * h + p", d4: "(2 * r + p) * h" }, [],
        T("Taban yarıçapı {r} cm, yüksekliği {h} cm olan silindir biçimli bir kutunun yan yüzeyi, uçları {p} cm üst üste binen bir etiketle tamamen kaplanıyor. Etiketin alanı kaç cm²'dir? (π = 3 alınız.)",
          "The side of a can with radius {r} cm and height {h} cm is fully covered by a label whose ends overlap by {p} cm. What is the area of the label in cm²? (Take π = 3.)",
          "Die Mantelfläche einer Dose (Radius {r} cm, Höhe {h} cm) wird ganz mit einem Etikett beklebt, dessen Enden sich um {p} cm überlappen. Wie groß ist die Etikettfläche in cm²? (π = 3)"),
        S(["Etiketin boyu çevre artı bindirme: 2 · 3 · {r} + {p} = {=6*r+p} cm.", "Eni silindirin yüksekliği: {h} cm.", "Alan = {=6*r+p} · {h} = {x} cm²."],
          ["The label's length is the circumference plus the overlap: 2 · 3 · {r} + {p} = {=6*r+p} cm.", "Its width is the height: {h} cm.", "Area = {=6*r+p} · {h} = {x} cm²."],
          ["Die Länge ist Umfang plus Überlappung: 2 · 3 · {r} + {p} = {=6*r+p} cm.", "Die Breite ist die Höhe: {h} cm.", "Fläche = {=6*r+p} · {h} = {x} cm²."]), { unit: "cm²" }),
    ],
  });
})();
