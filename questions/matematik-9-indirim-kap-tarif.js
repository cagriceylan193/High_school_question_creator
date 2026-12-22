// MATEMATİK · 9. sınıf (Maarif MAT.9 Sayılar, MAT.9 Oran ve Orantı, MAT.9 Problemler): fiyat etiketlerinde yüzde indirim
// ve art arda indirim; ölçekli kaplarda kesirle sıvı miktarı; yemek tarifini kişi sayısına göre ölçekleme (şekilli)
// (#281). Kalıplar TYT'de çıkar; Maarif eşlemesi _mufredat-matematik.js'te. Her kalıp kendi ailesidir; 5 kurgu, her
// kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır. Cevaplar kodla hesaplanır;
// tools/solvers-matematik-9-indirim-kap-tarif.js fiyatı kuruşa çevirip indirimleri sırayla uygulayarak, kabı mililitre
// mililitre doldurup boşaltarak, tarifi kişi başına miktara indirip yeniden çarparak bağımsız olarak hesaplar.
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
  // etiket: eski fiyat (üstü çizili ya da değil), rozetler, yeni fiyat
  const etiket = (f, eski, rozetler, yeni, o = {}) => {
    const s = f.svg(320, 170), x = 12, y = 30;
    s.add(f.poly([[x, y], [x + 170, y], [x + 200, y + 55], [x + 170, y + 110], [x, y + 110]], "obj"), f.poly([[x, y], [x + 170, y], [x + 200, y + 55], [x + 170, y + 110], [x, y + 110]], "ln"), f.circle(x + 172, y + 55, 5, "ln"));
    s.add(f.text(x + 85, y + 16, o.ciz !== false ? L(f, "eski fiyat", "old price", "alter Preis") : L(f, "fiyat", "price", "Preis"), { size: 10, cls: "mut" }), f.text(x + 85, y + 34, eski + " TL", { size: 18, cls: o.ciz !== false ? "mut" : "b" }));
    s.add(f.text(x + 85, y + 62, L(f, "yeni fiyat", "new price", "neuer Preis"), { size: 10, cls: "mut" }), f.text(x + 85, y + 82, yeni, { size: 20, cls: "b" }));
    rozetler.forEach((r, i) => { const x0 = 228, y0 = 26 + i * 52; s.add(f.rect(x0, y0, 86, 40, i ? "liq3" : "liq2", 10), f.rect(x0, y0, 86, 40, "ln", 10), f.text(x0 + 43, y0 + 20, r, { size: 12, cls: "b" })); });
    if (o.alt) s.add(f.text(160, 160, o.alt, { size: 11, cls: "mut" }));
    return s;
  };
  // ölçekli kaplar: [{dolu (0–1), bol (bölme sayısı), et}]
  const kaplar = (f, k, o = {}) => {
    const n = k.length, kw = 64, kh = 120, ara = Math.min(60, (300 - n * kw) / Math.max(1, n - 1)), x0 = 160 - (n * kw + (n - 1) * ara) / 2, y0 = 30, s = f.svg(320, 190);
    k.forEach((c, i) => {
      const x = x0 + i * (kw + ara), h = c.dolu * kh;
      s.add(f.rect(x, y0 + kh - h, kw, h, c.cls || "liq"), f.polyline([[x, y0 - 6], [x, y0 + kh], [x + kw, y0 + kh], [x + kw, y0 - 6]], "ln thick"));
      for (let j = 1; j < c.bol; j++) s.add(f.line(x + kw - 14, y0 + kh - (kh * j) / c.bol, x + kw, y0 + kh - (kh * j) / c.bol, "ln"));
      if (c.et) s.add(f.text(x + kw / 2, y0 + kh + 18, c.et, { size: 12 }));
      if (c.ust) s.add(f.text(x + kw / 2, y0 - 14, c.ust, { size: 12, cls: "b" }));
    });
    if (o.ok) for (let i = 0; i < n - 1; i++) s.add(f.arrow(x0 + i * (kw + ara) + kw + 6, y0 + kh / 2, x0 + (i + 1) * (kw + ara) - 6, y0 + kh / 2, "acc", 6));
    return s;
  };
  // tarif kartı
  const tarif = (f, kisi, satirlar, o = {}) => {
    const s = f.svg(320, 190);
    s.add(f.rect(40, 14, 240, 166, "obj", 8), f.rect(40, 14, 240, 166, "ln", 8), f.text(160, 34, L(f, "Kurabiye (" + kisi + " kişilik)", "Biscuits (serves " + kisi + ")", "Kekse (für " + kisi + " Personen)"), { size: 13, cls: "b" }), f.line(52, 46, 268, 46, "thin"));
    satirlar.forEach(([ad, mik], i) => s.add(f.text(60, 68 + i * 26, ad, { size: 12, a: "start" }), f.text(260, 68 + i * 26, mik, { size: 12, a: "end", cls: "b" })));
    if (o.alt) s.add(f.text(160, 172, o.alt, { size: 11, cls: "mut" }));
    return s;
  };
  const UN = (f) => L(f, "un", "flour", "Mehl"), SEKER = (f) => L(f, "şeker", "sugar", "Zucker"), YUM = (f) => L(f, "yumurta", "eggs", "Eier"), TERE = (f) => L(f, "tereyağı", "butter", "Butter");

  const SEKIL = {
    "mat-9-indirim-etiket": [
      (v, f) => etiket(f, v.P, [PC(f, v.r)], "? TL"),
      (v, f) => etiket(f, v.P, [PC(f, v.r1), "+ " + PC(f, v.r2)], "? TL"),
      (v, f) => etiket(f, v.P, [PC(f, "?")], v.N + " TL"),
      (v, f) => etiket(f, v.P, ["+ " + PC(f, v.r), "− " + PC(f, v.r)], "? TL", { ciz: false }),
      (v, f) => etiket(f, v.P, [L(f, "3 al 2 öde", "3 for 2", "3 für 2")], "? TL", { ciz: false, alt: v.n + L(f, " tane", " items", " Stück") }),
    ],
    "mat-9-kap-kesir": [
      (v, f) => kaplar(f, [{ dolu: v.a / v.b, bol: v.b, et: v.C + " L", ust: "?" }]),
      (v, f) => kaplar(f, [{ dolu: v.a / v.b, bol: v.b }, { dolu: v.c / v.b, bol: v.b, cls: "liq3" }, { dolu: (v.a + v.c) / v.b, bol: v.b, cls: "liq2", ust: "?" }], { ok: true }),
      (v, f) => kaplar(f, [{ dolu: v.a / v.b, bol: v.b, et: "? L", ust: v.W + " L" }]),
      (v, f) => kaplar(f, [{ dolu: v.a / v.b, bol: v.b, et: "? L" }, { dolu: v.c / v.b, bol: v.b, cls: "liq3" }], { ok: true }),
      (v, f) => kaplar(f, [{ dolu: 0, bol: 4, et: v.C + " L" }, { dolu: 0.8, bol: 1, et: v.g + " L", cls: "liq3" }]),
    ],
    "mat-9-tarif-olcek": [
      (v, f) => tarif(f, v.p, [[UN(f), v.F + " g"], [SEKER(f), v.Sk + " g"], [YUM(f), String(v.E)]], { alt: v.q + L(f, " kişi için un = ?", " people: flour = ?", " Personen: Mehl = ?") }),
      (v, f) => tarif(f, v.p, [[UN(f), v.F + " g"], [SEKER(f), v.Sk + " g"], [TERE(f), v.B + " g"]], { alt: L(f, "elde " + v.X + " g un var", v.X + " g flour available", v.X + " g Mehl vorhanden") }),
      (v, f) => tarif(f, v.p, [[UN(f), v.F + " g"], [YUM(f), String(v.E)], [TERE(f), v.B + " g"]], { alt: v.q + L(f, " kişi için yumurta = ?", " people: eggs = ?", " Personen: Eier = ?") }),
      (v, f) => tarif(f, v.p, [[UN(f), v.F + " g"], [SEKER(f), v.Sk + " g"], [TERE(f), v.B + " g"], [YUM(f), String(v.E)]]),
      (v, f) => tarif(f, v.p, [[UN(f), v.F + " g"], [SEKER(f), v.Sk + " g"]], { alt: L(f, "1 kg un " + v.u + " TL", "1 kg flour " + v.u + " TL", "1 kg Mehl " + v.u + " TL") }),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 9, ...t }));
  const ORAN = { i: { min: 1, max: 6 }, r: "pick(i, 10, 20, 25, 30, 40, 50)", k: { min: 2, max: 30 }, P: "20 * k" };

  // ---------- 1) İndirim etiketi ----------
  add({
    id: "mat-9-indirim-etiket", topic: "mat-problemler", level: 1,
    ...K({ ...ORAN, x: "P * (100 - r) / 100", d1: "P * r / 100", d2: "P - r", d3: "P * (100 + r) / 100", d4: "P * (100 - r) / 100 + 10" }, [],
      T("Şekildeki etikette {P} TL olan bir ürüne %{r} indirim uygulanıyor. Ürünün indirimli fiyatı kaç TL olur?",
        "The item on the tag costs {P} TL and gets a {r}% discount. What is the reduced price in TL?",
        "Der Artikel auf dem Etikett kostet {P} TL und wird um {r} % reduziert. Wie hoch ist der reduzierte Preis in TL?"),
      S(["İndirim tutarı: {P} · {r}/100 = {=P*r/100} TL.", "İndirimli fiyat = {P} − {=P*r/100}.", "Fiyat = {x} TL."],
        ["Discount: {P} · {r}/100 = {=P*r/100} TL.", "Reduced price = {P} − {=P*r/100}.", "Price = {x} TL."],
        ["Rabatt: {P} · {r}/100 = {=P*r/100} TL.", "Reduzierter Preis = {P} − {=P*r/100}.", "Preis = {x} TL."]), { unit: "TL" }),
    // Kurgular: tek indirim, art arda iki indirim, fiyatlardan indirim oranı, önce zam sonra indirim, "3 al 2 öde"
    scenarios: [
      {},
      K({ i: { min: 1, max: 4 }, j: { min: 1, max: 4 }, r1: "pick(i, 10, 20, 25, 50)", r2: "pick(j, 10, 20, 25, 50)", k: { min: 1, max: 10 }, P: "400 * k", x: "P * (100 - r1) * (100 - r2) / 10000", d1: "P * (100 - r1 - r2) / 100", d2: "P * (r1 + r2) / 100", d3: "P * (100 - r1) / 100", d4: "P * (100 - r1) * (100 - r2) / 10000 + 20" }, ["r1 != r2"],
        T("Şekildeki {P} TL'lik ürüne önce %{r1}, sonra indirimli fiyat üzerinden %{r2} indirim daha uygulanıyor. Ürünün son fiyatı kaç TL olur?",
          "The {P} TL item first gets {r1}% off, and then another {r2}% off the reduced price. What is the final price in TL?",
          "Der Artikel zu {P} TL wird zuerst um {r1} % und dann vom reduzierten Preis noch einmal um {r2} % reduziert. Wie hoch ist der Endpreis in TL?"),
        S(["İlk indirimden sonra: {P} · {=(100-r1)/100} = {=P*(100-r1)/100} TL.", "İkinci indirim yeni fiyat üzerinden: {=P*(100-r1)/100} · {=(100-r2)/100}.", "Son fiyat = {x} TL."],
          ["After the first discount: {P} · {=(100-r1)/100} = {=P*(100-r1)/100} TL.", "The second discount applies to the new price: {=P*(100-r1)/100} · {=(100-r2)/100}.", "Final price = {x} TL."],
          ["Nach dem ersten Rabatt: {P} · {=(100-r1)/100} = {=P*(100-r1)/100} TL.", "Der zweite Rabatt gilt für den neuen Preis: {=P*(100-r1)/100} · {=(100-r2)/100}.", "Endpreis = {x} TL."]), { unit: "TL" }),
      K({ ...ORAN, N: "P * (100 - r) / 100", x: "r", d1: "100 - r", d2: "P - N", d3: "r + 5", d4: "r / 2" }, [],
        T("Şekildeki etikette ürünün eski fiyatı {P} TL, yeni fiyatı {N} TL olarak yazılmıştır. Ürüne yüzde kaç indirim yapılmıştır?",
          "The tag shows an old price of {P} TL and a new price of {N} TL. What percentage discount was given?",
          "Auf dem Etikett stehen der alte Preis {P} TL und der neue Preis {N} TL. Um wie viel Prozent wurde reduziert?"),
        S(["İndirim tutarı: {P} − {N} = {=P-N} TL.", "Oran = {=P-N} ÷ {P} · 100.", "İndirim = %{x}."],
          ["Discount: {P} − {N} = {=P-N} TL.", "Rate = {=P-N} ÷ {P} · 100.", "Discount = {x}%."],
          ["Rabatt: {P} − {N} = {=P-N} TL.", "Satz = {=P-N} ÷ {P} · 100.", "Rabatt = {x} %."]), { unit: "%" }),
      K({ i: { min: 1, max: 4 }, r: "pick(i, 10, 20, 25, 50)", k: { min: 1, max: 10 }, P: "400 * k", x: "P * (100 + r) * (100 - r) / 10000", d1: "P", d2: "P * (100 - r) / 100", d3: "P * (100 + r) / 100", d4: "P - P * r / 100 + 10" }, [],
        T("Şekildeki {P} TL'lik ürüne önce %{r} zam yapılıyor, sonra yeni fiyat üzerinden %{r} indirim uygulanıyor. Ürünün son fiyatı kaç TL olur?",
          "The {P} TL item first goes up by {r}%, and then the new price is reduced by {r}%. What is the final price in TL?",
          "Der Artikel zu {P} TL wird zuerst um {r} % teurer und dann vom neuen Preis um {r} % reduziert. Wie hoch ist der Endpreis in TL?"),
        S(["Zamdan sonra: {P} · {=(100+r)/100} = {=P*(100+r)/100} TL.", "İndirim yeni fiyat üzerinden: {=P*(100+r)/100} · {=(100-r)/100}.", "Son fiyat = {x} TL (başlangıçtan düşük)."],
          ["After the rise: {P} · {=(100+r)/100} = {=P*(100+r)/100} TL.", "The discount applies to the new price: {=P*(100+r)/100} · {=(100-r)/100}.", "Final price = {x} TL (lower than at the start)."],
          ["Nach der Erhöhung: {P} · {=(100+r)/100} = {=P*(100+r)/100} TL.", "Der Rabatt gilt für den neuen Preis: {=P*(100+r)/100} · {=(100-r)/100}.", "Endpreis = {x} TL (niedriger als am Anfang)."]), { unit: "TL" }),
      K({ k: { min: 2, max: 25 }, P: "5 * k", j: { min: 1, max: 4 }, n: "3 * j", x: "P * 2 * n / 3", d1: "P * n", d2: "P * (n - 1)", d3: "P * n / 3", d4: "P * 2 * n / 3 + P" }, [],
        T("Şekildeki etikette tanesi {P} TL olan üründe \"3 al 2 öde\" kampanyası vardır. Bu üründen {n} tane alan biri kaç TL öder?",
          "The item on the tag costs {P} TL each with a \"3 for 2\" offer. How much does someone pay for {n} of them, in TL?",
          "Der Artikel auf dem Etikett kostet {P} TL pro Stück, mit dem Angebot \"3 für 2\". Wie viel zahlt jemand für {n} Stück in TL?"),
        S(["Her 3 üründen 2'si için ödeme yapılır.", "{n} ürün = {=n/3} üçlü grup ⇒ ödenen ürün sayısı {=n/3} · 2 = {=2*n/3}.", "Ödeme = {=2*n/3} · {P} = {x} TL."],
          ["For every 3 items you pay for 2.", "{n} items = {=n/3} groups of three ⇒ items paid for: {=n/3} · 2 = {=2*n/3}.", "Payment = {=2*n/3} · {P} = {x} TL."],
          ["Bei je 3 Artikeln bezahlt man 2.", "{n} Artikel = {=n/3} Dreiergruppen ⇒ bezahlte Artikel: {=n/3} · 2 = {=2*n/3}.", "Zahlung = {=2*n/3} · {P} = {x} TL."]), { unit: "TL" }),
    ],
  });

  // ---------- 2) Kaplarda kesir ----------
  add({
    id: "mat-9-kap-kesir", topic: "mat-sayilar", level: 1,
    ...K({ j: { min: 1, max: 4 }, b: "pick(j, 4, 5, 6, 8)", a: { min: 1, max: 7 }, m: { min: 1, max: 6 }, C: "b * m", x: "a * m", d1: "C - a * m", d2: "C / a", d3: "a * m + m", d4: "C * a" }, ["a < b"],
      T("Şekildeki {C} litrelik kap eşit {b} bölmeye ayrılmıştır ve {a} bölmesi doludur. Kapta kaç litre su vardır?",
        "The {C}-litre container is marked in {b} equal parts and {a} of them are full. How many litres of water are in it?",
        "Der {C}-Liter-Behälter ist in {b} gleiche Teile eingeteilt, {a} davon sind gefüllt. Wie viele Liter Wasser sind darin?"),
      S(["Kabın {a}/{b} kadarı dolu.", "Su = {C} · {a}/{b}.", "Su = {x} L."],
        ["{a}/{b} of the container is full.", "Water = {C} · {a}/{b}.", "Water = {x} L."],
        ["{a}/{b} des Behälters ist gefüllt.", "Wasser = {C} · {a}/{b}.", "Wasser = {x} L."]), { unit: "L" }),
    // Kurgular: kesirden miktar, iki kabı birleştirme, miktardan kapasite, boşaltmadan kapasite, bardakla doldurma
    scenarios: [
      {},
      K({ j: { min: 1, max: 4 }, b: "pick(j, 5, 6, 8, 10)", a: { min: 1, max: 6 }, c: { min: 1, max: 6 }, x: "(a + c) / b", d1: "(a + c) / (2 * b)", d2: "a * c / b", d3: "(a + c + 1) / b", d4: "abs(a - c) / b" }, ["a + c < b", "a != c"],
        T("Aynı büyüklükteki iki kaptan birinin {a}/{b} kadarı, diğerinin {c}/{b} kadarı suyla doludur. Şekildeki gibi iki kaptaki su, aynı büyüklükteki üçüncü kaba boşaltılıyor. Üçüncü kabın ne kadarı dolar?",
          "Two containers of the same size are {a}/{b} and {c}/{b} full of water. As shown, both are poured into a third container of the same size. What fraction of the third container is filled?",
          "Zwei gleich große Behälter sind zu {a}/{b} und {c}/{b} mit Wasser gefüllt. Wie abgebildet wird beides in einen dritten gleich großen Behälter gegossen. Welcher Bruchteil des dritten Behälters ist gefüllt?"),
        S(["Kaplar aynı büyüklükte olduğundan kesirler doğrudan toplanır.", "{a}/{b} + {c}/{b} = {=a+c}/{b}.", "Doluluk = {=x:k}."],
          ["The containers are the same size, so the fractions simply add.", "{a}/{b} + {c}/{b} = {=a+c}/{b}.", "Filled = {=x:k}."],
          ["Die Behälter sind gleich groß, also werden die Brüche addiert.", "{a}/{b} + {c}/{b} = {=a+c}/{b}.", "Gefüllt = {=x:k}."]), { kesir: true }),
      K({ j: { min: 1, max: 4 }, b: "pick(j, 4, 5, 6, 8)", a: { min: 1, max: 7 }, m: { min: 1, max: 6 }, W: "a * m", x: "b * m", d1: "W * a / b", d2: "W + b", d3: "a * b", d4: "b * m + m" }, ["a < b", "a > 1"],
        T("Şekildeki kap eşit {b} bölmeye ayrılmıştır; {a} bölmesi dolu olduğunda içinde {W} litre su vardır. Kap tamamen dolunca kaç litre su alır?",
          "The container is marked in {b} equal parts; when {a} parts are full it holds {W} litres. How many litres does it hold when completely full?",
          "Der Behälter ist in {b} gleiche Teile eingeteilt; sind {a} Teile gefüllt, enthält er {W} Liter. Wie viele Liter fasst er ganz voll?"),
        S(["{a} bölme {W} litre ⇒ 1 bölme {W} ÷ {a} = {m} litre.", "Kapta {b} bölme var.", "Kapasite = {b} · {m} = {x} L."],
          ["{a} parts hold {W} litres ⇒ 1 part holds {W} ÷ {a} = {m} litres.", "The container has {b} parts.", "Capacity = {b} · {m} = {x} L."],
          ["{a} Teile fassen {W} Liter ⇒ 1 Teil fasst {W} ÷ {a} = {m} Liter.", "Der Behälter hat {b} Teile.", "Fassungsvermögen = {b} · {m} = {x} L."]), { unit: "L" }),
      K({ j: { min: 1, max: 4 }, b: "pick(j, 4, 5, 6, 8)", a: { min: 2, max: 7 }, c: { min: 1, max: 5 }, m: { min: 1, max: 6 }, V: "(a - c) * m", x: "b * m", d1: "V * b", d2: "V + m", d3: "(a - c) * b", d4: "a * m" }, ["a < b", "c < a"],
        T("Şekildeki kap eşit {b} bölmeye ayrılmıştır ve {a} bölmesi doludur. Kaptan {V} litre su alınınca su seviyesi {c} bölmeye iniyor. Kabın tamamı kaç litredir?",
          "The container is marked in {b} equal parts and {a} parts are full. After {V} litres are taken out, the water level drops to {c} parts. What is the full capacity in litres?",
          "Der Behälter ist in {b} gleiche Teile eingeteilt, {a} Teile sind gefüllt. Nachdem {V} Liter entnommen wurden, sinkt der Stand auf {c} Teile. Wie viele Liter fasst der ganze Behälter?"),
        S(["Alınan su {a} − {c} = {=a-c} bölmeye karşılık gelir.", "1 bölme = {V} ÷ {=a-c} = {m} litre.", "Kabın tamamı = {b} · {m} = {x} L."],
          ["The water taken out equals {a} − {c} = {=a-c} parts.", "1 part = {V} ÷ {=a-c} = {m} litres.", "Full capacity = {b} · {m} = {x} L."],
          ["Die entnommene Menge entspricht {a} − {c} = {=a-c} Teilen.", "1 Teil = {V} ÷ {=a-c} = {m} Liter.", "Ganzer Behälter = {b} · {m} = {x} L."]), { unit: "L" }),
      K({ i: { min: 1, max: 3 }, g: "pick(i, 0.2, 0.25, 0.5)", k: { min: 3, max: 12 }, C: "k * 2", x: "C / g", d1: "C * g", d2: "C / g / 2", d3: "C / g + 1", d4: "C + g" }, ["round(C / g) == C / g"],
        T("Şekildeki boş kabın hacmi {C} litredir. Kap, {g} litrelik bir bardakla doldurulacaktır. Kabı tamamen doldurmak için kaç bardak su gerekir?",
          "The empty container holds {C} litres. It is filled with a glass holding {g} litres. How many glasses are needed to fill it completely?",
          "Der leere Behälter fasst {C} Liter. Er wird mit einem Glas zu {g} Litern gefüllt. Wie viele Gläser braucht man, um ihn ganz zu füllen?"),
        S(["Bardak sayısı = kap hacmi ÷ bardak hacmi.", "{C} ÷ {g}.", "Bardak sayısı = {x}."],
          ["Number of glasses = container ÷ glass.", "{C} ÷ {g}.", "Glasses = {x}."],
          ["Anzahl der Gläser = Behälter ÷ Glas.", "{C} ÷ {g}.", "Gläser = {x}."])),
    ],
  });

  // ---------- 3) Tarif ölçekleme ----------
  const TF = { i: { min: 1, max: 3 }, p: "pick(i, 4, 6, 8)", u1: { min: 5, max: 12 }, F: "50 * u1", s1: { min: 2, max: 8 }, Sk: "25 * s1", e1: { min: 1, max: 3 }, E: "e1 * p / 2", b1: { min: 2, max: 6 }, B: "25 * b1" };
  add({
    id: "mat-9-tarif-olcek", topic: "mat-problemler", level: 1,
    ...K({ ...TF, j: { min: 1, max: 4 }, q: "pick(j, 2, 12, 16, 20)", x: "F * q / p", d1: "F * p / q", d2: "F + q", d3: "F * q", d4: "F * q / p + 50" }, ["q != p", "(F * q) % p == 0"],
      T("Şekildeki tarif {p} kişiliktir ve {F} g un kullanılmaktadır. Aynı tarifle {q} kişilik kurabiye yapmak için kaç gram un gerekir?",
        "The recipe shown serves {p} and uses {F} g of flour. How many grams of flour are needed to make the biscuits for {q} people?",
        "Das abgebildete Rezept ist für {p} Personen und braucht {F} g Mehl. Wie viele Gramm Mehl braucht man für {q} Personen?"),
      S(["Kişi başına un: {F} ÷ {p} = {=F/p} g.", "{q} kişi için: {=F/p} · {q}.", "Un = {x} g."],
        ["Flour per person: {F} ÷ {p} = {=F/p} g.", "For {q} people: {=F/p} · {q}.", "Flour = {x} g."],
        ["Mehl pro Person: {F} ÷ {p} = {=F/p} g.", "Für {q} Personen: {=F/p} · {q}.", "Mehl = {x} g."]), { unit: "g" }),
    // Kurgular: kişiye göre un, eldeki undan kişi sayısı, yumurta sayısı, bütün malzemelerin kütlesi, maliyet
    scenarios: [
      {},
      K({ ...TF, j: { min: 1, max: 4 }, q: "pick(j, 2, 12, 16, 20)", X: "F * q / p", x: "q", d1: "p", d2: "X / p", d3: "q + 2", d4: "q / 2" }, ["q != p", "(F * q) % p == 0"],
        T("Şekildeki {p} kişilik tarifte {F} g un kullanılıyor. Elde {X} g un vardır ve unun hepsi kullanılacaktır. Diğer malzemeler yeterli olduğuna göre kaç kişilik kurabiye yapılabilir?",
          "The recipe for {p} people uses {F} g of flour. There are {X} g of flour and all of it will be used. With enough of everything else, how many people can the biscuits serve?",
          "Das Rezept für {p} Personen braucht {F} g Mehl. Es gibt {X} g Mehl, das ganz verbraucht wird. Für wie viele Personen reichen die Kekse, wenn alles andere genug da ist?"),
        S(["Kişi başına un: {F} ÷ {p} = {=F/p} g.", "Kişi sayısı = {X} ÷ {=F/p}.", "Kişi sayısı = {x}."],
          ["Flour per person: {F} ÷ {p} = {=F/p} g.", "People = {X} ÷ {=F/p}.", "People = {x}."],
          ["Mehl pro Person: {F} ÷ {p} = {=F/p} g.", "Personen = {X} ÷ {=F/p}.", "Personen = {x}."])),
      K({ ...TF, j: { min: 1, max: 4 }, q: "pick(j, 2, 12, 16, 20)", x: "E * q / p", d1: "E + q - p", d2: "E * p / q", d3: "E * q / p + 1", d4: "E * 2" }, ["q != p", "(E * q) % p == 0"],
        T("Şekildeki {p} kişilik tarifte {E} yumurta kullanılıyor. {q} kişilik kurabiye için kaç yumurta gerekir?",
          "The recipe for {p} people uses {E} eggs. How many eggs are needed for {q} people?",
          "Das Rezept für {p} Personen braucht {E} Eier. Wie viele Eier braucht man für {q} Personen?"),
        S(["Kişi sayısı {p} değerinden {q} değerine çıkıyor: oran {q}/{p}.", "Yumurta = {E} · {q}/{p}.", "Yumurta = {x}."],
          ["The number of people goes from {p} to {q}: ratio {q}/{p}.", "Eggs = {E} · {q}/{p}.", "Eggs = {x}."],
          ["Die Personenzahl geht von {p} auf {q}: Verhältnis {q}/{p}.", "Eier = {E} · {q}/{p}.", "Eier = {x}."])),
      K({ ...TF, j: { min: 1, max: 4 }, q: "pick(j, 2, 12, 16, 20)", M: "F + Sk + B", x: "M * q / p", d1: "M", d2: "(F + Sk) * q / p", d3: "M * p / q", d4: "M * q / p + 100" }, ["q != p", "(M * q) % p == 0"],
        T("Şekildeki {p} kişilik tarif {q} kişiye göre yapılırsa un, şeker ve tereyağının (yumurta hariç) toplam kütlesi kaç gram olur?",
          "If the recipe for {p} people is made for {q} people, what is the total mass of flour, sugar and butter (without the eggs) in grams?",
          "Wird das Rezept für {p} Personen für {q} Personen gemacht, wie viele Gramm wiegen Mehl, Zucker und Butter (ohne Eier) zusammen?"),
        S(["{p} kişilik: {F} + {Sk} + {B} = {M} g.", "{q} kişi için çarpan {q}/{p}.", "Toplam = {M} · {q}/{p} = {x} g."],
          ["For {p} people: {F} + {Sk} + {B} = {M} g.", "For {q} people the factor is {q}/{p}.", "Total = {M} · {q}/{p} = {x} g."],
          ["Für {p} Personen: {F} + {Sk} + {B} = {M} g.", "Für {q} Personen ist der Faktor {q}/{p}.", "Summe = {M} · {q}/{p} = {x} g."]), { unit: "g" }),
      K({ ...TF, j: { min: 1, max: 4 }, q: "pick(j, 2, 12, 16, 20)", k2: { min: 2, max: 6 }, u: "10 * k2", x: "F * q / p * u / 1000", d1: "F * u / 1000", d2: "F * q / p * u / 100", d3: "q * u", d4: "F * q / p * u / 1000 + u" }, ["q != p", "round(F * q * u / p) % 1000 == 0"],
        T("Şekildeki {p} kişilik tarifte {F} g un kullanılıyor ve unun kilogramı {u} TL'dir. Tarif {q} kişiye göre yapılırsa un için kaç TL harcanır?",
          "The recipe for {p} people uses {F} g of flour, and flour costs {u} TL per kilogram. If the recipe is made for {q} people, how much is spent on flour, in TL?",
          "Das Rezept für {p} Personen braucht {F} g Mehl, ein Kilogramm Mehl kostet {u} TL. Wie viel kostet das Mehl, wenn das Rezept für {q} Personen gemacht wird, in TL?"),
        S(["{q} kişi için un: {F} · {q}/{p} = {=F*q/p} g = {=F*q/p/1000} kg.", "Maliyet = kg · fiyat.", "{=F*q/p/1000} · {u} = {x} TL."],
          ["Flour for {q} people: {F} · {q}/{p} = {=F*q/p} g = {=F*q/p/1000} kg.", "Cost = kg · price.", "{=F*q/p/1000} · {u} = {x} TL."],
          ["Mehl für {q} Personen: {F} · {q}/{p} = {=F*q/p} g = {=F*q/p/1000} kg.", "Kosten = kg · Preis.", "{=F*q/p/1000} · {u} = {x} TL."]), { unit: "TL" }),
    ],
  });
})();
