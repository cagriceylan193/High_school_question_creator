// MATEMATİK · 9. sınıf (Maarif MAT.9.4 Algoritma ve bilişim): akış şemasıyla verilen algoritmanın çıktısı ve doğruluk
// tablosunda doğru satır sayısı (şekilli) (#251). Kalıplar TYT'de ve Maarif 9. sınıfta (_mufredat-matematik.js: 9) çıkar.
// Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-9-algoritma.js algoritmayı adım adım çalıştırarak ve doğruluk
// tablosunun bütün satırlarını üreterek yeniden hesaplar.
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

  // ---------- akış şeması: kutular yukarıdan aşağı; karar kutusu baklava; "hayır" dalı döngüye geri döner ----------
  const akis = (f, kutular) => {
    const s = f.svg(330, 40 + kutular.length * 44), cx = 130, w = 190, h = 28;
    kutular.forEach((k, i) => {
      const y = 14 + i * 44;
      if (k.karar) {
        s.add(f.poly([[cx, y - 2], [cx + w / 2 + 10, y + h / 2], [cx, y + h + 2], [cx - w / 2 - 10, y + h / 2]], "obj"), f.text(cx, y + h / 2, k.et, { size: 11 }));
        s.add(f.line(cx + w / 2 + 10, y + h / 2, 300, y + h / 2), f.line(300, y + h / 2, 300, y - 44 * k.geri + h / 2), f.arrow(300, y - 44 * k.geri + h / 2, cx + w / 2, y - 44 * k.geri + h / 2), f.text(cx + w / 2 + 16, y + h / 2 - 8, k.hayir, { size: 10, a: "start", cls: "mut" }));
        s.add(f.text(cx + 8, y + h + 7, k.evet, { size: 10, a: "start", cls: "mut" }));
      } else {
        s.add(f.rect(cx - w / 2, y, w, h, "obj", k.uc ? 12 : 3), f.text(cx, y + h / 2, k.et, { size: 11 }));
      }
      if (i < kutular.length - 1) s.add(f.arrow(cx, y + h + 2, cx, y + 42));
    });
    return s;
  };
  const E = (f) => f.t({ tr: "Evet", en: "Yes", de: "Ja" }), H = (f) => f.t({ tr: "Hayır", en: "No", de: "Nein" });
  const BAS = (f) => ({ uc: true, et: f.t({ tr: "Başla", en: "Start", de: "Start" }) }), BIT = (f) => ({ uc: true, et: f.t({ tr: "Bitir", en: "End", de: "Ende" }) });
  const YAZ = (f, v) => f.t({ tr: v + " değerini yaz", en: "Print " + v, de: v + " ausgeben" });
  // doğruluk tablosu: p, q (r) sütunları + "?" sütunu
  const tablo = (f, uc, baslik) => {
    const sat = uc ? 8 : 4, s = f.svg(330, 22 + (sat + 1) * 22), rows = [[...(uc ? ["p", "q", "r"] : ["p", "q"]), baslik]];
    for (let i = 0; i < sat; i++) { const b = uc ? [(i >> 2) & 1, (i >> 1) & 1, i & 1] : [(i >> 1) & 1, i & 1]; rows.push([...b.map((x) => (x ? "0" : "1")), "?"]); }
    s.add(f.table(10, 6, uc ? [50, 50, 50, 160] : [60, 60, 190], 22, rows));
    return s;
  };

  const SEKIL = {
    "mat-9-akis-semasi": [
      (v, f) => akis(f, [BAS(f), { et: "S = 0, i = 1" }, { et: "S = S + i, i = i + 1" }, { karar: true, et: "i > " + v.n + " ?", geri: 1, evet: E(f), hayir: H(f) }, { et: YAZ(f, "S") }, BIT(f)]),
      (v, f) => akis(f, [BAS(f), { et: "P = 1, i = 1" }, { et: "P = P · " + v.b + ", i = i + 1" }, { karar: true, et: "i > " + v.n + " ?", geri: 1, evet: E(f), hayir: H(f) }, { et: YAZ(f, "P") }, BIT(f)]),
      (v, f) => akis(f, [BAS(f), { et: "x = " + v.a + ", c = 0" }, { et: "x = 2 · x, c = c + 1" }, { karar: true, et: "x ≥ " + v.N + " ?", geri: 1, evet: E(f), hayir: H(f) }, { et: YAZ(f, "c") }, BIT(f)]),
      (v, f) => akis(f, [BAS(f), { et: "a = " + v.a + ", b = " + v.b + ", i = 1" }, { et: "t = a + b, a = b, b = t" }, { et: "i = i + 1" }, { karar: true, et: "i > " + v.n + " ?", geri: 2, evet: E(f), hayir: H(f) }, { et: YAZ(f, "b") }, BIT(f)]),
      (v, f) => akis(f, [BAS(f), { et: "n = " + v.N + ", T = 0" }, { et: "T = T + (n mod 10)" }, { et: "n = ⌊n / 10⌋" }, { karar: true, et: "n = 0 ?", geri: 2, evet: E(f), hayir: H(f) }, { et: YAZ(f, "T") }, BIT(f)]),
    ],
    "mat-9-dogruluk-tablosu": [
      (v, f) => tablo(f, false, "p ⇒ q"),
      (v, f) => tablo(f, false, "p ∧ q′"),
      (v, f) => tablo(f, true, "(p ∨ q) ∧ r"),
      (v, f) => tablo(f, true, "p ⇒ (q ∧ r)"),
      (v, f) => tablo(f, false, "p ⇔ q"),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", topic: "mat-mantik", grade: 9, ...t }));

  // ---------- 1) Akış şeması ----------
  add({
    id: "mat-9-akis-semasi", level: 2,
    ...K({ n: { min: 5, max: 20 }, x: "n * (n + 1) / 2", d1: "n * (n - 1) / 2", d2: "(n + 1) * (n + 2) / 2", d3: "n * n", d4: "2 * n" },
      ["d4 != x"],
      T("Şekildeki akış şemasıyla verilen algoritma çalıştırıldığında yazılan S değeri kaçtır?",
        "When the algorithm in the flowchart runs, what value of S is printed?",
        "Welcher Wert von S wird ausgegeben, wenn der Algorithmus im Flussdiagramm ausgeführt wird?"),
      S(["Döngü S'ye sırasıyla 1, 2, …, {n} sayılarını ekler; i = {=n+1} olunca durur.", "S = 1 + 2 + … + {n} = {n} · {=n+1} / 2 = {x}."],
        ["The loop adds 1, 2, …, {n} to S in turn; it stops when i = {=n+1}.", "S = 1 + 2 + … + {n} = {n} · {=n+1} / 2 = {x}."],
        ["Die Schleife addiert nacheinander 1, 2, …, {n} zu S; bei i = {=n+1} hält sie an.", "S = 1 + 2 + … + {n} = {n} · {=n+1} / 2 = {x}."])),
    // Kurgular: ardışık toplam, kuvvet, ikiye katlayarak eşiği geçme, Fibonacci benzeri dizi, rakamlar toplamı
    scenarios: [
      {},
      K({ b: { min: 2, max: 3 }, n: { min: 3, max: 7 }, x: "pow(b, n)", d1: "pow(b, n - 1)", d2: "pow(b, n + 1)", d3: "b * n", d4: "pow(n, b)" },
        ["d4 != x", "d3 != d4"],
        T("Şekildeki akış şemasıyla verilen algoritma çalıştırıldığında yazılan P değeri kaçtır?",
          "When the algorithm in the flowchart runs, what value of P is printed?",
          "Welcher Wert von P wird ausgegeben, wenn der Algorithmus im Flussdiagramm ausgeführt wird?"),
        S(["Döngü {n} kez çalışır; her seferinde P, {b} ile çarpılır.", "P = {b}<sup>{n}</sup> = {x}."],
          ["The loop runs {n} times; each time P is multiplied by {b}.", "P = {b}<sup>{n}</sup> = {x}."],
          ["Die Schleife läuft {n}-mal; jedes Mal wird P mit {b} multipliziert.", "P = {b}<sup>{n}</sup> = {x}."])),
      K({ a: { min: 2, max: 9 }, N: { min: 50, max: 900 }, x: "ceil(log(N / a) / log(2) - 0.0000001)", d1: "x + 1", d2: "x - 1", d3: "floor(N / a / 2)", d4: "x + 2" },
        ["N > 4 * a", "d3 != x", "d3 != d1", "d3 != d4"],
        T("Şekildeki akış şemasıyla verilen algoritmada x her adımda iki katına çıkarılıyor. Algoritma çalıştırıldığında yazılan c değeri kaçtır?",
          "In the algorithm in the flowchart, x is doubled at every step. When it runs, what value of c is printed?",
          "Im Algorithmus des Flussdiagramms wird x bei jedem Schritt verdoppelt. Welcher Wert von c wird ausgegeben?"),
        S(["x sırasıyla {a}, {=2*a}, {=4*a}, … olur; x ≥ {N} olunca durulur.", "{a} · 2<sup>c</sup> ≥ {N} eşitsizliğini sağlayan en küçük c: {x}."],
          ["x becomes {a}, {=2*a}, {=4*a}, … and the loop stops once x ≥ {N}.", "The smallest c with {a} · 2<sup>c</sup> ≥ {N} is {x}."],
          ["x wird {a}, {=2*a}, {=4*a}, …; die Schleife endet, sobald x ≥ {N}.", "Das kleinste c mit {a} · 2<sup>c</sup> ≥ {N} ist {x}."])),
      K({ a: { min: 1, max: 3 }, b: { min: 1, max: 4 }, n: { min: 3, max: 6 }, x: "pick(n - 2, 2 * a + 3 * b, 3 * a + 5 * b, 5 * a + 8 * b, 8 * a + 13 * b)", d1: "pick(n - 2, a + 2 * b, 2 * a + 3 * b, 3 * a + 5 * b, 5 * a + 8 * b)", d2: "pick(n - 2, 3 * a + 5 * b, 5 * a + 8 * b, 8 * a + 13 * b, 13 * a + 21 * b)", d3: "x + 1", d4: "a + b * n" },
        ["d4 != x", "d4 != d1", "d4 != d2", "d4 != d3"],
        T("Şekildeki akış şemasında her adımda a ve b değerleri güncelleniyor. Algoritma çalıştırıldığında yazılan b değeri kaçtır?",
          "In the flowchart, a and b are updated at every step. When the algorithm runs, what value of b is printed?",
          "Im Flussdiagramm werden a und b bei jedem Schritt aktualisiert. Welcher Wert von b wird ausgegeben?"),
        S(["Her adımda yeni b, eski a ile eski b'nin toplamıdır; a eski b olur.", "Adımları {n} kez uygula: b = {x}."],
          ["At every step the new b is the sum of the old a and old b; a becomes the old b.", "Apply the step {n} times: b = {x}."],
          ["Bei jedem Schritt ist das neue b die Summe aus altem a und altem b; a wird zum alten b.", "Den Schritt {n}-mal anwenden: b = {x}."])),
      K({ u: { min: 1, max: 9 }, w: { min: 0, max: 9 }, z: { min: 1, max: 9 }, N: "100 * u + 10 * w + z", x: "u + w + z", d1: "u + w + z + 1", d2: "u * w * z + 1", d3: "N % 10", d4: "u + z" },
        ["d4 != x", "d3 != x", "d2 != x", "d3 != d4"],
        T("Şekildeki akış şemasında n mod 10, n'nin 10'a bölümünden kalanı; ⌊n / 10⌋ ise bölümün tam kısmını gösterir. Algoritma çalıştırıldığında yazılan T değeri kaçtır?",
          "In the flowchart, n mod 10 is the remainder of n divided by 10 and ⌊n / 10⌋ is the whole part of the quotient. When the algorithm runs, what value of T is printed?",
          "Im Flussdiagramm ist n mod 10 der Rest von n geteilt durch 10 und ⌊n / 10⌋ der ganzzahlige Anteil des Quotienten. Welcher Wert von T wird ausgegeben?"),
        S(["Her turda son basamak T'ye eklenir ve silinir.", "{N} için eklenenler: {z}, {w}, {u}.", "T = {x} (rakamlar toplamı)."],
          ["Each round adds the last digit to T and removes it.", "For {N} the digits added are {z}, {w}, {u}.", "T = {x} (the digit sum)."],
          ["In jeder Runde wird die letzte Ziffer zu T addiert und entfernt.", "Für {N} werden {z}, {w}, {u} addiert.", "T = {x} (die Quersumme)."])),
    ],
  });

  // ---------- 2) Doğruluk tablosu ----------
  add({
    id: "mat-9-dogruluk-tablosu", level: 1,
    ...K({ s: { min: 1, max: 4 }, x: "3 * s", d1: "s", d2: "2 * s", d3: "4 * s", d4: "0.5 * s" },
      [],
      T("Şekildeki doğruluk tablosunda 1 doğru, 0 yanlış değeri gösterir. Tablo, son sütunda p ⇒ q önermesinin doğru olduğu her satır {s} puan değerinde olacak şekilde puanlanıyor. Tablonun toplam puanı kaçtır?",
        "In the truth table, 1 means true and 0 means false. Each row in which p ⇒ q is true is worth {s} points. What is the total score of the table?",
        "In der Wahrheitstafel steht 1 für wahr und 0 für falsch. Jede Zeile, in der p ⇒ q wahr ist, zählt {s} Punkte. Wie viele Punkte hat die Tafel insgesamt?"),
      S(["p ⇒ q yalnız p doğru, q yanlış iken yanlıştır.", "Dört satırın üçünde doğru: 3 · {s} = {x}."],
        ["p ⇒ q is false only when p is true and q is false.", "It is true in three of the four rows: 3 · {s} = {x}."],
        ["p ⇒ q ist nur falsch, wenn p wahr und q falsch ist.", "Sie ist in drei der vier Zeilen wahr: 3 · {s} = {x}."])),
    // Kurgular: koşullu, "ve değil", üç önermeli ve-veya, üç önermeli koşullu, çift koşullu
    scenarios: [
      {},
      K({ s: { min: 2, max: 9 }, x: "s", d1: "2 * s", d2: "3 * s", d3: "4 * s", d4: "s + 1" },
        [],
        T("p: \"Hava güneşli\", q: \"Rüzgâr esiyor\" önermeleri veriliyor. Bir yelkenli kulübü yalnız p ∧ q′ doğru olduğunda tekne kiralıyor ve her uygun durum için {s} tekne ayırıyor. Tablodaki dört durumun tamamı için kaç tekne ayrılır? (q′, q'nun değilidir.)",
          "Let p: \"It is sunny\" and q: \"It is windy\". A sailing club rents boats only when p ∧ q′ is true and sets aside {s} boats for each such case. Over all four cases in the table, how many boats are set aside? (q′ is the negation of q.)",
          "Sei p: \"Es ist sonnig\" und q: \"Es ist windig\". Ein Segelclub verleiht Boote nur, wenn p ∧ q′ wahr ist, und hält für jeden solchen Fall {s} Boote bereit. Wie viele Boote sind es über alle vier Fälle der Tafel? (q′ ist die Verneinung von q.)"),
        S(["p ∧ q′ yalnız p doğru ve q yanlış iken doğrudur.", "Bu tek satırdır: 1 · {s} = {x}."],
          ["p ∧ q′ is true only when p is true and q is false.", "That is a single row: 1 · {s} = {x}."],
          ["p ∧ q′ ist nur wahr, wenn p wahr und q falsch ist.", "Das ist eine einzige Zeile: 1 · {s} = {x}."])),
      K({ s: { min: 1, max: 5 }, x: "3 * s", d1: "4 * s", d2: "6 * s", d3: "2 * s", d4: "5 * s" },
        [],
        T("Şekildeki sekiz satırlık doğruluk tablosunda (p ∨ q) ∧ r önermesinin doğru olduğu her satıra {s} puan veriliyor. Tablonun toplam puanı kaçtır?",
          "In the eight-row truth table, each row in which (p ∨ q) ∧ r is true gets {s} points. What is the total?",
          "In der achtzeiligen Wahrheitstafel bekommt jede Zeile, in der (p ∨ q) ∧ r wahr ist, {s} Punkte. Wie viele Punkte sind es insgesamt?"),
        S(["r doğru olan dört satıra bakılır.", "Bunlardan p ∨ q yalnız p ve q ikisi de yanlışken yanlıştır: 3 satır doğru.", "3 · {s} = {x}."],
          ["Look at the four rows where r is true.", "Among them p ∨ q is false only when both p and q are false: 3 rows are true.", "3 · {s} = {x}."],
          ["Betrachte die vier Zeilen, in denen r wahr ist.", "Darunter ist p ∨ q nur falsch, wenn p und q beide falsch sind: 3 Zeilen sind wahr.", "3 · {s} = {x}."])),
      K({ s: { min: 1, max: 4 }, x: "5 * s", d1: "4 * s", d2: "6 * s", d3: "s", d4: "7 * s" },
        [],
        T("Bir güvenlik sisteminin kapısı p ⇒ (q ∧ r) önermesi doğru olduğunda açık kalıyor. Sistem, tablodaki sekiz durumu sırayla birer kez deniyor ve her durum {s} dakika sürüyor. Kapı toplam kaç dakika açık kalır?",
          "A security door stays open whenever p ⇒ (q ∧ r) is true. The system tries the eight cases in the table once each, and each case lasts {s} minutes. For how many minutes in total is the door open?",
          "Eine Sicherheitstür bleibt offen, wenn p ⇒ (q ∧ r) wahr ist. Das System probiert die acht Fälle der Tafel je einmal durch, jeder Fall dauert {s} Minuten. Wie viele Minuten ist die Tür insgesamt offen?"),
        S(["p yanlış olan dört satırda koşullu önerme doğrudur.", "p doğru olan dört satırda yalnız q ∧ r doğruysa doğrudur: 1 satır.", "Toplam 5 satır: 5 · {s} = {x}."],
          ["In the four rows where p is false the conditional is true.", "In the four rows where p is true it is true only if q ∧ r is true: 1 row.", "5 rows in total: 5 · {s} = {x}."],
          ["In den vier Zeilen mit falschem p ist die Implikation wahr.", "In den vier Zeilen mit wahrem p nur, wenn q ∧ r wahr ist: 1 Zeile.", "Insgesamt 5 Zeilen: 5 · {s} = {x}."])),
      K({ s: { min: 2, max: 9 }, x: "2 * s", d1: "s", d2: "3 * s", d3: "4 * s", d4: "2 * s + 1" },
        [],
        T("İki oyuncunun cevapları p ve q önermeleriyle gösteriliyor. Cevaplar uyuştuğunda, yani p ⇔ q doğru olduğunda, oyunculara {s} jeton veriliyor. Tablodaki dört durum birer kez oynanırsa toplam kaç jeton verilir?",
          "Two players' answers are the statements p and q. When the answers match, that is when p ⇔ q is true, the players get {s} tokens. If each of the four cases in the table is played once, how many tokens are given in total?",
          "Die Antworten zweier Spieler sind die Aussagen p und q. Stimmen sie überein, also wenn p ⇔ q wahr ist, erhalten die Spieler {s} Chips. Wird jeder der vier Fälle der Tafel einmal gespielt, wie viele Chips gibt es insgesamt?"),
        S(["p ⇔ q, p ile q aynı doğruluk değerine sahipken doğrudur.", "İkisi de doğru ya da ikisi de yanlış: 2 satır, 2 · {s} = {x}."],
          ["p ⇔ q is true when p and q have the same truth value.", "Both true or both false: 2 rows, 2 · {s} = {x}."],
          ["p ⇔ q ist wahr, wenn p und q denselben Wahrheitswert haben.", "Beide wahr oder beide falsch: 2 Zeilen, 2 · {s} = {x}."])),
    ],
  });
})();
