// MATEMATİK · 9. sınıf (Maarif MAT.9 Sayılar, Oran-Orantı ve Problemler): art arda yüzde artış ve azalış; kutulara
// paketlemede bölme ve kalan; saat çizelgelerinde süre hesabı (şekilli) (#286). Kalıplar TYT'de çıkar; Maarif eşlemesi
// _mufredat-matematik.js'te. Her kalıp kendi ailesidir; 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje
// için özgün olarak yazılmıştır. Cevaplar kodla hesaplanır; tools/solvers-matematik-9-yuzde-kalan-sure.js fiyatı kuruş
// kuruş değiştirerek, ürünleri tek tek kutulara koyarak, saati dakika dakika ilerleterek bağımsız olarak hesaplar.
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
  const PC = (f, p) => L(f, "%" + p, p + "%", p + " %");
  // fiyat zinciri: kutular ve oklar
  const zincir = (f, kutu, ok, o = {}) => {
    const n = kutu.length, w = o.w || 72, gap = (300 - n * w) / (n - 1 || 1), s = f.svg(320, 120);
    kutu.forEach((k, i) => { const x = 10 + i * (w + gap); s.add(f.rect(x, 44, w, 36, i === n - 1 ? "liq2" : "liq", 6), f.rect(x, 44, w, 36, "ln", 6), f.text(x + w / 2, 62, k, { size: 12, cls: "b" })); if (i < n - 1) { s.add(f.arrow(x + w + 4, 62, x + w + gap - 4, 62, "acc"), f.text(x + w + gap / 2, 38, ok[i], { size: 11, cls: "b" })); } });
    if (o.alt) s.add(f.text(160, 108, o.alt, { size: 11, cls: "mut" }));
    return s;
  };
  // kutular: dolu kutu sayısı, kutu kapasitesi, artan
  const kutular = (f, dolu, k, artan, o = {}) => {
    const g = Math.min(dolu, 6), s = f.svg(320, 150), bw = 42, x0 = 14;
    for (let i = 0; i < g; i++) { const x = x0 + i * (bw + 6); s.add(f.rect(x, 50, bw, 40, "liq3", 4), f.rect(x, 50, bw, 40, "ln", 4)); const c = Math.min(k, 12), cols = Math.ceil(Math.sqrt(c)); for (let j = 0; j < c; j++) s.add(f.circle(x + bw / 2 - (cols - 1) * 4.5 + (j % cols) * 9, 60 + Math.floor(j / cols) * 8, 2.5, "obj")); }
    const xa = x0 + g * (bw + 6) + (dolu > g ? 18 : 4);
    if (dolu > g) s.add(f.text(x0 + g * (bw + 6) + 4, 70, "…", { size: 14 }));
    if (artan !== null) { for (let j = 0; j < Math.min(artan, 8); j++) s.add(f.circle(xa + 6 + (j % 4) * 9, 62 + Math.floor(j / 4) * 10, 3.5, "liq2"), f.circle(xa + 6 + (j % 4) * 9, 62 + Math.floor(j / 4) * 10, 3.5, "thin")); }
    if (o.ust) s.add(f.text(160, 30, o.ust, { size: 12, cls: "b" }));
    if (o.alt) s.add(f.text(160, 124, o.alt, { size: 11, cls: "mut" }));
    return s;
  };
  // zaman çizelgesi: dakika cinsinden başlangıç ve parçalar
  const hm = (d) => { const h = Math.floor(d / 60) % 24, m = d % 60; return (h < 10 ? "0" : "") + h + ":" + (m < 10 ? "0" : "") + m; };
  const cizelge = (f, bas, parca, o = {}) => {
    const s = f.svg(320, 130), top = parca.reduce((t, p) => t + p[0], 0), x0 = 20, w = 280, X = (d) => x0 + (d / top) * w;
    let t = 0;
    s.add(f.text(X(0), 40, hm(bas), { size: 11, cls: "b" }));
    parca.forEach(([d, cls, et, asagi], i) => { s.add(f.rect(X(t), 52, X(t + d) - X(t), 26, cls), f.rect(X(t), 52, X(t + d) - X(t), 26, "ln")); if (et) s.add(f.text((X(t) + X(t + d)) / 2, asagi ? 92 : 65, et, { size: 10, cls: "b", halo: true })); t += d; });
    s.add(f.text(X(top), 40, o.son || "?", { size: 11, cls: "b" }));
    if (o.alt) s.add(f.text(160, 116, o.alt, { size: 11, cls: "mut" }));
    return s;
  };

  const TL = (v) => v + " TL";
  const SEKIL = {
    "mat-9-yuzde-ardisik": [
      (v, f) => zincir(f, [TL(v.P), "", "? TL"], ["+" + PC(f, v.a), "−" + PC(f, v.b)]),
      (v, f) => zincir(f, [TL(v.P), "", "? TL"], ["+" + PC(f, v.a), "−" + PC(f, v.a)], { alt: L(f, "aynı yüzde: önce zam, sonra indirim", "same percent: first up, then down", "gleicher Prozentsatz: erst rauf, dann runter") }),
      (v, f) => zincir(f, ["100", "", "?"], ["+" + PC(f, v.a), "+" + PC(f, v.b)], { alt: L(f, "toplam artış yüzdesi = ?", "total increase = ?", "Gesamtanstieg = ?") }),
      (v, f) => zincir(f, ["?", v.N + L(f, " öğrenci", " students", " Schüler")], ["+" + PC(f, v.a)], { w: 120 }),
      (v, f) => zincir(f, ["100", "", "?"], ["−" + PC(f, v.a), "−" + PC(f, v.b)], { alt: L(f, "tek indirim = ?", "single discount = ?", "einziger Rabatt = ?") }),
    ],
    "mat-9-kalan-paketleme": [
      (v, f) => kutular(f, Math.floor(v.n / v.k), v.k, null, { ust: v.n + L(f, " yumurta, kutuda " + v.k, " eggs, " + v.k + " per box", " Eier, " + v.k + " pro Karton"), alt: L(f, "artan = ?", "left over = ?", "übrig = ?") }),
      (v, f) => kutular(f, Math.floor(v.n / v.k), v.k, v.n % v.k, { ust: v.n + L(f, " kalem, kutuda " + v.k, " pens, " + v.k + " per box", " Stifte, " + v.k + " pro Schachtel"), alt: L(f, "dolu kutu = ?", "full boxes = ?", "volle Schachteln = ?") }),
      (v, f) => kutular(f, 3, v.a, v.r, { ust: L(f, v.a + " ya da " + v.b + " tanelik paket: " + v.r + " artıyor", "packs of " + v.a + " or " + v.b + ": " + v.r + " left", v.a + "er oder " + v.b + "er: " + v.r + " übrig"), alt: L(f, "en küçük sayı = ?", "smallest number = ?", "kleinste Zahl = ?") }),
      (v, f) => kutular(f, Math.floor(v.n / v.k), v.k, v.n % v.k, { ust: v.n + L(f, " kurabiye, kutuda " + v.k, " biscuits, " + v.k + " per box", " Kekse, " + v.k + " pro Dose"), alt: L(f, "en az kaç kutu?", "least number of boxes?", "mindestens wie viele Dosen?") }),
      (v, f) => kutular(f, v.q, v.k, v.r, { ust: v.q + L(f, " dolu kutu × " + v.k + " + " + v.r + " artan", " full boxes × " + v.k + " + " + v.r + " left", " volle × " + v.k + " + " + v.r + " übrig"), alt: L(f, "toplam = ?", "total = ?", "gesamt = ?") }),
    ],
    "mat-9-sure-cizelge": [
      (v, f) => cizelge(f, v.b1, [[v.dk, "liq"]], { son: hm(v.b1 + v.dk), alt: L(f, "yolculuk süresi = ?", "travel time = ?", "Fahrzeit = ?") }),
      (v, f) => cizelge(f, v.b1, [[v.dk, "liq", L(f, "her " + v.ar + " dk", "every " + v.ar + " min", "alle " + v.ar + " min")]], { son: hm(v.b1 + v.dk), alt: L(f, "kaç sefer?", "how many departures?", "wie viele Abfahrten?") }),
      (v, f) => cizelge(f, v.b1, [[v.f1, "liq", "1"], [v.ara, "liq3", L(f, "ara", "break", "Pause"), true], [v.f1, "liq", "2"]], { alt: L(f, "toplam = ? dk", "total = ? min", "gesamt = ? min") }),
      (v, f) => cizelge(f, v.b1, [[v.s1, "liq", "A"], [v.s2, "liq2", "B"], [v.s3, "liq", "C"]], { son: hm(v.b1 + v.s1 + v.s2 + v.s3), alt: L(f, "B kaç dakika?", "how long is B?", "wie lange dauert B?") }),
      (v, f) => cizelge(f, v.b1, [[v.ogle, "liq", ""], [v.mola, "liq3", L(f, "mola", "break", "Pause"), true], [v.ak, "liq", ""]], { son: hm(v.b1 + v.ogle + v.mola + v.ak), alt: L(f, "5 günde çalışma = ? sa", "work in 5 days = ? h", "Arbeit in 5 Tagen = ? h") }),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 9, ...t }));
  const DK = { tr: "dakika", en: "min", de: "min" };

  // ---------- 1) Art arda yüzde ----------
  const YA = { u: { min: 1, max: 30 }, P: "100 * u", i: { min: 1, max: 4 }, j: { min: 1, max: 4 }, a: "pick(i, 10, 20, 25, 50)", b: "pick(j, 10, 20, 25, 50)" };
  add({
    id: "mat-9-yuzde-ardisik", topic: "mat-problemler", level: 2,
    ...K({ ...YA, x: "P * (100 + a) * (100 - b) / 10000", d1: "P * (100 + a - b) / 100", d2: "P", d3: "P * (100 + a) / 100", d4: "P * (100 - b) / 100" }, ["round(P * (100 + a) * (100 - b) / 10000) == P * (100 + a) * (100 - b) / 10000"],
      T("Fiyatı {P} TL olan bir ürüne önce yüzde {a} zam yapılıyor, sonra yeni fiyat üzerinden yüzde {b} indirim uygulanıyor (şekil). Ürünün son fiyatı kaç TL'dir?",
        "An item priced {P} TL first goes up by {a}%, then the new price is reduced by {b}% (figure). What is the final price, in TL?",
        "Eine Ware für {P} TL wird zuerst um {a} % teurer, dann wird der neue Preis um {b} % gesenkt (Abbildung). Wie hoch ist der Endpreis, in TL?"),
      S(["Zamdan sonra: {P} · {=100+a}/100 = {=P*(100+a)/100} TL.", "İndirim yeni fiyat üzerinden: {=P*(100+a)/100} · {=100-b}/100.", "Son fiyat = {x} TL."],
        ["After the rise: {P} · {=100+a}/100 = {=P*(100+a)/100} TL.", "The discount is on the new price: {=P*(100+a)/100} · {=100-b}/100.", "Final price = {x} TL."],
        ["Nach der Erhöhung: {P} · {=100+a}/100 = {=P*(100+a)/100} TL.", "Der Rabatt gilt für den neuen Preis: {=P*(100+a)/100} · {=100-b}/100.", "Endpreis = {x} TL."]), { unit: "TL" }),
    // Kurgular: zam sonra indirim, aynı yüzde zam ve indirim, art arda iki artış, artıştan önceki değer, art arda iki indirimin tek karşılığı
    scenarios: [
      {},
      K({ u: { min: 1, max: 30 }, P: "100 * u", i: { min: 1, max: 5 }, a: "pick(i, 10, 20, 30, 40, 50)", x: "P * (10000 - a * a) / 10000", d1: "P", d2: "P * (100 - a) / 100", d3: "P * (100 + a) / 100", d4: "P - a" }, ["round(P * (10000 - a * a) / 10000) == P * (10000 - a * a) / 10000"],
        T("{P} TL'lik bir ürüne önce yüzde {a} zam, ardından yeni fiyat üzerinden yine yüzde {a} indirim yapılıyor (şekil). Ürünün son fiyatı kaç TL'dir?",
          "A {P} TL item first rises by {a}%, then the new price falls by {a}% (figure). What is the final price, in TL?",
          "Eine Ware für {P} TL wird zuerst um {a} % teurer und dann vom neuen Preis wieder um {a} % billiger (Abbildung). Wie hoch ist der Endpreis, in TL?"),
        S(["Zamlı fiyat: {P} · {=100+a}/100 = {=P*(100+a)/100} TL.", "İndirimli: {=P*(100+a)/100} · {=100-a}/100.", "Son fiyat = {x} TL; ilk fiyata dönmez."],
          ["Raised price: {P} · {=100+a}/100 = {=P*(100+a)/100} TL.", "Reduced: {=P*(100+a)/100} · {=100-a}/100.", "Final price = {x} TL; it does not return to the start."],
          ["Erhöhter Preis: {P} · {=100+a}/100 = {=P*(100+a)/100} TL.", "Gesenkt: {=P*(100+a)/100} · {=100-a}/100.", "Endpreis = {x} TL; er kehrt nicht zum Anfang zurück."]), { unit: "TL" }),
      K({ i: { min: 1, max: 4 }, j: { min: 1, max: 4 }, a: "pick(i, 10, 20, 25, 50)", b: "pick(j, 10, 20, 30, 50)", x: "a + b + a * b / 100", d1: "a + b", d2: "a * b / 100", d3: "a + b + a * b / 50", d4: "(a + b) / 2" }, [],
        T("Bir şehrin su faturası bir yıl yüzde {a}, ertesi yıl yüzde {b} artıyor (şekil). İki yılda fatura toplam yüzde kaç artmıştır?",
          "A city's water bill rises by {a}% one year and by {b}% the next (figure). By what percentage has it risen in total over the two years?",
          "Die Wasserrechnung einer Stadt steigt in einem Jahr um {a} %, im nächsten um {b} % (Abbildung). Um wie viel Prozent ist sie in zwei Jahren insgesamt gestiegen?"),
        S(["Başlangıç 100 olsun: 1. yıl sonunda {=100+a}.", "2. yıl: {=100+a} · {=100+b}/100 = {=(100+a)*(100+b)/100}.", "Toplam artış yüzde {x}."],
          ["Start with 100: after year 1 it is {=100+a}.", "Year 2: {=100+a} · {=100+b}/100 = {=(100+a)*(100+b)/100}.", "Total increase {x}%."],
          ["Start bei 100: nach Jahr 1 {=100+a}.", "Jahr 2: {=100+a} · {=100+b}/100 = {=(100+a)*(100+b)/100}.", "Gesamtanstieg {x} %."]), { unit: "%" }),
      K({ i: { min: 1, max: 4 }, a: "pick(i, 10, 20, 25, 50)", u: { min: 2, max: 40 }, N: "u * (100 + a) / gcd(100 + a, 100) * 1", x: "N * 100 / (100 + a)", d1: "N * (100 - a) / 100", d2: "N - a", d3: "N", d4: "N * 100 / (100 + a) + a" }, ["round(N * 100 / (100 + a)) == N * 100 / (100 + a)", "round(N * (100 - a) / 100) == N * (100 - a) / 100", "N <= 2000"],
        T("Bir okulun öğrenci sayısı bu yıl yüzde {a} artarak {N} olmuştur (şekil). Geçen yıl okulda kaç öğrenci vardı?",
          "A school's enrolment rose by {a}% this year to {N} (figure). How many students did it have last year?",
          "Die Schülerzahl einer Schule ist dieses Jahr um {a} % auf {N} gestiegen (Abbildung). Wie viele Schüler hatte sie im Vorjahr?"),
        S(["Geçen yılki sayı x olsun: x · {=100+a}/100 = {N}.", "x = {N} · 100 / {=100+a}.", "x = {x}; yüzde {a} geri çıkarmak yanlış olur."],
          ["Let last year's number be x: x · {=100+a}/100 = {N}.", "x = {N} · 100 / {=100+a}.", "x = {x}; simply taking {a}% off would be wrong."],
          ["Die Vorjahreszahl sei x: x · {=100+a}/100 = {N}.", "x = {N} · 100 / {=100+a}.", "x = {x}; einfach {a} % abzuziehen wäre falsch."]), { level: 3 }),
      K({ i: { min: 1, max: 4 }, j: { min: 1, max: 4 }, a: "pick(i, 10, 20, 25, 50)", b: "pick(j, 10, 20, 30, 40)", x: "a + b - a * b / 100", d1: "a + b", d2: "a * b / 100", d3: "100 - a - b + a * b / 100", d4: "(a + b) / 2" }, [],
        T("Bir mağaza önce yüzde {a}, sonra indirimli fiyat üzerinden yüzde {b} indirim yapıyor (şekil). Bu iki indirim, tek seferde yapılan yüzde kaçlık bir indirime eşittir?",
          "A shop gives {a}% off, then another {b}% off the reduced price (figure). These two discounts equal a single discount of what percentage?",
          "Ein Laden gewährt {a} % Rabatt und auf den reduzierten Preis nochmals {b} % (Abbildung). Welchem einzelnen Rabatt in Prozent entspricht das?"),
        S(["100 TL ile başlayalım: 1. indirimden sonra {=100-a} TL.", "2. indirim: {=100-a} · {=100-b}/100 = {=(100-a)*(100-b)/100} TL.", "Toplam indirim = 100 − {=(100-a)*(100-b)/100} = yüzde {x}."],
          ["Start with 100 TL: after the first discount {=100-a} TL.", "Second discount: {=100-a} · {=100-b}/100 = {=(100-a)*(100-b)/100} TL.", "Total discount = 100 − {=(100-a)*(100-b)/100} = {x}%."],
          ["Start mit 100 TL: nach dem ersten Rabatt {=100-a} TL.", "Zweiter Rabatt: {=100-a} · {=100-b}/100 = {=(100-a)*(100-b)/100} TL.", "Gesamtrabatt = 100 − {=(100-a)*(100-b)/100} = {x} %."]), { unit: "%", level: 2 }),
    ],
  });

  // ---------- 2) Paketleme ve kalan ----------
  add({
    id: "mat-9-kalan-paketleme", topic: "mat-sayilar", level: 1,
    ...K({ k: { min: 4, max: 12 }, n: { min: 30, max: 200 }, x: "n % k", d1: "floor(n / k)", d2: "k - n % k", d3: "n % k + 1", d4: "k" }, ["n % k != 0"],
      T("Bir çiftlikte toplanan {n} yumurta, her birine {k} yumurta sığan kutulara dolduruluyor (şekil). Kutular tam dolduruldukça kaç yumurta artar?",
        "{n} eggs from a farm are packed into boxes holding {k} each (figure). Filling only full boxes, how many eggs are left over?",
        "{n} Eier eines Hofs werden in Kartons zu je {k} Stück verpackt (Abbildung). Wie viele Eier bleiben übrig, wenn nur volle Kartons gefüllt werden?"),
      S(["Bölme: {n} = {k} · {=floor(n/k)} + kalan.", "{k} · {=floor(n/k)} = {=k*floor(n/k)}.", "Kalan = {n} − {=k*floor(n/k)} = {x}."],
        ["Division: {n} = {k} · {=floor(n/k)} + remainder.", "{k} · {=floor(n/k)} = {=k*floor(n/k)}.", "Remainder = {n} − {=k*floor(n/k)} = {x}."],
        ["Division: {n} = {k} · {=floor(n/k)} + Rest.", "{k} · {=floor(n/k)} = {=k*floor(n/k)}.", "Rest = {n} − {=k*floor(n/k)} = {x}."])),
    // Kurgular: artan, dolu kutu sayısı, iki paketlemede aynı kalan, en az kutu, bölme eşitliğinden toplam
    scenarios: [
      {},
      K({ k: { min: 4, max: 15 }, n: { min: 30, max: 300 }, x: "floor(n / k)", d1: "floor(n / k) + 1", d2: "n % k", d3: "floor(n / k) - 1", d4: "k" }, ["n % k != 0"],
        T("Bir kırtasiyeci {n} kalemi, her birine {k} kalem sığan kutulara koyuyor (şekil). Kaç kutu tamamen dolar?",
          "A stationer puts {n} pens into boxes of {k} (figure). How many boxes are completely full?",
          "Ein Schreibwarenladen packt {n} Stifte in Schachteln zu je {k} (Abbildung). Wie viele Schachteln sind ganz voll?"),
        S(["{n} ÷ {k} işleminde bölüm dolu kutu sayısıdır.", "{n} = {k} · {x} + {=n%k}.", "{x} kutu dolar, {=n%k} kalem artar."],
          ["In {n} ÷ {k} the quotient is the number of full boxes.", "{n} = {k} · {x} + {=n%k}.", "{x} boxes are full, {=n%k} pens are left."],
          ["Bei {n} ÷ {k} ist der Quotient die Zahl der vollen Schachteln.", "{n} = {k} · {x} + {=n%k}.", "{x} Schachteln sind voll, {=n%k} Stifte bleiben."])),
      K({ i: { min: 1, max: 6 }, a: "pick(i, 3, 4, 4, 5, 6, 6)", b: "pick(i, 4, 5, 6, 6, 8, 9)", r: { min: 1, max: 2 }, x: "lcm(a, b) + r", d1: "a * b + r", d2: "lcm(a, b)", d3: "lcm(a, b) + r + a", d4: "lcm(a, b) - r" }, ["r < a"],
        T("Bir pastanedeki çikolatalar her pakete {a} tane konarak da her pakete {b} tane konarak da paketlendiğinde her seferinde {r} çikolata artıyor (şekil). Çikolata sayısı 1'den büyük ve en az kaç olabilir?",
          "Chocolates in a bakery leave {r} over whether packed in {a}s or in {b}s (figure). Being more than 1, what is the least possible number of chocolates?",
          "Pralinen einer Konditorei lassen sowohl in {a}er- als auch in {b}er-Packungen jeweils {r} übrig (Abbildung). Wie viele Pralinen sind es mindestens (mehr als 1)?"),
        S(["Sayı − {r}, hem {a} hem {b} ile tam bölünür: ortak kat.", "En küçük ortak kat: EKOK({a}, {b}) = {=lcm(a,b)}.", "Sayı = {=lcm(a,b)} + {r} = {x}."],
          ["Number − {r} is divisible by both {a} and {b}: a common multiple.", "Least common multiple: lcm({a}, {b}) = {=lcm(a,b)}.", "Number = {=lcm(a,b)} + {r} = {x}."],
          ["Zahl − {r} ist durch {a} und {b} teilbar: ein gemeinsames Vielfaches.", "Kleinstes gemeinsames Vielfaches: kgV({a}, {b}) = {=lcm(a,b)}.", "Zahl = {=lcm(a,b)} + {r} = {x}."]), { level: 2 }),
      K({ k: { min: 6, max: 24 }, n: { min: 40, max: 400 }, x: "floor(n / k) + 1", d1: "floor(n / k)", d2: "n % k", d3: "k", d4: "floor(n / k) + 2" }, ["n % k != 0"],
        T("Bir okul gezisi için hazırlanan {n} kurabiye, her birine {k} kurabiye sığan kutulara konacaktır (şekil). Kurabiyelerin hepsi için en az kaç kutu gerekir?",
          "{n} biscuits for a school trip go into tins holding {k} each (figure). At least how many tins are needed for all the biscuits?",
          "{n} Kekse für einen Schulausflug kommen in Dosen zu je {k} (Abbildung). Wie viele Dosen braucht man mindestens für alle Kekse?"),
        S(["{n} = {k} · {=floor(n/k)} + {=n%k}.", "{=floor(n/k)} kutu dolar ama {=n%k} kurabiye için bir kutu daha gerekir.", "En az {x} kutu."],
          ["{n} = {k} · {=floor(n/k)} + {=n%k}.", "{=floor(n/k)} tins are full, but the {=n%k} left over need one more.", "At least {x} tins."],
          ["{n} = {k} · {=floor(n/k)} + {=n%k}.", "{=floor(n/k)} Dosen sind voll, die übrigen {=n%k} brauchen eine weitere.", "Mindestens {x} Dosen."])),
      K({ k: { min: 4, max: 12 }, q: { min: 3, max: 20 }, r: { min: 1, max: 11 }, x: "q * k + r", d1: "q * k", d2: "q + k + r", d3: "q * (k + r)", d4: "q * k - r" }, ["r < k"],
        T("Bir depodaki sabunlar, her birine {k} sabun sığan kutulara konunca {q} kutu tamamen doluyor ve {r} sabun artıyor (şekil). Depoda kaç sabun vardır?",
          "Soaps in a store are packed in boxes of {k}: {q} boxes are full and {r} soaps are left over (figure). How many soaps are there?",
          "Seifen in einem Lager werden in Schachteln zu je {k} gepackt: {q} Schachteln sind voll, {r} Seifen bleiben übrig (Abbildung). Wie viele Seifen sind es?"),
        S(["Bölünen = bölen · bölüm + kalan.", "{k} · {q} + {r}.", "Sabun sayısı = {x}."],
          ["Dividend = divisor · quotient + remainder.", "{k} · {q} + {r}.", "Number of soaps = {x}."],
          ["Dividend = Divisor · Quotient + Rest.", "{k} · {q} + {r}.", "Anzahl der Seifen = {x}."])),
    ],
  });

  // ---------- 3) Süre çizelgesi ----------
  // saatler: H:M biçiminde, dakikalar 10–55 arası (baştaki sıfır sorununu önlemek için)
  const SA = (b, e) => ({ H1: `floor(${b} / 60)`, M1: `${b} % 60`, H2: `floor((${b} + ${e}) / 60)`, M2: `(${b} + ${e}) % 60` });
  const SW = ["M1 >= 10", "M2 >= 10", "H2 < 24"];
  add({
    id: "mat-9-sure-cizelge", topic: "mat-problemler", level: 1,
    ...K({ hh: { min: 6, max: 14 }, mm: { min: 2, max: 11 }, b1: "60 * hh + 5 * mm", dk: { min: 65, max: 300 }, ...SA("b1", "dk"), x: "dk", d1: "dk + 40", d2: "dk - 20", d3: "dk + 60", d4: "floor(dk / 60) * 100 + dk % 60" }, ["dk % 5 == 0", "dk % 60 != 0", ...SW],
      T("Şekildeki çizelgeye göre bir trenin kalkış saati {H1}:{M1}, aynı gün varış saati {H2}:{M2} olarak verilmiştir. Yolculuk kaç dakika sürer?",
        "According to the timetable, a train departs at {H1}:{M1} and arrives the same day at {H2}:{M2}. How many minutes does the journey take?",
        "Laut Fahrplan fährt ein Zug um {H1}:{M1} ab und kommt am selben Tag um {H2}:{M2} an. Wie viele Minuten dauert die Fahrt?"),
      S(["Saatleri gece yarısından itibaren dakikaya çevirelim.", "Kalkış {H1} · 60 + {M1} = {b1} dk, varış {H2} · 60 + {M2} = {=b1+dk} dk.", "Süre = {=b1+dk} − {b1} = {x} dakika."],
        ["Convert both times to minutes after midnight.", "Departure {H1} · 60 + {M1} = {b1} min, arrival {H2} · 60 + {M2} = {=b1+dk} min.", "Time = {=b1+dk} − {b1} = {x} minutes."],
        ["Beide Zeiten in Minuten nach Mitternacht umrechnen.", "Abfahrt {H1} · 60 + {M1} = {b1} min, Ankunft {H2} · 60 + {M2} = {=b1+dk} min.", "Dauer = {=b1+dk} − {b1} = {x} Minuten."]), { unit: DK }),
    // Kurgular: kalkış-varış süresi, sefer sayısı, iki film ve ara, eksik etkinlik süresi, haftalık çalışma saati
    scenarios: [
      {},
      K({ hh: { min: 5, max: 8 }, mm: { min: 2, max: 11 }, b1: "60 * hh + 5 * mm", i: { min: 1, max: 4 }, ar: "pick(i, 10, 15, 20, 30)", sf: { min: 4, max: 20 }, dk: "ar * (sf - 1)", ...SA("b1", "dk"), x: "sf", d1: "sf - 1", d2: "sf + 1", d3: "sf + 2", d4: "2 * sf" }, ["dk <= 600", ...SW],
        T("Bir otobüs hattında ilk sefer saat {H1}:{M1}, son sefer saat {H2}:{M2} olarak planlanmıştır ve seferler {ar} dakikada birdir (şekil). Bu hatta günde kaç sefer yapılır?",
          "On a bus route the first departure is at {H1}:{M1} and the last at {H2}:{M2}, with a bus every {ar} minutes (figure). How many departures are there a day?",
          "Auf einer Buslinie fährt der erste Bus um {H1}:{M1}, der letzte um {H2}:{M2}, alle {ar} Minuten einer (Abbildung). Wie viele Abfahrten gibt es am Tag?"),
        S(["İlk ile son sefer arası {dk} dakika.", "Aralık sayısı {dk} ÷ {ar} = {=dk/ar}.", "Sefer sayısı = aralık + 1 = {x}."],
          ["From the first to the last departure is {dk} minutes.", "Number of gaps {dk} ÷ {ar} = {=dk/ar}.", "Departures = gaps + 1 = {x}."],
          ["Zwischen erster und letzter Abfahrt liegen {dk} Minuten.", "Anzahl der Abstände {dk} ÷ {ar} = {=dk/ar}.", "Abfahrten = Abstände + 1 = {x}."]), { level: 2 }),
      K({ hh: { min: 12, max: 18 }, mm: { min: 2, max: 11 }, b1: "60 * hh + 5 * mm", f1: { min: 85, max: 140 }, ara: { min: 10, max: 30 }, FH: "floor(f1 / 60)", FM: "f1 % 60", x: "2 * f1 + ara", d1: "2 * f1", d2: "f1 + ara", d3: "2 * (f1 + ara)", d4: "2 * f1 + ara + 60" }, ["f1 % 5 == 0", "ara % 5 == 0", "FM != 0"],
        T("Bir sinema günü iki film arka arkaya gösteriliyor; her film {FH} saat {FM} dakika sürüyor ve filmler arasında {ara} dakika ara veriliyor (şekil). Gösterim toplam kaç dakika sürer?",
          "On a cinema day two films are shown back to back; each lasts {FH} h {FM} min, with a {ara}-minute break in between (figure). How many minutes does the show last in total?",
          "An einem Kinotag laufen zwei Filme hintereinander; jeder dauert {FH} h {FM} min, dazwischen {ara} Minuten Pause (Abbildung). Wie viele Minuten dauert die Vorstellung insgesamt?"),
        S(["Bir film: {FH} · 60 + {FM} = {f1} dakika.", "İki film: 2 · {f1} = {=2*f1} dakika.", "Toplam = {=2*f1} + {ara} = {x} dakika."],
          ["One film: {FH} · 60 + {FM} = {f1} minutes.", "Two films: 2 · {f1} = {=2*f1} minutes.", "Total = {=2*f1} + {ara} = {x} minutes."],
          ["Ein Film: {FH} · 60 + {FM} = {f1} Minuten.", "Zwei Filme: 2 · {f1} = {=2*f1} Minuten.", "Gesamt = {=2*f1} + {ara} = {x} Minuten."]), { unit: DK }),
      K({ hh: { min: 8, max: 14 }, mm: { min: 2, max: 11 }, b1: "60 * hh + 5 * mm", s1: { min: 20, max: 90 }, s2: { min: 20, max: 90 }, s3: { min: 20, max: 90 }, top: "s1 + s2 + s3", ...SA("b1", "top"), x: "s2", d1: "s1 + s3", d2: "s1 + s2 + s3", d3: "s2 + 10", d4: "s1" }, ["s1 % 5 == 0", "s2 % 5 == 0", "s3 % 5 == 0", "s1 != s2", "s2 != s3", ...SW],
        T("Bir okul gezisi saat {H1}:{M1} itibarıyla başlıyor ve saat {H2}:{M2} itibarıyla bitiyor. Gezide A, B ve C etkinlikleri arka arkaya yapılıyor; A {s1} dakika, C {s3} dakika sürüyor (şekil). B etkinliği kaç dakika sürer?",
          "A school trip starts at {H1}:{M1} and ends at {H2}:{M2}. Activities A, B and C follow one another; A lasts {s1} minutes and C {s3} minutes (figure). How long is activity B, in minutes?",
          "Ein Schulausflug beginnt um {H1}:{M1} und endet um {H2}:{M2}. Die Programmpunkte A, B und C folgen aufeinander; A dauert {s1} Minuten, C {s3} Minuten (Abbildung). Wie lange dauert B, in Minuten?"),
        S(["Toplam süre: {=b1+top} − {b1} = {top} dakika.", "A ve C: {s1} + {s3} = {=s1+s3} dakika.", "B = {top} − {=s1+s3} = {x} dakika."],
          ["Total time: {=b1+top} − {b1} = {top} minutes.", "A and C: {s1} + {s3} = {=s1+s3} minutes.", "B = {top} − {=s1+s3} = {x} minutes."],
          ["Gesamtdauer: {=b1+top} − {b1} = {top} Minuten.", "A und C: {s1} + {s3} = {=s1+s3} Minuten.", "B = {top} − {=s1+s3} = {x} Minuten."]), { unit: DK, level: 2 }),
      K({ hh: { min: 7, max: 9 }, mm: { min: 2, max: 6 }, b1: "60 * hh + 5 * mm", o: { min: 12, max: 18 }, ogle: "15 * o", j: { min: 1, max: 4 }, mola: "pick(j, 30, 45, 60, 90)", a: { min: 10, max: 16 }, ak: "15 * a", gun: "ogle + mola + ak", ...SA("b1", "gun"), x: "5 * (ogle + ak) / 60", d1: "x - 5", d2: "(ogle + ak) / 60", d3: "7 * (ogle + ak) / 60", d4: "x + 5" }, ["(ogle + ak) % 12 == 0", ...SW],
        T("Bir çalışan hafta içi 5 gün, her gün saat {H1}:{M1} itibarıyla işe başlıyor, saat {H2}:{M2} itibarıyla çıkıyor ve arada {mola} dakika mola veriyor (şekil). Molalar dışında haftada kaç saat çalışır?",
          "An employee works 5 weekdays, starting at {H1}:{M1} and finishing at {H2}:{M2}, with a {mola}-minute break each day (figure). Excluding breaks, how many hours are worked per week?",
          "Eine Person arbeitet an 5 Wochentagen von {H1}:{M1} bis {H2}:{M2} mit täglich {mola} Minuten Pause (Abbildung). Wie viele Stunden Arbeit ergeben sich pro Woche ohne Pausen?"),
        S(["Günlük işte kalma: {gun} dakika.", "Mola çıkınca: {gun} − {mola} = {=ogle+ak} dakika.", "Haftalık: 5 · {=ogle+ak} = {=5*(ogle+ak)} dakika = {x} saat."],
          ["Time at work per day: {gun} minutes.", "Minus the break: {gun} − {mola} = {=ogle+ak} minutes.", "Weekly: 5 · {=ogle+ak} = {=5*(ogle+ak)} minutes = {x} h."],
          ["Zeit am Arbeitsplatz pro Tag: {gun} Minuten.", "Ohne Pause: {gun} − {mola} = {=ogle+ak} Minuten.", "Pro Woche: 5 · {=ogle+ak} = {=5*(ogle+ak)} Minuten = {x} h."]), { unit: { tr: "saat", en: "h", de: "h" }, level: 2 }),
    ],
  });
})();
