// MATEMATİK · 9. sınıf (#306): gerçek sayılar ve cebir yargıları, iki adımlı eşitsizlik problemleri. Her kalıpta 5 kurgu,
// her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün yazılmıştır;
// tools/solvers-matematik-9-sayi-cebir-yargi.js sayıları kurup deneyerek bağımsız hesaplar.
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const distinct = (exprs) => {
    const out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(100 * (${exprs[i]})) != round(100 * (${exprs[j]}))`);
    return out;
  };
  const ANS = ["x", "d1", "d2", "d3", "d4"];
  const K = (vars, where, text, steps, extra) => ({ vars, where: [...ANS.map((v) => `${v} > 0`), ...distinct(ANS), ...where], answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"], text, steps, ...(extra || {}) });
  const L = (f, tr, en, de) => f.t({ tr, en, de });
  const add = (t, figs) => { t.figure = figs[0]; (t.scenarios || []).forEach((sc, i) => { if (i) sc.figure = figs[i]; }); return QB.add({ subject: "matematik", grade: 9, ...t }); };
  const FL = { s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] } };
  const Y3 = (a, ta, b, tb, c, tc) => [{ text: a, truth: ta }, { text: b, truth: tb }, { text: c, truth: tc }];
  const UC = ["Aşağıdaki yargıları inceleyiniz.", "Examine the statements below.", "Prüfe die folgenden Aussagen."];
  const yg = (tr, en, de) => T(tr + " " + UC[0], en + " " + UC[1], de + " " + UC[2]);
  // sayı doğrusu: tam sayılarda çentik, noktalar harfle
  const dogru = (f, s, lo, hi, y, noktalar) => {
    const X = (k) => 18 + ((k - lo) * 284) / (hi - lo);
    s.add(f.line(8, y, 306, y, "ln"), f.arrow(296, y, 314, y, "ln", 8));
    for (let k = lo; k <= hi; k++) s.add(f.line(X(k), y - 4, X(k), y + 4, "thin"), f.text(X(k), y + 16, f.n(k), { size: 11 }));
    (noktalar || []).forEach(([k, ad, yy]) => s.add(f.circle(X(k), y, 3.5, "dot"), f.text(X(k), y - (yy || 15), ad, { size: 13, cls: "b" })));
    return X;
  };

  // ---------- 1) Sayı doğrusu yargıları ----------
  const SY = [
    {
      vars: { ...FL, i: { min: 1, max: 3 }, k: { min: 0, max: 3 }, h: { values: [2, 4] }, a: "0 - i - 0.5", b: "0 - 1 / h", c: "k + 0.5", tp: "if(c + a > 0, s2, 1 - s2)" }, where: ["c != 0 - a"],
      text: yg("Sayı doğrusunda a, b ve c gerçek sayıları işaretlenmiştir.", "The real numbers a, b and c are marked on the number line.", "Die reellen Zahlen a, b und c sind auf der Zahlengeraden markiert."),
      statements: Y3(T("a · b çarpımı {if:s1 == 1|pozitiftir|negatiftir}.", "The product a · b is {if:s1 == 1|positive|negative}.", "Das Produkt a · b ist {if:s1 == 1|positiv|negativ}."), "s1 == 1",
        T("a + c toplamı {if:tp == 1|pozitiftir|negatiftir}.", "The sum a + c is {if:tp == 1|positive|negative}.", "Die Summe a + c ist {if:tp == 1|positiv|negativ}."), "s2 == 1",
        T("b² sayısı {if:s3 == 1|b sayısının mutlak değerinden|b sayısından} küçüktür.", "b² is less than {if:s3 == 1|the absolute value of b|b}.", "b² ist kleiner als {if:s3 == 1|der Betrag von b|b}."), "s3 == 1"),
      steps: T(["a ve b negatiftir; iki negatif sayının çarpımı pozitiftir.", "a = {a}, c = {c} olduğundan a + c = {=a+c}.", "b = {b} için b² = {=b*b}; b² pozitif olduğundan b sayısından büyük, mutlak değerinden ({=0-b}) küçüktür."],
        ["a and b are negative, so their product is positive.", "a = {a}, c = {c}, so a + c = {=a+c}.", "For b = {b}, b² = {=b*b}: larger than b, smaller than |b| = {=0-b}."],
        ["a und b sind negativ, also ist das Produkt positiv.", "a = {a}, c = {c}, also a + c = {=a+c}.", "Für b = {b} ist b² = {=b*b}: größer als b, kleiner als |b| = {=0-b}."]),
    },
    {
      vars: { ...FL, p: { min: 1, max: 5 }, q: { min: 2, max: 7 }, N: "p * p + q * q", m: "floor(sqrt(N))", M: "if(s2 == 1, m, m + 1)", V: "if(s3 == 1, N, (p + q) * (p + q))" }, where: ["m * m != N", "p <= q"],
      text: yg("Sayı doğrusunda 0 noktasından başlayan, kenarları {p} ve {q} birim olan dikdörtgenin köşegeni, yay yardımıyla sayı doğrusuna aktarılarak P noktası bulunmuştur.", "A rectangle with sides {p} and {q} units starts at 0 on the number line. Its diagonal is carried onto the line by an arc, giving point P.", "Ein Rechteck mit den Seiten {p} und {q} beginnt bei 0 auf der Zahlengeraden. Seine Diagonale wird mit einem Kreisbogen auf die Gerade übertragen und ergibt P."),
      statements: Y3(T("P noktasına karşılık gelen sayı {if:s1 == 1|irrasyoneldir|rasyoneldir}.", "The number at P is {if:s1 == 1|irrational|rational}.", "Die Zahl bei P ist {if:s1 == 1|irrational|rational}."), "s1 == 1",
        T("P noktasındaki sayı {M} ile {=M+1} arasındadır.", "The number at P lies between {M} and {=M+1}.", "Die Zahl bei P liegt zwischen {M} und {=M+1}."), "s2 == 1",
        T("P noktasındaki sayının karesi {V} olur.", "The square of the number at P is {V}.", "Das Quadrat der Zahl bei P ist {V}."), "s3 == 1"),
      steps: T(["P sayısı köşegen uzunluğudur: √({p}² + {q}²) = √{N}.", "{N} tam kare olmadığından √{N} irrasyoneldir ve karesi {N} olur.", "{=m*m} &lt; {N} &lt; {=(m+1)*(m+1)} olduğundan {m} &lt; √{N} &lt; {=m+1}."],
        ["P is the diagonal: √({p}² + {q}²) = √{N}.", "{N} is not a perfect square, so √{N} is irrational; its square is {N}.", "{=m*m} &lt; {N} &lt; {=(m+1)*(m+1)}, so {m} &lt; √{N} &lt; {=m+1}."],
        ["P ist die Diagonale: √({p}² + {q}²) = √{N}.", "{N} ist keine Quadratzahl, also ist √{N} irrational; Quadrat {N}.", "{=m*m} &lt; {N} &lt; {=(m+1)*(m+1)}, also {m} &lt; √{N} &lt; {=m+1}."]),
    },
    {
      vars: { ...FL, a: { min: 2, max: 8 }, b: { min: 2, max: 9 }, m: { min: 3, max: 7 }, n: { min: 2, max: 6 }, u: "m + n + if(a * b >= 10, 1, 0)", U: "if(s2 == 1, u, u - 1 + 2 * if(a * b >= 10, 0, 1))", D: "if(s3 == 1, m + 1, m)" }, where: ["m > n", "a != b"],
      text: yg("Tabloda X ve Y sayıları bilimsel gösterimle verilmiştir.", "The table gives the numbers X and Y in scientific notation.", "Die Tabelle gibt die Zahlen X und Y in wissenschaftlicher Schreibweise an."),
      statements: Y3(T("X sayısı Y sayısından {if:s1 == 1|büyüktür|küçüktür}.", "X is {if:s1 == 1|greater|smaller} than Y.", "X ist {if:s1 == 1|größer|kleiner} als Y."), "s1 == 1",
        T("X · Y çarpımının bilimsel gösteriminde 10 sayısının kuvveti {U} olur.", "In scientific notation the product X · Y has 10 to the power {U}.", "In wissenschaftlicher Schreibweise hat X · Y den Zehnerexponenten {U}."), "s2 == 1",
        T("X sayısı {D} basamaklı bir doğal sayıdır.", "X is a natural number with {D} digits.", "X ist eine natürliche Zahl mit {D} Stellen."), "s3 == 1"),
      steps: T(["{m} &gt; {n} olduğundan X daha büyüktür.", "X · Y = {=a*b} · 10<sup>{=m+n}</sup>; katsayı 1 ile 10 arasında yazılınca kuvvet {u} olur.", "X sayısı {a} ve ardından {m} sıfırdır: {=m+1} basamak."],
        ["{m} &gt; {n}, so X is larger.", "X · Y = {=a*b} · 10<sup>{=m+n}</sup>; with a factor from 1 to below 10 the exponent is {u}.", "X is {a} followed by {m} zeros: {=m+1} digits."],
        ["{m} &gt; {n}, also ist X größer.", "X · Y = {=a*b} · 10<sup>{=m+n}</sup>; mit Faktor von 1 bis unter 10 ist der Exponent {u}.", "X ist {a} mit {m} Nullen: {=m+1} Stellen."]),
    },
    {
      vars: { ...FL, n: { values: [2, 3, 5, 6, 7, 10, 11, 13] }, k: { min: 1, max: 8 }, pz: "if(4 * n > k * k, s3, 1 - s3)" }, where: ["4 * n != k * k"],
      text: yg("Sayı doğrusunda gösterilen A ve B noktalarına karşılık gelen sayılar A = √{n} ve B = {k} − √{n} olarak veriliyor.", "On the number line, points A and B stand for A = √{n} and B = {k} − √{n}.", "Auf der Zahlengeraden stehen die Punkte A und B für A = √{n} und B = {k} − √{n}."),
      statements: Y3(T("A + B toplamı {if:s1 == 1|rasyonel|irrasyonel} bir sayıdır.", "A + B is {if:s1 == 1|a rational|an irrational} number.", "A + B ist eine {if:s1 == 1|rationale|irrationale} Zahl."), "s1 == 1",
        T("A · B çarpımı {if:s2 == 1|irrasyonel|rasyonel} bir sayıdır.", "A · B is {if:s2 == 1|an irrational|a rational} number.", "A · B ist eine {if:s2 == 1|irrationale|rationale} Zahl."), "s2 == 1",
        T("A − B farkı {if:pz == 1|pozitiftir|negatiftir}.", "A − B is {if:pz == 1|positive|negative}.", "A − B ist {if:pz == 1|positiv|negativ}."), "s3 == 1"),
      steps: T(["A + B = {k}: köklü terimler birbirini götürür.", "A · B = {k}√{n} − {n}; √{n} irrasyonel olduğundan sonuç irrasyoneldir.", "A − B = 2√{n} − {k}; {=4*n} ile {=k*k} karşılaştırılır."],
        ["A + B = {k}: the roots cancel.", "A · B = {k}√{n} − {n}, irrational because √{n} is.", "A − B = 2√{n} − {k}; compare {=4*n} with {=k*k}."],
        ["A + B = {k}: die Wurzeln heben sich auf.", "A · B = {k}√{n} − {n}, irrational, weil √{n} irrational ist.", "A − B = 2√{n} − {k}; vergleiche {=4*n} mit {=k*k}."]),
    },
    {
      vars: { ...FL, i: { min: 1, max: 3 }, j: { min: 5, max: 7 }, x: "i / 4", y: "j / 4", pz: "if(i * j > 16, s3, 1 - s3)" }, where: ["i * j != 16"],
      text: yg("Sayı doğrusunda 0 ile 2 arasındaki birimler dörder eş parçaya ayrılmış ve x ile y sayıları işaretlenmiştir.", "The units from 0 to 2 on the number line are divided into quarters; the numbers x and y are marked.", "Die Einheiten von 0 bis 2 auf der Zahlengeraden sind in Viertel geteilt; x und y sind markiert."),
      statements: Y3(T("x² sayısı x sayısından {if:s1 == 1|küçüktür|büyüktür}.", "x² is {if:s1 == 1|less|greater} than x.", "x² ist {if:s1 == 1|kleiner|größer} als x."), "s1 == 1",
        T("√y sayısı y sayısından {if:s2 == 1|küçüktür|büyüktür}.", "√y is {if:s2 == 1|less|greater} than y.", "√y ist {if:s2 == 1|kleiner|größer} als y."), "s2 == 1",
        T("x · y çarpımı 1 sayısından {if:pz == 1|büyüktür|küçüktür}.", "x · y is {if:pz == 1|greater|less} than 1.", "x · y ist {if:pz == 1|größer|kleiner} als 1."), "s3 == 1"),
      steps: T(["0 ile 1 arasındaki x için x² &lt; x olur.", "1 sayısından büyük y için √y &lt; y olur.", "x = {i}/4, y = {j}/4 olduğundan x · y = {=i*j}/16."],
        ["For x between 0 and 1, x² &lt; x.", "For y greater than 1, √y &lt; y.", "x = {i}/4 and y = {j}/4, so x · y = {=i*j}/16."],
        ["Für x zwischen 0 und 1 gilt x² &lt; x.", "Für y größer 1 gilt √y &lt; y.", "x = {i}/4, y = {j}/4, also x · y = {=i*j}/16."]),
    },
  ];
  add({ id: "mat-9-sayi-yargi", topic: "mat-sayilar", level: 2, type: "statements", ...SY[0], scenarios: [{}, ...SY.slice(1)] }, [
    (v, f) => { const s = f.svg(320, 76); dogru(f, s, -4, 4, 40, [[v.a, "a"], [v.b, "b"], [v.c, "c"]]); return s; },
    (v, f) => { const d = Math.sqrt(v.p * v.p + v.q * v.q), sc = Math.min(48, 270 / (Math.floor(d) + 1), 130 / v.q), y = 170, s = f.svg(320, 198), X = (k) => 24 + k * sc;
      s.add(f.line(8, y, 308, y, "ln"), f.arrow(296, y, 316, y, "ln", 8));
      for (let k = 0; X(k) <= 296; k++) s.add(f.line(X(k), y - 4, X(k), y + 4, "thin"), f.text(X(k), y + 16, f.n(k), { size: 11 }));
      s.add(f.rect(X(0), y - v.q * sc, v.p * sc, v.q * sc, "obj"), f.line(X(0), y, X(v.p), y - v.q * sc, "ln thick"));
      s.add(f.path(`M${X(v.p)},${y - v.q * sc} A${d * sc},${d * sc} 0 0 1 ${X(d)},${y}`, "dash"), f.circle(X(d), y, 3.5, "dot"), f.text(X(d), y - 14, "P", { size: 13, cls: "b", halo: true }));
      s.add(f.text(X(v.p / 2), y - v.q * sc - 11, f.n(v.p), { size: 12, halo: true }), f.text(X(0) - 12, y - (v.q * sc) / 2, f.n(v.q), { size: 12 }));
      return s; },
    (v, f) => { const s = f.svg(320, 110);
      s.add(f.table(40, 10, [80, 160], 30, [[L(f, "sayı", "number", "Zahl"), L(f, "gösterim", "notation", "Schreibweise")], ["X", v.a + " · 10" + "⁰¹²³⁴⁵⁶⁷⁸⁹"[v.m]], ["Y", v.b + " · 10" + "⁰¹²³⁴⁵⁶⁷⁸⁹"[v.n]]]));
      return s; },
    (v, f) => { const A = Math.sqrt(v.n), B = v.k - A, lo = Math.floor(Math.min(A, B, 0)), hi = Math.ceil(Math.max(A, B, 1)), s = f.svg(320, 80);
      dogru(f, s, lo, hi, 44, [[A, "A"], [B, "B", (Math.abs(A - B) * 284) / (hi - lo) < 16 ? 31 : 15]]); return s; },
    (v, f) => { const s = f.svg(320, 76), X = dogru(f, s, 0, 2, 40, [[v.x, "x"], [v.y, "y"]]);
      for (let i = 1; i < 8; i++) if (i % 4) s.add(f.line(X(i / 4), 36, X(i / 4), 44, "thin"));
      return s; },
  ]);

  // ---------- 2) Cebir yargıları ----------
  const satirlar = (f, list) => { const s = f.svg(320, 16 + list.length * 28); s.add(f.rect(40, 4, 240, 8 + list.length * 28, "obj", 6)); list.forEach((t, i) => s.add(f.text(160, 22 + i * 28, t, { size: 13 }))); return s; };
  const CY = [
    {
      vars: { ...FL, a: { min: 3, max: 6 }, c: { min: 1, max: 2 }, b: { min: 2, max: 6 }, x0: { min: 2, max: 9 }, d: "a * (x0 - b) - c * x0", where: [],
        R1: "if(s1 == 1, a * b, b)", E: "if(s2 == 1, d + R1, d - R1)", sol: "if(s3 == 1, x0, x0 + 1)" }, where: ["d >= 1", "d != R1", "E != 0"],
      text: yg("Bir öğrenci, şekilde ilk satırda verilen denklemi iki adımda düzenlemiştir.", "A student rearranged the equation in the first line of the figure in two steps.", "Ein Schüler formt die Gleichung in der ersten Zeile der Abbildung in zwei Schritten um."),
      statements: Y3(T("1. adımda parantez açma işlemi doğrudur.", "The bracket is expanded correctly in step 1.", "In Schritt 1 wird die Klammer richtig ausmultipliziert."), "s1 == 1",
        T("2. adım, 1. adımdaki eşitlikten doğru biçimde elde edilmiştir.", "Step 2 follows correctly from the equation of step 1.", "Schritt 2 folgt richtig aus der Gleichung von Schritt 1."), "s2 == 1",
        T("İlk satırdaki denklemin çözümü x = {sol} olur.", "The solution of the equation in the first line is x = {sol}.", "Die Lösung der Gleichung in der ersten Zeile ist x = {sol}."), "s3 == 1"),
      steps: T(["Parantez doğru açılırsa {a}x − {=a*b} elde edilir.", "Doğru düzenlemede {if:a-c==1|x|{=a-c}x} = {=d+a*b} olur.", "Buradan x = {x0} bulunur."],
        ["Expanding correctly gives {a}x − {=a*b}.", "Correct rearranging gives {if:a-c==1|x|{=a-c}x} = {=d+a*b}.", "So x = {x0}."],
        ["Richtig ausmultipliziert: {a}x − {=a*b}.", "Richtig umgeformt: {if:a-c==1|x|{=a-c}x} = {=d+a*b}.", "Also x = {x0}."]),
    },
    {
      vars: { ...FL, a: { min: 2, max: 6 }, t: { min: 2, max: 8 }, c: { min: 1, max: 9 }, b: "c + a * t", M: "if(s2 == 1, t - 1, t)", z: "if(s3 == 1, t - 2, t + 1)" }, where: [],
      text: yg("Şekilde bir eşitsizliğin çözüm adımları yazılmıştır.", "The figure shows the steps used to solve an inequality.", "Die Abbildung zeigt die Lösungsschritte einer Ungleichung."),
      statements: Y3(T("Son satırdaki eşitsizliğin yönü doğrudur.", "The inequality sign in the last line is correct.", "Das Ungleichheitszeichen in der letzten Zeile ist richtig."), "s1 == 1",
        T("İlk satırdaki eşitsizliği sağlayan en büyük tam sayı {M} olur.", "The largest integer satisfying the first inequality is {M}.", "Die größte ganze Zahl, die die erste Ungleichung erfüllt, ist {M}."), "s2 == 1",
        T("x = {z} sayısı ilk satırdaki eşitsizliği sağlar.", "x = {z} satisfies the first inequality.", "x = {z} erfüllt die erste Ungleichung."), "s3 == 1"),
      steps: T(["−{a}x &gt; −{=a*t} eşitsizliğinde her iki yan −{a} ile bölünürken yön değişir.", "Doğru çözüm x &lt; {t} olur.", "En büyük tam sayı {=t-1} sayısıdır."],
        ["Dividing −{a}x &gt; −{=a*t} by −{a} reverses the sign.", "The correct solution is x &lt; {t}.", "The largest integer is {=t-1}."],
        ["Teilt man −{a}x &gt; −{=a*t} durch −{a}, dreht sich das Zeichen.", "Richtig ist x &lt; {t}.", "Die größte ganze Zahl ist {=t-1}."]),
    },
    {
      vars: { ...FL, a: { min: 3, max: 4 }, c: { min: 1, max: 2 }, b: { min: 1, max: 6 }, x0: { min: 2, max: 7 }, d: "b + (a - c) * x0", V: "if(s1 == 1, x0, x0 + 1)", w: "if(s3 == 1, x0, x0 + 2)" }, where: [],
      text: yg("Şekildeki eşit kollu terazi dengededir; kutular özdeştir.", "The balance in the figure is level and the boxes are identical.", "Die abgebildete Waage ist im Gleichgewicht; die Kisten sind gleich."),
      statements: Y3(T("Bir kutunun kütlesi {V} kg olur.", "One box weighs {V} kg.", "Eine Kiste wiegt {V} kg."), "s1 == 1",
        T("Her iki kefeden {c} kutu alınırsa {if:s2 == 1|terazi dengede kalır|sol kefe ağır basar}.", "If {c} boxes are removed from each pan, {if:s2 == 1|the balance stays level|the left pan goes down}.", "Nimmt man auf beiden Seiten {c} Kisten weg, {if:s2 == 1|bleibt die Waage im Gleichgewicht|sinkt die linke Schale}."), "s2 == 1",
        T("Sol kefeye bir kutu, sağ kefeye {w} kg eklenirse terazi dengede kalır.", "Adding one box on the left and {w} kg on the right keeps it level.", "Legt man links eine Kiste und rechts {w} kg dazu, bleibt sie im Gleichgewicht."), "s3 == 1"),
      steps: T(["Denge: {a}x + {b} = {if:c==1|x|{c}x} + {d}.", "{if:a-c==1|x|{=a-c}x} = {=d-b} olduğundan x = {x0} kg.", "Aynı sayıda kutu almak dengeyi bozmaz; bir kutu yerine {x0} kg konulmalıdır."],
        ["Balance: {a}x + {b} = {if:c==1|x|{c}x} + {d}.", "{if:a-c==1|x|{=a-c}x} = {=d-b}, so x = {x0} kg.", "Removing equal boxes keeps balance; a box equals {x0} kg."],
        ["Gleichgewicht: {a}x + {b} = {if:c==1|x|{c}x} + {d}.", "{if:a-c==1|x|{=a-c}x} = {=d-b}, also x = {x0} kg.", "Gleiche Kisten wegnehmen ändert nichts; eine Kiste entspricht {x0} kg."]),
    },
    {
      vars: { ...FL, a: { min: 2, max: 6 }, b: { min: 3, max: 7 }, k: { min: 4, max: 9 }, M: "if(s1 == 1, a + b, a * b)", N: "if(s1 == 1, a * b, a + b)", S: "if(s2 == 1, a + b, a * b)", P: "if(s3 == 1, 4 * k + 2 * a + 2 * b, 4 * k + a + b)" }, where: [],
      text: yg("Şekildeki dikdörtgen dört parçaya ayrılmıştır; uzunluklar birim cinsindendir.", "The rectangle in the figure is split into four parts; lengths are in units.", "Das Rechteck der Abbildung ist in vier Teile zerlegt; Längen in Längeneinheiten."),
      statements: Y3(T("Dikdörtgenin alanı x² + {M}x + {N} birimkaredir.", "The area of the rectangle is x² + {M}x + {N}.", "Der Flächeninhalt ist x² + {M}x + {N}."), "s1 == 1",
        T("Taralı iki parçanın alanları toplamı {S}x birimkaredir.", "The two shaded parts have total area {S}x.", "Die zwei schraffierten Teile haben zusammen den Inhalt {S}x."), "s2 == 1",
        T("x = {k} için dikdörtgenin çevresi {P} birimdir.", "For x = {k} the perimeter of the rectangle is {P}.", "Für x = {k} ist der Umfang {P}."), "s3 == 1"),
      steps: T(["Kenarlar (x + {a}) ve (x + {b}): alan x² + {=a+b}x + {=a*b}.", "Taralı parçalar {a}x ve {b}x: toplam {=a+b}x.", "x = {k} için çevre 2 · ({=k+a} + {=k+b}) = {=4*k+2*a+2*b}."],
        ["Sides x + {a} and x + {b}: area x² + {=a+b}x + {=a*b}.", "Shaded parts {a}x and {b}x: total {=a+b}x.", "For x = {k} the perimeter is 2 · ({=k+a} + {=k+b}) = {=4*k+2*a+2*b}."],
        ["Seiten x + {a} und x + {b}: Inhalt x² + {=a+b}x + {=a*b}.", "Schraffiert {a}x und {b}x: zusammen {=a+b}x.", "Für x = {k}: Umfang 2 · ({=k+a} + {=k+b}) = {=4*k+2*a+2*b}."]),
    },
    {
      vars: { ...FL, b: { min: 2, max: 6 }, x0: { min: 7, max: 12 }, N: "x0 * x0 - b * b", V: "if(s3 == 1, x0, x0 + 1)" }, where: [],
      text: yg("Kenarı x birim olan kare kartonun bir köşesinden kenarı {b} birim olan küçük kare kesilerek şekildeki parça elde edilmiştir (x &gt; {b}).", "A small square of side {b} is cut from a corner of a square of side x, giving the shape in the figure (x &gt; {b}).", "Aus einer Ecke eines Quadrats der Seite x wird ein Quadrat der Seite {b} ausgeschnitten (x &gt; {b}); die Abbildung zeigt den Rest."),
      statements: Y3(T("Kalan parçanın alanı {if:s1 == 1|(x − {b})(x + {b})|(x − {b})²} birimkaredir.", "The area of the remaining piece is {if:s1 == 1|(x − {b})(x + {b})|(x − {b})²}.", "Der Flächeninhalt des Restes ist {if:s1 == 1|(x − {b})(x + {b})|(x − {b})²}."), "s1 == 1",
        T("Kalan parçanın çevresi {if:s2 == 1|4x|4x − {=2*b}} birimdir.", "The perimeter of the remaining piece is {if:s2 == 1|4x|4x − {=2*b}}.", "Der Umfang des Restes ist {if:s2 == 1|4x|4x − {=2*b}}."), "s2 == 1",
        T("Kalan parçanın alanı {N} birimkare ise x = {V} olur.", "If the remaining area is {N}, then x = {V}.", "Ist der Restinhalt {N}, so ist x = {V}."), "s3 == 1"),
      steps: T(["Alan x² − {=b*b} = (x − {b})(x + {b}).", "Kesilen köşenin kenarları içeri taşındığında çevre yine 4x olur.", "x² = {N} + {=b*b} = {=x0*x0} olduğundan x = {x0}."],
        ["Area x² − {=b*b} = (x − {b})(x + {b}).", "Moving the cut edges outward shows the perimeter is still 4x.", "x² = {N} + {=b*b} = {=x0*x0}, so x = {x0}."],
        ["Inhalt x² − {=b*b} = (x − {b})(x + {b}).", "Die Schnittkanten ergeben zusammen wieder den Umfang 4x.", "x² = {N} + {=b*b} = {=x0*x0}, also x = {x0}."]),
    },
  ];
  add({ id: "mat-9-cebir-yargi", topic: "mat-cebir", level: 2, type: "statements", ...CY[0], scenarios: [{}, ...CY.slice(1)] }, [
    (v, f) => satirlar(f, [
      v.a + "(x − " + v.b + ") = " + (v.c === 1 ? "" : v.c) + "x + " + v.d,
      L(f, "1. adım: ", "Step 1: ", "Schritt 1: ") + v.a + "x − " + v.R1 + " = " + (v.c === 1 ? "" : v.c) + "x + " + v.d,
      L(f, "2. adım: ", "Step 2: ", "Schritt 2: ") + (v.a - v.c === 1 ? "" : v.a - v.c) + "x = " + String(v.E).replace("-", "−")]),
    (v, f) => satirlar(f, ["−" + v.a + "x + " + v.b + " > " + v.c, "−" + v.a + "x > " + v.c + " − " + v.b, "x " + (v.s1 === 1 ? "<" : ">") + " " + v.t]),
    (v, f) => { const s = f.svg(320, 160);
      s.add(f.line(40, 96, 280, 96, "ln thick"), f.poly([[160, 96], [142, 140], [178, 140]], "obj"), f.line(120, 140, 200, 140, "ln"));
      const kefe = (cx, n, kg) => { s.add(f.line(cx - 66, 88, cx + 66, 88, "ln thick"), f.line(cx, 88, cx, 96, "ln"));
        for (let i = 0; i < n; i++) s.add(f.rect(cx - 62 + i * 22, 66, 20, 20, "liq", 2), f.text(cx - 52 + i * 22, 76, "x", { size: 11 }));
        s.add(f.rect(cx + 28, 58, 38, 28, "obj", 3), f.text(cx + 47, 72, f.n(kg) + " kg", { size: 11 })); };
      kefe(80, v.a, v.b); kefe(240, v.c, v.d); return s; },
    (v, f) => { const s = f.svg(320, 200), x0 = 70, y0 = 30, X = 100, A = 9 * v.a, H = 9 * v.b;
      s.add(f.rect(x0, y0, X, X, "obj"), f.rect(x0 + X, y0, A, X, "liq"), f.rect(x0, y0 + X, X, H, "liq"), f.rect(x0 + X, y0 + X, A, H, "obj"));
      s.add(f.text(x0 + X / 2, y0 - 12, "x"), f.text(x0 + X + A / 2, y0 - 12, f.n(v.a)), f.text(x0 - 14, y0 + X / 2, "x"), f.text(x0 - 14, y0 + X + H / 2, f.n(v.b)));
      return s; },
    (v, f) => { const S = 150, c = 16 * v.b * 0.9 + 14, x0 = 90, y0 = 26, s = f.svg(320, 200);
      s.add(f.poly([[x0, y0], [x0 + S - c, y0], [x0 + S - c, y0 + c], [x0 + S, y0 + c], [x0 + S, y0 + S], [x0, y0 + S]], "liq"), f.rect(x0 + S - c, y0, c, c, "ghost"));
      s.add(f.text(x0 + S / 2, y0 + S + 14, "x"), f.text(x0 - 14, y0 + S / 2, "x"), f.text(x0 + S - c / 2, y0 - 12, f.n(v.b)), f.text(x0 + S + 14, y0 + c / 2, f.n(v.b)));
      return s; },
  ]);

  // ---------- 3) Eşitsizlik: iki adım ----------
  add({
    id: "mat-9-esitsizlik-zor", topic: "mat-cebir", level: 3,
    ...K({ a: { min: 1, max: 5 }, b: { min: 9, max: 16 }, c: { min: 1, max: 3 }, e: { min: 2, max: 5 }, E: "c + e", x: "b - 2 * c - 1", d1: "b - 2 * c", d2: "b - c - 1", d3: "b + 2 * c", d4: "b - 2 * c - 2" }, [],
      T("x ve y gerçek sayılarının alabileceği değerler şekildeki sayı doğrularında gösterilmiştir (içi boş uç aralığa dahil değildir). x − 2y ifadesinin alabileceği en büyük tam sayı değeri kaçtır?",
        "The number lines show the possible values of the real numbers x and y (an open circle is not included). What is the largest integer value x − 2y can take?",
        "Die Zahlengeraden zeigen die möglichen Werte der reellen Zahlen x und y (offener Kreis: nicht enthalten). Welchen größten ganzzahligen Wert kann x − 2y annehmen?"),
      T(["x − 2y en büyük olurken x büyük, y küçük seçilir: x &lt; {b}, y ≥ {c}.", "x − 2y &lt; {b} − 2 · {c} = {=b-2*c}.", "Sınıra ulaşılamadığından en büyük tam sayı {x} olur."],
        ["For the largest value take x large and y small: x &lt; {b}, y ≥ {c}.", "x − 2y &lt; {b} − 2 · {c} = {=b-2*c}.", "The bound is not reached, so the largest integer is {x}."],
        ["Größter Wert: x groß, y klein: x &lt; {b}, y ≥ {c}.", "x − 2y &lt; {b} − 2 · {c} = {=b-2*c}.", "Die Schranke wird nicht erreicht, größte ganze Zahl {x}."])),
    scenarios: [
      {},
      K({ a: { min: 6, max: 20 }, b: { min: 3, max: 12 }, U: "(a + 0.5) * (b + 0.5)", Lo: "(a - 0.5) * (b - 0.5)", x: "ceil(U) - ceil(Lo)", d1: "x - 1", d2: "x + 1", d3: "2 * (a + b)", d4: "floor((a + b) / 2)" }, ["a > b"],
        T("Bir dikdörtgenin kenarları en yakın tam santimetreye yuvarlanınca {a} cm ve {b} cm ölçülmüştür (0,5 yukarı yuvarlanır). Dikdörtgenin gerçek alanı (cm²) kaç farklı tam sayı değeri alabilir?",
          "The sides of a rectangle, rounded to the nearest centimetre, are {a} cm and {b} cm (0.5 rounds up). How many different integer values can the true area (cm²) take?",
          "Die Seiten eines Rechtecks sind auf ganze Zentimeter gerundet {a} cm und {b} cm (0,5 wird aufgerundet). Wie viele verschiedene ganzzahlige Werte kann der wahre Flächeninhalt (cm²) haben?"),
        T(["Kenarlar: {=a-0.5} ≤ uzun &lt; {=a+0.5}, {=b-0.5} ≤ kısa &lt; {=b+0.5}.", "Alan {Lo} ≤ A &lt; {U} aralığındadır.", "Bu aralıkta {=ceil(Lo)} sayısından {=ceil(U)-1} sayısına kadar {x} tam sayı vardır."],
          ["Sides: {=a-0.5} ≤ long &lt; {=a+0.5}, {=b-0.5} ≤ short &lt; {=b+0.5}.", "The area satisfies {Lo} ≤ A &lt; {U}.", "Integers from {=ceil(Lo)} to {=ceil(U)-1}: {x} of them."],
          ["Seiten: {=a-0.5} ≤ lang &lt; {=a+0.5}, {=b-0.5} ≤ kurz &lt; {=b+0.5}.", "Für den Inhalt gilt {Lo} ≤ A &lt; {U}.", "Ganze Zahlen von {=ceil(Lo)} bis {=ceil(U)-1}: {x} Stück."]), { decimals: 2 }),
      K({ p: { min: 3, max: 8 }, h: { min: 2, max: 5 }, q: "p + h", N: { min: 20, max: 30 }, k: { min: 3, max: 8 }, r: { min: 3, max: 9 }, e: { min: 1, max: 4 }, ym: "k + r", M: "p * N + h * ym + e", x: "ym - k + 1", d1: "ym", d2: "ym - k", d3: "floor(M / q) - k + 1", d4: "N - k + 1" }, ["e < h", "ym < N"],
        T("Bir okul, şekildeki fiyatlarla tam {N} hediye paketi alacaktır. Büyük paketlerden en az {k} tane alınacak ve toplam ödeme en çok {M} TL olacaktır. Alınabilecek büyük paket sayısı kaç farklı değer alabilir?",
          "A school buys exactly {N} gift packs at the prices shown. At least {k} must be large and the total may not exceed {M} TL. How many different values can the number of large packs take?",
          "Eine Schule kauft genau {N} Geschenkpakete zu den gezeigten Preisen, davon mindestens {k} große, für höchstens {M} TL. Wie viele verschiedene Werte kann die Zahl der großen Pakete haben?"),
        T(["y büyük paket için ödeme {p}({N} − y) + {q}y = {=p*N} + {h}y olur.", "{=p*N} + {h}y ≤ {M} koşulundan y ≤ {ym}.", "{k} ≤ y ≤ {ym}: {x} değer."],
          ["With y large packs the cost is {p}({N} − y) + {q}y = {=p*N} + {h}y.", "{=p*N} + {h}y ≤ {M} gives y ≤ {ym}.", "{k} ≤ y ≤ {ym}: {x} values."],
          ["Bei y großen Paketen kostet es {p}({N} − y) + {q}y = {=p*N} + {h}y.", "{=p*N} + {h}y ≤ {M} ergibt y ≤ {ym}.", "{k} ≤ y ≤ {ym}: {x} Werte."])),
      K({ g1: { min: 55, max: 95 }, g2: { min: 55, max: 95 }, g3: { min: 55, max: 95 }, H: { min: 70, max: 85 }, S: "g1 + g2 + g3", m: "4 * H - S", x: "101 - m", d1: "100 - m", d2: "m", d3: "101 - H", d4: "101 - round(S / 3)" }, ["m >= 52", "m <= 98"],
        T("Bir öğrencinin ilk üç sınav puanı grafikte verilmiştir. Dört sınavın ortalamasının en az {H} olması için dördüncü sınavdan 100 üzerinden alabileceği kaç farklı tam sayı puan vardır?",
          "The bar chart shows a student's first three exam scores. To average at least {H} over four exams, how many different integer scores out of 100 are possible on the fourth?",
          "Das Säulendiagramm zeigt die ersten drei Prüfungsergebnisse. Wie viele verschiedene ganzzahlige Punktzahlen (bis 100) sind in der vierten Prüfung möglich, damit der Mittelwert mindestens {H} ist?"),
        T(["İlk üç puanın toplamı {S}; dördüncü puan x için {S} + x ≥ 4 · {H}.", "x ≥ {m} ve x ≤ 100.", "Sayı: 100 − {m} + 1 = {x}."],
          ["The first three total {S}; with x: {S} + x ≥ 4 · {H}.", "x ≥ {m} and x ≤ 100.", "Count: 100 − {m} + 1 = {x}."],
          ["Die ersten drei ergeben {S}; mit x: {S} + x ≥ 4 · {H}.", "x ≥ {m} und x ≤ 100.", "Anzahl: 100 − {m} + 1 = {x}."])),
      K({ a: { min: 2, max: 6 }, U: { min: 4, max: 10 }, w: { min: 14, max: 40 }, Lo: "U - w", g: { min: 20, max: 50 }, c: "U + g", lo: "floor(g / a) + 1", hi: "floor((c - Lo) / a)", x: "hi - lo + 1", d1: "hi", d2: "hi - lo", d3: "hi - lo + 2", d4: "floor(c / a)" }, ["Lo < 0", "x >= 3"],
        T("Bir dondurucuya konan ürünün sıcaklığı {c} °C iken her dakika {a} °C düşmektedir (grafik). Sıcaklığı {U} °C değerinden düşük ve en az {=Lo} °C olduğu sürece ürün uygun sayılır. Dakika sayısı tam sayı olmak üzere, ürün kaç farklı dakika değerinde uygundur?",
          "A product put into a freezer starts at {c} °C and cools by {a} °C every minute (graph). It is acceptable while its temperature is below {U} °C and at least {=Lo} °C. For how many whole-minute values is it acceptable?",
          "Ein Produkt im Gefrierschrank hat anfangs {c} °C und kühlt je Minute um {a} °C ab (Graph). Es ist in Ordnung, solange die Temperatur unter {U} °C und mindestens {=Lo} °C liegt. Für wie viele ganze Minutenwerte ist es in Ordnung?"),
        T(["x. dakikada sıcaklık {c} − {a}x olur: {=Lo} ≤ {c} − {a}x &lt; {U}.", "Buradan {=g}/{a} &lt; x ≤ {=c-Lo}/{a}.", "x = {lo}, …, {hi}: {x} tam sayı."],
          ["After x minutes: {=Lo} ≤ {c} − {a}x &lt; {U}.", "So {g}/{a} &lt; x ≤ {=c-Lo}/{a}.", "x = {lo}, …, {hi}: {x} integers."],
          ["Nach x Minuten: {=Lo} ≤ {c} − {a}x &lt; {U}.", "Also {g}/{a} &lt; x ≤ {=c-Lo}/{a}.", "x = {lo}, …, {hi}: {x} ganze Zahlen."])),
    ],
  }, [
    (v, f) => { const s = f.svg(320, 118), lo = -6, hi = 17, X = (k) => 18 + ((k - lo) * 284) / (hi - lo);
      [["x", -v.a, v.b, false, false, 30], ["y", v.c, v.E, true, false, 86]].forEach(([n, p, q, kp, kq, y]) => {
        s.add(f.text(10, y - 14, n, { size: 13, cls: "b" }), f.line(8, y, 312, y, "thin"), f.line(X(p), y, X(q), y, "ln thick"));
        [[p, kp], [q, kq]].forEach(([t, k]) => s.add(f.circle(X(t), y, 4.5, k ? "dot" : "obj"), f.text(X(t), y + 17, f.n(t), { size: 11 })));
      }); return s; },
    (v, f) => { const sc = Math.min(200 / v.a, 100 / v.b), w = v.a * sc, h = v.b * sc, s = f.svg(320, h + 46), x0 = 160 - w / 2;
      s.add(f.rect(x0, 8, w, h, "liq"), f.text(160, h + 26, "≈ " + f.n(v.a) + " cm", { size: 13 }), f.text(x0 - 8, 8 + h / 2, "≈ " + f.n(v.b) + " cm", { size: 13, a: "end" }));
      return s; },
    (v, f) => { const s = f.svg(320, 104);
      [[30, L(f, "küçük paket", "small pack", "kleines Paket"), v.p, 46], [176, L(f, "büyük paket", "large pack", "großes Paket"), v.q, 62]].forEach(([x, ad, fy, h]) => s.add(f.rect(x + 57 - h / 2, 70 - h * 0.8, h, h * 0.8, "liq", 4), f.text(x + 57, 84, ad, { size: 12 }), f.text(x + 57, 98, f.n(fy) + " TL", { size: 13, cls: "b" })));
      return s; },
    (v, f) => { const s = f.svg(320, 184), Y = (t) => 150 - t * 1.25;
      s.add(f.line(40, 150, 300, 150, "ln"), f.line(40, 150, 40, 16, "ln"));
      for (let t = 0; t <= 100; t += 20) s.add(f.line(40, Y(t), 296, Y(t), "grid"), f.text(28, Y(t), f.n(t), { size: 10 }));
      [v.g1, v.g2, v.g3].forEach((g, i) => { const x = 62 + i * 60; s.add(f.rect(x, Y(g), 34, 150 - Y(g), "liq"), f.text(x + 17, Y(g) - 9, f.n(g), { size: 12, cls: "b", halo: true }), f.text(x + 17, 165, f.n(i + 1) + L(f, ". sınav", ". exam", ". Test"), { size: 11 })); });
      s.add(f.text(259, 100, "?", { size: 22, cls: "b" }), f.text(259, 165, L(f, "4. sınav", "4th exam", "4. Test"), { size: 11 })); return s; },
    (v, f) => { const s = f.svg(320, 190), hi = v.c, lo = v.Lo - 6, Y = (t) => 20 + ((hi - t) * 140) / (hi - lo), X = (m) => 62 + (m * 220) / ((v.c - lo) / v.a);
      s.add(f.line(62, Y(0), 306, Y(0), "ln"), f.line(62, 12, 62, 170, "ln"), f.line(62, Y(v.c), X((v.c - lo) / v.a), Y(lo), "ln thick"));
      for (const [t, up] of [[v.c, 0], [v.U, 0], [v.Lo, 0]]) s.add(f.line(62, Y(t), 282, Y(t), "dash"), f.text(56, Y(t), f.n(t), { size: 11, a: "end" }));
      s.add(f.text(40, 8, "°C", { size: 11 }), f.text(305, Y(0) - 11, L(f, "dk", "min", "Min"), { size: 11 })); return s; },
  ]);
})();
