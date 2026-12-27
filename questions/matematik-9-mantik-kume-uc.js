// MATEMATİK · 9. sınıf (#306): mantık devreleri, gerekçeli mantık açık uçlu soruları ve temel küme işlemleri.
// Her kalıpta 5 kurgu, her kurgunun kendi şekli vardır. Metinler bu proje için özgün yazılmıştır;
// tools/solvers-matematik-9-mantik-kume-uc.js bütün durumları tek tek tarayarak hesaplar.
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const distinct = (exprs) => {
    const out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`${exprs[i]} != ${exprs[j]}`);
    return out;
  };
  const ANS = ["x", "d1", "d2", "d3", "d4"];
  const K = (vars, where, text, steps) => ({ vars, where: [...ANS.map((v) => `${v} > 0`), ...distinct(ANS), ...where], answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"], text, steps });
  const L = (f, tr, en, de) => f.t({ tr, en, de });
  const add = (t, figs) => { t.figure = figs[0]; (t.scenarios || []).forEach((sc, i) => { if (i) sc.figure = figs[i]; }); return QB.add({ subject: "matematik", grade: 9, ...t }); };
  const yaz = (f, x, y, s, o) => f.text(x, y, s, { size: 12, halo: true, ...(o || {}) });
  const SUB = "₀₁₂₃₄₅₆₇₈₉";
  const ad = (h, i) => h + SUB[i];
  // anahtar: (x, y) solda, genişlik 24; açık çizilir
  const sw = (f, s, x, y, et) => s.add(f.circle(x, y, 2.5, "dot"), f.circle(x + 24, y, 2.5, "dot"), f.line(x, y, x + 21, y - 10, "ln"), yaz(f, x + 12, y - 17, et, { size: 11 }));
  const tel = (f, s, ...p) => { for (let i = 1; i < p.length; i++) s.add(f.line(p[i - 1][0], p[i - 1][1], p[i][0], p[i][1], "ln")); };
  const lamba = (f, s, x, y) => s.add(f.circle(x, y, 11, "obj"), f.line(x - 8, y - 8, x + 8, y + 8, "ln"), f.line(x + 8, y - 8, x - 8, y + 8, "ln"));
  // paralel blok: x0..x1 arasında anahtarlar alt alta
  const paralel = (f, s, x0, x1, y0, adlar, dy = 34) => {
    adlar.forEach((a, i) => { const y = y0 + i * dy, m = (x0 + x1) / 2; tel(f, s, [x0, y], [m - 12, y]); sw(f, s, m - 12, y, a); tel(f, s, [m + 12, y], [x1, y]); });
    tel(f, s, [x0, y0], [x0, y0 + (adlar.length - 1) * dy]); tel(f, s, [x1, y0], [x1, y0 + (adlar.length - 1) * dy]);
  };
  // seri dizi: x'ten başlayıp her anahtar için 36 px
  const seri = (f, s, x, y, adlar) => adlar.forEach((a, i) => { sw(f, s, x + i * 36, y, a); if (i < adlar.length - 1) tel(f, s, [x + i * 36 + 24, y], [x + i * 36 + 36, y]); });
  const say = (n, h) => Array.from({ length: n }, (_, i) => ad(h, i + 1));

  // ---------- 1) Mantık devreleri: doğruluk tablosunda sayma ----------
  add({
    id: "mat-9-mantik-devre", topic: "mat-mantik", level: 2,
    // k1: iki paralel blok seri
    ...K({ a: { min: 2, max: 6 }, b: { min: 2, max: 6 }, x: "(2^a - 1) * (2^b - 1)", d1: "2^(a + b) - 1", d2: "2^a + 2^b - 2", d3: "a * b", d4: "2^(a + b) - (2^a - 1) * (2^b - 1)" }, [],
      T("Şekildeki devrede {a} anahtarlı bir paralel bölüm ile {b} anahtarlı başka bir paralel bölüm lambaya seri bağlanmıştır. Her anahtar açık ya da kapalı olabilir. Anahtarların kaç farklı açık-kapalı durumunda lamba yanar?",
        "In the circuit, a parallel block of {a} switches and a parallel block of {b} switches are connected in series with a lamp. Each switch is open or closed. In how many of the possible switch states does the lamp light?",
        "In der Schaltung sind ein Parallelblock mit {a} Schaltern und einer mit {b} Schaltern in Reihe mit einer Lampe geschaltet. Jeder Schalter ist offen oder geschlossen. Bei wie vielen Schalterstellungen leuchtet die Lampe?"),
      T(["Her paralel bölümden en az bir anahtar kapalı olmalıdır.", "Birinci bölüm: 2<sup>{a}</sup> − 1 = {=2^a-1} durum; ikinci bölüm: 2<sup>{b}</sup> − 1 = {=2^b-1} durum.", "Bölümler bağımsız: {=2^a-1} · {=2^b-1} = {x}."],
        ["At least one switch must be closed in each parallel block.", "Block 1: 2<sup>{a}</sup> − 1 = {=2^a-1} states; block 2: 2<sup>{b}</sup> − 1 = {=2^b-1}.", "The blocks are independent: {=2^a-1} · {=2^b-1} = {x}."],
        ["In jedem Parallelblock muss mindestens ein Schalter geschlossen sein.", "Block 1: 2<sup>{a}</sup> − 1 = {=2^a-1} Stellungen; Block 2: 2<sup>{b}</sup> − 1 = {=2^b-1}.", "Unabhängig: {=2^a-1} · {=2^b-1} = {x}."])),
    scenarios: [
      {},
      // k2: ortak anahtar p ve değili p'
      K({ a: { min: 2, max: 6 }, b: { min: 2, max: 6 }, x: "2^a + 2^b", d1: "2", d2: "2^(a + b + 1) - 2^a - 2^b", d3: "2^(a + b)", d4: "2^(a + b + 1)" }, [],
        T("Şekildeki devrede üst kolda p anahtarı ile {a} anahtar, alt kolda p′ anahtarı ile {b} anahtar seri bağlıdır. p′ anahtarı, p açıkken kapalı; p kapalıyken açıktır. Diğer anahtarlar birbirinden bağımsızdır. Toplam {=a+b+1} değişkenin kaç farklı durumunda lamba yanar?",
          "In the circuit the upper branch has switch p and {a} switches in series, the lower branch switch p′ and {b} switches in series. p′ is closed exactly when p is open. All other switches are independent. For how many states of the {=a+b+1} variables does the lamp light?",
          "Oben liegen Schalter p und {a} Schalter in Reihe, unten p′ und {b} Schalter in Reihe. p′ ist genau dann geschlossen, wenn p offen ist. Alle anderen Schalter sind unabhängig. Bei wie vielen Stellungen der {=a+b+1} Variablen leuchtet die Lampe?"),
        T(["p kapalıysa üst koldaki {a} anahtarın hepsi kapalı olmalı; alt koldaki {b} anahtar serbesttir: 2<sup>{b}</sup> = {=2^b} durum.", "p açıksa alt koldaki {b} anahtar kapalı olmalı; üsttekiler serbesttir: 2<sup>{a}</sup> = {=2^a} durum.", "İki durum ayrıktır: {=2^b} + {=2^a} = {x}."],
          ["If p is closed, all {a} upper switches must be closed and the {b} lower ones are free: 2<sup>{b}</sup> = {=2^b} states.", "If p is open, the {b} lower ones must be closed and the upper ones are free: 2<sup>{a}</sup> = {=2^a} states.", "The cases are disjoint: {=2^b} + {=2^a} = {x}."],
          ["Ist p geschlossen, müssen alle {a} oberen Schalter zu sein, die {b} unteren sind frei: 2<sup>{b}</sup> = {=2^b}.", "Ist p offen, müssen die {b} unteren zu sein, die oberen sind frei: 2<sup>{a}</sup> = {=2^a}.", "Die Fälle sind disjunkt: {=2^b} + {=2^a} = {x}."])),
      // k3: kapı devresi
      K({ a: { min: 2, max: 6 }, b: { min: 2, max: 6 }, x: "2^a + 2^b - 1", d1: "2^a + 2^b", d2: "2^(a + b) - 2^a - 2^b + 1", d3: "2^(a + b)", d4: "a + b" }, [],
        T("Şekildeki mantık devresinde birinci VE kapısının {a} girişi, ikinci VE kapısının {b} girişi vardır; iki kapının çıkışı VEYA kapısına bağlıdır. Girişler 0 ya da 1 değerini alır. {=a+b} girişin kaç farklı değer seçiminde çıkış 1 olur?",
          "In the logic circuit the first AND gate has {a} inputs and the second has {b}; both feed an OR gate. Each input is 0 or 1. For how many choices of the {=a+b} inputs is the output 1?",
          "In der Schaltung hat das erste UND-Gatter {a} Eingänge und das zweite {b}; beide führen zu einem ODER-Gatter. Jeder Eingang ist 0 oder 1. Bei wie vielen Belegungen der {=a+b} Eingänge ist der Ausgang 1?"),
        T(["Birinci kapı 1 iken öteki {b} giriş serbest: {=2^b} durum; ikinci kapı 1 iken öteki {a} giriş serbest: {=2^a} durum.", "Her iki kapının 1 olduğu tek durum iki kez sayılmıştır.", "Sonuç {=2^a} + {=2^b} − 1 = {x}."],
          ["First gate 1: the other {b} inputs are free ({=2^b} states); second gate 1: {=2^a} states.", "The single state where both are 1 was counted twice.", "So {=2^a} + {=2^b} − 1 = {x}."],
          ["Erstes Gatter 1: die anderen {b} Eingänge frei ({=2^b}); zweites Gatter 1: {=2^a}.", "Der eine Fall, in dem beide 1 sind, wurde doppelt gezählt.", "Also {=2^a} + {=2^b} − 1 = {x}."])),
      // k4: iki yönlü anahtar m ile paralel / seri bölüm
      K({ a: { min: 2, max: 6 }, b: { min: 2, max: 6 }, x: "(2^a - 1) * 2^b + 2^a", d1: "2^a", d2: "(2^a - 1) * 2^b", d3: "2^(a + b + 1) - (2^a - 1) * 2^b - 2^a", d4: "a + b + 1" }, [],
        T("Şekildeki devrede üst kolda m anahtarı, {a} anahtarlı paralel bir bölümle seridir; alt kolda m′ anahtarı {b} anahtarla seridir. m′ anahtarı m açıkken kapalı, m kapalıyken açıktır. {=a+b+1} değişkenin kaç farklı durumunda lamba yanar?",
          "The upper branch has switch m in series with a parallel block of {a} switches; the lower branch has switch m′ in series with {b} switches. m′ is closed exactly when m is open. For how many states of the {=a+b+1} variables does the lamp light?",
          "Oben liegt Schalter m in Reihe mit einem Parallelblock aus {a} Schaltern, unten m′ in Reihe mit {b} Schaltern. m′ ist genau dann geschlossen, wenn m offen ist. Bei wie vielen Stellungen der {=a+b+1} Variablen leuchtet die Lampe?"),
        T(["m kapalıyken paralel bölümden en az biri kapalı ({=2^a-1} durum), alttaki {b} anahtar serbest: {=2^a-1} · {=2^b} = {=(2^a-1)*2^b}.", "m açıkken alttaki {b} anahtarın hepsi kapalı olmalı, üstteki {a} anahtar serbest: {=2^a} durum.", "Toplam {=(2^a-1)*2^b} + {=2^a} = {x}."],
          ["With m closed at least one parallel switch is closed ({=2^a-1}) and the {b} lower switches are free: {=(2^a-1)*2^b}.", "With m open all {b} lower switches must be closed and the {a} upper ones are free: {=2^a}.", "Total {=(2^a-1)*2^b} + {=2^a} = {x}."],
          ["Ist m zu, ist mindestens ein Parallelschalter zu ({=2^a-1}), die {b} unteren sind frei: {=(2^a-1)*2^b}.", "Ist m offen, müssen alle {b} unteren zu sein, die {a} oberen sind frei: {=2^a}.", "Gesamt {=(2^a-1)*2^b} + {=2^a} = {x}."])),
      // k5: koşullu önermenin doğru satırları
      K({ a: { min: 2, max: 6 }, b: { min: 2, max: 6 }, F: "(2^a - 1) * (2^b - 1)", x: "2^(a + b) - F", d1: "F", d2: "2^(a + b) - 1", d3: "2^(a + b) - 2^a", d4: "2^(a + b) - 2^b" }, ["a != b", "a + b <= 8"],
        T("Şekildeki doğruluk tablosunda {a} tane p önermesi ile {b} tane q önermesi vardır. Son sütundaki bileşik önerme \"(p önermelerinden en az biri) ⇒ (q önermelerinin hepsi)\" biçimindedir. Tablonun kaç satırında son sütun 1 olur?",
          "The truth table has {a} propositions p and {b} propositions q. The last column is \"(at least one p) ⇒ (all q)\". In how many rows is the last column 1?",
          "Die Wahrheitstafel hat {a} Aussagen p und {b} Aussagen q. Die letzte Spalte ist „(mindestens ein p) ⇒ (alle q)“. In wie vielen Zeilen ist die letzte Spalte 1?"),
        T(["Tabloda 2<sup>{=a+b}</sup> = {=2^(a+b)} satır vardır.", "Koşullu önerme yalnız ön bileşen 1 ({=2^a-1} seçim), art bileşen 0 ({=2^b-1} seçim) iken 0'dır: {F} satır.", "1 olan satır {=2^(a+b)} − {F} = {x}."],
          ["The table has 2<sup>{=a+b}</sup> = {=2^(a+b)} rows.", "The implication is 0 only if the antecedent is 1 ({=2^a-1} choices) and the consequent 0 ({=2^b-1}): {F} rows.", "Rows with 1: {=2^(a+b)} − {F} = {x}."],
          ["Die Tafel hat 2<sup>{=a+b}</sup> = {=2^(a+b)} Zeilen.", "Falsch nur bei Prämisse 1 ({=2^a-1}) und Folgerung 0 ({=2^b-1}): {F} Zeilen.", "Zeilen mit 1: {=2^(a+b)} − {F} = {x}."])),
    ],
  }, [
    (v, f) => { const n = Math.max(v.a, v.b), H = 24 + n * 34, s = f.svg(320, H);
      paralel(f, s, 40, 130, 30, say(v.a, "s")); paralel(f, s, 160, 250, 30, say(v.b, "t"));
      tel(f, s, [12, 30], [40, 30]); tel(f, s, [130, 30], [160, 30]); tel(f, s, [250, 30], [284, 30]); lamba(f, s, 295, 30); return s; },
    (v, f) => { const s = f.svg(320, 118), w = (n) => 36 * (n + 1) - 12, mx = Math.max(w(v.a), w(v.b)), x = 24;
      seri(f, s, x, 36, ["p", ...say(v.a, "q")]); seri(f, s, x, 90, ["p′", ...say(v.b, "r")]);
      const son = x + mx + 8; tel(f, s, [10, 63], [10, 36], [x, 36]); tel(f, s, [10, 63], [10, 90], [x, 90]); tel(f, s, [x + w(v.a), 36], [son, 36], [son, 90], [x + w(v.b), 90]);
      const lx = Math.min(son + 26, 306); tel(f, s, [son, 63], [lx - 11, 63]); lamba(f, s, lx, 63); return s; },
    (v, f) => { const n = v.a + v.b, H = 20 + n * 20 + 14, s = f.svg(320, H), y = (i) => 14 + i * 20 + (i >= v.a ? 14 : 0);
      const c1 = (y(0) + y(v.a - 1)) / 2, c2 = (y(v.a) + y(n - 1)) / 2;
      for (let i = 0; i < n; i++) { s.add(yaz(f, 30, y(i), i < v.a ? ad("x", i + 1) : ad("y", i - v.a + 1))); tel(f, s, [46, y(i)], [96, y(i)]); }
      [[v.a, y(0), y(v.a - 1), c1], [v.b, y(v.a), y(n - 1), c2]].forEach(([, y0, y1, c]) => { s.add(f.rect(96, y0 - 8, 58, y1 - y0 + 16, "obj", 8), yaz(f, 125, c, L(f, "VE", "AND", "UND"), { cls: "b" })); });
      const m = (c1 + c2) / 2; tel(f, s, [154, c1], [180, c1], [180, m - 10], [206, m - 10]); tel(f, s, [154, c2], [180, c2], [180, m + 10], [206, m + 10]);
      s.add(f.rect(206, m - 22, 62, 44, "obj", 14), yaz(f, 237, m, L(f, "VEYA", "OR", "ODER"), { cls: "b" })); tel(f, s, [268, m], [296, m]); s.add(yaz(f, 306, m, L(f, "Ç", "Q", "A"))); return s; },
    (v, f) => { const nP = v.a, H = 30 + nP * 34 + 46, s = f.svg(320, H), yb = 30 + nP * 34 + 12;
      sw(f, s, 34, 30, "m"); tel(f, s, [58, 30], [90, 30]); paralel(f, s, 90, 170, 30, say(v.a, "x"));
      seri(f, s, 34, yb, ["m′", ...say(v.b, "y")]);
      const son = Math.max(34 + 36 * (v.b + 1) - 12, 170) + 14; tel(f, s, [170, 30], [son, 30], [son, yb], [34 + 36 * (v.b + 1) - 12, yb]);
      tel(f, s, [34, 30], [12, 30], [12, yb], [34, yb]); const ym = (30 + yb) / 2, lx = Math.min(son + 30, 306); tel(f, s, [son, ym], [lx - 11, ym]); lamba(f, s, lx, ym); return s; },
    (v, f) => { const bas = [...say(v.a, "p"), ...say(v.b, "q"), "F"], w = Math.floor(300 / bas.length), x0 = (320 - w * bas.length) / 2, s = f.svg(320, 116);
      [bas, bas.map(() => "…"), bas.map(() => "…"), bas.map(() => "…")].forEach((r, i) => r.forEach((c, j) => s.add(f.rect(x0 + j * w, 6 + i * 26, w, 26, i ? "ln" : "obj"), yaz(f, x0 + j * w + w / 2, 19 + i * 26, c, { size: 11, cls: i ? "" : "b" }))));
      return s; },
  ]);

  // ---------- 2) Açık uçlu: gerekçeli mantık ----------
  const num = (points, answer, text, solution, extra) => ({ kind: "number", points, unit: "", answer, kesir: undefined, decimals: undefined, text: T(...text), solution: T(...solution), partial: undefined, model: undefined, rubric: undefined, ...(extra || {}) });
  const metin = (text, model, rubric) => ({ kind: "text", points: undefined, unit: undefined, answer: undefined, kesir: undefined, decimals: undefined, text: T(...text), solution: undefined, partial: undefined, model: T(...model), rubric: rubric.map((r) => ({ points: 1, text: T(...r) })) });
  const SON = ["Aşağıdaki soruları cevaplayınız.", "Answer the questions below.", "Beantworte die folgenden Fragen."];
  const gir = (tr, en, de) => T(tr + " " + SON[0], en + " " + SON[1], de + " " + SON[2]);

  const GK = [
    // k1: niceleyicili önermenin olumsuzu
    { vars: { m: { min: 4, max: 8 }, n: { min: 4, max: 9 }, k: { min: 2, max: 20 }, r: "floor(sqrt(k))", C: "2 * r + 1", D: "m + n + 1 - C" }, where: ["r < m", "r < n"],
      text: gir("A kümesi −{m} ile {n} arasındaki (uçlar dâhil) tam sayılardan oluşur ve şekildeki sayı doğrusunda gösterilmiştir. \"∀x ∈ A, x² > {k}\" önermesi veriliyor.",
        "A consists of the integers from −{m} to {n} (inclusive), shown on the number line. Consider the statement \"∀x ∈ A, x² > {k}\".",
        "A besteht aus den ganzen Zahlen von −{m} bis {n} (einschließlich), dargestellt auf der Zahlengeraden. Betrachte die Aussage „∀x ∈ A, x² > {k}“."),
      parts: [
        metin(["Bu önermenin olumsuzunu yazınız ve önermenin doğruluk değerini gerekçesiyle belirtiniz.", "Write the negation of the statement and give its truth value with a reason.", "Schreibe die Verneinung und gib den Wahrheitswert mit Begründung an."],
          ["Olumsuzu: ∃x ∈ A, x² ≤ {k}. x = 0 için 0 ≤ {k} olduğundan olumsuzu doğru, önerme yanlıştır.", "Negation: ∃x ∈ A, x² ≤ {k}. For x = 0 we have 0 ≤ {k}, so the negation is true and the statement is false.", "Verneinung: ∃x ∈ A, x² ≤ {k}. Für x = 0 gilt 0 ≤ {k}, also ist die Verneinung wahr und die Aussage falsch."],
          [["∀ yerine ∃, > yerine ≤ yazar.", "Replaces ∀ by ∃ and > by ≤.", "Ersetzt ∀ durch ∃ und > durch ≤."], ["Bir karşı örnek vererek önermenin yanlış olduğunu belirtir.", "Gives a counterexample: false.", "Nennt ein Gegenbeispiel: falsch."]]),
        num(2, "2 * floor(sqrt(k)) + 1", ["A kümesinde kaç karşı örnek vardır?", "How many counterexamples are there in A?", "Wie viele Gegenbeispiele gibt es in A?"],
          ["x² ≤ {k} olan tam sayılar −{r} ile {r} arasındadır: {C} tane.", "The integers with x² ≤ {k} run from −{r} to {r}: {C}.", "Ganze Zahlen mit x² ≤ {k} von −{r} bis {r}: {C}."]),
        num(2, "m + n + 1 - 2 * floor(sqrt(k)) - 1", ["x² > {k} koşulunu sağlayan kaç eleman vardır?", "How many elements satisfy x² > {k}?", "Wie viele Elemente erfüllen x² > {k}?"],
          ["A'nın eleman sayısı {=m+n+1}; {=m+n+1} − {C} = {D}.", "A has {=m+n+1} elements; {=m+n+1} − {C} = {D}.", "A hat {=m+n+1} Elemente; {=m+n+1} − {C} = {D}."]),
        num(1, "floor(sqrt(k)) + 1", ["x² > {k} koşulunu sağlayan en küçük pozitif eleman kaçtır?", "What is the smallest positive element with x² > {k}?", "Welches ist das kleinste positive Element mit x² > {k}?"],
          ["{=r+1}² = {=(r+1)*(r+1)} > {k}; cevap {=r+1}.", "{=r+1}² = {=(r+1)*(r+1)} > {k}; answer {=r+1}.", "{=r+1}² = {=(r+1)*(r+1)} > {k}; Antwort {=r+1}."]),
      ] },
    // k2: karşıt ve karşıt ters
    { vars: { a: { min: 2, max: 6 }, b: { min: 2, max: 5 }, N: { min: 40, max: 120 }, P: "floor(N / (a * b))", Q: "floor(N / a)", R: "Q - P" }, where: ["R > 1", "P > 1"],
      text: gir("x, 1 ile {N} arasında bir doğal sayı olsun. \"x sayısı {=a*b} ile tam bölünüyorsa x sayısı {a} ile tam bölünür.\" önermesi ile ilgili küme şeması şekildeki gibidir.",
        "Let x be a natural number from 1 to {N}. The figure shows the sets for the statement \"If x is divisible by {=a*b}, then x is divisible by {a}.\"",
        "x sei eine natürliche Zahl von 1 bis {N}. Die Abbildung zeigt die Mengen zur Aussage „Ist x durch {=a*b} teilbar, dann durch {a}.“"),
      parts: [
        metin(["Önermenin karşıtını ve karşıt tersini yazınız. Hangisinin doğru olduğunu belirtiniz.", "Write the converse and the contrapositive. Say which one is true.", "Schreibe die Umkehrung und die Kontraposition. Welche ist wahr?"],
          ["Karşıtı: \"x, {a} ile bölünüyorsa {=a*b} ile bölünür.\" Karşıt tersi: \"x, {a} ile bölünmüyorsa {=a*b} ile bölünmez.\" Karşıt ters doğru (önermeyle aynı değerde), karşıt yanlıştır.",
            "Converse: \"if x is divisible by {a}, it is divisible by {=a*b}.\" Contrapositive: \"if x is not divisible by {a}, it is not divisible by {=a*b}.\" The contrapositive is true, the converse false.",
            "Umkehrung: „ist x durch {a} teilbar, dann durch {=a*b}.“ Kontraposition: „ist x nicht durch {a} teilbar, dann nicht durch {=a*b}.“ Die Kontraposition ist wahr, die Umkehrung falsch."],
          [["Karşıtı ve karşıt tersi doğru yazar.", "States converse and contrapositive correctly.", "Gibt Umkehrung und Kontraposition richtig an."], ["Karşıt tersin doğru, karşıtın yanlış olduğunu söyler.", "Says the contrapositive is true and the converse false.", "Sagt: Kontraposition wahr, Umkehrung falsch."]]),
        num(1, "floor(N / (a * b))", ["Önermenin ön bileşenini (x, {=a*b} ile bölünür) sağlayan kaç x vardır?", "How many x satisfy the antecedent (divisible by {=a*b})?", "Wie viele x erfüllen die Prämisse (durch {=a*b} teilbar)?"],
          ["{N} ÷ {=a*b} işleminin tam kısmı {P}.", "The integer part of {N} ÷ {=a*b} is {P}.", "Ganzzahliger Teil von {N} ÷ {=a*b}: {P}."]),
        num(2, "floor(N / a) - floor(N / (a * b))", ["Karşıtı yanlış yapan kaç x (karşı örnek) vardır?", "How many counterexamples does the converse have?", "Wie viele Gegenbeispiele hat die Umkehrung?"],
          ["{a} ile bölünenler {Q}, bunlardan {=a*b} ile bölünenler {P}: {Q} − {P} = {R}.", "Multiples of {a}: {Q}; of these divisible by {=a*b}: {P}; {Q} − {P} = {R}.", "Vielfache von {a}: {Q}, davon durch {=a*b} teilbar {P}: {Q} − {P} = {R}."]),
        num(1, "a", ["Karşıtı yanlış yapan en küçük x kaçtır?", "What is the smallest counterexample to the converse?", "Welches ist das kleinste Gegenbeispiel zur Umkehrung?"],
          ["x = {a}, {a} ile bölünür ama {=a*b} ile bölünmez.", "x = {a} is divisible by {a} but not by {=a*b}.", "x = {a} ist durch {a}, aber nicht durch {=a*b} teilbar."]),
      ] },
    // k3: mutlak değerli koşulda karşı örnek
    { vars: { a: { min: 4, max: 14 }, b: { min: 2, max: 8 }, d: { min: 2, max: 8 }, c: "a - b + d", H: "2 * b + 1" }, where: ["d <= 2 * b", "a > b", "d != b"],
      text: gir("x tam sayı olmak üzere \"|x − {a}| ≤ {b} ise x ≥ {c}\" önermesi veriliyor. Şekilde {a} noktasına uzaklık ve {c} sınırı gösterilmiştir.",
        "For an integer x consider \"if |x − {a}| ≤ {b}, then x ≥ {c}\". The figure shows the distance from {a} and the bound {c}.",
        "Für ganzes x gelte die Aussage „ist |x − {a}| ≤ {b}, dann x ≥ {c}“. Die Abbildung zeigt den Abstand zu {a} und die Grenze {c}."),
      parts: [
        num(1, "2 * b + 1", ["Ön bileşeni sağlayan kaç tam sayı vardır?", "How many integers satisfy the antecedent?", "Wie viele ganze Zahlen erfüllen die Prämisse?"],
          ["{=a-b} ≤ x ≤ {=a+b}: {H} tam sayı.", "{=a-b} ≤ x ≤ {=a+b}: {H} integers.", "{=a-b} ≤ x ≤ {=a+b}: {H} Zahlen."]),
        num(2, "c - a + b", ["Kaç tam sayı önermeyi yanlış yapar?", "How many integers make the statement false?", "Wie viele ganze Zahlen machen die Aussage falsch?"],
          ["Ön bileşen doğru, x < {c}: {=a-b} sayısından {=c-1} sayısına kadar {d} tane.", "Antecedent true and x < {c}: from {=a-b} to {=c-1}, {d} numbers.", "Prämisse wahr und x < {c}: von {=a-b} bis {=c-1}, {d} Zahlen."]),
        num(2, "a - b", ["Önermenin her x için doğru olması için {c} yerine yazılabilecek en büyük tam sayı kaçtır?", "What is the largest integer that could replace {c} so that the statement is true for all x?", "Welche größte ganze Zahl kann {c} ersetzen, sodass die Aussage für alle x wahr ist?"],
          ["Koşulu sağlayan en küçük sayı {a} − {b} = {=a-b}; sınır en çok bu olabilir.", "The smallest number satisfying the antecedent is {a} − {b} = {=a-b}; the bound can be at most that.", "Die kleinste Zahl ist {a} − {b} = {=a-b}; höchstens so groß darf die Grenze sein."]),
        metin(["Bu önermenin yanlış olduğunu göstermek için neden tek bir karşı örnek yeterlidir? Açıklayınız.", "Why is one counterexample enough to show the statement is false?", "Warum genügt ein einziges Gegenbeispiel?"],
          ["Önerme \"her x için\" iddiasındadır; koşulu sağlayıp sonucu sağlamayan tek bir x (örneğin x = {=a-b}) bulunursa iddia her x için geçerli olmaz.", "The statement claims something for every x; a single x satisfying the condition but not the conclusion (e.g. x = {=a-b}) refutes it.", "Die Aussage gilt angeblich für alle x; schon ein x, das die Bedingung, aber nicht die Folgerung erfüllt (z. B. x = {=a-b}), widerlegt sie."],
          [["\"Her\" ifadesinin olumsuzunun \"en az bir\" olduğunu belirtir.", "Notes that the negation of \"all\" is \"at least one\".", "Sagt: Verneinung von „alle“ ist „mindestens eines“."], ["Somut bir karşı örnek verir.", "Gives a concrete counterexample.", "Nennt ein konkretes Gegenbeispiel."]]),
      ] },
    // k4: program koşulu
    { vars: { N: { min: 30, max: 60 }, d: { min: 3, max: 7 }, a: { min: 10, max: 28 }, P: "floor(a / d)", Q: "N - a + floor(a / d)" }, where: ["a < N - 5", "a % d != 0"],
      text: gir("Şekildeki akışta x = 1, 2, …, {N} sayıları sırayla denetleniyor. Koşul: (x sayısı {d} ile tam bölünür) ∧ (x > {a})′. Koşulu sağlayan sayılar ekrana yazılıyor.",
        "In the flow shown, x = 1, 2, …, {N} are checked in turn. Condition: (x is divisible by {d}) ∧ (x > {a})′. Numbers satisfying it are printed.",
        "Im Ablauf werden x = 1, 2, …, {N} geprüft. Bedingung: (x ist durch {d} teilbar) ∧ (x > {a})′. Erfüllende Zahlen werden ausgegeben."),
      parts: [
        num(1, "floor(a / d)", ["Ekrana kaç sayı yazılır?", "How many numbers are printed?", "Wie viele Zahlen werden ausgegeben?"],
          ["x ≤ {a} olan {d} katları: {P} tane.", "Multiples of {d} up to {a}: {P}.", "Vielfache von {d} bis {a}: {P}."]),
        metin(["Koşulun olumsuzunu De Morgan kuralıyla yazınız.", "Write the negation of the condition using De Morgan's law.", "Verneine die Bedingung mit der Regel von De Morgan."],
          ["(x sayısı {d} ile tam bölünmez) ∨ (x > {a}).", "(x is not divisible by {d}) ∨ (x > {a}).", "(x ist nicht durch {d} teilbar) ∨ (x > {a})."],
          [["∧ yerine ∨ yazar.", "Replaces ∧ by ∨.", "Ersetzt ∧ durch ∨."], ["Her iki bileşeni doğru olumsuzlar ((x > {a})′′ = x > {a}).", "Negates both parts correctly ((x > {a})′′ = x > {a}).", "Verneint beide Teile richtig ((x > {a})′′ = x > {a})."]]),
        num(1, "N - floor(a / d)", ["Kaç sayı ekrana yazılmaz?", "How many numbers are not printed?", "Wie viele Zahlen werden nicht ausgegeben?"],
          ["{N} − {P} = {=N-P}.", "{N} − {P} = {=N-P}.", "{N} − {P} = {=N-P}."]),
        num(2, "N - a + floor(a / d)", ["Koşul (x sayısı {d} ile tam bölünür) ∨ (x > {a}) olsaydı ekrana kaç sayı yazılırdı?", "If the condition were (x is divisible by {d}) ∨ (x > {a}), how many numbers would be printed?", "Wie viele Zahlen würden bei (x durch {d} teilbar) ∨ (x > {a}) ausgegeben?"],
          ["x > {a} olan {=N-a} sayı ile x ≤ {a} olan {P} kat: {=N-a} + {P} = {Q}.", "The {=N-a} numbers with x > {a} plus {P} multiples up to {a}: {Q}.", "Die {=N-a} Zahlen mit x > {a} und {P} Vielfache bis {a}: {Q}."]),
      ] },
    // k5: kural metnini çözümleme
    { vars: { u: { min: 5, max: 20 }, v: { min: 2, max: 12 }, y: { min: 2, max: 12 }, z: { min: 2, max: 12 }, N: "u + v + y + z" }, where: ["u != v", "y != z"],
      text: gir("Bir kütüphanede kural şöyledir: \"Kişi üyeyse ve gecikmiş kitabı yoksa ödünç alabilir.\" p: \"üyedir\", q: \"gecikmiş kitabı vardır\". Bir günde gelen {N} kişinin durumu tablodaki gibidir.",
        "A library rule says: \"A person may borrow if they are a member and have no overdue book.\" p: \"is a member\", q: \"has an overdue book\". The table shows the {N} visitors of one day.",
        "Eine Bibliotheksregel lautet: „Wer Mitglied ist und kein überfälliges Buch hat, darf ausleihen.“ p: „ist Mitglied“, q: „hat ein überfälliges Buch“. Die Tabelle zeigt die {N} Besucher eines Tages."),
      parts: [
        metin(["r: \"ödünç alabilir\" olsun. Kuralı p, q, r ile sembolik yazınız ve ön bileşenin olumsuzunu yazınız.", "Let r: \"may borrow\". Write the rule with p, q, r and write the negation of its antecedent.", "Sei r: „darf ausleihen“. Schreibe die Regel mit p, q, r und verneine die Prämisse."],
          ["(p ∧ q′) ⇒ r. Ön bileşenin olumsuzu p′ ∨ q: \"üye değildir veya gecikmiş kitabı vardır.\"", "(p ∧ q′) ⇒ r. Negation of the antecedent: p′ ∨ q, \"not a member or has an overdue book\".", "(p ∧ q′) ⇒ r. Verneinung der Prämisse: p′ ∨ q, „kein Mitglied oder überfälliges Buch“."],
          [["(p ∧ q′) ⇒ r yazar.", "Writes (p ∧ q′) ⇒ r.", "Schreibt (p ∧ q′) ⇒ r."], ["Olumsuzu p′ ∨ q olarak De Morgan ile bulur.", "Finds p′ ∨ q by De Morgan.", "Findet p′ ∨ q mit De Morgan."]]),
        num(1, "u", ["Kurala göre kaç kişi ödünç alabilir?", "How many people may borrow under the rule?", "Wie viele dürfen nach der Regel ausleihen?"],
          ["Üye ve gecikmesi yok: {u} kişi.", "Members without overdue book: {u}.", "Mitglieder ohne Überfälliges: {u}."]),
        num(2, "v + y + z", ["p′ ∨ q önermesi kaç kişi için doğrudur?", "For how many people is p′ ∨ q true?", "Für wie viele ist p′ ∨ q wahr?"],
          ["Ön bileşeni sağlayanların dışındakiler: {N} − {u} = {=N-u}.", "Everyone outside the antecedent: {N} − {u} = {=N-u}.", "Alle außerhalb der Prämisse: {N} − {u} = {=N-u}."]),
        num(2, "u + v + y", ["p ∨ q önermesi kaç kişi için doğrudur?", "For how many people is p ∨ q true?", "Für wie viele ist p ∨ q wahr?"],
          ["p ∨ q yalnız üye olmayan ve gecikmesi de olmayan {z} kişide yanlıştır: {N} − {z} = {=N-z}.", "p ∨ q is false only for the {z} non-members without overdue book: {N} − {z} = {=N-z}.", "p ∨ q ist nur bei den {z} Nichtmitgliedern ohne Überfälliges falsch: {N} − {z} = {=N-z}."]),
      ] },
  ];
  add({ id: "yazili-mat-9-mantik-gerekce", type: "yazili", topic: "mat-mantik", level: 2, skills: ["model", "hesap", "gerekce"], parts: GK[0].parts, ...GK[0], scenarios: [{}, ...GK.slice(1)] }, [
    (v, f) => { const s = f.svg(320, 70), lo = -v.m, hi = v.n, X = (t) => 16 + ((t - lo) * 288) / (hi - lo); s.add(f.arrow(4, 30, 316, 30, "thin", 7));
      for (let t = lo; t <= hi; t++) s.add(f.circle(X(t), 30, 4, "dot"), yaz(f, X(t), 48, t < 0 ? "−" + -t : String(t), { size: 10 }));
      s.add(yaz(f, 160, 12, "A", { cls: "b" })); return s; },
    (v, f) => { const s = f.svg(320, 150); s.add(f.rect(10, 6, 300, 138, "ln", 12), f.path("M46,76 A114,62 0 1 0 274,76 A114,62 0 1 0 46,76 Z", "ln"), f.path("M90,94 A70,30 0 1 0 230,94 A70,30 0 1 0 90,94 Z", "ln"));
      s.add(yaz(f, 160, 36, L(f, v.a + " ile bölünenler", "divisible by " + v.a, "durch " + v.a + " teilbar"), { size: 11 }), yaz(f, 160, 87, L(f, v.a * v.b + " ile", "divisible", "durch " + v.a * v.b), { size: 11 }), yaz(f, 160, 102, L(f, "bölünenler", "by " + v.a * v.b, "teilbar"), { size: 11 }), yaz(f, 26, 20, "E", { cls: "b" })); return s; },
    (v, f) => { const s = f.svg(320, 108), lo = v.a - v.b - 2, hi = v.a + v.b + 2, X = (t) => 16 + ((t - lo) * 288) / (hi - lo); s.add(f.arrow(4, 66, 316, 66, "thin", 7));
      for (let t = lo; t <= hi; t++) s.add(f.line(X(t), 62, X(t), 70, "thin"));
      s.add(f.circle(X(v.a), 66, 4, "dot"), yaz(f, X(v.a), 82, String(v.a), { cls: "b" }), f.dimH(X(v.a - v.b), X(v.a), 36, String(v.b)), f.dimH(X(v.a), X(v.a + v.b), 36, String(v.b)));
      s.add(f.line(X(v.c), 54, X(v.c), 90, "ln thick"), yaz(f, X(v.c), 99, String(v.c))); return s; },
    (v, f) => { const s = f.svg(320, 178), kut = (y, m, h = 28) => s.add(f.rect(70, y, 180, h, "obj", 8), yaz(f, 160, y + h / 2, m, { cls: "b" }));
      kut(4, "x = 1, 2, …, " + v.N); s.add(f.arrow(160, 32, 160, 50, "ln", 8));
      kut(50, L(f, v.d + " | x ve (x > " + v.a + ")′ ?", v.d + " | x and (x > " + v.a + ")′ ?", v.d + " | x und (x > " + v.a + ")′ ?"), 34); s.add(f.arrow(160, 84, 160, 108, "ln", 8), yaz(f, 186, 96, L(f, "evet", "yes", "ja"), { size: 11 }));
      kut(108, L(f, "x yazdır", "print x", "x ausgeben")); s.add(f.arrow(160, 136, 160, 152, "ln", 8), f.line(250, 67, 284, 67, "ln"), f.line(284, 67, 284, 163, "ln"), f.arrow(284, 163, 252, 163, "ln", 8), yaz(f, 268, 56, L(f, "hayır", "no", "nein"), { size: 11 })); kut(152, L(f, "sonraki x", "next x", "nächstes x"), 22); return s; },
    (v, f) => { const s = f.svg(320, 98), w = [104, 100, 100], h = 28, sat = [["", L(f, "gecikme var", "overdue", "überfällig"), L(f, "gecikme yok", "none", "keines")], [L(f, "üye", "member", "Mitglied"), v.v, v.u], [L(f, "üye değil", "not member", "kein Mitglied"), v.y, v.z]];
      sat.forEach((r, i) => { let x = 8; r.forEach((c, j) => { s.add(f.rect(x, 6 + i * h, w[j], h, i ? "ln" : "obj"), yaz(f, x + w[j] / 2, 6 + i * h + h / 2, String(c), { size: 11, cls: i ? "" : "b" })); x += w[j]; }); }); return s; },
  ]);

  // ---------- 3) Küme işlemleri, tek adım ----------
  add({
    id: "mat-9-kume-kolay-iki", topic: "mat-kumeler", level: 1,
    ...K({ n: { min: 18, max: 40 }, d: { min: 3, max: 7 }, k: "floor(n / d)", x: "n - k", d1: "k", d2: "n - k - 1", d3: "n + k", d4: "n - d" }, ["n % d != 0"],
      T("E evrensel kümesi 1 sayısından {n} sayısına kadar olan doğal sayılardır. E kümesinde A, {d} ile tam bölünen sayılar kümesidir (tabloda E kümesinin elemanları yazılıdır). s(A′) kaçtır?",
        "The universal set E consists of the natural numbers from 1 to {n}. In E, A is the set of numbers divisible by {d} (the table lists the elements of E). What is n(A′)?",
        "Die Grundmenge E besteht aus den Zahlen 1 bis {n}. In E ist A die Menge der durch {d} teilbaren Zahlen (die Tabelle zeigt E). Wie viele Elemente hat A′?"),
      T(["A kümesinin eleman sayısı {k}.", "s(A′) = {n} − {k} = {x}."], ["A has {k} elements.", "n(A′) = {n} − {k} = {x}."], ["A hat {k} Elemente.", "A′ hat {n} − {k} = {x} Elemente."])),
    scenarios: [
      {},
      K({ a: { min: 3, max: 9 }, p: { min: 2, max: 20 }, m: { min: 3, max: 9 }, q: "p + m - 1", x: "a * m", d1: "a + m", d2: "a * (m - 1)", d3: "a * (m + 1)", d4: "m * m" }, ["a != m"],
        T("A kümesinin {a} elemanı şekildeki gibi verilmiştir. B kümesi {p} ile {q} arasındaki (uçlar dâhil) doğal sayılardan oluştuğuna göre s(A × B) kaçtır?",
          "Set A has the {a} elements shown. B consists of the natural numbers from {p} to {q} (inclusive). What is n(A × B)?",
          "Die Menge A hat die {a} abgebildeten Elemente. B besteht aus den natürlichen Zahlen von {p} bis {q} (einschließlich). Wie viele Elemente hat A × B?"),
        T(["B kümesinin eleman sayısı {q} − {p} + 1 = {m}.", "s(A × B) = {a} · {m} = {x}."], ["B has {q} − {p} + 1 = {m} elements.", "n(A × B) = {a} · {m} = {x}."], ["B hat {q} − {p} + 1 = {m} Elemente.", "A × B hat {a} · {m} = {x} Elemente."])),
      K({ p: { min: -9, max: 2 }, g: { min: 3, max: 8 }, q: "p + g", h: { min: 2, max: 7 }, c: "q - h", e: "q + 4", x: "c - p", d1: "c - p + 1", d2: "q - p + 1", d3: "c - p - 1", d4: "e - p" }, ["c > p + 1", "p != 0"],
        T("Sayı doğrusunda A = [{p}, {q}] ve B = [{c}, {e}] aralıkları gösterilmiştir. A − B kümesinde kaç tam sayı vardır?",
          "The number line shows A = [{p}, {q}] and B = [{c}, {e}]. How many integers are in A − B?",
          "Die Zahlengerade zeigt A = [{p}, {q}] und B = [{c}, {e}]. Wie viele ganze Zahlen liegen in A − B?"),
        T(["A − B = [{p}, {c}) aralığıdır; {c} sayısı B kümesinde olduğundan dışarıda kalır.", "Tam sayılar {p} sayısından {=c-1} sayısına kadar: {x} tane."], ["A − B = [{p}, {c}); {c} belongs to B, so it is excluded.", "Integers from {p} to {=c-1}: {x}."], ["A − B = [{p}, {c}); {c} gehört zu B und fällt weg.", "Ganze Zahlen von {p} bis {=c-1}: {x}."])),
      K({ a: { min: 4, max: 15 }, b: { min: 3, max: 14 }, k: { min: 2, max: 8 }, o: { min: 3, max: 12 }, x: "b + o", d1: "o", d2: "a + o", d3: "b", d4: "a + b + o" }, ["a != b", "k < a"],
        T("Venn şemasında E evrensel kümesindeki A ve B kümelerinin bölgelerindeki eleman sayıları verilmiştir. s(A′) kaçtır?",
          "The Venn diagram shows the number of elements in each region of A and B within E. What is n(A′)?",
          "Das Venn-Diagramm zeigt die Elementzahlen der Gebiete von A und B in E. Wie viele Elemente hat A′?"),
        T(["A′, A kümesinin dışındaki bütün elemanlardır.", "Yalnız B ile dışarıdaki bölge: {b} + {o} = {x}."], ["A′ is everything outside A.", "Only B plus the outside region: {b} + {o} = {x}."], ["A′ ist alles außerhalb von A.", "Nur B und außen: {b} + {o} = {x}."])),
      K({ a: { min: 3, max: 9 }, b: { min: 4, max: 12 }, N: "a * b", x: "b", d1: "N - a", d2: "N - b", d3: "a + b", d4: "N + a" }, ["a != b", "b != N - a"],
        T("A kümesinin elemanları şekildeki kartlarda yazılıdır ve s(A × B) = {N} olarak veriliyor. s(B) kaçtır?",
          "The elements of A are on the cards and n(A × B) = {N}. What is n(B)?",
          "Die Elemente von A stehen auf den Karten, und A × B hat {N} Elemente. Wie viele Elemente hat B?"),
        T(["Kartlardan s(A) = {a}.", "s(A × B) = s(A) · s(B) olduğundan s(B) = {N} ÷ {a} = {x}."], ["From the cards n(A) = {a}.", "n(A × B) = n(A) · n(B), so n(B) = {N} ÷ {a} = {x}."], ["Die Karten zeigen: A hat {a} Elemente.", "A × B hat n(A) · n(B) Elemente, also n(B) = {N} ÷ {a} = {x}."])),
    ],
  }, [
    (v, f) => { const sut = 10, sat = Math.ceil(v.n / sut), s = f.svg(320, 12 + sat * 24);
      for (let i = 0; i < v.n; i++) { const x = 10 + (i % sut) * 30, y = 6 + Math.floor(i / sut) * 24; s.add(f.rect(x, y, 30, 24, "ln"), yaz(f, x + 15, y + 12, String(i + 1), { size: 11 })); } return s; },
    (v, f) => { const harf = ["a", "b", "c", "d", "e", "f", "g", "h", "k"], s = f.svg(320, 84); s.add(f.rect(10, 8, 300, 68, "ln", 30), yaz(f, 26, 22, "A", { cls: "b" }));
      for (let i = 0; i < v.a; i++) { const x = 160 - (v.a - 1) * 15 + i * 30; s.add(f.circle(x, 44, 12, "liq"), yaz(f, x, 44, harf[i])); } return s; },
    (v, f) => { const s = f.svg(320, 116), lo = v.p - 1, hi = v.e + 1, X = (t) => 16 + ((t - lo) * 288) / (hi - lo), sy = (t) => (t < 0 ? "−" + -t : String(t)); s.add(f.arrow(4, 76, 316, 76, "thin", 7));
      for (let t = lo; t <= hi; t++) s.add(f.line(X(t), 72, X(t), 80, "thin"));
      [[v.p, v.q, 28, "A"], [v.c, v.e, 52, "B"]].forEach(([u, w, y, ad1]) => { s.add(f.line(X(u), y, X(w), y, "ln thick"), f.circle(X(u), y, 4, "dot"), f.circle(X(w), y, 4, "dot"), f.line(X(u), y, X(u), 76, "dash"), f.line(X(w), y, X(w), 76, "dash"), yaz(f, (X(u) + X(w)) / 2, y - 12, ad1, { cls: "b" })); });
      [v.p, v.q].forEach((t) => s.add(yaz(f, X(t), 94, sy(t), { size: 11 }))); [v.c, v.e].forEach((t) => s.add(yaz(f, X(t), 110, sy(t), { size: 11 }))); return s; },
    (v, f) => { const s = f.svg(320, 160); s.add(f.rect(8, 6, 304, 148, "ln", 10), f.circle(124, 86, 56, "ln"), f.circle(196, 86, 56, "ln"), yaz(f, 26, 22, "E", { cls: "b" }), yaz(f, 80, 24, "A", { cls: "b" }), yaz(f, 240, 24, "B", { cls: "b" }));
      s.add(yaz(f, 96, 86, String(v.a)), yaz(f, 160, 86, String(v.k)), yaz(f, 224, 86, String(v.b)), yaz(f, 286, 134, String(v.o))); return s; },
    (v, f) => { const s = f.svg(320, 24 + 52 * Math.ceil(v.a / 5)); for (let i = 0; i < v.a; i++) { const x = 30 + (i % 5) * 54, y = 24 + Math.floor(i / 5) * 52; s.add(f.rect(x, y, 44, 44, "obj", 8), yaz(f, x + 22, y + 22, String(2 * i + 1), { size: 15, cls: "b" })); }
      s.add(yaz(f, 160, 10, "A", { cls: "b" })); return s; },
  ]);
})();
