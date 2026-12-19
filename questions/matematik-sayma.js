// MATEMATİK · Sayma ve olasılık 2: permütasyon, kombinasyon, binom, olasılık — TYT (grade 10) (#219).
// Her kalıp kendi ailesidir; 5 kurgu. Maarif sınıfı questions/_mufredat-matematik.js'te.
// Tüm metinler bu proje için özgün olarak yazılmıştır. Cevaplar kodla hesaplanır;
// tools/solvers-matematik-sayma.js bağımsız olarak bütün durumları tek tek listeleyip sayarak yeniden hesaplar.
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const add = (t) => QB.add({ subject: "matematik", topic: "mat-olasilik", grade: 10, celdiriciIsaret: true, ...t });
  const distinct = (exprs) => {
    const out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(1000000 * (${exprs[i]})) != round(1000000 * (${exprs[j]}))`);
    return out;
  };
  const ANS = ["x", "d1", "d2", "d3", "d4"];
  const POS = ANS.map((v) => `${v} > 0`);
  const K = (vars, where, text, steps, extra) => ({ vars, where: [...POS, ...distinct(ANS), ...where], answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"], text, steps, ...(extra || {}) });
  const S = (tr, en, de) => ({ tr, en, de });
  const KS = { kesir: true };

  // ---------- 1) Kolay: sıralama (permütasyon) ----------
  add({
    id: "mat-tyt-permutasyon", level: 1,
    ...K({ n: { min: 3, max: 7 }, x: "fact(n)", d1: "n * n", d2: "fact(n - 1)", d3: "2 * n", d4: "fact(n) / 2" },
      [],
      T("{n} arkadaş fotoğraf çektirmek için yan yana tek sıra hâlinde dizilecek. Kaç farklı şekilde dizilebilirler?",
        "{n} friends stand side by side in one row for a photo. In how many different orders can they stand?",
        "{n} Freunde stellen sich für ein Foto nebeneinander in eine Reihe. Auf wie viele Arten können sie stehen?"),
      S(["İlk yere {n}, ikinciye {=n-1} kişi … seçilebilir.", "{n}! = {x}."], ["The first place has {n} choices, the second {=n-1} …", "{n}! = {x}."], ["Für den ersten Platz gibt es {n} Möglichkeiten, für den zweiten {=n-1} …", "{n}! = {x}."])),
    // Kurgular: dizilme, görev dağıtımı, rakamları farklı sayı, yan yana iki kişi, yuvarlak masa
    scenarios: [
      {},
      K({ n: { min: 5, max: 12 }, r: { values: [2, 3] }, x: "perm(n, r)", d1: "comb(n, r)", d2: "pow(n, r)", d3: "n * r", d4: "perm(n, r) / 2" },
        [],
        T("{n} kişilik bir kulüpte {if:r==2|başkan ve yardımcı|başkan, yardımcı ve sayman} seçilecek; bir kişi tek görev alabilir. Kaç farklı seçim yapılabilir?",
          "A club of {n} people chooses {if:r==2|a president and a deputy|a president, a deputy and a treasurer}; nobody takes two jobs. How many different choices are possible?",
          "Ein Verein mit {n} Mitgliedern wählt {if:r==2|einen Vorsitz und eine Stellvertretung|einen Vorsitz, eine Stellvertretung und eine Kasse}; niemand übernimmt zwei Ämter. Wie viele Wahlen sind möglich?"),
        S(["Görevler farklı olduğu için sıra önemlidir.", "P({n}, {r}) = {x}. (Sık hata: kombinasyon almak.)"], ["The jobs differ, so order matters.", "P({n}, {r}) = {x}. (Common mistake: using a combination.)"], ["Die Ämter sind verschieden, die Reihenfolge zählt.", "P({n}, {r}) = {x}. (Häufiger Fehler: Kombination nehmen.)"])),
      K({ k: { min: 4, max: 9 }, x: "perm(k, 3)", d1: "pow(k, 3)", d2: "comb(k, 3)", d3: "3 * k", d4: "perm(k, 2)" },
        [],
        T("1'den {k} sayısına kadar olan rakamlar kullanılarak rakamları birbirinden farklı kaç tane üç basamaklı sayı yazılabilir?",
          "Using the digits from 1 to {k}, how many three-digit numbers with all different digits can be written?",
          "Mit den Ziffern von 1 bis {k}: Wie viele dreistellige Zahlen mit lauter verschiedenen Ziffern kann man schreiben?"),
        S(["Yüzler basamağı {k}, onlar {=k-1}, birler {=k-2} seçenek.", "{k} · {=k-1} · {=k-2} = {x}."], ["Hundreds: {k} choices, tens: {=k-1}, units: {=k-2}.", "{k} · {=k-1} · {=k-2} = {x}."], ["Hunderter: {k}, Zehner: {=k-1}, Einer: {=k-2} Möglichkeiten.", "{k} · {=k-1} · {=k-2} = {x}."])),
      K({ n: { min: 4, max: 7 }, x: "2 * fact(n - 1)", d1: "fact(n - 1)", d2: "fact(n)", d3: "fact(n) - 2 * fact(n - 1)", d4: "2 * fact(n - 2)" },
        [],
        T("Aralarında Ali ve Ece'nin de bulunduğu {n} kişi bir sıraya oturacak. Ali ile Ece yan yana oturmak şartıyla kaç farklı oturuş vardır?",
          "{n} people, among them Ali and Ece, sit in a row. If Ali and Ece must sit next to each other, how many seatings are there?",
          "{n} Personen, darunter Ali und Ece, setzen sich in eine Reihe. Wenn Ali und Ece nebeneinander sitzen müssen, wie viele Sitzordnungen gibt es?"),
        S(["Ali ve Ece tek kişi gibi düşünülür: {=n-1} birim, {=n-1}! sıralama.", "Kendi aralarında 2 şekilde: 2 · {=n-1}! = {x}."], ["Treat Ali and Ece as one unit: {=n-1} units, {=n-1}! orders.", "They can swap: 2 · {=n-1}! = {x}."], ["Ali und Ece zählen als eine Einheit: {=n-1} Einheiten, {=n-1}! Reihenfolgen.", "Sie können tauschen: 2 · {=n-1}! = {x}."])),
      K({ n: { min: 4, max: 8 }, x: "fact(n - 1)", d1: "fact(n)", d2: "fact(n - 1) / 2", d3: "fact(n - 2)", d4: "n * n" },
        ["d2 == round(d2)"],
        T("{n} kişi yuvarlak bir masanın etrafına oturacak. Yalnız kişilerin birbirine göre yeri önemliyse kaç farklı oturuş vardır?",
          "{n} people sit around a round table. If only their positions relative to each other matter, how many seatings are there?",
          "{n} Personen setzen sich an einen runden Tisch. Wenn nur die Lage zueinander zählt, wie viele Sitzordnungen gibt es?"),
        S(["Dairesel sıralamada bir kişi sabitlenir, kalanlar sıralanır.", "({n} − 1)! = {x}."], ["In a circle fix one person and order the rest.", "({n} − 1)! = {x}."], ["Im Kreis wird eine Person festgehalten, die übrigen angeordnet.", "({n} − 1)! = {x}."])),
    ],
  });

  // ---------- 2) Orta: tekrarlı sıralama ----------
  add({
    id: "mat-tyt-tekrarli-permutasyon", level: 2,
    ...K({ a: { min: 1, max: 3 }, b: { min: 2, max: 3 }, c: { min: 1, max: 2 }, n: "a + b + c", x: "fact(n) / (fact(a) * fact(b) * fact(c))", d1: "fact(n)", d2: "fact(n) / fact(b)", d3: "fact(n) / (fact(a) * fact(b) * fact(c)) * 2", d4: "a * b * c" },
      ["a + b + c >= 4"],
      T("Üzerinde A yazan {a}, B yazan {b} ve C yazan {c} özdeş kart yan yana diziliyor. Kaç farklı dizilim elde edilir?",
        "{a} identical cards marked A, {b} marked B and {c} marked C are laid in a row. How many different rows are possible?",
        "{a} gleiche Karten mit A, {b} mit B und {c} mit C werden nebeneinandergelegt. Wie viele verschiedene Reihen gibt es?"),
      S(["{n} kartın sıralaması {n}!; özdeş kartların yer değiştirmesi yeni dizilim vermez.", "{n}! / ({a}! · {b}! · {c}!) = {x}."], ["{n} cards give {n}! orders; swapping identical cards changes nothing.", "{n}! / ({a}! · {b}! · {c}!) = {x}."], ["{n} Karten ergeben {n}! Reihenfolgen; gleiche Karten zu tauschen ändert nichts.", "{n}! / ({a}! · {b}! · {c}!) = {x}."])),
    // Kurgular: kartlar, tekrarlı rakamlar, ızgarada en kısa yol, bayraklar, sıfırlı rakamlar
    scenarios: [
      {},
      K({ p: { min: 2, max: 3 }, q: { min: 2, max: 4 }, n: "p + q", x: "fact(n) / (fact(p) * fact(q))", d1: "fact(n)", d2: "pow(2, n)", d3: "fact(n) / fact(p)", d4: "p * q" },
        [],
        T("{p} tane 1 ve {q} tane 2 rakamının hepsi kullanılarak {n} basamaklı kaç farklı sayı yazılabilir?",
          "Using all of {p} ones and {q} twos, how many different {n}-digit numbers can be written?",
          "Mit allen {p} Einsen und {q} Zweien: Wie viele verschiedene {n}-stellige Zahlen kann man schreiben?"),
        S(["Rakamlardan aynı olanlar kendi arasında yer değiştirince sayı değişmez.", "{n}! / ({p}! · {q}!) = {x}."], ["Swapping equal digits does not change the number.", "{n}! / ({p}! · {q}!) = {x}."], ["Gleiche Ziffern zu tauschen ändert die Zahl nicht.", "{n}! / ({p}! · {q}!) = {x}."])),
      K({ m: { min: 2, max: 5 }, k: { min: 2, max: 5 }, x: "comb(m + k, m)", d1: "m * k", d2: "pow(2, m + k)", d3: "fact(m + k)", d4: "m + k" },
        [],
        T("Kareli bir kâğıtta yalnız sağa ve yukarı gidilerek {m} birim sağdaki ve {k} birim yukarıdaki noktaya kaç farklı en kısa yoldan ulaşılır?",
          "On squared paper, moving only right or up, how many different shortest paths lead to the point {m} units right and {k} units up?",
          "Auf Karopapier, nur nach rechts oder oben: Wie viele kürzeste Wege führen zu dem Punkt {m} Einheiten rechts und {k} Einheiten oben?"),
        S(["Her yol {m} tane S (sağ) ve {k} tane Y (yukarı) adımının bir dizilişidir.", "({=m+k})! / ({m}! · {k}!) = {x}."], ["Each path is an arrangement of {m} R steps and {k} U steps.", "({=m+k})! / ({m}! · {k}!) = {x}."], ["Jeder Weg ist eine Anordnung von {m} R-Schritten und {k} O-Schritten.", "({=m+k})! / ({m}! · {k}!) = {x}."])),
      K({ r: { min: 2, max: 4 }, g: { min: 1, max: 3 }, y: { min: 1, max: 2 }, n: "r + g + y", x: "fact(n) / (fact(r) * fact(g) * fact(y))", d1: "fact(n)", d2: "fact(n) / fact(r)", d3: "r * g * y", d4: "fact(n) / (fact(r) * fact(g) * fact(y)) + n" },
        ["n >= 4"],
        T("Bir direğe alt alta {r} kırmızı, {g} mavi ve {y} sarı bayrak asılacak. Aynı renkteki bayraklar özdeşse kaç farklı sinyal oluşturulabilir?",
          "{r} red, {g} blue and {y} yellow flags are hung one above the other on a pole. Flags of the same colour are identical. How many different signals can be made?",
          "An einem Mast werden {r} rote, {g} blaue und {y} gelbe Flaggen übereinander gehängt. Gleichfarbige Flaggen sind gleich. Wie viele Signale gibt es?"),
        S(["{n} bayrağın sıralaması, aynı renklerin tekrarına bölünür.", "{n}! / ({r}! · {g}! · {y}!) = {x}."], ["Order {n} flags and divide out the repeated colours.", "{n}! / ({r}! · {g}! · {y}!) = {x}."], ["{n} Flaggen anordnen und durch die Wiederholungen teilen.", "{n}! / ({r}! · {g}! · {y}!) = {x}."])),
      K({ p: { min: 1, max: 2 }, q: { min: 1, max: 3 }, n: "1 + p + q", x: "fact(n - 1) * (n - 1) / (fact(p) * fact(q))", d1: "fact(n) / (fact(p) * fact(q))", d2: "fact(n - 1) / (fact(p) * fact(q))", d3: "fact(n)", d4: "fact(n - 1)" },
        ["n >= 4"],
        T("Bir öğretmen tahtaya bir tane 0, {p} tane 1 ve {q} tane 2 yazıyor. Öğrenciler bu rakamların hepsini kullanarak, başında 0 olmayan kaç farklı {n} basamaklı sayı yazabilir?",
          "A teacher writes one 0, {p} ones and {q} twos on the board. Using all of these digits, how many different {n}-digit numbers not starting with 0 can the students write?",
          "Eine Lehrerin schreibt eine 0, {p} Einsen und {q} Zweien an die Tafel. Wie viele verschiedene {n}-stellige Zahlen ohne führende 0 können die Schüler mit allen diesen Ziffern schreiben?"),
        S(["Bütün dizilişler: {n}! / ({p}! · {q}!) = {=fact(n)/(fact(p)*fact(q))}.", "0 ile başlayanlar sayı değildir: {=n-1}! / ({p}! · {q}!) = {=fact(n-1)/(fact(p)*fact(q))}.", "Fark: {x}."], ["All arrangements: {n}! / ({p}! · {q}!) = {=fact(n)/(fact(p)*fact(q))}.", "Those starting with 0 are not numbers: {=n-1}! / ({p}! · {q}!) = {=fact(n-1)/(fact(p)*fact(q))}.", "Difference: {x}."], ["Alle Anordnungen: {n}! / ({p}! · {q}!) = {=fact(n)/(fact(p)*fact(q))}.", "Mit 0 am Anfang sind es keine Zahlen: {=n-1}! / ({p}! · {q}!) = {=fact(n-1)/(fact(p)*fact(q))}.", "Differenz: {x}."])),
    ],
  });

  // ---------- 3) Kolay: seçme (kombinasyon) ----------
  add({
    id: "mat-tyt-kombinasyon", level: 1,
    ...K({ n: { min: 5, max: 12 }, r: { values: [2, 3] }, x: "comb(n, r)", d1: "perm(n, r)", d2: "n * r", d3: "comb(n, r + 1)", d4: "pow(n, r)" },
      [],
      T("{n} kitap arasından okumak için {r} kitap seçilecek. Kaç farklı seçim yapılabilir?",
        "{r} books are to be chosen to read from {n} books. How many different choices are there?",
        "Aus {n} Büchern werden {r} zum Lesen ausgewählt. Wie viele Auswahlen gibt es?"),
      S(["Seçimde sıra önemli değildir.", "C({n}, {r}) = {x}."], ["Order does not matter in a choice.", "C({n}, {r}) = {x}."], ["Bei einer Auswahl zählt die Reihenfolge nicht.", "C({n}, {r}) = {x}."])),
    // Kurgular: kitap seçimi, belirli kişi kesin, doğru sayısı, üçgen sayısı, kız ve erkekten grup
    scenarios: [
      {},
      K({ n: { min: 6, max: 12 }, r: { values: [3, 4] }, x: "comb(n - 1, r - 1)", d1: "comb(n, r)", d2: "comb(n - 1, r)", d3: "comb(n, r - 1)", d4: "perm(n - 1, r - 1)" },
        [],
        T("{n} kişiden {r} kişilik bir komisyon kurulacak. Komisyonda Deniz mutlaka bulunacaksa kaç farklı komisyon kurulabilir?",
          "A committee of {r} is formed from {n} people. If Deniz must be on it, how many committees are possible?",
          "Aus {n} Personen wird ein Ausschuss mit {r} Mitgliedern gebildet. Deniz muss dabei sein. Wie viele Ausschüsse sind möglich?"),
        S(["Deniz yerleştirilir; kalan {=r-1} kişi {=n-1} kişiden seçilir.", "C({=n-1}, {=r-1}) = {x}."], ["Put Deniz in; choose the other {=r-1} from {=n-1}.", "C({=n-1}, {=r-1}) = {x}."], ["Deniz ist gesetzt; die anderen {=r-1} kommen aus {=n-1}.", "C({=n-1}, {=r-1}) = {x}."])),
      K({ n: { min: 5, max: 15 }, x: "comb(n, 2)", d1: "perm(n, 2)", d2: "comb(n, 3)", d3: "n", d4: "n * n" },
        [],
        T("Düzlemde herhangi üçü aynı doğru üzerinde olmayan {n} nokta vardır. Bu noktaların ikişer ikişer birleştirilmesiyle kaç farklı doğru çizilir?",
          "There are {n} points in the plane, no three on one line. How many different lines are drawn by joining them in pairs?",
          "In der Ebene liegen {n} Punkte, keine drei auf einer Geraden. Wie viele verschiedene Geraden entstehen, wenn man sie paarweise verbindet?"),
        S(["Her doğru 2 nokta ile belirlenir.", "C({n}, 2) = {x}."], ["Each line is fixed by 2 points.", "C({n}, 2) = {x}."], ["Jede Gerade ist durch 2 Punkte festgelegt.", "C({n}, 2) = {x}."])),
      K({ n: { min: 5, max: 12 }, x: "comb(n, 3)", d1: "perm(n, 3)", d2: "comb(n, 2)", d3: "comb(n, 3) * 3", d4: "n * 3" },
        [],
        T("Bir çember üzerinde {n} farklı nokta işaretleniyor. Köşeleri bu noktalardan seçilen kaç farklı üçgen çizilebilir?",
          "{n} different points are marked on a circle. How many different triangles have their corners among these points?",
          "Auf einem Kreis werden {n} verschiedene Punkte markiert. Wie viele verschiedene Dreiecke haben ihre Ecken unter diesen Punkten?"),
        S(["Çember üzerindeki 3 nokta doğrusal olmaz; her 3'lü bir üçgendir.", "C({n}, 3) = {x}."], ["Three points on a circle are never on one line; every triple is a triangle.", "C({n}, 3) = {x}."], ["Drei Punkte auf einem Kreis liegen nie auf einer Geraden; jedes Tripel ist ein Dreieck.", "C({n}, 3) = {x}."])),
      K({ k: { min: 3, max: 7 }, e: { min: 3, max: 7 }, a: { values: [1, 2] }, b: { values: [2, 3] }, x: "comb(k, a) * comb(e, b)", d1: "comb(k + e, a + b)", d2: "comb(k, a) + comb(e, b)", d3: "perm(k, a) * perm(e, b)", d4: "comb(k, b) * comb(e, a)" },
        ["k != e"],
        T("{k} kız ve {e} erkek öğrenci arasından {a} kız ve {b} erkekten oluşan bir proje grubu seçilecek. Kaç farklı grup oluşturulabilir?",
          "From {k} girls and {e} boys, a project group of {a} girls and {b} boys is chosen. How many different groups are possible?",
          "Aus {k} Mädchen und {e} Jungen wird eine Projektgruppe aus {a} Mädchen und {b} Jungen gewählt. Wie viele Gruppen sind möglich?"),
        S(["Kızlar: C({k}, {a}) = {=comb(k,a)}; erkekler: C({e}, {b}) = {=comb(e,b)}.", "İkisi birlikte seçilir, çarpılır: {x}."], ["Girls: C({k}, {a}) = {=comb(k,a)}; boys: C({e}, {b}) = {=comb(e,b)}.", "Both are chosen together, so multiply: {x}."], ["Mädchen: C({k}, {a}) = {=comb(k,a)}; Jungen: C({e}, {b}) = {=comb(e,b)}.", "Beides zusammen, also multiplizieren: {x}."])),
    ],
  });

  // ---------- 4) Orta: binom açılımı ----------
  add({
    id: "mat-ayt-binom", level: 2,
    ...K({ n: { min: 3, max: 15 }, x: "n + 1", d1: "n", d2: "n + 2", d3: "2 * n", d4: "pow(2, n)" },
      [],
      T("(x + y)<sup>{n}</sup> ifadesinin açılımında kaç terim vardır?", "How many terms are in the expansion of (x + y)<sup>{n}</sup>?", "Wie viele Glieder hat die Entwicklung von (x + y)<sup>{n}</sup>?"),
      S(["x'in üssü {n}, {=n-1}, …, 0 olur.", "Terim sayısı {n} + 1 = {x}."], ["The power of x runs {n}, {=n-1}, …, 0.", "Number of terms {n} + 1 = {x}."], ["Der Exponent von x läuft {n}, {=n-1}, …, 0.", "Anzahl der Glieder {n} + 1 = {x}."])),
    // Kurgular: terim sayısı, katsayılar toplamı, belirli terimin katsayısı, ikinci terim, sabit terim
    scenarios: [
      {},
      K({ c: { min: 1, max: 4 }, n: { min: 2, max: 6 }, x: "pow(1 + c, n)", d1: "pow(c, n)", d2: "pow(2, n)", d3: "(1 + c) * n", d4: "pow(1 + c, n - 1)" },
        ["c != 1"],
        T("(x + {c})<sup>{n}</sup> ifadesinin açılımındaki katsayıların toplamı kaçtır?", "What is the sum of the coefficients in the expansion of (x + {c})<sup>{n}</sup>?", "Wie groß ist die Summe der Koeffizienten in der Entwicklung von (x + {c})<sup>{n}</sup>?"),
        S(["Katsayılar toplamı x = 1 yazılarak bulunur.", "(1 + {c})<sup>{n}</sup> = {x}."], ["Put x = 1 to add up the coefficients.", "(1 + {c})<sup>{n}</sup> = {x}."], ["Setze x = 1, um die Koeffizienten zu addieren.", "(1 + {c})<sup>{n}</sup> = {x}."])),
      K({ n: { min: 5, max: 10 }, r: { values: [2, 3] }, x: "comb(n, r)", d1: "perm(n, r)", d2: "n * r", d3: "comb(n, r + 1)", d4: "comb(n, r - 1)" },
        [],
        T("(1 + x)<sup>{n}</sup> açılımı C({n}, 0) + C({n}, 1)x + … biçiminde yazılıyor. Bu açılımda x<sup>{r}</sup> teriminin katsayısı kaçtır?", "The expansion of (1 + x)<sup>{n}</sup> is written as C({n}, 0) + C({n}, 1)x + … . What is the coefficient of x<sup>{r}</sup> in it?", "Die Entwicklung von (1 + x)<sup>{n}</sup> wird als C({n}, 0) + C({n}, 1)x + … geschrieben. Welchen Koeffizienten hat darin x<sup>{r}</sup>?"),
        S(["x<sup>{r}</sup> terimi C({n}, {r}) · x<sup>{r}</sup> · 1<sup>{=n-r}</sup> olur.", "C({n}, {r}) = {x}."], ["The x<sup>{r}</sup> term is C({n}, {r}) · x<sup>{r}</sup> · 1<sup>{=n-r}</sup>.", "C({n}, {r}) = {x}."], ["Das Glied mit x<sup>{r}</sup> ist C({n}, {r}) · x<sup>{r}</sup> · 1<sup>{=n-r}</sup>.", "C({n}, {r}) = {x}."])),
      K({ c: { min: 2, max: 5 }, n: { min: 3, max: 9 }, x: "c * n", d1: "n", d2: "c", d3: "pow(c, n - 1)", d4: "c + n" },
        [],
        T("(x + {c})<sup>{n}</sup> açılımında x<sup>{=n-1}</sup> teriminin katsayısı kaçtır?", "In the expansion of (x + {c})<sup>{n}</sup>, what is the coefficient of x<sup>{=n-1}</sup>?", "Welchen Koeffizienten hat x<sup>{=n-1}</sup> in der Entwicklung von (x + {c})<sup>{n}</sup>?"),
        S(["Terim: C({n}, 1) · x<sup>{=n-1}</sup> · {c}.", "{n} · {c} = {x}."], ["Term: C({n}, 1) · x<sup>{=n-1}</sup> · {c}.", "{n} · {c} = {x}."], ["Glied: C({n}, 1) · x<sup>{=n-1}</sup> · {c}.", "{n} · {c} = {x}."])),
      K({ c: { min: 2, max: 5 }, n: { min: 2, max: 6 }, x: "pow(c, n)", d1: "c * n", d2: "pow(n, c)", d3: "pow(c + 1, n)", d4: "pow(c, n - 1)" },
        [],
        T("(x + {c})<sup>{n}</sup> açılımında x içermeyen (sabit) terim kaçtır?", "In the expansion of (x + {c})<sup>{n}</sup>, what is the term without x (the constant)?", "Wie lautet in der Entwicklung von (x + {c})<sup>{n}</sup> das Glied ohne x?"),
        S(["Sabit terimde x'in üssü 0'dır: C({n}, {n}) · {c}<sup>{n}</sup>.", "{c}<sup>{n}</sup> = {x}."], ["The constant term has x to the power 0: C({n}, {n}) · {c}<sup>{n}</sup>.", "{c}<sup>{n}</sup> = {x}."], ["Im konstanten Glied hat x den Exponenten 0: C({n}, {n}) · {c}<sup>{n}</sup>.", "{c}<sup>{n}</sup> = {x}."])),
    ],
  });

  // ---------- 5) Orta: olasılık ----------
  add({
    id: "mat-tyt-olasilik-3", level: 2,
    ...K({ s: { min: 3, max: 11 }, w: "6 - abs(7 - s)", x: "w / 36", d1: "1 / 11", d2: "w / 12", d3: "1 / 36", d4: "(w + 1) / 36" },
      ["s != 7"],
      T("İki zar birlikte atılıyor. Üst yüze gelen sayıların toplamının {s} olma olasılığı kaçtır?",
        "Two dice are thrown. What is the probability that the numbers on top add up to {s}?",
        "Zwei Würfel werden geworfen. Wie groß ist die Wahrscheinlichkeit, dass die Augensumme {s} ist?"),
      S(["Toplam 36 eşit olası sonuç vardır.", "Toplamı {s} olan sonuç sayısı {w}.", "Olasılık {w}/36 = {=x:k}."], ["There are 36 equally likely outcomes.", "Outcomes with sum {s}: {w}.", "Probability {w}/36 = {=x:k}."], ["Es gibt 36 gleich wahrscheinliche Ergebnisse.", "Ergebnisse mit Summe {s}: {w}.", "Wahrscheinlichkeit {w}/36 = {=x:k}."]),
      KS),
    // Kurgular: iki zar toplamı, torbadan iki top, en az bir tura, bölünebilme, iki sayının toplamı çift
    scenarios: [
      {},
      K({ k: { min: 2, max: 6 }, m: { min: 2, max: 6 }, x: "comb(k, 2) / comb(k + m, 2)", d1: "(k / (k + m)) * (k / (k + m))", d2: "k / (k + m)", d3: "comb(m, 2) / comb(k + m, 2)", d4: "2 / (k + m)" },
        ["k != m"],
        T("Bir torbada {k} kırmızı ve {m} mavi bilye vardır. Torbadan geri konmadan iki bilye çekiliyor. İkisinin de kırmızı olma olasılığı kaçtır?",
          "A bag holds {k} red and {m} blue marbles. Two are drawn without putting the first back. What is the probability that both are red?",
          "Ein Beutel enthält {k} rote und {m} blaue Murmeln. Zwei werden ohne Zurücklegen gezogen. Wie groß ist die Wahrscheinlichkeit, dass beide rot sind?"),
        S(["İki kırmızı: C({k}, 2) = {=comb(k,2)}; tüm ikililer: C({=k+m}, 2) = {=comb(k+m,2)}.", "Olasılık {=x:k}."], ["Two reds: C({k}, 2) = {=comb(k,2)}; all pairs: C({=k+m}, 2) = {=comb(k+m,2)}.", "Probability {=x:k}."], ["Zwei rote: C({k}, 2) = {=comb(k,2)}; alle Paare: C({=k+m}, 2) = {=comb(k+m,2)}.", "Wahrscheinlichkeit {=x:k}."]),
        KS),
      K({ n: { min: 2, max: 6 }, x: "1 - 1 / pow(2, n)", d1: "1 / pow(2, n)", d2: "1 / 2", d3: "n / pow(2, n)", d4: "1 - n / pow(2, n + 1)" },
        [],
        T("Bir madeni para {n} kez atılıyor. En az bir kez tura gelme olasılığı kaçtır?", "A coin is tossed {n} times. What is the probability of at least one head?", "Eine Münze wird {n}-mal geworfen. Wie groß ist die Wahrscheinlichkeit für mindestens einmal Kopf?"),
        S(["Tümleyen: hiç tura gelmemesi, yani hepsinin yazı olması: 1/{=pow(2,n)}.", "1 − 1/{=pow(2,n)} = {=x:k}."], ["Complement: no head at all, all tails: 1/{=pow(2,n)}.", "1 − 1/{=pow(2,n)} = {=x:k}."], ["Gegenereignis: kein Kopf, alles Zahl: 1/{=pow(2,n)}.", "1 − 1/{=pow(2,n)} = {=x:k}."]),
        KS),
      K({ N: { values: [20, 30, 40, 45, 50, 60] }, x: "(floor(N / 3) + floor(N / 5) - floor(N / 15)) / N", d1: "(floor(N / 3) + floor(N / 5)) / N", d2: "floor(N / 15) / N", d3: "floor(N / 3) / N", d4: "8 / 15" },
        [],
        T("1'den {N} sayısına kadar olan tam sayılardan biri rastgele seçiliyor. Seçilen sayının 3'e veya 5'e tam bölünme olasılığı kaçtır?",
          "One of the whole numbers from 1 to {N} is chosen at random. What is the probability that it is divisible by 3 or by 5?",
          "Eine der ganzen Zahlen von 1 bis {N} wird zufällig gewählt. Wie groß ist die Wahrscheinlichkeit, dass sie durch 3 oder durch 5 teilbar ist?"),
        S(["3'e bölünen {=floor(N/3)}, 5'e bölünen {=floor(N/5)}, ikisine birden (15'e) bölünen {=floor(N/15)} sayı.", "{=floor(N/3)} + {=floor(N/5)} − {=floor(N/15)} = {=floor(N/3)+floor(N/5)-floor(N/15)} sayı; olasılık {=x:k}."], ["Divisible by 3: {=floor(N/3)}, by 5: {=floor(N/5)}, by both (15): {=floor(N/15)}.", "{=floor(N/3)} + {=floor(N/5)} − {=floor(N/15)} = {=floor(N/3)+floor(N/5)-floor(N/15)} numbers; probability {=x:k}."], ["Durch 3 teilbar: {=floor(N/3)}, durch 5: {=floor(N/5)}, durch beide (15): {=floor(N/15)}.", "{=floor(N/3)} + {=floor(N/5)} − {=floor(N/15)} = {=floor(N/3)+floor(N/5)-floor(N/15)} Zahlen; Wahrscheinlichkeit {=x:k}."]),
        KS),
      K({ N: { min: 5, max: 12 }, e: "floor(N / 2)", o: "N - floor(N / 2)", x: "(comb(e, 2) + comb(o, 2)) / comb(N, 2)", d1: "1 / 2", d2: "comb(e, 2) / comb(N, 2)", d3: "(e * o) / comb(N, 2)", d4: "(comb(e, 2) + comb(o, 2)) / (N * N)" },
        [],
        T("1'den {N} sayısına kadar olan tam sayılardan iki farklı sayı rastgele seçiliyor. Bu iki sayının toplamının çift olma olasılığı kaçtır?",
          "Two different whole numbers are chosen at random from 1 to {N}. What is the probability that their sum is even?",
          "Zwei verschiedene ganze Zahlen werden zufällig aus 1 bis {N} gewählt. Wie groß ist die Wahrscheinlichkeit, dass ihre Summe gerade ist?"),
        S(["Toplam çift olması için ikisi de çift ya da ikisi de tek olmalı: {e} çift, {o} tek sayı var.", "(C({e}, 2) + C({o}, 2)) / C({N}, 2) = {=x:k}."], ["The sum is even if both are even or both are odd: {e} even, {o} odd.", "(C({e}, 2) + C({o}, 2)) / C({N}, 2) = {=x:k}."], ["Die Summe ist gerade, wenn beide gerade oder beide ungerade sind: {e} gerade, {o} ungerade.", "(C({e}, 2) + C({o}, 2)) / C({N}, 2) = {=x:k}."]),
        KS),
    ],
  });

  // ---------- 6) Orta: sayma problemleri ----------
  add({
    id: "mat-tyt-sayma-problem", level: 2,
    ...K({ m: { min: 2, max: 5 }, n: { min: 2, max: 5 }, x: "m * n * (m - 1) * (n - 1)", d1: "m * n * m * n", d2: "m * n", d3: "2 * m * n", d4: "(m + n) * (m + n - 2)" },
      ["m != n"],
      T("A'dan B'ye {m}, B'den C'ye {n} farklı yol vardır. A'dan C'ye gidip dönen biri dönüşte gidişte kullandığı yolların hiçbirini kullanmazsa kaç farklı gidiş-dönüş yapabilir?",
        "There are {m} roads from A to B and {n} from B to C. Someone goes from A to C and back without using any road used on the way there. How many round trips are possible?",
        "Von A nach B gibt es {m}, von B nach C {n} Straßen. Jemand fährt von A nach C und zurück, ohne eine Straße der Hinfahrt zu benutzen. Wie viele Rundfahrten gibt es?"),
      S(["Gidiş: {m} · {n} = {=m*n}.", "Dönüş: {=n-1} · {=m-1} = {=(m-1)*(n-1)}.", "Toplam: {x}."], ["Way there: {m} · {n} = {=m*n}.", "Way back: {=n-1} · {=m-1} = {=(m-1)*(n-1)}.", "Total: {x}."], ["Hinweg: {m} · {n} = {=m*n}.", "Rückweg: {=n-1} · {=m-1} = {=(m-1)*(n-1)}.", "Gesamt: {x}."])),
    // Kurgular: gidiş-dönüş, kıyafet, şifre, plaka, kitap grupları
    scenarios: [
      {},
      K({ g: { min: 2, max: 6 }, p: { min: 2, max: 5 }, a: { min: 2, max: 4 }, x: "g * p * a", d1: "g + p + a", d2: "g * p + a", d3: "g * p", d4: "g * p * a * 2" },
        [],
        T("Elif'in {g} gömleği, {p} pantolonu ve {a} çift ayakkabısı vardır. Birer tane giyerek kaç farklı kıyafet seçebilir?",
          "Elif has {g} shirts, {p} pairs of trousers and {a} pairs of shoes. Wearing one of each, how many different outfits can she choose?",
          "Elif hat {g} Hemden, {p} Hosen und {a} Paar Schuhe. Wie viele verschiedene Outfits mit je einem Teil kann sie wählen?"),
        S(["Her parça bağımsız seçilir: çarpma kuralı.", "{g} · {p} · {a} = {x}."], ["Each item is chosen independently: multiply.", "{g} · {p} · {a} = {x}."], ["Jedes Teil wird unabhängig gewählt: multiplizieren.", "{g} · {p} · {a} = {x}."])),
      K({ L: { values: [3, 4] }, x: "perm(10, L)", d1: "pow(10, L)", d2: "comb(10, L)", d3: "perm(9, L)", d4: "9 * pow(10, L - 1)" },
        [],
        T("{L} haneli bir kilit şifresinde 0-9 rakamları kullanılıyor ve rakamların hepsi farklı olacak. Şifre 0 ile de başlayabiliyorsa kaç farklı şifre oluşturulabilir?",
          "A {L}-digit lock code uses the digits 0–9, all different. The code may start with 0. How many different codes are possible?",
          "Ein {L}-stelliger Code verwendet die Ziffern 0–9, alle verschieden. Er darf mit 0 beginnen. Wie viele Codes gibt es?"),
        S(["İlk hane 10, sonraki 9, … seçenek.", "P(10, {L}) = {x}."], ["The first digit has 10 choices, the next 9, …", "P(10, {L}) = {x}."], ["Die erste Stelle hat 10 Möglichkeiten, die nächste 9, …", "P(10, {L}) = {x}."])),
      K({ h: { values: [3, 4, 5] }, d: { values: [2, 3] }, x: "h * h * pow(10, d)", d1: "h * (h - 1) * pow(10, d)", d2: "h * h * perm(10, d)", d3: "2 * h * pow(10, d)", d4: "h * h * pow(9, d)" },
        [],
        T("Bir okulda dolap kodları önce iki harf, sonra {d} rakamdan oluşuyor. Harfler yalnız {h} harflik bir listeden seçiliyor ve harfler ile rakamlar tekrar edebiliyor. Kaç farklı kod vardır?",
          "School locker codes are two letters followed by {d} digits. The letters come from a list of {h} letters, and letters and digits may repeat. How many codes are there?",
          "Schließfachcodes einer Schule bestehen aus zwei Buchstaben und dann {d} Ziffern. Die Buchstaben stammen aus einer Liste von {h} Buchstaben, Wiederholungen sind erlaubt. Wie viele Codes gibt es?"),
        S(["Harfler: {h} · {h} = {=h*h}; rakamlar: 10<sup>{d}</sup> = {=pow(10,d)}.", "{=h*h} · {=pow(10,d)} = {x}."], ["Letters: {h} · {h} = {=h*h}; digits: 10<sup>{d}</sup> = {=pow(10,d)}.", "{=h*h} · {=pow(10,d)} = {x}."], ["Buchstaben: {h} · {h} = {=h*h}; Ziffern: 10<sup>{d}</sup> = {=pow(10,d)}.", "{=h*h} · {=pow(10,d)} = {x}."])),
      K({ m: { min: 2, max: 4 }, f: { min: 2, max: 4 }, x: "2 * fact(m) * fact(f)", d1: "fact(m + f)", d2: "fact(m) * fact(f)", d3: "fact(m) + fact(f)", d4: "2 * fact(m + f)" },
        [],
        T("Birbirinden farklı {m} matematik ve {f} fizik kitabı bir rafa dizilecek. Aynı dersin kitapları yan yana olmak şartıyla kaç farklı dizilim vardır?",
          "{m} different maths books and {f} different physics books go on a shelf. Books of the same subject must stand together. How many arrangements are there?",
          "{m} verschiedene Mathe- und {f} verschiedene Physikbücher kommen in ein Regal. Bücher desselben Fachs müssen zusammenstehen. Wie viele Anordnungen gibt es?"),
        S(["İki grup kendi aralarında 2! şekilde, matematikler {m}!, fizikler {f}! şekilde dizilir.", "2 · {=fact(m)} · {=fact(f)} = {x}."], ["The two blocks in 2! ways, maths {m}!, physics {f}!.", "2 · {=fact(m)} · {=fact(f)} = {x}."], ["Die zwei Blöcke 2!-mal, Mathe {m}!, Physik {f}!.", "2 · {=fact(m)} · {=fact(f)} = {x}."])),
    ],
  });

  // ---------- 7) Zor: koşullu olasılık ----------
  add({
    id: "mat-tyt-kosullu-olasilik", level: 3,
    ...K({ gk: { min: 2, max: 9 }, ge: { min: 2, max: 9 }, x: "gk / (gk + ge)", d1: "ge / (gk + ge)", d2: "gk / 30", d3: "1 / 2", d4: "gk / (gk + ge + 10)" },
      ["gk != ge"],
      T("30 kişilik bir sınıfta gözlük takan {gk} kız ve {ge} erkek vardır. Rastgele seçilen bir öğrencinin gözlüklü olduğu biliniyor. Bu öğrencinin kız olma olasılığı kaçtır?",
        "In a class of 30, {gk} girls and {ge} boys wear glasses. A student chosen at random is known to wear glasses. What is the probability that the student is a girl?",
        "In einer Klasse mit 30 Personen tragen {gk} Mädchen und {ge} Jungen eine Brille. Eine zufällig gewählte Person trägt bekanntlich eine Brille. Wie groß ist die Wahrscheinlichkeit, dass es ein Mädchen ist?"),
      S(["Bilgi, örnek uzayı gözlüklülerle sınırlar: {=gk+ge} kişi.", "{gk}/{=gk+ge} = {=x:k}. (Sık hata: 30 ile bölmek.)"], ["The information limits us to those with glasses: {=gk+ge} people.", "{gk}/{=gk+ge} = {=x:k}. (Common mistake: dividing by 30.)"], ["Die Information beschränkt auf Brillenträger: {=gk+ge} Personen.", "{gk}/{=gk+ge} = {=x:k}. (Häufiger Fehler: durch 30 teilen.)"]),
      KS),
    // Kurgular: tablo, zar, paralar, ikinci çekiliş, iki ders
    scenarios: [
      {},
      K({ v: { min: 1, max: 7 }, b: "10 - v", c: "5 - floor(v / 2)", x: "c / b", d1: "c / 10", d2: "b / 10", d3: "(c + 1) / b", d4: "1 / b" },
        [],
        T("Yüzleri 1'den 10'a kadar numaralı bir zar atılıyor ve gelen sayının {v} sayısından büyük olduğu biliniyor. Bu sayının çift olma olasılığı kaçtır?",
          "A die with faces numbered 1 to 10 is rolled, and the result is known to be greater than {v}. What is the probability that it is even?",
          "Ein Würfel mit den Zahlen 1 bis 10 wird geworfen; das Ergebnis ist bekanntlich größer als {v}. Wie groß ist die Wahrscheinlichkeit, dass es gerade ist?"),
        S(["{v} sayısından büyük sonuçlar: {b} tane.", "Bunlardan çift olanlar: {c} tane; olasılık {=x:k}."], ["Results greater than {v}: {b}.", "Even ones among them: {c}; probability {=x:k}."], ["Ergebnisse größer als {v}: {b}.", "Davon gerade: {c}; Wahrscheinlichkeit {=x:k}."]),
        KS),
      K({ n: { min: 2, max: 5 }, x: "1 / (pow(2, n) - 1)", d1: "1 / pow(2, n)", d2: "1 / 2", d3: "1 / n", d4: "1 / (pow(2, n) - 2)" },
        ["n != 2"],
        T("{n} madeni para birlikte atılıyor ve en az birinin yazı geldiği biliniyor. Hepsinin yazı gelmiş olma olasılığı kaçtır?",
          "{n} coins are tossed together, and at least one is known to show tails. What is the probability that all show tails?",
          "{n} Münzen werden zusammen geworfen; mindestens eine zeigt bekanntlich Zahl. Wie groß ist die Wahrscheinlichkeit, dass alle Zahl zeigen?"),
        S(["Tüm sonuçlar {=pow(2,n)}; en az bir yazı olanlar {=pow(2,n)} − 1 = {=pow(2,n)-1}.", "Hepsi yazı tek sonuçtur: 1/{=pow(2,n)-1}."], ["All outcomes {=pow(2,n)}; with at least one tail {=pow(2,n)} − 1 = {=pow(2,n)-1}.", "All tails is one outcome: 1/{=pow(2,n)-1}."], ["Alle Ergebnisse {=pow(2,n)}; mit mindestens einmal Zahl {=pow(2,n)} − 1 = {=pow(2,n)-1}.", "Alles Zahl ist ein Ergebnis: 1/{=pow(2,n)-1}."]),
        KS),
      K({ k: { min: 2, max: 7 }, m: { min: 2, max: 7 }, x: "(k - 1) / (k + m - 1)", d1: "k / (k + m)", d2: "(k - 1) / (k + m)", d3: "m / (k + m - 1)", d4: "1 / (k + m - 1)" },
        ["k != m"],
        T("Bir kutuda {k} kırmızı ve {m} beyaz top vardır. Geri konmadan çekilen ilk topun kırmızı olduğu biliniyor. İkinci topun da kırmızı olma olasılığı kaçtır?",
          "A box holds {k} red and {m} white balls. The first ball drawn, not put back, is known to be red. What is the probability that the second is red too?",
          "Eine Kiste enthält {k} rote und {m} weiße Kugeln. Die erste gezogene Kugel (ohne Zurücklegen) ist bekanntlich rot. Wie groß ist die Wahrscheinlichkeit, dass die zweite auch rot ist?"),
        S(["İlk çekilişten sonra {=k-1} kırmızı ve toplam {=k+m-1} top kalır.", "Olasılık {=k-1}/{=k+m-1} = {=x:k}."], ["After the first draw {=k-1} red and {=k+m-1} balls in all are left.", "Probability {=k-1}/{=k+m-1} = {=x:k}."], ["Nach dem ersten Zug bleiben {=k-1} rote und insgesamt {=k+m-1} Kugeln.", "Wahrscheinlichkeit {=k-1}/{=k+m-1} = {=x:k}."]),
        KS),
      K({ a: { min: 10, max: 25 }, b: { min: 8, max: 22 }, c: { min: 3, max: 8 }, x: "c / a", d1: "c / b", d2: "c / 40", d3: "b / 40", d4: "(a - c) / a" },
        ["a != b", "a + b - c <= 40"],
        T("40 öğrencili bir okul kulübünde {a} kişi satranç, {b} kişi müzik çalışmasına katılıyor; {c} kişi ikisine de katılıyor. Satranca katıldığı bilinen bir öğrencinin müziğe de katılma olasılığı kaçtır?",
          "In a school club of 40, {a} students do chess and {b} do music; {c} do both. A student known to do chess is picked. What is the probability that the student also does music?",
          "In einer Schul-AG mit 40 Personen machen {a} Schach und {b} Musik; {c} machen beides. Eine Person, die bekanntlich Schach macht, wird gewählt. Wie groß ist die Wahrscheinlichkeit, dass sie auch Musik macht?"),
        S(["Bilinen durum: satranç yapan {a} kişi.", "Bunların müziğe de katılanı {c}: {c}/{a} = {=x:k}."], ["Known: the {a} chess players.", "Of them {c} also do music: {c}/{a} = {=x:k}."], ["Bekannt: die {a} Schachspieler.", "Davon machen {c} auch Musik: {c}/{a} = {=x:k}."]),
        KS),
    ],
  });

  // ---------- 8) Kolay: faktöriyel hesapları ----------
  add({
    id: "mat-tyt-faktoriyel-2", level: 1,
    ...K({ n: { min: 5, max: 15 }, x: "n * (n - 1)", d1: "n", d2: "n * n", d3: "(n - 1) * (n - 2)", d4: "2 * n" },
      [],
      T("{n}! sayısı {=n-2}! sayısına bölündüğünde bölüm kaç olur?", "When {n}! is divided by {=n-2}!, what is the quotient?", "Welcher Quotient ergibt sich, wenn man {n}! durch {=n-2}! teilt?"),
      S(["{n}! = {n} · {=n-1} · {=n-2}!.", "Sadeleşince {n} · {=n-1} = {x}."], ["{n}! = {n} · {=n-1} · {=n-2}!.", "Cancel: {n} · {=n-1} = {x}."], ["{n}! = {n} · {=n-1} · {=n-2}!.", "Kürzen: {n} · {=n-1} = {x}."])),
    // Kurgular: bölüm, toplamın bölümü, sondaki sıfırlar, küçük faktöriyel, denklem
    scenarios: [
      {},
      K({ n: { min: 3, max: 9 }, x: "n + 2", d1: "n + 1", d2: "fact(n) + 1", d3: "2 * n", d4: "n" },
        [],
        T("({=n+1}! + {n}!) / {n}! işleminin sonucu kaçtır?", "What is ({=n+1}! + {n}!) / {n}!?", "Wie groß ist ({=n+1}! + {n}!) / {n}!?"),
        S(["{=n+1}! = {=n+1} · {n}!.", "({=n+1} · {n}! + {n}!) / {n}! = {=n+1} + 1 = {x}."], ["{=n+1}! = {=n+1} · {n}!.", "({=n+1} · {n}! + {n}!) / {n}! = {=n+1} + 1 = {x}."], ["{=n+1}! = {=n+1} · {n}!.", "({=n+1} · {n}! + {n}!) / {n}! = {=n+1} + 1 = {x}."])),
      K({ n: { min: 10, max: 60 }, x: "floor(n / 5) + floor(n / 25)", d1: "floor(n / 5)", d2: "floor(n / 10)", d3: "floor(n / 5) + floor(n / 25) + 1", d4: "floor(n / 2)" },
        ["n >= 25"],
        T("{n}! sayısının sonunda kaç tane sıfır vardır?", "How many zeros are at the end of {n}!?", "Wie viele Nullen stehen am Ende von {n}!?"),
        S(["Sondaki her sıfır bir 2 · 5 çiftinden gelir; 5 çarpanlarını saymak yeter.", "⌊{n}/5⌋ + ⌊{n}/25⌋ = {=floor(n/5)} + {=floor(n/25)} = {x}."], ["Each trailing zero comes from a 2 · 5 pair; count the factors of 5.", "⌊{n}/5⌋ + ⌊{n}/25⌋ = {=floor(n/5)} + {=floor(n/25)} = {x}."], ["Jede Endnull kommt von einem Paar 2 · 5; zähle die Faktoren 5.", "⌊{n}/5⌋ + ⌊{n}/25⌋ = {=floor(n/5)} + {=floor(n/25)} = {x}."])),
      K({ n: { min: 4, max: 7 }, x: "fact(n)", d1: "fact(n - 1)", d2: "n * n", d3: "fact(n) / 2", d4: "fact(n + 1)" },
        [],
        T("{n}! sayısının değeri kaçtır?", "What is the value of {n}!?", "Welchen Wert hat {n}!?"),
        S(["{n}! = 1 · 2 · … · {n}.", "= {x}."], ["{n}! = 1 · 2 · … · {n}.", "= {x}."], ["{n}! = 1 · 2 · … · {n}.", "= {x}."])),
      K({ n: { min: 4, max: 12 }, P: "n * (n - 1)", x: "n", d1: "n - 1", d2: "n + 1", d3: "P / 2", d4: "2 * n" },
        [],
        T("n! / (n − 2)! = {P} eşitliğini sağlayan n doğal sayısı kaçtır?", "Which natural number n satisfies n! / (n − 2)! = {P}?", "Welche natürliche Zahl n erfüllt n! / (n − 2)! = {P}?"),
        S(["n! / (n − 2)! = n · (n − 1).", "n · (n − 1) = {P} ⇒ n = {x}."], ["n! / (n − 2)! = n · (n − 1).", "n · (n − 1) = {P} ⇒ n = {x}."], ["n! / (n − 2)! = n · (n − 1).", "n · (n − 1) = {P} ⇒ n = {x}."])),
    ],
  });
})();
