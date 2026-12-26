// MATEMATİK · 10. sınıf: iki kategorik değişken: yargılar, iki adımlı yüzde soruları ve açık uçlu inceleme (#306).
// Her kalıpta 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır.
// Cevaplar kodla hesaplanır; tools/solvers-matematik-10-iliski-kosullu-veri.js kişileri tek tek listeleyip sayarak
// bağımsız olarak hesaplar.
(function () {
  "use strict";
  const { L3 } = QB.ORTAK;
  const T = (tr, en, de) => ({ tr, en, de });
  const distinct = (exprs) => {
    const out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(1000000 * (${exprs[i]})) != round(1000000 * (${exprs[j]}))`);
    return out;
  };
  const ANS = ["x", "d1", "d2", "d3", "d4"];
  const K = (vars, where, text, steps, extra) => ({ vars, where: [...ANS.map((v) => `${v} > 0`), ...distinct(ANS), ...where], answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"], text, steps, ...(extra || {}) });

  // ---------- şekil yardımcıları ----------
  const L = (f, tr, en, de) => f.t({ tr, en, de });
  const yaz = (f, x, y, s, o) => f.text(x, y, s, { size: 12, cls: "b", halo: true, ...(o || {}) });
  const tablo = (f, s, y, widths, rows, rowH) => s.add(f.table(160 - widths.reduce((a, b) => a + b, 0) / 2, y, widths, rowH || 30, rows));
  const lejant = (f, s, y, list) => {
    const w = 320 / list.length;
    list.forEach(([cls, t], i) => { const x = i * w + 14; s.add(f.rect(x, y - 6, 12, 12, cls), f.rect(x, y - 6, 12, 12, "ln"), f.text(x + 18, y, t, { size: 11, a: "start" })); });
  };
  // %100 yığılmış sütun: parts = [[yüzde, renk], …] alttan üste
  const yigin = (f, s, x, w, y0, H, parts) => {
    let y = y0 + H;
    parts.forEach(([p, cls]) => { const h = (H * p) / 100; y -= h; s.add(f.rect(x, y, w, h, cls), f.rect(x, y, w, h, "ln")); if (h >= 14) s.add(yaz(f, x + w / 2, y + h / 2, "%" + f.n(p))); });
  };
  // mozaik: sütun genişliği grubun payı, alt parçanın yüksekliği grubun içindeki yüzde
  const mozaik = (f, s, x0, W, y0, H, cols) => {
    let x = x0;
    cols.forEach((c) => {
      const w = (W * c.w) / 100;
      yigin(f, s, x, w, y0, H, [[c.p, "liq2"], [100 - c.p, "liq"]]);
      s.add(f.text(x + w / 2, y0 + H + 14, c.ad, { size: 11 }), f.text(x + w / 2, y0 - 10, "%" + f.n(c.w), { size: 11, cls: "b" }));
      x += w;
    });
  };
  const dilim = (f, s, cx, cy, r, p) => {
    const t = (2 * Math.PI * p) / 100, x = cx + r * Math.sin(t), y = cy - r * Math.cos(t);
    s.add(f.circle(cx, cy, r, "liq"), f.path(`M${cx},${cy} L${cx},${cy - r} A${r},${r} 0 ${p > 50 ? 1 : 0} 1 ${x.toFixed(1)},${y.toFixed(1)} Z`, "liq2"), f.circle(cx, cy, r, "ln"), f.line(cx, cy, cx, cy - r, "ln"), f.line(cx, cy, x, y, "ln"));
    const orta = (a, b) => { const m = (a + b) / 2; return [cx + 0.6 * r * Math.sin(m), cy - 0.6 * r * Math.cos(m)]; };
    const i = orta(0, t), d = orta(t, 2 * Math.PI);
    s.add(yaz(f, i[0], i[1], "%" + f.n(p)), yaz(f, d[0], d[1], "%" + f.n(100 - p)));
  };

  // ---------- 1) Yargılar ----------
  const FL = { s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] } };
  const taban = { i: { min: 2, max: 8 }, j: { min: 2, max: 8 }, ka: { min: 5, max: 16 }, dd: { values: [-20, -15, -10, 10, 15, 20] }, ...FL, nA: "20 * i", nB: "20 * j", pA: "5 * ka", pB: "pA + dd * s3", a: "nA * pA / 100", b: "nA - a", c: "nB * pB / 100", d: "nB - c" };
  const W0 = ["pB >= 10", "pB <= 90", "nA != nB"];
  const Y3 = (t1, truth1, t2, truth2, t3, truth3) => [{ text: t1, truth: truth1 }, { text: t2, truth: truth2 }, { text: t3, truth: truth3 }];

  const YARGI = [
      {
        vars: { ...taban, Q: "if(s1 == 1, pA, round(100 * a / (a + c)))" }, where: [...W0, "s1 == 1 || Q != pA", "(c > a) == (s2 == 1)"],
        text: T("Bir okulda 9. ve 10. sınıf öğrencilerine basılı kitabı mı e-kitabı mı tercih ettikleri sorulmuş, sonuçlar tabloda verilmiştir. Aşağıdaki yargıları inceleyiniz.",
          "At a school, grade 9 and grade 10 students were asked whether they prefer printed books or e-books; the results are in the table. Examine the statements below.",
          "An einer Schule wurden Schüler der 9. und 10. Klasse gefragt, ob sie gedruckte Bücher oder E-Books bevorzugen; die Ergebnisse stehen in der Tabelle. Prüfe die folgenden Aussagen."),
        statements: Y3(
          T("9. sınıf öğrencilerinin %{Q} kadarı basılı kitabı tercih etmektedir.", "{Q}% of the grade 9 students prefer printed books.", "{Q} % der Neuntklässler bevorzugen gedruckte Bücher."), "s1 == 1",
          T("Basılı kitabı tercih edenlerin yarısından fazlası 10. sınıf öğrencisidir.", "More than half of those who prefer printed books are in grade 10.", "Mehr als die Hälfte der Befragten, die gedruckte Bücher bevorzugen, besucht die 10. Klasse."), "c > a",
          T("Sınıf düzeyi ile kitap türü tercihi arasında ilişki vardır.", "There is an association between grade level and book preference.", "Zwischen Klassenstufe und Buchvorliebe besteht ein Zusammenhang."), "pA != pB"),
        steps: L3(["Satır toplamları 9. sınıf için {nA}, 10. sınıf için {nB}; basılı kitap yüzdeleri sırasıyla %{pA} ve %{pB}.", "I: 9. sınıfta oran {a} / {nA} = %{pA}. II: basılı diyen {=a+c} kişinin {c} kadarı 10. sınıftadır.", "III: İki satır yüzdesi {if:s3 == 1|farklı olduğundan ilişki vardır|eşit olduğundan ilişki yoktur}."],
          ["Row totals are {nA} for grade 9 and {nB} for grade 10; printed-book percentages are {pA}% and {pB}%.", "I: in grade 9 the share is {a} / {nA} = {pA}%. II: of the {=a+c} who chose printed books, {c} are in grade 10.", "III: the two row percentages are {if:s3 == 1|different, so there is an association|equal, so there is no association}."],
          ["Die Zeilensummen sind {nA} (9. Klasse) und {nB} (10. Klasse); die Anteile für gedruckte Bücher sind {pA} % und {pB} %.", "I: in der 9. Klasse ist der Anteil {a} / {nA} = {pA} %. II: von den {=a+c} Befragten mit gedruckten Büchern sind {c} in der 10. Klasse.", "III: Die beiden Zeilenanteile sind {if:s3 == 1|verschieden, also gibt es einen Zusammenhang|gleich, also gibt es keinen Zusammenhang}."]),
        figure: (v, f) => { const s = f.svg(320, 130); tablo(f, s, 20, [96, 96, 96], [["", L(f, "Basılı", "Printed", "Gedruckt"), L(f, "E-kitap", "E-book", "E-Book")], [L(f, "9. sınıf", "Grade 9", "Klasse 9"), v.a, v.b], [L(f, "10. sınıf", "Grade 10", "Klasse 10"), v.c, v.d]], 32); return s; },
      },
      {
        vars: { ...taban, Q: "if(s2 == 1, 100 * (a + c) / (nA + nB), if((pA + pB) / 2 * (nA + nB) == 100 * (a + c), 100 * (a + c) / (nA + nB) + 10, (pA + pB) / 2))" },
        where: [...W0, "(100 * (a + c)) % (nA + nB) == 0", "(c > a) == (s1 == 1)", "c != a"],
        text: T("Bir ilçede gençlerin ve yetişkinlerin işe ya da okula gidiş biçimi araştırılmıştır. Grafikte her grubun içindeki yüzdeler ve gruptaki kişi sayıları verilmiştir. Aşağıdaki yargıları inceleyiniz.",
          "A district studied how young people and adults travel to school or work. The chart shows the percentages within each group and the group sizes. Examine the statements below.",
          "In einem Bezirk wurde untersucht, wie Jugendliche und Erwachsene zur Schule oder Arbeit kommen. Das Diagramm zeigt die Anteile je Gruppe und die Gruppengrößen. Prüfe die folgenden Aussagen."),
        statements: Y3(
          T("Bisiklet kullanan yetişkinlerin sayısı, bisiklet kullanan gençlerin sayısından fazladır.", "More adults than young people travel by bike.", "Es fahren mehr Erwachsene als Jugendliche mit dem Fahrrad."), "c > a",
          T("Ankete katılan herkesin %{Q} kadarı bisiklet kullanmaktadır.", "{Q}% of all respondents travel by bike.", "{Q} % aller Befragten fahren mit dem Fahrrad."), "s2 == 1",
          T("Yaş grubu ile ulaşım biçimi arasında ilişki yoktur.", "There is no association between age group and way of travelling.", "Zwischen Altersgruppe und Verkehrsmittel besteht kein Zusammenhang."), "pA == pB"),
        steps: L3(["Bisiklet kullanan: gençlerde {nA} · %{pA} = {a}, yetişkinlerde {nB} · %{pB} = {c}.", "Tüm katılımcılarda oran ({a} + {c}) / {=nA+nB} = %{=100*(a+c)/(nA+nB)}.", "Grupların bisiklet yüzdeleri %{pA} ve %{pB}: {if:s3 == 1|farklı, ilişki vardır|eşit, ilişki yoktur}."],
          ["Cyclists: {nA} · {pA}% = {a} young people and {nB} · {pB}% = {c} adults.", "Among all respondents the share is ({a} + {c}) / {=nA+nB} = {=100*(a+c)/(nA+nB)}%.", "The group percentages are {pA}% and {pB}%: {if:s3 == 1|different, so there is an association|equal, so there is no association}."],
          ["Radfahrer: {nA} · {pA} % = {a} Jugendliche und {nB} · {pB} % = {c} Erwachsene.", "Unter allen Befragten ist der Anteil ({a} + {c}) / {=nA+nB} = {=100*(a+c)/(nA+nB)} %.", "Die Gruppenanteile sind {pA} % und {pB} %: {if:s3 == 1|verschieden, also ein Zusammenhang|gleich, also kein Zusammenhang}."]),
        figure: (v, f) => {
          const s = f.svg(320, 228);
          lejant(f, s, 14, [["liq2", L(f, "bisiklet", "bike", "Fahrrad")], ["liq", L(f, "diğer", "other", "andere")]]);
          [[70, v.pA, v.nA, L(f, "Genç", "Young", "Jugendliche")], [190, v.pB, v.nB, L(f, "Yetişkin", "Adult", "Erwachsene")]].forEach(([x, p, n, ad]) => { yigin(f, s, x, 60, 34, 150, [[p, "liq2"], [100 - p, "liq"]]); s.add(f.text(x + 30, 198, ad, { size: 12, cls: "b" }), f.text(x + 30, 215, f.n(n) + " " + L(f, "kişi", "people", "Personen"), { size: 11 })); });
          return s;
        },
      },
      {
        vars: { N: { values: [200, 300, 400, 500, 600] }, w: { values: [20, 30, 40, 60, 70, 80] }, ka: { min: 5, max: 16 }, dd: { values: [-30, -20, -10, 10, 20, 30] }, ...FL,
          pA: "5 * ka", pB: "pA + dd * s3", nA: "N * w / 100", nB: "N - nA", a: "nA * pA / 100", c: "nB * pB / 100", Q: "if(s1 == 1, c * 100 / N, pB)" },
        where: ["pB >= 15", "pB <= 85", "(100 * c) % N == 0", "a % 1 == 0", "c % 1 == 0", "s1 == 1 || Q != c * 100 / N", "(a > c) == (s2 == 1)", "a != c"],
        text: T("Merkezde ve köyde yaşayan {N} kişiye evcil hayvan besleyip beslemediği sorulmuştur. Mozaik grafikte sütun genişliği grubun tüm katılımcılar içindeki payını, koyu alt parça ise o grupta evcil hayvan besleyenlerin yüzdesini gösterir. Aşağıdaki yargıları inceleyiniz.",
          "{N} people living in a town centre or in a village were asked whether they keep a pet. In the mosaic chart the column width is the group's share of all respondents and the lower part is the percentage of pet owners in that group. Examine the statements below.",
          "{N} Personen aus dem Stadtzentrum oder einem Dorf wurden gefragt, ob sie ein Haustier halten. Im Mosaikdiagramm gibt die Säulenbreite den Anteil der Gruppe an allen Befragten an, der untere Teil den Anteil der Tierhalter in der Gruppe. Prüfe die folgenden Aussagen."),
        statements: Y3(
          T("Katılımcıların tamamının %{Q} kadarı köyde yaşayıp evcil hayvan beslemektedir.", "{Q}% of all respondents live in the village and keep a pet.", "{Q} % aller Befragten leben im Dorf und halten ein Haustier."), "s1 == 1",
          T("Evcil hayvan besleyenlerden merkezde yaşayanlar, köyde yaşayanlardan daha çoktur.", "Among pet owners, more live in the centre than in the village.", "Unter den Tierhaltern leben mehr im Zentrum als im Dorf."), "a > c",
          T("Yaşanan yer ile evcil hayvan besleme arasında ilişki vardır.", "There is an association between place of living and keeping a pet.", "Zwischen Wohnort und Haustierhaltung besteht ein Zusammenhang."), "pA != pB"),
        steps: L3(["Merkezde {nA}, köyde {nB} kişi vardır.", "Hayvan besleyen: merkezde {a}, köyde {c} kişi; köydekiler tümün %{=100*c/N} kadarıdır.", "Alt parçaların yükseklikleri %{pA} ve %{pB}: {if:s3 == 1|farklı, ilişki vardır|eşit, ilişki yoktur}."],
          ["There are {nA} people in the centre and {nB} in the village.", "Pet owners: {a} in the centre and {c} in the village; the latter are {=100*c/N}% of everyone.", "The lower parts are {pA}% and {pB}% high: {if:s3 == 1|different, so there is an association|equal, so there is no association}."],
          ["Im Zentrum leben {nA}, im Dorf {nB} Befragte.", "Tierhalter: {a} im Zentrum und {c} im Dorf; Letztere sind {=100*c/N} % aller Befragten.", "Die unteren Teile sind {pA} % und {pB} % hoch: {if:s3 == 1|verschieden, also ein Zusammenhang|gleich, also kein Zusammenhang}."]),
        figure: (v, f) => {
          const s = f.svg(320, 214);
          lejant(f, s, 12, [["liq2", L(f, "besliyor", "has a pet", "mit Tier")], ["liq", L(f, "beslemiyor", "no pet", "ohne Tier")]]);
          mozaik(f, s, 20, 280, 44, 144, [{ w: v.w, p: v.pA, ad: L(f, "Merkez", "Centre", "Zentrum") }, { w: 100 - v.w, p: v.pB, ad: L(f, "Köy", "Village", "Dorf") }]);
          return s;
        },
      },
      {
        vars: { ...taban, Q: "if(s1 == 1, pA, 100 - pA)" }, where: [...W0, "pA != 50", "(d < b) == (s2 == 1)", "a % 2 == 0", "b % 2 == 0", "c % 2 == 0", "d % 2 == 0"],
        text: T("İki farklı toprağa ekilen tohumlardan çimlenenlerin ve çimlenmeyenlerin sayıları sütun grafiğinde gösterilmiştir. Aşağıdaki yargıları inceleyiniz.",
          "Seeds were sown in two different soils; the bar chart shows how many germinated and how many did not. Examine the statements below.",
          "Samen wurden in zwei verschiedene Böden gesät; das Säulendiagramm zeigt, wie viele gekeimt und wie viele nicht gekeimt sind. Prüfe die folgenden Aussagen."),
        statements: Y3(
          T("A toprağına ekilen tohumların %{Q} kadarı çimlenmiştir.", "{Q}% of the seeds sown in soil A germinated.", "{Q} % der in Boden A gesäten Samen sind gekeimt."), "s1 == 1",
          T("Çimlenmeyen tohum sayısı B toprağında A toprağındakinden azdır.", "Fewer seeds failed to germinate in soil B than in soil A.", "In Boden B sind weniger Samen nicht gekeimt als in Boden A."), "d < b",
          T("Toprak türü ile çimlenme durumu arasında ilişki vardır.", "There is an association between soil type and germination.", "Zwischen Bodenart und Keimung besteht ein Zusammenhang."), "pA != pB"),
        steps: L3(["A: {a} + {b} = {nA} tohum, çimlenme oranı %{pA}. B: {c} + {d} = {nB} tohum, oran %{pB}.", "Çimlenmeyen tohum: A'da {b}, B'de {d} tane.", "Oranlar {if:s3 == 1|farklı olduğundan ilişki vardır|eşit olduğundan ilişki yoktur}."],
          ["A: {a} + {b} = {nA} seeds, germination rate {pA}%. B: {c} + {d} = {nB} seeds, rate {pB}%.", "Seeds that did not germinate: {b} in A and {d} in B.", "The rates are {if:s3 == 1|different, so there is an association|equal, so there is no association}."],
          ["A: {a} + {b} = {nA} Samen, Keimquote {pA} %. B: {c} + {d} = {nB} Samen, Quote {pB} %.", "Nicht gekeimt: {b} in A und {d} in B.", "Die Quoten sind {if:s3 == 1|verschieden, also ein Zusammenhang|gleich, also kein Zusammenhang}."]),
        figure: (v, f) => {
          const s = f.svg(320, 220), k = 140 / Math.max(v.a, v.b, v.c, v.d), yb = 184;
          lejant(f, s, 14, [["liq2", L(f, "çimlendi", "germinated", "gekeimt")], ["liq3", L(f, "çimlenmedi", "did not", "nicht gekeimt")]]);
          s.add(f.line(30, yb, 300, yb, "ln"));
          [[50, v.a, v.b, "A"], [190, v.c, v.d, "B"]].forEach(([x, y, n, ad]) => { [[y, "liq2", x], [n, "liq3", x + 44]].forEach(([h, cls, xx]) => { s.add(f.rect(xx, yb - h * k, 40, h * k, cls), f.rect(xx, yb - h * k, 40, h * k, "ln"), yaz(f, xx + 20, yb - h * k - 9, f.n(h))); }); s.add(f.text(x + 42, yb + 18, L(f, ad + " toprağı", "soil " + ad, "Boden " + ad), { size: 12, cls: "b" })); });
          return s;
        },
      },
      {
        vars: { ...taban, K0: "if(s1 == 1, d, if(c != d, c, 100 - pB))" }, where: [...W0, "s1 == 1 || K0 != d", "(2 * (a + c) > nA + nB) == (s2 == 1)"],
        text: T("Bir spor merkezine hafta içi ve hafta sonu gelen üyelerin havuzu kullanıp kullanmadığı daire grafiklerinde gösterilmiştir (koyu dilim: havuzu kullananlar). Aşağıdaki yargıları inceleyiniz.",
          "The pie charts show whether members of a sports centre who come on weekdays or at weekends use the pool (dark sector: pool users). Examine the statements below.",
          "Die Kreisdiagramme zeigen, ob Mitglieder eines Sportzentrums, die werktags oder am Wochenende kommen, das Becken nutzen (dunkler Sektor: Beckennutzer). Prüfe die folgenden Aussagen."),
        statements: Y3(
          T("Hafta sonu gelip havuzu kullanmayan {K0} üye vardır.", "{K0} members who come at weekends do not use the pool.", "{K0} Mitglieder, die am Wochenende kommen, nutzen das Becken nicht."), "s1 == 1",
          T("İki grup birlikte ele alındığında üyelerin yarısından fazlası havuzu kullanmaktadır.", "Taking both groups together, more than half of the members use the pool.", "Zusammengenommen nutzt mehr als die Hälfte der Mitglieder das Becken."), "2 * (a + c) > nA + nB",
          T("Gelinen gün ile havuz kullanımı arasında ilişki yoktur.", "There is no association between the day of visit and pool use.", "Zwischen Besuchstag und Beckennutzung besteht kein Zusammenhang."), "pA == pB"),
        steps: L3(["Havuzu kullanan: hafta içi {a}, hafta sonu {c} üye.", "Hafta sonu kullanmayan {nB} − {c} = {d}; tüm üyeler içinde kullananlar {=a+c} / {=nA+nB}.", "Dilim yüzdeleri %{pA} ve %{pB}: {if:s3 == 1|farklı, ilişki vardır|eşit, ilişki yoktur}."],
          ["Pool users: {a} weekday and {c} weekend members.", "Weekend non-users: {nB} − {c} = {d}; overall users are {=a+c} / {=nA+nB}.", "The sector percentages are {pA}% and {pB}%: {if:s3 == 1|different, so there is an association|equal, so there is no association}."],
          ["Beckennutzer: {a} werktags und {c} am Wochenende.", "Wochenende ohne Becken: {nB} − {c} = {d}; insgesamt nutzen {=a+c} / {=nA+nB} das Becken.", "Die Sektoranteile sind {pA} % und {pB} %: {if:s3 == 1|verschieden, also ein Zusammenhang|gleich, also kein Zusammenhang}."]),
        figure: (v, f) => {
          const s = f.svg(320, 176);
          [[84, v.pA, v.nA, L(f, "Hafta içi", "Weekdays", "Werktags")], [236, v.pB, v.nB, L(f, "Hafta sonu", "Weekend", "Wochenende")]].forEach(([x, p, n, ad]) => { dilim(f, s, x, 74, 60, p); s.add(f.text(x, 148, ad, { size: 12, cls: "b" }), f.text(x, 165, f.n(n) + " " + L(f, "üye", "members", "Mitglieder"), { size: 11 })); });
          return s;
        },
      },
    ];
  QB.add({ subject: "matematik", grade: 10, id: "mat-10-iki-degisken-yargi", topic: "mat-veri", level: 2, type: "statements", ...YARGI[0], scenarios: [{}, ...YARGI.slice(1)] });

  // ---------- 2) İki adımlı yüzde ----------
  QB.add({
    subject: "matematik", grade: 10, id: "mat-10-yuzde-sutun-iki-adim", topic: "mat-veri", level: 3,
    ...K({ u: { min: 3, max: 15 }, v: { min: 3, max: 15 }, r: { min: 2, max: 9 }, q: { min: 2, max: 9 }, n1: "10 * u", n2: "10 * v", p1: "10 * r", p2: "10 * q",
      x: "(n1 * p1 + n2 * p2) / (n1 + n2)", d1: "(p1 + p2) / 2", d2: "100 - x", d3: "round((n1 * p2 + n2 * p1) / (n1 + n2))", d4: "round(n1 * p1 / (n1 + n2))" }, ["x % 1 == 0", "u != v", "abs(p1 - p2) >= 20"],
      T("Bir kodlama kursunun iki şubesinde dönem sonu projesini teslim edenlerin ve etmeyenlerin yüzdeleri grafikte, şube mevcutları sütunların altında verilmiştir. İki şube birlikte düşünüldüğünde öğrencilerin yüzde kaçı projeyi teslim etmiştir?",
        "The chart shows the percentages of students in two classes of a coding course who did and did not hand in the final project; the class sizes are below the columns. Taking both classes together, what percentage of students handed in the project?",
        "Das Diagramm zeigt für zwei Gruppen eines Programmierkurses, welcher Anteil das Abschlussprojekt abgegeben hat; unter den Säulen steht die Gruppengröße. Wie viel Prozent aller Teilnehmer beider Gruppen haben das Projekt abgegeben?"),
      L3(["Teslim eden: {n1} · %{p1} = {=n1*p1/100} ve {n2} · %{p2} = {=n2*p2/100} kişi.", "Toplam {=(n1*p1+n2*p2)/100} kişi / {=n1+n2} kişi = %{x}."],
        ["Handed in: {n1} · {p1}% = {=n1*p1/100} and {n2} · {p2}% = {=n2*p2/100} students.", "Altogether {=(n1*p1+n2*p2)/100} of {=n1+n2} students = {x}%."],
        ["Abgegeben: {n1} · {p1} % = {=n1*p1/100} und {n2} · {p2} % = {=n2*p2/100}.", "Insgesamt {=(n1*p1+n2*p2)/100} von {=n1+n2} Teilnehmern = {x} %."]),
      { figure: (v, f) => {
          const s = f.svg(320, 228);
          lejant(f, s, 14, [["liq2", L(f, "teslim etti", "handed in", "abgegeben")], ["liq", L(f, "etmedi", "not handed in", "nicht abgegeben")]]);
          [[70, v.p1, v.n1, L(f, "1. şube", "Class 1", "Gruppe 1")], [190, v.p2, v.n2, L(f, "2. şube", "Class 2", "Gruppe 2")]].forEach(([x, p, n, ad]) => { yigin(f, s, x, 60, 34, 150, [[p, "liq2"], [100 - p, "liq"]]); s.add(f.text(x + 30, 198, ad, { size: 12, cls: "b" }), f.text(x + 30, 215, f.n(n) + " " + L(f, "öğrenci", "students", "Schüler"), { size: 11 })); });
          return s;
        } }),
    scenarios: [
      {},
      K({ N: { values: [200, 300, 400, 500, 600, 800, 1000] }, w: { values: [30, 40, 60, 70] }, r: { min: 2, max: 8 }, q: { min: 3, max: 9 }, p1: "10 * r", p2: "10 * q",
        A: "N * w / 100", B: "N - A", uy: "B * p2 / 100", yok: "A * (100 - p1) / 100", x: "uy - yok", d1: "uy", d2: "uy + yok", d3: "B * p2 / 100 - A * p1 / 100", d4: "abs(N * p2 / 100 - N * (100 - p1) / 100)" }, ["x % 1 == 0", "p1 != p2"],
        T("Mozaik grafikte, {N} öğrencinin sınıf düzeyine göre bir spor kulübüne üye olup olmadığı gösterilmiştir: sütun genişliği grubun payını, koyu alt parça üyelerin yüzdesini verir. Kulübe üye olan 10. sınıf öğrencisi sayısı, üye olmayan 9. sınıf öğrencisi sayısından kaç fazladır?",
          "The mosaic chart shows, by grade level, whether {N} students belong to a sports club: the column width is the group's share and the lower part the percentage of members. How many more grade 10 students are members than grade 9 students are not members?",
          "Das Mosaikdiagramm zeigt nach Klassenstufe, ob {N} Schüler Mitglied eines Sportvereins sind: die Säulenbreite gibt den Anteil der Gruppe an, der untere Teil den Mitgliederanteil. Um wie viele Schüler übersteigt die Zahl der Mitglieder aus Klasse 10 die Zahl der Nichtmitglieder aus Klasse 9?"),
        L3(["9. sınıf {N} · %{w} = {A}, 10. sınıf {B} öğrencidir.", "Üye 10. sınıf: {B} · %{p2} = {uy}; üye olmayan 9. sınıf: {A} · %{=100-p1} = {yok}.", "Fark {uy} − {yok} = {x}."],
          ["There are {N} · {w}% = {A} grade 9 and {B} grade 10 students.", "Grade 10 members: {B} · {p2}% = {uy}; grade 9 non-members: {A} · {=100-p1}% = {yok}.", "Difference {uy} − {yok} = {x}."],
          ["Klasse 9: {N} · {w} % = {A}, Klasse 10: {B} Schüler.", "Mitglieder Klasse 10: {B} · {p2} % = {uy}; Nichtmitglieder Klasse 9: {A} · {=100-p1} % = {yok}.", "Unterschied {uy} − {yok} = {x}."]),
        { figure: (v, f) => {
            const s = f.svg(320, 214);
            lejant(f, s, 12, [["liq2", L(f, "üye", "member", "Mitglied")], ["liq", L(f, "üye değil", "not a member", "kein Mitglied")]]);
            mozaik(f, s, 20, 280, 44, 144, [{ w: v.w, p: v.p1, ad: L(f, "9. sınıf", "Grade 9", "Klasse 9") }, { w: 100 - v.w, p: v.p2, ad: L(f, "10. sınıf", "Grade 10", "Klasse 10") }]);
            return s;
          } }),
      K({ i: { min: 2, max: 20 }, j: { min: 2, max: 20 }, ka: { min: 2, max: 16 }, kb: { min: 2, max: 16 }, nA: "20 * i", nB: "20 * j", pA: "5 * ka", pB: "5 * kb", a: "nA * pA / 100", c: "nB * pB / 100",
        x: "100 * a / (a + c)", d1: "round(100 * pA / (pA + pB))", d2: "round(100 * nA / (nA + nB))", d3: "round(100 * a / (nA + nB))", d4: "100 - x" }, ["x % 1 == 0", "pA != pB", "nA != nB"],
        T("Ağaç şemaları A ve B okullarındaki öğrencilerin okula gelme biçimini göstermektedir (dallardaki yüzdeler ilgili okulun içindeki orandır). İki okulun servisle gelen bütün öğrencileri bir arada düşünülürse bunların yüzde kaçı A okulundandır?",
          "The tree diagrams show how students of schools A and B travel to school (the branch percentages are shares within each school). Considering all students of both schools who come by school bus, what percentage of them attend school A?",
          "Die Baumdiagramme zeigen, wie die Schüler der Schulen A und B zur Schule kommen (die Prozentwerte an den Ästen gelten innerhalb der jeweiligen Schule). Wie viel Prozent aller Schulbus-Fahrer beider Schulen besuchen Schule A?"),
        L3(["Servisle gelen: A'da {nA} · %{pA} = {a}, B'de {nB} · %{pB} = {c} öğrenci.", "A okulunun payı {a} / {=a+c} = %{x}."],
          ["School bus users: {nA} · {pA}% = {a} at A and {nB} · {pB}% = {c} at B.", "Share of school A: {a} / {=a+c} = {x}%."],
          ["Schulbus: an A {nA} · {pA} % = {a}, an B {nB} · {pB} % = {c} Schüler.", "Anteil von Schule A: {a} / {=a+c} = {x} %."]),
        { figure: (v, f) => {
            const s = f.svg(320, 190);
            [[80, "A", v.nA, v.pA], [240, "B", v.nB, v.pB]].forEach(([x, ad, n, p]) => {
              s.add(f.rect(x - 56, 14, 112, 34, "liq3"), f.rect(x - 56, 14, 112, 34, "ln"), f.text(x, 25, L(f, ad + " okulu", "School " + ad, "Schule " + ad), { size: 11, cls: "b" }), f.text(x, 40, f.n(n) + " " + L(f, "öğrenci", "students", "Schüler"), { size: 11 }));
              s.add(f.line(x, 48, x - 40, 118, "ln"), f.line(x, 48, x + 40, 118, "ln"), yaz(f, x - 27, 84, "%" + f.n(p)), yaz(f, x + 27, 84, "%" + f.n(100 - p)));
              s.add(f.rect(x - 74, 118, 68, 30, "liq2"), f.rect(x - 74, 118, 68, 30, "ln"), f.text(x - 40, 133, L(f, "servis", "bus", "Bus"), { size: 11, cls: "b" }), f.rect(x + 6, 118, 68, 30, "liq"), f.rect(x + 6, 118, 68, 30, "ln"), f.text(x + 40, 133, L(f, "diğer", "other", "andere"), { size: 11 }));
            });
            s.add(f.line(160, 14, 160, 160, "dash"));
            return s;
          } }),
      K({ a: { min: 6, max: 40 }, m: { min: 2, max: 6 }, k: { min: 2, max: 6 }, b: "a * m / 2", c: "a * k / 2", d: "b * c / a", x: "a + b + c + d", d1: "d", d2: "a + b + c + (b + c - a)", d3: "round(a + b + c + a * c / b)", d4: "a + b + c" }, ["b % 1 == 0", "c % 1 == 0", "d % 1 == 0", "b != c", "b != a", "c != a", "b + c > a", "x <= 400"],
        T("Bir işletmede çalışanların çalışma düzeni ile bisikletle gelip gelmemesi tabloda verilmiştir; bir hücre boştur. İki değişken arasında hiçbir ilişki olmadığına göre araştırmaya toplam kaç çalışan katılmıştır?",
          "The table shows the work arrangement of the employees of a company and whether they come by bike; one cell is empty. If there is no association at all between the two variables, how many employees took part in total?",
          "Die Tabelle zeigt für die Beschäftigten eines Betriebs die Arbeitsform und ob sie mit dem Rad kommen; ein Feld ist leer. Wie viele Beschäftigte nahmen insgesamt teil, wenn zwischen den beiden Merkmalen kein Zusammenhang besteht?"),
        L3(["İlişki yoksa iki satırda bisikletle gelenlerin oranı eşittir: {a} / {=a+b} = {c} / ({c} + ?).", "Buradan boş hücre {=b*c/a} bulunur.", "Toplam {a} + {b} + {c} + {d} = {x}."],
          ["With no association both rows have the same share of cyclists: {a} / {=a+b} = {c} / ({c} + ?).", "So the empty cell is {=b*c/a}.", "Total {a} + {b} + {c} + {d} = {x}."],
          ["Ohne Zusammenhang ist der Radfahreranteil in beiden Zeilen gleich: {a} / {=a+b} = {c} / ({c} + ?).", "Das leere Feld ist also {=b*c/a}.", "Summe {a} + {b} + {c} + {d} = {x}."]),
        { figure: (v, f) => { const s = f.svg(320, 130); tablo(f, s, 18, [96, 100, 100], [["", L(f, "Bisikletle", "By bike", "Mit Rad"), L(f, "Diğer", "Other", "Anders")], [L(f, "Vardiyalı", "Shift", "Schicht"), v.a, v.b], [L(f, "Gündüz", "Day", "Tag"), v.c, "?"]], 32); return s; } }),
      K({ i: { min: 6, max: 9 }, j: { min: 1, max: 4 }, k: { min: 6, max: 8 }, h: { min: 2, max: 4 }, AE: "20 * i", AH: "200 - AE", BE: "20 * j", BH: "200 - BE",
        ae: "AE * k / 10", ah: "AH * h / 10", be: "BE * (k + 1) / 10", bh: "BH * (h + 1) / 10", pa: "(ae + ah) / 2", pb: "(be + bh) / 2", x: "pa - pb", d1: "10", d2: "2 * x", d3: "x + 10", d4: "pb" }, ["x >= 2", "x != 10", "x != 5"],
        T("İki sürücü kursunun sınav sonuçları, önceden deneyimli ve deneyimsiz adaylar için tabloda verilmiştir (başaran / sınava giren). Her kursun bütün adayları birlikte düşünüldüğünde A kursunun başarı yüzdesi, B kursununkinden kaç puan yüksektir?",
          "The table gives the test results of two driving schools for candidates with and without previous experience (passed / taking the test). Considering all candidates of each school together, by how many percentage points is school A's pass rate higher than school B's?",
          "Die Tabelle zeigt die Prüfungsergebnisse zweier Fahrschulen für Bewerber mit und ohne Vorerfahrung (bestanden / angetreten). Um wie viele Prozentpunkte liegt die Bestehensquote von Fahrschule A über der von B, wenn alle Bewerber jeder Schule zusammen betrachtet werden?"),
        L3(["A: ({ae} + {ah}) / 200 = %{pa}. B: ({be} + {bh}) / 200 = %{pb}.", "Fark {pa} − {pb} = {x} puan.", "Her iki aday türünde B daha başarılı olduğu halde birleşince A öne geçer; çünkü grupların dağılımı farklıdır."],
          ["A: ({ae} + {ah}) / 200 = {pa}%. B: ({be} + {bh}) / 200 = {pb}%.", "Difference {pa} − {pb} = {x} points.", "B is better in both candidate types, yet A leads overall because the groups are distributed differently."],
          ["A: ({ae} + {ah}) / 200 = {pa} %. B: ({be} + {bh}) / 200 = {pb} %.", "Unterschied {pa} − {pb} = {x} Prozentpunkte.", "B ist in beiden Bewerbergruppen besser, insgesamt liegt aber A vorn, weil die Gruppen anders verteilt sind."]),
        { figure: (v, f) => { const s = f.svg(320, 130); tablo(f, s, 18, [66, 116, 116], [["", L(f, "Deneyimli", "Experienced", "Mit Erfahrung"), L(f, "Deneyimsiz", "Beginners", "Ohne Erfahrung")], ["A", v.ae + " / " + v.AE, v.ah + " / " + v.AH], ["B", v.be + " / " + v.BE, v.bh + " / " + v.BH]], 32); return s; } }),
    ],
  });
})();
