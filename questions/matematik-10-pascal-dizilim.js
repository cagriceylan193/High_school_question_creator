// MATEMATİK · 10. sınıf (Maarif MAT.10 Sayma ve olasılık): Pascal üçgeni ve dairesel (yuvarlak masa) dizilişler
// (şekilli) (#257). Kalıplar TYT/AYT'de çıkar; Maarif eşlemesi _mufredat-matematik.js'te. Her kalıp kendi ailesidir;
// 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün olarak yazılmıştır. Cevaplar kodla
// hesaplanır; tools/solvers-matematik-10-pascal-dizilim.js Pascal üçgenini toplama kuralıyla satır satır kurarak ve
// dairesel dizilişleri bütün sıralamaları üretip dönmeleri (ve bileklikte ters çevirmeyi) aynı sayarak yeniden hesaplar.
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
  const C = (n, k) => { let r = 1; for (let i = 1; i <= k; i++) r = (r * (n - k + i)) / i; return Math.round(r); };
  // Pascal üçgeni 0..R satır; o.gizli: "n,r" hücreleri "?"; o.vurgu: daireli hücreler; o.satir: daireli satır; o.bos: boş kutulu satır
  const pascal = (f, R, o = {}) => {
    const H = 34 + (R + 1) * 26 + (o.alt ? 26 : 0), s = f.svg(340, H), cx = 170, dx = Math.min(34, 316 / (R + 1));
    for (let n = 0; n <= R; n++) for (let r = 0; r <= n; r++) {
      const x = cx + (r - n / 2) * dx, y = 22 + n * 26, key = n + "," + r;
      if ((o.vurgu || []).includes(key) || o.satir === n) s.add(f.circle(x, y, 13, "liq"));
      if (o.bos === n) { s.add(f.rect(x - 12, y - 10, 24, 20, "obj")); continue; }
      s.add(f.text(x, y, (o.gizli || []).includes(key) ? "?" : String(C(n, r)), { size: 12, cls: (o.gizli || []).includes(key) ? "b" : undefined }));
    }
    if (o.alt) s.add(f.text(cx, H - 14, o.alt, { size: 12, cls: "mut" }));
    return s;
  };
  // yuvarlak masa: n sandalye; o.renk: sandalye sınıfları; o.ad: sandalye yazıları; o.bileklik: masa yerine ip
  const masa = (f, n, o = {}) => {
    const s = f.svg(280, 240), cx = 140, cy = 116, R = o.bileklik ? 74 : 86;
    if (o.bileklik) for (let i = 0; i < n; i++) { // boncuklar arası ip parçaları
      const a1 = Math.PI / 2 - (2 * Math.PI * i) / n, a2 = a1 - (2 * Math.PI) / n, p1 = [cx + R * Math.cos(a1), cy - R * Math.sin(a1)], p2 = [cx + R * Math.cos(a2), cy - R * Math.sin(a2)];
      const L = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]), ux = (p2[0] - p1[0]) / L, uy = (p2[1] - p1[1]) / L;
      s.add(f.line(p1[0] + 15 * ux, p1[1] + 15 * uy, p2[0] - 15 * ux, p2[1] - 15 * uy, "ln"));
    }
    else s.add(f.circle(cx, cy, 56, "obj"), f.text(cx, cy, f.et("masa", "table", "Tisch"), { size: 12, cls: "mut" }));
    for (let i = 0; i < n; i++) {
      const a = Math.PI / 2 - (2 * Math.PI * i) / n, x = cx + R * Math.cos(a), y = cy - R * Math.sin(a), cls = (o.renk && o.renk[i]) || "obj";
      s.add(f.circle(x, y, o.bileklik ? 13 : 16, cls), f.circle(x, y, o.bileklik ? 13 : 16, "ln"));
      if (o.ad && o.ad[i]) s.add(f.text(x, y, o.ad[i], { size: 12, cls: "b" }));
    }
    if (o.alt) s.add(f.text(cx, 228, o.alt, { size: 12, cls: "mut" }));
    return s;
  };
  const harf = (n) => "ABCDEFGHIJ".slice(0, n).split("");

  const SEKIL = {
    "mat-10-pascal": [
      (v, f) => pascal(f, v.n, { gizli: [v.n + "," + v.r] }),
      (v, f) => pascal(f, v.n, { bos: v.n, alt: f.et(v.n + ". satırın toplamı = ?", "sum of row " + v.n + " = ?", "Summe der Zeile " + v.n + " = ?") }),
      (v, f) => pascal(f, v.n, { satir: v.n, alt: f.et("", "expansion of ", "Entwicklung von ") + "(x + 2y)" + "⁰¹²³⁴⁵⁶⁷⁸⁹"[v.n] + f.et(" açılımı", "", "") }),
      (v, f) => pascal(f, v.n + 1, { vurgu: Array.from({ length: v.n - 1 }, (_, i) => i + 2 + ",2"), alt: f.et("Daireli sayıların toplamı = ?", "sum of the circled numbers = ?", "Summe der eingekreisten Zahlen = ?") }),
      (v, f) => pascal(f, 4, { alt: f.et("Bir satır: 1, a, ", "one row: 1, a, ", "eine Zeile: 1, a, ") + v.c + ", …" }),
    ],
    "mat-10-dairesel-dizilim": [
      (v, f) => masa(f, v.n, { ad: harf(v.n) }),
      (v, f) => masa(f, v.n, { renk: ["liq2", "liq2"], ad: ["A", "B"], alt: f.et("A ile B yan yana", "A and B side by side", "A und B nebeneinander") }),
      (v, f) => masa(f, v.n, { renk: ["liq2", "obj", "liq2"], ad: ["A", "", "B"], alt: f.et("A ile B yan yana değil", "A and B not side by side", "A und B nicht nebeneinander") }),
      (v, f) => masa(f, v.n, { bileklik: true, renk: ["liq", "liq2", "liq3", "obj", "liq", "liq2", "liq3"].slice(0, v.n), ad: harf(v.n) }),
      (v, f) => masa(f, 2 * v.n, { renk: Array.from({ length: 2 * v.n }, (_, i) => (i % 2 ? "liq2" : "liq")), ad: Array.from({ length: 2 * v.n }, (_, i) => (i % 2 ? "K" : "E")) }),
    ],
  };
  const sekilli = (t) => { const fg = SEKIL[t.id]; if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (t) => QB.add(sekilli({ subject: "matematik", grade: 10, ...t }));

  // ---------- 1) Pascal üçgeni ----------
  add({
    id: "mat-10-pascal", topic: "mat-olasilik", level: 2,
    ...K({ n: { min: 5, max: 8 }, r: { min: 2, max: 6 }, x: "comb(n, r)", d1: "comb(n, r - 1)", d2: "comb(n - 1, r)", d3: "comb(n + 1, r)", d4: "n * r" }, ["r <= n - 2"],
      T("Şekildeki Pascal üçgeninde soru işaretli yere hangi sayı gelir?",
        "Which number belongs in the place marked with a question mark in Pascal's triangle?",
        "Welche Zahl gehört im Pascalschen Dreieck an die Stelle mit dem Fragezeichen?"),
      S(["Pascal üçgeninde her sayı, hemen üstündeki iki sayının toplamıdır.", "Üstteki sayılar {=comb(n-1,r-1)} ve {=comb(n-1,r)}.", "{=comb(n-1,r-1)} + {=comb(n-1,r)} = {x}; bu sayı C({n}, {r}) değeridir."],
        ["In Pascal's triangle each number is the sum of the two numbers just above it.", "The numbers above are {=comb(n-1,r-1)} and {=comb(n-1,r)}.", "{=comb(n-1,r-1)} + {=comb(n-1,r)} = {x}, which is C({n}, {r})."],
        ["Im Pascalschen Dreieck ist jede Zahl die Summe der beiden Zahlen direkt darüber.", "Darüber stehen {=comb(n-1,r-1)} und {=comb(n-1,r)}.", "{=comb(n-1,r-1)} + {=comb(n-1,r)} = {x}, also C({n}, {r})."])),
    // Kurgular: eksik sayı, satır toplamı, iki terimli katsayı, çapraz toplam (hokey sopası), satırdan n'yi bulma
    scenarios: [
      {},
      K({ n: { min: 5, max: 9 }, x: "pow(2, n)", d1: "pow(2, n) - 1", d2: "2 * n", d3: "pow(2, n + 1)", d4: "n * n" }, [],
        T("Şekildeki Pascal üçgeninin en üst satırı 0. satırdır. Boş kutularla gösterilen {n}. satırdaki sayıların toplamı kaçtır?",
          "The top row of Pascal's triangle is row 0. What is the sum of the numbers in row {n}, shown as empty boxes?",
          "Die oberste Zeile des Pascalschen Dreiecks ist Zeile 0. Wie groß ist die Summe der Zahlen in Zeile {n}, die als leere Kästchen gezeigt ist?"),
        S(["Her satırın toplamı bir önceki satırın toplamının 2 katıdır: 1, 2, 4, 8, …", "{n}. satırın toplamı 2 üzeri {n}.", "Toplam = {x}."],
          ["Each row sum is twice the one before: 1, 2, 4, 8, …", "Row {n} sums to 2 to the power {n}.", "Sum = {x}."],
          ["Jede Zeilensumme ist doppelt so groß wie die vorige: 1, 2, 4, 8, …", "Zeile {n} hat die Summe 2 hoch {n}.", "Summe = {x}."])),
      K({ n: { min: 4, max: 6 }, r: { min: 1, max: 5 }, x: "comb(n, r) * pow(2, n - r)", d1: "comb(n, r)", d2: "comb(n, r) * pow(2, r)", d3: "pow(2, n - r)", d4: "comb(n, r) * 2 * (n - r)" }, ["r <= n - 1"],
        T("Şekilde Pascal üçgeninin {n}. satırı dairelerle gösterilmiştir. (x + 2y) üzeri {n} açılımında x üzeri {r} · y üzeri {=n-r} teriminin katsayısı kaçtır?",
          "Row {n} of Pascal's triangle is circled. In the expansion of (x + 2y) to the power {n}, what is the coefficient of x to the {r} · y to the {=n-r}?",
          "Zeile {n} des Pascalschen Dreiecks ist eingekreist. Wie lautet in der Entwicklung von (x + 2y) hoch {n} der Koeffizient von x hoch {r} · y hoch {=n-r}?"),
        S(["(a + b) üzeri {n} açılımının katsayıları {n}. satırdır; bu terime C({n}, {r}) = {=comb(n,r)} düşer.", "b = 2y olduğundan 2 üzeri {=n-r} = {=pow(2,n-r)} ile çarpılır.", "Katsayı = {=comb(n,r)} · {=pow(2,n-r)} = {x}."],
          ["The coefficients of (a + b) to the {n} form row {n}; this term gets C({n}, {r}) = {=comb(n,r)}.", "Since b = 2y, multiply by 2 to the {=n-r} = {=pow(2,n-r)}.", "Coefficient = {=comb(n,r)} · {=pow(2,n-r)} = {x}."],
          ["Die Koeffizienten von (a + b) hoch {n} bilden Zeile {n}; dieser Term erhält C({n}, {r}) = {=comb(n,r)}.", "Wegen b = 2y wird mit 2 hoch {=n-r} = {=pow(2,n-r)} multipliziert.", "Koeffizient = {=comb(n,r)} · {=pow(2,n-r)} = {x}."])),
      K({ n: { min: 4, max: 8 }, x: "comb(n + 1, 3)", d1: "comb(n, 3)", d2: "comb(n + 1, 2)", d3: "comb(n, 2)", d4: "comb(n + 1, 3) + 1" }, [],
        T("Şekildeki Pascal üçgeninde 2. satırdan {n}. satıra kadar her satırın soldan üçüncü sayısı daire içine alınmıştır. Daireli sayıların toplamı kaçtır?",
          "In Pascal's triangle the third number from the left in each row from row 2 to row {n} is circled. What is the sum of the circled numbers?",
          "Im Pascalschen Dreieck ist in jeder Zeile von Zeile 2 bis Zeile {n} die dritte Zahl von links eingekreist. Wie groß ist die Summe der eingekreisten Zahlen?"),
        S(["Bir çapraz üzerindeki sayıların toplamı, son sayının sağ altındaki sayıya eşittir.", "Toplam C(2, 2) + C(3, 2) + … + C({n}, 2) = C({=n+1}, 3).", "C({=n+1}, 3) = {x}."],
          ["The sum along a diagonal equals the number just below and to the right of its last entry.", "Sum C(2, 2) + C(3, 2) + … + C({n}, 2) = C({=n+1}, 3).", "C({=n+1}, 3) = {x}."],
          ["Die Summe entlang einer Diagonale ist gleich der Zahl rechts unterhalb des letzten Eintrags.", "Summe C(2, 2) + C(3, 2) + … + C({n}, 2) = C({=n+1}, 3).", "C({=n+1}, 3) = {x}."])),
      K({ n: { min: 6, max: 13 }, c: "n * (n - 1) / 2", x: "n", d1: "n - 1", d2: "n + 1", d3: "2 * n", d4: "n - 2" }, [],
        T("Şekildeki Pascal üçgeninin aşağıdaki bir satırı soldan 1, a, {c}, … biçiminde başlıyor. Buna göre a kaçtır?",
          "A lower row of Pascal's triangle starts from the left with 1, a, {c}, … What is a?",
          "Eine weiter unten liegende Zeile des Pascalschen Dreiecks beginnt von links mit 1, a, {c}, … Wie groß ist a?"),
        S(["n. satır 1, n, n · (n − 1) / 2, … diye başlar.", "n · (n − 1) / 2 = {c} ⇒ n · (n − 1) = {=2*c} = {n} · {=n-1}.", "a = n = {x}."],
          ["Row n starts with 1, n, n · (n − 1) / 2, …", "n · (n − 1) / 2 = {c} ⇒ n · (n − 1) = {=2*c} = {n} · {=n-1}.", "a = n = {x}."],
          ["Zeile n beginnt mit 1, n, n · (n − 1) / 2, …", "n · (n − 1) / 2 = {c} ⇒ n · (n − 1) = {=2*c} = {n} · {=n-1}.", "a = n = {x}."])),
    ],
  });

  // ---------- 2) Dairesel dizilim ----------
  add({
    id: "mat-10-dairesel-dizilim", topic: "mat-olasilik", level: 2,
    ...K({ n: { min: 4, max: 7 }, x: "fact(n - 1)", d1: "fact(n)", d2: "fact(n - 2)", d3: "fact(n - 1) / 2", d4: "n * n" }, [],
      T("{n} arkadaş şekildeki yuvarlak masanın etrafına oturacaktır. Yalnız kişilerin birbirine göre yerleri önemli olduğuna göre kaç farklı oturuş vardır?",
        "{n} friends will sit around the round table. If only their positions relative to each other matter, how many different seatings are there?",
        "{n} Freunde setzen sich um den runden Tisch. Wenn nur die Lage zueinander zählt, wie viele verschiedene Sitzordnungen gibt es?"),
      S(["Masa döndürüldüğünde aynı kalan oturuşlar tek sayılır; bu yüzden bir kişiyi sabitleyelim.", "Kalan {=n-1} kişi sıraya dizilir: ({n} − 1)!.", "({n} − 1)! = {x}."],
        ["Seatings that match after a rotation count once, so fix one person.", "The other {=n-1} people are lined up: ({n} − 1)!.", "({n} − 1)! = {x}."],
        ["Sitzordnungen, die durch Drehen ineinander übergehen, zählen einmal; also hält man eine Person fest.", "Die übrigen {=n-1} Personen werden angeordnet: ({n} − 1)!.", "({n} − 1)! = {x}."])),
    // Kurgular: yuvarlak masa, ikisi yan yana, ikisi yan yana değil, bileklik, kadın erkek sıralı
    scenarios: [
      {},
      K({ n: { min: 4, max: 7 }, x: "2 * fact(n - 2)", d1: "fact(n - 2)", d2: "fact(n - 1)", d3: "2 * fact(n - 1)", d4: "n * fact(n - 2)" }, [],
        T("Aralarında A ile B'nin de bulunduğu {n} kişi şekildeki yuvarlak masaya oturacaktır. A ile B yan yana oturmak koşuluyla kaç farklı oturuş vardır?",
          "{n} people, including A and B, will sit at the round table. How many seatings are there in which A and B sit next to each other?",
          "{n} Personen, darunter A und B, setzen sich an den runden Tisch. Bei wie vielen Sitzordnungen sitzen A und B nebeneinander?"),
        S(["A ile B'yi tek kişi gibi düşünelim: masada {=n-1} birim olur.", "Bu birimler ({=n-1} − 1)! = {=fact(n-2)} biçimde oturur; A ile B kendi aralarında 2 biçimde yer değiştirir.", "2 · {=fact(n-2)} = {x}."],
          ["Treat A and B as one unit: there are {=n-1} units at the table.", "They sit in ({=n-1} − 1)! = {=fact(n-2)} ways; A and B can swap in 2 ways.", "2 · {=fact(n-2)} = {x}."],
          ["A und B bilden eine Einheit: Am Tisch sitzen {=n-1} Einheiten.", "Diese sitzen auf ({=n-1} − 1)! = {=fact(n-2)} Arten; A und B tauschen auf 2 Arten.", "2 · {=fact(n-2)} = {x}."])),
      K({ n: { min: 6, max: 8 }, x: "fact(n - 1) - 2 * fact(n - 2)", d1: "fact(n - 1)", d2: "2 * fact(n - 2)", d3: "fact(n) - 2 * fact(n - 1)", d4: "fact(n - 2)" }, [],
        T("{n} kişilik bir grupta A ile B arasında en az bir kişi olmasını istiyor. Grup, A ile B bitişik olmayacak biçimde şekildeki yuvarlak masaya kaç farklı biçimde oturabilir?",
          "In a group of {n}, A and B want at least one person between them. In how many ways can the group sit at the round table so that A and B are not neighbours?",
          "In einer Gruppe von {n} Personen wollen A und B mindestens eine Person zwischen sich. Auf wie viele Arten kann die Gruppe so am runden Tisch sitzen, dass A und B keine Nachbarn sind?"),
        S(["Bütün oturuşlar: ({n} − 1)! = {=fact(n-1)}.", "A ile B yan yana: 2 · ({n} − 2)! = {=2*fact(n-2)}.", "Yan yana olmayanlar: {=fact(n-1)} − {=2*fact(n-2)} = {x}."],
          ["All seatings: ({n} − 1)! = {=fact(n-1)}.", "A and B together: 2 · ({n} − 2)! = {=2*fact(n-2)}.", "Not together: {=fact(n-1)} − {=2*fact(n-2)} = {x}."],
          ["Alle Sitzordnungen: ({n} − 1)! = {=fact(n-1)}.", "A und B nebeneinander: 2 · ({n} − 2)! = {=2*fact(n-2)}.", "Nicht nebeneinander: {=fact(n-1)} − {=2*fact(n-2)} = {x}."])),
      K({ n: { min: 4, max: 7 }, x: "fact(n - 1) / 2", d1: "fact(n - 1)", d2: "fact(n) / 2", d3: "fact(n - 2)", d4: "fact(n)" }, [],
        T("Birbirinden farklı {n} boncuk şekildeki gibi bir ipe dizilerek bileklik yapılacaktır. Bileklik döndürülebildiğine ve ters çevrilebildiğine göre kaç farklı bileklik yapılabilir?",
          "{n} different beads are threaded on a loop to make a bracelet. Since the bracelet can be turned and flipped over, how many different bracelets can be made?",
          "{n} verschiedene Perlen werden auf eine Schlaufe zu einem Armband gefädelt. Da das Armband gedreht und umgedreht werden kann, wie viele verschiedene Armbänder gibt es?"),
        S(["Döndürmeler aynı sayılırsa dizilişler ({n} − 1)! = {=fact(n-1)} olur.", "Ters çevirince saat yönü ile tersi aynı bileklik olur: 2'ye bölünür.", "{=fact(n-1)} ÷ 2 = {x}."],
          ["Counting rotations as the same gives ({n} − 1)! = {=fact(n-1)} arrangements.", "Flipping makes clockwise and counterclockwise the same bracelet: divide by 2.", "{=fact(n-1)} ÷ 2 = {x}."],
          ["Zählt man Drehungen als gleich, gibt es ({n} − 1)! = {=fact(n-1)} Anordnungen.", "Umdrehen macht Uhrzeigersinn und Gegenrichtung gleich: durch 2 teilen.", "{=fact(n-1)} ÷ 2 = {x}."])),
      K({ n: { min: 2, max: 5 }, x: "fact(n - 1) * fact(n)", d1: "fact(n) * fact(n)", d2: "fact(2 * n - 1)", d3: "fact(n - 1) * fact(n - 1)", d4: "2 * fact(n) * fact(n)" }, [],
        T("{n} erkek (E) ve {n} kadın (K), şekildeki yuvarlak masaya erkek ve kadınlar sırayla oturacak biçimde yerleşecektir. Kaç farklı oturuş vardır?",
          "{n} men (E) and {n} women (K) will sit at the round table so that men and women alternate. How many different seatings are there?",
          "{n} Männer (E) und {n} Frauen (K) setzen sich so an den runden Tisch, dass sich Männer und Frauen abwechseln. Wie viele verschiedene Sitzordnungen gibt es?"),
        S(["Önce erkekler masaya dizilir: ({n} − 1)! = {=fact(n-1)}.", "Erkeklerin arasındaki {n} boşluğa kadınlar {n}! = {=fact(n)} biçimde yerleşir.", "{=fact(n-1)} · {=fact(n)} = {x}."],
          ["First seat the men around the table: ({n} − 1)! = {=fact(n-1)}.", "The women fill the {n} gaps between them in {n}! = {=fact(n)} ways.", "{=fact(n-1)} · {=fact(n)} = {x}."],
          ["Zuerst setzen sich die Männer: ({n} − 1)! = {=fact(n-1)}.", "Die Frauen füllen die {n} Lücken auf {n}! = {=fact(n)} Arten.", "{=fact(n-1)} · {=fact(n)} = {x}."])),
    ],
  });
})();
