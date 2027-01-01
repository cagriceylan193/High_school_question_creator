// MATEMATİK · 9. sınıf, fonksiyonlar (açık uçlu, #306): kütüphanede eşleme, bisiklet yolculuğu grafiği, basamaklı
// otopark ücreti, iki asansörün doğrusal hareketi ve sabit çevreli dikdörtgende kenar ilişkisi. Her kurgunun kendi şekli vardır.
// Tüm metinler bu proje için özgün yazılmıştır; tools/solvers-matematik-9-fonksiyon-acik.js değerleri tek tek hesaplayarak bağımsız çözer.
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
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 9, ...t }));
  const AC = [
    // --- 1) kütüphanede eşleme ---
    {
      vars: { b1: { min: 0, max: 4 }, b2: { min: 0, max: 4 }, b3: { min: 0, max: 4 }, b4: { min: 0, max: 4 }, b5: { min: 0, max: 4 },
        img: "1 + if(b2 != b1, 1, 0) + if(b3 != b1, 1, 0) * if(b3 != b2, 1, 0) + if(b4 != b1, 1, 0) * if(b4 != b2, 1, 0) * if(b4 != b3, 1, 0) + if(b5 != b1, 1, 0) * if(b5 != b2, 1, 0) * if(b5 != b3, 1, 0) * if(b5 != b4, 1, 0)",
        ayni: "1 + if(b2 == b1, 1, 0) + if(b3 == b1, 1, 0) + if(b4 == b1, 1, 0) + if(b5 == b1, 1, 0)", top: "b1 + b2 + b3 + b4 + b5" },
      where: ["img >= 3", "img <= 4", "ayni >= 2"],
      text: gir("Bir okul kütüphanesinde beş öğrencinin bu hafta ödünç aldığı kitap sayıları şemada gösterilmiştir. Her öğrenciye ödünç aldığı kitap sayısını eşleyen kurala f diyelim: f, Ö1, Ö2, Ö3, Ö4, Ö5 öğrencilerinin kümesinden 0, 1, 2, 3, 4 sayılarının kümesine tanımlıdır.",
        "The diagram shows how many books five students borrowed from the school library this week. Let f be the rule assigning to each student the number of books borrowed: from the set of students Ö1, Ö2, Ö3, Ö4, Ö5 to the set of numbers 0, 1, 2, 3, 4.",
        "Das Diagramm zeigt, wie viele Bücher fünf Schüler diese Woche in der Schulbibliothek ausgeliehen haben. f ordne jedem Schüler die Anzahl der Bücher zu: von der Menge der Schüler Ö1, Ö2, Ö3, Ö4, Ö5 in die Menge der Zahlen 0, 1, 2, 3, 4."),
      figure: (v, f) => {
        const s = f.svg(320, 190), b = [v.b1, v.b2, v.b3, v.b4, v.b5];
        s.add(f.ellipse ? f.ellipse(80, 98, 44, 84, "ln") : f.rect(40, 14, 80, 168, "ln"), f.ellipse ? f.ellipse(240, 98, 44, 84, "ln") : f.rect(200, 14, 80, 168, "ln"));
        b.forEach((y, i) => { const y1 = 34 + 32 * i, y2 = 34 + 32 * y; s.add(f.text(80, y1 + 4, "Ö" + (i + 1), { size: 12, cls: "b" }), f.arrow(98, y1, 222, y2, "thin", 6)); });
        [0, 1, 2, 3, 4].forEach((n) => s.add(f.text(240, 38 + 32 * n, String(n), { size: 12, cls: "b" })));
        s.add(f.text(80, 188, "A", { size: 12, cls: "mut" }), f.text(240, 188, "B", { size: 12, cls: "mut" }));
        return s;
      },
      parts: [
        say(2, "b3", ["f(Ö3) kaçtır?", "What is f(Ö3)?", "Wie groß ist f(Ö3)?"],
          ["Şemada Ö3, {b3} sayısına eşlenmiştir.", "In the diagram Ö3 is mapped to {b3}.", "Im Diagramm wird Ö3 auf {b3} abgebildet."]),
        say(2, "img", ["f fonksiyonunun görüntü kümesi kaç elemanlıdır?", "How many elements does the image of f have?", "Wie viele Elemente hat die Bildmenge von f?"],
          ["Görüntü kümesi, okların ulaştığı sayılardan oluşur; farklı olanlar sayılınca {img} eleman bulunur.", "The image consists of the numbers reached by arrows; counting the different ones gives {img}.", "Die Bildmenge besteht aus den erreichten Zahlen; die verschiedenen gezählt ergeben {img}."],
          { partial: [{ points: 1, text: L3("Görüntü kümesini değer kümesiyle karıştırmadan yazar.", "Writes the image without confusing it with the codomain.", "Verwechselt Bildmenge nicht mit Zielmenge.") }] }),
        say(2, "ayni", ["f(x) = {b1} eşitliğini sağlayan kaç öğrenci vardır?", "How many students satisfy f(x) = {b1}?", "Wie viele Schüler erfüllen f(x) = {b1}?"],
          ["{b1} sayısına gelen okların sayısı {ayni}.", "The number of arrows ending at {b1} is {ayni}.", "Die Anzahl der Pfeile nach {b1} ist {ayni}."]),
        say(2, "top", ["Beş öğrenci bu hafta toplam kaç kitap ödünç almıştır?", "How many books did the five students borrow in total this week?", "Wie viele Bücher haben die fünf Schüler insgesamt ausgeliehen?"],
          ["{b1} + {b2} + {b3} + {b4} + {b5} = {top}.", "{b1} + {b2} + {b3} + {b4} + {b5} = {top}.", "{b1} + {b2} + {b3} + {b4} + {b5} = {top}."]),
        yazi(["f bir fonksiyondur. Her kitap sayısını, o kadar kitap alan öğrenciye eşleyen ters kural neden bir fonksiyon değildir? Şemadan örnekle açıklayınız.", "f is a function. Why is the reverse rule, assigning each number of books to the student who borrowed that many, not a function? Explain with an example from the diagram.", "f ist eine Funktion. Warum ist die umgekehrte Zuordnung, die jeder Bücherzahl den Schüler mit so vielen Büchern zuordnet, keine Funktion? Erkläre mit einem Beispiel aus dem Diagramm."],
          ["Fonksiyonda tanım kümesinin her elemanı tam bir elemana eşlenmelidir. {b1} sayısına {ayni} öğrenci karşılık gelir; ters kuralda {b1} tek bir öğrenciye eşlenemez. Ayrıca hiçbir öğrencinin almadığı sayılar ({=5-img} tane) hiçbir öğrenciye eşlenmez. Bu iki nedenle ters kural fonksiyon değildir.", "In a function every element of the domain must be mapped to exactly one element. {ayni} students belong to the number {b1}, so the reverse rule cannot send {b1} to a single student. Also the numbers no student borrowed ({=5-img} of them) are sent nowhere. For both reasons the reverse rule is not a function.", "Bei einer Funktion wird jedes Element der Definitionsmenge genau einem Element zugeordnet. Zur Zahl {b1} gehören {ayni} Schüler; die Umkehrung kann {b1} nicht einem einzigen Schüler zuordnen. Außerdem werden Zahlen, die niemand hat ({=5-img} Stück), gar nicht zugeordnet. Deshalb ist die Umkehrung keine Funktion."],
          [["Fonksiyonun tanımını doğru kullanır.", "Uses the definition of a function correctly.", "Verwendet die Definition richtig."], ["Birden çok öğrenciye giden bir sayıyı örnek verir.", "Gives a number belonging to several students.", "Nennt eine Zahl mit mehreren Schülern."], ["Eşlenmeyen sayıları da belirtir.", "Also mentions numbers left unmapped.", "Nennt auch nicht zugeordnete Zahlen."]]),
      ],
    },
    // --- 2) bisiklet yolculuğu grafiği ---
    {
      vars: { d: { min: 3, max: 12 }, t1: { values: [20, 30, 60] }, t2: { values: [10, 15, 20, 25, 30] }, t3: { values: [15, 20, 30, 60] } },
      where: ["t3 != t1"],
      text: gir("Bir bisikletli evinden çıkıp düz bir yoldan bir göle gidiyor, gölde bir süre dinleniyor ve aynı yoldan evine dönüyor. Grafik, bisikletlinin evinden uzaklığını (km) zamana (dakika) göre gösteriyor.",
        "A cyclist leaves home, rides along a straight road to a lake, rests there for a while and returns home by the same road. The graph shows the distance from home (km) against time (minutes).",
        "Jemand fährt mit dem Fahrrad von zu Hause auf einer geraden Straße zu einem See, ruht sich dort aus und fährt auf derselben Straße zurück. Der Graph zeigt den Abstand von zu Hause (km) in Abhängigkeit von der Zeit (Minuten)."),
      figure: (v, f) => { const T = v.t1 + v.t2 + v.t3; return kirik(f, [[0, 0], [v.t1, v.d], [v.t1 + v.t2, v.d], [T, 0]], [0, T * 1.24], [0, v.d * 1.25], { xad: L(f, "t (dk)", "t (min)", "t (min)"), yad: L(f, "uzaklık (km)", "distance (km)", "Abstand (km)"), xt: [[v.t1, f.n(v.t1)], [v.t1 + v.t2, f.n(v.t1 + v.t2)], [T, f.n(T)]], yt: [[v.d, f.n(v.d)]], kesik: [[0, v.d, v.t1, v.d], [v.t1, 0, v.t1, v.d], [v.t1 + v.t2, 0, v.t1 + v.t2, v.d]] }); },
      parts: [
        say(2, "60 * d / t1", ["Bisikletli göle giderken saatte kaç km hızla gitmiştir?", "At what speed, in km per hour, did the cyclist ride to the lake?", "Mit wie vielen km pro Stunde fuhr die Person zum See?"],
          ["{d} km {t1} dakikada: {d} / {t1} · 60 = {=60*d/t1} km/sa.", "{d} km in {t1} minutes: {d} / {t1} · 60 = {=60*d/t1} km/h.", "{d} km in {t1} Minuten: {d} / {t1} · 60 = {=60*d/t1} km/h."],
          { partial: [{ points: 1, text: L3("Dakikayı saate çevirmeyi unutur.", "Forgets to convert minutes to hours.", "Vergisst die Umrechnung in Stunden.") }] }),
        say(2, "t2", ["Bisikletli gölde kaç dakika dinlenmiştir?", "How many minutes did the cyclist rest at the lake?", "Wie viele Minuten ruhte die Person am See?"],
          ["Uzaklığın değişmediği yatay parça {t1}. dakikadan {=t1+t2}. dakikaya kadar: {t2} dakika.", "The horizontal part runs from minute {t1} to minute {=t1+t2}: {t2} minutes.", "Der waagerechte Teil reicht von Minute {t1} bis {=t1+t2}: {t2} Minuten."]),
        say(2, "60 * d / t3", ["Dönüşte saatte kaç km hızla gidilmiştir?", "At what speed, in km per hour, did the cyclist ride back?", "Mit wie vielen km pro Stunde ging es zurück?"],
          ["{d} km {t3} dakikada: {=60*d/t3} km/sa.", "{d} km in {t3} minutes: {=60*d/t3} km/h.", "{d} km in {t3} Minuten: {=60*d/t3} km/h."]),
        say(2, "d / 2", ["Bisikletli evden çıktıktan {=t1/2} dakika sonra evinden kaç km uzaktadır?", "How far from home, in km, is the cyclist {=t1/2} minutes after leaving?", "Wie weit (km) ist die Person {=t1/2} Minuten nach dem Start von zu Hause entfernt?"],
          ["Gidiş sabit hızlı olduğundan sürenin yarısında yolun yarısı alınır: {d} / 2 = {=d/2}.", "The outward ride is at constant speed, so half the time gives half the way: {d} / 2 = {=d/2}.", "Die Hinfahrt hat konstantes Tempo; in der halben Zeit ist der halbe Weg geschafft: {d} / 2 = {=d/2}."]),
        yazi(["Grafiğin yatay parçası ne anlama gelir? Dönüş parçasının gidiş parçasından {if:t3 < t1|daha dik|daha yatık} olmasını yorumlayınız.", "What does the horizontal part of the graph mean? Interpret why the return part is {if:t3 < t1|steeper|less steep} than the outward part.", "Was bedeutet der waagerechte Teil des Graphen? Deute, warum der Rückweg {if:t3 < t1|steiler|flacher} ist als der Hinweg."],
          ["Yatay parçada zaman geçtiği hâlde uzaklık değişmez; bisikletli durmaktadır. Parçanın dikliği birim zamanda alınan yolu, yani hızı gösterir. Dönüş {t3} dakika, gidiş {t1} dakika sürdüğü için dönüşte hız {if:t3 < t1|daha büyüktür|daha küçüktür}: {=60*d/t3} km/sa ile {=60*d/t1} km/sa.", "On the horizontal part time passes but the distance does not change; the cyclist is stopped. The steepness shows the distance covered per unit time, that is, the speed. The return takes {t3} minutes and the outward ride {t1}, so the return speed is {if:t3 < t1|higher|lower}: {=60*d/t3} km/h against {=60*d/t1} km/h.", "Auf dem waagerechten Teil vergeht Zeit, der Abstand ändert sich nicht; die Person steht. Die Steilheit zeigt den Weg pro Zeit, also die Geschwindigkeit. Der Rückweg dauert {t3}, der Hinweg {t1} Minuten, also ist die Rückfahrt {if:t3 < t1|schneller|langsamer}: {=60*d/t3} km/h gegenüber {=60*d/t1} km/h."],
          [["Yatay parçayı durma olarak yorumlar.", "Interprets the flat part as being stopped.", "Deutet den flachen Teil als Stillstand."], ["Dikliği hızla ilişkilendirir.", "Links steepness to speed.", "Verbindet Steilheit mit Geschwindigkeit."]]),
      ],
    },
    // --- 3) basamaklı otopark ücreti ---
    {
      vars: { h0: { min: 1, max: 3 }, F: { values: [40, 50, 60, 70] }, e: { values: [15, 20, 25, 30] }, k: { min: 1, max: 4 }, j: { min: 2, max: 6 },
        u2: "F + e * (k + 1)", Y: "F + e * j", cnt: "1 + min(12 - h0, floor((99 - F) / e))" },
      where: ["k + 1 != j"],
      text: gir("Bir otoparkta ilk {h0} saat için {F} TL ödeniyor. Bu süreden sonra başlayan her saat için {e} TL daha ekleniyor; saatin bir kısmı kullanılsa bile o saatin tamamı ödenir. Ücret, park süresinin bir fonksiyonudur.",
        "A car park charges {F} TL for the first {h0} hours. After that, {e} TL is added for every hour started; part of an hour is charged as a whole hour. The charge is a function of the parking time.",
        "Ein Parkhaus verlangt {F} TL für die ersten {h0} Stunden. Danach kommen für jede angefangene Stunde {e} TL hinzu; eine angefangene Stunde zählt voll. Die Gebühr ist eine Funktion der Parkdauer."),
      figure: (v, f) => {
        const s = f.svg(320, 190), x0 = 44, y0 = 160, W = 250, H = 130, hmax = v.h0 + 4, ymax = v.F + 5 * v.e, X = (t) => x0 + (W * t) / hmax, Y = (u) => y0 - (H * u) / ymax;
        s.add(f.arrow(x0 - 6, y0, x0 + W + 14, y0, "thin", 7), f.arrow(x0, y0 + 6, x0, y0 - H - 16, "thin", 7), f.text(x0 + W + 12, y0 + 22, L(f, "saat", "hours", "Std."), { size: 11, a: "end", cls: "mut" }), f.text(x0 + 6, y0 - H - 14, "TL", { size: 11, a: "start", cls: "mut" }));
        s.add(f.line(X(0), Y(v.F), X(v.h0), Y(v.F), "plot"), f.circle(X(0), Y(v.F), 3.5, "obj"), f.circle(X(v.h0), Y(v.F), 3.5, "dot"));
        for (let i = 0; i < 4; i++) { const a = v.h0 + i, u = v.F + v.e * (i + 1); s.add(f.line(X(a), Y(u), X(a + 1), Y(u), "plot"), f.circle(X(a), Y(u), 3.5, "obj"), f.circle(X(a + 1), Y(u), 3.5, "dot")); }
        s.add(f.text(x0 - 6, Y(v.F) + 4, f.n(v.F), { size: 11, a: "end" }), f.text(X(v.h0), y0 + 16, f.n(v.h0), { size: 11 }));
        return s;
      },
      parts: [
        say(2, "F", ["{=60*h0-20} dakika park eden bir sürücü kaç TL öder?", "How much does a driver who parks for {=60*h0-20} minutes pay, in TL?", "Wie viel TL zahlt, wer {=60*h0-20} Minuten parkt?"],
          ["{=60*h0-20} dakika, ilk {h0} saatin içindedir: {F} TL.", "{=60*h0-20} minutes are within the first {h0} hours: {F} TL.", "{=60*h0-20} Minuten liegen in den ersten {h0} Stunden: {F} TL."]),
        say(2, "u2", ["{=h0+k} saat 15 dakika park eden bir sürücü kaç TL öder?", "How much does a driver who parks for {=h0+k} hours 15 minutes pay, in TL?", "Wie viel TL zahlt, wer {=h0+k} Stunden 15 Minuten parkt?"],
          ["İlk {h0} saatten sonra {k} saat 15 dakika kalır; bu {=k+1} başlanmış saattir: {F} + {=k+1} · {e} = {u2}.", "After the first {h0} hours, {k} hours 15 minutes remain, i.e. {=k+1} hours started: {F} + {=k+1} · {e} = {u2}.", "Nach den ersten {h0} Stunden bleiben {k} Stunden 15 Minuten, also {=k+1} angefangene Stunden: {F} + {=k+1} · {e} = {u2}."],
          { partial: [{ points: 1, text: L3("Başlanmış saati tam saat saymayı unutur.", "Forgets to count the started hour in full.", "Zählt die angefangene Stunde nicht voll.") }] }),
        say(2, "h0 + j", ["{Y} TL ödeyen bir sürücü en çok kaç saat park etmiş olabilir?", "A driver paid {Y} TL. At most how many hours can the car have been parked?", "Jemand zahlte {Y} TL. Wie viele Stunden wurde höchstens geparkt?"],
          ["({Y} − {F}) / {e} = {j} ek saat; en çok {h0} + {j} = {=h0+j} saat.", "({Y} − {F}) / {e} = {j} extra hours; at most {h0} + {j} = {=h0+j} hours.", "({Y} − {F}) / {e} = {j} zusätzliche Stunden; höchstens {h0} + {j} = {=h0+j} Stunden."]),
        say(2, "cnt", ["Park süresi en çok 12 saat olduğunda, ödenebilecek ücretlerden kaç tanesi 100 TL'den azdır?", "If parking lasts at most 12 hours, how many of the possible charges are less than 100 TL?", "Wie viele der möglichen Gebühren liegen unter 100 TL, wenn höchstens 12 Stunden geparkt wird?"],
          ["Ücretler {F}, {=F+e}, {=F+2*e}, … biçimindedir; 100 TL'den küçük olanlar ve 12 saati aşmayanlar sayılınca {cnt} bulunur.", "The charges are {F}, {=F+e}, {=F+2*e}, …; counting those below 100 TL within 12 hours gives {cnt}.", "Die Gebühren sind {F}, {=F+e}, {=F+2*e}, …; die unter 100 TL innerhalb von 12 Stunden gezählt ergeben {cnt}."]),
        yazi(["Bu ücret fonksiyonunun grafiği neden tek bir doğru değil de basamaklardan oluşur? {=h0+2} saat ile {=h0+2} saat 1 dakika için ücretlerin farkını kullanarak açıklayınız.", "Why is the graph of this charge function made of steps instead of a single line? Explain using the charges for {=h0+2} hours and {=h0+2} hours 1 minute.", "Warum besteht der Graph dieser Gebührenfunktion aus Stufen statt aus einer Geraden? Erkläre mit den Gebühren für {=h0+2} Stunden und {=h0+2} Stunden 1 Minute."],
          ["Ücret, geçen zamanla sürekli artmaz; yalnız yeni bir saat başladığında {e} TL sıçrar. Bir saat içinde ücret sabit kalır, bu yüzden grafik yatay basamaklardan oluşur. {=h0+2} saat için {=F+2*e} TL ödenirken {=h0+2} saat 1 dakika için yeni saat başladığından {=F+3*e} TL ödenir: bir dakikalık fark ücreti {e} TL artırır.", "The charge does not grow continuously with time; it jumps by {e} TL only when a new hour starts. Within an hour it stays constant, so the graph consists of horizontal steps. For {=h0+2} hours one pays {=F+2*e} TL, but for {=h0+2} hours 1 minute a new hour has started, so {=F+3*e} TL: one minute more raises the charge by {e} TL.", "Die Gebühr wächst nicht stetig mit der Zeit; sie springt um {e} TL, wenn eine neue Stunde beginnt. Innerhalb einer Stunde bleibt sie gleich, daher besteht der Graph aus waagerechten Stufen. Für {=h0+2} Stunden zahlt man {=F+2*e} TL, für {=h0+2} Stunden 1 Minute beginnt eine neue Stunde: {=F+3*e} TL; eine Minute mehr kostet {e} TL mehr."],
          [["Ücretin saat içinde sabit kaldığını belirtir.", "States that the charge stays constant within an hour.", "Nennt die konstante Gebühr innerhalb einer Stunde."], ["Verilen iki süre için ücretleri doğru karşılaştırır.", "Compares the two given charges correctly.", "Vergleicht die beiden Gebühren richtig."]]),
      ],
    },
    // --- 4) iki asansör ---
    {
      vars: { v1: { min: 1, max: 3 }, v2: { min: 1, max: 3 }, T: { min: 4, max: 12 }, h1: { values: [0, 3, 6] }, t1: { min: 2, max: 9 }, H: "h1 + v1 * T", h2: "H + v2 * T" },
      where: ["t1 < T", "h2 <= 90", "H % v2 == 0"],
      text: gir("Bir gökdelende A asansörü yerden {h1} m yükseklikten saniyede {v1} m hızla yukarı, B asansörü ise {h2} m yükseklikten saniyede {v2} m hızla aşağı aynı anda harekete başlıyor. t saniye sonraki yükseklikler hA(t) = {h1} + {v1}t ve hB(t) = {h2} − {v2}t doğrusal fonksiyonlarıyla veriliyor.",
        "In a skyscraper, lift A starts at {h1} m and moves up at {v1} m per second, while lift B starts at the same moment at {h2} m and moves down at {v2} m per second. After t seconds their heights are hA(t) = {h1} + {v1}t and hB(t) = {h2} − {v2}t.",
        "In einem Hochhaus startet Aufzug A in {h1} m Höhe und fährt mit {v1} m pro Sekunde nach oben, Aufzug B startet gleichzeitig in {h2} m Höhe und fährt mit {v2} m pro Sekunde nach unten. Nach t Sekunden gilt hA(t) = {h1} + {v1}t und hB(t) = {h2} − {v2}t."),
      figure: (v, f) => {
        const Tm = v.h2 / v.v2, s = f.svg(320, 196), x0 = 44, y0 = 164, W = 250, H = 134, X = (t) => x0 + (W * t) / (Tm * 1.05), Y = (h) => y0 - (H * h) / (v.h2 * 1.1);
        s.add(f.arrow(x0 - 6, y0, x0 + W + 14, y0, "thin", 7), f.arrow(x0, y0 + 6, x0, y0 - H - 16, "thin", 7), f.text(x0 + W + 12, y0 + 22, "t (s)", { size: 11, a: "end", cls: "mut" }), f.text(x0 + 6, y0 - H - 14, "h (m)", { size: 11, a: "start", cls: "mut" }));
        const tA = Math.min(Tm, (v.h2 - v.h1) / v.v1);
        s.add(f.line(X(0), Y(v.h1), X(tA), Y(v.h1 + v.v1 * tA), "plot"), f.line(X(0), Y(v.h2), X(Tm), Y(0), "plot"));
        s.add(f.text(X(tA) - 4, Y(v.h1 + v.v1 * tA) - 8, "A", { size: 12, cls: "b", halo: true }), f.text(X(0) + 14, Y(v.h2) - 6, "B", { size: 12, cls: "b", halo: true }), f.text(x0 - 6, Y(v.h2) + 4, f.n(v.h2), { size: 11, a: "end" }));
        return s;
      },
      parts: [
        say(2, "h1 + v1 * t1", ["A asansörü {t1}. saniyede kaç metre yüksekliktedir?", "How high, in metres, is lift A at second {t1}?", "In welcher Höhe (m) ist Aufzug A nach {t1} Sekunden?"],
          ["hA({t1}) = {h1} + {v1} · {t1} = {=h1+v1*t1}.", "hA({t1}) = {h1} + {v1} · {t1} = {=h1+v1*t1}.", "hA({t1}) = {h1} + {v1} · {t1} = {=h1+v1*t1}."]),
        say(2, "T", ["İki asansör kaçıncı saniyede aynı yükseklikte olur?", "At which second are the two lifts at the same height?", "Nach wie vielen Sekunden sind beide Aufzüge gleich hoch?"],
          ["{h1} + {v1}t = {h2} − {v2}t ⇒ {=v1+v2}t = {=h2-h1} ⇒ t = {T}.", "{h1} + {v1}t = {h2} − {v2}t ⇒ {=v1+v2}t = {=h2-h1} ⇒ t = {T}.", "{h1} + {v1}t = {h2} − {v2}t ⇒ {=v1+v2}t = {=h2-h1} ⇒ t = {T}."],
          { partial: [{ points: 1, text: L3("İki fonksiyonu eşitler.", "Sets the two functions equal.", "Setzt die beiden Funktionen gleich.") }] }),
        say(2, "H", ["Bu anda asansörler kaç metre yüksekliktedir?", "At what height, in metres, are the lifts at that moment?", "In welcher Höhe (m) sind die Aufzüge in diesem Moment?"],
          ["hA({T}) = {h1} + {v1} · {T} = {H}.", "hA({T}) = {h1} + {v1} · {T} = {H}.", "hA({T}) = {h1} + {v1} · {T} = {H}."]),
        say(2, "h2 / v2", ["B asansörü kaçıncı saniyede yere ulaşır?", "At which second does lift B reach the ground?", "Nach wie vielen Sekunden erreicht Aufzug B den Boden?"],
          ["hB(t) = 0 ⇒ {h2} = {v2}t ⇒ t = {=h2/v2}.", "hB(t) = 0 ⇒ {h2} = {v2}t ⇒ t = {=h2/v2}.", "hB(t) = 0 ⇒ {h2} = {v2}t ⇒ t = {=h2/v2}."]),
        yazi(["hA ve hB fonksiyonlarındaki t'nin katsayıları asansörlerin hareketi hakkında ne söyler? Grafiklerin eğimleriyle ilişkilendiriniz.", "What do the coefficients of t in hA and hB tell you about the lifts? Relate them to the slopes of the graphs.", "Was sagen die Koeffizienten von t in hA und hB über die Aufzüge? Verbinde sie mit den Steigungen der Graphen."],
          ["t'nin katsayısı bir saniyedeki yükseklik değişimidir. hA'da katsayı {v1} olduğundan A her saniye {v1} m yükselir; grafiği artan bir doğrudur. hB'de katsayı −{v2} olduğundan B her saniye {v2} m alçalır; grafiği azalan bir doğrudur. Katsayının büyüklüğü doğrunun dikliğini, işareti yönünü belirler.", "The coefficient of t is the change in height per second. In hA it is {v1}, so A rises {v1} m each second; its graph is an increasing line. In hB it is −{v2}, so B falls {v2} m each second; its graph is a decreasing line. The size of the coefficient gives the steepness, its sign the direction.", "Der Koeffizient von t ist die Höhenänderung pro Sekunde. In hA ist er {v1}: A steigt jede Sekunde um {v1} m, der Graph ist eine steigende Gerade. In hB ist er −{v2}: B sinkt jede Sekunde um {v2} m, der Graph fällt. Der Betrag bestimmt die Steilheit, das Vorzeichen die Richtung."],
          [["Katsayıyı saniyedeki değişim olarak yorumlar.", "Interprets the coefficient as change per second.", "Deutet den Koeffizienten als Änderung pro Sekunde."], ["İşaretin artan ya da azalan olmayı belirlediğini söyler.", "States that the sign decides increasing or decreasing.", "Nennt, dass das Vorzeichen steigend oder fallend bestimmt."]]),
      ],
    },
    // --- 5) sabit çevreli dikdörtgen ---
    {
      vars: { P: { values: [24, 36, 40, 48, 60] }, a: { min: 2, max: 9 }, b: { min: 2, max: 9 } },
      where: ["a < P / 2", "b < P / 2", "a != b", "a != P / 4"],
      text: gir("Çevresi {P} m olan dikdörtgen biçimli bir çiçek tarhı yapılacaktır. Tarhın bir kenarı x metre, öbür kenarı y metre olsun. Çevre sabit olduğundan y, x'in bir fonksiyonudur: y = {=P/2} − x.",
        "A rectangular flower bed with a perimeter of {P} m is to be laid out. Let one side be x metres and the other y metres. Since the perimeter is fixed, y is a function of x: y = {=P/2} − x.",
        "Ein rechteckiges Blumenbeet mit {P} m Umfang soll angelegt werden. Eine Seite sei x Meter, die andere y Meter. Da der Umfang fest ist, ist y eine Funktion von x: y = {=P/2} − x."),
      figure: (v, f) => {
        const s = f.svg(320, 150);
        s.add(f.rect(70, 30, 180, 90, "liq2"), f.rect(70, 30, 180, 90, "ln thick"), f.dimH(70, 250, 136, "x"), f.dimV(58, 30, 120, "y", true), f.text(160, 80, L(f, "Çevre = ", "Perimeter = ", "Umfang = ") + f.n(v.P) + " m", { size: 12, cls: "b" }));
        return s;
      },
      parts: [
        say(2, "P / 2 - a", ["x = {a} m olursa öbür kenar kaç metre olur?", "If x = {a} m, how long is the other side?", "Wie lang ist die andere Seite für x = {a} m?"],
          ["y = {=P/2} − {a} = {=P/2-a}.", "y = {=P/2} − {a} = {=P/2-a}.", "y = {=P/2} − {a} = {=P/2-a}."]),
        say(2, "P / 2 - b", ["Öbür kenarın {b} m olması için x kaç olmalıdır?", "What must x be for the other side to be {b} m?", "Wie groß muss x sein, damit die andere Seite {b} m lang ist?"],
          ["{b} = {=P/2} − x ⇒ x = {=P/2-b}.", "{b} = {=P/2} − x ⇒ x = {=P/2-b}.", "{b} = {=P/2} − x ⇒ x = {=P/2-b}."]),
        say(2, "P / 2 - 1", ["x ve y tam sayı metre olacaksa x kaç farklı değer alabilir?", "If x and y are whole numbers of metres, how many values can x take?", "Wie viele Werte kann x annehmen, wenn x und y ganze Meterzahlen sind?"],
          ["Kenarlar pozitif olmalı: 0 &lt; x &lt; {=P/2}. Tam sayılar 1, 2, …, {=P/2-1}: {=P/2-1} değer.", "The sides must be positive: 0 &lt; x &lt; {=P/2}. Integers 1, 2, …, {=P/2-1}: {=P/2-1} values.", "Die Seiten müssen positiv sein: 0 &lt; x &lt; {=P/2}. Ganze Zahlen 1, 2, …, {=P/2-1}: {=P/2-1} Werte."],
          { partial: [{ points: 1, text: L3("x'in {=P/2} olamayacağını görür ama 0'ı da sayar.", "Sees that x cannot be {=P/2} but counts 0.", "Sieht, dass x nicht {=P/2} sein kann, zählt aber 0 mit.") }] }),
        say(2, "P / 4", ["Tarh kare biçiminde olursa x kaç metre olur?", "If the bed is a square, what is x in metres?", "Wie groß ist x, wenn das Beet quadratisch ist?"],
          ["x = y ⇒ x = {=P/2} − x ⇒ 2x = {=P/2} ⇒ x = {=P/4}.", "x = y ⇒ x = {=P/2} − x ⇒ 2x = {=P/2} ⇒ x = {=P/4}.", "x = y ⇒ x = {=P/2} − x ⇒ 2x = {=P/2} ⇒ x = {=P/4}."]),
        yazi(["y = {=P/2} − x fonksiyonunun tanım kümesi neden bütün gerçek sayılar değildir? Grafiğin neden bütün bir doğru değil de bir doğru parçası olduğunu açıklayınız.", "Why is the domain of y = {=P/2} − x not all real numbers? Explain why its graph is a line segment rather than a whole line.", "Warum ist die Definitionsmenge von y = {=P/2} − x nicht ganz ℝ? Erkläre, warum der Graph eine Strecke und keine ganze Gerade ist."],
          ["x ve y kenar uzunluğudur, bu yüzden ikisi de pozitif olmalıdır. x &gt; 0 ve y = {=P/2} − x &gt; 0 koşullarından 0 &lt; x &lt; {=P/2} bulunur. Tanım kümesi bu aralıkla sınırlı olduğundan grafik, (0, {=P/2}) ile ({=P/2}, 0) noktaları arasındaki doğru parçasıdır; uç noktalar da kenarı sıfır yapacağı için dahil değildir.", "x and y are side lengths, so both must be positive. From x &gt; 0 and y = {=P/2} − x &gt; 0 we get 0 &lt; x &lt; {=P/2}. Because the domain is limited to this interval, the graph is the segment between (0, {=P/2}) and ({=P/2}, 0); the end points are excluded as they would make a side zero.", "x und y sind Seitenlängen, also beide positiv. Aus x &gt; 0 und y = {=P/2} − x &gt; 0 folgt 0 &lt; x &lt; {=P/2}. Da die Definitionsmenge auf dieses Intervall beschränkt ist, ist der Graph die Strecke zwischen (0, {=P/2}) und ({=P/2}, 0); die Endpunkte gehören nicht dazu, weil sonst eine Seite null wäre."],
          [["Kenarların pozitif olması gerektiğini kullanır.", "Uses that sides must be positive.", "Nutzt, dass Seiten positiv sind."], ["Tanım kümesini 0 &lt; x &lt; {=P/2} olarak yazar.", "Writes the domain as 0 &lt; x &lt; {=P/2}.", "Schreibt die Definitionsmenge als 0 &lt; x &lt; {=P/2}."], ["Grafiğin bir doğru parçası olduğunu belirtir.", "States that the graph is a segment.", "Nennt die Strecke als Graph."]]),
      ],
    },
  ];
  add({ id: "yazili-mat-9-fonksiyon-yorum", topic: "mat-fonksiyon", level: 2, type: "yazili", skills: ["model", "hesap", "gerekce"], ...AC[0], scenarios: [{}, ...AC.slice(1)] });
})();
