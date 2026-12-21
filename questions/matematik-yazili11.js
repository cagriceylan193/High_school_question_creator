// MATEMATİK · Açık uçlu yazılı soruları (11. sınıf, Maarif): üstel büyüme ve azalma modeli (logaritma ile süre),
// dik yamukta alan, kenar ve çevre (şekilli). (#242)
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır; MEB yazılı kitapçıklarından yalnız biçim alınmıştır.
// Cevaplar kodla hesaplanır; tools/dogruluk.js bağımsız çözümle (tools/solvers-matematik-yazili11.js) yeniden hesaplar.
(function () {
  "use strict";
  const { X, L3, FC } = QB.ORTAK;
  const T = (tr, en, de) => X((w) => w(tr, en, de));
  const add = (t) => QB.add({ subject: "matematik", type: "yazili", grade: 11, ...t });
  const SON = ["Aşağıdaki soruları cevaplayınız.", "Answer the questions below.", "Beantworte die folgenden Fragen."];
  const birimli = (tr, en, de) => [{}, {}, { unit: L3(tr, en, de) }, {}, {}];

  // =====================================================================================
  // 1) Üstel model: her periyotta r katına çıkan (ya da yarıya inen) miktar
  //    r = 2, 3 (büyüme) ya da 1/2 (azalma); eşik ilk kez geçildiğinde periyot sayısı = log ile bulunur
  // =====================================================================================
  add({
    id: "yazili-mat-ustel-model", topic: "mat-logaritma", level: 3,
    skills: ["model", "hesap", "gerekce"],
    where: ["m > n", "ceil(log(q) / log(if(r < 1, 1 / r, r)) - 0.000001) != m"],
    parts: [
      { kind: "number", points: 2, answer: "N0 * pow(r, n)",
        text: L3("Başlangıçtan {n} periyot sonra miktar kaç olur?", "What is the amount {n} periods after the start?", "Wie groß ist die Menge {n} Perioden nach dem Start?"),
        partial: [{ points: 1, text: L3("Miktarı N = {N0} · ({if:r == 0.5|1/2|{r}})ⁿ biçiminde modeller.", "Models the amount as N = {N0} · ({if:r == 0.5|1/2|{r}})ⁿ.", "Modelliert die Menge als N = {N0} · ({if:r == 0.5|1/2|{r}})ⁿ.") }],
        solution: L3("N = {N0} · ({if:r == 0.5|1/2|{r}})<sup>{n}</sup> = {=N0*pow(r,n)}.", "N = {N0} · ({if:r == 0.5|1/2|{r}})<sup>{n}</sup> = {=N0*pow(r,n)}.", "N = {N0} · ({if:r == 0.5|1/2|{r}})<sup>{n}</sup> = {=N0*pow(r,n)}.") },
      { kind: "number", points: 2, answer: "m",
        text: L3("Miktar kaç periyot sonra {=N0*pow(r,m)} olur?", "After how many periods is the amount {=N0*pow(r,m)}?", "Nach wie vielen Perioden beträgt die Menge {=N0*pow(r,m)}?"),
        solution: L3("{N0} · ({if:r == 0.5|1/2|{r}})ⁿ = {=N0*pow(r,m)} ⇒ ({if:r == 0.5|1/2|{r}})ⁿ = {if:r == 0.5|1/{=pow(2,m)}|{=pow(r,m)}} ⇒ n = {m}.", "{N0} · ({if:r == 0.5|1/2|{r}})ⁿ = {=N0*pow(r,m)} ⇒ ({if:r == 0.5|1/2|{r}})ⁿ = {if:r == 0.5|1/{=pow(2,m)}|{=pow(r,m)}} ⇒ n = {m}.", "{N0} · ({if:r == 0.5|1/2|{r}})ⁿ = {=N0*pow(r,m)} ⇒ ({if:r == 0.5|1/2|{r}})ⁿ = {if:r == 0.5|1/{=pow(2,m)}|{=pow(r,m)}} ⇒ n = {m}.") },
      { kind: "number", points: 1, answer: "m * P",
        text: L3("Bu durum başlangıçtan ne kadar süre sonra gerçekleşir?", "How long after the start does this happen?", "Wie lange nach dem Start ist das der Fall?"),
        solution: L3("{m} periyot · {P} = {=m*P}.", "{m} periods · {P} = {=m*P}.", "{m} Perioden · {P} = {=m*P}.") },
      { kind: "number", points: 3, answer: "ceil(log(q) / log(if(r < 1, 1 / r, r)) - 0.000001)",
        text: L3("Miktar kaçıncı periyodun sonunda ilk kez {if:r == 0.5|başlangıçtakinin 1/{q} katının altına iner|başlangıçtakinin {q} katını geçer}?", "At the end of which period does the amount first {if:r == 0.5|drop below 1/{q} of the starting amount|exceed {q} times the starting amount}?", "Am Ende welcher Periode {if:r == 0.5|fällt die Menge erstmals unter 1/{q} der Anfangsmenge|übersteigt die Menge erstmals das {q}-Fache der Anfangsmenge}?"),
        partial: [{ points: 1, text: L3("{if:r == 0.5|2ⁿ &gt; {q}|{r}ⁿ &gt; {q}} eşitsizliğini kurar.", "Sets up the inequality {if:r == 0.5|2ⁿ &gt; {q}|{r}ⁿ &gt; {q}}.", "Stellt die Ungleichung {if:r == 0.5|2ⁿ &gt; {q}|{r}ⁿ &gt; {q}} auf.") }, { points: 1, text: L3("Logaritma alarak n &gt; log {q} / log {if:r == 0.5|2|{r}} bulur.", "Takes logarithms to get n &gt; log {q} / log {if:r == 0.5|2|{r}}.", "Logarithmiert zu n &gt; log {q} / log {if:r == 0.5|2|{r}}.") }],
        solution: L3("n &gt; log {q} / log {if:r == 0.5|2|{r}} ≈ {=log(q)/log(if(r < 1, 2, r)):2}; en küçük tam sayı {=ceil(log(q)/log(if(r < 1, 2, r))-0.000001)}.", "n &gt; log {q} / log {if:r == 0.5|2|{r}} ≈ {=log(q)/log(if(r < 1, 2, r)):2}; the smallest whole number is {=ceil(log(q)/log(if(r < 1, 2, r))-0.000001)}.", "n &gt; log {q} / log {if:r == 0.5|2|{r}} ≈ {=log(q)/log(if(r < 1, 2, r)):2}; die kleinste ganze Zahl ist {=ceil(log(q)/log(if(r < 1, 2, r))-0.000001)}.") },
      { kind: "text",
        text: L3("Bu durumun neden doğrusal değil üstel bir fonksiyonla modellendiğini açıklayınız. Her periyotta aynı miktar {if:r == 0.5|azalsaydı|artsaydı} sonuç nasıl farklı olurdu?", "Explain why this situation is modelled by an exponential rather than a linear function. How would the result differ if the amount {if:r == 0.5|decreased|increased} by the same quantity each period?", "Erkläre, warum diese Situation mit einer Exponential- und nicht mit einer linearen Funktion modelliert wird. Wie wäre es, wenn die Menge in jeder Periode um denselben Betrag {if:r == 0.5|abnähme|zunähme}?"),
        model: L3("Her periyotta miktar bir önceki miktarın {if:r == 0.5|yarısı|{r} katı} olur; yani değişim sabit bir miktar değil, mevcut miktarla orantılıdır. Ardışık değerlerin oranı sabit ({if:r == 0.5|1/2|{r}}) olduğu için model N = {N0} · ({if:r == 0.5|1/2|{r}})ⁿ üstel fonksiyonudur. Doğrusal modelde ardışık değerlerin farkı sabit olurdu ve miktar her periyotta aynı sayıda {if:r == 0.5|azalırdı; üstel azalmada ise azalma miktarı giderek küçülür ve miktar sıfıra hiç ulaşmaz.|artardı; üstel büyümede ise artış miktarı her periyotta büyür ve miktar çok daha hızlı artar.}", "Each period the amount becomes {if:r == 0.5|half|{r} times} the previous amount, so the change is not a fixed quantity but proportional to the current amount. Since the ratio of consecutive values is constant ({if:r == 0.5|1/2|{r}}), the model is the exponential function N = {N0} · ({if:r == 0.5|1/2|{r}})ⁿ. In a linear model the difference of consecutive values would be constant, and the amount would {if:r == 0.5|fall by the same number each period; in exponential decay the decrease keeps getting smaller and the amount never reaches zero.|rise by the same number each period; in exponential growth the increase gets bigger every period and the amount grows much faster.}", "In jeder Periode wird die Menge {if:r == 0.5|halb so groß|{r}-mal so groß} wie zuvor; die Änderung ist also kein fester Betrag, sondern proportional zur vorhandenen Menge. Da der Quotient aufeinanderfolgender Werte konstant ist ({if:r == 0.5|1/2|{r}}), ist das Modell die Exponentialfunktion N = {N0} · ({if:r == 0.5|1/2|{r}})ⁿ. In einem linearen Modell wäre die Differenz aufeinanderfolgender Werte konstant, und die Menge {if:r == 0.5|nähme in jeder Periode um gleich viel ab; beim exponentiellen Zerfall wird die Abnahme immer kleiner und die Menge erreicht nie null.|nähme in jeder Periode um gleich viel zu; beim exponentiellen Wachstum wird die Zunahme jede Periode größer und die Menge wächst viel schneller.}"),
        rubric: [
          { points: 1, text: L3("Değişimin mevcut miktarla orantılı olduğunu (oranın sabit olduğunu) belirtir.", "States that the change is proportional to the current amount (constant ratio).", "Gibt an, dass die Änderung proportional zur vorhandenen Menge ist (konstanter Quotient).") },
          { points: 1, text: L3("Üstel modeli doğru yazar.", "Writes the exponential model correctly.", "Schreibt das Exponentialmodell richtig auf.") },
          { points: 1, text: L3("Doğrusal modelle farkı (sabit fark ve sabit oran) açıklar.", "Explains the difference from a linear model (constant difference versus constant ratio).", "Erklärt den Unterschied zum linearen Modell (konstante Differenz gegenüber konstantem Quotienten).") },
        ] },
    ],
    scenarios: [
      { vars: { r: "2", P: { values: [20, 30] }, N0: { values: [100, 200, 500] }, n: { min: 3, max: 6 }, m: { min: 7, max: 10 }, q: { values: [50, 100, 300, 1000] } },
        parts: birimli("dakika", "minutes", "Minuten"),
        text: T("Bir laboratuvarda besi ortamındaki bakteri sayısı her {P} dakikada iki katına çıkıyor. Başlangıçta ortamda {N0} bakteri vardır. Bir periyot {P} dakikadır. " + SON[0],
          "In a lab, the number of bacteria in a culture doubles every {P} minutes. At the start there are {N0} bacteria. One period is {P} minutes. " + SON[1],
          "In einem Labor verdoppelt sich die Zahl der Bakterien in einer Kultur alle {P} Minuten. Zu Beginn sind es {N0} Bakterien. Eine Periode dauert {P} Minuten. " + SON[2]) },
      { vars: { r: "0.5", P: { values: [6, 8] }, N0: { values: [640, 1280, 2560] }, n: { min: 2, max: 5 }, m: { min: 6, max: 7 }, q: { values: [10, 50, 100, 300] } },
        parts: birimli("gün", "days", "Tage"),
        text: T("Bir hastanede tedavide kullanılan radyoaktif bir maddenin miktarı her {P} günde yarıya iniyor (yarılanma süresi {P} gün). Başlangıçta {N0} mg madde vardır. Bir periyot {P} gündür. " + SON[0],
          "The amount of a radioactive substance used for treatment in a hospital halves every {P} days (half-life {P} days). At the start there are {N0} mg. One period is {P} days. " + SON[1],
          "Die Menge eines in einem Krankenhaus zur Behandlung genutzten radioaktiven Stoffes halbiert sich alle {P} Tage (Halbwertszeit {P} Tage). Zu Beginn sind es {N0} mg. Eine Periode dauert {P} Tage. " + SON[2]) },
      { vars: { r: "3", P: { values: [1, 2] }, N0: { values: [200, 500, 1000] }, n: { min: 2, max: 4 }, m: { min: 5, max: 7 }, q: { values: [100, 1000, 5000] } },
        parts: birimli("gün", "days", "Tage"),
        text: T("Bir okul projesi videosunun izlenme sayısı her {P} günde üç katına çıkıyor. Video yayımlandığında {N0} kez izlenmişti. Bir periyot {P} gündür. " + SON[0],
          "The view count of a school project video triples every {P} days. When it was published it had {N0} views. One period is {P} days. " + SON[1],
          "Die Aufrufzahl eines Schulprojekt-Videos verdreifacht sich alle {P} Tage. Bei der Veröffentlichung hatte es {N0} Aufrufe. Eine Periode dauert {P} Tage. " + SON[2]) },
      { vars: { r: "2", P: { values: [1, 2] }, N0: { values: [2, 3, 5] }, n: { min: 2, max: 5 }, m: { min: 6, max: 9 }, q: { values: [40, 150, 600] } },
        parts: birimli("hafta", "weeks", "Wochen"),
        text: T("Bir gölde su bitkilerinin kapladığı alan her {P} haftada iki katına çıkıyor. Gözlem başladığında bitkiler {N0} m² alan kaplıyordu. Bir periyot {P} haftadır. " + SON[0],
          "The area of a lake covered by water plants doubles every {P} weeks. When observation started, the plants covered {N0} m². One period is {P} weeks. " + SON[1],
          "Die von Wasserpflanzen bedeckte Fläche eines Sees verdoppelt sich alle {P} Wochen. Zu Beobachtungsbeginn waren es {N0} m². Eine Periode dauert {P} Wochen. " + SON[2]) },
      { vars: { r: "0.5", P: { values: [4, 6] }, N0: { values: [320, 640] }, n: { min: 2, max: 5 }, m: { min: 6, max: 6 }, q: { values: [20, 60, 200] } },
        parts: birimli("saat", "hours", "Stunden"),
        text: T("Bir ilacın kandaki miktarı her {P} saatte yarıya iniyor. Hasta ilacı aldıktan hemen sonra kanda {N0} mg ilaç vardır ve yeni doz alınmıyor. Bir periyot {P} saattir. " + SON[0],
          "The amount of a medicine in the blood halves every {P} hours. Right after the patient takes it there are {N0} mg in the blood, and no new dose is taken. One period is {P} hours. " + SON[1],
          "Die Menge eines Medikaments im Blut halbiert sich alle {P} Stunden. Direkt nach der Einnahme sind {N0} mg im Blut, und es wird keine neue Dosis genommen. Eine Periode dauert {P} Stunden. " + SON[2]) },
    ],
  });

  // =====================================================================================
  // 2) Dik yamuk (şekilli): A ve D köşeleri dik; |AB| = b (alt taban), |DC| = a (üst taban), |AD| = h
  // =====================================================================================
  const yamukVars = (o) => ({ ...o, t: { min: 1, max: 6 }, d: "k * pick(t, 3, 4, 5, 12, 6, 8)", h: "k * pick(t, 4, 3, 12, 5, 8, 6)", s: "k * pick(t, 5, 5, 13, 13, 10, 10)", b: "a + d" });
  const ROT3 = (x) => [0, 1, 2].map((j) => { const o = {}; for (const l of ["tr", "en", "de"]) o[l] = `{if:rot == 0|${x[j][l]}|{if:rot == 1|${x[(j + 1) % 3][l]}|${x[(j + 2) % 3][l]}}}`; return o; });
  const yamukFig = (f, v, o) => f.geoSahne({
    noktalar: { A: [0, 0], B: [v.b, 0], C: [v.a, v.h], D: [0, v.h], ...(o.orta ? { _K: [v.b / 2, 0], _L: [(v.a + v.b) / 2, v.h / 2], _M: [v.a / 2, v.h], _N: [0, v.h / 2] } : {}) },
    kenarlar: [["A", "B"], ["B", "C"], ["C", "D"], ["D", "A"], ...(o.orta ? [{ s: ["_K", "_L"], kesik: true }, { s: ["_L", "_M"], kesik: true }, { s: ["_M", "_N"], kesik: true }, { s: ["_N", "_K"], kesik: true }] : []), ...(o.kosegen ? [{ s: ["A", "C"], kesik: true }] : [])],
    dolgu: o.dolgu ? [{ p: ["A", "B", "C", "D"], cls: "liq" }] : [],
    acilar: [{ k: ["B", "A", "D"], dik: true }, { k: ["A", "D", "C"], dik: true }],
    etiket: [{ s: ["A", "B"], et: f.n(v.b) + " " + o.birim, taraf: 1 }, { s: ["D", "C"], et: f.n(v.a) + " " + o.birim, taraf: -1 }, { s: ["A", "D"], et: f.n(v.h) + " " + o.birim, taraf: -1 }, { s: ["B", "C"], et: "?", taraf: 1 }],
    konum: { C: [6, -6] },
    pad: 40,
  });
  add({
    id: "yazili-mat-dik-yamuk", topic: "mat-geometri", level: 2,
    skills: ["hesap", "gerekce"],
    parts: [
      { kind: "number", points: 2, answer: "(a + b) * h / 2",
        text: L3("ABCD yamuğunun alanı kaç birimkaredir?", "What is the area of trapezoid ABCD in square units?", "Wie groß ist der Flächeninhalt des Trapezes ABCD in Quadrateinheiten?"),
        solution: L3("Alan = ({a} + {b}) · {h} / 2 = {=(a+b)*h/2}.", "Area = ({a} + {b}) · {h} / 2 = {=(a+b)*h/2}.", "Fläche = ({a} + {b}) · {h} / 2 = {=(a+b)*h/2}.") },
      { kind: "number", points: 2, answer: "s",
        text: L3("Şekilde soru işaretiyle gösterilen |BC| uzunluğu kaçtır?", "What is the length |BC| marked with a question mark?", "Wie lang ist die mit einem Fragezeichen markierte Strecke |BC|?"),
        partial: [{ points: 1, text: L3("C'den [AB]'ye dikme indirip {d} ve {h} dik kenarlı dik üçgeni oluşturur.", "Drops a perpendicular from C to [AB] to form a right triangle with legs {d} and {h}.", "Fällt das Lot von C auf [AB] und erhält ein rechtwinkliges Dreieck mit den Katheten {d} und {h}.") }],
        solution: L3("Dikmenin ayağı ile B arası {b} − {a} = {d}; |BC|² = {d}² + {h}² = {=s*s} ⇒ |BC| = {s}.", "From the foot of the perpendicular to B is {b} − {a} = {d}; |BC|² = {d}² + {h}² = {=s*s} ⇒ |BC| = {s}.", "Vom Lotfußpunkt bis B sind es {b} − {a} = {d}; |BC|² = {d}² + {h}² = {=s*s} ⇒ |BC| = {s}.") },
      { kind: "number", points: 1, answer: "a + b + h + s",
        text: L3("Yamuğun çevresi kaçtır?", "What is the perimeter of the trapezoid?", "Wie groß ist der Umfang des Trapezes?"),
        solution: L3("{a} + {b} + {h} + {s} = {=a+b+h+s}.", "{a} + {b} + {h} + {s} = {=a+b+h+s}.", "{a} + {b} + {h} + {s} = {=a+b+h+s}.") },
      { kind: "select", points: 1, answer: "if(rot == 0, 1, if(rot == 1, 3, 2))",
        options: ROT3([L3("Paralelkenar", "Parallelogram", "Parallelogramm"), L3("Kare", "Square", "Quadrat"), L3("Yalnız iki kenarı paralel olan yamuk", "A trapezoid with only two parallel sides", "Ein Trapez mit nur zwei parallelen Seiten")]),
        text: L3("Yamuğun kenarlarının orta noktaları sırayla birleştirilirse oluşan dörtgen aşağıdakilerden hangisidir?", "If the midpoints of the sides of the trapezoid are joined in order, which of these is the resulting quadrilateral?", "Verbindet man die Seitenmitten des Trapezes der Reihe nach, welches Viereck entsteht?"),
        solution: L3("Her dörtgende kenar orta noktalarını birleştiren dörtgenin karşılıklı kenarları köşegenlere paraleldir ve onların yarısı kadardır; bu yüzden oluşan dörtgen paralelkenardır.", "In any quadrilateral, the opposite sides of the midpoint quadrilateral are parallel to a diagonal and half as long, so it is a parallelogram.", "In jedem Viereck sind gegenüberliegende Seiten des Seitenmittenvierecks parallel zu einer Diagonale und halb so lang; es ist also ein Parallelogramm.") },
      { kind: "text",
        text: L3("Yamuğu bir dikdörtgen ve bir dik üçgene ayırarak alanını bulunuz ve bulduğunuz sonucun yamuğun alan formülüyle aynı olduğunu gösteriniz.", "Find the area by splitting the trapezoid into a rectangle and a right triangle, and show that the result agrees with the trapezoid area formula.", "Bestimme den Flächeninhalt, indem du das Trapez in ein Rechteck und ein rechtwinkliges Dreieck zerlegst, und zeige, dass das Ergebnis mit der Trapezformel übereinstimmt."),
        model: L3("C'den [AB]'ye inilen dikme yamuğu {a} × {h} boyutlarında bir dikdörtgen ile dik kenarları {d} ve {h} olan bir dik üçgene ayırır. Dikdörtgenin alanı {a} · {h} = {=a*h}, üçgenin alanı {d} · {h} / 2 = {=d*h/2}; toplam {=(a+b)*h/2}. Genel olarak a · h + (b − a) · h / 2 = (2a + b − a) · h / 2 = (a + b) · h / 2 olur; bu da yamuğun alan formülüdür.", "The perpendicular from C to [AB] splits the trapezoid into an {a} × {h} rectangle and a right triangle with legs {d} and {h}. The rectangle's area is {a} · {h} = {=a*h} and the triangle's is {d} · {h} / 2 = {=d*h/2}; the total is {=(a+b)*h/2}. In general a · h + (b − a) · h / 2 = (2a + b − a) · h / 2 = (a + b) · h / 2, which is the trapezoid formula.", "Das Lot von C auf [AB] zerlegt das Trapez in ein Rechteck {a} × {h} und ein rechtwinkliges Dreieck mit den Katheten {d} und {h}. Rechteck: {a} · {h} = {=a*h}, Dreieck: {d} · {h} / 2 = {=d*h/2}; zusammen {=(a+b)*h/2}. Allgemein gilt a · h + (b − a) · h / 2 = (2a + b − a) · h / 2 = (a + b) · h / 2, also die Trapezformel."),
        rubric: [
          { points: 1, text: L3("Yamuğu dikdörtgen ve dik üçgene doğru ayırır.", "Splits the trapezoid correctly into a rectangle and a right triangle.", "Zerlegt das Trapez richtig in Rechteck und rechtwinkliges Dreieck.") },
          { points: 1, text: L3("Parçaların alanlarını doğru hesaplayıp toplar.", "Computes and adds the areas of the parts correctly.", "Berechnet und addiert die Teilflächen richtig.") },
          { points: 1, text: L3("Toplamın (a + b) · h / 2 formülüne eşit olduğunu gösterir.", "Shows that the sum equals the formula (a + b) · h / 2.", "Zeigt, dass die Summe gleich (a + b) · h / 2 ist.") },
        ] },
    ],
    scenarios: [
      { vars: yamukVars({ rot: "0", k: { values: [2, 3, 4] }, a: { min: 8, max: 20 } }),
        figure: (v, f) => yamukFig(f, v, { birim: "m" }),
        text: T("Bir arsanın planı, A ve D köşelerindeki açıları dik olan ABCD dik yamuğu biçimindedir. Arsanın ölçüleri şekilde metre cinsinden verilmiştir. " + SON[0],
          "The plan of a plot of land is the right trapezoid ABCD with right angles at A and D. Its measurements are given in metres in the figure. " + SON[1],
          "Der Plan eines Grundstücks ist das rechtwinklige Trapez ABCD mit rechten Winkeln bei A und D. Die Maße stehen in Metern in der Abbildung. " + SON[2]) },
      { vars: yamukVars({ rot: "1", k: { values: [1, 2] }, a: { min: 6, max: 14 } }),
        figure: (v, f) => yamukFig(f, v, { birim: "dm", dolgu: true }),
        text: T("Bir çatı katı odasının yan duvarı, A ve D köşelerindeki açıları dik olan ABCD dik yamuğu biçimindedir; BC kenarı eğik çatı tarafıdır. Duvar boyanacaktır ve ölçüleri şekilde desimetre cinsinden verilmiştir. " + SON[0],
          "The side wall of an attic room is the right trapezoid ABCD with right angles at A and D; side BC runs along the sloping roof. The wall will be painted; its measurements are given in decimetres in the figure. " + SON[1],
          "Die Seitenwand eines Dachzimmers ist das rechtwinklige Trapez ABCD mit rechten Winkeln bei A und D; die Seite BC liegt an der Dachschräge. Die Wand wird gestrichen; die Maße stehen in Dezimetern in der Abbildung. " + SON[2]) },
      { vars: yamukVars({ rot: "2", k: { values: [5, 10] }, a: { min: 20, max: 60 } }),
        figure: (v, f) => yamukFig(f, v, { birim: "m", orta: true }),
        text: T("Bir tarla, A ve D köşelerindeki açıları dik olan ABCD dik yamuğu biçimindedir. Çiftçi, kenarların orta noktalarını birleştiren bir sulama kanalı yapmayı düşünüyor (şekilde kesikli çizgiler). Ölçüler metre cinsindendir. " + SON[0],
          "A field is the right trapezoid ABCD with right angles at A and D. The farmer plans an irrigation channel joining the midpoints of the sides (dashed in the figure). Measurements are in metres. " + SON[1],
          "Ein Feld ist das rechtwinklige Trapez ABCD mit rechten Winkeln bei A und D. Der Landwirt plant einen Bewässerungsgraben, der die Seitenmitten verbindet (gestrichelt). Maße in Metern. " + SON[2]) },
      { vars: yamukVars({ rot: "0", k: { values: [1, 2, 3] }, a: { min: 4, max: 12 } }),
        figure: (v, f) => yamukFig(f, v, { birim: "dm", kosegen: true }),
        text: T("Bir marangoz, A ve D köşelerindeki açıları dik olan ABCD dik yamuğu biçiminde bir raf yan panosu kesecektir; AC boyunca bir destek çıtası konacaktır (kesikli çizgi). Ölçüler şekilde desimetre cinsinden verilmiştir. " + SON[0],
          "A carpenter will cut a shelf side panel in the shape of the right trapezoid ABCD with right angles at A and D; a support strip goes along AC (dashed). The measurements are given in decimetres in the figure. " + SON[1],
          "Ein Tischler sägt eine Regalseitenwand in Form des rechtwinkligen Trapezes ABCD mit rechten Winkeln bei A und D; entlang AC kommt eine Stützleiste (gestrichelt). Maße in Dezimetern. " + SON[2]) },
      { vars: yamukVars({ rot: "1", k: { values: [2, 4] }, a: { min: 10, max: 30 } }),
        figure: (v, f) => yamukFig(f, v, { birim: "m", dolgu: true, kosegen: true }),
        text: T("Bir otoparkın rampalı giriş bölümü, yandan bakıldığında A ve D köşelerindeki açıları dik olan ABCD dik yamuğu biçimindedir. Bölümün yan yüzü kaplanacaktır; ölçüler şekilde metre cinsinden verilmiştir. " + SON[0],
          "Seen from the side, the ramped entrance section of a car park is the right trapezoid ABCD with right angles at A and D. Its side face will be clad; the measurements are given in metres in the figure. " + SON[1],
          "Von der Seite gesehen ist die Rampeneinfahrt eines Parkhauses das rechtwinklige Trapez ABCD mit rechten Winkeln bei A und D. Die Seitenfläche wird verkleidet; Maße in Metern. " + SON[2]) },
    ],
  });
})();
