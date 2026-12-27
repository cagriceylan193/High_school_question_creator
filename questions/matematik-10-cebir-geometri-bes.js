// MATEMATİK · 10. sınıf: çarpanlar ve ikinci derece (kolay), fonksiyon araştırması (açık uçlu), temel geometri (#306).
// Her kalıpta 5 kurgu ve ayrı şekil. Metinler bu proje için özgündür; tools/solvers-matematik-10-cebir-geometri-bes.js tarama ve koordinatla doğrular.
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
  const say = (points, answer, text, solution, extra) => ({ kind: "number", points, unit: "", answer, text: L3(...text), solution: L3(...solution), partial: undefined, model: undefined, rubric: undefined, kesir: false, ...(extra || {}) });
  const yazi = (text, model, rubric) => ({ kind: "text", points: undefined, unit: undefined, answer: undefined, text: L3(...text), solution: undefined, partial: undefined, model: L3(...model), rubric: rubric.map((r) => ({ points: 1, text: L3(...r) })) });
  const duz = (tr, en, de) => T(tr + " Aşağıdaki soruları cevaplayınız.", en + " Answer the questions below.", de + " Beantworte die folgenden Fragen.");

  // ---------- 1) Cebir: tek adım ----------
  const CK = [
    // --- iki kare farkı: alan ---
    K({ a: { min: 11, max: 30 }, b: { min: 3, max: 10 }, x: "(a - b) * (a + b)", d1: "(a - b) * (a - b)", d2: "a * a - 2 * b", d3: "(a + b) * (a + b)", d4: "a * a + b * b" }, [],
      T("Bir kenarı {a} cm olan kare biçimli kartonun köşesinden bir kenarı {b} cm olan kare kesilip atılıyor (şekil). Kalan bölümün alanı kaç cm²'dir?",
        "A square of side {b} cm is cut from a corner of a square card of side {a} cm (figure). What is the area of the remaining part in cm²?",
        "Aus der Ecke eines quadratischen Kartons mit Seite {a} cm wird ein Quadrat mit Seite {b} cm ausgeschnitten (Abbildung). Wie groß ist die Restfläche in cm²?"),
      L3(["Kalan alan {a}² − {b}² = ({a} − {b})({a} + {b}).", "{=a-b} · {=a+b} = {x} cm²."],
        ["Remaining area {a}² − {b}² = ({a} − {b})({a} + {b}).", "{=a-b} · {=a+b} = {x} cm²."],
        ["Restfläche {a}² − {b}² = ({a} − {b})({a} + {b}).", "{=a-b} · {=a+b} = {x} cm²."]),
      { unit: "cm²", figure: (v, f) => {
        const s = f.svg(320, 180), k = 130 / v.a, A = 130, Bk = v.b * k, x = 95, y = 22;
        s.add(f.poly([[x, y], [x + A - Bk, y], [x + A - Bk, y + Bk], [x + A, y + Bk], [x + A, y + A], [x, y + A]], "liq"), f.polyline([[x, y], [x + A - Bk, y], [x + A - Bk, y + Bk], [x + A, y + Bk], [x + A, y + A], [x, y + A], [x, y]], "ln"), f.polyline([[x + A - Bk, y], [x + A, y], [x + A, y + Bk]], "dash"));
        s.add(et(f, x + A / 2, y + A + 15, v.a + " cm"), et(f, x + A - Bk / 2, y - 10, v.b + " cm"), et(f, x - 8, y + A / 2, v.a + " cm", { a: "end" }));
        return s;
      } }),
    // --- diskriminant: katsayı tablosu ---
    K({ a: { min: 2, max: 4 }, b: { min: 5, max: 12 }, c: { min: 1, max: 5 }, x: "b * b - 4 * a * c", d1: "b * b + 4 * a * c", d2: "b * b - 2 * a * c", d3: "b - 4 * a * c", d4: "b * b - a * c" }, ["b * b - 4 * a * c > 0"],
      T("Tabloda ax² + bx + c = 0 ikinci derece denkleminin katsayıları verilmiştir. Bu denklemin diskriminantı (Δ) kaçtır?",
        "The table gives the coefficients of the quadratic equation ax² + bx + c = 0. What is its discriminant Δ?",
        "Die Tabelle gibt die Koeffizienten der quadratischen Gleichung ax² + bx + c = 0. Wie groß ist die Diskriminante Δ?"),
      L3(["Δ = b² − 4ac.", "Δ = {b}² − 4 · {a} · {c} = {=b*b} − {=4*a*c} = {x}."],
        ["Δ = b² − 4ac.", "Δ = {b}² − 4 · {a} · {c} = {=b*b} − {=4*a*c} = {x}."],
        ["Δ = b² − 4ac.", "Δ = {b}² − 4 · {a} · {c} = {=b*b} − {=4*a*c} = {x}."]),
      { figure: (v, f) => {
        const s = f.svg(320, 66);
        s.add(f.table(52, 6, [72, 72, 72], 26, [["a", "b", "c"], [v.a, v.b, v.c]]));
        return s;
      } }),
    // --- kökler toplamı ve dikdörtgenin çevresi ---
    K({ S: { min: 9, max: 30 }, P: { min: 8, max: 60 }, x: "2 * S", d1: "S", d2: "P", d3: "2 * P", d4: "4 * S" }, ["S * S > 4 * P + 4"],
      T("Bir dikdörtgenin kenar uzunlukları x² − {S}x + {P} = 0 denkleminin kökleri olan x₁ ve x₂ sayılarıdır (cm, şekil). Bu dikdörtgenin çevresi kaç cm'dir?",
        "The side lengths of a rectangle are the roots x₁ and x₂ of x² − {S}x + {P} = 0 (in cm, figure). What is the perimeter in cm?",
        "Die Seitenlängen eines Rechtecks sind die Lösungen x₁ und x₂ von x² − {S}x + {P} = 0 (in cm, Abbildung). Wie groß ist der Umfang in cm?"),
      L3(["Kökler toplamı x₁ + x₂ = {S} olur.", "Çevre 2(x₁ + x₂) = 2 · {S} = {x} cm."],
        ["The sum of the roots is x₁ + x₂ = {S}.", "Perimeter 2(x₁ + x₂) = 2 · {S} = {x} cm."],
        ["Die Summe der Lösungen ist x₁ + x₂ = {S}.", "Umfang 2(x₁ + x₂) = 2 · {S} = {x} cm."]),
      { unit: "cm", figure: (v, f) => {
        const s = f.svg(320, 130);
        kutu(f, s, 70, 18, 176, 84, "liq"); s.add(et(f, 158, 116, "x₁"), et(f, 260, 62, "x₂"), et(f, 158, 62, "x₁ · x₂ = " + v.P));
        return s;
      } }),
    // --- sayı doğrusunda kökler: katsayı b ---
    K({ r: { min: 1, max: 12 }, t: { min: 1, max: 12 }, x: "r + t", d1: "t - r", d2: "r * t", d3: "2 * (r + t)", d4: "r + t + r * t" }, ["t > r", "r * t != r + t", "t - r != r + t"],
      T("Sayı doğrusunda x² + bx + c = 0 denkleminin iki kökü işaretlenmiştir: −{t} ve −{r} (şekil). Buna göre b kaçtır?",
        "The number line shows the two roots −{t} and −{r} of x² + bx + c = 0 (figure). What is b?",
        "Auf der Zahlengeraden sind die beiden Lösungen −{t} und −{r} von x² + bx + c = 0 markiert (Abbildung). Wie groß ist b?"),
      L3(["Kökler toplamı −b'dir: (−{t}) + (−{r}) = −{x}.", "b = {x}."],
        ["The sum of the roots is −b: (−{t}) + (−{r}) = −{x}.", "b = {x}."],
        ["Die Summe der Lösungen ist −b: (−{t}) + (−{r}) = −{x}.", "b = {x}."]),
      { figure: (v, f) => {
        const s = f.svg(320, 84), X = (n) => 30 + ((n + v.t + 2) / (v.t + 4)) * 260;
        s.add(f.arrow(16, 42, 306, 42, "ln"), f.line(X(0), 36, X(0), 48, "ln"), f.text(X(0), 62, "0", { size: 11 }));
        nokta(f, s, [X(-v.t), 42]); nokta(f, s, [X(-v.r), 42]);
        s.add(et(f, X(-v.t), 22, "−" + v.t), et(f, X(-v.r), 62, "−" + v.r));
        return s;
      } }),
    // --- grafikten eşitsizlik: tam sayılar ---
    K({ p: { min: -6, max: 3 }, w: { min: 4, max: 9 }, q: "p + w", x: "w - 1", d1: "w + 1", d2: "w", d3: "w - 2", d4: "2 * w" }, ["p != 0", "q != 0"],
      T("Şekilde y = f(x) parabolünün x eksenini kestiği noktaların apsisleri {p} ve {q} olarak verilmiştir. f(x) < 0 eşitsizliğini sağlayan kaç farklı tam sayı x vardır?",
        "The figure shows a parabola y = f(x) crossing the x-axis at x = {p} and x = {q}. How many integers x satisfy f(x) < 0?",
        "Die Abbildung zeigt eine Parabel y = f(x), die die x-Achse bei x = {p} und x = {q} schneidet. Wie viele ganze Zahlen x erfüllen f(x) < 0?"),
      L3(["Parabolün kolları yukarı olduğundan f(x) < 0, iki kök arasında gerçekleşir: {p} < x < {q}.", "Uçlar dahil değildir; {w} − 1 = {x} tam sayı vardır."],
        ["The parabola opens upwards, so f(x) < 0 between the roots: {p} < x < {q}.", "Endpoints excluded: {w} − 1 = {x} integers."],
        ["Die Parabel ist nach oben offen, also f(x) < 0 zwischen den Nullstellen: {p} < x < {q}.", "Ohne die Ränder: {w} − 1 = {x} ganze Zahlen."]),
      { figure: (v, f) => {
        const s = f.svg(320, 180), lo = Math.min(v.p, 0) - 2, hi = Math.max(v.q, 0) + 2, F = (t) => (t - v.p) * (t - v.q), top = v.w * v.w * 0.55;
        const k = duzlem(f, s, lo, hi, -v.w * v.w / 4 - 2, top, { y0: 26, h: 130 }), m = (v.p + v.q) / 2, g = Math.sqrt(top + v.w * v.w / 4);
        s.add(k.egri(F, m - g, m + g));
        nokta(f, s, k.P(v.p, 0)); nokta(f, s, k.P(v.q, 0));
        s.add(et(f, k.X(v.p) - 7, k.Y(0) - 11, eksi(v.p), { a: "end" }), et(f, k.X(v.q) + 7, k.Y(0) - 11, eksi(v.q), { a: "start" }));
        return s;
      } }),
  ];
  QB.add({ subject: "matematik", grade: 10, id: "mat-10-cebir-kolay-iki", topic: "mat-cebir", level: 1, ...CK[0], scenarios: [{}, ...CK.slice(1)] });

  // ---------- 2) Açık uçlu: fonksiyon araştırması ----------
  // iki işlem makinesi / adım kutuları
  const makine = (f, s, x, y, w, ad, kural) => { kutu(f, s, x, y, w, 46, "liq"); s.add(et(f, x + w / 2, y + 15, ad), et(f, x + w / 2, y + 32, kural)); };
  const FA = [
    // --- bileşke: iki makine ---
    {
      vars: { a: { min: 2, max: 4 }, b: { min: 1, max: 6 }, c: { min: 2, max: 3 }, d: { min: 2, max: 9 }, t: { min: 3, max: 8 }, u: { min: 3, max: 6 }, y: "c * (a * u + b) - d" },
      where: ["d > b", "c * b > d", "y > 0"],
      text: duz("Bir programda iki işlem makinesi vardır. f makinesi girdiyi {a} ile çarpıp {b} ekler; g makinesi girdiyi {c} ile çarpıp {d} çıkarır (şekil).",
        "A program has two function machines. Machine f multiplies the input by {a} and adds {b}; machine g multiplies the input by {c} and subtracts {d} (figure).",
        "Ein Programm hat zwei Funktionsmaschinen. f multipliziert die Eingabe mit {a} und addiert {b}; g multipliziert mit {c} und subtrahiert {d} (Abbildung)."),
      figure: (v, f) => {
        const s = f.svg(320, 112);
        s.add(f.arrow(8, 48, 52, 48, "plot"), f.arrow(148, 48, 172, 48, "plot"), f.arrow(268, 48, 312, 48, "plot"), et(f, 20, 36, "x"), et(f, 298, 36, "?"));
        makine(f, s, 54, 25, 92, "f", v.a + "x + " + v.b); makine(f, s, 174, 25, 92, "g", v.c + "x − " + v.d);
        s.add(et(f, 160, 98, L(f, "x girer, g(f(x)) çıkar", "x in, g(f(x)) out", "x rein, g(f(x)) raus")));
        return s;
      },
      parts: [
        say(2, "c * (a * t + b) - d", ["x = {t} girilirse g makinesinin çıktısı kaç olur?", "What is the output of g for the input x = {t}?", "Welche Ausgabe liefert g bei der Eingabe x = {t}?"], ["f({t}) = {=a*t+b}; g({=a*t+b}) = {=c*(a*t+b)-d}.", "f({t}) = {=a*t+b}; g({=a*t+b}) = {=c*(a*t+b)-d}.", "f({t}) = {=a*t+b}; g({=a*t+b}) = {=c*(a*t+b)-d}."]),
        say(2, "a * (c * t - d) + b", ["Makinelerin sırası değiştirilip x = {t} önce g'den, sonra f'den geçirilirse çıktı kaç olur?", "If the order is swapped, so x = {t} passes through g first and then f, what is the output?", "Wird die Reihenfolge getauscht (x = {t} erst durch g, dann durch f), was kommt heraus?"], ["g({t}) = {=c*t-d}; f({=c*t-d}) = {=a*(c*t-d)+b}.", "g({t}) = {=c*t-d}; f({=c*t-d}) = {=a*(c*t-d)+b}.", "g({t}) = {=c*t-d}; f({=c*t-d}) = {=a*(c*t-d)+b}."]),
        say(2, "u", ["Sıra f, sonra g iken çıktı {y} ise girdi kaçtır?", "With the order f then g the output is {y}. What was the input?", "Bei der Reihenfolge f, dann g ist die Ausgabe {y}. Wie groß war die Eingabe?"], ["g(f(x)) = {=c*a}x + {=c*b-d}; {=c*a}x + {=c*b-d} = {y} ise x = {u}.", "g(f(x)) = {=c*a}x + {=c*b-d}; {=c*a}x + {=c*b-d} = {y} gives x = {u}.", "g(f(x)) = {=c*a}x + {=c*b-d}; {=c*a}x + {=c*b-d} = {y} ergibt x = {u}."]),
        say(2, "c * a", ["(g∘f)(x) = mx + n biçiminde yazılırsa m kaçtır?", "If (g∘f)(x) = mx + n, what is m?", "Ist (g∘f)(x) = mx + n, wie groß ist m?"], ["g(f(x)) = {c}({a}x + {b}) − {d}; m = {=c*a}.", "g(f(x)) = {c}({a}x + {b}) − {d}; m = {=c*a}.", "g(f(x)) = {c}({a}x + {b}) − {d}; m = {=c*a}."]),
        yazi(["Girdiye bağlı olarak f∘g ile g∘f hiç aynı çıktıyı verir mi? Kuralları yazarak açıklayınız.", "Do f∘g and g∘f ever give the same output for some input? Explain by writing both rules.", "Liefern f∘g und g∘f für eine Eingabe je dieselbe Ausgabe? Erkläre mit beiden Regeln."],
          ["f(g(x)) = {=a*c}x {if:b - a*d < 0|− {=a*d-b}|+ {=b-a*d}}, g(f(x)) = {=c*a}x + {=c*b-d}. x katsayıları eşit, sabit terimler farklıdır ({=b-a*d} ≠ {=c*b-d}). Bu yüzden hiçbir girdi için iki sıralama aynı çıktıyı vermez; bileşke değişme özelliğine sahip değildir.",
            "f(g(x)) = {=a*c}x {if:b - a*d < 0|− {=a*d-b}|+ {=b-a*d}} and g(f(x)) = {=c*a}x + {=c*b-d}: equal slopes, different constants ({=b-a*d} ≠ {=c*b-d}), so no input gives the same output. Composition is not commutative.",
            "f(g(x)) = {=a*c}x {if:b - a*d < 0|− {=a*d-b}|+ {=b-a*d}}, g(f(x)) = {=c*a}x + {=c*b-d}: gleiche Steigung, verschiedene Konstanten ({=b-a*d} ≠ {=c*b-d}), also nie gleiche Ausgabe. Die Verkettung ist nicht kommutativ."],
          [["İki bileşke kuralını doğru yazar.", "Writes both composite rules correctly.", "Schreibt beide Regeln richtig."], ["Eğimlerin eşit, sabit terimlerin farklı olduğunu belirtir.", "Notes equal slopes and different constants.", "Nennt gleiche Steigung, verschiedene Konstanten."], ["Hiçbir x için eşit olmadığı sonucuna varır.", "Concludes they are never equal.", "Folgert, dass sie nie gleich sind."]]),
      ],
    },
    // --- ters: kiralama ücreti ---
    {
      vars: { a: { values: [8, 10, 12, 15, 20] }, b: { values: [30, 40, 50, 60] }, d: { min: 4, max: 12 }, m: { min: 13, max: 20 } },
      where: ["(a * d + b) % 2 == 0"],
      text: duz("Bir bisiklet kiralama dükkânı açılış için {b} TL, ayrıca kullanılan her saat için {a} TL alıyor. x saat kiralamanın ücreti f(x) = {a}x + {b} TL'dir (şekil).",
        "A bike shop charges a fixed {b} TL plus {a} TL for each hour. Renting for x hours costs f(x) = {a}x + {b} TL (figure).",
        "Ein Fahrradverleih verlangt {b} TL Grundgebühr und {a} TL je Stunde. x Stunden kosten f(x) = {a}x + {b} TL (Abbildung)."),
      figure: (v, f) => {
        const s = f.svg(320, 180), top = 12 * v.a + v.b, k = duzlem(f, s, -0.6, 12.5, 0, top * 1.1, { y0: 26, h: 122, xad: L(f, "saat", "hours", "Stunden"), yad: "TL" });
        s.add(f.line(k.X(0), k.Y(v.b), k.X(12), k.Y(top), "plot"));
        nokta(f, s, k.P(0, v.b));
        s.add(et(f, k.X(0) - 7, k.Y(v.b), String(v.b), { a: "end" }), et(f, k.X(8), k.Y(8 * v.a + v.b) - 18, "f", { a: "end" }));
        return s;
      },
      parts: [
        say(2, "a * d + b", ["{d} saat kiralamanın ücreti kaç TL'dir?", "What does renting for {d} hours cost in TL?", "Was kosten {d} Stunden (TL)?"], ["f({d}) = {a} · {d} + {b} = {=a*d+b} TL.", "f({d}) = {a} · {d} + {b} = {=a*d+b} TL.", "f({d}) = {a} · {d} + {b} = {=a*d+b} TL."]),
        say(2, "m", ["{=a*m+b} TL ödeyen kişi bisikleti kaç saat kullanmıştır?", "A customer paid {=a*m+b} TL. How many hours did she ride?", "Eine Kundin zahlte {=a*m+b} TL. Wie viele Stunden fuhr sie?"], ["{a}x + {b} = {=a*m+b} ise x = {m}.", "{a}x + {b} = {=a*m+b} gives x = {m}.", "{a}x + {b} = {=a*m+b} ergibt x = {m}."]),
        say(2, "a * d + b - b / 2", ["Aynı dükkân, açılış ücretinin yarısını indiren bir kampanya yaparsa {d} saat kaç TL olur?", "With a campaign that halves the fixed fee, what do {d} hours cost in TL?", "Wird die Grundgebühr halbiert, was kosten {d} Stunden (TL)?"], ["g(x) = {a}x + {=b/2}; g({d}) = {=a*d+b/2} TL.", "g(x) = {a}x + {=b/2}; g({d}) = {=a*d+b/2} TL.", "g(x) = {a}x + {=b/2}; g({d}) = {=a*d+b/2} TL."]),
        say(2, "(a * m + b - b) / a", ["f⁻¹({=a*m+b}) değeri kaçtır?", "What is f⁻¹({=a*m+b})?", "Wie groß ist f⁻¹({=a*m+b})?"], ["f⁻¹(y) = (y − {b}) / {a}; f⁻¹({=a*m+b}) = {m}.", "f⁻¹(y) = (y − {b}) / {a}; f⁻¹({=a*m+b}) = {m}.", "f⁻¹(y) = (y − {b}) / {a}; f⁻¹({=a*m+b}) = {m}."]),
        yazi(["f⁻¹(y) kuralını yazınız ve bu fonksiyonun günlük hayatta neyi verdiğini açıklayınız.", "Write the rule of f⁻¹(y) and explain what it gives in everyday terms.", "Gib die Regel f⁻¹(y) an und erkläre, was sie im Alltag liefert."],
          ["f⁻¹(y) = (y − {b}) / {a}. y ödenen ücret olduğunda f⁻¹(y), bu ücretle kiralanabilen saat sayısını verir; örneğin f⁻¹({=a*m+b}) = {m} saattir. Anlamlı olması için y ≥ {b} olmalıdır.", "f⁻¹(y) = (y − {b}) / {a}. For a price y it gives the number of hours that price buys; e.g. f⁻¹({=a*m+b}) = {m} hours. It only makes sense for y ≥ {b}.", "f⁻¹(y) = (y − {b}) / {a}. Für einen Preis y liefert sie die Stundenzahl, z. B. f⁻¹({=a*m+b}) = {m} Stunden. Sinnvoll nur für y ≥ {b}."],
          [["Ters kuralını doğru yazar.", "Writes the inverse rule correctly.", "Schreibt die Umkehrregel richtig."], ["Ücretten saate geçtiğini açıklar.", "Explains it maps price to hours.", "Erklärt: Preis zu Stunden."], ["y ≥ {b} koşulunu belirtir.", "States the condition y ≥ {b}.", "Nennt y ≥ {b}."]]),
      ],
    },
    // --- dönüşüm: fıskiye ---
    {
      vars: { p: { min: 3, max: 6 }, h: { min: 2, max: 5 }, k: { min: 1, max: 6 } },
      where: ["h < p"],
      text: duz("Bir fıskiyeden çıkan suyun izlediği yol f(x) = −x² + {=2*p}x parabolüdür (x ve f(x) metre). Fıskiye {h} m sağa ve {k} m yukarı taşınınca yeni yol g(x) = f(x − {h}) + {k} olur (şekilde yalnız ilk yol çizilmiştir).",
        "Water from a fountain follows the parabola f(x) = −x² + {=2*p}x (x and f(x) in metres). The nozzle is moved {h} m right and {k} m up, so the new path is g(x) = f(x − {h}) + {k} (only the first path is drawn).",
        "Das Wasser eines Springbrunnens folgt der Parabel f(x) = −x² + {=2*p}x (x und f(x) in m). Die Düse wird {h} m nach rechts und {k} m nach oben verlegt; neuer Weg g(x) = f(x − {h}) + {k} (nur der erste ist gezeichnet)."),
      figure: (v, f) => {
        const s = f.svg(320, 180), F = (x) => -x * x + 2 * v.p * x, k = duzlem(f, s, -0.8, 2 * v.p + 1, 0, v.p * v.p * 1.15, { y0: 26, h: 128 });
        s.add(k.egri(F, 0, 2 * v.p), f.line(k.X(v.p), k.Y(v.p * v.p), k.X(v.p), k.Y(0), "dash"));
        nokta(f, s, k.P(2 * v.p, 0));
        s.add(et(f, k.X(2 * v.p), k.Y(0) + 13, String(2 * v.p)), et(f, k.X(v.p) + 34, k.Y(v.p * v.p) - 2, "f(x)"));
        return s;
      },
      parts: [
        say(2, "p * p", ["İlk yolun en yüksek noktasının yüksekliği kaç metredir?", "What is the greatest height of the first path in metres?", "Wie hoch ist der höchste Punkt des ersten Weges (m)?"], ["Tepe x = {p}; f({p}) = {=p*p} m.", "Vertex at x = {p}; f({p}) = {=p*p} m.", "Scheitel bei x = {p}; f({p}) = {=p*p} m."]),
        say(2, "p + h", ["g grafiğinin tepe noktasının apsisi kaçtır?", "What is the x-coordinate of the vertex of g?", "Wie groß ist die x-Koordinate des Scheitels von g?"], ["Sağa {h} m öteleme: {p} + {h} = {=p+h}.", "Shift {h} m right: {p} + {h} = {=p+h}.", "Verschiebung um {h} m nach rechts: {p} + {h} = {=p+h}."]),
        say(2, "p * p + k", ["g grafiğinin tepe noktasının ordinatı kaçtır?", "What is the y-coordinate of the vertex of g?", "Wie groß ist die y-Koordinate des Scheitels von g?"], ["Yukarı {k} m öteleme: {=p*p} + {k} = {=p*p+k}.", "Shift {k} m up: {=p*p} + {k} = {=p*p+k}.", "Verschiebung um {k} m nach oben: {=p*p} + {k} = {=p*p+k}."]),
        say(2, "2 * p + 2 * h", ["g(x) = −x² + mx + n biçiminde yazılırsa m kaçtır?", "If g(x) = −x² + mx + n, what is m?", "Ist g(x) = −x² + mx + n, wie groß ist m?"], ["g(x) = −(x − {h})² + {=2*p}(x − {h}) + {k}; x'li terimlerin katsayısı {=2*p+2*h}.", "g(x) = −(x − {h})² + {=2*p}(x − {h}) + {k}; the coefficient of x is {=2*p+2*h}.", "g(x) = −(x − {h})² + {=2*p}(x − {h}) + {k}; der Koeffizient von x ist {=2*p+2*h}."]),
        yazi(["g, f'nin yalnız yukarı ötelenmesiyle elde edilseydi (g(x) = f(x) + {k}) suyun yere düştüğü nokta ve en yüksek nokta nasıl değişirdi? Açıklayınız.", "If g were only shifted up (g(x) = f(x) + {k}), how would the landing point and the highest point change? Explain.", "Wäre g nur nach oben verschoben (g(x) = f(x) + {k}), wie änderten sich Auftreffpunkt und Höchstpunkt? Erkläre."],
          ["En yüksek nokta yalnız {k} m yükselir ({=p*p+k} m), apsisi x = {p} olarak kalır. Su yerden (y = 0) daha geç, yani x = {=2*p} noktasının ilerisinde düşer, çünkü f(x) + {k} = 0 için f(x) = −{k} < 0 olmalıdır.", "The highest point only rises by {k} m (to {=p*p+k} m) and stays at x = {p}. The water lands later, beyond x = {=2*p}, because f(x) + {k} = 0 needs f(x) = −{k} < 0.", "Der Höchstpunkt steigt nur um {k} m (auf {=p*p+k} m) und bleibt bei x = {p}. Das Wasser trifft erst jenseits von x = {=2*p} auf, denn f(x) + {k} = 0 verlangt f(x) = −{k} < 0."],
          [["Tepe apsisinin değişmediğini belirtir.", "States that the vertex abscissa is unchanged.", "Nennt gleiche Scheitelstelle."], ["Yüksekliğin {k} arttığını belirtir.", "States that the height increases by {k}.", "Nennt Höhenzuwachs {k}."], ["Düşme noktasının uzaklaştığını gerekçeler.", "Justifies that the landing point moves farther.", "Begründet den späteren Auftreffpunkt."]]),
      ],
    },
    // --- parçalı: su tarifesi ---
    {
      vars: { a: { values: [8, 10, 12, 15] }, e: { values: [3, 4, 5, 6] }, t: { values: [10, 12, 15] }, x1: { min: 4, max: 9 }, x2: { min: 17, max: 22 } },
      where: [],
      text: duz("Bir belediyede aylık su faturası f(x) ile verilir (x m³): ilk {t} m³ için m³ başı {a} TL, {t} m³'ü aşan her m³ için {=a+e} TL (şekil).",
        "A town's monthly water bill is f(x) (x in m³): {a} TL per m³ for the first {t} m³ and {=a+e} TL for every m³ beyond {t} (figure).",
        "Die monatliche Wasserrechnung einer Gemeinde ist f(x) (x in m³): {a} TL je m³ für die ersten {t} m³ und {=a+e} TL für jeden weiteren m³ (Abbildung)."),
      figure: (v, f) => {
        const s = f.svg(320, 180), F = (x) => (x <= v.t ? v.a * x : v.a * v.t + (v.a + v.e) * (x - v.t)), k = duzlem(f, s, -1, 25, 0, F(24) * 1.1, { y0: 26, h: 128, xad: "m³", yad: "TL" });
        s.add(f.line(k.X(0), k.Y(0), k.X(v.t), k.Y(F(v.t)), "plot"), f.line(k.X(v.t), k.Y(F(v.t)), k.X(24), k.Y(F(24)), "plot"), f.line(k.X(v.t), k.Y(F(v.t)), k.X(v.t), k.Y(0), "dash"));
        nokta(f, s, k.P(v.t, F(v.t)));
        s.add(et(f, k.X(v.t), k.Y(0) + 13, String(v.t)), et(f, k.X(v.t) - 8, k.Y(F(v.t)) - 14, "A"));
        return s;
      },
      parts: [
        say(2, "a * x1", ["{x1} m³ su kullanan ailenin faturası kaç TL'dir?", "What is the bill for {x1} m³ in TL?", "Wie hoch ist die Rechnung bei {x1} m³ (TL)?"], ["{x1} ≤ {t}: {a} · {x1} = {=a*x1} TL.", "{x1} ≤ {t}: {a} · {x1} = {=a*x1} TL.", "{x1} ≤ {t}: {a} · {x1} = {=a*x1} TL."]),
        say(2, "a * t + (a + e) * (x2 - t)", ["{x2} m³ su kullanan ailenin faturası kaç TL'dir?", "What is the bill for {x2} m³ in TL?", "Wie hoch ist die Rechnung bei {x2} m³ (TL)?"], ["{a} · {t} + {=a+e} · {=x2-t} = {=a*t+(a+e)*(x2-t)} TL.", "{a} · {t} + {=a+e} · {=x2-t} = {=a*t+(a+e)*(x2-t)} TL.", "{a} · {t} + {=a+e} · {=x2-t} = {=a*t+(a+e)*(x2-t)} TL."]),
        say(2, "t + 6", ["Faturası {=a*t+(a+e)*6} TL olan aile kaç m³ su kullanmıştır?", "A family's bill is {=a*t+(a+e)*6} TL. How many m³ did it use?", "Eine Rechnung beträgt {=a*t+(a+e)*6} TL. Wie viele m³ wurden verbraucht?"], ["İlk {t} m³ {=a*t} TL; kalan {=(a+e)*6} TL için 6 m³ daha: {=t+6} m³.", "First {t} m³ cost {=a*t} TL; the remaining {=(a+e)*6} TL buy 6 m³ more: {=t+6} m³.", "Die ersten {t} m³ kosten {=a*t} TL; die restlichen {=(a+e)*6} TL sind 6 m³: {=t+6} m³."]),
        say(2, "e * (x2 - t)", ["{x2} m³ tüketimde, tamamı {a} TL'den hesaplansaydı ödeneceğinden kaç TL fazla ödenir?", "For {x2} m³, how much more is paid than if every m³ cost {a} TL?", "Wie viel mehr zahlt man bei {x2} m³, als wenn jeder m³ {a} TL kostete?"], ["Fazla m³ başına {e} TL: {e} · {=x2-t} = {=e*(x2-t)} TL.", "Extra {e} TL per excess m³: {e} · {=x2-t} = {=e*(x2-t)} TL.", "Je überschüssigem m³ {e} TL mehr: {e} · {=x2-t} = {=e*(x2-t)} TL."]),
        yazi(["Grafikte A noktasından sonra doğrunun daha dik olmasının nedenini açıklayınız ve f fonksiyonunun parçalı kuralını yazınız.", "Explain why the line is steeper after point A, and write the piecewise rule of f.", "Erkläre, warum die Gerade nach Punkt A steiler ist, und gib die abschnittsweise Regel von f an."],
          ["Eğim bir m³'ün fiyatıdır; {t} m³'ten sonra fiyat {a} TL'den {=a+e} TL'ye çıktığı için doğru dikleşir. f(x) = {a}x (0 ≤ x ≤ {t}); f(x) = {=a*t} + {=a+e}(x − {t}) (x > {t}).", "The slope is the price per m³; beyond {t} m³ it rises from {a} to {=a+e} TL, so the line gets steeper. f(x) = {a}x (0 ≤ x ≤ {t}); f(x) = {=a*t} + {=a+e}(x − {t}) (x > {t}).", "Die Steigung ist der Preis je m³; ab {t} m³ steigt er von {a} auf {=a+e} TL, daher die steilere Gerade. f(x) = {a}x (0 ≤ x ≤ {t}); f(x) = {=a*t} + {=a+e}(x − {t}) (x > {t})."],
          [["Eğimin birim fiyat olduğunu söyler.", "Identifies the slope as the unit price.", "Deutet die Steigung als Stückpreis."], ["İlk dilimin kuralını yazar.", "Writes the first piece.", "Schreibt das erste Stück."], ["İkinci dilimin kuralını doğru yazar.", "Writes the second piece correctly.", "Schreibt das zweite Stück richtig."]]),
      ],
    },
    // --- tek ve çift fonksiyon ---
    {
      vars: { u: { min: 2, max: 9 }, v1: { min: 3, max: 12 }, w: { min: 4, max: 15 }, z: { min: 2, max: 10 } },
      where: ["u != v1", "w != z"],
      text: duz("Gerçek sayılarda tanımlı f çift fonksiyon, g ise tek fonksiyondur. Tabloda bazı değerleri verilmiştir.",
        "f is an even function and g an odd function on the real numbers. The table lists some of their values.",
        "f ist eine gerade, g eine ungerade Funktion auf den reellen Zahlen. Die Tabelle zeigt einige Werte."),
      figure: (v, f) => {
        const s = f.svg(320, 94);
        s.add(f.table(32, 8, [72, 90, 90], 26, [["x", "2", "3"], ["f(x)", v.u, v.v1], ["g(x)", v.w, v.z]]));
        return s;
      },
      parts: [
        say(2, "u + v1", ["f(−2) + f(−3) toplamı kaçtır?", "What is f(−2) + f(−3)?", "Wie groß ist f(−2) + f(−3)?"], ["f çift: f(−x) = f(x); {u} + {v1} = {=u+v1}.", "f is even: f(−x) = f(x); {u} + {v1} = {=u+v1}.", "f ist gerade: f(−x) = f(x); {u} + {v1} = {=u+v1}."]),
        say(2, "0 - w - z", ["g(−2) + g(−3) toplamı kaçtır?", "What is g(−2) + g(−3)?", "Wie groß ist g(−2) + g(−3)?"], ["g tek: g(−x) = −g(x); −{w} − {z} = {=0-w-z}.", "g is odd: g(−x) = −g(x); −{w} − {z} = {=0-w-z}.", "g ist ungerade: g(−x) = −g(x); −{w} − {z} = {=0-w-z}."]),
        say(2, "0 - u * w", ["h(x) = f(x) · g(x) olduğuna göre h(−2) kaçtır?", "If h(x) = f(x) · g(x), what is h(−2)?", "Sei h(x) = f(x) · g(x). Wie groß ist h(−2)?"], ["h(−2) = f(−2) · g(−2) = {u} · (−{w}) = {=0-u*w}.", "h(−2) = f(−2) · g(−2) = {u} · (−{w}) = {=0-u*w}.", "h(−2) = f(−2) · g(−2) = {u} · (−{w}) = {=0-u*w}."]),
        say(2, "0", ["g(0) kaçtır?", "What is g(0)?", "Wie groß ist g(0)?"], ["g(−0) = −g(0) olduğundan g(0) = 0.", "Since g(−0) = −g(0), g(0) = 0.", "Wegen g(−0) = −g(0) ist g(0) = 0."]),
        yazi(["h(x) = f(x) · g(x) fonksiyonunun tek mi, çift mi olduğunu gösteriniz.", "Show whether h(x) = f(x) · g(x) is odd or even.", "Zeige, ob h(x) = f(x) · g(x) ungerade oder gerade ist."],
          ["h(−x) = f(−x) · g(−x) = f(x) · (−g(x)) = −f(x) · g(x) = −h(x). Bu yüzden h tek fonksiyondur; grafiği başlangıç noktasına göre simetriktir. Tablodan da h(−2) = −h(2) = −{=u*w} olduğu görülür.", "h(−x) = f(−x) · g(−x) = f(x) · (−g(x)) = −h(x), so h is odd; its graph is symmetric about the origin. The table agrees: h(−2) = −h(2) = −{=u*w}.", "h(−x) = f(−x) · g(−x) = f(x) · (−g(x)) = −h(x), also ist h ungerade; der Graph ist punktsymmetrisch zum Ursprung. Die Tabelle passt: h(−2) = −h(2) = −{=u*w}."],
          [["h(−x) ifadesini yazar.", "Writes h(−x).", "Schreibt h(−x)."], ["f çift, g tek özelliklerini uygular.", "Applies even and odd properties.", "Wendet beide Eigenschaften an."], ["h tek sonucuna ulaşır.", "Concludes h is odd.", "Folgert: h ist ungerade."]]),
      ],
    },
  ];
  QB.add({ subject: "matematik", grade: 10, id: "yazili-mat-10-fonksiyon-arastirma", topic: "mat-fonksiyon", level: 2, type: "yazili", ...FA[0], scenarios: [{}, ...FA.slice(1)] });

  // ---------- 3) Geometri: temel ----------
  const geo = (f, s, P, etiket) => { for (const [n, p, dx, dy] of etiket) s.add(f.circle(p[0], p[1], 3, "dot"), et(f, p[0] + dx, p[1] + dy, n, { size: 12 })); };
  const GK = [
    // --- dik üçgende hipotenüse ait kenarortay ---
    K({ i: { min: 1, max: 6 }, k: { values: [2, 4, 6, 8, 10] }, a: "pick(i, 3, 5, 8, 7, 20, 9) * k", b: "pick(i, 4, 12, 15, 24, 21, 40) * k", c: "pick(i, 5, 13, 17, 25, 29, 41) * k", x: "c / 2", d1: "c", d2: "(a + b) / 2", d3: "b / 2", d4: "a / 2 + b" }, [],
      T("ABC dik üçgeninde m(A) = 90°, |AB| = {a} cm ve |AC| = {b} cm'dir. [AD] kenarortayı [BC] hipotenüsüne aittir (şekil). |AD| kaç cm'dir?",
        "In the right triangle ABC, m(A) = 90°, |AB| = {a} cm and |AC| = {b} cm. [AD] is the median to the hypotenuse [BC] (figure). How long is |AD| in cm?",
        "Im rechtwinkligen Dreieck ABC ist m(A) = 90°, |AB| = {a} cm und |AC| = {b} cm. [AD] ist die Seitenhalbierende der Hypotenuse [BC] (Abbildung). Wie lang ist |AD| in cm?"),
      L3(["Pisagor: |BC|² = {a}² + {b}² = {=c*c}, |BC| = {c} cm.", "Hipotenüse ait kenarortay hipotenüsün yarısıdır: |AD| = {x} cm."],
        ["Pythagoras: |BC|² = {a}² + {b}² = {=c*c}, |BC| = {c} cm.", "The median to the hypotenuse is half of it: |AD| = {x} cm."],
        ["Pythagoras: |BC|² = {a}² + {b}² = {=c*c}, |BC| = {c} cm.", "Die Seitenhalbierende zur Hypotenuse ist halb so lang: |AD| = {x} cm."]),
      { unit: "cm", figure: (v, f) => {
        const s = f.svg(320, 190), k = Math.min(230 / v.b, 130 / v.a), x0 = 160 - (v.b * k) / 2, A = [x0, 160], Bp = [x0, 160 - v.a * k], C = [x0 + v.b * k, 160], D = [(Bp[0] + C[0]) / 2, (Bp[1] + C[1]) / 2];
        s.add(f.poly([A, Bp, C], "liq"), f.polyline([A, Bp, C, A], "ln"), f.line(A[0], A[1], D[0], D[1], "plot"), f.polyline([[A[0] + 9, A[1]], [A[0] + 9, A[1] - 9], [A[0], A[1] - 9]], "thin"));
        geo(f, s, null, [["A", A, -10, 8], ["B", Bp, -10, -4], ["C", C, 10, 8], ["D", D, 8, -9]]);
        s.add(et(f, (A[0] + C[0]) / 2, 176, v.b + " cm"), et(f, A[0] - 8, (A[1] + Bp[1]) / 2, v.a + " cm", { a: "end" }));
        return s;
      } }),
    // --- açıortay teoremi: doğrudan ---
    K({ m: { min: 2, max: 7 }, n: { min: 2, max: 7 }, t: { min: 1, max: 5 }, k: { min: 1, max: 4 }, c: "m * t", b: "n * t", p: "m * k", x: "n * k", d1: "p * m / n", d2: "p", d3: "p + n - m", d4: "b - p" }, ["m != n", "gcd(m, n) == 1", "n * k + m * k < c + b", "m * k + n * k > abs(c - b)", "t * (m + n) > k * (m + n)", "d1 == round(2 * d1) / 2"],
      T("ABC üçgeninde [AD], A açısının açıortayıdır ve D noktası [BC] üzerindedir. |AB| = {c} cm, |AC| = {b} cm ve |BD| = {p} cm olduğuna göre |DC| kaç cm'dir?",
        "In triangle ABC, [AD] bisects angle A and D lies on [BC]. If |AB| = {c} cm, |AC| = {b} cm and |BD| = {p} cm, how long is |DC| in cm?",
        "Im Dreieck ABC halbiert [AD] den Winkel bei A, D liegt auf [BC]. |AB| = {c} cm, |AC| = {b} cm, |BD| = {p} cm. Wie lang ist |DC| in cm?"),
      L3(["Açıortay teoremi: |AB| / |AC| = |BD| / |DC|.", "{c} / {b} = {p} / |DC| ise |DC| = {x} cm."],
        ["Angle bisector theorem: |AB| / |AC| = |BD| / |DC|.", "{c} / {b} = {p} / |DC| gives |DC| = {x} cm."],
        ["Winkelhalbierendensatz: |AB| / |AC| = |BD| / |DC|.", "{c} / {b} = {p} / |DC| ergibt |DC| = {x} cm."]),
      { unit: "cm", figure: (v, f) => {
        const a = v.p + v.x, xA = (a * a + v.c * v.c - v.b * v.b) / (2 * a), yA = Math.sqrt(v.c * v.c - xA * xA);
        const s = f.svg(320, 190), lo = Math.min(0, xA), hi = Math.max(a, xA), k = Math.min(230 / (hi - lo), 130 / yA), x0 = 160 - ((lo + hi) / 2) * k, P = (x, y) => [x0 + x * k, 162 - y * k];
        const A = P(xA, yA), Bp = P(0, 0), C = P(a, 0), D = P(v.p, 0);
        s.add(f.poly([A, Bp, C], "liq"), f.polyline([A, Bp, C, A], "ln"), f.line(A[0], A[1], D[0], D[1], "plot"));
        geo(f, s, null, [["A", A, 0, -11], ["B", Bp, -10, 10], ["C", C, 10, 10], ["D", D, 0, 14]]);
        s.add(et(f, (Bp[0] + D[0]) / 2, 178, v.p + " cm"), et(f, (D[0] + C[0]) / 2, 178, "?"), et(f, (A[0] + Bp[0]) / 2 - 8, (A[1] + Bp[1]) / 2 - 4, v.c + " cm", { a: "end" }), et(f, (A[0] + C[0]) / 2 + 8, (A[1] + C[1]) / 2 - 4, v.b + " cm", { a: "start" }));
        return s;
      } }),
    // --- ağırlık merkezi ---
    K({ m: { min: 3, max: 30 }, x: "2 * m", d1: "m", d2: "3 * m / 2", d3: "3 * m", d4: "3 * m - 1" }, ["(3 * m) % 2 == 0"],
      T("ABC üçgeninde G ağırlık merkezi, D noktası [BC] kenarının orta noktasıdır (şekil). |AD| = {=3*m} cm olduğuna göre |AG| kaç cm'dir?",
        "In triangle ABC, G is the centroid and D the midpoint of [BC] (figure). If |AD| = {=3*m} cm, how long is |AG| in cm?",
        "Im Dreieck ABC ist G der Schwerpunkt und D der Mittelpunkt von [BC] (Abbildung). |AD| = {=3*m} cm. Wie lang ist |AG| in cm?"),
      L3(["Ağırlık merkezi kenarortayı köşeden itibaren 2 : 1 oranında böler.", "|AG| = ⅔ · {=3*m} = {x} cm."],
        ["The centroid divides a median in the ratio 2 : 1 from the vertex.", "|AG| = ⅔ · {=3*m} = {x} cm."],
        ["Der Schwerpunkt teilt eine Seitenhalbierende 2 : 1 von der Ecke aus.", "|AG| = ⅔ · {=3*m} = {x} cm."]),
      { unit: "cm", figure: (v, f) => {
        const s = f.svg(320, 190), A = [100 + (v.m % 7) * 10, 24], Bp = [40, 158], C = [288, 158], D = [164, 158], G = [(A[0] + Bp[0] + C[0]) / 3, (A[1] + Bp[1] + C[1]) / 3];
        const E = [(A[0] + C[0]) / 2, (A[1] + C[1]) / 2];
        s.add(f.poly([A, Bp, C], "liq"), f.polyline([A, Bp, C, A], "ln"), f.line(A[0], A[1], D[0], D[1], "plot"), f.line(Bp[0], Bp[1], E[0], E[1], "dash"));
        geo(f, s, null, [["A", A, 0, -11], ["B", Bp, -10, 8], ["C", C, 10, 8], ["D", D, 0, 14], ["G", G, 13, -4]]);
        s.add(et(f, 52, 24, "|AD| = " + 3 * v.m + " cm", { a: "start" }));
        return s;
      } }),
    // --- kelebek benzerliği ---
    K({ t: { min: 2, max: 8 }, m: { min: 1, max: 4 }, n: { min: 2, max: 6 }, a: "m * t", c: "n * t", q: { min: 2, max: 6 }, o: "m * q", x: "n * q", d1: "o * m / n", d2: "o + c - a", d3: "o", d4: "c - o + a" }, ["m < n", "n <= 3 * m", "gcd(m, n) == 1", "d1 == round(2 * d1) / 2", "d4 > 0"],
      T("Şekilde [AB] ∥ [CD] olup [AD] ile [BC] doğru parçaları O noktasında kesişmektedir. |AB| = {a} cm, |CD| = {c} cm ve |AO| = {o} cm ise |OD| kaç cm'dir?",
        "In the figure [AB] ∥ [CD], and segments [AD] and [BC] meet at O. |AB| = {a} cm, |CD| = {c} cm and |AO| = {o} cm. How long is |OD| in cm?",
        "In der Abbildung ist [AB] ∥ [CD]; die Strecken [AD] und [BC] schneiden sich in O. |AB| = {a} cm, |CD| = {c} cm, |AO| = {o} cm. Wie lang ist |OD| in cm?"),
      L3(["Paralel kenarlar yüzünden AOB ve DOC üçgenleri benzerdir.", "|AO| / |OD| = |AB| / |CD|: {o} / |OD| = {a} / {c}, |OD| = {x} cm."],
        ["Because of the parallels, triangles AOB and DOC are similar.", "|AO| / |OD| = |AB| / |CD|: {o} / |OD| = {a} / {c}, |OD| = {x} cm."],
        ["Wegen der Parallelen sind die Dreiecke AOB und DOC ähnlich.", "|AO| / |OD| = |AB| / |CD|: {o} / |OD| = {a} / {c}, |OD| = {x} cm."]),
      { unit: "cm", figure: (v, f) => {
        const s = f.svg(320, 196), r = v.a / v.c, h = 130, yA = 30, yD = yA + h, O = [160, yA + (h * r) / (1 + r)], hw = 110, A = [160 - hw * r, yA], Bp = [160 + hw * r, yA], D = [160 + hw, yD], C = [160 - hw, yD];
        s.add(f.poly([A, Bp, O], "liq"), f.poly([C, D, O], "liq2"), f.line(A[0], A[1], Bp[0], Bp[1], "ln thick"), f.line(C[0], C[1], D[0], D[1], "ln thick"), f.line(A[0], A[1], D[0], D[1], "ln"), f.line(Bp[0], Bp[1], C[0], C[1], "ln"));
        geo(f, s, null, [["A", A, -10, -2], ["B", Bp, 10, -2], ["C", C, -10, 8], ["D", D, 10, 8], ["O", O, 15, 3]]);
        s.add(et(f, 160, yA - 12, v.a + " cm"), et(f, 160, yD + 15, v.c + " cm"), et(f, (A[0] + O[0]) / 2 - 8, (A[1] + O[1]) / 2 + 4, v.o + " cm", { a: "end" }), et(f, (O[0] + D[0]) / 2 + 8, (O[1] + D[1]) / 2 - 4, "?", { a: "start" }));
        return s;
      } }),
    // --- yamukta orta taban ---
    K({ u: { min: 4, max: 20 }, d: { min: 2, max: 12 }, a: "u", c: "u + 2 * d", h: { values: [6, 8, 10] }, x: "u + d", d1: "a + c", d2: "c - a", d3: "(c - a) / 2", d4: "c" }, ["d != u", "d < u"],
      T("Kısa tabanı {a} m, uzun tabanı {c} m olan bir yamuk biçimli tarlada, yan kenarların orta noktaları [EF] doğru parçasıyla birleştirilmiştir (şekil). |EF| kaç metredir?",
        "A trapezoid field has bases {a} m and {c} m; the midpoints of the legs are joined by the segment [EF] (figure). How long is |EF| in metres?",
        "Ein trapezförmiges Feld hat die Grundseiten {a} m und {c} m; die Mittelpunkte der Schenkel sind durch [EF] verbunden (Abbildung). Wie lang ist |EF| in Metern?"),
      L3(["Yamukta orta taban, tabanların toplamının yarısıdır.", "|EF| = ({a} + {c}) / 2 = {x} m."],
        ["The midsegment of a trapezoid is half the sum of the bases.", "|EF| = ({a} + {c}) / 2 = {x} m."],
        ["Die Mittellinie eines Trapezes ist die halbe Summe der Grundseiten.", "|EF| = ({a} + {c}) / 2 = {x} m."]),
      { unit: "m", figure: (v, f) => {
        const s = f.svg(320, 170), k = 240 / v.c, A = [40, 130], Bp = [280, 130], D = [160 - (v.a * k) / 2, 40], C = [160 + (v.a * k) / 2, 40], E = [(A[0] + D[0]) / 2, 85], Fp = [(Bp[0] + C[0]) / 2, 85];
        s.add(f.poly([A, Bp, C, D], "liq"), f.polyline([A, Bp, C, D, A], "ln"), f.line(E[0], E[1], Fp[0], Fp[1], "plot"));
        geo(f, s, null, [["E", E, -11, 0], ["F", Fp, 11, 0]]);
        s.add(et(f, 160, 26, v.a + " m"), et(f, 160, 146, v.c + " m"), et(f, 160, 74, "?"));
        return s;
      } }),
  ];
  QB.add({ subject: "matematik", grade: 10, id: "mat-10-geometri-kolay-bes", topic: "mat-geometri", level: 1, ...GK[0], scenarios: [{}, ...GK.slice(1)] });
})();
