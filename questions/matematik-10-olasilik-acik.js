// MATEMATİK · 10. sınıf, sayma ve olasılık (açık uçlu, #306): harf şifresi, iki makinede koşullu olasılık,
// ızgarada en kısa yollar, tekrarlı harflerle dizilim ve iki okçunun bağımsız atışları. Her kurgunun kendi bağlamı ve şekli vardır.
// Tüm metinler bu proje için özgün yazılmıştır; tools/solvers-matematik-10-olasilik-acik.js durumları tek tek sayarak bağımsız çözer.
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
  const L = (f, tr, en, de) => f.t({ tr, en, de });
  const grafik = (f, parcalar, o) => {
    const W = 310, H = 240, s = f.svg(W, H), [xa, xb] = o.x, [ya, yb] = o.y, X = (x) => 26 + ((x - xa) / (xb - xa)) * (W - 50), Y = (y) => 22 + ((yb - y) / (yb - ya)) * (H - 54);
    s.add(f.arrow(X(xa), Y(0), X(xb) + 10, Y(0)), f.arrow(X(0), Y(ya), X(0), Y(yb) - 10), f.text(X(xb) + 8, Y(0) + 15, "x", { cls: "mut" }), f.text(X(0) + 8, Y(yb) - 2, "y", { cls: "mut", a: "start" }));
    if (o.tik) { const xs = Math.max(1, Math.ceil((xb - xa) / 12)), ys = Math.max(1, Math.ceil((yb - ya) / 12)); for (let v = Math.ceil(xa); v <= Math.floor(xb); v++) { s.add(f.line(X(v), Y(ya), X(v), Y(yb), "grid")); if (v % xs === 0 && X(v) - X(xa) > 10) s.add(f.text(X(v), Y(ya) + 13, String(v), { size: 10 })); } for (let v = Math.ceil(ya); v <= Math.floor(yb); v++) { s.add(f.line(X(xa), Y(v), X(xb), Y(v), "grid")); if (v % ys === 0 && Y(ya) - Y(v) > 8) s.add(f.text(X(xa) - 4, Y(v) + 4, String(v), { size: 10, a: "end" })); } }
    parcalar.forEach(([g, a, b]) => { let p = []; const bit = () => { if (p.length > 1) s.add(f.polyline(p, "plot")); p = []; }; for (let i = 0; i <= 160; i++) { const x = a + ((b - a) * i) / 160, y = g(x); if (Number.isFinite(y) && y >= ya && y <= yb) p.push([X(x), Y(y)]); else bit(); } bit(); });
    (o.isaret || []).forEach(([x, yz]) => s.add(f.line(X(x), Y(ya), X(x), Y(yb), "dash"), f.text(X(x), Y(0) + 15, yz, { size: 11, halo: true })));
    (o.nokta || []).forEach(([x, y, yz]) => s.add(f.dot(X(x), Y(y), 3.4), f.text(X(x) + 7, Y(y) - 7, yz, { size: 11, a: "start", halo: true })));
    (o.yatay || []).forEach(([y, yz]) => s.add(f.line(X(xa), Y(y), X(xb), Y(y), "dash"), f.text(X(xb) - 2, Y(y) - 6, yz, { size: 11, a: "end", halo: true })));
    (o.kesen || []).forEach(([x1, y1, x2, y2]) => s.add(f.line(X(x1), Y(y1), X(x2), Y(y2), "dash"), f.dot(X(x1), Y(y1), 3.4), f.dot(X(x2), Y(y2), 3.4)));
    if (o.not) s.add(f.text(W / 2, H - 6, o.not, { size: 12, cls: "mut" }));
    return s;
  };
  const kutu = (f, satir, o) => {
    const s = f.svg(310, 40 + 26 * satir.length + (o && o.not ? 20 : 0));
    s.add(f.rect(20, 14, 270, 18 + 26 * satir.length, "liq"));
    satir.forEach((t, i) => s.add(f.text(155, 38 + 26 * i, t, { size: 13 })));
    if (o && o.not) s.add(f.text(155, 40 + 26 * satir.length + 8, o.not, { size: 11, cls: "mut" }));
    return s;
  };
  const tablo = (f, satirlar) => {
    const n = satirlar[0].length, s = f.svg(310, 34 + 30 * satirlar.length), w0 = 70, cw = (280 - w0) / (n - 1);
    satirlar.forEach((r, i) => r.forEach((h, j) => { const x = 15 + (j === 0 ? 0 : w0 + (j - 1) * cw), w = j === 0 ? w0 : cw, y = 16 + i * 30; s.add(f.rect(x, y, w, 30, i === 0 || j === 0 ? "liq" : "thin"), f.text(x + w / 2, y + 20, String(h), { size: 12, cls: i === 0 || j === 0 ? "b" : undefined })); }));
    return s;
  };
  const { L3 } = QB.ORTAK;
  const say = (points, answer, text, solution, extra) => ({ kind: "number", points, unit: "", answer, text: L3(...text), solution: L3(...solution), ...(extra || {}) });
  const yazi = (text, model, rubric) => ({ kind: "text", text: L3(...text), model: L3(...model), rubric: rubric.map((r) => ({ points: 1, text: L3(...r) })) });
  const SON = ["Aşağıdaki soruları cevaplayınız.", "Answer the questions below.", "Beantworte die folgenden Fragen."];
  const gir = (tr, en, de) => T(tr + " " + SON[0], en + " " + SON[1], de + " " + SON[2]);
  // sayı doğrusu: noktalar = [[değer, üst yazı, cls]]; değerin kendisi alta yazılır
  const dogru = (f, lo, hi, noktalar, birim) => {
    const s = f.svg(320, 100), X = (v) => 24 + (264 * (v - lo)) / (hi - lo), y = 62;
    s.add(f.arrow(10, y, 310, y, "thin", 7));
    if (birim) s.add(f.text(308, y + 30, birim, { size: 11, cls: "mut", a: "end" }));
    noktalar.forEach(([v, ust, cls, alt]) => {
      s.add(f.line(X(v), y - 6, X(v), y + 6, "ln"), f.circle(X(v), y, 4.5, cls || "dot"));
      if (ust) s.add(f.text(X(v), y - 14, ust, { size: 12, cls: "b", halo: true }));
      s.add(f.text(X(v), y + 20, alt == null ? f.n(v) : alt, { size: 11, halo: true }));
    });
    return s;
  };
  // kırık çizgi grafiği: sol altta başlangıç, eksen adları, noktalar [[x, y]]
  const kirik = (f, pts, xr, yr, o) => {
    const s = f.svg(320, 196), x0 = 44, y0 = 160, W = 250, H = 132, X = (x) => x0 + (W * (x - xr[0])) / (xr[1] - xr[0]), Y = (y) => y0 - (H * (y - yr[0])) / (yr[1] - yr[0]);
    s.add(f.arrow(x0 - 6, y0, x0 + W + 14, y0, "thin", 7), f.arrow(x0, y0 + 6, x0, y0 - H - 16, "thin", 7));
    s.add(f.text(x0 + W + 12, y0 + 24, o.xad, { size: 11, a: "end", cls: "mut" }), f.text(x0 + 6, y0 - H - 14, o.yad, { size: 11, a: "start", cls: "mut" }));
    s.add(f.polyline(pts.map(([x, y]) => [X(x), Y(y)]), "plot"));
    (o.xt || []).forEach(([x, t]) => s.add(f.line(X(x), y0 - 4, X(x), y0 + 4, "ln"), f.text(X(x), y0 + 16, t, { size: 11, halo: true })));
    (o.yt || []).forEach(([y, t]) => s.add(f.line(x0 - 4, Y(y), x0 + 4, Y(y), "ln"), f.text(x0 - 8, Y(y) + 4, t, { size: 11, a: "end", halo: true })));
    (o.kesik || []).forEach(([x1, y1, x2, y2]) => s.add(f.line(X(x1), Y(y1), X(x2), Y(y2), "dash")));
    (o.et || []).forEach(([x, y, t]) => s.add(f.text(X(x), Y(y), t, { size: 12, cls: "b", halo: true })));
    return s;
  };
  // iki sütunlu bilgi kutusu (tablo)
  const bilgi = (f, satir, gen) => { const s = f.svg(320, 18 + 28 * satir.length); s.add(f.table(10, 8, gen || [170, 130], 28, satir)); return s; };

  const SEKIL = {

  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 10, ...t }));
  const AC = [
    // --- 1) harf şifresi ---
    {
      vars: { n: { min: 6, max: 10 }, v: { min: 2, max: 3 }, P3: "n * (n - 1) * (n - 2)", U3: "n * n * n", ses: "v * (n - 1) * (n - 2)", ss: "(n - v) * (n - v - 1) * (n - v - 2)" },
      where: [],
      text: gir("Bir kutu kilidinin şifresi, {n} farklı harften oluşan bir tuş takımından seçilen 3 harfin sırayla girilmesiyle açılıyor. Bu {n} harfin {v} tanesi sesli harftir.",
        "A box lock opens by entering 3 letters in order, chosen from a keypad of {n} different letters. {v} of the {n} letters are vowels.",
        "Ein Kastenschloss öffnet sich, wenn man nacheinander 3 Buchstaben eingibt, die aus einem Tastenfeld mit {n} verschiedenen Buchstaben gewählt werden. {v} der {n} Buchstaben sind Vokale."),
      figure: (v, f) => {
        const s = f.svg(320, 110), ses = ["A", "E", "I"].slice(0, v.v), sira = [...ses, ..."BCDFGHJK".split("")].slice(0, v.n);
        sira.forEach((h, i) => { const x = 14 + 30 * i; s.add(f.rect(x, 20, 26, 30, i < v.v ? "liq" : "obj"), f.rect(x, 20, 26, 30, "ln"), f.text(x + 13, 40, h, { size: 13, cls: "b" })); });
        [0, 1, 2].forEach((i) => s.add(f.rect(100 + 42 * i, 66, 34, 34, "obj"), f.rect(100 + 42 * i, 66, 34, 34, "ln"), f.text(117 + 42 * i, 88, "?", { size: 14, cls: "b" })));
        return s;
      },
      parts: [
        say(2, "P3", ["Harfleri birbirinden farklı kaç farklı şifre oluşturulabilir?", "How many codes with three different letters are possible?", "Wie viele Codes mit drei verschiedenen Buchstaben gibt es?"],
          ["{n} · {=n-1} · {=n-2} = {P3}.", "{n} · {=n-1} · {=n-2} = {P3}.", "{n} · {=n-1} · {=n-2} = {P3}."]),
        say(2, "U3", ["Harfler tekrar edebiliyorsa kaç farklı şifre oluşturulabilir?", "How many codes are possible if letters may repeat?", "Wie viele Codes gibt es, wenn sich Buchstaben wiederholen dürfen?"],
          ["Her haneye {n} seçenek: {n}³ = {U3}.", "{n} choices for each place: {n}³ = {U3}.", "{n} Möglichkeiten je Stelle: {n}³ = {U3}."]),
        say(2, "ses", ["Harfleri farklı olan ve ilk harfi sesli harf olan kaç şifre vardır?", "How many codes with different letters start with a vowel?", "Wie viele Codes mit verschiedenen Buchstaben beginnen mit einem Vokal?"],
          ["İlk harf {v} yolla, sonrakiler {=n-1} ve {=n-2} yolla: {v} · {=n-1} · {=n-2} = {ses}.", "First letter in {v} ways, then {=n-1} and {=n-2}: {v} · {=n-1} · {=n-2} = {ses}.", "Erster Buchstabe auf {v} Arten, dann {=n-1} und {=n-2}: {v} · {=n-1} · {=n-2} = {ses}."],
          { partial: [{ points: 1, text: L3("Önce kısıtlı haneyi seçer.", "Chooses the restricted place first.", "Wählt zuerst die eingeschränkte Stelle.") }] }),
        say(2, "ss / P3", ["Harfleri farklı şifreler arasından rastgele seçilen bir şifrede hiç sesli harf bulunmama olasılığı kaçtır? Sadeleştirilmiş kesir olarak yazınız.", "A code with different letters is chosen at random. What is the probability that it contains no vowel? Give a fraction in lowest terms.", "Ein Code mit verschiedenen Buchstaben wird zufällig gewählt. Wie groß ist die Wahrscheinlichkeit, dass kein Vokal vorkommt? Als gekürzter Bruch."],
          ["Sessiz harflerden: {=n-v} · {=n-v-1} · {=n-v-2} = {ss}; olasılık {ss} / {P3} = {=ss/P3:k}.", "From consonants only: {=n-v} · {=n-v-1} · {=n-v-2} = {ss}; probability {ss} / {P3} = {=ss/P3:k}.", "Nur Konsonanten: {=n-v} · {=n-v-1} · {=n-v-2} = {ss}; Wahrscheinlichkeit {ss} / {P3} = {=ss/P3:k}."],
          { kesir: true }),
        yazi(["ABC ve CBA şifreleri neden farklı sayılır? Bu durumun sayma yöntemini nasıl etkilediğini açıklayınız.", "Why are the codes ABC and CBA counted as different? Explain how this affects the counting method.", "Warum zählen die Codes ABC und CBA als verschieden? Erkläre, wie das die Zählweise beeinflusst."],
          ["Kilit harflerin girildiği sırayı kontrol eder; aynı harfler farklı sırada girilirse kilit açılmaz. Bu yüzden sıra önemlidir ve her hane için kalan seçenekler çarpılır. Sıra önemli olmasaydı aynı üç harfin 6 farklı sırası tek bir seçim sayılır ve sonuç {P3} / 6 = {=P3/6} olurdu.", "The lock checks the order in which the letters are entered; the same letters in another order do not open it. So order matters and the remaining choices for each place are multiplied. If order did not matter, the 6 orders of the same three letters would count once and the result would be {P3} / 6 = {=P3/6}.", "Das Schloss prüft die Reihenfolge; dieselben Buchstaben in anderer Reihenfolge öffnen es nicht. Die Reihenfolge zählt also, und man multipliziert die verbleibenden Möglichkeiten je Stelle. Wäre die Reihenfolge egal, zählten die 6 Anordnungen derselben drei Buchstaben einmal: {P3} / 6 = {=P3/6}."],
          [["Sıranın önemli olduğunu belirtir.", "States that order matters.", "Nennt, dass die Reihenfolge zählt."], ["Sıra önemsiz olsaydı 6'ya bölüneceğini gösterir.", "Shows division by 6 if order did not matter.", "Zeigt die Division durch 6 ohne Reihenfolge."]]),
      ],
    },
    // --- 2) iki makine ve koşullu olasılık ---
    {
      vars: { a: { values: [40, 50, 60, 70] }, dA: { min: 2, max: 5 }, dB: { values: [1, 2, 3, 4, 6] }, nA: "10 * a", kA: "a * dA / 10", kB: "(100 - a) * dB / 10", kT: "kA + kB" },
      where: ["dA != dB"],
      text: gir("Bir fabrikada günde 1000 parça üretiliyor. Parçaların %{a} kadarı A makinesinde, kalanı B makinesinde üretiliyor. A makinesinin ürettiği parçaların %{dA} kadarı, B makinesinin ürettiklerinin %{dB} kadarı kusurludur.",
        "A factory makes 1000 parts a day. {a} % are made on machine A, the rest on machine B. {dA} % of A's parts and {dB} % of B's parts are faulty.",
        "Eine Fabrik stellt täglich 1000 Teile her. {a} % entstehen auf Maschine A, der Rest auf Maschine B. {dA} % der Teile von A und {dB} % der Teile von B sind fehlerhaft."),
      figure: (v, f) => {
        const s = f.svg(320, 170);
        s.add(f.circle(30, 85, 5, "dot"), f.line(34, 82, 120, 44, "ln"), f.line(34, 88, 120, 126, "ln"));
        s.add(f.text(132, 48, "A", { size: 13, cls: "b", a: "start" }), f.text(132, 130, "B", { size: 13, cls: "b", a: "start" }), f.text(62, 52, "%" + f.n(v.a), { size: 11, halo: true }), f.text(62, 124, "%" + f.n(100 - v.a), { size: 11, halo: true }));
        [[44, v.dA], [126, v.dB]].forEach(([y, d]) => { s.add(f.line(148, y, 240, y - 26, "ln"), f.line(148, y, 240, y + 26, "ln"), f.text(248, y - 22, L(f, "kusurlu", "faulty", "fehlerhaft"), { size: 11, a: "start" }), f.text(248, y + 30, L(f, "sağlam", "sound", "in Ordnung"), { size: 11, a: "start" }), f.text(196, y - 24, "%" + f.n(d), { size: 11, halo: true })); });
        return s;
      },
      parts: [
        say(2, "kT", ["Bir günde toplam kaç kusurlu parça üretilir?", "How many faulty parts are made in a day in total?", "Wie viele fehlerhafte Teile entstehen an einem Tag insgesamt?"],
          ["A: {nA} parçanın %{dA} kadarı {kA}; B: {=1000-nA} parçanın %{dB} kadarı {kB}. Toplam {kT}.", "A: {dA} % of {nA} is {kA}; B: {dB} % of {=1000-nA} is {kB}. Total {kT}.", "A: {dA} % von {nA} sind {kA}; B: {dB} % von {=1000-nA} sind {kB}. Zusammen {kT}."]),
        say(2, "kT / 1000", ["Günün üretiminden rastgele seçilen bir parçanın kusurlu olma olasılığı kaçtır? Sadeleştirilmiş kesir olarak yazınız.", "A part is chosen at random from the day's output. What is the probability that it is faulty? Give a fraction in lowest terms.", "Ein Teil der Tagesproduktion wird zufällig gewählt. Wie groß ist die Wahrscheinlichkeit, dass es fehlerhaft ist? Als gekürzter Bruch."],
          ["{kT} / 1000 = {=kT/1000:k}.", "{kT} / 1000 = {=kT/1000:k}.", "{kT} / 1000 = {=kT/1000:k}."], { kesir: true }),
        say(2, "kA / kT", ["Seçilen parçanın kusurlu olduğu biliniyorsa A makinesinde üretilmiş olma olasılığı kaçtır?", "If the chosen part is known to be faulty, what is the probability that it came from machine A?", "Wenn das gewählte Teil fehlerhaft ist: Wie groß ist die Wahrscheinlichkeit, dass es von Maschine A stammt?"],
          ["Kusurlular içinde A'dan gelenler: {kA} / {kT} = {=kA/kT:k}.", "Among the faulty parts, those from A: {kA} / {kT} = {=kA/kT:k}.", "Unter den fehlerhaften Teilen die von A: {kA} / {kT} = {=kA/kT:k}."],
          { kesir: true, partial: [{ points: 1, text: L3("Örnek uzayı kusurlu parçalarla sınırlar.", "Restricts the sample space to faulty parts.", "Beschränkt den Ergebnisraum auf fehlerhafte Teile.") }] }),
        say(2, "(100 - dA) / 100", ["A makinesinden rastgele seçilen bir parçanın sağlam olma olasılığı kaçtır?", "What is the probability that a part chosen at random from machine A is sound?", "Wie groß ist die Wahrscheinlichkeit, dass ein zufälliges Teil von A in Ordnung ist?"],
          ["A'nın parçalarında sağlam oranı %{=100-dA}: {=(100-dA)/100:k}.", "The sound share of A's parts is {=100-dA} %: {=(100-dA)/100:k}.", "Der Anteil guter Teile bei A ist {=100-dA} %: {=(100-dA)/100:k}."], { kesir: true }),
        yazi(["\"Kusurlu bir parçanın A'dan gelme olasılığı\" ile \"A'dan gelen bir parçanın kusurlu olma olasılığı\" neden farklıdır? Bu sorudaki sayılarla açıklayınız.", "Why are \"the probability that a faulty part came from A\" and \"the probability that a part from A is faulty\" different? Explain with the numbers here.", "Warum unterscheiden sich \"Wahrscheinlichkeit, dass ein fehlerhaftes Teil von A stammt\" und \"Wahrscheinlichkeit, dass ein Teil von A fehlerhaft ist\"? Erkläre mit den Zahlen hier."],
          ["İki olasılıkta örnek uzay farklıdır. Birincisinde {kT} kusurlu parça içinde A'dan gelen {kA} parça sayılır: {=kA/kT:k}. İkincisinde A'nın ürettiği {nA} parça içinde kusurlu {kA} parça sayılır: {=kA/nA:k}. Pay aynı, payda farklı olduğundan sonuçlar farklıdır.", "The sample spaces differ. In the first, the {kA} parts from A are counted among the {kT} faulty parts: {=kA/kT:k}. In the second, the {kA} faulty parts are counted among the {nA} parts from A: {=kA/nA:k}. Same numerator, different denominator, so different results.", "Die Ergebnisräume sind verschieden. Im ersten Fall zählt man die {kA} Teile von A unter den {kT} fehlerhaften: {=kA/kT:k}. Im zweiten die {kA} fehlerhaften unter den {nA} Teilen von A: {=kA/nA:k}. Gleicher Zähler, anderer Nenner, daher verschiedene Ergebnisse."],
          [["Örnek uzayların farklı olduğunu belirtir.", "States that the sample spaces differ.", "Nennt die verschiedenen Ergebnisräume."], ["İki olasılığı sayılarla hesaplar.", "Computes both probabilities with numbers.", "Berechnet beide Wahrscheinlichkeiten."]]),
      ],
    },
    // --- 3) ızgarada en kısa yollar ---
    {
      vars: { m: { min: 3, max: 6 }, n: { min: 2, max: 4 }, tot: "pick(n - 1, (m + 2) * (m + 1) / 2, (m + 3) * (m + 2) * (m + 1) / 6, (m + 4) * (m + 3) * (m + 2) * (m + 1) / 24)", thru: "2 * pick(n - 1, m, (m + 1) * m / 2, (m + 2) * (m + 1) * m / 6)" },
      where: [],
      text: gir("Bir mahallede sokaklar kareli bir ızgara oluşturuyor. Bir kurye A köşesinden B köşesine yalnız doğuya ya da kuzeye giderek en kısa yoldan gidecektir. B, A'nın {m} blok doğusunda ve {n} blok kuzeyindedir. P köşesi A'nın 1 blok doğusunda ve 1 blok kuzeyindedir.",
        "The streets of a neighbourhood form a square grid. A courier goes from corner A to corner B by a shortest route, moving only east or north. B is {m} blocks east and {n} blocks north of A. Corner P is 1 block east and 1 block north of A.",
        "Die Straßen eines Viertels bilden ein Quadratgitter. Ein Kurier fährt auf kürzestem Weg von Ecke A nach Ecke B, nur nach Osten oder Norden. B liegt {m} Blocks östlich und {n} Blocks nördlich von A. Ecke P liegt 1 Block östlich und 1 Block nördlich von A."),
      figure: (v, f) => {
        const u = Math.min(250 / v.m, 110 / v.n), s = f.svg(320, v.n * u + 52), x0 = 32, y0 = v.n * u + 26;
        for (let i = 0; i <= v.m; i++) s.add(f.line(x0 + i * u, y0, x0 + i * u, y0 - v.n * u, "ln"));
        for (let j = 0; j <= v.n; j++) s.add(f.line(x0, y0 - j * u, x0 + v.m * u, y0 - j * u, "ln"));
        s.add(f.circle(x0, y0, 5, "dot"), f.circle(x0 + v.m * u, y0 - v.n * u, 5, "dot"), f.circle(x0 + u, y0 - u, 5, "obj"));
        s.add(f.text(x0 - 14, y0 + 16, "A", { size: 13, cls: "b" }), f.text(x0 + v.m * u + 12, y0 - v.n * u - 8, "B", { size: 13, cls: "b" }), f.text(x0 + u + 13, y0 - u - 9, "P", { size: 13, cls: "b", halo: true }));
        return s;
      },
      parts: [
        say(2, "tot", ["A'dan B'ye kaç farklı en kısa yol vardır?", "How many different shortest routes lead from A to B?", "Wie viele verschiedene kürzeste Wege führen von A nach B?"],
          ["{=m+n} adımın {n} tanesi kuzeye: C({=m+n}, {n}) = {tot}.", "{n} of the {=m+n} steps go north: C({=m+n}, {n}) = {tot}.", "{n} der {=m+n} Schritte gehen nach Norden: C({=m+n}, {n}) = {tot}."],
          { partial: [{ points: 1, text: L3("Toplam adım sayısını ve kuzey adımlarını doğru belirler.", "Identifies the total steps and the north steps correctly.", "Bestimmt Gesamt- und Nordschritte richtig.") }] }),
        say(2, "thru", ["Bu yolların kaç tanesi P köşesinden geçer?", "How many of these routes pass through corner P?", "Wie viele dieser Wege führen über Ecke P?"],
          ["A'dan P'ye 2 yol; P'den B'ye C({=m+n-2}, {=n-1}) = {=thru/2} yol. Çarpım {thru}.", "A to P: 2 routes; P to B: C({=m+n-2}, {=n-1}) = {=thru/2}. Product {thru}.", "A nach P: 2 Wege; P nach B: C({=m+n-2}, {=n-1}) = {=thru/2}. Produkt {thru}."]),
        say(2, "tot - thru", ["P köşesinden geçmeyen kaç en kısa yol vardır?", "How many shortest routes avoid corner P?", "Wie viele kürzeste Wege führen nicht über P?"],
          ["{tot} − {thru} = {=tot-thru}.", "{tot} − {thru} = {=tot-thru}.", "{tot} − {thru} = {=tot-thru}."]),
        say(2, "thru / tot", ["Kurye en kısa yollardan birini rastgele seçerse P'den geçme olasılığı kaçtır? Sadeleştirilmiş kesir olarak yazınız.", "If the courier picks a shortest route at random, what is the probability of passing P? Give a fraction in lowest terms.", "Wählt der Kurier zufällig einen kürzesten Weg: Wie groß ist die Wahrscheinlichkeit, über P zu fahren? Als gekürzter Bruch."],
          ["{thru} / {tot} = {=thru/tot:k}.", "{thru} / {tot} = {=thru/tot:k}.", "{thru} / {tot} = {=thru/tot:k}."], { kesir: true }),
        yazi(["En kısa yol sayısının neden {=m+n} adım içinden kuzeye gidilecek {n} adımı seçme sayısına eşit olduğunu açıklayınız.", "Explain why the number of shortest routes equals the number of ways to choose the {n} north steps among {=m+n} steps.", "Erkläre, warum die Anzahl der kürzesten Wege gleich der Anzahl der Möglichkeiten ist, aus {=m+n} Schritten die {n} Nordschritte auszuwählen."],
          ["Her en kısa yol tam {m} doğu ve {n} kuzey adımından oluşur; toplam {=m+n} adım vardır. Bir yolu belirlemek için hangi adımların kuzeye olduğunu söylemek yeter, kalanlar doğuya olur. Farklı seçimler farklı yollar verir ve her yol bir seçime karşılık gelir. Bu yüzden yol sayısı C({=m+n}, {n}) olur.", "Every shortest route consists of exactly {m} east and {n} north steps, {=m+n} steps in all. A route is fixed once we say which steps go north; the rest go east. Different choices give different routes and every route comes from one choice. So the count is C({=m+n}, {n}).", "Jeder kürzeste Weg besteht aus genau {m} Ost- und {n} Nordschritten, zusammen {=m+n}. Ein Weg ist festgelegt, sobald man sagt, welche Schritte nach Norden gehen; die übrigen gehen nach Osten. Verschiedene Auswahlen ergeben verschiedene Wege und jeder Weg entspricht einer Auswahl. Daher gibt es C({=m+n}, {n}) Wege."],
          [["Yolun {m} doğu ve {n} kuzey adımından oluştuğunu belirtir.", "States that a route has {m} east and {n} north steps.", "Nennt {m} Ost- und {n} Nordschritte."], ["Yollarla seçimler arasındaki birebir eşlemeyi açıklar.", "Explains the one-to-one match between routes and choices.", "Erklärt die eineindeutige Zuordnung."]]),
      ],
    },
    // --- 4) tekrarlı harflerle dizilim ---
    {
      vars: { iw: { min: 1, max: 5 }, cnt: "pick(iw, 30, 60, 60, 120, 420)", bas: "pick(iw, 12, 20, 12, 20, 120)", son: "pick(iw, 12, 30, 24, 60, 180)", sayi: "pick(iw, 5, 6, 5, 6, 7)" },
      where: [],
      text: gir("Bir kelime oyununda {if:iw == 1|K, A, Y, A, K|{if:iw == 2|A, N, A, N, A, S|{if:iw == 3|M, A, S, A, L|{if:iw == 4|S, A, L, A, T, A|K, E, L, E, B, E, K}}}} harf kartları yan yana diziliyor. Aynı harfi taşıyan kartlar birbirinden ayırt edilemiyor.",
        "In a word game the letter cards {if:iw == 1|K, A, Y, A, K|{if:iw == 2|A, N, A, N, A, S|{if:iw == 3|M, A, S, A, L|{if:iw == 4|S, A, L, A, T, A|K, E, L, E, B, E, K}}}} are laid out in a row. Cards with the same letter cannot be told apart.",
        "In einem Wortspiel werden die Buchstabenkarten {if:iw == 1|K, A, Y, A, K|{if:iw == 2|A, N, A, N, A, S|{if:iw == 3|M, A, S, A, L|{if:iw == 4|S, A, L, A, T, A|K, E, L, E, B, E, K}}}} in eine Reihe gelegt. Karten mit gleichem Buchstaben sind nicht unterscheidbar."),
      figure: (v, f) => {
        const k = ["KAYAK", "ANANAS", "MASAL", "SALATA", "KELEBEK"][v.iw - 1].split(""), s = f.svg(320, 90), w = 36, x0 = 160 - (k.length * (w + 6) - 6) / 2;
        k.forEach((h, i) => s.add(f.rect(x0 + i * (w + 6), 22, w, 46, "obj"), f.rect(x0 + i * (w + 6), 22, w, 46, "ln"), f.text(x0 + i * (w + 6) + w / 2, 52, h, { size: 18, cls: "b" })));
        return s;
      },
      parts: [
        say(2, "cnt", ["Kartlarla kaç farklı dizilim yapılabilir?", "How many different arrangements of the cards are possible?", "Wie viele verschiedene Anordnungen der Karten gibt es?"],
          ["{sayi} kart için {sayi}! sıralama vardır; aynı harflerin kendi aralarında yer değiştirmesi aynı dizilimi verir. Bu sıralamalara bölününce {cnt} bulunur.", "{sayi} cards have {sayi}! orders; swapping equal letters gives the same arrangement. Dividing by those swaps gives {cnt}.", "{sayi} Karten haben {sayi}! Reihenfolgen; Vertauschen gleicher Buchstaben ergibt dieselbe Anordnung. Teilt man durch diese Vertauschungen, erhält man {cnt}."],
          { partial: [{ points: 1, text: L3("Tekrar eden harfler için bölmeyi kurar.", "Sets up the division for repeated letters.", "Stellt die Division für Wiederholungen auf.") }] }),
        say(2, "bas", ["Bu dizilimlerin kaç tanesi {if:iw == 2|N|{if:iw == 3|M|{if:iw == 4|S|K}}} harfiyle başlar?", "How many of these arrangements start with the letter {if:iw == 2|N|{if:iw == 3|M|{if:iw == 4|S|K}}}?", "Wie viele dieser Anordnungen beginnen mit {if:iw == 2|N|{if:iw == 3|M|{if:iw == 4|S|K}}}?"],
          ["İlk kart sabitlenir; kalan {=sayi-1} kart, tekrarlar hesaba katılarak {bas} yolla dizilir.", "The first card is fixed; the other {=sayi-1} cards can be arranged in {bas} ways, allowing for repeats.", "Die erste Karte ist fest; die übrigen {=sayi-1} lassen sich unter Beachtung der Wiederholungen auf {bas} Arten legen."]),
        say(2, "son", ["Bu dizilimlerin kaç tanesi {if:iw == 5|E|A} harfiyle biter?", "How many of these arrangements end with the letter {if:iw == 5|E|A}?", "Wie viele dieser Anordnungen enden mit {if:iw == 5|E|A}?"],
          ["Son kart sabitlenir; kalan {=sayi-1} kart {son} yolla dizilir.", "The last card is fixed; the other {=sayi-1} cards can be arranged in {son} ways.", "Die letzte Karte ist fest; die übrigen {=sayi-1} lassen sich auf {son} Arten legen."]),
        say(2, "1 / cnt", ["Kartlar rastgele dizilirse oyunun başındaki dizilimin aynen oluşma olasılığı kaçtır?", "If the cards are arranged at random, what is the probability of getting exactly the starting arrangement?", "Wie groß ist die Wahrscheinlichkeit, bei zufälliger Anordnung genau die Anfangsanordnung zu erhalten?"],
          ["Dizilimlerin hepsi eşit olasılıklıdır: 1 / {cnt}.", "All arrangements are equally likely: 1 / {cnt}.", "Alle Anordnungen sind gleich wahrscheinlich: 1 / {cnt}."], { kesir: true }),
        yazi(["Dizilim sayısını bulurken neden {sayi}! sayısını aynı harflerin sıralama sayılarına böldüğünüzü açıklayınız.", "Explain why you divide {sayi}! by the numbers of orderings of the repeated letters.", "Erkläre, warum man {sayi}! durch die Anzahl der Anordnungen der wiederholten Buchstaben teilt."],
          ["Kartlar farklı olsaydı {sayi}! dizilim olurdu. Aynı harfli kartlar ayırt edilemediğinden, onların kendi aralarında yer değiştirmesi yeni bir dizilim oluşturmaz. Her gerçek dizilim bu yer değiştirme sayısı kadar kez sayılmış olur; bölme, fazla sayılanları atar.", "If all cards were different there would be {sayi}! arrangements. Cards with the same letter cannot be told apart, so swapping them creates no new arrangement. Each real arrangement has been counted as many times as these swaps; dividing removes the overcount.", "Wären alle Karten verschieden, gäbe es {sayi}! Anordnungen. Gleiche Buchstaben sind nicht unterscheidbar, ihr Vertauschen ergibt keine neue Anordnung. Jede echte Anordnung wurde so oft gezählt, wie es solche Vertauschungen gibt; die Division entfernt die Mehrfachzählung."],
          [["Aynı harflerin yer değiştirmesinin yeni dizilim vermediğini belirtir.", "States that swapping equal letters gives no new arrangement.", "Nennt, dass Vertauschen gleicher Buchstaben nichts Neues ergibt."], ["Bölmenin fazla sayımı giderdiğini açıklar.", "Explains that dividing removes the overcount.", "Erklärt, dass die Division die Mehrfachzählung entfernt."]]),
      ],
    },
    // --- 5) iki okçu ---
    {
      vars: { i: { min: 1, max: 6 }, j: { min: 1, max: 6 }, pa: "pick(i, 1, 2, 3, 3, 4, 2)", pb: "pick(i, 2, 3, 4, 5, 5, 5)", qa: "pick(j, 1, 2, 3, 3, 4, 2)", qb: "pick(j, 2, 3, 4, 5, 5, 5)",
        iki: "pa * qa / (pb * qb)", hic: "(pb - pa) * (qb - qa) / (pb * qb)" },
      where: ["i != j"],
      text: gir("İki okçu aynı hedefe birer ok atıyor. Birinci okçunun hedefi vurma olasılığı {pa}/{pb}, ikinci okçunun hedefi vurma olasılığı {qa}/{qb} olarak veriliyor. Okçuların atışları birbirini etkilemiyor.",
        "Two archers each shoot one arrow at the same target. The first hits with probability {pa}/{pb}, the second with probability {qa}/{qb}. The shots do not affect each other.",
        "Zwei Bogenschützen schießen je einen Pfeil auf dasselbe Ziel. Der erste trifft mit Wahrscheinlichkeit {pa}/{pb}, der zweite mit {qa}/{qb}. Die Schüsse beeinflussen sich nicht."),
      figure: (v, f) => {
        const s = f.svg(320, 130);
        [100, 220].forEach((cx, i) => { [34, 24, 14, 5].forEach((r, k) => s.add(f.circle(cx, 60, r, k % 2 ? "liq" : "obj"))); s.add(f.text(cx, 116, (i ? "2: " + f.n(v.qa) + "/" + f.n(v.qb) : "1: " + f.n(v.pa) + "/" + f.n(v.pb)), { size: 12, cls: "b" })); });
        return s;
      },
      parts: [
        say(2, "iki", ["İki okçunun da hedefi vurma olasılığı kaçtır?", "What is the probability that both archers hit?", "Wie groß ist die Wahrscheinlichkeit, dass beide treffen?"],
          ["Bağımsız olaylar: {pa}/{pb} · {qa}/{qb} = {=iki:k}.", "Independent events: {pa}/{pb} · {qa}/{qb} = {=iki:k}.", "Unabhängige Ereignisse: {pa}/{pb} · {qa}/{qb} = {=iki:k}."], { kesir: true }),
        say(2, "hic", ["Hiçbirinin hedefi vuramama olasılığı kaçtır?", "What is the probability that neither hits?", "Wie groß ist die Wahrscheinlichkeit, dass keiner trifft?"],
          ["(1 − {pa}/{pb}) · (1 − {qa}/{qb}) = {=(pb-pa)/pb:k} · {=(qb-qa)/qb:k} = {=hic:k}.", "(1 − {pa}/{pb}) · (1 − {qa}/{qb}) = {=(pb-pa)/pb:k} · {=(qb-qa)/qb:k} = {=hic:k}.", "(1 − {pa}/{pb}) · (1 − {qa}/{qb}) = {=(pb-pa)/pb:k} · {=(qb-qa)/qb:k} = {=hic:k}."],
          { kesir: true, partial: [{ points: 1, text: L3("Iskalama olasılıklarını doğru bulur.", "Finds the miss probabilities correctly.", "Findet die Fehlwahrscheinlichkeiten richtig.") }] }),
        say(2, "1 - hic", ["Hedefin en az bir kez vurulma olasılığı kaçtır?", "What is the probability that the target is hit at least once?", "Wie groß ist die Wahrscheinlichkeit, dass das Ziel mindestens einmal getroffen wird?"],
          ["Tümleyen: 1 − {=hic:k} = {=1-hic:k}.", "Complement: 1 − {=hic:k} = {=1-hic:k}.", "Gegenereignis: 1 − {=hic:k} = {=1-hic:k}."], { kesir: true }),
        say(2, "1 - hic - iki", ["Hedefin tam bir kez vurulma olasılığı kaçtır?", "What is the probability that the target is hit exactly once?", "Wie groß ist die Wahrscheinlichkeit, dass das Ziel genau einmal getroffen wird?"],
          ["En az bir kez vurulma olasılığından iki kez vurulmayı çıkarın: {=1-hic:k} − {=iki:k} = {=1-hic-iki:k}.", "Subtract hitting twice from hitting at least once: {=1-hic:k} − {=iki:k} = {=1-hic-iki:k}.", "Von mindestens einem Treffer zwei Treffer abziehen: {=1-hic:k} − {=iki:k} = {=1-hic-iki:k}."], { kesir: true }),
        yazi(["Bir öğrenci \"En az bir isabet olasılığı {pa}/{pb} + {qa}/{qb} toplamıdır\" diyor. Bu yöntemin neden yanlış olduğunu açıklayınız.", "A student says the probability of at least one hit is {pa}/{pb} + {qa}/{qb}. Explain why this is wrong.", "Jemand sagt, die Wahrscheinlichkeit für mindestens einen Treffer sei {pa}/{pb} + {qa}/{qb}. Erkläre, warum das falsch ist."],
          ["İki okçunun birlikte isabet ettiği durum bu toplamda iki kez sayılır, çünkü olaylar ayrık değildir. Doğrusu {pa}/{pb} + {qa}/{qb} − {=iki:k} = {=1-hic:k} olur. Toplam ayrıca 1 sayısını geçebilir; bir olasılık 1'den büyük olamaz.", "The case where both hit is counted twice in the sum, because the events are not disjoint. The correct value is {pa}/{pb} + {qa}/{qb} − {=iki:k} = {=1-hic:k}. The sum can even exceed 1, and no probability can.", "Der Fall, dass beide treffen, wird in der Summe doppelt gezählt, weil die Ereignisse nicht unvereinbar sind. Richtig ist {pa}/{pb} + {qa}/{qb} − {=iki:k} = {=1-hic:k}. Die Summe kann sogar größer als 1 sein, eine Wahrscheinlichkeit nicht."],
          [["Olayların ayrık olmadığını belirtir.", "States that the events are not disjoint.", "Nennt, dass die Ereignisse nicht unvereinbar sind."], ["Doğru sonucu hesaplar.", "Computes the correct result.", "Berechnet das richtige Ergebnis."]]),
      ],
    },
  ];
  add({ id: "yazili-mat-10-olasilik-karar", topic: "mat-olasilik", level: 3, type: "yazili", skills: ["model", "hesap", "gerekce"], ...AC[0], scenarios: [{}, ...AC.slice(1)] });
})();
