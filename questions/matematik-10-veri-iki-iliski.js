// MATEMATİK · 10. sınıf (Maarif İstatistik: iki kategorik değişken): kolay test (haber kaynağı ve yaş, şarküteri
// satışları, yaz kampı, barınaktaki eksik hücre, yığılmış sütun grafiği) ve zor test: iki değişken arasında ilişki
// yoksa koşullu oranların eşitliği (servis kullanımı, ilçe anketi, antrenmana katılım, vardiya ve servis) ile ilişki
// varken puan farkından eksik hücre (#306, 9-10 test payı). Metinler ve şekiller bu proje için özgündür. Cevapları
// tools/solvers-matematik-10-veri-iki-iliski.js tablo hücrelerini tarayarak bağımsız bulur.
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
  const tab = (f, basliklar, satirlar, o = {}) => tablo(f, [basliklar, ...satirlar], { ilk: 110, en: 90, ...o });
  // yigili: her sütun iki parçadan oluşur; alt parça ve sütunun tamamı (ust) yazılır; yuzde: true ise eksen 0-100
  const yigili = (f, adlar, alt, ust, { adAlt, adUst, birim, yuzde, not } = {}) => {
    const W = 320, H = 250, s = f.svg(W, H), x0 = 44, y0 = H - 56 - (not ? 16 : 0), y1 = 34, vmax = yuzde ? 100 : Math.max(...ust) * 1.12, bw = (W - x0 - 16) / adlar.length, Y = (t) => y0 - (t / vmax) * (y0 - y1);
    s.add(f.arrow(x0, y0, W - 8, y0, "ln", 7), f.arrow(x0, y0, x0, y1 - 16, "ln", 7), et(f, x0 + 6, y1 - 18, birim || "", { size: 11, cls: "mut", a: "start" }));
    if (yuzde) [0, 50, 100].forEach((t) => s.add(f.line(x0 - 4, Y(t), x0, Y(t), "ln"), et(f, x0 - 7, Y(t) + 4, yz0(f, t), { size: 10, a: "end", cls: "mut" })));
    adlar.forEach((e, i) => { const x = x0 + i * bw + bw * 0.2, w = bw * 0.6; s.add(f.rect(x, Y(alt[i]), w, y0 - Y(alt[i]), "liq"), f.rect(x, Y(ust[i]), w, Y(alt[i]) - Y(ust[i]), "liq2"), f.rect(x, Y(ust[i]), w, y0 - Y(ust[i]), "ln"), f.line(x, Y(alt[i]), x + w, Y(alt[i]), "ln"), et(f, x + w / 2, (Y(alt[i]) + y0) / 2 + 4, yuzde ? yz0(f, alt[i]) : f.n(alt[i]), { size: 11, halo: true }), et(f, x + w / 2, yuzde ? (Y(alt[i]) + Y(ust[i])) / 2 + 4 : Y(ust[i]) - 6, yuzde ? yz0(f, ust[i] - alt[i]) : f.n(ust[i]), { size: 11, halo: true }), et(f, x + w / 2, y0 + 15, e, { size: 11 })); });
    [[adAlt, "liq"], [adUst, "liq2"]].forEach(([ad, c], k) => { const lx = 56 + k * 130, ly = y0 + 36; s.add(f.rect(lx, ly - 9, 14, 10, c), f.rect(lx, ly - 9, 14, 10, "ln"), et(f, lx + 20, ly, ad, { size: 11, a: "start" })); });
    if (not) s.add(et(f, W / 2, H - 10, not, { size: 11, cls: "mut" }));
    return s;
  };
  const d3 = (f, tr, en, de) => dil(f, tr, en, de);

  kalip("mat-10-iki-degisken-kolay", "mat-veri", 10, 1, [
    // 1: haber kaynağı ve yaş grubu, iki sütun toplamının farkı
    K({ i1: ar(20, 60), t1: ar(5, 30), i2: ar(5, 30), t2: ar(20, 60) }, "i1 + i2 - t1 - t2", ["i1 + i2", "t1 + t2", "i1 - t1", "i1 + i2 - t2"], ["i1 + i2 > t1 + t2 + 4"],
      ["Bir ankette katılımcılara haberleri en çok internetten mi televizyondan mı takip ettikleri sorulmuş, yanıtlar yaş grubuna göre tabloya yazılmıştır (şekil). Haberleri internetten takip edenler, televizyondan takip edenlerden kaç kişi fazladır?", "In a survey people were asked whether they follow the news mostly online or on TV, and the answers were tabulated by age group (figure). How many more people follow the news online than on TV?", "In einer Umfrage wurde gefragt, ob man Nachrichten vor allem im Internet oder im Fernsehen verfolgt; die Antworten stehen nach Altersgruppen in der Tabelle (Abbildung). Wie viele Personen mehr verfolgen Nachrichten im Internet als im Fernsehen?"],
      [["İnternet: {i1} + {i2} = {=i1+i2}; televizyon: {t1} + {t2} = {=t1+t2}", "Online: {i1} + {i2} = {=i1+i2}; TV: {t1} + {t2} = {=t1+t2}", "Internet: {i1} + {i2} = {=i1+i2}; Fernsehen: {t1} + {t2} = {=t1+t2}"], ["Fark: {y} kişi", "Difference: {y} people", "Unterschied: {y} Personen"]],
      { figure: (u, f) => tab(f, ["", d3(f, "İnternet", "Online", "Internet"), d3(f, "Televizyon", "TV", "Fernsehen")], [[d3(f, "18-40 yaş", "Ages 18-40", "18-40 Jahre"), u.i1, u.t1], [d3(f, "41 yaş ve üstü", "41 and over", "ab 41 Jahre"), u.i2, u.t2]], { ilk: 120 }) }),
    // 2: peynir satışı, satırlardan birinin tüm satışa oranı
    K({ T: v(50, 100, 200), a1: ar(5, 40), b1: ar(5, 40), a2: ar(5, 40), b2: "T - a1 - b1 - a2" }, "100 * (a1 + b1) / T", ["100 * (a2 + b2) / T", "a1 + b1", "100 * a1 / T", "100 * (a1 + b1) / T + 10"], ["b2 >= 5", "100 * (a1 + b1) % T == 0", "100 * a1 % T == 0", "2 * (a1 + b1) != T"],
      ["Bir şarküteride bir günde satılan peynir paketleri, tam yağlı ya da yarım yağlı olmasına ve sabah ya da akşam satılmasına göre tabloda verilmiştir (şekil). O gün satılan bütün paketlerin yüzde kaçı sabah satılmıştır?", "The cheese packs sold in a deli in one day are shown in the table by full-fat or half-fat and by morning or evening (figure). What percentage of all packs sold that day were sold in the morning?", "Die an einem Tag in einem Feinkostladen verkauften Käsepackungen stehen nach Vollfett oder Halbfett und nach Vormittag oder Abend in der Tabelle (Abbildung). Wie viel Prozent aller Packungen wurden vormittags verkauft?"],
      [["Sabah: {a1} + {b1} = {=a1+b1}; bütün satış: {T}", "Morning: {a1} + {b1} = {=a1+b1}; all sales: {T}", "Vormittag: {a1} + {b1} = {=a1+b1}; alle Verkäufe: {T}"], ["{=a1+b1} / {T} = %{y}", "{=a1+b1} / {T} = {y}%", "{=a1+b1} / {T} = {y} %"]],
      { figure: (u, f) => tab(f, ["", d3(f, "Tam yağlı", "Full-fat", "Vollfett"), d3(f, "Yarım yağlı", "Half-fat", "Halbfett")], [[d3(f, "Sabah", "Morning", "Vormittag"), u.a1, u.b1], [d3(f, "Akşam", "Evening", "Abend"), u.a2, u.b2]]) }),
    // 3: yaz kampı, bir sütunun içindeki pay
    K({ n: v(20, 25, 40, 50), k1: ar(2, 40), b1: ar(5, 40), b2: ar(5, 40), k2: "n - k1" }, "100 * k1 / n", ["100 * k2 / n", "k1", "100 * b1 / (b1 + b2)", "100 * k1 / n + 15"], ["k2 > 0", "100 * k1 % n == 0", "100 * b1 % (b1 + b2) == 0", "2 * k1 != n"],
      ["Bir yaz kampındaki çocukların yaş grupları ve yüzme bilip bilmedikleri tabloda verilmiştir (şekil). Yüzme bilmeyen çocukların yüzde kaçı 8-10 yaş grubundadır?", "The table shows the age groups of the children at a summer camp and whether they can swim (figure). What percentage of the children who cannot swim are in the 8-10 age group?", "Die Tabelle zeigt die Altersgruppen der Kinder eines Sommerlagers und ob sie schwimmen können (Abbildung). Wie viel Prozent der Kinder, die nicht schwimmen können, sind in der Altersgruppe 8-10?"],
      [["Yüzme bilmeyenler sütunu: {k1} + {k2} = {n}", "The column of non-swimmers: {k1} + {k2} = {n}", "Spalte Nichtschwimmer: {k1} + {k2} = {n}"], ["{k1} / {n} = %{y}", "{k1} / {n} = {y}%", "{k1} / {n} = {y} %"]],
      { figure: (u, f) => tab(f, ["", d3(f, "Yüzme biliyor", "Can swim", "Schwimmer"), d3(f, "Bilmiyor", "Cannot swim", "Nichtschwimmer")], [[d3(f, "8-10 yaş", "Ages 8-10", "8-10 Jahre"), u.b1, u.k1], [d3(f, "11-13 yaş", "Ages 11-13", "11-13 Jahre"), u.b2, u.k2]], { en: 124 }) }),
    // 4: genel toplamdan eksik hücre
    K({ a: ar(10, 50), b: ar(10, 50), c: ar(10, 50), d: ar(10, 50), N: "a + b + c + d" }, "d", ["N - a", "N - a - b", "c", "a + b - c"], ["d != c", "a + b - c > 0", "d != a", "N - a - b != d"],
      ["Bir hayvan barınağındaki kedi ve köpeklerin kısırlaştırılmış olup olmadığı tabloda verilmiştir; bir hücre okunamıyor (şekil). Barınakta toplam {N} hayvan olduğuna göre kısırlaştırılmamış köpek sayısı kaçtır?", "The table shows whether the cats and dogs at an animal shelter have been neutered; one cell is unreadable (figure). The shelter has {N} animals in total. How many dogs have not been neutered?", "Die Tabelle zeigt, ob die Katzen und Hunde eines Tierheims kastriert sind; eine Zelle ist unleserlich (Abbildung). Im Tierheim leben insgesamt {N} Tiere. Wie viele Hunde sind nicht kastriert?"],
      [["Bilinen hücreler: {a} + {b} + {c} = {=a+b+c}", "Known cells: {a} + {b} + {c} = {=a+b+c}", "Bekannte Zellen: {a} + {b} + {c} = {=a+b+c}"], ["Eksik hücre: {N} − {=a+b+c} = {y}", "Missing cell: {N} − {=a+b+c} = {y}", "Fehlende Zelle: {N} − {=a+b+c} = {y}"]],
      { figure: (u, f) => tab(f, ["", d3(f, "Kısırlaştırılmış", "Neutered", "Kastriert"), d3(f, "Kısırlaştırılmamış", "Not neutered", "Nicht kastriert")], [[d3(f, "Kedi", "Cat", "Katze"), u.a, u.b], [d3(f, "Köpek", "Dog", "Hund"), u.c, "?"]], { en: 124, not: d3(f, "Toplam: " + u.N + " hayvan", "Total: " + u.N + " animals", "Gesamt: " + u.N + " Tiere") }) }),
    // 5: yığılmış sütun grafiğinden bir parça
    K({ a1: ar(10, 40), t1: ar(30, 90), a2: ar(10, 40), t2: ar(30, 90) }, "t2 - a2", ["t2", "a2", "t1 - a1", "t2 - a1"], ["t1 > a1 + 8", "t2 > a2 + 8", "t2 - a1 > 0", "t1 - a1 != t2 - a2"],
      ["Yığılmış sütun grafiği iki mahallede işe yürüyerek ve bisikletle gidenlerin sayısını gösteriyor; alt parçalar yürüyenleri, sütunların üstündeki sayılar toplamı gösteriyor (şekil). B mahallesinde işe bisikletle giden kaç kişi vardır?", "The stacked bar chart shows how many people in two neighbourhoods walk or cycle to work; the lower parts are walkers, and the numbers on top are the totals (figure). How many people in neighbourhood B cycle to work?", "Das gestapelte Säulendiagramm zeigt, wie viele Personen in zwei Vierteln zu Fuß oder mit dem Rad zur Arbeit gehen; die unteren Teile sind Fußgänger, die Zahlen oben die Summen (Abbildung). Wie viele Personen in Viertel B fahren mit dem Rad zur Arbeit?"],
      [["B sütununun tamamı {t2}, yürüyenler {a2}", "The whole bar B is {t2}, walkers {a2}", "Die ganze Säule B ist {t2}, Fußgänger {a2}"], ["Bisikletle: {t2} − {a2} = {y}", "By bike: {t2} − {a2} = {y}", "Mit dem Rad: {t2} − {a2} = {y}"]],
      { figure: (u, f) => yigili(f, [d3(f, "A mahallesi", "Area A", "Viertel A"), d3(f, "B mahallesi", "Area B", "Viertel B")], [u.a1, u.a2], [u.t1, u.t2], { adAlt: d3(f, "Yürüyerek", "Walk", "Zu Fuß"), adUst: d3(f, "Bisikletle", "Cycle", "Rad"), birim: d3(f, "kişi", "people", "Personen") }) }),
  ]);

  kalip("mat-10-iliski-yok-zor", "mat-veri", 10, 3, [
    // 1: ilişki yoksa satır oranları eşit, eksik hücre
    K({ a: ar(4, 20), r: v(2, 3, 4), m: v(2, 3, 5) }, "a * m * r", ["a * m", "a * r + m", "a * (m + r)", "a * m * r + a"], [],
      ["Bir okulun iki kampüsünde okul servisini kullanan ve kullanmayan öğrenci sayıları tabloda verilmiştir (şekil). Kampüs ile servis kullanımı arasında ilişki yoktur; yani iki kampüste servis kullananların oranı aynıdır. Tablodaki eksik sayı kaçtır?", "The numbers of students at a school's two campuses who do and do not use the school bus are in the table (figure). There is no association between campus and bus use, that is, the share of bus users is the same on both campuses. What is the missing number in the table?", "Die Zahl der Schüler an zwei Standorten einer Schule, die den Schulbus nutzen oder nicht, steht in der Tabelle (Abbildung). Zwischen Standort und Busnutzung besteht kein Zusammenhang, d. h. der Anteil der Busnutzer ist an beiden Standorten gleich. Welche Zahl fehlt in der Tabelle?"],
      [["Birinci kampüste kullanmayan / kullanan = {=a*r} / {a} = {r}", "First campus: non-users / users = {=a*r} / {a} = {r}", "Erster Standort: Nichtnutzer / Nutzer = {=a*r} / {a} = {r}"], ["İkinci kampüste de aynı oran: eksik sayı = {r} · {=a*m} = {y}", "The same ratio on the second campus: missing number = {r} · {=a*m} = {y}", "Dasselbe Verhältnis am zweiten Standort: fehlende Zahl = {r} · {=a*m} = {y}"]],
      { figure: (u, f) => tab(f, ["", d3(f, "Servis kullanan", "Bus users", "Busnutzer"), d3(f, "Kullanmayan", "Non-users", "Nichtnutzer")], [[d3(f, "1. kampüs", "Campus 1", "Standort 1"), u.a, u.a * u.r], [d3(f, "2. kampüs", "Campus 2", "Standort 2"), u.a * u.m, "?"]], { en: 110 }) }),
    // 2: grup büyüklükleri ve eşit yüzde, iki gruptaki toplam
    K({ n1: v(40, 60, 80), n2: v(50, 100, 150), p: ar(20, 80, 10) }, "(n1 + n2) * p / 100", ["n1 * p / 100", "n2 * p / 100", "(n1 + n2) * (100 - p) / 100", "(n1 + n2) * p / 50"], ["p != 50", "n1 * p % 100 == 0", "n2 * p % 100 == 0"],
      ["Yüzdelik yığılmış sütun grafiği, bir ankette iki ilçede “evet” ve “hayır” diyenlerin yüzdelerini gösteriyor. Ankete Doğu ilçesinde {n1}, Batı ilçesinde {n2} kişi katılmıştır ve ilçe ile yanıt arasında ilişki yoktur (şekil). Ankette toplam kaç kişi “evet” demiştir?", "The percentage stacked bar chart shows the shares of “yes” and “no” answers in two districts. {n1} people in the East district and {n2} in the West district took part, and there is no association between district and answer (figure). How many people answered “yes” in total?", "Das gestapelte Prozentdiagramm zeigt die Anteile der Antworten „ja“ und „nein“ in zwei Bezirken. Im Ostbezirk nahmen {n1}, im Westbezirk {n2} Personen teil, und zwischen Bezirk und Antwort besteht kein Zusammenhang (Abbildung). Wie viele Personen haben insgesamt „ja“ gesagt?"],
      [["İlişki yoksa iki ilçede “evet” yüzdesi aynıdır: %{p}", "With no association the share of “yes” is the same in both: {p}%", "Ohne Zusammenhang ist der Ja-Anteil in beiden gleich: {p} %"], ["Doğu: {=n1*p/100}, Batı: {=n2*p/100}", "East: {=n1*p/100}, West: {=n2*p/100}", "Ost: {=n1*p/100}, West: {=n2*p/100}"], ["Toplam {y} kişi", "{y} people in total", "Insgesamt {y} Personen"]],
      { figure: (u, f) => yigili(f, [d3(f, "Doğu ilçesi", "East district", "Ostbezirk"), d3(f, "Batı ilçesi", "West district", "Westbezirk")], [u.p, u.p], [100, 100], { yuzde: true, adAlt: d3(f, "Evet", "Yes", "Ja"), adUst: d3(f, "Hayır", "No", "Nein"), not: d3(f, "Doğu " + u.n1 + " kişi, Batı " + u.n2 + " kişi", "East " + u.n1 + ", West " + u.n2 + " people", "Ost " + u.n1 + ", West " + u.n2 + " Personen") }) }),
    // 3: oranların eşitlenmesi için eklenmesi gereken sayı
    K({ n1: v(20, 40, 50), p: v(40, 60, 80), n2: v(30, 50), e2: ar(2, 20) }, "n2 * p / 100 - e2", ["n2 * p / 100", "n1 * p / 100 - e2", "e2", "n2 - e2"], ["n1 * p % 100 == 0", "n2 * p % 100 == 0", "n2 * p / 100 > e2 + 2"],
      ["Bir kulübün A takımındaki {n1} üyeden {=n1*p/100} kişi, B takımındaki {n2} üyeden {e2} kişi hafta sonu antrenmanına katılıyor (şekil). B takımında hiç kimse ayrılmadan kaç üye daha katılmaya başlarsa takım ile katılım arasında ilişki kalmaz, yani iki takımda katılanların oranı eşit olur?", "Of the {n1} members of a club's team A, {=n1*p/100} attend the weekend training; of the {n2} members of team B, {e2} attend (figure). How many more members of team B must start attending, with nobody leaving, so that there is no association between team and attendance, i.e. both teams have the same share attending?", "Von den {n1} Mitgliedern des Teams A eines Vereins nehmen {=n1*p/100} am Wochenendtraining teil, von den {n2} Mitgliedern des Teams B {e2} (Abbildung). Wie viele Mitglieder von Team B müssen zusätzlich teilnehmen (ohne dass jemand geht), damit kein Zusammenhang zwischen Team und Teilnahme besteht, also beide Teams denselben Anteil haben?"],
      [["A takımında katılım oranı: {=n1*p/100} / {n1} = %{p}", "Share attending in team A: {=n1*p/100} / {n1} = {p}%", "Anteil in Team A: {=n1*p/100} / {n1} = {p} %"], ["B'de de %{p} olmalı: {n2} · {p} / 100 = {=n2*p/100} kişi", "Team B needs {p}% too: {n2} · {p} / 100 = {=n2*p/100} people", "Auch in B müssen es {p} % sein: {n2} · {p} / 100 = {=n2*p/100} Personen"], ["Eklenecek: {=n2*p/100} − {e2} = {y}", "To add: {=n2*p/100} − {e2} = {y}", "Zusätzlich: {=n2*p/100} − {e2} = {y}"]],
      { figure: (u, f) => tab(f, ["", d3(f, "Katılan", "Attend", "Dabei"), d3(f, "Katılmayan", "Do not attend", "Nicht dabei"), d3(f, "Toplam", "Total", "Summe")], [[d3(f, "A takımı", "Team A", "Team A"), (u.n1 * u.p) / 100, u.n1 - (u.n1 * u.p) / 100, u.n1], [d3(f, "B takımı", "Team B", "Team B"), u.e2, u.n2 - u.e2, u.n2]], { en: 82 }) }),
    // 4: satır yüzdeleri eşit, sütun toplamından iki hücre
    K({ n1: v(20, 40, 60), n2: v(30, 50, 70), p: v(20, 40, 60, 80) }, "n2 * p / 100", ["n1 * p / 100", "(n1 + n2) * p / 100", "n2 * (100 - p) / 100", "n2 - n1"], ["n1 * p % 100 == 0", "n2 * p % 100 == 0", "n2 > n1"],
      ["Bir fabrikanın gece ve gündüz vardiyalarında çalışanlara işe servisle gelip gelmedikleri sorulmuştur. Gündüz vardiyasında {n1}, gece vardiyasında {n2} kişi çalışıyor ve servisle gelenlerin toplamı {=(n1+n2)*p/100} kişidir. Vardiya ile servis kullanımı arasında ilişki olmadığına göre gece vardiyasında servisle gelen kaç kişi vardır (şekil)?", "Workers on the day and night shifts of a factory were asked whether they come by the company bus. {n1} people work the day shift and {n2} the night shift, and {=(n1+n2)*p/100} people in total come by bus. There is no association between shift and bus use. How many night-shift workers come by bus (figure)?", "Die Beschäftigten der Tag- und Nachtschicht einer Fabrik wurden gefragt, ob sie mit dem Werksbus kommen. In der Tagschicht arbeiten {n1}, in der Nachtschicht {n2} Personen; insgesamt kommen {=(n1+n2)*p/100} mit dem Bus. Zwischen Schicht und Busnutzung besteht kein Zusammenhang. Wie viele aus der Nachtschicht kommen mit dem Bus (Abbildung)?"],
      [["Servis oranı genelde {=(n1+n2)*p/100} / {=n1+n2} = %{p}; ilişki yoksa her vardiyada da %{p}", "The overall bus share is {=(n1+n2)*p/100} / {=n1+n2} = {p}%; with no association it is {p}% on each shift", "Der Busanteil insgesamt ist {=(n1+n2)*p/100} / {=n1+n2} = {p} %; ohne Zusammenhang ist er in jeder Schicht {p} %"], ["Gece: {n2} · {p} / 100 = {y} kişi", "Night: {n2} · {p} / 100 = {y} people", "Nacht: {n2} · {p} / 100 = {y} Personen"]],
      { figure: (u, f) => tab(f, ["", d3(f, "Servisle", "By bus", "Mit Bus"), d3(f, "Servissiz", "Not by bus", "Ohne Bus"), d3(f, "Toplam", "Total", "Summe")], [[d3(f, "Gündüz", "Day", "Tag"), "", "", u.n1], [d3(f, "Gece", "Night", "Nacht"), "?", "", u.n2], [d3(f, "Toplam", "Total", "Summe"), ((u.n1 + u.n2) * u.p) / 100, "", u.n1 + u.n2]], { en: 82 }) }),
    // 5: oranlar farklı, ilişki var; fark puanı ve ters yönde eksik hücre
    K({ n1: v(25, 50), n2: v(20, 40), p1: ar(20, 80, 4), d: v(10, 20, 30) }, "n2 * (p1 - d) / 100", ["n2 * p1 / 100", "n1 * (p1 - d) / 100", "n2 * (p1 + d) / 100", "n2 * d / 100"], ["n1 * p1 % 100 == 0", "n2 * (p1 - d) % 100 == 0", "p1 - d >= 10", "n2 * d % 100 == 0"],
      ["Bir kitapçıda indirim günü ve normal günde gelen müşterilerin alışveriş yapıp yapmadığı tabloda verilmiştir; bir hücre silinmiştir (şekil). Normal günde alışveriş yapanların yüzdesi, indirim günündekinden {d} puan az olduğuna göre silinen sayı kaçtır?", "The table shows whether customers in a bookshop bought something on a sale day and on a normal day; one cell has been erased (figure). The percentage of buyers on the normal day is {d} points lower than on the sale day. What is the erased number?", "Die Tabelle zeigt, ob Kunden einer Buchhandlung am Rabatttag und an einem normalen Tag etwas gekauft haben; eine Zelle fehlt (Abbildung). Der Anteil der Käufer am normalen Tag ist {d} Prozentpunkte niedriger als am Rabatttag. Welche Zahl fehlt?"],
      [["İndirim günü: {=n1*p1/100} / {n1} = %{p1}", "Sale day: {=n1*p1/100} / {n1} = {p1}%", "Rabatttag: {=n1*p1/100} / {n1} = {p1} %"], ["Normal gün: %{=p1-d}; {n2} müşterinin %{=p1-d} kadarı = {y}", "Normal day: {=p1-d}%; {=p1-d}% of {n2} customers = {y}", "Normaler Tag: {=p1-d} %; {=p1-d} % von {n2} Kunden = {y}"]],
      { figure: (u, f) => tab(f, ["", d3(f, "Aldı", "Bought", "Gekauft"), d3(f, "Almadı", "Did not buy", "Nichts gekauft"), d3(f, "Toplam", "Total", "Summe")], [[d3(f, "İndirim günü", "Sale day", "Rabatttag"), (u.n1 * u.p1) / 100, u.n1 - (u.n1 * u.p1) / 100, u.n1], [d3(f, "Normal gün", "Normal day", "Normaler Tag"), "?", "", u.n2]], { en: 96 }) }),
  ]);
})();
