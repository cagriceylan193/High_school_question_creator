// MATEMATİK · 9. sınıf (#306): veri (zor), bütçe ve planlama açık uçluları, problem yargıları.
// Her kalıpta 5 kurgu, her kurgunun kendi şekli vardır. Metinler bu proje için özgün yazılmıştır;
// tools/solvers-matematik-9-veri-problem-dort.js veri listelerini kurarak, tarayarak ve benzeterek yeniden hesaplar.
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const distinct = (exprs) => {
    const out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(100 * (${exprs[i]})) != round(100 * (${exprs[j]}))`);
    return out;
  };
  const ANS = ["x", "d1", "d2", "d3", "d4"];
  const K = (vars, where, unit, text, steps) => ({ vars, where: [...ANS.map((v) => `${v} > 0`), ...distinct(ANS), ...where], answer: "x", unit, distractors: ["d1", "d2", "d3", "d4"], text, steps });
  const L = (f, tr, en, de) => f.t({ tr, en, de });
  const yaz = (f, x, y, s, o) => f.text(x, y, s, { size: 12, halo: true, ...(o || {}) });
  const br = (f, x, u) => f.n(x) + " " + u;
  const add = (t, figs) => { t.figure = figs[0]; (t.scenarios || []).forEach((sc, i) => { if (i) sc.figure = figs[i]; }); return QB.add({ subject: "matematik", grade: 9, ...t }); };
  // sayı doğrusu: [lo, hi] aralığı 20..300 px; noktalar [değer, yazı, üstte mi]
  const dogru = (f, s, y, lo, hi, noktalar) => {
    const X = (t) => 24 + ((t - lo) / (hi - lo)) * 272;
    s.add(f.arrow(10, y, 312, y, "ln", 7));
    (noktalar || []).forEach(([t, et, alt]) => s.add(f.circle(X(t), y, 4, "dot"), yaz(f, X(t), alt ? y + 18 : y - 16, et)));
    return X;
  };
  // grafik ekseni: veri -> piksel
  const eksen = (o) => ({ X: (t) => o.x + (t / o.xmax) * o.w, Y: (v) => o.y + o.h - ((v - (o.ymin || 0)) / (o.ymax - (o.ymin || 0))) * o.h });
  const num = (points, unit, answer, text, solution) => ({ kind: "number", points, unit, answer, text: T(...text), solution: T(...solution), model: undefined, rubric: undefined });
  const metin = (text, model, rubric) => ({ kind: "text", points: undefined, unit: undefined, answer: undefined, text: T(...text), solution: undefined, model: T(...model), rubric: rubric.map((r) => ({ points: 1, text: T(...r) })) });
  const SON = ["Aşağıdaki soruları cevaplayınız.", "Answer the questions below.", "Beantworte die folgenden Fragen."];
  const gir = (tr, en, de) => T(tr + " " + SON[0], en + " " + SON[1], de + " " + SON[2]);
  const FL = { s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] } };
  const Y3 = (a, ta, b, tb, c, tc) => [{ text: a, truth: ta }, { text: b, truth: tb }, { text: c, truth: tc }];
  const UC = ["Aşağıdaki yargıları inceleyiniz.", "Examine the statements below.", "Prüfe die folgenden Aussagen."];
  const yg = (tr, en, de) => T(tr + " " + UC[0], en + " " + UC[1], de + " " + UC[2]);
  const tablo = (f, rows, w, W) => { const s = f.svg(320, 16 + rows.length * 28); s.add(f.table((320 - w.reduce((a, b) => a + b, 0)) / 2, 8, w, 28, rows)); return s; };

  // ---------- 1) Zor: veri, iki adım ----------
  add({
    id: "mat-9-veri-zor-uc", topic: "mat-veri", level: 3,
    // k1: iki kişi katılınca ortalama
    ...K({ n: { min: 5, max: 9 }, m: { min: 12, max: 24 }, k: { min: 1, max: 4 }, d: { values: [2, 4, 6, 8, 10] }, S: "(n + 2) * (m + k) - n * m", x: "(S + d) / 2", d1: "(S - d) / 2", d2: "S", d3: "m + k + d / 2", d4: "m + k + d" }, ["S % 2 == 0", "x < 70"], "",
      T("Bir satranç kulübündeki {n} üyenin yaş ortalaması {m} olarak hesaplanmıştır. Kulübe yaşları arasında {d} fark olan iki yeni üye katılınca yaş ortalaması {=m+k} oluyor. Yeni üyelerden büyük olanı kaç yaşındadır?",
        "The {n} members of a chess club have a mean age of {m}. Two new members whose ages differ by {d} join, and the mean age becomes {=m+k}. How old is the older newcomer?",
        "Die {n} Mitglieder eines Schachklubs sind im Mittel {m} Jahre alt. Zwei neue Mitglieder, deren Alter sich um {d} unterscheidet, treten bei, und der Mittelwert wird {=m+k}. Wie alt ist das ältere neue Mitglied?"),
      T(["Yaşlar toplamı önce {n} · {m} = {=n*m}, sonra {=n+2} · {=m+k} = {=(n+2)*(m+k)}.", "İki yeni üyenin yaşları toplamı {S}.", "Büyük olan ({S} + {d}) : 2 = {x}."],
        ["The age total is first {n} · {m} = {=n*m}, then {=n+2} · {=m+k} = {=(n+2)*(m+k)}.", "The two newcomers add up to {S}.", "The older one is ({S} + {d}) : 2 = {x}."],
        ["Alterssumme erst {n} · {m} = {=n*m}, dann {=n+2} · {=m+k} = {=(n+2)*(m+k)}.", "Die beiden Neuen ergeben zusammen {S}.", "Das ältere ist ({S} + {d}) : 2 = {x}."])),
    scenarios: [
      {},
      // k2: ortancadan bilinmeyen, sonra ortalama
      K({ a: { min: 2, max: 9 }, g2: { min: 1, max: 5 }, g3: { min: 1, max: 6 }, g4: { min: 1, max: 6 }, g5: { min: 1, max: 6 }, y: { min: 0, max: 12 }, b: "a + g2", c: "b + g3", e: "c + g4", h: "e + g5", u: "b + y", M: "(u + c) / 2", tp: "a + b + c + e + h + u", x: "tp / 6", d1: "M", d2: "u", d3: "c", d4: "h - a" }, ["u <= e", "u != c", "(u + c) % 2 == 0", "tp % 6 == 0"], "",
        T("Bir kütüphanede altı gün boyunca ödünç verilen kitap sayıları sütun grafiğindedir; 6. günün sütunu çizilmemiştir. 6. günde {b} sayısından az, {e} sayısından çok olmayacak biçimde kitap verilmiştir. Altı verinin ortancası {M} olduğuna göre aritmetik ortalaması kaçtır?",
          "The bar chart shows the numbers of books lent by a library over six days; the bar for day 6 is missing. On day 6 the number was at least {b} and at most {e}. The median of the six values is {M}. What is their mean?",
          "Das Säulendiagramm zeigt die an sechs Tagen ausgeliehenen Bücher; die Säule für Tag 6 fehlt. Am 6. Tag waren es mindestens {b} und höchstens {e}. Der Median der sechs Werte ist {M}. Wie groß ist ihr Mittelwert?"),
        T(["6. günün değeri t, {b} ile {e} arasında olduğundan ortadaki iki veri t ve {c} olur.", "(t + {c}) : 2 = {M} ise t = {u}.", "Ortalama {tp} : 6 = {x}."],
          ["Day 6 value t lies between {b} and {e}, so the two middle values are t and {c}.", "(t + {c}) : 2 = {M} gives t = {u}.", "Mean {tp} : 6 = {x}."],
          ["Der Wert t von Tag 6 liegt zwischen {b} und {e}, also sind t und {c} die mittleren Werte.", "(t + {c}) : 2 = {M} ergibt t = {u}.", "Mittelwert {tp} : 6 = {x}."])),
      // k3: kutu grafikleri ve doğrusal dönüşüm
      K({ z: { min: 4, max: 9 }, g1: { min: 2, max: 4 }, g2: { min: 1, max: 4 }, g3: { min: 2, max: 5 }, g4: { min: 2, max: 4 }, k: { min: 2, max: 3 }, c: { min: 1, max: 12 }, q1: "z + g1", md: "q1 + g2", q3: "md + g3", mx: "q3 + g4", x: "c", d1: "k * md + c - md", d2: "k", d3: "k * q1 + c - q1", d4: "k * (md - q1) + c" }, [], "",
        T("A grubunun puanlarına ait kutu grafiği şekilde üstte, B grubununki alttadır. B grubundaki puanlar, A grubundaki her x puanına y = kx + c (k ve c pozitif) kuralı uygulanarak elde edilmiştir. c kaçtır?",
          "In the figure the box plot of group A is on top and that of group B below. The scores of B were obtained from every score x of A by y = kx + c (k and c positive). What is c?",
          "In der Abbildung steht oben der Boxplot der Gruppe A, unten der von B. Die Werte von B entstanden aus jedem Wert x von A durch y = kx + c (k, c positiv). Wie groß ist c?"),
        T(["Çeyrekler açıklığı k ile çarpılır: k = ({=k*q3+c} − {=k*q1+c}) : ({q3} − {q1}) = {k}.", "Ortanca: {=k*md+c} = {k} · {md} + c.", "c = {x}."],
          ["The interquartile range is multiplied by k: k = ({=k*q3+c} − {=k*q1+c}) : ({q3} − {q1}) = {k}.", "Median: {=k*md+c} = {k} · {md} + c.", "c = {x}."],
          ["Der Quartilsabstand wird mit k multipliziert: k = ({=k*q3+c} − {=k*q1+c}) : ({q3} − {q1}) = {k}.", "Median: {=k*md+c} = {k} · {md} + c.", "c = {x}."])),
      // k4: birleştirilmiş grup
      K({ u: { min: 1, max: 4 }, p: { min: 1, max: 9 }, q: { min: 2, max: 10 }, M: { min: 60, max: 75 }, g: "M + p", b: "M - q", N: "u * (p + q)", x: "u * (q - p)", d1: "u * q", d2: "u * p", d3: "N / 2", d4: "p + q" }, ["q > p", "N >= 16", "N <= 45"], "",
        T("{N} kişilik bir sınıfta yazılı ortalaması {M} puandır. Kız öğrencilerin ortalaması {g}, erkek öğrencilerin ortalaması {b} puandır. Kız öğrenci sayısı erkek öğrenci sayısından kaç fazladır?",
          "In a class of {N} students the mean test score is {M}. The girls average {g} and the boys {b}. How many more girls than boys are there?",
          "In einer Klasse mit {N} Lernenden ist der Mittelwert der Arbeit {M}. Die Mädchen erreichen {g}, die Jungen {b}. Wie viele Mädchen mehr als Jungen gibt es?"),
        T(["Kız sayısı k ise k · {g} + ({N} − k) · {b} = {N} · {M}.", "Buradan k = {=u*q}, erkek sayısı {=u*p}.", "Fark {=u*q} − {=u*p} = {x}."],
          ["With k girls: k · {g} + ({N} − k) · {b} = {N} · {M}.", "So k = {=u*q} and there are {=u*p} boys.", "Difference {=u*q} − {=u*p} = {x}."],
          ["Mit k Mädchen: k · {g} + ({N} − k) · {b} = {N} · {M}.", "Also k = {=u*q}, Jungen {=u*p}.", "Unterschied {=u*q} − {=u*p} = {x}."])),
      // k5: sıklık tablosunda bilinmeyen, sonra yüzde
      K({ N: { values: [20, 25, 50] }, c1: { min: 1, max: 9 }, c2: { min: 2, max: 12 }, c3: { min: 2, max: 12 }, c4: { min: 2, max: 12 }, h: "N - c1 - c2 - c3 - c4", tp: "c1 + 2 * c2 + 3 * c3 + 4 * c4 + 5 * h", M: "tp / N", x: "100 * (c4 + h) / N", d1: "h", d2: "100 * h / N", d3: "100 * (c3 + c4 + h) / N", d4: "100 - 100 * (c4 + h) / N" }, ["h >= 1", "h <= 14", "x != 50"], "%",
        T("Bir sınıfta bir kitaba verilen 1–5 arası puanların sıklık tablosu verilmiştir; 5 puanın sıklığı silinmiştir. Puanların aritmetik ortalaması {M} olduğuna göre öğrencilerin yüzde kaçı 3'ten yüksek puan vermiştir?",
          "The table shows how often each score from 1 to 5 was given to a book; the frequency of score 5 has been erased. The mean score is {M}. What percentage of the students gave a score higher than 3?",
          "Die Tabelle zeigt die Häufigkeiten der Noten 1 bis 5 für ein Buch; die Häufigkeit der 5 ist gelöscht. Der Mittelwert ist {M}. Wie viel Prozent haben mehr als 3 Punkte vergeben?"),
        T(["5 puanın sıklığı f olsun: ({=c1+2*c2+3*c3+4*c4} + 5f) : ({=c1+c2+c3+c4} + f) = {M}.", "f = {h} bulunur; toplam {N} kişidir.", "3'ten yükseği {=c4+h} kişi: %{x}."],
          ["Let f be the frequency of 5: ({=c1+2*c2+3*c3+4*c4} + 5f) : ({=c1+c2+c3+c4} + f) = {M}.", "f = {h}, so {N} students in total.", "Higher than 3: {=c4+h} students, {x} %."],
          ["f sei die Häufigkeit der 5: ({=c1+2*c2+3*c3+4*c4} + 5f) : ({=c1+c2+c3+c4} + f) = {M}.", "f = {h}, insgesamt {N}.", "Mehr als 3: {=c4+h} Personen, {x} %."])),
    ],
  }, [
    (v, f) => { const s = f.svg(320, 96), n = v.n + 2, w = 300 / n, X = (i) => 10 + w * (i + 0.5);
      for (let i = 0; i < n; i++) { const yeni = i >= v.n; s.add(f.circle(X(i), 34, 9, "obj"), f.poly([[X(i) - 11, 66], [X(i) - 7, 46], [X(i) + 7, 46], [X(i) + 11, 66]], yeni ? "liq" : "obj")); if (yeni) s.add(yaz(f, X(i), 14, "?", { cls: "b", size: 14 })); }
      s.add(yaz(f, 10 + (w * v.n) / 2, 84, L(f, v.n + " üye", v.n + " members", v.n + " Mitglieder")), yaz(f, 310 - w, 84, L(f, "yeni", "new", "neu"))); return s; },
    (v, f) => { const s = f.svg(320, 170), vals = [v.c, v.a, v.h, v.b, v.e], k = 116 / v.h; s.add(f.line(24, 140, 308, 140, "ln"));
      vals.forEach((t, i) => { const x = 36 + i * 46; s.add(f.rect(x, 140 - t * k, 28, t * k, "liq"), f.rect(x, 140 - t * k, 28, t * k, "ln"), yaz(f, x + 14, 140 - t * k - 9, String(t)), yaz(f, x + 14, 154, String(i + 1))); });
      s.add(yaz(f, 36 + 5 * 46 + 14, 120, "?", { size: 18, cls: "b" }), yaz(f, 36 + 5 * 46 + 14, 154, "6")); return s; },
    (v, f) => { const s = f.svg(320, 170), mx = v.k * v.mx + v.c, X = (t) => 24 + (t / mx) * 272;
      const kutu = (y, d) => { const [a, b, c, e, g] = d; s.add(f.line(X(a), y, X(b), y, "ln"), f.line(X(e), y, X(g), y, "ln"), f.line(X(a), y - 7, X(a), y + 7, "ln"), f.line(X(g), y - 7, X(g), y + 7, "ln"), f.rect(X(b), y - 13, X(e) - X(b), 26, "obj"), f.line(X(c), y - 13, X(c), y + 13, "ln thick"));
        s.add(yaz(f, X(c), y - 24, String(c)), yaz(f, X(b) - 1, y + 26, String(b), { a: "end" }), yaz(f, X(e) + 1, y + 26, String(e), { a: "start" })); };
      const A = [v.z, v.q1, v.md, v.q3, v.mx]; kutu(46, A); kutu(120, A.map((t) => v.k * t + v.c)); s.add(yaz(f, 10, 34, "A", { cls: "b", size: 14 }), yaz(f, 10, 108, "B", { cls: "b", size: 14 })); return s; },
    (v, f) => { const s = f.svg(320, 120); s.add(f.rect(20, 12, 130, 46, "obj", 6), yaz(f, 85, 27, L(f, "kızlar", "girls", "Mädchen"), { cls: "b" }), yaz(f, 85, 45, L(f, "ortalama " + v.g, "mean " + v.g, "Mittel " + v.g)),
      f.rect(170, 12, 130, 46, "obj", 6), yaz(f, 235, 27, L(f, "erkekler", "boys", "Jungen"), { cls: "b" }), yaz(f, 235, 45, L(f, "ortalama " + v.b, "mean " + v.b, "Mittel " + v.b)),
      f.arrow(85, 60, 130, 78, "ln", 7), f.arrow(235, 60, 190, 78, "ln", 7), f.rect(70, 80, 180, 34, "liq", 6), yaz(f, 160, 97, L(f, v.N + " kişi, ortalama " + v.M, v.N + " students, mean " + v.M, v.N + " Lernende, Mittel " + v.M))); return s; },
    (v, f) => tablo(f, [[L(f, "puan", "score", "Punkte"), 1, 2, 3, 4, 5], [L(f, "kişi", "people", "Anzahl"), v.c1, v.c2, v.c3, v.c4, "?"]], [72, 44, 44, 44, 44, 44]),
  ]);

  // ---------- 2) Açık uçlu: bütçe ve planlama ----------
  const PR = [
    // k1: okul gezisi
    { vars: { n: { values: [30, 36, 40, 45, 48, 60] }, r: { values: [60, 72, 80, 90, 120] }, t: { values: [40, 45, 48, 50, 54, 60] }, e: { values: [25, 30, 40, 50, 60] }, sp: { values: [600, 900, 1200, 1500] }, B: "n * r + sp", n2: "n * r / t" }, where: ["n * r % t == 0", "n2 > n"],
      text: gir("Bir sınıfın müze gezisi için kiralanan otobüs {B} TL'dir; bunun {sp} TL'sini okul karşılayacak, kalanını öğrenciler eşit paylaşacaktır. Ayrıca her öğrenci {e} TL giriş ücreti ödeyecektir. Geziye {n} öğrenci katılacaktır.",
        "A class rents a bus for a museum trip for {B} TL; the school pays {sp} TL and the students share the rest equally. Each student also pays a {e} TL entrance fee. {n} students take part.",
        "Für einen Museumsausflug kostet der gemietete Bus {B} TL; {sp} TL zahlt die Schule, den Rest teilen die Lernenden gleichmäßig. Jeder zahlt außerdem {e} TL Eintritt. {n} Lernende fahren mit."),
      parts: [
        num(2, "TL", "r + e", ["Bir öğrencinin toplam ödemesi kaç TL'dir?", "How much does one student pay in total, in TL?", "Wie viel TL zahlt ein Lernender insgesamt?"],
          ["Otobüs payı ({B} − {sp}) : {n} = {r} TL; giriş ile {r} + {e} = {=r+e} TL.", "Bus share ({B} − {sp}) : {n} = {r} TL; with entry {r} + {e} = {=r+e} TL.", "Busanteil ({B} − {sp}) : {n} = {r} TL; mit Eintritt {r} + {e} = {=r+e} TL."]),
        num(2, "TL", "B + n * e", ["Gezinin okul katkısı dahil toplam maliyeti kaç TL'dir?", "What is the total cost of the trip including the school's share, in TL?", "Wie viel kostet der Ausflug insgesamt einschließlich des Schulanteils, in TL?"],
          ["{B} + {n} · {e} = {=B+n*e} TL.", "{B} + {n} · {e} = {=B+n*e} TL.", "{B} + {n} · {e} = {=B+n*e} TL."]),
        num(2, "", "n2", ["Bir öğrencinin toplam ödemesinin en çok {=t+e} TL olması için geziye en az kaç öğrenci katılmalıdır?", "What is the smallest number of students so that each pays at most {=t+e} TL in total?", "Wie viele Lernende müssen mindestens mitfahren, damit jeder höchstens {=t+e} TL zahlt?"],
          ["Otobüs payı en çok {t} TL olmalıdır: {=n*r} : x ≤ {t}, x ≥ {n2}.", "The bus share must be at most {t} TL: {=n*r} : x ≤ {t}, x ≥ {n2}.", "Der Busanteil darf höchstens {t} TL sein: {=n*r} : x ≤ {t}, x ≥ {n2}."]),
        metin(["Katılan öğrenci sayısı arttıkça kişi başı ödemenin nasıl değiştiğini ve hangi tutarın altına inemeyeceğini açıklayınız.", "Explain how the amount per student changes as more students join and which amount it can never go below.", "Erkläre, wie sich der Betrag pro Person mit wachsender Teilnehmerzahl ändert und welchen Betrag er nie unterschreitet."],
          ["Otobüsün {=n*r} TL'lik kısmı daha çok kişiye bölündüğü için pay küçülür; giriş ücreti kişi başı sabittir. Ödeme her zaman {e} TL'den büyüktür.", "The {=n*r} TL bus part is split among more people, so the share shrinks; the fee per person is fixed. The payment is always above {e} TL.", "Der Busbetrag von {=n*r} TL wird auf mehr Personen verteilt, der Anteil sinkt; der Eintritt ist fest. Man zahlt immer mehr als {e} TL."],
          [["Otobüs payının sayı arttıkça azaldığını açıklar.", "Explains that the bus share decreases.", "Erklärt, dass der Busanteil sinkt."], ["Giriş ücretinin kişi başı sabit olduğunu belirtir.", "States that the fee per person is fixed.", "Nennt den festen Eintritt pro Person."], ["Ödemenin {e} TL'nin altına inemeyeceğini belirtir.", "States the payment cannot fall to {e} TL or below.", "Nennt, dass {e} TL nie unterschritten werden."]]),
      ] },
    // k2: otomobil yakıtı
    { vars: { c: { values: [5, 6, 7, 8] }, p: { values: [40, 45, 50] }, D: { values: [200, 300, 400, 500, 600] }, g: { values: [100, 140, 200, 260] }, bl: { values: [350, 400, 450, 500, 600, 700] }, V: "c * D / 100", C: "V * p", tp: "C + g", mk: "floor(tp / bl) + 1" }, where: ["tp % 4 == 0", "tp % 2 == 0", "mk >= 2", "mk <= 4", "tp / 2 != bl"],
      text: gir("Bir aile {D} km'lik bir yolculuk için kendi otomobilini ya da otobüsü kullanacaktır. Otomobil 100 km'de {c} L yakıt tüketmektedir, yakıtın litresi {p} TL'dir ve yol boyunca {g} TL geçiş ücreti ödenecektir. Otobüs bileti kişi başı {bl} TL'dir.",
        "A family will travel {D} km by their own car or by bus. The car uses {c} L of fuel per 100 km, fuel costs {p} TL per litre and {g} TL of tolls are due. A bus ticket costs {bl} TL per person.",
        "Eine Familie reist {D} km mit dem eigenen Auto oder mit dem Bus. Das Auto braucht {c} L auf 100 km, ein Liter kostet {p} TL, dazu {g} TL Maut. Eine Busfahrkarte kostet {bl} TL pro Person."),
      parts: [
        num(2, "L", "V", ["Otomobil bu yolculukta kaç litre yakıt harcar?", "How many litres of fuel does the car use?", "Wie viele Liter verbraucht das Auto?"],
          ["{D} : 100 · {c} = {V} L.", "{D} : 100 · {c} = {V} L.", "{D} : 100 · {c} = {V} L."]),
        num(2, "TL", "tp / 4", ["Otomobille 4 kişi gidilirse kişi başı masraf (yakıt ve geçiş) kaç TL olur?", "If 4 people go by car, what is the cost per person (fuel and tolls) in TL?", "Wie hoch sind die Kosten pro Person (Sprit und Maut) bei 4 Personen im Auto in TL?"],
          ["Yakıt {V} · {p} = {C} TL, toplam {tp} TL; kişi başı {=tp/4} TL.", "Fuel {V} · {p} = {C} TL, total {tp} TL; {=tp/4} TL each.", "Sprit {V} · {p} = {C} TL, zusammen {tp} TL; {=tp/4} TL pro Person."]),
        num(2, "", "mk", ["Otomobil en az kaç kişiyle gidildiğinde otobüsten daha ucuz olur?", "With at least how many people is the car cheaper than the bus?", "Ab wie vielen Personen ist das Auto billiger als der Bus?"],
          ["{bl} · x &gt; {tp} olmalıdır; en küçük x = {mk}.", "We need {bl} · x &gt; {tp}; the smallest x is {mk}.", "Es muss {bl} · x &gt; {tp} gelten; das kleinste x ist {mk}."]),
        metin(["2 kişi yolculuk ederse hangisinin daha ucuz olacağını hesaplayarak gerekçesiyle açıklayınız.", "If 2 people travel, work out which option is cheaper and justify.", "Berechne und begründe, was bei 2 Reisenden billiger ist."],
          ["2 kişi için otomobil {tp} TL, otobüs {=2*bl} TL tutar; {if:tp<2*bl|otomobil|otobüs} daha ucuzdur.", "For 2 people the car costs {tp} TL and the bus {=2*bl} TL; the {if:tp<2*bl|car|bus} is cheaper.", "Für 2 Personen kostet das Auto {tp} TL, der Bus {=2*bl} TL; {if:tp<2*bl|das Auto|der Bus} ist billiger."],
          [["Otomobil masrafını {tp} TL olarak kullanır.", "Uses the car cost {tp} TL.", "Verwendet die Autokosten {tp} TL."], ["Otobüs masrafını {=2*bl} TL bulur.", "Finds the bus cost {=2*bl} TL.", "Berechnet die Buskosten {=2*bl} TL."], ["Karşılaştırıp doğru seçeneği söyler.", "Compares and names the correct option.", "Vergleicht und nennt die richtige Wahl."]]),
      ] },
    // k3: taksitli alışveriş
    { vars: { P: { values: [8000, 12000, 16000, 18000, 24000, 30000] }, q: { values: [20, 25, 30, 40] }, n: { values: [4, 5, 6, 8, 10] }, r: { values: [10, 20, 25, 30] }, m: { values: [1000, 1500, 2500, 3500, 4500] }, ps: "P * q / 100", kl: "P - ps", tk: "kl * (100 + r) / 100 / n", ay: "ceil(P / m)" }, where: ["kl * (100 + r) % (100 * n) == 0", "ay >= 3", "ay <= 24"],
      text: gir("Bir bisikletin peşin fiyatı {P} TL'dir. Taksitli alışta fiyatın %{q} kadarı peşin ödenmekte, kalan tutar %{r} fazlasıyla {n} eşit aylık taksite bölünmektedir.",
        "A bicycle costs {P} TL in cash. On instalments, {q}% of the price is paid at once and the rest, increased by {r}%, is split into {n} equal monthly instalments.",
        "Ein Fahrrad kostet bar {P} TL. Bei Ratenzahlung werden {q} % sofort gezahlt, der Rest wird um {r} % erhöht und in {n} gleiche Monatsraten geteilt."),
      parts: [
        num(1, "TL", "ps", ["Peşinat kaç TL'dir?", "How much is the down payment in TL?", "Wie hoch ist die Anzahlung in TL?"],
          ["{P} · {q} : 100 = {ps} TL.", "{P} · {q} : 100 = {ps} TL.", "{P} · {q} : 100 = {ps} TL."]),
        num(2, "TL", "tk", ["Bir aylık taksit kaç TL'dir?", "How much is one monthly instalment in TL?", "Wie hoch ist eine Monatsrate in TL?"],
          ["Kalan {kl} TL, %{r} fazlasıyla {=kl*(100+r)/100} TL; taksit sayısı olan {n} ile bölünür: {tk} TL.", "The rest {kl} TL plus {r}% is {=kl*(100+r)/100} TL; divided by {n}: {tk} TL.", "Rest {kl} TL plus {r} % sind {=kl*(100+r)/100} TL; geteilt durch {n}: {tk} TL."]),
        num(2, "TL", "kl * r / 100", ["Taksitli alışta peşin fiyattan toplam kaç TL fazla ödenir?", "How much more than the cash price is paid in total on instalments, in TL?", "Wie viel TL zahlt man bei Raten insgesamt mehr als bar?"],
          ["Fazlalık yalnız kalan tutarın %{r} kadarıdır: {=kl*r/100} TL.", "The extra is {r}% of the rest: {=kl*r/100} TL.", "Der Aufschlag ist {r} % des Rests: {=kl*r/100} TL."]),
        num(2, "", "ay", ["Ayda {m} TL biriktiren biri peşin fiyata en az kaç ayda ulaşır?", "Saving {m} TL a month, after how many months at least is the cash price reached?", "Bei {m} TL Ersparnis pro Monat: nach wie vielen Monaten frühestens reicht es für den Barpreis?"],
          ["{m} · x ≥ {P} eşitsizliğinden en küçük tam x = {ay}.", "{m} · x ≥ {P} gives the smallest integer x = {ay}.", "{m} · x ≥ {P} ergibt als kleinstes ganzes x = {ay}."]),
        metin(["Taksitle almak ile para biriktirip peşin almak arasında birer üstünlük yazınız ve kendi kararınızı gerekçelendiriniz.", "Give one advantage of buying on instalments and one of saving to pay cash, and justify your own choice.", "Nenne je einen Vorteil von Ratenkauf und Ansparen und begründe deine Wahl."],
          ["Taksitle bisiklet hemen kullanılır ama {=kl*r/100} TL fazla ödenir. Biriktirince {ay} ay beklenir ama fazladan ödeme yapılmaz.", "On instalments the bike is usable at once but costs {=kl*r/100} TL more. Saving means waiting {ay} months but paying nothing extra.", "Bei Raten hat man das Rad sofort, zahlt aber {=kl*r/100} TL mehr. Beim Sparen wartet man {ay} Monate ohne Aufschlag."],
          [["Taksidin bir üstünlüğünü yazar.", "Gives an advantage of instalments.", "Nennt einen Vorteil der Raten."], ["Biriktirmenin fazladan ödeme gerektirmediğini belirtir.", "Notes that saving costs nothing extra.", "Nennt, dass Sparen keinen Aufschlag kostet."], ["Kararını hesapladığı sayılarla gerekçelendirir.", "Justifies the choice with computed numbers.", "Begründet die Wahl mit Zahlen."]]),
      ] },
    // k4: aydınlatmada enerji
    { vars: { n: { values: [5, 8, 10, 12, 20] }, W: { values: [60, 75, 100] }, w: { values: [10, 12, 15] }, h: { values: [4, 5, 6] }, p: { values: [2, 3, 4] }, fy: { values: [60, 80, 90, 120] }, E: "n * W * h * 30 / 1000", ks: "n * (W - w) * h * 30 / 1000 * p", ay: "ceil(n * fy / ks)" }, where: ["n * W * h * 30 % 1000 == 0", "n * w * h * 30 * p % 1000 == 0", "ay >= 2"],
      text: gir("Bir iş yerinde her biri {W} W gücünde {n} ampul günde {h} saat yanmaktadır. Ampuller, aynı ışığı veren {w} W'lık LED ampullerle değiştirilecektir. LED ampulün tanesi {fy} TL, elektriğin 1 kWh'i {p} TL'dir. 1 ay 30 gün alınacaktır.",
        "A workplace runs {n} bulbs of {W} W each for {h} hours a day. They will be replaced by {w} W LED bulbs giving the same light. One LED bulb costs {fy} TL and 1 kWh costs {p} TL. Take 30 days per month.",
        "In einem Betrieb brennen {n} Lampen zu je {W} W täglich {h} Stunden. Sie werden durch gleich helle LED-Lampen mit {w} W ersetzt. Eine LED kostet {fy} TL, 1 kWh kostet {p} TL. 1 Monat = 30 Tage."),
      parts: [
        num(2, "kWh", "E", ["Eski ampuller bir ayda kaç kWh enerji harcar?", "How many kWh do the old bulbs use in a month?", "Wie viele kWh verbrauchen die alten Lampen im Monat?"],
          ["{n} · {W} · {h} · 30 : 1000 = {E} kWh.", "{n} · {W} · {h} · 30 : 1000 = {E} kWh.", "{n} · {W} · {h} · 30 : 1000 = {E} kWh."]),
        num(2, "TL", "ks", ["LED kullanılınca bir ayda kaç TL tasarruf edilir?", "How many TL are saved per month with LED bulbs?", "Wie viel TL spart man mit LED pro Monat?"],
          ["Ampul başına güç farkı {=W-w} W; {n} · {=W-w} · {h} · 30 : 1000 · {p} = {ks} TL.", "Power difference per bulb {=W-w} W; {n} · {=W-w} · {h} · 30 : 1000 · {p} = {ks} TL.", "Leistungsdifferenz pro Lampe {=W-w} W; {n} · {=W-w} · {h} · 30 : 1000 · {p} = {ks} TL."]),
        num(2, "", "ay", ["LED ampullerin toplam fiyatı tasarrufla en erken kaçıncı ayın sonunda karşılanır?", "At the end of which month, at the earliest, do the savings cover the price of all LED bulbs?", "Am Ende des wievielten Monats sind die LED-Kosten frühestens eingespart?"],
          ["Toplam fiyat {=n*fy} TL; {ks} · x ≥ {=n*fy} için en küçük x = {ay}.", "Total price {=n*fy} TL; smallest x with {ks} · x ≥ {=n*fy} is {ay}.", "Gesamtpreis {=n*fy} TL; kleinstes x mit {ks} · x ≥ {=n*fy} ist {ay}."]),
        metin(["Değişimin iş yeri için bir yıl (12 ay) sonunda kârlı olup olmadığını hesapla gösterip yorumlayınız.", "Show by calculation whether the change pays off after one year (12 months) and comment.", "Zeige rechnerisch, ob sich der Tausch nach 12 Monaten lohnt, und bewerte."],
          ["12 ayda tasarruf {=12*ks} TL, ampul gideri {=n*fy} TL; {if:12*ks>=n*fy|değişim kârlıdır|değişim henüz kâra geçmemiştir}.", "Savings in 12 months {=12*ks} TL, bulbs {=n*fy} TL; {if:12*ks>=n*fy|the change pays off|it has not paid off yet}.", "Ersparnis in 12 Monaten {=12*ks} TL, Lampen {=n*fy} TL; {if:12*ks>=n*fy|der Tausch lohnt sich|er hat sich noch nicht bezahlt gemacht}."],
          [["Yıllık tasarrufu {=12*ks} TL bulur.", "Finds the yearly saving {=12*ks} TL.", "Berechnet die Jahresersparnis {=12*ks} TL."], ["Ampul giderini {=n*fy} TL bulur.", "Finds the bulb cost {=n*fy} TL.", "Berechnet die Lampenkosten {=n*fy} TL."], ["Karşılaştırmaya dayalı doğru sonuca varır.", "Draws the correct conclusion.", "Zieht den richtigen Schluss."]]),
      ] },
    // k5: atölye üretim planı
    { vars: { m: { values: [120, 150, 180, 200] }, k: { values: [80, 100, 120, 150] }, sf: "m + k", F: { values: [3000, 4500, 6000, 7500, 9000] }, N: { min: 80, max: 120, step: 5 }, H: { values: [3000, 6000, 9000, 12000] }, x0: "ceil(F / k)", N2: "(F + H) / k" }, where: ["(F + H) % k == 0", "N * k > F", "N2 != N", "N2 <= 250"],
      text: gir("Bir atölyenin aylık sabit gideri {F} TL'dir. Ürettiği her sandalye için {m} TL malzeme gideri vardır ve sandalyenin tanesi {sf} TL'ye satılmaktadır. Üretilen sandalyelerin tümü satılmaktadır.",
        "A workshop has fixed costs of {F} TL a month. Each chair needs {m} TL of material and sells for {sf} TL. All chairs produced are sold.",
        "Eine Werkstatt hat monatliche Fixkosten von {F} TL. Jeder Stuhl kostet {m} TL Material und wird für {sf} TL verkauft. Alle Stühle werden verkauft."),
      parts: [
        num(2, "TL", "N * k - F", ["Bir ayda {N} sandalye üretilirse kâr kaç TL olur?", "What is the profit in TL if {N} chairs are made in a month?", "Wie hoch ist der Gewinn in TL bei {N} Stühlen im Monat?"],
          ["{N} · ({sf} − {m}) − {F} = {=N*k-F} TL.", "{N} · ({sf} − {m}) − {F} = {=N*k-F} TL.", "{N} · ({sf} − {m}) − {F} = {=N*k-F} TL."]),
        num(2, "", "x0", ["Zarar etmemek için bir ayda en az kaç sandalye üretilmelidir?", "What is the least number of chairs per month to avoid a loss?", "Wie viele Stühle müssen mindestens produziert werden, um keinen Verlust zu machen?"],
          ["{k}x ≥ {F} eşitsizliğinden en küçük tam x = {x0}.", "{k}x ≥ {F} gives the smallest integer x = {x0}.", "{k}x ≥ {F} ergibt als kleinstes ganzes x = {x0}."]),
        num(2, "", "N2", ["Ayda {H} TL kâr hedefi için kaç sandalye üretilmelidir?", "How many chairs must be made for a monthly profit of {H} TL?", "Wie viele Stühle braucht man für {H} TL Monatsgewinn?"],
          ["{k}x − {F} = {H} ise x = {=F+H} : {k} = {N2}.", "{k}x − {F} = {H} gives x = {=F+H} : {k} = {N2}.", "{k}x − {F} = {H} ergibt x = {=F+H} : {k} = {N2}."]),
        metin(["Satış fiyatı 20 TL düşürülürse aynı kâr hedefi için üretimin nasıl değişmesi gerektiğini nedeniyle açıklayınız.", "If the selling price drops by 20 TL, explain how production must change to reach the same profit target and why.", "Erkläre, wie sich die Produktion ändern muss, wenn der Preis um 20 TL sinkt und das Gewinnziel gleich bleibt."],
          ["Sandalye başına katkı {k} TL'den {=k-20} TL'ye iner; aynı {=F+H} TL'yi karşılamak için daha çok sandalye gerekir.", "The margin per chair falls from {k} TL to {=k-20} TL, so more chairs are needed to cover the same {=F+H} TL.", "Der Deckungsbeitrag sinkt von {k} TL auf {=k-20} TL; für dieselben {=F+H} TL braucht man mehr Stühle."],
          [["Sandalye başına katkının {=k-20} TL olduğunu belirtir.", "States the new margin {=k-20} TL.", "Nennt den neuen Beitrag {=k-20} TL."], ["Karşılanacak tutarın değişmediğini söyler.", "Says the amount to cover is unchanged.", "Sagt, dass der zu deckende Betrag gleich bleibt."], ["Üretimin artması gerektiği sonucuna varır.", "Concludes production must rise.", "Folgert, dass mehr produziert werden muss."]]),
      ] },
  ];
  add({ id: "yazili-mat-9-problem-butce", type: "yazili", topic: "mat-problemler", level: 2, skills: ["model", "hesap", "gerekce"], ...PR[0], scenarios: [{}, ...PR.slice(1)] }, [
    (v, f) => tablo(f, [[L(f, "gider", "item", "Posten"), L(f, "tutar", "amount", "Betrag")], [L(f, "otobüs (toplam)", "bus (total)", "Bus (gesamt)"), v.B + " TL"], [L(f, "okul katkısı", "school pays", "Schulanteil"), v.sp + " TL"], [L(f, "giriş (kişi başı)", "entry (each)", "Eintritt (je)"), v.e + " TL"]], [150, 100]),
    (v, f) => { const s = f.svg(320, 110); s.add(f.line(20, 72, 300, 72, "ln thick"), f.car(36, 70, 56), f.dimH(36, 290, 90, v.D + " km", true), yaz(f, 160, 20, L(f, "100 km'de " + v.c + " L", v.c + " L per 100 km", v.c + " L auf 100 km")), yaz(f, 160, 40, L(f, "1 L = " + v.p + " TL", "1 L = " + v.p + " TL", "1 L = " + v.p + " TL"))); return s; },
    (v, f) => { const s = f.svg(320, 140); s.add(f.circle(70, 100, 26, "ln"), f.circle(150, 100, 26, "ln"), f.line(70, 100, 96, 58, "ln thick"), f.line(96, 58, 136, 58, "ln thick"), f.line(96, 58, 112, 100, "ln thick"), f.line(136, 58, 112, 100, "ln thick"), f.line(70, 100, 112, 100, "ln thick"), f.line(136, 58, 150, 100, "ln thick"), f.line(136, 58, 132, 46, "ln"), f.line(124, 46, 142, 46, "ln thick"), f.line(90, 48, 104, 48, "ln thick"),
      f.rect(204, 40, 100, 62, "obj", 8), yaz(f, 254, 58, L(f, "peşin", "cash", "bar")), yaz(f, 254, 82, f.n(v.P) + " TL", { cls: "b", size: 15 })); return s; },
    (v, f) => tablo(f, [[L(f, "ampul", "bulb", "Lampe"), L(f, "güç", "power", "Leistung"), L(f, "günde", "per day", "pro Tag")], [L(f, "eski, " + v.n + " adet", "old, " + v.n + " pcs", "alt, " + v.n + " St."), v.W + " W", v.h + L(f, " saat", " h", " h")], ["LED, " + v.n + L(f, " adet", " pcs", " St."), v.w + " W", v.h + L(f, " saat", " h", " h")]], [120, 70, 80]),
    (v, f) => tablo(f, [[L(f, "kalem", "item", "Posten"), "TL"], [L(f, "sabit gider (ay)", "fixed cost (month)", "Fixkosten (Monat)"), v.F], [L(f, "malzeme (1 adet)", "material (1 pc)", "Material (1 St.)"), v.m], [L(f, "satış (1 adet)", "sale (1 pc)", "Verkauf (1 St.)"), v.sf]], [150, 90]),
  ]);

  // ---------- 3) Problem yargıları ----------
  const PY = [
    // k1: hız–zaman grafiği
    { vars: { ...FL, v1: { values: [60, 70, 80, 90, 100] }, v2: { values: [50, 60, 70, 80, 90] }, t1: { min: 1, max: 4 }, t2: { min: 1, max: 4 }, r: { values: [1, 2] }, D: "v1 * t1 + v2 * t2", t3: "t1 + r + t2", P: "if(s1 == 1, D, D + v2 * r)", A: "if(s2 == 1, D / t3, D / (t1 + t2))", big: "if((v1 * t1 > v2 * t2) == (s3 == 1), 1, 0)" }, where: ["D % t3 == 0", "D % (t1 + t2) == 0", "v1 * t1 != v2 * t2", "v1 != v2"],
      text: yg("Bir aracın hız–zaman grafiği şekildeki gibidir; hızın sıfır olduğu aralık mola süresidir.", "The speed–time graph of a car is shown; the interval with zero speed is a break.", "Die Abbildung zeigt das Geschwindigkeit-Zeit-Diagramm eines Autos; die Zeit mit Geschwindigkeit null ist eine Pause."),
      statements: Y3(T("Araç toplam {P} km yol almıştır.", "The car covers {P} km in total.", "Das Auto legt insgesamt {P} km zurück."), "s1 == 1",
        T("Mola dahil bütün yolculuğun ortalama hızı {A} km/sa olur.", "The average speed for the whole trip including the break is {A} km/h.", "Die Durchschnittsgeschwindigkeit der ganzen Fahrt mit Pause ist {A} km/h."), "s2 == 1",
        T("Moladan önce alınan yol, moladan sonra alınan yoldan {if:big == 1|fazladır|azdır}.", "The distance before the break is {if:big == 1|greater|smaller} than the distance after it.", "Vor der Pause wird {if:big == 1|mehr|weniger} Strecke zurückgelegt als danach."), "s3 == 1"),
      steps: T(["Yol: {v1} · {t1} + {v2} · {t2} = {=v1*t1} + {=v2*t2} = {D} km.", "Toplam süre {t3} saat: ortalama hız {D} : {t3} = {=D/t3} km/sa.", "Moladan önce {=v1*t1} km, sonra {=v2*t2} km."],
        ["Distance: {v1} · {t1} + {v2} · {t2} = {=v1*t1} + {=v2*t2} = {D} km.", "Total time {t3} h: average {D} : {t3} = {=D/t3} km/h.", "Before the break {=v1*t1} km, after it {=v2*t2} km."],
        ["Weg: {v1} · {t1} + {v2} · {t2} = {=v1*t1} + {=v2*t2} = {D} km.", "Gesamtzeit {t3} h: Mittel {D} : {t3} = {=D/t3} km/h.", "Vor der Pause {=v1*t1} km, danach {=v2*t2} km."]) },
    // k2: iki indirim kampanyası
    { vars: { ...FL, F: { values: [200, 400, 600, 800, 1200, 1500, 2000] }, a: { values: [10, 20, 30, 40, 50] }, b: { values: [10, 20, 30] }, R: "if(s1 == 1, a + b - a * b / 100, a + b)", FB: "F * (100 - a - b) / 100", FA: "F * (100 - a) * (100 - b) / 10000", PB: "if(s2 == 1, FB, FA)", df: "FA - FB" }, where: ["a * b % 100 == 0", "a + b < 100"],
      text: yg("Aynı ürün için iki mağazanın kampanyası şekilde verilmiştir.", "The figure shows two shops' offers for the same product.", "Die Abbildung zeigt die Angebote zweier Läden für dasselbe Produkt."),
      statements: Y3(T("K mağazasında toplam indirim oranı %{R} olur.", "In shop K the total discount is {R}%.", "Bei K beträgt der Gesamtrabatt {R} %."), "s1 == 1",
        T("L mağazasında ürün {PB} TL'ye alınır.", "In shop L the product costs {PB} TL.", "Bei L kostet das Produkt {PB} TL."), "s2 == 1",
        T("{if:s3 == 1|L|K} mağazasında ürün diğerinden {df} TL daha ucuzdur.", "In shop {if:s3 == 1|L|K} the product is {df} TL cheaper than in the other.", "Bei {if:s3 == 1|L|K} ist das Produkt {df} TL billiger als beim anderen."), "s3 == 1"),
      steps: T(["K: {F} TL önce %{a}, sonra %{b} indirimle {FA} TL; toplam indirim %{=a+b-a*b/100}.", "L: tek seferde %{=a+b} indirimle {FB} TL.", "Fark {FA} − {FB} = {df} TL; L daha ucuzdur."],
        ["K: {F} TL reduced by {a}% then {b}% is {FA} TL; total discount {=a+b-a*b/100}%.", "L: a single {=a+b}% gives {FB} TL.", "Difference {FA} − {FB} = {df} TL; L is cheaper."],
        ["K: {F} TL um {a} % und dann {b} % reduziert sind {FA} TL; Gesamtrabatt {=a+b-a*b/100} %.", "L: einmal {=a+b} % ergibt {FB} TL.", "Unterschied {FA} − {FB} = {df} TL; L ist billiger."]) },
    // k3: tuzlu su karışımı
    { vars: { ...FL, m1: { values: [100, 200, 300, 400] }, m2: { values: [100, 200, 300, 600] }, p: { values: [5, 10, 15, 20, 30] }, q: { values: [20, 25, 30, 35, 40, 50] }, w: { values: [100, 200, 300, 400] }, tz: "(m1 * p + m2 * q) / 100", M: "m1 + m2", R: "100 * tz / M", Z: "100 * tz / (M + w)", sR: "if(s1 == 1, R, (p + q) / 2)", sG: "if(s2 == 1, tz, M * (p + q) / 200)", sZ: "if(s3 == 1, Z, Z + 2)" }, where: ["p < q", "m1 != m2", "100 * tz % M == 0", "100 * tz % (M + w) == 0", "(p + q) % 2 == 0"],
      text: yg("Şekildeki iki kaptaki tuzlu su çözeltileri boş bir kapta karıştırılıyor.", "The two salt solutions in the figure are mixed in an empty container.", "Die beiden Salzlösungen der Abbildung werden in einem leeren Gefäß gemischt."),
      statements: Y3(T("Karışımın tuz oranı kütlece %{sR} olur.", "The mixture contains {sR}% salt by mass.", "Die Mischung enthält {sR} Massenprozent Salz."), "s1 == 1",
        T("Karışımda {sG} g tuz bulunur.", "The mixture contains {sG} g of salt.", "Die Mischung enthält {sG} g Salz."), "s2 == 1",
        T("Karışıma {w} g su eklenirse tuz oranı %{sZ} olur.", "If {w} g of water are added, the salt content becomes {sZ}%.", "Gibt man {w} g Wasser zu, beträgt der Salzgehalt {sZ} %."), "s3 == 1"),
      steps: T(["Tuz: {=m1*p/100} + {=m2*q/100} = {tz} g.", "Oran {tz} : {M} = %{R}.", "Su eklenince {tz} : {=M+w} = %{Z}."], ["Salt: {=m1*p/100} + {=m2*q/100} = {tz} g.", "Content {tz} : {M} = {R}%.", "With water {tz} : {=M+w} = {Z}%."], ["Salz: {=m1*p/100} + {=m2*q/100} = {tz} g.", "Gehalt {tz} : {M} = {R} %.", "Mit Wasser {tz} : {=M+w} = {Z} %."]) },
    // k4: tarifte oran
    { vars: { ...FL, t: { min: 1, max: 5 }, fa: "pick(t, 3, 5, 1, 3, 2)", ga: "pick(t, 1, 3, 1, 2, 2)", ha: "pick(t, 1, 2, 2, 5, 1)", k: { values: [60, 90, 120] }, N: { values: [4, 6] }, z: { values: [2, 3] }, M: "N * z", U: "fa * k", SK: "ga * k", Y: "ha * k", c1: "if(s1 == 1, U + SK + Y, (U + SK + Y) * (M - N) / N)", tot: "(U + SK + Y) * z", G: "if(s2 == 1, SK * z, SK + SK * (M - N) / 4)", pc: "if(s3 == 1, 100 * ha / (fa + ga + ha), 100 * fa / (fa + ga + ha))", ek: "if(s1 == 1, tot, tot - (U + SK + Y))" }, where: ["100 * ha % (fa + ga + ha) == 0", "100 * ha % (fa + ga) == 0", "SK * (M - N) % 4 == 0", "SK * z != SK + SK * (M - N) / 4"],
      text: yg("Tabloda {N} kişilik bir kurabiye tarifi verilmiştir; kişi sayısı değişince malzemeler aynı oranda değişir.", "The table gives a biscuit recipe for {N} people; for another number of people all ingredients change in the same ratio.", "Die Tabelle zeigt ein Keksrezept für {N} Personen; bei anderer Personenzahl ändern sich alle Zutaten im selben Verhältnis."),
      statements: Y3(T("{M} kişi için malzemelerin toplam kütlesi {ek} g olur.", "For {M} people the ingredients weigh {ek} g in total.", "Für {M} Personen wiegen die Zutaten zusammen {ek} g."), "s1 == 1",
        T("{M} kişi için {G} g şeker gerekir.", "For {M} people {G} g of sugar are needed.", "Für {M} Personen braucht man {G} g Zucker."), "s2 == 1",
        T("Yağın kütlesi, karışımın toplam kütlesinin %{pc} kadarıdır.", "The butter makes up {pc}% of the total mass of the mixture.", "Die Butter macht {pc} % der Gesamtmasse aus."), "s3 == 1"),
      steps: T(["{M} kişi {N} kişinin {z} katıdır: toplam {=U+SK+Y} · {z} = {tot} g.", "Şeker {SK} · {z} = {=SK*z} g.", "Yağ oranı {Y} : {=U+SK+Y} = %{=100*ha/(fa+ga+ha)}."], ["{M} people are {z} times {N}: total {=U+SK+Y} · {z} = {tot} g.", "Sugar {SK} · {z} = {=SK*z} g.", "Butter share {Y} : {=U+SK+Y} = {=100*ha/(fa+ga+ha)}%."], ["{M} Personen sind das {z}-Fache von {N}: zusammen {=U+SK+Y} · {z} = {tot} g.", "Zucker {SK} · {z} = {=SK*z} g.", "Butteranteil {Y} : {=U+SK+Y} = {=100*ha/(fa+ga+ha)} %."]) },
    // k5: işçi–gün tablosu
    { vars: { ...FL, K1: { values: [3, 4, 5, 6] }, D: { values: [4, 6, 8, 10, 12] }, r: { min: 3, max: 9 }, z: { values: [2] }, K3: { values: [2, 7, 8, 9] }, D3: { values: [3, 5, 7, 9] }, N: "K1 * D * r", rs: "if(s1 == 1, r, N / D)", D2: "if(s2 == 1, D / z, D * z)", N3: "if(s3 == 1, r * K3 * D3, N * K3 / K1)" }, where: ["N * K3 % K1 == 0", "K3 != K1", "D3 != D", "r * K3 * D3 != N * K3 / K1"],
      text: yg("Tablodaki veriler aynı hızla çalışan işçilerin üretimini göstermektedir.", "The table shows the output of workers who all work at the same rate.", "Die Tabelle zeigt die Produktion gleich schnell arbeitender Personen."),
      statements: Y3(T("Bir işçi bir günde {rs} parça üretir.", "One worker makes {rs} parts per day.", "Eine Person fertigt pro Tag {rs} Teile."), "s1 == 1",
        T("{=K1*z} işçi aynı sayıda parçayı {D2} günde üretir.", "{=K1*z} workers make the same number of parts in {D2} days.", "{=K1*z} Personen fertigen dieselbe Anzahl in {D2} Tagen."), "s2 == 1",
        T("{K3} işçi {D3} günde {N3} parça üretir.", "{K3} workers make {N3} parts in {D3} days.", "{K3} Personen fertigen in {D3} Tagen {N3} Teile."), "s3 == 1"),
      steps: T(["Bir işçi bir günde {N} : ({K1} · {D}) = {r} parça üretir.", "İşçi sayısı 2 katına çıkınca süre yarıya iner: {=D/z} gün.", "{K3} · {D3} · {r} = {=r*K3*D3} parça."], ["One worker makes {N} : ({K1} · {D}) = {r} parts a day.", "Twice as many workers need half the time: {=D/z} days.", "{K3} · {D3} · {r} = {=r*K3*D3} parts."], ["Eine Person fertigt {N} : ({K1} · {D}) = {r} Teile pro Tag.", "Doppelt so viele brauchen die halbe Zeit: {=D/z} Tage.", "{K3} · {D3} · {r} = {=r*K3*D3} Teile."]) },
  ];
  add({ id: "mat-9-problem-yargi", topic: "mat-problemler", level: 2, type: "statements", ...PY[0], scenarios: [{}, ...PY.slice(1)] }, [
    (v, f) => { const t = v.t3, o = { x: 46, y: 28, w: 226, h: 130, xmax: t, ymax: Math.max(v.v1, v.v2) * 1.1, xticks: [v.t1, v.t1 + v.r, t], yticks: [v.v1, v.v2], xLabel: L(f, "sa", "h", "h"), yLabel: "km/sa", pts: [[0, v.v1], [v.t1, v.v1], [v.t1, 0], [v.t1 + v.r, 0], [v.t1 + v.r, v.v2], [t, v.v2]] };
      const s = f.svg(320, 182); s.add(f.graph({ ...o, yLabel: L(f, "km/sa", "km/h", "km/h") })); return s; },
    (v, f) => { const s = f.svg(320, 130); [[14, "K", L(f, "%" + v.a + " indirim", v.a + "% off", v.a + " % Rabatt"), L(f, "sonra %" + v.b + " daha", "then " + v.b + "% more", "dann " + v.b + " %")], [170, "L", L(f, "tek seferde", "one single", "einmalig"), L(f, "%" + (v.a + v.b) + " indirim", (v.a + v.b) + "% off", (v.a + v.b) + " % Rabatt")]].forEach(([x, ad, a, b]) =>
      s.add(f.rect(x, 10, 136, 82, "obj", 8), yaz(f, x + 68, 28, ad, { cls: "b", size: 15 }), yaz(f, x + 68, 54, a), yaz(f, x + 68, 74, b))); s.add(yaz(f, 160, 114, L(f, "etiket fiyatı " + v.F + " TL", "list price " + v.F + " TL", "Listenpreis " + v.F + " TL"), { cls: "b" })); return s; },
    (v, f) => { const s = f.svg(320, 150); [[60, v.m1, v.p, "liq"], [200, v.m2, v.q, "liq"]].forEach(([x, m, p]) => { const h = 20 + m / 8; s.add(f.rect(x, 112 - h, 62, h, "liq"), f.line(x, 14, x, 112, "ln thick"), f.line(x + 62, 14, x + 62, 112, "ln thick"), f.line(x, 112, x + 62, 112, "ln thick"), yaz(f, x + 31, 128, m + " g"), yaz(f, x + 31, 143, L(f, "%" + p + " tuz", p + "% salt", p + " % Salz"))); }); return s; },
    (v, f) => tablo(f, [[L(f, "malzeme", "ingredient", "Zutat"), L(f, "miktar", "amount", "Menge")], [L(f, "un", "flour", "Mehl"), v.U + " g"], [L(f, "şeker", "sugar", "Zucker"), v.SK + " g"], [L(f, "yağ", "butter", "Butter"), v.Y + " g"]], [120, 100]),
    (v, f) => tablo(f, [[L(f, "işçi", "workers", "Personen"), L(f, "gün", "days", "Tage"), L(f, "parça", "parts", "Teile")], [v.K1, v.D, v.N]], [90, 90, 90]),
  ]);
})();
