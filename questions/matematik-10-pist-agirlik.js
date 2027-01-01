// MATEMATİK · 10. sınıf (Maarif MAT.10 Çember ve daire, MAT.10 Üçgenler): koşu pisti, saat ve daire diliminde yay
// uzunluğu ve alan; üçgenin ağırlık merkezi (şekilli) (#269). Kalıplar TYT'de çıkar; Maarif eşlemesi
// _mufredat-matematik.js'te. Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje
// için özgün olarak yazılmıştır. Cevaplar kodla hesaplanır; tools/solvers-matematik-10-pist-agirlik.js çevre ve alanları
// π = 3 alarak parça parça toplayarak, ağırlık merkezini köşe koordinatlarından ve alanları ayakkabı bağı formülüyle
// hesaplar.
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
  // koşu pisti: düz kısım L, yarıçap r; o.serit: dış şerit genişliği; o.dolu: iç alan taralı
  const pist = (f, L, r, o = {}) => {
    const k = Math.min(160 / L, 70 / (r + (o.serit || 0))), s = f.svg(320, 190), cx = 160, cy = 92, l = (L * k) / 2;
    const yol = (R, cls) => s.add(f.path(`M${cx - l},${cy - R} L${cx + l},${cy - R} A${R},${R} 0 0 1 ${cx + l},${cy + R} L${cx - l},${cy + R} A${R},${R} 0 0 1 ${cx - l},${cy - R} Z`, cls));
    if (o.serit) { yol((r + o.serit) * k, "liq2"); yol((r + o.serit) * k, "ln"); }
    yol(r * k, o.dolu || o.serit ? "liq" : "obj"); yol(r * k, "ln");
    s.add(f.line(cx - l, cy, cx - l - r * k, cy, "dash"), f.text(cx - l - (r * k) / 2, cy - 8, o.etR || "r = " + r + " m", { size: 11, halo: true }));
    s.add(f.text(cx, cy - r * k - (o.serit ? o.serit * k + 10 : 10), L + " m", { size: 12, halo: true }));
    if (o.alt) s.add(f.text(160, 182, o.alt, { size: 12, cls: "mut" }));
    return s;
  };
  // saat: yelkovan uzunluğu r, t dakikalık yay
  const saat = (f, r, t) => {
    const s = f.svg(240, 220), cx = 120, cy = 106, R = 84, a2 = (-90 + 6 * t) * (Math.PI / 180);
    s.add(f.circle(cx, cy, R + 8, "obj"), f.circle(cx, cy, R + 8, "ln"));
    for (let i = 0; i < 12; i++) { const a = (i * 30 * Math.PI) / 180; s.add(f.line(cx + (R + 2) * Math.sin(a), cy - (R + 2) * Math.cos(a), cx + (R + 7) * Math.sin(a), cy - (R + 7) * Math.cos(a))); }
    const P2 = [cx + R * Math.cos(a2), cy + R * Math.sin(a2)];
    s.add(f.path(`M${cx},${cy - R} A${R},${R} 0 ${t > 30 ? 1 : 0} 1 ${P2[0].toFixed(1)},${P2[1].toFixed(1)}`, "acc"));
    s.add(f.line(cx, cy, cx, cy - R, "dash"), f.line(cx, cy, P2[0], P2[1], "ln thick"), f.dot(cx, cy, 3), f.text(cx - 6, cy - R / 2, r + " cm", { size: 11, a: "end", halo: true }));
    s.add(f.text(cx, 214, t + f.et(" dakika", " minutes", " Minuten"), { size: 12, cls: "mut" }));
    return s;
  };

  const SEKIL = {
    "mat-10-pist-yay": [
      (v, f) => pist(f, v.L, v.r),
      (v, f) => pist(f, v.L, v.r, { dolu: true, alt: f.et("Pistin içindeki alan = ?", "area inside the track = ?", "Fläche innerhalb der Bahn = ?") }),
      (v, f) => pist(f, v.L, v.r, { serit: v.w, alt: f.et("şerit genişliği ", "lane width ", "Bahnbreite ") + v.w + " m" }),
      (v, f) => saat(f, v.r, v.t),
      (v, f) => f.geoSahne({ noktalar: { O: [0, 0], _A: [v.r, 0], _B: [v.r * Math.cos((v.al * Math.PI) / 180), v.r * Math.sin((v.al * Math.PI) / 180)] }, dilimler: [{ m: "O", r: v.r, a1: 0, a2: v.al }], kenarlar: [["O", "_A"], ["O", "_B"]], cemberler: [{ m: "O", r: v.r }], acilar: [{ k: ["_A", "O", "_B"], et: v.al + "°", r: 0.4 * v.r }], konum: { O: [-12, 8] }, etiket: [{ s: ["O", "_A"], et: v.r + " cm", taraf: -1 }], w: 260, h: 230 }),
    ],
    "mat-10-agirlik-merkezi": [
      (v, f) => f.geoSahne({ noktalar: { _A: [v.x1, v.y1], _B: [v.x2, v.y2], _C: [v.x3, v.y3] }, dolgu: [["_A", "_B", "_C"]], kenarlar: [["_A", "_B"], ["_B", "_C"], ["_C", "_A"]], isaret: ["_A", "_B", "_C"], eksen: { xmin: -1, xmax: 10, ymin: -1, ymax: 9.5 }, yazi: [{ p: [v.x1 - 0.6, v.y1 + 0.7], et: "A(" + v.x1 + ", " + v.y1 + ")" }, { p: [v.x2 + 0.6, v.y2 + 0.7], et: "B(" + v.x2 + ", " + v.y2 + ")" }, { p: [v.x3, v.y3 + 0.8], et: "C(" + v.x3 + ", " + v.y3 + ")" }], w: 270, h: 250 }),
      (v, f) => f.geoSahne({ noktalar: { _A: [v.x1, v.y1], _B: [v.x2, v.y2], _G: [v.gx, v.gy], _C: [3 * v.gx - v.x1 - v.x2, 3 * v.gy - v.y1 - v.y2] }, kenarlar: [["_A", "_B"], { s: ["_B", "_C"], kesik: true }, { s: ["_A", "_C"], kesik: true }], isaret: ["_A", "_B", "_G"], eksen: { xmin: -1, xmax: 9, ymin: -1, ymax: 9 }, yazi: [{ p: [v.x1 + 0.4, v.y1 - 0.7], et: "A(" + v.x1 + ", " + v.y1 + ")" }, { p: [v.x2 + 0.4, v.y2 - 0.7], et: "B(" + v.x2 + ", " + v.y2 + ")" }, { p: [v.gx + 1.4, v.gy - 0.2], et: "G(" + v.gx + ", " + v.gy + ")" }, { p: [3 * v.gx - v.x1 - v.x2, 3 * v.gy - v.y1 - v.y2 + 0.6], et: "C = ?" }], w: 270, h: 250 }),
      (v, f) => f.geoSahne({ noktalar: { A: [0, 0], B: [v.b, 0], C: [v.c, v.h], G: [(v.b + v.c) / 3, v.h / 3] }, dolgu: [{ p: ["A", "B", "G"], cls: "liq2" }], kenarlar: [["A", "B"], ["B", "C"], ["C", "A"], { s: ["A", "G"], kesik: true }, { s: ["B", "G"], kesik: true }], etiket: [{ s: ["A", "B"], et: String(v.b) }], yazi: [{ p: [v.c + 0.4, v.h / 2 + 0.6], et: "h = " + v.h }], w: 280, h: 220 }),
      (v, f) => { const D = [(v.b + v.c) / 2, v.h / 2], G = [(v.b + v.c) / 3, v.h / 3]; return f.geoSahne({ noktalar: { A: [0, 0], B: [v.b, 0], C: [v.c, v.h], D, G }, kenarlar: [["A", "B"], ["B", "C"], ["C", "A"], { s: ["A", "D"], kesik: true }], esit: [{ s: ["B", "D"], n: 1 }, { s: ["D", "C"], n: 1 }], konum: { G: [6, 14] }, etiket: [{ s: ["A", "D"], et: "|AD| = " + v.m, taraf: -1 }], w: 280, h: 220 }); },
      (v, f) => f.geoSahne({ noktalar: { A: [0, 0], B: [v.b, 0], C: [v.c, v.h], G: [(v.b + v.c) / 3, v.h / 3], _K: [(v.b + v.c) / 3, 0] }, kenarlar: [["A", "B"], ["B", "C"], ["C", "A"], { s: ["G", "_K"], kesik: true }], acilar: [{ k: ["B", "_K", "G"], dik: true }], konum: { G: [0, -14] }, yazi: [{ p: [(v.b + v.c) / 3 + 0.45, v.h / 6], et: "?" }, { p: [v.b / 2, -1.6], et: f.et("C ile AB arası: ", "from C to AB: ", "von C bis AB: ") + v.h }], w: 280, h: 230 }),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 10, ...t }));

  // ---------- 1) Pist, saat ve dilim ----------
  const PS = { L: { values: [40, 50, 60, 80, 90, 100] }, r: { values: [10, 15, 20, 25, 30] } };
  add({
    id: "mat-10-pist-yay", topic: "mat-geometri", level: 2,
    ...K({ ...PS, x: "2 * L + 6 * r", d1: "2 * L + 3 * r", d2: "L + 6 * r", d3: "2 * L + 12 * r", d4: "2 * (L + r)" }, [],
      T("Şekildeki koşu pisti, uzunluğu {L} m olan iki düz kısım ile yarıçapı {r} m olan iki yarım çemberden oluşur. Pistin bir turu kaç metredir? (π = 3 alınız.)",
        "The running track has two straight parts of {L} m and two semicircles of radius {r} m. How many metres is one lap? (Take π = 3.)",
        "Die Laufbahn besteht aus zwei geraden Stücken von {L} m und zwei Halbkreisen mit Radius {r} m. Wie viele Meter ist eine Runde? (π = 3)"),
      S(["İki yarım çember birlikte bir tam çember eder: 2 · π · {r} = 6 · {r} = {=6*r} m.", "Düz kısımlar: 2 · {L} = {=2*L} m.", "Bir tur = {=2*L} + {=6*r} = {x} m."],
        ["Two semicircles make one full circle: 2 · π · {r} = 6 · {r} = {=6*r} m.", "Straight parts: 2 · {L} = {=2*L} m.", "One lap = {=2*L} + {=6*r} = {x} m."],
        ["Zwei Halbkreise ergeben einen Vollkreis: 2 · π · {r} = 6 · {r} = {=6*r} m.", "Geraden: 2 · {L} = {=2*L} m.", "Eine Runde = {=2*L} + {=6*r} = {x} m."]), { unit: "m" }),
    // Kurgular: pistin çevresi, iç alan, şeritler arası fark, yelkovanın ucu, daire dilimi alanı
    scenarios: [
      {},
      K({ ...PS, x: "2 * L * r + 3 * r * r", d1: "2 * L * r", d2: "2 * L * r + 6 * r * r", d3: "L * r + 3 * r * r", d4: "2 * L + 6 * r" }, [],
        T("Şekildeki pistin düz kısımları {L} m, uçlardaki yarım çemberlerin yarıçapı {r} m'dir. Pistin çevrelediği bölgenin alanı kaç m²'dir? (π = 3 alınız.)",
          "The track's straight parts are {L} m and the semicircles at the ends have radius {r} m. What is the area enclosed by the track in m²? (Take π = 3.)",
          "Die Geraden der Bahn sind {L} m lang, die Halbkreise an den Enden haben den Radius {r} m. Wie groß ist die eingeschlossene Fläche in m²? (π = 3)"),
        S(["Ortadaki dikdörtgen: {L} · {=2*r} = {=2*L*r} m².", "İki yarım daire bir tam daire eder: π · {r}² = 3 · {=r*r} = {=3*r*r} m².", "Alan = {=2*L*r} + {=3*r*r} = {x} m²."],
          ["Middle rectangle: {L} · {=2*r} = {=2*L*r} m².", "Two half discs make one disc: π · {r}² = 3 · {=r*r} = {=3*r*r} m².", "Area = {=2*L*r} + {=3*r*r} = {x} m²."],
          ["Rechteck in der Mitte: {L} · {=2*r} = {=2*L*r} m².", "Zwei Halbkreise ergeben eine Kreisfläche: π · {r}² = 3 · {=r*r} = {=3*r*r} m².", "Fläche = {=2*L*r} + {=3*r*r} = {x} m²."]), { unit: "m²" }),
      K({ ...PS, w: { min: 1, max: 3 }, n: { min: 1, max: 5 }, x: "6 * w * n", d1: "3 * w * n", d2: "6 * w", d3: "12 * w * n", d4: "6 * w * n + 2 * L" }, ["d2 != x"],
        T("Şekildeki pistte iç şeridin yarıçapı {r} m, dış şeritte koşan sporcunun yolu {w} m daha dışarıdadır. İki sporcu kendi şeritlerinde {n} tur koşarsa dıştaki içtekinden kaç metre fazla koşar? (π = 3 alınız.)",
          "On the track the inner lane has radius {r} m and the outer runner's path is {w} m further out. If both run {n} laps in their own lanes, how many more metres does the outer runner cover? (Take π = 3.)",
          "Auf der Bahn hat die Innenbahn den Radius {r} m, der Weg des Außenläufers liegt {w} m weiter außen. Laufen beide {n} Runden auf ihrer Bahn, wie viele Meter mehr läuft der Außenläufer? (π = 3)"),
        S(["Düz kısımlar iki sporcu için aynıdır; fark yalnız çember kısmındadır.", "Bir turda fark: 2 · π · ({r} + {w}) − 2 · π · {r} = 2 · 3 · {w} = {=6*w} m.", "{n} turda fark {=6*w} · {n} = {x} m."],
          ["The straights are the same for both; only the curved parts differ.", "Per lap: 2 · π · ({r} + {w}) − 2 · π · {r} = 2 · 3 · {w} = {=6*w} m.", "Over {n} laps: {=6*w} · {n} = {x} m."],
          ["Die Geraden sind für beide gleich; nur die Kurven unterscheiden sich.", "Pro Runde: 2 · π · ({r} + {w}) − 2 · π · {r} = 2 · 3 · {w} = {=6*w} m.", "In {n} Runden: {=6*w} · {n} = {x} m."]), { unit: "m" }),
      K({ r: { values: [5, 10, 12, 15, 20] }, t: { values: [10, 15, 20, 30, 40, 45] }, x: "r * t / 10", d1: "r * t / 5", d2: "r * t / 20", d3: "r * t", d4: "r * t / 10 + r" }, ["(r * t) % 10 == 0", "(r * t) % 20 == 0"],
        T("Şekildeki saatin yelkovanı {r} cm uzunluğundadır. {t} dakikada yelkovanın ucu kaç cm yol alır? (π = 3 alınız.)",
          "The minute hand of the clock is {r} cm long. How many cm does its tip travel in {t} minutes? (Take π = 3.)",
          "Der Minutenzeiger der Uhr ist {r} cm lang. Wie viele cm legt seine Spitze in {t} Minuten zurück? (π = 3)"),
        S(["Yelkovan 60 dakikada tam tur atar: çevre 2 · 3 · {r} = {=6*r} cm.", "{t} dakika, turun {t}/60 kadarıdır.", "Yol = {=6*r} · {t} / 60 = {x} cm."],
          ["The minute hand makes a full turn in 60 minutes: circumference 2 · 3 · {r} = {=6*r} cm.", "{t} minutes is {t}/60 of a turn.", "Path = {=6*r} · {t} / 60 = {x} cm."],
          ["Der Minutenzeiger dreht sich in 60 Minuten einmal: Umfang 2 · 3 · {r} = {=6*r} cm.", "{t} Minuten sind {t}/60 einer Umdrehung.", "Weg = {=6*r} · {t} / 60 = {x} cm."]), { unit: "cm" }),
      K({ r: { values: [2, 4, 6, 8, 10] }, al: { values: [30, 45, 60, 90, 120, 135, 150] }, x: "r * r * al / 120", d1: "r * al / 60", d2: "r * r * al / 360", d3: "3 * r * r", d4: "r * r * al / 60" }, ["(r * r * al) % 120 == 0", "(r * r * al) % 360 == 0", "(r * al) % 60 == 0"],
        T("Şekildeki daire diliminin yarıçapı {r} cm, merkez açısı {al}°'dir. Dilimin alanı kaç cm²'dir? (π = 3 alınız.)",
          "The sector has radius {r} cm and central angle {al}°. What is its area in cm²? (Take π = 3.)",
          "Der Kreisausschnitt hat den Radius {r} cm und den Mittelpunktswinkel {al}°. Wie groß ist seine Fläche in cm²? (π = 3)"),
        S(["Tam dairenin alanı 3 · {r}² = {=3*r*r} cm².", "Dilim, dairenin {al}/360 kadarıdır.", "Alan = {=3*r*r} · {al} / 360 = {x} cm²."],
          ["The full disc has area 3 · {r}² = {=3*r*r} cm².", "The sector is {al}/360 of the disc.", "Area = {=3*r*r} · {al} / 360 = {x} cm²."],
          ["Die ganze Kreisfläche ist 3 · {r}² = {=3*r*r} cm².", "Der Ausschnitt ist {al}/360 davon.", "Fläche = {=3*r*r} · {al} / 360 = {x} cm²."]), { unit: "cm²" }),
    ],
  });

  // ---------- 2) Ağırlık merkezi ----------
  const UC = { x1: { min: 0, max: 3 }, y1: { min: 0, max: 3 }, x2: { min: 5, max: 8 }, y2: { min: 0, max: 3 }, x3: { min: 1, max: 7 }, y3: { min: 5, max: 8 } };
  add({
    id: "mat-10-agirlik-merkezi", topic: "mat-analitik", level: 2,
    ...K({ ...UC, gx: "(x1 + x2 + x3) / 3", gy: "(y1 + y2 + y3) / 3", x: "gx + gy", d1: "x1 + x2 + x3 + y1 + y2 + y3", d2: "gx", d3: "gx + gy + 1", d4: "(x1 + x2 + x3 + y1 + y2 + y3) / 2" }, ["(x1 + x2 + x3) % 3 == 0", "(y1 + y2 + y3) % 3 == 0"],
      T("Şekilde köşeleri ({x1}, {y1}), ({x2}, {y2}) ve ({x3}, {y3}) olan ABC üçgeni verilmiştir. Üçgenin ağırlık merkezi G(a, b) ise a + b kaçtır?",
        "Triangle ABC has vertices ({x1}, {y1}), ({x2}, {y2}) and ({x3}, {y3}). If its centroid is G(a, b), what is a + b?",
        "Das Dreieck ABC hat die Ecken ({x1}, {y1}), ({x2}, {y2}) und ({x3}, {y3}). Ist sein Schwerpunkt G(a, b), wie groß ist a + b?"),
      S(["Ağırlık merkezinin koordinatları, köşe koordinatlarının ortalamasıdır.", "a = ({x1} + {x2} + {x3}) / 3 = {gx}, b = ({y1} + {y2} + {y3}) / 3 = {gy}.", "a + b = {x}."],
        ["The centroid's coordinates are the averages of the vertex coordinates.", "a = ({x1} + {x2} + {x3}) / 3 = {gx}, b = ({y1} + {y2} + {y3}) / 3 = {gy}.", "a + b = {x}."],
        ["Die Koordinaten des Schwerpunkts sind die Mittelwerte der Eckkoordinaten.", "a = ({x1} + {x2} + {x3}) / 3 = {gx}, b = ({y1} + {y2} + {y3}) / 3 = {gy}.", "a + b = {x}."])),
    // Kurgular: G'nin koordinatları, G'den eksik köşe, ABG alanı, kenarortay üzerinde AG, G'nin kenara uzaklığı
    scenarios: [
      {},
      K({ x1: { min: 0, max: 2 }, y1: { min: 0, max: 2 }, x2: { min: 5, max: 7 }, y2: { min: 0, max: 2 }, gx: { min: 3, max: 4 }, gy: { min: 2, max: 3 }, cx: "3 * gx - x1 - x2", cy: "3 * gy - y1 - y2", x: "cx + cy", d1: "gx + gy", d2: "cx + cy + 2", d3: "cy", d4: "3 * (gx + gy)" }, ["cx >= 0", "cx <= 8", "cy >= 5", "cy <= 8"],
        T("Şekildeki ABC üçgeninde A({x1}, {y1}), B({x2}, {y2}) ve ağırlık merkezi G({gx}, {gy}) noktasıdır. C(m, n) ise m + n kaçtır?",
          "In triangle ABC, A({x1}, {y1}), B({x2}, {y2}) and the centroid is G({gx}, {gy}). If C(m, n), what is m + n?",
          "Im Dreieck ABC sind A({x1}, {y1}), B({x2}, {y2}) und der Schwerpunkt G({gx}, {gy}). Ist C(m, n), wie groß ist m + n?"),
        S(["{x1} + {x2} + m = 3 · {gx} ⇒ m = {cx}.", "{y1} + {y2} + n = 3 · {gy} ⇒ n = {cy}.", "m + n = {x}."],
          ["{x1} + {x2} + m = 3 · {gx} ⇒ m = {cx}.", "{y1} + {y2} + n = 3 · {gy} ⇒ n = {cy}.", "m + n = {x}."],
          ["{x1} + {x2} + m = 3 · {gx} ⇒ m = {cx}.", "{y1} + {y2} + n = 3 · {gy} ⇒ n = {cy}.", "m + n = {x}."])),
      K({ b: { min: 4, max: 9 }, c: { min: 1, max: 8 }, h: { min: 3, max: 9 }, x: "b * h / 6", d1: "b * h / 2", d2: "b * h / 3", d3: "b * h / 6 + 1", d4: "b * h" }, ["(b * h) % 6 == 0", "c < b + 2"],
        T("Şekildeki ABC üçgeninde |AB| = {b} birim ve C köşesinin AB kenarına uzaklığı {h} birimdir. G ağırlık merkezi olduğuna göre taralı ABG üçgeninin alanı kaç birimkaredir?",
          "In triangle ABC, |AB| = {b} and the distance from C to side AB is {h}. G is the centroid. What is the area of the shaded triangle ABG?",
          "Im Dreieck ABC ist |AB| = {b} und der Abstand von C zur Seite AB ist {h}. G ist der Schwerpunkt. Wie groß ist die Fläche des schraffierten Dreiecks ABG?"),
        S(["ABC üçgeninin alanı {b} · {h} / 2 = {=b*h/2}.", "Ağırlık merkezi üçgeni köşelerle eş alanlı üç parçaya ayırır.", "Alan(ABG) = {=b*h/2} / 3 = {x}."],
          ["Area of ABC: {b} · {h} / 2 = {=b*h/2}.", "The centroid splits the triangle, with the vertices, into three parts of equal area.", "Area(ABG) = {=b*h/2} / 3 = {x}."],
          ["Fläche von ABC: {b} · {h} / 2 = {=b*h/2}.", "Der Schwerpunkt teilt das Dreieck mit den Ecken in drei flächengleiche Teile.", "Fläche(ABG) = {=b*h/2} / 3 = {x}."])),
      K({ b: { min: 4, max: 9 }, c: { min: 1, max: 8 }, h: { min: 3, max: 9 }, m: { values: [6, 9, 12, 15, 18] }, x: "2 * m / 3", d1: "m / 3", d2: "m / 2", d3: "2 * m", d4: "2 * m / 3 + 1" }, ["c < b + 2"],
        T("Şekildeki ABC üçgeninde AD, BC kenarına ait kenarortaydır ve |AD| = {m} birimdir. G ağırlık merkezi ise |AG| kaç birimdir?",
          "In triangle ABC, AD is the median to side BC and |AD| = {m}. If G is the centroid, how long is |AG|?",
          "Im Dreieck ABC ist AD die Seitenhalbierende zu BC und |AD| = {m}. Ist G der Schwerpunkt, wie lang ist |AG|?"),
        S(["Ağırlık merkezi kenarortayı köşeden itibaren 2 : 1 oranında böler.", "|AG| = (2/3) · |AD|.", "|AG| = 2 · {m} / 3 = {x}."],
          ["The centroid divides a median in the ratio 2 : 1 from the vertex.", "|AG| = (2/3) · |AD|.", "|AG| = 2 · {m} / 3 = {x}."],
          ["Der Schwerpunkt teilt eine Seitenhalbierende von der Ecke aus im Verhältnis 2 : 1.", "|AG| = (2/3) · |AD|.", "|AG| = 2 · {m} / 3 = {x}."])),
      K({ b: { min: 4, max: 9 }, c: { min: 1, max: 8 }, h: { values: [3, 6, 9, 12] }, x: "h / 3", d1: "h / 2", d2: "2 * h / 3", d3: "h", d4: "h / 3 + 1" }, ["c < b"],
        T("Şekildeki ABC üçgeninde C köşesinin AB kenarına uzaklığı {h} birimdir. Ağırlık merkezi G noktasının AB kenarına uzaklığı kaç birimdir?",
          "In triangle ABC the distance from C to side AB is {h}. How far is the centroid G from side AB?",
          "Im Dreieck ABC ist C {h} von der Seite AB entfernt. Wie weit ist der Schwerpunkt G von AB entfernt?"),
        S(["G, C'den çizilen kenarortayın üzerindedir ve AB tarafından bakınca kenarortayın 1/3 kısmındadır.", "Benzer dik üçgenlerden G'nin uzaklığı, C'nin uzaklığının 1/3 katıdır.", "{h} / 3 = {x}."],
          ["G lies on the median from C, one third of the way up from side AB.", "By similar right triangles G's distance is one third of C's.", "{h} / 3 = {x}."],
          ["G liegt auf der Seitenhalbierenden von C, ein Drittel des Weges von AB aus.", "Nach ähnlichen rechtwinkligen Dreiecken ist G ein Drittel so weit entfernt wie C.", "{h} / 3 = {x}."])),
    ],
  });
})();
