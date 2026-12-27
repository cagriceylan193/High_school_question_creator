// MATEMATİK · 9. sınıf (#306): tek çözümlü mantık bulmacaları, veri gösterimleri üzerine yargılar ve veri değişimi
// problemleri. Her kalıpta 5 kurgu, her kurgunun kendi şekli vardır. Tüm metinler bu proje için özgün yazılmıştır;
// tools/solvers-matematik-9-mantik-veri-yargi.js bütün durumları tarayarak ve veri listelerini kurup sıralayarak
// bağımsız hesaplar.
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
  const K = (vars, where, text, steps, extra) => ({ vars, where: [...ANS.map((v) => `${v} > 0`), ...distinct(ANS), ...where], answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"], text, steps, ...(extra || {}) });
  const L = (f, tr, en, de) => f.t({ tr, en, de });
  const yaz = (f, x, y, s, o) => f.text(x, y, s, { size: 12, cls: "b", halo: true, ...(o || {}) });
  const add = (t, figs) => { t.figure = figs[0]; (t.scenarios || []).forEach((sc, i) => { if (i) sc.figure = figs[i]; }); return QB.add({ subject: "matematik", grade: 9, ...t }); };
  const FL = { s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] } };
  const Y3 = (a, ta, b, tb, c, tc) => [{ text: a, truth: ta }, { text: b, truth: tb }, { text: c, truth: tc }];
  const UC = ["Aşağıdaki yargıları inceleyiniz.", "Examine the statements below.", "Prüfe die folgenden Aussagen."];
  const yg = (tr, en, de) => T(tr + " " + UC[0], en + " " + UC[1], de + " " + UC[2]);
  const satirlar = (f, list, h) => { const s = f.svg(320, 20 + list.length * (h || 26)); s.add(f.rect(8, 6, 304, 8 + list.length * (h || 26), "obj", 6)); list.forEach((t, i) => s.add(f.text(20, 24 + i * (h || 26), t, { size: 11, a: "start" }))); return s; };
  const topla = (n, fn) => Array.from({ length: n }, (_, i) => `(${fn(i)})`).join(" + ");
  const ad5 = (v) => `{if:${v} == 1|Ali|{if:${v} == 2|Banu|{if:${v} == 3|Can|{if:${v} == 4|Deniz|Ece}}}}`;
  const AD = ["Ali", "Banu", "Can", "Deniz", "Ece"];
  const diger = { d1: "1 + x % 5", d2: "1 + (x + 1) % 5", d3: "1 + (x + 2) % 5", d4: "1 + (x + 3) % 5" };

  // ---------- kutu bulmacası: p. kutuda ödül varsa doğru etiket sayısı ----------
  const sayi = (p) => `(${p} == a) + (${p} > b) + (${p} != c) + (${p} % 2 == m) + (${p} == e or ${p} == g)`;
  const kutuV = { a: { min: 1, max: 5 }, b: { min: 1, max: 4 }, c: { min: 1, max: 5 }, m: { values: [0, 1] }, e: { min: 1, max: 4 }, g: { min: 2, max: 5 }, t: { min: 1, max: 4 },
    x: topla(5, (i) => `${i + 1} * (${sayi(i + 1)} == t)`), ...diger };
  const kutuW = ["e < g", topla(5, (i) => `${sayi(i + 1)} == t`) + " == 1"];
  // ---------- kapı devresi ----------
  const kapi = (op, a, b) => `if(${op} == 0, min(${a}, ${b}), max(${a}, ${b}))`;
  const devre = (o) => topla(16, (m) => {
    const p = m & 1, q = (m >> 1) & 1, r = (m >> 2) & 1, s = (m >> 3) & 1, B = kapi(o.g2, r, `if(n == 1, ${1 - s}, ${s})`), A = kapi(o.g1, p, 1 - q), C = kapi(o.g3, A, B);
    if (o.son === 0) return C;
    return kapi(o.g4, C, `if(w == 1, ${o.ters ? 1 - p : p}, if(w == 2, ${o.ters ? 1 - q : q}, ${o.ters ? 1 - r : r}))`);
  });
  const devreV = { g1: { values: [0, 1] }, g2: { values: [0, 1] }, g3: { values: [0, 1] }, g4: { values: [0, 1] }, n: { values: [0, 1] }, w: { min: 1, max: 3 },
    x: devre({ g1: "g1", g2: "g2", g3: "g3", g4: "g4", ters: true }), d1: "16 - x", d2: devre({ g1: "g1", g2: "g2", g3: "g3", g4: "g4", ters: false }), d3: devre({ g1: "g1", g2: "g2", g3: "g3", g4: "(1 - g4)", ters: true }), d4: devre({ g1: "g1", g2: "g2", g3: "g3", g4: "g4", son: 0 }) };
  // ---------- ekip seçimi: 5 kişiden koşulları sağlayan ekipler ----------
  const ekip = (o) => topla(32, (m) => {
    const bit = (k) => `(floor(${m} / pick(${k}, 1, 2, 4, 8, 16)) % 2 == 1)`, boy = [0, 1, 2, 3, 4].filter((i) => (m >> i) & 1).length;
    const bir = o.ters ? `(not ${bit("b")} or ${bit("a")})` : `(not ${bit("a")} or ${bit("b")})`;
    const iki = o.yok2 ? "1 == 1" : `not (${bit("c")} and ${bit("d")})`;
    const uc = o.tek ? `(${bit("e")} != ${bit("g")})` : `(${bit("e")} or ${bit("g")})`;
    return `${bir} and ${iki} and ${uc} and ${boy} >= ${o.min}`;
  });
  const ekipV = { a: { min: 1, max: 5 }, b: { min: 1, max: 5 }, c: { min: 1, max: 4 }, d: { min: 2, max: 5 }, e: { min: 1, max: 4 }, g: { min: 2, max: 5 },
    x: ekip({ min: 2 }), d1: ekip({ min: 2, ters: true }), d2: ekip({ min: 2, yok2: true }), d3: ekip({ min: 1 }), d4: ekip({ min: 2, tek: true }) };
  const ekipW = ["a != b", "c < d", "e < g", "not ((c == a and d == b) or (c == b and d == a))", "not ((e == c and g == d) or (e == a and g == b) or (e == b and g == a))"];
  // ---------- doğrucu–yalancı: L yalancı varsa i. kişinin sözü ----------
  const soz = (i, L) => `(if(t${i} == 0, ${L} >= n${i}, if(t${i} == 1, ${L} <= n${i}, ${L} == n${i})))`;
  const tutar = (L) => topla(5, (i) => soz(i + 1, L)) + ` == 5 - ${L}`;
  const yalV = { ...Object.fromEntries([1, 2, 3, 4, 5].flatMap((i) => [["t" + i, { values: [0, 1, 2] }], ["n" + i, { min: 1, max: 4 }]])),
    x: topla(6, (L) => `${L} * (${tutar(L)})`), ...diger };
  const yalW = [topla(6, (L) => tutar(L)) + " == 1", "x >= 1", "x <= 4"];
  // ---------- niceleyicili küme ----------
  const say = (kos) => topla(30, (i) => `${i + 1} <= N and ${kos(i + 1)}`);
  const kumeV = { N: { min: 18, max: 30 }, m: { min: 2, max: 4 }, k: { min: 3, max: 6 }, t: { min: 3, max: 10 },
    x: say((y) => `${y} > t and (${y} % m != 0 or ${y} % k == 0)`), d1: say((y) => `${y} > t and (${y} % k != 0 or ${y} % m == 0)`), d2: say((y) => `${y} > t and ${y} % m == 0 and ${y} % k == 0`),
    d3: say((y) => `(${y} % m != 0 or ${y} % k == 0)`), d4: say((y) => `${y} > t and ${y} % m != 0`) };

  const sozMetni = (i) => `{if:t${i} == 0|en az|{if:t${i} == 1|en çok|tam}} {n${i}}`;
  const sozEN = (i) => `{if:t${i} == 0|at least|{if:t${i} == 1|at most|exactly}} {n${i}}`;
  const sozDE = (i) => `{if:t${i} == 0|mindestens|{if:t${i} == 1|höchstens|genau}} {n${i}}`;

  add({
    id: "mat-9-mantik-bulmaca-zor", topic: "mat-mantik", level: 3,
    ...K(kutuV, kutuW,
      T("Numaraları 1'den 5'e olan beş kutudan birinde ödül vardır. Şekilde her kutunun üstündeki yazı verilmiştir. Bu beş yazıdan tam {t} tanesi doğru olduğuna göre ödül kaç numaralı kutudadır?",
        "One of five boxes numbered 1 to 5 holds a prize. The figure shows the sentence written on each box. Exactly {t} of the five sentences are true. Which box holds the prize?",
        "In einer von fünf Kisten mit den Nummern 1 bis 5 liegt ein Preis. Die Abbildung zeigt den Satz auf jeder Kiste. Genau {t} der fünf Sätze sind wahr. In welcher Kiste liegt der Preis?"),
      T(["Ödülün 1, 2, 3, 4, 5 numaralı kutuda olduğu durumlar tek tek denenir.", "Doğru yazı sayıları sırasıyla {=" + sayi(1) + "}, {=" + sayi(2) + "}, {=" + sayi(3) + "}, {=" + sayi(4) + "}, {=" + sayi(5) + "} olur.", "Yalnız {x}. kutu için sayı {t} olur."],
        ["Try the prize in box 1, 2, 3, 4, 5 in turn.", "The numbers of true sentences are {=" + sayi(1) + "}, {=" + sayi(2) + "}, {=" + sayi(3) + "}, {=" + sayi(4) + "}, {=" + sayi(5) + "}.", "Only box {x} gives {t}."],
        ["Man prüft den Preis in Kiste 1, 2, 3, 4, 5 der Reihe nach.", "Die Zahlen wahrer Sätze sind {=" + sayi(1) + "}, {=" + sayi(2) + "}, {=" + sayi(3) + "}, {=" + sayi(4) + "}, {=" + sayi(5) + "}.", "Nur Kiste {x} ergibt {t}."])),
    scenarios: [
      {},
      K(devreV, [],
        T("Şekildeki mantık devresinde kutulardaki VE, VEYA kapılarının girdileri 0 ya da 1'dir; girişteki küçük daire, o değerin değilinin alındığını gösterir. p, q, r, s girdilerinin 16 farklı durumundan kaçında devrenin çıkışı 1 olur?",
          "In the logic circuit shown the AND/OR gates take inputs 0 or 1; a small circle at an input means the value is negated. For how many of the 16 input combinations of p, q, r, s is the output 1?",
          "In der abgebildeten Schaltung haben die UND-/ODER-Gatter die Eingaben 0 oder 1; ein kleiner Kreis am Eingang bedeutet Negation. Für wie viele der 16 Belegungen von p, q, r, s ist der Ausgang 1?"),
        T(["İlk kapılar: A = p ile q′, B = r ile s{if:n == 1|′|} kapılarının çıkışlarıdır.", "A ve B'den üçüncü kapının, onunla son girdiden dördüncü kapının çıkışı bulunur.", "16 durum tek tek denendiğinde çıkış {x} durumda 1 olur."],
          ["First gates: A combines p and q′, B combines r and s{if:n == 1|′|}.", "The third gate combines A and B, the fourth combines that with the last input.", "Checking the 16 cases, the output is 1 in {x} of them."],
          ["Erste Gatter: A verknüpft p und q′, B verknüpft r und s{if:n == 1|′|}.", "Das dritte Gatter verknüpft A und B, das vierte dies mit dem letzten Eingang.", "Prüft man alle 16 Fälle, ist der Ausgang in {x} Fällen 1."])),
      K(ekipV, ekipW,
        T("Ali, Banu, Can, Deniz ve Ece arasından bir proje ekibi seçilecektir. Ekipte en az 2 kişi olacak ve şekildeki üç kurala uyulacaktır. Bu koşulları sağlayan kaç farklı ekip kurulabilir?",
          "A project team will be chosen from Ali, Banu, Can, Deniz and Ece. It must have at least 2 members and obey the three rules in the figure. How many different teams satisfy these conditions?",
          "Aus Ali, Banu, Can, Deniz und Ece wird ein Projektteam gewählt. Es braucht mindestens 2 Personen und erfüllt die drei Regeln der Abbildung. Wie viele verschiedene Teams sind möglich?"),
        T(["1. kural: \"" + ad5("a") + " varsa " + ad5("b") + " de vardır\"; 2. kural: " + ad5("c") + " ile " + ad5("d") + " birlikte olamaz.", "3. kural: " + ad5("e") + " ya da " + ad5("g") + " ekipte olmalıdır.", "5 kişinin alt kümeleri (en az 2 kişi) tek tek denetlenirse {x} ekip kurallara uyar."],
          ["Rule 1: " + ad5("a") + " in the team implies " + ad5("b") + "; rule 2: " + ad5("c") + " and " + ad5("d") + " are never together.", "Rule 3: " + ad5("e") + " or " + ad5("g") + " must be in.", "Checking all teams of at least 2 people, {x} satisfy the rules."],
          ["Regel 1: ist " + ad5("a") + " dabei, dann auch " + ad5("b") + "; Regel 2: " + ad5("c") + " und " + ad5("d") + " nie zusammen.", "Regel 3: " + ad5("e") + " oder " + ad5("g") + " muss dabei sein.", "Prüft man alle Teams mit mindestens 2 Personen, erfüllen {x} die Regeln."])),
      K(yalV, yalW,
        T("Beş arkadaşın her biri ya her zaman doğru ya da her zaman yalan söylüyor. Her biri aşağıdaki gibi konuşuyor (yalancı = her zaman yalan söyleyen). Buna göre beş arkadaşın kaçı yalancıdır?",
          "Each of five friends either always tells the truth or always lies. Their statements are shown below (liar = one who always lies). How many of the five are liars?",
          "Jeder von fünf Freunden sagt entweder immer die Wahrheit oder lügt immer. Ihre Aussagen stehen unten (Lügner = wer immer lügt). Wie viele der fünf sind Lügner?"),
        T(["Yalancı sayısı L için doğru olan söz sayısı, doğru söyleyen sayısı 5 − L ile aynı olmalıdır.", "L = 0, 1, …, 5 tek tek denenir.", "Yalnız L = {x} tutarlıdır."],
          ["For L liars the number of true statements must equal the number of truth-tellers, 5 − L.", "Try L = 0, 1, …, 5.", "Only L = {x} is consistent."],
          ["Bei L Lügnern müssen genau 5 − L Aussagen wahr sein.", "Man prüft L = 0, 1, …, 5.", "Nur L = {x} passt."])),
      K(kumeV, ["m != k"],
        T("1 ile {N} arasındaki (ikisi de dahil) doğal sayıların kümesi A olsun. A kümesinde p(x): \"x, {m} ile tam bölünür\", q(x): \"x, {k} ile tam bölünür\", r(x): \"x > {t}\" açık önermeleri veriliyor. (p(x) ⇒ q(x)) ∧ r(x) önermesini doğru yapan kaç x ∈ A vardır?",
          "Let A be the set of natural numbers from 1 to {N}. On A let p(x): \"x is divisible by {m}\", q(x): \"x is divisible by {k}\", r(x): \"x > {t}\". For how many x ∈ A is (p(x) ⇒ q(x)) ∧ r(x) true?",
          "A sei die Menge der natürlichen Zahlen von 1 bis {N}. Auf A sei p(x): „x ist durch {m} teilbar“, q(x): „x ist durch {k} teilbar“, r(x): „x > {t}“. Für wie viele x ∈ A ist (p(x) ⇒ q(x)) ∧ r(x) wahr?"),
        T(["r(x) için x, {=t+1} ile {N} arasında olmalıdır.", "p ⇒ q yalnız x sayısı {m} ile bölünüp {k} ile bölünmediğinde yanlıştır; bu sayılar elenir.", "Kalan eleman sayısı {x}."],
          ["r(x) needs x from {=t+1} to {N}.", "p ⇒ q is false only when x is divisible by {m} but not by {k}; remove those.", "{x} elements remain."],
          ["r(x) verlangt x von {=t+1} bis {N}.", "p ⇒ q ist nur falsch, wenn x durch {m}, aber nicht durch {k} teilbar ist.", "Es bleiben {x} Elemente."])),
    ],
  }, [
    (v, f) => satirlar(f, [
      L(f, `1. kutu: Ödül ${v.a}. kutudadır.`, `Box 1: The prize is in box ${v.a}.`, `Kiste 1: Der Preis liegt in Kiste ${v.a}.`),
      L(f, `2. kutu: Ödülün kutu numarası ${v.b}'den büyüktür.`, `Box 2: The prize box number is greater than ${v.b}.`, `Kiste 2: Die Preisnummer ist größer als ${v.b}.`),
      L(f, `3. kutu: Ödül ${v.c}. kutuda değildir.`, `Box 3: The prize is not in box ${v.c}.`, `Kiste 3: Der Preis liegt nicht in Kiste ${v.c}.`),
      L(f, `4. kutu: Ödülün kutu numarası ${v.m === 1 ? "tektir" : "çifttir"}.`, `Box 4: The prize box number is ${v.m === 1 ? "odd" : "even"}.`, `Kiste 4: Die Preisnummer ist ${v.m === 1 ? "ungerade" : "gerade"}.`),
      L(f, `5. kutu: Ödül ${v.e}. ya da ${v.g}. kutudadır.`, `Box 5: The prize is in box ${v.e} or ${v.g}.`, `Kiste 5: Der Preis liegt in Kiste ${v.e} oder ${v.g}.`)]),
    (v, f) => { const s = f.svg(320, 190), ad = (o) => (o === 0 ? L(f, "VE", "AND", "UND") : L(f, "VEYA", "OR", "ODER"));
      const kutu = (x, y, o) => s.add(f.rect(x, y, 46, 40, "obj", 8), f.text(x + 23, y + 20, ad(o), { size: 11, cls: "b" }));
      const tel = (x1, y1, x2, y2, deg) => { s.add(f.line(x1, y1, (x1 + x2) / 2, y1, "ln"), f.line((x1 + x2) / 2, y1, (x1 + x2) / 2, y2, "ln"), f.line((x1 + x2) / 2, y2, x2 - (deg ? 8 : 0), y2, "ln")); if (deg) s.add(f.circle(x2 - 4, y2, 4, "obj")); };
      const sonAd = ["p", "q", "r"][v.w - 1];
      ["p", "q", "r", "s"].forEach((n, i) => s.add(f.text(12, 20 + i * 36, n, { size: 13, cls: "b" })));
      kutu(70, 18, v.g1); kutu(70, 100, v.g2); kutu(152, 58, v.g3); kutu(234, 78, v.g4);
      tel(22, 20, 70, 28); tel(22, 56, 70, 48, true); tel(22, 92, 70, 110); tel(22, 128, 70, 130, v.n === 1);
      tel(116, 38, 152, 68); tel(116, 120, 152, 88); tel(198, 78, 234, 88);
      s.add(f.text(206, 168, sonAd, { size: 13, cls: "b" })); s.add(f.line(214, 168, 220, 168, "ln"), f.line(220, 168, 220, 108, "ln"), f.line(220, 108, 226, 108, "ln"), f.circle(230, 108, 4, "obj"));
      s.add(f.arrow(280, 98, 312, 98, "ln"), f.text(300, 82, L(f, "çıkış", "out", "Ausg."), { size: 11 }));
      return s; },
    (v, f) => satirlar(f, [
      L(f, `1. ${AD[v.a - 1]} ekipteyse ${AD[v.b - 1]} de ekiptedir.`, `1. If ${AD[v.a - 1]} is in, ${AD[v.b - 1]} is in too.`, `1. Ist ${AD[v.a - 1]} dabei, dann auch ${AD[v.b - 1]}.`),
      L(f, `2. ${AD[v.c - 1]} ile ${AD[v.d - 1]} aynı ekipte olamaz.`, `2. ${AD[v.c - 1]} and ${AD[v.d - 1]} cannot both be in.`, `2. ${AD[v.c - 1]} und ${AD[v.d - 1]} nicht zusammen.`),
      L(f, `3. ${AD[v.e - 1]} ya da ${AD[v.g - 1]} ekiptedir (ikisi de olabilir).`, `3. ${AD[v.e - 1]} or ${AD[v.g - 1]} is in (both allowed).`, `3. ${AD[v.e - 1]} oder ${AD[v.g - 1]} ist dabei (auch beide).`)], 30),
    (v, f) => satirlar(f, [1, 2, 3, 4, 5].map((i) => { const t = v["t" + i], n = v["n" + i], k = AD[i - 1];
      return L(f, `${k}: "Aramızda ${["en az", "en çok", "tam"][t]} ${n} yalancı var."`, `${k}: "There are ${["at least", "at most", "exactly"][t]} ${n} liars among us."`, `${k}: „Unter uns sind ${["mindestens", "höchstens", "genau"][t]} ${n} Lügner.“`); })),
    (v, f) => { const sut = 10, sat = Math.ceil(v.N / sut), s = f.svg(320, sat * 30 + 34);
      s.add(f.text(160, 14, L(f, "A kümesinin elemanları", "Elements of A", "Elemente von A"), { size: 13, cls: "b" }));
      for (let i = 0; i < v.N; i++) { const x = 11 + (i % sut) * 30, y = 28 + Math.floor(i / sut) * 30; s.add(f.rect(x, y, 27, 26, "obj", 4), f.text(x + 13.5, y + 13, f.n(i + 1), { size: 11 })); }
      return s; },
  ]);
  // ---------- 5) Veri gösterimleri: yargılar ----------

  const VY = [
    {
      vars: { ...FL, a0: { min: 10, max: 20 }, p: { min: 2, max: 6 }, q: { min: 2, max: 6 }, r: { min: 2, max: 6 }, u: { min: 2, max: 6 }, b0: { min: 8, max: 24 }, p2: { min: 2, max: 8 }, q2: { min: 2, max: 6 }, r2: { min: 2, max: 6 }, u2: { min: 2, max: 8 },
        a1: "a0 + p", a2: "a1 + q", a3: "a2 + r", a4: "a3 + u", b1: "b0 + p2", b2: "b1 + q2", b3: "b2 + r2", b4: "b3 + u2", IQ: "if(s1 == 1, a3 - a1, a3 - a1 + 2)" }, where: ["a4 - a0 != b4 - b0", "a2 != b3", "a4 <= 48", "b4 <= 48"],
      text: yg("Şekildeki kutu grafikleri A ve B gruplarının bir testten aldığı puanları gösteriyor.", "The box plots show the test scores of groups A and B.", "Die Boxplots zeigen die Testpunkte der Gruppen A und B."),
      statements: Y3(T("A grubunun çeyrekler açıklığı {IQ} puandır.", "The interquartile range of group A is {IQ} points.", "Der Quartilsabstand von Gruppe A ist {IQ} Punkte."), "s1 == 1",
        T("B grubunun açıklığı A grubunun açıklığından {if:s2 == 1|büyüktür|küçüktür}.", "The range of group B is {if:s2 == 1|larger|smaller} than that of group A.", "Die Spannweite von Gruppe B ist {if:s2 == 1|größer|kleiner} als die von A."), "(s2 == 1 and b4 - b0 > a4 - a0) or (s2 == 0 and b4 - b0 < a4 - a0)",
        T("A grubunun ortancası B grubunun üst çeyreğinden büyüktür.", "The median of group A is greater than the upper quartile of group B.", "Der Median von Gruppe A ist größer als das obere Quartil von B."), "a2 > b3"),
      steps: T(["A: çeyrekler {a1} ve {a3}; çeyrekler açıklığı {=a3-a1}.", "Açıklık: A için {a4} − {a0} = {=a4-a0}, B için {b4} − {b0} = {=b4-b0}.", "A'nın ortancası {a2}, B'nin üst çeyreği {b3}."],
        ["A: quartiles {a1} and {a3}; IQR {=a3-a1}.", "Range: A {a4} − {a0} = {=a4-a0}, B {b4} − {b0} = {=b4-b0}.", "Median of A is {a2}, upper quartile of B is {b3}."],
        ["A: Quartile {a1} und {a3}; Quartilsabstand {=a3-a1}.", "Spannweite: A {a4} − {a0} = {=a4-a0}, B {b4} − {b0} = {=b4-b0}.", "Median von A {a2}, oberes Quartil von B {b3}."]),
    },
    {
      vars: { ...FL, N: { values: [20, 25] }, c1: { min: 1, max: 6 }, c2: { min: 2, max: 9 }, c3: { min: 2, max: 9 }, c4: { min: 1, max: 7 }, c5: "N - c1 - c2 - c3 - c4", po: "floor((N + 1) / 2)",
        mg: "1 + (c1 < po) + (c1 + c2 < po) + (c1 + c2 + c3 < po) + (c1 + c2 + c3 + c4 < po)", g: "if(s2 == 1, mg, 1 + mg % 5)", gl: "10 * (g - 1)", P: "if(s3 == 1, 100 * (c4 + c5) / N, 100 * (c4 + c5) / N + 100 / N)" },
      where: ["c5 >= 1", "c5 <= 7", "N % 2 == 1 or (c1 + c2 != po and c1 + c2 + c3 != po and N - c5 != po and c1 != po)"],
      text: yg("Histogram, {N} öğrencinin bir haftada çözdüğü soru sayılarını 10'ar genişlikli gruplarda gösteriyor. Her grup alt sınırını içerir, üst sınırını içermez.", "The histogram groups the number of problems {N} students solved in a week into classes of width 10. Each class includes its lower bound, not its upper bound.", "Das Histogramm zeigt, wie viele Aufgaben {N} Schüler in einer Woche lösten, in Klassen der Breite 10 (untere Grenze eingeschlossen, obere nicht)."),
      statements: Y3(T("20'den az soru çözen öğrenci sayısı {=c1+c2+2*(1-s1)} olur.", "Exactly {=c1+c2+2*(1-s1)} students solved fewer than 20 problems.", "Genau {=c1+c2+2*(1-s1)} Schüler lösten weniger als 20 Aufgaben."), "s1 == 1",
        T("Ortanca [{gl}, {=gl+10}) grubundadır.", "The median lies in the class [{gl}, {=gl+10}).", "Der Median liegt in der Klasse [{gl}, {=gl+10})."), "s2 == 1",
        T("Öğrencilerin %{P} kadarı 30 ve üzeri soru çözmüştür.", "{P}% of the students solved 30 or more problems.", "{P} % der Schüler lösten 30 oder mehr Aufgaben."), "s3 == 1"),
      steps: T(["20'den az: {c1} + {c2} = {=c1+c2} öğrenci.", "Ortadaki sıra {po}; kümülatif sayılar {c1}, {=c1+c2}, {=c1+c2+c3}, {=N-c5}, {N}: ortanca {mg}. gruptadır.", "30 ve üzeri: {c4} + {c5} = {=c4+c5} öğrenci; yüzde {=100*(c4+c5)/N}."],
        ["Below 20: {c1} + {c2} = {=c1+c2} students.", "Middle position {po}; cumulative counts {c1}, {=c1+c2}, {=c1+c2+c3}, {=N-c5}, {N}: median in class {mg}.", "30 or more: {c4} + {c5} = {=c4+c5} students, i.e. {=100*(c4+c5)/N}%."],
        ["Unter 20: {c1} + {c2} = {=c1+c2} Schüler.", "Mittlere Position {po}; Summen {c1}, {=c1+c2}, {=c1+c2+c3}, {=N-c5}, {N}: Median in Klasse {mg}.", "30 und mehr: {c4} + {c5} = {=c4+c5} Schüler, also {=100*(c4+c5)/N} %."]),
    },
    {
      vars: { ...FL, M: { min: 8, max: 12 }, a: { min: 1, max: 4 }, b: { min: 1, max: 4 }, MY: "M + 1 - s1", Q: "if(s3 == 1, 2 * a, a)" }, where: ["a != b"],
      text: yg("İki okçunun altışar atıştaki puanları nokta grafikleriyle gösterilmiştir (X ve Y).", "The dot plots show the points of two archers, X and Y, in six shots each.", "Die Punktdiagramme zeigen die Punkte zweier Schützen X und Y bei je sechs Schüssen."),
      statements: Y3(T("İki okçunun puan ortalamaları eşittir.", "Both archers have the same mean score.", "Beide haben denselben Mittelwert."), "s1 == 1",
        T("X'in puanlarının standart sapması Y'ninkinden {if:s2 == 1|büyüktür|küçüktür}.", "The standard deviation of X is {if:s2 == 1|larger|smaller} than that of Y.", "Die Standardabweichung von X ist {if:s2 == 1|größer|kleiner} als die von Y."), "(s2 == 1 and a > b) or (s2 == 0 and a < b)",
        T("X'in puanlarının açıklığı {Q} puandır.", "The range of X's points is {Q}.", "Die Spannweite von X ist {Q} Punkte."), "s3 == 1"),
      steps: T(["X'in puanları {M} çevresinde simetrik: ortalama {M}; Y'ninki {MY} çevresinde: ortalama {MY}.", "Ortalamadan uzaklıklar X'te {a}, Y'de {b} olduğundan yayılım buna göre karşılaştırılır.", "X'in açıklığı {=M+a} − {=M-a} = {=2*a}."],
        ["X is symmetric about {M}: mean {M}; Y about {MY}: mean {MY}.", "Distances from the mean are {a} for X and {b} for Y, so the spreads compare accordingly.", "Range of X: {=M+a} − {=M-a} = {=2*a}."],
        ["X liegt symmetrisch um {M}: Mittel {M}; Y um {MY}: Mittel {MY}.", "Die Abstände zum Mittel sind bei X {a}, bei Y {b}, danach vergleicht sich die Streuung.", "Spannweite X: {=M+a} − {=M-a} = {=2*a}."]),
    },
    {
      vars: { ...FL, h1: { min: 3, max: 9 }, h2: { min: 2, max: 8 }, h3: { min: 2, max: 7 }, h4: "20 - h1 - h2 - h3", N: { values: [40, 60, 100, 120] }, k: "N / 20", Q: "if(s1 == 1, h1 * k, h1 * k + k)", R: "if(s2 == 1, abs(h2 - h3) * k, abs(h2 - h3) * k + k)" }, where: ["h4 >= 2", "h2 != h3"],
      text: yg("{N} öğrencinin en çok sevdiği spor dalına göre dağılımı daire grafiğinde merkez açılarıyla verilmiştir.", "The pie chart shows, by central angle, the favourite sport of {N} students.", "Das Kreisdiagramm zeigt mit Mittelpunktswinkeln die Lieblingssportart von {N} Schülern."),
      statements: Y3(T("Futbolu seçen öğrenci sayısı {Q} kişidir.", "{Q} students chose football.", "{Q} Schüler wählten Fußball."), "s1 == 1",
        T("Basketbolu ve voleybolu seçen öğrenci sayıları arasındaki fark {R} kişidir.", "The numbers choosing basketball and volleyball differ by {R}.", "Die Zahlen für Basketball und Volleyball unterscheiden sich um {R}."), "s2 == 1",
        T("Futbol ve basketbolu seçenlerin toplamı öğrencilerin yarısından fazladır.", "Football and basketball together are chosen by more than half of the students.", "Fußball und Basketball wurden zusammen von mehr als der Hälfte gewählt."), "h1 + h2 > 10"),
      steps: T(["Futbol: {=18*h1}° / 360° · {N} = {=h1*k} kişi.", "Basketbol {=h2*k}, voleybol {=h3*k} kişi.", "İkisi birlikte {=18*(h1+h2)}°'lik dilimdir; 180° ile karşılaştırılır."],
        ["Football: {=18*h1}° / 360° · {N} = {=h1*k} students.", "Basketball {=h2*k}, volleyball {=h3*k} students.", "Together they fill {=18*(h1+h2)}°; compare with 180°."],
        ["Fußball: {=18*h1}° / 360° · {N} = {=h1*k} Schüler.", "Basketball {=h2*k}, Volleyball {=h3*k}.", "Zusammen {=18*(h1+h2)}°; Vergleich mit 180°."]),
    },
    {
      vars: { ...FL, a1: { min: 8, max: 20 }, a2: { min: 8, max: 20 }, a3: { min: 8, max: 20 }, a4: { min: 8, max: 20 }, a5: { min: 8, max: 20 }, m: { min: 11, max: 17 }, a6: "6 * m - a1 - a2 - a3 - a4 - a5",
        b1: { min: 8, max: 20 }, b2: { min: 8, max: 20 }, b3: { min: 8, max: 20 }, b4: { min: 8, max: 20 }, b5: { min: 8, max: 20 }, b6: { min: 8, max: 20 }, R: "if(s2 == 1, m, m + 1)",
        AA: "max(a1, a2, a3, a4, a5, a6) - min(a1, a2, a3, a4, a5, a6)", AB: "max(b1, b2, b3, b4, b5, b6) - min(b1, b2, b3, b4, b5, b6)",
        GA: "max(a2 - a1, a3 - a2, a4 - a3, a5 - a4, a6 - a5)", GB: "max(b2 - b1, b3 - b2, b4 - b3, b5 - b4, b6 - b5)" }, where: ["a6 >= 8", "a6 <= 20", "AA != AB", "GA != GB", "GA > 0", "GB > 0"],
      text: yg("Çizgi grafiği K (düz çizgi) ve M (kesikli çizgi) kentlerinde altı gün boyunca ölçülen öğle sıcaklıklarını gösteriyor.", "The line graph shows midday temperatures over six days in towns K (solid) and M (dashed).", "Das Liniendiagramm zeigt die Mittagstemperaturen an sechs Tagen in den Orten K (durchgezogen) und M (gestrichelt)."),
      statements: Y3(T("K kentindeki sıcaklıkların açıklığı M kentindekinden {if:s1 == 1|büyüktür|küçüktür}.", "The range of temperatures in K is {if:s1 == 1|larger|smaller} than in M.", "Die Spannweite in K ist {if:s1 == 1|größer|kleiner} als in M."), "(s1 == 1 and AA > AB) or (s1 == 0 and AA < AB)",
        T("K kentinin altı günlük sıcaklık ortalaması {R} °C'dir.", "The mean temperature of K over the six days is {R} °C.", "Die mittlere Temperatur in K ist {R} °C."), "s2 == 1",
        T("Ardışık iki gün arasındaki en büyük sıcaklık artışı {if:s3 == 1|K|M} kentindedir.", "The largest rise between consecutive days occurs in town {if:s3 == 1|K|M}.", "Der größte Anstieg von Tag zu Tag liegt in Ort {if:s3 == 1|K|M}."), "(s3 == 1 and GA > GB) or (s3 == 0 and GB > GA)"),
      steps: T(["Açıklık: K için {AA}, M için {AB} °C.", "K toplamı {=6*m} °C, ortalama {m} °C.", "En büyük artış K'de {GA} °C, M'de {GB} °C."],
        ["Range: K {AA} °C, M {AB} °C.", "K total {=6*m} °C, mean {m} °C.", "Largest rise: K {GA} °C, M {GB} °C."],
        ["Spannweite: K {AA} °C, M {AB} °C.", "Summe K {=6*m} °C, Mittel {m} °C.", "Größter Anstieg: K {GA} °C, M {GB} °C."]),
    },
  ];
  add({ id: "mat-9-veri-yargi", topic: "mat-veri", level: 2, type: "statements", ...VY[0], scenarios: [{}, ...VY.slice(1)] }, [
    (v, f) => { const s = f.svg(320, 172), X = (k) => 34 + ((k - 5) * 272) / 45;
      s.add(f.line(X(5), 146, X(50), 146, "thin"));
      for (let k = 5; k <= 50; k += 5) s.add(f.line(X(k), 143, X(k), 149, "thin"), f.text(X(k), 162, f.n(k), { size: 10 }));
      [["A", [v.a0, v.a1, v.a2, v.a3, v.a4], 34], ["B", [v.b0, v.b1, v.b2, v.b3, v.b4], 104]].forEach(([n, q, y]) => {
        s.add(f.text(14, y, n, { size: 13, cls: "b" }), f.line(X(q[0]), y, X(q[1]), y, "ln"), f.line(X(q[3]), y, X(q[4]), y, "ln"), f.rect(X(q[1]), y - 13, X(q[3]) - X(q[1]), 26, "obj"), f.line(X(q[2]), y - 13, X(q[2]), y + 13, "ln thick"), f.line(X(q[0]), y - 7, X(q[0]), y + 7, "ln"), f.line(X(q[4]), y - 7, X(q[4]), y + 7, "ln"));
        q.forEach((t, i) => s.add(f.text(X(t), i % 2 ? y - 21 : y + 23, f.n(t), { size: 10 }))); });
      return s; },
    (v, f) => { const h = [v.c1, v.c2, v.c3, v.c4, v.c5], s = f.svg(320, 196), Y = (c) => 160 - 14 * c;
      s.add(f.line(40, 160, 300, 160, "ln"), f.line(40, 160, 40, 20, "ln"), f.text(44, 10, L(f, "öğrenci sayısı", "students", "Schüler"), { size: 11, a: "start" }));
      for (let c = 1; c <= 9; c++) s.add(f.line(40, Y(c), 296, Y(c), "grid"), f.text(30, Y(c), f.n(c), { size: 10 }));
      h.forEach((c, i) => s.add(f.rect(46 + i * 50, Y(c), 50, 14 * c, "liq"), f.rect(46 + i * 50, Y(c), 50, 14 * c, "ln")));
      for (let i = 0; i <= 5; i++) s.add(f.text(46 + i * 50, 172, f.n(10 * i), { size: 10 }));
      s.add(f.text(170, 188, L(f, "soru sayısı", "problems", "Aufgaben"), { size: 11 }));
      return s; },
    (v, f) => { const s = f.svg(320, 166), lo = 3, hi = 17, X = (k) => 36 + ((k - lo) * 268) / (hi - lo);
      [["X", [v.M - v.a, v.M - v.a, v.M, v.M, v.M + v.a, v.M + v.a], 62], ["Y", [v.MY - v.b, v.MY - v.b, v.MY, v.MY, v.MY + v.b, v.MY + v.b], 134]].forEach(([n, d, y]) => {
        const say = {}; s.add(f.text(14, y - 14, n, { size: 13, cls: "b" }), f.line(30, y, 310, y, "thin"));
        d.forEach((t) => { say[t] = (say[t] || 0) + 1; s.add(f.circle(X(t), y - 11 * say[t] + 4, 4.5, "dot")); });
        for (let k = lo; k <= hi; k++) s.add(f.line(X(k), y - 3, X(k), y + 3, "thin"), k % 2 ? f.text(X(k), y + 14, f.n(k), { size: 10 }) : "");
      });
      return s; },
    (v, f) => { const s = f.svg(320, 210), cx = 92, cy = 105, r = 76, P = (d, rr) => [cx + rr * Math.sin((d * Math.PI) / 180), cy - rr * Math.cos((d * Math.PI) / 180)];
      const d = [v.h1, v.h2, v.h3, v.h4].map((h) => 18 * h), ad = [L(f, "futbol", "football", "Fußball"), L(f, "basketbol", "basketball", "Basketball"), L(f, "voleybol", "volleyball", "Volleyball"), L(f, "tenis", "tennis", "Tennis")];
      let a0 = 0; s.add(f.circle(cx, cy, r, "obj"));
      d.forEach((a, i) => { const p = P(a0, r), m = P(a0 + a / 2, r * 0.66); s.add(f.line(cx, cy, p[0], p[1], "ln"), f.text(m[0], m[1], "ABCD"[i], { size: 13, cls: "b" })); a0 += a; });
      d.forEach((a, i) => s.add(f.text(184, 58 + i * 30, "ABCD"[i] + ": " + ad[i] + ", " + a + "°", { size: 11, a: "start" })));
      return s; },
    (v, f) => { const A = [v.a1, v.a2, v.a3, v.a4, v.a5, v.a6], B = [v.b1, v.b2, v.b3, v.b4, v.b5, v.b6], s = f.svg(320, 214), X = (i) => 52 + i * 48, Y = (t) => 170 - (t - 6) * 10;
      s.add(f.line(36, 170, 310, 170, "ln"), f.line(36, 170, 36, 18, "ln"), f.text(20, 10, "°C", { size: 11 }));
      for (let t = 8; t <= 20; t += 2) s.add(f.line(36, Y(t), 308, Y(t), "grid"), f.text(24, Y(t), f.n(t), { size: 10 }));
      for (const [d, c] of [[A, "ln thick"], [B, "dash"]]) d.forEach((t, i) => { if (i) s.add(f.line(X(i - 1), Y(d[i - 1]), X(i), Y(t), c)); s.add(f.circle(X(i), Y(t), 3, "dot")); });
      for (let i = 0; i < 6; i++) s.add(f.text(X(i), 182, f.n(i + 1), { size: 10 }));
      s.add(f.line(60, 202, 90, 202, "ln thick"), f.text(96, 202, "K", { size: 12, a: "start" }), f.line(140, 202, 170, 202, "dash"), f.text(176, 202, "M", { size: 12, a: "start" }), f.text(290, 202, L(f, "gün", "day", "Tag"), { size: 11 }));
      return s; },
  ]);

  // ---------- 6) Veri değişince: iki adım ----------
  const tablo = (f, widths, rows) => { const s = f.svg(320, rows.length * 30 + 18); s.add(f.table(160 - widths.reduce((a, b) => a + b, 0) / 2, 8, widths, 30, rows)); return s; };
  const bes = "(v1 + v2 + v3 + v4 + v5)";
  add({
    id: "mat-9-veri-degisim-zor", topic: "mat-veri", level: 3,
    ...K({ n1: { min: 5, max: 9 }, n2: { min: 4, max: 9 }, s: { min: 50, max: 70 }, k1: { min: 1, max: 3 }, k2: { min: 1, max: 3 }, u: "s + n1 * k1", m1: "u - k1", m2: "s - (n2 + 1) * k2", v: "m2 + k2", x: "u - v", d1: "m1 - m2", d2: "u - m2", d3: "m1 - v", d4: "u - v - k2" }, ["u <= 95", "m2 >= 30"],
      T("{n1} kişilik A grubunun puan ortalaması {m1}, {n2} kişilik B grubunun puan ortalaması ise {m2} puandır. A grubundan puanı {s} olan bir öğrenci B grubuna geçiyor. Geçişten sonra A grubunun ortalaması B grubununkinden kaç puan yüksektir?",
        "Group A has {n1} students with mean score {m1}, group B has {n2} students with mean {m2}. A student of A with score {s} moves to B. By how many points does the new mean of A exceed that of B?",
        "Gruppe A hat {n1} Schüler mit Mittelwert {m1}, Gruppe B hat {n2} mit {m2}. Ein Schüler aus A mit {s} Punkten wechselt nach B. Um wie viele Punkte liegt der neue Mittelwert von A über dem von B?"),
      T(["A: ({=n1*m1} − {s}) ÷ {=n1-1} = {u}.", "B: ({=n2*m2} + {s}) ÷ {=n2+1} = {v}.", "Fark {u} − {v} = {x}."],
        ["A: ({=n1*m1} − {s}) ÷ {=n1-1} = {u}.", "B: ({=n2*m2} + {s}) ÷ {=n2+1} = {v}.", "Difference {u} − {v} = {x}."],
        ["A: ({=n1*m1} − {s}) ÷ {=n1-1} = {u}.", "B: ({=n2*m2} + {s}) ÷ {=n2+1} = {v}.", "Differenz {u} − {v} = {x}."])),
    scenarios: [
      {},
      K({ v1: { min: 3, max: 6 }, g1: { min: 1, max: 2 }, g2: { min: 1, max: 3 }, g3: { min: 1, max: 3 }, g4: { min: 1, max: 3 }, v2: "v1 + g1", v3: "v2 + g2", v4: "v3 + g3", v5: "v4 + g4", j: { min: 1, max: 4 }, t: "pick(j, v1, v2, v3, v4)", h: { min: 2, max: 14 },
        y: "v5 + h", M: "(" + bes + " + t + y) / 7", med7: "if(t <= v2, v3, if(t == v3, v3, v4))", x: "y - med7", d1: "y - v5", d2: "y - M", d3: "y", d4: "y - v1" }, ["M % 1 == 0"],
        T("Yedi veriden beşi şekildeki nokta grafiğinde gösterilmiştir. Verilerin tek tepe değeri {t}, aritmetik ortalaması {M} olduğuna göre bilinmeyen iki veriden büyük olanı ile yedi verinin ortancası arasındaki fark kaçtır?",
          "Five of seven data values are shown in the dot plot. The data have the single mode {t} and the mean {M}. What is the difference between the larger of the two unknown values and the median of all seven?",
          "Fünf von sieben Werten stehen im Punktdiagramm. Der einzige Modalwert ist {t}, das arithmetische Mittel {M}. Wie groß ist der Unterschied zwischen dem größeren der beiden unbekannten Werte und dem Median aller sieben?"),
        T(["Tek tepe değer {t} olduğundan bilinmeyenlerden biri {t} olur.", "Toplam 7 · {M} = {=7*M}; diğeri {=7*M} − {=" + bes + "} − {t} = {y}.", "Sıralanan verilerde 4. değer {med7}; fark {y} − {med7} = {x}."],
          ["The single mode {t} forces one unknown to be {t}.", "Total 7 · {M} = {=7*M}; the other is {=7*M} − {=" + bes + "} − {t} = {y}.", "The 4th of the ordered values is {med7}; difference {y} − {med7} = {x}."],
          ["Der einzige Modalwert {t} heißt: ein Unbekannter ist {t}.", "Summe 7 · {M} = {=7*M}; der andere ist {=7*M} − {=" + bes + "} − {t} = {y}.", "Der 4. Wert der Rangliste ist {med7}; Differenz {y} − {med7} = {x}."])),
      K({ v1: { values: [20, 30] }, g1: { values: [0, 10] }, g2: { values: [10, 20] }, g3: { values: [0, 10] }, g4: { values: [10, 20] }, v2: "v1 + g1", v3: "v2 + g2", v4: "v3 + g3", v5: "v4 + g4", p: { values: [10, 20, 30] }, z: { min: 1, max: 4 },
        mm: bes + " / 5", a: "v5 - v1", k: "1 + p / 100", x: "mm * k + z - a * k", d1: "mm * k + z - a", d2: "mm + z - a", d3: "mm * k - a * k", d4: "mm * k + z" }, ["x > 0"],
        T("Bir atölyedeki beş çalışanın aylık ücreti (bin TL) sütun grafiğinde verilmiştir. Herkesin ücretine %{p} zam yapılıp ardından {z} bin TL eklenecektir. Yeni ücretlerin ortalaması açıklığından kaç bin TL fazladır?",
          "The bar chart shows the monthly pay (thousand TL) of five workers. Everyone gets a {p}% raise and then {z} thousand TL more. By how many thousand TL does the mean of the new wages exceed their range?",
          "Das Säulendiagramm zeigt die Monatslöhne (Tausend TL) von fünf Beschäftigten. Alle erhalten {p} % Erhöhung und danach {z} Tausend TL dazu. Um wie viele Tausend TL übertrifft der neue Mittelwert die neue Spannweite?"),
        T(["Eski ortalama {mm}, eski açıklık {a} bin TL.", "Ortalama yüzdeyle büyür ve {z} artar: {=mm*k+z}. Açıklık yalnız yüzdeyle büyür: {=a*k}.", "Fark {=mm*k+z} − {=a*k} = {x}."],
          ["Old mean {mm}, old range {a} thousand TL.", "The mean grows by the percentage and by {z}: {=mm*k+z}. The range only grows by the percentage: {=a*k}.", "Difference {=mm*k+z} − {=a*k} = {x}."],
          ["Alter Mittelwert {mm}, alte Spannweite {a} Tausend TL.", "Der Mittelwert wächst prozentual und um {z}: {=mm*k+z}. Die Spannweite nur prozentual: {=a*k}.", "Differenz {=mm*k+z} − {=a*k} = {x}."]), { decimals: 2 }),
      K({ b: { min: 10, max: 20 }, g1: { min: 1, max: 3 }, g2: { min: 1, max: 3 }, g3: { min: 1, max: 3 }, g4: { min: 2, max: 5 }, g5: { min: 1, max: 3 }, g6: { min: 1, max: 3 }, g7: { min: 1, max: 3 }, t: { min: 2, max: 6 },
        r2: "b + g1", r3: "r2 + g2", r4: "r3 + g3", r5: "r4 + g4", r6: "r5 + g5", r7: "r6 + g6", r8: "r7 + g7", j: { min: 1, max: 3 }, c: "pick(j, b, r2, r3) + 1", w: "c + 9 * t", x: "t + g4", d1: "t", d2: "g4", d3: "9 * t + g4", d4: "t + g4 + g5" }, ["w > r8", "c <= r4", "t != g4"],
        T("Dokuz verinin kayıtlı listesi şekilde verilmiştir. Sonradan {w} olarak yazılan verinin aslında {c} olduğu anlaşılmıştır. Düzeltme yapılınca ortalamadaki azalma ile ortancadaki azalmanın toplamı kaç olur?",
          "The recorded list of nine values is shown. It turns out the value written as {w} is really {c}. After the correction, what is the sum of the decrease in the mean and the decrease in the median?",
          "Abgebildet ist die notierte Liste von neun Werten. Der als {w} eingetragene Wert ist in Wahrheit {c}. Wie groß ist nach der Korrektur die Summe der Abnahme des Mittelwerts und der Abnahme des Medians?"),
        T(["Toplam {w} − {c} = {=w-c} azalır; ortalama {=w-c} ÷ 9 = {t} azalır.", "Eski ortanca 5. değer {r5}; düzeltilmiş listede 5. değer {r4}; azalma {g4}.", "Toplam {t} + {g4} = {x}."],
          ["The total falls by {w} − {c} = {=w-c}; the mean by {=w-c} ÷ 9 = {t}.", "Old median (5th value) {r5}; in the corrected list the 5th value is {r4}; drop {g4}.", "Sum {t} + {g4} = {x}."],
          ["Die Summe sinkt um {w} − {c} = {=w-c}; der Mittelwert um {=w-c} ÷ 9 = {t}.", "Alter Median (5. Wert) {r5}; korrigiert ist der 5. Wert {r4}; Abnahme {g4}.", "Summe {t} + {g4} = {x}."])),
      K({ f1: { min: 2, max: 9 }, f2: { min: 3, max: 12 }, f3: { min: 3, max: 12 }, f4: { min: 2, max: 9 }, f5: { min: 2, max: 9 }, n: "f1 + f2 + f3 + f4 + f5", po: "(n + 1) / 2", g: "1 + (f1 < po) + (f1 + f2 < po) + (f1 + f2 + f3 < po)", C: "pick(g, f1, f1 + f2, f1 + f2 + f3, f1 + f2 + f3 + f4)",
        x: "2 * C + 1 - n", d1: "C - po + 1", d2: "2 * C - n", d3: "C + 1", d4: "2 * C + 1", alt: "10 * (g - 1)" }, ["n % 2 == 1", "g >= 2", "g <= 3"],
        T("Bir okulda {n} öğrencinin bir günde telefonda geçirdiği süreler (dakika) tabloda gruplanmıştır; ortanca şu anda [{alt}, {=alt+10}) grubundadır. Listeye [40, 50) grubundan en az kaç öğrenci eklenirse ortadaki değerlerin tamamı bu gruptan yukarıdaki gruplara geçer?",
          "The daily phone time (minutes) of {n} students is grouped in the table; the median is now in [{alt}, {=alt+10}). At least how many students from [40, 50) must be added so that all middle values move to classes above that one?",
          "Die tägliche Handyzeit (Minuten) von {n} Schülern ist gruppiert; der Median liegt in [{alt}, {=alt+10}). Wie viele Schüler aus [40, 50) müssen mindestens dazukommen, damit alle mittleren Werte in höhere Klassen rücken?"),
        T(["Ortanca grubunun sonuna kadar {C} öğrenci vardır.", "Orta değer(ler)in {C}. sıradan sonra olması için yeni sayının yarısı {C} sayısını aşmalıdır: ({n} + k + 1) ÷ 2 > {C}.", "En küçük k = 2 · {C} + 1 − {n} = {x}."],
          ["Up to the end of the median class there are {C} students.", "For the middle value(s) to lie beyond position {C}: ({n} + k + 1) ÷ 2 > {C}.", "Smallest k = 2 · {C} + 1 − {n} = {x}."],
          ["Bis zum Ende der Medianklasse sind es {C} Schüler.", "Damit die Mitte hinter Platz {C} liegt: ({n} + k + 1) ÷ 2 > {C}.", "Kleinstes k = 2 · {C} + 1 − {n} = {x}."])),
    ],
  }, [
    (v, f) => tablo(f, [88, 74, 74], [[L(f, "grup", "group", "Gruppe"), L(f, "kişi", "students", "Anzahl"), L(f, "ortalama", "mean", "Mittel")], ["A", f.n(v.n1), f.n(v.m1)], ["B", f.n(v.n2), f.n(v.m2)]]),
    (v, f) => { const d = [v.v1, v.v2, v.v3, v.v4, v.v5], lo = v.v1 - 1, hi = v.v5 + 1, s = f.svg(320, 84), X = (k) => 30 + ((k - lo) * 260) / (hi - lo);
      s.add(f.line(16, 48, 304, 48, "thin")); for (let k = lo; k <= hi; k++) s.add(f.line(X(k), 45, X(k), 51, "thin"), f.text(X(k), 64, f.n(k), { size: 10 }));
      for (const t of d) s.add(f.circle(X(t), 34, 5, "dot"));
      return s; },
    (v, f) => { const d = [v.v1, v.v2, v.v3, v.v4, v.v5], s = f.svg(320, 180), k = 120 / v.v5;
      s.add(f.line(30, 150, 300, 150, "ln"));
      d.forEach((h, i) => { const x = 46 + i * 52; s.add(f.rect(x, 150 - k * h, 28, k * h, "liq"), f.rect(x, 150 - k * h, 28, k * h, "ln"), f.text(x + 14, 150 - k * h - 9, f.n(h), { size: 12 }), f.text(x + 14, 164, "ABCDE"[i], { size: 12, cls: "b" })); });
      return s; },
    (v, f) => { const d = [v.b, v.r2, v.r3, v.r4, v.r5, v.r6, v.r7, v.r8, v.w], s = f.svg(320, 66);
      d.forEach((t, i) => s.add(f.rect(6 + i * 34.5, 16, 31, 34, "obj", 4), f.text(21.5 + i * 34.5, 33, f.n(t), { size: 11, cls: "b" })));
      return s; },
    (v, f) => tablo(f, [96, 40, 40, 40, 40, 40], [[L(f, "süre (dk)", "time (min)", "Zeit (min)"), "0–10", "10–20", "20–30", "30–40", "40–50"], [L(f, "öğrenci", "students", "Schüler"), ...[v.f1, v.f2, v.f3, v.f4, v.f5].map((t) => f.n(t))]]),
  ]);
})();
