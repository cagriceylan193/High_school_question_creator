// MATEMATİK · 10. sınıf (Maarif: İstatistiksel araştırma, iki kategorik değişken): çapraz tablo okuma, koşullu yüzde,
// bağımsızlık varsayımında beklenen sayı (şekilli tablolar) (#246). Kalıplar TYT'de ve Maarif 10. sınıfta çıkar.
// Her kalıp kendi ailesidir; 5 kurgu. Tüm metinler ve veriler bu proje için özgün olarak yazılmıştır. Cevaplar kodla
// hesaplanır; tools/solvers-matematik-10-istatistik.js tabloyu satır satır kurup toplamları ve oranları yeniden hesaplar.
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
  const { FC } = QB.ORTAK;

  // 2 × 3 tablo: satırlar r1, r2; sütunlar c1, c2, c3; gizli hücre "?" ile
  const tablo3 = (f, v, o) => {
    const s = f.svg(340, 128), g = [v.g1, v.g2, v.g3], e = [v.e1, v.e2, v.e3], h = o.gizle || [];
    const hucre = (r, i, x) => (h.includes(r + i) ? "?" : f.n(x));
    const rows = [["", ...o.sut, FC(f, "Toplam", "Total", "Summe")],
      [o.sat[0], ...g.map((x, i) => hucre("g", i, x)), h.includes("gT") ? "?" : f.n(v.g1 + v.g2 + v.g3)],
      [o.sat[1], ...e.map((x, i) => hucre("e", i, x)), h.includes("eT") ? "?" : f.n(v.e1 + v.e2 + v.e3)]];
    if (o.toplamSatir) rows.push([FC(f, "Toplam", "Total", "Summe"), ...g.map((x, i) => f.n(x + e[i])), f.n(v.g1 + v.g2 + v.g3 + v.e1 + v.e2 + v.e3)]);
    s.add(f.table(12, 8, [76, 61, 61, 61, 58], 26, rows));
    return s;
  };
  // 2 × 2 tablo
  const tablo2 = (f, v, o) => {
    const s = f.svg(340, 112), h = o.gizle || [];
    const c = (k, x) => (h.includes(k) ? "?" : f.n(x));
    const rows = [["", o.sut[0], o.sut[1], FC(f, "Toplam", "Total", "Summe")],
      [o.sat[0], c("a", v.a), c("b", v.b), c("A", v.a + v.b)],
      [o.sat[1], c("c", v.c), c("d", v.d), c("C", v.c + v.d)],
      [FC(f, "Toplam", "Total", "Summe"), c("ac", v.a + v.c), c("bd", v.b + v.d), c("N", v.a + v.b + v.c + v.d)]];
    s.add(f.table(10, 6, [104, 82, 82, 52], 25, rows));
    return s;
  };
  const KIZ = (f) => [FC(f, "Kız", "Girls", "Mädchen"), FC(f, "Erkek", "Boys", "Jungen")];
  const SEKIL = {
    "mat-10-capraz-tablo": [
      (v, f) => tablo3(f, v, { sat: KIZ(f), sut: [FC(f, "Futbol", "Football", "Fußball"), FC(f, "Voleybol", "Volleyball", "Volleyball"), FC(f, "Satranç", "Chess", "Schach")], gizle: ["g0"] }),
      (v, f) => tablo3(f, v, { sat: KIZ(f), sut: [FC(f, "Otobüs", "Bus", "Bus"), FC(f, "Yürüyerek", "On foot", "Zu Fuß"), FC(f, "Bisiklet", "Bicycle", "Fahrrad")] }),
      (v, f) => tablo3(f, v, { sat: KIZ(f), sut: [FC(f, "Roman", "Novel", "Roman"), FC(f, "Şiir", "Poetry", "Gedicht"), FC(f, "Çizgi r.", "Comics", "Comic")], toplamSatir: true }),
      (v, f) => tablo3(f, v, { sat: [FC(f, "9. sınıf", "Year 9", "Klasse 9"), FC(f, "10. sınıf", "Year 10", "Klasse 10")], sut: [FC(f, "Müzik", "Music", "Musik"), FC(f, "Resim", "Art", "Kunst"), FC(f, "Drama", "Drama", "Theater")] }),
      (v, f) => tablo3(f, v, { sat: [FC(f, "Sabah", "Morning", "Morgens"), FC(f, "Akşam", "Evening", "Abends")], sut: [FC(f, "Çay", "Tea", "Tee"), FC(f, "Kahve", "Coffee", "Kaffee"), FC(f, "Su", "Water", "Wasser")], gizle: ["e1"] }),
    ],
    "mat-10-capraz-tablo-iliski": [
      (v, f) => tablo2(f, v, { sat: [FC(f, "Düzenli çalışan", "Regular study", "Regelmäßig"), FC(f, "Düzensiz", "Irregular", "Unregelmäßig")], sut: [FC(f, "Geçti", "Passed", "Bestanden"), FC(f, "Kaldı", "Failed", "Nicht b.")] }),
      (v, f) => tablo2(f, v, { sat: [FC(f, "Kahvaltı yapan", "Has breakfast", "Frühstückt"), FC(f, "Yapmayan", "Skips it", "Ohne")], sut: [FC(f, "Yorgun", "Tired", "Müde"), FC(f, "Dinç", "Fresh", "Frisch")], gizle: ["b"] }),
      (v, f) => tablo2(f, v, { sat: [FC(f, "Erken yatan", "Early to bed", "Früh im Bett"), FC(f, "Geç yatan", "Late to bed", "Spät im Bett")], sut: [FC(f, "Geç kalan", "Late", "Zu spät"), FC(f, "Kalmayan", "On time", "Pünktlich")] }),
      (v, f) => tablo2(f, v, { sat: [FC(f, "Kask takan", "Wears helmet", "Mit Helm"), FC(f, "Takmayan", "No helmet", "Ohne Helm")], sut: [FC(f, "Yaralandı", "Injured", "Verletzt"), FC(f, "Yaralanmadı", "Unhurt", "Unverletzt")] }),
      (v, f) => tablo2(f, v, { sat: [FC(f, "A ilacı", "Drug A", "Mittel A"), FC(f, "B ilacı", "Drug B", "Mittel B")], sut: [FC(f, "İyileşti", "Recovered", "Genesen"), FC(f, "İyileşmedi", "Not recov.", "Nicht gen.")], gizle: ["a", "b", "c", "d"] }),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", topic: "mat-veri", grade: 10, ...t }));

  // ---------- 1) Çapraz tablo okuma (2 × 3) ----------
  const V3 = { g1: { min: 4, max: 20 }, g2: { min: 4, max: 20 }, g3: { min: 4, max: 20 }, e1: { min: 4, max: 20 }, e2: { min: 4, max: 20 }, e3: { min: 4, max: 20 } };
  add({
    id: "mat-10-capraz-tablo", level: 1,
    ...K({ ...V3, G: "g1 + g2 + g3", x: "g1", d1: "G", d2: "g1 + e1", d3: "e1", d4: "g2 + g3" },
      [],
      T("Bir okulda öğrencilerin seçtiği spor kulüpleri, cinsiyete göre tabloda verilmiştir. Kızların toplamı {G} olduğuna göre futbolu seçen kız sayısı kaçtır?",
        "The table shows the sports clubs chosen by the students of a school, by gender. The girls total {G}. How many girls chose football?",
        "Die Tabelle zeigt die von den Schülern einer Schule gewählten Sport-AGs nach Geschlecht. Insgesamt sind es {G} Mädchen. Wie viele Mädchen wählten Fußball?"),
      S(["Kız satırının toplamı {G}; bilinen hücreler {g2} ve {g3}.", "{G} − {g2} − {g3} = {x}."],
        ["The girls' row adds up to {G}; the known cells are {g2} and {g3}.", "{G} − {g2} − {g3} = {x}."],
        ["Die Mädchenzeile ergibt {G}; bekannt sind {g2} und {g3}.", "{G} − {g2} − {g3} = {x}."])),
    // Kurgular: eksik hücre, sütun toplamı, satır payı (yüzde), sütun içi yüzde, eksik hücre ile oran
    scenarios: [
      {},
      K({ ...V3, x: "g2 + e2", d1: "g2", d2: "e2", d3: "g1 + g2 + g3", d4: "e1 + e2 + e3" },
        [],
        T("Bir sınıftaki öğrencilerin okula geliş biçimleri cinsiyete göre tabloda verilmiştir. Okula yürüyerek gelen toplam kaç öğrenci vardır?",
          "The table shows how the students of a class get to school, by gender. How many students in total walk to school?",
          "Die Tabelle zeigt, wie die Schüler einer Klasse zur Schule kommen, nach Geschlecht. Wie viele kommen insgesamt zu Fuß?"),
        S(["Yürüyerek sütunundaki iki hücre toplanır.", "{g2} + {e2} = {x}."],
          ["Add the two cells of the 'on foot' column.", "{g2} + {e2} = {x}."],
          ["Die beiden Zellen der Spalte 'zu Fuß' addieren.", "{g2} + {e2} = {x}."])),
      K({ ...V3, N: "g1 + g2 + g3 + e1 + e2 + e3", x: "100 * (g1 + e1) / N", d1: "100 - x", d2: "x + 10", d3: "x - 5", d4: "g1 + e1" },
        ["(100 * (g1 + e1)) % N == 0", "x != 50", "x > 5"],
        T("Bir kitap kulübündeki öğrencilerin en sevdiği kitap türü tabloda verilmiştir. Bütün öğrencilerin yüzde kaçı romanı seçmiştir?",
          "The table shows the favourite kind of book of the students in a book club. What percentage of all the students chose novels?",
          "Die Tabelle zeigt die liebste Buchart der Schüler eines Lesekreises. Wie viel Prozent aller Schüler wählten Romane?"),
        S(["Roman sütununun toplamı {=g1+e1}, bütün öğrenciler {N}.", "{=g1+e1} / {N} · 100 = %{x}."],
          ["The novel column totals {=g1+e1}; all students number {N}.", "{=g1+e1} / {N} · 100 = {x}%."],
          ["Die Romanspalte ergibt {=g1+e1}, insgesamt {N} Schüler.", "{=g1+e1} / {N} · 100 = {x} %."]),
        { unit: "%" }),
      K({ ...V3, M: "g1 + e1", x: "100 * g1 / M", d1: "100 - x", d2: "x + 10", d3: "g1", d4: "x - 5" },
        ["(100 * g1) % M == 0", "x != 50", "x > 5"],
        T("Bir okulda 9. ve 10. sınıf öğrencilerinin seçtiği sanat etkinlikleri tabloda verilmiştir. Müziği seçen öğrencilerin yüzde kaçı 9. sınıftadır?",
          "The table shows the art activities chosen by Year 9 and Year 10 students of a school. What percentage of the students who chose music are in Year 9?",
          "Die Tabelle zeigt die von Schülern der Klassen 9 und 10 gewählten Kunst-AGs. Wie viel Prozent der Musik-Wähler sind in Klasse 9?"),
        S(["Koşul 'müziği seçen' olduğu için yalnız müzik sütununa bakılır: {g1} + {e1} = {M}.", "{g1} / {M} · 100 = %{x}."],
          ["The condition is 'chose music', so only the music column counts: {g1} + {e1} = {M}.", "{g1} / {M} · 100 = {x}%."],
          ["Die Bedingung ist 'Musik', also zählt nur die Musikspalte: {g1} + {e1} = {M}.", "{g1} / {M} · 100 = {x} %."]),
        { unit: "%" }),
      K({ ...V3, A: "e1 + e2 + e3", x: "100 * e2 / A", d1: "100 - x", d2: "e2", d3: "x + 10", d4: "x - 5" },
        ["(100 * e2) % A == 0", "x != 50", "x > 5"],
        T("Bir kafede sabah ve akşam müşterilerinin seçtiği içecekler tabloda verilmiştir; bir hücre silinmiştir. Akşam müşterilerinin toplamı {A} olduğuna göre akşam müşterilerinin yüzde kaçı kahve içmiştir?",
          "The table shows the drinks chosen by morning and evening customers of a café; one cell has been erased. The evening customers total {A}. What percentage of the evening customers had coffee?",
          "Die Tabelle zeigt die Getränke der Morgen- und Abendgäste eines Cafés; eine Zelle fehlt. Abends waren es {A} Gäste. Wie viel Prozent der Abendgäste tranken Kaffee?"),
        S(["Silinen hücre: {A} − {e1} − {e3} = {e2}.", "{e2} / {A} · 100 = %{x}."],
          ["Erased cell: {A} − {e1} − {e3} = {e2}.", "{e2} / {A} · 100 = {x}%."],
          ["Fehlende Zelle: {A} − {e1} − {e3} = {e2}.", "{e2} / {A} · 100 = {x} %."]),
        { unit: "%" }),
    ],
  });

  // ---------- 2) İki kategorik değişken arasında ilişki (2 × 2) ----------
  const V2 = { a: { min: 5, max: 40 }, b: { min: 5, max: 40 }, c: { min: 5, max: 40 }, d: { min: 5, max: 40 } };
  add({
    id: "mat-10-capraz-tablo-iliski", level: 2,
    ...K({ ...V2, x: "100 * a / (a + b)", d1: "100 - x", d2: "x + 10", d3: "x - 5", d4: "a" },
      ["(100 * a) % (a + b) == 0", "x != 50", "x > 10"],
      T("Bir sınıftaki öğrencilerin çalışma alışkanlıkları ile sınav sonuçları tabloda verilmiştir. Düzenli çalışan öğrencilerin yüzde kaçı sınavı geçmiştir?",
        "The table shows the study habits and exam results of the students in a class. What percentage of the students who study regularly passed?",
        "Die Tabelle zeigt Lerngewohnheiten und Prüfungsergebnisse einer Klasse. Wie viel Prozent der regelmäßig Lernenden haben bestanden?"),
      S(["Koşul 'düzenli çalışan' olduğundan o satır kullanılır: {a} + {b} = {=a+b}.", "{a} / {=a+b} · 100 = %{x}."],
        ["The condition is 'studies regularly', so use that row: {a} + {b} = {=a+b}.", "{a} / {=a+b} · 100 = {x}%."],
        ["Bedingung 'regelmäßig', also diese Zeile: {a} + {b} = {=a+b}.", "{a} / {=a+b} · 100 = {x} %."]), { unit: "%" }),
    // Kurgular: satır içi yüzde, eksik hücre, iki satırın yüzde farkı, beklenen sayı (bağımsızlık), satır toplamlarından hücre
    scenarios: [
      {},
      K({ ...V2, x: "b", d1: "a", d2: "a + b", d3: "b + d", d4: "d" },
        ["a != c"],
        T("Bir okulda kahvaltı alışkanlığı ile öğleden önce yorgunluk hissetme durumu tabloda verilmiştir; bir hücre silinmiştir. Kahvaltı yapan ve dinç hisseden kaç öğrenci vardır?",
          "The table shows breakfast habits and tiredness before noon at a school; one cell has been erased. How many students have breakfast and feel fresh?",
          "Die Tabelle zeigt Frühstücksgewohnheit und Müdigkeit vor Mittag an einer Schule; eine Zelle fehlt. Wie viele frühstücken und fühlen sich frisch?"),
        S(["Kahvaltı yapan satırının toplamı {=a+b}; yorgun olanlar {a}.", "{=a+b} − {a} = {x}."],
          ["The breakfast row totals {=a+b}; of these {a} are tired.", "{=a+b} − {a} = {x}."],
          ["Die Frühstückszeile ergibt {=a+b}; davon sind {a} müde.", "{=a+b} − {a} = {x}."])),
      K({ ...V2, p: "100 * a / (a + b)", q: "100 * c / (c + d)", x: "q - p", d1: "p", d2: "q", d3: "q + p", d4: "x + 10" },
        ["(100 * a) % (a + b) == 0", "(100 * c) % (c + d) == 0", "q - p >= 10"],
        T("Bir okulda öğrencilerin yatma saatleri ile derse geç kalma durumları tabloda verilmiştir. Geç yatanlar arasında geç kalanların yüzdesi, erken yatanlar arasındakinden kaç yüzde puanı fazladır?",
          "The table shows bedtimes and lateness for class at a school. By how many percentage points is the share of latecomers among late sleepers higher than among early sleepers?",
          "Die Tabelle zeigt Schlafenszeit und Zuspätkommen an einer Schule. Um wie viele Prozentpunkte ist der Anteil der Zuspätkommenden bei Spätschläfern höher als bei Frühschläfern?"),
        S(["Erken yatanlarda: {a} / {=a+b} = %{p}.", "Geç yatanlarda: {c} / {=c+d} = %{q}.", "Fark: {q} − {p} = {x} yüzde puanı. Fark büyük olduğu için iki değişken arasında bir ilişki olduğu düşünülebilir (neden-sonuç değil)."],
          ["Early sleepers: {a} / {=a+b} = {p}%.", "Late sleepers: {c} / {=c+d} = {q}%.", "Difference: {q} − {p} = {x} percentage points. Such a gap suggests an association between the variables (not cause and effect)."],
          ["Frühschläfer: {a} / {=a+b} = {p} %.", "Spätschläfer: {c} / {=c+d} = {q} %.", "Differenz: {q} − {p} = {x} Prozentpunkte. Das deutet auf einen Zusammenhang hin (keine Ursache-Wirkung)."])),
      K({ ...V2, N: "a + b + c + d", x: "(a + b) * (a + c) / N", d1: "a", d2: "(a + b) / 2", d3: "(a + c) / 2", d4: "x + 5" },
        ["((a + b) * (a + c)) % N == 0", "(a + b) % 2 == 0", "(a + c) % 2 == 0", "a != x"],
        T("Bisiklet kullananların kask takma durumu ile kazada yaralanma durumu tabloda verilmiştir. Kask takmak yaralanmayla hiç ilişkili olmasaydı, kask takanlar arasında kaç yaralanan beklenirdi?",
          "The table shows helmet use and injury in accidents among cyclists. If wearing a helmet were not related to injury at all, how many injured would be expected among helmet wearers?",
          "Die Tabelle zeigt Helmnutzung und Verletzungen bei Fahrradunfällen. Wenn Helm und Verletzung gar nicht zusammenhingen, wie viele Verletzte wären unter den Helmträgern zu erwarten?"),
        S(["İlişki yoksa yaralanma oranı her satırda aynıdır: {=a+c} / {N}.", "Kask takanlar {=a+b} kişi: {=a+b} · {=a+c} / {N} = {x}.", "Gerçek sayı {a}; beklenenden farkı ilişkinin göstergesidir."],
          ["With no relationship the injury rate is the same in each row: {=a+c} / {N}.", "Helmet wearers number {=a+b}: {=a+b} · {=a+c} / {N} = {x}.", "The real count is {a}; its gap from the expected value indicates an association."],
          ["Ohne Zusammenhang ist die Verletzungsquote in jeder Zeile gleich: {=a+c} / {N}.", "Helmträger: {=a+b}; {=a+b} · {=a+c} / {N} = {x}.", "Tatsächlich {a}; der Abstand zum Erwartungswert zeigt einen Zusammenhang."])),
      K({ ...V2, x: "a", d1: "a + b", d2: "c", d3: "b", d4: "a + c" },
        ["a != b", "a != d"],
        T("Bir klinik çalışmada iki ilacın sonuçları tabloda yalnız toplamlarla verilmiştir. B ilacıyla iyileşen hasta sayısı {c} olduğuna göre A ilacıyla iyileşen hasta sayısı kaçtır?",
          "In a clinical study the results of two drugs are given in the table by totals only. {c} patients recovered with drug B. How many recovered with drug A?",
          "In einer klinischen Studie sind die Ergebnisse zweier Mittel nur als Summen angegeben. Mit Mittel B genasen {c} Patienten. Wie viele genasen mit Mittel A?"),
        S(["İyileşenler sütununun toplamı {=a+c}.", "A ile iyileşen: {=a+c} − {c} = {x}."],
          ["The 'recovered' column totals {=a+c}.", "Recovered with A: {=a+c} − {c} = {x}."],
          ["Die Spalte 'genesen' ergibt {=a+c}.", "Mit A genesen: {=a+c} − {c} = {x}."])),
    ],
  });
})();
