// MATEMATİK · 10. sınıf: katı cisim temel uygulamaları ve yargıları, iki değişkenli veri yargıları (#306).
// Her kalıpta 5 kurgu ve ayrı şekil. Metinler bu proje için özgündür; tools/solvers-matematik-10-kati-veri-bes.js dilim toplama ve sayma ile doğrular.
(function () {
  "use strict";
  const { L3 } = QB.ORTAK;
  const T = (tr, en, de) => ({ tr, en, de });
  const distinct = (exprs) => {
    const out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(1000 * (${exprs[i]})) != round(1000 * (${exprs[j]}))`);
    return out;
  };
  const ANS = ["x", "d1", "d2", "d3", "d4"];
  const K = (vars, where, text, steps, extra) => ({ vars, where: [...ANS.map((v) => `${v} > 0`), ...distinct(ANS), ...where], answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"], text, steps, ...(extra || {}) });

  // ---------- şekil yardımcıları ----------
  const L = (f, tr, en, de) => f.t({ tr, en, de });
  const et = (f, x, y, s, o) => f.text(x, y, s, { size: 11, cls: "b", halo: true, ...(o || {}) });
  const eksi = (n) => (n < 0 ? "−" + -n : String(n));
  const kutu = (f, s, x, y, w, h, cls) => s.add(f.rect(x, y, w, h, cls || "obj"), f.rect(x, y, w, h, "ln"));
  const nokta = (f, s, p, bos) => s.add(f.circle(p[0], p[1], 3.5, bos ? "obj" : "dot"));
  // koordinat düzlemi: veri aralığını kutuya oturtur, eksenleri çizer
  const duzlem = (f, s, xmin, xmax, ymin, ymax, o = {}) => {
    const x0 = o.x0 || 40, y0 = o.y0 || 24, w = o.w || 240, h = o.h || 150;
    const X = (x) => x0 + ((x - xmin) / (xmax - xmin)) * w, Y = (y) => y0 + h - ((y - ymin) / (ymax - ymin)) * h;
    s.add(f.arrow(x0 - 12, Y(0), x0 + w + 18, Y(0), "thin"), f.text(x0 + w + 16, Y(0) + 13, o.xad || "x", { size: 11 }), f.arrow(X(0), y0 + h + 10, X(0), y0 - 12, "thin"), f.text(X(0) - 8, y0 - 8, o.yad || "y", { size: 11, a: "end" }));
    const egri = (fn, a, b, cls) => f.polyline(Array.from({ length: 161 }, (_, i) => { const x = a + ((b - a) * i) / 160; return [X(x), Y(fn(x))]; }), cls || "plot");
    return { X, Y, P: (x, y) => [X(x), Y(y)], egri };
  };
  const elips = (f, cx, cy, rx, ry, cls) => f.path(`M${cx - rx},${cy} A${rx},${ry} 0 1 0 ${cx + rx},${cy} A${rx},${ry} 0 1 0 ${cx - rx},${cy} Z`, cls || "ln");
  const PI = T("(π = 3 alınız.)", "(Take π = 3.)", "(Nimm π = 3.)");
  const piEk = (tr, en, de) => T(tr + " " + PI.tr, en + " " + PI.en, de + " " + PI.de);
  const sb = (s, p, q) => `{if:${s} == 1|${p}|${q}}`;
  const FL = { s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] } };
  const yargi = (vars, where, text, statements, steps, figure) => ({ vars: { ...vars, ...FL }, where, text, statements, steps, figure });
  const B = (tr, en, de, truth) => ({ text: T(tr, en, de), truth });
  const son = (tr, en, de) => T(tr + " Aşağıdaki yargıları inceleyiniz.", en + " Examine the statements below.", de + " Prüfe die folgenden Aussagen.");

  // ---------- 1) Katı cisim: temel uygulamalar ----------
  const KK = [
    // --- üçgen dik prizma ---
    K({ a: { min: 3, max: 10 }, b: { min: 4, max: 12 }, h: { min: 6, max: 20 }, x: "a * b * h / 2", d1: "a * b * h", d2: "a * b * h / 6", d3: "(a + b) * h", d4: "a * b / 2 + h" }, ["(a * b * h) % 6 == 0"],
      T("Tabanı dik kenarları {a} cm ve {b} cm olan dik üçgen, yüksekliği (boyu) {h} cm olan üçgen dik prizma biçiminde bir peynir dilimi kalıbı yapılacaktır (şekil). Kalıbın hacmi kaç cm³'tür?",
        "A cheese-wedge mould is a right triangular prism whose base is a right triangle with legs {a} cm and {b} cm and whose length is {h} cm (figure). What is its volume in cm³?",
        "Eine Käseecken-Form ist ein gerades Dreiecksprisma mit rechtwinkligem Grunddreieck (Katheten {a} cm und {b} cm) und Länge {h} cm (Abbildung). Wie groß ist das Volumen in cm³?"),
      L3(["Taban alanı {a} · {b} / 2 = {=a*b/2} cm².", "Hacim {=a*b/2} · {h} = {x} cm³."],
        ["Base area {a} · {b} / 2 = {=a*b/2} cm².", "Volume {=a*b/2} · {h} = {x} cm³."],
        ["Grundfläche {a} · {b} / 2 = {=a*b/2} cm².", "Volumen {=a*b/2} · {h} = {x} cm³."]),
      { unit: "cm³", figure: (v, f) => {
        const s = f.svg(320, 170), k = Math.min(90 / v.a, 100 / v.b, 120 / v.h), A = v.a * k, Bk = v.b * k, H = v.h * k, x0 = 160 - (A + H) / 2 - 10, y0 = 144;
        const P = [x0, y0], Q = [x0 + A, y0], R = [x0, y0 - Bk], dx = H * 0.9, dy = -H * 0.25;
        const P2 = [P[0] + dx, P[1] + dy], Q2 = [Q[0] + dx, Q[1] + dy], R2 = [R[0] + dx, R[1] + dy];
        s.add(f.poly([P, Q, R], "liq"), f.polyline([P, Q, R, P], "ln"), f.polyline([R, R2, Q2, Q], "ln"), f.line(Q[0], Q[1], Q2[0], Q2[1], "ln"), f.polyline([P, P2, R2], "dash"), f.line(P2[0], P2[1], Q2[0], Q2[1], "dash"));
        s.add(f.polyline([[P[0] + 8, P[1]], [P[0] + 8, P[1] - 8], [P[0], P[1] - 8]], "thin"));
        s.add(et(f, (P[0] + Q[0]) / 2, y0 + 14, v.a + " cm"), et(f, P[0] - 8, (P[1] + R[1]) / 2, v.b + " cm", { a: "end" }), et(f, (Q[0] + Q2[0]) / 2 + 10, (Q[1] + Q2[1]) / 2 + 10, v.h + " cm", { a: "start" }));
        return s;
      } }),
    // --- boya rulosu ---
    K({ r: { min: 2, max: 6 }, h: { min: 12, max: 25 }, x: "6 * r * h", d1: "3 * r * r * h", d2: "3 * r * h", d3: "6 * r * h + 6 * r * r", d4: "2 * r * h" }, [],
      piEk("Silindir biçimli bir boya rulosunun taban yarıçapı {r} cm, genişliği {h} cm'dir (şekil). Rulo duvarda kaymadan tam bir tur döndüğünde kaç cm² alanı boyar?",
        "A cylindrical paint roller has radius {r} cm and width {h} cm (figure). How many cm² does it paint in exactly one turn without slipping?",
        "Eine zylindrische Farbrolle hat den Radius {r} cm und die Breite {h} cm (Abbildung). Wie viel cm² streicht sie bei genau einer Umdrehung ohne Rutschen?"),
      L3(["Bir turda boyanan alan silindirin yan yüzeyi kadardır.", "Yan yüzey 2π · r · h = 6 · {r} · {h} = {x} cm²."],
        ["One turn paints exactly the curved surface of the cylinder.", "Curved surface 2π · r · h = 6 · {r} · {h} = {x} cm²."],
        ["Eine Umdrehung streicht genau den Mantel des Zylinders.", "Mantel 2π · r · h = 6 · {r} · {h} = {x} cm²."]),
      { unit: "cm²", figure: (v, f) => {
        const s = f.svg(320, 160), k = Math.min(190 / v.h, 56 / (2 * v.r)), H = v.h * k, R = v.r * k, x0 = 160 - H / 2, cy = 58;
        s.add(f.rect(x0, cy - R, H, 2 * R, "liq"), f.line(x0, cy - R, x0 + H, cy - R, "ln"), f.line(x0, cy + R, x0 + H, cy + R, "ln"), elips(f, x0, cy, R * 0.35, R), elips(f, x0 + H, cy, R * 0.35, R, "ln"));
        s.add(f.line(x0 + H, cy, x0 + H, cy - R, "dash"), f.polyline([[x0 + H + R * 0.35, cy], [x0 + H + 22, cy], [x0 + H + 22, cy + 56], [160, cy + 56], [160, cy + 82]], "ln thick"));
        s.add(f.dimH(x0, x0 + H, cy - R - 12, v.h + " cm"), et(f, x0 + H + 16, cy - R / 2 - 2, v.r + " cm", { a: "start" }));
        return s;
      } }),
    // --- dikdörtgen tabanlı piramit ---
    K({ a: { min: 3, max: 9 }, b: { min: 4, max: 12 }, h: { min: 3, max: 12 }, x: "a * b * h / 3", d1: "a * b * h", d2: "a * b * h / 2", d3: "a * b * h / 6", d4: "(a + b) * h / 3" }, ["(a * b * h) % 6 == 0", "((a + b) * h) % 3 == 0", "a < b"],
      T("Tabanı {a} m × {b} m olan dikdörtgen, yüksekliği {h} m olan piramit biçiminde bir sergi çadırı kuruluyor (şekil). Çadırın içindeki hava hacmi kaç m³'tür?",
        "An exhibition tent is a pyramid with a rectangular base {a} m × {b} m and height {h} m (figure). How many m³ of air does it hold?",
        "Ein Ausstellungszelt ist eine Pyramide mit rechteckiger Grundfläche {a} m × {b} m und Höhe {h} m (Abbildung). Wie viel m³ Luft fasst es?"),
      L3(["Piramidin hacmi taban alanı · yükseklik / 3 olur.", "{a} · {b} · {h} / 3 = {x} m³."],
        ["Pyramid volume = base area · height / 3.", "{a} · {b} · {h} / 3 = {x} m³."],
        ["Pyramidenvolumen = Grundfläche · Höhe / 3.", "{a} · {b} · {h} / 3 = {x} m³."]),
      { unit: "m³", figure: (v, f) => {
        const s = f.svg(320, 190), k = Math.min(150 / v.b, 100 / v.h, 90 / v.a), w = v.b * k, d = v.a * k, H = v.h * k, x0 = 160 - (w + d * 0.6) / 2, yb = 164;
        const A = [x0, yb], Bp = [x0 + w, yb], C = [x0 + w + d * 0.6, yb - d * 0.4], D = [x0 + d * 0.6, yb - d * 0.4], O = [(A[0] + C[0]) / 2, (A[1] + C[1]) / 2], Tp = [O[0], O[1] - H];
        s.add(f.poly([A, Bp, Tp], "liq"), f.poly([Bp, C, Tp], "liq2"), f.polyline([A, Bp, C, Tp, A], "ln"), f.line(Bp[0], Bp[1], Tp[0], Tp[1], "ln"), f.polyline([A, D, C], "dash"), f.line(D[0], D[1], Tp[0], Tp[1], "dash"), f.line(O[0], O[1], Tp[0], Tp[1], "dash"));
        s.add(et(f, (A[0] + Bp[0]) / 2, yb + 15, v.b + " m"), et(f, (Bp[0] + C[0]) / 2 + 9, (Bp[1] + C[1]) / 2 + 9, v.a + " m", { a: "start" }), et(f, O[0] - 6, (O[1] + Tp[1]) / 2 + 6, v.h + " m", { a: "end" }));
        return s;
      } }),
    // --- kum yığını: koni, çap verilir ---
    K({ r: { min: 2, max: 9 }, h: { min: 3, max: 12 }, D: "2 * r", x: "r * r * h / 3", d1: "r * r * h", d2: "D * D * h / 3", d3: "r * r * h / 2", d4: "D * h / 3" }, ["(r * r * h) % 6 == 0", "(D * h) % 3 == 0"],
      T("Taban çapı {D} dm, yüksekliği {h} dm olan koni biçimindeki bir kum yığınının hacmi kπ dm³'tür (şekil). k kaçtır?",
        "A conical pile of sand has base diameter {D} dm and height {h} dm; its volume is kπ dm³ (figure). What is k?",
        "Ein kegelförmiger Sandhaufen hat den Grunddurchmesser {D} dm und die Höhe {h} dm; sein Volumen ist kπ dm³ (Abbildung). Wie groß ist k?"),
      L3(["Yarıçap {D} / 2 = {r} dm olur.", "V = π · r² · h / 3 = π · {=r*r} · {h} / 3, k = {x}."],
        ["The radius is {D} / 2 = {r} dm.", "V = π · r² · h / 3 = π · {=r*r} · {h} / 3, so k = {x}."],
        ["Der Radius ist {D} / 2 = {r} dm.", "V = π · r² · h / 3 = π · {=r*r} · {h} / 3, also k = {x}."]),
      { figure: (v, f) => {
        const s = f.svg(320, 190), k = Math.min(160 / v.D, 116 / v.h), R = v.r * k, H = v.h * k, cx = 160, yb = 142, e = Math.min(14, R * 0.25);
        s.add(f.path(`M${cx - R},${yb} L${cx},${yb - H} L${cx + R},${yb} A${R},${e} 0 0 1 ${cx - R},${yb} Z`, "liq2"), f.polyline([[cx - R, yb], [cx, yb - H], [cx + R, yb]], "ln"), elips(f, cx, yb, R, e), f.line(cx, yb, cx, yb - H, "dash"));
        s.add(f.dimH(cx - R, cx + R, yb + e + 9, "", true), et(f, cx, yb + e + 21, v.D + " dm"), f.dimV(cx + R + 20, yb - H, yb, v.h + " dm"));
        return s;
      } }),
    // --- kubbe: yarım küre yüzeyi ---
    K({ r: { min: 3, max: 30 }, x: "6 * r * r", d1: "12 * r * r", d2: "9 * r * r", d3: "3 * r * r", d4: "2 * r * r * r" }, ["r != 3"],
      piEk("Yarıçapı {r} m olan yarım küre biçimli bir planetaryum kubbesinin dış yüzeyi (tabanı hariç) metal levhayla kaplanacaktır (şekil). Kaç m² levha gerekir?",
        "The outer surface of a hemispherical planetarium dome of radius {r} m (base excluded) is to be covered with sheet metal (figure). How many m² are needed?",
        "Die Außenfläche einer halbkugelförmigen Planetariumskuppel mit Radius {r} m (ohne Grundfläche) wird mit Blech verkleidet (Abbildung). Wie viel m² Blech braucht man?"),
      L3(["Kürenin yüzey alanı 4πr²; yarım kürenin eğri yüzü bunun yarısıdır.", "2 · 3 · {r}² = {x} m²."],
        ["A sphere has surface 4πr²; the curved part of a hemisphere is half of it.", "2 · 3 · {r}² = {x} m²."],
        ["Die Kugeloberfläche ist 4πr²; die gewölbte Fläche der Halbkugel ist die Hälfte.", "2 · 3 · {r}² = {x} m²."]),
      { unit: "m²", figure: (v, f) => {
        const s = f.svg(320, 170), R = 60 + (v.r * 30) / 30, cx = 160, yb = 134;
        s.add(f.path(`M${cx - R},${yb} A${R},${R} 0 0 1 ${cx + R},${yb} A${R},16 0 0 1 ${cx - R},${yb} Z`, "liq"), f.path(`M${cx - R},${yb} A${R},${R} 0 0 1 ${cx + R},${yb}`, "ln"), elips(f, cx, yb, R, 16), f.line(cx, yb, cx + R, yb, "dash"), f.circle(cx, yb, 3, "dot"));
        s.add(et(f, cx + R / 2, yb - 10, v.r + " m"));
        return s;
      } }),
  ];
  QB.add({ subject: "matematik", grade: 10, id: "mat-10-kati-kolay-iki", topic: "mat-kati", level: 1, ...KK[0], scenarios: [{}, ...KK.slice(1)] });

  // ---------- 2) Katı cisim yargıları ----------
  // e³ / (p·q) temiz çıkan küp–kap ölçüleri: [p, q, e]
  const KAP = [[8, 8, 4], [16, 8, 8], [9, 6, 6], [12, 9, 6], [18, 12, 6], [10, 10, 5], [25, 10, 10], [20, 16, 8], [27, 9, 9], [24, 18, 12], [16, 12, 12], [32, 16, 8]];
  const kap = (j) => `pick(i, ${KAP.map((t) => t[j]).join(", ")})`;
  const KY = [
    // --- silindirde boyut değişimi ---
    yargi({ r: { min: 2, max: 6 }, h: { min: 8, max: 24 } }, ["h % 2 == 0"],
      son("Yarıçapı {r} cm, yüksekliği {h} cm olan bir silindirin yarıçapı 2 katına çıkarılıp yüksekliği yarıya indirilerek yeni bir silindir elde ediliyor (şekil).",
        "A cylinder of radius {r} cm and height {h} cm becomes a new cylinder whose radius is doubled and height halved (figure).",
        "Aus einem Zylinder mit Radius {r} cm und Höhe {h} cm entsteht ein neuer mit doppeltem Radius und halber Höhe (Abbildung)."),
      [B(`Hacim ${sb("s1", "2 katına çıkar", "değişmez")}.`, `The volume ${sb("s1", "doubles", "stays the same")}.`, `Das Volumen ${sb("s1", "verdoppelt sich", "bleibt gleich")}.`, "s1 == 1"),
        B(`Yanal alan ${sb("s2", "değişmez", "2 katına çıkar")}.`, `The curved surface area ${sb("s2", "stays the same", "doubles")}.`, `Die Mantelfläche ${sb("s2", "bleibt gleich", "verdoppelt sich")}.`, "s2 == 1"),
        B(`Taban alanı ${sb("s3", "4 katına çıkar", "2 katına çıkar")}.`, `The base area becomes ${sb("s3", "4 times", "2 times")} as large.`, `Die Grundfläche wird ${sb("s3", "viermal", "zweimal")} so groß.`, "s3 == 1")],
      L3(["Hacim r²h ile orantılı: 2² · ½ = 2 kat.", "Yanal alan r · h ile orantılı: 2 · ½ = 1 kat (değişmez).", "Taban alanı r² ile orantılı: 4 kat."],
        ["Volume ∝ r²h: 2² · ½ = 2 times.", "Curved area ∝ r · h: 2 · ½ = 1 (unchanged).", "Base area ∝ r²: 4 times."],
        ["Volumen ∝ r²h: 2² · ½ = 2-fach.", "Mantel ∝ r · h: 2 · ½ = 1 (gleich).", "Grundfläche ∝ r²: 4-fach."]),
      (v, f) => {
        const s = f.svg(320, 184), k = Math.min(32 / v.r, 120 / v.h), sil = (cx, r, h, ad, yaz) => { const R = r * k, H = h * k, yb = 144; s.add(f.rect(cx - R, yb - H, 2 * R, H, "liq"), f.line(cx - R, yb - H, cx - R, yb, "ln"), f.line(cx + R, yb - H, cx + R, yb, "ln"), elips(f, cx, yb - H, R, R * 0.25), elips(f, cx, yb, R, R * 0.25), et(f, cx, yb - H - R * 0.25 - 10, ad), et(f, cx, yb + R * 0.25 + 12, yaz)); };
        sil(78, v.r, v.h, "h = " + v.h + " cm", "r = " + v.r + " cm"); sil(230, 2 * v.r, v.h / 2, "h / 2", "2r");
        s.add(f.arrow(128, 100, 154, 100, "plot"));
        return s;
      }),
    // --- üstü açık kutu açınımı ---
    yargi({ a: { min: 5, max: 9 }, b: { min: 3, max: 7 }, c: { min: 2, max: 5 } }, ["a > b"],
      son("Tabanı {a} cm × {b} cm, yüksekliği {c} cm olan üstü açık bir kutunun açınımı şekildeki gibidir.",
        "The figure shows the net of an open box with base {a} cm × {b} cm and height {c} cm.",
        "Die Abbildung zeigt das Netz einer oben offenen Schachtel mit Grundfläche {a} cm × {b} cm und Höhe {c} cm."),
      [B(`Kutunun hacmi {=if(s1 == 1, a*b*c, a*b*c*2)} cm³'tür.`, `The volume of the box is {=if(s1 == 1, a*b*c, a*b*c*2)} cm³.`, `Das Volumen der Schachtel ist {=if(s1 == 1, a*b*c, a*b*c*2)} cm³.`, "s1 == 1"),
        B(`Açınımın alanı {=if(s2 == 1, a*b + 2*a*c + 2*b*c, 2*(a*b + a*c + b*c))} cm²'dir.`, `The area of the net is {=if(s2 == 1, a*b + 2*a*c + 2*b*c, 2*(a*b + a*c + b*c))} cm².`, `Die Fläche des Netzes ist {=if(s2 == 1, a*b + 2*a*c + 2*b*c, 2*(a*b + a*c + b*c))} cm².`, "s2 == 1"),
        B(`Açınım, {=a+2*c} cm × {=b+2*c} cm boyutlu bir dikdörtgen kartondan kesilirse atılan parçaların toplam alanı {=if(s3 == 1, 4*c*c, 2*c*c)} cm² olur.`, `Cut from a {=a+2*c} cm × {=b+2*c} cm sheet, the net leaves {=if(s3 == 1, 4*c*c, 2*c*c)} cm² of waste.`, `Aus einem Karton {=a+2*c} cm × {=b+2*c} cm geschnitten, bleiben {=if(s3 == 1, 4*c*c, 2*c*c)} cm² Verschnitt.`, "s3 == 1")],
      L3(["Hacim {a} · {b} · {c} = {=a*b*c} cm³.", "Üstü açık olduğundan alan {a}·{b} + 2·{a}·{c} + 2·{b}·{c} = {=a*b+2*a*c+2*b*c} cm².", "Atılan dört köşe karesi: 4 · {c}² = {=4*c*c} cm²."],
        ["Volume {a} · {b} · {c} = {=a*b*c} cm³.", "Open top, so the area is {=a*b+2*a*c+2*b*c} cm².", "Four corner squares are wasted: 4 · {c}² = {=4*c*c} cm²."],
        ["Volumen {a} · {b} · {c} = {=a*b*c} cm³.", "Oben offen, also Fläche {=a*b+2*a*c+2*b*c} cm².", "Vier Eckquadrate fallen weg: 4 · {c}² = {=4*c*c} cm²."]),
      (v, f) => {
        const s = f.svg(320, 196), k = Math.min(200 / (v.a + 2 * v.c), 146 / (v.b + 2 * v.c)), A = v.a * k, Bk = v.b * k, C = v.c * k, x = 160 - A / 2 - C, y = 14;
        const par = [[x + C, y, A, C], [x, y + C, C, Bk], [x + C, y + C, A, Bk], [x + C + A, y + C, C, Bk], [x + C, y + C + Bk, A, C]];
        par.forEach(([px, py, w, h], i) => s.add(f.rect(px, py, w, h, i === 2 ? "liq2" : "liq"), f.rect(px, py, w, h, "ln")));
        s.add(et(f, x + C + A / 2, y + 2 * C + Bk + 13, v.a + " cm"), et(f, x - 7, y + C + Bk / 2, v.b + " cm", { a: "end" }), f.dimH(x + C + A, x + 2 * C + A, y + C + Bk + 12, "", true), et(f, x + 1.5 * C + A, y + C + Bk + 24, v.c + " cm"));
        return s;
      }),
    // --- küp kesitleri ---
    yargi({ a: { min: 3, max: 32 } }, [],
      son("Ayrıtı {a} cm olan bir küp veriliyor (şekilde taralı bölge, karşılıklı iki ayrıttan geçen düzlemin kesitidir).",
        "A cube of edge {a} cm is given (the shaded region in the figure is the section by the plane through two opposite edges).",
        "Gegeben ist ein Würfel mit Kante {a} cm (die schattierte Fläche ist der Schnitt mit der Ebene durch zwei gegenüberliegende Kanten)."),
      [B(`Taralı kesitin alanı ${sb("s1", "{=a*a}√2", "{=2*a*a}")} cm²'dir.`, `The shaded section has area ${sb("s1", "{=a*a}√2", "{=2*a*a}")} cm².`, `Die schattierte Schnittfläche hat den Inhalt ${sb("s1", "{=a*a}√2", "{=2*a*a}")} cm².`, "s1 == 1"),
        B(`Tabana paralel her kesit, alanı {=if(s2 == 1, a*a, a*a/2)} cm² olan bir karedir.`, `Every section parallel to the base is a square of area {=if(s2 == 1, a*a, a*a/2)} cm².`, `Jeder Schnitt parallel zur Grundfläche ist ein Quadrat mit Inhalt {=if(s2 == 1, a*a, a*a/2)} cm².`, "s2 == 1"),
        B(`Bir köşeye komşu üç köşeden geçen düzlemin kesiti, bir kenarı ${sb("s3", "{a}√2", "{a}√3")} cm olan eşkenar üçgendir.`, `The plane through the three vertices next to one corner cuts an equilateral triangle of side ${sb("s3", "{a}√2", "{a}√3")} cm.`, `Die Ebene durch die drei Nachbarecken einer Ecke schneidet ein gleichseitiges Dreieck mit Seite ${sb("s3", "{a}√2", "{a}√3")} cm.`, "s3 == 1")],
      L3(["Karşılıklı ayrıtlardan geçen kesit, kenarları {a} cm ve yüz köşegeni {a}√2 cm olan dikdörtgendir: alan {=a*a}√2 cm².", "Tabana paralel kesit tabanla eş karedir: alan {=a*a} cm².", "Üç komşu köşe arasındaki uzaklıklar yüz köşegeni {a}√2 cm'dir."],
        ["The section through opposite edges is a rectangle with sides {a} and the face diagonal {a}√2: area {=a*a}√2 cm².", "A section parallel to the base is congruent to it: area {=a*a} cm².", "The three vertices are a face diagonal {a}√2 cm apart."],
        ["Der Schnitt durch gegenüberliegende Kanten ist ein Rechteck mit Seiten {a} und Flächendiagonale {a}√2: Inhalt {=a*a}√2 cm².", "Ein Schnitt parallel zur Grundfläche ist ihr kongruent: {=a*a} cm².", "Die drei Ecken haben je den Abstand {a}√2 cm (Flächendiagonale)."]),
      (v, f) => {
        const s = f.svg(320, 190), e = 70 + Math.min(v.a, 20) * 3, d = e * 0.42, x = 160 - (e + d) / 2, y = 166;
        const P = [[x, y], [x + e, y], [x + e + d, y - d * 0.7], [x + d, y - d * 0.7]], U = P.map(([px, py]) => [px, py - e]);
        s.add(f.poly([P[0], P[2], U[2], U[0]], "liq"), f.polyline([P[0], P[1], P[2], U[2], U[3], U[0], P[0]], "ln"), f.polyline([U[0], U[1], U[2]], "ln"), f.line(P[1][0], P[1][1], U[1][0], U[1][1], "ln"), f.polyline([P[0], P[3], P[2]], "dash"), f.line(P[3][0], P[3][1], U[3][0], U[3][1], "dash"), f.line(P[0][0], P[0][1], P[2][0], P[2][1], "dash"), f.line(P[0][0], P[0][1], U[0][0], U[0][1], "ln"), f.line(U[0][0], U[0][1], U[2][0], U[2][1], "ln"));
        s.add(et(f, (P[0][0] + P[1][0]) / 2, y + 12, v.a + " cm"));
        return s;
      }),
    // --- suya batırılan küp ---
    yargi({ i: { min: 1, max: 12 }, p: kap(0), q: kap(1), e: kap(2), h0: { min: 5, max: 14 }, up: "e * e * e / (p * q)" }, ["h0 >= e", "h0 + up <= 20"],
      son("Taban ayrıtları {p} cm ve {q} cm olan dikdörtgenler prizması biçimli bir kapta {h0} cm yüksekliğinde su vardır. Ayrıtı {e} cm olan metal küp kaba tamamen batacak biçimde bırakılıyor ve su taşmıyor (şekil).",
        "A rectangular tank with base {p} cm × {q} cm holds water {h0} cm high. A metal cube of edge {e} cm is put in and sinks completely; nothing overflows (figure).",
        "Ein quaderförmiger Behälter mit Grundfläche {p} cm × {q} cm enthält {h0} cm hoch Wasser. Ein Metallwürfel mit Kante {e} cm sinkt ganz ein, nichts läuft über (Abbildung)."),
      [B(`Su yüksekliği {=if(s1 == 1, up, up*2):2} cm artar.`, `The water level rises by {=if(s1 == 1, up, up*2):2} cm.`, `Der Wasserstand steigt um {=if(s1 == 1, up, up*2):2} cm.`, "s1 == 1"),
        B(`Küp yerine ayrıtı {=2*e} cm olan bir küpün yerini değiştireceği su hacmi ${sb("s2", "8", "2")} katı olurdu.`, `A cube of edge {=2*e} cm would displace ${sb("s2", "8", "2")} times as much water.`, `Ein Würfel mit Kante {=2*e} cm würde die ${sb("s2", "8", "2")}-fache Wassermenge verdrängen.`, "s2 == 1"),
        B(`Kaptaki küpten sonra suyun hacmi ${sb("s3", "değişmemiştir; yalnız yüksekliği artmıştır", "{=e*e*e} cm³ artmıştır")}.`, `After the cube goes in, the volume of water ${sb("s3", "has not changed; only its height has", "has increased by {=e*e*e} cm³")}.`, `Nach dem Einlegen ${sb("s3", "ist das Wasservolumen unverändert, nur der Stand ist höher", "ist das Wasservolumen um {=e*e*e} cm³ gewachsen")}.`, "s3 == 1")],
      L3(["Küp {e}³ = {=e*e*e} cm³ su yer değiştirir; yükselme {=e*e*e} / ({p} · {q}) = {=up:2} cm.", "Ayrıt 2 katına çıkınca hacim 2³ = 8 katına çıkar.", "Küp suyu eklemez, yalnız yer değiştirir; su miktarı aynıdır."],
        ["The cube displaces {e}³ = {=e*e*e} cm³; rise {=e*e*e} / ({p} · {q}) = {=up:2} cm.", "Doubling the edge multiplies the volume by 2³ = 8.", "The cube adds no water; the amount of water is unchanged."],
        ["Der Würfel verdrängt {e}³ = {=e*e*e} cm³; Anstieg {=e*e*e} / ({p} · {q}) = {=up:2} cm.", "Doppelte Kante gibt 2³ = 8-faches Volumen.", "Der Würfel fügt kein Wasser hinzu; die Wassermenge bleibt."]),
      (v, f) => {
        const s = f.svg(320, 182), w = 170, x = 90, yb = 158, H = 130, su = (v.h0 / 22) * H, ke = Math.max(26, (v.e / v.p) * w * 0.55);
        s.add(f.rect(x, yb - su, w, su, "liq"), f.polyline([[x, yb - H], [x, yb], [x + w, yb], [x + w, yb - H]], "ln thick"), f.rect(x + w / 2 - ke / 2, yb - ke - 2, ke, ke, "obj"), f.rect(x + w / 2 - ke / 2, yb - ke - 2, ke, ke, "ln"));
        s.add(f.arrow(x + w / 2, yb - H - 2, x + w / 2, yb - su - 6, "plot"), f.dimV(x - 18, yb - su, yb, v.h0 + " cm", true), et(f, x + w / 2, yb + 14, L(f, "taban: ", "base: ", "Boden: ") + v.p + " cm × " + v.q + " cm"), et(f, x + w / 2 + ke / 2 + 8, yb - ke / 2 - 2, v.e + " cm", { a: "start" }));
        return s;
      }),
    // --- dikdörtgeni iki kenar etrafında döndürme ---
    yargi({ a: { min: 3, max: 9 }, b: { min: 2, max: 8 } }, ["a != b"],
      son("Kenar uzunlukları |AB| = {a} cm ve |AD| = {b} cm olan ABCD dikdörtgeni önce [AB] kenarı, sonra [AD] kenarı etrafında 360° döndürülerek iki silindir elde ediliyor (şekil). (π = 3 alınız.)",
        "Rectangle ABCD with |AB| = {a} cm and |AD| = {b} cm is turned through 360° first about side [AB], then about side [AD], giving two cylinders (figure). (Take π = 3.)",
        "Das Rechteck ABCD mit |AB| = {a} cm und |AD| = {b} cm wird erst um die Seite [AB], dann um [AD] um 360° gedreht; es entstehen zwei Zylinder (Abbildung). (Nimm π = 3.)"),
      [B(`[AB] etrafında döndürmeyle oluşan cismin hacmi {=if(s1 == 1, 3*b*b*a, 3*a*a*b)} cm³'tür.`, `Turning about [AB] gives a solid of volume {=if(s1 == 1, 3*b*b*a, 3*a*a*b)} cm³.`, `Die Drehung um [AB] ergibt ein Volumen von {=if(s1 == 1, 3*b*b*a, 3*a*a*b)} cm³.`, "s1 == 1"),
        B(`İki silindirin yanal alanları ${sb("s2", "birbirine eşittir", "birbirinden farklıdır")}.`, `The curved surface areas of the two cylinders are ${sb("s2", "equal", "different")}.`, `Die Mantelflächen der beiden Zylinder sind ${sb("s2", "gleich", "verschieden")}.`, "s2 == 1"),
        B(`[AD] etrafında döndürmeyle oluşan silindirin taban alanı {=if(s3 == 1, 3*a*a, 3*b*b)} cm²'dir.`, `The cylinder from turning about [AD] has base area {=if(s3 == 1, 3*a*a, 3*b*b)} cm².`, `Der Zylinder aus der Drehung um [AD] hat die Grundfläche {=if(s3 == 1, 3*a*a, 3*b*b)} cm².`, "s3 == 1")],
      L3(["[AB] etrafında: yarıçap {b}, yükseklik {a}; hacim 3 · {=b*b} · {a} = {=3*b*b*a} cm³.", "Her iki yanal alan 2 · 3 · {a} · {b} = {=6*a*b} cm² olur.", "[AD] etrafında yarıçap {a} cm; taban alanı 3 · {=a*a} = {=3*a*a} cm²."],
        ["About [AB]: radius {b}, height {a}; volume {=3*b*b*a} cm³.", "Both curved areas are 2 · 3 · {a} · {b} = {=6*a*b} cm².", "About [AD] the radius is {a} cm; base area {=3*a*a} cm²."],
        ["Um [AB]: Radius {b}, Höhe {a}; Volumen {=3*b*b*a} cm³.", "Beide Mantelflächen sind 2 · 3 · {a} · {b} = {=6*a*b} cm².", "Um [AD] ist der Radius {a} cm; Grundfläche {=3*a*a} cm²."]),
      (v, f) => {
        const s = f.svg(320, 160), k = 90 / Math.max(v.a, v.b), w = v.a * k, h = v.b * k, x = 160 - w / 2, y = 34;
        s.add(f.rect(x, y, w, h, "liq"), f.rect(x, y, w, h, "ln"), f.line(x - 34, y + h, x + w + 34, y + h, "dash"), f.line(x, y - 22, x, y + h + 30, "dash"));
        s.add(et(f, x - 8, y + h + 13, "A"), et(f, x + w + 8, y + h + 13, "B"), et(f, x + w + 8, y - 6, "C"), et(f, x - 8, y - 6, "D"), et(f, x + w / 2, y + h + 15, v.a + " cm"), et(f, x + w + 8, y + h / 2, v.b + " cm", { a: "start" }));
        return s;
      }),
  ];
  QB.add({ subject: "matematik", grade: 10, type: "statements", id: "mat-10-kati-yargi-bes", topic: "mat-kati", level: 2, ...KY[0], scenarios: [{}, ...KY.slice(1)] });

  // ---------- 3) İki değişkenli veri yargıları ----------
  // yanlış yargıdaki sayı: doğru değerin bir fazlası ya da eksiği
  const BOZ = "if(say >= 3, say - 1, say + 1)";
  const tablo = (f, s, x, y, w, rows) => s.add(f.table(x, y, w, 26, rows));
  const sutunlar = (f, s, gruplar, ymax, adim) => {
    const y0 = 150, Y = (y) => y0 - (y / ymax) * 120;
    s.add(f.line(44, y0, 308, y0, "ln"), f.line(44, y0, 44, 20, "ln"));
    for (let y = adim; y <= ymax; y += adim) s.add(f.line(44, Y(y), 308, Y(y), "dash"), f.text(38, Y(y), String(y), { size: 10, a: "end" }));
    gruplar.forEach(([ad, v1, v2], i) => { const x = 74 + i * 120; kutu(f, s, x, Y(v1), 28, y0 - Y(v1), "liq"); kutu(f, s, x + 34, Y(v2), 28, y0 - Y(v2), "liq2"); s.add(et(f, x + 31, y0 + 15, ad)); });
  };
  const VY = [
    // --- iki yönlü tablo: satır yüzdeleri ---
    yargi({ n1: { values: [40, 60, 80] }, n2: { values: [20, 40, 60] }, p: { values: [50, 60, 70, 75, 80] }, r: { values: [30, 40, 45, 50] }, a: "n1 * p / 100", c: "n2 * r / 100" }, ["a == round(a)", "c == round(c)", "p > r + 5", "round(100 * a / (a + c)) != p"],
      son("Bir okulda {=n1+n2} öğrenciye kahvaltı yapıp yapmadığı ve derste dikkat düzeyi sorulmuş, sonuçlar tabloya yazılmıştır.",
        "A school asked {=n1+n2} students whether they have breakfast and how attentive they are in class; the table shows the results.",
        "An einer Schule wurden {=n1+n2} Schüler nach Frühstück und Aufmerksamkeit befragt; die Tabelle zeigt die Ergebnisse."),
      [B(`Kahvaltı yapanların %{=if(s1 == 1, p, round(100*a/(a+c)))} kadarının dikkat düzeyi yüksektir.`, `{=if(s1 == 1, p, round(100*a/(a+c)))}% of those who have breakfast are highly attentive.`, `{=if(s1 == 1, p, round(100*a/(a+c)))} % der Frühstückenden sind sehr aufmerksam.`, "s1 == 1"),
        B(`Dikkati yüksek olanlar ile dikkati düşük olanların sayıları arasındaki fark ${sb("s2", "{=abs(2*a + 2*c - n1 - n2)}", "{=abs(2*a + 2*c - n1 - n2) + 4}")} olur.`, `The numbers of highly and less attentive students differ by ${sb("s2", "{=abs(2*a + 2*c - n1 - n2)}", "{=abs(2*a + 2*c - n1 - n2) + 4}")}.`, `Die Zahlen der sehr und wenig aufmerksamen Schüler unterscheiden sich um ${sb("s2", "{=abs(2*a + 2*c - n1 - n2)}", "{=abs(2*a + 2*c - n1 - n2) + 4}")}.`, "s2 == 1"),
        B(`Veriye göre kahvaltı ile dikkat düzeyi arasında ilişki ${sb("s3", "vardır; yüksek dikkat oranı iki satırda farklıdır", "yoktur; yüksek dikkat oranı iki satırda aynıdır")}.`, `According to the data, breakfast and attention are ${sb("s3", "associated; the share of high attention differs between the rows", "not associated; the share of high attention is the same in both rows")}.`, `Laut Daten ${sb("s3", "hängen Frühstück und Aufmerksamkeit zusammen; der Anteil hoher Aufmerksamkeit ist in den Zeilen verschieden", "hängen sie nicht zusammen; der Anteil hoher Aufmerksamkeit ist in beiden Zeilen gleich")}.`, "s3 == 1")],
      L3(["Kahvaltı yapanlarda yüksek dikkat {a} / {n1} = %{p}.", "Yüksek toplam {=a+c}, düşük toplam {=n1+n2-a-c}; fark {=abs(2*a+2*c-n1-n2)}.", "Kahvaltı yapmayanlarda oran %{r}; %{p} değerinden farklı olduğu için ilişki vardır."],
        ["Among breakfast eaters high attention is {a} / {n1} = {p}%.", "High total {=a+c}, low total {=n1+n2-a-c}; difference {=abs(2*a+2*c-n1-n2)}.", "Without breakfast the share is {r}%, different from {p}%, so they are associated."],
        ["Unter den Frühstückenden ist der Anteil {a} / {n1} = {p} %.", "Summe hoch {=a+c}, niedrig {=n1+n2-a-c}; Differenz {=abs(2*a+2*c-n1-n2)}.", "Ohne Frühstück ist der Anteil {r} %, anders als {p} %, also besteht ein Zusammenhang."]),
      (v, f) => {
        const s = f.svg(320, 96);
        tablo(f, s, 4, 6, [112, 100, 100], [["", L(f, "Dikkat yüksek", "High", "Hoch"), L(f, "Dikkat düşük", "Low", "Niedrig")], [L(f, "Kahvaltı var", "Breakfast", "Frühstück"), v.a, v.n1 - v.a], [L(f, "Kahvaltı yok", "No breakfast", "Ohne"), v.c, v.n2 - v.c]]);
        return s;
      }),
    // --- eğilim doğrusu ---
    yargi({ m: { values: [2, 3, 4, 5] }, n: { min: 2, max: 8 }, x0: { min: 6, max: 9 }, e1: { values: [-2, 2] }, e2: { values: [-2, 2] }, e3: { values: [-2, 2] }, e4: { values: [-2, 2] }, e5: { values: [-2, 2] }, say: "(e1 + 2) / 4 + (e2 + 2) / 4 + (e3 + 2) / 4 + (e4 + 2) / 4 + (e5 + 2) / 4" }, ["say > 0", "say < 5"],
      son("Bir fidanlıkta beş fidanın boyu, dikimden sonraki hafta sayısına göre serpme grafiğinde gösterilmiş ve eğilim doğrusu y = {m}x + {n} çizilmiştir (y boy, cm; x hafta).",
        "A scatter plot shows the height of five seedlings against weeks since planting, with the trend line y = {m}x + {n} (y in cm, x in weeks).",
        "Ein Streudiagramm zeigt die Höhe von fünf Setzlingen nach Wochen seit der Pflanzung mit der Trendgeraden y = {m}x + {n} (y in cm, x in Wochen)."),
      [B(`Doğruya göre {x0}. haftada bir fidanın tahmini boyu {=if(s1 == 1, m*x0 + n, m*x0 - n)} cm'dir.`, `By the line, a seedling is estimated to be {=if(s1 == 1, m*x0 + n, m*x0 - n)} cm in week {x0}.`, `Laut Gerade ist ein Setzling in Woche {x0} etwa {=if(s1 == 1, m*x0 + n, m*x0 - n)} cm hoch.`, "s1 == 1"),
        B(`Grafikte doğrunun üstünde kalan tam {=if(s2 == 1, say, ${BOZ})} fidan vardır.`, `Exactly {=if(s2 == 1, say, ${BOZ})} seedlings lie above the line.`, `Genau {=if(s2 == 1, say, ${BOZ})} Setzlinge liegen oberhalb der Geraden.`, "s2 == 1"),
        B(`Doğruya göre fidan boyu haftada ortalama {=if(s3 == 1, m, n)} cm artar.`, `By the line, height grows by {=if(s3 == 1, m, n)} cm per week on average.`, `Laut Gerade wächst die Höhe im Mittel um {=if(s3 == 1, m, n)} cm je Woche.`, "s3 == 1 || m == n")],
      L3(["x = {x0} için y = {m} · {x0} + {n} = {=m*x0+n} cm.", "Grafikte doğrunun üstünde {say} nokta vardır.", "Eğim {m}: haftada {m} cm artış ({n} başlangıç değeridir)."],
        ["For x = {x0}: y = {m} · {x0} + {n} = {=m*x0+n} cm.", "{say} points lie above the line.", "The slope {m} is the weekly growth ({n} is the starting value)."],
        ["Für x = {x0}: y = {m} · {x0} + {n} = {=m*x0+n} cm.", "{say} Punkte liegen über der Geraden.", "Die Steigung {m} ist der Wochenzuwachs ({n} ist der Startwert)."]),
      (v, f) => {
        const s = f.svg(320, 196), es = [v.e1, v.e2, v.e3, v.e4, v.e5], ymax = v.m * 6 + v.n, k = duzlem(f, s, 0, 6, 0, ymax, { y0: 28, h: 134, xad: L(f, "hafta", "week", "Woche"), yad: "cm" });
        s.add(f.line(k.X(0), k.Y(v.n), k.X(5.6), k.Y(v.m * 5.6 + v.n), "plot"));
        es.forEach((e, i) => nokta(f, s, k.P(i + 1, v.m * (i + 1) + v.n + e)));
        for (let i = 1; i <= 5; i++) s.add(f.text(k.X(i), k.Y(0) + 13, String(i), { size: 10 }));
        s.add(et(f, k.X(0) - 8, k.Y(v.n), String(v.n), { a: "end" }), et(f, k.X(4.6), k.Y(v.m * 4.6 + v.n) - 30, "y = " + v.m + "x + " + v.n, { a: "end" }));
        return s;
      }),
    // --- %100 yığılmış sütun: farklı büyüklükte gruplar ---
    yargi({ N1: { values: [100, 120, 200] }, N2: { values: [40, 60, 80] }, p: { values: [20, 25, 30, 40] }, q: { values: [45, 50, 60, 70, 75] }, a: "N1 * p / 100", c: "N2 * q / 100", yz: "round(100 * (a + c) / (N1 + N2))", ort: "(p + q) / 2" }, ["a == round(a)", "c == round(c)", "a != c", "abs(yz - ort) >= 2", "abs(100 * (a + c) / (N1 + N2) - yz) < 0.001"],
      son("Bir spor merkezine yeni başlayan {N1} yetişkin ile {N2} gence yüzme dersine yazılıp yazılmadığı sorulmuştur. Grafik her grup için yazılan ve yazılmayanların yüzdesini gösterir.",
        "A sports centre asked {N1} adults and {N2} teenagers whether they joined a swimming class. The chart shows the percentages per group.",
        "Ein Sportzentrum fragte {N1} Erwachsene und {N2} Jugendliche, ob sie einen Schwimmkurs belegen. Das Diagramm zeigt die Anteile je Gruppe."),
      [B(`Yüzme dersine yazılan gençlerin sayısı {=if(s1 == 1, c, q)} olur.`, `{=if(s1 == 1, c, q)} teenagers joined the class.`, `{=if(s1 == 1, c, q)} Jugendliche belegen den Kurs.`, "s1 == 1"),
        B(`Yazılan yetişkin sayısı yazılan genç sayısından ${sb("s2", "{if:a > c|fazladır|azdır}", "{if:a > c|azdır|fazladır}")}.`, `The number of adults who joined is ${sb("s2", "{if:a > c|greater|smaller}", "{if:a > c|smaller|greater}")} than the number of teenagers.`, `Die Zahl der angemeldeten Erwachsenen ist ${sb("s2", "{if:a > c|größer|kleiner}", "{if:a > c|kleiner|größer}")} als die der Jugendlichen.`, "s2 == 1"),
        B(`Tüm başlayanların %{=if(s3 == 1, yz, ort)} kadarı yüzme dersine yazılmıştır.`, `{=if(s3 == 1, yz, ort)}% of all newcomers joined the class.`, `{=if(s3 == 1, yz, ort)} % aller Neulinge belegen den Kurs.`, "s3 == 1")],
      L3(["Gençlerde yazılan {N2} · {q} / 100 = {c} kişi.", "Yetişkinlerde {N1} · {p} / 100 = {a} kişi.", "Toplam oran ({a} + {c}) / {=N1+N2} = %{yz}; yüzdelerin ortalaması değildir."],
        ["Teenagers: {N2} · {q} / 100 = {c}.", "Adults: {N1} · {p} / 100 = {a}.", "Overall share ({a} + {c}) / {=N1+N2} = {yz}%, not the average of the percentages."],
        ["Jugendliche: {N2} · {q} / 100 = {c}.", "Erwachsene: {N1} · {p} / 100 = {a}.", "Gesamtanteil ({a} + {c}) / {=N1+N2} = {yz} %, nicht der Mittelwert der Prozente."]),
      (v, f) => {
        const s = f.svg(320, 176);
        [[L(f, "Yetişkin", "Adults", "Erwachsene"), v.p, 76], [L(f, "Genç", "Teens", "Jugend"), v.q, 186]].forEach(([ad, p, x]) => {
          const h = 120, yb = 150, y1 = yb - (p * h) / 100;
          kutu(f, s, x, y1, 56, yb - y1, "liq"); kutu(f, s, x, yb - h, 56, y1 - (yb - h), "obj");
          s.add(et(f, x + 28, (y1 + yb) / 2, "%" + p), et(f, x + 28, (yb - h + y1) / 2, "%" + (100 - p)), et(f, x + 28, 165, ad));
        });
        kutu(f, s, 76, 6, 12, 12, "liq"); kutu(f, s, 186, 6, 12, 12, "obj");
        s.add(f.text(96, 12, L(f, "yazıldı", "joined", "ja"), { size: 10, a: "start" }), f.text(206, 12, L(f, "yazılmadı", "no", "nein"), { size: 10, a: "start" }));
        return s;
      }),
    // --- kümeli sütun: iki okul ---
    yargi({ a: { values: [30, 45, 60] }, b: { values: [20, 30, 40] }, k: { values: [2, 3, 4] }, c: { values: [10, 20, 30] }, d: "c * k", say: "a + c" }, ["a != d", "a / (a + b) != c / (c + d)", "(100 * a) % (a + b) == 0"],
      son("İki okulda öğrencilerin okula otobüsle mi yürüyerek mi geldiği sorulmuş, sayılar sütun grafiğinde verilmiştir.",
        "Students of two schools were asked whether they come by bus or on foot; the chart gives the numbers.",
        "An zwei Schulen wurde gefragt, ob man mit dem Bus oder zu Fuß kommt; das Diagramm zeigt die Anzahlen."),
      [B(`A okulunda ankete katılanların %{=if(s1 == 1, 100*a/(a+b), round(100*a/(a+c)))} kadarı otobüsle gelmektedir.`, `{=if(s1 == 1, 100*a/(a+b), round(100*a/(a+c)))}% of the students asked at school A come by bus.`, `{=if(s1 == 1, 100*a/(a+b), round(100*a/(a+c)))} % der Befragten von Schule A kommen mit dem Bus.`, "s1 == 1 || round(100*a/(a+c)) == 100*a/(a+b)"),
        B(`İki okulda toplam {=if(s2 == 1, a+c, a+b)} öğrenci otobüsle gelmektedir.`, `{=if(s2 == 1, a+c, a+b)} students of the two schools together come by bus.`, `{=if(s2 == 1, a+c, a+b)} Schüler beider Schulen zusammen kommen mit dem Bus.`, "s2 == 1 || b == c"),
        B(`Otobüsle gelenlerin oranı ${sb("s3", "{if:a * (c + d) > c * (a + b)|A|B}", "{if:a * (c + d) > c * (a + b)|B|A}")} okulunda daha büyüktür.`, `The share of bus users is larger at school ${sb("s3", "{if:a * (c + d) > c * (a + b)|A|B}", "{if:a * (c + d) > c * (a + b)|B|A}")}.`, `Der Anteil der Busnutzer ist an Schule ${sb("s3", "{if:a * (c + d) > c * (a + b)|A|B}", "{if:a * (c + d) > c * (a + b)|B|A}")} größer.`, "s3 == 1")],
      L3(["A okulu: otobüs {a}, yürüyen {b}; otobüs oranı {a} / {=a+b}.", "Otobüsle gelen toplam {a} + {c} = {=a+c}.", "B okulu: oran {c} / {=c+d}; oranları karşılaştırınız."],
        ["School A: bus {a}, on foot {b}; bus share {a} / {=a+b}.", "Bus users altogether {a} + {c} = {=a+c}.", "School B: share {c} / {=c+d}; compare the shares."],
        ["Schule A: Bus {a}, zu Fuß {b}; Anteil {a} / {=a+b}.", "Busnutzer zusammen {a} + {c} = {=a+c}.", "Schule B: Anteil {c} / {=c+d}; Anteile vergleichen."]),
      (v, f) => {
        const s = f.svg(320, 196), ymax = Math.ceil(Math.max(v.a, v.b, v.c, v.d) / 20) * 20;
        sutunlar(f, s, [[L(f, "A okulu", "School A", "Schule A"), v.a, v.b], [L(f, "B okulu", "School B", "Schule B"), v.c, v.d]], ymax, ymax > 60 ? 20 : 10);
        kutu(f, s, 74, 178, 11, 11, "liq"); kutu(f, s, 190, 178, 11, 11, "liq2");
        s.add(f.text(90, 184, L(f, "otobüs", "bus", "Bus"), { size: 10, a: "start" }), f.text(206, 184, L(f, "yürüyen", "on foot", "zu Fuß"), { size: 10, a: "start" }));
        return s;
      }),
    // --- üç seçenekli tablo ---
    yargi({ a: { values: [10, 15, 20] }, b: { values: [25, 30, 35] }, c: { values: [5, 10, 15] }, d: { values: [20, 30, 35] }, e: { values: [15, 20, 25] }, g: { values: [5, 10, 15] }, say: "a + d" }, ["a + b + c == d + e + g", "b != e", "a != b", "d != e"],
      son("Bir kütüphane, iki yaş grubundan eşit sayıda üyeye en çok hangi türü ödünç aldıklarını sormuş, sonuçları tabloya yazmıştır.",
        "A library asked equally many members of two age groups which genre they borrow most; the table shows the answers.",
        "Eine Bibliothek befragte gleich viele Mitglieder zweier Altersgruppen nach dem meistentliehenen Genre; die Tabelle zeigt die Antworten."),
      [B(`Gençlerin en çok tercih ettiği tür ${sb("s1", "{if:max(a, max(b, c)) == a|roman|{if:max(a, max(b, c)) == b|bilim|tarih}}", "{if:max(a, max(b, c)) == a|bilim|{if:max(a, max(b, c)) == b|tarih|roman}}")} kitaplarıdır.`, `The most popular genre among the young is ${sb("s1", "{if:max(a, max(b, c)) == a|novels|{if:max(a, max(b, c)) == b|science|history}}", "{if:max(a, max(b, c)) == a|science|{if:max(a, max(b, c)) == b|history|novels}}")}.`, `Das beliebteste Genre der Jungen ${sb("s1", "{if:max(a, max(b, c)) == a|sind Romane|{if:max(a, max(b, c)) == b|ist Wissenschaft|ist Geschichte}}", "{if:max(a, max(b, c)) == a|ist Wissenschaft|{if:max(a, max(b, c)) == b|ist Geschichte|sind Romane}}")}.`, "s1 == 1"),
        B(`Her gruptaki üye sayısı {=if(s2 == 1, a+b+c, a+b+c+d+e+g)} olur.`, `Each group has {=if(s2 == 1, a+b+c, a+b+c+d+e+g)} members.`, `Jede Gruppe hat {=if(s2 == 1, a+b+c, a+b+c+d+e+g)} Mitglieder.`, "s2 == 1"),
        B(`Roman tercih edenlerin yaklaşık %{=if(s3 == 1, round(100*a/(a+d)), round(100*a/(a+b+c)))} kadarı gençtir.`, `About {=if(s3 == 1, round(100*a/(a+d)), round(100*a/(a+b+c)))}% of the novel readers are young.`, `Etwa {=if(s3 == 1, round(100*a/(a+d)), round(100*a/(a+b+c)))} % der Romanleser sind jung.`, "s3 == 1 || round(100*a/(a+b+c)) == round(100*a/(a+d))")],
      L3(["Gençler satırında en büyük sayıyı bulunuz.", "Satır toplamı {a} + {b} + {c} = {=a+b+c}.", "Romanı seçen {=a+d} üyenin {a} tanesi gençtir: %{=round(100*a/(a+d))}."],
        ["Look for the largest number in the row of the young.", "Row total {a} + {b} + {c} = {=a+b+c}.", "Of the {=a+d} novel readers {a} are young: {=round(100*a/(a+d))}%."],
        ["Suche die größte Zahl in der Zeile der Jungen.", "Zeilensumme {a} + {b} + {c} = {=a+b+c}.", "Von {=a+d} Romanlesern sind {a} jung: {=round(100*a/(a+d))} %."]),
      (v, f) => {
        const s = f.svg(320, 96);
        tablo(f, s, 4, 6, [86, 76, 76, 76], [["", L(f, "Roman", "Novel", "Roman"), L(f, "Bilim", "Science", "Wissen"), L(f, "Tarih", "History", "Geschichte")], [L(f, "Genç", "Young", "Jung"), v.a, v.b, v.c], [L(f, "Yetişkin", "Adult", "Erwachsen"), v.d, v.e, v.g]]);
        return s;
      }),
  ];
  QB.add({ subject: "matematik", grade: 10, type: "statements", id: "mat-10-veri-yargi-bes", topic: "mat-veri", level: 2, ...VY[0], scenarios: [{}, ...VY.slice(1)] });
})();
