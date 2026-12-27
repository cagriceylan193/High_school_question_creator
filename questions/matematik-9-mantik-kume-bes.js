// MATEMATİK · 9. sınıf (#306): mantık (kolay, zor), kümeler (orta, açık uçlu anket).
// Her kalıpta 5 kurgu, her kurgunun kendi şekli vardır. Metinler bu proje için özgün yazılmıştır;
// tools/solvers-matematik-9-mantik-kume-bes.js sayarak ve tarayarak yeniden hesaplar.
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
  const K = (vars, where, unit, text, steps) => ({ vars, where: [...ANS.map((v) => `${v} > 0`), ...distinct(ANS), ...where], answer: "x", unit, distractors: ["d1", "d2", "d3", "d4"], text, steps });
  const L = (f, tr, en, de) => f.t({ tr, en, de });
  const yaz = (f, x, y, s, o) => f.text(x, y, s, { size: 12, halo: true, ...(o || {}) });
  const br = (f, x, u) => f.n(x) + " " + u;
  const add = (t, figs) => { t.figure = figs[0]; (t.scenarios || []).forEach((sc, i) => { if (i) sc.figure = figs[i]; }); return QB.add({ subject: "matematik", grade: 9, ...t }); };
  const kurgulu = (o, k, figs) => add({ ...o, ...k[0], scenarios: [{}, ...k.slice(1)] }, figs);
  // sayı doğrusu: [lo, hi] aralığı 20..300 px; noktalar [değer, yazı, üstte mi]
  const dogru = (f, s, y, lo, hi, noktalar) => {
    const X = (t) => 24 + ((t - lo) / (hi - lo)) * 272;
    s.add(f.arrow(10, y, 312, y, "ln", 7));
    (noktalar || []).forEach(([t, et, alt]) => s.add(f.circle(X(t), y, 4, "dot"), yaz(f, X(t), alt ? y + 18 : y - 16, et)));
    return X;
  };
  // grafik ekseni: veri -> piksel
  const eksen = (o) => ({ X: (t) => o.x + (t / o.xmax) * o.w, Y: (v) => o.y + o.h - ((v - (o.ymin || 0)) / (o.ymax - (o.ymin || 0))) * o.h });
  const num = (points, unit, answer, text, solution) => ({ kind: "number", points, unit, answer, text: T(...text), solution: T(...solution), model: undefined, rubric: undefined });
  const metin = (text, model, rubric) => ({ kind: "text", points: undefined, unit: undefined, answer: undefined, text: T(...text), solution: undefined, model: T(...model), rubric: rubric.map((r) => ({ points: 1, text: T(...r) })) });
  const SON = ["Aşağıdaki soruları cevaplayınız.", "Answer the questions below.", "Beantworte die folgenden Fragen."];
  const gir = (tr, en, de) => T(tr + " " + SON[0], en + " " + SON[1], de + " " + SON[2]);
  const FL = { s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] } };
  const Y3 = (a, ta, b, tb, c, tc) => [{ text: a, truth: ta }, { text: b, truth: tb }, { text: c, truth: tc }];
  const UC = ["Aşağıdaki yargıları inceleyiniz.", "Examine the statements below.", "Prüfe die folgenden Aussagen."];
  const yg = (tr, en, de) => T(tr + " " + UC[0], en + " " + UC[1], de + " " + UC[2]);
  const tablo = (f, rows, w, W) => { const s = f.svg(320, 16 + rows.length * 28); s.add(f.table((320 - w.reduce((a, b) => a + b, 0)) / 2, 8, w, 28, rows)); return s; };



  // venn: üç daire; degerler [A, B, C, AB, AC, BC, ABC, dis] (null = yazılmaz)
  const venn = (f, ad, d) => {
    const s = f.svg(320, 236);
    s.add(f.rect(14, 6, 292, 224, "ln"), f.circle(128, 90, 62, "ln"), f.circle(192, 90, 62, "ln"), f.circle(160, 144, 62, "ln"));
    [[96, 72], [224, 72], [160, 180], [160, 66], [121, 128], [199, 128], [160, 108], [40, 208]].forEach(([x, y], i) => { if (d[i] !== null && d[i] !== undefined) s.add(yaz(f, x, y, String(d[i]))); });
    s.add(yaz(f, 62, 28, ad[0], { cls: "b" }), yaz(f, 258, 28, ad[1], { cls: "b" }), yaz(f, 246, 200, ad[2], { cls: "b" }));
    return s;
  };
  const top7 = (l) => l.join(" + ");

  // ---------- 1) Mantık, kolay ----------
  const P7 = [1, 2, 3, 4, 5, 6, 7], P6 = [1, 2, 3, 4, 5, 6, 7, 8];
  const bit = (ad, n) => Object.fromEntries(n.map((i) => [ad + i, { values: [0, 1] }]));
  const topla = (n, fn) => n.map(fn).join(" + ");
  const MK = [
    // k1: sayı kartları, değil
    K({ s: { min: 3, max: 25 }, n: { min: 7, max: 9 }, d: { values: [3, 4, 5] }, m: "floor((s + n - 1) / d) - floor((s - 1) / d)", x: "n - m", d1: "m", d2: "n", d3: "n - floor((s + n - 1) / d)", d4: "floor((s + n - 1) / d)" }, [], "",
      T("Şekildeki kartlarda {s} sayısından {=s+n-1} sayısına kadar olan doğal sayılar yazılıdır. p: \"Karttaki sayı {d} ile tam bölünür.\" Kaç kart için p′ (p nin değili) doğrudur?",
        "The cards show the whole numbers from {s} to {=s+n-1}. p: \"The number on the card is divisible by {d}.\" For how many cards is p′ (not p) true?",
        "Auf den Karten stehen die natürlichen Zahlen von {s} bis {=s+n-1}. p: „Die Zahl ist durch {d} teilbar.“ Für wie viele Karten ist p′ (nicht p) wahr?"),
      T(["Kart sayısı {n}.", "p doğru olan, yani {d} ile bölünen sayı adedi {m}.", "p′ doğru olan kart sayısı {n} − {m} = {x}."],
        ["There are {n} cards.", "p is true (divisible by {d}) on {m} cards.", "p′ is true on {n} − {m} = {x} cards."],
        ["Es sind {n} Karten.", "p ist wahr (durch {d} teilbar) auf {m} Karten.", "p′ ist wahr auf {n} − {m} = {x} Karten."])),
    // k2: öğrenci tablosu, veya ile değil
    K({ ...bit("p", P7), ...bit("q", P7), x: "7 - (" + topla(P7, (i) => `(1 - p${i}) * q${i}`) + ")", d1: topla(P7, (i) => `p${i} * (1 - q${i})`), d2: "7 - (" + topla(P7, (i) => `(1 - p${i}) * (1 - q${i})`) + ")", d3: topla(P7, (i) => `p${i}`), d4: "7 - (" + topla(P7, (i) => `q${i}`) + ")" }, [], "",
      T("Tabloda yedi öğrenci için p: \"Gözlüklüdür.\" ve q: \"Kütüphane üyesidir.\" önermelerinin doğruluk değerleri verilmiştir (1 doğru, 0 yanlış). Kaç öğrenci için p ∨ q′ önermesi doğrudur?",
        "The table gives the truth values of p: \"wears glasses\" and q: \"is a library member\" for seven students (1 true, 0 false). For how many students is p ∨ q′ true?",
        "Die Tabelle gibt für sieben Lernende die Wahrheitswerte von p: „trägt eine Brille“ und q: „ist Büchereimitglied“ an (1 wahr, 0 falsch). Für wie viele ist p ∨ q′ wahr?"),
      T(["p ∨ q′ yalnız p ≡ 0 ve q ≡ 1 iken yanlıştır.", "Bu durumdaki öğrenci sayısı {=7-x}.", "Doğru olanlar 7 − {=7-x} = {x}."],
        ["p ∨ q′ is false only when p ≡ 0 and q ≡ 1.", "{=7-x} students are in that case.", "So it is true for 7 − {=7-x} = {x}."],
        ["p ∨ q′ ist nur falsch, wenn p ≡ 0 und q ≡ 1.", "Das trifft auf {=7-x} zu.", "Wahr also für 7 − {=7-x} = {x}."])),
    // k3: anahtarları önerme olan devre
    K({ t: { values: [1, 2] }, a: { min: 3, max: 9 }, g: { min: 3, max: 9 }, h: { min: 2, max: 8 }, b: "a + g", N: "b + h", x: "if(t == 1, g, a + h)", d1: "if(t == 1, b, a)", d2: "if(t == 1, N - a, h)", d3: "if(t == 1, g + 1, a + h + 1)", d4: "if(t == 1, N - g, g)" }, [], "",
      T("Şekildeki devrede her anahtar, üzerinde yazan önerme doğruysa kapalı, yanlışsa açıktır. x sayısı 1 ile {N} arasındaki (uçlar dâhil) doğal sayılardan biridir. Kaç farklı x için lamba yanar?",
        "In the circuit each switch is closed if the statement on it is true and open otherwise. x is a whole number from 1 to {N}. For how many values of x does the lamp light?",
        "Im Stromkreis ist jeder Schalter geschlossen, wenn die Aussage darauf wahr ist. x ist eine natürliche Zahl von 1 bis {N}. Für wie viele x leuchtet die Lampe?"),
      T(["{if:t==1|Seri bağlantıda iki önerme de doğru olmalıdır (ve).|Paralel bağlantıda önermelerden biri doğru olmalıdır (veya).}", "{if:t==1|{a} &lt; x ≤ {b}|x ≤ {a} ya da x &gt; {b}}.", "Sayı: {x}."],
        ["{if:t==1|Series: both statements must be true (and).|Parallel: one statement must be true (or).}", "{if:t==1|{a} &lt; x ≤ {b}|x ≤ {a} or x &gt; {b}}.", "Number: {x}."],
        ["{if:t==1|Reihe: beide Aussagen müssen wahr sein (und).|Parallel: eine Aussage muss wahr sein (oder).}", "{if:t==1|{a} &lt; x ≤ {b}|x ≤ {a} oder x &gt; {b}}.", "Anzahl: {x}."])),
    // k4: koşullu önerme, kargo kuralı
    K({ t: { min: 4, max: 7 }, ...Object.fromEntries(P6.map((i) => ["a" + i, { min: 1, max: 9 }])), ...bit("f", P6), x: topla(P6, (i) => `if(a${i} >= t, 1 - f${i}, 0)`), d1: topla(P6, (i) => `if(a${i} >= t, 1, 0)`), d2: topla(P6, (i) => `1 - f${i}`), d3: "8 - x", d4: topla(P6, (i) => `if(a${i} >= t, f${i}, 0)`) }, [], "",
      T("Bir mağazanın kuralı şöyledir: \"Sipariş tutarı {=50*t} TL'den fazla ise kargo ücretsizdir.\" Tabloda sekiz siparişin tutarı ve kargonun ücretsiz olup olmadığı verilmiştir. Kaç sipariş bu koşullu önermeyi yanlış yapar?",
        "A shop's rule: \"If the order is more than {=50*t} TL, then shipping is free.\" The table lists eight orders. How many orders make this conditional statement false?",
        "Regel eines Geschäfts: „Liegt der Betrag über {=50*t} TL, so ist der Versand kostenlos.“ Die Tabelle zeigt acht Bestellungen. Wie viele machen diese Wenn-dann-Aussage falsch?"),
      T(["p ⇒ q yalnız p doğru, q yanlış iken yanlıştır.", "Tutarı {=50*t} TL'den fazla olan sipariş sayısı {d1}.", "Bunlardan kargosu ücretli olanlar {x} tanedir."],
        ["p ⇒ q is false only when p is true and q false.", "{d1} orders exceed {=50*t} TL.", "Of these, {x} pay shipping."],
        ["p ⇒ q ist nur falsch, wenn p wahr und q falsch ist.", "{d1} Bestellungen liegen über {=50*t} TL.", "Davon zahlen {x} den Versand."])),
    // k5: De Morgan, şekiller
    K({ s: { values: [0, 1] }, a: { min: 1, max: 5 }, b: { min: 1, max: 5 }, c: { min: 1, max: 5 }, d: { min: 1, max: 5 }, x: "if(s == 1, b + c + d, d)", d1: "if(s == 1, d, b + c + d)", d2: "if(s == 1, a, a + b + c)", d3: "b + d", d4: "c + d" }, [], "",
      T("Şekildeki kare ve dairelerin bazıları boyalıdır. p: \"Şekil karedir.\", q: \"Şekil boyalıdır.\" Şekillerden kaç tanesi için (p {if:s==1|∧|∨} q)′ önermesi doğrudur?",
        "Some squares and circles in the figure are shaded. p: \"The shape is a square.\", q: \"The shape is shaded.\" For how many shapes is (p {if:s==1|∧|∨} q)′ true?",
        "Einige Quadrate und Kreise sind gefärbt. p: „Die Figur ist ein Quadrat.“, q: „Die Figur ist gefärbt.“ Für wie viele Figuren ist (p {if:s==1|∧|∨} q)′ wahr?"),
      T(["De Morgan: (p {if:s==1|∧|∨} q)′ ≡ p′ {if:s==1|∨|∧} q′.", "{if:s==1|Kare olmayan ya da boyalı olmayan|Hem kare olmayan hem boyalı olmayan} şekiller sayılır.", "Sayı: {x}."],
        ["De Morgan: (p {if:s==1|∧|∨} q)′ ≡ p′ {if:s==1|∨|∧} q′.", "Count the shapes that are {if:s==1|not a square or not shaded|neither a square nor shaded}.", "Number: {x}."],
        ["De Morgan: (p {if:s==1|∧|∨} q)′ ≡ p′ {if:s==1|∨|∧} q′.", "Gezählt werden Figuren, die {if:s==1|kein Quadrat oder nicht gefärbt|weder Quadrat noch gefärbt} sind.", "Anzahl: {x}."])),
  ];
  const anahtar = (f, s, x, y, et) => s.add(f.circle(x - 16, y, 3, "dot"), f.circle(x + 16, y, 3, "dot"), f.line(x - 16, y, x + 13, y - 12, "ln thick"), yaz(f, x, y - 24, et));
  kurgulu({ id: "mat-9-mantik-kolay-bes", topic: "mat-mantik", level: 1 }, MK, [
    (v, f) => { const s = f.svg(320, 70), w = 30, x0 = 160 - (v.n * (w + 4)) / 2; for (let i = 0; i < v.n; i++) { const x = x0 + i * (w + 4); s.add(f.rect(x, 14, w, 42, "obj", 4), f.text(x + w / 2, 35, String(v.s + i), { cls: "b" })); } return s; },
    (v, f) => tablo(f, [["", "Ada", "Bora", "Can", "Duru", "Ece", "Efe", "Gül"], ["p", ...P7.map((i) => v["p" + i])], ["q", ...P7.map((i) => v["q" + i])]], [32, 40, 40, 40, 40, 40, 40, 40]),
    (v, f) => { const s = f.svg(320, 190), seri = v.t === 1;
      s.add(f.line(30, 150, 134, 150, "ln"), f.line(186, 150, 290, 150, "ln"), f.circle(160, 150, 15, "ln thick"), f.line(150, 140, 170, 160, "ln"), f.line(150, 160, 170, 140, "ln"), yaz(f, 160, 180, L(f, "lamba", "lamp", "Lampe")), f.line(30, 150, 30, 66, "ln"), f.line(290, 150, 290, 66, "ln"));
      s.add(f.line(120, 144, 120, 156, "ln thick"));
      if (seri) { s.add(f.line(30, 66, 84, 66, "ln"), f.line(116, 66, 204, 66, "ln"), f.line(236, 66, 290, 66, "ln")); anahtar(f, s, 100, 66, "x > " + v.a); anahtar(f, s, 220, 66, "x ≤ " + v.b); }
      else { s.add(f.line(30, 66, 80, 66, "ln"), f.line(240, 66, 290, 66, "ln"), f.line(80, 34, 80, 104, "ln"), f.line(240, 34, 240, 104, "ln"), f.line(80, 34, 144, 34, "ln"), f.line(176, 34, 240, 34, "ln"), f.line(80, 104, 144, 104, "ln"), f.line(176, 104, 240, 104, "ln")); anahtar(f, s, 160, 34, "x ≤ " + v.a); anahtar(f, s, 160, 104, "x > " + v.b); }
      return s; },
    (v, f) => tablo(f, [[L(f, "sipariş", "order", "Bestellung"), L(f, "tutar", "amount", "Betrag"), L(f, "kargo ücretsiz", "free shipping", "Versand frei")], ...P6.map((i) => [i, 50 * v["a" + i] + 20 + " TL", v["f" + i] ? L(f, "evet", "yes", "ja") : L(f, "hayır", "no", "nein")])], [80, 90, 130]),
    (v, f) => { const l = []; [[v.a, true, true], [v.b, true, false], [v.c, false, true], [v.d, false, false]].forEach(([n, kare, boya]) => { for (let i = 0; i < n; i++) l.push([kare, boya]); });
      const n = l.length, sira = l.map((_, i) => l[(i * (n % 7 === 0 ? 5 : 7)) % n]), per = 7, rows = Math.ceil(n / per), s = f.svg(320, rows * 38 + 34);
      sira.forEach(([kare, boya], i) => { const x = 40 + (i % per) * 40, y = 22 + Math.floor(i / per) * 38, c = boya ? "liq" : "ln"; s.add(kare ? f.rect(x - 12, y - 12, 24, 24, c) : f.circle(x, y, 13, c)); if (boya) s.add(kare ? f.rect(x - 12, y - 12, 24, 24, "ln") : f.circle(x, y, 13, "ln")); });
      const y = rows * 38 + 18; s.add(f.rect(104, y - 7, 14, 14, "liq"), f.rect(104, y - 7, 14, 14, "ln"), yaz(f, 124, y, L(f, "boyalı", "shaded", "gefärbt"), { a: "start" }), f.rect(194, y - 7, 14, 14, "ln"), yaz(f, 214, y, L(f, "boyasız", "unshaded", "leer"), { a: "start" })); return s; },
  ]);

  // ---------- 2) Mantık, zor ----------
  const kapi1 = (g, l) => `if(${g} == 1, ${l}, if(${g} == 2, ${l} + 1, 1))`;
  const MZ = [
    // k1: şövalye ve yalancı
    K({ n: { min: 7, max: 18 }, d: { min: 1, max: 7 }, x: "(n + d) / 2", d1: "floor(n / 2)", d2: "n - x", d3: "n - d", d4: "d" }, ["(n + d) % 2 == 0", "d < n"], "",
      T("Bir adada şövalyeler hep doğru, yalancılar hep yanlış söyler; herkes bu iki gruptan birindendir. 1 sayısından {n} sayısına kadar numaralı {n} ada sakini yan yanadır. i numaralı kişi \"Aramızda en az i + {d} yalancı var.\" diyor. Bu grupta kaç yalancı vardır?",
        "On an island knights always tell the truth and liars never do. {n} islanders are numbered 1 to {n}. Person i says: \"There are at least i + {d} liars among us.\" How many liars are there?",
        "Auf einer Insel sagen Ritter stets die Wahrheit, Lügner nie. {n} Bewohner sind von 1 bis {n} nummeriert. Person i sagt: „Unter uns sind mindestens i + {d} Lügner.“ Wie viele Lügner sind es?"),
      T(["Yalancı sayısı L olsun; i numaralı kişi i + {d} ≤ L ise doğru söyler.", "Doğru söyleyenler 1 ile L − {d} arasındadır; sayıları L − {d} olur.", "L + (L − {d}) = {n}, buradan L = {x}."],
        ["Let L be the number of liars; person i is truthful if i + {d} ≤ L.", "So exactly L − {d} people are truthful.", "L + (L − {d}) = {n}, so L = {x}."],
        ["Sei L die Zahl der Lügner; Person i spricht wahr, wenn i + {d} ≤ L.", "Also sprechen genau L − {d} Personen wahr.", "L + (L − {d}) = {n}, also L = {x}."])),
    // k2: doğruluk değerinden sayı bulma
    K({ N: { min: 30, max: 70 }, a: { min: 6, max: 20 }, d: { values: [3, 5, 7] }, x: "floor((floor(N / d) + 1) / 2) - floor((floor(a / d) + 1) / 2)", d1: "floor(N / d) - floor(a / d)", d2: "floor(N / (2 * d)) - floor(a / (2 * d))", d3: "floor((floor(N / d) + 1) / 2)", d4: "floor((N + 1) / 2) - floor((a + 1) / 2)" }, ["x >= 2"], "",
      T("x sayısı 1 ile {N} arasındaki (uçlar dâhil) bir doğal sayıdır. p, q, r açık önermeleri kartlarda verilmiştir. p ⇒ q önermesi yanlış ve r önermesi doğru olacak biçimde kaç x değeri vardır?",
        "x is a whole number from 1 to {N}. The open statements p, q, r are on the cards. For how many x is p ⇒ q false and r true?",
        "x ist eine natürliche Zahl von 1 bis {N}. Die Aussageformen p, q, r stehen auf den Karten. Für wie viele x ist p ⇒ q falsch und r wahr?"),
      T(["p ⇒ q yanlışsa p doğru, q yanlıştır: x &gt; {a} ve x tektir.", "r de doğru olduğundan x, {d} sayısının tek katıdır.", "{a} sayısından büyük, {N} sayısını aşmayan bu katların sayısı {x}."],
        ["p ⇒ q false means p true, q false: x &gt; {a} and x odd.", "With r, x is an odd multiple of {d}.", "There are {x} such numbers above {a} up to {N}."],
        ["p ⇒ q falsch heißt p wahr, q falsch: x &gt; {a}, x ungerade.", "Mit r ist x ein ungerades Vielfaches von {d}.", "Davon gibt es {x} über {a} bis {N}."])),
    // k3: niceleyicili önermede parametre
    K({ a: { min: 1, max: 4 }, u: { min: 3, max: 6 }, c: { min: 9, max: 20 }, x: { min: 7, max: 14 }, b: "a + u", r: "x + c - a + 1", d1: "x + 2 * u", d2: "x - u", d3: "x + 1", d4: "x + 2" }, ["r > a + 1"], "",
      T("A kümesi {a} sayısından {b} sayısına kadar (uçlar dâhil) doğal sayılardan oluşuyor. p: \"Her x ∈ A için 2x + m &gt; {c}.\" q: \"En az bir x ∈ A için x + m &lt; {r}.\" p ∧ q doğru olacak biçimde kaç farklı m tam sayısı vardır?",
        "Set A consists of the whole numbers from {a} to {b} inclusive. p: \"For every x ∈ A, 2x + m &gt; {c}.\" q: \"For some x ∈ A, x + m &lt; {r}.\" For how many integers m is p ∧ q true?",
        "Die Menge A enthält die natürlichen Zahlen von {a} bis {b}. p: „Für alle x ∈ A gilt 2x + m &gt; {c}.“ q: „Es gibt x ∈ A mit x + m &lt; {r}.“ Für wie viele ganze m ist p ∧ q wahr?"),
      T(["p için en küçük x = {a} yeterlidir: m &gt; {=c-2*a}.", "q için de x = {a} en elverişlidir: m &lt; {=r-a}.", "{=c-2*a} &lt; m &lt; {=r-a} aralığında {x} tam sayı vardır."],
        ["For p check the smallest x = {a}: m &gt; {=c-2*a}.", "For q x = {a} is best: m &lt; {=r-a}.", "{=c-2*a} &lt; m &lt; {=r-a} contains {x} integers."],
        ["Für p genügt das kleinste x = {a}: m &gt; {=c-2*a}.", "Für q ist x = {a} am günstigsten: m &lt; {=r-a}.", "{=c-2*a} &lt; m &lt; {=r-a} enthält {x} ganze Zahlen."])),
    // k4: koşullu önerme ile Venn
    K({ ...Object.fromEntries([1, 2, 3, 4, 5, 6, 7, 8].map((i) => ["r" + i, { min: 1, max: 9 }])), x: "r3 + r5 + r6 + r7 + r8", d1: "r3 + r5 + r6 + r7", d2: "r1 + r2 + r3 + r5 + r6 + r7 + r8", d3: "r5 + r6 + r7", d4: "r1 + r2 + r4" }, [], "",
      T("Şemada bir sınıftaki öğrencilerin satranç (S), bilim (B) ve tiyatro (T) kulüplerine dağılımı verilmiştir. p: \"Satranç kulübündedir.\", q: \"Bilim kulübündedir.\", r: \"Tiyatro kulübündedir.\" Kaç öğrenci için (p ∨ q) ⇒ r önermesi doğrudur?",
        "The diagram shows how a class is split among the chess (S), science (B) and theatre (T) clubs. p: \"is in chess\", q: \"is in science\", r: \"is in theatre\". For how many students is (p ∨ q) ⇒ r true?",
        "Das Diagramm zeigt die Verteilung einer Klasse auf Schach (S), Forschung (B) und Theater (T). p: „ist im Schach“, q: „ist in Forschung“, r: „ist im Theater“. Für wie viele ist (p ∨ q) ⇒ r wahr?"),
      T(["(p ∨ q) ⇒ r ≡ (p′ ∧ q′) ∨ r.", "Tiyatroda olanlar ile hiçbir kulüpte olmayanlar sayılır.", "{r3} + {r5} + {r6} + {r7} + {r8} = {x}."],
        ["(p ∨ q) ⇒ r ≡ (p′ ∧ q′) ∨ r.", "Count theatre members and those in no club.", "{r3} + {r5} + {r6} + {r7} + {r8} = {x}."],
        ["(p ∨ q) ⇒ r ≡ (p′ ∧ q′) ∨ r.", "Gezählt: Theaterleute und alle ohne Klub.", "{r3} + {r5} + {r6} + {r7} + {r8} = {x}."])),
    // k5: kapı devresi
    K({ g1: { values: [1, 2, 3] }, g2: { values: [1, 2, 3] }, g3: { values: [1, 2, 3] }, g4: { values: [1, 2] }, t: { values: [0, 1] },
        k: kapi1("g1", "t"), m: "if(g2 == 1, 1, if(g2 == 2, 3, 2))", y: "if(g3 == 1, k * m, if(g3 == 2, 8 - (2 - k) * (4 - m), k * (4 - m) + (2 - k) * m))",
        h: "if(g1 == 1, 1, if(g1 == 2, 3, 2))", z: "if(g3 == 1, h * m, if(g3 == 2, 16 - (4 - h) * (4 - m), h * (4 - m) + (4 - h) * m))",
        kt: kapi1("g1", "(1 - t)"), yt: "if(g3 == 1, kt * m, if(g3 == 2, 8 - (2 - kt) * (4 - m), kt * (4 - m) + (2 - kt) * m))",
        x: "if(g4 == 1, y, y + 8)", d1: "if(g4 == 1, y + 8, y)", d2: "16 - x", d3: "if(g4 == 1, z, z + 16)", d4: "if(g4 == 1, yt, yt + 8)" }, [], "",
      T("Şekildeki devrede A, B, C, D, F girişleri 0 ya da 1 değerini alır. VE kapısı iki giriş de 1 ise, VEYA kapısı en az biri 1 ise, YA DA kapısı yalnız biri 1 ise 1 verir{if:t==0|; DEĞİL kapısı değeri tersine çevirir|}. A = 1 iken çıkışı 1 yapan kaç farklı (B, C, D, F) girişi vardır?",
        "Inputs A, B, C, D, F are 0 or 1. AND gives 1 if both inputs are 1, OR if at least one is 1, XOR if exactly one is 1{if:t==0|; NOT inverts|}. With A = 1, how many inputs (B, C, D, F) make the output 1?",
        "Die Eingänge A, B, C, D, F sind 0 oder 1. UND liefert 1, wenn beide 1 sind, ODER bei mindestens einer 1, XOR bei genau einer 1{if:t==0|; NICHT kehrt um|}. Wie viele Eingaben (B, C, D, F) ergeben bei A = 1 den Ausgang 1?"),
      T(["A = 1 iken birinci kapı B'nin 2 değerinden {k} tanesinde 1 verir.", "Sol alt kapı (C, D) için 4 durumun {m} tanesinde 1 verir; orta kapıda 8 durumun {y} tanesinde 1 çıkar.", "F ile {if:g4==1|VE: yalnız F = 1 işe yarar|VEYA: F = 1 olan 8 durum ve F = 0 için {y} durum}; sonuç {x}."],
        ["With A = 1 the first gate is 1 for {k} of the 2 values of B.", "The (C, D) gate is 1 in {m} of 4 cases; the middle gate is 1 in {y} of 8.", "With F, {if:g4==1|AND: only F = 1 counts|OR: all 8 cases with F = 1 plus {y} with F = 0}: {x}."],
        ["Bei A = 1 liefert das erste Gatter für {k} der 2 Werte von B eine 1.", "Das (C, D)-Gatter in {m} von 4 Fällen; das mittlere in {y} von 8.", "Mit F: {if:g4==1|UND: nur F = 1 zählt|ODER: 8 Fälle mit F = 1 plus {y} mit F = 0}: {x}."])),
  ];
  kurgulu({ id: "mat-9-mantik-zor-bes", topic: "mat-mantik", level: 3 }, MZ, [
    (v, f) => { const per = 9, rows = Math.ceil(v.n / per), s = f.svg(320, rows * 66 + 10);
      for (let i = 0; i < v.n; i++) { const x = 24 + (i % per) * 34, y = 16 + Math.floor(i / per) * 66; s.add(f.circle(x, y, 9, "obj"), f.poly([[x - 11, y + 32], [x - 6, y + 11], [x + 6, y + 11], [x + 11, y + 32]], "obj"), f.text(x, y + 44, String(i + 1), { cls: "b", size: 11 })); }
      return s; },
    (v, f) => { const s = f.svg(320, 150); [["p", "x > " + v.a], ["q", L(f, "x çifttir", "x is even", "x ist gerade")], ["r", L(f, "x, " + v.d + " ile bölünür", v.d + " divides x", v.d + " teilt x")]].forEach(([ad, t], i) => s.add(f.rect(60, 10 + i * 46, 200, 36, "obj", 6), f.text(82, 28 + i * 46, ad + ":", { cls: "b" }), f.text(170, 28 + i * 46, t))); return s; },
    (v, f) => { const s = f.svg(320, 84), n = v.u + 1, X = (i) => 40 + (i * 240) / v.u; s.add(f.arrow(12, 36, 312, 36, "ln", 7)); for (let i = 0; i < n; i++) s.add(f.circle(X(i), 36, 5, "dot"), yaz(f, X(i), 56, String(v.a + i))); s.add(yaz(f, 160, 14, "A", { cls: "b" })); return s; },
    (v, f) => venn(f, ["S", "B", "T"], [v.r1, v.r2, v.r3, v.r4, v.r5, v.r6, v.r7, v.r8]),
    (v, f) => { const s = f.svg(320, 214), ad = (g) => (g === 1 ? L(f, "VE", "AND", "UND") : g === 2 ? L(f, "VEYA", "OR", "ODER") : "XOR").replace("XOR", L(f, "YA DA", "XOR", "XOR"));
      const kutu = (x, y, t) => s.add(f.rect(x, y - 18, 52, 36, "obj", 8), f.text(x + 26, y, t, { cls: "b", size: 12 }));
      [["A", 22], ["B", 62], ["C", 102], ["D", 142], ["F", 190]].forEach(([n, y]) => s.add(yaz(f, 14, y, n, { cls: "b" })));
      s.add(f.line(24, 22, 40, 22, "ln"), f.line(24, 62, 84, 62, "ln"), f.line(24, 102, 84, 102, "ln"), f.line(24, 142, 84, 142, "ln"), f.line(24, 190, 242, 190, "ln"));
      if (v.t === 0) { s.add(f.poly([[40, 10], [40, 34], [62, 22]], "obj"), f.circle(66, 22, 4, "ln"), f.line(70, 22, 84, 22, "ln"), yaz(f, 56, 42, L(f, "DEĞİL", "NOT", "NICHT"), { size: 10 })); }
      else s.add(f.line(40, 22, 84, 22, "ln"));
      s.add(f.line(84, 22, 84, 30, "ln"), f.line(84, 62, 84, 54, "ln"), f.line(84, 30, 96, 30, "ln"), f.line(84, 54, 96, 54, "ln"));
      s.add(f.line(84, 102, 84, 110, "ln"), f.line(84, 142, 84, 134, "ln"), f.line(84, 110, 96, 110, "ln"), f.line(84, 134, 96, 134, "ln"));
      kutu(96, 42, ad(v.g1)); kutu(96, 122, ad(v.g2)); kutu(176, 82, ad(v.g3)); kutu(256, 136, ad(v.g4));
      s.add(f.line(148, 42, 164, 42, "ln"), f.line(164, 42, 164, 72, "ln"), f.line(164, 72, 176, 72, "ln"), f.line(148, 122, 164, 122, "ln"), f.line(164, 122, 164, 92, "ln"), f.line(164, 92, 176, 92, "ln"));
      s.add(f.line(228, 82, 242, 82, "ln"), f.line(242, 82, 242, 126, "ln"), f.line(242, 126, 256, 126, "ln"), f.line(242, 190, 242, 146, "ln"), f.line(242, 146, 256, 146, "ln"));
      s.add(f.arrow(282, 154, 282, 184, "ln", 7), yaz(f, 282, 200, L(f, "çıkış", "output", "Ausgang"))); return s; },
  ]);

  // ---------- 3) Kümeler, orta ----------
  const KO = [
    // k1: üç kulüp, yalnız bir kümedekiler
    K({ x: { min: 8, max: 30 }, t: { min: 4, max: 15 }, m: { min: 2, max: 8 }, S: "x + 2 * t + 3 * m", d1: "S - t - m", d2: "S - 2 * t", d3: "x + t + m", d4: "x + t" }, [], "",
      T("Bir okulda müzik (M), resim (R) ve spor (S) kulüplerinin üye sayıları toplamı {S} olarak veriliyor. Tam olarak iki kulübe üye {t} öğrenci, üç kulübe de üye {m} öğrenci vardır. Yalnız bir kulübe üye kaç öğrenci vardır?",
        "The member numbers of the music (M), art (R) and sports (S) clubs add up to {S}. {t} students belong to exactly two clubs and {m} to all three. How many belong to exactly one?",
        "Die Mitgliederzahlen der Klubs Musik (M), Kunst (R) und Sport (S) ergeben zusammen {S}. {t} sind in genau zwei Klubs, {m} in allen drei. Wie viele sind in genau einem?"),
      T(["Toplamda tam iki kulüptekiler 2 kez, üç kulüptekiler 3 kez sayılır.", "y = yalnız bir kulübe üye sayısı: {S} = y + 2 · {t} + 3 · {m}.", "y = {x}."],
        ["The sum counts two-club members twice and three-club members three times.", "With y = exactly-one members: {S} = y + 2 · {t} + 3 · {m}.", "y = {x}."],
        ["In der Summe zählen Zweifache doppelt, Dreifache dreifach.", "Mit y = Anzahl in genau einem: {S} = y + 2 · {t} + 3 · {m}.", "y = {x}."])),
    // k2: eleman eklenince alt küme sayısı
    K({ n: { min: 3, max: 9 }, k: { min: 2, max: 5 }, V: "2 ^ (n + k) - 2 ^ n", x: "n", d1: "n + k", d2: "n + 1", d3: "n - 1", d4: "2 * n" }, ["V <= 4000"], "",
      T("A kümesine, A kümesinde bulunmayan {k} yeni eleman eklenince B kümesi elde ediliyor (şekil). B kümesinin alt küme sayısı A kümesininkinden {V} fazla olduğuna göre s(A) kaçtır?",
        "Adding {k} new elements to set A gives set B (figure). B has {V} more subsets than A. What is n(A)?",
        "Fügt man zur Menge A {k} neue Elemente hinzu, entsteht B (Abbildung). B hat {V} Teilmengen mehr als A. Wie groß ist |A|?"),
      T(["s(A) = n ise s(B) = n + {k}.", "2<sup>n + {k}</sup> − 2<sup>n</sup> = 2<sup>n</sup> · {=2^k-1} = {V}.", "2<sup>n</sup> = {=2^n}, n = {x}."],
        ["If n(A) = n then n(B) = n + {k}.", "2<sup>n + {k}</sup> − 2<sup>n</sup> = 2<sup>n</sup> · {=2^k-1} = {V}.", "2<sup>n</sup> = {=2^n}, n = {x}."],
        ["Ist |A| = n, so ist |B| = n + {k}.", "2<sup>n + {k}</sup> − 2<sup>n</sup> = 2<sup>n</sup> · {=2^k-1} = {V}.", "2<sup>n</sup> = {=2^n}, n = {x}."])),
    // k3: kartezyen çarpım grafiği
    K({ a: { min: 1, max: 3 }, p: { min: 3, max: 5 }, b: { min: 1, max: 5 }, q: { min: 3, max: 4 }, o: "min(a + p - 1, b + q - 1) - max(a, b) + 1", x: "o * o", d1: "o", d2: "p * q", d3: "2 * p * q - o * o", d4: "(p + q - o) * (p + q - o)" }, ["o >= 2"], "",
      T("Şekilde A × B kümesinin grafiği verilmiştir (birinci bileşen yatay eksende). (A × B) ∩ (B × A) kümesi kaç elemanlıdır?",
        "The figure shows the graph of A × B (first component on the horizontal axis). How many elements does (A × B) ∩ (B × A) have?",
        "Die Abbildung zeigt den Graphen von A × B (erste Komponente waagerecht). Wie viele Elemente hat (A × B) ∩ (B × A)?"),
      T(["Grafikten A: {a} ile {=a+p-1} arası, B: {b} ile {=b+q-1} arası doğal sayılar.", "Ortak ikililerin iki bileşeni de A ∩ B içindedir: s(A ∩ B) = {o}.", "Eleman sayısı {o} · {o} = {x}."],
        ["From the graph A: whole numbers {a} to {=a+p-1}, B: {b} to {=b+q-1}.", "Both components of a common pair lie in A ∩ B: n(A ∩ B) = {o}.", "So {o} · {o} = {x}."],
        ["Aus dem Graphen: A: {a} bis {=a+p-1}, B: {b} bis {=b+q-1}.", "Beide Komponenten liegen in A ∩ B: |A ∩ B| = {o}.", "Also {o} · {o} = {x}."])),
    // k4: hiçbirini bilmeyen sayısının alabileceği değerler
    K({ N: { min: 30, max: 48 }, a: { min: 18, max: 36 }, b: { min: 14, max: 32 }, l: "a + b - N", x: "min(a, b) - l + 1", d1: "min(a, b)", d2: "min(a, b) - l", d3: "N - min(a, b)", d4: "l" }, ["a < N", "b < N", "l >= 2"], "",
      T("{N} kişilik bir grupta İngilizce bilen {a}, Arapça bilen {b} kişi vardır. Her iki dili de bilmeyenlerin sayısı kaç farklı değer alabilir?",
        "In a group of {N} people, {a} speak English and {b} speak Arabic. How many different values can the number of people speaking neither take?",
        "In einer Gruppe von {N} Personen sprechen {a} Englisch und {b} Arabisch. Wie viele verschiedene Werte kann die Zahl derer annehmen, die keines können?"),
      T(["İkisini de bilen k ise hiçbirini bilmeyen {N} − {a} − {b} + k olur.", "k en az {l}, en çok {=min(a,b)} olabilir.", "Farklı değer sayısı {=min(a,b)} − {l} + 1 = {x}."],
        ["If k speak both, {N} − {a} − {b} + k speak neither.", "k ranges from {l} to {=min(a,b)}.", "Number of values: {=min(a,b)} − {l} + 1 = {x}."],
        ["Können k beides, so können {N} − {a} − {b} + k keines.", "k läuft von {l} bis {=min(a,b)}.", "Anzahl: {=min(a,b)} − {l} + 1 = {x}."])),
    // k5: simetrik fark, bilinmeyen uç
    K({ a: { min: 1, max: 6 }, g: { min: 2, max: 6 }, w: { min: 2, max: 6 }, h: { min: 2, max: 9 }, c: "a + g", b: "c + w", m: "g + h", x: "b + h", d1: "b + m", d2: "c + m", d3: "x + 1", d4: "b + h - g" }, ["g != h"], "",
      T("Sayı doğrusunda A = [{a}, {b}] ve B = [{c}, t] aralıkları gösterilmiştir; t, {b} sayısından büyük bir tam sayıdır. (A − B) ∪ (B − A) kümesinde {m} tam sayı olduğuna göre t kaçtır?",
        "The number line shows A = [{a}, {b}] and B = [{c}, t], where t is an integer greater than {b}. If (A − B) ∪ (B − A) contains {m} integers, what is t?",
        "Auf der Zahlengeraden sind A = [{a}, {b}] und B = [{c}, t] dargestellt; t ist eine ganze Zahl größer als {b}. (A − B) ∪ (B − A) enthält {m} ganze Zahlen. Wie groß ist t?"),
      T(["A − B = [{a}, {c}): tam sayı sayısı {g}.", "B − A = ({b}, t]: tam sayı sayısı t − {b}.", "{g} + t − {b} = {m}, t = {x}."],
        ["A − B = [{a}, {c}) has {g} integers.", "B − A = ({b}, t] has t − {b} integers.", "{g} + t − {b} = {m}, t = {x}."],
        ["A − B = [{a}, {c}) hat {g} ganze Zahlen.", "B − A = ({b}, t] hat t − {b}.", "{g} + t − {b} = {m}, t = {x}."])),
  ];
  kurgulu({ id: "mat-9-kume-orta-bes", topic: "mat-kumeler", level: 2 }, KO, [
    (v, f) => venn(f, ["M", "R", "S"], [null, null, null, null, null, null, v.m]),
    (v, f) => { const s = f.svg(320, 130); s.add(f.rect(20, 20, 130, 80, "ln thick", 24), yaz(f, 85, 60, "s(A) = ?"), yaz(f, 85, 116, "A", { cls: "b" }), yaz(f, 172, 60, "+", { size: 18, cls: "b" }));
      for (let i = 0; i < v.k; i++) { const x = 198 + (i % 3) * 36, y = 36 + Math.floor(i / 3) * 40; s.add(f.circle(x, y, 13, "liq"), f.circle(x, y, 13, "ln"), f.text(x, y, "★", { size: 12 })); } s.add(yaz(f, 234, 116, L(f, v.k + " yeni eleman", v.k + " new elements", v.k + " neue Elemente"))); return s; },
    (v, f) => { const s = f.svg(320, 250), X = (t) => 46 + t * 29, Y = (t) => 214 - t * 23;
      for (let i = 1; i <= 8; i++) s.add(f.line(X(i), Y(0), X(i), Y(8), "thin"), f.line(X(0), Y(i), X(8), Y(i), "thin"), f.text(X(i), Y(0) + 14, String(i), { cls: "mut", size: 11 }), f.text(X(0) - 8, Y(i), String(i), { cls: "mut", a: "end", size: 11 }));
      s.add(f.arrow(X(0), Y(0), X(8) + 18, Y(0)), f.arrow(X(0), Y(0), X(0), Y(8) - 16), yaz(f, X(8) + 22, Y(0) + 14, "A"), yaz(f, X(0) + 12, Y(8) - 16, "B"), f.text(X(0) - 8, Y(0) + 12, "0", { cls: "mut", a: "end", size: 11 }));
      for (let i = 0; i < v.p; i++) for (let j = 0; j < v.q; j++) s.add(f.circle(X(v.a + i), Y(v.b + j), 5, "dot")); return s; },
    (v, f) => { const s = f.svg(320, 130), W = 190; [[L(f, "grup", "group", "Gruppe"), v.N], [L(f, "İngilizce", "English", "Englisch"), v.a], [L(f, "Arapça", "Arabic", "Arabisch"), v.b]].forEach(([ad, n], i) => { const y = 16 + i * 38, w = (W * n) / v.N; s.add(f.rect(96, y, w, 24, i ? "liq" : "obj"), f.rect(96, y, w, 24, "ln"), yaz(f, 88, y + 12, ad, { a: "end" }), yaz(f, 96 + w + 6, y + 12, String(n), { a: "start" })); }); return s; },
    (v, f) => { const s = f.svg(320, 124), hi = v.x + 2, X = (t) => 24 + ((t - v.a + 1) / (hi - v.a + 1)) * 264;
      [[36, "A", v.a, v.b, String(v.b)], [84, "B", v.c, v.x, "t"]].forEach(([y, ad, p, q, et]) => s.add(f.arrow(16, y, 312, y, "ln", 7), f.line(X(p), y, X(q), y, "ln thick"), f.circle(X(p), y, 5, "dot"), f.circle(X(q), y, 5, "dot"), yaz(f, X(p), y + 18, String(p)), yaz(f, X(q), y + 18, et), yaz(f, 12, y - 14, ad, { cls: "b" }))); return s; },
  ]);
  // ---------- 4) Açık uçlu: kümelerle anket ----------
  const AN = [
    // k1: takvimde iki düzenli etkinlik
    { vars: { n: { values: [28, 30, 31] }, a: { min: 2, max: 6 }, b: { min: 3, max: 7 } }, where: ["a < b", "gcd(a, b) == 1", "floor(n / (a * b)) >= 1"],
      text: gir("{n} günlük bir ayın günleri 1 sayısından {n} sayısına kadar numaralıdır (şekil). Deniz, numarası {a} ile bölünen günlerde yüzmeye, numarası {b} ile bölünen günlerde koşuya gidiyor.",
        "The days of a {n}-day month are numbered 1 to {n} (figure). Deniz swims on days divisible by {a} and runs on days divisible by {b}.",
        "Die Tage eines Monats mit {n} Tagen sind von 1 bis {n} nummeriert (Abbildung). Deniz schwimmt an Tagen, deren Nummer durch {a} teilbar ist, und läuft an durch {b} teilbaren."),
      parts: [
        num(2, "", "floor(n / (a * b))", ["Hem yüzmeye hem koşuya gittiği kaç gün vardır?", "On how many days does Deniz do both?", "An wie vielen Tagen macht Deniz beides?"],
          ["İki sayıya da bölünen günler {=a*b} ile bölünür: {=floor(n/(a*b))} gün.", "Days divisible by both are divisible by {=a*b}: {=floor(n/(a*b))}.", "Durch beide teilbar heißt durch {=a*b} teilbar: {=floor(n/(a*b))}."]),
        num(2, "", "floor(n / a) + floor(n / b) - floor(n / (a * b))", ["En az birine gittiği kaç gün vardır?", "On how many days does Deniz do at least one?", "An wie vielen Tagen macht Deniz mindestens eines?"],
          ["{=floor(n/a)} + {=floor(n/b)} − {=floor(n/(a*b))} = {=floor(n/a)+floor(n/b)-floor(n/(a*b))}.", "{=floor(n/a)} + {=floor(n/b)} − {=floor(n/(a*b))} = {=floor(n/a)+floor(n/b)-floor(n/(a*b))}.", "{=floor(n/a)} + {=floor(n/b)} − {=floor(n/(a*b))} = {=floor(n/a)+floor(n/b)-floor(n/(a*b))}."]),
        num(2, "", "n - floor(n / a) - floor(n / b) + floor(n / (a * b))", ["Hiçbirine gitmediği kaç gün vardır?", "On how many days does Deniz do neither?", "An wie vielen Tagen macht Deniz keines?"],
          ["{n} − {=floor(n/a)+floor(n/b)-floor(n/(a*b))} = {=n-floor(n/a)-floor(n/b)+floor(n/(a*b))}.", "{n} − {=floor(n/a)+floor(n/b)-floor(n/(a*b))} = {=n-floor(n/a)-floor(n/b)+floor(n/(a*b))}.", "{n} − {=floor(n/a)+floor(n/b)-floor(n/(a*b))} = {=n-floor(n/a)-floor(n/b)+floor(n/(a*b))}."]),
        metin(["İki etkinliğin çakıştığı günlerin neden {=a*b} sayısının katları olduğunu açıklayınız.", "Explain why the shared days are the multiples of {=a*b}.", "Erkläre, warum die gemeinsamen Tage die Vielfachen von {=a*b} sind."],
          ["{a} ile {b} sayılarının 1'den başka ortak böleni yoktur. Bu yüzden ikisine de bölünen bir sayı {=a*b} sayısına bölünür; {=a*b} sayısının katları da ikisine de bölünür.", "{a} and {b} share no divisor but 1, so a number divisible by both is divisible by {=a*b}, and conversely.", "{a} und {b} sind teilerfremd; durch beide teilbar heißt durch {=a*b} teilbar, und umgekehrt."],
          [["Ortak bölen olmadığını söyler.", "Says they share no factor.", "Nennt die Teilerfremdheit."], ["İkisine bölünenin {=a*b} katı olduğunu söyler.", "Says it is a multiple of {=a*b}.", "Nennt das Vielfache von {=a*b}."], ["Ters yönü de belirtir.", "States the converse.", "Nennt die Umkehrung."]]),
      ] },
    // k2: yaş aralıkları
    { vars: { a: { min: 6, max: 12 }, g: { min: 2, max: 6 }, o: { min: 3, max: 8 }, h: { min: 2, max: 9 }, c: "a + g", b: "c + o", d: "b + h" }, where: ["g != h"],
      text: gir("Bir kulüpte A = [{a}, {b}] yaş aralığındakiler sabah, B = [{c}, {d}] yaş aralığındakiler akşam atölyesine katılabiliyor (şekil). Yaşlar tam sayı olarak söyleniyor.",
        "In a club ages A = [{a}, {b}] may join the morning workshop and ages B = [{c}, {d}] the evening one (figure). Ages are whole numbers.",
        "In einem Verein dürfen die Alter A = [{a}, {b}] in den Vormittags- und B = [{c}, {d}] in den Abendkurs (Abbildung). Alter sind ganzzahlig."),
      parts: [
        num(2, "", "b - c + 1", ["İki atölyeye de katılabilen kaç farklı yaş vardır?", "How many different ages may join both?", "Wie viele Alter dürfen beide besuchen?"],
          ["A ∩ B = [{c}, {b}]: {b} − {c} + 1 = {=b-c+1} yaş.", "A ∩ B = [{c}, {b}]: {=b-c+1} ages.", "A ∩ B = [{c}, {b}]: {=b-c+1} Alter."]),
        num(2, "", "d - a + 1", ["En az bir atölyeye katılabilen kaç farklı yaş vardır?", "How many different ages may join at least one?", "Wie viele Alter dürfen mindestens eines besuchen?"],
          ["A ∪ B = [{a}, {d}]: {=d-a+1} yaş.", "A ∪ B = [{a}, {d}]: {=d-a+1} ages.", "A ∪ B = [{a}, {d}]: {=d-a+1} Alter."]),
        num(2, "", "c - a", ["Yalnız sabah atölyesine katılabilen kaç farklı yaş vardır?", "How many different ages may join only the morning one?", "Wie viele Alter dürfen nur vormittags?"],
          ["A ∖ B = [{a}, {c}): {c} − {a} = {=c-a} yaş.", "A ∖ B = [{a}, {c}): {=c-a} ages.", "A ∖ B = [{a}, {c}): {=c-a} Alter."]),
        metin(["A ∖ B aralığında {c} sayısının neden yer almadığını açıklayınız.", "Explain why {c} does not belong to A ∖ B.", "Erkläre, warum {c} nicht zu A ∖ B gehört."],
          ["B = [{c}, {d}] kapalı aralığı {c} sayısını içerir. A ∖ B yalnız A'da olup B'de olmayanları alır; bu yüzden {c} çıkar ve sol uç dâhil, sağ uç açık olan [{a}, {c}) elde edilir.", "B = [{c}, {d}] contains {c}. A ∖ B keeps only elements of A not in B, so {c} is removed, giving [{a}, {c}).", "B = [{c}, {d}] enthält {c}. A ∖ B behält nur A ohne B, also entfällt {c}: [{a}, {c})."],
          [["{c} sayısının B'de olduğunu söyler.", "Says {c} is in B.", "Nennt {c} in B."], ["Fark kümesini tanımlar.", "Defines the difference.", "Definiert die Differenz."], ["Açık uçlu aralığı yazar.", "Writes the half-open interval.", "Schreibt das halboffene Intervall."]]),
      ] },
    // k3: alerji taraması, yüzdeler
    { vars: { k: { values: [40, 50, 60, 80, 100, 120] }, a: { min: 6, max: 30 }, b: { min: 6, max: 30 }, c: { min: 2, max: 12 } }, where: ["c < a", "c < b", "a + b - c < k", "(100 * (a - c)) % k == 0", "(100 * (k - a - b + c)) % k == 0"],
      text: gir("Bir okulda {k} öğrenciye yapılan alerji taramasının sonuçları tabloda verilmiştir (her öğrenci bir kez sayılmıştır).",
        "The table shows the results of an allergy screening of {k} students (each counted once).",
        "Die Tabelle zeigt das Ergebnis eines Allergietests von {k} Lernenden (jede Person einmal gezählt)."),
      parts: [
        num(2, "", "a + b - c", ["En az bir alerjisi olan kaç öğrenci vardır?", "How many have at least one allergy?", "Wie viele haben mindestens eine Allergie?"],
          ["Yalnız polen {=a-c}, yalnız toz {=b-c}, ikisi {c}: toplam {=a+b-c}.", "Pollen only {=a-c}, dust only {=b-c}, both {c}: total {=a+b-c}.", "Nur Pollen {=a-c}, nur Staub {=b-c}, beides {c}: zusammen {=a+b-c}."]),
        num(2, "%", "100 * (a - c) / k", ["Yalnız polen alerjisi olanlar, taranan öğrencilerin yüzde kaçıdır?", "What percentage of the screened students have only the pollen allergy?", "Wie viel Prozent haben nur die Pollenallergie?"],
          ["{=a-c} · 100 : {k} = {=100*(a-c)/k}.", "{=a-c} · 100 : {k} = {=100*(a-c)/k}.", "{=a-c} · 100 : {k} = {=100*(a-c)/k}."]),
        num(2, "%", "100 * (k - a - b + c) / k", ["Hiçbir alerjisi olmayanlar yüzde kaçtır?", "What percentage have no allergy?", "Wie viel Prozent haben keine Allergie?"],
          ["{=k-a-b+c} · 100 : {k} = {=100*(k-a-b+c)/k}.", "{=k-a-b+c} · 100 : {k} = {=100*(k-a-b+c)/k}.", "{=k-a-b+c} · 100 : {k} = {=100*(k-a-b+c)/k}."]),
        metin(["Bu tarama için evrensel kümeyi ve tümleyeni anlatarak \"hiç alerjisi olmayanlar\" kümesini yazınız.", "Describe the universal set and complement to write the set of students with no allergy.", "Beschreibe Grundmenge und Komplement und gib die Menge ohne Allergie an."],
          ["Evrensel küme taranan {k} öğrencidir. P polen, T toz alerjisi olanlar ise hiç alerjisi olmayanlar (P ∪ T)′ = P′ ∩ T′ kümesidir ve {=k-a-b+c} elemanlıdır.", "The universal set is the {k} screened students. With P pollen and T dust, the set is (P ∪ T)′ = P′ ∩ T′, with {=k-a-b+c} members.", "Grundmenge sind die {k} Getesteten. Mit P Pollen und T Staub ist es (P ∪ T)′ = P′ ∩ T′ mit {=k-a-b+c} Personen."],
          [["Evrensel kümeyi tanımlar.", "Defines the universal set.", "Nennt die Grundmenge."], ["Tümleyen biçiminde yazar.", "Writes it as a complement.", "Schreibt als Komplement."], ["Eleman sayısını verir.", "Gives its size.", "Nennt die Anzahl."]]),
      ] },
    // k4: bildirim seçenekleri, alt küme sayma
    { vars: { n: { min: 4, max: 9 }, k: { min: 2, max: 3 } }, where: ["n - k >= 2"],
      text: gir("Bir uygulamada {n} farklı bildirim türü vardır ve kullanıcı istediklerini açabilir; hiçbirini açmamak da bir seçimdir (şekil).",
        "An app has {n} kinds of notification; a user may switch on any of them, including none (figure).",
        "Eine App hat {n} Arten von Mitteilungen; man kann beliebige einschalten, auch gar keine (Abbildung)."),
      parts: [
        num(2, "", "2 ^ n", ["Kaç farklı bildirim seçimi yapılabilir?", "How many different selections are possible?", "Wie viele verschiedene Auswahlen gibt es?"],
          ["{n} elemanlı kümenin alt küme sayısı 2<sup>{n}</sup> = {=2^n}.", "A set with {n} elements has 2<sup>{n}</sup> = {=2^n} subsets.", "Eine Menge mit {n} Elementen hat 2<sup>{n}</sup> = {=2^n} Teilmengen."]),
        num(2, "", "2 ^ (n - 1)", ["Belirli bir türün (ör. \"kargo\") açık olduğu kaç seçim vardır?", "In how many selections is one particular kind (say \"delivery\") on?", "Bei wie vielen Auswahlen ist eine bestimmte Art (z. B. „Lieferung“) an?"],
          ["Bu tür sabit, kalan {=n-1} tür serbest: 2<sup>{=n-1}</sup> = {=2^(n-1)}.", "Fix it on; the other {=n-1} are free: 2<sup>{=n-1}</sup> = {=2^(n-1)}.", "Sie ist fest, die übrigen {=n-1} frei: 2<sup>{=n-1}</sup> = {=2^(n-1)}."]),
        num(2, "", "2 ^ n - 2 ^ (n - k)", ["Belirli {k} türden en az birinin açık olduğu kaç seçim vardır?", "In how many selections is at least one of {k} particular kinds on?", "Bei wie vielen ist mindestens eine von {k} bestimmten Arten an?"],
          ["Hiçbiri açık olmayanlar 2<sup>{=n-k}</sup> = {=2^(n-k)}; {=2^n} − {=2^(n-k)} = {=2^n-2^(n-k)}.", "Selections with none of them: {=2^(n-k)}; {=2^n} − {=2^(n-k)} = {=2^n-2^(n-k)}.", "Ohne jede davon: {=2^(n-k)}; {=2^n} − {=2^(n-k)} = {=2^n-2^(n-k)}."]),
        metin(["Bildirim seçimlerinin neden 2<sup>{n}</sup> tane olduğunu her türün açık ya da kapalı olmasına dayanarak açıklayınız.", "Explain the count 2<sup>{n}</sup> using that each kind is on or off.", "Erkläre 2<sup>{n}</sup> damit, dass jede Art an oder aus ist."],
          ["Her tür için iki durum vardır: açık ya da kapalı. {n} türün durumları birbirinden bağımsız olduğundan 2 sayısı {n} kez çarpılır ve her çarpım bir alt kümeye karşılık gelir.", "Each kind is on or off. The {n} choices are independent, so 2 is multiplied {n} times, one product per subset.", "Jede Art ist an oder aus. Die {n} Wahlen sind unabhängig, also 2 hoch {n}: jede entspricht einer Teilmenge."],
          [["Her tür için iki durum olduğunu söyler.", "Names two states per kind.", "Nennt zwei Zustände je Art."], ["Seçimlerin bağımsız olduğunu söyler.", "Says choices are independent.", "Nennt die Unabhängigkeit."], ["Alt kümeyle eşleştirir.", "Links to subsets.", "Verbindet mit Teilmengen."]]),
      ] },
    // k5: kartezyen koordinat oyunu
    { vars: { a: { min: 1, max: 3 }, m: { min: 3, max: 4 }, b: { min: 1, max: 4 }, n: { min: 3, max: 4 } }, where: ["a + m - 1 >= b", "b + n - 1 >= a"],
      text: gir("Bir oyunda birinci zar A kümesinden, ikinci zar B kümesinden sayı gösterir. A, {a} sayısından {=a+m-1} sayısına; B ise {b} sayısından {=b+n-1} sayısına kadar doğal sayılardır. Oyuncu (x, y) ∈ A × B noktasını işaretler (şekil: A × B).",
        "In a game the first die shows a number from set A and the second from set B. A holds the whole numbers {a} to {=a+m-1}, B the whole numbers {b} to {=b+n-1}. The player marks (x, y) ∈ A × B (figure).",
        "In einem Spiel zeigt der erste Würfel eine Zahl aus A, der zweite aus B. A enthält die natürlichen Zahlen {a} bis {=a+m-1}, B die von {b} bis {=b+n-1}. Man markiert (x, y) ∈ A × B (Abbildung)."),
      parts: [
        num(2, "", "m * n", ["A × B kümesi kaç elemanlıdır?", "How many elements does A × B have?", "Wie viele Elemente hat A × B?"],
          ["{m} · {n} = {=m*n}.", "{m} · {n} = {=m*n}.", "{m} · {n} = {=m*n}."]),
        num(2, "", "max(0, min(a + m - 1, b + n - 1) - max(a, b) + 1)", ["Kaç noktada x = y olur?", "For how many points is x = y?", "Für wie viele Punkte ist x = y?"],
          ["x = y için sayı hem A hem B içinde olmalı: {=min(a+m-1,b+n-1)} − {=max(a,b)} + 1 = {=max(0,min(a+m-1,b+n-1)-max(a,b)+1)}.", "x = y needs a common number: {=min(a+m-1,b+n-1)} − {=max(a,b)} + 1 = {=max(0,min(a+m-1,b+n-1)-max(a,b)+1)}.", "x = y braucht eine gemeinsame Zahl: {=min(a+m-1,b+n-1)} − {=max(a,b)} + 1 = {=max(0,min(a+m-1,b+n-1)-max(a,b)+1)}."]),
        num(2, "", "m * n - max(0, min(a + m - 1, b + n - 1) - max(a, b) + 1)", ["Kaç noktada x ≠ y olur?", "For how many points is x ≠ y?", "Für wie viele Punkte ist x ≠ y?"],
          ["{=m*n} − {=max(0,min(a+m-1,b+n-1)-max(a,b)+1)} = {=m*n-max(0,min(a+m-1,b+n-1)-max(a,b)+1)}.", "{=m*n} − {=max(0,min(a+m-1,b+n-1)-max(a,b)+1)} = {=m*n-max(0,min(a+m-1,b+n-1)-max(a,b)+1)}.", "{=m*n} − {=max(0,min(a+m-1,b+n-1)-max(a,b)+1)} = {=m*n-max(0,min(a+m-1,b+n-1)-max(a,b)+1)}."]),
        metin(["A × B ile B × A kümelerinin neden genellikle eşit olmadığını bu oyundan bir ikili örneğiyle açıklayınız.", "Explain with a pair from this game why A × B and B × A are usually not equal.", "Erkläre mit einem Paar aus dem Spiel, warum A × B und B × A meist verschieden sind."],
          ["İkilide sıra önemlidir: A × B içinde birinci bileşen A'dandır. Örneğin A kümesinden {a}, B kümesinden {=b+n-1} alınırsa ({a}, {=b+n-1}) A × B içindedir; B × A içinde olması için {a} sayısı B'de, {=b+n-1} sayısı A'da olmalıdır.", "Order matters: the first component comes from A. ({a}, {=b+n-1}) is in A × B; to be in B × A, {a} must lie in B and {=b+n-1} in A.", "Die Reihenfolge zählt: die erste Komponente stammt aus A. ({a}, {=b+n-1}) liegt in A × B; für B × A müsste {a} in B und {=b+n-1} in A liegen."],
          [["Sıralı ikilide sıranın önemini söyler.", "Says order matters.", "Nennt die Reihenfolge."], ["Somut bir ikili verir.", "Gives a concrete pair.", "Nennt ein Paar."], ["İkilinin B × A için sağlaması gereken koşulu açıklar.", "States the condition for B × A.", "Nennt die Bedingung für B × A."]]),
      ] },
  ];
  add({ id: "yazili-mat-9-kume-anket-iki", type: "yazili", topic: "mat-kumeler", level: 2, skills: ["model", "hesap", "gerekce"], ...AN[0], scenarios: [{}, ...AN.slice(1)] }, [
    (v, f) => { const s = f.svg(320, 26 + Math.ceil(v.n / 7) * 30); for (let i = 0; i < v.n; i++) { const x = 32 + (i % 7) * 36, y = 6 + Math.floor(i / 7) * 30; s.add(f.rect(x, y, 34, 28, "ln"), f.text(x + 17, y + 14, String(i + 1), { size: 11 })); } return s; },
    (v, f) => { const s = f.svg(320, 116), lo = v.a - 1, hi = v.d + 1, X = (t) => 30 + ((t - lo) / (hi - lo)) * 260;
      [[32, "A", v.a, v.b], [80, "B", v.c, v.d]].forEach(([y, ad, p, q]) => s.add(f.arrow(16, y, 312, y, "ln", 7), f.line(X(p), y, X(q), y, "ln thick"), f.circle(X(p), y, 5, "dot"), f.circle(X(q), y, 5, "dot"), yaz(f, X(p), y + 18, String(p)), yaz(f, X(q), y + 18, String(q)), yaz(f, 12, y - 14, ad, { cls: "b" }))); return s; },
    (v, f) => tablo(f, [["", L(f, "toz: var", "dust: yes", "Staub: ja"), L(f, "toz: yok", "dust: no", "Staub: nein")], [L(f, "polen: var", "pollen: yes", "Pollen: ja"), v.c, v.a - v.c], [L(f, "polen: yok", "pollen: no", "Pollen: nein"), v.b - v.c, v.k - v.a - v.b + v.c]], [100, 90, 90]),
    (v, f) => { const s = f.svg(320, 24 + v.n * 28); for (let i = 0; i < v.n; i++) { const y = 8 + i * 28; s.add(f.rect(60, y, 170, 22, "ln", 4), yaz(f, 72, y + 11, L(f, "tür " + (i + 1), "kind " + (i + 1), "Art " + (i + 1)), { a: "start" }), f.rect(186, y + 4, 34, 14, "ln", 7), f.circle(194, y + 11, 5, "obj")); } return s; },
    (v, f) => { const s = f.svg(320, 250), X = (t) => 46 + t * 34, Y = (t) => 214 - t * 27;
      for (let i = 1; i <= 7; i++) s.add(f.line(X(i), Y(0), X(i), Y(7), "thin"), f.line(X(0), Y(i), X(7), Y(i), "thin"), f.text(X(i), Y(0) + 14, String(i), { cls: "mut", size: 11 }), f.text(X(0) - 8, Y(i), String(i), { cls: "mut", a: "end", size: 11 }));
      s.add(f.arrow(X(0), Y(0), X(7) + 18, Y(0)), f.arrow(X(0), Y(0), X(0), Y(7) - 16), yaz(f, X(7) + 20, Y(0) + 14, "x"), yaz(f, X(0) + 12, Y(7) - 14, "y"), f.text(X(0) - 8, Y(0) + 12, "0", { cls: "mut", a: "end", size: 11 }));
      for (let i = 0; i < v.m; i++) for (let j = 0; j < v.n; j++) s.add(f.circle(X(v.a + i), Y(v.b + j), 5, "dot")); return s; },
  ]);
})();
