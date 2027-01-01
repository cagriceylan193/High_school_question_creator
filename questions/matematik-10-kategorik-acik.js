// MATEMATİK · 10. sınıf, iki kategorik değişken (açık uçlu, #306): eksik hücreli kütüphane tablosu, iki web sayfası
// tasarımı, kart tipi ve gün için satır-sütun yüzdeleri, ilişki yoksa beklenen sayı ve fidan türüne göre yaşama oranı.
// Tüm metinler bu proje için özgün yazılmıştır; tools/solvers-matematik-10-kategorik-acik.js tabloyu kişi kişi kurup sayarak bağımsız çözer.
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
    // --- 1) kütüphanede eksik hücreli tablo ---
    {
      vars: { i: { min: 2, max: 8 }, j: { min: 2, max: 8 }, ka: { min: 4, max: 16 }, kb: { min: 4, max: 16 }, nG: "20 * i", nY: "20 * j", pA: "5 * ka", pB: "5 * kb", a: "nG * pA / 100", b: "nY * pB / 100", nR: "a + b", N: "nG + nY", c: "nG - a", d: "nY - b" },
      where: ["pA != pB", "c > 0", "d > 0"],
      text: gir("Bir kütüphanede bir hafta boyunca ödünç alınan kitaplar okur grubuna (genç, yetişkin) ve kitap türüne (roman, bilim) göre tabloya işlenmiş, ama bazı hücreler boş kalmıştır.",
        "A library recorded the books borrowed in one week by reader group (young, adult) and type (novel, science), but some cells were left empty.",
        "Eine Bibliothek trug die in einer Woche ausgeliehenen Bücher nach Lesergruppe (jung, erwachsen) und Art (Roman, Sachbuch) ein, einige Felder blieben aber leer."),
      figure: (v, f) => bilgi(f, [["", L(f, "Genç", "Young", "Jung"), L(f, "Yetişkin", "Adult", "Erwachsen"), L(f, "Toplam", "Total", "Summe")], [L(f, "Roman", "Novel", "Roman"), f.n(v.a), "", f.n(v.nR)], [L(f, "Bilim", "Science", "Sachbuch"), "", "", ""], [L(f, "Toplam", "Total", "Summe"), f.n(v.nG), "", f.n(v.N)]], [80, 76, 76, 76]),
      parts: [
        say(2, "c", ["Gençlerin ödünç aldığı bilim kitabı sayısı kaçtır?", "How many science books did young readers borrow?", "Wie viele Sachbücher liehen junge Leser?"],
          ["{nG} − {a} = {c}.", "{nG} − {a} = {c}.", "{nG} − {a} = {c}."]),
        say(2, "d", ["Yetişkinlerin ödünç aldığı bilim kitabı sayısı kaçtır?", "How many science books did adults borrow?", "Wie viele Sachbücher liehen Erwachsene?"],
          ["Yetişkin toplamı {N} − {nG} = {nY}; yetişkin roman {nR} − {a} = {b}; bilim {nY} − {b} = {d}.", "Adult total {N} − {nG} = {nY}; adult novels {nR} − {a} = {b}; science {nY} − {b} = {d}.", "Erwachsene gesamt {N} − {nG} = {nY}; Romane {nR} − {a} = {b}; Sachbücher {nY} − {b} = {d}."],
          { partial: [{ points: 1, text: L3("Yetişkin toplamını ya da yetişkin roman sayısını doğru bulur.", "Finds the adult total or the adult novels correctly.", "Findet die Erwachsenensumme oder die Romane.") }] }),
        say(2, "pA", ["Gençlerin ödünç aldığı kitapların yüzde kaçı romandır?", "What percentage of the books borrowed by young readers are novels?", "Wie viel Prozent der Bücher junger Leser sind Romane?"],
          ["{a} / {nG} · 100 = {pA}.", "{a} / {nG} · 100 = {pA}.", "{a} / {nG} · 100 = {pA}."]),
        say(2, "pB", ["Yetişkinlerin ödünç aldığı kitapların yüzde kaçı romandır?", "What percentage of the books borrowed by adults are novels?", "Wie viel Prozent der Bücher Erwachsener sind Romane?"],
          ["{b} / {nY} · 100 = {pB}.", "{b} / {nY} · 100 = {pB}.", "{b} / {nY} · 100 = {pB}."]),
        yazi(["Okur grubu ile kitap türü arasında bir ilişki olduğunu söyleyebilir misiniz? Hangi yüzdeleri karşılaştırdığınızı ve neden sayıları değil yüzdeleri karşılaştırdığınızı açıklayınız.", "Can you say that reader group and book type are associated? Say which percentages you compare and why you compare percentages, not counts.", "Gibt es einen Zusammenhang zwischen Lesergruppe und Buchart? Nenne die verglichenen Prozente und warum du Prozente statt Anzahlen vergleichst."],
          ["Her gruptaki roman yüzdeleri karşılaştırılır: gençlerde %{pA}, yetişkinlerde %{pB}. {if:abs(pA - pB) >= 15|Fark büyük olduğu için iki değişken arasında ilişki vardır.|Fark küçük olduğu için ilişki zayıftır.} Grupların toplamları farklı ({nG} ve {nY}) olduğundan roman sayılarını doğrudan karşılaştırmak yanıltır; yüzde, her grubu kendi büyüklüğüne göre ölçer.", "Compare the share of novels in each group: {pA}% for young readers and {pB}% for adults. {if:abs(pA - pB) >= 15|The difference is large, so the variables are associated.|The difference is small, so the association is weak.} The groups have different totals ({nG} and {nY}), so comparing raw counts would mislead; percentages measure each group against its own size.", "Man vergleicht den Romananteil je Gruppe: jung {pA} %, erwachsen {pB} %. {if:abs(pA - pB) >= 15|Der Unterschied ist groß, also besteht ein Zusammenhang.|Der Unterschied ist klein, der Zusammenhang schwach.} Die Gruppen sind verschieden groß ({nG} und {nY}); Anzahlen würden täuschen, Prozente messen jede Gruppe an ihrer Größe."],
          [["Grup içi yüzdeleri karşılaştırır ve karar verir.", "Compares within-group percentages and decides.", "Vergleicht Gruppenanteile und entscheidet."], ["Grup büyüklükleri farklı olduğu için yüzde gerektiğini açıklar.", "Explains percentages are needed because the group sizes differ.", "Erklärt die Prozente durch ungleiche Gruppengrößen."]]),
      ],
    },
    // --- 2) iki web sayfası tasarımı ---
    {
      vars: { i: { min: 4, max: 16 }, j: { min: 4, max: 16 }, ka: { min: 2, max: 12 }, kb: { min: 2, max: 12 }, nA: "50 * i", nB: "50 * j", pA: "2 * ka", pB: "2 * kb", a: "i * ka", c: "j * kb" },
      where: ["pA != pB", "(a - c) * (pA - pB) < 0"],
      text: gir("Bir çevrim içi mağaza iki farklı sayfa tasarımını deniyor. A tasarımını {nA} ziyaretçi görmüş, {a} tanesi alışveriş yapmış; B tasarımını {nB} ziyaretçi görmüş, {c} tanesi alışveriş yapmıştır.",
        "An online shop is testing two page designs. Design A was seen by {nA} visitors and {a} of them bought something; design B was seen by {nB} visitors and {c} bought something.",
        "Ein Onlineshop testet zwei Seitendesigns. Design A sahen {nA} Besucher, {a} kauften; Design B sahen {nB} Besucher, {c} kauften."),
      figure: (v, f) => bilgi(f, [["", L(f, "Alışveriş var", "Bought", "Gekauft"), L(f, "Alışveriş yok", "Did not buy", "Nicht gekauft")], ["A", f.n(v.a), f.n(v.nA - v.a)], ["B", f.n(v.c), f.n(v.nB - v.c)]], [80, 115, 115]),
      parts: [
        say(2, "pA", ["A tasarımını görenlerin yüzde kaçı alışveriş yapmıştır?", "What percentage of the visitors who saw design A bought something?", "Wie viel Prozent der Besucher von A kauften?"],
          ["{a} / {nA} · 100 = {pA}.", "{a} / {nA} · 100 = {pA}.", "{a} / {nA} · 100 = {pA}."]),
        say(2, "pB", ["B tasarımını görenlerin yüzde kaçı alışveriş yapmıştır?", "What percentage of the visitors who saw design B bought something?", "Wie viel Prozent der Besucher von B kauften?"],
          ["{c} / {nB} · 100 = {pB}.", "{c} / {nB} · 100 = {pB}.", "{c} / {nB} · 100 = {pB}."]),
        say(2, "a + c", ["Denemede toplam kaç alışveriş yapılmıştır?", "How many purchases were made in the test altogether?", "Wie viele Käufe gab es insgesamt?"],
          ["{a} + {c} = {=a+c}.", "{a} + {c} = {=a+c}.", "{a} + {c} = {=a+c}."]),
        say(2, "10 * max(pA, pB)", ["Mağaza oranı yüksek olan tasarımı seçip sonraki 1000 ziyaretçiye gösterirse yaklaşık kaç alışveriş bekler?", "If the shop shows the design with the higher rate to the next 1000 visitors, about how many purchases can it expect?", "Wenn der Shop das Design mit der höheren Quote den nächsten 1000 Besuchern zeigt, wie viele Käufe sind zu erwarten?"],
          ["Yüksek oran %{=max(pA,pB)}; 1000 · {=max(pA,pB)} / 100 = {=10*max(pA,pB)}.", "The higher rate is {=max(pA,pB)}%; 1000 · {=max(pA,pB)} / 100 = {=10*max(pA,pB)}.", "Die höhere Quote ist {=max(pA,pB)} %; 1000 · {=max(pA,pB)} / 100 = {=10*max(pA,pB)}."]),
        yazi(["Bir çalışan \"{if:a > c|A|B} tasarımında daha çok alışveriş yapıldı, o tasarımı seçelim\" diyor. Bu karara katılıyor musunuz? Açıklayınız.", "An employee says: \"More purchases came from design {if:a > c|A|B}, so let us choose it.\" Do you agree? Explain.", "Jemand sagt: \"Bei Design {if:a > c|A|B} gab es mehr Käufe, nehmen wir es.\" Stimmst du zu? Erkläre."],
          ["Katılmıyorum. İki tasarımı gören ziyaretçi sayıları farklıdır ({nA} ve {nB}); daha çok alışveriş, yalnız daha çok ziyaretçiden gelmiş olabilir. Karşılaştırılması gereken alışveriş oranıdır: A'da %{pA}, B'de %{pB}. Oranı yüksek olan {if:pA > pB|A|B} tasarımı seçilmelidir.", "I disagree. The designs had different numbers of visitors ({nA} and {nB}); more purchases may come only from more visitors. The purchase rates should be compared: {pA}% for A, {pB}% for B. The design with the higher rate, {if:pA > pB|A|B}, should be chosen.", "Nein. Die Designs hatten verschieden viele Besucher ({nA} und {nB}); mehr Käufe können einfach von mehr Besuchern kommen. Man muss die Kaufquoten vergleichen: A {pA} %, B {pB} %. Gewählt werden sollte {if:pA > pB|A|B}, das Design mit der höheren Quote."],
          [["Ziyaretçi sayılarının farklı olduğunu belirtir.", "Notes that visitor numbers differ.", "Nennt die ungleichen Besucherzahlen."], ["Oranları karşılaştırıp doğru tasarımı seçer.", "Compares the rates and picks the right design.", "Vergleicht die Quoten und wählt richtig."]]),
      ],
    },
    // --- 3) kart tipi ve gün: satır ve sütun yüzdeleri ---
    {
      vars: { i: { min: 3, max: 12 }, j: { min: 3, max: 12 }, p: { min: 2, max: 14 }, q: { min: 2, max: 14 }, nO: "20 * i", nT: "20 * j", s2: "nO * 5 * p / 100", t2: "nT * 5 * q / 100", s1: "nO - s2", t1: "nT - t2" },
      where: ["(100 * s2) % (s2 + t2) == 0", "p != q"],
      text: gir("Bir şehirde bir günlük örneklemde otobüs yolculukları kart tipine (öğrenci, tam) ve güne (hafta içi, hafta sonu) göre sayılmıştır.",
        "In one city a sample of bus trips was counted by card type (student, full fare) and day (weekday, weekend).",
        "In einer Stadt wurden Busfahrten nach Kartentyp (Schüler, Voll) und Tag (Wochentag, Wochenende) gezählt."),
      figure: (v, f) => bilgi(f, [["", L(f, "Hafta içi", "Weekday", "Wochentag"), L(f, "Hafta sonu", "Weekend", "Wochenende")], [L(f, "Öğrenci", "Student", "Schüler"), f.n(v.s1), f.n(v.s2)], [L(f, "Tam", "Full", "Voll"), f.n(v.t1), f.n(v.t2)]], [90, 110, 110]),
      parts: [
        say(2, "100 * s2 / (s2 + t2)", ["Hafta sonu yolculuklarının yüzde kaçı öğrenci kartıyla yapılmıştır?", "What percentage of the weekend trips were made with a student card?", "Wie viel Prozent der Wochenendfahrten erfolgten mit Schülerkarte?"],
          ["{s2} / ({s2} + {t2}) · 100 = {=100*s2/(s2+t2)}.", "{s2} / ({s2} + {t2}) · 100 = {=100*s2/(s2+t2)}.", "{s2} / ({s2} + {t2}) · 100 = {=100*s2/(s2+t2)}."],
          { partial: [{ points: 1, text: L3("Payda olarak öğrenci yolculuklarını alır.", "Uses the student trips as the denominator.", "Nimmt die Schülerfahrten als Nenner.") }] }),
        say(2, "5 * p", ["Öğrenci kartıyla yapılan yolculukların yüzde kaçı hafta sonundadır?", "What percentage of the student-card trips were at the weekend?", "Wie viel Prozent der Schülerfahrten waren am Wochenende?"],
          ["{s2} / {nO} · 100 = {=5*p}.", "{s2} / {nO} · 100 = {=5*p}.", "{s2} / {nO} · 100 = {=5*p}."]),
        say(2, "5 * q", ["Tam kartla yapılan yolculukların yüzde kaçı hafta sonundadır?", "What percentage of the full-fare trips were at the weekend?", "Wie viel Prozent der Vollpreisfahrten waren am Wochenende?"],
          ["{t2} / {nT} · 100 = {=5*q}.", "{t2} / {nT} · 100 = {=5*q}.", "{t2} / {nT} · 100 = {=5*q}."]),
        say(2, "nO + nT", ["Örneklemde kaç yolculuk vardır?", "How many trips are in the sample?", "Wie viele Fahrten enthält die Stichprobe?"],
          ["{nO} + {nT} = {=nO+nT}.", "{nO} + {nT} = {=nO+nT}.", "{nO} + {nT} = {=nO+nT}."]),
        yazi(["İlk iki maddedeki yüzdeler neden farklıdır? \"Hafta sonu yolculuklarının içinde öğrenciler\" ile \"öğrenci yolculuklarının içinde hafta sonu\" arasındaki farkı tablodaki paydalarla açıklayınız.", "Why are the percentages in the first two items different? Explain the difference between \"students among weekend trips\" and \"weekend among student trips\" with the denominators in the table.", "Warum unterscheiden sich die Prozente der ersten beiden Aufgaben? Erkläre den Unterschied zwischen \"Schüler unter den Wochenendfahrten\" und \"Wochenende unter den Schülerfahrten\" mit den Nennern."],
          ["İki yüzdenin payı aynıdır ({s2}), paydaları farklıdır. İlkinde payda hafta sonu sütununun toplamı ({=s2+t2}), ikincisinde öğrenci satırının toplamıdır ({nO}). Biri sütun içi yüzde, diğeri satır içi yüzdedir; hangi grubun içinde oran arandığı paydayı belirler.", "Both percentages have the same numerator ({s2}) but different denominators. The first uses the weekend column total ({=s2+t2}), the second the student row total ({nO}). One is a column percentage, the other a row percentage; the group you look within fixes the denominator.", "Beide haben denselben Zähler ({s2}), aber verschiedene Nenner: einmal die Wochenendspalte ({=s2+t2}), einmal die Schülerzeile ({nO}). Das eine ist ein Spalten-, das andere ein Zeilenanteil; die betrachtete Gruppe bestimmt den Nenner."],
          [["Payların aynı, paydaların farklı olduğunu belirtir.", "States the numerators are equal and the denominators differ.", "Nennt gleiche Zähler, verschiedene Nenner."], ["Satır ve sütun yüzdesini doğru ayırt eder.", "Distinguishes row and column percentages correctly.", "Unterscheidet Zeilen- und Spaltenanteil."]]),
      ],
    },
    // --- 4) ilişki yoksa beklenen sayı ---
    {
      vars: { i: { min: 2, max: 8 }, j: { min: 2, max: 8 }, ka: { min: 2, max: 18 }, kb: { min: 2, max: 18 }, nM: "20 * i", nK: "20 * j", a: "nM * 5 * ka / 100", c: "nK * 5 * kb / 100", nS: "a + c", N: "nM + nK", E: "nM * nS / N" },
      where: ["E == round(E)", "a != E", "(100 * nS) % N == 0"],
      text: gir("Bir ilçede merkezdeki ve köylerdeki okullardan öğrencilere bir spor kulübüne üye olup olmadıkları sorulmuştur. Merkezde {nM} öğrencinin {a} tanesi, köylerde {nK} öğrencinin {c} tanesi spor kulübüne üyedir.",
        "In a district, students from schools in the town centre and in the villages were asked whether they belong to a sports club. In the centre {a} of {nM} students are members, in the villages {c} of {nK}.",
        "In einem Bezirk wurden Lernende aus Schulen im Zentrum und in den Dörfern gefragt, ob sie in einem Sportverein sind. Im Zentrum sind es {a} von {nM}, in den Dörfern {c} von {nK}."),
      figure: (v, f) => bilgi(f, [["", L(f, "Üye", "Member", "Mitglied"), L(f, "Üye değil", "Not member", "Kein Mitglied"), L(f, "Toplam", "Total", "Summe")], [L(f, "Merkez", "Centre", "Zentrum"), f.n(v.a), f.n(v.nM - v.a), f.n(v.nM)], [L(f, "Köy", "Village", "Dorf"), f.n(v.c), f.n(v.nK - v.c), f.n(v.nK)]], [66, 78, 104, 62]),
      parts: [
        say(2, "100 * nS / N", ["Tüm öğrencilerin yüzde kaçı spor kulübüne üyedir?", "What percentage of all students belong to a sports club?", "Wie viel Prozent aller Lernenden sind im Sportverein?"],
          ["({a} + {c}) / ({nM} + {nK}) · 100 = {nS} / {N} · 100 = {=100*nS/N}.", "({a} + {c}) / ({nM} + {nK}) · 100 = {nS} / {N} · 100 = {=100*nS/N}.", "({a} + {c}) / ({nM} + {nK}) · 100 = {nS} / {N} · 100 = {=100*nS/N}."]),
        say(2, "E", ["Yerleşim yeri ile kulüp üyeliği arasında hiç ilişki olmasaydı merkezdeki öğrencilerden kaçının üye olması beklenirdi?", "If place of residence and club membership were not associated at all, how many of the centre's students would you expect to be members?", "Gäbe es keinen Zusammenhang, wie viele Lernende im Zentrum wären dann Mitglied?"],
          ["İlişki yoksa her grupta üyelik oranı genel oranla aynı olur: {nM} · {=100*nS/N} / 100 = {E}.", "With no association each group has the overall rate: {nM} · {=100*nS/N} / 100 = {E}.", "Ohne Zusammenhang hat jede Gruppe die Gesamtquote: {nM} · {=100*nS/N} / 100 = {E}."],
          { partial: [{ points: 1, text: L3("Genel oranı bulur ama merkeze uygulamaz.", "Finds the overall rate but does not apply it to the centre.", "Findet die Gesamtquote, wendet sie aber nicht an.") }] }),
        say(2, "abs(a - E)", ["Merkezde gözlenen üye sayısı beklenen sayıdan kaç farklıdır?", "By how many does the observed number of members in the centre differ from the expected number?", "Um wie viel weicht die beobachtete Mitgliederzahl im Zentrum von der erwarteten ab?"],
          ["|{a} − {E}| = {=abs(a-E)}.", "|{a} − {E}| = {=abs(a-E)}.", "|{a} − {E}| = {=abs(a-E)}."]),
        say(2, "nS - E", ["İlişki olmasaydı köylerdeki öğrencilerden kaçının üye olması beklenirdi?", "With no association, how many of the village students would you expect to be members?", "Wie viele Lernende aus den Dörfern wären ohne Zusammenhang Mitglied?"],
          ["Toplam üye {nS}, merkezde beklenen {E}: {nS} − {E} = {=nS-E}.", "Total members {nS}, expected in the centre {E}: {nS} − {E} = {=nS-E}.", "Mitglieder gesamt {nS}, im Zentrum erwartet {E}: {nS} − {E} = {=nS-E}."]),
        yazi(["Gözlenen sayılar ile beklenen sayılar arasındaki farka bakarak yerleşim yeri ile kulüp üyeliği arasında ilişki olup olmadığını yorumlayınız. Hangi grup beklenenden daha çok üyedir?", "Use the gap between observed and expected numbers to judge whether residence and membership are associated. Which group has more members than expected?", "Beurteile anhand der Abweichung zwischen beobachteten und erwarteten Zahlen, ob ein Zusammenhang besteht. Welche Gruppe hat mehr Mitglieder als erwartet?"],
          ["Merkezde {a} üye gözlenmiş, ilişki olmasaydı {E} beklenirdi. {if:a > E|Merkez beklenenden daha çok üyeye, köyler daha az üyeye sahiptir.|Köyler beklenenden daha çok üyeye, merkez daha az üyeye sahiptir.} Fark {=abs(a-E)} öğrencidir; fark büyüdükçe iki değişkenin ilişkili olduğu daha açık söylenebilir. Grup yüzdeleri de bunu gösterir: merkezde %{=5*ka}, köylerde %{=5*kb}.", "The centre has {a} members against {E} expected without association. {if:a > E|The centre has more members than expected and the villages fewer.|The villages have more members than expected and the centre fewer.} The gap is {=abs(a-E)} students; the larger it is, the clearer the association. The group percentages agree: {=5*ka}% in the centre, {=5*kb}% in the villages.", "Im Zentrum gibt es {a} Mitglieder, erwartet wären {E}. {if:a > E|Das Zentrum hat mehr Mitglieder als erwartet, die Dörfer weniger.|Die Dörfer haben mehr Mitglieder als erwartet, das Zentrum weniger.} Die Abweichung beträgt {=abs(a-E)}; je größer, desto deutlicher der Zusammenhang. Die Gruppenanteile bestätigen das: Zentrum {=5*ka} %, Dörfer {=5*kb} %."],
          [["Gözlenen ile beklenen sayıyı karşılaştırır.", "Compares observed and expected counts.", "Vergleicht beobachtete und erwartete Zahlen."], ["Hangi grubun fazla olduğunu ve ilişkiyi doğru yorumlar.", "Correctly says which group is higher and interprets the association.", "Deutet Gruppe und Zusammenhang richtig."]]),
      ],
    },
    // --- 5) fidan türü ve yaşama ---
    {
      vars: { i: { min: 2, max: 8 }, j: { min: 2, max: 8 }, ka: { min: 8, max: 19 }, kb: { min: 8, max: 19 }, nX: "20 * i", nY: "20 * j", x: "nX * 5 * ka / 100", y: "nY * 5 * kb / 100", ol: "nX + nY - x - y" },
      where: ["ka != kb", "(100 * (nX - x)) % ol == 0", "(x - y) * (ka - kb) < 0"],
      text: gir("Bir ağaçlandırma alanına iki türden fidan dikilmiş ve bir yıl sonra yaşayan fidanlar sayılmıştır. Grafikte her türün yaşayan ve kuruyan fidan sayıları verilmiştir.",
        "Saplings of two species were planted in a forestation area and the surviving ones were counted a year later. The chart shows surviving and dead saplings for each species.",
        "Auf einer Aufforstungsfläche wurden Setzlinge zweier Arten gepflanzt und nach einem Jahr gezählt. Das Diagramm zeigt überlebende und abgestorbene Setzlinge je Art."),
      figure: (v, f) => { const s = f.svg(320, 184), mx = Math.max(v.x, v.y, v.nX - v.x, v.nY - v.y), H = 104, y0 = 144, k = H / mx, grp = [[L(f, "Karaçam", "Black pine", "Schwarzkiefer"), v.x, v.nX - v.x, 70], [L(f, "Meşe", "Oak", "Eiche"), v.y, v.nY - v.y, 200]]; s.add(f.line(30, y0, 300, y0, "ln")); grp.forEach(([ad, c1, c2, x]) => { s.add(f.rect(x, y0 - c1 * k, 34, c1 * k, "liq"), f.rect(x, y0 - c1 * k, 34, c1 * k, "ln"), f.rect(x + 38, y0 - c2 * k, 34, c2 * k, "liq2"), f.rect(x + 38, y0 - c2 * k, 34, c2 * k, "ln"), f.text(x + 17, y0 - c1 * k - 8, f.n(c1), { size: 11 }), f.text(x + 55, y0 - c2 * k - 8, f.n(c2), { size: 11 }), f.text(x + 36, y0 + 17, ad, { size: 12, cls: "b" })); }); s.add(f.rect(40, 168, 12, 10, "liq"), f.rect(40, 168, 12, 10, "ln"), f.text(56, 177, L(f, "yaşayan", "surviving", "lebend"), { size: 11, a: "start" }), f.rect(170, 168, 12, 10, "liq2"), f.rect(170, 168, 12, 10, "ln"), f.text(186, 177, L(f, "kuruyan", "dead", "abgestorben"), { size: 11, a: "start" })); return s; },
      parts: [
        say(2, "5 * ka", ["Karaçam fidanlarının yüzde kaçı yaşamıştır?", "What percentage of the black pine saplings survived?", "Wie viel Prozent der Schwarzkiefern überlebten?"],
          ["{x} / {nX} · 100 = {=5*ka}.", "{x} / {nX} · 100 = {=5*ka}.", "{x} / {nX} · 100 = {=5*ka}."]),
        say(2, "5 * kb", ["Meşe fidanlarının yüzde kaçı yaşamıştır?", "What percentage of the oak saplings survived?", "Wie viel Prozent der Eichen überlebten?"],
          ["{y} / {nY} · 100 = {=5*kb}.", "{y} / {nY} · 100 = {=5*kb}.", "{y} / {nY} · 100 = {=5*kb}."]),
        say(2, "100 * (nX - x) / ol", ["Kuruyan fidanların yüzde kaçı karaçamdır?", "What percentage of the dead saplings are black pines?", "Wie viel Prozent der abgestorbenen Setzlinge sind Schwarzkiefern?"],
          ["Kuruyan toplam {=nX-x} + {=nY-y} = {ol}; {=nX-x} / {ol} · 100 = {=100*(nX-x)/ol}.", "Dead in total {=nX-x} + {=nY-y} = {ol}; {=nX-x} / {ol} · 100 = {=100*(nX-x)/ol}.", "Abgestorben {=nX-x} + {=nY-y} = {ol}; {=nX-x} / {ol} · 100 = {=100*(nX-x)/ol}."]),
        say(2, "2 * 5 * max(ka, kb)", ["Gelecek yıl yaşama oranı yüksek olan türden 200 fidan dikilirse kaçının yaşaması beklenir?", "If 200 saplings of the species with the higher survival rate are planted next year, how many are expected to survive?", "Wenn nächstes Jahr 200 Setzlinge der Art mit der höheren Quote gepflanzt werden, wie viele überleben voraussichtlich?"],
          ["Yüksek oran %{=5*max(ka,kb)}; 200 · {=5*max(ka,kb)} / 100 = {=10*max(ka,kb)}.", "The higher rate is {=5*max(ka,kb)}%; 200 · {=5*max(ka,kb)} / 100 = {=10*max(ka,kb)}.", "Die höhere Quote ist {=5*max(ka,kb)} %; 200 · {=5*max(ka,kb)} / 100 = {=10*max(ka,kb)}."]),
        yazi(["Grafikte yaşayan fidan sütunu daha uzun olan tür, daha dayanıklı tür müdür? Grafiğin neden yanıltabileceğini açıklayınız ve hangi grafik türünün daha uygun olacağını yazınız.", "Is the species with the taller surviving bar the hardier one? Explain why the chart may mislead and which kind of chart would be more suitable.", "Ist die Art mit dem höheren Überlebensbalken die robustere? Erkläre, warum das Diagramm täuschen kann, und nenne ein besseres Diagramm."],
          ["Hayır. Sütunlar sayıları gösterir, oysa iki türden farklı sayıda fidan dikilmiştir ({nX} ve {nY}). {if:x > y|Karaçamda daha çok fidan yaşamış olsa da yaşama oranı %{=5*ka}, meşede %{=5*kb} olduğundan daha dayanıklı tür meşedir.|Meşede daha çok fidan yaşamış olsa da yaşama oranı %{=5*kb}, karaçamda %{=5*ka} olduğundan daha dayanıklı tür karaçamdır.} Her türü %100 kabul eden yığılmış sütun grafiği oranları doğrudan gösterir.", "No. The bars show counts, but different numbers of each species were planted ({nX} and {nY}). {if:x > y|More black pines survived, but their rate is {=5*ka}% against {=5*kb}% for oaks, so oak is hardier.|More oaks survived, but their rate is {=5*kb}% against {=5*ka}% for black pines, so black pine is hardier.} A 100% stacked bar chart for each species shows the rates directly.", "Nein. Die Balken zeigen Anzahlen, es wurden aber verschieden viele Setzlinge gepflanzt ({nX} und {nY}). {if:x > y|Es überlebten mehr Schwarzkiefern, ihre Quote ist aber {=5*ka} % gegenüber {=5*kb} % bei Eichen; die Eiche ist robuster.|Es überlebten mehr Eichen, ihre Quote ist aber {=5*kb} % gegenüber {=5*ka} % bei Schwarzkiefern; die Schwarzkiefer ist robuster.} Ein gestapeltes 100-%-Säulendiagramm zeigt die Quoten direkt."],
          [["Sayıların farklı toplamlardan geldiğini belirtir.", "Notes that the counts come from different totals.", "Nennt die verschiedenen Gesamtzahlen."], ["Oranlara göre doğru türü seçer ve uygun grafiği önerir.", "Picks the right species by rate and suggests a suitable chart.", "Wählt nach Quote und schlägt ein passendes Diagramm vor."]]),
      ],
    },
  ];
  add({ id: "yazili-mat-10-kategorik-karar", topic: "mat-veri", level: 2, type: "yazili", skills: ["model", "hesap", "gerekce"], ...AC[0], scenarios: [{}, ...AC.slice(1)] });
})();
