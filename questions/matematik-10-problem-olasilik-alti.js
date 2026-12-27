// MATEMATİK · 10. sınıf: problem (kolay ve açık uçlu) ile olasılık (açık uçlu karar) kalıpları (#306).
// Her kalıpta 5 kurgu ve ayrı şekil. Metinler bu proje için özgündür; tools/solvers-matematik-10-problem-olasilik-alti.js sayarak doğrular.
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
  const nokta = (f, s, p, bos) => s.add(f.circle(p[0], p[1], 3.5, bos ? "obj" : "dot"));
  const elips = (f, cx, cy, rx, ry, cls) => f.path(`M${cx - rx},${cy} A${rx},${ry} 0 1 0 ${cx + rx},${cy} A${rx},${ry} 0 1 0 ${cx - rx},${cy} Z`, cls || "ln");
  const yarim = (f, cx, cy, rx, ry, on) => f.path(`M${cx - rx},${cy} A${rx},${ry} 0 0 ${on ? 0 : 1} ${cx + rx},${cy}`, on ? "ln" : "dash");
  const ekle = (id, level, topic, AL) => QB.add({ subject: "matematik", grade: 10, id, topic, level, ...AL[0], scenarios: [{}, ...AL.slice(1)] });
  const kutu = (f, s, x, y, w, h, cls) => s.add(f.rect(x, y, w, h, cls || "obj"), f.rect(x, y, w, h, "ln"));
  const tablo = (f, s, x, y, w, rows, h) => s.add(f.table(x, y, w, h || 26, rows));
  const say = (points, answer, text, solution, extra) => ({ kind: "number", points, unit: "", answer, text: L3(...text), solution: L3(...solution), partial: undefined, model: undefined, rubric: undefined, kesir: false, ...(extra || {}) });
  const yazi = (text, model, rubric) => ({ kind: "text", points: undefined, unit: undefined, answer: undefined, text: L3(...text), solution: undefined, partial: undefined, model: L3(...model), rubric: rubric.map((r) => ({ points: 1, text: L3(...r) })) });
  const yazili = (id, topic, AL) => QB.add({ subject: "matematik", type: "yazili", grade: 10, id, topic, level: 2, skills: ["model", "hesap", "gerekce"], ...AL[0], scenarios: [{}, ...AL.slice(1)] });
  const son = (tr, en, de) => T(tr + " Aşağıdaki soruları cevaplayınız.", en + " Answer the questions below.", de + " Beantworte die folgenden Fragen.");

  // ---------- 1) Problem: doğrudan ----------
  const PK = [
    // --- alanı ve bir kenarı bilinen bahçe ---
    K({ a: { min: 4, max: 12 }, e: { min: 2, max: 12 }, b: "a + e", S: "a * b", x: "2 * (a + b)", d1: "a + b", d2: "b", d3: "2 * b", d4: "S - 2 * a" }, [],
      T("Alanı {S} m² olan dikdörtgen biçimli bir bahçenin kısa kenarı {a} m'dir (şekil). Bahçenin çevresi kaç metredir?",
        "A rectangular garden has area {S} m² and its short side is {a} m (figure). What is its perimeter in metres?",
        "Ein rechteckiger Garten hat {S} m² Fläche, die kurze Seite ist {a} m lang (Abbildung). Wie groß ist der Umfang in Metern?"),
      L3(["Uzun kenar {S} / {a} = {b} m.", "Çevre 2 · ({a} + {b}) = {x} m."], ["Long side {S} / {a} = {b} m.", "Perimeter 2 · ({a} + {b}) = {x} m."], ["Lange Seite {S} / {a} = {b} m.", "Umfang 2 · ({a} + {b}) = {x} m."]),
      { unit: "m", figure: (v, f) => {
        const s = f.svg(320, 160), m = Math.min(200 / v.b, 100 / v.a), w = v.b * m, h = v.a * m, x0 = 150 - w / 2;
        kutu(f, s, x0, 26, w, h, "liq");
        s.add(et(f, x0 + w / 2, 26 + h / 2, v.S + " m²"), f.dimV(x0 + w + 16, 26, 26 + h, v.a + " m"), et(f, x0 + w / 2, 26 + h + 16, "?"));
        return s;
      } }),
    // --- ardışık tek numaralı dolaplar ---
    K({ j: { min: 4, max: 80 }, n: "2 * j + 1", S: "3 * n", x: "n + 2", d1: "n", d2: "n - 2", d3: "n + 1", d4: "n + 4" }, [],
      T("Ardışık tek sayılarla numaralanmış yan yana üç dolabın numaraları toplamı {S} olarak veriliyor (şekil). Bu dolapların numaralarından en büyüğü kaçtır?",
        "Three neighbouring lockers numbered with consecutive odd numbers have numbers adding up to {S} (figure). What is the largest of these numbers?",
        "Drei benachbarte Schließfächer mit aufeinanderfolgenden ungeraden Nummern haben zusammen die Summe {S} (Abbildung). Wie groß ist die größte Nummer?"),
      L3(["Ortadaki numara toplamın üçte biridir: {S} / 3 = {n}.", "En büyük numara {n} + 2 = {x}."], ["The middle number is a third of the sum: {S} / 3 = {n}.", "The largest is {n} + 2 = {x}."], ["Die mittlere Nummer ist ein Drittel der Summe: {S} / 3 = {n}.", "Die größte ist {n} + 2 = {x}."]),
      { figure: (v, f) => {
        const s = f.svg(320, 140);
        for (let i = 0; i < 3; i++) { const x = 66 + i * 64; kutu(f, s, x, 24, 60, 76, "liq"); s.add(f.circle(x + 48, 66, 3, "dot"), et(f, x + 30, 44, "?", { size: 16 })); }
        s.add(et(f, 160, 122, L(f, "toplam: ", "sum: ", "Summe: ") + v.S));
        return s;
      } }),
    // --- serbest atış ---
    K({ g: { min: 2, max: 10 }, u: { min: 5, max: 18 }, n: "20 * g", p: "5 * u", x: "g * (20 - u)", d1: "g * u", d2: "100 - p", d3: "p", d4: "n - (100 - p)" }, [],
      T("Bir basketbol antrenmanında oyuncu {n} serbest atış yapmış ve atışlarının %{p} kadarı isabetli olmuştur (tablo). Oyuncunun kaç atışı isabetsizdir?",
        "In basketball practice a player took {n} free throws and {p}% of them went in (table). How many throws missed?",
        "Im Training wirft ein Spieler {n} Freiwürfe; {p} % davon treffen (Tabelle). Wie viele gehen daneben?"),
      L3(["İsabetsiz atış yüzdesi 100 − {p} = {=100-p} olur.", "{n} · {=100-p}/100 = {x} atış."], ["Miss rate 100 − {p} = {=100-p}%.", "{n} · {=100-p}/100 = {x} throws."], ["Fehlwurfanteil 100 − {p} = {=100-p} %.", "{n} · {=100-p}/100 = {x} Würfe."]),
      { figure: (v, f) => {
        const s = f.svg(320, 96);
        tablo(f, s, 30, 20, [110, 90, 60], [[L(f, "", "", ""), L(f, "Atış sayısı", "Throws", "Würfe"), L(f, "İsabet", "Hit", "Treffer")], [L(f, "Antrenman", "Practice", "Training"), String(v.n), "%" + v.p]]);
        return s;
      } }),
    // --- kare bahçe çiti ---
    K({ k: { min: 5, max: 25 }, t: { min: 30, max: 90, step: 5 }, S: "k * k", x: "4 * k * t", d1: "S * t", d2: "k * t", d3: "2 * k * t", d4: "S * t / 4" }, ["(S * t) % 4 == 0"],
      T("Alanı {S} m² olan kare biçimli bir bahçenin çevresine, metresi {t} TL olan tel çit çekilecektir (şekil). Çit için kaç TL ödenir?",
        "A square garden of area {S} m² is to be fenced all round with fencing that costs {t} TL per metre (figure). How many TL does the fence cost?",
        "Ein quadratischer Garten mit {S} m² wird rundum eingezäunt; 1 m Zaun kostet {t} TL (Abbildung). Wie viel TL kostet der Zaun?"),
      L3(["Karenin bir kenarı √{S} = {k} m.", "Çevre 4 · {k} = {=4*k} m, tutar {=4*k} · {t} = {x} TL."], ["Side of the square √{S} = {k} m.", "Perimeter 4 · {k} = {=4*k} m, cost {=4*k} · {t} = {x} TL."], ["Seite √{S} = {k} m.", "Umfang 4 · {k} = {=4*k} m, Kosten {=4*k} · {t} = {x} TL."]),
      { unit: "TL", figure: (v, f) => {
        const s = f.svg(320, 160);
        kutu(f, s, 110, 20, 100, 100, "liq"); s.add(f.rect(104, 14, 112, 112, "dash"), et(f, 160, 70, v.S + " m²"), et(f, 160, 144, L(f, "1 m çit: ", "1 m fence: ", "1 m Zaun: ") + v.t + " TL"));
        return s;
      } }),
    // --- limonata geliri ---
    K({ n: { min: 30, max: 90 }, p: { min: 6, max: 20 }, C: { min: 100, max: 500, step: 10 }, x: "n * p - C", d1: "n * p", d2: "n * p + C", d3: "C", d4: "(n - 1) * p - C" }, ["n * p > C + p + 10"],
      T("Bir kermeste limonata standı için {C} TL'lik malzeme alınmıştır. Bardağı {p} TL'den {n} bardak limonata satıldığına göre elde edilen kâr kaç TL'dir?",
        "For a lemonade stand at a fair, ingredients costing {C} TL were bought. {n} glasses were sold at {p} TL each. What is the profit in TL?",
        "Für einen Limonadenstand wurden Zutaten für {C} TL gekauft. Es wurden {n} Becher zu je {p} TL verkauft. Wie hoch ist der Gewinn (TL)?"),
      L3(["Gelir {n} · {p} = {=n*p} TL.", "Kâr {=n*p} − {C} = {x} TL."], ["Revenue {n} · {p} = {=n*p} TL.", "Profit {=n*p} − {C} = {x} TL."], ["Einnahmen {n} · {p} = {=n*p} TL.", "Gewinn {=n*p} − {C} = {x} TL."]),
      { unit: "TL", figure: (v, f) => {
        const s = f.svg(320, 120);
        kutu(f, s, 30, 24, 110, 66, "thead"); s.add(et(f, 85, 44, L(f, "Limonata", "Lemonade", "Limonade")), et(f, 85, 68, v.p + " TL", { size: 16 }));
        kutu(f, s, 180, 24, 110, 66); s.add(et(f, 235, 44, L(f, "Malzeme", "Ingredients", "Zutaten")), et(f, 235, 68, v.C + " TL", { size: 16 }));
        return s;
      } }),
  ];
  ekle("mat-10-problem-kolay-alti", 1, "mat-problemler", PK);

  // ---------- 2) Açık uçlu: tasarım problemleri ----------
  const PT = [
    // --- köprü kemeri ---
    {
      vars: { j: { min: 2, max: 10 }, m: { min: 1, max: 4 }, w: "3 * j", H: "9 * m" },
      where: ["m < j"],
      text: son("Bir köprünün altındaki parabol biçimli kemer, zeminde {=2*w} m açıklığa ve ortada {H} m yüksekliğe sahiptir (şekil). Zeminin orta noktası orijin alınıyor; kemer y = {H} − a·x² denklemiyle veriliyor.",
        "The parabolic arch under a bridge is {=2*w} m wide at ground level and {H} m high in the middle (figure). With the origin at the midpoint of the ground, the arch is y = {H} − a·x².",
        "Der parabelförmige Bogen unter einer Brücke ist am Boden {=2*w} m breit und in der Mitte {H} m hoch (Abbildung). Mit dem Ursprung in der Bodenmitte gilt y = {H} − a·x²."),
      figure: (v, f) => {
        const s = f.svg(320, 180), w = 110, h = Math.min(120, (v.H / v.w) * 88 + 26), X = (x) => 160 + (x / v.w) * w, yb = 146, Y = (y) => yb - (y / v.H) * h;
        s.add(f.line(14, yb, 306, yb, "ln thick"), f.polyline(Array.from({ length: 61 }, (_, i) => { const x = -v.w + (2 * v.w * i) / 60; return [X(x), Y(v.H * (1 - (x / v.w) ** 2))]; }), "plot"), f.line(160, yb, 160, Y(v.H), "dash"));
        s.add(et(f, 168, (yb + Y(v.H)) / 2, v.H + " m", { a: "start" }), f.dimH(X(-v.w), X(v.w), yb + 16, 2 * v.w + " m", true));
        return s;
      },
      parts: [
        say(2, "H / (w * w)", ["a katsayısı kaçtır? (Kesir olarak yazabilirsiniz.)", "What is the coefficient a? (A fraction is fine.)", "Wie groß ist der Koeffizient a? (Als Bruch möglich.)"], ["Kemer x = {w} noktasında zemine iner: 0 = {H} − a · {w}², a = {=H/(w*w):k}.", "The arch reaches the ground at x = {w}: 0 = {H} − a · {w}², a = {=H/(w*w):k}.", "Bei x = {w} erreicht der Bogen den Boden: 0 = {H} − a · {w}², a = {=H/(w*w):k}."], { kesir: true }),
        say(2, "H * 8 / 9", ["Ortadan yatay olarak {j} m uzakta kemerin yüksekliği kaç metredir?", "How high is the arch {j} m horizontally from the middle, in metres?", "Wie hoch ist der Bogen {j} m seitlich der Mitte (m)?"], ["y = {H} − {=H/(w*w):k} · {j}² = {=H*8/9} m.", "y = {H} − {=H/(w*w):k} · {j}² = {=H*8/9} m.", "y = {H} − {=H/(w*w):k} · {j}² = {=H*8/9} m."]),
        say(2, "4 * j", ["Yüksekliği {=5*H/9} m olan bir kasanın kemerin altından ortalanarak geçebilmesi için genişliği en çok kaç metre olabilir?", "A box-shaped load {=5*H/9} m high passes centred under the arch. What is its greatest possible width in metres?", "Eine {=5*H/9} m hohe Ladung fährt mittig unter dem Bogen durch. Wie breit darf sie höchstens sein (m)?"], ["{H} − {=H/(w*w):k} · x² = {=5*H/9} eşitliğinden x = {=2*j}; genişlik 2 · {=2*j} = {=4*j} m.", "{H} − {=H/(w*w):k} · x² = {=5*H/9} gives x = {=2*j}; width 2 · {=2*j} = {=4*j} m.", "{H} − {=H/(w*w):k} · x² = {=5*H/9} ergibt x = {=2*j}; Breite 2 · {=2*j} = {=4*j} m."]),
        yazi(["Genişliği kemerin zemindeki açıklığına eşit olan bir aracın, yüksekliği ne olursa olsun kemerden geçemeyeceğini açıklayınız.", "Explain why a vehicle as wide as the arch at ground level cannot pass, whatever its height above zero.", "Erkläre, warum ein Fahrzeug, das so breit wie der Bogen am Boden ist, bei keiner Höhe über null durchpasst."],
          ["Araç genişliği {=2*w} m ise köşeleri x = {w} ve x = −{w} üzerindedir. Bu noktalarda kemerin yüksekliği 0 olduğundan sıfırdan büyük her yükseklik kemeri aşar.", "With width {=2*w} m the corners are at x = {w} and x = −{w}, where the arch height is 0, so any positive height hits the arch.", "Bei Breite {=2*w} m liegen die Ecken bei x = {w} und −{w}; dort ist die Bogenhöhe 0, jede positive Höhe stößt an."],
          [["Köşelerin x = ±{w} noktalarında olduğunu belirtir.", "Places the corners at x = ±{w}.", "Verortet die Ecken bei x = ±{w}."], ["Kemerin bu noktalarda 0 yüksekliğinde olduğunu gösterir.", "Shows the arch height is 0 there.", "Zeigt, dass der Bogen dort die Höhe 0 hat."], ["Sıfırdan büyük yüksekliğin geçemeyeceği sonucuna varır.", "Concludes no positive height passes.", "Folgert, dass keine positive Höhe passt."]]),
      ],
    },
    // --- bilet fiyatı ---
    {
      vars: { r: { min: 4, max: 12 }, t: { min: 1, max: 4 }, e: { values: [5, 10] }, g: { values: [10, 20] }, p0: "e * r", n0: "g * (r + 2 * t)" },
      where: [],
      text: son("Bir tiyatroda bilet {p0} TL iken {n0} seyirci gelmektedir. Fiyata yapılan her {e} TL'lik artışta seyirci sayısı {g} kişi azalmaktadır (tablo). x, yapılan artış sayısıdır.",
        "When a theatre ticket costs {p0} TL, {n0} people come. Every price rise of {e} TL means {g} fewer people (table). x is the number of rises.",
        "Kostet eine Theaterkarte {p0} TL, kommen {n0} Besucher. Jede Erhöhung um {e} TL bringt {g} Besucher weniger (Tabelle). x ist die Zahl der Erhöhungen."),
      figure: (v, f) => {
        const s = f.svg(320, 130);
        tablo(f, s, 22, 20, [96, 90, 90], [[L(f, "Artış sayısı", "Rises", "Erhöhungen"), L(f, "Fiyat (TL)", "Price (TL)", "Preis (TL)"), L(f, "Seyirci", "Audience", "Besucher")], ["0", String(v.p0), String(v.n0)], ["1", String(v.p0 + v.e), String(v.n0 - v.g)], ["x", "?", "?"]], 26);
        return s;
      },
      parts: [
        say(2, "p0 * n0", ["Fiyat hiç artırılmazsa toplam gelir kaç TL olur?", "What is the total revenue in TL without any rise?", "Wie hoch sind die Einnahmen ohne Erhöhung (TL)?"], ["{p0} · {n0} = {=p0*n0} TL.", "{p0} · {n0} = {=p0*n0} TL.", "{p0} · {n0} = {=p0*n0} TL."]),
        say(2, "p0 + e * t", ["Geliri en büyük yapan bilet fiyatı kaç TL'dir?", "Which ticket price in TL gives the greatest revenue?", "Bei welchem Preis (TL) sind die Einnahmen am größten?"], ["Gelir ({p0} + {e}x)({n0} − {g}x) parabolüdür; sıfırları x = −{r} ve x = {=r+2*t}, tepe x = {t}.", "Revenue ({p0} + {e}x)({n0} − {g}x) has zeros x = −{r} and x = {=r+2*t}; vertex x = {t}.", "Einnahmen ({p0} + {e}x)({n0} − {g}x) haben die Nullstellen −{r} und {=r+2*t}; Scheitel x = {t}."], { partial: [{ points: 1, text: L3("Geliri ({p0} + {e}x)({n0} − {g}x) biçiminde yazar.", "Writes revenue as ({p0} + {e}x)({n0} − {g}x).", "Schreibt die Einnahmen als ({p0} + {e}x)({n0} − {g}x).") }] }),
        say(2, "(p0 + e * t) * (n0 - g * t)", ["En büyük gelir kaç TL'dir?", "What is the greatest revenue in TL?", "Wie groß sind die höchsten Einnahmen (TL)?"], ["({p0} + {=e*t}) · ({n0} − {=g*t}) = {=(p0+e*t)*(n0-g*t)} TL.", "({p0} + {=e*t}) · ({n0} − {=g*t}) = {=(p0+e*t)*(n0-g*t)} TL.", "({p0} + {=e*t}) · ({n0} − {=g*t}) = {=(p0+e*t)*(n0-g*t)} TL."]),
        yazi(["En uygun fiyatın üzerine çıkıldığında gelirin neden azaldığını açıklayınız.", "Explain why revenue falls once the price goes above the best price.", "Erkläre, warum die Einnahmen oberhalb des besten Preises sinken."],
          ["Gelir, kolları aşağı bakan bir paraboldür; x = {t} tepe noktasından sonra azalır. Her yeni artışta gelen ek para, kaybedilen {g} seyircinin ödeyeceği paradan azdır.", "Revenue is a downward parabola and decreases after its vertex x = {t}: each further rise earns less from the remaining audience than is lost from the {g} who stay away.", "Die Einnahmen bilden eine nach unten geöffnete Parabel und fallen nach x = {t}: die Mehreinnahme je Erhöhung ist kleiner als der Verlust durch {g} fehlende Besucher."],
          [["Gelir fonksiyonunun parabol olduğunu belirtir.", "Says revenue is a parabola.", "Nennt die Parabelform."], ["Kolların aşağı baktığını ve tepeden sonra azaldığını açıklar.", "Explains that it opens downwards and falls after the vertex.", "Erklärt: nach unten geöffnet, fällt nach dem Scheitel."], ["Kayıp seyircinin etkisinin baskın olduğunu söyler.", "Notes the lost audience outweighs the higher price.", "Nennt den überwiegenden Besucherverlust."]]),
      ],
    },
    // --- havuz çevresinde yol ---
    {
      vars: { a: { min: 4, max: 9 }, e: { min: 2, max: 8 }, b: "a + e", w: { min: 2, max: 4 }, tl: { min: 100, max: 400, step: 50 }, Ar: "4 * w * w + 2 * (a + b) * w" },
      where: [],
      text: son("Boyutları {a} m ve {b} m olan dikdörtgen bir havuzun çevresine, her yerde genişliği x m olan bir yürüyüş yolu yapılacaktır (şekil).",
        "A path of uniform width x m is to be built around a rectangular pool measuring {a} m by {b} m (figure).",
        "Um ein rechteckiges Becken von {a} m × {b} m soll ein überall x m breiter Weg angelegt werden (Abbildung)."),
      figure: (v, f) => {
        const s = f.svg(320, 180), x = 1.6, m = Math.min(240 / (v.b + 2 * x), 130 / (v.a + 2 * x)), W = (v.b + 2 * x) * m, H = (v.a + 2 * x) * m, x0 = 150 - W / 2, y0 = 20;
        kutu(f, s, x0, y0, W, H, "thead"); kutu(f, s, x0 + x * m, y0 + x * m, v.b * m, v.a * m, "liq");
        s.add(et(f, x0 + W / 2, y0 + H / 2, v.b + " m × " + v.a + " m"), et(f, x0 + W / 2, y0 + x * m / 2, "x"), et(f, x0 + x * m / 2, y0 + H / 2, "x"), et(f, x0 + W - x * m / 2, y0 + H / 2, "x"), et(f, x0 + W / 2, y0 + H - x * m / 2, "x"));
        return s;
      },
      parts: [
        say(2, "2 * (a + b) + 4", ["x = 1 için yolun alanı kaç m²'dir?", "What is the area of the path for x = 1, in m²?", "Wie groß ist die Wegfläche für x = 1 (m²)?"], ["Dış dikdörtgen {=b+2} × {=a+2} olduğundan yol alanı {=(a+2)*(b+2)} − {=a*b} = {=2*(a+b)+4} m².", "The outer rectangle is {=b+2} × {=a+2}; path area {=(a+2)*(b+2)} − {=a*b} = {=2*(a+b)+4} m².", "Außen {=b+2} × {=a+2}; Weg {=(a+2)*(b+2)} − {=a*b} = {=2*(a+b)+4} m²."]),
        say(3, "w", ["Yolun alanı {Ar} m² olacaksa x kaç metre olmalıdır?", "If the path is to have area {Ar} m², what must x be in metres?", "Der Weg soll {Ar} m² groß sein. Wie groß ist x (m)?"], ["4x² + {=2*(a+b)}x = {Ar} denkleminin pozitif kökü x = {w}.", "The positive root of 4x² + {=2*(a+b)}x = {Ar} is x = {w}.", "Positive Lösung von 4x² + {=2*(a+b)}x = {Ar}: x = {w}."], { partial: [{ points: 1, text: L3("Yol alanını ({b} + 2x)({a} + 2x) − {=a*b} biçiminde yazar.", "Writes path area as ({b} + 2x)({a} + 2x) − {=a*b}.", "Schreibt ({b} + 2x)({a} + 2x) − {=a*b}.") }] }),
        say(2, "Ar * tl", ["Yolun metrekaresi {tl} TL'ye döşenirse (x yukarıdaki değerde) toplam kaç TL ödenir?", "Paving costs {tl} TL per m². What is the total cost in TL for that path?", "Pflastern kostet {tl} TL pro m². Wie viel TL kostet dieser Weg?"], ["{Ar} · {tl} = {=Ar*tl} TL.", "{Ar} · {tl} = {=Ar*tl} TL.", "{Ar} · {tl} = {=Ar*tl} TL."]),
        yazi(["Denklemin negatif kökünün neden problemin cevabı olamayacağını açıklayınız.", "Explain why the negative root of the equation cannot be the answer.", "Erkläre, warum die negative Lösung nicht infrage kommt."],
          ["x bir uzunluk (yolun genişliği) olduğu için pozitif olmalıdır; negatif kök cebirsel olarak denklemi sağlasa da fiziksel anlamı yoktur.", "x is a length (the width of the path) so it must be positive; the negative root satisfies the equation but has no meaning here.", "x ist eine Länge (Wegbreite) und muss positiv sein; die negative Lösung erfüllt die Gleichung, hat aber keine Bedeutung."],
          [["x'in bir uzunluk olduğunu belirtir.", "States that x is a length.", "Nennt x als Länge."], ["Uzunluğun pozitif olması gerektiğini söyler.", "Says it must be positive.", "Sagt, dass es positiv sein muss."], ["Negatif kökün denklemi sağlasa da reddedildiğini açıklar.", "Explains the root solves the equation but is rejected.", "Erklärt, dass sie die Gleichung erfüllt, aber verworfen wird."]]),
      ],
    },
    // --- durma mesafesi ---
    {
      vars: { j: { min: 3, max: 8 }, d: { values: [5, 8, 10] }, t: { values: [1, 2] }, u: "5 * j", v: "18 * j", u2: "u - 5", D: "u * t + u * u / (2 * d)" },
      where: [],
      text: son("Bir aracın sürücüsü engeli gördükten sonra frene basana kadar {t} s geçmekte, fren yapıldıktan sonra araç saniyede {d} m/s azalan bir hızla (yavaşlama ivmesi {d} m/s²) durmaktadır. Durma mesafesi, tepki sırasında alınan yol ile fren yolu v²/(2a) toplamıdır; burada v m/s cinsinden hızdır (şekil).",
        "A driver needs {t} s from seeing an obstacle to braking; then the car slows down at {d} m/s². The stopping distance is the distance covered during reaction plus the braking distance v²/(2a), with v in m/s (figure).",
        "Vom Erkennen eines Hindernisses bis zum Bremsen vergehen {t} s; dann verzögert das Auto mit {d} m/s². Der Anhalteweg ist der Reaktionsweg plus der Bremsweg v²/(2a), v in m/s (Abbildung)."),
      figure: (v, f) => {
        const s = f.svg(320, 110);
        s.add(f.line(14, 70, 306, 70, "ln thick"), f.rect(30, 46, 46, 18, "liq"), f.rect(30, 46, 46, 18, "ln"), f.circle(40, 66, 5, "dot"), f.circle(66, 66, 5, "dot"), f.rect(270, 40, 14, 30, "thead"), f.rect(270, 40, 14, 30, "ln"));
        s.add(et(f, 53, 32, v.v + L(f, " km/sa", " km/h", " km/h")), et(f, 277, 26, L(f, "engel", "obstacle", "Hindernis")), et(f, 173, 92, L(f, "tepki süresi ", "reaction time ", "Reaktionszeit ") + v.t + " s"));
        return s;
      },
      parts: [
        say(1, "u", ["{v} km/sa hız kaç m/s'dir?", "What is {v} km/h in m/s?", "Wie viel m/s sind {v} km/h?"], ["{v} / 3,6 = {u} m/s.", "{v} / 3.6 = {u} m/s.", "{v} / 3,6 = {u} m/s."]),
        say(2, "D", ["Araç {v} km/sa hızla giderken durma mesafesi kaç metredir? (Kesir olarak yazabilirsiniz.)", "What is the stopping distance in metres at {v} km/h? (A fraction is fine.)", "Wie lang ist der Anhalteweg bei {v} km/h (m)? (Als Bruch möglich.)"], ["{u} · {t} + {u}² / (2 · {d}) = {=D:k} m.", "{u} · {t} + {u}² / (2 · {d}) = {=D:k} m.", "{u} · {t} + {u}² / (2 · {d}) = {=D:k} m."], { kesir: true }),
        say(3, "u2", ["Durma mesafesinin {=u2*t+u2*u2/(2*d):k} m olması için hız kaç m/s olmalıdır?", "For a stopping distance of {=u2*t+u2*u2/(2*d):k} m, what speed in m/s is needed?", "Bei welcher Geschwindigkeit (m/s) beträgt der Anhalteweg {=u2*t+u2*u2/(2*d):k} m?"], ["v · {t} + v² / (2 · {d}) = {=u2*t+u2*u2/(2*d):k} denkleminin pozitif kökü v = {u2} m/s.", "The positive root of v · {t} + v² / (2 · {d}) = {=u2*t+u2*u2/(2*d):k} is v = {u2} m/s.", "Positive Lösung von v · {t} + v² / (2 · {d}) = {=u2*t+u2*u2/(2*d):k}: v = {u2} m/s."], { partial: [{ points: 1, text: L3("Durma mesafesi denklemini v cinsinden kurar.", "Sets up the equation in v.", "Stellt die Gleichung in v auf.") }] }),
        yazi(["Hız iki katına çıkarıldığında durma mesafesinin neden iki katından fazla olduğunu açıklayınız.", "Explain why doubling the speed more than doubles the stopping distance.", "Erkläre, warum sich der Anhalteweg bei doppelter Geschwindigkeit mehr als verdoppelt."],
          ["Tepki yolu hızla doğru orantılıdır ve iki katına çıkar; fren yolu v² ile orantılı olduğundan dört katına çıkar. Toplam, iki katından fazla olur.", "The reaction distance is proportional to the speed and doubles; the braking distance is proportional to v² and quadruples, so the sum more than doubles.", "Der Reaktionsweg ist proportional zur Geschwindigkeit (verdoppelt), der Bremsweg zu v² (vervierfacht); die Summe wächst auf mehr als das Doppelte."],
          [["Tepki yolunun hızla doğru orantılı olduğunu belirtir.", "Notes reaction distance is proportional to speed.", "Nennt Proportionalität des Reaktionswegs."], ["Fren yolunun v² ile orantılı olduğunu belirtir.", "Notes braking distance is proportional to v².", "Nennt die Abhängigkeit von v²."], ["Toplamın iki katından fazla olduğu sonucunu gerekçelendirir.", "Justifies the conclusion.", "Begründet die Folgerung."]]),
      ],
    },
    // --- kavanoz kolisi ---
    {
      vars: { r: { min: 2, max: 6 }, h: { min: 8, max: 20 }, A: "48 * r * r", C1: "48 * r * r + 28 * r * h", C2: "48 * r * r + 32 * r * h" },
      where: [],
      text: son("Taban yarıçapı {r} cm, yüksekliği {h} cm olan silindir biçimli 12 kavanoz, üstü açık dikdörtgen biçimli bir kartona dik olarak yerleştirilecektir. Kutu içinde kavanozlar 3 × 4 ya da 2 × 6 düzeniyle, birbirine ve kenarlara değerek durur (şekil); kutunun yüksekliği kavanoz yüksekliğine eşittir.",
        "Twelve cylindrical jars with radius {r} cm and height {h} cm are packed upright in an open rectangular box, touching each other and the walls, in a 3 × 4 or a 2 × 6 arrangement (figure). The box is as high as a jar.",
        "Zwölf zylindrische Gläser (Radius {r} cm, Höhe {h} cm) stehen aufrecht in einer oben offenen Schachtel, sich und die Wände berührend, im Muster 3 × 4 oder 2 × 6 (Abbildung). Die Schachtel ist so hoch wie ein Glas."),
      figure: (v, f) => {
        const s = f.svg(320, 150), u = 11;
        [[4, 3, 18, "3 × 4"], [6, 2, 160, "2 × 6"]].forEach(([n, m, x0, ad]) => {
          const y0 = 30; kutu(f, s, x0, y0, n * 2 * u, m * 2 * u, "obj");
          for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) s.add(f.circle(x0 + u + 2 * u * i, y0 + u + 2 * u * j, u, "liq"), f.circle(x0 + u + 2 * u * i, y0 + u + 2 * u * j, u, "ln"));
          s.add(et(f, x0 + n * u, 16, ad));
        });
        s.add(et(f, 160, 132, "r = " + v.r + " cm"));
        return s;
      },
      parts: [
        say(2, "A", ["3 × 4 düzeninde kutunun taban alanı kaç cm²'dir?", "What is the base area of the box in the 3 × 4 arrangement, in cm²?", "Wie groß ist die Grundfläche beim Muster 3 × 4 (cm²)?"], ["Kenarlar {=6*r} cm ve {=8*r} cm; alan {=6*r} · {=8*r} = {A} cm².", "Sides {=6*r} cm and {=8*r} cm; area {=6*r} · {=8*r} = {A} cm².", "Seiten {=6*r} cm und {=8*r} cm; Fläche {=6*r} · {=8*r} = {A} cm²."]),
        say(2, "C1", ["3 × 4 düzeninde üstü açık kutu için kaç cm² karton gerekir? (Ek pay yoktur.)", "How many cm² of cardboard does the open 3 × 4 box need (no overlaps)?", "Wie viel cm² Karton braucht die offene 3×4-Schachtel (ohne Klebelaschen)?"], ["Taban {A} + yan yüzler 2 · ({=6*r} + {=8*r}) · {h} = {C1} cm².", "Base {A} + sides 2 · ({=6*r} + {=8*r}) · {h} = {C1} cm².", "Boden {A} + Seiten 2 · ({=6*r} + {=8*r}) · {h} = {C1} cm²."]),
        say(2, "C2 - C1", ["2 × 6 düzeni, 3 × 4 düzeninden kaç cm² daha fazla karton ister?", "How many cm² more cardboard does the 2 × 6 arrangement need than the 3 × 4 one?", "Wie viel cm² mehr Karton braucht das Muster 2 × 6?"], ["2 × 6 için {A} + 2 · ({=4*r} + {=12*r}) · {h} = {C2}; fark {=C2-C1} cm².", "For 2 × 6: {A} + 2 · ({=4*r} + {=12*r}) · {h} = {C2}; difference {=C2-C1} cm².", "Für 2 × 6: {A} + 2 · ({=4*r} + {=12*r}) · {h} = {C2}; Differenz {=C2-C1} cm²."]),
        yazi(["İki düzenin taban alanları eşit olduğu hâlde karton miktarlarının neden farklı olduğunu açıklayınız ve hangisini seçeceğinizi söyleyiniz.", "Both arrangements have the same base area. Explain why the amounts of cardboard differ and say which you would choose.", "Beide Muster haben dieselbe Grundfläche. Erkläre, warum der Kartonbedarf verschieden ist, und wähle eines."],
          ["Yan yüzlerin alanı taban çevresi ile yüksekliğin çarpımıdır. Aynı alanlı dikdörtgenlerde kare biçimine yakın olanın çevresi daha küçüktür; bu yüzden 3 × 4 düzeni daha az karton ister ve tercih edilir.", "The side area is perimeter times height. Among rectangles of equal area the one nearer a square has the smaller perimeter, so 3 × 4 needs less cardboard and is preferred.", "Mantel = Umfang mal Höhe. Bei gleicher Fläche hat das quadratnähere Rechteck den kleineren Umfang; 3 × 4 braucht weniger Karton."],
          [["Yan alanın taban çevresine bağlı olduğunu belirtir.", "Links the side area to the perimeter.", "Verknüpft Mantel mit dem Umfang."], ["İki düzenin çevrelerini karşılaştırır.", "Compares the two perimeters.", "Vergleicht die Umfänge."], ["3 × 4 düzenini gerekçesiyle seçer.", "Chooses 3 × 4 with a reason.", "Wählt 3 × 4 mit Begründung."]]),
      ],
    },
  ];
  yazili("yazili-mat-10-problem-tasarim", "mat-problemler", PT);

  // ---------- 3) Açık uçlu: olasılıkla karar ----------
  const OK = [
    // --- şifre ---
    {
      vars: { h: { min: 3, max: 8 }, n: { min: 5, max: 10 } },
      where: ["h != n"],
      text: son("Bir dolap kilidinin şifresi, {h} farklı harften biri ile başlar ve ardından {n} farklı rakamdan (0, 1, …) seçilen 3 rakam gelir; rakamlar tekrar edebilir (şekil).",
        "A locker code starts with one of {h} different letters followed by 3 digits chosen from {n} different digits (0, 1, …); digits may repeat (figure).",
        "Ein Schließfachcode beginnt mit einem von {h} Buchstaben, danach kommen 3 Ziffern aus {n} verschiedenen (0, 1, …), Wiederholung erlaubt (Abbildung)."),
      figure: (v, f) => {
        const s = f.svg(320, 110);
        [L(f, "harf", "letter", "Buchst."), L(f, "rakam", "digit", "Ziffer"), L(f, "rakam", "digit", "Ziffer"), L(f, "rakam", "digit", "Ziffer")].forEach((c, i) => { const x = 40 + i * 62; kutu(f, s, x, 26, 54, 46, i ? "obj" : "liq"); s.add(et(f, x + 27, 49, c)); });
        s.add(et(f, 67, 92, v.h + L(f, " seçenek", " options", " Möglichk.")), et(f, 222, 92, v.n + L(f, " seçenek, her biri", " options each", " Möglichk. je")));
        return s;
      },
      parts: [
        say(2, "h * n * n * n", ["Kaç farklı şifre oluşturulabilir?", "How many different codes are possible?", "Wie viele verschiedene Codes gibt es?"], ["{h} · {n} · {n} · {n} = {=h*n*n*n}.", "{h} · {n} · {n} · {n} = {=h*n*n*n}.", "{h} · {n} · {n} · {n} = {=h*n*n*n}."]),
        say(2, "h * n * (n - 1) * (n - 2)", ["Üç rakamı birbirinden farklı olan kaç şifre vardır?", "How many codes have three different digits?", "Wie viele Codes haben drei verschiedene Ziffern?"], ["{h} · {n} · {=n-1} · {=n-2} = {=h*n*(n-1)*(n-2)}.", "{h} · {n} · {=n-1} · {=n-2} = {=h*n*(n-1)*(n-2)}.", "{h} · {n} · {=n-1} · {=n-2} = {=h*n*(n-1)*(n-2)}."]),
        say(2, "(n - 1) * (n - 2) / (n * n)", ["Rastgele oluşturulan bir şifrenin rakamlarının üçünün de farklı olma olasılığı kaçtır? (Kesir olarak yazabilirsiniz.)", "What is the probability that a random code has three different digits? (A fraction is fine.)", "Mit welcher Wahrscheinlichkeit sind alle drei Ziffern verschieden? (Als Bruch möglich.)"], ["{=h*n*(n-1)*(n-2)} / {=h*n*n*n} = {=(n-1)*(n-2)/(n*n):k}.", "{=h*n*(n-1)*(n-2)} / {=h*n*n*n} = {=(n-1)*(n-2)/(n*n):k}.", "{=h*n*(n-1)*(n-2)} / {=h*n*n*n} = {=(n-1)*(n-2)/(n*n):k}."], { kesir: true }),
        yazi(["Bu kilit yerine harfsiz 4 rakamlı şifre (aynı {n} rakamdan) kullanılırsa tahmin etmek daha mı zor, daha mı kolay olur? Sayılarla karar veriniz.", "If a 4-digit code from the same {n} digits (no letter) were used instead, would it be harder or easier to guess? Decide with numbers.", "Wäre ein 4-stelliger Code aus denselben {n} Ziffern (ohne Buchstaben) schwerer oder leichter zu erraten? Entscheide mit Zahlen."],
          ["Harfli kilitte {=h*n*n*n}, 4 rakamlıda {=n*n*n*n} şifre vardır. {if:n>h|4 rakamlı şifrede daha çok seçenek olduğundan tahmin olasılığı 1/{=n*n*n*n} olup tahmin daha zordur.|4 rakamlı şifrede daha az seçenek olduğundan tahmin olasılığı 1/{=n*n*n*n} olup tahmin daha kolaydır.}", "The letter lock has {=h*n*n*n} codes, the 4-digit one {=n*n*n*n}. {if:n>h|The 4-digit code has more options, so it is harder to guess (probability 1/{=n*n*n*n}).|The 4-digit code has fewer options, so it is easier to guess (probability 1/{=n*n*n*n}).}", "Mit Buchstabe {=h*n*n*n}, vierstellig {=n*n*n*n} Codes. {if:n>h|Vierstellig gibt es mehr Möglichkeiten: schwerer zu erraten (1/{=n*n*n*n}).|Vierstellig gibt es weniger Möglichkeiten: leichter zu erraten (1/{=n*n*n*n}).}"],
          [["İki sistemdeki şifre sayısını hesaplar.", "Computes both numbers of codes.", "Berechnet beide Anzahlen."], ["Tahmin olasılığını şifre sayısıyla ilişkilendirir.", "Links guessing probability to the number of codes.", "Verknüpft Ratewahrscheinlichkeit und Anzahl."], ["Doğru kararı verir.", "Gives the correct decision.", "Trifft die richtige Entscheidung."]]),
      ],
    },
    // --- kurul seçimi ---
    {
      vars: { n: { min: 7, max: 12 }, k: { min: 3, max: 5 } },
      where: ["k < n - 3"],
      text: son("Bir okul kulübünde Ada ile Bora'nın da aralarında bulunduğu {n} üye vardır. Bu üyeler arasından rastgele {k} kişilik bir kurul seçilecektir (şekil).",
        "A school club has {n} members, among them Ada and Bora. A committee of {k} is chosen at random (figure).",
        "Ein Schulclub hat {n} Mitglieder, darunter Ada und Bora. Ein {k}-köpfiger Ausschuss wird zufällig gewählt (Abbildung)."),
      figure: (v, f) => {
        const s = f.svg(320, 118);
        for (let i = 0; i < v.n; i++) { const x = 160 - (v.n - 1) * 12 + i * 24; s.add(f.circle(x, 46, 10, i < 2 ? "liq" : "obj"), f.circle(x, 46, 10, "ln")); if (i < 2) s.add(et(f, x, i === 0 ? 26 : 67, i === 0 ? "Ada" : "Bora")); }
        s.add(et(f, 160, 88, L(f, "kurul: ", "committee: ", "Ausschuss: ") + v.k + L(f, " kişi", " people", " Personen")));
        return s;
      },
      parts: [
        say(2, "fact(n) / (fact(k) * fact(n - k))", ["Kaç farklı kurul oluşturulabilir?", "How many different committees are possible?", "Wie viele Ausschüsse sind möglich?"], ["C({n}, {k}) = {=fact(n)/(fact(k)*fact(n-k))}.", "C({n}, {k}) = {=fact(n)/(fact(k)*fact(n-k))}.", "C({n}, {k}) = {=fact(n)/(fact(k)*fact(n-k))}."]),
        say(2, "fact(n - 2) / (fact(k - 2) * fact(n - k))", ["Ada ile Bora'nın ikisinin de bulunduğu kaç kurul vardır?", "How many committees contain both Ada and Bora?", "Wie viele Ausschüsse enthalten Ada und Bora?"], ["İkisi seçildikten sonra {=n-2} üyeden {=k-2} kişi seçilir: {=fact(n-2)/(fact(k-2)*fact(n-k))}.", "After those two, choose {=k-2} of the other {=n-2}: {=fact(n-2)/(fact(k-2)*fact(n-k))}.", "Dann {=k-2} aus den übrigen {=n-2}: {=fact(n-2)/(fact(k-2)*fact(n-k))}."]),
        say(2, "k * (k - 1) / (n * (n - 1))", ["Ada ile Bora'nın ikisinin de seçilme olasılığı kaçtır? (Kesir olarak yazabilirsiniz.)", "What is the probability that both Ada and Bora are chosen? (A fraction is fine.)", "Mit welcher Wahrscheinlichkeit werden beide gewählt? (Als Bruch möglich.)"], ["{=fact(n-2)/(fact(k-2)*fact(n-k))} / {=fact(n)/(fact(k)*fact(n-k))} = {=k*(k-1)/(n*(n-1)):k}.", "{=fact(n-2)/(fact(k-2)*fact(n-k))} / {=fact(n)/(fact(k)*fact(n-k))} = {=k*(k-1)/(n*(n-1)):k}.", "{=fact(n-2)/(fact(k-2)*fact(n-k))} / {=fact(n)/(fact(k)*fact(n-k))} = {=k*(k-1)/(n*(n-1)):k}."], { kesir: true }),
        yazi(["Bir öğrenci \"Her birinin seçilme olasılığı {k}/{n} olduğundan ikisinin birlikte seçilme olasılığı bu sayının karesidir\" diyor. Bu düşünce doğru mu? Açıklayınız.", "A student says: \"Each is chosen with probability {k}/{n}, so both are chosen with the square of that.\" Is this right? Explain.", "Eine Person sagt: „Jeder wird mit {k}/{n} gewählt, beide also mit dem Quadrat davon.“ Stimmt das? Erkläre."],
          ["Yanlıştır. Ada seçildiğinde Bora için kalan yer ve aday sayısı azalır; olaylar bağımsız değildir. Doğru olasılık ({k}/{n}) · ({=k-1}/{=n-1}) = {=k*(k-1)/(n*(n-1)):k} olur; bu, karesinden küçüktür.", "Wrong. Once Ada is in, there are fewer places and candidates for Bora, so the events are not independent. The correct value is ({k}/{n}) · ({=k-1}/{=n-1}) = {=k*(k-1)/(n*(n-1)):k}, smaller than the square.", "Falsch. Ist Ada gewählt, sind für Bora Plätze und Kandidaten weniger; die Ereignisse sind nicht unabhängig. Richtig ist ({k}/{n}) · ({=k-1}/{=n-1}) = {=k*(k-1)/(n*(n-1)):k}, kleiner als das Quadrat."],
          [["İddianın yanlış olduğunu söyler.", "Says the claim is wrong.", "Sagt, die Aussage ist falsch."], ["Olayların bağımsız olmadığını açıklar.", "Explains the events are not independent.", "Erklärt die Abhängigkeit."], ["Doğru olasılığı yazar.", "States the correct probability.", "Nennt die richtige Wahrscheinlichkeit."]]),
      ],
    },
    // --- makinelerde kusurlu ürün ---
    {
      vars: { a: { min: 2, max: 8 }, b: { min: 2, max: 8 }, r1: { min: 2, max: 8 }, r2: { min: 3, max: 10 }, N1: "100 * a", N2: "100 * b", D1: "a * r1", D2: "b * r2" },
      where: ["r1 < r2", "a * r1 > b * r2"],
      text: son("Bir atölyede M1 ve M2 makinelerinin bir günde ürettiği parçalar ve bunlardan kusurlu olanların sayısı tabloda verilmiştir.",
        "The table shows how many parts machines M1 and M2 made in one day and how many of them were faulty.",
        "Die Tabelle zeigt, wie viele Teile die Maschinen M1 und M2 an einem Tag herstellten und wie viele fehlerhaft waren."),
      figure: (v, f) => {
        const s = f.svg(320, 116);
        tablo(f, s, 30, 20, [60, 100, 100], [[L(f, "Makine", "Machine", "Maschine"), L(f, "Üretim", "Made", "Teile"), L(f, "Kusurlu", "Faulty", "Fehlerhaft")], ["M1", String(v.N1), String(v.D1)], ["M2", String(v.N2), String(v.D2)]], 28);
        return s;
      },
      parts: [
        say(2, "(D1 + D2) / (N1 + N2)", ["O gün üretilen parçalardan rastgele seçilen birinin kusurlu olma olasılığı kaçtır? (Kesir olarak yazabilirsiniz.)", "What is the probability that a randomly chosen part of that day is faulty? (A fraction is fine.)", "Mit welcher Wahrscheinlichkeit ist ein zufälliges Teil fehlerhaft? (Als Bruch möglich.)"], ["({D1} + {D2}) / ({N1} + {N2}) = {=(D1+D2)/(N1+N2):k}.", "({D1} + {D2}) / ({N1} + {N2}) = {=(D1+D2)/(N1+N2):k}.", "({D1} + {D2}) / ({N1} + {N2}) = {=(D1+D2)/(N1+N2):k}."], { kesir: true }),
        say(2, "D1 / (D1 + D2)", ["Kusurlu olduğu bilinen bir parçanın M1'den çıkmış olma olasılığı kaçtır? (Kesir olarak yazabilirsiniz.)", "Given that a part is faulty, what is the probability it came from M1? (A fraction is fine.)", "Ein Teil ist fehlerhaft. Mit welcher Wahrscheinlichkeit stammt es von M1? (Als Bruch möglich.)"], ["{D1} / {=D1+D2} = {=D1/(D1+D2):k}.", "{D1} / {=D1+D2} = {=D1/(D1+D2):k}.", "{D1} / {=D1+D2} = {=D1/(D1+D2):k}."], { kesir: true }),
        say(2, "r2", ["M2'nin ürettiği parçaların yüzde kaçı kusurludur?", "What percentage of the parts from M2 are faulty?", "Wie viel Prozent der Teile von M2 sind fehlerhaft?"], ["{D2} / {N2} = %{r2}.", "{D2} / {N2} = {r2}%.", "{D2} / {N2} = {r2} %."]),
        yazi(["Daha çok kusurlu parça M1'den çıktığı hâlde bakıma M2'nin alınmasının neden daha doğru olabileceğini sayılarla açıklayınız.", "M1 produced more faulty parts. Explain with numbers why it may nevertheless be better to service M2.", "M1 liefert mehr fehlerhafte Teile. Erkläre mit Zahlen, warum man dennoch M2 warten sollte."],
          ["M1'de kusur oranı %{r1}, M2'de %{r2} olur. M1'den çok kusurlu parça çıkmasının nedeni çok parça üretmesidir; parça başına kusur olasılığı M2'de daha büyüktür.", "The fault rate is {r1}% for M1 and {r2}% for M2. M1 has more faulty parts only because it makes more; per part, M2 is more likely to fail.", "Fehlerquote M1: {r1} %, M2: {r2} %. M1 hat nur wegen der höheren Stückzahl mehr Ausschuss; je Teil ist M2 schlechter."],
          [["İki makinenin kusur oranını hesaplar.", "Computes both fault rates.", "Berechnet beide Quoten."], ["Sayı ile oran farkını açıklar.", "Explains the difference between count and rate.", "Erklärt Anzahl vs. Quote."], ["M2'nin bakıma alınması kararını gerekçelendirir.", "Justifies servicing M2.", "Begründet die Wartung von M2."]]),
      ],
    },
    // --- zar oyununda adalet ---
    {
      vars: { i: { min: 1, max: 6 }, m: { min: 1, max: 4 }, g: { min: 2, max: 8 }, c: "pick(i, 9, 6, 6, 11, 10, 12)", gd: "gcd(c, 36 - c)", pB: "m * c / gd", pA: "m * (36 - c) / gd", N: "36 * g" },
      where: [],
      text: son("Aslı ile Can iki zar atarak bir oyun oynuyor. {if:i==1|İki zarın çarpımı tek sayı ise|}{if:i==2|Toplam en çok 4 ise|}{if:i==3|Toplam 7 ise|}{if:i==4|En az bir zarda 6 gelirse|}{if:i==5|Toplam en az 9 ise|}{if:i==6|Toplam 4 ile tam bölünüyorsa ya da zarlar aynı sayıyı gösteriyorsa|} Aslı, aksi hâlde Can kazanır (tablo: iki zarın sonuçları).",
        "Asli and Can play with two dice. Asli wins if {if:i==1|the product is odd|}{if:i==2|the sum is at most 4|}{if:i==3|the sum is 7|}{if:i==4|at least one die shows 6|}{if:i==5|the sum is at least 9|}{if:i==6|the sum is divisible by 4 or both dice show the same number|}; otherwise Can wins (table of outcomes).",
        "Asli und Can würfeln mit zwei Würfeln. Asli gewinnt, wenn {if:i==1|das Produkt ungerade ist|}{if:i==2|die Summe höchstens 4 ist|}{if:i==3|die Summe 7 ist|}{if:i==4|mindestens ein Würfel 6 zeigt|}{if:i==5|die Summe mindestens 9 ist|}{if:i==6|die Summe durch 4 teilbar ist oder beide Würfel gleich sind|}; sonst gewinnt Can (Ergebnistabelle)."),
      figure: (v, f) => {
        const s = f.svg(320, 206), rows = [["+", "1", "2", "3", "4", "5", "6"]];
        for (let a = 1; a <= 6; a++) { const r = [String(a)]; for (let b = 1; b <= 6; b++) r.push("(" + a + "," + b + ")"); rows.push(r); }
        rows[0][0] = "";
        tablo(f, s, 20, 10, [28, 42, 42, 42, 42, 42, 42], rows, 26);
        return s;
      },
      parts: [
        say(2, "c / 36", ["Aslı'nın kazanma olasılığı kaçtır? (Kesir olarak yazabilirsiniz.)", "What is the probability that Asli wins? (A fraction is fine.)", "Mit welcher Wahrscheinlichkeit gewinnt Asli? (Als Bruch möglich.)"], ["36 eşit olasılıklı sonuçtan {c} tanesi Aslı'nındır: {=c/36:k}.", "{c} of the 36 equally likely outcomes favour Asli: {=c/36:k}.", "{c} der 36 gleich wahrscheinlichen Ergebnisse sind für Asli: {=c/36:k}."], { kesir: true }),
        say(2, "g * c", ["Oyun {N} kez oynanırsa Aslı'nın kaç kez kazanması beklenir?", "In {N} games, how often is Asli expected to win?", "Wie oft gewinnt Asli bei {N} Spielen voraussichtlich?"], ["{N} · {=c/36:k} = {=g*c}.", "{N} · {=c/36:k} = {=g*c}.", "{N} · {=c/36:k} = {=g*c}."]),
        say(3, "pA", ["Can her kazanışında {pB} puan alıyorsa, oyunun adil olması için Aslı her kazanışında kaç puan almalıdır?", "If Can gets {pB} points for each win, how many points must Asli get per win for the game to be fair?", "Can erhält {pB} Punkte je Sieg. Wie viele Punkte muss Asli je Sieg bekommen, damit es fair ist?"], ["Beklenen puanlar eşit olmalı: {=c/36:k} · P = {=(36-c)/36:k} · {pB}, buradan P = {pA}.", "Expected points must be equal: {=c/36:k} · P = {=(36-c)/36:k} · {pB}, so P = {pA}.", "Erwartete Punkte gleich: {=c/36:k} · P = {=(36-c)/36:k} · {pB}, also P = {pA}."], { partial: [{ points: 1, text: L3("Beklenen puanların eşit olması koşulunu yazar.", "States equal expected points.", "Stellt die Gleichheit der Erwartungswerte auf.") }] }),
        yazi(["Bu oyunda her kazanışa 1 puan verilirse oyunun adil olup olmadığını açıklayınız.", "Is the game fair if each win scores 1 point? Explain.", "Ist das Spiel fair, wenn jeder Sieg 1 Punkt bringt? Erkläre."],
          ["Aslı'nın olasılığı {=c/36:k}, Can'ınki {=(36-c)/36:k} olur. {if:c==18|İki olasılık eşit olduğu için oyun adildir.|Olasılıklar eşit olmadığı için oyun adil değildir; kazanma şansı büyük olan oyuncu avantajlıdır.}", "Asli: {=c/36:k}, Can: {=(36-c)/36:k}. {if:c==18|The probabilities are equal, so the game is fair.|They differ, so the game is unfair: the player with the larger probability has the advantage.}", "Asli: {=c/36:k}, Can: {=(36-c)/36:k}. {if:c==18|Gleiche Wahrscheinlichkeiten: fair.|Verschieden: unfair, wer die größere Wahrscheinlichkeit hat, ist im Vorteil.}"],
          [["İki olasılığı yazar.", "Writes both probabilities.", "Nennt beide Wahrscheinlichkeiten."], ["Adil oyunun eşit olasılık gerektirdiğini belirtir.", "Says fairness needs equal chances.", "Nennt die Bedingung gleicher Chancen."], ["Kararı gerekçesiyle verir.", "Gives a justified decision.", "Begründet die Entscheidung."]]),
      ],
    },
    // --- güzergâh ---
    {
      vars: { p: { min: 2, max: 5 }, q: { min: 2, max: 5 } },
      where: ["p != q"],
      text: son("A köyünden B kasabasına {p}, B kasabasından C şehrine {q} farklı yol vardır (şekil). A'dan C'ye yalnız B üzerinden gidilebilir ve her yol iki yönde de kullanılabilir. Bir yolcu her kesimde yolu rastgele seçer.",
        "There are {p} different roads from village A to town B and {q} from town B to city C (figure). A to C is only possible via B and every road works both ways. A traveller picks each road at random.",
        "Von Dorf A nach Stadt B führen {p}, von B nach C {q} verschiedene Straßen (Abbildung). Von A nach C geht es nur über B; alle Straßen sind in beide Richtungen nutzbar. Jemand wählt jede Straße zufällig."),
      figure: (v, f) => {
        const s = f.svg(320, 150), yay = (x1, x2, n) => { for (let i = 0; i < n; i++) { const h = (i - (n - 1) / 2) * 22; s.add(f.path(`M${x1 + 13},${75 + h / 4} Q${(x1 + x2) / 2},${75 + 1.75 * h} ${x2 - 13},${75 + h / 4}`, "ln")); } };
        yay(40, 160, v.p); yay(160, 280, v.q);
        [[40, "A"], [160, "B"], [280, "C"]].forEach(([x, ad]) => s.add(f.circle(x, 75, 12, "liq"), f.circle(x, 75, 12, "ln"), et(f, x, 75, ad)));
        return s;
      },
      parts: [
        say(2, "p * q", ["A'dan C'ye kaç farklı yoldan gidilebilir?", "In how many ways can one travel from A to C?", "Auf wie viele Arten kommt man von A nach C?"], ["{p} · {q} = {=p*q}.", "{p} · {q} = {=p*q}.", "{p} · {q} = {=p*q}."]),
        say(2, "p * q * (p - 1) * (q - 1)", ["A'dan C'ye gidip, gittiği yolların hiçbirini kullanmadan dönmek kaç farklı biçimde yapılabilir?", "In how many ways can one go from A to C and return without reusing any road?", "Auf wie viele Arten kann man hin- und zurückfahren, ohne eine Straße zweimal zu benutzen?"], ["Gidiş {=p*q}, dönüş ({p} − 1) · ({q} − 1) = {=(p-1)*(q-1)}; çarpım {=p*q*(p-1)*(q-1)}.", "Out {=p*q}, back ({p} − 1) · ({q} − 1) = {=(p-1)*(q-1)}; product {=p*q*(p-1)*(q-1)}.", "Hin {=p*q}, zurück ({p} − 1) · ({q} − 1) = {=(p-1)*(q-1)}; Produkt {=p*q*(p-1)*(q-1)}."]),
        say(2, "(p - 1) * (q - 1) / (p * q)", ["Dönüş yolu da rastgele seçilirse (kısıt yokken) hiçbir yolun tekrar kullanılmaması olasılığı kaçtır? (Kesir olarak yazabilirsiniz.)", "If the return roads are also chosen at random (no restriction), what is the probability that no road is reused? (A fraction is fine.)", "Wird auch der Rückweg zufällig gewählt: Mit welcher Wahrscheinlichkeit wird keine Straße wiederholt? (Als Bruch möglich.)"], ["Uygun dönüş sayısı {=(p-1)*(q-1)}, toplam dönüş sayısı {=p*q}: {=(p-1)*(q-1)/(p*q):k}.", "Good returns {=(p-1)*(q-1)} of {=p*q}: {=(p-1)*(q-1)/(p*q):k}.", "Günstig {=(p-1)*(q-1)} von {=p*q}: {=(p-1)*(q-1)/(p*q):k}."], { kesir: true }),
        yazi(["A ile C arasındaki yol sayısını en çok artırmak için A–B arasına mı, B–C arasına mı bir yol eklenmelidir? Açıklayınız.", "To increase the number of routes from A to C the most, should one road be added between A and B or between B and C? Explain.", "Soll man, um die Zahl der Wege von A nach C am stärksten zu erhöhen, eine Straße zwischen A und B oder zwischen B und C bauen?"],
          ["A–B arasına bir yol eklemek toplam yol sayısını {q} artırır; B–C arasına eklemek ise {p} artırır. {if:q>p|A–B arasına eklenmelidir.|B–C arasına eklenmelidir.}", "Adding between A and B raises the count by {q}; between B and C by {p}. {if:q>p|Add it between A and B.|Add it between B and C.}", "Zwischen A und B: {q} Wege mehr; zwischen B und C: {p} mehr. {if:q>p|Also zwischen A und B.|Also zwischen B und C.}"],
          [["Her eklemenin yol sayısını ne kadar artırdığını hesaplar.", "Computes each increase.", "Berechnet beide Zuwächse."], ["Artışların karşı kesimin yol sayısına eşit olduğunu belirtir.", "Notes each equals the other segment's count.", "Erkennt: Zuwachs = Anzahl des anderen Abschnitts."], ["Doğru kesimi seçer.", "Chooses the right segment.", "Wählt richtig."]]),
      ],
    },
  ];
  yazili("yazili-mat-10-olasilik-karar", "mat-olasilik", OK);
})();
