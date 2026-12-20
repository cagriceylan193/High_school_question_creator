// MATEMATİK · Geometri (şekilsiz, metinle anlatılan sorular) — TYT ve Maarif 9. sınıf (#216).
// Her kalıp kendi ailesidir; 5 kurgu. Maarif sınıfı questions/_mufredat-matematik.js'te.
// Tüm metinler bu proje için özgün olarak yazılmıştır. Cevaplar kodla hesaplanır;
// tools/solvers-matematik-geometri.js bağımsız olarak (açıları ve kenarları tek tek deneyerek, koordinatlarla ölçerek) yeniden hesaplar.
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  // Şekiller (#221): SEKIL[id][i] i. kurgunun şeklidir (0 = ana şablon); null → o kurguda şekil yok.
  const sekilli = (t) => {
    const fg = SEKIL[t.id];
    if (fg) {
      t.figure = fg[0] || undefined;
      (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; });
    }
    return t;
  };
  const add = (t) => QB.add(sekilli({ subject: "matematik", topic: "mat-geometri", grade: 9, celdiriciIsaret: true, ...t }));
  const cm = (f, x, b = " cm") => f.n(x) + b;
  const der = (f, x) => f.n(x) + "°";
  const ucg = (f, t, o) => f.geoSahne(Object.assign({ noktalar: t, dolgu: [["A", "B", "C"]] }, o));
  const SEKIL = {
    "mat-tyt-ucgen-aci": [
      (v, f) => ucg(f, f.ucgenAci(v.b, 180 - v.a - v.b), { acilar: [{ k: ["B", "A", "C"], et: der(f, v.a) }, { k: ["A", "B", "C"], et: der(f, v.b) }, { k: ["A", "C", "B"], et: "?" }] }),
      (v, f) => { const t = f.ucgenAci(v.b, 180 - v.a - v.b); t.D = [1.5, 0]; return ucg(f, t, { kenarlar: [["C", "D"]], acilar: [{ k: ["B", "A", "C"], et: der(f, v.a) }, { k: ["A", "B", "C"], et: der(f, v.b) }, { k: ["A", "C", "D"], et: "?" }], konum: { D: [0, 12], C: [0, 14] } }); },
      (v, f) => ucg(f, f.ucgenAci((180 - v.t) / 2, (180 - v.t) / 2), { acilar: [{ k: ["B", "A", "C"], et: der(f, v.t) }, { k: ["A", "B", "C"], et: "?" }], esit: [{ s: ["A", "B"] }, { s: ["A", "C"] }] }),
      (v, f) => { const S = v.p + v.q + v.r; return ucg(f, f.ucgenAci(30 + (90 * v.q) / S, 30 + (90 * v.r) / S), { acilar: [{ k: ["B", "A", "C"], et: v.p + "k" }, { k: ["A", "B", "C"], et: v.q + "k" }, { k: ["A", "C", "B"], et: v.r + "k" }] }); },
      (v, f) => { const a = (v.a * Math.PI) / 180; return ucg(f, { A: [0, Math.sin(a)], B: [0, 0], C: [Math.cos(a), 0] }, { acilar: [{ k: ["A", "C", "B"], et: der(f, v.a) }, { k: ["A", "B", "C"], dik: true }, { k: ["B", "A", "C"], et: "?" }] }); },
    ],
    "mat-tyt-ucgen-esitsizligi": [
      (v, f) => ucg(f, f.ucgenKenar(Math.hypot(v.a, v.b) * 0.95, v.b, v.a), { etiket: [{ s: ["A", "B"], et: cm(f, v.a) }, { s: ["A", "C"], et: cm(f, v.b) }, { s: ["B", "C"], et: "?" }] }),
      (v, f) => ucg(f, f.ucgenKenar(Math.hypot(v.a, v.b) * 0.95, v.b, v.a), { etiket: [{ s: ["A", "B"], et: cm(f, v.a, " m") }, { s: ["A", "C"], et: cm(f, v.b, " m") }, { s: ["B", "C"], et: "?" }] }),
      (v, f) => ucg(f, f.ucgenKenar(Math.hypot(v.a, v.b) * 0.95, v.b, v.a), { etiket: [{ s: ["A", "B"], et: cm(f, v.a) }, { s: ["A", "C"], et: cm(f, v.b) }, { s: ["B", "C"], et: "x" }], yazi: [{ p: [Math.hypot(v.a, v.b) * 0.47, -0.3 * Math.max(v.a, v.b)], et: f.t({ tr: "Çevre = ?", en: "Perimeter = ?", de: "Umfang = ?" }) }] }),
      (v, f) => ucg(f, f.ucgenKenar(v.a, v.c, v.b), { etiket: [{ s: ["A", "B"], et: cm(f, v.b) }, { s: ["B", "C"], et: cm(f, v.a) }, { s: ["A", "C"], et: cm(f, v.c) }] }),
      (v, f) => ucg(f, f.ucgenKenar(Math.hypot(v.a, v.b) * 0.95, v.b, v.a), { etiket: [{ s: ["A", "B"], et: cm(f, v.a) }, { s: ["A", "C"], et: cm(f, v.b) }, { s: ["B", "C"], et: "x = ?" }] }),
    ],
    "mat-tyt-pisagor": [
      (v, f) => ucg(f, { A: [0, v.a], B: [0, 0], C: [v.b, 0] }, { acilar: [{ k: ["A", "B", "C"], dik: true }], etiket: [{ s: ["A", "B"], et: cm(f, v.a) }, { s: ["B", "C"], et: cm(f, v.b) }, { s: ["A", "C"], et: "?" }] }),
      (v, f) => ucg(f, { A: [0, v.a], B: [0, 0], C: [v.x, 0] }, { acilar: [{ k: ["A", "B", "C"], dik: true }], etiket: [{ s: ["B", "C"], et: "?" }, { s: ["A", "B"], et: cm(f, v.a) }, { s: ["A", "C"], et: cm(f, v.c) }] }),
      (v, f) => ucg(f, { A: [0, v.x], B: [0, 0], C: [v.d, 0] }, { acilar: [{ k: ["A", "B", "C"], dik: true }], etiket: [{ s: ["A", "C"], et: cm(f, v.L, " m") }, { s: ["B", "C"], et: cm(f, v.d, " m") }, { s: ["A", "B"], et: "?" }] }),
      (v, f) => f.geoSahne({ noktalar: { A: [0, 0], B: [v.b, 0], C: [v.b, v.a], D: [0, v.a] }, dolgu: [["A", "B", "C", "D"]], kenarlar: [{ s: ["A", "C"], kesik: true }], acilar: [{ k: ["B", "A", "D"], dik: true }], etiket: [{ s: ["A", "B"], et: cm(f, v.b) }, { s: ["B", "C"], et: cm(f, v.a) }, { s: ["A", "C"], et: "?", taraf: 1 }] }),
      (v, f) => f.geoSahne({ noktalar: { A: [0, 0], B: [0, v.a], C: [v.b, v.a] }, kenarlar: [["A", "B"], ["B", "C"], { s: ["A", "C"], kesik: true }], acilar: [{ k: ["A", "B", "C"], dik: true }], etiket: [{ s: ["A", "B"], et: cm(f, v.a, " m") }, { s: ["B", "C"], et: cm(f, v.b, " m") }, { s: ["A", "C"], et: "?" }], isaret: ["A", "C"] }),
    ],
    "mat-tyt-benzerlik": [
      (v, f) => { const a = v.a, b = v.b, k = 1.8, g = b * 0.6; const sin = Math.sin(Math.PI / 3), cos = Math.cos(Math.PI / 3);
        return f.geoSahne({ w: 330, noktalar: { A: [a * cos, a * sin], B: [0, 0], C: [b, 0], D: [b + g + k * a * cos, k * a * sin], E: [b + g, 0], F: [b + g + k * b, 0] }, dolgu: [["A", "B", "C"], ["D", "E", "F"]],
          etiket: [{ s: ["A", "B"], et: cm(f, a) }, { s: ["B", "C"], et: cm(f, b) }, { s: ["D", "E"], et: cm(f, a * v.k) }, { s: ["E", "F"], et: "?" }], konum: { A: [8, -9], D: [8, -9], B: [-8, 8], C: [6, 10], E: [-8, 8], F: [8, 8] } }); },
      (v, f) => { const k = 2.6, g2 = v.g * 1.6, T = v.c * k, G = v.g * k; return f.geoSahne({ w: 320, noktalar: { _P: [0, v.c], _Q: [0, 0], _R: [v.g, 0], _T: [g2, T], _U: [g2, 0], _V: [g2 + G, 0] },
          kenarlar: [["_P", "_Q"], { s: ["_P", "_R"], kesik: true }, ["_Q", "_V"], ["_T", "_U"], { s: ["_T", "_V"], kesik: true }], acilar: [{ k: ["_P", "_Q", "_R"], dik: true }, { k: ["_T", "_U", "_V"], dik: true }],
          etiket: [{ s: ["_P", "_Q"], et: cm(f, v.c, " m"), taraf: -1 }, { s: ["_Q", "_R"], et: cm(f, v.g, " m"), taraf: 1 }, { s: ["_T", "_U"], et: "?", taraf: -1 }, { s: ["_U", "_V"], et: cm(f, v.G, " m"), taraf: 1 }] }); },
      (v, f) => { const k = 1.8, sin = Math.sin(Math.PI / 3), cos = 0.5, g = 1; return f.geoSahne({ w: 330, noktalar: { _A: [2 * cos, 2 * sin], _B: [0, 0], _C: [3, 0], _D: [3 + g + 2 * k * cos, 2 * k * sin], _E: [3 + g, 0], _F: [3 + g + 3 * k, 0] }, dolgu: [["_A", "_B", "_C"], ["_D", "_E", "_F"]],
          etiket: [{ s: ["_B", "_C"], et: "a" }, { s: ["_E", "_F"], et: v.k + "a" }], yazi: [{ p: [1.33, 0.55], et: cm(f, v.A, " cm²") }, { p: [3 + g + 1.33 * k, 0.55 * k], et: "?" }] }); },
      (v, f) => { const A = [2, 4.5], B = [0, 0], C = [6.5, 0], r = v.p / (v.p + v.q); const D = [A[0] + (B[0] - A[0]) * r, A[1] + (B[1] - A[1]) * r], E = [A[0] + (C[0] - A[0]) * r, A[1] + (C[1] - A[1]) * r];
        return ucg(f, { A, B, C, D, E }, { kenarlar: [["D", "E"]], etiket: [{ s: ["A", "D"], et: cm(f, v.AD) }, { s: ["D", "B"], et: cm(f, v.DB) }, { s: ["A", "E"], et: cm(f, v.AE) }, { s: ["E", "C"], et: "?" }], konum: { D: [10, 13] } }); },
      null,
    ],
    "mat-tyt-alan-cevre": [
      (v, f) => { const hy = Math.max(v.h, 0.35 * v.a), hx = v.a * 0.3; return ucg(f, { A: [hx, hy], B: [0, 0], C: [v.a, 0], _H: [hx, 0] }, { kenarlar: [{ s: ["A", "_H"], kesik: true }], acilar: [{ k: ["A", "_H", "C"], dik: true, r: 8 }], etiket: [{ s: ["B", "C"], et: cm(f, v.a), uzak: 14 }, { s: ["A", "_H"], et: cm(f, v.h), taraf: -1 }] }); },
      (v, f) => f.geoSahne({ noktalar: { A: [0, 0], B: [v.a, 0], C: [v.a, v.b], D: [0, v.b] }, dolgu: [["A", "B", "C", "D"]], etiket: [{ s: ["A", "B"], et: cm(f, v.a, " m") }, { s: ["B", "C"], et: cm(f, v.b, " m") }] }),
      (v, f) => { const d = (v.a - v.c) / 2, hh = Math.max(v.h, 0.35 * Math.max(v.a, v.c)), x0 = Math.min(0, d); return f.geoSahne({ noktalar: { A: [0, 0], B: [v.a, 0], C: [d + v.c, hh], D: [d, hh], _H: [d, 0] }, dolgu: [["A", "B", "C", "D"]], kenarlar: [{ s: ["D", "_H"], kesik: true }, ...(d < 0 ? [{ s: ["A", "_H"], kesik: true }] : [])], acilar: [{ k: ["D", "_H", "B"], dik: true, r: 8 }], etiket: [{ s: ["A", "B"], et: cm(f, v.a), uzak: 14 }, { s: ["D", "C"], et: cm(f, v.c), uzak: 12 }, { s: ["D", "_H"], et: cm(f, v.h) }] }); },
      (v, f) => f.geoSahne({ noktalar: { O: [0, 0], _P: [v.r, 0] }, cemberler: [{ m: "O", r: v.r, dolgu: true }], kenarlar: [["O", "_P"]], isaret: ["O"], etiket: [{ s: ["O", "_P"], et: cm(f, v.r), taraf: 1 }], konum: { O: [-10, 0] } }),
      (v, f) => f.geoSahne({ noktalar: { A: [0, 0], B: [1, 0], C: [1, 1], D: [0, 1] }, dolgu: [["A", "B", "C", "D"]], etiket: [{ s: ["A", "B"], et: "?" }], yazi: [{ p: [0.5, 0.5], et: cm(f, v.A, " cm²") }] }),
    ],
    "mat-tyt-cokgen": [
      (v, f) => { const t = f.duzgunCokgen(v.n); return f.geoSahne({ noktalar: t, dolgu: [Object.keys(t)] }); },
      (v, f) => { const t = f.duzgunCokgen(v.n); const k = Object.keys(t); return f.geoSahne({ noktalar: t, dolgu: [k], acilar: [{ k: [k[k.length - 1], k[0], k[1]], et: "?" }] }); },
      null,
      (v, f) => { const t = f.duzgunCokgen(v.n); const k = Object.keys(t); return f.geoSahne({ noktalar: t, dolgu: [k], kenarlar: k.slice(2, -1).map((b) => ({ s: [k[0], b], kesik: true })) }); },
      null,
    ],
  };
  const distinct = (exprs) => {
    const out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(1000000 * (${exprs[i]})) != round(1000000 * (${exprs[j]}))`);
    return out;
  };
  const ANS = ["x", "d1", "d2", "d3", "d4"];
  const POS = ANS.map((v) => `${v} > 0`);

  // ---------- 1) Kolay: üçgende açılar ----------
  add({
    id: "mat-tyt-ucgen-aci", level: 1,
    vars: { a: { min: 30, max: 90 }, b: { min: 20, max: 80 }, x: "180 - a - b", d1: "360 - a - b", d2: "a + b", d3: "90 - abs(a - b)", d4: "180 - a - b + 10" },
    where: ["a + b <= 160", "x != a", "x != b", ...POS, ...distinct(ANS)],
    answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "Bir ABC üçgeninde A açısı {a}°, B açısı {b}° olarak ölçülüyor. C açısı kaç derecedir?",
      "In a triangle ABC, angle A measures {a}° and angle B measures {b}°. How many degrees is angle C?",
      "In einem Dreieck ABC misst der Winkel bei A {a}° und der Winkel bei B {b}°. Wie viel Grad misst der Winkel bei C?"),
    steps: {
      tr: ["Üçgenin iç açılarının toplamı 180°'dir.", "C = 180° − {a}° − {b}°.", "C = {x}°. (Sık hata: dörtgendeki gibi 360°'den çıkarmak.)"],
      en: ["The interior angles of a triangle add up to 180°.", "C = 180° − {a}° − {b}°.", "C = {x}°. (Common mistake: subtracting from 360° as in a quadrilateral.)"],
      de: ["Die Innenwinkel eines Dreiecks ergeben zusammen 180°.", "C = 180° − {a}° − {b}°.", "C = {x}°. (Häufiger Fehler: wie beim Viereck von 360° abziehen.)"],
    },
    // Kurgular: üçüncü açı, dış açı, ikizkenar üçgen, açıların oranı, dik üçgen
    scenarios: [
      {},
      { vars: { a: { min: 25, max: 80 }, b: { min: 25, max: 80 }, x: "a + b", d1: "180 - a - b", d2: "360 - a - b", d3: "abs(a - b)", d4: "a + b + 10" },
        where: ["a != b", "a + b <= 160", ...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir ABC üçgeninde A açısı {a}°, B açısı {b}°'dir. C köşesindeki dış açı kaç derecedir?",
          "In a triangle ABC, angle A is {a}° and angle B is {b}°. How many degrees is the exterior angle at C?",
          "In einem Dreieck ABC ist der Winkel bei A {a}° und der bei B {b}°. Wie viel Grad misst der Außenwinkel bei C?"),
        steps: {
          tr: ["Bir dış açı, kendisine komşu olmayan iki iç açının toplamına eşittir.", "C'deki dış açı = A + B.", "{a}° + {b}° = {x}°. (Sık hata: iç açıyı, yani {=180-a-b}°, vermek.)"],
          en: ["An exterior angle equals the sum of the two interior angles not next to it.", "Exterior angle at C = A + B.", "{a}° + {b}° = {x}°. (Common mistake: giving the interior angle, {=180-a-b}°.)"],
          de: ["Ein Außenwinkel ist gleich der Summe der beiden nicht anliegenden Innenwinkel.", "Außenwinkel bei C = A + B.", "{a}° + {b}° = {x}°. (Häufiger Fehler: den Innenwinkel {=180-a-b}° angeben.)"],
        } },
      { vars: { t: { values: [20, 30, 36, 40, 50, 70, 80, 100, 110, 120] }, x: "(180 - t) / 2", d1: "180 - t", d2: "t / 2", d3: "180 - 2 * t", d4: "(180 - t) / 2 + 10" },
        where: [...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "İkizkenar bir üçgende eşit kenarların arasındaki tepe açısı {t}°'dir. Taban açılarından biri kaç derecedir?",
          "In an isosceles triangle the angle between the two equal sides is {t}°. How many degrees is one of the base angles?",
          "In einem gleichschenkligen Dreieck misst der Winkel zwischen den gleich langen Seiten {t}°. Wie viel Grad misst ein Basiswinkel?"),
        steps: {
          tr: ["İkizkenar üçgende taban açıları eşittir.", "İki taban açısının toplamı: 180° − {t}° = {=180-t}°.", "Bir taban açısı: {=180-t}° / 2 = {x}°."],
          en: ["In an isosceles triangle the base angles are equal.", "The two base angles add up to 180° − {t}° = {=180-t}°.", "One base angle: {=180-t}° / 2 = {x}°."],
          de: ["Im gleichschenkligen Dreieck sind die Basiswinkel gleich.", "Beide Basiswinkel zusammen: 180° − {t}° = {=180-t}°.", "Ein Basiswinkel: {=180-t}° / 2 = {x}°."],
        } },
      { vars: { p: { min: 1, max: 4 }, q: { min: 2, max: 5 }, r: { min: 3, max: 9 }, x: "180 * r / (p + q + r)", d1: "180 * p / (p + q + r)", d2: "180 * q / (p + q + r)", d3: "60", d4: "360 * r / (p + q + r)" },
        where: ["p < q", "q < r", "x == round(x)", "d1 == round(d1)", ...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir üçgenin iç açılarının ölçüleri {p}, {q} ve {r} sayılarıyla orantılıdır. Üçgenin en büyük açısı kaç derecedir?",
          "The interior angles of a triangle are in the ratio {p} : {q} : {r}. How many degrees is the largest angle?",
          "Die Innenwinkel eines Dreiecks stehen im Verhältnis {p} : {q} : {r}. Wie viel Grad misst der größte Winkel?"),
        steps: {
          tr: ["Açılar {p}k, {q}k ve {r}k olsun: {=p+q+r}k = 180°.", "k = 180° / {=p+q+r} = {=180/(p+q+r)}°.", "En büyük açı: {r} · {=180/(p+q+r)}° = {x}°."],
          en: ["Let the angles be {p}k, {q}k and {r}k: {=p+q+r}k = 180°.", "k = 180° / {=p+q+r} = {=180/(p+q+r)}°.", "Largest angle: {r} · {=180/(p+q+r)}° = {x}°."],
          de: ["Die Winkel seien {p}k, {q}k und {r}k: {=p+q+r}k = 180°.", "k = 180° / {=p+q+r} = {=180/(p+q+r)}°.", "Größter Winkel: {r} · {=180/(p+q+r)}° = {x}°."],
        } },
      { vars: { a: { min: 15, max: 75 }, x: "90 - a", d1: "180 - a", d2: "a", d3: "180 - 2 * a", d4: "90 + a" },
        where: ["a != 45", ...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Duvara dayalı bir merdiven yerle {a}° açı yapıyor; duvar yere diktir. Merdiven ile duvar arasındaki açı kaç derecedir?",
          "A ladder leaning against a wall makes an angle of {a}° with the ground; the wall is perpendicular to the ground. How many degrees is the angle between the ladder and the wall?",
          "Eine an eine Wand gelehnte Leiter bildet mit dem Boden einen Winkel von {a}°; die Wand steht senkrecht auf dem Boden. Wie viel Grad misst der Winkel zwischen Leiter und Wand?"),
        steps: {
          tr: ["Merdiven, duvar ve yer bir dik üçgen oluşturur; dik açı duvarın dibindedir.", "Dik üçgende iki dar açının toplamı 90°'dir.", "90° − {a}° = {x}°."],
          en: ["The ladder, the wall and the ground form a right triangle with the right angle at the foot of the wall.", "In a right triangle the two acute angles add up to 90°.", "90° − {a}° = {x}°."],
          de: ["Leiter, Wand und Boden bilden ein rechtwinkliges Dreieck mit dem rechten Winkel am Fuß der Wand.", "Die beiden spitzen Winkel ergeben zusammen 90°.", "90° − {a}° = {x}°."],
        } },
    ],
  });

  // ---------- 2) Orta: üçgen eşitsizliği ve açı-kenar ilişkisi ----------
  add({
    id: "mat-tyt-ucgen-esitsizligi", level: 2,
    vars: { a: { min: 3, max: 15 }, b: { min: 3, max: 15 }, x: "2 * min(a, b) - 1", d1: "2 * min(a, b)", d2: "a + b - 1", d3: "2 * min(a, b) + 1", d4: "abs(a - b) + 1" },
    where: ["a != b", ...POS, ...distinct(ANS)],
    answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "Bir üçgenin iki kenarının uzunlukları {a} cm ve {b} cm'dir. Üçüncü kenarın uzunluğu tam sayı (cm) olduğuna göre bu kenar kaç farklı değer alabilir?",
      "Two sides of a triangle are {a} cm and {b} cm long. The third side is a whole number of cm. How many different values can it take?",
      "Zwei Seiten eines Dreiecks sind {a} cm und {b} cm lang. Die dritte Seite ist eine ganze Zahl von cm. Wie viele verschiedene Werte kann sie annehmen?"),
    steps: {
      tr: ["Üçgen eşitsizliği: üçüncü kenar, öbür iki kenarın farkından büyük, toplamından küçüktür.", "{=abs(a-b)} cm ile {=a+b} cm arasında (uçlar hariç): {=abs(a-b)+1}, …, {=a+b-1}.", "Değer sayısı: {=a+b-1} − {=abs(a-b)+1} + 1 = {x}. (Sık hata: farkı ya da toplamı da saymak.)"],
      en: ["Triangle inequality: the third side is greater than the difference and less than the sum of the other two.", "Strictly between {=abs(a-b)} cm and {=a+b} cm: {=abs(a-b)+1}, …, {=a+b-1}.", "Number of values: {=a+b-1} − {=abs(a-b)+1} + 1 = {x}. (Common mistake: including the difference or the sum.)"],
      de: ["Dreiecksungleichung: die dritte Seite ist größer als die Differenz und kleiner als die Summe der anderen beiden.", "Echt zwischen {=abs(a-b)} cm und {=a+b} cm: {=abs(a-b)+1}, …, {=a+b-1}.", "Anzahl: {=a+b-1} − {=abs(a-b)+1} + 1 = {x}. (Häufiger Fehler: Differenz oder Summe mitzählen.)"],
    },
    // Kurgular: değer sayısı, en büyük tam değer, en büyük çevre, en büyük açının karşısı, en küçük tam değer
    scenarios: [
      {},
      { vars: { a: { min: 4, max: 20 }, b: { min: 4, max: 20 }, x: "a + b - 1", d1: "a + b", d2: "abs(a - b) + 1", d3: "a + b + 1", d4: "max(a, b)" },
        where: ["a != b", ...POS, ...distinct(ANS)],
        answer: "x", unit: "m", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir bahçe çiti üçgen biçiminde yapılacak. İki kenar {a} m ve {b} m olarak belirlendi; üçüncü kenar tam metre olacak. Üçüncü kenar en çok kaç metre olabilir?",
          "A garden fence will be a triangle. Two sides are set at {a} m and {b} m; the third side will be a whole number of metres. At most how many metres can the third side be?",
          "Ein Gartenzaun soll ein Dreieck bilden. Zwei Seiten sind {a} m und {b} m lang; die dritte wird ganze Meter lang. Wie viele Meter darf sie höchstens haben?"),
        steps: {
          tr: ["Üçüncü kenar öbür ikisinin toplamından küçük olmalıdır: {=a+b} m'den küçük.", "Tam sayı olduğu için en büyük değer {=a+b} − 1.", "{x} m. (Sık hata: toplamın kendisini almak; o zaman üçgen düzleşir.)"],
          en: ["The third side must be less than the sum of the other two: less than {=a+b} m.", "Being a whole number, its largest value is {=a+b} − 1.", "{x} m. (Common mistake: taking the sum itself; the triangle would be flat.)"],
          de: ["Die dritte Seite muss kleiner als die Summe der anderen sein: kleiner als {=a+b} m.", "Als ganze Zahl ist der größte Wert {=a+b} − 1.", "{x} m. (Häufiger Fehler: die Summe selbst nehmen; das Dreieck wäre flach.)"],
        } },
      { vars: { a: { min: 3, max: 12 }, b: { min: 3, max: 12 }, x: "2 * (a + b) - 1", d1: "2 * (a + b)", d2: "a + b + abs(a - b) + 1", d3: "2 * (a + b) - 2", d4: "a + b" },
        where: ["a != b", ...POS, ...distinct(ANS)],
        answer: "x", unit: "cm", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Kenar uzunlukları tam sayı (cm) olan bir üçgenin iki kenarı {a} cm ve {b} cm'dir. Bu üçgenin çevresi en çok kaç cm olabilir?",
          "A triangle with whole-number side lengths (cm) has two sides of {a} cm and {b} cm. What is the greatest possible perimeter in cm?",
          "Ein Dreieck mit ganzzahligen Seitenlängen (cm) hat zwei Seiten von {a} cm und {b} cm. Wie groß kann sein Umfang höchstens sein?"),
        steps: {
          tr: ["Üçüncü kenar en çok {=a+b} − 1 = {=a+b-1} cm olabilir.", "Çevre = {a} + {b} + {=a+b-1}.", "En büyük çevre: {x} cm."],
          en: ["The third side is at most {=a+b} − 1 = {=a+b-1} cm.", "Perimeter = {a} + {b} + {=a+b-1}.", "Greatest perimeter: {x} cm."],
          de: ["Die dritte Seite ist höchstens {=a+b} − 1 = {=a+b-1} cm.", "Umfang = {a} + {b} + {=a+b-1}.", "Größter Umfang: {x} cm."],
        } },
      { vars: { a: { min: 4, max: 9 }, e1: { min: 1, max: 4 }, e2: { min: 1, max: 4 }, b: "a + e1", c: "b + e2", x: "c", d1: "a", d2: "b", d3: "(a + b + c) / 3", d4: "a + b" },
        where: ["c < a + b", ...POS, ...distinct(ANS)],
        answer: "x", unit: "cm", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir ABC üçgeninde |AB| = {b} cm, |BC| = {a} cm ve |AC| = {c} cm'dir. Üçgenin en büyük açısının karşısındaki kenar kaç cm'dir?",
          "In a triangle ABC, |AB| = {b} cm, |BC| = {a} cm and |AC| = {c} cm. How long is the side opposite the largest angle?",
          "In einem Dreieck ABC ist |AB| = {b} cm, |BC| = {a} cm und |AC| = {c} cm. Wie lang ist die Seite gegenüber dem größten Winkel?"),
        steps: {
          tr: ["Üçgende büyük açının karşısında uzun kenar bulunur.", "En uzun kenar: AC = {c} cm (karşısındaki açı B).", "Cevap: {x} cm. (Sık hata: en kısa kenarı seçmek.)"],
          en: ["In a triangle the longest side lies opposite the largest angle.", "Longest side: AC = {c} cm (opposite angle B).", "Answer: {x} cm. (Common mistake: choosing the shortest side.)"],
          de: ["Im Dreieck liegt dem größten Winkel die längste Seite gegenüber.", "Längste Seite: AC = {c} cm (gegenüber dem Winkel bei B).", "Antwort: {x} cm. (Häufiger Fehler: die kürzeste Seite wählen.)"],
        } },
      { vars: { a: { min: 2, max: 20 }, b: { min: 2, max: 20 }, x: "abs(a - b) + 1", d1: "abs(a - b)", d2: "a + b - 1", d3: "abs(a - b) + 2", d4: "min(a, b)" },
        where: ["abs(a - b) >= 2", ...POS, ...distinct(ANS)],
        answer: "x", unit: "cm", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "İki kenarı {a} cm ve {b} cm olan bir üçgenin üçüncü kenarı tam sayı (cm) olduğuna göre en az kaç cm olabilir?",
          "A triangle has two sides of {a} cm and {b} cm, and the third side is a whole number of cm. What is the smallest it can be?",
          "Ein Dreieck hat zwei Seiten von {a} cm und {b} cm; die dritte ist eine ganze Zahl von cm. Wie kurz kann sie höchstens sein?"),
        steps: {
          tr: ["Üçüncü kenar öbür iki kenarın farkından büyük olmalıdır: {=abs(a-b)} cm'den büyük.", "Tam sayı olduğundan en küçük değer {=abs(a-b)} + 1.", "{x} cm. (Sık hata: farkın kendisini almak.)"],
          en: ["The third side must be greater than the difference of the other two: greater than {=abs(a-b)} cm.", "Being a whole number, its smallest value is {=abs(a-b)} + 1.", "{x} cm. (Common mistake: taking the difference itself.)"],
          de: ["Die dritte Seite muss größer als die Differenz der anderen sein: größer als {=abs(a-b)} cm.", "Als ganze Zahl ist der kleinste Wert {=abs(a-b)} + 1.", "{x} cm. (Häufiger Fehler: die Differenz selbst nehmen.)"],
        } },
    ],
  });

  // ---------- 3) Kolay: Pisagor ----------
  add({
    id: "mat-tyt-pisagor", level: 1,
    vars: { t: { values: [1, 2, 3] }, k: { min: 1, max: 5 }, p: "pick(t, 3, 5, 8)", q: "pick(t, 4, 12, 15)", h: "pick(t, 5, 13, 17)", a: "k * p", b: "k * q", x: "k * h", d1: "a + b", d2: "k * h + k", d3: "b + 1", d4: "(a + b) / 2" },
    where: [...POS, ...distinct(ANS)],
    answer: "x", unit: "cm", distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "Dik kenarları {a} cm ve {b} cm olan bir dik üçgenin hipotenüsü kaç cm'dir?",
      "A right triangle has legs of {a} cm and {b} cm. How long is its hypotenuse?",
      "Ein rechtwinkliges Dreieck hat Katheten von {a} cm und {b} cm. Wie lang ist die Hypotenuse?"),
    steps: {
      tr: ["Pisagor bağıntısı: hipotenüs² = dik kenar² + dik kenar².", "{a}² + {b}² = {=a*a} + {=b*b} = {=a*a+b*b}.", "Hipotenüs = √{=a*a+b*b} = {x} cm. (Sık hata: kenarları doğrudan toplamak.)"],
      en: ["Pythagoras: hypotenuse² = leg² + leg².", "{a}² + {b}² = {=a*a} + {=b*b} = {=a*a+b*b}.", "Hypotenuse = √{=a*a+b*b} = {x} cm. (Common mistake: just adding the legs.)"],
      de: ["Satz des Pythagoras: Hypotenuse² = Kathete² + Kathete².", "{a}² + {b}² = {=a*a} + {=b*b} = {=a*a+b*b}.", "Hypotenuse = √{=a*a+b*b} = {x} cm. (Häufiger Fehler: die Katheten einfach addieren.)"],
    },
    // Kurgular: hipotenüs, dik kenar, merdiven, dikdörtgen köşegeni, iki yönde yürüyüş
    scenarios: [
      {},
      { vars: { t: { values: [1, 2, 3] }, k: { min: 1, max: 5 }, p: "pick(t, 3, 5, 8)", q: "pick(t, 4, 12, 15)", h: "pick(t, 5, 13, 17)", c: "k * h", a: "k * p", x: "k * q", d1: "c - a", d2: "c + a", d3: "x + k", d4: "(c + a) / 2" },
        where: [...POS, ...distinct(ANS)],
        answer: "x", unit: "cm", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir dik üçgenin hipotenüsü {c} cm, dik kenarlarından biri {a} cm'dir. Öbür dik kenar kaç cm'dir?",
          "A right triangle has a hypotenuse of {c} cm and one leg of {a} cm. How long is the other leg?",
          "Ein rechtwinkliges Dreieck hat die Hypotenuse {c} cm und eine Kathete von {a} cm. Wie lang ist die andere Kathete?"),
        steps: {
          tr: ["Dik kenar² = hipotenüs² − öbür dik kenar².", "{c}² − {a}² = {=c*c} − {=a*a} = {=c*c-a*a}.", "√{=c*c-a*a} = {x} cm. (Sık hata: uzunlukları doğrudan çıkarmak.)"],
          en: ["Leg² = hypotenuse² − other leg².", "{c}² − {a}² = {=c*c} − {=a*a} = {=c*c-a*a}.", "√{=c*c-a*a} = {x} cm. (Common mistake: subtracting the lengths directly.)"],
          de: ["Kathete² = Hypotenuse² − andere Kathete².", "{c}² − {a}² = {=c*c} − {=a*a} = {=c*c-a*a}.", "√{=c*c-a*a} = {x} cm. (Häufiger Fehler: die Längen direkt subtrahieren.)"],
        } },
      { vars: { k: { values: [1, 2] }, x: "4 * k", L: "5 * k", d: "3 * k", d1: "L - d", d2: "L + d", d3: "L", d4: "x + 1" },
        where: [...POS, ...distinct(ANS)],
        answer: "x", unit: "m", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "{L} m uzunluğundaki bir merdiven duvara dayanıyor. Merdivenin ayağı duvardan {d} m uzakta olduğuna göre merdivenin üst ucu yerden kaç m yüksektedir?",
          "A ladder {L} m long leans against a wall. Its foot is {d} m from the wall. How high up the wall does the top of the ladder reach, in m?",
          "Eine {L} m lange Leiter lehnt an einer Wand. Ihr Fuß steht {d} m von der Wand entfernt. Wie hoch reicht das obere Ende, in m?"),
        steps: {
          tr: ["Merdiven hipotenüstür; duvar ve yer dik kenarlardır.", "Yükseklik² = {L}² − {d}² = {=L*L} − {=d*d} = {=L*L-d*d}.", "Yükseklik = {x} m."],
          en: ["The ladder is the hypotenuse; wall and ground are the legs.", "Height² = {L}² − {d}² = {=L*L} − {=d*d} = {=L*L-d*d}.", "Height = {x} m."],
          de: ["Die Leiter ist die Hypotenuse; Wand und Boden sind die Katheten.", "Höhe² = {L}² − {d}² = {=L*L} − {=d*d} = {=L*L-d*d}.", "Höhe = {x} m."],
        } },
      { vars: { t: { values: [1, 2, 3] }, k: { values: [2, 3, 4, 5, 6] }, p: "pick(t, 3, 5, 8)", q: "pick(t, 4, 12, 15)", h: "pick(t, 5, 13, 17)", a: "k * p", b: "k * q", x: "k * h", d1: "a + b", d2: "2 * (a + b)", d3: "b", d4: "x + k" },
        where: [...POS, ...distinct(ANS)],
        answer: "x", unit: "cm", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Kısa kenarı {a} cm, uzun kenarı {b} cm olan dikdörtgen biçimli bir tablonun bir köşegeni kaç cm'dir?",
          "A rectangular board is {a} cm wide and {b} cm long. How long is one of its diagonals?",
          "Eine rechteckige Tafel ist {a} cm breit und {b} cm lang. Wie lang ist eine Diagonale?"),
        steps: {
          tr: ["Köşegen, dikdörtgeni iki dik üçgene böler; köşegen hipotenüstür.", "Köşegen² = {a}² + {b}² = {=a*a+b*b}.", "Köşegen = {x} cm."],
          en: ["The diagonal cuts the rectangle into two right triangles; it is the hypotenuse.", "Diagonal² = {a}² + {b}² = {=a*a+b*b}.", "Diagonal = {x} cm."],
          de: ["Die Diagonale teilt das Rechteck in zwei rechtwinklige Dreiecke; sie ist die Hypotenuse.", "Diagonale² = {a}² + {b}² = {=a*a+b*b}.", "Diagonale = {x} cm."],
        } },
      { vars: { t: { values: [1, 2, 3] }, k: { values: [1, 2, 3, 4] }, p: "pick(t, 3, 5, 8)", q: "pick(t, 4, 12, 15)", h: "pick(t, 5, 13, 17)", a: "k * 100 * p", b: "k * 100 * q", x: "k * 100 * h", d1: "a + b", d2: "b - a", d3: "x + 100", d4: "b" },
        where: [...POS, ...distinct(ANS)],
        answer: "x", unit: "m", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir öğrenci okul kapısından önce {a} m kuzeye, sonra {b} m doğuya yürüyor. Öğrenci kapıya kuş uçuşu kaç metre uzaklıktadır?",
          "A student walks {a} m north from the school gate, then {b} m east. How far from the gate is the student in a straight line, in metres?",
          "Eine Schülerin geht vom Schultor {a} m nach Norden und dann {b} m nach Osten. Wie weit ist sie in Luftlinie vom Tor entfernt, in Metern?"),
        steps: {
          tr: ["Kuzey ve doğu birbirine diktir: yürünen iki yol dik kenarlar, kuş uçuşu uzaklık hipotenüstür.", "Uzaklık² = {a}² + {b}².", "Uzaklık = {x} m. (Sık hata: yürünen yolları toplamak.)"],
          en: ["North and east are perpendicular: the two walks are the legs, the straight-line distance is the hypotenuse.", "Distance² = {a}² + {b}².", "Distance = {x} m. (Common mistake: adding the two walks.)"],
          de: ["Norden und Osten stehen senkrecht: die beiden Wege sind Katheten, die Luftlinie ist die Hypotenuse.", "Abstand² = {a}² + {b}².", "Abstand = {x} m. (Häufiger Fehler: die Wege addieren.)"],
        } },
    ],
  });

  // ---------- 4) Orta: benzerlik ve Tales ----------
  add({
    id: "mat-tyt-benzerlik", level: 2,
    vars: { a: { min: 2, max: 9 }, k: { values: [2, 3, 4] }, b: { min: 3, max: 12 }, x: "b * k", d1: "b + k", d2: "b * k + a", d3: "a * k", d4: "b * k * k" },
    where: ["a != b", ...POS, ...distinct(ANS)],
    answer: "x", unit: "cm", distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "ABC ve DEF üçgenleri benzerdir; A, D ile, B, E ile, C, F ile eşleşir. |AB| = {a} cm, |DE| = {=a*k} cm ve |BC| = {b} cm olduğuna göre |EF| kaç cm'dir?",
      "Triangles ABC and DEF are similar, with A matching D, B matching E and C matching F. |AB| = {a} cm, |DE| = {=a*k} cm and |BC| = {b} cm. How long is |EF|?",
      "Die Dreiecke ABC und DEF sind ähnlich; A entspricht D, B entspricht E, C entspricht F. |AB| = {a} cm, |DE| = {=a*k} cm und |BC| = {b} cm. Wie lang ist |EF|?"),
    steps: {
      tr: ["Benzer üçgenlerde karşılık gelen kenarlar orantılıdır.", "Benzerlik oranı: |DE| / |AB| = {=a*k} / {a} = {k}.", "|EF| = {k} · {b} = {x} cm. (Sık hata: oranı çarpmak yerine eklemek.)"],
      en: ["In similar triangles corresponding sides are proportional.", "Ratio of similarity: |DE| / |AB| = {=a*k} / {a} = {k}.", "|EF| = {k} · {b} = {x} cm. (Common mistake: adding instead of multiplying.)"],
      de: ["In ähnlichen Dreiecken sind entsprechende Seiten proportional.", "Ähnlichkeitsverhältnis: |DE| / |AB| = {=a*k} / {a} = {k}.", "|EF| = {k} · {b} = {x} cm. (Häufiger Fehler: addieren statt multiplizieren.)"],
    },
    // Kurgular: benzer kenar, gölge, alanlar oranı, Tales (paralel doğru), maket ölçeği
    scenarios: [
      {},
      { vars: { c: { values: [1, 2] }, g: { values: [2, 3, 4] }, m: { min: 3, max: 10 }, G: "g * m", x: "c * m", d1: "G / c", d2: "c * G", d3: "G - g + c", d4: "c * m + c" },
        where: [...POS, ...distinct(ANS)],
        answer: "x", unit: "m", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Güneşli bir günde {c} m boyundaki bir çubuğun gölgesi {g} m, aynı anda bir ağacın gölgesi {G} m ölçülüyor. Ağacın boyu kaç metredir?",
          "On a sunny day a stick {c} m tall casts a shadow of {g} m, and at the same moment a tree casts a shadow of {G} m. How tall is the tree, in metres?",
          "An einem sonnigen Tag wirft ein {c} m hoher Stab einen {g} m langen Schatten, ein Baum zur selben Zeit einen {G} m langen. Wie hoch ist der Baum?"),
        steps: {
          tr: ["Güneş ışınları paralel geldiği için çubuk–gölge ve ağaç–gölge üçgenleri benzerdir.", "Boy / gölge oranı aynıdır: {c} / {g} = ağaç / {G}.", "Ağaç = {G} · {c} / {g} = {x} m."],
          en: ["Sunlight arrives in parallel rays, so the stick–shadow and tree–shadow triangles are similar.", "Height / shadow is the same: {c} / {g} = tree / {G}.", "Tree = {G} · {c} / {g} = {x} m."],
          de: ["Sonnenstrahlen sind parallel, daher sind die Dreiecke Stab–Schatten und Baum–Schatten ähnlich.", "Höhe / Schatten ist gleich: {c} / {g} = Baum / {G}.", "Baum = {G} · {c} / {g} = {x} m."],
        } },
      { vars: { k: { values: [2, 3, 4, 5] }, A: { min: 3, max: 20 }, x: "A * k * k", d1: "A * k", d2: "A + k", d3: "A * k * k * k", d4: "A * 2 * k" },
        where: [...POS, ...distinct(ANS)],
        answer: "x", unit: "cm²", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "İki benzer üçgenden büyüğünün kenarları küçüğünün kenarlarının {k} katıdır. Küçük üçgenin alanı {A} cm² olduğuna göre büyük üçgenin alanı kaç cm²'dir?",
          "Of two similar triangles, the sides of the larger are {k} times those of the smaller. The smaller has an area of {A} cm². What is the area of the larger, in cm²?",
          "Von zwei ähnlichen Dreiecken hat das größere {k}-mal so lange Seiten wie das kleinere. Das kleinere hat {A} cm² Fläche. Wie groß ist die Fläche des größeren?"),
        steps: {
          tr: ["Benzer şekillerde alanların oranı, benzerlik oranının karesidir.", "Alan oranı: {k}² = {=k*k}.", "{A} · {=k*k} = {x} cm². (Sık hata: alanı da yalnız {k} katı almak.)"],
          en: ["For similar figures the ratio of the areas is the square of the ratio of similarity.", "Area ratio: {k}² = {=k*k}.", "{A} · {=k*k} = {x} cm². (Common mistake: multiplying the area by {k} only.)"],
          de: ["Bei ähnlichen Figuren ist das Flächenverhältnis das Quadrat des Ähnlichkeitsverhältnisses.", "Flächenverhältnis: {k}² = {=k*k}.", "{A} · {=k*k} = {x} cm². (Häufiger Fehler: die Fläche nur mit {k} multiplizieren.)"],
        } },
      { vars: { p: { min: 2, max: 8 }, q: { min: 2, max: 8 }, u: { min: 1, max: 4 }, AD: "p * u", DB: "q * u", AE: "p * 3", x: "q * 3", d1: "AE * p / q", d2: "AE + DB - AD", d3: "AE", d4: "q * 3 + 1" },
        where: ["p != q", ...POS, ...distinct(ANS)],
        answer: "x", unit: "cm", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir ABC üçgeninde D noktası AB kenarı, E noktası AC kenarı üzerindedir ve DE doğrusu BC kenarına paraleldir. |AD| = {AD} cm, |DB| = {DB} cm ve |AE| = {AE} cm olduğuna göre |EC| kaç cm'dir?",
          "In a triangle ABC, D lies on side AB and E on side AC, and line DE is parallel to BC. |AD| = {AD} cm, |DB| = {DB} cm and |AE| = {AE} cm. How long is |EC|?",
          "In einem Dreieck ABC liegt D auf AB und E auf AC, und DE ist parallel zu BC. |AD| = {AD} cm, |DB| = {DB} cm und |AE| = {AE} cm. Wie lang ist |EC|?"),
        steps: {
          tr: ["Tales: Paralel doğru üçgenin kenarlarını aynı oranda böler: |AD| / |DB| = |AE| / |EC|.", "{AD} / {DB} = {AE} / |EC|.", "|EC| = {AE} · {DB} / {AD} = {x} cm. (Sık hata: oranı ters kurmak.)"],
          en: ["Thales: a parallel line divides the sides in the same ratio: |AD| / |DB| = |AE| / |EC|.", "{AD} / {DB} = {AE} / |EC|.", "|EC| = {AE} · {DB} / {AD} = {x} cm. (Common mistake: setting up the ratio the wrong way round.)"],
          de: ["Strahlensatz: Die Parallele teilt die Seiten im gleichen Verhältnis: |AD| / |DB| = |AE| / |EC|.", "{AD} / {DB} = {AE} / |EC|.", "|EC| = {AE} · {DB} / {AD} = {x} cm. (Häufiger Fehler: das Verhältnis falsch herum ansetzen.)"],
        } },
      { vars: { o: { values: [50, 100, 200, 500] }, m: { min: 2, max: 30 }, x: "m * o / 100", d1: "m * o", d2: "m * o / 10", d3: "m * o / 1000", d4: "m + o" },
        where: ["x == round(x)", ...POS, ...distinct(ANS)],
        answer: "x", unit: "m", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir binanın maketi 1 : {o} ölçeğiyle yapılmıştır; maket gerçek binaya benzerdir. Maketin yüksekliği {m} cm olduğuna göre binanın gerçek yüksekliği kaç metredir?",
          "A model of a building is made at scale 1 : {o}; the model is similar to the real building. The model is {m} cm tall. How tall is the real building, in metres?",
          "Ein Gebäudemodell ist im Maßstab 1 : {o} gebaut und dem echten Gebäude ähnlich. Das Modell ist {m} cm hoch. Wie hoch ist das echte Gebäude in Metern?"),
        steps: {
          tr: ["Benzerlik oranı {o}: gerçek uzunluk maketin {o} katıdır.", "{m} cm · {o} = {=m*o} cm.", "{=m*o} cm = {x} m."],
          en: ["The ratio of similarity is {o}: real lengths are {o} times the model's.", "{m} cm · {o} = {=m*o} cm.", "{=m*o} cm = {x} m."],
          de: ["Das Ähnlichkeitsverhältnis ist {o}: echte Längen sind {o}-mal so groß.", "{m} cm · {o} = {=m*o} cm.", "{=m*o} cm = {x} m."],
        } },
    ],
  });

  // ---------- 5) Kolay: alan ve çevre ----------
  add({
    id: "mat-tyt-alan-cevre", level: 1,
    vars: { a: { min: 3, max: 20 }, h: { min: 2, max: 16 }, x: "a * h / 2", d1: "a * h", d2: "a + h", d3: "2 * (a + h)", d4: "a * h / 2 + a" },
    where: ["x == round(x)", ...POS, ...distinct(ANS)],
    answer: "x", unit: "cm²", distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "Bir kenarı {a} cm ve bu kenara ait yüksekliği {h} cm olan üçgenin alanı kaç cm²'dir?",
      "A triangle has a side of {a} cm and the height to that side is {h} cm. What is its area in cm²?",
      "Ein Dreieck hat eine Seite von {a} cm, die zugehörige Höhe ist {h} cm. Wie groß ist seine Fläche in cm²?"),
    steps: {
      tr: ["Üçgenin alanı = taban · yükseklik / 2.", "{a} · {h} / 2.", "= {x} cm². (Sık hata: 2'ye bölmeyi unutmak.)"],
      en: ["Area of a triangle = base · height / 2.", "{a} · {h} / 2.", "= {x} cm². (Common mistake: forgetting to divide by 2.)"],
      de: ["Dreiecksfläche = Grundseite · Höhe / 2.", "{a} · {h} / 2.", "= {x} cm². (Häufiger Fehler: nicht durch 2 teilen.)"],
    },
    // Kurgular: üçgen alanı, dikdörtgen bahçeye çit, yamuk alanı, daire alanı (π = 3), kare alanından çevre
    scenarios: [
      {},
      { vars: { a: { min: 5, max: 40 }, b: { min: 3, max: 30 }, x: "2 * (a + b)", d1: "a * b", d2: "a + b", d3: "4 * a", d4: "2 * (a + b) + 2" },
        where: ["a != b", ...POS, ...distinct(ANS)],
        answer: "x", unit: "m", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Kenarları {a} m ve {b} m olan dikdörtgen biçimli bir bahçenin çevresine tel çekilecektir. Kaç metre tel gerekir?",
          "A wire is to go all round a rectangular garden {a} m by {b} m. How many metres of wire are needed?",
          "Um einen rechteckigen Garten von {a} m mal {b} m soll ein Draht gespannt werden. Wie viele Meter Draht braucht man?"),
        steps: {
          tr: ["Gereken tel, bahçenin çevresidir.", "Dikdörtgenin çevresi = 2 · (uzun kenar + kısa kenar).", "2 · ({a} + {b}) = {x} m. (Sık hata: alanı hesaplamak.)"],
          en: ["The wire needed is the perimeter of the garden.", "Perimeter of a rectangle = 2 · (length + width).", "2 · ({a} + {b}) = {x} m. (Common mistake: computing the area.)"],
          de: ["Der Draht entspricht dem Umfang des Gartens.", "Umfang des Rechtecks = 2 · (Länge + Breite).", "2 · ({a} + {b}) = {x} m. (Häufiger Fehler: die Fläche berechnen.)"],
        } },
      { vars: { a: { min: 4, max: 20 }, c: { min: 2, max: 14 }, h: { min: 2, max: 12 }, x: "(a + c) * h / 2", d1: "(a + c) * h", d2: "a * c * h / 2", d3: "a * h / 2", d4: "(a + c) * h / 2 + h" },
        where: ["a != c", "x == round(x)", ...POS, ...distinct(ANS)],
        answer: "x", unit: "cm²", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Paralel kenarlarının uzunlukları {a} cm ve {c} cm, bu kenarlar arasındaki uzaklık {h} cm olan bir yamuğun alanı kaç cm²'dir?",
          "A trapezium has parallel sides of {a} cm and {c} cm, and the distance between them is {h} cm. What is its area in cm²?",
          "Ein Trapez hat parallele Seiten von {a} cm und {c} cm, ihr Abstand ist {h} cm. Wie groß ist die Fläche in cm²?"),
        steps: {
          tr: ["Yamuğun alanı = (paralel kenarların toplamı) · yükseklik / 2.", "({a} + {c}) · {h} / 2.", "= {x} cm²."],
          en: ["Area of a trapezium = (sum of the parallel sides) · height / 2.", "({a} + {c}) · {h} / 2.", "= {x} cm²."],
          de: ["Trapezfläche = (Summe der parallelen Seiten) · Höhe / 2.", "({a} + {c}) · {h} / 2.", "= {x} cm²."],
        } },
      { vars: { r: { min: 2, max: 12 }, x: "3 * r * r", d1: "6 * r", d2: "3 * r", d3: "9 * r * r", d4: "3 * r * r + 3" },
        where: [...POS, ...distinct(ANS)],
        answer: "x", unit: "cm²", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Yarıçapı {r} cm olan bir dairenin alanı kaç cm²'dir? (π yerine 3 alınız.)",
          "What is the area of a circle of radius {r} cm, in cm²? (Take π as 3.)",
          "Wie groß ist die Fläche eines Kreises mit Radius {r} cm in cm²? (Nimm π = 3.)"),
        steps: {
          tr: ["Dairenin alanı = π · r².", "3 · {r}² = 3 · {=r*r}.", "= {x} cm². (Sık hata: çevre formülünü, 2πr, kullanmak.)"],
          en: ["Area of a circle = π · r².", "3 · {r}² = 3 · {=r*r}.", "= {x} cm². (Common mistake: using the circumference formula, 2πr.)"],
          de: ["Kreisfläche = π · r².", "3 · {r}² = 3 · {=r*r}.", "= {x} cm². (Häufiger Fehler: die Umfangsformel 2πr nehmen.)"],
        } },
      { vars: { s: { min: 3, max: 20 }, A: "s * s", x: "4 * s", d1: "s", d2: "2 * s", d3: "A / 4", d4: "4 * s + 4" },
        where: [...POS, ...distinct(ANS)],
        answer: "x", unit: "cm", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Alanı {A} cm² olan kare biçimli bir peçetenin çevresi kaç cm'dir?",
          "A square napkin has an area of {A} cm². What is its perimeter in cm?",
          "Eine quadratische Serviette hat {A} cm² Fläche. Wie groß ist ihr Umfang in cm?"),
        steps: {
          tr: ["Karenin alanı kenar²: kenar = √{A} = {s} cm.", "Çevre = 4 · kenar.", "4 · {s} = {x} cm. (Sık hata: alanı 4'e bölmek.)"],
          en: ["The area of a square is side²: side = √{A} = {s} cm.", "Perimeter = 4 · side.", "4 · {s} = {x} cm. (Common mistake: dividing the area by 4.)"],
          de: ["Die Fläche eines Quadrats ist Seite²: Seite = √{A} = {s} cm.", "Umfang = 4 · Seite.", "4 · {s} = {x} cm. (Häufiger Fehler: die Fläche durch 4 teilen.)"],
        } },
    ],
  });

  // ---------- 6) Orta: çokgenler ----------
  add({
    id: "mat-tyt-cokgen", level: 2,
    vars: { n: { min: 5, max: 12 }, x: "(n - 2) * 180", d1: "n * 180", d2: "360", d3: "(n - 1) * 180", d4: "(n - 2) * 90" },
    where: [...POS, ...distinct(ANS)],
    answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "{n} kenarlı bir çokgenin iç açılarının toplamı kaç derecedir?",
      "What is the sum of the interior angles of a polygon with {n} sides, in degrees?",
      "Wie groß ist die Summe der Innenwinkel eines {n}-Ecks in Grad?"),
    steps: {
      tr: ["Bir köşeden çizilen köşegenler çokgeni {=n-2} üçgene böler.", "Her üçgenin iç açıları toplamı 180°.", "({n} − 2) · 180° = {x}°. (Sık hata: n · 180° almak.)"],
      en: ["Diagonals from one vertex split the polygon into {=n-2} triangles.", "Each triangle's angles add up to 180°.", "({n} − 2) · 180° = {x}°. (Common mistake: taking n · 180°.)"],
      de: ["Die Diagonalen von einer Ecke aus zerlegen das Vieleck in {=n-2} Dreiecke.", "Jedes Dreieck hat die Winkelsumme 180°.", "({n} − 2) · 180° = {x}°. (Häufiger Fehler: n · 180° nehmen.)"],
    },
    // Kurgular: iç açılar toplamı, düzgün çokgenin bir iç açısı, dış açıdan kenar sayısı, köşegen sayısı, el sıkışma
    scenarios: [
      {},
      { vars: { n: { values: [5, 6, 8, 9, 10, 12] }, x: "(n - 2) * 180 / n", d1: "360 / n", d2: "180 / n", d3: "(n - 2) * 180", d4: "(n - 2) * 180 / n + 10" },
        where: ["x == round(x)", ...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Kenarları ve açıları eşit olan {n} kenarlı düzgün bir çokgenin bir iç açısı kaç derecedir?",
          "How many degrees is one interior angle of a regular polygon with {n} sides?",
          "Wie viel Grad misst ein Innenwinkel eines regelmäßigen {n}-Ecks?"),
        steps: {
          tr: ["İç açılar toplamı: ({n} − 2) · 180° = {=(n-2)*180}°.", "Düzgün çokgende {n} açı eşittir.", "{=(n-2)*180}° / {n} = {x}°. (Sık hata: dış açıyı, 360°/{n} = {=360/n}°, vermek.)"],
          en: ["Sum of interior angles: ({n} − 2) · 180° = {=(n-2)*180}°.", "In a regular polygon the {n} angles are equal.", "{=(n-2)*180}° / {n} = {x}°. (Common mistake: giving the exterior angle, 360°/{n} = {=360/n}°.)"],
          de: ["Innenwinkelsumme: ({n} − 2) · 180° = {=(n-2)*180}°.", "Im regelmäßigen Vieleck sind die {n} Winkel gleich.", "{=(n-2)*180}° / {n} = {x}°. (Häufiger Fehler: den Außenwinkel 360°/{n} = {=360/n}° angeben.)"],
        } },
      { vars: { e: { values: [20, 24, 30, 36, 40, 45, 60, 72] }, x: "360 / e", d1: "180 / e", d2: "360 / e + 2", d3: "(180 - e) / 10", d4: "360 / e - 1" },
        where: ["x == round(x)", "d3 == round(d3)", ...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir düzgün çokgenin bir dış açısı {e}°'dir. Bu çokgen kaç kenarlıdır?",
          "One exterior angle of a regular polygon is {e}°. How many sides does the polygon have?",
          "Ein Außenwinkel eines regelmäßigen Vielecks misst {e}°. Wie viele Seiten hat das Vieleck?"),
        steps: {
          tr: ["Her çokgende dış açıların toplamı 360°'dir.", "Düzgün çokgende dış açılar eşittir: n · {e}° = 360°.", "n = 360 / {e} = {x}."],
          en: ["In every polygon the exterior angles add up to 360°.", "In a regular polygon they are equal: n · {e}° = 360°.", "n = 360 / {e} = {x}."],
          de: ["In jedem Vieleck ergeben die Außenwinkel zusammen 360°.", "Im regelmäßigen Vieleck sind sie gleich: n · {e}° = 360°.", "n = 360 / {e} = {x}."],
        } },
      { vars: { n: { min: 5, max: 15 }, x: "n * (n - 3) / 2", d1: "n * (n - 3)", d2: "n * (n - 1) / 2", d3: "n - 3", d4: "n * (n - 3) / 2 - 1" },
        where: [...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "{n} kenarlı bir dışbükey çokgenin toplam kaç köşegeni vardır?",
          "How many diagonals does a convex polygon with {n} sides have in total?",
          "Wie viele Diagonalen hat ein konvexes {n}-Eck insgesamt?"),
        steps: {
          tr: ["Her köşeden kendisi ve iki komşusu dışındaki {=n-3} köşeye köşegen çizilir.", "{n} · {=n-3} sayımında her köşegen iki kez sayılır.", "{n} · {=n-3} / 2 = {x}. (Sık hata: 2'ye bölmeyi unutmak.)"],
          en: ["From each vertex a diagonal goes to the {=n-3} vertices other than itself and its two neighbours.", "Counting {n} · {=n-3} counts every diagonal twice.", "{n} · {=n-3} / 2 = {x}. (Common mistake: forgetting to divide by 2.)"],
          de: ["Von jeder Ecke geht eine Diagonale zu den {=n-3} Ecken außer ihr selbst und den beiden Nachbarn.", "Beim Zählen {n} · {=n-3} wird jede Diagonale doppelt gezählt.", "{n} · {=n-3} / 2 = {x}. (Häufiger Fehler: nicht durch 2 teilen.)"],
        } },
      { vars: { S: { values: [540, 720, 900, 1080, 1260, 1440, 1620, 1800] }, x: "S / 180 + 2", d1: "S / 180", d2: "S / 360", d3: "S / 180 + 1", d4: "S / 90" },
        where: [...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "İç açılarının toplamı {S}° olan bir çokgen kaç kenarlıdır?",
          "A polygon has interior angles adding up to {S}°. How many sides does it have?",
          "Die Innenwinkel eines Vielecks ergeben zusammen {S}°. Wie viele Seiten hat es?"),
        steps: {
          tr: ["İç açılar toplamı (n − 2) · 180° formülüyle bulunur.", "(n − 2) · 180 = {S} ⇒ n − 2 = {=S/180}.", "n = {x}. (Sık hata: 2 eklemeyi unutmak.)"],
          en: ["The interior angle sum is (n − 2) · 180°.", "(n − 2) · 180 = {S} ⇒ n − 2 = {=S/180}.", "n = {x}. (Common mistake: forgetting to add 2.)"],
          de: ["Die Innenwinkelsumme ist (n − 2) · 180°.", "(n − 2) · 180 = {S} ⇒ n − 2 = {=S/180}.", "n = {x}. (Häufiger Fehler: die 2 nicht addieren.)"],
        } },
    ],
  });
})();
