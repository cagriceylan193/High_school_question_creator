// MATEMATİK · 12. sınıf (Maarif MAT.12.5 Hazır Veriler Üzerinde Çalışma): sağlık, trafik ve spor verilerinde risk ve oran.
// Binde risk, iki grubun risk farkı, göreli risk, yol ya da saat başına oran, simge dizisi, göreli risk azalması, bir olayı
// önlemek için gereken kişi sayısı, yaş gruplarıyla beklenen sayı ve taban riskin etkisi; açık uçlu (#305). Veriler
// uydurmadır, gerçek bir araştırmanın sonucu değildir; metinler ve şekiller bu proje için özgündür. Her kurgu ayrı bir veri
// düzenidir. Cevapları tools/solvers-matematik-12-veri-risk.js grupları tek tek kurup sayarak ve oranlayarak bulur.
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
    const W = 320, H = 236, s = f.svg(W, H), x0 = 42, y0 = H - (not ? 46 : 30), y1 = 34, tum = seriler.flatMap((q) => q.d), vmax = (ymax || Math.max(...tum)) * 1.12, n = adlar.length;
    const X = (i) => x0 + ((i + 0.5) / n) * (W - x0 - 20), Y = (t) => y0 - (t / vmax) * (y0 - y1);
    s.add(f.arrow(x0, y0, W - 8, y0, "ln", 7), f.arrow(x0, y0, x0, y1 - 16, "ln", 7), et(f, x0 + 6, y1 - 18, birim || "", { size: 11, cls: "mut", a: "start" }));
    adlar.forEach((e, i) => s.add(f.line(X(i), y0 - 3, X(i), y0 + 3, "thin"), et(f, X(i), y0 + 15, e, { size: 11 })));
    seriler.forEach((q, k) => {
      s.add(f.polyline(q.d.map((t, i) => [X(i), Y(t)]), q.cls || "plot"));
      q.d.forEach((t, i) => { s.add(f.dot(X(i), Y(t), 3.2)); if (deger) s.add(et(f, X(i), Y(t) + (k === 1 ? 17 : -8), f.n(t), { size: 10, halo: true })); });
      if (q.ad) s.add(et(f, X(n - 1) + 6, Y(q.d[n - 1]) + (k === 1 ? 30 : -22), q.ad, { size: 11, cls: "b", a: "end", halo: true }));
    });
    if (not) s.add(et(f, W / 2, H - 6, not, { size: 11, cls: "mut" }));
    return s;
  };
  const yz = (f, x) => dil(f, (x > 0 ? "+" : "−") + "%" + Math.abs(x), (x > 0 ? "+" : "−") + Math.abs(x) + "%", (x > 0 ? "+" : "−") + Math.abs(x) + " %");
  const yz0 = (f, x) => dil(f, "%" + x, x + "%", x + " %");
  // simge dizisi: 10 × 10 kare, ilk k tanesi dolu; birden çok grup yan yana
  const simge = (f, gruplar) => {
    const s = f.svg(330, 196), c = 12.6;
    gruplar.forEach(([ad, k], g) => {
      const x0 = 14 + g * 164;
      for (let i = 0; i < 100; i++) s.add(f.rect(x0 + (i % 10) * c, 28 + Math.floor(i / 10) * c, c - 2.6, c - 2.6, i < k ? "liq2" : "ghost"), f.rect(x0 + (i % 10) * c, 28 + Math.floor(i / 10) * c, c - 2.6, c - 2.6, "thin"));
      s.add(et(f, x0 + 62, 18, ad, { size: 12, cls: "b" }));
    });
    s.add(et(f, 165, 188, dil(f, "her grupta 100 kişi; dolu kare: olay görülen", "100 people per group; filled: event occurred", "je 100 Personen; gefüllt: Ereignis"), { size: 10, cls: "mut" }));
    return s;
  };

  // ---------- 1) kolay ----------
  kalip("mat-12-veri-risk-kolay", "mat-veri", 12, 1, [
    // 1: binde risk
    K({ n: v(2000, 4000, 5000, 8000), r: ar(3, 15), k: "n * r / 1000" }, "r", ["k", "r * 10", "k / 100", "1000 / r"], [],
      ["Tabloda bir kışın sonunda bir ilçedeki ilkokul öğrencilerinden kaçının bir salgın hastalığa yakalandığı verilmiştir. Her 1000 öğrenciden kaçı hastalanmıştır?", "The table gives how many of a district's primary school pupils caught an infectious illness by the end of a winter. How many in every 1000 pupils fell ill?", "Die Tabelle zeigt, wie viele Grundschüler eines Bezirks bis Ende eines Winters an einer ansteckenden Krankheit erkrankten. Wie viele von je 1000 Schülern erkrankten?"],
      [["Oran: {k} / {n}", "Rate: {k} / {n}", "Quote: {k} / {n}"], "1000 · {k} / {n} = {y}"],
      { figure: (u, f) => tablo(f, [["", dil(f, "sayı", "number", "Anzahl")], [dil(f, "öğrenci", "pupils", "Schüler"), u.n], [dil(f, "hastalanan", "fell ill", "erkrankt"), u.k]], { ilk: 110, en: 90 }) }),
    // 2: iki grubun binde risk farkı
    K({ a: ar(20, 60), b: ar(2, 15) }, "a - b", ["a / b", "a + b", "a", "(a - b) * 10"], ["a > b + 5", "a % b != 0"],
      ["Grafikte kask takan ve takmayan bisikletlilerde, kaza geçirenlerin her 1000 kazada kaçının başından yaralandığı gösterilmiştir. Kask takmayanlarda her 1000 kazada kaç fazla baş yaralanması görülmektedir?", "The graph shows, for cyclists with and without helmets, how many in every 1000 accidents had a head injury. How many more head injuries per 1000 accidents are there among cyclists without a helmet?", "Das Diagramm zeigt für Radfahrer mit und ohne Helm, wie viele von je 1000 Unfällen eine Kopfverletzung hatten. Wie viele Kopfverletzungen mehr je 1000 Unfälle gibt es ohne Helm?"],
      [["Kasksız {a}, kasklı {b} (binde).", "No helmet {a}, helmet {b} (per 1000).", "Ohne Helm {a}, mit Helm {b} (je 1000)."], "{a} − {b} = {y}"],
      { figure: (u, f) => sutun(f, [dil(f, "kasklı", "helmet", "mit Helm"), dil(f, "kasksız", "no helmet", "ohne Helm")], [u.b, u.a], { birim: dil(f, "1000 kazada baş yaralanması", "head injuries per 1000", "Kopfverl. je 1000") }) }),
    // 3: göreli risk (kaç kat)
    K({ b: ar(2, 6), m: ar(2, 6), a: "b * m" }, "m", ["a - b", "a + b", "a", "m + 1"], ["a - b != m"],
      ["Tabloda bir fabrikada koruyucu gözlük takan ve takmayan çalışanlarda her 1000 çalışandan kaçında bir yılda göz yaralanması görüldüğü verilmiştir. Gözlük takmayanlarda risk, takanlardakinin kaç katıdır?", "The table gives, for workers in a factory who do and do not wear safety goggles, how many in every 1000 had an eye injury in a year. How many times the risk for those wearing goggles is the risk for those without?", "Die Tabelle zeigt für Beschäftigte einer Fabrik mit und ohne Schutzbrille, wie viele von je 1000 in einem Jahr eine Augenverletzung hatten. Das Wievielfache des Risikos mit Brille ist das Risiko ohne Brille?"],
      [["Göreli risk = {a} / {b}", "Relative risk = {a} / {b}", "Relatives Risiko = {a} / {b}"], "= {y}"],
      { figure: (u, f) => tablo(f, [["", dil(f, "1000 kişide", "per 1000", "je 1000")], [dil(f, "gözlüklü", "goggles", "mit Brille"), u.b], [dil(f, "gözlüksüz", "no goggles", "ohne Brille"), u.a]], { ilk: 110, en: 100 }) }),
    // 4: milyon km başına kaza
    K({ k1: ar(20, 80), o1: ar(2, 9), k2: ar(20, 80), o2: ar(2, 9), A1: "k1 * o1", A2: "k2 * o2" }, "o2", ["A2", "o1", "k2 / A2", "A2 - A1"], ["o1 != o2", "k1 != k2", "A1 != A2"],
      ["Tabloda bir kentteki iki taşıt türünün bir yılda yaptığı toplam yol (milyon km) ve karıştığı kaza sayısı verilmiştir. Motosikletlerde her milyon km'de kaç kaza olmuştur?", "The table gives the total distance (million km) travelled in a year by two kinds of vehicle in a city and the accidents they were involved in. How many accidents per million km were there for motorcycles?", "Die Tabelle zeigt die in einem Jahr gefahrene Strecke (Millionen km) zweier Fahrzeugarten einer Stadt und ihre Unfälle. Wie viele Unfälle je Million km gab es bei Motorrädern?"],
      [["Motosiklet: {A2} kaza ÷ {k2} milyon km", "Motorcycles: {A2} accidents ÷ {k2} million km", "Motorräder: {A2} Unfälle ÷ {k2} Millionen km"], "= {y}"],
      { figure: (u, f) => tablo(f, [["", dil(f, "yol (mn km)", "distance (m km)", "Strecke (Mio. km)"), dil(f, "kaza", "accidents", "Unfälle")], [dil(f, "otobüs", "bus", "Bus"), u.k1, u.A1], [dil(f, "motosiklet", "motorcycle", "Motorrad"), u.k2, u.A2]], { ilk: 96, en: 100, ust: 11 }) }),
    // 5: simge dizisinden beklenen sayı
    K({ k: ar(6, 30), N: v(200, 300, 500) }, "N * k / 100", ["k", "N - N * k / 100", "N / k", "N * k / 10"], ["(N * k) % 100 == 0"],
      ["Şekildeki 100 karelik dizi, bir ilaç denemesine katılan 100 kişiden kaçında baş ağrısı yan etkisi görüldüğünü gösteriyor (dolu kare). Aynı oranla {N} kişiden kaçında bu yan etki beklenir?", "The grid of 100 squares in the figure shows how many of the 100 people in a drug trial had a headache side effect (filled square). At the same rate, how many of {N} people are expected to have it?", "Das Raster aus 100 Quadraten zeigt, wie viele von 100 Teilnehmern einer Arzneimittelstudie Kopfschmerzen als Nebenwirkung hatten (gefüllt). Bei gleicher Quote: Bei wie vielen von {N} Personen ist sie zu erwarten?"],
      [["Dolu kareler: {k} → %{k}", "Filled squares: {k} → {k}%", "Gefüllte Quadrate: {k} → {k} %"], "{N} · {k} / 100 = {y}"],
      { figure: (u, f) => { const s = f.svg(200, 170), c = 13; for (let i = 0; i < 100; i++) s.add(f.rect(36 + (i % 10) * c, 12 + Math.floor(i / 10) * c, c - 3, c - 3, i < u.k ? "liq2" : "ghost"), f.rect(36 + (i % 10) * c, 12 + Math.floor(i / 10) * c, c - 3, c - 3, "thin")); s.add(et(f, 100, 160, dil(f, "100 katılımcı", "100 participants", "100 Teilnehmer"), { size: 11, cls: "mut" })); return s; } }),
  ]);

  // ---------- 2) orta ----------
  kalip("mat-12-veri-risk-orta", "mat-veri", 12, 2, [
    // 1: göreli risk azalması
    K({ r1: v(20, 25, 40, 50), c: v(20, 40, 60, 80) , r2: "r1 * (100 - c) / 100" }, "c", ["r1 - r2", "100 * r2 / r1", "100 - r1", "c / 2"], ["r1 * (100 - c) % 100 == 0"],
      ["Bir araştırmada düzenli egzersiz yapmayanlarda 10 yıl içinde kalp hastalığı görülme riski binde {r1}, yapanlarda binde {r2} bulunmuştur (grafik). Düzenli egzersiz riski yüzde kaç azaltmaktadır?", "A study found the 10-year risk of heart disease to be {r1} per 1000 among people who do not exercise regularly and {r2} per 1000 among those who do (graph). By what percent does regular exercise reduce the risk?", "Eine Studie ermittelte ein 10-Jahres-Risiko für Herzkrankheiten von {r1} je 1000 ohne regelmäßigen Sport und {r2} je 1000 mit Sport (Diagramm). Um wie viel Prozent senkt regelmäßiger Sport das Risiko?"],
      [["Mutlak azalma: {r1} − {r2} = {=r1-r2} (binde)", "Absolute reduction: {r1} − {r2} = {=r1-r2} per 1000", "Absolute Senkung: {r1} − {r2} = {=r1-r2} je 1000"], ["Göreli azalma: {=r1-r2} / {r1} · 100 = %{y}", "Relative reduction: {=r1-r2} / {r1} · 100 = {y}%", "Relative Senkung: {=r1-r2} / {r1} · 100 = {y} %"]],
      { unit: "%", figure: (u, f) => sutun(f, [dil(f, "egzersizsiz", "no exercise", "ohne Sport"), dil(f, "egzersizli", "exercise", "mit Sport")], [u.r1, u.r2], { birim: dil(f, "1000 kişide hasta", "cases per 1000", "Fälle je 1000") }) }),
    // 2: bir olayı önlemek için gereken kişi sayısı
    K({ r1: ar(30, 90), d: v(5, 10, 20, 25), r2: "r1 - d" }, "1000 / d", ["d", "1000 / r2", "1000 / r1", "r1 - r2 + 1000 / d"], ["r2 >= 5"],
      ["Tabloda yaşlılara yapılan bir grip aşısı denemesinin sonuçları verilmiştir. Bir kişinin hastaneye yatmasını önlemek için ortalama kaç kişinin aşılanması gerekir?", "The table gives the results of a trial of a flu vaccine for elderly people. On average, how many people must be vaccinated to prevent one hospital stay?", "Die Tabelle zeigt die Ergebnisse einer Studie zu einer Grippeimpfung bei älteren Menschen. Wie viele Personen muss man im Mittel impfen, um einen Krankenhausaufenthalt zu verhindern?"],
      [["Her 1000 kişide önlenen: {r1} − {r2} = {d}", "Prevented per 1000: {r1} − {r2} = {d}", "Verhindert je 1000: {r1} − {r2} = {d}"], ["1 yatış için: 1000 / {d} = {y} kişi", "For one stay: 1000 / {d} = {y} people", "Für einen Aufenthalt: 1000 / {d} = {y} Personen"]],
      { figure: (u, f) => tablo(f, [["", dil(f, "kişi", "people", "Personen"), dil(f, "hastaneye yatan", "in hospital", "im Krankenhaus")], [dil(f, "aşısız", "unvaccinated", "ungeimpft"), 1000, u.r1], [dil(f, "aşılı", "vaccinated", "geimpft"), 1000, u.r2]], { ilk: 90, en: 112, ust: 11 }) }),
    // 3: yaş grubu oranlarıyla beklenen sayı
    K({ N: v(20000, 40000, 50000), g: v(20, 30, 40), a: ar(2, 8), b: ar(10, 30) }, "N * g / 100 * b / 1000 + N * (100 - g) / 100 * a / 1000", ["N * (a + b) / 2000", "N * b / 1000", "N * a / 1000", "N * g / 100 * b / 1000"], ["(N * g * b) % 100000 == 0", "(N * (100 - g) * a) % 100000 == 0"],
      ["Bir kasabada nüfusun %{g} kadarı 65 yaş ve üstündedir. Tabloda bir yılda düşüp kalça kırığı yaşayanların her 1000 kişideki sayısı yaş grubuna göre verilmiştir. Kasabanın {N} kişilik nüfusunda bir yılda kaç kalça kırığı beklenir?", "In a town {g}% of the population are aged 65 or over. The table gives, by age group, the number per 1000 people who break a hip in a fall in a year. How many hip fractures are expected in a year in the town's population of {N}?", "In einer Kleinstadt sind {g} % der Einwohner 65 oder älter. Die Tabelle zeigt nach Altersgruppe, wie viele von je 1000 Personen sich in einem Jahr bei einem Sturz die Hüfte brechen. Wie viele Hüftbrüche sind bei {N} Einwohnern in einem Jahr zu erwarten?"],
      [["65 ve üstü: {=N*g/100} kişi · {b}/1000 = {=N*g/100*b/1000}", "65 and over: {=N*g/100} people · {b}/1000 = {=N*g/100*b/1000}", "65 und älter: {=N*g/100} Personen · {b}/1000 = {=N*g/100*b/1000}"], ["65 altı: {=N*(100-g)/100} · {a}/1000 = {=N*(100-g)/100*a/1000}; toplam {y}", "Under 65: {=N*(100-g)/100} · {a}/1000 = {=N*(100-g)/100*a/1000}; total {y}", "Unter 65: {=N*(100-g)/100} · {a}/1000 = {=N*(100-g)/100*a/1000}; zusammen {y}"]],
      { figure: (u, f) => tablo(f, [["", dil(f, "1000 kişide", "per 1000", "je 1000")], [dil(f, "65 yaş altı", "under 65", "unter 65"), u.a], [dil(f, "65 ve üstü", "65 and over", "65 und älter"), u.b]], { ilk: 120, en: 100 }) }),
    // 4: iki simge dizisinden göreli risk
    K({ b: ar(3, 12), m: v(2, 3, 4), a: "b * m" }, "m", ["a - b", "a", "a + b", "m + 1"], ["a <= 48", "a - b != m"],
      ["Şekilde sigara içen ve içmeyen 100'er kişilik iki grupta 20 yıl içinde kronik akciğer hastalığı görülenler dolu karelerle gösterilmiştir. İçenlerde risk, içmeyenlerdekinin kaç katıdır?", "The figure shows, with filled squares, who developed chronic lung disease within 20 years in two groups of 100 smokers and 100 non-smokers. How many times the non-smokers' risk is the smokers' risk?", "Die Abbildung zeigt mit gefüllten Quadraten, wer in 20 Jahren eine chronische Lungenkrankheit bekam, in zwei Gruppen aus je 100 Rauchern und Nichtrauchern. Das Wievielfache des Risikos der Nichtraucher ist das der Raucher?"],
      [["İçen: {a} / 100; içmeyen: {b} / 100", "Smokers: {a} / 100; non-smokers: {b} / 100", "Raucher: {a} / 100; Nichtraucher: {b} / 100"], "{a} / {b} = {y}"],
      { figure: (u, f) => simge(f, [[dil(f, "içen", "smokers", "Raucher"), u.a], [dil(f, "içmeyen", "non-smokers", "Nichtraucher"), u.b]]) }),
    // 5: 1000 saatte sakatlanma ve sezon beklentisi
    K({ r1: ar(2, 9), r2: ar(2, 9), h: v(200, 250, 400, 500) }, "r2 * h / 1000", ["r1 * h / 1000", "r2 * h / 100", "r2 + h / 1000", "(r1 + r2) * h / 2000"], ["(r2 * h) % 100 == 0", "r1 != r2", "(r1 * h) % 100 == 0"],
      ["Grafikte iki sporda her 1000 saatlik oyunda görülen ortalama sakatlanma sayısı verilmiştir. Bir basketbolcu bir sezonda {h} saat oynarsa kaç sakatlanması beklenir?", "The graph gives the average number of injuries per 1000 hours of play in two sports. If a basketball player plays {h} hours in a season, how many injuries are expected?", "Das Diagramm zeigt die mittlere Zahl der Verletzungen je 1000 Spielstunden in zwei Sportarten. Wie viele Verletzungen sind zu erwarten, wenn ein Basketballer {h} Stunden in einer Saison spielt?"],
      [["Basketbol: 1000 saatte {r2}", "Basketball: {r2} per 1000 hours", "Basketball: {r2} je 1000 Stunden"], "{r2} · {h} / 1000 = {y}"],
      { decimals: 1, figure: (u, f) => sutun(f, [dil(f, "voleybol", "volleyball", "Volleyball"), dil(f, "basketbol", "basketball", "Basketball")], [u.r1, u.r2], { birim: dil(f, "1000 saatte sakatlanma", "injuries / 1000 h", "Verletz. / 1000 h") }) }),
  ]);

  // ---------- 3) zor ----------
  kalip("mat-12-veri-risk-zor", "mat-veri", 12, 3, [
    // 1: göreli azalmadan önlenen vaka
    K({ r: v(20, 40, 50, 80), c: v(25, 50, 75), N: v(10000, 20000, 50000) }, "N * r / 1000 * c / 100", ["N * r / 1000", "N * c / 100", "N * r / 1000 * (100 - c) / 100", "r * c"], ["(N * r * c) % 100000 == 0"],
      ["Bir çalışmaya göre bir hastalığın her 1000 yetişkinde bir yılda görülen vaka sayısı {r} olarak bulunmuştur (grafik). Yeni bir tarama programı bu riski yüzde {c} azaltıyor. {N} yetişkinin bulunduğu bir ilçede program uygulanırsa bir yılda kaç vaka önlenmiş olur?", "According to a study, the number of cases of a disease per 1000 adults in a year is {r} (graph). A new screening programme cuts this risk by {c} percent. If the programme is used in a district of {N} adults, how many cases are prevented in a year?", "Laut einer Studie erkranken jährlich {r} von je 1000 Erwachsenen (Diagramm). Ein neues Vorsorgeprogramm senkt dieses Risiko um {c} Prozent. Wie viele Fälle werden in einem Jahr verhindert, wenn das Programm in einem Bezirk mit {N} Erwachsenen läuft?"],
      [["Programsız beklenen: {N} · {r}/1000 = {=N*r/1000}", "Expected without the programme: {N} · {r}/1000 = {=N*r/1000}", "Ohne Programm erwartet: {N} · {r}/1000 = {=N*r/1000}"], ["Önlenen: {=N*r/1000} · {c}/100 = {y}", "Prevented: {=N*r/1000} · {c}/100 = {y}", "Verhindert: {=N*r/1000} · {c}/100 = {y}"]],
      { figure: (u, f) => sutun(f, [dil(f, "programsız", "without", "ohne"), dil(f, "programlı", "with", "mit")], [u.r, u.r * (100 - u.c) / 100], { birim: dil(f, "1000 kişide vaka", "cases per 1000", "Fälle je 1000"), ust: [f.n(u.r), "?"] }) }),
    // 2: düşük ve yüksek taban riskte aynı göreli azalma
    K({ rA: ar(2, 6), rB: ar(30, 80), c: v(20, 40, 50), N: v(10000, 20000) }, "N * (rB - rA) / 1000 * c / 100", ["N * rB / 1000 * c / 100", "N * rA / 1000 * c / 100", "(rB - rA) * c / 100", "N * (rB - rA) / 1000"], ["(N * (rB - rA) * c) % 100000 == 0", "(N * rA * c) % 100000 == 0"],
      ["Bir ilacın ciddi yan etkiyi göreli olarak %{c} azalttığı biliniyor. Tabloda bu yan etkinin ilaçsız durumda genç ve yaşlı hastalarda her 1000 kişideki sayısı verilmiştir. {N} genç ve {N} yaşlı hastaya ilaç verilirse yaşlılarda önlenen vaka sayısı gençlerdekinden kaç fazla olur?", "A drug is known to cut a serious side effect by {c}% in relative terms. The table gives the number per 1000 with this side effect without the drug for young and old patients. If {N} young and {N} old patients get the drug, how many more cases are prevented among the old than among the young?", "Ein Medikament senkt eine schwere Nebenwirkung relativ um {c} %. Die Tabelle zeigt, wie viele von je 1000 jungen und älteren Patienten sie ohne Medikament haben. Wie viele Fälle mehr werden bei älteren als bei jungen verhindert, wenn je {N} Patienten das Mittel bekommen?"],
      [["Genç: {N} · {rA}/1000 · {c}/100 = {=N*rA/1000*c/100}", "Young: {N} · {rA}/1000 · {c}/100 = {=N*rA/1000*c/100}", "Jung: {N} · {rA}/1000 · {c}/100 = {=N*rA/1000*c/100}"], ["Yaşlı: {N} · {rB}/1000 · {c}/100 = {=N*rB/1000*c/100}; fark {y}. Aynı göreli azalma, taban risk yüksekken çok daha fazla vaka önler.", "Old: {N} · {rB}/1000 · {c}/100 = {=N*rB/1000*c/100}; difference {y}. The same relative cut prevents far more cases when the base risk is high.", "Älter: {N} · {rB}/1000 · {c}/100 = {=N*rB/1000*c/100}; Differenz {y}. Dieselbe relative Senkung verhindert bei hohem Grundrisiko viel mehr Fälle."]],
      { figure: (u, f) => tablo(f, [["", dil(f, "1000 kişide", "per 1000", "je 1000")], [dil(f, "genç", "young", "jung"), u.rA], [dil(f, "yaşlı", "old", "älter"), u.rB]], { ilk: 90, en: 100 }) }),
    // 3: iki kasabada yaşa göre düzeltilmiş karşılaştırma
    K({ a: ar(2, 6), b: ar(20, 40), gA: v(10, 20), gB: v(30, 40, 50) }, "(gB * b + (100 - gB) * a) / 100 * 10 - (gA * b + (100 - gA) * a) / 100 * 10", ["(gB - gA) * 10", "(b - a) * 10", "(gB * b + (100 - gB) * a) / 10", "b - a"], ["((gB - gA) * (b - a)) % 10 == 0"],
      ["Tabloda bir hastalığın her 1000 kişideki yıllık görülme sayısı yaş grubuna göre verilmiştir; bu sayılar iki kasabada aynıdır. Kasabalarda 60 yaş üstü nüfusun payı ise farklıdır. B kasabasında her 10 000 kişide A kasabasındakinden kaç fazla vaka beklenir?", "The table gives the yearly number of cases of a disease per 1000 people by age group; these numbers are the same in two towns. The towns differ in the share of people over 60. How many more cases per 10 000 people are expected in town B than in town A?", "Die Tabelle zeigt die jährlichen Fälle einer Krankheit je 1000 Personen nach Altersgruppe; sie sind in zwei Orten gleich. Die Orte unterscheiden sich im Anteil der über 60-Jährigen. Wie viele Fälle mehr je 10 000 Personen sind in Ort B zu erwarten als in Ort A?"],
      [["A: 10 000 kişide ({gA}% · {b} + {=100-gA}% · {a}) · 10 = {=(gA*b+(100-gA)*a)/10}", "A: per 10 000, ({gA}% · {b} + {=100-gA}% · {a}) · 10 = {=(gA*b+(100-gA)*a)/10}", "A: je 10 000 ({gA} % · {b} + {=100-gA} % · {a}) · 10 = {=(gA*b+(100-gA)*a)/10}"], ["B: ({gB}% · {b} + {=100-gB}% · {a}) · 10 = {=(gB*b+(100-gB)*a)/10}; fark {y}", "B: ({gB}% · {b} + {=100-gB}% · {a}) · 10 = {=(gB*b+(100-gB)*a)/10}; difference {y}", "B: ({gB} % · {b} + {=100-gB} % · {a}) · 10 = {=(gB*b+(100-gB)*a)/10}; Differenz {y}"]],
      { figure: (u, f) => tablo(f, [["", dil(f, "1000'de vaka", "per 1000", "je 1000"), dil(f, "A payı", "A share", "Anteil A"), dil(f, "B payı", "B share", "Anteil B")], [dil(f, "60 yaş altı", "under 60", "unter 60"), u.a, yz0(f, 100 - u.gA), yz0(f, 100 - u.gB)], [dil(f, "60 üstü", "over 60", "über 60"), u.b, yz0(f, u.gA), yz0(f, u.gB)]], { ilk: 90, en: 100, ust: 11 }) }),
    // 4: tablodan göreli risk ve fazla vaka
    K({ n1: v(400, 500, 800), n2: v(400, 500, 800), p1: ar(2, 8), p2: ar(8, 20), k1: "n1 * p1 / 100", k2: "n2 * p2 / 100", N: v(1000, 2000) }, "N * (p2 - p1) / 100", ["k2 - k1", "N * p2 / 100", "p2 - p1", "N * (p2 - p1) / 1000"], ["(n1 * p1) % 100 == 0", "(n2 * p2) % 100 == 0", "p2 > p1 + 2", "n1 != n2", "(N * (p2 - p1)) % 100 == 0"],
      ["Tabloda gece vardiyasında ve gündüz çalışan iki grup hemşirede bir yılda uyku bozukluğu tanısı alanların sayısı verilmiştir. Gruplar eşit büyüklükte olsaydı, her {N} gece çalışanında gündüz çalışanlara göre kaç fazla tanı beklenirdi?", "The table gives how many nurses in a night-shift group and a day group were diagnosed with a sleep disorder in a year. How many more diagnoses would be expected in every {N} night-shift nurses than in {N} day nurses?", "Die Tabelle zeigt, wie viele Pflegekräfte einer Nachtschicht- und einer Tagschichtgruppe in einem Jahr eine Schlafstörung diagnostiziert bekamen. Wie viele Diagnosen mehr wären bei je {N} Nachtschicht- als bei {N} Tagschichtkräften zu erwarten?"],
      [["Gündüz: {k1} / {n1} = %{p1}; gece: {k2} / {n2} = %{p2}", "Day: {k1} / {n1} = {p1}%; night: {k2} / {n2} = {p2}%", "Tag: {k1} / {n1} = {p1} %; Nacht: {k2} / {n2} = {p2} %"], ["{N} kişide fark: {N} · ({p2} − {p1}) / 100 = {y}; sayıların farkı ({=k2-k1}) gruplar farklı büyüklükte olduğu için kullanılamaz.", "Difference per {N}: {N} · ({p2} − {p1}) / 100 = {y}; the difference of counts ({=k2-k1}) cannot be used as the groups differ in size.", "Differenz je {N}: {N} · ({p2} − {p1}) / 100 = {y}; die Differenz der Anzahlen ({=k2-k1}) taugt nicht, da die Gruppen verschieden groß sind."]],
      { figure: (u, f) => tablo(f, [["", dil(f, "hemşire", "nurses", "Pflegekr."), dil(f, "tanı alan", "diagnosed", "Diagnose")], [dil(f, "gündüz", "day", "Tag"), u.n1, u.k1], [dil(f, "gece", "night", "Nacht"), u.n2, u.k2]], { ilk: 80, en: 110, ust: 11 }) }),
    // 5: yolculuk başına ve km başına risk
    K({ rA: ar(2, 9), rB: ar(2, 9), dA: v(10, 20), dB: v(200, 400, 500), T: v(100, 200) }, "T * dB * rB / 1000 - T * dA * rA / 1000", ["(rB - rA) * T", "T * (rB - rA) / 1000", "T * dB * rB / 1000", "T * (dB - dA) / 1000"], ["rB * dB > rA * dA * 3", "(T * dB * rB) % 1000 == 0", "(T * dA * rA) % 1000 == 0"],
      ["Tabloda iki ulaşım biçiminin her 1000 milyon yolcu-km'deki kaza sayısı ile bir yolculuğun ortalama uzunluğu verilmiştir. Her biçimde {T} milyon yolculuk yapılırsa B biçiminde A biçimindekinden kaç fazla kaza beklenir? (1 milyon yolculuk · d km = d milyon yolcu-km)", "The table gives, for two ways of travelling, the accidents per 1000 million passenger-km and the average length of a trip. If {T} million trips are made in each way, how many more accidents are expected with B than with A? (1 million trips · d km = d million passenger-km)", "Die Tabelle zeigt für zwei Verkehrsarten die Unfälle je 1000 Millionen Personen-km und die mittlere Fahrtlänge. Wie viele Unfälle mehr sind bei B als bei A zu erwarten, wenn je {T} Millionen Fahrten stattfinden? (1 Million Fahrten · d km = d Millionen Personen-km)"],
      [["A: {T} · {dA} = {=T*dA} milyon yolcu-km → {=T*dA} · {rA}/1000 = {=T*dA*rA/1000}", "A: {T} · {dA} = {=T*dA} million passenger-km → {=T*dA} · {rA}/1000 = {=T*dA*rA/1000}", "A: {T} · {dA} = {=T*dA} Mio. Personen-km → {=T*dA} · {rA}/1000 = {=T*dA*rA/1000}"], ["B: {=T*dB} · {rB}/1000 = {=T*dB*rB/1000}; fark {y}", "B: {=T*dB} · {rB}/1000 = {=T*dB*rB/1000}; difference {y}", "B: {=T*dB} · {rB}/1000 = {=T*dB*rB/1000}; Differenz {y}"]],
      { figure: (u, f) => tablo(f, [["", dil(f, "kaza (1000 mn km)", "acc. (1000 m km)", "Unf. (1000 Mio km)"), dil(f, "yolculuk (km)", "trip (km)", "Fahrt (km)")], [dil(f, "A (şehir içi)", "A (urban)", "A (Stadt)"), u.rA, u.dA], [dil(f, "B (şehirlerarası)", "B (intercity)", "B (Fernverk.)"), u.rB, u.dB]], { ilk: 134, en: 150, ust: 11 }) }),
  ]);

  // ---------- 4) açık uçlu ----------
  yazili("yazili-mat-12-veri-risk", "mat-veri", 12, 2, [
    // 1: aşı denemesi
    { vars: { n: v(2000, 4000, 5000), a: ar(20, 60), c: v(25, 50, 75) }, where: ["(a * c) % 100 == 0", "(n * a) % 1000 == 0"],
      text: ["Bir aşı denemesinde aşılanan ve aşılanmayan iki grubun her birinde {n} kişi bir kış boyunca izlenmiştir. Aşılanmayanlarda her 1000 kişide {a} kişi hastalanmış, aşının göreli riski yüzde {c} azalttığı bulunmuştur.", "In a vaccine trial, {n} vaccinated and {n} unvaccinated people were followed through a winter. Among the unvaccinated, {a} in every 1000 fell ill, and the vaccine was found to cut the relative risk by {c} percent.", "In einer Impfstudie wurden je {n} geimpfte und ungeimpfte Personen einen Winter lang beobachtet. Bei den Ungeimpften erkrankten {a} von je 1000; der Impfstoff senkte das relative Risiko um {c} Prozent."],
      figure: (u, f) => sutun(f, [dil(f, "aşısız", "unvaccinated", "ungeimpft"), dil(f, "aşılı", "vaccinated", "geimpft")], [u.a, u.a * (100 - u.c) / 100], { birim: dil(f, "1000 kişide hasta", "ill per 1000", "krank je 1000"), ust: [f.n(u.a), "?"] }),
      parts: [M(["", "", ""], "a * (100 - c) / 100", 0, ["Aşılananlarda her 1000 kişide kaç kişi hastalanmıştır?", "How many in every 1000 vaccinated people fell ill?", "Wie viele von je 1000 Geimpften erkrankten?"], ["{a} · (100 − {c}) / 100 = {=a*(100-c)/100}", "{a} · (100 − {c}) / 100 = {=a*(100-c)/100}", "{a} · (100 − {c}) / 100 = {=a*(100-c)/100}"]),
        M(["", "", ""], "n * a * c / 100000", 0, ["{n} kişilik aşılı grupta kaç hastalık önlenmiştir?", "How many illnesses were prevented in the vaccinated group of {n}?", "Wie viele Erkrankungen wurden in der geimpften Gruppe von {n} verhindert?"], ["Binde önlenen {=a*c/100}; {n} · {=a*c/100} / 1000 = {=n*a*c/100000}", "Prevented per 1000: {=a*c/100}; {n} · {=a*c/100} / 1000 = {=n*a*c/100000}", "Verhindert je 1000: {=a*c/100}; {n} · {=a*c/100} / 1000 = {=n*a*c/100000}"]),
        M(["", "", ""], "100000 / (a * c)", 1, ["Bir hastalığı önlemek için ortalama kaç kişi aşılanmalıdır?", "On average, how many people must be vaccinated to prevent one illness?", "Wie viele Personen muss man im Mittel impfen, um eine Erkrankung zu verhindern?"], ["1000 / {=a*c/100} = {=100000/(a*c)}", "1000 / {=a*c/100} = {=100000/(a*c)}", "1000 / {=a*c/100} = {=100000/(a*c)}"])] },
    // 2: kaza oranları
    { vars: { k1: ar(10, 40), r1: ar(2, 8), k2: ar(10, 40), r2: ar(2, 8), A1: "k1 * r1", A2: "k2 * r2" }, where: ["r1 != r2", "if(A1 > A2, 1, 0) != if(r1 > r2, 1, 0)"],
      text: ["Tabloda iki ilçede bir yılda trafikte yapılan toplam yol (milyon araç-km) ve kaza sayısı verilmiştir.", "The table gives the total distance driven (million vehicle-km) and the number of accidents in a year in two districts.", "Die Tabelle zeigt die in einem Jahr gefahrene Strecke (Millionen Fahrzeug-km) und die Unfallzahl zweier Bezirke."],
      figure: (u, f) => tablo(f, [["", dil(f, "yol (mn km)", "distance (m km)", "Strecke (Mio. km)"), dil(f, "kaza", "accidents", "Unfälle")], ["P", u.k1, u.A1], ["R", u.k2, u.A2]], { ilk: 50, en: 120, ust: 11 }),
      parts: [M(["", "", ""], "r1", 0, ["P ilçesinde milyon km başına kaç kaza vardır?", "How many accidents per million km are there in district P?", "Wie viele Unfälle je Million km gibt es in Bezirk P?"], ["{A1} / {k1} = {r1}", "{A1} / {k1} = {r1}", "{A1} / {k1} = {r1}"]),
        M(["", "", ""], "r2", 0, ["R ilçesinde milyon km başına kaç kaza vardır?", "How many accidents per million km are there in district R?", "Wie viele Unfälle je Million km gibt es in Bezirk R?"], ["{A2} / {k2} = {r2}", "{A2} / {k2} = {r2}", "{A2} / {k2} = {r2}"]),
        M(["", "", ""], "k2 * r1", 0, ["R ilçesinde kaza oranı P'deki kadar olsaydı R'de kaç kaza olurdu?", "If R had the same accident rate as P, how many accidents would R have had?", "Wie viele Unfälle hätte R bei derselben Unfallquote wie P gehabt?"], ["{k2} · {r1} = {=k2*r1}", "{k2} · {r1} = {=k2*r1}", "{k2} · {r1} = {=k2*r1}"])] },
    // 3: simge dizileri
    { vars: { b: ar(4, 12), m: v(2, 3), a: "b * m", N: v(500, 1000, 2000) }, where: ["a <= 40"],
      text: ["Şekilde güneş kremi kullanan ve kullanmayan 100'er kişilik iki grupta bir yaz boyunca ciddi güneş yanığı yaşayanlar dolu karelerle gösterilmiştir.", "The figure shows, with filled squares, who had a serious sunburn during a summer in two groups of 100 people who did and did not use sunscreen.", "Die Abbildung zeigt mit gefüllten Quadraten, wer in einem Sommer einen schweren Sonnenbrand hatte, in zwei Gruppen aus je 100 Personen mit und ohne Sonnencreme."],
      figure: (u, f) => simge(f, [[dil(f, "kremsiz", "no cream", "ohne Creme"), u.a], [dil(f, "kremli", "with cream", "mit Creme"), u.b]]),
      parts: [M(["", "", ""], "m", 1, ["Krem kullanmayanlarda risk, kullananlardakinin kaç katıdır?", "How many times the users' risk is the non-users' risk?", "Das Wievielfache des Risikos mit Creme ist das Risiko ohne Creme?"], ["{a} / {b} = {m}", "{a} / {b} = {m}", "{a} / {b} = {m}"]),
        M(["", "", ""], "a - b", 0, ["Krem her 100 kişide kaç yanığı önlemektedir?", "How many burns per 100 people does the cream prevent?", "Wie viele Sonnenbrände je 100 Personen verhindert die Creme?"], ["{a} − {b} = {=a-b}", "{a} − {b} = {=a-b}", "{a} − {b} = {=a-b}"]),
        M(["", "", ""], "N * (a - b) / 100", 0, ["{N} kişilik bir kampta herkes krem kullanırsa kaç yanık önlenmiş olur?", "If everyone in a camp of {N} uses the cream, how many burns are prevented?", "Wie viele Sonnenbrände werden verhindert, wenn in einem Lager mit {N} Personen alle Creme benutzen?"], ["{N} · {=a-b} / 100 = {=N*(a-b)/100}", "{N} · {=a-b} / 100 = {=N*(a-b)/100}", "{N} · {=a-b} / 100 = {=N*(a-b)/100}"])] },
    // 4: yaş gruplarıyla beklenen sayı
    { vars: { N: v(10000, 20000, 30000), g: v(20, 30, 40), a: ar(1, 5), b: ar(8, 20) }, where: ["(N * g * b) % 100000 == 0", "(N * (100 - g) * a) % 100000 == 0"],
      text: ["Bir ilçenin {N} kişilik nüfusunun %{g} kadarı 50 yaş üstündedir. Tabloda her 1000 kişide bir yılda görülen göz tansiyonu vakası yaş grubuna göre verilmiştir.", "{g}% of a district's population of {N} are over 50. The table gives the yearly cases of raised eye pressure per 1000 people by age group.", "{g} % der {N} Einwohner eines Bezirks sind über 50. Die Tabelle zeigt die jährlichen Fälle von erhöhtem Augendruck je 1000 Personen nach Altersgruppe."],
      figure: (u, f) => tablo(f, [["", dil(f, "1000 kişide", "per 1000", "je 1000")], [dil(f, "50 yaş altı", "under 50", "unter 50"), u.a], [dil(f, "50 üstü", "over 50", "über 50"), u.b]], { ilk: 120, en: 100 }),
      parts: [M(["", "", ""], "N * g / 100 * b / 1000", 0, ["50 yaş üstünde bir yılda kaç vaka beklenir?", "How many cases a year are expected among those over 50?", "Wie viele Fälle jährlich sind bei den über 50-Jährigen zu erwarten?"], ["{=N*g/100} · {b} / 1000 = {=N*g/100*b/1000}", "{=N*g/100} · {b} / 1000 = {=N*g/100*b/1000}", "{=N*g/100} · {b} / 1000 = {=N*g/100*b/1000}"]),
        M(["", "", ""], "N * g / 100 * b / 1000 + N * (100 - g) / 100 * a / 1000", 0, ["İlçede toplam kaç vaka beklenir?", "How many cases in total are expected in the district?", "Wie viele Fälle insgesamt sind im Bezirk zu erwarten?"], ["{=N*g/100*b/1000} + {=N*(100-g)/100} · {a} / 1000 = {=N*g/100*b/1000+N*(100-g)/100*a/1000}", "{=N*g/100*b/1000} + {=N*(100-g)/100} · {a} / 1000 = {=N*g/100*b/1000+N*(100-g)/100*a/1000}", "{=N*g/100*b/1000} + {=N*(100-g)/100} · {a} / 1000 = {=N*g/100*b/1000+N*(100-g)/100*a/1000}"]),
        M(["%", "%", "%"], "100 * g * b / (g * b + (100 - g) * a)", 1, ["Vakaların yüzde kaçı 50 yaş üstündedir?", "What percent of the cases are over 50?", "Wie viel Prozent der Fälle sind über 50?"], ["{=N*g/100*b/1000} / {=N*g/100*b/1000+N*(100-g)/100*a/1000} · 100 = {=100*g*b/(g*b+(100-g)*a)}", "{=N*g/100*b/1000} / {=N*g/100*b/1000+N*(100-g)/100*a/1000} · 100 = {=100*g*b/(g*b+(100-g)*a)}", "{=N*g/100*b/1000} / {=N*g/100*b/1000+N*(100-g)/100*a/1000} · 100 = {=100*g*b/(g*b+(100-g)*a)}"])] },
    // 5: sakatlanma oranı
    { vars: { r: ar(2, 9), h: v(100, 200, 300), n: v(15, 20, 25), c: v(20, 40, 50) }, where: ["(r * h * n) % 1000 == 0", "(r * h * n * c) % 100000 == 0"],
      text: ["Bir futbol takımında her 1000 saatlik antrenman ve maçta ortalama {r} sakatlanma görülmektedir. Takımın {n} oyuncusu bir sezonda kişi başına {h} saat çalışmaktadır.", "A football team has on average {r} injuries per 1000 hours of training and matches. Each of the team's {n} players works {h} hours in a season.", "Eine Fußballmannschaft hat im Mittel {r} Verletzungen je 1000 Stunden Training und Spiel. Jeder der {n} Spieler kommt in einer Saison auf {h} Stunden."],
      figure: (u, f) => { const s = f.svg(320, 120); for (let i = 0; i < u.n; i++) s.add(f.circle(22 + (i % 13) * 22, 28 + Math.floor(i / 13) * 26, 8, "liq"), f.circle(22 + (i % 13) * 22, 28 + Math.floor(i / 13) * 26, 8, "ln")); s.add(et(f, 160, 100, dil(f, u.n + " oyuncu × " + u.h + " saat", u.n + " players × " + u.h + " hours", u.n + " Spieler × " + u.h + " Stunden"), { size: 12, cls: "b" })); return s; },
      parts: [M(["sa", "h", "Std."], "n * h", 0, ["Takımın sezonda toplam kaç saat çalıştığını yazınız.", "Write the team's total hours in the season.", "Gib die Gesamtstunden der Mannschaft in der Saison an."], ["{n} · {h} = {=n*h}", "{n} · {h} = {=n*h}", "{n} · {h} = {=n*h}"]),
        M(["", "", ""], "r * n * h / 1000", 1, ["Sezonda kaç sakatlanma beklenir?", "How many injuries are expected in the season?", "Wie viele Verletzungen sind in der Saison zu erwarten?"], ["{=n*h} · {r} / 1000 = {=r*n*h/1000}", "{=n*h} · {r} / 1000 = {=r*n*h/1000}", "{=n*h} · {r} / 1000 = {=r*n*h/1000}"]),
        M(["", "", ""], "r * n * h / 1000 * c / 100", 1, ["Yeni bir ısınma programı sakatlanmaları yüzde {c} azaltırsa sezonda kaç sakatlanma önlenir?", "If a new warm-up programme cuts injuries by {c} percent, how many injuries are prevented in the season?", "Senkt ein neues Aufwärmprogramm die Verletzungen um {c} Prozent, wie viele werden in der Saison verhindert?"], ["{=r*n*h/1000} · {c} / 100 = {=r*n*h/1000*c/100}", "{=r*n*h/1000} · {c} / 100 = {=r*n*h/1000*c/100}", "{=r*n*h/1000} · {c} / 100 = {=r*n*h/1000*c/100}"])] },
  ]);
})();
