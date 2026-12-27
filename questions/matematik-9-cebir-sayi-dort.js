// MATEMATİK · 9. sınıf (#306): cebirsel modelleme açık uçluları, gerçek sayılar (zor), eşitsizlik yargıları.
// Her kalıpta 5 kurgu, her kurgunun kendi şekli vardır. Metinler bu proje için özgün yazılmıştır;
// tools/solvers-matematik-9-cebir-sayi-dort.js tarayarak, sayarak ve ikiye bölerek yeniden hesaplar.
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


  // ---------- 1) Açık uçlu: cebirsel modeller ----------
  const PR = [
    // k1: alan modeli
    { vars: { a: { min: 2, max: 9 }, b: { min: 2, max: 9 }, k: { min: 4, max: 12 }, z: { min: 5, max: 20 }, S: "(a + b) * z + a * b" }, where: ["a != b"],
      text: gir("Kenarı x metre olan kare bir bahçenin bir kenarı {a} m, ona komşu kenarı {b} m uzatılarak şekildeki dikdörtgen bahçe elde ediliyor.",
        "A square garden of side x metres is lengthened by {a} m on one side and by {b} m on the adjacent side, giving the rectangular garden in the figure.",
        "Ein quadratischer Garten mit der Seite x Meter wird an einer Seite um {a} m, an der benachbarten um {b} m verlängert; es entsteht der rechteckige Garten der Abbildung."),
      parts: [
        num(2, "m²", "(k + a) * (k + b)", ["x = {k} için yeni bahçenin alanı kaç m²'dir?", "What is the area of the new garden in m² when x = {k}?", "Wie groß ist der neue Garten in m² für x = {k}?"],
          ["({k} + {a}) · ({k} + {b}) = {=k+a} · {=k+b} = {=(k+a)*(k+b)} m².", "({k} + {a}) · ({k} + {b}) = {=k+a} · {=k+b} = {=(k+a)*(k+b)} m².", "({k} + {a}) · ({k} + {b}) = {=k+a} · {=k+b} = {=(k+a)*(k+b)} m²."]),
        num(2, "m²", "(a + b) * k + a * b", ["x = {k} için bahçeye eklenen kısmın alanı kaç m²'dir?", "For x = {k}, what area in m² has been added?", "Wie viel m² sind für x = {k} hinzugekommen?"],
          ["{=(k+a)*(k+b)} − {=k*k} = {=(a+b)*k+a*b} m².", "{=(k+a)*(k+b)} − {=k*k} = {=(a+b)*k+a*b} m².", "{=(k+a)*(k+b)} − {=k*k} = {=(a+b)*k+a*b} m²."]),
        num(2, "m", "z", ["Eklenen alan {S} m² ise x kaç metredir?", "If the added area is {S} m², how long is x in metres?", "Wie lang ist x in Metern, wenn {S} m² hinzugekommen sind?"],
          ["{=a+b}x + {=a*b} = {S} ise x = {=S-a*b} : {=a+b} = {z}.", "{=a+b}x + {=a*b} = {S} gives x = {=S-a*b} : {=a+b} = {z}.", "{=a+b}x + {=a*b} = {S} ergibt x = {=S-a*b} : {=a+b} = {z}."]),
        metin(["(x + {a})(x + {b}) = x² + {=a+b}x + {=a*b} özdeşliğini şekildeki parçalarla açıklayınız.", "Use the pieces in the figure to explain the identity (x + {a})(x + {b}) = x² + {=a+b}x + {=a*b}.", "Erkläre mit den Teilen der Abbildung die Identität (x + {a})(x + {b}) = x² + {=a+b}x + {=a*b}."],
          ["Büyük dikdörtgen dört parçaya ayrılır: alanı x² olan kare, {a}x ve {b}x alanlı iki şerit, {=a*b} alanlı küçük dikdörtgen. Toplamları büyük dikdörtgenin alanıdır.", "The large rectangle splits into a square x², two strips {a}x and {b}x and a small rectangle of area {=a*b}. Together they give the whole area.", "Das große Rechteck besteht aus dem Quadrat x², zwei Streifen {a}x und {b}x und einem kleinen Rechteck {=a*b}. Zusammen ergeben sie die ganze Fläche."],
          [["Dört parçayı ve alanlarını belirtir.", "Names the four pieces and their areas.", "Nennt die vier Teile und Flächen."], ["{a}x ile {b}x şeritlerini toplar.", "Adds the strips {a}x and {b}x.", "Addiert die Streifen {a}x und {b}x."], ["Toplamın büyük dikdörtgenin alanına eşit olduğunu söyler.", "States the sum equals the whole area.", "Sagt, dass die Summe die Gesamtfläche ist."]]),
      ] },
    // k2: denklem sistemi (bilet)
    { vars: { c: { values: [30, 40, 50, 60] }, f: { values: [20, 30, 40, 50] }, a: "c + f", p: { min: 2, max: 3 }, q: { min: 1, max: 3 }, r: { min: 1, max: 2 }, s: { min: 3, max: 5 }, T1: "p * a + q * c", T2: "r * a + s * c" }, where: ["p * s != q * r"],
      text: gir("Bir sinemada {p} yetişkin ve {q} çocuk bileti {T1} TL, {r} yetişkin ve {s} çocuk bileti {T2} TL tutmaktadır. Bütün yetişkin biletleri aynı fiyatta, bütün çocuk biletleri de aynı fiyattadır.",
        "At a cinema, {p} adult and {q} child tickets cost {T1} TL, while {r} adult and {s} child tickets cost {T2} TL. All adult tickets have one price and all child tickets another.",
        "Im Kino kosten {p} Erwachsenen- und {q} Kinderkarten {T1} TL, {r} Erwachsenen- und {s} Kinderkarten {T2} TL. Alle Erwachsenenkarten kosten gleich viel, ebenso alle Kinderkarten."),
      parts: [
        num(3, "TL", "c", ["Bir çocuk bileti kaç TL'dir?", "How much is a child ticket in TL?", "Wie viel TL kostet eine Kinderkarte?"],
          ["{p}y + {if:q==1|c|{q}c} = {T1} ve {if:r==1|y|{r}y} + {s}c = {T2} denklemlerinden c = {c}.", "From {p}y + {if:q==1|c|{q}c} = {T1} and {if:r==1|y|{r}y} + {s}c = {T2}: c = {c}.", "Aus {p}y + {if:q==1|c|{q}c} = {T1} und {if:r==1|y|{r}y} + {s}c = {T2}: c = {c}."]),
        num(2, "TL", "a", ["Bir yetişkin bileti kaç TL'dir?", "How much is an adult ticket in TL?", "Wie viel TL kostet eine Erwachsenenkarte?"],
          ["({T1} − {q} · {c}) : {p} = {a} TL.", "({T1} − {q} · {c}) : {p} = {a} TL.", "({T1} − {q} · {c}) : {p} = {a} TL."]),
        num(2, "TL", "4 * a + 6 * c", ["4 yetişkin ve 6 çocuk bileti kaç TL tutar?", "What do 4 adult and 6 child tickets cost in TL?", "Was kosten 4 Erwachsenen- und 6 Kinderkarten in TL?"],
          ["4 · {a} + 6 · {c} = {=4*a+6*c} TL.", "4 · {a} + 6 · {c} = {=4*a+6*c} TL.", "4 · {a} + 6 · {c} = {=4*a+6*c} TL."]),
        metin(["Denklemleri nasıl çözdüğünüzü ve bulduğunuz fiyatları nasıl denetlediğinizi açıklayınız.", "Explain how you solved the equations and how you checked the prices.", "Erkläre, wie du die Gleichungen gelöst und die Preise geprüft hast."],
          ["Denklemlerden biri uygun sayıyla çarpılıp bir bilinmeyen yok edilir (ya da yerine koyma yapılır). Bulunan {a} ve {c} iki denklemde yerine yazılınca {T1} ve {T2} elde edilir.", "One equation is scaled to eliminate an unknown (or substitution is used). Putting {a} and {c} into both equations gives {T1} and {T2}.", "Man eliminiert durch Vervielfachen eine Unbekannte (oder setzt ein). {a} und {c} ergeben in beiden Gleichungen {T1} und {T2}."],
          [["İki bilinmeyenli iki denklem kurar.", "Sets up two equations in two unknowns.", "Stellt zwei Gleichungen auf."], ["Yok etme ya da yerine koyma yöntemini açıklar.", "Explains elimination or substitution.", "Erklärt das Verfahren."], ["Değerleri iki denklemde de sınar.", "Checks the values in both equations.", "Prüft beide Gleichungen."]]),
      ] },
    // k3: eşitsizlikle karar (spor salonu)
    { vars: { ma: { values: [250, 300, 350, 400] }, fark: { values: [40, 50, 60, 80] }, fb: { values: [300, 400, 500, 600] }, n: { min: 4, max: 9 }, mb: "ma - fark", k: "floor(fb / fark) + 1", t: { min: 6, max: 12 }, but: "n * ma + 100" }, where: ["mb > 0", "k <= 16", "t != k"],
      text: gir("Bir spor salonunda A üyeliğinde kayıt ücreti yoktur ve aylık ücret {ma} TL'dir. B üyeliğinde bir defalık {fb} TL kayıt ücreti alınmakta, aylık ücret {mb} TL olmaktadır.",
        "At a gym, plan A has no joining fee and costs {ma} TL a month. Plan B has a one-off joining fee of {fb} TL and costs {mb} TL a month.",
        "Im Fitnessstudio hat Tarif A keine Aufnahmegebühr und kostet {ma} TL im Monat. Tarif B hat einmalig {fb} TL Aufnahmegebühr und kostet {mb} TL im Monat."),
      parts: [
        num(2, "TL", "fb + t * mb", ["{t} aylık B üyeliği toplam kaç TL'dir?", "What does plan B cost in total for {t} months, in TL?", "Was kostet Tarif B für {t} Monate insgesamt in TL?"],
          ["{fb} + {t} · {mb} = {=fb+t*mb} TL.", "{fb} + {t} · {mb} = {=fb+t*mb} TL.", "{fb} + {t} · {mb} = {=fb+t*mb} TL."]),
        num(2, "", "k", ["B üyeliği kaçıncı aydan itibaren A üyeliğinden daha ucuz olur?", "From which month on is plan B cheaper than plan A?", "Ab dem wievielten Monat ist Tarif B billiger als Tarif A?"],
          ["{fb} + {mb}x &lt; {ma}x ise {fark}x &gt; {fb}; en küçük tam x = {k}.", "{fb} + {mb}x &lt; {ma}x gives {fark}x &gt; {fb}; smallest integer x = {k}.", "{fb} + {mb}x &lt; {ma}x ergibt {fark}x &gt; {fb}; kleinstes ganzes x = {k}."]),
        num(2, "", "n", ["Bütçesi {but} TL olan biri A üyeliğiyle en çok kaç ay spor yapabilir?", "With a budget of {but} TL, for how many months at most can someone train on plan A?", "Wie viele Monate kann man mit {but} TL höchstens mit Tarif A trainieren?"],
          ["{ma}x ≤ {but} eşitsizliğinden en büyük tam x = {n}.", "{ma}x ≤ {but} gives the largest integer x = {n}.", "{ma}x ≤ {but} ergibt als größtes ganzes x = {n}."]),
        metin(["Üyelik süresine göre hangi üyeliğin seçilmesi gerektiğini gerekçesiyle yazınız.", "State, with reasons, which plan to choose depending on the length of membership.", "Begründe, welcher Tarif je nach Mitgliedsdauer zu wählen ist."],
          ["{k}. aydan kısa sürelerde A daha ucuz ya da eşittir; {k} ay ve daha uzun sürede B daha ucuzdur, çünkü her ay {fark} TL kazandırarak kayıt ücretini aşar.", "For fewer than {k} months A is cheaper or equal; from {k} months B is cheaper because the monthly saving of {fark} TL exceeds the joining fee.", "Unter {k} Monaten ist A billiger oder gleich; ab {k} Monaten ist B billiger, weil die Ersparnis von {fark} TL pro Monat die Gebühr übersteigt."],
          [["Kısa sürede A'nın uygun olduğunu söyler.", "Says A suits short memberships.", "Nennt A für kurze Dauer."], ["Uzun sürede B'nin uygun olduğunu söyler.", "Says B suits long memberships.", "Nennt B für lange Dauer."], ["Sınırı {k}. ay olarak gerekçelendirir.", "Justifies the boundary at month {k}.", "Begründet die Grenze bei Monat {k}."]]),
      ] },
    // k4: kibrit örüntüsü (altıgen zinciri)
    { vars: { a: { min: 6, max: 20 }, b: { min: 12, max: 30 }, M: { min: 90, max: 200 }, N: "5 * b + 1", en: "floor((M - 1) / 5)" }, where: ["a != b", "(M - 1) % 5 != 0"],
      text: gir("Kibrit çöpleriyle, komşu iki altıgenin bir kenarı ortak olacak biçimde yan yana altıgenler yapılmaktadır. Şekilde ilk üç adım gösterilmiştir; n. adımda n altıgen vardır.",
        "Hexagons are built side by side from matchsticks so that neighbouring hexagons share one side. The figure shows the first three steps; step n has n hexagons.",
        "Aus Streichhölzern werden Sechsecke nebeneinander gelegt, wobei benachbarte eine Seite teilen. Die Abbildung zeigt die ersten drei Schritte; Schritt n hat n Sechsecke."),
      parts: [
        num(2, "", "5 * a + 1", ["{a}. adımda kaç kibrit çöpü kullanılır?", "How many matchsticks does step {a} use?", "Wie viele Streichhölzer braucht Schritt {a}?"],
          ["İlk altıgen 6, sonraki her altıgen 5 çöp ister: 5n + 1. {a}. adım: {=5*a+1}.", "The first hexagon needs 6, each further one 5: 5n + 1. Step {a}: {=5*a+1}.", "Das erste Sechseck braucht 6, jedes weitere 5: 5n + 1. Schritt {a}: {=5*a+1}."]),
        num(2, "", "b", ["{N} kibrit çöpü kullanılan adımda kaç altıgen vardır?", "How many hexagons are there in the step that uses {N} matchsticks?", "Wie viele Sechsecke hat der Schritt mit {N} Streichhölzern?"],
          ["5n + 1 = {N} ise n = {b}.", "5n + 1 = {N} gives n = {b}.", "5n + 1 = {N} ergibt n = {b}."]),
        num(2, "", "M - 5 * en - 1", ["{M} çöple yapılabilecek en büyük adım yapıldığında kaç çöp artar?", "With {M} matchsticks the largest possible step is built. How many sticks remain?", "Mit {M} Hölzern wird der größtmögliche Schritt gebaut. Wie viele bleiben übrig?"],
          ["5n + 1 ≤ {M} ise en büyük n = {en}; artan {M} − {=5*en+1} = {=M-5*en-1}.", "5n + 1 ≤ {M} gives n = {en} at most; left over {M} − {=5*en+1} = {=M-5*en-1}.", "5n + 1 ≤ {M} ergibt höchstens n = {en}; Rest {M} − {=5*en+1} = {=M-5*en-1}."]),
        metin(["n. adımdaki çöp sayısının neden 5n + 1 olduğunu şekle dayanarak açıklayınız.", "Using the figure, explain why step n uses 5n + 1 matchsticks.", "Erkläre anhand der Abbildung, warum Schritt n 5n + 1 Hölzer braucht."],
          ["En soldaki 1 çöpten sonra her altıgen 5 yeni çöple tamamlanır; bu yüzden n altıgen için 5n + 1 çöp gerekir. Eş değer olarak 6n − (n − 1): ortak kenarlar bir kez sayılır.", "After the leftmost stick each hexagon is completed with 5 new sticks, so n hexagons need 5n + 1. Equivalently 6n − (n − 1): shared sides count once.", "Nach dem linken Holz wird jedes Sechseck mit 5 neuen ergänzt, also 5n + 1. Gleichwertig 6n − (n − 1): gemeinsame Seiten zählen einmal."],
          [["Her yeni altıgenin 5 çöp eklediğini belirtir.", "Says each new hexagon adds 5 sticks.", "Jedes neue Sechseck braucht 5 Hölzer."], ["Fazladan 1 çöpü (ilk kenar) açıklar.", "Explains the extra stick.", "Erklärt das zusätzliche Holz."], ["Genel ifadeyi 5n + 1 olarak gerekçelendirir.", "Justifies the general term 5n + 1.", "Begründet den Term 5n + 1."]]),
      ] },
    // k5: sıcaklık formülü
    { vars: { c: { values: [15, 20, 25, 30, 35, 40] }, c2: { values: [45, 55, 60, 65, 75, 80, 85, 90] }, t: { min: 4, max: 15 }, F2: "9 * c2 / 5 + 32", D: "32 + 4 * t" }, where: [],
      text: gir("Celsius (C) ile Fahrenheit (F) sıcaklıkları arasında F = 1,8 · C + 32 bağıntısı vardır (şekil).",
        "Temperatures in Celsius (C) and Fahrenheit (F) are related by F = 1.8 · C + 32 (figure).",
        "Celsius- (C) und Fahrenheit-Temperaturen (F) hängen durch F = 1,8 · C + 32 zusammen (Abbildung)."),
      parts: [
        num(2, "°F", "9 * c / 5 + 32", ["{c} °C kaç °F eder?", "How many °F is {c} °C?", "Wie viel °F sind {c} °C?"],
          ["1,8 · {c} + 32 = {=9*c/5+32} °F.", "1.8 · {c} + 32 = {=9*c/5+32} °F.", "1,8 · {c} + 32 = {=9*c/5+32} °F."]),
        num(2, "°C", "c2", ["{F2} °F kaç °C eder?", "How many °C is {F2} °F?", "Wie viel °C sind {F2} °F?"],
          ["C = ({F2} − 32) : 1,8 = {c2} °C.", "C = ({F2} − 32) : 1.8 = {c2} °C.", "C = ({F2} − 32) : 1,8 = {c2} °C."]),
        num(2, "°C", "5 * t", ["Fahrenheit değerinin, Celsius değerinden {D} fazla olduğu sıcaklık kaç °C'dir?", "At which temperature in °C does the Fahrenheit value exceed the Celsius value by {D}?", "Bei welcher Temperatur in °C ist der Fahrenheit-Wert um {D} größer als der Celsius-Wert?"],
          ["1,8C + 32 − C = {D} ise 0,8C = {=4*t} ve C = {=5*t}.", "1.8C + 32 − C = {D} gives 0.8C = {=4*t}, so C = {=5*t}.", "1,8C + 32 − C = {D} ergibt 0,8C = {=4*t}, also C = {=5*t}."]),
        metin(["Bağıntıdan C'yi F cinsinden nasıl elde edeceğinizi adım adım açıklayınız.", "Explain step by step how to express C in terms of F.", "Erkläre Schritt für Schritt, wie man C durch F ausdrückt."],
          ["Önce her iki taraftan 32 çıkarılır: F − 32 = 1,8C. Sonra iki taraf 1,8 ile bölünür: C = (F − 32) : 1,8.", "First subtract 32 from both sides: F − 32 = 1.8C. Then divide by 1.8: C = (F − 32) : 1.8.", "Zuerst auf beiden Seiten 32 subtrahieren: F − 32 = 1,8C. Dann durch 1,8 teilen: C = (F − 32) : 1,8."],
          [["Önce 32 çıkarır.", "Subtracts 32 first.", "Subtrahiert zuerst 32."], ["Sonra 1,8 ile böler.", "Then divides by 1.8.", "Teilt dann durch 1,8."], ["İşlem sırasının nedenini belirtir.", "Gives the reason for the order.", "Begründet die Reihenfolge."]]),
      ] },
  ];
  add({ id: "yazili-mat-9-cebir-model", type: "yazili", topic: "mat-cebir", level: 2, skills: ["model", "hesap", "gerekce"], ...PR[0], scenarios: [{}, ...PR.slice(1)] }, [
    (v, f) => { const s = f.svg(320, 204), x0 = 80, y0 = 30, w = 96, wa = 8 * v.a, hb = 8 * v.b;
      s.add(f.rect(x0, y0, w, w, "liq"), f.rect(x0 + w, y0, wa, w, "obj"), f.rect(x0, y0 + w, w, hb, "obj"), f.rect(x0 + w, y0 + w, wa, hb, "obj"));
      s.add(yaz(f, x0 + w / 2, y0 - 12, "x"), yaz(f, x0 + w + wa / 2, y0 - 12, v.a + " m"), yaz(f, x0 - 8, y0 + w / 2, "x", { a: "end" }), yaz(f, x0 - 8, y0 + w + hb / 2, v.b + " m", { a: "end" })); return s; },
    (v, f) => tablo(f, [[L(f, "yetişkin", "adult", "Erwachsene"), L(f, "çocuk", "child", "Kinder"), L(f, "tutar", "total", "Summe")], [v.p, v.q, v.T1 + " TL"], [v.r, v.s, v.T2 + " TL"]], [90, 90, 100]),
    (v, f) => tablo(f, [[L(f, "üyelik", "plan", "Tarif"), L(f, "kayıt", "joining", "Aufnahme"), L(f, "aylık", "monthly", "monatlich")], ["A", "0 TL", v.ma + " TL"], ["B", v.fb + " TL", v.mb + " TL"]], [80, 100, 100]),
    (v, f) => { const s = f.svg(320, 96), r = 17, h = r * Math.sqrt(3) / 2; let x = 14;
      [1, 2, 3].forEach((n) => { for (let i = 0; i < n; i++) { const cx = x + h + i * 2 * h, P = [[cx, 26], [cx + h, 26 + r / 2], [cx + h, 26 + 1.5 * r], [cx, 26 + 2 * r], [cx - h, 26 + 1.5 * r], [cx - h, 26 + r / 2]]; P.forEach((p, j) => { const q = P[(j + 1) % 6]; s.add(f.line(p[0], p[1], q[0], q[1], "ln thick")); }); }
        s.add(yaz(f, x + n * h, 80, n + ". " + L(f, "adım", "step", "Schritt"))); x += n * 2 * h + 34; }); return s; },
    (v, f) => { const s = f.svg(320, 190); [[96, "°C"], [224, "°F"]].forEach(([x, u]) => s.add(f.rect(x - 8, 20, 16, 128, "obj", 8), f.circle(x, 156, 15, "liq"), f.rect(x - 4, 80, 8, 68, "liq"), yaz(f, x, 184, u, { cls: "b", size: 15 })));
      s.add(yaz(f, 160, 40, "F = " + f.n(1.8) + " · C + 32", { cls: "b" })); return s; },
  ]);

  // ---------- 2) Zor: gerçek sayılar, iki adım ----------
  add({
    id: "mat-9-sayi-zor-uc", topic: "mat-sayilar", level: 3,
    // k1: iki karenin kenarları arasındaki tam sayılar
    ...K({ a: { min: 2, max: 5 }, b: { values: [2, 3, 5] }, c: { min: 3, max: 9 }, d: { values: [2, 3, 5, 7] }, P: "a * a * b", Q: "c * c * d", x: "floor(sqrt(Q)) - floor(sqrt(P))", d1: "x + 1", d2: "x - 1", d3: "Q - P", d4: "floor(sqrt(Q - P))" }, ["x >= 2", "Q <= 400"], "",
      T("Alanları {P} cm² ve {Q} cm² olan iki karenin kenar uzunlukları arasında (bu uzunluklar hariç) kaç tam sayı vardır?",
        "Two squares have areas {P} cm² and {Q} cm². How many integers lie strictly between their side lengths (in cm)?",
        "Zwei Quadrate haben die Flächen {P} cm² und {Q} cm². Wie viele ganze Zahlen liegen echt zwischen ihren Seitenlängen (in cm)?"),
      T(["Kenarlar √{P} = {a}√{b} ve √{Q} = {c}√{d} cm'dir.", "{=floor(sqrt(P))} &lt; √{P} &lt; {=floor(sqrt(P))+1} ve {=floor(sqrt(Q))} &lt; √{Q} &lt; {=floor(sqrt(Q))+1}.", "Aradaki tam sayılar {=floor(sqrt(P))+1} sayısından {=floor(sqrt(Q))} sayısına kadardır: {x} tane."],
        ["The sides are √{P} = {a}√{b} and √{Q} = {c}√{d} cm.", "{=floor(sqrt(P))} &lt; √{P} &lt; {=floor(sqrt(P))+1} and {=floor(sqrt(Q))} &lt; √{Q} &lt; {=floor(sqrt(Q))+1}.", "The integers from {=floor(sqrt(P))+1} to {=floor(sqrt(Q))}: {x} of them."],
        ["Die Seiten sind √{P} = {a}√{b} und √{Q} = {c}√{d} cm.", "{=floor(sqrt(P))} &lt; √{P} &lt; {=floor(sqrt(P))+1} und {=floor(sqrt(Q))} &lt; √{Q} &lt; {=floor(sqrt(Q))+1}.", "Die ganzen Zahlen von {=floor(sqrt(P))+1} bis {=floor(sqrt(Q))}: {x} Stück."])),
    scenarios: [
      {},
      // k2: aralıklarla 2x − y
      K({ a: { min: 1, max: 8 }, m: { min: 2, max: 7 }, c: { min: 1, max: 8 }, n: { min: 2, max: 9 }, b: "a + m", d: "c + n", x: "2 * m + n", d1: "2 * m + n + 1", d2: "2 * m + n - 1", d3: "abs(2 * m - n)", d4: "m + n" }, ["n != m", "n != 2 * m"], "",
        T("x ve y gerçek sayıları için x ∈ [{a}, {b}) ve y ∈ ({c}, {d}] olduğuna göre 2x − y ifadesi kaç farklı tam sayı değeri alabilir?",
          "For real numbers x in [{a}, {b}) and y in ({c}, {d}], how many different integer values can 2x − y take?",
          "Für reelle Zahlen x ∈ [{a}, {b}) und y ∈ ({c}, {d}]: Wie viele verschiedene ganzzahlige Werte kann 2x − y annehmen?"),
        T(["{=2*a} ≤ 2x &lt; {=2*b} ve −{d} ≤ −y &lt; −{c}.", "Toplanırsa {=2*a-d} ≤ 2x − y &lt; {=2*b-c}.", "Tam sayı sayısı {=2*b-c} − ({=2*a-d}) = {x}."],
          ["{=2*a} ≤ 2x &lt; {=2*b} and −{d} ≤ −y &lt; −{c}.", "Adding: {=2*a-d} ≤ 2x − y &lt; {=2*b-c}.", "Number of integers: {=2*b-c} − ({=2*a-d}) = {x}."],
          ["{=2*a} ≤ 2x &lt; {=2*b} und −{d} ≤ −y &lt; −{c}.", "Addiert: {=2*a-d} ≤ 2x − y &lt; {=2*b-c}.", "Anzahl ganzer Zahlen: {=2*b-c} − ({=2*a-d}) = {x}."])),
      // k3: devirli ondalık
      K({ m: { min: 1, max: 8 }, n: { min: 1, max: 8 }, P: "9 * m + n", g: "gcd(P, 90)", x: "(P + 90) / g", d1: "(10 * m + n + 100) / gcd(10 * m + n, 100)", d2: "(P + 99) / gcd(P, 99)", d3: "(10 * m + n + 99) / gcd(10 * m + n, 99)", d4: "(10 * m + n + 90) / gcd(10 * m + n, 90)" }, ["m != n"], "",
        T("Ondalık gösterimi 0,{m}{n}{n}{n}… olan (virgülden sonra {m} rakamından sonra {n} rakamı sonsuza kadar yinelenen) sayı sadeleşmiş p/q kesri biçiminde yazılıyor. p + q kaçtır?",
          "The number with decimal expansion 0.{m}{n}{n}{n}… (after the digit {m} the digit {n} repeats forever) is written as a fraction p/q in lowest terms. What is p + q?",
          "Die Zahl mit der Dezimaldarstellung 0,{m}{n}{n}{n}… (nach der Ziffer {m} wiederholt sich die Ziffer {n} unendlich) wird als gekürzter Bruch p/q geschrieben. Wie groß ist p + q?"),
        T(["100x − 10x = {=10*m+n} − {m} = {P}, yani x = {P}/90.", "Sadeleşince x = {=P/g}/{=90/g}.", "p + q = {x}."],
          ["100x − 10x = {=10*m+n} − {m} = {P}, so x = {P}/90.", "Reduced: x = {=P/g}/{=90/g}.", "p + q = {x}."],
          ["100x − 10x = {=10*m+n} − {m} = {P}, also x = {P}/90.", "Gekürzt: x = {=P/g}/{=90/g}.", "p + q = {x}."])),
      // k4: üslü denklem, bakteri
      K({ a: { min: 1, max: 9 }, b: { min: 3, max: 9 }, t: { values: [10, 15, 20, 30] }, k: "(3 * b - a) / 2", x: "k * t", d1: "(3 * b - a) * t", d2: "(b - a) * t", d3: "3 * b * t / 2", d4: "(8 * b - a) * t / 4" }, ["(3 * b - a) % 2 == 0", "b > a", "(3 * b * t) % 2 == 0", "(8 * b - a) % 4 == 0"], "dk",
        T("Başlangıçta 2<sup>{a}</sup> bakteri bulunan bir kültürde bakteri sayısı her {t} dakikada 4 katına çıkmaktadır. Bakteri sayısı kaç dakika sonra 8<sup>{b}</sup> olur?",
          "A culture starts with 2<sup>{a}</sup> bacteria and the number quadruples every {t} minutes. After how many minutes are there 8<sup>{b}</sup> bacteria?",
          "Eine Kultur beginnt mit 2<sup>{a}</sup> Bakterien; ihre Zahl vervierfacht sich alle {t} Minuten. Nach wie vielen Minuten sind es 8<sup>{b}</sup>?"),
        T(["k adet {t} dakikalık süre sonunda sayı 2<sup>{a}</sup> · 4<sup>k</sup> = 2<sup>{a} + 2k</sup> olur.", "8<sup>{b}</sup> = 2<sup>{=3*b}</sup> olduğundan {a} + 2k = {=3*b}, k = {k}.", "Süre {k} · {t} = {x} dk."],
          ["After k periods of {t} minutes the number is 2<sup>{a}</sup> · 4<sup>k</sup> = 2<sup>{a} + 2k</sup>.", "8<sup>{b}</sup> = 2<sup>{=3*b}</sup>, so {a} + 2k = {=3*b}, k = {k}.", "Time {k} · {t} = {x} min."],
          ["Nach k Zeiträumen zu {t} Minuten sind es 2<sup>{a}</sup> · 4<sup>k</sup> = 2<sup>{a} + 2k</sup>.", "8<sup>{b}</sup> = 2<sup>{=3*b}</sup>, also {a} + 2k = {=3*b}, k = {k}.", "Zeit {k} · {t} = {x} min."])),
      // k5: köklü uzaklık
      K({ a: { min: 1, max: 6 }, b: { min: 2, max: 7 }, m: { values: [2, 3, 5, 6, 7] }, P: "a * a * m", Q: "b * b * m", x: "floor((a + b) * sqrt(m))", d1: "floor(abs(b - a) * sqrt(m))", d2: "x + 1", d3: "floor(sqrt(P + Q))", d4: "floor(sqrt(P)) + floor(sqrt(Q))" }, ["a != b"], "",
        T("Sayı doğrusunda A noktası −√{P}, B noktası √{Q} sayısına karşılık gelmektedir (şekil). |AB| uzunluğu k ile k + 1 arasında olduğuna göre k tam sayısı kaçtır?",
          "On the number line point A is at −√{P} and point B at √{Q} (figure). The length AB lies between k and k + 1 for an integer k. What is k?",
          "Auf der Zahlengeraden liegt A bei −√{P}, B bei √{Q} (Abbildung). Die Länge AB liegt zwischen k und k + 1 (k ganzzahlig). Wie groß ist k?"),
        T(["|AB| = √{Q} + √{P} = {=a+b}√{m} = √{=(a+b)^2*m}.", "{=x^2} &lt; {=(a+b)^2*m} &lt; {=(x+1)^2} olduğundan {x} &lt; |AB| &lt; {=x+1}.", "k = {x}."],
          ["AB = √{Q} + √{P} = {=a+b}√{m} = √{=(a+b)^2*m}.", "{=x^2} &lt; {=(a+b)^2*m} &lt; {=(x+1)^2}, so {x} &lt; AB &lt; {=x+1}.", "k = {x}."],
          ["AB = √{Q} + √{P} = {=a+b}√{m} = √{=(a+b)^2*m}.", "{=x^2} &lt; {=(a+b)^2*m} &lt; {=(x+1)^2}, also {x} &lt; AB &lt; {=x+1}.", "k = {x}."])),
    ],
  }, [
    (v, f) => { const s = f.svg(320, 190), m = 140 / Math.sqrt(v.Q), k = Math.sqrt(v.P) * m, K2 = Math.sqrt(v.Q) * m; s.add(f.rect(40, 170 - k, k, k, "obj"), f.rect(280 - K2, 170 - K2, K2, K2, "liq"), f.rect(280 - K2, 170 - K2, K2, K2, "ln"));
      s.add(yaz(f, 40 + k / 2, 182, v.P + " cm²"), yaz(f, 280 - K2 / 2, 182, v.Q + " cm²")); return s; },
    (v, f) => { const s = f.svg(320, 130), hi = Math.max(v.b, v.d) + 1, X = (t) => 30 + (t / hi) * 270;
      [[34, "x", v.a, v.b, true], [96, "y", v.c, v.d, false]].forEach(([y, ad, p, q, sol]) => { s.add(f.arrow(16, y, 312, y, "ln", 7), f.line(X(p), y, X(q), y, "ln thick"), f.circle(X(p), y, 5, sol ? "dot" : "obj"), f.circle(X(q), y, 5, sol ? "obj" : "dot"), yaz(f, X(p), y + 18, String(p)), yaz(f, X(q), y + 18, String(q)), yaz(f, 12, y - 14, ad, { cls: "b" })); }); return s; },
    (v, f) => { const s = f.svg(320, 90), d = "0" + f.n(0.5).charAt(1); s.add(f.rect(60, 16, 200, 56, "obj", 10), yaz(f, 160, 44, d + v.m + v.n + v.n + v.n + "…", { size: 24, cls: "b" })); return s; },
    (v, f) => { const s = f.svg(320, 150); s.add(f.line(112, 16, 112, 56, "ln thick"), f.line(208, 16, 208, 56, "ln thick"), f.poly([[112, 56], [60, 130], [260, 130], [208, 56]], "liq"), f.line(112, 56, 60, 130, "ln thick"), f.line(208, 56, 260, 130, "ln thick"), f.line(60, 130, 260, 130, "ln thick"));
      [[130, 100], [160, 112], [188, 96], [150, 82], [204, 118], [104, 116]].forEach(([x, y]) => s.add(f.circle(x, y, 4, "dot"))); s.add(yaz(f, 160, 144, L(f, "her " + v.t + " dk: × 4", "every " + v.t + " min: × 4", "alle " + v.t + " min: × 4"))); return s; },
    (v, f) => { const s = f.svg(320, 90), p = Math.sqrt(v.P), q = Math.sqrt(v.Q), X = dogru(f, s, 46, -p - 2, q + 2, [[-p, "A"], [q, "B"]]); s.add(f.line(X(0), 40, X(0), 52, "ln"), yaz(f, X(0), 66, "0"), yaz(f, X(-p), 68, "−√" + v.P), yaz(f, X(q), 68, "√" + v.Q)); return s; },
  ]);

  // ---------- 3) Eşitsizlik yargıları ----------
  const sayiYaz = (t) => (t < 0 ? "−" + (-t) : String(t));
  const EY = [
    // k1: sayı doğrusunda aralık
    { vars: { ...FL, h: { min: 1, max: 6 }, q: { min: 2, max: 8 }, p: "0 - h", N: "if(s2 == 1, q - p, q - p + 1)", V: "if(s3 == 1, 2 * q - 1, 2 * q - 2)" }, where: [],
      text: yg("Şekildeki sayı doğrusunda bir K kümesi gösterilmiştir (dolu nokta kümeye dahil, boş nokta dahil değildir).", "A set K is shown on the number line (a filled dot belongs to the set, a hollow dot does not).", "Auf der Zahlengeraden ist eine Menge K dargestellt (ausgefüllter Punkt gehört dazu, leerer nicht)."),
      statements: Y3(T("K kümesi {if:s1 == 1|(−{h}, {q}]|[−{h}, {q})} aralığıdır.", "K is the interval {if:s1 == 1|(−{h}, {q}]|[−{h}, {q})}.", "K ist das Intervall {if:s1 == 1|(−{h}, {q}]|[−{h}, {q})}."), "s1 == 1",
        T("K kümesindeki tam sayıların sayısı {N} olur.", "K contains {N} integers.", "K enthält {N} ganze Zahlen."), "s2 == 1",
        T("K kümesindeki her x sayısı 2x − 1 ≤ {V} eşitsizliğini sağlar.", "Every x in K satisfies 2x − 1 ≤ {V}.", "Jedes x aus K erfüllt 2x − 1 ≤ {V}."), "s3 == 1"),
      steps: T(["Sol uç boş, sağ uç dolu: K = (−{h}, {q}].", "Tam sayılar {=1-h} ile {q} arasıdır: {=q+h} tane.", "x = {q} için 2x − 1 = {=2*q-1} en büyük değerdir."], ["Left end hollow, right end filled: K = (−{h}, {q}].", "Integers from {=1-h} to {q}: {=q+h}.", "At x = {q}, 2x − 1 = {=2*q-1} is the largest value."], ["Links offen, rechts geschlossen: K = (−{h}, {q}].", "Ganze Zahlen von {=1-h} bis {q}: {=q+h}.", "Bei x = {q} ist 2x − 1 = {=2*q-1} am größten."]) },
    // k2: çift eşitsizlik kartı
    { vars: { ...FL, c: { min: 2, max: 7 }, A: { min: 1, max: 6 }, w: { min: 2, max: 6 }, B: "A + w", Lo: "2 * A + c", Hi: "2 * B + c", u: "if(s1 == 1, A, Lo - c)", v2: "if(s1 == 1, B, Hi - c)", z: "if(s2 == 1, B, A)", en: "if(s3 == 1, A + 1, A)" }, where: [],
      text: yg("Şekildeki kartta bir çift eşitsizlik yazılıdır; x gerçek sayıdır.", "The card shows a double inequality; x is a real number.", "Die Karte zeigt eine Doppelungleichung; x ist eine reelle Zahl."),
      statements: Y3(T("Çözüm kümesi ({u}, {v2}] aralığıdır.", "The solution set is ({u}, {v2}].", "Die Lösungsmenge ist ({u}, {v2}]."), "s1 == 1",
        T("x = {z} sayısı eşitsizliği sağlar.", "x = {z} satisfies the inequality.", "x = {z} erfüllt die Ungleichung."), "s2 == 1",
        T("Eşitsizliği sağlayan en küçük tam sayı {en} olur.", "The smallest integer solution is {en}.", "Die kleinste ganzzahlige Lösung ist {en}."), "s3 == 1"),
      steps: T(["Her yandan {c} çıkarılır: {=2*A} &lt; 2x ≤ {=2*B}.", "2 ile bölünür: {A} &lt; x ≤ {B}.", "Uç {A} dahil değildir; en küçük tam sayı {=A+1}."], ["Subtract {c}: {=2*A} &lt; 2x ≤ {=2*B}.", "Divide by 2: {A} &lt; x ≤ {B}.", "{A} is excluded; the smallest integer is {=A+1}."], ["{c} subtrahieren: {=2*A} &lt; 2x ≤ {=2*B}.", "Durch 2 teilen: {A} &lt; x ≤ {B}.", "{A} gehört nicht dazu; kleinste ganze Zahl {=A+1}."]) },
    // k3: dengesiz terazi
    { vars: { ...FL, c: { min: 1, max: 2 }, g: { min: 2, max: 3 }, t: { min: 2, max: 7 }, b: { min: 1, max: 4 }, a: "c + g", d: "b + g * t", u: "if(s1 == 1, t, d - b)", wv: "if(s2 == 1, t + 1, t)" }, where: ["d - b != t"],
      text: yg("Şekildeki eşit kollu terazide sol kefe ağır basmaktadır; kutular özdeştir ve bir kutunun kütlesi x kg'dır.", "In the balance of the figure the left pan is heavier; the boxes are identical and each has mass x kg.", "Bei der Waage der Abbildung ist die linke Schale schwerer; die Kisten sind gleich und je x kg schwer."),
      statements: Y3(T("Bir kutunun kütlesi {u} kg değerinden büyüktür.", "Each box weighs more than {u} kg.", "Jede Kiste wiegt mehr als {u} kg."), "s1 == 1",
        T("Bir kutunun kütlesi {wv} kg olabilir.", "A box can weigh {wv} kg.", "Eine Kiste kann {wv} kg wiegen."), "s2 == 1",
        T("Her iki kefeden {c} kutu alınırsa {if:s3 == 1|sol kefe yine ağır basar|terazi dengeye gelir}.", "If {c} box(es) are removed from each pan, {if:s3 == 1|the left pan is still heavier|the balance becomes level}.", "Nimmt man je {c} Kiste(n) weg, {if:s3 == 1|bleibt die linke Schale schwerer|kommt die Waage ins Gleichgewicht}."), "s3 == 1"),
      steps: T(["Sol ağır: {a}x + {b} &gt; {if:c==1|x|{c}x} + {d}.", "{=a-c}x &gt; {=d-b} olduğundan x &gt; {t}.", "İki kefeden eşit kütle almak yönü değiştirmez."], ["Left heavier: {a}x + {b} &gt; {if:c==1|x|{c}x} + {d}.", "{=a-c}x &gt; {=d-b}, so x &gt; {t}.", "Removing equal masses keeps the direction."], ["Links schwerer: {a}x + {b} &gt; {if:c==1|x|{c}x} + {d}.", "{=a-c}x &gt; {=d-b}, also x &gt; {t}.", "Gleiche Massen wegnehmen ändert die Richtung nicht."]) },
    // k4: yük asansörü
    { vars: { ...FL, C: { values: [320, 400, 480, 500, 630] }, P: { values: [65, 70, 75, 80] }, m: { values: [15, 18, 20, 24, 25] }, n: "floor((C - P) / m)", n5: "floor((C - P) / (m + 5))", N: "if(s1 == 1, n, floor(C / m))", M: "if(s2 == 1, 2 * n, 2 * n + 1)", V: "if(s3 == 1, n5, n - 5)" }, where: ["floor(C / m) != n", "n - 5 != n5", "n > 5"],
      text: yg("Şekildeki yük asansörüne görevli her seferde kolilerle birlikte biner; kolilerin kütlesi eşittir.", "An attendant always rides in the goods lift of the figure with the boxes; all boxes have the same mass.", "Im Lastenaufzug der Abbildung fährt immer eine Begleitperson mit den Kisten; alle Kisten wiegen gleich viel."),
      statements: Y3(T("Bir seferde en çok {N} koli taşınabilir.", "At most {N} boxes can be carried in one trip.", "Pro Fahrt kann man höchstens {N} Kisten befördern."), "s1 == 1",
        T("İki seferde en çok {M} koli taşınabilir.", "At most {M} boxes can be carried in two trips.", "In zwei Fahrten kann man höchstens {M} Kisten befördern."), "s2 == 1",
        T("Her koli 5 kg daha ağır olsaydı bir seferde en çok {V} koli taşınırdı.", "If each box were 5 kg heavier, at most {V} boxes could be carried per trip.", "Wäre jede Kiste 5 kg schwerer, gingen höchstens {V} pro Fahrt."), "s3 == 1"),
      steps: T(["{P} + {m}k ≤ {C} eşitsizliğinden en büyük tam k = {n}.", "İki seferde 2 · {n} = {=2*n} koli.", "{P} + {=m+5}k ≤ {C} için en büyük tam k = {n5}."], ["{P} + {m}k ≤ {C} gives the largest integer k = {n}.", "Two trips: 2 · {n} = {=2*n}.", "{P} + {=m+5}k ≤ {C}: largest k = {n5}."], ["{P} + {m}k ≤ {C} ergibt das größte ganze k = {n}.", "Zwei Fahrten: 2 · {n} = {=2*n}.", "{P} + {=m+5}k ≤ {C}: größtes k = {n5}."]) },
    // k5: azalan doğrunun grafiği
    { vars: { ...FL, m: { min: 2, max: 4 }, r: { min: 3, max: 7 }, j: { min: 1, max: 2 }, n: "m * r", h: "m * (r - j)", mx: "if(s3 == 1, n, r)" }, where: ["j < r"],
      text: yg("Şekilde doğrusal f fonksiyonunun grafiği verilmiştir.", "The figure shows the graph of a linear function f.", "Die Abbildung zeigt den Graphen einer linearen Funktion f."),
      statements: Y3(T("f(x) &gt; 0 eşitsizliğinin çözümü x {if:s1 == 1|&lt;|&gt;} {r} olur.", "The solution of f(x) &gt; 0 is x {if:s1 == 1|&lt;|&gt;} {r}.", "Die Lösung von f(x) &gt; 0 ist x {if:s1 == 1|&lt;|&gt;} {r}."), "s1 == 1",
        T("f(x) ≤ {h} eşitsizliğinin çözümü x {if:s2 == 1|≥|≤} {j} olur.", "The solution of f(x) ≤ {h} is x {if:s2 == 1|≥|≤} {j}.", "Die Lösung von f(x) ≤ {h} ist x {if:s2 == 1|≥|≤} {j}."), "s2 == 1",
        T("[0, {r}] aralığında f fonksiyonunun en büyük değeri {mx} olur.", "On [0, {r}] the largest value of f is {mx}.", "Auf [0, {r}] ist der größte Wert von f gleich {mx}."), "s3 == 1"),
      steps: T(["f(x) = −{m}x + {n}; {r} noktasının solunda pozitiftir.", "−{m}x + {n} ≤ {h} ise x ≥ {j}.", "f azalan olduğundan en büyük değer f(0) = {n}."], ["f(x) = −{m}x + {n}; it is positive left of {r}.", "−{m}x + {n} ≤ {h} gives x ≥ {j}.", "f decreases, so the maximum is f(0) = {n}."], ["f(x) = −{m}x + {n}; links von {r} positiv.", "−{m}x + {n} ≤ {h} ergibt x ≥ {j}.", "f fällt, also ist das Maximum f(0) = {n}."]) },
  ];
  add({ id: "mat-9-esitsizlik-yargi", topic: "mat-cebir", level: 2, type: "statements", ...EY[0], scenarios: [{}, ...EY.slice(1)] }, [
    (v, f) => { const s = f.svg(320, 80), X = (t) => 36 + ((t + v.h) / (v.q + v.h)) * 248; s.add(f.arrow(12, 36, 312, 36, "ln", 7), f.line(X(v.p), 36, X(v.q), 36, "ln thick"), f.circle(X(v.p), 36, 6, "obj"), f.circle(X(v.q), 36, 6, "dot"));
      s.add(yaz(f, X(v.p), 60, sayiYaz(v.p)), yaz(f, X(v.q), 60, String(v.q)), f.line(X(0), 31, X(0), 41, "ln"), yaz(f, X(0), 18, "0")); return s; },
    (v, f) => { const s = f.svg(320, 80); s.add(f.rect(50, 14, 220, 52, "obj", 10), yaz(f, 160, 40, v.Lo + " < 2x + " + v.c + " ≤ " + v.Hi, { size: 18, cls: "b" })); return s; },
    (v, f) => { const s = f.svg(320, 170); s.add(f.line(60, 82, 260, 46, "ln thick"), f.poly([[160, 66], [142, 150], [178, 150]], "obj"), f.line(110, 150, 210, 150, "ln thick"));
      [[60, 82, v.a, v.b], [260, 46, v.c, v.d]].forEach(([x, y, k, kg]) => { s.add(f.line(x, y, x, y + 34, "ln"), f.line(x - 52, y + 34, x + 52, y + 34, "ln thick")); for (let i = 0; i < k; i++) s.add(f.rect(x - 52 + i * 14, y + 21, 12, 12, "liq"), f.rect(x - 52 + i * 14, y + 21, 12, 12, "ln"));
        s.add(f.rect(x + 20, y + 13, 34, 20, "obj", 4), yaz(f, x + 37, y + 23, kg + " kg", { size: 11 })); }); return s; },
    (v, f) => { const s = f.svg(320, 160); s.add(f.rect(40, 14, 110, 138, "ln"), f.kisi(70, 152, 70), f.rect(98, 122, 34, 30, "obj"), f.rect(98, 92, 34, 30, "obj"));
      s.add(yaz(f, 232, 40, L(f, "en çok " + v.C + " kg", "max " + v.C + " kg", "max. " + v.C + " kg"), { cls: "b" }), yaz(f, 232, 74, L(f, "görevli " + v.P + " kg", "attendant " + v.P + " kg", "Person " + v.P + " kg")), yaz(f, 232, 108, L(f, "1 koli " + v.m + " kg", "1 box " + v.m + " kg", "1 Kiste " + v.m + " kg"))); return s; },
    (v, f) => { const o = { x: 46, y: 28, w: 220, h: 130, xmax: v.r, ymax: v.n, xticks: [v.r], yticks: [v.n], pts: [[0, v.n], [v.r, 0]] };
      const s = f.svg(320, 180); s.add(f.graph(o), yaz(f, 46 + 220 * 0.45, 28 + 130 * 0.45 - 12, "y = f(x)", { a: "start", cls: "b" })); return s; },
  ]);
})();
