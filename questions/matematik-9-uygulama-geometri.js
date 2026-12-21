// MATEMATİK · 9. sınıf (Maarif MAT.9 Geometrik şekiller: dik üçgen ve benzerlik uygulamaları): Pisagor bağıntısının
// günlük durumlarda kullanımı ve gölge/ayna/ışınla benzer üçgenler (şekilli) (#251). Kalıplar TYT'de ve Maarif
// 9. sınıfta (_mufredat-matematik.js: 9) çıkar. Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır.
// Tüm metinler bu proje için özgün olarak yazılmıştır. Cevaplar kodla hesaplanır; tools/solvers-matematik-9-uygulama-geometri.js
// noktaları koordinatla yerleştirip uzaklıkları ölçerek ve ışın doğrularını kesiştirerek yeniden hesaplar.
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
  const t3 = (f, tr, en, de) => f.t({ tr, en, de });

  // ---------- şekil yardımcıları (şematik) ----------
  const sahne = (f, o) => f.geoSahne({ w: 300, h: 220, ...o });
  const SEKIL = {
    "mat-9-merdiven": [
      (v, f) => sahne(f, { noktalar: { _Z: [0, 0], _D: [0, 4.2], B: [0, 3.4], A: [2.2, 0], _Y: [3.4, 0] }, kenarlar: [["_Z", "_D"], ["_Z", "_Y"], ["A", "B"]], dolgu: [{ p: ["_Z", "A", "B"], cls: "liq" }], acilar: [{ k: ["A", "_Z", "B"], dik: true }], etiket: [{ s: ["A", "B"], et: f.n(v.k * v.c) + " m" }, { s: ["_Z", "A"], et: f.n(v.k * v.a) + " m" }, { s: ["_Z", "B"], et: "?" }], konum: { A: [0, 14], B: [-14, 0] } }),
      (v, f) => sahne(f, { noktalar: { A: [0, 0], _B: [4, 0], C: [4, 3], _D: [0, 3] }, kenarlar: [["A", "_B"], ["_B", "C"], ["C", "_D"], ["_D", "A"], ["A", "C"]], dolgu: [{ p: ["A", "_B", "C", "_D"], cls: "liq" }], etiket: [{ s: ["A", "_B"], et: f.n(v.k * v.b) }, { s: ["_B", "C"], et: f.n(v.k * v.a) }], yazi: [{ p: [1.6, 1.75], et: "?" }] }),
      (v, f) => sahne(f, { noktalar: { A: [0, 0], C: [3.2, 0], B: [3.2, 2.6] }, kenarlar: [["A", "C"], ["C", "B"], { s: ["A", "B"], kesik: true }], acilar: [{ k: ["A", "C", "B"], dik: true }], etiket: [{ s: ["A", "C"], et: f.n(v.k * v.a) + " km" }, { s: ["C", "B"], et: f.n(v.k * v.b) + " km" }, { s: ["A", "B"], et: "?" }], yazi: [{ p: [-0.2, 2.6], et: t3(f, "K ↑", "N ↑", "N ↑") }] }),
      (v, f) => sahne(f, { noktalar: { _Z: [0, 0], T: [0, 3.6], A: [2.4, 0], _Y: [3.2, 0] }, kenarlar: [["_Z", "T"], ["_Z", "_Y"], ["T", "A"]], acilar: [{ k: ["A", "_Z", "T"], dik: true }], etiket: [{ s: ["_Z", "T"], et: f.n(v.k * v.b) + " m" }, { s: ["T", "A"], et: f.n(v.k * v.c) + " m" }, { s: ["_Z", "A"], et: "?" }], konum: { A: [0, 14] } }),
      (v, f) => sahne(f, { noktalar: { _Z: [0, 0], _D: [0, 4.2], _B: [0, 3.6], _A: [1.2, 0], _B2: [0, 2.6], _A2: [2.6, 0], _Y: [3.4, 0] }, kenarlar: [["_Z", "_D"], ["_Z", "_Y"], { s: ["_A", "_B"], kesik: true }, ["_A2", "_B2"]], isaret: ["_B", "_B2", "_A", "_A2"], yazi: [{ p: [-0.55, 3.1], et: f.n(v.k * (v.h1 - v.h2)) }, { p: [1.9, -0.4], et: "?" }, { p: [0.75, 3.35], et: t3(f, "önce", "before", "vorher") }, { p: [1.9, 1.5], et: t3(f, "sonra", "after", "nachher") }] }),
    ],
    "mat-9-golge-benzerlik": [
      (v, f) => sahne(f, { noktalar: { _1: [0, 0], C: [0, 1.2], _2: [1.4, 0], _3: [2.4, 0], A: [2.4, 3.2], _4: [6.2, 0] }, kenarlar: [["_1", "_4"], ["_1", "C"], { s: ["C", "_2"], kesik: true }, ["_3", "A"], { s: ["A", "_4"], kesik: true }], etiket: [{ s: ["_1", "C"], et: f.n(v.p) + " m" }, { s: ["_1", "_2"], et: f.n(v.q) + " m" }, { s: ["_3", "_4"], et: f.n(v.q * v.t) + " m" }, { s: ["_3", "A"], et: "?" }] }),
      (v, f) => sahne(f, { noktalar: { L: [0, 3.6], _0: [0, 0], P: [3.2, 1.6], _p: [3.2, 0], S: [4.8, 0] }, kenarlar: [["_0", "L"], ["_0", "S"], ["_p", "P"], { s: ["L", "S"], kesik: true }], etiket: [{ s: ["_0", "_p"], et: f.n(v.dd) + " m" }, { s: ["_p", "S"], et: f.n(v.s) + " m" }, { s: ["_0", "L"], et: "?" }], konum: { L: [-12, 0] } }),
      (v, f) => sahne(f, { noktalar: { G: [0, 1.4], _g: [0, 0], M: [1.8, 0], _b: [5.6, 0], H: [5.6, 3.6] }, kenarlar: [["_g", "_b"], ["_g", "G"], ["_b", "H"], { s: ["G", "M"], kesik: true }, { s: ["M", "H"], kesik: true }], isaret: ["M"], etiket: [{ s: ["_g", "G"], et: f.n(v.e) + " m" }, { s: ["_g", "M"], et: f.n(v.a) + " m" }, { s: ["M", "_b"], et: f.n(v.a * v.t) + " m" }, { s: ["_b", "H"], et: "?" }], konum: { M: [0, 14] } }),
      (v, f) => sahne(f, { noktalar: { O1: [0, 3], O2: [0, 0], D: [4, 1.5], I1: [5.4, 0.9], I2: [5.4, 2.1] }, kenarlar: [["O1", "O2"], ["I1", "I2"], { s: ["O1", "I1"], kesik: true }, { s: ["O2", "I2"], kesik: true }], isaret: ["D"], etiket: [{ s: ["O1", "O2"], et: f.n(v.x0 * v.t) + " cm" }, { s: ["I1", "I2"], et: "?" }], yazi: [{ p: [2, -0.4], et: f.n(v.dd * v.t) + " cm" }, { p: [4.7, -0.4], et: f.n(v.dd) + " cm" }] }),
      (v, f) => sahne(f, { noktalar: { L: [0, 3.6], _0: [0, 0], P: [2.6, 1.6], _p: [2.6, 0], S: [4.2, 0] }, kenarlar: [["_0", "L"], ["_0", "S"], ["_p", "P"], { s: ["L", "S"], kesik: true }], etiket: [{ s: ["_0", "_p"], et: f.n(v.dd) + " m" }, { s: ["_p", "S"], et: "?" }, { s: ["_0", "L"], et: f.n(v.H) + " m" }, ], yazi: [{ p: [2.05, 0.8], et: f.n(v.h) + " m" }], konum: { L: [-12, 0] } }),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 9, ...t }));

  // ---------- 1) Pisagor uygulamaları ----------
  const UC = { i: { min: 1, max: 6 }, a: "pick(i, 3, 6, 5, 8, 7, 9)", b: "pick(i, 4, 8, 12, 15, 24, 12)", c: "pick(i, 5, 10, 13, 17, 25, 15)", k: { min: 1, max: 2 } };
  add({
    id: "mat-9-merdiven", topic: "mat-geometri", level: 1,
    ...K({ ...UC, x: "k * b", d1: "k * (c - a)", d2: "k * (c + a)", d3: "k * c", d4: "k * b + 1" }, [],
      T("{=k*c} m uzunluğundaki bir merdiven duvara dayanmıştır; merdivenin ayağı duvardan {=k*a} m uzaktadır. Merdivenin üst ucu yerden kaç m yüksektedir?",
        "A {=k*c} m ladder leans against a wall with its foot {=k*a} m from the wall. How high up the wall does the top reach, in m?",
        "Eine {=k*c} m lange Leiter lehnt an einer Wand; ihr Fuß steht {=k*a} m von der Wand entfernt. Wie hoch reicht das obere Ende in m?"),
      S(["Duvar, yer ve merdiven bir dik üçgen oluşturur; merdiven hipotenüstür.", "h² = {=k*c}² − {=k*a}² = {=k*k*b*b}.", "h = {x} m."],
        ["Wall, ground and ladder form a right triangle; the ladder is the hypotenuse.", "h² = {=k*c}² − {=k*a}² = {=k*k*b*b}.", "h = {x} m."],
        ["Wand, Boden und Leiter bilden ein rechtwinkliges Dreieck; die Leiter ist die Hypotenuse.", "h² = {=k*c}² − {=k*a}² = {=k*k*b*b}.", "h = {x} m."]), { unit: "m" }),
    // Kurgular: merdiven yüksekliği, ekran köşegeni, gemi rotası, gergi teli, kayan merdiven
    scenarios: [
      {},
      K({ ...UC, x: "k * c", d1: "k * (a + b)", d2: "k * b", d3: "k * c + 2", d4: "k * (b - a) + k * c" }, [],
        T("Dikdörtgen biçimli bir ekranın genişliği {=k*b} birim, yüksekliği {=k*a} birimdir. Ekranın köşegeni kaç birimdir?",
          "A rectangular screen is {=k*b} units wide and {=k*a} units high. How long is its diagonal?",
          "Ein rechteckiger Bildschirm ist {=k*b} Einheiten breit und {=k*a} Einheiten hoch. Wie lang ist seine Diagonale?"),
        S(["Köşegen, kenarlarla dik üçgen oluşturur.", "d² = {=k*b}² + {=k*a}² = {=k*k*c*c}.", "d = {x} birim."],
          ["The diagonal forms a right triangle with the sides.", "d² = {=k*b}² + {=k*a}² = {=k*k*c*c}.", "d = {x} units."],
          ["Die Diagonale bildet mit den Seiten ein rechtwinkliges Dreieck.", "d² = {=k*b}² + {=k*a}² = {=k*k*c*c}.", "d = {x} Einheiten."])),
      K({ ...UC, x: "k * c", d1: "k * (a + b)", d2: "k * (b - a)", d3: "k * c + k * a", d4: "2 * k * c" }, [],
        T("Bir tekne limandan doğuya {=k*a} km, sonra kuzeye {=k*b} km gidiyor. Tekne limana kuş uçuşu kaç km uzaktadır?",
          "A boat sails {=k*a} km east from the harbour, then {=k*b} km north. How far is it from the harbour in a straight line, in km?",
          "Ein Boot fährt vom Hafen {=k*a} km nach Osten, dann {=k*b} km nach Norden. Wie weit ist es in Luftlinie vom Hafen entfernt, in km?"),
        S(["Doğu ve kuzey yönleri dik açı yapar.", "AB² = {=k*a}² + {=k*b}² = {=k*k*c*c}.", "AB = {x} km; gidilen yol ({=k*(a+b)} km) bundan uzundur."],
          ["East and north are at right angles.", "AB² = {=k*a}² + {=k*b}² = {=k*k*c*c}.", "AB = {x} km; the distance sailed ({=k*(a+b)} km) is longer."],
          ["Osten und Norden stehen senkrecht zueinander.", "AB² = {=k*a}² + {=k*b}² = {=k*k*c*c}.", "AB = {x} km; die gefahrene Strecke ({=k*(a+b)} km) ist länger."]), { unit: "km" }),
      K({ ...UC, x: "k * a", d1: "k * (c - b)", d2: "k * b", d3: "k * (a + 1)", d4: "k * c" }, [],
        T("{=k*b} m yüksekliğindeki bir direğin tepesinden yere {=k*c} m uzunluğunda gergin bir tel bağlanıyor. Telin yere bağlandığı nokta direğin dibinden kaç m uzaktadır?",
          "A taut wire {=k*c} m long runs from the top of a {=k*b} m pole to the ground. How far from the foot of the pole is it fixed, in m?",
          "Ein straff gespannter Draht von {=k*c} m Länge führt von der Spitze eines {=k*b} m hohen Mastes zum Boden. Wie weit vom Fuß des Mastes ist er befestigt, in m?"),
        S(["Direk yere diktir; tel hipotenüstür.", "u² = {=k*c}² − {=k*b}² = {=k*k*a*a}.", "u = {x} m."],
          ["The pole is perpendicular to the ground; the wire is the hypotenuse.", "u² = {=k*c}² − {=k*b}² = {=k*k*a*a}.", "u = {x} m."],
          ["Der Mast steht senkrecht; der Draht ist die Hypotenuse.", "u² = {=k*c}² − {=k*b}² = {=k*k*a*a}.", "u = {x} m."]), { unit: "m" }),
      K({ i: { min: 1, max: 3 }, k: { min: 1, max: 2 }, c: "25", h1: "pick(i, 24, 24, 20)", h2: "pick(i, 20, 15, 7)", f1: "pick(i, 7, 7, 15)", f2: "pick(i, 15, 20, 24)", x: "k * (f2 - f1)", d1: "k * (h1 - h2)", d2: "k * f2", d3: "k * (f2 - f1 + h1 - h2)", d4: "k * f1" }, [],
        T("{=25*k} dm uzunluğundaki bir merdivenin üst ucu duvarda yerden {=k*h1} dm yüksekliktedir. Üst uç duvar boyunca {=k*(h1-h2)} dm aşağı kayarsa merdivenin ayağı duvardan kaç dm daha uzaklaşır?",
          "A {=25*k} dm ladder has its top {=k*h1} dm up a wall. If the top slides {=k*(h1-h2)} dm down the wall, how many dm further from the wall does the foot move?",
          "Eine {=25*k} dm lange Leiter reicht an der Wand {=k*h1} dm hoch. Rutscht das obere Ende {=k*(h1-h2)} dm an der Wand nach unten, um wie viele dm entfernt sich der Fuß weiter von der Wand?"),
        S(["Önce: ayak² = {=25*k}² − {=k*h1}² ⇒ ayak = {=k*f1} dm.", "Sonra yükseklik {=k*h2} dm: ayak² = {=25*k}² − {=k*h2}² ⇒ ayak = {=k*f2} dm.", "Fark = {=k*f2} − {=k*f1} = {x} dm."],
          ["Before: foot² = {=25*k}² − {=k*h1}² ⇒ foot = {=k*f1} dm.", "After, height {=k*h2} dm: foot² = {=25*k}² − {=k*h2}² ⇒ foot = {=k*f2} dm.", "Difference = {=k*f2} − {=k*f1} = {x} dm."],
          ["Vorher: Fuß² = {=25*k}² − {=k*h1}² ⇒ Fuß = {=k*f1} dm.", "Nachher, Höhe {=k*h2} dm: Fuß² = {=25*k}² − {=k*h2}² ⇒ Fuß = {=k*f2} dm.", "Differenz = {=k*f2} − {=k*f1} = {x} dm."]), { unit: "dm" }),
    ],
  });

  // ---------- 2) Gölge, ayna ve ışınla benzerlik ----------
  add({
    id: "mat-9-golge-benzerlik", topic: "mat-geometri", level: 2,
    ...K({ p: { min: 1, max: 3 }, q: { min: 2, max: 5 }, t: { min: 3, max: 9 }, x: "p * t", d1: "q * t", d2: "p + q * t", d3: "p * t + q", d4: "p * t + p" }, ["p != q"],
      T("Aynı anda {p} m boyundaki bir çubuğun gölgesi {q} m, bir ağacın gölgesi {=q*t} m ölçülüyor. Ağacın boyu kaç m'dir?",
        "At the same moment, a {p} m stick casts a {q} m shadow and a tree casts a {=q*t} m shadow. How tall is the tree in m?",
        "Zur selben Zeit wirft ein {p} m hoher Stab einen {q} m langen Schatten und ein Baum einen {=q*t} m langen Schatten. Wie hoch ist der Baum in m?"),
      S(["Güneş ışınları paraleldir; çubuk ve ağaç benzer dik üçgenler oluşturur.", "Boy / gölge oranı aynıdır: h / {=q*t} = {p} / {q}.", "h = {=q*t} · {p} / {q} = {x} m."],
        ["Sun rays are parallel; the stick and the tree form similar right triangles.", "Height / shadow is the same: h / {=q*t} = {p} / {q}.", "h = {=q*t} · {p} / {q} = {x} m."],
        ["Sonnenstrahlen sind parallel; Stab und Baum bilden ähnliche rechtwinklige Dreiecke.", "Höhe / Schatten ist gleich: h / {=q*t} = {p} / {q}.", "h = {=q*t} · {p} / {q} = {x} m."]), { unit: "m" }),
    // Kurgular: çubuk ve ağaç gölgesi, sokak lambasının boyu, ayna yöntemi, iğne deliği kamerası, lambadan uzaklaşan kişinin gölgesi
    scenarios: [
      {},
      K({ i: { min: 1, max: 4 }, hh: "pick(i, 150, 160, 170, 180)", m: { min: 2, max: 5 }, s: { min: 1, max: 4 }, dd: "s * m", x: "hh * (1 + m)", d1: "hh * m", d2: "hh * (2 + m)", d3: "hh + 100 * dd", d4: "hh * s" }, ["d4 != x"],
        T("Boyu {hh} cm olan bir kişi sokak lambasının dibinden {dd} m uzakta duruyor; lambanın ışığıyla oluşan gölgesi {s} m uzunluğundadır. Lambanın yerden yüksekliği kaç cm'dir?",
          "A person {hh} cm tall stands {dd} m from the foot of a street lamp; the shadow made by the lamp is {s} m long. How high is the lamp above the ground, in cm?",
          "Eine {hh} cm große Person steht {dd} m vom Fuß einer Straßenlaterne entfernt; ihr Schatten im Laternenlicht ist {s} m lang. Wie hoch hängt die Lampe in cm?"),
        S(["Gölgenin ucundan bakınca iki benzer üçgen oluşur: tabanlar {s} m ve {dd} + {s} = {=dd+s} m.", "Lamba / kişi = {=dd+s} / {s} = {=1+m}.", "Lamba = {hh} · {=1+m} = {x} cm."],
          ["Seen from the tip of the shadow, two similar triangles form: bases {s} m and {dd} + {s} = {=dd+s} m.", "Lamp / person = {=dd+s} / {s} = {=1+m}.", "Lamp = {hh} · {=1+m} = {x} cm."],
          ["Von der Schattenspitze aus entstehen zwei ähnliche Dreiecke: Grundseiten {s} m und {dd} + {s} = {=dd+s} m.", "Lampe / Person = {=dd+s} / {s} = {=1+m}.", "Lampe = {hh} · {=1+m} = {x} cm."]), { unit: "cm" }),
      K({ i: { min: 1, max: 4 }, e: "pick(i, 1.5, 1.6, 1.7, 1.8)", a: { min: 2, max: 4 }, t: { min: 5, max: 15 }, x: "e * t", d1: "a * t", d2: "e * t + e", d3: "e * a", d4: "e * t / 2" }, [],
        T("Yere konan küçük bir aynaya bakan, göz yüksekliği {e} m olan bir öğrenci, aynadan {a} m uzaktayken binanın tepesini aynada görüyor. Ayna binanın dibinden {=a*t} m uzakta ise binanın yüksekliği kaç m'dir?",
          "A student whose eyes are {e} m above the ground stands {a} m from a small mirror on the ground and sees the top of a building in it. The mirror is {=a*t} m from the foot of the building. How tall is the building in m?",
          "Eine Person mit Augenhöhe {e} m steht {a} m von einem kleinen Spiegel am Boden entfernt und sieht darin die Spitze eines Gebäudes. Der Spiegel liegt {=a*t} m vom Fuß des Gebäudes entfernt. Wie hoch ist das Gebäude in m?"),
        S(["Işın aynada eşit açıyla yansır; iki dik üçgen benzerdir.", "h / {=a*t} = {e} / {a}.", "h = {e} · {t} = {x} m."],
          ["The ray reflects at equal angles; the two right triangles are similar.", "h / {=a*t} = {e} / {a}.", "h = {e} · {t} = {x} m."],
          ["Der Strahl wird unter gleichen Winkeln reflektiert; die beiden rechtwinkligen Dreiecke sind ähnlich.", "h / {=a*t} = {e} / {a}.", "h = {e} · {t} = {x} m."]), { unit: "m" }),
      K({ x0: { min: 2, max: 9 }, t: { min: 10, max: 40 }, dd: { min: 5, max: 20 }, x: "x0", d1: "x0 * t", d2: "dd", d3: "x0 + 1", d4: "2 * x0" }, ["dd != x0", "dd != 2 * x0"],
        T("İğne deliği kamerasında {=x0*t} cm boyundaki bir nesne delikten {=dd*t} cm uzaktadır; ters görüntü delikten {dd} cm uzaktaki perdeye düşüyor. Görüntünün boyu kaç cm'dir?",
          "In a pinhole camera, an object {=x0*t} cm tall is {=dd*t} cm from the hole; the inverted image falls on a screen {dd} cm behind the hole. How tall is the image in cm?",
          "In einer Lochkamera steht ein {=x0*t} cm hoher Gegenstand {=dd*t} cm vor dem Loch; das umgekehrte Bild fällt auf einen Schirm {dd} cm hinter dem Loch. Wie groß ist das Bild in cm?"),
        S(["Işınlar delikte kesişir; iki üçgen ters konumda benzerdir.", "Görüntü / nesne = {dd} / {=dd*t} = 1 / {t}.", "Görüntü = {=x0*t} / {t} = {x} cm."],
          ["The rays cross at the hole; the two triangles are similar and inverted.", "Image / object = {dd} / {=dd*t} = 1 / {t}.", "Image = {=x0*t} / {t} = {x} cm."],
          ["Die Strahlen kreuzen sich im Loch; die beiden Dreiecke sind ähnlich und umgekehrt.", "Bild / Gegenstand = {dd} / {=dd*t} = 1 / {t}.", "Bild = {=x0*t} / {t} = {x} cm."]), { unit: "cm" }),
      K({ i: { min: 1, max: 4 }, h: "pick(i, 1.5, 1.6, 1.8, 2)", r: { min: 2, max: 4 }, u: { min: 2, max: 8 }, H: "h * r", dd: "(r - 1) * u", x: "u", d1: "dd", d2: "u * r", d3: "u + 1", d4: "dd + 2 * u" }, ["d1 != x"],
        T("Yerden {H} m yükseklikteki bir sokak lambasının dibinden {dd} m uzakta, boyu {h} m olan bir kişi duruyor. Kişinin lamba ışığıyla oluşan gölgesi kaç m'dir?",
          "A person {h} m tall stands {dd} m from the foot of a street lamp that is {H} m high. How long is the person's shadow in the lamplight, in m?",
          "Eine {h} m große Person steht {dd} m vom Fuß einer {H} m hohen Straßenlaterne entfernt. Wie lang ist ihr Schatten im Laternenlicht in m?"),
        S(["Gölge g olsun; büyük üçgenin tabanı {dd} + g.", "{H} / {h} = ({dd} + g) / g ⇒ {r}g = {dd} + g.", "{=r-1}g = {dd} ⇒ g = {x} m."],
          ["Let the shadow be g; the big triangle has base {dd} + g.", "{H} / {h} = ({dd} + g) / g ⇒ {r}g = {dd} + g.", "{=r-1}g = {dd} ⇒ g = {x} m."],
          ["Der Schatten sei g; das große Dreieck hat die Grundseite {dd} + g.", "{H} / {h} = ({dd} + g) / g ⇒ {r}g = {dd} + g.", "{=r-1}g = {dd} ⇒ g = {x} m."]), { unit: "m" }),
    ],
  });
})();
