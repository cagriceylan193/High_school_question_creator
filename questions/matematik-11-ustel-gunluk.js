// MATEMATİK · 11. sınıf üstel fonksiyonlarla günlük hayat: soğuma, hamur mayalanması, ilaç, ikinci el değer kaybı,
// perde, fotokopi, birikim, izlenme; açık uçlu (#305).
// Metinler ve şekiller bu proje için özgün yazılmıştır; her kurgu ayrı bir düzenektir. Cevapları
// tools/solvers-matematik-11-ustel-gunluk.js adım adım benzetme ve tarama ile bağımsız olarak bulur.
(function () {
  "use strict";
  const uc = (t) => ({ tr: t[0], en: t[1], de: t[2] });
  // adımlar: her öğe üç dilde ortak yazı ya da [tr, en, de]
  const adim = (a) => ({ tr: a.map((s) => (Array.isArray(s) ? s[0] : s)), en: a.map((s) => (Array.isArray(s) ? s[1] : s)), de: a.map((s) => (Array.isArray(s) ? s[2] : s)) });
  const ayri = (l) => l.flatMap((a, i) => l.slice(i + 1).map((b) => `round(1000 * (${a})) != round(1000 * (${b}))`));
  const uzak = (y, l) => l.map((d) => `abs((${d}) - (${y})) > 0.04 * abs(${y})`);
  const TAM = (e) => `abs((${e}) - round(${e})) < 0.000001`;
  // K(değişkenler, cevap, [4 çeldirici], koşullar, [tr, en, de], adımlar, ek)
  const K = (vars, y, ds, where, text, steps, ek = {}) => ({ vars: { ...vars, y }, where: [...where, "y > 0", ...ds.map((d) => `(${d}) > 0`), ...ds.map((d) => TAM(d)), ...ayri(["y", ...ds]), ...uzak("y", ds)], answer: "y", unit: "", decimals: 0, distractors: ds, text: uc(text), steps: adim(steps), figure: undefined, kesir: undefined, ...ek });
  // test kalıbı: 5 kurgu ayrı düzenek
  const kalip = (id, topic, grade, level, kurgular) => QB.add({ id, subject: "matematik", topic, grade, level, ...kurgular[0], scenarios: kurgular });
  // açık uçlu: madde(cevap, soru, çözüm)
  const M = (answer, text, sol, unit = ["", "", ""]) => ({ kind: "number", points: 3, unit, answer, decimals: 0, text: uc(text), solution: uc(Array.isArray(sol) ? sol : [sol, sol, sol]) });
  const SON = [" Aşağıdaki soruları cevaplayınız.", " Answer the questions below.", " Beantworte die folgenden Fragen."];
  const yazili = (id, topic, grade, level, kurgular) => QB.add({ id, subject: "matematik", topic, grade, level, type: "yazili", parts: kurgular[0].parts, scenarios: kurgular.map(({ text, ...k }) => ({ figure: undefined, ...k, text: uc(text.map((t, i) => t + SON[i])) })) });
  const v = (...values) => ({ values });
  const ar = (min, max) => ({ min, max });
  const dil = (f, tr, en, de) => f.t({ tr, en, de });
  const kutu = (f, s, x, y, w, h, t, cls = "ln") => { s.add(f.poly([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], cls)); if (t !== undefined) s.add(f.text(x + w / 2, y + h / 2, t, { size: 12 })); };
  // zaman çizgisi: eşit aralıklı işaretler; alt yazı (an), üst yazı (değer)
  const zaman = (f, p) => {
    const s = f.svg(300, 78), n = p.length, X = (i) => 30 + (240 * i) / (n - 1);
    s.add(f.arrow(12, 42, 292, 42, "thin", 7));
    p.forEach(([a, u], i) => s.add(f.dot(X(i), 42, 3.5), f.text(X(i), 62, a, { size: 12 }), f.text(X(i), 22, u, { size: 13 })));
    return s;
  };
  // pencere: camın önünde n perde katı; solda dış ışık, sağda iç ışık yazısı
  const perde = (f, katlar, sol, sag) => {
    const s = f.svg(300, 120);
    kutu(f, s, 96, 14, 16, 92); s.add(f.line(96, 60, 112, 60, "thin"));
    katlar.forEach((cls, i) => kutu(f, s, 126 + i * 15, 14, 8, 92, undefined, cls));
    s.add(f.text(48, 40, sol, { size: 13 }), f.arrow(20, 62, 90, 62, "thin", 7), f.arrow(134 + katlar.length * 15, 62, 178 + katlar.length * 15, 62, "thin", 7), f.text(160 + katlar.length * 15, 40, sag, { size: 13 }));
    return s;
  };
  // kâse: içinde hamur (yükseklik h), altında yazı
  const kase = (f, s, x, h, ad, alt2) => {
    s.add(f.poly([[x - 30, 66 - h], [x + 30, 66 - h], [x + 24, 66], [x - 24, 66]], "liq"), f.polyline([[x - 40, 22], [x - 24, 66], [x + 24, 66], [x + 40, 22]], "ln"), f.text(x, 82, ad, { size: 12 }));
    if (alt2 !== undefined) s.add(f.text(x, 99, alt2, { size: 12 }));
  };
  // eksenler: x ve y piksel bölgesi; eğri ve işaretler
  const duzlem = (f, ax, ay) => {
    const s = f.svg(300, 180);
    s.add(f.arrow(44, 150, 284, 150, "thin", 7), f.arrow(44, 150, 44, 16, "thin", 7), f.text(282, 166, ax, { size: 12, cls: "mut" }), f.text(52, 14, ay, { size: 12, cls: "mut", a: "start" }));
    return s;
  };
  const egri = (f, s, g, a, b, cls = "plot") => { const p = []; for (let i = 0; i <= 60; i++) { const x = a + ((b - a) * i) / 60; p.push([x, g(x)]); } s.add(f.polyline(p, cls)); };

  // ---------- 1) kolay ----------
  kalip("mat-11-ustel-gunluk-kolay", "mat-logaritma", 11, 1, [
    // 1: soğumada ikinci aralığın düşüşü
    K({ i: ar(1, 3), p: "pick(i, 2, 3, 4)", q: "pick(i, 3, 4, 5)", u: ar(2, 8), o: v(18, 20, 22, 24), d: v(4, 5, 10), A: "o + u * q * q", B: "o + u * p * q" }, "u * p * (q - p)", ["u * q * (q - p)", "u * p * q", "u * p * p", "u * (q - p)"], ["A <= 96", "A >= 55"],
      ["Sıcaklığı {o} °C olan bir odada bırakılan kahvenin oda sıcaklığından farkı, her {d} dakikada aynı sayıyla çarpılıyor. Kahve {A} °C'den ilk {d} dakikada {B} °C'ye iniyor. Sonraki {d} dakikada sıcaklığı kaç °C düşer?", "Coffee is left in a room at {o} °C. Its temperature difference from the room is multiplied by the same number every {d} minutes. In the first {d} minutes it cools from {A} °C to {B} °C. By how many °C does it drop in the next {d} minutes?", "Kaffee steht in einem Raum mit {o} °C. Sein Temperaturunterschied zum Raum wird alle {d} Minuten mit derselben Zahl multipliziert. In den ersten {d} Minuten kühlt er von {A} °C auf {B} °C ab. Um wie viel °C sinkt die Temperatur in den nächsten {d} Minuten?"],
      [["Başta fark {A} − {o} = {=A-o}, {d} dakika sonra {B} − {o} = {=B-o}", "The difference is {A} − {o} = {=A-o} at first and {B} − {o} = {=B-o} after {d} minutes", "Der Unterschied ist anfangs {A} − {o} = {=A-o} und nach {d} Minuten {B} − {o} = {=B-o}"],
        ["Her {d} dakikadaki çarpan {=B-o} / {=A-o} = {p}/{q}", "The factor per {d} minutes is {=B-o} / {=A-o} = {p}/{q}", "Der Faktor je {d} Minuten ist {=B-o} / {=A-o} = {p}/{q}"],
        ["Sonraki fark {=B-o} · {p}/{q} = {=u*p*p}; düşüş {=B-o} − {=u*p*p} = {y}", "The next difference is {=B-o} · {p}/{q} = {=u*p*p}; the drop is {=B-o} − {=u*p*p} = {y}", "Der nächste Unterschied ist {=B-o} · {p}/{q} = {=u*p*p}; der Abfall ist {=B-o} − {=u*p*p} = {y}"]],
      { figure: (u, f) => zaman(f, [["0 " + dil(f, "dk", "min", "min"), u.A + " °C"], [u.d + " " + dil(f, "dk", "min", "min"), u.B + " °C"], [2 * u.d + " " + dil(f, "dk", "min", "min"), "?"]]) }),
    // 2: aynı hamurdan farklı anlarda yoğrulan iki kâse
    K({ b: v(2, 3), d: v(20, 30, 40, 45), k: ar(2, 5), T: "k * d" }, "pow(b, k)", ["pow(b, k - 1)", "pow(b, k + 1)", "2 * k + 1", "3 * k"], ["T <= 180"],
      ["Bir fırıncı eşit miktarda iki hamur yoğuruyor; B hamurunu A hamurundan {T} dakika sonra yoğuruyor. Mayalanan hamurun hacmi her {d} dakikada {b} katına çıkıyor. İkisi de mayalanırken A hamurunun hacmi B hamurunun hacminin kaç katıdır?", "A baker makes two equal portions of dough; dough B is kneaded {T} minutes after dough A. While proving, the volume becomes {b} times as large every {d} minutes. While both are proving, how many times the volume of B is the volume of A?", "Ein Bäcker knetet zwei gleich große Teige; Teig B wird {T} Minuten nach Teig A geknetet. Beim Gehen wird das Volumen alle {d} Minuten {b}-mal so groß. Das Wievielfache des Volumens von B ist das Volumen von A, während beide gehen?"],
      [["B hamurunun yaşı t dakika ise A hamurununki t + {T} dakikadır", "If dough B is t minutes old, dough A is t + {T} minutes old", "Ist Teig B t Minuten alt, so ist Teig A t + {T} Minuten alt"],
        ["Hacimlerin oranı {b}<sup>(t + {T})/{d}</sup> : {b}<sup>t/{d}</sup> = {b}<sup>{T}/{d}</sup>", "The ratio of volumes is {b}<sup>(t + {T})/{d}</sup> : {b}<sup>t/{d}</sup> = {b}<sup>{T}/{d}</sup>", "Das Volumenverhältnis ist {b}<sup>(t + {T})/{d}</sup> : {b}<sup>t/{d}</sup> = {b}<sup>{T}/{d}</sup>"],
        "{b}<sup>{k}</sup> = {y}"],
      { figure: (u, f) => { const s = f.svg(300, 94); kase(f, s, 80, 36, "A"); kase(f, s, 220, 14, "B"); return s; } }),
    // 3: yarılanma süreleri farklı iki ilaç
    K({ i: ar(1, 6), h: "pick(i, 2, 3, 4, 2, 4, 6)", g: "pick(i, 4, 6, 12, 6, 8, 12)", m: ar(2, 3), D: v(200, 400, 500, 800), t: "m * pick(i, 4, 6, 12, 6, 8, 12)", e: "t / h - t / g" }, "pow(2, e)", ["pow(2, e - 1)", "pow(2, e + 1)", "pow(2, t / h)", "t / h + t / g"], [TAM("t / g"), TAM("t / h"), "t <= 36"],
      ["X ve Y ilaçlarının her birinden aynı anda {D} mg alınıyor. Vücuttaki X miktarı her {h} saatte, Y miktarı her {g} saatte yarıya iniyor. {t} saat sonra vücutta kalan Y miktarı, kalan X miktarının kaç katıdır (şekil temsilîdir)?", "{D} mg each of medicines X and Y are taken at the same time. The amount of X in the body halves every {h} hours, that of Y every {g} hours. After {t} hours, how many times the remaining amount of X is the remaining amount of Y (figure not to scale)?", "Von den Medikamenten X und Y werden gleichzeitig je {D} mg eingenommen. Die Menge von X im Körper halbiert sich alle {h} Stunden, die von Y alle {g} Stunden. Das Wievielfache der restlichen Menge X ist nach {t} Stunden die restliche Menge Y (Abbildung nicht maßstabsgetreu)?"],
      [["{t} saatte X {=t/h} kez, Y {=t/g} kez yarılanır", "In {t} hours X halves {=t/h} times and Y {=t/g} times", "In {t} Stunden halbiert sich X {=t/h}-mal und Y {=t/g}-mal"],
        "X: {D} · (1/2)<sup>{=t/h}</sup>, Y: {D} · (1/2)<sup>{=t/g}</sup>",
        "Y : X = 2<sup>{=t/h} − {=t/g}</sup> = 2<sup>{e}</sup> = {y}"],
      { figure: (u, f) => { const s = duzlem(f, "t", "mg"), Y = (T, x) => 150 - 110 * Math.pow(0.5, (x - 44) / T); egri(f, s, (x) => Y(45, x), 44, 250); egri(f, s, (x) => Y(110, x), 44, 250, "dash"); s.add(f.text(262, Y(45, 250) - 7, "X", { size: 13 }), f.text(262, Y(110, 250), "Y", { size: 13 }), f.text(36, 40, f.n(u.D), { size: 12, a: "end" })); return s; } }),
    // 4: ikinci el telefonun geriye doğru ilk fiyatı
    K({ i: ar(1, 2), p: "pick(i, 3, 4)", q: "pick(i, 4, 5)", n: ar(6, 24), u: "50 * n", A: "u * p * q", B: "u * p * p" }, "u * q * q", ["u * p * (q + p)", "u * q * (2 * q - p)", "2 * u * p * q", "u * p * q"], ["y <= 20000", "y >= 4000"],
      ["Bir cep telefonunun ikinci el değeri her yıl aynı sayıyla çarpılarak azalıyor. Değeri 1. yılın sonunda {A} TL, 2. yılın sonunda {B} TL olduğuna göre telefonun sıfır fiyatı kaç TL'dir?", "The second-hand value of a phone is multiplied by the same number each year. It is {A} TL after 1 year and {B} TL after 2 years. What was the price of the new phone in TL?", "Der Gebrauchtwert eines Handys wird jedes Jahr mit derselben Zahl multipliziert. Er beträgt nach 1 Jahr {A} TL und nach 2 Jahren {B} TL. Wie viele TL hat das neue Handy gekostet?"],
      [["Yıllık çarpan r = {B} / {A} = {p}/{q}", "The yearly factor is r = {B} / {A} = {p}/{q}", "Der jährliche Faktor ist r = {B} / {A} = {p}/{q}"],
        "V(1) = V(0) · r ⇒ V(0) = {A} : ({p}/{q})",
        "V(0) = {y} TL"],
      { figure: (u, f) => zaman(f, [["0", "?"], [dil(f, "1. yıl", "year 1", "Jahr 1"), u.A + " TL"], [dil(f, "2. yıl", "year 2", "Jahr 2"), u.B + " TL"]]) }),
    // 5: alanı yarıya indiren fotokopi
    K({ k: ar(2, 3), s: ar(2, 22), L: "s * pow(4, k)", n: "2 * k" }, "s * pow(2, k)", ["s", "s * pow(2, k + 1)", "s * pow(2, k) + s", "L - y"], ["L <= 960", "L >= 40"],
      ["Bir fotokopi makinesi her kopyada resmin alanını yarıya indiriyor; biçim değişmiyor. Uzun kenarı {L} mm olan bir resmin kopyası, sonra kopyanın kopyası alınarak toplam {n} kopyalama yapılıyor. Son kâğıtta resmin uzun kenarı kaç mm olur?", "A copier halves the area of a picture with every copy, keeping its shape. A picture with a long side of {L} mm is copied, then the copy is copied, and so on, {n} times in total. How long is the long side of the final picture in mm?", "Ein Kopierer halbiert bei jeder Kopie den Flächeninhalt eines Bildes; die Form bleibt gleich. Ein Bild mit der langen Seite {L} mm wird kopiert, dann die Kopie und so weiter, insgesamt {n}-mal. Wie viele mm ist die lange Seite am Ende?"],
      [["Alan yarıya inince uzunluklar (1/2)<sup>1/2</sup> ile çarpılır", "Halving the area multiplies lengths by (1/2)<sup>1/2</sup>", "Halbiert sich die Fläche, werden Längen mit (1/2)<sup>1/2</sup> multipliziert"],
        "((1/2)<sup>1/2</sup>)<sup>{n}</sup> = (1/2)<sup>{k}</sup>",
        "{L} · (1/2)<sup>{k}</sup> = {y} mm"],
      { figure: (u, f) => { const s = f.svg(300, 112); let x = 14; [[104, 70], [74, 50], [52, 35]].forEach(([w, h], i) => { kutu(f, s, x, 82 - h, w, h, undefined, "liq"); if (i === 0) s.add(f.text(x + w / 2, 98, f.n(u.L) + " mm", { size: 12 })); x += w + 20; if (i < 2) s.add(f.arrow(x - 18, 62, x - 3, 62, "thin", 6)); }); s.add(f.text(x + 4, 62, "…", { size: 15, a: "start" })); return s; } }),
  ]);

  // ---------- 2) orta ----------
  kalip("mat-11-ustel-gunluk-orta", "mat-logaritma", 11, 2, [
    // 1: üç ölçümden oda sıcaklığı
    K({ i: ar(1, 3), p: "pick(i, 1, 2, 3)", q: "pick(i, 2, 3, 4)", u: ar(3, 20), d: v(5, 10, 15), o: ar(15, 25), A: "o + u * q * q", B: "o + u * p * q", C: "o + u * p * p" }, "o", ["C - (A - B)", "u * p * (q - p)", "u * p * p", "u * p * q"], ["A <= 96", "A >= 55", "B - C >= 2"],
      ["Bir fincan sütlü kahvenin sıcaklığı ile oda sıcaklığı arasındaki fark her {d} dakikada aynı sayıyla çarpılıyor. Kahve başta {A} °C, {d} dakika sonra {B} °C, {=2*d} dakika sonra {C} °C ölçülüyor. Oda sıcaklığı kaç °C'dir?", "The difference between the temperature of a cup of coffee and the room temperature is multiplied by the same number every {d} minutes. The coffee measures {A} °C at first, {B} °C after {d} minutes and {C} °C after {=2*d} minutes. What is the room temperature in °C?", "Der Unterschied zwischen der Temperatur einer Tasse Kaffee und der Raumtemperatur wird alle {d} Minuten mit derselben Zahl multipliziert. Der Kaffee hat anfangs {A} °C, nach {d} Minuten {B} °C und nach {=2*d} Minuten {C} °C. Wie hoch ist die Raumtemperatur in °C?"],
      [["Oda sıcaklığı s olsun; farklar {A} − s, {B} − s, {C} − s", "Let s be the room temperature; the differences are {A} − s, {B} − s, {C} − s", "Sei s die Raumtemperatur; die Unterschiede sind {A} − s, {B} − s, {C} − s"],
        ["Ardışık ölçümler arasındaki düşüşler de aynı çarpanla küçülür: r = ({B} − {C}) / ({A} − {B}) = {p}/{q}", "The drops between readings shrink by the same factor: r = ({B} − {C}) / ({A} − {B}) = {p}/{q}", "Auch die Abnahmen zwischen den Messungen schrumpfen mit demselben Faktor: r = ({B} − {C}) / ({A} − {B}) = {p}/{q}"],
        "({B} − s) = ({A} − s) · {p}/{q} ⇒ s = {y}"],
      { figure: (u, f) => zaman(f, [["0", u.A + " °C"], [u.d + " " + dil(f, "dk", "min", "min"), u.B + " °C"], [2 * u.d + " " + dil(f, "dk", "min", "min"), u.C + " °C"]]) }),
    // 2: fon ve tül perdelerin eşdeğeri
    K({ b: v(2, 3), j: ar(2, 3), m: ar(2, 4), n: ar(1, 4), Q: "pow(b, j)" }, "j * m + n", ["m + n", "j * (m + n)", "j * m", "y + j"], [],
      ["Bir tül perde katı gelen ışığın 1/{b} kadarını, bir fon perde katı ise 1/{Q} kadarını geçiriyor. Pencerede {m} kat fon ve {n} kat tül vardır. Aynı miktarda ışık, yalnız tül kullanılarak kaç katla elde edilir?", "One layer of sheer curtain lets 1/{b} of the light through, one layer of heavy curtain 1/{Q}. A window has {m} heavy layers and {n} sheer {if:n == 1|layer|layers}. How many sheer layers alone let the same amount of light through?", "Eine Lage Store lässt 1/{b} des Lichts durch, eine Lage Vorhang 1/{Q}. An einem Fenster hängen {m} Lagen Vorhang und {n} {if:n == 1|Lage|Lagen} Store. Wie viele Lagen Store allein lassen gleich viel Licht durch?"],
      [["Toplam geçirme oranı (1/{Q})<sup>{m}</sup> · (1/{b})<sup>{n}</sup>", "The total transmission is (1/{Q})<sup>{m}</sup> · (1/{b})<sup>{n}</sup>", "Der gesamte Durchlass ist (1/{Q})<sup>{m}</sup> · (1/{b})<sup>{n}</sup>"],
        "1/{Q} = (1/{b})<sup>{j}</sup> ⇒ (1/{b})<sup>{=j*m} + {n}</sup>",
        "(1/{b})<sup>x</sup> = (1/{b})<sup>{y}</sup> ⇒ x = {y}"],
      { figure: (u, f) => perde(f, [...Array(u.m).fill("liq"), ...Array(u.n).fill("ln")], "100 %", "?") }),
    // 3: iki dozun etki sürelerinden etki eşiği
    K({ E: v(40, 50, 100, 200), k: ar(2, 3), m: ar(1, 3), h: ar(2, 8), D: "E * pow(2, k)", F: "E * pow(2, k + m)", a: "k * h", c: "(k + m) * h" }, "E", ["E / 2", "2 * E", "D", "D + E"], [],
      ["Vücuttaki bir ilacın miktarı sabit bir sürede yarıya iniyor; miktar belirli bir eşiğin altına inince ilaç etkisini yitiriyor. {D} mg alınınca etki {a} saat, {F} mg alınınca {c} saat sürüyor. Etki eşiği kaç mg'dır (şekil temsilîdir)?", "The amount of a medicine in the body halves in a fixed time; once the amount falls below a threshold the medicine stops working. A dose of {D} mg works for {a} hours, a dose of {F} mg for {c} hours. What is the threshold in mg (figure not to scale)?", "Die Menge eines Medikaments im Körper halbiert sich in einer festen Zeit; fällt sie unter eine Schwelle, wirkt es nicht mehr. Eine Dosis von {D} mg wirkt {a} Stunden, eine Dosis von {F} mg {c} Stunden. Wie groß ist die Schwelle in mg (Abbildung nicht maßstabsgetreu)?"],
      [["{F} / {D} = {=pow(2,m)} = 2<sup>{m}</sup>: büyük doz {m} yarılanma süresi fazla etki eder", "{F} / {D} = {=pow(2,m)} = 2<sup>{m}</sup>: the larger dose lasts {m} half-lives longer", "{F} / {D} = {=pow(2,m)} = 2<sup>{m}</sup>: die größere Dosis wirkt {m} Halbwertszeiten länger"],
        ["Yarılanma süresi ({c} − {a}) / {m} = {h} saat", "The half-life is ({c} − {a}) / {m} = {h} hours", "Die Halbwertszeit ist ({c} − {a}) / {m} = {h} Stunden"],
        ["{D} mg, {a} saatte {=a/h} kez yarılanır: {D} / 2<sup>{k}</sup> = {y}", "{D} mg halves {=a/h} times in {a} hours: {D} / 2<sup>{k}</sup> = {y}", "{D} mg halbieren sich in {a} Stunden {=a/h}-mal: {D} / 2<sup>{k}</sup> = {y}"]],
      { figure: (u, f) => { const s = duzlem(f, "t", "mg"), Y = (A, x) => 150 - A * Math.pow(0.5, (x - 44) / 55); egri(f, s, (x) => Y(55, x), 44, 154); egri(f, s, (x) => Y(110, x), 44, 209, "dash"); s.add(f.line(44, 136.25, 270, 136.25, "thin"), f.text(270, 124, dil(f, "eşik", "threshold", "Schwelle"), { size: 12, a: "end" }), f.text(36, 95, f.n(u.D), { size: 12, a: "end" }), f.text(36, 40, f.n(u.F), { size: 12, a: "end" }), f.dot(154, 136.25, 3), f.dot(209, 136.25, 3), f.text(154, 165, f.n(u.a), { size: 12 }), f.text(209, 165, f.n(u.c), { size: 12 })); return s; } }),
    // 4: mayalanmada iki ölçümden başlangıç hacmi
    K({ d: v(20, 30, 40), k: ar(1, 3), j: ar(2, 3), n: ar(3, 12), V0: "50 * n", t1: "k * d", t2: "(k + j) * d", A: "50 * n * pow(2, k)", B: "50 * n * pow(2, k + j)" }, "V0", ["2 * V0", "V0 / 2", "4 * V0", "B - A"], ["B <= 12000"],
      ["Mayalanan bir hamurun hacmi, eşit sürelerde iki katına çıkıyor. Hacim {t1}. dakikada {A} cm³, {t2}. dakikada {B} cm³ ölçülüyor. Hamurun başlangıçtaki hacmi kaç cm³'tür?", "The volume of a proving dough doubles in equal time intervals. It is {A} cm³ after {t1} minutes and {B} cm³ after {t2} minutes. What was the initial volume in cm³?", "Das Volumen eines gehenden Teigs verdoppelt sich in gleichen Zeitabständen. Nach {t1} Minuten beträgt es {A} cm³, nach {t2} Minuten {B} cm³. Wie groß war das Anfangsvolumen in cm³?"],
      [["{B} / {A} = {=B/A} = 2<sup>{j}</sup>: {=t2-t1} dakikada {j} kez iki katına çıkar, yani süre {d} dakikadır", "{B} / {A} = {=B/A} = 2<sup>{j}</sup>: it doubles {j} times in {=t2-t1} minutes, so the doubling time is {d} minutes", "{B} / {A} = {=B/A} = 2<sup>{j}</sup>: in {=t2-t1} Minuten verdoppelt es sich {j}-mal, also in je {d} Minuten"],
        ["{t1} dakikada iki katına çıkma sayısı {t1} / {d} = {k}", "The number of doublings in {t1} minutes is {t1} / {d} = {k}", "In {t1} Minuten gibt es {t1} / {d} = {k} Verdopplungen"],
        "V(0) = {A} / 2<sup>{k}</sup> = {y} cm³"],
      { figure: (u, f) => { const s = f.svg(300, 112); kase(f, s, 80, 20, u.t1 + " " + dil(f, "dk", "min", "min"), u.A + " cm³"); kase(f, s, 220, 40, u.t2 + " " + dil(f, "dk", "min", "min"), u.B + " cm³"); return s; } }),
    // 5: iki birikimin oranı
    K({ i: ar(1, 5), a: "pick(i, 4, 6, 6, 8, 4)", b: "pick(i, 6, 9, 8, 12, 5)", L: "pick(i, 12, 18, 24, 24, 20)", k: ar(1, 2), P: v(1000, 2000, 5000, 8000) }, "k * L", ["k * (b - a)", "k * a", "k * b", "k * (a + b)"], ["k * L <= 40"],
      ["Kardeşlerden her biri {P} TL yatırıyor. Ece'nin parası her {a} yılda, Can'ın parası her {b} yılda iki katına çıkıyor. Kaç yıl sonra Ece'nin birikimi Can'ınkinin {=pow(2,k)} katı olur (şekil temsilîdir)?", "Two siblings invest {P} TL each. Ece's money doubles every {a} years, Can's every {b} years. After how many years are Ece's savings {=pow(2,k)} times Can's (figure not to scale)?", "Zwei Geschwister legen je {P} TL an. Eces Geld verdoppelt sich alle {a} Jahre, Cans alle {b} Jahre. Nach wie vielen Jahren ist Eces Guthaben {=pow(2,k)}-mal so groß wie Cans (Abbildung nicht maßstabsgetreu)?"],
      [["t yıl sonra: Ece {P} · 2<sup>t/{a}</sup>, Can {P} · 2<sup>t/{b}</sup>", "After t years: Ece {P} · 2<sup>t/{a}</sup>, Can {P} · 2<sup>t/{b}</sup>", "Nach t Jahren: Ece {P} · 2<sup>t/{a}</sup>, Can {P} · 2<sup>t/{b}</sup>"],
        "2<sup>t/{a} − t/{b}</sup> = 2<sup>{k}</sup> ⇒ t/{a} − t/{b} = {k}",
        "t = {k} · {a} · {b} / ({b} − {a}) = {y}"],
      { figure: (u, f) => { const s = duzlem(f, "t", "TL"); egri(f, s, (x) => 150 - 22 * Math.pow(2, (x - 44) / 90), 44, 250); egri(f, s, (x) => 150 - 22 * Math.pow(2, (x - 44) / 160), 44, 250, "dash"); s.add(f.text(270, 150 - 22 * Math.pow(2, 206 / 90), "Ece", { size: 12 }), f.text(270, 150 - 22 * Math.pow(2, 206 / 160), "Can", { size: 12 }), f.text(36, 128, f.n(u.P), { size: 12, a: "end" })); return s; } }),
  ]);

  // ---------- 3) zor ----------
  kalip("mat-11-ustel-gunluk-zor", "mat-logaritma", 11, 3, [
    // 1: eski telefonun değeri ile birikim yeni telefona ne zaman yeter
    K({ i: ar(1, 3), p: "pick(i, 1, 2, 3)", q: "pick(i, 2, 3, 4)", u: "pick(i, 800, 150, 50)", S: v(5000, 6000, 7000, 8000), n: ar(2, 4), V0: "pick(i, 800, 150, 50) * pow(pick(i, 2, 3, 4), 4)", a: "pick(i, 800, 150, 50) * pick(i, 1, 2, 3) * pow(pick(i, 2, 3, 4), 3)", P: "100 * round((pick(i, 800, 150, 50) * pow(pick(i, 1, 2, 3), n - 1) * pow(pick(i, 2, 3, 4), 5 - n) + S * (n - 1) + pick(i, 800, 150, 50) * pow(pick(i, 1, 2, 3), n) * pow(pick(i, 2, 3, 4), 4 - n) + S * n) / 200)" }, "n", ["n - 1", "n + 1", "n + 2", "n + 3"], ["S > V0 * (q - p) / q", "P > u * pow(p, n - 1) * pow(q, 5 - n) + S * (n - 1)", "P <= u * pow(p, n) * pow(q, 4 - n) + S * n"],
      ["Ali'nin {V0} TL'lik yeni telefonunun satış değeri her yılın sonunda {p}/{q} ile çarpılıyor. Ali her yılın sonunda {S} TL biriktiriyor. Telefonunu satıp birikimine ekleyerek {P} TL'lik bir model almak istiyor (bu fiyat değişmiyor). Bunu ilk kez kaçıncı yılın sonunda yapabilir?", "The resale value of Ali's new phone, bought for {V0} TL, is multiplied by {p}/{q} at the end of each year. Ali saves {S} TL at the end of each year. He wants to sell the phone, add the money to his savings and buy a model costing {P} TL (a fixed price). At the end of which year can he first do this?", "Der Verkaufswert von Alis neuem Handy, gekauft für {V0} TL, wird am Ende jedes Jahres mit {p}/{q} multipliziert. Ali spart am Ende jedes Jahres {S} TL. Er will das Handy verkaufen und mit dem Gesparten ein Modell für {P} TL kaufen (der Preis bleibt gleich). Am Ende welchen Jahres ist das erstmals möglich?"],
      [["n yıl sonra para: {V0} · ({p}/{q})<sup>n</sup> + {S}n", "Money after n years: {V0} · ({p}/{q})<sup>n</sup> + {S}n", "Geld nach n Jahren: {V0} · ({p}/{q})<sup>n</sup> + {S}n"],
        ["{=n-1}. yıl: {=u*pow(p,n-1)*pow(q,5-n)} + {=S*(n-1)} = {=u*pow(p,n-1)*pow(q,5-n)+S*(n-1)} TL &lt; {P} TL", "Year {=n-1}: {=u*pow(p,n-1)*pow(q,5-n)} + {=S*(n-1)} = {=u*pow(p,n-1)*pow(q,5-n)+S*(n-1)} TL &lt; {P} TL", "Jahr {=n-1}: {=u*pow(p,n-1)*pow(q,5-n)} + {=S*(n-1)} = {=u*pow(p,n-1)*pow(q,5-n)+S*(n-1)} TL &lt; {P} TL"],
        ["{n}. yıl: {=u*pow(p,n)*pow(q,4-n)} + {=S*n} = {=u*pow(p,n)*pow(q,4-n)+S*n} TL ≥ {P} TL; toplam her yıl arttığından ilk yıl {y}", "Year {n}: {=u*pow(p,n)*pow(q,4-n)} + {=S*n} = {=u*pow(p,n)*pow(q,4-n)+S*n} TL ≥ {P} TL; the total grows every year, so the first year is {y}", "Jahr {n}: {=u*pow(p,n)*pow(q,4-n)} + {=S*n} = {=u*pow(p,n)*pow(q,4-n)+S*n} TL ≥ {P} TL; die Summe wächst jedes Jahr, also erstmals in Jahr {y}"]],
      { figure: (u, f) => zaman(f, [["0", f.n(u.V0) + " TL"], [dil(f, "1. yıl", "year 1", "Jahr 1"), "+" + f.n(u.S)], [dil(f, "2. yıl", "year 2", "Jahr 2"), "+" + f.n(u.S)], [dil(f, "3. yıl", "year 3", "Jahr 3"), "+" + f.n(u.S)]]) }),
    // 2: soğuyan kahveye süt katılması
    K({ o: ar(18, 24), d: v(5, 10), k: ar(1, 2), j: ar(1, 2), w: ar(6, 16), c: v(4, 8, 12), A: "(w * pow(2, j) + c) * pow(2, k)", T0: "o + A", T: "(k + j) * d" }, "o + w", ["o + A / pow(2, k + j) - c", "o + w * pow(2, j)", "w + o + c", "o + A / pow(2, k + j)"], ["T0 <= 98", "T0 >= 60", TAM("c / pow(2, j)")],
      ["{o} °C'lik bir odada {T0} °C'lik kahvenin odayla sıcaklık farkı her {d} dakikada yarıya iniyor. {=k*d}. dakikada kahveye süt katılınca sıcaklık bir anda {c} °C düşüyor; sonra fark yine aynı biçimde yarılanıyor. {T}. dakikada kahve kaç °C olur (şekil temsilîdir)?", "In a room at {o} °C, the temperature difference between coffee at {T0} °C and the room halves every {d} minutes. At minute {=k*d} milk is added and the temperature drops at once by {c} °C; then the difference keeps halving in the same way. What is the temperature of the coffee at minute {T} in °C (figure not to scale)?", "In einem Raum mit {o} °C halbiert sich alle {d} Minuten der Temperaturunterschied zwischen Kaffee von {T0} °C und dem Raum. In Minute {=k*d} wird Milch zugegeben und die Temperatur sinkt sofort um {c} °C; danach halbiert sich der Unterschied wieder ebenso. Wie warm ist der Kaffee in Minute {T} in °C (Abbildung nicht maßstabsgetreu)?"],
      [["Süt katılmadan hemen önce fark ({T0} − {o}) / {=pow(2,k)} = {=A/pow(2,k)}", "Just before the milk the difference is ({T0} − {o}) / {=pow(2,k)} = {=A/pow(2,k)}", "Direkt vor der Milch ist der Unterschied ({T0} − {o}) / {=pow(2,k)} = {=A/pow(2,k)}"],
        ["Süt katılınca fark {=A/pow(2,k)} − {c} = {=A/pow(2,k)-c}", "After adding the milk it is {=A/pow(2,k)} − {c} = {=A/pow(2,k)-c}", "Nach der Milch ist er {=A/pow(2,k)} − {c} = {=A/pow(2,k)-c}"],
        ["Kalan {=j*d} dakika sonunda fark {=A/pow(2,k)-c} / {=pow(2,j)} = {w}; sıcaklık {o} + {w} = {y}", "After the remaining {=j*d} minutes it is {=A/pow(2,k)-c} / {=pow(2,j)} = {w}; temperature {o} + {w} = {y}", "Nach weiteren {=j*d} Minuten ist er {=A/pow(2,k)-c} / {=pow(2,j)} = {w}; Temperatur {o} + {w} = {y}"]],
      { figure: (u, f) => { const s = duzlem(f, "t", "°C"), g = (x) => 150 - 30 - 95 * Math.pow(0.5, (x - 44) / 90), a = 134, h = (x) => 120 - (120 - g(a) - 18) * Math.pow(0.5, (x - a) / 90); egri(f, s, g, 44, a); s.add(f.line(a, g(a), a, h(a), "dash")); egri(f, s, h, a, 270); s.add(f.line(44, 120, 270, 120, "thin"), f.text(36, 120, f.n(u.o), { size: 12, a: "end" }), f.text(36, g(44), f.n(u.T0), { size: 12, a: "end" }), f.text(a, 165, f.n(u.k * u.d), { size: 12 }), f.text(224, 165, f.n(u.T), { size: 12 }), f.line(224, h(224), 224, 150, "dash")); return s; } }),
    // 3: iki doz arasında ve sonrasında yarılanma
    K({ E: v(25, 50, 100), h: ar(3, 8), a: ar(3, 4), m: ar(1, 2), r: ar(2, 4), D1: "E * pow(2, a)", D2: "E * pow(2, r) - E * pow(2, a - m)", t: "m * h" }, "(m + r) * h", ["r * h", "(a + r) * h", "(m + r + 1) * h", "2 * (m + r) * h"], ["r > a - m"],
      ["Vücuttaki bir ilacın miktarı her {h} saatte yarıya iniyor. Bir hasta önce {D1} mg, {t} saat sonra da {D2} mg ilaç alıyor. İlk dozdan kaç saat sonra vücuttaki ilaç {E} mg'a iner (şekil temsilîdir)?", "The amount of a medicine in the body halves every {h} hours. A patient takes {D1} mg and, {t} hours later, another {D2} mg. How many hours after the first dose has the amount in the body fallen to {E} mg (figure not to scale)?", "Die Menge eines Medikaments im Körper halbiert sich alle {h} Stunden. Ein Patient nimmt {D1} mg und {t} Stunden später nochmals {D2} mg. Wie viele Stunden nach der ersten Dosis ist die Menge im Körper auf {E} mg gesunken (Abbildung nicht maßstabsgetreu)?"],
      [["İkinci dozdan hemen önce {D1} / 2<sup>{m}</sup> = {=D1/pow(2,m)} mg kalır", "Just before the second dose {D1} / 2<sup>{m}</sup> = {=D1/pow(2,m)} mg remain", "Direkt vor der zweiten Dosis sind {D1} / 2<sup>{m}</sup> = {=D1/pow(2,m)} mg übrig"],
        ["Dozdan sonra {=D1/pow(2,m)} + {D2} = {=E*pow(2,r)} mg olur", "After the dose there are {=D1/pow(2,m)} + {D2} = {=E*pow(2,r)} mg", "Nach der Dosis sind es {=D1/pow(2,m)} + {D2} = {=E*pow(2,r)} mg"],
        ["{=E*pow(2,r)} / {E} = 2<sup>{r}</sup>: {r} yarılanma daha; toplam {t} + {r} · {h} = {y} saat", "{=E*pow(2,r)} / {E} = 2<sup>{r}</sup>: {r} more half-lives; in total {t} + {r} · {h} = {y} hours", "{=E*pow(2,r)} / {E} = 2<sup>{r}</sup>: noch {r} Halbwertszeiten; insgesamt {t} + {r} · {h} = {y} Stunden"]],
      { figure: (u, f) => { const s = duzlem(f, "t", "mg"), g = (x) => 150 - 80 * Math.pow(0.5, (x - 44) / 60), a = 104, b = 150 - g(a), h = (x) => 150 - (b + 70) * Math.pow(0.5, (x - a) / 60); egri(f, s, g, 44, a); s.add(f.line(a, g(a), a, h(a), "dash")); egri(f, s, h, a, 270); s.add(f.text(36, 70, f.n(u.D1), { size: 12, a: "end" }), f.text(a + 8, h(a) - 2, "+" + f.n(u.D2), { size: 12, a: "start" }), f.text(a, 165, f.n(u.t), { size: 12 }), f.line(44, 128, 270, 128, "thin"), f.text(36, 128, f.n(u.E), { size: 12, a: "end" })); return s; } }),
    // 4: paylaşımdan sonra hızlanan izlenme
    K({ d: v(6, 8, 10, 12), e: v(2, 3, 4), k: ar(2, 3), j: ar(3, 5), N: v(20, 30, 50), M: "N * pow(2, k + j)", t: "k * d" }, "k * d + j * e", ["(k + j) * d", "(k + j) * e", "j * e", "k * d + (k + j) * e"], ["M <= 16000"],
      ["Bir videonun izlenme sayısı yayımlandığında {N} idi ve her {d} saatte iki katına çıktı. {t}. saatte ünlü bir hesap videoyu paylaşınca sayı her {e} saatte iki katına çıkmaya başladı. Yayından kaç saat sonra izlenme {M} olur?", "A video had {N} views when published and doubled every {d} hours. At hour {t} a famous account shared it, and from then on the views doubled every {e} hours. How many hours after publication does it reach {M} views?", "Ein Video hatte bei der Veröffentlichung {N} Aufrufe, und diese verdoppelten sich alle {d} Stunden. In Stunde {t} teilte ein bekanntes Konto das Video, seitdem verdoppeln sich die Aufrufe alle {e} Stunden. Wie viele Stunden nach der Veröffentlichung sind es {M} Aufrufe?"],
      [["{t}. saatte izlenme {N} · 2<sup>{k}</sup> = {=N*pow(2,k)}", "At hour {t} there are {N} · 2<sup>{k}</sup> = {=N*pow(2,k)} views", "In Stunde {t} sind es {N} · 2<sup>{k}</sup> = {=N*pow(2,k)} Aufrufe"],
        "{M} / {=N*pow(2,k)} = {=pow(2,j)} = 2<sup>{j}</sup>",
        ["Paylaşımdan sonra {j} · {e} = {=j*e} saat geçer; toplam {t} + {=j*e} = {y} saat", "After the share {j} · {e} = {=j*e} hours pass; in total {t} + {=j*e} = {y} hours", "Nach dem Teilen vergehen {j} · {e} = {=j*e} Stunden; insgesamt {t} + {=j*e} = {y} Stunden"]],
      { figure: (u, f) => zaman(f, [["0 " + dil(f, "sa", "h", "h"), f.n(u.N)], [u.t + " " + dil(f, "sa", "h", "h"), dil(f, "paylaşım", "shared", "geteilt")], ["?", f.n(u.M)]]) }),
    // 5: gün batımında perdelerin okuma süresine etkisi
    K({ h: v(20, 30, 40), c: ar(1, 2), n: ar(2, 3), r: ar(2, 4), E: v(50, 100, 150), m: "c * n + r", L: "E * pow(2, c * n + r)", Q: "pow(2, c)" }, "h * r", ["h * m", "h * c * n", "h * (r + 1)", "h * (m + c * n)"], ["L <= 20000"],
      ["Gün batarken dışarıdaki aydınlık {L} lüksten başlayıp her {h} dakikada yarıya iniyor. Penceredeki {n} kat perdenin her biri ışığın 1/{Q} kadarını geçiriyor. Okumak için odada en az {E} lüks gerekiyor. Kaç dakika daha okunabilir?", "At sunset the outside light starts at {L} lux and halves every {h} minutes. Each of the {n} curtain layers at the window lets 1/{Q} of the light through. Reading needs at least {E} lux in the room. For how many more minutes can one read?", "Bei Sonnenuntergang beginnt die Helligkeit draußen bei {L} Lux und halbiert sich alle {h} Minuten. Jede der {n} Vorhanglagen am Fenster lässt 1/{Q} des Lichts durch. Zum Lesen braucht man im Zimmer mindestens {E} Lux. Wie viele Minuten kann man noch lesen?"],
      [["Odadaki ışık t dakika sonra {L} · (1/2)<sup>t/{h}</sup> · (1/{Q})<sup>{n}</sup>", "Light in the room after t minutes: {L} · (1/2)<sup>t/{h}</sup> · (1/{Q})<sup>{n}</sup>", "Licht im Zimmer nach t Minuten: {L} · (1/2)<sup>t/{h}</sup> · (1/{Q})<sup>{n}</sup>"],
        "{L} / {=pow(Q,n)} = {=L/pow(Q,n)} = {E} · 2<sup>{r}</sup>",
        "(1/2)<sup>t/{h}</sup> = (1/2)<sup>{r}</sup> ⇒ t = {r} · {h} = {y}"],
      { figure: (u, f) => perde(f, Array(u.n).fill("liq"), f.n(u.L) + " lx", "≥ " + f.n(u.E) + " lx") }),
  ]);

  // ---------- 4) açık uçlu ----------
  yazili("yazili-mat-11-ustel-gunluk", "mat-logaritma", 11, 2, [
    // 1: sınıfta yayılan iki haber
    { vars: { a: ar(2, 9), b: v(2, 3), k: ar(3, 5), j: ar(2, 4) }, where: ["a * pow(b, k) <= 5000", "k != j"],
      text: ["Bir kampüste sabahki A duyurusunu t. saatte öğrenen yeni kişi sayısı A(t) = {a} · {b}<sup>t</sup>, B duyurusunu öğrenen yeni kişi sayısı B(t) = {a} · {b}<sup>{j} + t/2</sup> ile modelleniyor (şekil temsilîdir).", "On a campus the number of people newly hearing announcement A in hour t is A(t) = {a} · {b}<sup>t</sup>, and for announcement B it is B(t) = {a} · {b}<sup>{j} + t/2</sup> (figure not to scale).", "Auf einem Campus erfahren in Stunde t von Mitteilung A neu A(t) = {a} · {b}<sup>t</sup> Personen, von Mitteilung B neu B(t) = {a} · {b}<sup>{j} + t/2</sup> Personen (Abbildung nicht maßstabsgetreu)."],
      figure: (u, f) => { const s = duzlem(f, "t", dil(f, "kişi", "people", "Personen")); egri(f, s, (x) => 150 - 10 * Math.pow(2, (x - 44) / 60), 44, 254); egri(f, s, (x) => 150 - 40 * Math.pow(2, (x - 44) / 180), 44, 254, "dash"); s.add(f.text(272, 150 - 10 * Math.pow(2, 210 / 60), "A", { size: 13 }), f.text(272, 150 - 40 * Math.pow(2, 210 / 180), "B", { size: 13 })); return s; },
      parts: [M("a * b * b", ["A(2) kaçtır?", "What is A(2)?", "Wie groß ist A(2)?"], "{a} · {b}<sup>2</sup> = {=a*b*b}"),
        M("k", ["Kaçıncı saatte A(t) = {=a*pow(b,k)} olur?", "In which hour is A(t) = {=a*pow(b,k)}?", "In welcher Stunde ist A(t) = {=a*pow(b,k)}?"], "{=a*pow(b,k)} / {a} = {=pow(b,k)} = {b}<sup>{k}</sup> ⇒ t = {k}"),
        M("2 * j", ["Kaçıncı saatte iki duyuruyu yeni öğrenen kişi sayıları eşit olur?", "In which hour are the numbers of new people equal for both announcements?", "In welcher Stunde sind die Zahlen der neu Informierten für beide Mitteilungen gleich?"], "{b}<sup>t</sup> = {b}<sup>{j} + t/2</sup> ⇒ t = {j} + t/2 ⇒ t = {=2*j}")] },
    // 2: ikinci el bisikletin yıllara göre kaybı
    { vars: { i: ar(1, 2), p: "pick(i, 3, 4)", q: "pick(i, 4, 5)", u: ar(10, 60), V0: "u * pow(pick(i, 4, 5), 3)" }, where: ["V0 <= 20000", "V0 >= 2000"],
      text: ["Bir elektrikli bisikletin satış değeri (TL), alındıktan t yıl sonra V(t) = {V0} · ({p}/{q})<sup>t</sup> ile modelleniyor.", "The resale value (TL) of an e-bike t years after purchase is modelled by V(t) = {V0} · ({p}/{q})<sup>t</sup>.", "Der Verkaufswert (TL) eines E-Bikes wird t Jahre nach dem Kauf durch V(t) = {V0} · ({p}/{q})<sup>t</sup> beschrieben."],
      figure: (u, f) => zaman(f, [["t = 0", f.n(u.V0) + " TL"], ["t = 1", "V(1)"], ["t = 2", "V(2)"], ["t = 3", "V(3)"]]),
      parts: [M("u * p * p * q", ["V(2) kaç TL'dir?", "What is V(2) in TL?", "Wie groß ist V(2) in TL?"], "{V0} · ({p}/{q})<sup>2</sup> = {=u*p*p*q} TL"),
        M("u * p * p * (q - p)", ["3. yıl içinde değer kaç TL azalır?", "By how many TL does the value fall during the third year?", "Um wie viele TL sinkt der Wert im dritten Jahr?"], "V(2) − V(3) = {=u*p*p*q} − {=u*p*p*p} = {=u*p*p*(q-p)} TL"),
        { ...M("pow(q, 2) / pow(p, 2)", ["V(t) / V(t + 2) oranı kaçtır?", "What is the ratio V(t) / V(t + 2)?", "Wie groß ist das Verhältnis V(t) / V(t + 2)?"], "V(t) / V(t + 2) = ({q}/{p})<sup>2</sup> = {=q*q}/{=p*p}"), kesir: true, decimals: 6 }] },
    // 3: güneş filmi katları
    { vars: { b: v(2, 3), m: ar(4, 7), j: ar(2, 3), r: ar(2, 3), E: v(10, 20, 30, 50), L: "E * pow(b, m)" }, where: ["L <= 20000", "m > j", "m - j >= 2"],
      text: ["Bir vitrine yapıştırılan her güneş filmi katı, üzerine gelen ışığın 1/{b} kadarını geçiriyor. Dışarıdaki aydınlık {L} lükstür.", "Each layer of sun film on a shop window lets 1/{b} of the incoming light through. The light outside is {L} lux.", "Jede Lage Sonnenschutzfolie an einem Schaufenster lässt 1/{b} des einfallenden Lichts durch. Draußen beträgt die Helligkeit {L} Lux."],
      figure: (u, f) => perde(f, ["liq", "liq"], f.n(u.L) + " lx", "?"),
      parts: [M("L / pow(b, j)", ["{j} kat filmin arkasında aydınlık kaç lükstür?", "How many lux are there behind {j} layers?", "Wie viele Lux sind es hinter {j} Lagen?"], "{L} · (1/{b})<sup>{j}</sup> = {=L/pow(b,j)}"),
        M("m", ["Aydınlığın {E} lükse inmesi için kaç kat film gerekir?", "How many layers are needed to bring the light down to {E} lux?", "Wie viele Lagen sind nötig, damit nur {E} Lux durchkommen?"], "{L} / {E} = {=pow(b,m)} = {b}<sup>{m}</sup> ⇒ {m}"),
        M("pow(b, r)", ["{m} katın {r} tanesi sökülürse içerideki aydınlık kaç katına çıkar?", "If {r} of the {m} layers are removed, by what factor does the light inside grow?", "Wenn {r} der {m} Lagen entfernt werden, auf das Wievielfache steigt das Licht innen?"], "(1/{b})<sup>{=m-r}</sup> : (1/{b})<sup>{m}</sup> = {b}<sup>{r}</sup> = {=pow(b,r)}")] },
    // 4: ekşi mayanın kavanozda kabarması
    { vars: { b: v(2, 3), h: ar(2, 4), k: ar(3, 4), g: ar(2, 3), V0: v(20, 30, 40, 50) }, where: ["V0 * pow(b, k) <= 5000", "k != g"],
      text: ["Bir kavanozdaki ekşi mayanın hacmi, beslendikten t saat sonra V(t) = {V0} · {b}<sup>t/{h}</sup> mL'dir (kavanoz henüz taşmıyor).", "The volume of a sourdough starter in a jar t hours after feeding is V(t) = {V0} · {b}<sup>t/{h}</sup> mL (the jar does not overflow yet).", "Das Volumen eines Sauerteigs im Glas beträgt t Stunden nach dem Füttern V(t) = {V0} · {b}<sup>t/{h}</sup> mL (das Glas läuft noch nicht über)."],
      figure: (u, f) => { const s = f.svg(300, 104); kutu(f, s, 120, 10, 60, 80); kutu(f, s, 120, 70, 60, 20, undefined, "liq"); s.add(f.text(194, 80, u.V0 + " mL", { size: 13, a: "start" }), f.text(106, 80, "t = 0", { size: 12, a: "end" })); return s; },
      parts: [M("V0 * b * b", ["{=2*h} saat sonra hacim kaç mL olur?", "What is the volume after {=2*h} hours in mL?", "Wie groß ist das Volumen nach {=2*h} Stunden in mL?"], "{V0} · {b}<sup>2</sup> = {=V0*b*b}"),
        M("k * h", ["Hacim kaç saat sonra {=V0*pow(b,k)} mL olur?", "After how many hours is the volume {=V0*pow(b,k)} mL?", "Nach wie vielen Stunden beträgt das Volumen {=V0*pow(b,k)} mL?"], "{b}<sup>t/{h}</sup> = {=pow(b,k)} = {b}<sup>{k}</sup> ⇒ t = {k} · {h} = {=k*h}"),
        M("pow(b, g)", ["Herhangi bir andan {=g*h} saat sonra hacim kaç katına çıkar?", "By what factor does the volume grow in any {=g*h} hour period?", "Auf das Wievielfache wächst das Volumen in {=g*h} Stunden ab einem beliebigen Zeitpunkt?"], "V(t + {=g*h}) / V(t) = {b}<sup>{=g*h}/{h}</sup> = {b}<sup>{g}</sup> = {=pow(b,g)}")] },
    // 5: fotokopide kenar ve alan
    { vars: { b: v(2, 3), n: ar(3, 5), u: ar(2, 9), L: "u * pow(b, n)" }, where: ["L <= 900", "L >= 40"],
      text: ["Bir fotokopi makinesi her kopyada bütün uzunlukları 1/{b} katına indiriyor. Kare bir desenin kenarı {L} mm'dir; her seferinde son kopyanın kopyası alınıyor.", "A copier shrinks all lengths to 1/{b} with every copy. A square pattern has side {L} mm; each time the latest copy is copied.", "Ein Kopierer verkleinert bei jeder Kopie alle Längen auf 1/{b}. Ein quadratisches Muster hat die Seite {L} mm; jedes Mal wird die letzte Kopie kopiert."],
      figure: (u, f) => { const s = f.svg(300, 112); kutu(f, s, 30, 14, 72, 72, undefined, "liq"); kutu(f, s, 150, 50, 36, 36, undefined, "liq"); kutu(f, s, 232, 68, 18, 18, undefined, "liq"); s.add(f.text(66, 101, u.L + " mm", { size: 12 }), f.arrow(110, 68, 140, 68, "thin", 7), f.arrow(192, 76, 222, 76, "thin", 7), f.text(262, 77, "…", { size: 15, a: "start" })); return s; },
      parts: [M("L / (b * b)", ["2. kopyada karenin kenarı kaç mm'dir?", "How long is the side on the second copy in mm?", "Wie lang ist die Seite auf der zweiten Kopie in mm?"], "{L} · (1/{b})<sup>2</sup> = {=L/(b*b)}"),
        M("pow(b, 4)", ["İlk desenin alanı, 2. kopyadaki alanın kaç katıdır?", "How many times the area on the second copy is the original area?", "Das Wievielfache der Fläche auf der zweiten Kopie ist die ursprüngliche Fläche?"], "(1 : (1/{b})<sup>2</sup>)<sup>2</sup> = {b}<sup>4</sup> = {=pow(b,4)}"),
        M("n", ["Kenar kaçıncı kopyada {u} mm olur?", "On which copy is the side {u} mm?", "Auf welcher Kopie ist die Seite {u} mm?"], "{L} · (1/{b})<sup>k</sup> = {u} ⇒ {b}<sup>k</sup> = {=pow(b,n)} ⇒ k = {n}")] },
  ]);
})();
