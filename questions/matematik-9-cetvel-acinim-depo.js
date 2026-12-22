// MATEMATİK · 9-10. sınıf (Maarif MAT.9 Ölçme, MAT.9 Geometrik Cisimler, MAT.10 Geometrik Cisimler): cetvelden uzunluk
// okuma (cm ve mm); küp açınımında karşılıklı yüzler, çevre ve alan; dikdörtgenler prizması biçimindeki su deposunda hacim,
// litre ve su yüksekliği (şekilli) (#275). Kalıplar TYT'de çıkar; Maarif eşlemesi _mufredat-matematik.js'te. Her kalıp
// kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır. Cevaplar
// kodla hesaplanır; tools/solvers-matematik-9-cetvel-acinim-depo.js cetvelde milimetre milimetre sayarak, açınımı gerçekten
// katlayıp yüzlerin yönünü izleyerek, depoyu 1 dm³'lük küplerle doldurarak bağımsız olarak hesaplar.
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
  // cetvel: bas..son cm arası (milimetre çizgili); parçalar: [{ a, b (mm), cls, et }]
  const cetvel = (f, bas, son, parcalar, o = {}) => {
    const W = 330, x0 = 18, L = W - 36, mm = L / ((son - bas) * 10), y = 84, s = f.svg(W, 140 + (o.alt ? 16 : 0));
    const X = (m) => x0 + (m - bas * 10) * mm;
    parcalar.forEach((p, i) => { const yy = 44 - i * 0; s.add(f.rect(X(p.a), yy, X(p.b) - X(p.a), 26, p.cls || "liq", 3), f.rect(X(p.a), yy, X(p.b) - X(p.a), 26, "ln", 3)); if (p.et) s.add(f.text((X(p.a) + X(p.b)) / 2, yy + 13, p.et, { size: 12, cls: "b" })); s.add(f.line(X(p.a), yy + 26, X(p.a), y, "dash"), f.line(X(p.b), yy + 26, X(p.b), y, "dash")); });
    s.add(f.rect(x0 - 8, y, L + 16, 40, "liq3"), f.rect(x0 - 8, y, L + 16, 40, "ln"));
    if (o.kirik) s.add(f.polyline([[x0 - 8, y], [x0 - 12, y + 10], [x0 - 6, y + 20], [x0 - 12, y + 30], [x0 - 8, y + 40]], "ln"));
    for (let m = bas * 10; m <= son * 10; m++) {
      const cm = m % 10 === 0, yarim = m % 5 === 0;
      s.add(f.line(X(m), y, X(m), y + (cm ? 14 : yarim ? 10 : 6), "thin"));
      if (cm) s.add(f.text(X(m), y + 26, String(m / 10), { size: 11 }));
    }
    s.add(f.text(W - 10, y + 50, "cm", { size: 10, cls: "mut", a: "end" }));
    if (o.alt) s.add(f.text(W / 2, 140, o.alt, { size: 12, cls: "mut" }));
    return s;
  };
  // küp açınımı (artı biçimi): yuzler = { ust, on, alt, sol, sag, arka } → yazı
  const acinim = (f, y, o = {}) => {
    const u = 46, W = 4 * u + 40, s = f.svg(W, 3 * u + 20 + (o.alt ? 20 : 0)), x0 = 20, y0 = 10;
    const yer = { ust: [1, 0], sol: [0, 1], on: [1, 1], sag: [2, 1], arka: [3, 1], alt: [1, 2] };
    Object.entries(yer).forEach(([k, [i, j]]) => s.add(f.rect(x0 + i * u, y0 + j * u, u, u, o.vurgu === k ? "liq2" : "liq"), f.rect(x0 + i * u, y0 + j * u, u, u, "ln"), f.text(x0 + i * u + u / 2, y0 + j * u + u / 2, y[k] === undefined ? "" : String(y[k]), { size: 15, cls: "b" })));
    if (o.kenar) s.add(f.text(x0 + u / 2, y0 + 2 * u + 12, o.kenar, { size: 11, cls: "mut" }));
    if (o.alt) s.add(f.text(W / 2, 3 * u + 28, o.alt, { size: 12, cls: "mut" }));
    return s;
  };
  // su deposu: a × b taban, h yükseklik, w su yüksekliği (eğik izdüşüm)
  const depo = (f, a, b, h, w, o = {}) => {
    const W = 300, H = 230, s = f.svg(W, H), dx = 0.55 * Math.cos(Math.PI / 6), dy = 0.55 * Math.sin(Math.PI / 6);
    const k = Math.min((W - 90) / (a + b * dx), (H - 60) / (h + b * dy)), x0 = (W - k * (a + b * dx)) / 2 - 10, y0 = (H + k * (h + b * dy)) / 2;
    const P = (u, v, z) => [x0 + k * (u + v * dx), y0 - k * (z + v * dy)];
    s.add(f.poly([P(0, 0, 0), P(a, 0, 0), P(a, 0, w), P(0, 0, w)], "liq"), f.poly([P(a, 0, 0), P(a, b, 0), P(a, b, w), P(a, 0, w)], "liq"), f.poly([P(0, 0, w), P(a, 0, w), P(a, b, w), P(0, b, w)], "liq2"));
    const L = (p, q, c) => s.add(f.line(...P(...p), ...P(...q), c || "ln"));
    L([0, b, 0], [a, b, 0], "dash"); L([0, b, 0], [0, 0, 0], "dash"); L([0, b, 0], [0, b, h], "dash");
    L([0, 0, 0], [a, 0, 0]); L([a, 0, 0], [a, b, 0]); L([0, 0, 0], [0, 0, h]); L([a, 0, 0], [a, 0, h]); L([a, b, 0], [a, b, h]);
    L([0, 0, h], [a, 0, h]); L([a, 0, h], [a, b, h]); L([a, b, h], [0, b, h]); L([0, b, h], [0, 0, h]);
    const yaz = (p, t, ek = {}) => { const [x, y] = P(...p); s.add(f.text(x + (ek.dx || 0), y + (ek.dy || 0), t, { size: 12, halo: true, a: ek.a || "middle" })); };
    if (o.etA) yaz([a / 2, 0, 0], o.etA, { dy: 14 });
    if (o.etB) yaz([a, b / 2, 0], o.etB, { dx: 10, dy: 8, a: "start" });
    if (o.etH) yaz([0, 0, h / 2], o.etH, { dx: -8, a: "end" });
    if (o.etW) { const [x1, y1] = P(a, b, 0), [, y2] = P(a, b, w); s.add(f.line(x1 + 16, y1, x1 + 16, y2, "thin")); s.add(f.text(x1 + 20, (y1 + y2) / 2, o.etW, { size: 12, a: "start", halo: true })); }
    if (o.yazi) yaz(o.yazi[0], o.yazi[1]);
    return s;
  };

  const L = (f, tr, en, de) => f.t({ tr, en, de });
  const SEKIL = {
    "mat-9-cetvel-okuma": [
      (v, f) => cetvel(f, 0, Math.max(5, Math.ceil(v.L / 10) + 1), [{ a: 0, b: v.L, et: L(f, "silgi", "eraser", "Radiergummi") }]),
      (v, f) => cetvel(f, 0, Math.ceil(v.B / 10) + 1, [{ a: v.A, b: v.B, et: L(f, "kalem", "pencil", "Bleistift"), cls: "liq2" }]),
      (v, f) => cetvel(f, 0, Math.ceil(v.B / 10) + 1, [{ a: v.A, b: v.B, et: L(f, "anahtar", "key", "Schlüssel") }], { alt: L(f, "uzunluk cm olarak", "length in cm", "Länge in cm") }),
      (v, f) => cetvel(f, 0, Math.ceil((v.p + v.q) / 10) + 1, [{ a: 0, b: v.p, et: "A" }, { a: v.p, b: v.p + v.q, et: "B", cls: "liq2" }]),
      (v, f) => cetvel(f, v.s, v.s + Math.ceil(v.L / 10) + 1, [{ a: 10 * v.s, b: 10 * v.s + v.L, et: L(f, "tel", "wire", "Draht") }], { kirik: true }),
    ],
    "mat-9-kup-acinim": [
      (v, f) => acinim(f, { ust: v.t, on: v.fr, alt: v.bo, sol: v.le, sag: v.ri, arka: v.ba }, { vurgu: "on" }),
      (v, f) => acinim(f, { ust: v.a, alt: 7 - v.a, sol: v.b, sag: 7 - v.b, on: v.c, arka: "?" }, { vurgu: "arka", alt: L(f, "zar: karşılıklı yüzlerin toplamı 7", "die: opposite faces add up to 7", "Würfel: Gegenseiten ergeben 7") }),
      (v, f) => acinim(f, {}, { kenar: v.a + " cm", alt: L(f, "açınımın çevresi = ?", "perimeter of the net = ?", "Umfang des Netzes = ?") }),
      (v, f) => acinim(f, {}, { alt: L(f, "açınımın alanı ", "area of the net ", "Fläche des Netzes ") + 6 * v.a * v.a + " cm²" }),
      (v, f) => acinim(f, { ust: v.t, on: v.fr, alt: v.bo, sol: v.le, sag: v.ri, arka: v.ba }, { vurgu: "on", alt: L(f, "komşu dört yüzün toplamı = ?", "sum of the four side faces = ?", "Summe der vier Seitenflächen = ?") }),
    ],
    "mat-10-su-deposu": [
      (v, f) => depo(f, v.a, v.b, v.h, v.w, { etA: v.a + " dm", etB: v.b + " dm", etH: v.h + " dm", etW: v.w + " dm" }),
      (v, f) => depo(f, v.a, v.b, v.h, 0.001, { etA: v.a + " dm", etB: v.b + " dm", etH: v.h + " dm" }),
      (v, f) => depo(f, v.a, v.b, v.h, v.w, { etA: v.a + " dm", etB: v.b + " dm", etW: "+" + v.e + " dm" }),
      (v, f) => depo(f, v.a2, v.b2, v.h, v.w2, { etA: v.a2 + " dm", etB: v.b2 + " dm", etW: "?" }),
      (v, f) => depo(f, v.a, v.b, v.h, v.h / 2, { etA: v.a + " dm", etB: v.b + " dm", etH: v.h + " dm", etW: L(f, "yarısı dolu", "half full", "halb voll") }),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", ...t }));

  // ---------- 1) Cetvel okuma ----------
  add({
    id: "mat-9-cetvel-okuma", topic: "mat-sayilar", grade: 9, level: 1,
    ...K({ L: { min: 21, max: 79 }, x: "L", d1: "L / 10", d2: "L + 10", d3: "L - 1", d4: "floor(L / 10) * 10" }, ["L % 10 != 0"],
      T("Şekildeki silginin sol ucu cetvelin 0 çizgisindedir; cetvelde her küçük çizgi 1 mm'dir. Silginin uzunluğu kaç milimetredir?",
        "The left end of the eraser is at the 0 mark of the ruler; each small mark is 1 mm. How many millimetres long is the eraser?",
        "Das linke Ende des Radiergummis liegt bei der 0 des Lineals; jeder kleine Strich ist 1 mm. Wie viele Millimeter ist der Radiergummi lang?"),
      S(["Silginin sağ ucu {=floor(L/10)} cm çizgisini {=L%10} küçük çizgi geçer.", "1 cm = 10 mm: {=floor(L/10)} cm = {=10*floor(L/10)} mm.", "Uzunluk = {=10*floor(L/10)} + {=L%10} = {x} mm."],
        ["The right end goes {=L%10} small marks past the {=floor(L/10)} cm mark.", "1 cm = 10 mm: {=floor(L/10)} cm = {=10*floor(L/10)} mm.", "Length = {=10*floor(L/10)} + {=L%10} = {x} mm."],
        ["Das rechte Ende liegt {=L%10} kleine Striche hinter der {=floor(L/10)}-cm-Marke.", "1 cm = 10 mm: {=floor(L/10)} cm = {=10*floor(L/10)} mm.", "Länge = {=10*floor(L/10)} + {=L%10} = {x} mm."]), { unit: "mm" }),
    // Kurgular: 0'dan başlayan nesne (mm), 0'dan başlamayan nesne (mm), cm olarak ondalık, iki parçanın toplamı, kırık cetvel
    scenarios: [
      {},
      K({ A: { min: 5, max: 30 }, D: { min: 21, max: 69 }, B: "A + D", x: "D", d1: "B", d2: "D + 10", d3: "B - A + 1", d4: "D / 10" }, ["D % 10 != 0", "A % 10 != 0"],
        T("Şekildeki kalemin uçları cetvelde {=A/10} cm ve {=B/10} cm çizgilerinin hizasındadır. Kalemin uzunluğu kaç milimetredir?",
          "The ends of the pencil line up with the {=A/10} cm and {=B/10} cm marks of the ruler. How many millimetres long is the pencil?",
          "Die Enden des Stifts liegen bei den Marken {=A/10} cm und {=B/10} cm. Wie viele Millimeter ist der Stift lang?"),
        S(["Uçları milimetreye çevir: {=A/10} cm = {A} mm, {=B/10} cm = {B} mm.", "Uzunluk, iki okuma arasındaki farktır.", "{B} − {A} = {x} mm."],
          ["Convert the ends to millimetres: {=A/10} cm = {A} mm, {=B/10} cm = {B} mm.", "The length is the difference of the two readings.", "{B} − {A} = {x} mm."],
          ["Enden in Millimeter: {=A/10} cm = {A} mm, {=B/10} cm = {B} mm.", "Die Länge ist der Unterschied der beiden Ablesungen.", "{B} − {A} = {x} mm."]), { unit: "mm" }),
      K({ A: { min: 5, max: 30 }, D: { min: 21, max: 69 }, B: "A + D", x: "D / 10", d1: "D", d2: "B / 10", d3: "D / 10 + 1", d4: "D / 100" }, ["D % 10 != 0"],
        T("Şekildeki anahtarın uçları cetvelde {A} mm ve {B} mm çizgilerinin hizasındadır. Anahtarın uzunluğu kaç santimetredir?",
          "The ends of the key line up with the {A} mm and {B} mm marks. How many centimetres long is the key?",
          "Die Enden des Schlüssels liegen bei den Marken {A} mm und {B} mm. Wie viele Zentimeter ist der Schlüssel lang?"),
        S(["Uzunluk = {B} − {A} = {D} mm.", "1 cm = 10 mm olduğundan mm'yi 10'a böleriz.", "{D} ÷ 10 = {x} cm."],
          ["Length = {B} − {A} = {D} mm.", "1 cm = 10 mm, so divide the millimetres by 10.", "{D} ÷ 10 = {x} cm."],
          ["Länge = {B} − {A} = {D} mm.", "1 cm = 10 mm, also Millimeter durch 10 teilen.", "{D} ÷ 10 = {x} cm."]), { unit: "cm", decimals: 1 }),
      K({ p: { min: 11, max: 39 }, q: { min: 11, max: 39 }, x: "q", d1: "p + q", d2: "q - p", d3: "q + 10", d4: "p" }, ["q > p + 1"],
        T("Şekilde A ve B çubukları uç uca cetvelin üzerine konmuştur; A'nın sol ucu 0 çizgisindedir. A'nın uzunluğu {p} mm, B'nin sağ ucu ise cetvelde {=(p+q)/10} cm'yi göstermektedir. B çubuğu kaç milimetredir?",
          "Rods A and B lie end to end on the ruler; A starts at the 0 mark. A is {p} mm long and the right end of B reads {=(p+q)/10} cm. How many millimetres long is B?",
          "Die Stäbe A und B liegen aneinander auf dem Lineal; A beginnt bei 0. A ist {p} mm lang, das rechte Ende von B zeigt {=(p+q)/10} cm. Wie viele Millimeter ist B lang?"),
        S(["B'nin sağ ucu: {=(p+q)/10} cm = {=p+q} mm.", "B, A'nın bittiği {p} mm çizgisinden başlar.", "B = {=p+q} − {p} = {x} mm."],
          ["Right end of B: {=(p+q)/10} cm = {=p+q} mm.", "B starts where A ends, at {p} mm.", "B = {=p+q} − {p} = {x} mm."],
          ["Rechtes Ende von B: {=(p+q)/10} cm = {=p+q} mm.", "B beginnt dort, wo A endet, bei {p} mm.", "B = {=p+q} − {p} = {x} mm."]), { unit: "mm" }),
      K({ s: { min: 2, max: 6 }, L: { min: 21, max: 59 }, x: "L", d1: "L + 10 * s", d2: "L - 10", d3: "L + 1", d4: "(L + 10 * s) / 10" }, ["L % 10 != 0"],
        T("Şekildeki kırık cetvel {s} cm çizgisinden başlıyor. Telin sol ucu {s} cm çizgisinde, sağ ucu {=s+L/10} cm'nin hizasındadır. Telin uzunluğu kaç milimetredir?",
          "The broken ruler starts at the {s} cm mark. The wire starts at the {s} cm mark and ends at {=s+L/10} cm. How many millimetres long is the wire?",
          "Das abgebrochene Lineal beginnt bei der {s}-cm-Marke. Der Draht beginnt bei {s} cm und endet bei {=s+L/10} cm. Wie viele Millimeter ist er lang?"),
        S(["Uzunluk iki okuma arasındaki farktır; cetvelin 0'dan başlaması gerekmez.", "{=s+L/10} cm − {s} cm = {=L/10} cm.", "{=L/10} cm = {x} mm."],
          ["The length is the difference of the readings; the ruler need not start at 0.", "{=s+L/10} cm − {s} cm = {=L/10} cm.", "{=L/10} cm = {x} mm."],
          ["Die Länge ist der Unterschied der Ablesungen; das Lineal muss nicht bei 0 beginnen.", "{=s+L/10} cm − {s} cm = {=L/10} cm.", "{=L/10} cm = {x} mm."]), { unit: "mm" }),
    ],
  });

  // ---------- 2) Küp açınımı ----------
  const YUZ = { t: { min: 1, max: 20 }, fr: { min: 1, max: 20 }, bo: { min: 1, max: 20 }, le: { min: 1, max: 20 }, ri: { min: 1, max: 20 }, ba: { min: 1, max: 20 } };
  const FARKLI = ["t != fr", "t != bo", "t != le", "t != ri", "t != ba", "fr != bo", "fr != le", "fr != ri", "fr != ba", "bo != le", "bo != ri", "bo != ba", "le != ri", "le != ba", "ri != ba"];
  add({
    id: "mat-9-kup-acinim", topic: "mat-kati", grade: 9, level: 2,
    ...K({ ...YUZ, x: "ba", d1: "t", d2: "bo", d3: "le", d4: "ri" }, FARKLI,
      T("Şekildeki açınım katlanarak bir küp yapılıyor. Küpte, üzerinde {fr} yazan yüzün karşısındaki yüzde hangi sayı yazar?",
        "The net is folded into a cube. Which number is on the face opposite the face marked {fr}?",
        "Das Netz wird zu einem Würfel gefaltet. Welche Zahl steht auf der Fläche gegenüber der Fläche mit {fr}?"),
      S(["Artı biçimli açınımda ortadaki dört kare yan yüzleri sarar; aralarında bir kare atlayanlar karşılıklıdır.", "Yan sırada {le}, {fr}, {ri}, {ba}: {fr} ile {ba} arasında bir kare ({ri}) vardır.", "{fr} yüzünün karşısında {x} yazar."],
        ["In a cross-shaped net the row of four wraps around; squares one apart in that row are opposite.", "The row reads {le}, {fr}, {ri}, {ba}: between {fr} and {ba} lies one square ({ri}).", "Opposite {fr} is {x}."],
        ["Im Kreuznetz umläuft die Viererreihe den Würfel; Quadrate mit einem dazwischen liegen gegenüber.", "Die Reihe ist {le}, {fr}, {ri}, {ba}: zwischen {fr} und {ba} liegt ein Quadrat ({ri}).", "Gegenüber von {fr} steht {x}."])),
    // Kurgular: karşı yüz, zarın eksik yüzü, açınımın çevresi, alandan ayrıt, bir yüze komşu dört yüzün toplamı
    scenarios: [
      {},
      K({ a: { min: 1, max: 6 }, b: { min: 1, max: 6 }, c: { min: 1, max: 6 }, x: "7 - c", d1: "a", d2: "7 - a", d3: "b", d4: "7 - b" }, ["a + b != 7", "a != b", "a + c != 7", "a != c", "b + c != 7", "b != c"],
        T("Şekildeki açınım katlanınca, karşılıklı yüzlerindeki sayıların toplamı 7 olan bir oyun zarı oluşuyor. Soru işaretli yüze hangi sayı yazılmalıdır?",
          "When folded, the net makes a die whose opposite faces add up to 7. Which number belongs on the face with the question mark?",
          "Gefaltet ergibt das Netz einen Spielwürfel, bei dem gegenüberliegende Flächen zusammen 7 ergeben. Welche Zahl gehört auf die Fläche mit dem Fragezeichen?"),
        S(["Soru işaretli yüz, yan sırada {c} yazan yüzden bir kare sonradır; yani onun karşısındadır.", "Karşılıklı yüzlerin toplamı 7'dir.", "Aranan sayı = 7 − {c} = {x}."],
          ["The question-mark face is one square after the {c} face in the row, so it is opposite it.", "Opposite faces add up to 7.", "Aranan sayı = 7 − {c} = {x}."],
          ["Die Fläche mit dem Fragezeichen liegt in der Reihe ein Quadrat nach {c}, also gegenüber.", "Gegenüberliegende Flächen ergeben 7.", "Aranan sayı = 7 − {c} = {x}."])),
      K({ a: { min: 2, max: 12 }, x: "14 * a", d1: "12 * a", d2: "6 * a", d3: "24 * a", d4: "6 * a * a" }, ["d4 != x"],
        T("Şekildeki artı biçimli küp açınımında her karenin kenarı {a} cm'dir. Açınımın çevresi kaç cm'dir?",
          "In the cross-shaped cube net each square has side {a} cm. What is the perimeter of the net in cm?",
          "Im kreuzförmigen Würfelnetz hat jedes Quadrat die Seite {a} cm. Wie groß ist der Umfang des Netzes in cm?"),
        S(["Açınımın dış kenarını kare kenarı uzunluğunda parçalar olarak sayarız.", "Artı biçimli açınımın sınırında 14 kare kenarı vardır.", "Çevre = 14 · {a} = {x} cm."],
          ["Count the outline of the net in pieces as long as one square side.", "The outline of the cross-shaped net has 14 square sides.", "Perimeter = 14 · {a} = {x} cm."],
          ["Zähle den Rand des Netzes in Stücken einer Quadratseite.", "Der Rand des Kreuznetzes besteht aus 14 Quadratseiten.", "Umfang = 14 · {a} = {x} cm."]), { unit: "cm" }),
      K({ a: { min: 2, max: 12 }, x: "a", d1: "a * a", d2: "6 * a", d3: "a + 1", d4: "2 * a" }, ["d1 != x"],
        T("Şekildeki küp açınımının alanı {=6*a*a} cm²'dir. Bu açınımla yapılan küpün bir ayrıtı kaç cm'dir?",
          "The cube net has an area of {=6*a*a} cm². How long is one edge of the cube it makes, in cm?",
          "Das Würfelnetz hat eine Fläche von {=6*a*a} cm². Wie lang ist eine Kante des daraus gefalteten Würfels in cm?"),
        S(["Açınım 6 eş kareden oluşur.", "Bir kare: {=6*a*a} ÷ 6 = {=a*a} cm².", "Ayrıt = √{=a*a} = {x} cm."],
          ["The net consists of 6 equal squares.", "One square: {=6*a*a} ÷ 6 = {=a*a} cm².", "Edge = √{=a*a} = {x} cm."],
          ["Das Netz besteht aus 6 gleichen Quadraten.", "Ein Quadrat: {=6*a*a} ÷ 6 = {=a*a} cm².", "Kante = √{=a*a} = {x} cm."]), { unit: "cm" }),
      K({ ...YUZ, x: "t + bo + le + ri", d1: "t + fr + bo + le + ri + ba", d2: "t + bo + le + ri + ba", d3: "le + ri + ba + fr", d4: "t + bo + ba + fr" }, FARKLI,
        T("Şekildeki açınım katlanarak bir küp yapılıyor. Küpte {fr} yazan yüze komşu olan (onunla bir ayrıtı paylaşan) dört yüzdeki sayıların toplamı kaçtır?",
          "The net is folded into a cube. What is the sum of the numbers on the four faces next to the face marked {fr} (sharing an edge with it)?",
          "Das Netz wird zu einem Würfel gefaltet. Wie groß ist die Summe der Zahlen auf den vier Flächen, die an die Fläche mit {fr} grenzen (eine Kante teilen)?"),
        S(["Bir yüze komşu olmayan tek yüz, karşısındaki yüzdür: {fr} yüzünün karşısında {ba} vardır.", "Komşu yüzler: {t}, {bo}, {le}, {ri}.", "Toplam = {x}."],
          ["The only face not next to a face is the one opposite it: opposite {fr} is {ba}.", "Neighbouring faces: {t}, {bo}, {le}, {ri}.", "Sum = {x}."],
          ["Die einzige nicht angrenzende Fläche ist die gegenüberliegende: gegenüber von {fr} steht {ba}.", "Nachbarflächen: {t}, {bo}, {le}, {ri}.", "Summe = {x}."])),
    ],
  });

  // ---------- 3) Su deposu ----------
  const DEP = { a: { min: 3, max: 10 }, b: { min: 2, max: 8 }, h: { min: 4, max: 10 } };
  add({
    id: "mat-10-su-deposu", topic: "mat-kati", grade: 10, level: 2,
    ...K({ ...DEP, w: { min: 1, max: 9 }, x: "a * b * w", d1: "a * b * h", d2: "a * b * (h - w)", d3: "2 * (a + b) * w", d4: "a * b * w * 10" }, ["w < h"],
      T("Şekildeki dikdörtgenler prizması biçimindeki deponun tabanı {a} dm × {b} dm'dir ve depoda {w} dm yüksekliğinde su vardır. Depoda kaç litre su vardır? (1 dm³ = 1 L)",
        "The box-shaped tank has a {a} dm × {b} dm base and holds water {w} dm deep. How many litres of water are in it? (1 dm³ = 1 L)",
        "Der quaderförmige Tank hat eine Grundfläche von {a} dm × {b} dm, das Wasser steht {w} dm hoch. Wie viele Liter Wasser sind darin? (1 dm³ = 1 L)"),
      S(["Su da bir dikdörtgenler prizmasıdır: taban {a} × {b}, yükseklik {w}.", "Hacim = {a} · {b} · {w} = {x} dm³.", "1 dm³ = 1 L ⇒ {x} L."],
        ["The water is a box too: base {a} × {b}, height {w}.", "Volume = {a} · {b} · {w} = {x} dm³.", "1 dm³ = 1 L ⇒ {x} L."],
        ["Das Wasser ist auch ein Quader: Grundfläche {a} × {b}, Höhe {w}.", "Volumen = {a} · {b} · {w} = {x} dm³.", "1 dm³ = 1 L ⇒ {x} L."]), { unit: "L" }),
    // Kurgular: su hacmi, musluğun doldurma süresi, taşın hacmi, başka depoya aktarma, yarıdan 3/4'e doldurma
    scenarios: [
      {},
      K({ ...DEP, q: { values: [2, 4, 5, 8, 10] }, w: "0", x: "a * b * h / q", d1: "a * b * h", d2: "a * b * h / (2 * q)", d3: "(a + b + h) * q", d4: "a * b * h / q + 2" }, ["(a * b * h) % q == 0"],
        T("Şekildeki boş deponun boyutları {a} dm, {b} dm ve {h} dm'dir. Dakikada {q} litre su akıtan bir musluk depoyu kaç dakikada doldurur?",
          "The empty tank measures {a} dm, {b} dm and {h} dm. A tap delivers {q} litres per minute. How many minutes does it take to fill the tank?",
          "Der leere Tank misst {a} dm, {b} dm und {h} dm. Ein Hahn liefert {q} Liter pro Minute. In wie vielen Minuten ist der Tank voll?"),
        S(["Deponun hacmi: {a} · {b} · {h} = {=a*b*h} dm³ = {=a*b*h} L.", "Her dakika {q} L akar.", "Süre = {=a*b*h} ÷ {q} = {x} dakika."],
          ["Tank volume: {a} · {b} · {h} = {=a*b*h} dm³ = {=a*b*h} L.", "{q} L flow in every minute.", "Time = {=a*b*h} ÷ {q} = {x} minutes."],
          ["Tankvolumen: {a} · {b} · {h} = {=a*b*h} dm³ = {=a*b*h} L.", "Pro Minute fließen {q} L.", "Zeit = {=a*b*h} ÷ {q} = {x} Minuten."]), { unit: "dk" }),
      K({ ...DEP, w: { min: 2, max: 6 }, e: { min: 1, max: 3 }, x: "a * b * e", d1: "a * b * (w + e)", d2: "a * b * w", d3: "(a + b) * e", d4: "a * e" }, ["w + e < h", "d4 != d3"],
        T("Tabanı {a} dm × {b} dm olan şekildeki depoda {w} dm yüksekliğinde su vardır. İçine bir taş atılınca su tamamen taşın üstüne çıkıyor ve su seviyesi {e} dm yükseliyor. Taşın hacmi kaç dm³'tür?",
          "The tank has a {a} dm × {b} dm base and holds water {w} dm deep. A stone is dropped in, ends up fully under water, and the water level rises by {e} dm. What is the volume of the stone in dm³?",
          "Der Tank hat eine Grundfläche von {a} dm × {b} dm, das Wasser steht {w} dm hoch. Ein Stein wird hineingeworfen, ist ganz unter Wasser, und der Wasserspiegel steigt um {e} dm. Wie groß ist das Volumen des Steins in dm³?"),
        S(["Taş, kendi hacmi kadar suyu yukarı iter.", "Yükselen su: taban · yükselme = {a} · {b} · {e}.", "Taşın hacmi = {x} dm³."],
          ["The stone pushes up as much water as its own volume.", "Risen water: base · rise = {a} · {b} · {e}.", "Volume of the stone = {x} dm³."],
          ["Der Stein verdrängt so viel Wasser wie sein eigenes Volumen.", "Gestiegenes Wasser: Grundfläche · Anstieg = {a} · {b} · {e}.", "Volumen des Steins = {x} dm³."]), { unit: "dm³" }),
      K({ a: { min: 2, max: 6 }, b: { min: 2, max: 6 }, w: { min: 2, max: 8 }, a2: { min: 3, max: 10 }, b2: { min: 2, max: 8 }, h: "10", w2: "a * b * w / (a2 * b2)", x: "w2", d1: "w", d2: "a * b * w", d3: "w2 + 1", d4: "a2 * b2 * w / (a * b)" }, ["(a * b * w) % (a2 * b2) == 0", "a2 * b2 > a * b", "w2 >= 1", "d4 != x"],
        T("Tabanı {a} dm × {b} dm olan bir depoda {w} dm yüksekliğinde su vardır. Bu suyun tamamı, tabanı {a2} dm × {b2} dm olan şekildeki boş depoya boşaltılıyor. İkinci depoda su kaç dm yüksekliğe çıkar?",
          "A tank with a {a} dm × {b} dm base holds water {w} dm deep. All of it is poured into the empty tank shown, which has a {a2} dm × {b2} dm base. How deep is the water in the second tank, in dm?",
          "Ein Tank mit {a} dm × {b} dm Grundfläche enthält {w} dm hoch Wasser. Alles wird in den abgebildeten leeren Tank mit {a2} dm × {b2} dm Grundfläche gegossen. Wie hoch steht das Wasser dort (in dm)?"),
        S(["Su miktarı değişmez: {a} · {b} · {w} = {=a*b*w} dm³.", "Yeni yükseklik y için: {a2} · {b2} · y = {=a*b*w}.", "y = {=a*b*w} ÷ {=a2*b2} = {x} dm."],
          ["The amount of water stays the same: {a} · {b} · {w} = {=a*b*w} dm³.", "For the new depth y: {a2} · {b2} · y = {=a*b*w}.", "y = {=a*b*w} ÷ {=a2*b2} = {x} dm."],
          ["Die Wassermenge bleibt gleich: {a} · {b} · {w} = {=a*b*w} dm³.", "Für die neue Höhe y: {a2} · {b2} · y = {=a*b*w}.", "y = {=a*b*w} ÷ {=a2*b2} = {x} dm."]), { unit: "dm" }),
      K({ ...DEP, x: "a * b * h / 4", d1: "a * b * h / 2", d2: "3 * a * b * h / 4", d3: "a * b * h", d4: "a * b * h / 4 + a" }, ["h % 4 == 0"],
        T("Şekildeki {a} dm × {b} dm × {h} dm'lik depo yarısına kadar sudur. Deponun dörtte üçünün dolması için kaç litre daha su eklenmelidir?",
          "The {a} dm × {b} dm × {h} dm tank is half full. How many more litres are needed for it to be three quarters full?",
          "Der Tank mit {a} dm × {b} dm × {h} dm ist halb voll. Wie viele Liter fehlen, bis er zu drei Vierteln voll ist?"),
        S(["Deponun hacmi: {a} · {b} · {h} = {=a*b*h} L.", "Yarıdan dörtte üçe: 3/4 − 1/2 = 1/4 daha gerekir.", "Eklenecek su = {=a*b*h} ÷ 4 = {x} L."],
          ["Tank volume: {a} · {b} · {h} = {=a*b*h} L.", "From half to three quarters: 3/4 − 1/2 = 1/4 more is needed.", "Water to add = {=a*b*h} ÷ 4 = {x} L."],
          ["Tankvolumen: {a} · {b} · {h} = {=a*b*h} L.", "Von halb zu drei Vierteln: 3/4 − 1/2 = 1/4 fehlt.", "Hinzuzufügen = {=a*b*h} ÷ 4 = {x} L."]), { unit: "L" }),
    ],
  });
})();
