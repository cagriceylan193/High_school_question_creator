// MATEMATİK · 9. sınıf (#306): üslü/köklü iki adımlı, cebirle iki bilinmeyenli problemler ve gerçek sayılar üzerine açık
// uçlu keşif. Her kalıpta 5 kurgu, her kurgunun kendi şekli vardır. Metinler bu proje için özgün yazılmıştır;
// tools/solvers-matematik-9-sayi-cebir-zor-iki.js değerleri deneyerek ve sayarak bağımsız hesaplar.
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const distinct = (exprs) => {
    const out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(10000 * (${exprs[i]})) != round(10000 * (${exprs[j]}))`);
    return out;
  };
  const ANS = ["x", "d1", "d2", "d3", "d4"];
  const K = (vars, where, text, steps) => ({ vars, where: [...ANS.map((v) => `${v} > 0`), ...distinct(ANS), ...where], answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"], text, steps });
  const L = (f, tr, en, de) => f.t({ tr, en, de });
  const add = (t, figs) => { t.figure = figs[0]; (t.scenarios || []).forEach((sc, i) => { if (i) sc.figure = figs[i]; }); return QB.add({ subject: "matematik", grade: 9, ...t }); };
  const SUP = "⁰¹²³⁴⁵⁶⁷⁸⁹", sup = (n) => String(n).split("").map((c) => SUP[+c]).join("");
  const yaz = (f, x, y, s, o) => f.text(x, y, s, { size: 12, halo: true, ...(o || {}) });
  const num = (points, unit, answer, text, solution, extra) => ({ kind: "number", points, unit, answer, text: T(...text), solution: T(...solution), partial: undefined, model: undefined, rubric: undefined, ...(extra || {}) });
  const metin = (text, model, rubric) => ({ kind: "text", points: undefined, unit: undefined, answer: undefined, kesir: undefined, decimals: undefined, text: T(...text), solution: undefined, partial: undefined, model: T(...model), rubric: rubric.map((r) => ({ points: 1, text: T(...r) })) });
  const SON = ["Aşağıdaki soruları cevaplayınız.", "Answer the questions below.", "Beantworte die folgenden Fragen."];
  const gir = (tr, en, de) => T(tr + " " + SON[0], en + " " + SON[1], de + " " + SON[2]);
  // ---------- 1) Üslü ve köklü sayılar, iki adım ----------
  add({
    id: "mat-9-uslu-koklu-zor", topic: "mat-sayilar", level: 3,
    ...K({ k: { values: [2, 3, 5, 6, 7] }, p: { min: 3, max: 9 }, q: { min: 2, max: 7 }, x: "4 * p + 2 * q", d1: "4 * p + 4 * q", d2: "4 * p + 3 * q", d3: "4 * p", d4: "2 * p + 2 * q" }, ["q < p"],
      T("Alanları {=p*p*k} m² ve {=q*q*k} m² olan kare biçimli iki bahçe, birer kenarları aynı doğru üzerinde olacak şekilde yan yana bitişiktir (şekil). İkisinin oluşturduğu şeklin dış sınırına çit çekilecektir. Çitin uzunluğu a√{k} m olduğuna göre a kaçtır?",
        "Two square gardens of areas {=p*p*k} m² and {=q*q*k} m² stand side by side with their bottom sides on one line (figure). A fence runs around the outline of the combined shape. Its length is a√{k} m. What is a?",
        "Zwei quadratische Gärten mit den Flächen {=p*p*k} m² und {=q*q*k} m² liegen nebeneinander auf einer Grundlinie (Abbildung). Um den Umriss der Gesamtfigur kommt ein Zaun der Länge a√{k} m. Wie groß ist a?"),
      T(["Kenarlar √{=p*p*k} = {p}√{k} m ve √{=q*q*k} = {q}√{k} m'dir.", "Ortak sınır {q}√{k} m dıştan sayılmaz: iki karenin çevreleri toplamından 2 · {q}√{k} çıkar.", "Çit: (4 · {p} + 4 · {q} − 2 · {q})√{k} = {x}√{k}, yani a = {x}."],
        ["Sides are {p}√{k} m and {q}√{k} m.", "The shared part of length {q}√{k} m is inside: subtract it twice.", "Fence: (4 · {p} + 4 · {q} − 2 · {q})√{k} = {x}√{k}, so a = {x}."],
        ["Die Seiten sind {p}√{k} m und {q}√{k} m.", "Das gemeinsame Stück {q}√{k} m liegt innen: zweimal abziehen.", "Zaun: (4 · {p} + 4 · {q} − 2 · {q})√{k} = {x}√{k}, also a = {x}."])),
    scenarios: [
      {},
      K({ m: { min: 3, max: 8 }, n: { min: 1, max: 7 }, x: "3 * m - 2 * n", d1: "3 * m - 3 * n", d2: "3 * m - n", d3: "m - n", d4: "3 * m" }, ["n < m"],
        T("Hacmi 2<sup>{=3*m}</sup> cm³ olan küp biçimli bir sabun kalıbı, her biri 2<sup>{=3*n}</sup> cm³ hacimli eş küçük küplere kesiliyor. Küçük küplerin tamamı tek sıra hâlinde, yüz yüze dizilirse sıranın uzunluğu 2<sup>k</sup> cm olur. k kaçtır?",
          "A cube of soap with volume 2<sup>{=3*m}</sup> cm³ is cut into equal small cubes of volume 2<sup>{=3*n}</sup> cm³ each. All small cubes are placed face to face in one row of length 2<sup>k</sup> cm. What is k?",
          "Ein Seifenwürfel mit dem Volumen 2<sup>{=3*m}</sup> cm³ wird in gleiche kleine Würfel mit je 2<sup>{=3*n}</sup> cm³ zerschnitten. Alle werden Fläche an Fläche in eine Reihe der Länge 2<sup>k</sup> cm gelegt. Wie groß ist k?"),
        T(["Küçük küp sayısı 2<sup>{=3*m}</sup> / 2<sup>{=3*n}</sup> = 2<sup>{=3*m-3*n}</sup>; bir küçük küpün ayrıtı 2<sup>{n}</sup> cm'dir.", "Sıra uzunluğu 2<sup>{=3*m-3*n}</sup> · 2<sup>{n}</sup> = 2<sup>{x}</sup> cm, k = {x}."],
          ["There are 2<sup>{=3*m-3*n}</sup> small cubes, each of edge 2<sup>{n}</sup> cm.", "Row length 2<sup>{=3*m-3*n}</sup> · 2<sup>{n}</sup> = 2<sup>{x}</sup> cm, so k = {x}."],
          ["Es sind 2<sup>{=3*m-3*n}</sup> kleine Würfel mit Kante 2<sup>{n}</sup> cm.", "Reihenlänge 2<sup>{=3*m-3*n}</sup> · 2<sup>{n}</sup> = 2<sup>{x}</sup> cm, also k = {x}."])),
      K({ e: { min: 4, max: 9 }, q: { min: 3, max: 12 }, p: "q + e", uz: "if(e <= 6, 2, 3)", x: "q + uz", d1: "q", d2: "p", d3: "q + 1", d4: "p + q" }, [],
        T("Bir bilgisayar programı N = 2<sup>{p}</sup> · 5<sup>{q}</sup> sayısını hesaplayıp ekrana yazıyor. Ekranda kaç rakam görünür?",
          "A program computes N = 2<sup>{p}</sup> · 5<sup>{q}</sup> and prints it. How many digits appear on the screen?",
          "Ein Programm berechnet N = 2<sup>{p}</sup> · 5<sup>{q}</sup> und gibt die Zahl aus. Wie viele Ziffern erscheinen auf dem Bildschirm?"),
        T(["2 ve 5 çarpanları eşleştirilir: N = 2<sup>{e}</sup> · 10<sup>{q}</sup>.", "2<sup>{e}</sup> = {=2^e} sayısı {uz} basamaklıdır; arkasına {q} sıfır gelir.", "Rakam sayısı {uz} + {q} = {x}."],
          ["Pair 2s with 5s: N = 2<sup>{e}</sup> · 10<sup>{q}</sup>.", "2<sup>{e}</sup> = {=2^e} has {uz} digits, followed by {q} zeros.", "Digits: {uz} + {q} = {x}."],
          ["2er und 5er paaren: N = 2<sup>{e}</sup> · 10<sup>{q}</sup>.", "2<sup>{e}</sup> = {=2^e} hat {uz} Ziffern, dahinter {q} Nullen.", "Ziffern: {uz} + {q} = {x}."])),
      K({ k: { values: [2, 3, 5, 6, 7] }, p: { min: 3, max: 11 }, q: { min: 1, max: 9 }, x: "k * (p + q) * (p + q) / 16", d1: "k * (p + q) * (p + q)", d2: "k * (p + q) * (p + q) / 4", d3: "(p + q) * (p + q) / 16", d4: "k * (p + q) / 4" }, ["(p + q) % 4 == 0", "p != q"],
        T("Uzunlukları √{=k*p*p} cm ve √{=k*q*q} cm olan iki tel uç uca eklenip bükülerek bir kare yapılıyor (şekil). Karenin alanı kaç cm²'dir?",
          "Two wires of lengths √{=k*p*p} cm and √{=k*q*q} cm are joined end to end and bent into a square (figure). What is the area of the square in cm²?",
          "Zwei Drähte der Längen √{=k*p*p} cm und √{=k*q*q} cm werden aneinandergefügt und zu einem Quadrat gebogen (Abbildung). Wie groß ist seine Fläche in cm²?"),
        T(["√{=k*p*p} + √{=k*q*q} = {p}√{k} + {q}√{k} = {=p+q}√{k} cm.", "Karenin kenarı {=(p+q)/4}√{k} cm'dir.", "Alan: {=(p+q)/4}² · {k} = {x} cm²."],
          ["√{=k*p*p} + √{=k*q*q} = {=p+q}√{k} cm.", "The side is {=(p+q)/4}√{k} cm.", "Area: {=(p+q)/4}² · {k} = {x} cm²."],
          ["√{=k*p*p} + √{=k*q*q} = {=p+q}√{k} cm.", "Die Seite ist {=(p+q)/4}√{k} cm.", "Fläche: {=(p+q)/4}² · {k} = {x} cm²."])),
      K({ a: { min: 2, max: 6 }, b: { min: 2, max: 5 }, c: { min: 1, max: 5 }, d: { min: 1, max: 3 }, x: "3 * a + 2 * b + c - 4 * d", d1: "3 * a + 2 * b + c", d2: "a + b + c - d", d3: "3 * a + 2 * b + c - d", d4: "3 * a + 2 * b + c + 4 * d" }, ["x >= 3"],
        T("Bir depoda 8<sup>{a}</sup> koli vardır; her kolide 4<sup>{b}</sup> paket, her pakette 2<sup>{c}</sup> kalem bulunur. Bu kalemlerin tamamı 16<sup>{d}</sup> tane kutuya eşit olarak dağıtılırsa her kutuda 2<sup>n</sup> kalem olur. n kaçtır?",
          "A store has 8<sup>{a}</sup> cartons; each holds 4<sup>{b}</sup> packs with 2<sup>{c}</sup> pens each. All pens are shared equally among 16<sup>{d}</sup> boxes, giving 2<sup>n</sup> pens per box. What is n?",
          "Ein Lager hat 8<sup>{a}</sup> Kartons mit je 4<sup>{b}</sup> Packungen zu je 2<sup>{c}</sup> Stiften. Alle Stifte werden gleichmäßig auf 16<sup>{d}</sup> Schachteln verteilt; je Schachtel 2<sup>n</sup> Stifte. Wie groß ist n?"),
        T(["8<sup>{a}</sup> = 2<sup>{=3*a}</sup>, 4<sup>{b}</sup> = 2<sup>{=2*b}</sup>; toplam kalem 2<sup>{=3*a+2*b+c}</sup>.", "16<sup>{d}</sup> = 2<sup>{=4*d}</sup> kutuya bölünür.", "n = {=3*a+2*b+c} − {=4*d} = {x}."],
          ["8<sup>{a}</sup> = 2<sup>{=3*a}</sup>, 4<sup>{b}</sup> = 2<sup>{=2*b}</sup>; in total 2<sup>{=3*a+2*b+c}</sup> pens.", "Divide by 16<sup>{d}</sup> = 2<sup>{=4*d}</sup>.", "n = {=3*a+2*b+c} − {=4*d} = {x}."],
          ["8<sup>{a}</sup> = 2<sup>{=3*a}</sup>, 4<sup>{b}</sup> = 2<sup>{=2*b}</sup>; insgesamt 2<sup>{=3*a+2*b+c}</sup> Stifte.", "Durch 16<sup>{d}</sup> = 2<sup>{=4*d}</sup> teilen.", "n = {=3*a+2*b+c} − {=4*d} = {x}."])),
    ],
  }, [
    (v, f) => { const s0 = 120 / v.p, A = v.p * s0, B = v.q * s0, x0 = 160 - (A + B) / 2, yb = 138, s = f.svg(320, 168);
      s.add(f.rect(x0, yb - A, A, A, "liq"), f.rect(x0 + A, yb - B, B, B, "obj"), yaz(f, x0 + A / 2, yb - A / 2, v.p * v.p * v.k + " m²", { cls: "b" }), yaz(f, x0 + A + B / 2, yb - B - 10, v.q * v.q * v.k + " m²", { cls: "b" }), yaz(f, 160, 156, L(f, "bitişik iki kare bahçe", "two adjacent square gardens", "zwei angrenzende Gärten"), { size: 11 }));
      return s; },
    (v, f) => { const s = f.svg(320, 148), a = 62;
      s.add(f.rect(20, 46, a, a, "liq"), f.poly([[20, 46], [40, 28], [102, 28], [82, 46]], "obj"), f.poly([[82, 46], [102, 28], [102, 90], [82, 108]], "obj"), yaz(f, 61, 130, "2" + sup(3 * v.m) + " cm³", { cls: "b" }), f.arrow(116, 70, 150, 70, "ln"));
      [0, 1, 2, 3].forEach((i) => s.add(f.rect(160 + i * 22, 60, 20, 20, "liq")));
      s.add(yaz(f, 256, 73, "⋯", { size: 16 }), f.rect(272, 60, 20, 20, "liq"), yaz(f, 226, 42, L(f, "her küp 2", "each cube 2", "je Würfel 2") + sup(3 * v.n) + " cm³"), yaz(f, 226, 106, L(f, "tek sıra: 2ᵏ cm", "one row: 2ᵏ cm", "eine Reihe: 2ᵏ cm")));
      return s; },
    (v, f) => { const s = f.svg(320, 128);
      s.add(f.rect(46, 10, 228, 92, "obj", 10), f.rect(58, 22, 204, 68, "liq", 4), yaz(f, 160, 48, "N = 2" + sup(v.p) + " · 5" + sup(v.q), { size: 20, cls: "b" }), yaz(f, 160, 74, L(f, "ekranda: ? rakam", "on screen: ? digits", "Anzeige: ? Ziffern")), f.line(160, 102, 160, 116, "ln"), f.line(124, 116, 196, 116, "ln thick"));
      return s; },
    (v, f) => { const s = f.svg(320, 176), u = 190 / (v.p + v.q);
      s.add(f.line(30, 36, 30 + v.p * u, 36, "ln thick"), f.line(30 + v.p * u, 36, 30 + (v.p + v.q) * u, 36, "guide"), f.line(30 + v.p * u, 48, 30 + (v.p + v.q) * u, 48, "ln thick"), f.circle(30 + v.p * u, 36, 3, "dot"));
      s.add(yaz(f, 30 + (v.p * u) / 2, 22, "√" + v.k * v.p * v.p + " cm", { cls: "b" }), yaz(f, 30 + (v.p + v.q / 2) * u, 66, "√" + v.k * v.q * v.q + " cm", { cls: "b", a: "end" }), f.arrow(250, 42, 276, 92, "ln"), f.rect(212, 100, 62, 62, "liq"), yaz(f, 243, 131, "?"), yaz(f, 110, 131, L(f, "tel bükülüp kare olur", "bent into a square", "zum Quadrat gebogen"), { size: 11 }));
      return s; },
    (v, f) => { const s = f.svg(320, 156), kutu = (x, y, t1, t2) => s.add(f.rect(x, y, 108, 50, "obj", 8), yaz(f, x + 54, y + 17, t1, { cls: "b" }), yaz(f, x + 54, y + 36, t2, { size: 11 }));
      kutu(14, 14, "8" + sup(v.a) + L(f, " koli", " cartons", " Kartons"), L(f, "depoda", "in store", "im Lager"));
      kutu(190, 14, "4" + sup(v.b) + L(f, " paket", " packs", " Pack."), L(f, "her kolide", "per carton", "je Karton"));
      kutu(190, 92, "2" + sup(v.c) + L(f, " kalem", " pens", " Stifte"), L(f, "her pakette", "per pack", "je Packung"));
      kutu(14, 92, "16" + sup(v.d) + L(f, " kutu", " boxes", " Schacht."), L(f, "eşit dağıtım", "equal shares", "gleich verteilt"));
      s.add(f.arrow(130, 39, 182, 39, "ln"), f.arrow(244, 68, 244, 88, "ln"), f.arrow(182, 117, 130, 117, "ln"));
      return s; },
  ]);

  // ---------- 2) Cebirle iki bilinmeyen, iki adım ----------
  add({
    id: "mat-9-cebir-problem-zor", topic: "mat-cebir", level: 3,
    ...K({ a: { values: [40, 50, 60, 80] }, b: { values: [20, 25, 30] }, m: { min: 30, max: 90 }, n: { min: 10, max: 60 }, N: "m + n", P: "a * m + b * n", x: "m - n", d1: "m", d2: "n", d3: "2 * n", d4: "2 * m" }, ["n < m", "b < a"],
      T("Bir müzede tam bilet {a} TL, öğrenci bileti {b} TL'dir. Bir günde toplam {N} bilet satılmış ve {P} TL gelir elde edilmiştir. Satılan tam bilet sayısı öğrenci bileti sayısından kaç fazladır?",
        "At a museum a full ticket costs {a} TL and a student ticket {b} TL. One day {N} tickets were sold for {P} TL. How many more full tickets than student tickets were sold?",
        "Im Museum kostet eine Vollkarte {a} TL, eine Schülerkarte {b} TL. An einem Tag wurden {N} Karten für {P} TL verkauft. Wie viele Vollkarten mehr als Schülerkarten waren es?"),
      T(["Tam bilet sayısı t ise öğrenci bileti {N} − t: {a}t + {b}({N} − t) = {P}.", "{=a-b}t = {P} − {=b*N}, t = {m}; öğrenci bileti {n}.", "Fark {m} − {n} = {x}."],
        ["With t full tickets: {a}t + {b}({N} − t) = {P}.", "{=a-b}t = {P} − {=b*N}, so t = {m}; student tickets {n}.", "Difference {m} − {n} = {x}."],
        ["Mit t Vollkarten: {a}t + {b}({N} − t) = {P}.", "{=a-b}t = {P} − {=b*N}, also t = {m}; Schülerkarten {n}.", "Differenz {m} − {n} = {x}."])),
    scenarios: [
      {},
      K({ a: { min: 4, max: 6 }, b: { min: 1, max: 3 }, y: { min: 2, max: 9 }, z: { min: 8, max: 24 }, e: { min: 2, max: 7 }, N: "y + z + e", P: "a * z - b * y", x: "z", d1: "y", d2: "y + z", d3: "floor((P + b * N) / (a + b))", d4: "floor(P / a)" }, ["P > 0", "y < z"],
        T("{N} soruluk bir bilgi yarışmasında her doğru cevap {a} puan kazandırıyor, her yanlış cevap {b} puan götürüyor, boş bırakılan soruya puan verilmiyor. Ece {e} soruyu boş bırakmış ve toplam {P} puan almıştır. Ece kaç soruyu doğru cevaplamıştır?",
          "In a {N}-question quiz a correct answer earns {a} points, a wrong one loses {b} points and a blank scores nothing. Ece left {e} questions blank and scored {P} points. How many did she answer correctly?",
          "In einem Quiz mit {N} Fragen bringt eine richtige Antwort {a} Punkte, eine falsche kostet {b} Punkte, eine leere zählt nicht. Ece ließ {e} Fragen leer und erzielte {P} Punkte. Wie viele beantwortete sie richtig?"),
        T(["Cevaplanan soru {N} − {e} = {=y+z}; doğru d, yanlış {=y+z} − d.", "{a}d − {if:b==1||{b}}({=y+z} − d) = {P}.", "{=a+b}d = {=P+b*(y+z)}, d = {x}."],
          ["Answered: {N} − {e} = {=y+z}; d correct, {=y+z} − d wrong.", "{a}d − {if:b==1||{b}}({=y+z} − d) = {P}.", "{=a+b}d = {=P+b*(y+z)}, so d = {x}."],
          ["Beantwortet: {N} − {e} = {=y+z}; d richtig, {=y+z} − d falsch.", "{a}d − {if:b==1||{b}}({=y+z} − d) = {P}.", "{=a+b}d = {=P+b*(y+z)}, also d = {x}."])),
      K({ s: { min: 1, max: 4 }, tip: { min: 1, max: 7 }, u: "pick(tip, 3, 5, 8, 7, 20, 9, 12)", v: "pick(tip, 4, 12, 15, 24, 21, 40, 35)", w: "pick(tip, 5, 13, 17, 25, 29, 41, 37)", a: "s * u", b: "s * v", P: "2 * (a + b)", A: "a * b", x: "s * w", d1: "a + b", d2: "x * x", d3: "b - a", d4: "2 * x" }, [],
        T("Dikdörtgen biçimli bir ekranın çevresi {P} cm, alanı {A} cm²'dir (şekil). Ekranın köşegen uzunluğu kaç cm'dir?",
          "A rectangular screen has perimeter {P} cm and area {A} cm² (figure). How long is its diagonal in cm?",
          "Ein rechteckiger Bildschirm hat den Umfang {P} cm und den Flächeninhalt {A} cm² (Abbildung). Wie lang ist die Diagonale in cm?"),
        T(["Kenarlar a ve b ise a + b = {=P/2}, a · b = {A}.", "d² = a² + b² = (a + b)² − 2ab = {=(a+b)*(a+b)} − {=2*A} = {=x*x}.", "d = {x} cm."],
          ["With sides a, b: a + b = {=P/2}, ab = {A}.", "d² = (a + b)² − 2ab = {=(a+b)*(a+b)} − {=2*A} = {=x*x}.", "d = {x} cm."],
          ["Mit Seiten a, b: a + b = {=P/2}, ab = {A}.", "d² = (a + b)² − 2ab = {=(a+b)*(a+b)} − {=2*A} = {=x*x}.", "d = {x} cm."])),
      K({ k: { min: 3, max: 6 }, m: { values: [2, 3, 4] }, c: { min: 3, max: 14 }, n: "c * (k - m) / (m - 1)", A: "k * c", x: "c * (k + 1)", d1: "A", d2: "c", d3: "c * (k + 1) + 2 * n", d4: "c * (m + 1)" }, ["k > m", "n == round(n)", "n >= 2", "n <= 40", "k * c <= 60", "k * c >= 24 + c"],
        T("Bir annenin bugünkü yaşı kızının yaşının {k} katıdır. {n} yıl sonra annenin yaşı kızının yaşının {m} katı olacaktır. İkisinin bugünkü yaşları toplamı kaçtır?",
          "A mother is now {k} times as old as her daughter. In {n} years she will be {m} times as old. What is the sum of their present ages?",
          "Eine Mutter ist heute {k}-mal so alt wie ihre Tochter. In {n} Jahren ist sie {m}-mal so alt. Wie groß ist die Summe ihrer heutigen Alter?"),
        T(["Kız c, anne {k}c yaşında olsun: {k}c + {n} = {m}(c + {n}).", "{=k-m}c = {=n*(m-1)}, c = {c}; anne {A} yaşında.", "Toplam {c} + {A} = {x}."],
          ["Daughter c, mother {k}c: {k}c + {n} = {m}(c + {n}).", "{=k-m}c = {=n*(m-1)}, c = {c}; mother {A}.", "Sum {c} + {A} = {x}."],
          ["Tochter c, Mutter {k}c: {k}c + {n} = {m}(c + {n}).", "{=k-m}c = {=n*(m-1)}, c = {c}; Mutter {A}.", "Summe {c} + {A} = {x}."])),
      K({ r: { min: 8, max: 20 }, s: { min: 8, max: 24 }, D: "2 * s - r - 2", E: "3 * r - s - 3", x: "r * s", d1: "r + s", d2: "(r + 2) * (s - 1)", d3: "r * s + D + E", d4: "r * (s - 1)" }, ["D >= 2", "E >= 2"],
        T("Bir tiyatro salonunda her sırada eşit sayıda koltuk vardır. Sıra sayısı 2 artırılıp her sıradan 1 koltuk çıkarılsaydı toplam koltuk sayısı {D} artardı. Sıra sayısı 1 azaltılıp her sıraya 3 koltuk eklenseydi toplam koltuk sayısı {E} artardı. Salonda kaç koltuk vardır?",
          "Every row of a theatre has the same number of seats. With 2 more rows and 1 seat fewer per row there would be {D} more seats. With 1 row fewer and 3 more seats per row there would be {E} more seats. How many seats are there?",
          "In einem Theater hat jede Reihe gleich viele Plätze. Mit 2 Reihen mehr und 1 Platz weniger je Reihe gäbe es {D} Plätze mehr. Mit 1 Reihe weniger und 3 Plätzen mehr je Reihe gäbe es {E} Plätze mehr. Wie viele Plätze gibt es?"),
        T(["r sıra, her sırada k koltuk: (r + 2)(k − 1) = rk + {D} → 2k − r = {=D+2}.", "(r − 1)(k + 3) = rk + {E} → 3r − k = {=E+3}.", "r = {r}, k = {s}; koltuk sayısı {x}."],
          ["r rows of k seats: (r + 2)(k − 1) = rk + {D} → 2k − r = {=D+2}.", "(r − 1)(k + 3) = rk + {E} → 3r − k = {=E+3}.", "r = {r}, k = {s}; {x} seats."],
          ["r Reihen zu k Plätzen: (r + 2)(k − 1) = rk + {D} → 2k − r = {=D+2}.", "(r − 1)(k + 3) = rk + {E} → 3r − k = {=E+3}.", "r = {r}, k = {s}; {x} Plätze."])),
    ],
  }, [
    (v, f) => { const s = f.svg(320, 108), bilet = (x, ad, fiyat) => s.add(f.rect(x, 18, 136, 72, "obj", 10), f.line(x + 26, 18, x + 26, 90, "guide"), yaz(f, x + 82, 40, ad, { cls: "b" }), yaz(f, x + 82, 68, fiyat + " TL", { size: 16, cls: "b" }));
      bilet(14, L(f, "TAM", "FULL", "VOLL"), v.a); bilet(170, L(f, "ÖĞRENCİ", "STUDENT", "SCHÜLER"), v.b); return s; },
    (v, f) => { const s = f.svg(320, 132), r = (y, ad, p) => s.add(yaz(f, 40, y, ad, { a: "start" }), yaz(f, 280, y, p, { a: "end", cls: "b" }), f.line(30, y + 15, 290, y + 15, "thin"));
      s.add(f.rect(20, 6, 280, 118, "obj", 10)); r(28, L(f, "doğru", "correct", "richtig"), "+" + v.a); r(62, L(f, "yanlış", "wrong", "falsch"), "−" + v.b); r(96, L(f, "boş", "blank", "leer"), "0"); return s; },
    (v, f) => { const k = Math.min(200 / v.b, 100 / v.a), W = v.b * k, H = v.a * k, x0 = 120 - W / 2, s = f.svg(320, H + 40);
      s.add(f.rect(x0, 12, W, H, "obj", 8), f.line(x0, 12 + H, x0 + W, 12, "guide"), yaz(f, x0 + W / 2, 12 + H / 2, "d = ?", { cls: "b" }), yaz(f, 275, 30, L(f, "çevre", "perimeter", "Umfang")), yaz(f, 275, 46, v.P + " cm", { cls: "b" }), yaz(f, 275, 70, L(f, "alan", "area", "Fläche")), yaz(f, 275, 86, v.A + " cm²", { cls: "b" }));
      return s; },
    (v, f) => { const s = f.svg(320, 122); s.add(f.rect(10, 8, 300, 106, "obj", 8), f.line(10, 42, 310, 42, "thin"), f.line(10, 78, 310, 78, "thin"), f.line(110, 8, 110, 114, "thin"), f.line(208, 8, 208, 114, "thin"));
      s.add(yaz(f, 159, 25, L(f, "bugün", "today", "heute"), { cls: "b" }), yaz(f, 259, 25, L(f, v.n + " yıl sonra", "in " + v.n + " years", "in " + v.n + " Jahren"), { cls: "b", size: 11 }), yaz(f, 60, 60, L(f, "kız", "daughter", "Tochter")), yaz(f, 60, 96, L(f, "anne", "mother", "Mutter")), yaz(f, 159, 60, "?"), yaz(f, 159, 96, L(f, "kızın " + v.k + " katı", v.k + " × daughter", v.k + " × Tochter"), { size: 11 }), yaz(f, 259, 60, "?"), yaz(f, 259, 96, L(f, "kızın " + v.m + " katı", v.m + " × daughter", v.m + " × Tochter"), { size: 11 }));
      return s; },
    (v, f) => { const s = f.svg(320, 150); s.add(f.path("M40,30 Q160,4 280,30", "ln thick"), yaz(f, 160, 40, L(f, "SAHNE", "STAGE", "BÜHNE"), { size: 11 }));
      const kart = (x, a, b, c) => s.add(f.rect(x, 56, 146, 86, "obj", 8), yaz(f, x + 73, 74, a, { size: 11 }), yaz(f, x + 73, 96, b, { size: 11 }), yaz(f, x + 73, 122, c, { cls: "b" }));
      kart(8, L(f, "sıra: 2 fazla", "rows: 2 more", "Reihen: 2 mehr"), L(f, "koltuk: 1 eksik", "seats: 1 fewer", "Plätze: 1 weniger"), "+" + v.D);
      kart(166, L(f, "sıra: 1 eksik", "rows: 1 fewer", "Reihen: 1 weniger"), L(f, "koltuk: 3 fazla", "seats: 3 more", "Plätze: 3 mehr"), "+" + v.E);
      return s; },
  ]);

  // ---------- 3) Açık uçlu: gerçek sayılar ----------
  const rub = (tr, en, de) => [tr, en, de];
  const sarmalP = [
    num(1, "", "n + 1", ["Şekildeki son üçgenin hipotenüsü √k cm ise k kaçtır?", "The hypotenuse of the last triangle shown is √k cm. What is k?", "Die Hypotenuse des letzten Dreiecks ist √k cm. Wie groß ist k?"], ["Her adımda karesi 1 artar: {n}. üçgenin hipotenüsü √{=n+1}.", "The square grows by 1 each step: triangle {n} gives √{=n+1}.", "Das Quadrat wächst je Schritt um 1: Dreieck {n} ergibt √{=n+1}."]),
    num(2, "", "m * m - 1", ["Sarmal sürdürülürse hipotenüsü ilk kez {m} cm olan üçgen kaçıncı üçgendir?", "Continuing the spiral, which triangle first has a hypotenuse of {m} cm?", "Welches Dreieck der fortgesetzten Spirale hat erstmals die Hypotenuse {m} cm?"], ["√(sıra + 1) = {m} → sıra + 1 = {=m*m} → sıra {=m*m-1}.", "√(number + 1) = {m} gives number {=m*m-1}.", "√(Nummer + 1) = {m} ergibt Nummer {=m*m-1}."]),
    num(2, "", "floor(sqrt(N + 1)) - 1", ["İlk {N} üçgenin kaç tanesinde hipotenüs uzunluğu doğal sayıdır?", "Among the first {N} triangles, how many have a whole-number hypotenuse?", "Wie viele der ersten {N} Dreiecke haben eine natürliche Hypotenusenlänge?"], ["Hipotenüs kareleri, 2 ile {=N+1} arasındaki tam sayılardır; tam kareler 4, 9, …, {=floor(sqrt(N+1))^2}. Sayısı {=floor(sqrt(N+1))-1}.", "Squares run from 2 to {=N+1}; perfect squares 4 … {=floor(sqrt(N+1))^2}: {=floor(sqrt(N+1))-1} of them.", "Quadrate von 2 bis {=N+1}; Quadratzahlen 4 … {=floor(sqrt(N+1))^2}: {=floor(sqrt(N+1))-1} Stück."]),
    metin(["Sarmaldaki hipotenüslerden hangileri irrasyoneldir? Gerekçenizle yazınız.", "Which hypotenuses of the spiral are irrational? Justify.", "Welche Hypotenusen der Spirale sind irrational? Begründe."], ["√k uzunluğu, k tam kare değilse irrasyoneldir; k tam kare ise doğal sayıdır. Sarmalda k = 2, 3, 5, 6, 7, 8, 10, … için irrasyonel, k = 4, 9, 16, … için rasyoneldir.", "√k is irrational when k is not a perfect square and a whole number when it is: irrational for k = 2, 3, 5, 6, 7, …, rational for 4, 9, 16, …", "√k ist irrational, wenn k keine Quadratzahl ist: irrational für k = 2, 3, 5, 6, 7, …, rational für 4, 9, 16, …"],
      [rub("Tam kare olmayan k için √k'nin irrasyonel olduğunu söyler.", "States √k is irrational for non-squares.", "Nennt √k irrational für Nichtquadrate."), rub("Tam kare örnekleriyle rasyonel durumları ayırır.", "Separates the rational cases using squares.", "Trennt die rationalen Fälle mit Quadratzahlen.")]),
  ];
  const a4P = [
    num(1, "", "s * s", ["Kâğıdın alanı k√2 cm² ise k kaçtır?", "If the area is k√2 cm², what is k?", "Ist die Fläche k√2 cm², wie groß ist k?"], ["{s} · {s}√2 = {=s*s}√2 cm².", "{s} · {s}√2 = {=s*s}√2 cm².", "{s} · {s}√2 = {=s*s}√2 cm²."]),
    num(2, "", "s / 2", ["Kâğıt uzun kenarının ortasından ikiye katlanıyor. Yeni şeklin kısa kenarı k√2 cm ise k kaçtır?", "The sheet is folded across the middle of its long side. The new short side is k√2 cm. What is k?", "Das Blatt wird quer zur langen Seite halbiert. Die neue kurze Seite ist k√2 cm. Wie groß ist k?"], ["Uzun kenarın yarısı {s}√2 / 2 = {=s/2}√2 cm; bu, yeni kısa kenardır.", "Half the long side {=s/2}√2 cm is the new short side.", "Die halbe lange Seite {=s/2}√2 cm ist die neue kurze Seite."]),
    num(2, "", "s * s / 2 ^ n", ["Kâğıt bu şekilde art arda {n} kez katlanırsa en üstteki yüzün alanı k√2 cm² olur. k kaçtır?", "After folding {n} times in this way the top face has area k√2 cm². What is k?", "Nach {n}-maligem Falten hat die obere Fläche k√2 cm². Wie groß ist k?"], ["Her katlama alanı yarıya indirir: {=s*s}√2 / {=2^n} = {=s*s/2^n}√2.", "Each fold halves the area: {=s*s}√2 / {=2^n} = {=s*s/2^n}√2.", "Jedes Falten halbiert: {=s*s}√2 / {=2^n} = {=s*s/2^n}√2."]),
    metin(["Katlanan kâğıdın uzun kenarının kısa kenarına oranı neden yine √2 olur? Açıklayınız.", "Why is the ratio of long to short side of the folded sheet again √2? Explain.", "Warum ist das Seitenverhältnis des gefalteten Blatts wieder √2? Erkläre."], ["İlk oran {s}√2 / {s} = √2'dir. Katlanınca kenarlar {s} cm ve {=s/2}√2 cm olur; oran {s} / ({=s/2}√2) = 2/√2 = √2 çıkar.", "Originally {s}√2 / {s} = √2. After folding the sides are {s} and {=s/2}√2 cm; {s} / ({=s/2}√2) = 2/√2 = √2.", "Zuerst {s}√2 / {s} = √2. Danach {s} und {=s/2}√2 cm; {s} / ({=s/2}√2) = √2."],
      [rub("Yeni kenarları doğru yazar.", "Writes the new sides correctly.", "Gibt die neuen Seiten richtig an."), rub("Oranı sadeleştirip √2 olduğunu gösterir.", "Simplifies the ratio to √2.", "Vereinfacht das Verhältnis zu √2.")]),
  ];
  const hucreP = [
    num(1, "", "if(c * d >= 10, c * d / 10, c * d)", ["Zincirin uzunluğu bilimsel gösterimle a · 10<sup>n</sup> m ise a kaçtır?", "In scientific notation the chain is a · 10<sup>n</sup> m long. What is a?", "In wissenschaftlicher Schreibweise ist die Kette a · 10<sup>n</sup> m lang. Wie groß ist a?"], ["{c} · 10<sup>{e}</sup> · {d} · 10<sup>−6</sup> = {=c*d} · 10<sup>{=e-6}</sup> = {=if(c*d>=10,c*d/10,c*d)} · 10<sup>{=e-6+if(c*d>=10,1,0)}</sup> m.", "{c} · 10<sup>{e}</sup> · {d} · 10<sup>−6</sup> = {=c*d} · 10<sup>{=e-6}</sup> = {=if(c*d>=10,c*d/10,c*d)} · 10<sup>{=e-6+if(c*d>=10,1,0)}</sup> m.", "{c} · 10<sup>{e}</sup> · {d} · 10<sup>−6</sup> = {=c*d} · 10<sup>{=e-6}</sup> = {=if(c*d>=10,c*d/10,c*d)} · 10<sup>{=e-6+if(c*d>=10,1,0)}</sup> m."], { decimals: 1 }),
    num(1, "", "e - 6 + if(c * d >= 10, 1, 0)", ["Aynı gösterimde n kaçtır?", "What is n in that notation?", "Wie groß ist n in dieser Schreibweise?"], ["a sayısı 1 ile 10 arasında olmalıdır: n = {=e-6+if(c*d>=10,1,0)}.", "a must lie between 1 and 10: n = {=e-6+if(c*d>=10,1,0)}.", "a muss zwischen 1 und 10 liegen: n = {=e-6+if(c*d>=10,1,0)}."]),
    num(2, "", "c * d * 10 ^ (e - 13) / 4", ["Dünya'nın ekvator çevresi 4 · 10<sup>7</sup> m'dir. Zincir ekvator çevresinin kaç katıdır?", "Earth's equator is 4 · 10<sup>7</sup> m long. How many times the equator is the chain?", "Der Äquator ist 4 · 10<sup>7</sup> m lang. Wie oft passt er in die Kette?"], ["{=c*d} · 10<sup>{=e-6}</sup> / (4 · 10<sup>7</sup>) = {=c*d*10^(e-13)/4:k}.", "{=c*d} · 10<sup>{=e-6}</sup> / (4 · 10<sup>7</sup>) = {=c*d*10^(e-13)/4:k}.", "{=c*d} · 10<sup>{=e-6}</sup> / (4 · 10<sup>7</sup>) = {=c*d*10^(e-13)/4:k}."], { kesir: true }),
    metin(["Bu tür sayılarda bilimsel gösterim kullanmanın iki yararını bu sorudan örnekle açıklayınız.", "Give two advantages of scientific notation for such numbers, using this problem.", "Nenne zwei Vorteile der wissenschaftlichen Schreibweise anhand dieser Aufgabe."], ["Çok büyük ve çok küçük sayılar kısa yazılır ({d} · 10<sup>−6</sup> m gibi) ve sıfır saymadan büyüklük karşılaştırılır. Çarpma ve bölmede katsayılar ayrı, 10'un üsleri ayrı işlenir.", "Very large and very small numbers are written briefly (like {d} · 10<sup>−6</sup> m) and compared without counting zeros. In products and quotients coefficients and powers of ten are handled separately.", "Sehr große und kleine Zahlen werden kurz geschrieben (wie {d} · 10<sup>−6</sup> m) und ohne Nullenzählen verglichen. Beim Rechnen werden Faktoren und Zehnerpotenzen getrennt behandelt."],
      [rub("Kısa yazım ve büyüklük karşılaştırma yararını yazar.", "Mentions brevity and easy comparison.", "Nennt Kürze und Vergleich."), rub("Üslerle işlem kolaylığını örnekle gösterir.", "Shows easier calculation with exponents.", "Zeigt das einfachere Rechnen mit Exponenten.")]),
  ];
  const yerP = [
    num(1, "", "floor(sqrt(p * p + q * q))", ["A noktasına karşılık gelen sayı hangi ardışık k ve k + 1 doğal sayıları arasındadır? k kaçtır?", "The number at A lies between consecutive whole numbers k and k + 1. What is k?", "Die Zahl bei A liegt zwischen k und k + 1. Wie groß ist k?"], ["|OA| = √({p}² + {q}²) = √{=p*p+q*q}; {=floor(sqrt(p*p+q*q))}² = {=floor(sqrt(p*p+q*q))^2} < {=p*p+q*q} < {=(floor(sqrt(p*p+q*q))+1)^2}.", "|OA| = √{=p*p+q*q}; {=floor(sqrt(p*p+q*q))^2} < {=p*p+q*q} < {=(floor(sqrt(p*p+q*q))+1)^2}.", "|OA| = √{=p*p+q*q}; {=floor(sqrt(p*p+q*q))^2} < {=p*p+q*q} < {=(floor(sqrt(p*p+q*q))+1)^2}."]),
    num(2, "", "2 * floor(sqrt(p * p + q * q))", ["Karekökü, A noktasındaki sayıyla aynı iki ardışık doğal sayı arasında kalan kaç doğal sayı vardır?", "How many whole numbers have a square root strictly between those same two whole numbers?", "Wie viele natürliche Zahlen haben eine Wurzel zwischen denselben zwei Zahlen?"], ["k² ile (k+1)² arasında (uçlar hariç) 2k = {=2*floor(sqrt(p*p+q*q))} doğal sayı vardır.", "Between k² and (k+1)² there are 2k = {=2*floor(sqrt(p*p+q*q))} numbers.", "Zwischen k² und (k+1)² liegen 2k = {=2*floor(sqrt(p*p+q*q))} Zahlen."]),
    num(2, "", "floor(4 * sqrt(p * p + q * q)) + 1", ["Kenar uzunluğu |OA| olan karenin çevresine tel çekilecektir. Tel tam sayı santimetre olarak en az kaç cm olmalıdır (birim 1 cm)?", "A square with side |OA| is to be surrounded by wire. What is the least whole number of cm of wire needed (unit 1 cm)?", "Ein Quadrat mit Seite |OA| wird mit Draht umgeben. Wie viele ganze cm braucht man mindestens (Einheit 1 cm)?"], ["4√{=p*p+q*q} = √{=16*(p*p+q*q)}; {=floor(4*sqrt(p*p+q*q))}² < {=16*(p*p+q*q)} olduğundan en az {=floor(4*sqrt(p*p+q*q))+1} cm.", "4√{=p*p+q*q} = √{=16*(p*p+q*q)} > {=floor(4*sqrt(p*p+q*q))}, so at least {=floor(4*sqrt(p*p+q*q))+1} cm.", "4√{=p*p+q*q} = √{=16*(p*p+q*q)} > {=floor(4*sqrt(p*p+q*q))}, also mindestens {=floor(4*sqrt(p*p+q*q))+1} cm."]),
    metin(["Şekildeki yöntemle sayı doğrusunda A noktasının yeri neden tam olarak bulunur? Açıklayınız.", "Why does the construction in the figure locate point A exactly? Explain.", "Warum findet die Konstruktion der Abbildung den Punkt A exakt? Erkläre."], ["Dik kenarları {p} ve {q} birim olan dik üçgenin hipotenüsü Pisagor bağıntısından √{=p*p+q*q} birimdir. O merkezli, yarıçapı hipotenüs kadar yay sayı doğrusunu O'ya aynı uzaklıkta keser.", "A right triangle with legs {p} and {q} has hypotenuse √{=p*p+q*q} by Pythagoras. An arc centred at O with that radius meets the line at the same distance from O.", "Ein rechtwinkliges Dreieck mit Katheten {p} und {q} hat nach Pythagoras die Hypotenuse √{=p*p+q*q}. Ein Kreisbogen um O mit diesem Radius trifft die Gerade im gleichen Abstand."],
      [rub("Pisagor bağıntısıyla hipotenüsü bulur.", "Finds the hypotenuse with Pythagoras.", "Bestimmt die Hypotenuse mit Pythagoras."), rub("Yayın aynı uzaklığı sayı doğrusuna taşıdığını açıklar.", "Explains the arc transfers that length.", "Erklärt, dass der Bogen die Länge überträgt.")]),
  ];
  const devP = [
    num(1, "", "(10 * a + b) / gcd(10 * a + b, 99) + 99 / gcd(10 * a + b, 99)", ["x sayısı en sade kesir olarak m/n biçiminde yazılırsa m + n kaç olur?", "Written in lowest terms x = m/n. What is m + n?", "Als gekürzter Bruch ist x = m/n. Wie groß ist m + n?"], ["100x − x = {=10*a+b} → x = {=10*a+b}/99 = {=(10*a+b)/gcd(10*a+b,99)}/{=99/gcd(10*a+b,99)}; toplam {=(10*a+b)/gcd(10*a+b,99)+99/gcd(10*a+b,99)}.", "100x − x = {=10*a+b}, x = {=10*a+b}/99 = {=(10*a+b)/gcd(10*a+b,99)}/{=99/gcd(10*a+b,99)}.", "100x − x = {=10*a+b}, x = {=10*a+b}/99 = {=(10*a+b)/gcd(10*a+b,99)}/{=99/gcd(10*a+b,99)}."]),
    num(2, "", "a + b", ["x + y = t/9 olduğuna göre t kaçtır?", "If x + y = t/9, what is t?", "Gilt x + y = t/9, wie groß ist t?"], ["x + y = ({=10*a+b} + {=10*b+a}) / 99 = {=11*(a+b)}/99 = {=a+b}/9.", "x + y = {=11*(a+b)}/99 = {=a+b}/9.", "x + y = {=11*(a+b)}/99 = {=a+b}/9."]),
    num(2, "", "9 * abs(a - b) - 1", ["x ile y arasında (ikisi de hariç) paydası 99 olan kaç kesir vardır?", "How many fractions with denominator 99 lie strictly between x and y?", "Wie viele Brüche mit Nenner 99 liegen echt zwischen x und y?"], ["Paylar {=10*a+b} ve {=10*b+a}; aradaki tam sayı sayısı {=9*abs(a-b)} − 1 = {=9*abs(a-b)-1}.", "Numerators {=10*a+b} and {=10*b+a}; {=9*abs(a-b)-1} integers lie between.", "Zähler {=10*a+b} und {=10*b+a}; dazwischen {=9*abs(a-b)-1} Zahlen."]),
    metin(["Devirli ondalık açılımı olan her sayı neden rasyoneldir? x üzerinden açıklayınız.", "Why is every repeating decimal rational? Explain using x.", "Warum ist jede periodische Dezimalzahl rational? Erkläre an x."], ["Sayı 100 ile çarpılınca devreden kısım aynı kalır; 100x − x farkında devreden basamaklar birbirini götürür ve 99x = {=10*a+b} olur. Böylece x iki tam sayının oranıdır.", "Multiplying by 100 keeps the repeating tail; in 100x − x it cancels, so 99x = {=10*a+b}: x is a ratio of integers.", "Mal 100 bleibt die Periode gleich; in 100x − x hebt sie sich auf: 99x = {=10*a+b}, also ist x ein Quotient ganzer Zahlen."],
      [rub("Devreden kısmın çıkarmayla yok edildiğini söyler.", "Says subtraction cancels the repeating part.", "Sagt, dass die Differenz die Periode aufhebt."), rub("İki tam sayının oranına ulaşır.", "Reaches a ratio of integers.", "Kommt auf einen Quotienten ganzer Zahlen.")]),
  ];
  const KUT = [
    { vars: { n: { min: 4, max: 9 }, m: { min: 4, max: 9 }, N: { min: 30, max: 120 } }, parts: sarmalP,
      text: gir("Kenarları 1 cm olan dik ikizkenar üçgenden başlanıyor; her yeni üçgen, bir öncekinin hipotenüsünü dik kenar ve 1 cm'lik ikinci dik kenar alarak çiziliyor (şekilde ilk {n} üçgen).", "Start with an isosceles right triangle with legs 1 cm; each new triangle uses the previous hypotenuse as one leg and 1 cm as the other (figure shows the first {n}).", "Man beginnt mit einem gleichschenklig rechtwinkligen Dreieck mit Katheten 1 cm; jedes neue nutzt die vorige Hypotenuse und 1 cm als Katheten (Abbildung: die ersten {n})."),
      figure: (v, f) => { let P = [[0, 0], [1, 0]]; const tr = []; let a = 0;
        for (let i = 1; i <= v.n; i++) { const r = Math.sqrt(i), p = [r * Math.cos(a), r * Math.sin(a)], q = [p[0] - Math.sin(a), p[1] + Math.cos(a)]; tr.push([p, q]); a = Math.atan2(q[1], q[0]); }
        const xs = [0, ...tr.flatMap((t) => [t[0][0], t[1][0]])], ys = [0, ...tr.flatMap((t) => [t[0][1], t[1][1]])], x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
        const k = Math.min(230 / (x1 - x0), 170 / (y1 - y0)), X = (x) => 160 - (k * (x0 + x1)) / 2 + k * x, Y = (y) => 16 + k * (y1 - y), s = f.svg(320, k * (y1 - y0) + 36);
        tr.forEach(([p, q], i) => s.add(f.poly([[X(0), Y(0)], [X(p[0]), Y(p[1])], [X(q[0]), Y(q[1])]], i % 2 ? "obj" : "liq")));
        const [p, q] = tr[0]; s.add(yaz(f, (X(0) + X(p[0])) / 2, Y(0) + 13, "1 cm", { size: 11 }), yaz(f, X(p[0]) + 20, (Y(p[1]) + Y(q[1])) / 2, "1 cm", { size: 11 }), f.circle(X(0), Y(0), 3, "dot")); return s; } },
    { vars: { s: { values: [8, 12, 16, 20, 24, 28, 32, 36, 40] }, n: { min: 2, max: 4 } }, parts: a4P,
      text: gir("Uzun kenarı kısa kenarının √2 katı olan bir kâğıdın kısa kenarı {s} cm'dir (şekil).", "A sheet whose long side is √2 times its short side has a short side of {s} cm (figure).", "Ein Blatt, dessen lange Seite √2-mal so lang wie die kurze ist, hat die kurze Seite {s} cm (Abbildung)."),
      figure: (v, f) => { const H = 100, W = H * Math.SQRT2, x0 = 160 - W / 2, s = f.svg(320, 148);
        s.add(f.rect(x0, 16, W, H, "obj"), f.line(160, 16, 160, 116, "dash"), yaz(f, 160, 134, v.s + "√2 cm", { cls: "b" }), yaz(f, x0 - 26, 66, v.s + " cm", { cls: "b" }), yaz(f, 160, 40, L(f, "katlama çizgisi", "fold line", "Faltlinie"), { size: 11 })); return s; } },
    { vars: { c: { min: 2, max: 9 }, d: { min: 5, max: 8 }, e: { values: [12, 13] } }, parts: hucreP,
      text: gir("Bir hücre kümesinde {c} · 10<sup>{e}</sup> tane eş yuvarlak hücre vardır; her hücrenin çapı {d} · 10<sup>−6</sup> m'dir. Hücreler uç uca tek sıra dizilerek bir zincir oluşturuluyor (şekil).", "A sample holds {c} · 10<sup>{e}</sup> identical round cells, each {d} · 10<sup>−6</sup> m across. The cells are lined up end to end in one chain (figure).", "Eine Probe enthält {c} · 10<sup>{e}</sup> gleiche runde Zellen mit je {d} · 10<sup>−6</sup> m Durchmesser. Sie werden zu einer Kette aneinandergereiht (Abbildung)."),
      figure: (v, f) => { const s = f.svg(320, 108); [0, 1, 2, 3, 4].forEach((i) => s.add(f.circle(48 + i * 32, 52, 16, "liq")));
        s.add(yaz(f, 222, 56, "⋯", { size: 18 }), f.circle(256, 52, 16, "liq"), f.dimH(32, 64, 88, v.d + " · 10⁻⁶ m", true), yaz(f, 160, 18, v.c + " · 10" + sup(v.e) + L(f, " hücre", " cells", " Zellen"), { cls: "b" })); return s; } },
    { vars: { p: { min: 2, max: 8 }, q: { min: 1, max: 7 } }, where: ["q < p", "floor(sqrt(p * p + q * q)) ^ 2 != p * p + q * q"], parts: yerP,
      text: gir("Sayı doğrusunda O (0) noktasından {p} birim sağa gidilip doğruya dik olarak {q} birim çıkılıyor ve B noktası bulunuyor. O merkezli, |OB| yarıçaplı yay sayı doğrusunu A noktasında kesiyor (şekil).", "From O (0) on the number line go {p} units right and then {q} units up, perpendicular to the line, to reach B. The arc centred at O with radius |OB| meets the line at A (figure).", "Vom Punkt O (0) geht man {p} Einheiten nach rechts und {q} Einheiten senkrecht nach oben zu B. Der Kreisbogen um O mit Radius |OB| trifft die Zahlengerade in A (Abbildung)."),
      figure: (v, f) => { const r = Math.hypot(v.p, v.q), k = Math.min(250 / (r + 1), 130 / v.q), X = (x) => 28 + k * x, yb = 24 + k * v.q, s = f.svg(320, yb + 44), ang = Math.atan2(v.q, v.p);
        s.add(f.line(10, yb, 312, yb, "ln"), f.line(X(0), yb, X(v.p), yb - k * v.q, "ln"), f.line(X(v.p), yb, X(v.p), yb - k * v.q, "ln"), f.path(`M${X(v.p)},${yb - k * v.q} A${r * k},${r * k} 0 0 1 ${X(r)},${yb}`, "ln"), f.circle(X(0), yb, 3, "dot"), f.circle(X(v.p), yb - k * v.q, 3, "dot"), f.circle(X(r), yb, 4, "dot"));
        s.add(yaz(f, X(0), yb + 15, "O"), yaz(f, X(v.p), yb - k * v.q - 11, "B"), yaz(f, X(r), yb + 15, "A", { cls: "b" }), yaz(f, X(v.p / 2), yb + 30, v.p + L(f, " birim", " units", " Einh.")), yaz(f, X(v.p) - 9, yb - (k * v.q) / 2, String(v.q), { a: "end" })); return s; } },
    { vars: { a: { min: 1, max: 8 }, b: { min: 1, max: 8 } }, where: ["a != b"], parts: devP,
      text: gir("x = 0,{a}{b}{a}{b}… ve y = 0,{b}{a}{b}{a}… devirli ondalık sayıları sayı doğrusunda gösterilmiştir (şekil).", "The repeating decimals x = 0.{a}{b}{a}{b}… and y = 0.{b}{a}{b}{a}… are shown on the number line (figure).", "Die periodischen Dezimalzahlen x = 0,{a}{b}{a}{b}… und y = 0,{b}{a}{b}{a}… sind auf der Zahlengeraden dargestellt (Abbildung)."),
      figure: (v, f) => { const X = (t) => 24 + 272 * t, x = (10 * v.a + v.b) / 99, y = (10 * v.b + v.a) / 99, s = f.svg(320, 108);
        s.add(f.line(14, 54, 306, 54, "ln")); for (let i = 0; i <= 10; i++) s.add(f.line(X(i / 10), 50, X(i / 10), 58, "thin"));
        s.add(f.circle(X(x), 54, 4, "dot"), f.circle(X(y), 54, 4, "dot"), yaz(f, X(x), 24, "x", { cls: "b", size: 14 }), f.line(X(x), 32, X(x), 48, "guide"), yaz(f, X(y), 90, "y", { cls: "b", size: 14 }), f.line(X(y), 60, X(y), 80, "guide"), yaz(f, X(0), 72, "0"), yaz(f, X(1), 72, "1")); return s; } },
  ];
  QB.add({ id: "yazili-mat-9-sayi-kesif", subject: "matematik", type: "yazili", grade: 9, level: 2, topic: "mat-sayilar", skills: ["model", "hesap", "gerekce"], parts: KUT[0].parts, scenarios: KUT });
})();
