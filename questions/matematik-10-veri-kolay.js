// MATEMATİK · 10. sınıf (Maarif MAT.10.2 iki kategorik değişken: iki yönlü tablo, koşullu göreli sıklık, kümeli
// sütun grafiği), kolay düzey: iki yönlü tablodan hücre, satır ve sütun toplamı okuma; bir satırın ya da sütunun
// içindeki koşullu göreli sıklık; kümeli sütun grafiğinde fark, toplam ve kat okuma (şekilli).
// Kalıplar 10. sınıfta çıkar; Maarif eşlemesi _mufredat-matematik.js'te.
// Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-10-veri-kolay.js tabloyu iki boyutlu dizi olarak kurup satır ve
// sütunları toplar, grafiğin sütun yüksekliklerini dizide karşılaştırır.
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
  const kumeli = (f, kat, a, b, ad) => {
    const s = f.svg(310, 230), n = kat.length, mx = Math.max(...a, ...b), X0 = 40, Y0 = 180, H = 140, gw = 250 / n, bw = Math.min(26, gw / 2 - 6), Y = (v) => Y0 - (v / mx) * H;
    s.add(f.line(X0, Y0, X0 + 255, Y0, "ln"), f.line(X0, Y0, X0, Y0 - H - 10, "ln"));
    kat.forEach((k, i) => { const x = X0 + i * gw + gw / 2; [[a[i], "liq", -bw - 1], [b[i], "liq2", 1]].forEach(([v, c, dx]) => s.add(f.rect(x + dx, Y(v), bw, Y0 - Y(v), c), f.rect(x + dx, Y(v), bw, Y0 - Y(v), "thin"), f.text(x + dx + bw / 2, Y(v) - 6, String(v), { size: 10 }))); s.add(f.text(x, Y0 + 14, k, { size: 10 })); });
    s.add(f.rect(60, 206, 12, 12, "liq"), f.text(78, 216, ad[0], { size: 11, a: "start" }), f.rect(170, 206, 12, 12, "liq2"), f.text(188, 216, ad[1], { size: 11, a: "start" }));
    return s;
  };
  const tabloG = (f, satirlar, w0 = 104) => {
    const n = satirlar[0].length, s = f.svg(310, 34 + 30 * satirlar.length), cw = (290 - w0) / (n - 1);
    satirlar.forEach((r, i) => r.forEach((h, j) => { const x = 10 + (j === 0 ? 0 : w0 + (j - 1) * cw), w = j === 0 ? w0 : cw, y = 16 + i * 30; s.add(f.rect(x, y, w, 30, i === 0 || j === 0 ? "liq" : "thin"), f.text(x + w / 2, y + 20, String(h), { size: 11, cls: i === 0 || j === 0 ? "b" : undefined })); }));
    return s;
  };

  const SEKIL = {
    "mat-10-iki-yonlu-okuma": [
      (v, f) => tabloG(f, [["", L(f, "bisiklet", "bicycle", "Fahrrad"), L(f, "otobüs", "bus", "Bus"), L(f, "yaya", "on foot", "zu Fuß"), L(f, "toplam", "total", "gesamt")], [L(f, "9. sınıf", "Grade 9", "Klasse 9"), String(v.a1), String(v.a2), "a", String(v.a1 + v.a2 + v.a3)], [L(f, "10. sınıf", "Grade 10", "Klasse 10"), String(v.b1), String(v.b2), String(v.b3), String(v.b1 + v.b2 + v.b3)]], 76),
      (v, f) => tabloG(f, [["", L(f, "roman", "novel", "Roman"), L(f, "çizgi roman", "comics", "Comics"), L(f, "bilim", "science", "Sachbuch")], [L(f, "A şubesi", "Class A", "Klasse A"), String(v.a1), String(v.a2), String(v.a3)], [L(f, "B şubesi", "Class B", "Klasse B"), String(v.b1), String(v.b2), String(v.b3)]], 74),
      (v, f) => tabloG(f, [["", L(f, "sabah", "morning", "Morgen"), L(f, "öğle", "noon", "Mittag"), L(f, "akşam", "evening", "Abend")], [L(f, "hafta içi", "weekday", "Werktag"), String(v.a1), String(v.a2), String(v.a3)], [L(f, "hafta sonu", "weekend", "Wochenende"), String(v.b1), String(v.b2), String(v.b3)]]),
      (v, f) => tabloG(f, [["", L(f, "evet", "yes", "ja"), L(f, "hayır", "no", "nein"), L(f, "toplam", "total", "gesamt")], [L(f, "kulüp üyesi", "club member", "Clubmitglied"), String(v.a1), "a", String(v.a1 + v.a2)], [L(f, "üye değil", "not a member", "kein Mitglied"), String(v.b1), String(v.b2), String(v.b1 + v.b2)], [L(f, "toplam", "total", "gesamt"), String(v.a1 + v.b1), String(v.a2 + v.b2), String(v.a1 + v.a2 + v.b1 + v.b2)]]),
      (v, f) => tabloG(f, [["", L(f, "çay", "tea", "Tee"), L(f, "ayran", "ayran", "Ayran"), L(f, "su", "water", "Wasser")], [L(f, "9. sınıf", "Grade 9", "Klasse 9"), String(v.a1), String(v.a2), String(v.a3)], [L(f, "10. sınıf", "Grade 10", "Klasse 10"), String(v.b1), String(v.b2), String(v.b3)]]),
    ],
    "mat-10-kosullu-oran-kolay": [
      (v, f) => tabloG(f, [["", L(f, "basılı", "printed", "gedruckt"), L(f, "e-kitap", "e-book", "E-Book")], [L(f, "9. sınıf", "Grade 9", "Klasse 9"), String(v.a1), String(v.a2)], [L(f, "10. sınıf", "Grade 10", "Klasse 10"), String(v.b1), String(v.b2)]]),
      (v, f) => tabloG(f, [["", L(f, "spor yapan", "does sport", "treibt Sport"), L(f, "yapmayan", "does not", "treibt keinen")], [L(f, "kahvaltı eden", "has breakfast", "frühstückt"), String(v.a1), String(v.a2)], [L(f, "etmeyen", "does not", "frühstückt nicht"), String(v.b1), String(v.b2)]]),
      (v, f) => tabloG(f, [["", L(f, "geçti", "passed", "bestanden"), L(f, "kaldı", "failed", "nicht bestanden")], [L(f, "kursa giden", "took the course", "mit Kurs"), String(v.a1), String(v.a2)], [L(f, "gitmeyen", "did not", "ohne Kurs"), String(v.b1), String(v.b2)]]),
      (v, f) => tabloG(f, [["", L(f, "evet", "yes", "ja"), L(f, "hayır", "no", "nein")], [L(f, "A şubesi", "Class A", "Klasse A"), String(v.a1), String(v.a2)], [L(f, "B şubesi", "Class B", "Klasse B"), String(v.b1), String(v.b2)]]),
      (v, f) => tabloG(f, [["", L(f, "toplu taşıma", "public transport", "ÖPNV"), L(f, "özel araç", "car", "Auto")], [L(f, "şehir içi", "in town", "in der Stadt"), String(v.a1), String(v.a2)], [L(f, "şehir dışı", "out of town", "außerhalb"), String(v.b1), String(v.b2)]]),
    ],
    "mat-10-kumeli-sutun-okuma": [
      (v, f) => kumeli(f, [L(f, "futbol", "football", "Fußball"), L(f, "voleybol", "volleyball", "Volleyball"), L(f, "satranç", "chess", "Schach")], [v.a1, v.a2, v.a3], [v.b1, v.b2, v.b3], [L(f, "9. sınıf", "Grade 9", "Klasse 9"), L(f, "10. sınıf", "Grade 10", "Klasse 10")]),
      (v, f) => kumeli(f, [L(f, "elma", "apple", "Apfel"), L(f, "armut", "pear", "Birne"), L(f, "ayva", "quince", "Quitte")], [v.a1, v.a2, v.a3], [v.b1, v.b2, v.b3], ["2025", "2026"]),
      (v, f) => kumeli(f, [L(f, "Pzt", "Mon", "Mo"), L(f, "Çar", "Wed", "Mi"), L(f, "Cum", "Fri", "Fr")], [v.a1, v.a2, v.a3], [v.b1, v.b2, v.b3], [L(f, "A kantini", "canteen A", "Kantine A"), L(f, "B kantini", "canteen B", "Kantine B")]),
      (v, f) => kumeli(f, [L(f, "resim", "art", "Kunst"), L(f, "müzik", "music", "Musik"), L(f, "tiyatro", "theatre", "Theater")], [v.a1, v.a2, v.a3], [v.b1, v.b2, v.b3], [L(f, "A şubesi", "Class A", "Klasse A"), L(f, "B şubesi", "Class B", "Klasse B")]),
      (v, f) => kumeli(f, [L(f, "Oca", "Jan", "Jan"), L(f, "Şub", "Feb", "Feb"), L(f, "Mar", "Mar", "Mär")], [v.a1, v.a2, v.a3], [v.b1, v.b2, v.b3], [L(f, "kitap", "books", "Bücher"), L(f, "dergi", "magazines", "Zeitschriften")]),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 10, ...t }));

  const TV = (lo, hi) => ({ a1: { min: lo, max: hi }, a2: { min: lo, max: hi }, a3: { min: lo, max: hi }, b1: { min: lo, max: hi }, b2: { min: lo, max: hi }, b3: { min: lo, max: hi } });

  // ---------- 1) İki yönlü tablo okuma ----------
  add({
    id: "mat-10-iki-yonlu-okuma", topic: "mat-veri", level: 1,
    ...K({ ...TV(4, 30), x: "a3", d1: "b3", d2: "a1 + a2", d3: "a3 + b3", d4: "a1 + a2 + a3 - b3" }, ["d4 > 0"],
      T("Bir okulda 9. ve 10. sınıf öğrencilerine okula nasıl geldikleri sorulmuş ve sonuçlar şekildeki iki yönlü tabloya yazılmıştır; tablodaki bir hücre silinip yerine a yazılmıştır. 9. sınıfta yürüyerek gelen kaç öğrenci vardır?",
        "Students in grades 9 and 10 of a school were asked how they get to school, and the answers were entered in the two-way table in the figure; one cell has been erased and replaced by a. How many grade 9 students walk to school?",
        "An einer Schule wurden die Klassen 9 und 10 gefragt, wie sie zur Schule kommen; die Antworten stehen in der Vierfeldertafel der Abbildung, eine Zelle wurde gelöscht und durch a ersetzt. Wie viele aus Klasse 9 kommen zu Fuß?"),
      S(["9. sınıf satırının toplamı {=a1+a2+a3}.", "Bilinen hücreler {a1} + {a2} = {=a1+a2}.", "a = {=a1+a2+a3} − {=a1+a2} = {x}."],
        ["The grade 9 row total is {=a1+a2+a3}.", "The known cells give {a1} + {a2} = {=a1+a2}.", "a = {=a1+a2+a3} − {=a1+a2} = {x}."],
        ["Die Zeilensumme von Klasse 9 ist {=a1+a2+a3}.", "Die bekannten Zellen ergeben {a1} + {a2} = {=a1+a2}.", "a = {=a1+a2+a3} − {=a1+a2} = {x}."])),
    // Kurgular: satır toplamından eksik hücre, sütun toplamı, iki hücrenin farkı, toplam satırı ve sütunundan eksik hücre, tablodan tek hücre okuma
    scenarios: [
      {},
      K({ ...TV(4, 30), x: "a2 + b2", d1: "a2", d2: "b2", d3: "a1 + a2 + a3", d4: "a1 + b1" }, ["d4 != x"],
        T("İki şubedeki öğrencilere en çok hangi tür kitabı sevdikleri sorulmuş ve sonuçlar şekildeki iki yönlü tabloya yazılmıştır. İki şubede toplam kaç öğrenci en çok çizgi romanı sevmektedir?",
          "Students in two classes were asked which kind of book they like most, and the answers are in the two-way table in the figure. How many students in the two classes together like comics most?",
          "In zwei Klassen wurde gefragt, welche Buchart am liebsten gelesen wird; die Antworten stehen in der Vierfeldertafel der Abbildung. Wie viele in beiden Klassen zusammen lesen am liebsten Comics?"),
        S(["İstenen, çizgi roman sütununun toplamıdır.", "A şubesi {a2}, B şubesi {b2}.", "{a2} + {b2} = {x} öğrenci."],
          ["The answer is the total of the comics column.", "Class A {a2}, class B {b2}.", "{a2} + {b2} = {x} students."],
          ["Gesucht ist die Summe der Comic-Spalte.", "Klasse A {a2}, Klasse B {b2}.", "{a2} + {b2} = {x} Personen."])),
      K({ ...TV(4, 40), x: "b3 - a3", d1: "b3", d2: "a3", d3: "b3 + a3", d4: "b1 - a1" }, ["b3 > a3", "b1 > a1", "d4 != x"],
        T("Bir spor salonuna hafta içi ve hafta sonu farklı saatlerde gelen ortalama kişi sayıları şekildeki tabloda verilmiştir. Akşam saatlerinde hafta sonu gelen kişi sayısı, hafta içi gelenden kaç fazladır?",
          "The table in the figure gives the average number of people who visit a gym at different times on weekdays and at the weekend. In the evening, how many more people come at the weekend than on a weekday?",
          "Die Tabelle der Abbildung zeigt, wie viele Personen im Mittel zu verschiedenen Tageszeiten werktags und am Wochenende ein Fitnessstudio besuchen. Wie viele mehr kommen abends am Wochenende als werktags?"),
        S(["Akşam sütunu okunur: hafta içi {a3}, hafta sonu {b3}.", "Fark {b3} − {a3}.", "{x} kişi."],
          ["Read the evening column: weekday {a3}, weekend {b3}.", "Difference {b3} − {a3}.", "{x} people."],
          ["Man liest die Abendspalte: werktags {a3}, Wochenende {b3}.", "Unterschied {b3} − {a3}.", "{x} Personen."])),
      K({ ...TV(5, 40), x: "a2", d1: "b2", d2: "a1 + a2 + b1 + b2 - a1", d3: "a1", d4: "a2 + b2" }, ["d2 != x"],
        T("Bir ankette öğrencilere bir kulübe üye olup olmadıkları ve okulda gönüllü çalışmaya katılmak isteyip istemedikleri sorulmuştur; sonuçlar şekildeki tabloda verilmiş, bir hücre silinip yerine a yazılmıştır. Kulüp üyesi olup gönüllü çalışmaya katılmak istemeyen kaç öğrenci vardır?",
          "In a survey students were asked whether they belong to a club and whether they want to take part in volunteer work at school; the results are in the table in the figure, with one cell erased and replaced by a. How many club members do not want to take part in volunteer work?",
          "In einer Umfrage wurde gefragt, ob man Mitglied in einem Club ist und ob man bei freiwilliger Arbeit an der Schule mitmachen möchte; die Ergebnisse stehen in der Tabelle der Abbildung, eine Zelle wurde gelöscht und durch a ersetzt. Wie viele Clubmitglieder möchten nicht mitmachen?"),
        S(["Kulüp üyesi satırının toplamı {=a1+a2}.", "Bu satırda “evet” diyenler {a1}.", "a = {=a1+a2} − {a1} = {x}."],
          ["The club-member row total is {=a1+a2}.", "In this row {a1} said “yes”.", "a = {=a1+a2} − {a1} = {x}."],
          ["Die Zeilensumme der Clubmitglieder ist {=a1+a2}.", "In dieser Zeile sagten {a1} „ja“.", "a = {=a1+a2} − {a1} = {x}."])),
      K({ ...TV(3, 30), x: "b2", d1: "a2", d2: "b1 + b2 + b3", d3: "a2 + b2", d4: "b3" }, ["d4 != x", "d1 != x"],
        T("Bir okul kantininde öğle arasında satılan içecekler, alan öğrencinin sınıfına göre şekildeki tabloda verilmiştir. 10. sınıf öğrencileri kaç ayran almıştır?",
          "The drinks sold at a school canteen at lunchtime are listed in the table in the figure by the grade of the buyer. How many ayrans did grade 10 students buy?",
          "Die Getränke, die mittags in einer Schulkantine verkauft wurden, stehen in der Tabelle der Abbildung nach der Klasse der Käufer. Wie viele Ayran haben Schülerinnen und Schüler der Klasse 10 gekauft?"),
        S(["10. sınıf satırı ile ayran sütununun kesiştiği hücre okunur.", "Bu hücrede {b2} yazmaktadır.", "{x} ayran."],
          ["Read the cell where the grade 10 row meets the ayran column.", "That cell shows {b2}.", "{x} ayrans."],
          ["Man liest die Zelle, in der sich Zeile Klasse 10 und Spalte Ayran treffen.", "Dort steht {b2}.", "{x} Ayran."])),
    ],
  });

  // ---------- 2) Koşullu göreli sıklık ----------
  add({
    id: "mat-10-kosullu-oran-kolay", topic: "mat-veri", level: 1, kesir: true,
    ...K({ a1: { min: 3, max: 30 }, a2: { min: 3, max: 30 }, b1: { min: 3, max: 30 }, b2: { min: 3, max: 30 }, x: "a2 / (a1 + a2)", d1: "a2 / (a2 + b2)", d2: "a1 / (a1 + a2)", d3: "a2 / (a1 + a2 + b1 + b2)", d4: "b2 / (b1 + b2)" }, ["a1 + a2 <= 40"],
      T("Bir okulda öğrencilere basılı kitabı mı e-kitabı mı tercih ettikleri sorulmuş ve sonuçlar şekildeki tabloda verilmiştir. 9. sınıf öğrencileri arasında e-kitabı tercih edenlerin oranı kaçtır?",
        "Students at a school were asked whether they prefer printed books or e-books; the results are in the table in the figure. Among grade 9 students, what fraction prefer e-books?",
        "An einer Schule wurde gefragt, ob gedruckte Bücher oder E-Books bevorzugt werden; die Ergebnisse stehen in der Tabelle der Abbildung. Welcher Anteil der Klasse 9 bevorzugt E-Books?"),
      S(["Koşul “9. sınıf” olduğundan yalnız 9. sınıf satırına bakılır: {a1} + {a2} = {=a1+a2} öğrenci.", "Bunlardan {a2} öğrenci e-kitabı tercih ediyor.", "Oran {a2}/{=a1+a2} = {=a2/(a1+a2):k}."],
        ["The condition is “grade 9”, so look only at the grade 9 row: {a1} + {a2} = {=a1+a2} students.", "Of these, {a2} prefer e-books.", "Fraction {a2}/{=a1+a2} = {=a2/(a1+a2):k}."],
        ["Die Bedingung ist „Klasse 9“, also nur die Zeile Klasse 9: {a1} + {a2} = {=a1+a2} Personen.", "Davon bevorzugen {a2} E-Books.", "Anteil {a2}/{=a1+a2} = {=a2/(a1+a2):k}."])),
    // Kurgular: satır içinde koşullu oran, sütun içinde koşullu oran, kurs grubunda geçenlerin oranı, iki satırın koşullu oranları farkı, tüm veride bir hücrenin oranı
    scenarios: [
      {},
      K({ a1: { min: 3, max: 30 }, a2: { min: 3, max: 30 }, b1: { min: 3, max: 30 }, b2: { min: 3, max: 30 }, x: "b1 / (a1 + b1)", d1: "b1 / (b1 + b2)", d2: "a1 / (a1 + b1)", d3: "b1 / (a1 + a2 + b1 + b2)", d4: "a1 / (a1 + a2)" }, [],
        T("Bir grup öğrenciye düzenli kahvaltı edip etmedikleri ve spor yapıp yapmadıkları sorulmuş, sonuçlar şekildeki tabloda verilmiştir. Spor yapan öğrenciler arasında kahvaltı etmeyenlerin oranı kaçtır?",
          "A group of students were asked whether they have breakfast regularly and whether they do sport; the results are in the table in the figure. Among the students who do sport, what fraction do not have breakfast?",
          "Eine Gruppe wurde gefragt, ob regelmäßig gefrühstückt und ob Sport getrieben wird; die Ergebnisse stehen in der Tabelle der Abbildung. Welcher Anteil derjenigen, die Sport treiben, frühstückt nicht?"),
        S(["Koşul “spor yapan” olduğundan spor yapan sütununa bakılır: {a1} + {b1} = {=a1+b1} öğrenci.", "Bunlardan {b1} öğrenci kahvaltı etmiyor.", "Oran {b1}/{=a1+b1} = {=b1/(a1+b1):k}."],
          ["The condition is “does sport”, so look at that column: {a1} + {b1} = {=a1+b1} students.", "Of these, {b1} do not have breakfast.", "Fraction {b1}/{=a1+b1} = {=b1/(a1+b1):k}."],
          ["Die Bedingung ist „treibt Sport“, also diese Spalte: {a1} + {b1} = {=a1+b1} Personen.", "Davon frühstücken {b1} nicht.", "Anteil {b1}/{=a1+b1} = {=b1/(a1+b1):k}."])),
      K({ a1: { min: 5, max: 40 }, a2: { min: 2, max: 20 }, b1: { min: 5, max: 40 }, b2: { min: 2, max: 20 }, x: "a1 / (a1 + a2)", d1: "a1 / (a1 + b1)", d2: "b1 / (b1 + b2)", d3: "a2 / (a1 + a2)", d4: "a1 / (a1 + a2 + b1 + b2)" }, [],
        T("Bir sınava hazırlık kursuna gidip gitmeyen öğrencilerin sınav sonuçları şekildeki tabloda verilmiştir. Kursa giden öğrenciler arasında sınavı geçenlerin oranı kaçtır?",
          "The exam results of students who did and did not take a preparation course are given in the table in the figure. Among the students who took the course, what fraction passed?",
          "Die Prüfungsergebnisse von Personen mit und ohne Vorbereitungskurs stehen in der Tabelle der Abbildung. Welcher Anteil derjenigen mit Kurs hat bestanden?"),
        S(["Koşul “kursa giden” olduğundan bu satıra bakılır: {a1} + {a2} = {=a1+a2} öğrenci.", "Bunlardan {a1} öğrenci geçmiştir.", "Oran {a1}/{=a1+a2} = {=a1/(a1+a2):k}."],
          ["The condition is “took the course”, so look at that row: {a1} + {a2} = {=a1+a2} students.", "Of these, {a1} passed.", "Fraction {a1}/{=a1+a2} = {=a1/(a1+a2):k}."],
          ["Die Bedingung ist „mit Kurs“, also diese Zeile: {a1} + {a2} = {=a1+a2} Personen.", "Davon haben {a1} bestanden.", "Anteil {a1}/{=a1+a2} = {=a1/(a1+a2):k}."])),
      K({ n1: { min: 10, max: 20 }, n2: { min: 10, max: 20 }, a1: { min: 3, max: 18 }, b1: { min: 3, max: 18 }, a2: "n1 - a1", b2: "n2 - b1", x: "abs(a1 / n1 - b1 / n2)", d1: "abs(a1 - b1) / (n1 + n2)", d2: "a1 / n1", d3: "b1 / n2", d4: "abs(a1 - b1) / n1" }, ["a1 < n1", "b1 < n2", "a1 * n2 != b1 * n1", "d4 < 1"],
        T("İki şubedeki öğrencilere okul gezisine katılıp katılmayacakları sorulmuş, sonuçlar şekildeki tabloda verilmiştir. A şubesinde “evet” diyenlerin oranı ile B şubesinde “evet” diyenlerin oranı arasındaki fark (büyükten küçüğün çıkarılmasıyla) kaçtır?",
          "Students in two classes were asked whether they will join a school trip; the results are in the table in the figure. What is the difference (larger minus smaller) between the fraction saying “yes” in class A and the fraction saying “yes” in class B?",
          "In zwei Klassen wurde gefragt, ob man an einem Schulausflug teilnimmt; die Ergebnisse stehen in der Tabelle der Abbildung. Wie groß ist der Unterschied (größerer minus kleinerer) zwischen dem Ja-Anteil in Klasse A und dem in Klasse B?"),
        S(["A şubesinde “evet” oranı {a1}/{n1}.", "B şubesinde “evet” oranı {b1}/{n2}.", "Fark |{a1}/{n1} − {b1}/{n2}| = {=abs(a1/n1-b1/n2):k}."],
          ["In class A the “yes” fraction is {a1}/{n1}.", "In class B it is {b1}/{n2}.", "Difference |{a1}/{n1} − {b1}/{n2}| = {=abs(a1/n1-b1/n2):k}."],
          ["In Klasse A ist der Ja-Anteil {a1}/{n1}.", "In Klasse B ist er {b1}/{n2}.", "Unterschied |{a1}/{n1} − {b1}/{n2}| = {=abs(a1/n1-b1/n2):k}."])),
      K({ a1: { min: 3, max: 30 }, a2: { min: 3, max: 30 }, b1: { min: 3, max: 30 }, b2: { min: 3, max: 30 }, x: "b2 / (a1 + a2 + b1 + b2)", d1: "b2 / (b1 + b2)", d2: "b2 / (a2 + b2)", d3: "(b1 + b2) / (a1 + a2 + b1 + b2)", d4: "a2 / (a1 + a2 + b1 + b2)" }, ["d4 != x"],
        T("Bir ankette işe gidiş biçimi ve işin şehir içinde mi dışında mı olduğu sorulmuş, sonuçlar şekildeki tabloda verilmiştir. Ankete katılan herkes içinde, işi şehir dışında olup özel araçla gidenlerin oranı kaçtır?",
          "A survey asked how people travel to work and whether their work is in or out of town; the results are in the table in the figure. Out of everyone surveyed, what fraction work out of town and go by car?",
          "Eine Umfrage fragte, wie man zur Arbeit kommt und ob die Arbeit in der Stadt oder außerhalb liegt; die Ergebnisse stehen in der Tabelle der Abbildung. Welcher Anteil aller Befragten arbeitet außerhalb und fährt mit dem Auto?"),
        S(["Burada koşul yoktur; payda tüm katılımcılardır: {a1} + {a2} + {b1} + {b2} = {=a1+a2+b1+b2}.", "Şehir dışı ve özel araç hücresi {b2}.", "Oran {b2}/{=a1+a2+b1+b2} = {=b2/(a1+a2+b1+b2):k}."],
          ["There is no condition here; the denominator is everyone: {a1} + {a2} + {b1} + {b2} = {=a1+a2+b1+b2}.", "The out-of-town and car cell is {b2}.", "Fraction {b2}/{=a1+a2+b1+b2} = {=b2/(a1+a2+b1+b2):k}."],
          ["Hier gibt es keine Bedingung; der Nenner sind alle: {a1} + {a2} + {b1} + {b2} = {=a1+a2+b1+b2}.", "Die Zelle außerhalb und Auto ist {b2}.", "Anteil {b2}/{=a1+a2+b1+b2} = {=b2/(a1+a2+b1+b2):k}."])),
    ],
  });

  // ---------- 3) Kümeli sütun grafiği okuma ----------
  add({
    id: "mat-10-kumeli-sutun-okuma", topic: "mat-veri", level: 1,
    ...K({ ...TV(4, 30), x: "abs(a2 - b2)", d1: "a2 + b2", d2: "abs(a1 - b1)", d3: "abs(a3 - b3)", d4: "x + 1" }, ["a2 != b2", "d2 > 0", "d3 > 0"],
      T("Şekildeki kümeli sütun grafiği, bir okulun 9. ve 10. sınıf öğrencilerinin katıldığı spor etkinliklerini gösteriyor. Voleybola katılan 9. ve 10. sınıf öğrencilerinin sayıları arasındaki fark kaçtır?",
        "The clustered bar chart in the figure shows the sports activities chosen by grade 9 and grade 10 students of a school. What is the difference between the numbers of grade 9 and grade 10 students who play volleyball?",
        "Das gruppierte Säulendiagramm der Abbildung zeigt die Sportangebote, die Klasse 9 und Klasse 10 einer Schule gewählt haben. Wie groß ist der Unterschied zwischen den Volleyball-Zahlen von Klasse 9 und Klasse 10?"),
      S(["Voleybol grubundaki iki sütun okunur: 9. sınıf {a2}, 10. sınıf {b2}.", "Fark büyükten küçüğün çıkarılmasıdır.", "|{a2} − {b2}| = {x}."],
        ["Read the two bars in the volleyball group: grade 9 {a2}, grade 10 {b2}.", "The difference is larger minus smaller.", "|{a2} − {b2}| = {x}."],
        ["Man liest die beiden Säulen bei Volleyball: Klasse 9 {a2}, Klasse 10 {b2}.", "Der Unterschied ist größer minus kleiner.", "|{a2} − {b2}| = {x}."])),
    // Kurgular: bir kategoride iki grubun farkı, bir kategorinin toplamı, en büyük farkın bulunduğu gün, bir grubun öteki grubun kaç katı olduğu, bir grubun bütün kategorilerdeki toplamı
    scenarios: [
      {},
      K({ ...TV(10, 60), x: "a3 + b3", d1: "a3", d2: "b3", d3: "a1 + b1", d4: "abs(a3 - b3)" }, ["d4 > 0", "d3 != x"],
        T("Şekildeki kümeli sütun grafiği bir bahçede 2025 ve 2026 yıllarında toplanan meyvelerin kasa sayılarını gösteriyor. İki yılda toplam kaç kasa ayva toplanmıştır?",
          "The clustered bar chart in the figure shows how many crates of fruit were picked in an orchard in 2025 and 2026. How many crates of quince were picked in the two years together?",
          "Das gruppierte Säulendiagramm der Abbildung zeigt, wie viele Kisten Obst 2025 und 2026 in einem Garten geerntet wurden. Wie viele Kisten Quitten wurden in beiden Jahren zusammen geerntet?"),
        S(["Ayva grubundaki iki sütun okunur: {a3} ve {b3}.", "Toplam iki değerin toplamıdır.", "{a3} + {b3} = {x} kasa."],
          ["Read the two bars in the quince group: {a3} and {b3}.", "The total is their sum.", "{a3} + {b3} = {x} crates."],
          ["Man liest die beiden Säulen bei Quitte: {a3} und {b3}.", "Gesamt ist die Summe.", "{a3} + {b3} = {x} Kisten."])),
      K({ ...TV(20, 80), e1: "abs(a1 - b1)", e2: "abs(a2 - b2)", e3: "abs(a3 - b3)", x: "max(e1, e2, e3)", d1: "min(e1, e2, e3)", d2: "e1 + e2 + e3 - x - d1", d3: "x + 2", d4: "x + 5" }, ["e1 != e2", "e2 != e3", "e1 != e3", "d1 > 0"],
        T("Şekildeki kümeli sütun grafiği iki okul kantininde üç günde satılan tost sayılarını gösteriyor. Bu üç günden hangisinde iki kantinin satışları arasındaki fark en büyüktür? O gündeki farkı yazınız.",
          "The clustered bar chart in the figure shows how many toasties two school canteens sold on three days. On which of these days is the difference between the two canteens' sales greatest? Give that difference.",
          "Das gruppierte Säulendiagramm der Abbildung zeigt, wie viele Toasts zwei Schulkantinen an drei Tagen verkauft haben. An welchem Tag ist der Unterschied zwischen den beiden Kantinen am größten? Gib diesen Unterschied an."),
        S(["Her gün için fark hesaplanır: {e1}, {e2}, {e3}.", "Bunların en büyüğü seçilir.", "{x}."],
          ["Work out the difference for each day: {e1}, {e2}, {e3}.", "Choose the greatest.", "{x}."],
          ["Man berechnet den Unterschied für jeden Tag: {e1}, {e2}, {e3}.", "Der größte wird gewählt.", "{x}."])),
      K({ a1: { min: 4, max: 30 }, a3: { min: 4, max: 30 }, b1: { min: 4, max: 30 }, b3: { min: 4, max: 30 }, kk: { min: 2, max: 4 }, b2: { min: 3, max: 10 }, a2: "kk * b2", x: "kk", d1: "kk + 1", d2: "a2 - b2", d3: "kk - 1", d4: "a2 + b2" }, ["a2 <= 40", "d3 > 0", "d2 != d4"],
        T("Şekildeki kümeli sütun grafiği iki şubedeki öğrencilerin seçtiği sanat etkinliklerini gösteriyor. Müziği seçen A şubesi öğrencilerinin sayısı, müziği seçen B şubesi öğrencilerinin sayısının kaç katıdır?",
          "The clustered bar chart in the figure shows the arts activities chosen by the students of two classes. The number of class A students who chose music is how many times the number of class B students who chose music?",
          "Das gruppierte Säulendiagramm der Abbildung zeigt die Kunstangebote, die zwei Klassen gewählt haben. Das Wievielfache der Zahl aus Klasse B, die Musik gewählt hat, ist die entsprechende Zahl aus Klasse A?"),
        S(["Müzik grubundaki sütunlar: A şubesi {a2}, B şubesi {b2}.", "Kat = {a2} / {b2}.", "{x} katı."],
          ["The music bars: class A {a2}, class B {b2}.", "Factor = {a2} / {b2}.", "{x} times."],
          ["Die Musiksäulen: Klasse A {a2}, Klasse B {b2}.", "Faktor = {a2} / {b2}.", "{x}-fach."])),
      K({ ...TV(10, 50), x: "a1 + a2 + a3", d1: "b1 + b2 + b3", d2: "a1 + b1", d3: "x + a1", d4: "a1 + a2" }, ["d1 != x", "d3 != d1"],
        T("Şekildeki kümeli sütun grafiği bir okul kütüphanesinden üç ayda ödünç alınan kitap ve dergi sayılarını gösteriyor. Bu üç ayda toplam kaç kitap ödünç alınmıştır?",
          "The clustered bar chart in the figure shows how many books and magazines were borrowed from a school library in three months. How many books were borrowed in these three months altogether?",
          "Das gruppierte Säulendiagramm der Abbildung zeigt, wie viele Bücher und Zeitschriften in drei Monaten aus einer Schulbibliothek ausgeliehen wurden. Wie viele Bücher wurden in diesen drei Monaten insgesamt ausgeliehen?"),
        S(["Kitap sütunları okunur: {a1}, {a2}, {a3}.", "Bunlar toplanır.", "{x} kitap."],
          ["Read the book bars: {a1}, {a2}, {a3}.", "Add them.", "{x} books."],
          ["Man liest die Büchersäulen: {a1}, {a2}, {a3}.", "Man addiert sie.", "{x} Bücher."])),
    ],
  });
})();
