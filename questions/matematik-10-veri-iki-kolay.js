// MATEMATİK · 10. sınıf (Maarif İstatistik: iki kategorik değişken): kolay test kalıpları. Çapraz tablodan okuma
// (tiyatro bileti, bisiklet kiralama, kütüphane tercihleri, seçmeli dersler, acil servis), koşullu yüzde (fidanlık,
// müze, otopark, konser ön satışı, sulu ve kuru tarlalar), kümeli sütun grafiği (yağmur suyu deposu, sinema salonları,
// organik domates, yüzme kursu, asansör anketi) (#306, 9-10 test payı). Metinler ve şekiller bu proje için özgündür.
// Cevapları tools/solvers-matematik-10-veri-iki-kolay.js tablo hücrelerinden bağımsız bulur.
(function () {
  "use strict";
  const uc = (t) => ({ tr: t[0], en: t[1], de: t[2] });
  const adim = (a) => ({ tr: a.map((s) => (Array.isArray(s) ? s[0] : s)), en: a.map((s) => (Array.isArray(s) ? s[1] : s)), de: a.map((s) => (Array.isArray(s) ? s[2] : s)) });
  const ayri = (l) => l.flatMap((a, i) => l.slice(i + 1).map((b) => `round(1000 * (${a})) != round(1000 * (${b}))`));
  const uzak = (y, l) => l.map((d) => `abs((${d}) - (${y})) > 0.04 * abs(${y})`);
  const K = (vars, y, ds, where, text, steps, ek = {}) => {
    const { yakin, ...o } = ek;
    return { vars: { ...vars, y }, where: [...where, "y > 0", ...ds.map((d) => `(${d}) > 0`), ...ayri(["y", ...ds]), ...(yakin ? [] : uzak("y", ds))], answer: "y", unit: "", decimals: 0, distractors: ds, text: uc(text), steps: adim(steps), figure: undefined, kesir: undefined, ...o };
  };
  const kalip = (id, topic, grade, level, kurgular) => QB.add({ id, subject: "matematik", topic, grade, level, ...kurgular[0], scenarios: kurgular });
  const M = (unit, answer, decimals, text, sol) => ({ kind: "number", points: 3, unit, answer, decimals, text: uc(text), solution: uc(sol) });
  const SON = [" Aşağıdaki soruları cevaplayınız.", " Answer the questions below.", " Beantworte die folgenden Fragen."];
  const yazili = (id, topic, grade, level, kurgular) => QB.add({ id, subject: "matematik", topic, grade, level, type: "yazili", parts: kurgular[0].parts, scenarios: kurgular.map(({ text, ...k }) => ({ figure: undefined, ...k, text: uc(text.map((t, i) => t + SON[i])) })) });
  const v = (...values) => ({ values });
  const ar = (min, max, step) => (step ? { min, max, step } : { min, max });
  const dil = (f, tr, en, de) => f.t({ tr, en, de });
  const et = (f, x, y, t, o) => f.text(x, y, t, Object.assign({ size: 12 }, o));

  // ---------- şekil yardımcıları ----------
  // tablo: ilk sütun başlık; "?" hücresi vurgusuz yazılır
  const tablo = (f, satirlar, { ilk = 104, en = 50, boy = 30, not, ust = 12 } = {}) => {
    const W = ilk + en * (satirlar[0].length - 1) + 10, s = f.svg(Math.max(W, 200), boy * satirlar.length + 14 + (not ? 22 : 0));
    satirlar.forEach((q, i) => q.forEach((t, j) => { const x = j ? ilk + 4 + (j - 1) * en : 4, w = j ? en : ilk; s.add(f.rect(x, 6 + i * boy, w, boy, i === 0 || j === 0 ? "liq" : "thin"), et(f, x + w / 2, 6 + boy / 2 + i * boy + 4, typeof t === "number" ? f.n(t) : t, { size: i === 0 && j ? ust : j ? 12 : 11, cls: i === 0 || j === 0 ? "b" : undefined })); }));
    if (not) s.add(et(f, W / 2, boy * satirlar.length + 26, not, { size: 11, cls: "mut" }));
    return s;
  };
  // sütun grafiği; ust: sütun üstü yazılar (yoksa değer), birim: y ekseni adı
  const sutun = (f, adlar, deger, { birim, not, ust } = {}) => {
    const W = 320, H = 230, s = f.svg(W, H), x0 = 40, y0 = H - (not ? 44 : 30), y1 = 34, vmax = Math.max(...deger) * 1.12, bw = (W - x0 - 16) / adlar.length;
    s.add(f.arrow(x0, y0, W - 8, y0, "ln", 7), f.arrow(x0, y0, x0, y1 - 16, "ln", 7), et(f, x0 + 6, y1 - 18, birim || "", { size: 11, cls: "mut", a: "start" }));
    adlar.forEach((e, i) => { const h = (deger[i] / vmax) * (y0 - y1), x = x0 + i * bw + bw * 0.18; s.add(f.rect(x, y0 - h, bw * 0.64, h, "liq"), f.rect(x, y0 - h, bw * 0.64, h, "ln"), et(f, x + bw * 0.32, y0 + 15, e, { size: 11 }), et(f, x + bw * 0.32, y0 - h - 8, ust ? ust[i] : f.n(deger[i]), { size: 11, halo: true })); });
    if (not) s.add(et(f, W / 2, H - 6, not, { size: 11, cls: "mut" }));
    return s;
  };
  // çizgi grafiği: seriler [{d: değerler, ad, cls}], her noktanın değeri yazılır (deger: false ise yazılmaz)
  const cizgi = (f, adlar, seriler, { birim, not, deger = true, ymax } = {}) => {
    const lej = seriler.some((q) => q.ad), W = 320, H = 236 + (lej ? 20 : 0), s = f.svg(W, H), x0 = 42, y0 = H - (not ? 46 : 30) - (lej ? 20 : 0), y1 = 34, tum = seriler.flatMap((q) => q.d), vmax = (ymax || Math.max(...tum)) * 1.12, n = adlar.length;
    const X = (i) => x0 + ((i + 0.5) / n) * (W - x0 - 20), Y = (t) => y0 - (t / vmax) * (y0 - y1);
    s.add(f.arrow(x0, y0, W - 8, y0, "ln", 7), f.arrow(x0, y0, x0, y1 - 16, "ln", 7), et(f, x0 + 6, y1 - 18, birim || "", { size: 11, cls: "mut", a: "start" }));
    adlar.forEach((e, i) => s.add(f.line(X(i), y0 - 3, X(i), y0 + 3, "thin"), et(f, X(i), y0 + 15, e, { size: 11 })));
    seriler.forEach((q, k) => {
      s.add(f.polyline(q.d.map((t, i) => [X(i), Y(t)]), q.cls || "plot"));
      q.d.forEach((t, i) => { s.add(f.dot(X(i), Y(t), 3.2)); if (deger) s.add(et(f, X(i), Y(t) + (k === 1 && Y(t) + 17 < y0 - 12 ? 17 : -8), f.n(t), { size: 10, halo: true })); });
      if (q.ad) { const lx = 56 + k * 130, ly = H - (not ? 30 : 16); s.add(f.line(lx, ly, lx + 24, ly, q.cls || "plot"), et(f, lx + 30, ly + 4, q.ad, { size: 11, a: "start" })); }
    });
    if (not) s.add(et(f, W / 2, H - 6, not, { size: 11, cls: "mut" }));
    return s;
  };
  const yz = (f, x) => dil(f, (x > 0 ? "+" : "−") + "%" + Math.abs(x), (x > 0 ? "+" : "−") + Math.abs(x) + "%", (x > 0 ? "+" : "−") + Math.abs(x) + " %");
  const yz0 = (f, x) => dil(f, "%" + x, x + "%", x + " %");

  // ---------- iki kategorik değişken şekilleri ----------
  // tab: satır ve sütun başlıklı tablo; "?" hücresi soru işareti olarak kalır
  const tab = (f, basliklar, satirlar, o = {}) => tablo(f, [basliklar, ...satirlar], { ilk: 110, en: 90, ...o });
  // kumeli: gruplar (x ekseni) × seriler; her sütunun değeri üstüne yazılır
  const kumeli = (f, gruplar, seriler, { birim, not } = {}) => {
    const W = 320, H = 246, s = f.svg(W, H), x0 = 44, y0 = H - 52 - (not ? 16 : 0), y1 = 34, tum = seriler.flatMap((q) => q.d), vmax = Math.max(...tum) * 1.15, gw = (W - x0 - 14) / gruplar.length, bw = (gw * 0.7) / seriler.length, sinif = ["liq", "liq2", "plot"];
    s.add(f.arrow(x0, y0, W - 8, y0, "ln", 7), f.arrow(x0, y0, x0, y1 - 16, "ln", 7), et(f, x0 + 6, y1 - 18, birim || "", { size: 11, cls: "mut", a: "start" }));
    gruplar.forEach((g, i) => { seriler.forEach((q, k) => { const h = (q.d[i] / vmax) * (y0 - y1), x = x0 + i * gw + gw * 0.15 + k * bw; if (q.gizli === i) { const hh = (y0 - y1) * 0.5; s.add(f.rect(x, y0 - hh, bw, hh, "dash"), et(f, x + bw / 2, y0 - hh / 2 + 4, "?", { size: 12, cls: "b" })); return; } s.add(f.rect(x, y0 - h, bw, h, sinif[k]), f.rect(x, y0 - h, bw, h, "ln"), et(f, x + bw / 2, y0 - h - 6, f.n(q.d[i]), { size: 11, halo: true })); }); s.add(et(f, x0 + i * gw + gw / 2, y0 + 15, g, { size: 11 })); });
    seriler.forEach((q, k) => { const lx = 60 + k * 120, ly = y0 + 34; s.add(f.rect(lx, ly - 9, 14, 10, sinif[k]), f.rect(lx, ly - 9, 14, 10, "ln"), et(f, lx + 20, ly, q.ad, { size: 11, a: "start" })); });
    if (not) s.add(et(f, W / 2, H - 6, not, { size: 11, cls: "mut" }));
    return s;
  };
  const d3 = (f, tr, en, de) => dil(f, tr, en, de);

  kalip("mat-10-capraz-okuma-kolay", "mat-veri", 10, 1, [
    // 1: tiyatro bileti, bir sütunun toplamı
    K({ s1: ar(12, 60), b1: ar(5, 40), s2: ar(12, 60), b2: ar(5, 40) }, "s1 + s2", ["s1 + b1", "s2 + b2", "b1 + b2", "s1 + s2 + b1"], [],
      ["Bir tiyatro gösterisine satılan biletler, seyircinin öğrenci ya da tam bilet alması ve salonda ya da balkonda oturmasına göre şekildeki tabloda verilmiştir. Salonda oturan kaç seyirci vardır?", "The tickets sold for a play are shown in the table by whether the viewer bought a student or a full ticket and sat in the stalls or the balcony (figure). How many viewers sat in the stalls?", "Die verkauften Karten einer Theatervorstellung sind in der Tabelle danach aufgeschlüsselt, ob Schüler- oder Vollpreiskarten gekauft wurden und ob man im Parkett oder auf dem Balkon saß (Abbildung). Wie viele Zuschauer saßen im Parkett?"],
      [["Salon sütununu topla: {s1} + {s2}", "Add the stalls column: {s1} + {s2}", "Addiere die Parkettspalte: {s1} + {s2}"], ["{y} seyirci", "{y} viewers", "{y} Zuschauer"]],
      { figure: (u, f) => tab(f, ["", d3(f, "Salon", "Stalls", "Parkett"), d3(f, "Balkon", "Balcony", "Balkon")], [[d3(f, "Öğrenci", "Student", "Schüler"), u.s1, u.b1], [d3(f, "Tam", "Full", "Vollpreis"), u.s2, u.b2]]) }),
    // 2: bisiklet kiralama, iki hücre farkı
    K({ e1: ar(8, 40), k1: ar(5, 30), e2: ar(8, 40), k2: ar(10, 60) }, "k2 - k1", ["k2 + k1", "k2", "k1", "e2 + k2 - k1"], ["k2 > k1 + 3"],
      ["Bir bisiklet kiralama noktasında bir haftada kiralanan bisikletler tabloda verilmiştir (şekil). Hafta sonu kiralanan klasik bisiklet sayısı, hafta içi kiralanan klasik bisiklet sayısından kaç fazladır?", "The bikes hired at a rental point in one week are shown in the table (figure). How many more classic bikes were hired at the weekend than on weekdays?", "Die in einer Woche an einer Verleihstation ausgeliehenen Fahrräder stehen in der Tabelle (Abbildung). Wie viele klassische Fahrräder wurden am Wochenende mehr ausgeliehen als unter der Woche?"],
      [["Klasik satırı: hafta içi {k1}, hafta sonu {k2}", "Classic row: weekdays {k1}, weekend {k2}", "Zeile Klassisch: unter der Woche {k1}, Wochenende {k2}"], ["{k2} − {k1} = {y}", "{k2} − {k1} = {y}", "{k2} − {k1} = {y}"]],
      { figure: (u, f) => tab(f, ["", d3(f, "Hafta içi", "Weekdays", "Werktags"), d3(f, "Hafta sonu", "Weekend", "Wochenende")], [[d3(f, "Elektrikli", "Electric", "Elektro"), u.e1, u.e2], [d3(f, "Klasik", "Classic", "Klassisch"), u.k1, u.k2]]) }),
    // 3: kütüphane üyeleri, eksik hücre toplamdan
    K({ g1: ar(10, 50), g2: ar(10, 50), e2: ar(8, 50), p2: ar(8, 50), T2: "e2 + p2" }, "p2", ["T2", "e2", "T2 + e2", "p2 + g1"], ["e2 != p2"],
      ["Bir kütüphanenin üyelerine e-kitap mı basılı kitap mı okumayı tercih ettikleri sorulmuştur. Sonuçların tablosunda bir hücre silinmiştir (şekil). Basılı kitabı tercih eden yetişkin üye sayısı kaçtır?", "Members of a library were asked whether they prefer e-books or printed books. One cell of the results table has been erased (figure). How many adult members prefer printed books?", "Die Mitglieder einer Bibliothek wurden gefragt, ob sie E-Books oder gedruckte Bücher bevorzugen. In der Ergebnistabelle fehlt eine Zelle (Abbildung). Wie viele erwachsene Mitglieder bevorzugen gedruckte Bücher?"],
      [["Yetişkin satırının toplamı {T2}; e-kitap {e2}", "The adult row totals {T2}; e-books {e2}", "Die Zeile Erwachsene ergibt {T2}; E-Books {e2}"], ["Basılı: {T2} − {e2} = {y}", "Printed: {T2} − {e2} = {y}", "Gedruckt: {T2} − {e2} = {y}"]],
      { figure: (u, f) => tab(f, ["", d3(f, "E-kitap", "E-book", "E-Book"), d3(f, "Basılı", "Printed", "Gedruckt"), d3(f, "Toplam", "Total", "Summe")], [[d3(f, "Genç", "Young", "Jugendliche"), u.g1, u.g2, u.g1 + u.g2], [d3(f, "Yetişkin", "Adult", "Erwachsene"), u.e2, "?", u.T2]], { en: 80 }) }),
    // 4: seçmeli dersler, 2 × 3 tablo
    K({ r1: ar(5, 30), d1: ar(5, 30), c1: ar(5, 30), r2: ar(5, 30), d2: ar(5, 30), c2: ar(5, 30) }, "c1 + c2", ["r1 + r2", "d1 + d2", "c1 + d2", "c1 + c2 + r1"], [],
      ["Bir okulda seçmeli ders tercihleri, öğrencinin kız ya da erkek olmasına göre şekildeki tabloda verilmiştir. Satranç dersini seçen toplam kaç öğrenci vardır?", "The elective choices at a school are shown in the table by whether the student is a girl or a boy (figure). How many students in total chose chess?", "Die Wahlkurse einer Schule sind in der Tabelle nach Mädchen und Jungen aufgeschlüsselt (Abbildung). Wie viele Schülerinnen und Schüler haben insgesamt Schach gewählt?"],
      [["Satranç sütunu: {c1} ve {c2}", "Chess column: {c1} and {c2}", "Spalte Schach: {c1} und {c2}"], ["{c1} + {c2} = {y} öğrenci", "{c1} + {c2} = {y} students", "{c1} + {c2} = {y} Personen"]],
      { figure: (u, f) => tab(f, ["", d3(f, "Robotik", "Robotics", "Robotik"), d3(f, "Drama", "Drama", "Theater"), d3(f, "Satranç", "Chess", "Schach")], [[d3(f, "Kız", "Girls", "Mädchen"), u.r1, u.d1, u.c1], [d3(f, "Erkek", "Boys", "Jungen"), u.r2, u.d2, u.c2]], { en: 64 }) }),
    // 5: acil servis, bir satırın yüzdesi
    K({ a1: ar(4, 30), k1: ar(10, 60), n2: v(20, 25, 40, 50), a2: ar(2, 18), k2: "n2 - a2" }, "100 * a2 / n2", ["100 * k2 / n2", "a2", "100 * a2 / n2 + 10", "100 * a2 / (a1 + a2)"], ["k2 > 0", "100 * a2 % n2 == 0", "100 * a2 % (a1 + a2) == 0"],
      ["Bir hastanenin acil servisine bir günde gelen hastalar, gündüz ya da gece gelmelerine ve ambulansla ya da kendi imkânlarıyla gelmelerine göre tabloda verilmiştir (şekil). Gece gelen hastaların yüzde kaçı ambulansla gelmiştir?", "The patients who came to a hospital's emergency department in one day are shown in the table by day or night and by ambulance or on their own (figure). What percentage of the night patients came by ambulance?", "Die Patienten, die an einem Tag in die Notaufnahme eines Krankenhauses kamen, sind nach Tag oder Nacht und nach Rettungswagen oder eigener Anreise aufgeschlüsselt (Abbildung). Wie viel Prozent der Nachtpatienten kamen mit dem Rettungswagen?"],
      [["Gece gelenler: {a2} + {k2} = {n2}", "Night patients: {a2} + {k2} = {n2}", "Nachtpatienten: {a2} + {k2} = {n2}"], ["{a2} / {n2} = %{y}", "{a2} / {n2} = {y}%", "{a2} / {n2} = {y} %"]],
      { figure: (u, f) => tab(f, ["", d3(f, "Ambulansla", "Ambulance", "Rettungswagen"), d3(f, "Kendi aracıyla", "On their own", "Selbst")], [[d3(f, "Gündüz", "Day", "Tag"), u.a1, u.k1], [d3(f, "Gece", "Night", "Nacht"), u.a2, u.k2]], { en: 112 }) }),
  ]);

  kalip("mat-10-kosullu-yuzde-kolay", "mat-veri", 10, 1, [
    // 1: fidanlık, satır yüzdesi
    K({ n1: v(20, 25, 40, 50), c1: ar(5, 45), n2: v(20, 25, 40, 50), c2: ar(5, 45), d1: "n1 - c1", d2: "n2 - c2" }, "100 * c1 / n1", ["100 * d1 / n1", "100 * c2 / n2", "c1", "100 * c1 / n1 - 10"], ["d1 > 0", "d2 > 0", "100 * c1 % n1 == 0", "100 * c2 % n2 == 0", "n1 != n2"],
      ["Bir fidanlıkta A ve B seralarına ekilen tohumlardan çimlenenlerin ve çimlenmeyenlerin sayıları tabloda verilmiştir (şekil). A serasına ekilen tohumların yüzde kaçı çimlenmiştir?", "The numbers of seeds that did and did not sprout in greenhouses A and B of a nursery are in the table (figure). What percentage of the seeds sown in greenhouse A sprouted?", "Die Zahl der gekeimten und nicht gekeimten Samen in den Gewächshäusern A und B einer Gärtnerei steht in der Tabelle (Abbildung). Wie viel Prozent der Samen in Gewächshaus A sind gekeimt?"],
      [["A serası toplamı: {c1} + {d1} = {n1}", "Greenhouse A in total: {c1} + {d1} = {n1}", "Gewächshaus A insgesamt: {c1} + {d1} = {n1}"], ["{c1} / {n1} = %{y}", "{c1} / {n1} = {y}%", "{c1} / {n1} = {y} %"]],
      { figure: (u, f) => tab(f, ["", d3(f, "Çimlenen", "Sprouted", "Gekeimt"), d3(f, "Çimlenmeyen", "Not sprouted", "Nicht gekeimt")], [[d3(f, "A serası", "Greenhouse A", "Haus A"), u.c1, u.d1], [d3(f, "B serası", "Greenhouse B", "Haus B"), u.c2, u.d2]], { en: 96 }) }),
    // 2: müze, tümleyen yüzde
    K({ m1: ar(20, 80), z1: ar(5, 30), n2: v(20, 25, 40, 50), m2: ar(5, 45), z2: "n2 - m2" }, "100 * z2 / n2", ["100 * m2 / n2", "z2", "100 * z2 / n2 + 5", "100 - 100 * z2 / n2 + 10"], ["z2 > 0", "100 * z2 % n2 == 0", "2 * z2 != n2"],
      ["Bir müzeyi rehberle ve rehbersiz gezen ziyaretçilere geziden memnun kalıp kalmadıkları sorulmuş, sonuçlar tabloda verilmiştir (şekil). Rehbersiz gezen ziyaretçilerin yüzde kaçı memnun kalmamıştır?", "Visitors who toured a museum with or without a guide were asked whether they were satisfied, with the results in the table (figure). What percentage of the visitors without a guide were not satisfied?", "Besucher, die ein Museum mit oder ohne Führung besichtigten, wurden nach ihrer Zufriedenheit gefragt; die Ergebnisse stehen in der Tabelle (Abbildung). Wie viel Prozent der Besucher ohne Führung waren nicht zufrieden?"],
      [["Rehbersiz ziyaretçiler: {m2} + {z2} = {n2}", "Visitors without a guide: {m2} + {z2} = {n2}", "Besucher ohne Führung: {m2} + {z2} = {n2}"], ["Memnun kalmayan: {z2} / {n2} = %{y}", "Not satisfied: {z2} / {n2} = {y}%", "Nicht zufrieden: {z2} / {n2} = {y} %"]],
      { figure: (u, f) => tab(f, ["", d3(f, "Memnun", "Satisfied", "Zufrieden"), d3(f, "Memnun değil", "Not satisfied", "Unzufrieden")], [[d3(f, "Rehberli", "With guide", "Mit Führung"), u.m1, u.z1], [d3(f, "Rehbersiz", "Without guide", "Ohne Führung"), u.m2, u.z2]], { en: 96 }) }),
    // 3: otopark, sütun yüzdesi
    K({ n: v(20, 25, 40, 50), e2: ar(2, 30), e1: ar(5, 40), b1: ar(5, 60), b2: "n - e2" }, "100 * e2 / n", ["100 * b2 / n", "e2", "100 * e1 / (e1 + b1)", "100 * e2 / n + 20"], ["b2 > 0", "100 * e2 % n == 0", "100 * e1 % (e1 + b1) == 0", "2 * e2 != n"],
      ["Bir otoparka bir günde gelen elektrikli ve benzinli araçlar, kısa süre (3 saatten az) ya da uzun süre kalmalarına göre tabloda verilmiştir (şekil). Uzun süre kalan araçların yüzde kaçı elektriklidir?", "The electric and petrol cars that came to a car park in one day are shown in the table by short stay (under 3 hours) or long stay (figure). What percentage of the long-stay cars were electric?", "Die Elektro- und Benzinautos, die an einem Tag auf einen Parkplatz kamen, sind nach Kurzparken (unter 3 Stunden) und Langparken aufgeschlüsselt (Abbildung). Wie viel Prozent der Langparker waren Elektroautos?"],
      [["Uzun süre sütunu: {e2} + {b2} = {n}", "Long-stay column: {e2} + {b2} = {n}", "Spalte Langparken: {e2} + {b2} = {n}"], ["{e2} / {n} = %{y}", "{e2} / {n} = {y}%", "{e2} / {n} = {y} %"]],
      { figure: (u, f) => tab(f, ["", d3(f, "Kısa süre", "Short stay", "Kurzparken"), d3(f, "Uzun süre", "Long stay", "Langparken")], [[d3(f, "Elektrikli", "Electric", "Elektro"), u.e1, u.e2], [d3(f, "Benzinli", "Petrol", "Benzin"), u.b1, u.b2]], { en: 96 }) }),
    // 4: konser, yüzdeden sayıya
    K({ n: ar(40, 300, 20), p: ar(10, 90, 5) }, "n * p / 100", ["n * (100 - p) / 100", "p", "n * p / 50", "n - p"], ["n * p % 100 == 0", "p != 50", "n - p > 0"],
      ["Bir konserin ön satışta satılan {n} biletinin yüzdelere göre dağılımı şekildeki tabloda verilmiştir. Ön satışta kaç öğrenci bileti satılmıştır?", "The table shows the percentage split of the {n} tickets sold in advance for a concert (figure). How many student tickets were sold in advance?", "Die Tabelle zeigt die prozentuale Aufteilung der {n} im Vorverkauf verkauften Karten eines Konzerts (Abbildung). Wie viele Schülerkarten wurden im Vorverkauf verkauft?"],
      [["Ön satış satırında öğrenci payı %{p}", "In the advance-sale row the student share is {p}%", "In der Zeile Vorverkauf beträgt der Schüleranteil {p} %"], ["{n} · {p} / 100 = {y} bilet", "{n} · {p} / 100 = {y} tickets", "{n} · {p} / 100 = {y} Karten"]],
      { figure: (u, f) => tab(f, ["", d3(f, "Öğrenci", "Student", "Schüler"), d3(f, "Yetişkin", "Adult", "Erwachsene")], [[d3(f, "Ön satış", "Advance sale", "Vorverkauf"), yz0(f, u.p), yz0(f, 100 - u.p)]], { not: d3(f, "Ön satışta " + u.n + " bilet satıldı", u.n + " tickets sold in advance", u.n + " Karten im Vorverkauf") }) }),
    // 5: tarlalar, iki satırın yüzdelerinin farkı
    K({ n1: v(20, 25, 40, 50), b1: ar(5, 45), n2: v(20, 25, 40, 50), b2: ar(5, 45), a1: "n1 - b1", a2: "n2 - b2" }, "100 * b1 / n1 - 100 * b2 / n2", ["100 * b1 / n1", "100 * b2 / n2", "b1 - b2", "100 * b1 / n1 + 100 * b2 / n2"], ["a1 > 0", "a2 > 0", "100 * b1 % n1 == 0", "100 * b2 % n2 == 0", "100 * b1 / n1 > 100 * b2 / n2 + 5", "b1 > b2", "n1 != n2"],
      ["Bir köydeki tarlaların sulu ya da kuru olması ve ekilen ürün tabloda verilmiştir (şekil). Sulu tarlalarda buğday ekilenlerin yüzdesi, kuru tarlalarda buğday ekilenlerin yüzdesinden kaç puan fazladır?", "The fields of a village are shown in the table by irrigated or dry and by the crop sown (figure). By how many percentage points is the share of wheat among the irrigated fields higher than among the dry fields?", "Die Felder eines Dorfes sind in der Tabelle nach bewässert oder trocken und nach der Feldfrucht aufgeschlüsselt (Abbildung). Um wie viele Prozentpunkte ist der Weizenanteil bei den bewässerten Feldern höher als bei den trockenen?"],
      [["Sulu: {b1} / {n1} = %{=100*b1/n1}; kuru: {b2} / {n2} = %{=100*b2/n2}", "Irrigated: {b1} / {n1} = {=100*b1/n1}%; dry: {b2} / {n2} = {=100*b2/n2}%", "Bewässert: {b1} / {n1} = {=100*b1/n1} %; trocken: {b2} / {n2} = {=100*b2/n2} %"], ["Fark: {y} puan", "Difference: {y} points", "Unterschied: {y} Prozentpunkte"]],
      { figure: (u, f) => tab(f, ["", d3(f, "Buğday", "Wheat", "Weizen"), d3(f, "Arpa", "Barley", "Gerste")], [[d3(f, "Sulu", "Irrigated", "Bewässert"), u.b1, u.a1], [d3(f, "Kuru", "Dry", "Trocken"), u.b2, u.a2]]) }),
  ]);

  kalip("mat-10-kumeli-grafik-kolay", "mat-veri", 10, 1, [
    // 1: iki ilçede yağmur suyu deposu, bir serinin toplamı
    K({ a: ar(20, 90, 5), b: ar(20, 90, 5), c: ar(20, 90, 5), d: ar(20, 90, 5) }, "a + c", ["b + d", "a + b", "a + b + c + d", "c + d"], ["a != b", "c != d"],
      ["Şekildeki kümeli sütun grafiği iki ilçede yağmur suyu deposu olan ve olmayan evlerin sayısını gösteriyor. İki ilçede yağmur suyu deposu olan toplam kaç ev vardır?", "The grouped bar chart shows the numbers of houses with and without a rainwater tank in two districts (figure). How many houses in the two districts have a rainwater tank?", "Das gruppierte Säulendiagramm zeigt in zwei Bezirken die Zahl der Häuser mit und ohne Regenwassertank (Abbildung). Wie viele Häuser der beiden Bezirke haben einen Regenwassertank?"],
      [["“Depo var” sütunları: {a} ve {c}", "The “tank” bars: {a} and {c}", "Die Säulen „mit Tank“: {a} und {c}"], ["{a} + {c} = {y} ev", "{a} + {c} = {y} houses", "{a} + {c} = {y} Häuser"]],
      { figure: (u, f) => kumeli(f, [d3(f, "Kuzey ilçesi", "North district", "Nordbezirk"), d3(f, "Güney ilçesi", "South district", "Südbezirk")], [{ ad: d3(f, "Depo var", "Tank", "Mit Tank"), d: [u.a, u.c] }, { ad: d3(f, "Depo yok", "No tank", "Ohne Tank"), d: [u.b, u.d] }], { birim: d3(f, "ev sayısı", "houses", "Häuser") }) }),
    // 2: iki salonda çocuk ve yetişkin seyirci, fark
    K({ c1: ar(10, 80), y1: ar(10, 80), c2: ar(10, 80), y2: ar(10, 80) }, "y2 - y1", ["y2 + y1", "c2 - c1", "y2", "y1"], ["y2 > y1 + 4", "c2 != c1", "c2 > c1"],
      ["Şekildeki grafik bir sinemanın iki salonunda aynı seansı izleyen çocuk ve yetişkin seyircilerin sayısını gösteriyor. B salonundaki yetişkin seyirci sayısı, A salonundakinden kaç fazladır?", "The chart shows the numbers of children and adults watching the same showing in two screens of a cinema (figure). How many more adults are in screen B than in screen A?", "Das Diagramm zeigt die Zahl der Kinder und Erwachsenen in derselben Vorstellung in zwei Sälen eines Kinos (Abbildung). Wie viele Erwachsene mehr sind in Saal B als in Saal A?"],
      [["Yetişkin sütunları: A'da {y1}, B'de {y2}", "Adult bars: {y1} in A, {y2} in B", "Säulen Erwachsene: {y1} in A, {y2} in B"], ["{y2} − {y1} = {y}", "{y2} − {y1} = {y}", "{y2} − {y1} = {y}"]],
      { figure: (u, f) => kumeli(f, [d3(f, "A salonu", "Screen A", "Saal A"), d3(f, "B salonu", "Screen B", "Saal B")], [{ ad: d3(f, "Çocuk", "Children", "Kinder"), d: [u.c1, u.c2] }, { ad: d3(f, "Yetişkin", "Adults", "Erwachsene"), d: [u.y1, u.y2] }], { birim: d3(f, "seyirci", "viewers", "Zuschauer") }) }),
    // 3: pazar tezgâhları, bir serinin tüm satışa oranı
    K({ T: v(100, 200), o1: ar(10, 60, 5), x1: ar(10, 60, 5), o2: ar(10, 60, 5), x2: "T - o1 - x1 - o2" }, "100 * (o1 + o2) / T", ["100 * (x1 + x2) / T", "o1 + o2", "100 * (o1 + o2) / T + 10", "100 * o1 / T"], ["x2 >= 10", "x2 <= 90", "100 * (o1 + o2) % T == 0", "o1 != x1", "2 * (o1 + o2) != T"],
      ["Bir pazar yerindeki iki tezgâhta bir günde satılan organik ve organik olmayan domatesler (kg) şekildeki grafikte verilmiştir. İki tezgâhta satılan bütün domateslerin yüzde kaçı organiktir?", "The chart shows the organic and non-organic tomatoes (kg) sold at two stalls of a market in one day (figure). What percentage of all tomatoes sold at the two stalls were organic?", "Das Diagramm zeigt die an einem Tag an zwei Marktständen verkauften Bio- und konventionellen Tomaten (kg) (Abbildung). Wie viel Prozent aller an beiden Ständen verkauften Tomaten waren Bio?"],
      [["Organik: {o1} + {o2} = {=o1+o2} kg; hepsi: {=o1+x1+o2+x2} kg", "Organic: {o1} + {o2} = {=o1+o2} kg; all: {=o1+x1+o2+x2} kg", "Bio: {o1} + {o2} = {=o1+o2} kg; insgesamt: {=o1+x1+o2+x2} kg"], ["{=o1+o2} / {=o1+x1+o2+x2} = %{y}", "{=o1+o2} / {=o1+x1+o2+x2} = {y}%", "{=o1+o2} / {=o1+x1+o2+x2} = {y} %"]],
      { figure: (u, f) => kumeli(f, [d3(f, "1. tezgâh", "Stall 1", "Stand 1"), d3(f, "2. tezgâh", "Stall 2", "Stand 2")], [{ ad: d3(f, "Organik", "Organic", "Bio"), d: [u.o1, u.o2] }, { ad: d3(f, "Organik değil", "Not organic", "Konventionell"), d: [u.x1, u.x2] }], { birim: "kg" }) }),
    // 4: yüzme kursu, bir grubun içindeki yüzde
    K({ n1: v(20, 25, 40, 50), o1: ar(4, 45), n2: v(20, 25, 40, 50), o2: ar(4, 45), e1: "n1 - o1", e2: "n2 - o2" }, "100 * o1 / n1", ["100 * e1 / n1", "o1", "100 * o2 / n2", "100 * (o1 + o2) / (n1 + n2) + 15"], ["e1 > 0", "e2 > 0", "100 * o1 % n1 == 0", "100 * o2 % n2 == 0", "100 * (o1 + o2) % (n1 + n2) == 0", "2 * o1 != n1"],
      ["Bir yüzme kursunun sabah ve akşam gruplarında, kurs sonunda yüzmeyi öğrenen ve henüz öğrenemeyen kişi sayıları grafikte verilmiştir (şekil). Sabah grubundakilerin yüzde kaçı yüzmeyi öğrenmiştir?", "The chart shows how many people in the morning and evening groups of a swimming course had learned to swim by the end and how many had not yet (figure). What percentage of the morning group learned to swim?", "Das Diagramm zeigt, wie viele Personen der Morgen- und der Abendgruppe eines Schwimmkurses am Ende schwimmen konnten und wie viele noch nicht (Abbildung). Wie viel Prozent der Morgengruppe haben schwimmen gelernt?"],
      [["Sabah grubu: {o1} + {e1} = {n1} kişi", "Morning group: {o1} + {e1} = {n1} people", "Morgengruppe: {o1} + {e1} = {n1} Personen"], ["{o1} / {n1} = %{y}", "{o1} / {n1} = {y}%", "{o1} / {n1} = {y} %"]],
      { figure: (u, f) => kumeli(f, [d3(f, "Sabah", "Morning", "Morgen"), d3(f, "Akşam", "Evening", "Abend")], [{ ad: d3(f, "Öğrendi", "Learned", "Kann es"), d: [u.o1, u.o2] }, { ad: d3(f, "Henüz değil", "Not yet", "Noch nicht"), d: [u.e1, u.e2] }], { birim: d3(f, "kişi", "people", "Personen") }) }),
    // 5: iki apartmanda asansör anketi, silinmiş sütun
    K({ n1: ar(20, 60), i1: ar(5, 40), i2: ar(5, 40), h2: ar(5, 40), h1: "n1 - i1" }, "h1", ["n1", "i1", "h2", "n1 + i1"], ["h1 > 0", "h1 != i1", "h1 != h2"],
      ["İki apartmanda oturanlara binaya asansör yapılmasını isteyip istemedikleri sorulmuştur. Şekildeki grafikte A apartmanında “istemiyorum” diyenlerin sütunu silinmiştir. A apartmanında ankete {n1} kişi katıldığına göre asansör istemeyen kaç kişi vardır?", "Residents of two apartment blocks were asked whether they want a lift to be built. In the chart, the “no” bar for block A has been erased (figure). {n1} people in block A took part in the survey. How many of them do not want a lift?", "Die Bewohner zweier Wohnhäuser wurden gefragt, ob sie einen Aufzug wollen. Im Diagramm fehlt die Säule „nein“ für Haus A (Abbildung). In Haus A haben {n1} Personen teilgenommen. Wie viele von ihnen wollen keinen Aufzug?"],
      [["A'da isteyenler {i1} kişi", "In A, {i1} people want one", "In A wollen {i1} Personen einen"], ["İstemeyenler: {n1} − {i1} = {y} kişi", "Do not want one: {n1} − {i1} = {y} people", "Wollen keinen: {n1} − {i1} = {y} Personen"]],
      { figure: (u, f) => kumeli(f, [d3(f, "A apartmanı", "Block A", "Haus A"), d3(f, "B apartmanı", "Block B", "Haus B")], [{ ad: d3(f, "İstiyorum", "Yes", "Ja"), d: [u.i1, u.i2] }, { ad: d3(f, "İstemiyorum", "No", "Nein"), d: [u.h1, u.h2], gizli: 0 }], { birim: d3(f, "kişi", "people", "Personen") }) }),
  ]);
})();
