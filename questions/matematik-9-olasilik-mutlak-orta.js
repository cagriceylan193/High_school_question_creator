// MATEMATİK · 9. sınıf (#306): geometrik olasılık, mutlak değer modelleri ve açık uçlu katı cisim soruları. Her kalıpta
// 5 kurgu, her kurgunun kendi şekli (açık uçluda kendi parçaları) vardır. Tüm metinler bu proje için özgün yazılmıştır;
// tools/solvers-matematik-9-olasilik-mutlak-orta.js noktaları ızgaraya atarak ve değerleri deneyerek hesaplar.
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const distinct = (exprs) => {
    const out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(10000 * (${exprs[i]})) != round(10000 * (${exprs[j]}))`);
    return out;
  };
  const ANS = ["x", "d1", "d2", "d3", "d4"];
  const K = (vars, where, text, steps) => ({ vars, where: [...ANS.map((v) => `${v} > 0`), ...distinct(ANS), ...where], answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"], text, steps });
  const L = (f, tr, en, de) => f.t({ tr, en, de });
  const add = (t, figs) => { t.figure = figs[0]; (t.scenarios || []).forEach((sc, i) => { if (i) sc.figure = figs[i]; }); return QB.add({ subject: "matematik", grade: 9, ...t }); };
  const num = (points, unit, answer, text, solution) => ({ kind: "number", points, unit, answer, text: T(...text), solution: T(...solution), partial: undefined, model: undefined, rubric: undefined });
  const metin = (text, model, rubric) => ({ kind: "text", points: undefined, unit: undefined, answer: undefined, text: T(...text), solution: undefined, partial: undefined, model: T(...model), rubric: rubric.map((r) => ({ points: 1, text: T(...r) })) });

  // ---------- 7) Geometrik olasılık ----------
  add({
    id: "mat-9-olasilik-geometrik", topic: "mat-olasilik", level: 2, kesir: true,
    ...K({ c: { min: 8, max: 14 }, b: { min: 5, max: 11 }, a: { min: 2, max: 8 }, x: "(b * b - a * a) / (c * c)", d1: "b * b / (c * c)", d2: "(b - a) * (b - a) / (c * c)", d3: "a * a / (c * c)", d4: "(c * c - b * b) / (c * c)" }, ["a + 2 <= b", "b + 2 <= c"],
      T("Kare biçimli hedef tahtasının ortasında, aynı merkezli iki kare çizilmiştir; dıştan içe karelerin kenarları {c} dm, {b} dm ve {a} dm'dir. Tahtaya rastgele isabet eden bir okun ortadaki kare çerçevenin (boyalı kısım) içine gelme olasılığı kaçtır?",
        "A square target has two smaller squares with the same centre; from outside in the sides are {c} dm, {b} dm and {a} dm. What is the probability that a random hit lands in the middle square frame (shaded)?",
        "Eine quadratische Zielscheibe hat zwei kleinere Quadrate mit gleichem Mittelpunkt; Seiten von außen nach innen {c} dm, {b} dm, {a} dm. Wie wahrscheinlich trifft ein Zufallswurf den mittleren Rahmen (gefärbt)?"),
      T(["Boyalı alan {b}² − {a}² = {=b*b-a*a} dm².", "Tahtanın alanı {c}² = {=c*c} dm².", "Olasılık: {=b*b-a*a} / {=c*c} = {x:k}."],
        ["Shaded area {b}² − {a}² = {=b*b-a*a} dm².", "Board area {c}² = {=c*c} dm².", "Probability {=b*b-a*a} / {=c*c} = {x:k}."],
        ["Gefärbte Fläche {b}² − {a}² = {=b*b-a*a} dm².", "Scheibe {c}² = {=c*c} dm².", "Wahrscheinlichkeit {=b*b-a*a} / {=c*c} = {x:k}."])),
    scenarios: [
      {},
      K({ w: { min: 8, max: 16 }, p: { min: 3, max: 12 }, h: { min: 4, max: 8 }, x: "(2 * w - p) / (2 * w)", d1: "p / (2 * w)", d2: "p / w", d3: "(w - p) / w", d4: "1 / 2" }, ["p <= w - 2"],
        T("Kenarları {w} cm ve {h} cm olan dikdörtgenin alt kenarı üzerinde {p} cm'lik bir parça taban, üst kenarındaki bir nokta tepe olacak şekilde bir üçgen boyanmıştır. Dikdörtgenden rastgele seçilen bir noktanın boyalı olmayan bölgede olma olasılığı kaçtır?",
          "In a {w} cm by {h} cm rectangle a triangle is shaded: its base is a {p} cm piece of the bottom side and its apex is on the top side. What is the probability that a random point of the rectangle is unshaded?",
          "In einem Rechteck {w} cm × {h} cm ist ein Dreieck gefärbt: Grundseite ist ein {p} cm langes Stück der Unterseite, die Spitze liegt auf der Oberseite. Wie wahrscheinlich liegt ein Zufallspunkt im ungefärbten Teil?"),
        T(["Üçgenin yüksekliği dikdörtgenin yüksekliğine eşit: alanı ({p} · {h}) / 2.", "Dikdörtgene oranı {p} / {=2*w}.", "Boyasız olma olasılığı: 1 − {p}/{=2*w} = {x:k}."],
          ["The triangle has the rectangle's height: area ({p} · {h}) / 2.", "Its share is {p} / {=2*w}.", "Unshaded: 1 − {p}/{=2*w} = {x:k}."],
          ["Höhe wie das Rechteck: Fläche ({p} · {h}) / 2.", "Anteil {p} / {=2*w}.", "Ungefärbt: 1 − {p}/{=2*w} = {x:k}."])),
      K({ T: { values: [10, 12, 15, 20] }, w: { min: 1, max: 3 }, m: { min: 1, max: 6 }, x: "(w + m) / T", d1: "m / T", d2: "w / T", d3: "m / (T - w)", d4: "(T - w - m) / T" }, ["w + m < T - 1"],
        T("Bir durağa {T} dakikada bir gelen otobüs, durakta {w} dakika bekleyip ayrılıyor (şekil). Durağa rastgele bir anda gelen bir yolcunun, otobüsü durakta bulma ya da en çok {m} dakika bekleyip binme olasılığı kaçtır?",
          "A bus arrives every {T} minutes and waits {w} minutes at the stop (figure). A passenger arrives at a random moment. What is the probability that the bus is there or arrives within {m} minutes?",
          "Ein Bus kommt alle {T} Minuten und wartet {w} Minuten an der Haltestelle (Abbildung). Ein Fahrgast kommt zu einem zufälligen Zeitpunkt. Wie wahrscheinlich ist der Bus da oder kommt binnen {m} Minuten?"),
        T(["Uygun süre: otobüsün beklediği {w} dk ve gelişinden önceki {m} dk.", "Uygun toplam {=w+m} dakika, tüm durum {T} dakikadır.", "Olasılık: {=w+m} / {T} = {x:k}."],
          ["Favourable: the {w} min waiting and the {m} min before arrival.", "In total {=w+m} of {T} minutes.", "Probability {=w+m} / {T} = {x:k}."],
          ["Günstig: {w} min Wartezeit und {m} min davor.", "Zusammen {=w+m} von {T} Minuten.", "Wahrscheinlichkeit {=w+m} / {T} = {x:k}."])),
      K({ n: { min: 6, max: 20 }, d: { min: 1, max: 8 }, La: "10 * n", dd: "10 * d", x: "(La - 2 * dd) / La", d1: "(La - dd) / La", d2: "2 * dd / La", d3: "dd / La", d4: "(La - 2 * dd) / (La - dd)" }, ["2 * dd < La - 10", "dd * 4 != La"],
        T("{La} m uzunluğundaki bir köprünün üzerinde rastgele bir noktada bir lamba arızalanıyor. Arızalı lambanın köprünün iki ucundan da en az {dd} m uzakta olma olasılığı kaçtır?",
          "A lamp fails at a random point of a {La} m bridge. What is the probability that it is at least {dd} m from both ends?",
          "Auf einer {La} m langen Brücke fällt an zufälliger Stelle eine Lampe aus. Wie wahrscheinlich ist sie von beiden Enden mindestens {dd} m entfernt?"),
        T(["Uygun parça iki uçtan {dd} m çıkarılınca kalır: {La} − 2 · {dd} = {=La-2*dd} m.", "Olasılık: {=La-2*dd} / {La} = {x:k}."],
          ["Remove {dd} m at both ends: {La} − 2 · {dd} = {=La-2*dd} m remain.", "Probability {=La-2*dd} / {La} = {x:k}."],
          ["Je {dd} m an beiden Enden weg: {La} − 2 · {dd} = {=La-2*dd} m.", "Wahrscheinlichkeit {=La-2*dd} / {La} = {x:k}."])),
      K({ a: { min: 5, max: 9 }, b: { min: 2, max: 6 }, hh: { values: [2, 4] }, e: { min: 1, max: 2 }, A: "(a + b) * hh / 2", x: "(A - e * e) / 60", d1: "A / 60", d2: "(a * hh - e * e) / 60", d3: "e * e / 60", d4: "(2 * A - e * e) / 60" }, ["b < a", "A - e * e >= 3", "e < hh"],
        T("Bir harita 10 × 6 eş kareye ayrılmıştır. Yamuk biçimli parkın içinde kare biçimli bir gölet vardır (şekil). Haritadan rastgele seçilen bir noktanın parkta olup gölette olmama olasılığı kaçtır?",
          "A map is divided into 10 × 6 equal squares. A trapezium-shaped park contains a square pond (figure). What is the probability that a random point of the map lies in the park but not in the pond?",
          "Eine Karte ist in 10 × 6 gleiche Quadrate geteilt. Ein trapezförmiger Park enthält einen quadratischen Teich (Abbildung). Wie wahrscheinlich liegt ein Zufallspunkt im Park, aber nicht im Teich?"),
        T(["Park alanı: ({a} + {b}) · {hh} / 2 = {A} kare.", "Gölet {e} × {e} = {=e*e} kare; kalan {=A-e*e} kare.", "Olasılık: {=A-e*e} / 60 = {x:k}."],
          ["Park: ({a} + {b}) · {hh} / 2 = {A} squares.", "Pond {=e*e} squares; {=A-e*e} remain.", "Probability {=A-e*e} / 60 = {x:k}."],
          ["Park: ({a} + {b}) · {hh} / 2 = {A} Quadrate.", "Teich {=e*e}; es bleiben {=A-e*e}.", "Wahrscheinlichkeit {=A-e*e} / 60 = {x:k}."])),
    ],
  }, [
    (v, f) => { const k = 130 / v.c, s = f.svg(320, 222), c = 160, y = 75, q = (z, cls) => f.rect(c - (z * k) / 2, y - (z * k) / 2, z * k, z * k, cls);
      s.add(q(v.c, "obj"), q(v.b, "liq"), q(v.a, "obj"));
      [v.a, v.b, v.c].forEach((z, i) => s.add(f.dimH(c - (z * k) / 2, c + (z * k) / 2, 160 + i * 24, z + " dm", true)));
      return s; },
    (v, f) => { const k = Math.min(240 / v.w, 110 / v.h), s = f.svg(320, v.h * k + 50), x0 = 160 - (v.w * k) / 2, yb = v.h * k + 24, x1 = x0 + (1) * k;
      s.add(f.rect(x0, 24, v.w * k, v.h * k, "obj"), f.poly([[x1, yb], [x1 + v.p * k, yb], [x1 + (v.p * k) / 3, 24]], "liq"), f.text(x1 + (v.p * k) / 2, yb + 14, v.p + " cm", { size: 12 }), f.text(160, 11, v.w + " cm", { size: 12 }), f.text(x0 - 22, 24 + (v.h * k) / 2, v.h + " cm", { size: 12 }));
      return s; },
    (v, f) => { const s = f.svg(320, 92), k = 280 / v.T, X = (t) => 20 + t * k;
      s.add(f.line(20, 48, 300, 48, "ln"), f.rect(X(0), 34, v.w * k, 14, "liq"), f.rect(X(v.T) - 2, 34, 4, 14, "ln"), f.line(X(0), 30, X(0), 56, "ln"), f.line(X(v.T), 30, X(v.T), 56, "ln"));
      s.add(f.text(X(0) + 4, 20, L(f, "otobüs gelir", "bus arrives", "Bus kommt"), { size: 11, a: "start" }), f.text(X(v.T), 70, L(f, v.T + ". dk: yeni otobüs", "min " + v.T + ": next bus", "Min " + v.T + ": nächster"), { size: 11, a: "end" }), f.text(X(0), 70, "0", { size: 11 }), f.text(X(v.w / 2), 84, L(f, "bekler: " + v.w + " dk", "waits " + v.w + " min", "wartet " + v.w + " min"), { size: 11, a: "start" }));
      return s; },
    (v, f) => { const s = f.svg(320, 104), k = 280 / v.La;
      s.add(f.line(20, 46, 300, 46, "ln thick"), f.path("M20,46 Q90,86 160,46 Q230,86 300,46", "ln"), f.circle(20, 46, 4, "dot"), f.circle(300, 46, 4, "dot"), f.dimH(20, 300, 18, v.La + " m"), f.dimH(20, 20 + v.dd * k, 80, v.dd + " m", true), f.dimH(300 - v.dd * k, 300, 80, v.dd + " m", true));
      return s; },
    (v, f) => { const k = 28, s = f.svg(320, 6 * k + 14), X = (i) => 20 + i * k, Y = (j) => 6 + (6 - j) * k;
      const px = 1, py = 1, off = Math.floor((v.a - v.b) / 2);
      s.add(f.poly([[X(px), Y(py)], [X(px + v.a), Y(py)], [X(px + off + v.b), Y(py + v.hh)], [X(px + off), Y(py + v.hh)]], "liq"));
      s.add(f.rect(X(px + off + 0), Y(py + v.e), v.e * k, v.e * k, "obj"));
      for (let i = 0; i <= 10; i++) s.add(f.line(X(i), Y(0), X(i), Y(6), "grid"));
      for (let j = 0; j <= 6; j++) s.add(f.line(X(0), Y(j), X(10), Y(j), "grid"));
      s.add(f.text(X(px + off) + (v.e * k) / 2, Y(py + v.e / 2), L(f, "gölet", "pond", "Teich"), { size: 10, halo: true }), f.text(X(px + off + v.b) - 20, Y(py + v.hh) + 14, "park", { size: 11, cls: "b", halo: true }));
      return s; },
  ]);

  // ---------- 8) Mutlak değer modeli ----------
  add({
    id: "mat-9-mutlak-orta", topic: "mat-mutlak", level: 2,
    ...K({ h: { min: 2, max: 6 }, d: { min: 1, max: 3 }, r: { min: 2, max: 4 }, t: { min: 3, max: 9 }, T0: "h + d + r * t", x: "t", d1: "floor((T0 - h + d) / r) + 1", d2: "floor(T0 / r)", d3: "T0 - h - d", d4: "t + d" }, [],
      T("Bir soğuk hava dolabında sıcaklık T °C için |T − {h}| ≤ {d} olmalıdır. Dolap {T0} °C iken çalıştırılıyor ve sıcaklık dakikada {r} °C düşüyor (şekil). Sıcaklık kaç dakika sonra istenen aralığa ilk kez girer?",
        "In a cold store the temperature T °C must satisfy |T − {h}| ≤ {d}. It is switched on at {T0} °C and cools by {r} °C per minute (figure). After how many minutes does it first enter the range?",
        "In einem Kühlraum muss für die Temperatur T °C gelten |T − {h}| ≤ {d}. Er wird bei {T0} °C eingeschaltet und kühlt je Minute um {r} °C ab (Abbildung). Nach wie vielen Minuten ist er erstmals im Bereich?"),
      T(["|T − {h}| ≤ {d} ⇔ {=h-d} ≤ T ≤ {=h+d}.", "Aralığa üst sınırdan girilir: {T0} − {=h+d} = {=T0-h-d} °C düşmelidir.", "Süre: {=T0-h-d} / {r} = {x} dakika."],
        ["|T − {h}| ≤ {d} means {=h-d} ≤ T ≤ {=h+d}.", "Entry at the upper limit: {T0} − {=h+d} = {=T0-h-d} °C to drop.", "Time {=T0-h-d} / {r} = {x} minutes."],
        ["|T − {h}| ≤ {d} heißt {=h-d} ≤ T ≤ {=h+d}.", "Eintritt an der oberen Grenze: {=T0-h-d} °C Abkühlung.", "Zeit {=T0-h-d} / {r} = {x} Minuten."])),
    scenarios: [
      {},
      K({ a: { min: 2, max: 6 }, D: { min: 4, max: 14 }, b: { min: 1, max: 9 }, x: "a * D / 2", d1: "a * D", d2: "D / 2", d3: "D", d4: "a * D / 2 + b" }, ["a * D % 2 == 0", "D % 2 == 0"],
        T("c > 0 olmak üzere |{a}x − {b}| = c denkleminin iki kökü arasındaki uzaklık {D} birimdir (şekil). c kaçtır?",
          "For c > 0 the two roots of |{a}x − {b}| = c are {D} units apart (figure). What is c?",
          "Für c > 0 liegen die beiden Lösungen von |{a}x − {b}| = c genau {D} Einheiten auseinander (Abbildung). Wie groß ist c?"),
        T(["{a}x − {b} = c ya da {a}x − {b} = −c.", "Kökler (b + c) / {a} ve (b − c) / {a} biçimindedir; farkları 2c / {a}.", "2c / {a} = {D} → c = {x}."],
          ["{a}x − {b} = c or −c.", "The roots differ by 2c / {a}.", "2c / {a} = {D}, so c = {x}."],
          ["{a}x − {b} = c oder −c.", "Die Lösungen unterscheiden sich um 2c / {a}.", "2c / {a} = {D}, also c = {x}."])),
      K({ a: { min: 2, max: 20 }, t: { min: 2, max: 8 }, b: "a + 3 * t", x: "2 * a + 8 * t", d1: "a + 2 * t", d2: "a + 6 * t", d3: "4 * t", d4: "a + b" }, [],
        T("Düz bir yolda A durağı {a}. kilometrede, B durağı {b}. kilometrededir. A durağına uzaklığı B durağına uzaklığının 2 katı olan noktaların kilometre değerleri toplamı kaçtır?",
          "On a straight road stop A is at km {a} and stop B at km {b}. What is the sum of the km values of all points whose distance to A is twice their distance to B?",
          "An einer geraden Straße liegt A bei km {a}, B bei km {b}. Wie groß ist die Summe der Kilometerwerte aller Punkte, deren Abstand zu A doppelt so groß ist wie zu B?"),
        T(["|x − {a}| = 2 · |x − {b}|.", "A ile B arasında: x = {=a+2*t}; B'nin ötesinde: x = {=a+6*t}.", "Toplam {=a+2*t} + {=a+6*t} = {x}."],
          ["|x − {a}| = 2 · |x − {b}|.", "Between A and B: x = {=a+2*t}; beyond B: x = {=a+6*t}.", "Sum {=a+2*t} + {=a+6*t} = {x}."],
          ["|x − {a}| = 2 · |x − {b}|.", "Zwischen A und B: x = {=a+2*t}; jenseits von B: x = {=a+6*t}.", "Summe {=a+2*t} + {=a+6*t} = {x}."])),
      K({ n: { min: 80, max: 100 }, w: { min: 3, max: 8 }, v: { min: 3, max: 8 }, g: { min: 4, max: 14 }, f0: "10 * n", ww: "10 * w", vv: "10 * v", f1: "f0 + 10 * g", x: "10 * (w + v - g)", d1: "10 * (w + v)", d2: "10 * g", d3: "10 * (w + v + g)", d4: "20 * (w + v - g)" }, ["g < w + v", "g > w", "g > v"],
        T("Bir vericinin yayınladığı frekans f kHz için |f − {f0}| ≤ {ww}, başka bir vericinin ise |f − {f1}| ≤ {vv} eşitsizliğini sağlar (şekil). İki vericinin ortak frekans aralığının genişliği kaç kHz'dir?",
          "One transmitter uses frequencies f kHz with |f − {f0}| ≤ {ww}, another with |f − {f1}| ≤ {vv} (figure). How wide is their common frequency range, in kHz?",
          "Ein Sender nutzt Frequenzen f kHz mit |f − {f0}| ≤ {ww}, ein anderer mit |f − {f1}| ≤ {vv} (Abbildung). Wie breit ist der gemeinsame Bereich (kHz)?"),
        T(["İlk aralık [{=f0-ww}, {=f0+ww}], ikinci aralık [{=f1-vv}, {=f1+vv}].", "Ortak kısım [{=f1-vv}, {=f0+ww}].", "Genişlik: {=f0+ww} − {=f1-vv} = {x} kHz."],
          ["First [{=f0-ww}, {=f0+ww}], second [{=f1-vv}, {=f1+vv}].", "Common part [{=f1-vv}, {=f0+ww}].", "Width {=f0+ww} − {=f1-vv} = {x} kHz."],
          ["Erstes [{=f0-ww}, {=f0+ww}], zweites [{=f1-vv}, {=f1+vv}].", "Gemeinsam [{=f1-vv}, {=f0+ww}].", "Breite {=f0+ww} − {=f1-vv} = {x} kHz."])),
      K({ g: { values: [60, 70, 80, 90] }, e: { min: 2, max: 6 }, t: { min: 2, max: 5 }, x: "2 * e * t", d1: "e * t", d2: "g * t", d3: "2 * g * t", d4: "(g + e) * t" }, [],
        T("Bir kamyonun gerçek hızı v km/sa için |v − {g}| ≤ {e} olduğu biliniyor. Kamyon bu hızlardan biriyle {t} saat sabit hızla yol alıyor. Alabileceği en uzun yol en kısa yoldan kaç km fazladır?",
          "A truck's true speed v km/h satisfies |v − {g}| ≤ {e}. It drives for {t} hours at one constant such speed. How many km longer is the longest possible distance than the shortest?",
          "Für die wahre Geschwindigkeit v km/h eines LKW gilt |v − {g}| ≤ {e}. Er fährt {t} Stunden mit einer solchen konstanten Geschwindigkeit. Um wie viele km ist die längste mögliche Strecke länger als die kürzeste?"),
        T(["{=g-e} ≤ v ≤ {=g+e}.", "En uzun {=g+e} · {t} = {=(g+e)*t} km, en kısa {=g-e} · {t} = {=(g-e)*t} km.", "Fark: {x} km."],
          ["{=g-e} ≤ v ≤ {=g+e}.", "Longest {=(g+e)*t} km, shortest {=(g-e)*t} km.", "Difference {x} km."],
          ["{=g-e} ≤ v ≤ {=g+e}.", "Längste {=(g+e)*t} km, kürzeste {=(g-e)*t} km.", "Differenz {x} km."])),
    ],
  }, [
    (v, f) => { const s = f.svg(320, 110), X = (t) => 24 + (272 * t) / (v.T0 + 2);
      s.add(f.line(12, 62, 308, 62, "ln"), f.rect(X(v.h - v.d), 52, X(v.h + v.d) - X(v.h - v.d), 20, "liq"), f.circle(X(v.T0), 62, 5, "dot"), f.arrow(X(v.T0) - 6, 46, X(v.T0) - 56, 46, "ln", 8));
      s.add(f.text(X(v.h), 90, v.h + " ± " + v.d + " °C", { size: 12 }), f.text(X(v.T0), 90, v.T0 + " °C", { size: 12, cls: "b", a: "end" }), f.text(X(v.T0) - 30, 30, "−" + v.r + " °C/" + L(f, "dk", "min", "min"), { size: 12 }));
      return s; },
    (v, f) => { const s = f.svg(320, 96);
      s.add(f.line(16, 56, 304, 56, "ln"), f.circle(80, 56, 5, "dot"), f.circle(240, 56, 5, "dot"), f.dimH(80, 240, 28, v.D + L(f, " birim", " units", " Einheiten")), f.text(80, 78, "x₁", { size: 13 }), f.text(240, 78, "x₂", { size: 13 }), f.text(160, 78, "|" + v.a + "x − " + v.b + "| = c", { size: 12 }));
      return s; },
    (v, f) => { const s = f.svg(320, 80), X = (k) => 44 + (232 * (k - v.a)) / (v.b - v.a);
      s.add(f.line(12, 38, 308, 38, "ln thick"), f.circle(X(v.a), 38, 6, "dot"), f.circle(X(v.b), 38, 6, "dot"), f.text(X(v.a), 18, "A", { size: 14, cls: "b" }), f.text(X(v.b), 18, "B", { size: 14, cls: "b" }), f.text(X(v.a), 62, v.a + ". km", { size: 12 }), f.text(X(v.b), 62, v.b + ". km", { size: 12 }));
      return s; },
    (v, f) => { const lo = v.f0 - v.ww - 20, hi = v.f1 + v.vv + 20, s = f.svg(320, 104), X = (k) => 20 + (280 * (k - lo)) / (hi - lo);
      s.add(f.line(8, 72, 312, 72, "thin"));
      [[v.f0, v.ww, 46], [v.f1, v.vv, 24]].forEach(([c, r, y]) => s.add(f.line(X(c - r), y, X(c + r), y, "ln thick"), f.circle(X(c - r), y, 4, "dot"), f.circle(X(c + r), y, 4, "dot"), f.circle(X(c), y, 3, "obj")));
      s.add(f.line(X(v.f0), 50, X(v.f0), 76, "guide"), f.line(X(v.f1), 28, X(v.f1), 76, "guide"), f.text(X(v.f0), 88, f.n(v.f0), { size: 11 }), f.text(X(v.f1), 88, f.n(v.f1), { size: 11 }));
      return s; },
    (v, f) => { const s = f.svg(320, 104);
      s.add(f.line(8, 78, 312, 78, "ln"), f.rect(70, 34, 86, 36, "obj", 4), f.rect(156, 46, 34, 24, "liq", 4), f.circle(90, 74, 7, "dot"), f.circle(140, 74, 7, "dot"), f.circle(176, 74, 7, "dot"), f.arrow(204, 56, 260, 56, "ln", 8), f.text(232, 38, "v = " + v.g + " ± " + v.e, { size: 12 }), f.text(232, 72, "km/h", { size: 11 }));
      return s; },
  ]);

  // ---------- 9) Açık uçlu: katı cisimler ----------
  const SON = ["Aşağıdaki soruları cevaplayınız.", "Answer the questions below.", "Beantworte die folgenden Fragen."];
  const gir = (tr, en, de) => T(tr + " " + SON[0], en + " " + SON[1], de + " " + SON[2]);
  const rub = (tr, en, de) => [tr, en, de];
  // eğik görünüşlü kutu: ön yüz w × h, derinlik d (yarı ölçek), ölçüler gerçek orana göre
  const kutu = (f, v, o) => {
    const k = Math.min(190 / (o.w + 0.5 * o.d), 110 / (o.h + 0.35 * o.d)), W = o.w * k, H = o.h * k, dx = 0.5 * o.d * k, dy = 0.35 * o.d * k;
    const x0 = 160 - (W + dx) / 2, y0 = 14 + dy + H, s = f.svg(320, y0 + 30);
    s.add(f.poly([[x0, y0], [x0 + W, y0], [x0 + W, y0 - H], [x0, y0 - H]], "liq"), f.poly([[x0 + W, y0], [x0 + W + dx, y0 - dy], [x0 + W + dx, y0 - H - dy], [x0 + W, y0 - H]], "obj"), f.poly([[x0, y0 - H], [x0 + W, y0 - H], [x0 + W + dx, y0 - H - dy], [x0 + dx, y0 - H - dy]], o.acik ? "ln" : "obj"));
    s.add(f.text(x0 + W / 2, y0 + 16, o.w + " " + o.b, { size: 12 }), f.text(x0 - 26, y0 - H / 2, o.h + " " + o.b, { size: 12 }), f.text(x0 + W + dx / 2 + 24, y0 - dy / 2 + 6, o.d + " " + o.b, { size: 12 }));
    return s;
  };
  const akP = [
    num(1, "L", "a * b * h / 1000", ["Akvaryum ağzına kadar doldurulursa kaç litre su alır?", "How many litres does the tank hold when full?", "Wie viele Liter fasst das Becken randvoll?"], ["{a} · {b} · {h} = {=a*b*h} cm³ = {=a*b*h/1000} L.", "{a} · {b} · {h} = {=a*b*h} cm³ = {=a*b*h/1000} L.", "{a} · {b} · {h} = {=a*b*h} cm³ = {=a*b*h/1000} L."]),
    num(2, "cm²", "a * b + 2 * a * h + 2 * b * h", ["Üstü açık akvaryumun camlarının toplam alanı kaç cm²'dir?", "What is the total glass area of the open tank, in cm²?", "Wie groß ist die gesamte Glasfläche des oben offenen Beckens in cm²?"], ["Taban {a} · {b}, yan yüzler 2 · ({a} + {b}) · {h}: toplam {=a*b+2*a*h+2*b*h} cm².", "Base {a} · {b}, sides 2 · ({a} + {b}) · {h}: {=a*b+2*a*h+2*b*h} cm².", "Boden {a} · {b}, Seiten 2 · ({a} + {b}) · {h}: {=a*b+2*a*h+2*b*h} cm²."]),
    num(2, "cm", "h1", ["İçine {=a*b*h1/1000} L su konursa suyun yüksekliği kaç cm olur?", "If {=a*b*h1/1000} L of water are poured in, how high does the water stand, in cm?", "Wie hoch steht das Wasser bei {=a*b*h1/1000} L (cm)?"], ["{=a*b*h1} cm³ / ({a} · {b}) = {h1} cm.", "{=a*b*h1} cm³ / ({a} · {b}) = {h1} cm.", "{=a*b*h1} cm³ / ({a} · {b}) = {h1} cm."]),
    metin(["Bütün ayrıtlar 2 katına çıkarılırsa su hacminin ve cam alanının kaç katına çıkacağını nedeniyle açıklayınız.", "If all edges are doubled, explain by how much the volume and the glass area grow, and why.", "Werden alle Kanten verdoppelt: Erkläre, um welchen Faktor Volumen und Glasfläche wachsen und warum."],
      ["Hacim üç ayrıtın çarpımıdır: her biri 2 kat olunca 2³ = 8 kat. Cam alanı iki ayrıtın çarpımlarının toplamıdır: her çarpım 2² = 4 kat, toplam da 4 kat olur.", "Volume is a product of three edges: 2³ = 8 times. The area is a sum of products of two edges: 4 times.", "Das Volumen ist ein Produkt dreier Kanten: 2³ = 8-fach. Die Fläche ist eine Summe von Produkten zweier Kanten: 4-fach."],
      [rub("Hacmin 8 katına çıktığını üç boyutla gerekçelendirir.", "Justifies 8 times volume by three dimensions.", "Begründet 8-faches Volumen mit drei Dimensionen."), rub("Alanın 4 katına çıktığını iki boyutla gerekçelendirir.", "Justifies 4 times area by two dimensions.", "Begründet 4-fache Fläche mit zwei Dimensionen.")]),
  ];
  const sutP = [
    num(1, "cm³", "a * b * h", ["K kutusunun hacmi kaç cm³'tür?", "What is the volume of box K, in cm³?", "Wie groß ist das Volumen von Schachtel K in cm³?"], ["{a} · {b} · {h} = {=a*b*h} cm³.", "{a} · {b} · {h} = {=a*b*h} cm³.", "{a} · {b} · {h} = {=a*b*h} cm³."]),
    num(2, "cm²", "2 * (a * b + a * h + b * h)", ["K kutusunun yüzey alanı kaç cm²'dir?", "What is the surface area of box K, in cm²?", "Wie groß ist die Oberfläche von K in cm²?"], ["2 · ({a}·{b} + {a}·{h} + {b}·{h}) = {=2*(a*b+a*h+b*h)} cm².", "2 · ({a}·{b} + {a}·{h} + {b}·{h}) = {=2*(a*b+a*h+b*h)} cm².", "2 · ({a}·{b} + {a}·{h} + {b}·{h}) = {=2*(a*b+a*h+b*h)} cm²."]),
    num(2, "cm²", "2 * (2 * a * b + 2 * a * h / 2 + b * h / 2)", ["Tabanı {=2*a} cm × {b} cm ve yüksekliği {=h/2} cm olan L kutusunun yüzey alanı kaç cm²'dir?", "Box L has base {=2*a} cm × {b} cm and height {=h/2} cm. What is its surface area, in cm²?", "Schachtel L hat die Grundfläche {=2*a} cm × {b} cm und die Höhe {=h/2} cm. Wie groß ist ihre Oberfläche in cm²?"], ["2 · ({=2*a}·{b} + {=2*a}·{=h/2} + {b}·{=h/2}) = {=2*(2*a*b+a*h+b*h/2)} cm².", "2 · ({=2*a}·{b} + {=2*a}·{=h/2} + {b}·{=h/2}) = {=2*(2*a*b+a*h+b*h/2)} cm².", "2 · ({=2*a}·{b} + {=2*a}·{=h/2} + {b}·{=h/2}) = {=2*(2*a*b+a*h+b*h/2)} cm²."]),
    metin(["K ve L kutuları aynı miktarda süt alır mı? Hangisi için daha az karton gerekir? Gerekçenizle yazınız.", "Do K and L hold the same amount of milk? Which needs less cardboard? Justify.", "Fassen K und L gleich viel Milch? Welche braucht weniger Karton? Begründe."],
      ["İki kutunun hacmi {=a*b*h} cm³'tür: L'de taban iki katı, yükseklik yarısıdır. K'nin yüzey alanı {=2*(a*b+a*h+b*h)} cm², L'ninki {=2*(2*a*b+a*h+b*h/2)} cm²'dir; {if:b*h>2*a*b|L kutusu daha az karton ister.|{if:b*h<2*a*b|K kutusu daha az karton ister.|iki kutu aynı kartonu ister.}}", "Both volumes are {=a*b*h} cm³ (L doubles the base, halves the height). K: {=2*(a*b+a*h+b*h)} cm², L: {=2*(2*a*b+a*h+b*h/2)} cm²; {if:b*h>2*a*b|L needs less cardboard.|{if:b*h<2*a*b|K needs less cardboard.|both need the same.}}", "Beide Volumen sind {=a*b*h} cm³. K: {=2*(a*b+a*h+b*h)} cm², L: {=2*(2*a*b+a*h+b*h/2)} cm²; {if:b*h>2*a*b|L braucht weniger Karton.|{if:b*h<2*a*b|K braucht weniger Karton.|beide brauchen gleich viel.}}"],
      [rub("Hacimlerin eşit olduğunu gösterir.", "Shows the volumes are equal.", "Zeigt, dass die Volumen gleich sind."), rub("Yüzey alanlarını karşılaştırıp doğru karara varır.", "Compares surface areas and decides correctly.", "Vergleicht die Oberflächen und entscheidet richtig.")]),
  ];
  const silP = [
    num(1, "", "r * r * h", ["Deponun hacmi kπ m³ olduğuna göre k kaçtır?", "The volume of the tank is kπ m³. What is k?", "Das Tankvolumen ist kπ m³. Wie groß ist k?"], ["V = π · {r}² · {h} = {=r*r*h}π.", "V = π · {r}² · {h} = {=r*r*h}π.", "V = π · {r}² · {h} = {=r*r*h}π."]),
    num(2, "", "2 * r * h", ["Deponun yan yüzü boyanacaktır. Boyanacak alan kπ m² ise k kaçtır?", "The curved side will be painted. If the area is kπ m², what is k?", "Die Mantelfläche wird gestrichen. Ist sie kπ m², wie groß ist k?"], ["Yan alan = 2πrh = 2 · π · {r} · {h} = {=2*r*h}π.", "Lateral area 2πrh = {=2*r*h}π.", "Mantel 2πrh = {=2*r*h}π."]),
    num(2, "", "4 * r * r * h", ["Yarıçapı 2 katına çıkarılan, aynı yükseklikli yeni deponun hacmi kπ m³ ise k kaçtır?", "A new tank of the same height has twice the radius. Its volume is kπ m³; what is k?", "Ein neuer Tank gleicher Höhe hat den doppelten Radius. Volumen kπ m³: k?"], ["π · {=2*r}² · {h} = {=4*r*r*h}π.", "π · {=2*r}² · {h} = {=4*r*r*h}π.", "π · {=2*r}² · {h} = {=4*r*r*h}π."]),
    metin(["Yarıçap iki katına çıkınca hacim ile yan yüz alanı neden aynı oranda büyümez? Açıklayınız.", "Why do volume and lateral area not grow by the same factor when the radius doubles? Explain.", "Warum wachsen Volumen und Mantel beim Verdoppeln des Radius nicht im gleichen Verhältnis? Erkläre."],
      ["Hacim πr²h olup r² ile orantılıdır: 4 katına çıkar. Yan alan 2πrh olup r ile orantılıdır: 2 katına çıkar.", "Volume πr²h is proportional to r²: factor 4. Lateral area 2πrh is proportional to r: factor 2.", "Volumen πr²h ist proportional zu r²: Faktor 4. Mantel 2πrh ist proportional zu r: Faktor 2."],
      [rub("Hacmin r² ile orantılı olduğunu yazar.", "States volume is proportional to r².", "Nennt Volumen proportional zu r²."), rub("Yan alanın r ile orantılı olduğunu yazıp 4 ve 2 katı karşılaştırır.", "States area is proportional to r and compares 4 and 2.", "Nennt Mantel proportional zu r und vergleicht 4 und 2.")]),
  ];
  const sekP = [
    num(1, "", "m * n * p", ["Kutuya en çok kaç küp şeker sığar?", "At most how many sugar cubes fit in the box?", "Wie viele Zuckerwürfel passen höchstens hinein?"], ["{=m*s} / {s} = {m}, {=n*s} / {s} = {n}, {=p*s} / {s} = {p}; toplam {=m*n*p} küp.", "{m} · {n} · {p} = {=m*n*p} cubes.", "{m} · {n} · {p} = {=m*n*p} Würfel."]),
    num(2, "cm²", "2 * s * s * (m * n + m * p + n * p)", ["Kutunun yüzey alanı kaç cm²'dir?", "What is the surface area of the box, in cm²?", "Wie groß ist die Oberfläche der Schachtel in cm²?"], ["2 · ({=m*s}·{=n*s} + {=m*s}·{=p*s} + {=n*s}·{=p*s}) = {=2*s*s*(m*n+m*p+n*p)} cm².", "2 · ({=m*s}·{=n*s} + {=m*s}·{=p*s} + {=n*s}·{=p*s}) = {=2*s*s*(m*n+m*p+n*p)} cm².", "2 · ({=m*s}·{=n*s} + {=m*s}·{=p*s} + {=n*s}·{=p*s}) = {=2*s*s*(m*n+m*p+n*p)} cm²."]),
    num(2, "", "8 * m * n * p", ["Küplerin ayrıtı yarıya inseydi aynı kutuya kaç küp sığardı?", "If the cube edge were halved, how many cubes would fit in the same box?", "Wie viele Würfel passen hinein, wenn die Würfelkante halbiert wird?"], ["Her doğrultuda sayı 2 katına çıkar: 8 · {=m*n*p} = {=8*m*n*p}.", "Each direction doubles: 8 · {=m*n*p} = {=8*m*n*p}.", "Jede Richtung verdoppelt: 8 · {=m*n*p} = {=8*m*n*p}."]),
    metin(["Küp ayrıtı yarıya inince küplerin toplam hacmi ve toplam yüzey alanı nasıl değişir? Açıklayınız.", "How do the total volume and total surface area of the cubes change when the edge is halved? Explain.", "Wie ändern sich Gesamtvolumen und Gesamtoberfläche der Würfel bei halbierter Kante? Erkläre."],
      ["Toplam hacim kutuyu doldurduğu için aynı kalır. Bir küpün yüzeyi 1/4 olur, sayı 8 katına çıktığından toplam yüzey 8 · 1/4 = 2 katına çıkar.", "Total volume stays the same (the box is full). One cube's area becomes 1/4, there are 8 times as many, so the total area doubles.", "Gesamtvolumen bleibt gleich (Schachtel voll). Eine Würfeloberfläche wird 1/4, achtmal so viele: Gesamtoberfläche verdoppelt sich."],
      [rub("Toplam hacmin değişmediğini gerekçelendirir.", "Justifies unchanged total volume.", "Begründet gleiches Gesamtvolumen."), rub("Toplam yüzeyin 2 katına çıktığını hesapla gösterir.", "Shows by calculation the area doubles.", "Zeigt rechnerisch die Verdopplung der Fläche.")]),
  ];
  const cikP = [
    num(1, "cm³", "6 * k * k * Lp", ["Prizma biçimindeki paketin hacmi kaç cm³'tür?", "What is the volume of the prism-shaped pack, in cm³?", "Wie groß ist das Volumen der prismenförmigen Packung in cm³?"], ["Taban alanı ({=3*k} · {=4*k}) / 2 = {=6*k*k} cm²; hacim {=6*k*k} · {Lp} = {=6*k*k*Lp} cm³.", "Base area {=6*k*k} cm²; volume {=6*k*k} · {Lp} = {=6*k*k*Lp} cm³.", "Grundfläche {=6*k*k} cm²; Volumen {=6*k*k*Lp} cm³."]),
    num(2, "cm²", "12 * k * k + 12 * k * Lp", ["Paketin yüzey alanı kaç cm²'dir?", "What is the surface area of the pack, in cm²?", "Wie groß ist die Oberfläche der Packung in cm²?"], ["İki taban {=12*k*k}, üç dikdörtgen ({=3*k} + {=4*k} + {=5*k}) · {Lp} = {=12*k*Lp}; toplam {=12*k*k+12*k*Lp} cm².", "Two bases {=12*k*k}, three rectangles {=12*k*Lp}: {=12*k*k+12*k*Lp} cm².", "Zwei Grundflächen {=12*k*k}, drei Rechtecke {=12*k*Lp}: {=12*k*k+12*k*Lp} cm²."]),
    num(2, "cm³", "6 * k * k * Lp", ["Paket, ayrıtları {=3*k} cm, {=4*k} cm ve {Lp} cm olan bir dikdörtgenler prizması kutuya konursa kutuda kaç cm³ boş kalır?", "If the pack is put in a box {=3*k} cm × {=4*k} cm × {Lp} cm, how much space in cm³ stays empty?", "Steckt man die Packung in einen Quader {=3*k} cm × {=4*k} cm × {Lp} cm, wie viel Raum (cm³) bleibt leer?"], ["Kutu {=12*k*k*Lp} cm³; boşluk {=12*k*k*Lp} − {=6*k*k*Lp} = {=6*k*k*Lp} cm³.", "Box {=12*k*k*Lp} cm³; empty {=6*k*k*Lp} cm³.", "Quader {=12*k*k*Lp} cm³; leer {=6*k*k*Lp} cm³."]),
    metin(["Üçgen prizmanın, dikdörtgenler prizması kutunun yarısını doldurduğunu gerekçesiyle açıklayınız.", "Explain why the triangular prism fills exactly half of the rectangular box.", "Erkläre, warum das Dreiecksprisma genau den halben Quader füllt."],
      ["Kutunun tabanı dik kenarları {=3*k} ve {=4*k} cm olan dikdörtgendir; köşegen onu iki eş dik üçgene böler. Yükseklik aynı olduğundan her üçgen prizma kutunun yarısıdır.", "The box base is a rectangle with sides {=3*k} and {=4*k} cm; its diagonal cuts it into two congruent right triangles. With equal height each prism is half the box.", "Die Grundfläche ist ein Rechteck {=3*k} × {=4*k} cm; die Diagonale teilt es in zwei kongruente rechtwinklige Dreiecke. Bei gleicher Höhe ist jedes Prisma die Hälfte."],
      [rub("Dikdörtgen tabanın köşegenle iki eş dik üçgene bölündüğünü söyler.", "States the diagonal cuts the base into two congruent triangles.", "Sagt, dass die Diagonale zwei kongruente Dreiecke erzeugt."), rub("Aynı yükseklikten hacimlerin yarı olduğunu sonuçlandırır.", "Concludes half volume from equal height.", "Folgert aus gleicher Höhe das halbe Volumen.")]),
  ];
  const KUT = [
    { vars: { a: { values: [40, 50, 60, 80] }, b: { values: [20, 30, 40] }, h: { values: [30, 40, 50] }, h1: { values: [10, 15, 20, 25] } }, where: ["h1 < h"], parts: akP,
      text: gir("Cam bir akvaryum {a} cm × {b} cm taban ölçülerinde ve {h} cm yüksekliğindedir; üstü açıktır.", "A glass aquarium has a {a} cm × {b} cm base and height {h} cm; it is open at the top.", "Ein Glasaquarium hat die Grundfläche {a} cm × {b} cm und die Höhe {h} cm; oben ist es offen."),
      figure: (v, f) => kutu(f, v, { w: v.a, d: v.b, h: v.h, b: "cm", acik: true }) },
    { vars: { a: { min: 4, max: 9 }, b: { min: 5, max: 10 }, h: { values: [10, 12, 14, 16, 18, 20] } }, where: ["a != b", "b * h != 2 * a * b"], parts: sutP,
      text: gir("Bir süt firması taban ayrıtları {a} cm ve {b} cm, yüksekliği {h} cm olan K kutusunu kullanıyor (şekil).", "A dairy uses box K with base edges {a} cm and {b} cm and height {h} cm (figure).", "Eine Molkerei nutzt Schachtel K mit Grundkanten {a} cm, {b} cm und Höhe {h} cm (Abbildung)."),
      figure: (v, f) => kutu(f, v, { w: v.a, d: v.b, h: v.h, b: "cm" }) },
    { vars: { r: { min: 2, max: 9 }, h: { min: 3, max: 12 } }, where: ["r != 2", "r != h"], parts: silP,
      text: gir("Silindir biçimli bir su deposunun taban yarıçapı {r} m, yüksekliği {h} m'dir (şekil).", "A cylindrical water tank has radius {r} m and height {h} m (figure).", "Ein zylindrischer Wassertank hat Radius {r} m und Höhe {h} m (Abbildung)."),
      figure: (v, f) => { const k = Math.min(90 / v.r, 130 / v.h), R = v.r * k, H = v.h * k, s = f.svg(320, H + 60), cx = 160, t = 26, b = t + H;
        s.add(f.path(`M${cx - R},${t} L${cx - R},${b} A${R},${R * 0.28} 0 0 0 ${cx + R},${b} L${cx + R},${t}`, "liq"), f.path(`M${cx - R},${t} L${cx - R},${b} A${R},${R * 0.28} 0 0 0 ${cx + R},${b} L${cx + R},${t}`, "ln"), f.path(`M${cx - R},${t} A${R},${R * 0.28} 0 0 0 ${cx + R},${t} A${R},${R * 0.28} 0 0 0 ${cx - R},${t} Z`, "obj"), f.line(cx, t, cx + R, t, "ln"), f.text(cx + R / 2, t - 8, v.r + " m", { size: 12, halo: true }), f.text(cx - R - 24, t + H / 2, v.h + " m", { size: 12 }));
        return s; } },
    { vars: { s: { values: [2, 3] }, m: { min: 3, max: 8 }, n: { min: 2, max: 6 }, p: { min: 2, max: 4 } }, where: ["m > n"], parts: sekP,
      text: gir("Ayrıtı {s} cm olan küp şekerler, iç ölçüleri {=m*s} cm × {=n*s} cm × {=p*s} cm olan bir kutuya boşluksuz diziliyor (şekil).", "Sugar cubes of edge {s} cm are packed without gaps into a box {=m*s} cm × {=n*s} cm × {=p*s} cm (inside, figure).", "Zuckerwürfel mit Kante {s} cm werden lückenlos in eine Schachtel {=m*s} cm × {=n*s} cm × {=p*s} cm (innen) gepackt (Abbildung)."),
      figure: (v, f) => { const s = kutu(f, v, { w: v.m * v.s, d: v.n * v.s, h: v.p * v.s, b: "cm", acik: true }), c = Math.min(190 / (v.m * v.s + 0.5 * v.n * v.s), 110 / (v.p * v.s + 0.35 * v.n * v.s)) * v.s;
        s.add(f.rect(268, 14, c, c, "obj"), f.poly([[268, 14], [268 + c / 4, 14 - c / 6], [268 + c * 1.25, 14 - c / 6], [268 + c, 14]], "obj"), f.text(268 + c / 2, 14 + c + 13, v.s + " cm", { size: 12 }));
        return s; } },
    { vars: { k: { min: 1, max: 4 }, Lp: { min: 8, max: 20 } }, parts: cikP,
      text: gir("Bir çikolata paketi, tabanı dik kenarları {=3*k} cm ve {=4*k} cm, hipotenüsü {=5*k} cm olan dik üçgen, boyu {Lp} cm olan bir prizmadır (şekil).", "A chocolate pack is a prism of length {Lp} cm whose base is a right triangle with legs {=3*k} cm, {=4*k} cm and hypotenuse {=5*k} cm (figure).", "Eine Schokoladenpackung ist ein Prisma der Länge {Lp} cm; Grundfläche: rechtwinkliges Dreieck mit Katheten {=3*k} cm, {=4*k} cm, Hypotenuse {=5*k} cm (Abbildung)."),
      figure: (v, f) => { const k = 24, a = 4 * k, b = 3 * k, dx = Math.min(150, v.Lp * 8), dy = -dx * 0.25, x0 = 50, y0 = 140, s = f.svg(320, 180);
        s.add(f.poly([[x0, y0], [x0 + a, y0], [x0 + a + dx, y0 + dy], [x0 + dx, y0 + dy]], "obj"), f.poly([[x0 + a, y0], [x0 + a + dx, y0 + dy], [x0 + dx, y0 - b + dy], [x0, y0 - b]], "liq"), f.poly([[x0, y0], [x0 + a, y0], [x0, y0 - b]], "obj"), f.line(x0, y0 - b, x0 + dx, y0 - b + dy, "ln"), f.line(x0 + dx, y0 - b + dy, x0 + dx, y0 + dy, "ghost"));
        s.add(f.text(x0 + a / 2, y0 + 16, 4 * v.k + " cm", { size: 12 }), f.text(x0 - 22, y0 - b / 2, 3 * v.k + " cm", { size: 12 }), f.text(x0 + a / 2 + 20, y0 - b / 2 - 12, 5 * v.k + " cm", { size: 12, halo: true }), f.text(x0 + a + dx / 2 + 26, y0 + dy / 2 + 8, v.Lp + " cm", { size: 12 }));
        return s; } },
  ];
  QB.add({ id: "yazili-mat-9-kati-kutu", subject: "matematik", type: "yazili", grade: 9, level: 2, topic: "mat-kati", skills: ["model", "hesap", "gerekce"], parts: KUT[0].parts, scenarios: KUT });
})();
