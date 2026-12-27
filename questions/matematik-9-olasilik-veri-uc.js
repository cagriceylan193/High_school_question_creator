// MATEMATİK · 9. sınıf (#306): iki aşamalı olasılık, temel olasılık okuma ve "oyun adil mi?" açık uçlu soruları.
// Her kalıpta 5 kurgu, her kurgunun kendi şekli vardır. Metinler bu proje için özgün yazılmıştır;
// tools/solvers-matematik-9-olasilik-veri-uc.js örnek uzayı tek tek sayarak yeniden hesaplar.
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
  const K = (vars, where, text, steps) => ({ vars, where: [...ANS.map((v) => `${v} > 0`), ...ANS.map((v) => `${v} < 1`), ...distinct(ANS), ...where], answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"], text, steps });
  const L = (f, tr, en, de) => f.t({ tr, en, de });
  const add = (t, figs) => { t.figure = figs[0]; (t.scenarios || []).forEach((sc, i) => { if (i) sc.figure = figs[i]; }); return QB.add({ subject: "matematik", grade: 9, ...t }); };
  const yaz = (f, x, y, s, o) => f.text(x, y, s, { size: 12, halo: true, ...(o || {}) });
  const kirmizi = (f) => L(f, "K", "R", "R"), mavi = (f) => L(f, "M", "B", "B"), sari = (f) => L(f, "S", "Y", "G"), yesil = (f) => L(f, "Y", "G", "G");
  // eş dilimli çark; etiketler dilim sırasıyla
  const cark = (f, s, cx, cy, r, et, size = 13) => {
    s.add(f.circle(cx, cy, r, "obj"));
    et.forEach((h, i) => {
      const t = (2 * Math.PI * i) / et.length - Math.PI / 2, m = t + Math.PI / et.length;
      s.add(f.line(cx, cy, cx + r * Math.cos(t), cy + r * Math.sin(t), "ln"), f.text(cx + 0.74 * r * Math.cos(m), cy + 0.74 * r * Math.sin(m), h, { size, cls: "b" }));
    });
    s.add(f.circle(cx, cy, 4, "dot"), f.arrow(cx, cy - r - 16, cx, cy - r + 6, "ln", 9));
  };
  // torba: harfli bilyeler
  const bilyeler = (f, s, x, y, liste, sut) => liste.forEach(([h, cls], i) => {
    const cx = x + (i % sut) * 27, cy = y + Math.floor(i / sut) * 25;
    s.add(f.circle(cx, cy, 11, cls), f.circle(cx, cy, 11, "ln"), f.text(cx, cy, h, { size: 11, cls: "b" }));
  });
  const tablo = (f, s, x, y, genis, h, satirlar) => satirlar.forEach((r, i) => {
    let xx = x;
    r.forEach((c, j) => { s.add(f.rect(xx, y + i * h, genis[j], h, i ? "ln" : "obj"), yaz(f, xx + genis[j] / 2, y + i * h + h / 2, String(c), { size: 11, cls: i ? "" : "b" })); xx += genis[j]; });
  });
  const kutu = (f, s, x, y, w, h, metin, cls) => { s.add(f.rect(x, y, w, h, cls || "obj", 8), yaz(f, x + w / 2, y + h / 2, metin, { cls: "b" })); };

  // ---------- 1) Zor: iki aşamalı olasılık ----------
  add({
    id: "mat-9-olasilik-zor-iki", topic: "mat-olasilik", level: 3, kesir: true,
    // k1: bilinmeyen sayıda top, sonra ekleme
    ...K({ a: { min: 1, max: 5 }, b: { min: 3, max: 9 }, t: { min: 2, max: 5 }, e: { min: 2, max: 9 }, m: "(b - a) * t", x: "a * t / (b * t + e)", d1: "a / b", d2: "a * t / (m + e)", d3: "a / (b + e)", d4: "(a * t + e) / (b * t + e)" }, ["a < b", "gcd(a, b) == 1", "m <= 16", "m >= 3"],
      T("Bir torbada {m} mavi bilye ile sayısı bilinmeyen kırmızı bilyeler vardır (şekil). Torbadan rastgele çekilen bir bilyenin kırmızı olma olasılığı {a}/{b} olarak veriliyor. Torbaya {e} mavi bilye daha atılırsa kırmızı bilye çekme olasılığı kaç olur?",
        "A bag holds {m} blue marbles and an unknown number of red marbles (figure). The probability of drawing a red marble is {a}/{b}. If {e} more blue marbles are put in, what is the probability of drawing a red one?",
        "In einem Beutel sind {m} blaue Kugeln und eine unbekannte Anzahl roter Kugeln (Abbildung). Die Wahrscheinlichkeit für Rot ist {a}/{b}. Kommen {e} blaue Kugeln hinzu: Wie groß ist dann die Wahrscheinlichkeit für Rot?"),
      T(["Mavi bilyelerin olasılığı 1 − {a}/{b} = {=b-a}/{b}; toplam {m} ÷ {=b-a} · {b} = {=b*t} bilyedir.", "Kırmızı sayısı {=b*t} − {m} = {=a*t}.", "Ekleme sonrası toplam {=b*t+e}; olasılık {x:k}."],
        ["Blue has probability 1 − {a}/{b} = {=b-a}/{b}, so there are {m} ÷ {=b-a} · {b} = {=b*t} marbles.", "Red marbles: {=b*t} − {m} = {=a*t}.", "After adding there are {=b*t+e}; probability {x:k}."],
        ["Blau hat die Wahrscheinlichkeit 1 − {a}/{b} = {=b-a}/{b}, also sind es {m} ÷ {=b-a} · {b} = {=b*t} Kugeln.", "Rote Kugeln: {=b*t} − {m} = {=a*t}.", "Danach sind es {=b*t+e}; Wahrscheinlichkeit {x:k}."])),
    scenarios: [
      {},
      // k2: çark iki kez, en az biri (tümleyen)
      K({ n: { min: 5, max: 14 }, g: { min: 1, max: 6 }, x: "1 - (n - g) * (n - g) / (n * n)", d1: "2 * g / n", d2: "g * g / (n * n)", d3: "(n - g) * (n - g) / (n * n)", d4: "2 * g * (n - g) / (n * n)" }, ["2 * g < n"],
        T("Şekildeki çark {n} eş dilime ayrılmıştır; yeşil dilimler Y ile gösterilmiştir. Çark art arda iki kez çevriliyor. Okun en az bir kez yeşil dilimde durma olasılığı kaçtır?",
          "The spinner shown has {n} equal sectors; the green ones are marked G. It is spun twice. What is the probability that the pointer stops on green at least once?",
          "Das abgebildete Glücksrad hat {n} gleich große Felder; die grünen sind mit G markiert. Es wird zweimal gedreht. Wie groß ist die Wahrscheinlichkeit, mindestens einmal Grün zu treffen?"),
        T(["Yeşil olmayan dilim sayısı {n} − {g} = {=n-g}.", "İki çevirmede hiç yeşil gelmeme olasılığı ({=n-g}/{n}) · ({=n-g}/{n}).", "En az bir kez yeşil: 1 − {=(n-g)*(n-g)}/{=n*n} = {x:k}."],
          ["Sectors that are not green: {n} − {g} = {=n-g}.", "No green in two spins: ({=n-g}/{n}) · ({=n-g}/{n}).", "At least one green: 1 − {=(n-g)*(n-g)}/{=n*n} = {x:k}."],
          ["Nicht grüne Felder: {n} − {g} = {=n-g}.", "Zweimal kein Grün: ({=n-g}/{n}) · ({=n-g}/{n}).", "Mindestens einmal Grün: 1 − {=(n-g)*(n-g)}/{=n*n} = {x:k}."])),
      // k3: deneysel - teorik fark
      K({ f1: { min: 6, max: 14 }, f2: { min: 6, max: 14 }, f3: { min: 6, max: 14 }, f4: { min: 6, max: 14 }, f5: { min: 6, max: 14 }, f6: "60 - f1 - f2 - f3 - f4 - f5", A: "f2 + f3 + f5", x: "abs(A / 60 - 1 / 2)", d1: "A / 60", d2: "abs((f1 + f3 + f5) / 60 - 1 / 2)", d3: "abs(A / 60 - 1 / 3)", d4: "abs((A + f1) / 60 - 1 / 2)" }, ["f6 >= 6", "f6 <= 14"],
        T("Hilesiz bir zar 60 kez atılmış, sonuçlar tabloya yazılmıştır. Bu deneye göre asal sayı gelmesinin deneysel olasılığı ile teorik olasılığı arasındaki farkın mutlak değeri kaçtır?",
          "A fair die was rolled 60 times; the results are in the table. What is the absolute difference between the experimental and the theoretical probability of rolling a prime number?",
          "Ein fairer Würfel wurde 60-mal geworfen; die Ergebnisse stehen in der Tabelle. Wie groß ist der Betrag der Differenz zwischen der relativen Häufigkeit und der theoretischen Wahrscheinlichkeit für eine Primzahl?"),
        T(["Zardaki asal sayılar 2, 3, 5: {f2} + {f3} + {f5} = {A} kez; deneysel olasılık {A}/60.", "Teorik olasılık 3/6 = 1/2 = 30/60.", "Fark: |{A} − 30| / 60 = {x:k}."],
          ["The primes on a die are 2, 3, 5: {f2} + {f3} + {f5} = {A} times; experimental probability {A}/60.", "Theoretical probability 3/6 = 1/2 = 30/60.", "Difference: |{A} − 30| / 60 = {x:k}."],
          ["Primzahlen auf dem Würfel sind 2, 3, 5: {f2} + {f3} + {f5} = {A}-mal; relative Häufigkeit {A}/60.", "Theoretisch 3/6 = 1/2 = 30/60.", "Differenz: |{A} − 30| / 60 = {x:k}."])),
      // k4: iki kart kutusundan iki basamaklı sayı, birleşim (tümleyenle)
      K({ m: { min: 4, max: 8 }, n: { min: 3, max: 8 }, t: { min: 1, max: 5 }, tek: "floor((n + 1) / 2)", x: "1 - t * tek / (m * n)", d1: "(n - tek) / n", d2: "(m - t) / m", d3: "(m - t) * (n - tek) / (m * n)", d4: "t * tek / (m * n)" }, ["t <= m - 2"],
        T("Birinci kutuda 1 sayısından {m} sayısına, ikinci kutuda 1 sayısından {n} sayısına kadar numaralanmış kartlar vardır (şekil). Her kutudan rastgele birer kart çekiliyor; birinci kart onlar basamağı, ikinci kart birler basamağı olarak yazılıyor. Oluşan sayının çift olma ya da onlar basamağının {t} sayısından büyük olma olasılığı kaçtır?",
          "Box 1 holds cards numbered 1 to {m}, box 2 cards numbered 1 to {n} (figure). One card is drawn from each; the first gives the tens digit, the second the units digit. What is the probability that the number is even or its tens digit is greater than {t}?",
          "Kiste 1 enthält Karten von 1 bis {m}, Kiste 2 Karten von 1 bis {n} (Abbildung). Aus jeder wird eine Karte gezogen; die erste ist die Zehner-, die zweite die Einerziffer. Wie groß ist die Wahrscheinlichkeit, dass die Zahl gerade ist oder ihre Zehnerziffer größer als {t} ist?"),
        T(["Örnek uzayda {m} · {n} = {=m*n} sayı vardır.", "İstenmeyen: sayı tek ({tek} birler kartı) ve onlar basamağı en çok {t}: {t} · {tek} = {=t*tek} sayı.", "Olasılık 1 − {=t*tek}/{=m*n} = {x:k}."],
          ["The sample space has {m} · {n} = {=m*n} numbers.", "Unwanted: odd ({tek} units cards) and tens digit at most {t}: {t} · {tek} = {=t*tek} numbers.", "Probability 1 − {=t*tek}/{=m*n} = {x:k}."],
          ["Der Ergebnisraum hat {m} · {n} = {=m*n} Zahlen.", "Unerwünscht: ungerade ({tek} Einerkarten) und Zehnerziffer höchstens {t}: {t} · {tek} = {=t*tek} Zahlen.", "Wahrscheinlichkeit 1 − {=t*tek}/{=m*n} = {x:k}."])),
      // k5: deneyden kırmızı sayısını tahmin, sonra mavi çıkarma
      K({ n: { values: [12, 15, 16, 18, 20, 24, 25, 30] }, N: { values: [60, 80, 100, 120, 150, 200] }, r: { min: 3, max: 14 }, Kk: "r * N / n", e: { min: 2, max: 8 }, x: "r / (n - e)", d1: "r / n", d2: "(r - e) / (n - e)", d3: "(n - e - r) / (n - e)", d4: "Kk / (N - e)" }, ["r * N % n == 0", "n - r > e", "r > e"],
        T("Bir torbada toplam {n} bilye vardır; bilyeler yalnız kırmızı ve mavidir (şekil). Her seferinde bilye geri konarak {N} çekiliş yapılmış, {Kk} kez kırmızı gelmiştir. Kırmızı bilye sayısı bu sonuca göre tahmin ediliyor. Torbadan {e} mavi bilye çıkarılırsa kırmızı bilye çekme olasılığının tahmini kaç olur?",
          "A bag holds {n} marbles, all red or blue (figure). In {N} draws with replacement, red came up {Kk} times. The number of red marbles is estimated from this result. If {e} blue marbles are removed, what is the estimated probability of drawing red?",
          "In einem Beutel sind {n} Kugeln, nur rote und blaue (Abbildung). Bei {N} Ziehungen mit Zurücklegen kam {Kk}-mal Rot. Daraus wird die Anzahl der roten Kugeln geschätzt. Werden {e} blaue Kugeln entfernt: Wie groß ist die geschätzte Wahrscheinlichkeit für Rot?"),
        T(["Kırmızının deneysel olasılığı {Kk}/{N}; tahmini kırmızı sayısı {n} · {Kk} ÷ {N} = {r}.", "{e} mavi çıkınca torbada {n} − {e} = {=n-e} bilye kalır.", "Kırmızı çekme olasılığı {x:k}."],
          ["Experimental probability of red {Kk}/{N}; estimated red marbles {n} · {Kk} ÷ {N} = {r}.", "After removing {e} blue there are {n} − {e} = {=n-e} marbles.", "Probability of red {x:k}."],
          ["Relative Häufigkeit von Rot {Kk}/{N}; geschätzte rote Kugeln {n} · {Kk} ÷ {N} = {r}.", "Ohne {e} blaue bleiben {n} − {e} = {=n-e} Kugeln.", "Wahrscheinlichkeit für Rot {x:k}."])),
    ],
  }, [
    (v, f) => { const s = f.svg(320, 150); s.add(f.rect(14, 10, 292, 132, "ln", 14), f.rect(214, 40, 70, 70, "obj", 10), yaz(f, 249, 64, "?", { size: 20, cls: "b" }), yaz(f, 249, 92, kirmizi(f), { cls: "b" }));
      bilyeler(f, s, 40, 34, Array(v.m).fill([mavi(f), "liq"]), 6); return s; },
    (v, f) => { const s = f.svg(320, 200); const n = v.n, g = v.g; const yes = Array.from({ length: g }, (_, j) => Math.floor((j * n) / g));
      cark(f, s, 160, 108, 84, Array.from({ length: n }, (_, i) => (yes.includes(i) ? yesil(f) : "")), 13); return s; },
    (v, f) => { const s = f.svg(320, 70); tablo(f, s, 9, 8, [80, 37, 37, 37, 37, 37, 37], 26, [[L(f, "sayı", "number", "Zahl"), 1, 2, 3, 4, 5, 6], [L(f, "kaç kez", "times", "Anzahl"), v.f1, v.f2, v.f3, v.f4, v.f5, v.f6]]); return s; },
    (v, f) => { const s = f.svg(320, 132);
      [[8, v.m, 1], [166, v.n, 2]].forEach(([x, k, no]) => { s.add(f.rect(x, 6, 146, 100, "ln", 10), yaz(f, x + 73, 120, L(f, no + ". kutu", "box " + no, "Kiste " + no), { cls: "b" }));
        for (let i = 0; i < k; i++) kutu(f, s, x + 9 + (i % 4) * 33, 14 + Math.floor(i / 4) * 44, 28, 36, f.n(i + 1), "liq"); });
      return s; },
    (v, f) => { const s = f.svg(320, 132); s.add(f.rect(14, 8, 292, 90, "ln", 14));
      for (let i = 0; i < v.n; i++) s.add(f.circle(34 + (i % 10) * 28, 27 + Math.floor(i / 10) * 26, 11, "obj"), yaz(f, 34 + (i % 10) * 28, 27 + Math.floor(i / 10) * 26, "?", { size: 11 }));
      s.add(yaz(f, 160, 112, L(f, v.N + " çekilişte " + v.Kk + " kez " + kirmizi(f), v.Kk + " × " + kirmizi(f) + " in " + v.N + " draws", v.Kk + " × " + kirmizi(f) + " in " + v.N + " Ziehungen"), { cls: "b" }));
      return s; },
  ]);

  // ---------- 2) Kolay: tek adımlı olasılık okuma ----------
  add({
    id: "mat-9-olasilik-kolay-iki", topic: "mat-olasilik", level: 1, kesir: true,
    ...K({ n: { min: 7, max: 19 }, d: { min: 2, max: 5 }, c: "floor(n / d)", x: "c / n", d1: "(n - c) / n", d2: "c / (n - c)", d3: "1 / d", d4: "d / n" }, ["n % d != 0"],
      T("Şekildeki çark, 1 sayısından {n} sayısına kadar numaralanmış {n} eş dilime ayrılmıştır. Çark bir kez çevrildiğinde okun {d} ile tam bölünen bir sayıda durma olasılığı kaçtır?",
        "The spinner shown has {n} equal sectors numbered 1 to {n}. It is spun once. What is the probability that the pointer stops on a number divisible by {d}?",
        "Das abgebildete Glücksrad hat {n} gleich große Felder mit den Zahlen 1 bis {n}. Es wird einmal gedreht. Wie groß ist die Wahrscheinlichkeit für eine durch {d} teilbare Zahl?"),
      T(["Bir dilimde durma sayısı {n} eş olasıdır.", "{d} ile bölünen sayıların adedi {c}.", "Olasılık uygun/tüm oranıdır: {x:k}."],
        ["The {n} sectors are equally likely.", "There are {c} numbers divisible by {d}.", "Probability = favourable/all: {x:k}."],
        ["Alle {n} Felder sind gleich wahrscheinlich.", "Durch {d} teilbar sind {c} Zahlen.", "Wahrscheinlichkeit günstig/alle: {x:k}."])),
    scenarios: [
      {},
      K({ f1: { min: 1, max: 9 }, f2: { min: 1, max: 9 }, f3: { min: 1, max: 9 }, f4: { min: 1, max: 9 }, f5: { min: 1, max: 9 }, f6: { min: 1, max: 9 }, t: { min: 3, max: 7 },
          c: "(f1 > t) + (f2 > t) + (f3 > t) + (f4 > t) + (f5 > t) + (f6 > t)", ge: "(f1 >= t) + (f2 >= t) + (f3 >= t) + (f4 >= t) + (f5 >= t) + (f6 >= t)", x: "c / 6", d1: "(6 - c) / 6", d2: "c / (6 - c)", d3: "ge / 6", d4: "(9 - t) / 9" }, [],
        T("Bir zarın açınımında yüzlerine yazılan sayılar şekildeki gibidir. Bu zar bir kez atıldığında üste gelen sayının {t} sayısından büyük olma olasılığı kaçtır?",
          "The figure shows the net of a die with a number on each face. The die is rolled once. What is the probability that the number on top is greater than {t}?",
          "Die Abbildung zeigt das Netz eines Würfels mit einer Zahl auf jeder Fläche. Er wird einmal geworfen. Wie groß ist die Wahrscheinlichkeit für eine Zahl größer als {t}?"),
        T(["Altı yüzün her biri eş olasıdır.", "{t} sayısından büyük yazan yüz sayısı {c}.", "Olasılık uygun/tüm oranıdır: {x:k}."],
          ["All six faces are equally likely.", "{c} faces show a number greater than {t}.", "Probability = favourable/all: {x:k}."],
          ["Alle sechs Flächen sind gleich wahrscheinlich.", "{c} Flächen zeigen eine Zahl größer als {t}.", "Wahrscheinlichkeit günstig/alle: {x:k}."])),
      K({ a: { min: 2, max: 6 }, b: { min: 2, max: 6 }, c: { min: 2, max: 6 }, n: "a + b + c", x: "b / n", d1: "b / (a + c)", d2: "1 / 3", d3: "(a + c) / n", d4: "a / n" }, [],
        T("Ters çevrilip karıştırılan kartların ön yüzleri şekildeki gibidir. Rastgele seçilen bir kartın üçgen resimli olma olasılığı kaçtır?",
          "The front faces of the cards, which are then turned over and shuffled, are shown. What is the probability that a randomly chosen card shows a triangle?",
          "Die Vorderseiten der Karten, die dann umgedreht und gemischt werden, sind abgebildet. Wie groß ist die Wahrscheinlichkeit, eine Karte mit Dreieck zu ziehen?"),
        T(["Kart sayısı {a} + {b} + {c} = {n}.", "Üçgen resimli kart sayısı {b}.", "Olasılık uygun/tüm oranıdır: {x:k}."],
          ["There are {a} + {b} + {c} = {n} cards.", "{b} cards show a triangle.", "Probability = favourable/all: {x:k}."],
          ["Es sind {a} + {b} + {c} = {n} Karten.", "{b} Karten zeigen ein Dreieck.", "Wahrscheinlichkeit günstig/alle: {x:k}."])),
      K({ k: { min: 2, max: 7 }, s: { min: 2, max: 6 }, m: { min: 2, max: 8 }, n: "k + s + m", x: "(k + s) / n", d1: "k / n", d2: "s / n", d3: "m / n", d4: "k * s / (n * n)" }, [],
        T("Bir torbada şekildeki gibi kırmızı (K), sarı (S) ve mavi (M) bilyeler vardır. Rastgele çekilen bir bilyenin kırmızı ya da sarı olma olasılığı kaçtır?",
          "A bag holds red (R), yellow (Y) and blue (B) marbles as shown. What is the probability that a randomly drawn marble is red or yellow?",
          "In einem Beutel liegen rote (R), gelbe (G) und blaue (B) Kugeln wie abgebildet. Wie groß ist die Wahrscheinlichkeit, eine rote oder gelbe Kugel zu ziehen?"),
        T(["Bilye sayısı {k} + {s} + {m} = {n}.", "Kırmızı ya da sarı bilye sayısı {k} + {s} = {=k+s}.", "Olasılık uygun/tüm oranıdır: {x:k}."],
          ["There are {k} + {s} + {m} = {n} marbles.", "Red or yellow: {k} + {s} = {=k+s}.", "Probability = favourable/all: {x:k}."],
          ["Es sind {k} + {s} + {m} = {n} Kugeln.", "Rot oder gelb: {k} + {s} = {=k+s}.", "Wahrscheinlichkeit günstig/alle: {x:k}."])),
      K({ a: { min: 4, max: 14 }, b: { min: 3, max: 16 }, c: { min: 3, max: 15 }, d: { min: 2, max: 9 }, n: "a + b + c + d", x: "b / n", d1: "b / (n - b)", d2: "1 / 4", d3: "(n - b) / n", d4: "a / n" }, ["a != b"],
        T("Bir sınıftaki öğrencilerin okula ulaşım biçimleri tabloda verilmiştir. Bu sınıftan rastgele seçilen bir öğrencinin okula servisle gelme olasılığı kaçtır?",
          "The table shows how the students of a class get to school. A student is chosen at random. What is the probability that this student comes by school bus?",
          "Die Tabelle zeigt, wie die Schüler einer Klasse zur Schule kommen. Ein Schüler wird zufällig gewählt. Wie groß ist die Wahrscheinlichkeit, dass er mit dem Schulbus kommt?"),
        T(["Öğrenci sayısı {a} + {b} + {c} + {d} = {n}.", "Servisle gelen {b} öğrencidir.", "Olasılık uygun/tüm oranıdır: {x:k}."],
          ["There are {a} + {b} + {c} + {d} = {n} students.", "{b} of them take the school bus.", "Probability = favourable/all: {x:k}."],
          ["Es sind {a} + {b} + {c} + {d} = {n} Schüler.", "{b} kommen mit dem Schulbus.", "Wahrscheinlichkeit günstig/alle: {x:k}."])),
    ],
  }, [
    (v, f) => { const s = f.svg(320, 204); cark(f, s, 160, 112, 86, Array.from({ length: v.n }, (_, i) => f.n(i + 1)), 12); return s; },
    (v, f) => { const s = f.svg(320, 150), a = 46, p = [[0, 1], [1, 0], [1, 1], [1, 2], [2, 1], [3, 1]], l = [v.f1, v.f2, v.f3, v.f4, v.f5, v.f6];
      p.forEach(([x, y], i) => s.add(f.rect(68 + a * x, 6 + a * y, a, a, "obj"), yaz(f, 68 + a * x + a / 2, 6 + a * y + a / 2, f.n(l[i]), { size: 17, cls: "b" }))); return s; },
    (v, f) => { const liste = [...Array(v.a).fill(0), ...Array(v.b).fill(1), ...Array(v.c).fill(2)];
      const sira = liste.map((_, i) => liste[(i * 7 + 3) % liste.length]);
      if (new Set(liste.map((_, i) => (i * 7 + 3) % liste.length)).size !== liste.length) sira.splice(0, sira.length, ...liste.map((_, i) => liste[(i * 5 + 2) % liste.length]));
      if ([0, 1, 2].some((k) => sira.filter((t) => t === k).length !== [v.a, v.b, v.c][k])) sira.splice(0, sira.length, ...liste);
      const s = f.svg(320, 8 + 52 * Math.ceil(sira.length / 6));
      sira.forEach((t, i) => { const x = 14 + (i % 6) * 50, y = 6 + Math.floor(i / 6) * 52, cx = x + 21, cy = y + 23; s.add(f.rect(x, y, 42, 46, "ln", 6));
        if (t === 0) s.add(f.rect(cx - 11, cy - 11, 22, 22, "liq"));
        else if (t === 1) s.add(f.poly([[cx, cy - 13], [cx - 13, cy + 11], [cx + 13, cy + 11]], "liq"));
        else s.add(f.circle(cx, cy, 12, "liq")); });
      return s; },
    (v, f) => { const s = f.svg(320, 112); s.add(f.rect(14, 6, 292, 100, "ln", 14));
      bilyeler(f, s, 38, 28, [...Array(v.k).fill([kirmizi(f), "liq2"]), ...Array(v.s).fill([sari(f), "obj"]), ...Array(v.m).fill([mavi(f), "liq"])], 10); return s; },
    (v, f) => { const s = f.svg(320, 68); tablo(f, s, 6, 8, [68, 60, 60, 60, 60], 26, [[L(f, "ulaşım", "travel", "Weg"), L(f, "yürüyen", "on foot", "zu Fuß"), L(f, "servis", "school bus", "Schulbus"), L(f, "otobüs", "bus", "Bus"), L(f, "bisiklet", "bike", "Rad")], [L(f, "kişi", "students", "Anzahl"), v.a, v.b, v.c, v.d]]); return s; },
  ]);

  // ---------- 3) Açık uçlu: oyun adil mi? ----------
  const num = (points, answer, text, solution, extra) => ({ kind: "number", points, unit: "", answer, kesir: undefined, decimals: undefined, text: T(...text), solution: T(...solution), partial: undefined, model: undefined, rubric: undefined, ...(extra || {}) });
  const metin = (text, model, rubric) => ({ kind: "text", points: undefined, unit: undefined, answer: undefined, kesir: undefined, decimals: undefined, text: T(...text), solution: undefined, partial: undefined, model: T(...model), rubric: rubric.map((r) => ({ points: 1, text: T(...r) })) });
  const SON = ["Aşağıdaki soruları cevaplayınız.", "Answer the questions below.", "Beantworte die folgenden Fragen."];
  const gir = (tr, en, de) => T(tr + " " + SON[0], en + " " + SON[1], de + " " + SON[2]);
  const KS = { kesir: true };

  const OY = [
    // k1: iki zar toplamı
    { vars: { n: { values: [4, 6, 8, 10, 12] }, t: { min: 6, max: 20 }, A: "(2 * n - t + 1) * (2 * n - t + 2) / 2", B: "n * n - A" }, where: ["t >= n + 2", "t <= 2 * n - 2"],
      text: gir("Ali ile Banu, yüzleri 1 sayısından {n} sayısına kadar numaralanmış iki zarı birlikte atıyor (şekil: örnek uzay tablosu). Üste gelen sayıların toplamı en az {t} olursa Ali, {t} sayısından küçük olursa Banu puan alıyor.",
        "Ali and Banu roll two dice numbered 1 to {n} (figure: sample space table). If the sum is at least {t}, Ali scores; if it is less than {t}, Banu scores.",
        "Ali und Banu werfen zwei Würfel mit den Zahlen 1 bis {n} (Abbildung: Ergebnistabelle). Ist die Summe mindestens {t}, bekommt Ali einen Punkt, ist sie kleiner als {t}, bekommt Banu einen Punkt."),
      parts: [
        num(1, "n * n", ["Örnek uzayda kaç farklı sonuç vardır?", "How many outcomes does the sample space have?", "Wie viele Ergebnisse hat der Ergebnisraum?"],
          ["{n} · {n} = {=n*n} sıralı ikili vardır.", "There are {n} · {n} = {=n*n} ordered pairs.", "Es gibt {n} · {n} = {=n*n} geordnete Paare."]),
        num(2, "A", ["Kaç sonuçta Ali puan alır?", "In how many outcomes does Ali score?", "Bei wie vielen Ergebnissen punktet Ali?"],
          ["Toplamı {t} ile {=2*n} arasında olan ikili sayısı 1 + 2 + … + {=2*n-t+1} = {A}.", "Pairs with sum from {t} to {=2*n}: 1 + 2 + … + {=2*n-t+1} = {A}.", "Paare mit Summe von {t} bis {=2*n}: 1 + 2 + … + {=2*n-t+1} = {A}."]),
        num(2, "A / (n * n)", ["Ali'nin puan alma olasılığı kaçtır?", "What is the probability that Ali scores?", "Wie groß ist die Wahrscheinlichkeit, dass Ali punktet?"],
          ["{A}/{=n*n}.", "{A}/{=n*n}.", "{A}/{=n*n}."], KS),
        metin(["Oyun adil midir? Gerekçenizle açıklayınız; adil değilse hangi oyuncunun avantajlı olduğunu belirtiniz.", "Is the game fair? Justify; if not, say which player has the advantage.", "Ist das Spiel fair? Begründe; falls nicht, nenne den bevorzugten Spieler."],
          ["Ali {A} sonuçta, Banu {=n*n} − {A} = {B} sonuçta puan alır. Olasılıklar eşit olmadığından oyun adil değildir; {if:A > B|Ali|Banu} avantajlıdır. Adil olması için iki oyuncuya da {=n*n/2} sonuç düşmelidir.",
            "Ali scores in {A} outcomes, Banu in {=n*n} − {A} = {B}. The probabilities differ, so the game is not fair; {if:A > B|Ali|Banu} has the advantage. Fairness needs {=n*n/2} outcomes each.",
            "Ali punktet bei {A} Ergebnissen, Banu bei {=n*n} − {A} = {B}. Die Wahrscheinlichkeiten sind verschieden, das Spiel ist nicht fair; {if:A > B|Ali|Banu} ist im Vorteil. Fair wäre je {=n*n/2} Ergebnisse."],
          [["Banu'nun sonuç sayısını {B} olarak bulur.", "Finds Banu's {B} outcomes.", "Findet Banus {B} Ergebnisse."], ["İki olasılığı karşılaştırıp adil olmadığını ve avantajlı oyuncuyu söyler.", "Compares the probabilities and names the favoured player.", "Vergleicht die Wahrscheinlichkeiten und nennt den bevorzugten Spieler."]]),
      ] },
    // k2: çark ve puanlar
    { vars: { r: { min: 2, max: 7 }, m: { min: 2, max: 9 }, p: { min: 2, max: 9 }, q: { min: 2, max: 9 }, k: { min: 3, max: 8 }, n: "r + m", N: "k * n" }, where: ["r != m", "r * p != m * q", "n <= 12"],
      text: gir("Ece ile Can {n} eş dilimli şekildeki çarkı çeviriyor. Ok kırmızı (K) dilimde durursa Ece {p} puan, mavi (M) dilimde durursa Can {q} puan alıyor.",
        "Ece and Can spin the wheel shown with {n} equal sectors. If it stops on red (R), Ece gets {p} points; on blue (B), Can gets {q} points.",
        "Ece und Can drehen das abgebildete Rad mit {n} gleich großen Feldern. Bei Rot (R) erhält Ece {p} Punkte, bei Blau (B) erhält Can {q} Punkte."),
      parts: [
        num(1, "r / n", ["Okun kırmızı dilimde durma olasılığı kaçtır?", "What is the probability of red?", "Wie groß ist die Wahrscheinlichkeit für Rot?"],
          ["{r}/{n}.", "{r}/{n}.", "{r}/{n}."], KS),
        num(1, "r * k", ["Çark {N} kez çevrilirse okun kırmızıda kaç kez durması beklenir?", "If the wheel is spun {N} times, how many reds are expected?", "Wie oft ist bei {N} Drehungen Rot zu erwarten?"],
          ["{N} · {r}/{n} = {=r*k}.", "{N} · {r}/{n} = {=r*k}.", "{N} · {r}/{n} = {=r*k}."]),
        num(2, "r * k * p", ["{N} çevirmede Ece'nin beklenen toplam puanı kaçtır?", "What is Ece's expected total score in {N} spins?", "Wie viele Punkte erwartet Ece bei {N} Drehungen?"],
          ["{=r*k} kırmızı · {p} puan = {=r*k*p}.", "{=r*k} reds · {p} points = {=r*k*p}.", "{=r*k} mal Rot · {p} Punkte = {=r*k*p}."]),
        num(2, "m * k * q", ["{N} çevirmede Can'ın beklenen toplam puanı kaçtır?", "What is Can's expected total score in {N} spins?", "Wie viele Punkte erwartet Can bei {N} Drehungen?"],
          ["Mavi {N} · {m}/{n} = {=m*k} kez beklenir; {=m*k} · {q} = {=m*k*q}.", "Blue is expected {N} · {m}/{n} = {=m*k} times; {=m*k} · {q} = {=m*k*q}.", "Blau ist {N} · {m}/{n} = {=m*k}-mal zu erwarten; {=m*k} · {q} = {=m*k*q}."]),
        metin(["Bu puanlama adil midir? Açıklayınız ve gerçek bir oyunda sonuçların beklenenden neden farklı çıkabileceğini belirtiniz.", "Is this scoring fair? Explain, and say why the results of a real game may differ from the expected ones.", "Ist diese Punktevergabe fair? Erkläre und sage, warum ein echtes Spiel von der Erwartung abweichen kann."],
          ["Beklenen puanlar Ece için {=r*k*p}, Can için {=m*k*q} olduğundan oyun adil değildir; {if:r*p > m*q|Ece|Can} avantajlıdır. Beklenen değer teorik olasılıktan bulunur; sınırlı sayıda çevirmede deneysel sonuçlar rastlantı nedeniyle farklı olabilir, çevirme sayısı arttıkça teorik değere yaklaşır.",
            "Expected scores are {=r*k*p} for Ece and {=m*k*q} for Can, so the game is not fair; {if:r*p > m*q|Ece|Can} has the advantage. In a limited number of spins results vary by chance and approach the theoretical value as the number of spins grows.",
            "Erwartet werden {=r*k*p} Punkte für Ece und {=m*k*q} für Can, also ist das Spiel nicht fair; {if:r*p > m*q|Ece|Can} ist im Vorteil. Bei begrenzter Anzahl streuen die Ergebnisse zufällig und nähern sich mit mehr Drehungen dem theoretischen Wert."],
          [["Beklenen puanları karşılaştırıp avantajlı oyuncuyu söyler.", "Compares expected scores and names the favoured player.", "Vergleicht die erwarteten Punkte und nennt den bevorzugten Spieler."], ["Deneysel sonucun teorik değerden sapabileceğini, deneme arttıkça yaklaştığını açıklar.", "Explains that experiments deviate and approach theory with more trials.", "Erklärt, dass Versuche abweichen und sich mit mehr Versuchen annähern."]]),
      ] },
    // k3: torbadan geri koyarak iki çekiliş
    { vars: { r: { min: 2, max: 7 }, m: { min: 2, max: 8 }, n: "r + m", A: "r * r + m * m", B: "2 * r * m" }, where: ["r != m", "n <= 12"],
      text: gir("Oya ile Mert, şekildeki torbadan önce bir bilye çekip rengine bakıyor, bilyeyi torbaya geri koyup ikinci kez çekiyor. İki bilye aynı renkte olursa Oya, farklı renkte olursa Mert oyunu kazanıyor.",
        "Oya and Mert draw a marble from the bag shown, note its colour, put it back and draw again. If the two colours match, Oya wins; otherwise Mert wins.",
        "Oya und Mert ziehen aus dem abgebildeten Beutel eine Kugel, merken die Farbe, legen sie zurück und ziehen erneut. Bei gleichen Farben gewinnt Oya, sonst Mert."),
      parts: [
        num(1, "n * n", ["Örnek uzayda kaç sonuç vardır?", "How many outcomes are there?", "Wie viele Ergebnisse gibt es?"],
          ["{n} · {n} = {=n*n}.", "{n} · {n} = {=n*n}.", "{n} · {n} = {=n*n}."]),
        num(2, "r * r + m * m", ["Kaç sonuçta iki bilye aynı renktedir?", "In how many outcomes do the colours match?", "Bei wie vielen Ergebnissen sind die Farben gleich?"],
          ["{r} · {r} + {m} · {m} = {A}.", "{r} · {r} + {m} · {m} = {A}.", "{r} · {r} + {m} · {m} = {A}."]),
        num(2, "(r * r + m * m) / (n * n)", ["Oya'nın kazanma olasılığı kaçtır?", "What is Oya's probability of winning?", "Wie groß ist Oyas Gewinnwahrscheinlichkeit?"],
          ["{A}/{=n*n}.", "{A}/{=n*n}.", "{A}/{=n*n}."], KS),
        num(1, "2 * r * m / (n * n)", ["Mert'in kazanma olasılığı kaçtır?", "What is Mert's probability of winning?", "Wie groß ist Merts Gewinnwahrscheinlichkeit?"],
          ["1 − {A}/{=n*n} = {B}/{=n*n}.", "1 − {A}/{=n*n} = {B}/{=n*n}.", "1 − {A}/{=n*n} = {B}/{=n*n}."], KS),
        metin(["Oyun adil midir? Renk sayıları farklıyken neden aynı renk çekmenin daha olası olduğunu açıklayınız.", "Is the game fair? With unequal colour counts, explain why matching colours are more likely.", "Ist das Spiel fair? Erkläre, warum bei ungleichen Anzahlen gleiche Farben wahrscheinlicher sind."],
          ["Oya {A}/{=n*n}, Mert {B}/{=n*n} olasılıkla kazanır; {A} > {B} olduğundan oyun adil değildir. Aradaki fark {A} − {B} = ({r} − {m})² = {=(r-m)*(r-m)} olur; bu sayı hiçbir zaman negatif olmadığı için renk sayıları farklıyken aynı renk daha olasıdır.",
            "Oya wins with {A}/{=n*n}, Mert with {B}/{=n*n}; since {A} > {B} the game is not fair. The difference {A} − {B} = ({r} − {m})² = {=(r-m)*(r-m)} is never negative, so matching colours are more likely when the counts differ.",
            "Oya gewinnt mit {A}/{=n*n}, Mert mit {B}/{=n*n}; wegen {A} > {B} ist das Spiel nicht fair. Die Differenz {A} − {B} = ({r} − {m})² = {=(r-m)*(r-m)} ist nie negativ, also sind gleiche Farben bei ungleichen Anzahlen wahrscheinlicher."],
          [["İki olasılığı karşılaştırıp adil olmadığını söyler.", "Compares the two probabilities: not fair.", "Vergleicht beide Wahrscheinlichkeiten: nicht fair."], ["Farkın renk sayıları arasındaki farktan (ya da sonuç sayımından) geldiğini gerekçelendirir.", "Justifies the difference from the outcome counts.", "Begründet den Unterschied mit den Ergebniszahlen."]]),
      ] },
    // k4: kart kutularıyla taş-kâğıt-makas
    { vars: { a: { min: 1, max: 4 }, b: { min: 1, max: 4 }, c: { min: 1, max: 4 }, d: { min: 1, max: 4 }, e: { min: 1, max: 4 }, g: { min: 1, max: 4 }, n: "a + b + c", m: "d + e + g",
        E: "a * d + b * e + c * g", W: "a * g + b * d + c * e", L: "n * m - E - W" }, where: ["W != L", "E > 0"],
      text: gir("Deniz ile Efe'nin kutularında üzerinde taş, kâğıt ya da makas yazan kartlar vardır (şekil). Her biri kendi kutusundan rastgele bir kart çekiyor. Taş makası, makas kâğıdı, kâğıt taşı yener; aynı kart gelirse berabere olur.",
        "Deniz and Efe each have a box of cards marked rock, paper or scissors (figure). Each draws one card at random from their own box. Rock beats scissors, scissors beat paper, paper beats rock; equal cards tie.",
        "Deniz und Efe haben je eine Kiste mit Karten Stein, Papier oder Schere (Abbildung). Jeder zieht zufällig eine Karte aus seiner Kiste. Stein schlägt Schere, Schere schlägt Papier, Papier schlägt Stein; gleiche Karten sind unentschieden."),
      parts: [
        num(1, "n * m", ["Örnek uzayda kaç sonuç vardır?", "How many outcomes are there?", "Wie viele Ergebnisse gibt es?"],
          ["{n} · {m} = {=n*m}.", "{n} · {m} = {=n*m}.", "{n} · {m} = {=n*m}."]),
        num(2, "(a * d + b * e + c * g) / (n * m)", ["Beraberlik olasılığı kaçtır?", "What is the probability of a tie?", "Wie groß ist die Wahrscheinlichkeit für unentschieden?"],
          ["Aynı kart: {a}·{d} + {b}·{e} + {c}·{g} = {E} sonuç; olasılık {E}/{=n*m}.", "Equal cards: {a}·{d} + {b}·{e} + {c}·{g} = {E} outcomes; probability {E}/{=n*m}.", "Gleiche Karten: {a}·{d} + {b}·{e} + {c}·{g} = {E} Ergebnisse; Wahrscheinlichkeit {E}/{=n*m}."], KS),
        num(2, "(a * g + b * d + c * e) / (n * m)", ["Deniz'in kazanma olasılığı kaçtır?", "What is the probability that Deniz wins?", "Wie groß ist die Wahrscheinlichkeit, dass Deniz gewinnt?"],
          ["Taş-makas {a}·{g}, kâğıt-taş {b}·{d}, makas-kâğıt {c}·{e}: toplam {W}; olasılık {W}/{=n*m}.", "Rock-scissors {a}·{g}, paper-rock {b}·{d}, scissors-paper {c}·{e}: {W}; probability {W}/{=n*m}.", "Stein-Schere {a}·{g}, Papier-Stein {b}·{d}, Schere-Papier {c}·{e}: {W}; Wahrscheinlichkeit {W}/{=n*m}."], KS),
        metin(["Bu kartlarla oynanan oyun adil midir? Efe'nin kazanma olasılığını da hesaplayarak açıklayınız.", "Is the game fair with these cards? Explain, also computing Efe's probability of winning.", "Ist das Spiel mit diesen Karten fair? Erkläre und berechne auch Efes Gewinnwahrscheinlichkeit."],
          ["Efe'nin kazandığı sonuç sayısı {=n*m} − {E} − {W} = {L}, olasılığı {L}/{=n*m}. Deniz için {W}/{=n*m}; {W} ≠ {L} olduğundan oyun adil değildir, {if:W > L|Deniz|Efe} avantajlıdır.",
            "Efe wins in {=n*m} − {E} − {W} = {L} outcomes, probability {L}/{=n*m}. Deniz has {W}/{=n*m}; since {W} ≠ {L} the game is not fair and {if:W > L|Deniz|Efe} has the advantage.",
            "Efe gewinnt bei {=n*m} − {E} − {W} = {L} Ergebnissen, Wahrscheinlichkeit {L}/{=n*m}. Deniz hat {W}/{=n*m}; wegen {W} ≠ {L} ist das Spiel nicht fair, {if:W > L|Deniz|Efe} ist im Vorteil."],
          [["Efe'nin olasılığını {L}/{=n*m} bulur.", "Finds Efe's probability {L}/{=n*m}.", "Findet Efes Wahrscheinlichkeit {L}/{=n*m}."], ["İki kazanma olasılığını karşılaştırıp sonucu söyler.", "Compares the winning probabilities and concludes.", "Vergleicht die Gewinnwahrscheinlichkeiten und folgert."]]),
      ] },
    // k5: kazı kazan
    { vars: { N: { values: [50, 100, 200] }, a: { min: 1, max: 4 }, A: { values: [20, 50, 100] }, b: { min: 5, max: 20 }, B: { values: [5, 10, 15] }, c: { values: [2, 3, 4, 5, 10] },
        O: "a * A + b * B", S: "N * c - a * A - b * B" }, where: ["S > 0", "A > B"],
      text: gir("Okul kermesinde tanesi {c} TL olan {N} kazı kazan kartı satılacaktır. Ödüller tablodaki gibidir; kalan kartlarda ödül yoktur. Kartlar karışıktır ve alan kişi rastgele bir kart seçer.",
        "At a school fair, {N} scratch cards are sold at {c} TL each. The prizes are in the table; the other cards win nothing. The cards are shuffled and a buyer picks one at random.",
        "Auf einem Schulfest werden {N} Rubbellose zu je {c} TL verkauft. Die Preise stehen in der Tabelle; die übrigen Lose gewinnen nichts. Die Lose sind gemischt, der Käufer wählt zufällig eines."),
      parts: [
        num(2, "(a + b) / N", ["İlk kartı alan kişinin ödül kazanma olasılığı kaçtır?", "What is the probability that the first buyer wins a prize?", "Wie groß ist die Gewinnwahrscheinlichkeit des ersten Käufers?"],
          ["({a} + {b})/{N} = {=a+b}/{N}.", "({a} + {b})/{N} = {=a+b}/{N}.", "({a} + {b})/{N} = {=a+b}/{N}."], KS),
        num(2, "a * A + b * B", ["Dağıtılacak toplam ödül parası kaç TL'dir?", "What is the total prize money in TL?", "Wie groß ist die gesamte Gewinnsumme in TL?"],
          ["{a} · {A} + {b} · {B} = {O} TL.", "{a} · {A} + {b} · {B} = {O} TL.", "{a} · {A} + {b} · {B} = {O} TL."]),
        num(2, "N * c - a * A - b * B", ["Bütün kartlar satılırsa okulun kârı kaç TL olur?", "If all cards are sold, what is the school's profit in TL?", "Wie groß ist der Gewinn der Schule in TL, wenn alle Lose verkauft werden?"],
          ["{N} · {c} − {O} = {S} TL.", "{N} · {c} − {O} = {S} TL.", "{N} · {c} − {O} = {S} TL."]),
        metin(["Bu çekiliş kart alan kişi açısından adil midir? Kart başına ortalama ödülle kart fiyatını karşılaştırarak açıklayınız.", "Is the draw fair for the buyer? Explain by comparing the average prize per card with its price.", "Ist die Lotterie für den Käufer fair? Vergleiche den mittleren Gewinn pro Los mit dem Preis."],
          ["Kart başına ortalama ödül {O}/{N} = {=O/N} TL'dir; bu, {c} TL olan kart fiyatından küçüktür. Alan kişi uzun vadede ödediğinden azını geri alır, bu yüzden çekiliş alıcı açısından adil değildir. Bir kişi yine de kazanabilir; adillik tek bir sonuca değil ortalamaya göre belirlenir.",
            "The average prize per card is {O}/{N} = {=O/N} TL, less than the price of {c} TL. In the long run a buyer gets back less than they pay, so it is not fair to the buyer. A single buyer may still win; fairness is judged by the average.",
            "Der mittlere Gewinn pro Los ist {O}/{N} = {=O/N} TL, weniger als der Preis von {c} TL. Auf Dauer bekommt ein Käufer weniger zurück, als er zahlt, also ist es nicht fair für ihn. Einzelne können trotzdem gewinnen; Fairness richtet sich nach dem Mittel."],
          [["Ortalama ödülü {=O/N} TL bulup fiyatla karşılaştırır.", "Finds the average prize {=O/N} TL and compares it with the price.", "Findet den mittleren Gewinn {=O/N} TL und vergleicht."], ["Adilliğin tek sonuca değil ortalamaya göre olduğunu belirtir.", "States that fairness depends on the average, not one outcome.", "Sagt, dass Fairness vom Mittel abhängt, nicht vom Einzelergebnis."]]),
      ] },
  ];
  add({ id: "yazili-mat-9-olasilik-oyun", type: "yazili", topic: "mat-olasilik", level: 2, skills: ["model", "hesap", "gerekce"], parts: OY[0].parts, ...OY[0], scenarios: [{}, ...OY.slice(1)] }, [
    (v, f) => { const ids = Array.from({ length: v.n }, (_, i) => i + 1), w = Math.min(34, Math.floor(304 / (v.n + 1))), h = v.n > 8 ? 18 : 24, x0 = (320 - w * (v.n + 1)) / 2, s = f.svg(320, h * (v.n + 1) + 10);
      tablo(f, s, x0, 4, Array(v.n + 1).fill(w), h, [["+", ...ids], ...ids.map((i) => [i, ...ids.map(() => "")])]); return s; },
    (v, f) => { const s = f.svg(320, 200), sira = []; for (let i = 0, k = v.r, m = v.m; i < v.n; i++) { if ((i % 2 === 0 && k > 0) || m === 0) { sira.push(kirmizi(f)); k--; } else { sira.push(mavi(f)); m--; } }
      cark(f, s, 160, 108, 84, sira); return s; },
    (v, f) => { const s = f.svg(320, 112); s.add(f.rect(40, 6, 240, 100, "ln", 16)); bilyeler(f, s, 68, 30, [...Array(v.r).fill([kirmizi(f), "liq2"]), ...Array(v.m).fill([mavi(f), "liq"])], 7); return s; },
    (v, f) => { const s = f.svg(320, 124), adlar = [L(f, "taş", "rock", "Stein"), L(f, "kâğıt", "paper", "Papier"), L(f, "makas", "scissors", "Schere")];
      tablo(f, s, 34, 8, [72, 60, 60, 60], 28, [["", ...adlar], ["Deniz", v.a, v.b, v.c], ["Efe", v.d, v.e, v.g]]);
      s.add(yaz(f, 160, 106, L(f, "tablo: kutudaki kart sayıları", "table: number of cards in each box", "Tabelle: Kartenzahl je Kiste"), { cls: "mut" })); return s; },
    (v, f) => { const s = f.svg(320, 100); tablo(f, s, 25, 8, [110, 80, 80], 26, [[L(f, "ödül", "prize", "Preis"), v.A + " TL", v.B + " TL"], [L(f, "kart sayısı", "cards", "Lose"), v.a, v.b]]); s.add(yaz(f, 160, 80, L(f, v.N + " kart, tanesi " + v.c + " TL", v.N + " cards, " + v.c + " TL each", v.N + " Lose zu " + v.c + " TL"), { cls: "b" })); return s; },
  ]);
})();
