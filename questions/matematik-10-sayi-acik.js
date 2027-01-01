// MATEMATİK · 10. sınıf, sayılar (açık uçlu, #306): ürün kodunda bölünebilme, tam kare için asal çarpanlar,
// kuvvetlerde son rakam döngüsü, uçuş saatinde kalan ve matbaada formalara bölme. Her kurgunun kendi bağlamı ve şekli vardır.
// Tüm metinler bu proje için özgün yazılmıştır; tools/solvers-matematik-10-sayi-acik.js sayıları tek tek deneyerek bağımsız çözer.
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
    // --- 1) ürün kodunda bölünebilme ---
    {
      vars: { p: { min: 1, max: 9 }, q: { min: 0, max: 9 }, r: { min: 0, max: 9 }, a0: { min: 0, max: 9 }, S: "p + q + r", m: "(9 - (S % 9)) % 9", b9: "((m - a0) % 9 + 9) % 9",
        a5: "if((m + 4) % 9 == 0, 9, (m + 4) % 9)", ab: "max(10 * m, 10 * a5 + 5)", kod: "100 * (100 * p + 10 * q + r) + ab" },
      where: ["S % 3 != 0", "b9 != 0"],
      text: gir("Bir fabrikada ürün kodları beş basamaklı sayılardır ve {p}{q}{r}ab biçimindedir. Burada a ve b birer rakamdır. Kalite kontrol için kodun bazı sayılarla tam bölünmesi isteniyor.",
        "In a factory, product codes are five-digit numbers of the form {p}{q}{r}ab, where a and b are digits. For quality control the code must be divisible by certain numbers.",
        "In einer Fabrik sind Produktcodes fünfstellige Zahlen der Form {p}{q}{r}ab, wobei a und b Ziffern sind. Für die Qualitätskontrolle soll der Code durch bestimmte Zahlen teilbar sein."),
      figure: (v, f) => {
        const s = f.svg(320, 96), h = [f.n(v.p), f.n(v.q), f.n(v.r), "a", "b"];
        h.forEach((t, i) => s.add(f.rect(40 + 48 * i, 24, 44, 50, i < 3 ? "obj" : "liq"), f.rect(40 + 48 * i, 24, 44, 50, "ln"), f.text(62 + 48 * i, 56, t, { size: 18, cls: "b" })));
        return s;
      },
      parts: [
        say(2, "if(a0 % 2 == 0, 3, 2)", ["a = {a0} ise kodun 4 ile bölünmesi için b kaç farklı değer alabilir?", "If a = {a0}, how many values can b take so that the code is divisible by 4?", "Für a = {a0}: Wie viele Werte kann b annehmen, damit der Code durch 4 teilbar ist?"],
          ["4 ile bölünme için son iki basamak {a0}b, 4 ile bölünmelidir: {if:a0 % 2 == 0|b ∈ 0, 4, 8; 3 değer.|b ∈ 2, 6; 2 değer.}", "For divisibility by 4 the last two digits {a0}b must be divisible by 4: {if:a0 % 2 == 0|b ∈ 0, 4, 8; 3 values.|b ∈ 2, 6; 2 values.}", "Für Teilbarkeit durch 4 muss {a0}b durch 4 teilbar sein: {if:a0 % 2 == 0|b ∈ 0, 4, 8; 3 Werte.|b ∈ 2, 6; 2 Werte.}"]),
        say(2, "m", ["Kodun 9 ile bölünmesi için a + b toplamı en az kaç olmalıdır?", "What is the smallest possible value of a + b for the code to be divisible by 9?", "Wie groß muss a + b mindestens sein, damit der Code durch 9 teilbar ist?"],
          ["Rakamlar toplamı {S} + a + b, 9'un katı olmalı. {S} sayısından sonraki ilk 9 katı {=S+m}: a + b = {m}.", "The digit sum {S} + a + b must be a multiple of 9. The next multiple of 9 after {S} is {=S+m}: a + b = {m}.", "Die Quersumme {S} + a + b muss ein Vielfaches von 9 sein. Das nächste nach {S} ist {=S+m}: a + b = {m}."]),
        say(2, "b9", ["a = {a0} iken kodun 9 ile bölünmesi için b kaç olmalıdır?", "If a = {a0}, what must b be for the code to be divisible by 9?", "Für a = {a0}: Welchen Wert muss b haben, damit der Code durch 9 teilbar ist?"],
          ["{S} + {a0} + b = {=S+a0} + b, 9'un katı olmalı; b bir rakam olduğundan b = {b9}.", "{S} + {a0} + b = {=S+a0} + b must be a multiple of 9; as b is a digit, b = {b9}.", "{S} + {a0} + b = {=S+a0} + b muss ein Vielfaches von 9 sein; da b eine Ziffer ist, b = {b9}."],
          { partial: [{ points: 1, text: L3("9 ile bölünme kuralını doğru yazar.", "States the rule for divisibility by 9 correctly.", "Nennt die Teilbarkeitsregel für 9 richtig.") }] }),
        say(2, "kod", ["Kod hem 5 hem 9 ile bölünecekse alabileceği en büyük değer kaçtır?", "If the code must be divisible by both 5 and 9, what is its largest possible value?", "Welcher ist der größtmögliche Code, der durch 5 und durch 9 teilbar ist?"],
          ["5 için b = 0 ya da b = 5. b = 0 iken a = {m}; b = 5 iken a + 5 ≡ {m} (mod 9) ⇒ a = {a5}. Büyük olan son iki basamak {ab}: kod {kod}.", "For 5, b = 0 or b = 5. With b = 0, a = {m}; with b = 5, a + 5 ≡ {m} (mod 9) ⇒ a = {a5}. The larger ending is {ab}: code {kod}.", "Für 5 ist b = 0 oder b = 5. Bei b = 0 ist a = {m}; bei b = 5 gilt a + 5 ≡ {m} (mod 9) ⇒ a = {a5}. Die größere Endung ist {ab}: Code {kod}."],
          { partial: [{ points: 1, text: L3("b'nin 0 ya da 5 olduğunu bulur.", "Finds that b is 0 or 5.", "Findet b = 0 oder b = 5.") }] }),
        yazi(["Bir çalışan \"Kod 2 ile bölünüyorsa 4 ile de bölünür\" diyor. Bu görüşü bir örnekle değerlendiriniz.", "A worker says: if the code is divisible by 2, it is also divisible by 4. Evaluate this claim with an example.", "Jemand sagt: Ist der Code durch 2 teilbar, dann auch durch 4. Bewerte die Aussage mit einem Beispiel."],
          ["Görüş yanlıştır. 2 ile bölünme yalnız son basamağa, 4 ile bölünme son iki basamağa bakar. Örneğin ab = 10 ise kod {=100*(100*p+10*q+r)+10} çifttir ama 10, 4 ile bölünmediği için kod 4 ile bölünmez. Tersi ise doğrudur: 4 ile bölünen her sayı 2 ile de bölünür.", "The claim is false. Divisibility by 2 depends on the last digit, by 4 on the last two digits. For example, with ab = 10 the code {=100*(100*p+10*q+r)+10} is even, but 10 is not divisible by 4, so the code is not. The converse is true: every number divisible by 4 is divisible by 2.", "Die Aussage ist falsch. Teilbarkeit durch 2 hängt an der letzten Ziffer, durch 4 an den letzten beiden. Mit ab = 10 ist der Code {=100*(100*p+10*q+r)+10} gerade, aber 10 ist nicht durch 4 teilbar, also auch der Code nicht. Umgekehrt stimmt es: Jede durch 4 teilbare Zahl ist durch 2 teilbar."],
          [["Görüşün yanlış olduğunu söyler.", "States that the claim is false.", "Sagt, dass die Aussage falsch ist."], ["Karşı örnek verir.", "Gives a counterexample.", "Gibt ein Gegenbeispiel."], ["Tersinin doğru olduğunu belirtir.", "Notes that the converse holds.", "Nennt, dass die Umkehrung gilt."]]),
      ],
    },
    // --- 2) tam kare ve tam küp için asal çarpanlar ---
    {
      vars: { x: { min: 1, max: 5 }, y: { min: 0, max: 3 }, z: { min: 0, max: 2 }, N: "2 ^ x * 3 ^ y * 5 ^ z", k: "2 ^ (x % 2) * 3 ^ (y % 2) * 5 ^ (z % 2)", kc: "2 ^ ((3 - x % 3) % 3) * 3 ^ ((3 - y % 3) % 3) * 5 ^ ((3 - z % 3) % 3)", ke: "(N * k) ^ 0.5" },
      where: ["k > 1", "N >= 24", "N <= 2000", "kc > 1", "y + z > 0"],
      text: gir("Bir tasarımcı, kenarı 1 cm olan kare çıkartmaları {N} adetlik paketler hâlinde satın alıyor. Aynı paketlerden birkaç tane alıp bütün çıkartmaları boşluk bırakmadan tek bir büyük kare oluşturacak biçimde yan yana dizmek istiyor.",
        "A designer buys square stickers with 1 cm sides in packs of {N}. The plan is to buy several such packs and lay all the stickers without gaps to form one large square.",
        "Für ein Designprojekt werden quadratische Aufkleber mit 1 cm Seitenlänge in Packungen zu {N} Stück gekauft. Geplant ist, mehrere Packungen zu kaufen und alle Aufkleber lückenlos zu einem großen Quadrat zu legen."),
      figure: (v, f) => {
        const s = f.svg(320, 130);
        for (let i = 0; i < 3; i++) s.add(f.rect(24 + 66 * i, 30, 54, 70, "obj"), f.rect(24 + 66 * i, 30, 54, 70, "ln"), f.text(51 + 66 * i, 70, f.n(v.N), { size: 13, cls: "b" }));
        s.add(f.text(230, 70, "…", { size: 18 }), f.rect(258, 38, 54, 54, "liq"), f.rect(258, 38, 54, 54, "ln"), f.text(285, 112, L(f, "kare", "square", "Quadrat"), { size: 11, cls: "mut" }));
        return s;
      },
      parts: [
        say(2, "x", ["{N} sayısı asal çarpanlarına ayrıldığında 2'nin üssü kaçtır?", "In the prime factorisation of {N}, what is the exponent of 2?", "Welchen Exponenten hat 2 in der Primfaktorzerlegung von {N}?"],
          ["{N} = 2<sup>{x}</sup> · 3<sup>{y}</sup> · 5<sup>{z}</sup>.", "{N} = 2<sup>{x}</sup> · 3<sup>{y}</sup> · 5<sup>{z}</sup>.", "{N} = 2<sup>{x}</sup> · 3<sup>{y}</sup> · 5<sup>{z}</sup>."]),
        say(2, "k", ["Kare oluşturabilmek için en az kaç paket alınmalıdır?", "What is the least number of packs needed to form a square?", "Wie viele Packungen braucht man mindestens für ein Quadrat?"],
          ["Toplam {N} · k bir tam kare olmalı: bütün üsler çift olmalı. Tek üslü asal çarpanların çarpımı k = {k}.", "{N} · k must be a perfect square: all exponents must be even. The product of the primes with odd exponents is k = {k}.", "{N} · k muss eine Quadratzahl sein: alle Exponenten gerade. Das Produkt der Primfaktoren mit ungeraden Exponenten ist k = {k}."],
          { partial: [{ points: 1, text: L3("Üslerin çift olması gerektiğini belirtir.", "States that exponents must be even.", "Nennt, dass die Exponenten gerade sein müssen.") }] }),
        say(2, "ke", ["Bu durumda oluşan karenin bir kenarı kaç cm olur?", "How long, in cm, is a side of the square then?", "Wie lang ist dann eine Seite des Quadrats in cm?"],
          ["{N} · {k} = {=N*k}; √{=N*k} = {ke}.", "{N} · {k} = {=N*k}; √{=N*k} = {ke}.", "{N} · {k} = {=N*k}; √{=N*k} = {ke}."]),
        say(2, "kc", ["Aynı paketlerde kenarı 1 cm olan küpler olsaydı, bütün küplerle tek bir büyük küp yapmak için en az kaç paket gerekirdi?", "If the packs held cubes with 1 cm edges instead, what is the least number of packs needed to build one large cube from all of them?", "Wären in den Packungen Würfel mit 1 cm Kante: Wie viele Packungen braucht man mindestens für einen großen Würfel?"],
          ["Tam küp için üsler 3'ün katı olmalı: 2<sup>{x}</sup> · 3<sup>{y}</sup> · 5<sup>{z}</sup> sayısını tamamlayan çarpan {kc}.", "For a perfect cube the exponents must be multiples of 3: the factor completing 2<sup>{x}</sup> · 3<sup>{y}</sup> · 5<sup>{z}</sup> is {kc}.", "Für eine Kubikzahl müssen die Exponenten Vielfache von 3 sein: der ergänzende Faktor zu 2<sup>{x}</sup> · 3<sup>{y}</sup> · 5<sup>{z}</sup> ist {kc}."]),
        yazi(["Bir sayının tam kare olması için asal çarpanlarının üsleri nasıl olmalıdır? Nedenini açıklayınız.", "What must the exponents in the prime factorisation of a perfect square be like? Explain why.", "Wie müssen die Exponenten in der Primfaktorzerlegung einer Quadratzahl sein? Begründe."],
          ["Bütün üsler çift olmalıdır. Bir tam kare n · n biçimindedir; n'nin her asal çarpanı çarpımda iki kez yer alır, bu yüzden her üs iki katına çıkar ve çift olur. Tersine bütün üsler çiftse her üssün yarısıyla n bulunur. Örneğin {=N*k} = ({ke})².", "All exponents must be even. A perfect square is n · n; every prime factor of n appears twice, so each exponent doubles and is even. Conversely, if all exponents are even, halving them gives n. For example {=N*k} = ({ke})².", "Alle Exponenten müssen gerade sein. Eine Quadratzahl ist n · n; jeder Primfaktor von n kommt doppelt vor, daher verdoppelt sich jeder Exponent. Sind umgekehrt alle Exponenten gerade, liefert ihre Hälfte n. Zum Beispiel {=N*k} = ({ke})²."],
          [["Üslerin çift olduğunu belirtir.", "States that the exponents are even.", "Nennt gerade Exponenten."], ["n · n çarpımıyla gerekçelendirir.", "Justifies with the product n · n.", "Begründet mit n · n."]]),
      ],
    },
    // --- 3) kuvvetlerde son rakam döngüsü ---
    {
      vars: { ig: { min: 1, max: 4 }, g: "pick(ig, 2, 3, 7, 8)", n1: { min: 13, max: 61 }, n2: { min: 13, max: 61 }, N: { min: 20, max: 90 },
        j1: "(n1 - 1) % 4 + 1", j2: "(n2 - 1) % 4 + 1",
        s1: "pick(ig, pick(j1, 2, 4, 8, 6), pick(j1, 3, 9, 7, 1), pick(j1, 7, 9, 3, 1), pick(j1, 8, 4, 2, 6))", s2: "pick(ig, pick(j2, 2, 4, 8, 6), pick(j2, 3, 9, 7, 1), pick(j2, 7, 9, 3, 1), pick(j2, 8, 4, 2, 6))",
        s4: "pick(ig, 6, 1, 1, 6)", t1: "pick(ig, 2, 3, 7, 8)", t2: "pick(ig, 4, 9, 9, 4)", t3: "pick(ig, 8, 7, 3, 2)" },
      where: ["n1 != n2", "(s1 + s2) % 10 != 0"],
      text: gir("Bir bilgisayar oyununda 1. seviyede {g} puan kazanılıyor ve her yeni seviyede puan bir önceki seviyenin {g} katı oluyor. Böylece n. seviyedeki puan {g}<sup>n</sup> olur.",
        "In a computer game you earn {g} points at level 1, and at each new level the points are {g} times those of the previous level. So level n is worth {g}<sup>n</sup> points.",
        "In einem Computerspiel gibt es auf Stufe 1 {g} Punkte, auf jeder neuen Stufe das {g}-Fache der vorigen. Stufe n bringt also {g}<sup>n</sup> Punkte."),
      figure: (v, f) => {
        const s = f.svg(320, 96);
        s.add(f.table(10, 8, [92, 42, 42, 42, 42, 42], 28, [[L(f, "Seviye", "Level", "Stufe"), "1", "2", "3", "4", "5"], [L(f, "Son rakam", "Last digit", "Endziffer"), f.n(v.t1), f.n(v.t2), f.n(v.t3), "?", "?"]]));
        return s;
      },
      parts: [
        say(2, "s1", ["{n1}. seviyedeki puanın birler basamağı kaçtır?", "What is the units digit of the points at level {n1}?", "Welche Einerziffer hat die Punktzahl auf Stufe {n1}?"],
          ["Birler basamakları {t1}, {t2}, {t3}, {s4} diye 4 adımda bir tekrar eder. {n1} = 4 · {=floor((n1-1)/4)} + {j1}: döngünün {j1}. elemanı, {s1}.", "The units digits {t1}, {t2}, {t3}, {s4} repeat every 4 steps. {n1} = 4 · {=floor((n1-1)/4)} + {j1}: position {j1} of the cycle, {s1}.", "Die Einerziffern {t1}, {t2}, {t3}, {s4} wiederholen sich alle 4 Schritte. {n1} = 4 · {=floor((n1-1)/4)} + {j1}: Stelle {j1} des Zyklus, {s1}."],
          { partial: [{ points: 1, text: L3("Döngünün 4 adımlık olduğunu bulur.", "Finds that the cycle has length 4.", "Findet die Zykluslänge 4.") }] }),
        say(2, "floor(N / 4)", ["1. seviyeden {N}. seviyeye kadar (ikisi de dâhil) kaç seviyede puanın birler basamağı {s4} olur?", "From level 1 to level {N} (both included), at how many levels is the units digit {s4}?", "Auf wie vielen Stufen von 1 bis {N} (einschließlich) ist die Einerziffer {s4}?"],
          ["Birler basamağı {s4}, seviye 4'ün katı olduğunda olur: 4, 8, …; {N} / 4 bölümünün tam kısmı {=floor(N/4)}.", "The units digit is {s4} exactly when the level is a multiple of 4: 4, 8, …; the whole part of {N} / 4 is {=floor(N/4)}.", "Die Einerziffer ist {s4} genau bei Vielfachen von 4: 4, 8, …; ganzzahliger Teil von {N} / 4 ist {=floor(N/4)}."]),
        say(2, "(s1 + s2) % 10", ["{n1}. ve {n2}. seviyelerin puanları toplanırsa toplamın birler basamağı kaç olur?", "If the points of levels {n1} and {n2} are added, what is the units digit of the sum?", "Welche Einerziffer hat die Summe der Punkte der Stufen {n1} und {n2}?"],
          ["Birler basamakları {s1} ve {s2}; {s1} + {s2} = {=s1+s2}, birler basamağı {=(s1+s2)%10}.", "The units digits are {s1} and {s2}; {s1} + {s2} = {=s1+s2}, units digit {=(s1+s2)%10}.", "Die Einerziffern sind {s1} und {s2}; {s1} + {s2} = {=s1+s2}, Einerziffer {=(s1+s2)%10}."]),
        say(2, "s1 % 5", ["{n1}. seviyedeki puanın 5 ile bölümünden kalan kaçtır?", "What is the remainder when the points at level {n1} are divided by 5?", "Welchen Rest lässt die Punktzahl auf Stufe {n1} bei Division durch 5?"],
          ["5 ile bölümden kalanı birler basamağı belirler: {s1} sayısının 5 ile bölümünden kalan {=s1%5}.", "The units digit decides the remainder mod 5: {s1} leaves {=s1%5}.", "Der Rest mod 5 hängt an der Einerziffer: {s1} lässt den Rest {=s1%5}."]),
        yazi(["Puanların birler basamağının neden 4 seviyede bir tekrar ettiğini açıklayınız.", "Explain why the units digit of the points repeats every 4 levels.", "Erkläre, warum sich die Einerziffer alle 4 Stufen wiederholt."],
          ["Bir çarpımın birler basamağı yalnız çarpanların birler basamağına bağlıdır. Her seviyede yalnız önceki birler basamağı {g} ile çarpılıp son rakam alınır: {t1} → {t2} → {t3} → {s4} → {t1}. {s4} · {g} işleminin son rakamı yeniden {t1} olduğu için aynı dört rakam sırayla tekrar eder.", "The units digit of a product depends only on the units digits of the factors. At each level only the previous units digit is multiplied by {g}: {t1} → {t2} → {t3} → {s4} → {t1}. Since {s4} · {g} ends in {t1} again, the same four digits repeat.", "Die Einerziffer eines Produkts hängt nur von den Einerziffern der Faktoren ab. Auf jeder Stufe wird nur die vorige Einerziffer mit {g} multipliziert: {t1} → {t2} → {t3} → {s4} → {t1}. Da {s4} · {g} wieder auf {t1} endet, wiederholen sich dieselben vier Ziffern."],
          [["Son rakamın yalnız son rakamlara bağlı olduğunu belirtir.", "States that the last digit depends only on last digits.", "Nennt die Abhängigkeit nur von Endziffern."], ["Döngünün başa döndüğünü gösterir.", "Shows that the cycle returns to the start.", "Zeigt die Rückkehr zum Anfang."]]),
      ],
    },
    // --- 4) uçuş saatinde kalan ---
    {
      vars: { h0: { min: 6, max: 22 }, D: { min: 27, max: 80 }, z: { min: 1, max: 3 }, iP: { min: 1, max: 8 }, P: "pick(iP, 5, 7, 9, 10, 14, 15, 16, 18)", Ld: "pick(iP, 24, 24, 8, 12, 12, 8, 3, 4)" },
      where: ["(h0 + D) % 24 != 0", "(h0 + D + z) % 24 != 0", "(h0 + D) % 24 != h0"],
      text: gir("Bir kargo uçağı saat {h0}.00'da kalkıyor. Aktarmalarla birlikte yolculuk {D} saat sürüyor. Varış şehrinin saati kalkış şehrinden {z} saat ileridir.",
        "A cargo plane departs at {h0}:00. With stopovers, the journey takes {D} hours. The destination's clock is {z} hours ahead of the departure city.",
        "Ein Frachtflugzeug startet um {h0}:00 Uhr. Mit Zwischenstopps dauert die Reise {D} Stunden. Die Uhr am Zielort geht {z} Stunden vor."),
      figure: (v, f) => {
        const s = f.svg(320, 100);
        s.add(f.arrow(40, 56, 280, 56, "ln thick", 8), f.circle(40, 56, 5, "dot"), f.circle(280, 56, 5, "obj"));
        s.add(f.text(40, 86, L(f, "kalkış ", "dep. ", "Abflug ") + f.n(v.h0) + L(f, ".00", ":00", ":00"), { size: 12, cls: "b" }), f.text(280, 86, L(f, "varış ?", "arr. ?", "Ankunft ?"), { size: 12, cls: "b" }), f.text(160, 40, f.n(v.D) + L(f, " saat", " hours", " Stunden"), { size: 12, halo: true }));
        return s;
      },
      parts: [
        say(2, "(h0 + D) % 24", ["Uçak, kalkış şehrinin saatine göre saat kaçta iner? (Saati 0 ile 23 arasında bir tam sayı olarak yazınız.)", "At what hour, in the departure city's time, does the plane land? (Give a whole number from 0 to 23.)", "Um wie viel Uhr landet das Flugzeug nach der Zeit der Abflugstadt? (Ganze Zahl von 0 bis 23.)"],
          ["{h0} + {D} = {=h0+D}; {=h0+D} = 24 · {=floor((h0+D)/24)} + {=(h0+D)%24}. Saat {=(h0+D)%24}.00.", "{h0} + {D} = {=h0+D}; {=h0+D} = 24 · {=floor((h0+D)/24)} + {=(h0+D)%24}. It is {=(h0+D)%24}:00.", "{h0} + {D} = {=h0+D}; {=h0+D} = 24 · {=floor((h0+D)/24)} + {=(h0+D)%24}. Es ist {=(h0+D)%24}:00 Uhr."],
          { partial: [{ points: 1, text: L3("24 ile bölümden kalanı kullanır.", "Uses the remainder on division by 24.", "Verwendet den Rest bei Division durch 24.") }] }),
        say(2, "floor((h0 + D) / 24)", ["Uçak kalkış gününden kaç gün sonra iner?", "How many days after the day of departure does the plane land?", "Wie viele Tage nach dem Abflugtag landet das Flugzeug?"],
          ["Bölüm {=floor((h0+D)/24)}: iniş {=floor((h0+D)/24)} gün sonradır.", "The quotient is {=floor((h0+D)/24)}: it lands {=floor((h0+D)/24)} days later.", "Der Quotient ist {=floor((h0+D)/24)}: Landung {=floor((h0+D)/24)} Tage später."]),
        say(2, "(h0 + D + z) % 24", ["İniş anında varış şehrinde saat kaçtır?", "What time is it in the destination city at landing?", "Wie spät ist es bei der Landung am Zielort?"],
          ["{=(h0+D)%24} + {z} = {=(h0+D)%24+z}; 24 ile bölümden kalan {=(h0+D+z)%24}.", "{=(h0+D)%24} + {z} = {=(h0+D)%24+z}; remainder mod 24 is {=(h0+D+z)%24}.", "{=(h0+D)%24} + {z} = {=(h0+D)%24+z}; Rest mod 24 ist {=(h0+D+z)%24}."]),
        say(2, "Ld + 1", ["Aynı uçak seferi her {P} saatte bir tekrarlanıyor ve ilk sefer saat {h0}.00'da. Kaçıncı sefer ilk kez yeniden saat {h0}.00'da kalkar?", "The same flight repeats every {P} hours, the first at {h0}:00. Which flight is the first to leave again at {h0}:00?", "Der Flug wiederholt sich alle {P} Stunden, der erste um {h0}:00 Uhr. Der wievielte Flug startet erstmals wieder um {h0}:00 Uhr?"],
          ["{P} · n, 24'ün katı olmalı: en küçük n = {Ld} ({P} · {Ld} = {=P*Ld}). Bu, ilk seferden {Ld} sefer sonrası, yani {=Ld+1}. seferdir.", "{P} · n must be a multiple of 24: the smallest n is {Ld} ({P} · {Ld} = {=P*Ld}). That is {Ld} flights after the first, i.e. flight {=Ld+1}.", "{P} · n muss ein Vielfaches von 24 sein: kleinstes n = {Ld} ({P} · {Ld} = {=P*Ld}). Das ist {Ld} Flüge nach dem ersten, also Flug {=Ld+1}."],
          { partial: [{ points: 1, text: L3("{P} ile 24'ün ortak katını kullanır.", "Uses a common multiple of {P} and 24.", "Verwendet ein gemeinsames Vielfaches von {P} und 24.") }] }),
        yazi(["Saat hesaplarında neden 24 ile bölümden kalan kullanılır? Açıklayınız.", "Explain why remainders on division by 24 are used for clock times.", "Erkläre, warum man bei Uhrzeiten den Rest bei Division durch 24 verwendet."],
          ["Saat her 24 saatte bir aynı değere döner. Geçen süre 24 · q + r biçiminde yazılırsa 24 · q saat tam günlerdir ve saati değiştirmez; yalnız kalan r saat ilerletir. Bu yüzden saat, toplamın 24 ile bölümünden kalandır; bölüm q ise geçen gün sayısını verir.", "The clock returns to the same value every 24 hours. Writing the elapsed time as 24 · q + r, the 24 · q hours are whole days and do not change the time; only the remainder r moves it. So the time is the remainder of the total on division by 24, and the quotient q counts the days.", "Die Uhr kehrt alle 24 Stunden zum selben Wert zurück. Schreibt man die Dauer als 24 · q + r, sind 24 · q Stunden ganze Tage und ändern die Uhrzeit nicht; nur der Rest r verschiebt sie. Daher ist die Uhrzeit der Rest bei Division durch 24; der Quotient q zählt die Tage."],
          [["Saatin 24 saatte bir tekrarladığını belirtir.", "States that the clock repeats every 24 hours.", "Nennt die Wiederholung alle 24 Stunden."], ["Bölümün gün sayısı, kalanın saat olduğunu açıklar.", "Explains quotient as days and remainder as time.", "Erklärt Quotient als Tage, Rest als Uhrzeit."]]),
      ],
    },
    // --- 5) matbaada formalar ---
    {
      vars: { F: { values: [8, 16, 32] }, n: { min: 90, max: 400 }, sy: { min: 40, max: 380 }, K: { values: [200, 250, 500, 1000] }, fs: "ceil(n / F)" },
      where: ["n % F != 0", "sy < n", "sy % F != 0"],
      text: gir("Bir matbaada kitaplar formalar hâlinde basılır: her formada {F} sayfa vardır ve bir forma yarım kullanılsa bile tam basılır. Basılacak bir romanın {n} sayfası vardır.",
        "A printing house prints books in signatures of {F} pages each; a signature is printed in full even if only part of it is used. A novel to be printed has {n} pages.",
        "Eine Druckerei druckt Bücher in Bogen zu je {F} Seiten; ein Bogen wird ganz gedruckt, auch wenn er nur teilweise gebraucht wird. Ein Roman hat {n} Seiten."),
      figure: (v, f) => {
        const s = f.svg(320, 110);
        for (let i = 0; i < 4; i++) s.add(f.rect(20 + 58 * i, 30, 50, 60, "obj"), f.rect(20 + 58 * i, 30, 50, 60, "ln"), f.text(45 + 58 * i, 64, f.n(v.F), { size: 13, cls: "b" }));
        s.add(f.text(262, 64, "…", { size: 18 }), f.text(160, 20, L(f, "forma başına sayfa", "pages per signature", "Seiten je Bogen"), { size: 11, cls: "mut" }));
        return s;
      },
      parts: [
        say(2, "fs", ["Roman için kaç forma basılır?", "How many signatures are printed for the novel?", "Wie viele Bogen werden für den Roman gedruckt?"],
          ["{n} = {F} · {=floor(n/F)} + {=n%F}; kalan sayfalar için bir forma daha: {fs}.", "{n} = {F} · {=floor(n/F)} + {=n%F}; one more signature for the rest: {fs}.", "{n} = {F} · {=floor(n/F)} + {=n%F}; ein Bogen mehr für den Rest: {fs}."],
          { partial: [{ points: 1, text: L3("Bölmeyi doğru yapar ama artan sayfaları unutur.", "Divides correctly but forgets the leftover pages.", "Teilt richtig, vergisst aber den Rest.") }] }),
        say(2, "F * fs - n", ["Son formada kaç sayfa boş kalır?", "How many pages of the last signature stay blank?", "Wie viele Seiten des letzten Bogens bleiben leer?"],
          ["{F} · {fs} − {n} = {=F*fs-n}.", "{F} · {fs} − {n} = {=F*fs-n}.", "{F} · {fs} − {n} = {=F*fs-n}."]),
        say(2, "ceil(sy / F)", ["Romanın {sy}. sayfası kaçıncı formadadır?", "In which signature is page {sy} of the novel?", "Im wievielten Bogen steht Seite {sy}?"],
          ["{sy} = {F} · {=floor(sy/F)} + {=sy%F}; ilk {=floor(sy/F)} forma dolduktan sonraki formada: {=ceil(sy/F)}.", "{sy} = {F} · {=floor(sy/F)} + {=sy%F}; it comes after the first {=floor(sy/F)} full signatures: {=ceil(sy/F)}.", "{sy} = {F} · {=floor(sy/F)} + {=sy%F}; nach den ersten {=floor(sy/F)} vollen Bogen: {=ceil(sy/F)}."]),
        say(2, "K * fs", ["Romandan {K} adet basılacaksa toplam kaç forma basılır?", "If {K} copies of the novel are printed, how many signatures are printed in total?", "Wie viele Bogen werden für {K} Exemplare insgesamt gedruckt?"],
          ["{K} · {fs} = {=K*fs}.", "{K} · {fs} = {=K*fs}.", "{K} · {fs} = {=K*fs}."]),
        yazi(["Bir çalışan forma sayısını {n} / {F} bölümünün tam kısmı olarak hesaplıyor. Bu yöntemin ne zaman doğru, ne zaman yanlış sonuç verdiğini açıklayınız.", "A worker takes the whole part of {n} / {F} as the number of signatures. Explain when this method is right and when it is wrong.", "Jemand nimmt den ganzzahligen Teil von {n} / {F} als Bogenzahl. Erkläre, wann das stimmt und wann nicht."],
          ["Sayfa sayısı {F} sayısının tam katıysa kalan sıfırdır ve yöntem doğrudur. Kalan sıfır değilse artan sayfalar için bir forma daha gerekir; tam kısım bir eksik sonuç verir. Bu romanda kalan {=n%F} olduğundan doğru sayı {=floor(n/F)} değil {fs} olur: bölüm yukarı yuvarlanmalıdır.", "If the number of pages is a multiple of {F}, the remainder is zero and the method is right. Otherwise the leftover pages need one more signature, so the whole part is one too few. Here the remainder is {=n%F}, so the correct number is {fs}, not {=floor(n/F)}: the quotient must be rounded up.", "Ist die Seitenzahl ein Vielfaches von {F}, ist der Rest null und das Vorgehen richtig. Sonst braucht der Rest einen weiteren Bogen; der ganzzahlige Teil ist dann um eins zu klein. Hier ist der Rest {=n%F}, also sind es {fs} und nicht {=floor(n/F)} Bogen: Man muss aufrunden."],
          [["Kalanın sıfır olduğu durumu ayırır.", "Distinguishes the case with zero remainder.", "Unterscheidet den Fall Rest null."], ["Kalan varsa yukarı yuvarlanması gerektiğini söyler.", "States that one must round up if there is a remainder.", "Nennt das Aufrunden bei Rest."]]),
      ],
    },
  ];
  add({ id: "yazili-mat-10-sayi-kalan", topic: "mat-sayilar", level: 2, type: "yazili", skills: ["model", "hesap", "gerekce"], ...AC[0], scenarios: [{}, ...AC.slice(1)] });
})();
