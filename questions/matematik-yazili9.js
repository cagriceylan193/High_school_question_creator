// MATEMATİK · Açık uçlu yazılı soruları (9. sınıf, Maarif): doğrusal fonksiyon modeli (tablo),
// iki tarifenin karşılaştırılması (doğrusal denklem ve eşitsizlik), Pisagor ve açı-kenar ilişkisi (şekilli),
// merkezi eğilim ve yayılım ölçüleri (uç değer), teorik ve deneysel olasılık. (#242)
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır; MEB yazılı kitapçıklarından yalnız biçim alınmıştır.
// Cevaplar kodla hesaplanır; tools/dogruluk.js bağımsız çözümle (tools/solvers-matematik-yazili9.js) yeniden hesaplar.
(function () {
  "use strict";
  const { X, L3, FC } = QB.ORTAK;
  const T = (tr, en, de) => X((w) => w(tr, en, de));
  const add = (t) => QB.add({ subject: "matematik", type: "yazili", ...t });
  // iki seçenekli şık sırası: rot = 0 → [a, b], rot = 1 → [b, a]
  const ROT2 = (a, b) => [0, 1].map((j) => { const o = {}; for (const l of ["tr", "en", "de"]) { const x = [a[l], b[l]]; o[l] = `{if:rot == 0|${x[j]}|${x[1 - j]}}`; } return o; });

  // =====================================================================================
  // 1) Doğrusal fonksiyon modeli: tablodan değişim oranı ve başlangıç değeri
  // =====================================================================================
  const tabloFig = (f, v, xEt, yEt) => {
    const s = f.svg(340, 96);
    const xs = [v.p, v.q, v.r];
    s.add(f.table(27, 18, [91, 64, 64, 64], 28, [[xEt, ...xs.map(f.n)], [yEt, ...xs.map((x) => f.n(v.a + v.b * x))]]));
    return s;
  };
  const dogrusalVars = (o) => ({ ...o, Y: "a + b * n" });
  add({
    id: "yazili-mat-dogrusal-model", topic: "mat-fonksiyon", grade: 9, level: 2,
    skills: ["veri", "hesap", "model"],
    where: ["x0 != p", "x0 != q", "x0 != r", "n > r", "n != x0"],
    parts: [
      { kind: "number", points: 2, answer: "b",
        text: L3("x bir birim arttığında y kaç artar?", "By how much does y increase when x increases by one?", "Um wie viel nimmt y zu, wenn x um eins zunimmt?"),
        partial: [{ points: 1, text: L3("Tablodaki iki sütun arasındaki y farkını ve x farkını doğru bulur.", "Finds the difference in y and the difference in x between two columns of the table correctly.", "Bestimmt die Differenz von y und die Differenz von x zwischen zwei Tabellenspalten richtig.") }],
        solution: L3("({=a+b*q} − {=a+b*p}) / ({q} − {p}) = {=b*(q-p)} / {=q-p} = {b}.", "({=a+b*q} − {=a+b*p}) / ({q} − {p}) = {=b*(q-p)} / {=q-p} = {b}.", "({=a+b*q} − {=a+b*p}) / ({q} − {p}) = {=b*(q-p)} / {=q-p} = {b}.") },
      { kind: "number", points: 2, answer: "a",
        text: L3("x = 0 iken y kaçtır?", "What is y when x = 0?", "Wie groß ist y für x = 0?"),
        solution: L3("x = {p} iken y = {=a+b*p}; geriye doğru {p} birim gidilirse y = {=a+b*p} − {p} · {b} = {a}.", "For x = {p}, y = {=a+b*p}; going back {p} units gives y = {=a+b*p} − {p} · {b} = {a}.", "Für x = {p} ist y = {=a+b*p}; {p} Einheiten zurück ergibt y = {=a+b*p} − {p} · {b} = {a}.") },
      { kind: "number", points: 2, answer: "a + b * x0",
        text: L3("x = {x0} iken y kaçtır?", "What is y when x = {x0}?", "Wie groß ist y für x = {x0}?"),
        solution: L3("y = {a} + {b} · {x0} = {=a+b*x0}.", "y = {a} + {b} · {x0} = {=a+b*x0}.", "y = {a} + {b} · {x0} = {=a+b*x0}.") },
      { kind: "number", points: 2, answer: "n",
        text: L3("y = {Y} olduğunda x kaçtır?", "What is x when y = {Y}?", "Wie groß ist x für y = {Y}?"),
        partial: [{ points: 1, text: L3("{a} + {b}x = {Y} denklemini doğru kurar.", "Sets up the equation {a} + {b}x = {Y} correctly.", "Stellt die Gleichung {a} + {b}x = {Y} richtig auf.") }],
        solution: L3("{a} + {b}x = {Y} ⇒ {b}x = {=Y-a} ⇒ x = {n}.", "{a} + {b}x = {Y} ⇒ {b}x = {=Y-a} ⇒ x = {n}.", "{a} + {b}x = {Y} ⇒ {b}x = {=Y-a} ⇒ x = {n}.") },
      { kind: "text",
        text: L3("y'yi x'e bağlı veren fonksiyonun kuralını yazınız. Kuraldaki sabit terimin ve x'in katsayısının bu durumda neyi gösterdiğini açıklayınız.", "Write the rule of the function that gives y in terms of x. Explain what the constant term and the coefficient of x mean in this situation.", "Schreibe die Funktionsvorschrift, die y in Abhängigkeit von x angibt. Erkläre, was das konstante Glied und der Koeffizient von x in dieser Situation bedeuten."),
        model: L3("y = {b}x + {a}. Sabit terim {a}, x = 0 iken yani hiç değişim olmadan önceki başlangıç değeridir. x'in katsayısı {b} ise x'teki her bir birimlik artışta y'nin ne kadar arttığını, yani değişim oranını gösterir. Oran sabit olduğu için fonksiyon doğrusaldır ve grafiği bir doğrudur.", "y = {b}x + {a}. The constant {a} is the starting value, the value of y when x = 0, before any change. The coefficient {b} tells how much y increases for each one-unit increase in x, that is, the rate of change. Because this rate is constant, the function is linear and its graph is a straight line.", "y = {b}x + {a}. Das konstante Glied {a} ist der Anfangswert, also y für x = 0, bevor sich etwas ändert. Der Koeffizient {b} gibt an, um wie viel y bei jeder Zunahme von x um eins wächst, also die Änderungsrate. Da diese Rate konstant ist, ist die Funktion linear und ihr Graph eine Gerade."),
        rubric: [
          { points: 1, text: L3("Kuralı y = {b}x + {a} olarak doğru yazar.", "Writes the rule correctly as y = {b}x + {a}.", "Schreibt die Vorschrift richtig als y = {b}x + {a}.") },
          { points: 1, text: L3("Sabit terimi başlangıç değeri olarak duruma uygun yorumlar.", "Interprets the constant term as the starting value in context.", "Deutet das konstante Glied im Zusammenhang als Anfangswert.") },
          { points: 1, text: L3("x'in katsayısını birim başına sabit değişim olarak yorumlar.", "Interprets the coefficient of x as the constant change per unit.", "Deutet den Koeffizienten von x als konstante Änderung pro Einheit.") },
        ] },
    ],
    scenarios: [
      { // k1 taksi
        vars: dogrusalVars({ a: { values: [40, 45, 50, 55, 60, 70] }, b: { min: 15, max: 30 }, p: "2", q: "5", r: "8", x0: { min: 10, max: 18 }, n: { min: 20, max: 35 } }),
        figure: (v, f) => tabloFig(f, v, FC(f, "x (km)", "x (km)", "x (km)"), FC(f, "y (TL)", "y (TL)", "y (TL)")),
        text: T("Bir şehirde taksi ücreti, sabit bir açılış ücreti ile gidilen her kilometre için aynı tutarın toplamıdır. Gidilen yol x km, ödenen ücret y TL olmak üzere bazı yolculuklar tabloda verilmiştir. Aşağıdaki soruları cevaplayınız.",
          "In a city the taxi fare is a fixed starting fee plus the same amount for every kilometre travelled. With x km travelled and a fare of y TL, some trips are given in the table. Answer the questions below.",
          "In einer Stadt setzt sich der Taxipreis aus einer festen Grundgebühr und demselben Betrag pro gefahrenem Kilometer zusammen. Mit x km Fahrstrecke und y TL Fahrpreis sind einige Fahrten in der Tabelle angegeben. Beantworte die folgenden Fragen."),
      },
      { // k2 su deposu
        vars: dogrusalVars({ a: { values: [120, 150, 180, 200, 240] }, b: { min: 12, max: 30 }, p: "3", q: "6", r: "10", x0: { min: 12, max: 20 }, n: { min: 22, max: 40 } }),
        figure: (v, f) => tabloFig(f, v, FC(f, "x (dk)", "x (min)", "x (min)"), FC(f, "y (L)", "y (L)", "y (L)")),
        text: T("İçinde bir miktar su bulunan bir depoya bir musluktan sabit hızla su akıyor. Musluk açıldıktan x dakika sonra depodaki su y litredir. Bazı ölçümler tabloda verilmiştir. Aşağıdaki soruları cevaplayınız.",
          "Water flows at a constant rate from a tap into a tank that already holds some water. x minutes after the tap is opened, the tank holds y litres. Some measurements are given in the table. Answer the questions below.",
          "In einen Tank, der schon etwas Wasser enthält, fließt aus einem Hahn Wasser mit konstanter Rate. x Minuten nach dem Öffnen enthält der Tank y Liter. Einige Messungen stehen in der Tabelle. Beantworte die folgenden Fragen."),
      },
      { // k3 fidan boyu
        vars: dogrusalVars({ a: { min: 8, max: 20 }, b: { min: 2, max: 5 }, p: "1", q: "3", r: "4", x0: { min: 6, max: 10 }, n: { min: 11, max: 20 } }),
        figure: (v, f) => tabloFig(f, v, FC(f, "x (hafta)", "x (weeks)", "x (Wochen)"), FC(f, "y (cm)", "y (cm)", "y (cm)")),
        text: T("Bir öğrenci, fidanlığa diktiği bir fidanın boyunu her hafta ölçüyor ve fidanın her hafta aynı miktarda uzadığını görüyor. Dikimden x hafta sonra fidanın boyu y cm'dir. Bazı ölçümler tabloda verilmiştir. Aşağıdaki soruları cevaplayınız.",
          "A student measures the height of a sapling every week and sees that it grows by the same amount each week. x weeks after planting, the sapling is y cm tall. Some measurements are given in the table. Answer the questions below.",
          "Eine Schülerin misst jede Woche die Höhe eines Setzlings und stellt fest, dass er jede Woche gleich viel wächst. x Wochen nach dem Pflanzen ist er y cm hoch. Einige Messungen stehen in der Tabelle. Beantworte die folgenden Fragen."),
      },
      { // k4 kumbara
        vars: dogrusalVars({ a: { values: [50, 80, 100, 120, 150] }, b: { values: [20, 25, 30, 35, 40, 50] }, p: "2", q: "4", r: "7", x0: { min: 9, max: 15 }, n: { min: 16, max: 30 } }),
        figure: (v, f) => tabloFig(f, v, FC(f, "x (hafta)", "x (weeks)", "x (Wochen)"), FC(f, "y (TL)", "y (TL)", "y (TL)")),
        text: T("Elif'in kumbarasında bir miktar para var ve her hafta kumbaraya aynı miktarda para atıyor. x hafta sonra kumbaradaki para y TL'dir. Bazı haftalardaki tutarlar tabloda verilmiştir. Aşağıdaki soruları cevaplayınız.",
          "Elif's money box already holds some money, and every week she puts in the same amount. After x weeks the money box holds y TL. The amounts for some weeks are given in the table. Answer the questions below.",
          "Elifs Spardose enthält schon etwas Geld, und jede Woche wirft sie denselben Betrag ein. Nach x Wochen enthält die Spardose y TL. Die Beträge einiger Wochen stehen in der Tabelle. Beantworte die folgenden Fragen."),
      },
      { // k5 teleferik
        vars: dogrusalVars({ a: { values: [300, 350, 400, 450, 500] }, b: { min: 2, max: 6 }, p: "10", q: "20", r: "40", x0: { min: 50, max: 90 }, n: { min: 100, max: 180 } }),
        figure: (v, f) => tabloFig(f, v, FC(f, "x (s)", "x (s)", "x (s)"), FC(f, "y (m)", "y (m)", "y (m)")),
        text: T("Bir teleferik kabini, deniz seviyesinden belli bir yükseklikteki alt istasyondan hareket edip sabit hızla yükseliyor. Hareketten x saniye sonra kabinin deniz seviyesinden yüksekliği y metredir. Bazı anlardaki yükseklikler tabloda verilmiştir. Aşağıdaki soruları cevaplayınız.",
          "A cable-car cabin leaves the lower station, which is at some height above sea level, and rises at a constant rate. x seconds after leaving, the cabin is y metres above sea level. The heights at some moments are given in the table. Answer the questions below.",
          "Eine Seilbahnkabine verlässt die Talstation, die in einer gewissen Höhe über dem Meer liegt, und steigt gleichmäßig. x Sekunden nach der Abfahrt ist sie y Meter über dem Meer. Die Höhen zu einigen Zeitpunkten stehen in der Tabelle. Beantworte die folgenden Fragen."),
      },
    ],
  });

  // =====================================================================================
  // 2) İki tarifenin karşılaştırılması: eşitlik noktası ve eşitsizlik
  //    Biri yüksek sabit ücret + düşük birim ücret, öteki düşük sabit + yüksek birim ücret; eşitlik x = e'de.
  // =====================================================================================
  const tarifeVars = (o, ilkPahali) => ({ ...o,
    aA: ilkPahali ? "c + e * d" : "c", bA: ilkPahali ? "u" : "u + d",
    aB: ilkPahali ? "c" : "c + e * d", bB: ilkPahali ? "u + d" : "u",
    ans: ilkPahali ? "1" : "2" });
  add({
    id: "yazili-mat-tarife-esitsizlik", topic: "mat-problemler", grade: 9, level: 2,
    skills: ["model", "hesap", "gerekce"],
    where: ["n != e", "abs(n - e) >= 2"],
    parts: [
      { kind: "number", points: 2, unit: "TL", answer: "aA + bA * n",
        text: L3("x = {n} için A seçeneğinin toplam ücreti kaç TL'dir?", "For x = {n}, what is the total cost of option A, in TL?", "Wie hoch sind für x = {n} die Gesamtkosten von Angebot A in TL?"),
        solution: L3("A: {aA} + {bA} · {n} = {=aA+bA*n} TL.", "A: {aA} + {bA} · {n} = {=aA+bA*n} TL.", "A: {aA} + {bA} · {n} = {=aA+bA*n} TL.") },
      { kind: "number", points: 2, unit: "TL", answer: "aB + bB * n",
        text: L3("x = {n} için B seçeneğinin toplam ücreti kaç TL'dir?", "For x = {n}, what is the total cost of option B, in TL?", "Wie hoch sind für x = {n} die Gesamtkosten von Angebot B in TL?"),
        solution: L3("B: {aB} + {bB} · {n} = {=aB+bB*n} TL.", "B: {aB} + {bB} · {n} = {=aB+bB*n} TL.", "B: {aB} + {bB} · {n} = {=aB+bB*n} TL.") },
      { kind: "number", points: 3, answer: "e",
        text: L3("İki seçeneğin toplam ücretlerinin eşit olduğu x değeri kaçtır?", "For which value of x are the total costs of the two options equal?", "Für welchen Wert von x sind die Gesamtkosten beider Angebote gleich?"),
        partial: [{ points: 1, text: L3("{aA} + {bA}x = {aB} + {bB}x denklemini kurar.", "Sets up the equation {aA} + {bA}x = {aB} + {bB}x.", "Stellt die Gleichung {aA} + {bA}x = {aB} + {bB}x auf.") }],
        solution: L3("{aA} + {bA}x = {aB} + {bB}x ⇒ {=abs(aA-aB)} = {d}x ⇒ x = {e}.", "{aA} + {bA}x = {aB} + {bB}x ⇒ {=abs(aA-aB)} = {d}x ⇒ x = {e}.", "{aA} + {bA}x = {aB} + {bB}x ⇒ {=abs(aA-aB)} = {d}x ⇒ x = {e}.") },
      { kind: "select", points: 1, answer: "ans",
        options: [L3("A", "A", "A"), L3("B", "B", "B")],
        text: L3("x &gt; {e} olduğunda hangi seçenek daha ucuzdur?", "Which option is cheaper when x &gt; {e}?", "Welches Angebot ist günstiger, wenn x &gt; {e} ist?"),
        solution: L3("x büyüdükçe birim ücreti küçük olan seçenek ({if:ans == 1|A|B}) daha ucuz kalır.", "As x grows, the option with the smaller unit price ({if:ans == 1|A|B}) stays cheaper.", "Mit wachsendem x bleibt das Angebot mit dem kleineren Stückpreis ({if:ans == 1|A|B}) günstiger.") },
      { kind: "text",
        text: L3("Bir eşitsizlik kurup çözerek hangi x değerleri için A seçeneğinin daha avantajlı olduğunu gösteriniz ve sonucu bir müşteriye öneri olarak açıklayınız.", "Set up and solve an inequality to show for which values of x option A is the better deal, and explain the result as advice to a customer.", "Stelle eine Ungleichung auf und löse sie, um zu zeigen, für welche Werte von x Angebot A günstiger ist, und erkläre das Ergebnis als Rat für eine Kundin."),
        model: L3("A daha ucuzsa {aA} + {bA}x &lt; {aB} + {bB}x olmalıdır. Bu eşitsizlik çözülünce {if:ans == 1|x &gt; {e}|x &lt; {e}} bulunur. Yani {if:ans == 1|x &gt; {e}|x &lt; {e}} ise A, {if:ans == 1|x &lt; {e}|x &gt; {e}} ise B seçilmelidir; x = {e} iken iki seçenek aynı ücreti tutar.", "Option A is cheaper when {aA} + {bA}x &lt; {aB} + {bB}x. Solving this inequality gives {if:ans == 1|x &gt; {e}|x &lt; {e}}. So for {if:ans == 1|x &gt; {e}|x &lt; {e}} choose A, and for {if:ans == 1|x &lt; {e}|x &gt; {e}} choose B; at x = {e} both cost the same.", "A ist günstiger, wenn {aA} + {bA}x &lt; {aB} + {bB}x gilt. Die Lösung dieser Ungleichung ist {if:ans == 1|x &gt; {e}|x &lt; {e}}. Für {if:ans == 1|x &gt; {e}|x &lt; {e}} wählt man also A, für {if:ans == 1|x &lt; {e}|x &gt; {e}} B; bei x = {e} kosten beide gleich viel."),
        rubric: [
          { points: 1, text: L3("A'nın daha ucuz olduğu durumu doğru eşitsizlikle ifade eder.", "Writes the condition for A being cheaper as a correct inequality.", "Drückt die Bedingung, dass A günstiger ist, als richtige Ungleichung aus.") },
          { points: 1, text: L3("Eşitsizliği doğru çözer (her iki yandan aynı terimleri çıkararak).", "Solves the inequality correctly (subtracting the same terms from both sides).", "Löst die Ungleichung richtig (gleiche Terme auf beiden Seiten abziehen).") },
          { points: 1, text: L3("Sonucu duruma uygun bir öneri olarak açıklar.", "Explains the result as advice that fits the situation.", "Erklärt das Ergebnis als passenden Rat.") },
        ] },
    ],
    scenarios: [
      { // k1 telefon tarifesi (A pahalı sabit)
        vars: tarifeVars({ c: { values: [50, 60, 80, 100] }, u: { values: [2, 3] }, d: { values: [2, 3, 4] }, e: { values: [20, 25, 30, 40] }, n: { values: [10, 15, 35, 45, 50] } }, true),
        text: T("Bir telefon şirketinin iki tarifesi var. A tarifesinde aylık {aA} TL sabit ücrete ek olarak konuşulan her dakika için {bA} TL, B tarifesinde aylık {aB} TL sabit ücrete ek olarak her dakika için {bB} TL ödeniyor. Bir ayda konuşulan süre x dakikadır. Aşağıdaki soruları cevaplayınız.",
          "A phone company has two plans. Plan A costs a fixed {aA} TL per month plus {bA} TL for every minute of calls; plan B costs a fixed {aB} TL per month plus {bB} TL per minute. The call time in a month is x minutes. Answer the questions below.",
          "Ein Telefonanbieter hat zwei Tarife. Tarif A kostet monatlich {aA} TL Grundgebühr plus {bA} TL pro Gesprächsminute, Tarif B monatlich {aB} TL plus {bB} TL pro Minute. Die Gesprächszeit im Monat beträgt x Minuten. Beantworte die folgenden Fragen."),
      },
      { // k2 araç kiralama (A ucuz sabit)
        vars: tarifeVars({ c: { values: [300, 400, 500] }, u: { values: [2, 3, 4] }, d: { values: [3, 4, 5] }, e: { values: [60, 80, 100] }, n: { values: [40, 50, 120, 150] } }, false),
        text: T("Bir günlüğüne araç kiralamak için iki firmanın teklifi var. A firması {aA} TL sabit ücret ve kilometre başına {bA} TL, B firması {aB} TL sabit ücret ve kilometre başına {bB} TL istiyor. Gün içinde gidilecek yol x km'dir. Aşağıdaki soruları cevaplayınız.",
          "Two firms offer a car for one day. Firm A asks for a fixed {aA} TL plus {bA} TL per kilometre, firm B a fixed {aB} TL plus {bB} TL per kilometre. The distance to be driven that day is x km. Answer the questions below.",
          "Zwei Firmen bieten ein Auto für einen Tag an. Firma A verlangt {aA} TL fest plus {bA} TL pro Kilometer, Firma B {aB} TL fest plus {bB} TL pro Kilometer. Die an dem Tag gefahrene Strecke beträgt x km. Beantworte die folgenden Fragen."),
      },
      { // k3 spor salonu (A pahalı sabit)
        vars: tarifeVars({ c: { values: [20, 30, 40] }, u: { values: [10, 15, 20] }, d: { values: [20, 25, 30] }, e: { values: [8, 10, 12] }, n: { values: [4, 5, 6, 15, 16] } }, true),
        text: T("Bir spor salonunda aylık iki ödeme seçeneği var. A seçeneğinde aylık {aA} TL üyelik ücreti ve her giriş için {bA} TL, B seçeneğinde aylık {aB} TL üyelik ücreti ve her giriş için {bB} TL ödeniyor. Bir ayda salona x kez gidiliyor. Aşağıdaki soruları cevaplayınız.",
          "A gym has two monthly payment options. Option A is a monthly fee of {aA} TL plus {bA} TL per visit; option B is a monthly fee of {aB} TL plus {bB} TL per visit. The gym is visited x times in a month. Answer the questions below.",
          "Ein Fitnessstudio hat zwei monatliche Zahlungsarten. Bei A zahlt man {aA} TL Monatsbeitrag plus {bA} TL pro Besuch, bei B {aB} TL Monatsbeitrag plus {bB} TL pro Besuch. Man geht im Monat x-mal hin. Beantworte die folgenden Fragen."),
      },
      { // k4 matbaa (A ucuz sabit)
        vars: tarifeVars({ c: { values: [100, 150, 200] }, u: { values: [2, 3] }, d: { values: [1, 2] }, e: { values: [100, 150, 200] }, n: { values: [50, 80, 250, 300] } }, false),
        text: T("Okul gazetesi için iki matbaadan teklif alınıyor. A matbaası kalıp hazırlığı için {aA} TL ve basılan her gazete için {bA} TL, B matbaası kalıp hazırlığı için {aB} TL ve her gazete için {bB} TL istiyor. Basılacak gazete sayısı x'tir. Aşağıdaki soruları cevaplayınız.",
          "Two print shops quote for the school newspaper. Shop A asks {aA} TL for setting up plus {bA} TL for every copy printed; shop B asks {aB} TL for setting up plus {bB} TL per copy. The number of copies is x. Answer the questions below.",
          "Für die Schülerzeitung holt man zwei Angebote ein. Druckerei A verlangt {aA} TL für die Vorbereitung plus {bA} TL pro gedrucktem Exemplar, Druckerei B {aB} TL plus {bB} TL pro Exemplar. Die Auflage beträgt x Exemplare. Beantworte die folgenden Fragen."),
      },
      { // k5 bisiklet kiralama (A pahalı sabit)
        vars: tarifeVars({ c: { values: [10, 15, 20] }, u: { values: [5, 6, 8] }, d: { values: [4, 5, 6] }, e: { values: [5, 6, 8] }, n: { values: [2, 3, 10, 12] } }, true),
        text: T("Sahil yolunda iki bisiklet kiralama noktası var. A noktasında {aA} TL kiralama ücreti ve her saat için {bA} TL, B noktasında {aB} TL kiralama ücreti ve her saat için {bB} TL ödeniyor. Bisiklet x saat kullanılacaktır. Aşağıdaki soruları cevaplayınız.",
          "There are two bike rental points on the coast road. Point A charges a {aA} TL rental fee plus {bA} TL per hour; point B charges a {aB} TL rental fee plus {bB} TL per hour. The bike will be used for x hours. Answer the questions below.",
          "An der Küstenstraße gibt es zwei Fahrradverleihe. Verleih A verlangt {aA} TL Grundgebühr plus {bA} TL pro Stunde, Verleih B {aB} TL Grundgebühr plus {bB} TL pro Stunde. Das Rad wird x Stunden genutzt. Beantworte die folgenden Fragen."),
      },
    ],
  });

  // =====================================================================================
  // 3) Pisagor ve açı-kenar ilişkisi (şekilli): dik üçgende hipotenüs, alan, dik köşeden hipotenüse uzaklık;
  //    kenarlarından üçgenin dik, dar ya da geniş açılı olduğunu bulma
  // =====================================================================================
  const pisagorFig = (f, v, o) => {
    const X = o.yatay, Y = o.dikey, Hh = Math.hypot(X, Y), d = 0.1 * Hh;
    const P = { A: [0, 0], B: [X, 0], C: [0, Y], ...(o.ek || {}) };
    if (o.dikdortgen) P.D = [X, Y];
    const n = (x) => f.n(x) + " " + o.birim;
    const dis = [0.78 * X + (d * Y) / Hh, 0.22 * Y + (d * X) / Hh];
    return f.geoSahne({
      noktalar: P,
      kenarlar: [...(o.dikdortgen ? [["A", "B"], ["B", "D"], ["D", "C"], ["C", "A"], ["B", "C"]] : [["A", "B"], ["B", "C"], ["C", "A"]]), ...(o.kesik || []).map((k) => ({ s: k, kesik: true }))],
      acilar: [{ k: ["B", "A", "C"], dik: true }],
      etiket: [{ s: ["A", "B"], et: n(X), taraf: 1 }, { s: ["A", "C"], et: n(Y), taraf: X > Y ? 1 : -1 }, { s: ["B", "C"], et: "?", taraf: o.dikdortgen ? -1 : 1 }],
      isaret: o.isaret || [],
      konum: o.konum || {},
      yazi: [...(o.disYazi ? [{ p: dis, et: o.disYazi, cls: "mut" }] : []), ...(o.yazi || []).map((y) => ({ ...y, cls: "mut" }))],
    });
  };
  const pisagorVars = (o) => ({ ...o, t: { values: [1, 2, 3] }, u: "pick(t, 3, 5, 8)", w2: "pick(t, 4, 12, 15)", h: "pick(t, 5, 13, 17)", L1: "u * k", L2: "w2 * k", H: "h * k" });
  add({
    id: "yazili-mat-pisagor", topic: "mat-geometri", grade: 9, level: 2,
    skills: ["hesap", "gerekce"],
    where: ["p < r", "q < r", "p <= q", "p + q > r"],
    parts: [
      { kind: "number", points: 2, answer: "H",
        text: L3("Şekilde soru işaretiyle gösterilen uzunluk kaçtır?", "What is the length marked with a question mark in the figure?", "Wie lang ist die in der Abbildung mit einem Fragezeichen markierte Strecke?"),
        partial: [{ points: 1, text: L3("Pisagor bağıntısını {L1}² + {L2}² = c² biçiminde doğru yazar.", "Writes the Pythagorean relation correctly as {L1}² + {L2}² = c².", "Schreibt den Satz des Pythagoras richtig als {L1}² + {L2}² = c².") }],
        solution: L3("c² = {L1}² + {L2}² = {=L1*L1} + {=L2*L2} = {=H*H} ⇒ c = {H}.", "c² = {L1}² + {L2}² = {=L1*L1} + {=L2*L2} = {=H*H} ⇒ c = {H}.", "c² = {L1}² + {L2}² = {=L1*L1} + {=L2*L2} = {=H*H} ⇒ c = {H}.") },
      { kind: "number", points: 2, answer: "L1 * L2 / 2",
        text: L3("Şekildeki dik üçgenin alanı kaç birimkaredir?", "What is the area of the right triangle in the figure, in square units?", "Wie groß ist der Flächeninhalt des rechtwinkligen Dreiecks in der Abbildung in Quadrateinheiten?"),
        solution: L3("Alan = ({L1} · {L2}) / 2 = {=L1*L2/2}.", "Area = ({L1} · {L2}) / 2 = {=L1*L2/2}.", "Fläche = ({L1} · {L2}) / 2 = {=L1*L2/2}.") },
      { kind: "number", points: 2, answer: "L1 * L2 / H", kesir: true,
        text: L3("Dik açılı köşenin, soru işaretli kenara olan uzaklığı kaçtır? (Kesir olarak yazabilirsiniz.)", "What is the distance from the right-angle vertex to the side marked with a question mark? (You may give a fraction.)", "Wie groß ist der Abstand der Ecke mit dem rechten Winkel zur mit Fragezeichen markierten Seite? (Ein Bruch ist erlaubt.)"),
        partial: [{ points: 1, text: L3("Alanı hipotenüs ve ona ait yükseklikle de yazar: (c · h) / 2 = {=L1*L2/2}.", "Also writes the area with the hypotenuse and its height: (c · h) / 2 = {=L1*L2/2}.", "Schreibt den Flächeninhalt auch mit der Hypotenuse und ihrer Höhe: (c · h) / 2 = {=L1*L2/2}.") }],
        solution: L3("({H} · h) / 2 = {=L1*L2/2} ⇒ h = {=L1*L2} / {H}.", "({H} · h) / 2 = {=L1*L2/2} ⇒ h = {=L1*L2} / {H}.", "({H} · h) / 2 = {=L1*L2/2} ⇒ h = {=L1*L2} / {H}.") },
      { kind: "select", points: 2, answer: "if(r * r == p * p + q * q, 1, if(r * r < p * p + q * q, 2, 3))",
        options: [L3("Dik üçgen", "Right triangle", "Rechtwinkliges Dreieck"), L3("Dar açılı üçgen", "Acute triangle", "Spitzwinkliges Dreieck"), L3("Geniş açılı üçgen", "Obtuse triangle", "Stumpfwinkliges Dreieck")],
        text: L3("Kenar uzunlukları {p}, {q} ve {r} birim olan bir üçgen hangi türdendir?", "A triangle has sides {p}, {q} and {r} units long. What type of triangle is it?", "Ein Dreieck hat die Seitenlängen {p}, {q} und {r} Einheiten. Welche Art von Dreieck ist es?"),
        solution: L3("En uzun kenarın karesi {=r*r}, öteki iki kenarın kareleri toplamı {=p*p+q*q}. {if:r*r == p*p+q*q|Eşit olduğu için dik üçgendir.|{if:r*r < p*p+q*q|En uzun kenarın karesi daha küçük olduğu için dar açılıdır.|En uzun kenarın karesi daha büyük olduğu için geniş açılıdır.}}", "The square of the longest side is {=r*r}; the sum of the squares of the other two is {=p*p+q*q}. {if:r*r == p*p+q*q|They are equal, so it is a right triangle.|{if:r*r < p*p+q*q|The longest side's square is smaller, so it is acute.|The longest side's square is larger, so it is obtuse.}}", "Das Quadrat der längsten Seite ist {=r*r}, die Summe der Quadrate der beiden anderen {=p*p+q*q}. {if:r*r == p*p+q*q|Sie sind gleich, also rechtwinklig.|{if:r*r < p*p+q*q|Das Quadrat der längsten Seite ist kleiner, also spitzwinklig.|Das Quadrat der längsten Seite ist größer, also stumpfwinklig.}}") },
      { kind: "text",
        text: L3("Şekildeki üçgende dik açı işaretli olmasaydı, yalnız kenar uzunluklarını ölçerek üçgenin dik üçgen olduğunu nasıl anlayabilirdiniz? Açıklayınız.", "If the right angle were not marked in the figure, how could you tell from the side lengths alone that the triangle is a right triangle? Explain.", "Wäre der rechte Winkel in der Abbildung nicht markiert, wie könntest du allein aus den Seitenlängen erkennen, dass das Dreieck rechtwinklig ist? Erkläre."),
        model: L3("En uzun kenarın karesi öteki iki kenarın kareleri toplamına eşitse üçgen dik üçgendir (Pisagor bağıntısının tersi). Burada {H}² = {=H*H} ve {L1}² + {L2}² = {=L1*L1+L2*L2} eşit olduğu için en uzun kenarın karşısındaki açı 90°'dir. Eşit olmasaydı, en uzun kenarın karesi küçükse üçgen dar açılı, büyükse geniş açılı olurdu.", "If the square of the longest side equals the sum of the squares of the other two sides, the triangle is right-angled (the converse of Pythagoras). Here {H}² = {=H*H} and {L1}² + {L2}² = {=L1*L1+L2*L2} are equal, so the angle opposite the longest side is 90°. If they differed, the triangle would be acute when the longest side's square is smaller and obtuse when it is larger.", "Ist das Quadrat der längsten Seite gleich der Summe der Quadrate der beiden anderen Seiten, ist das Dreieck rechtwinklig (Umkehrung des Satzes des Pythagoras). Hier sind {H}² = {=H*H} und {L1}² + {L2}² = {=L1*L1+L2*L2} gleich, also ist der Winkel gegenüber der längsten Seite 90°. Wären sie verschieden, wäre das Dreieck bei kleinerem Quadrat spitzwinklig, bei größerem stumpfwinklig."),
        rubric: [
          { points: 1, text: L3("Pisagor bağıntısının tersini (kareler toplamı eşitliği) ölçüt olarak verir.", "Gives the converse of Pythagoras (equal sum of squares) as the test.", "Nennt die Umkehrung des Satzes des Pythagoras (Gleichheit der Quadratsummen) als Kriterium.") },
          { points: 1, text: L3("Ölçütü şekildeki sayılarla doğrular.", "Checks the test with the numbers in the figure.", "Prüft das Kriterium mit den Zahlen der Abbildung.") },
          { points: 1, text: L3("Eşitlik sağlanmadığında dar ve geniş açılı durumları ayırt eder.", "Distinguishes the acute and obtuse cases when the equality fails.", "Unterscheidet den spitz- und stumpfwinkligen Fall, wenn die Gleichheit nicht gilt.") },
        ] },
    ],
    scenarios: [
      { // k1 rampa
        vars: pisagorVars({ k: { values: [5, 10, 20] }, p: { min: 4, max: 12 }, q: { min: 5, max: 14 }, r: { min: 7, max: 18 } }),
        figure: (v, f) => pisagorFig(f, v, { yatay: v.L2, dikey: v.L1, birim: "cm", disYazi: FC(f, "rampa", "ramp", "Rampe"), ek: { _Z: [v.L2 * 1.2, 0] }, kesik: [["B", "_Z"]], konum: { B: [-2, 8] } }),
        text: T("Okul girişine tekerlekli sandalye için bir rampa yapılacaktır. Rampanın yerden yüksekliği {L1} cm, yatayda kapladığı uzunluk {L2} cm'dir. Rampanın yan görünümü şekilde verilmiştir. Aşağıdaki soruları cevaplayınız.",
          "A wheelchair ramp is to be built at the school entrance. The ramp rises {L1} cm and covers {L2} cm horizontally. Its side view is shown in the figure. Answer the questions below.",
          "Am Schuleingang soll eine Rollstuhlrampe gebaut werden. Sie steigt {L1} cm an und ist waagrecht {L2} cm lang. Die Seitenansicht zeigt die Abbildung. Beantworte die folgenden Fragen."),
      },
      { // k2 merdiven
        vars: pisagorVars({ k: { values: [1, 2] }, p: { min: 4, max: 12 }, q: { min: 5, max: 14 }, r: { min: 7, max: 18 } }),
        figure: (v, f) => pisagorFig(f, v, { yatay: v.L1, dikey: v.L2, birim: "dm", ek: { _W: [0, v.L2 * 1.2] }, kesik: [["C", "_W"]], konum: { C: [8, 0] }, yazi: [{ p: [0, v.L2 * 1.3], et: FC(f, "duvar", "wall", "Wand") }] }),
        text: T("Bir boyacı, merdivenini dik bir duvara dayıyor. Merdivenin ayağı duvardan {L1} dm uzakta, üst ucu yerden {L2} dm yükseklikte duruyor. Durum şekilde gösterilmiştir. Aşağıdaki soruları cevaplayınız.",
          "A painter leans a ladder against a vertical wall. The foot of the ladder is {L1} dm from the wall and its top is {L2} dm above the ground. The situation is shown in the figure. Answer the questions below.",
          "Ein Maler lehnt eine Leiter an eine senkrechte Wand. Der Fuß der Leiter steht {L1} dm von der Wand entfernt, das obere Ende {L2} dm über dem Boden. Die Abbildung zeigt die Lage. Beantworte die folgenden Fragen."),
      },
      { // k3 park içinden kestirme yol (dikdörtgen)
        vars: pisagorVars({ k: { values: [10, 20] }, p: { min: 4, max: 12 }, q: { min: 5, max: 14 }, r: { min: 7, max: 18 } }),
        figure: (v, f) => pisagorFig(f, v, { yatay: v.L2, dikey: v.L1, birim: "m", dikdortgen: true }),
        text: T("Dikdörtgen biçimli bir parkın kısa kenarı {L1} m, uzun kenarı {L2} m'dir. Parkın bir köşesinden karşı köşesine çapraz bir yürüyüş yolu yapılacaktır. Park ve yol şekilde gösterilmiştir. Aşağıdaki soruları cevaplayınız.",
          "A rectangular park has a short side of {L1} m and a long side of {L2} m. A diagonal footpath is to be built from one corner to the opposite corner. The park and the path are shown in the figure. Answer the questions below.",
          "Ein rechteckiger Park hat eine kurze Seite von {L1} m und eine lange Seite von {L2} m. Von einer Ecke zur gegenüberliegenden soll ein diagonaler Fußweg angelegt werden. Park und Weg zeigt die Abbildung. Beantworte die folgenden Fragen."),
      },
      { // k4 uçurtma
        vars: pisagorVars({ k: { values: [2, 3, 4] }, p: { min: 4, max: 12 }, q: { min: 5, max: 14 }, r: { min: 7, max: 18 } }),
        figure: (v, f) => pisagorFig(f, v, { yatay: v.L2, dikey: v.L1, birim: "m", disYazi: FC(f, "ip", "string", "Schnur"), isaret: ["C"], yazi: [{ p: [v.L2 * 0.12, v.L1 * 1.12], et: FC(f, "uçurtma", "kite", "Drachen") }] }),
        text: T("Kumsalda uçurtma uçuran bir çocuk ipini gergin tutuyor. Uçurtma, çocuğun elinin tam üstündeki noktadan {L1} m yüksekte ve elinden yatayda {L2} m uzaktadır. Durum şekilde gösterilmiştir. Aşağıdaki soruları cevaplayınız.",
          "A child flying a kite on the beach keeps the string taut. The kite is {L1} m above the level of the child's hand and {L2} m away horizontally. The situation is shown in the figure. Answer the questions below.",
          "Ein Kind lässt am Strand einen Drachen steigen und hält die Schnur straff. Der Drachen ist {L1} m über der Höhe der Hand und waagrecht {L2} m entfernt. Die Abbildung zeigt die Lage. Beantworte die folgenden Fragen."),
      },
      { // k5 bahçe köşesine gerilen ip (dikdörtgen bahçe çiti)
        vars: pisagorVars({ k: { values: [1, 2, 3] }, p: { min: 4, max: 12 }, q: { min: 5, max: 14 }, r: { min: 7, max: 18 } }),
        figure: (v, f) => pisagorFig(f, v, { yatay: v.L1, dikey: v.L2, birim: "m", disYazi: FC(f, "ip", "rope", "Seil"), ek: { _E: [v.L1 * 1.35, 0], _F: [0, v.L2 * 1.2] }, kesik: [["B", "_E"], ["C", "_F"]] }),
        text: T("Bir bahçıvan, dik açılı bir bahçe köşesinin iki kenarı üzerinde köşeden {L1} m ve {L2} m uzaktaki iki kazık arasına düz bir ip geriyor. Durum şekilde gösterilmiştir. Aşağıdaki soruları cevaplayınız.",
          "A gardener stretches a straight rope between two stakes on the two sides of a right-angled garden corner, {L1} m and {L2} m from the corner. The situation is shown in the figure. Answer the questions below.",
          "Eine Gärtnerin spannt ein gerades Seil zwischen zwei Pflöcken auf den beiden Seiten einer rechtwinkligen Gartenecke, {L1} m und {L2} m von der Ecke entfernt. Die Abbildung zeigt die Lage. Beantworte die folgenden Fragen."),
      },
    ],
  });

  // =====================================================================================
  // 4) Merkezi eğilim ve yayılım: ortalama, ortanca, açıklık; uç değerin etkisi
  //    Sıralı veri x1 ≤ … ≤ x6, x7 = x6 + g uç değer; metinde karışık sırada verilir.
  // =====================================================================================
  const veriVars = (o) => ({ ...o,
    x2: "x1 + e1", x3: "x2 + e2", x4: "x3 + e3", x5: "x4 + e4", x6: "x5 + e5", x7: "x6 + g",
    S: "x1 + x2 + x3 + x4 + x5 + x6 + x7" });
  const veriWhere = ["S % 7 == 0", "e3 >= 1", "(x7 - S / 7) / 6 > (x4 - x3) / 2 + 1"];
  const VERI = "{x4}, {x1}, {x7}, {x3}, {x6}, {x2}, {x5}";
  add({
    id: "yazili-mat-veri-ozet", topic: "mat-veri", grade: 9, level: 2,
    skills: ["veri", "hesap", "gerekce"],
    where: veriWhere,
    parts: [
      { kind: "number", points: 2, answer: "S / 7",
        text: L3("Verilerin aritmetik ortalaması kaçtır?", "What is the mean of the data?", "Wie groß ist das arithmetische Mittel der Daten?"),
        solution: L3("Toplam = {S}; ortalama = {S} / 7 = {=S/7}.", "Sum = {S}; mean = {S} / 7 = {=S/7}.", "Summe = {S}; Mittelwert = {S} / 7 = {=S/7}.") },
      { kind: "number", points: 2, answer: "x4",
        text: L3("Verilerin ortancası (medyanı) kaçtır?", "What is the median of the data?", "Wie groß ist der Median der Daten?"),
        partial: [{ points: 1, text: L3("Verileri küçükten büyüğe doğru sıralar.", "Puts the data in order from smallest to largest.", "Ordnet die Daten der Größe nach.") }],
        solution: L3("Sıralı veri: {x1}, {x2}, {x3}, {x4}, {x5}, {x6}, {x7}; ortadaki (4.) değer {x4}.", "Ordered data: {x1}, {x2}, {x3}, {x4}, {x5}, {x6}, {x7}; the middle (4th) value is {x4}.", "Geordnet: {x1}, {x2}, {x3}, {x4}, {x5}, {x6}, {x7}; der mittlere (4.) Wert ist {x4}.") },
      { kind: "number", points: 2, answer: "x7 - x1",
        text: L3("Verilerin açıklığı kaçtır?", "What is the range of the data?", "Wie groß ist die Spannweite der Daten?"),
        solution: L3("Açıklık = en büyük − en küçük = {x7} − {x1} = {=x7-x1}.", "Range = largest − smallest = {x7} − {x1} = {=x7-x1}.", "Spannweite = größter − kleinster Wert = {x7} − {x1} = {=x7-x1}.") },
      { kind: "select", points: 1, answer: "if(rot == 0, 1, 2)",
        options: ROT2(L3("Aritmetik ortalama", "The mean", "Das arithmetische Mittel"), L3("Ortanca", "The median", "Der Median")),
        text: L3("En büyük değer veri setinden çıkarılırsa hangisi daha çok değişir?", "If the largest value is removed from the data, which one changes more?", "Wenn der größte Wert entfernt wird, welcher Wert ändert sich stärker?"),
        solution: L3("Ortalama {=S/7} değerinden {=(S-x7)/6:2} değerine iner; ortanca {x4} değerinden {=(x3+x4)/2:1} değerine iner. Ortalama daha çok değişir.", "The mean drops from {=S/7} to {=(S-x7)/6:2}; the median drops from {x4} to {=(x3+x4)/2:1}. The mean changes more.", "Der Mittelwert sinkt von {=S/7} auf {=(S-x7)/6:2}, der Median von {x4} auf {=(x3+x4)/2:1}. Der Mittelwert ändert sich stärker.") },
      { kind: "text",
        text: L3("Bu veri setini en iyi temsil eden merkezi eğilim ölçüsü sizce hangisidir? Gerekçesiyle açıklayınız.", "Which measure of centre do you think represents this data set best? Explain your reasoning.", "Welches Lagemaß stellt diesen Datensatz deiner Meinung nach am besten dar? Begründe."),
        model: L3("Ortanca daha iyi temsil eder. {x7} değeri ötekilerden çok büyük bir uç değerdir ve ortalamayı {=S/7} değerine kadar çeker; değerlerin çoğu ise {x1} ile {x6} arasındadır. Ortanca ({x4}) yalnız sıralamadaki yere bağlı olduğu için uç değerden çok az etkilenir.", "The median represents it better. The value {x7} is an outlier, much larger than the others, and pulls the mean up to {=S/7}, while most values lie between {x1} and {x6}. The median ({x4}) depends only on position in the ordered list, so the outlier hardly affects it.", "Der Median ist besser. Der Wert {x7} ist ein Ausreißer, viel größer als die anderen, und zieht den Mittelwert auf {=S/7}, während die meisten Werte zwischen {x1} und {x6} liegen. Der Median ({x4}) hängt nur von der Stelle in der geordneten Liste ab und wird vom Ausreißer kaum beeinflusst."),
        rubric: [
          { points: 1, text: L3("Ortancayı seçer.", "Chooses the median.", "Wählt den Median.") },
          { points: 1, text: L3("{x7} değerini uç değer olarak belirler.", "Identifies {x7} as an outlier.", "Erkennt {x7} als Ausreißer.") },
          { points: 1, text: L3("Uç değerin ortalamayı çektiğini, ortancayı ise az etkilediğini açıklar.", "Explains that the outlier pulls the mean but hardly affects the median.", "Erklärt, dass der Ausreißer den Mittelwert verschiebt, den Median aber kaum.") },
        ] },
    ],
    scenarios: [
      { // k1 kitap satışı
        vars: veriVars({ rot: "0", x1: { min: 12, max: 20 }, e1: { min: 0, max: 3 }, e2: { min: 0, max: 3 }, e3: { min: 1, max: 3 }, e4: { min: 0, max: 3 }, e5: { min: 0, max: 3 }, g: { min: 25, max: 45 } }),
        text: T("Bir kitapçının bir haftadaki günlük satış sayıları şöyledir: " + VERI + ". Haftanın bir gününde okulda kitap fuarı vardı. Aşağıdaki soruları cevaplayınız.",
          "The numbers of books a bookshop sold each day in one week are: " + VERI + ". On one day of the week there was a book fair at the school. Answer the questions below.",
          "Eine Buchhandlung verkaufte an den Tagen einer Woche so viele Bücher: " + VERI + ". An einem Tag war an der Schule Buchmesse. Beantworte die folgenden Fragen."),
      },
      { // k2 okula geliş süresi
        vars: veriVars({ rot: "1", x1: { min: 8, max: 14 }, e1: { min: 0, max: 3 }, e2: { min: 0, max: 3 }, e3: { min: 1, max: 4 }, e4: { min: 0, max: 3 }, e5: { min: 0, max: 3 }, g: { min: 30, max: 50 } }),
        text: T("Bir sınıftaki yedi öğrencinin okula geliş süreleri (dakika) şöyledir: " + VERI + ". Öğrencilerden biri şehir dışındaki bir köyden servisle geliyor. Aşağıdaki soruları cevaplayınız.",
          "The travel times to school (in minutes) of seven students in a class are: " + VERI + ". One of the students comes by school bus from a village outside town. Answer the questions below.",
          "Die Schulwege (in Minuten) von sieben Schülerinnen und Schülern einer Klasse sind: " + VERI + ". Eine Person kommt mit dem Schulbus aus einem Dorf außerhalb der Stadt. Beantworte die folgenden Fragen."),
      },
      { // k3 su tüketimi
        vars: veriVars({ rot: "0", x1: { min: 10, max: 16 }, e1: { min: 0, max: 2 }, e2: { min: 0, max: 2 }, e3: { min: 1, max: 3 }, e4: { min: 0, max: 2 }, e5: { min: 0, max: 2 }, g: { min: 20, max: 40 } }),
        text: T("Bir apartmandaki yedi dairenin bir aylık su tüketimleri (m³) şöyledir: " + VERI + ". Dairelerden birinde fark edilmeyen bir boru kaçağı vardı. Aşağıdaki soruları cevaplayınız.",
          "The water use (m³) of seven flats in a building in one month is: " + VERI + ". One flat had an unnoticed pipe leak. Answer the questions below.",
          "Der Wasserverbrauch (m³) von sieben Wohnungen eines Hauses in einem Monat beträgt: " + VERI + ". In einer Wohnung gab es ein unbemerktes Rohrleck. Beantworte die folgenden Fragen."),
      },
      { // k4 koşu mesafesi
        vars: veriVars({ rot: "1", x1: { min: 3, max: 6 }, e1: { min: 0, max: 2 }, e2: { min: 0, max: 2 }, e3: { min: 1, max: 2 }, e4: { min: 0, max: 2 }, e5: { min: 0, max: 2 }, g: { min: 14, max: 30 } }),
        text: T("Bir koşu kulübündeki yedi üyenin bir haftada koştuğu mesafeler (km) şöyledir: " + VERI + ". Üyelerden biri o hafta bir maratona katıldı. Aşağıdaki soruları cevaplayınız.",
          "The distances (km) run in one week by seven members of a running club are: " + VERI + ". One member ran a marathon that week. Answer the questions below.",
          "Die in einer Woche gelaufenen Strecken (km) von sieben Mitgliedern eines Laufvereins sind: " + VERI + ". Ein Mitglied lief in dieser Woche einen Marathon. Beantworte die folgenden Fragen."),
      },
      { // k5 bekleme süresi
        vars: veriVars({ rot: "0", x1: { min: 4, max: 9 }, e1: { min: 0, max: 2 }, e2: { min: 0, max: 3 }, e3: { min: 1, max: 3 }, e4: { min: 0, max: 2 }, e5: { min: 0, max: 3 }, g: { min: 25, max: 40 } }),
        text: T("Bir sağlık ocağında sırayla muayene olan yedi kişinin bekleme süreleri (dakika) şöyledir: " + VERI + ". Bu kişilerden biri, doktorun acil bir hastaya çağrıldığı sırada bekliyordu. Aşağıdaki soruları cevaplayınız.",
          "The waiting times (minutes) of seven people seen in turn at a health centre are: " + VERI + ". One of them was waiting while the doctor was called to an emergency. Answer the questions below.",
          "Die Wartezeiten (Minuten) von sieben Personen, die nacheinander in einer Arztpraxis behandelt wurden, sind: " + VERI + ". Eine von ihnen wartete, während die Ärztin zu einem Notfall gerufen wurde. Beantworte die folgenden Fragen."),
      },
    ],
  });

  // =====================================================================================
  // 5) Teorik ve deneysel olasılık: kırmızı, mavi, yeşil nesneler
  // =====================================================================================
  const olasilikVars = (o) => ({ ...o, N: "r + m + y", K: "round(D * r / (r + m + y)) + s" });
  add({
    id: "yazili-mat-olasilik-deney", topic: "mat-olasilik", grade: 9, level: 2,
    skills: ["hesap", "gerekce"],
    where: ["m + y > r", "3 * r != r + m + y", "K > 0"],
    parts: [
      { kind: "number", points: 2, answer: "r / N", kesir: true,
        text: L3("Rastgele seçilen birinin kırmızı olma olasılığı kaçtır?", "What is the probability that one chosen at random is red?", "Wie groß ist die Wahrscheinlichkeit, dass ein zufällig gewähltes Stück rot ist?"),
        solution: L3("Kırmızı {r}, toplam {N}: P = {r}/{N}.", "Red {r}, total {N}: P = {r}/{N}.", "Rot {r}, insgesamt {N}: P = {r}/{N}.") },
      { kind: "number", points: 2, answer: "(r + m) / N", kesir: true,
        text: L3("Rastgele seçilen birinin yeşil olmama olasılığı kaçtır?", "What is the probability that one chosen at random is not green?", "Wie groß ist die Wahrscheinlichkeit, dass ein zufällig gewähltes Stück nicht grün ist?"),
        partial: [{ points: 1, text: L3("Yeşil olma olasılığını ({y}/{N}) bulur.", "Finds the probability of green ({y}/{N}).", "Bestimmt die Wahrscheinlichkeit für Grün ({y}/{N}).") }],
        solution: L3("P(yeşil değil) = 1 − {y}/{N} = {=r+m}/{N}.", "P(not green) = 1 − {y}/{N} = {=r+m}/{N}.", "P(nicht grün) = 1 − {y}/{N} = {=r+m}/{N}.") },
      { kind: "number", points: 2, answer: "m + y - r",
        text: L3("Kırmızı olma olasılığının 1/2 olması için kaç kırmızı daha eklenmelidir?", "How many more red ones must be added so that the probability of red is 1/2?", "Wie viele rote Stücke muss man hinzufügen, damit die Wahrscheinlichkeit für Rot 1/2 ist?"),
        partial: [{ points: 1, text: L3("({r} + a) / ({N} + a) = 1/2 denklemini kurar.", "Sets up the equation ({r} + a) / ({N} + a) = 1/2.", "Stellt die Gleichung ({r} + a) / ({N} + a) = 1/2 auf.") }],
        solution: L3("Kırmızılar öteki renklerin toplamına ({=m+y}) eşit olmalı: {=m+y} − {r} = {=m+y-r}.", "The reds must equal the other colours together ({=m+y}): {=m+y} − {r} = {=m+y-r}.", "Die roten müssen so viele sein wie die übrigen zusammen ({=m+y}): {=m+y} − {r} = {=m+y-r}.") },
      { kind: "select", points: 1, change: { before: "r / N", after: "(r + 1) / (N + 3)" },
        text: L3("Başlangıçtaki duruma her renkten birer tane eklenirse kırmızı olma olasılığı nasıl değişir?", "If one of each colour is added to the original set, how does the probability of red change?", "Wenn man zur ursprünglichen Menge von jeder Farbe ein Stück hinzufügt, wie ändert sich die Wahrscheinlichkeit für Rot?"),
        solution: L3("Önce {r}/{N}, sonra {=r+1}/{=N+3}. {if:3*r < N|Kırmızılar üçte birden az olduğu için olasılık artar.|Kırmızılar üçte birden fazla olduğu için olasılık azalır.}", "Before {r}/{N}, after {=r+1}/{=N+3}. {if:3*r < N|Red is less than one third, so the probability increases.|Red is more than one third, so the probability decreases.}", "Vorher {r}/{N}, nachher {=r+1}/{=N+3}. {if:3*r < N|Rot ist weniger als ein Drittel, also steigt die Wahrscheinlichkeit.|Rot ist mehr als ein Drittel, also sinkt die Wahrscheinlichkeit.}") },
      { kind: "text",
        text: L3("Başlangıçtaki duruma dönülüp deney {D} kez tekrarlanmış (her seferinde seçilen geri konmuş) ve {K} kez kırmızı gelmiştir. Deneysel olasılığı teorik olasılıkla karşılaştırınız ve aradaki farkı açıklayınız.", "Back in the original set, the experiment was repeated {D} times (putting the chosen one back each time) and red came up {K} times. Compare the experimental probability with the theoretical probability and explain the difference.", "Mit der ursprünglichen Menge wurde der Versuch {D}-mal wiederholt (das gewählte Stück jedes Mal zurückgelegt), und {K}-mal kam Rot. Vergleiche die experimentelle mit der theoretischen Wahrscheinlichkeit und erkläre den Unterschied."),
        model: L3("Deneysel olasılık {K}/{D}, yani yaklaşık {=K/D:2}; teorik olasılık {r}/{N}, yani yaklaşık {=r/N:2}. Değerler birbirine yakın ama eşit değildir, çünkü her seçim rastgeledir ve az sayıda denemede sonuçlar şansa bağlı olarak dalgalanır. Deneme sayısı arttıkça deneysel olasılık teorik olasılığa yaklaşır.", "The experimental probability is {K}/{D}, about {=K/D:2}; the theoretical probability is {r}/{N}, about {=r/N:2}. They are close but not equal, because each pick is random and with a limited number of trials the results vary by chance. As the number of trials grows, the experimental probability gets closer to the theoretical one.", "Die experimentelle Wahrscheinlichkeit ist {K}/{D}, etwa {=K/D:2}; die theoretische {r}/{N}, etwa {=r/N:2}. Sie liegen nahe beieinander, sind aber nicht gleich, weil jede Ziehung zufällig ist und die Ergebnisse bei wenigen Versuchen schwanken. Mit mehr Versuchen nähert sich die experimentelle der theoretischen Wahrscheinlichkeit."),
        rubric: [
          { points: 1, text: L3("Deneysel olasılığı {K}/{D} olarak yazar.", "Writes the experimental probability as {K}/{D}.", "Gibt die experimentelle Wahrscheinlichkeit als {K}/{D} an.") },
          { points: 1, text: L3("İki olasılığı doğru karşılaştırır.", "Compares the two probabilities correctly.", "Vergleicht die beiden Wahrscheinlichkeiten richtig.") },
          { points: 1, text: L3("Farkı rastgelelik ve deneme sayısıyla açıklar.", "Explains the difference by randomness and the number of trials.", "Erklärt den Unterschied mit dem Zufall und der Zahl der Versuche.") },
        ] },
    ],
    scenarios: [
      { // k1 torba
        vars: olasilikVars({ r: { min: 2, max: 6 }, m: { min: 3, max: 8 }, y: { min: 2, max: 6 }, D: { values: [40, 50, 60] }, s: { values: [-3, -2, 2, 3] } }),
        text: T("Bir torbada {r} kırmızı, {m} mavi ve {y} yeşil top vardır. Toplar yalnız renkleriyle birbirinden ayrılmaktadır. Torbadan rastgele bir top çekiliyor. Aşağıdaki soruları cevaplayınız.",
          "A bag holds {r} red, {m} blue and {y} green balls that differ only in colour. One ball is drawn at random. Answer the questions below.",
          "Ein Beutel enthält {r} rote, {m} blaue und {y} grüne Kugeln, die sich nur in der Farbe unterscheiden. Eine Kugel wird zufällig gezogen. Beantworte die folgenden Fragen."),
      },
      { // k2 kalemlik
        vars: olasilikVars({ r: { min: 3, max: 7 }, m: { min: 4, max: 9 }, y: { min: 2, max: 5 }, D: { values: [30, 40, 50] }, s: { values: [-2, -1, 1, 2] } }),
        text: T("Bir kalemlikte {r} kırmızı, {m} mavi ve {y} yeşil kalem vardır. Kalemler yalnız renkleriyle ayrılmaktadır. Gözü kapalı olarak kalemlikten rastgele bir kalem alınıyor. Aşağıdaki soruları cevaplayınız.",
          "A pencil cup holds {r} red, {m} blue and {y} green pens that differ only in colour. With eyes closed, one pen is taken at random. Answer the questions below.",
          "In einem Stiftebecher sind {r} rote, {m} blaue und {y} grüne Stifte, die sich nur in der Farbe unterscheiden. Mit geschlossenen Augen wird zufällig ein Stift genommen. Beantworte die folgenden Fragen."),
      },
      { // k3 kartlar
        vars: olasilikVars({ r: { min: 2, max: 5 }, m: { min: 3, max: 7 }, y: { min: 3, max: 7 }, D: { values: [50, 60, 80] }, s: { values: [-3, -2, 2, 3] } }),
        text: T("Bir oyunda ters çevrilmiş {r} kırmızı, {m} mavi ve {y} yeşil kart karıştırılıyor. Kartların arka yüzleri aynıdır. Oyuncu rastgele bir kart seçiyor. Aşağıdaki soruları cevaplayınız.",
          "In a game, {r} red, {m} blue and {y} green cards are shuffled face down. The backs of the cards are identical. A player picks one card at random. Answer the questions below.",
          "In einem Spiel werden {r} rote, {m} blaue und {y} grüne Karten verdeckt gemischt. Die Rückseiten sind gleich. Eine Spielerin zieht zufällig eine Karte. Beantworte die folgenden Fragen."),
      },
      { // k4 şeker kavanozu
        vars: olasilikVars({ r: { min: 4, max: 8 }, m: { min: 5, max: 10 }, y: { min: 3, max: 8 }, D: { values: [40, 60] }, s: { values: [-2, -1, 1, 2] } }),
        text: T("Bir kavanozda aynı biçim ve büyüklükte {r} kırmızı, {m} mavi ve {y} yeşil şeker vardır. Kavanozdan bakmadan rastgele bir şeker alınıyor. Aşağıdaki soruları cevaplayınız.",
          "A jar holds {r} red, {m} blue and {y} green sweets of the same shape and size. One sweet is taken at random without looking. Answer the questions below.",
          "In einem Glas sind {r} rote, {m} blaue und {y} grüne Bonbons gleicher Form und Größe. Ohne hinzusehen wird zufällig ein Bonbon genommen. Beantworte die folgenden Fragen."),
      },
      { // k5 çark
        vars: olasilikVars({ r: { min: 2, max: 5 }, m: { min: 3, max: 6 }, y: { min: 2, max: 5 }, D: { values: [50, 60, 100] }, s: { values: [-4, -3, 3, 4] } }),
        text: T("Bir çark eş büyüklükte dilimlere ayrılmıştır: {r} dilim kırmızı, {m} dilim mavi, {y} dilim yeşildir. Çark çevrildiğinde ok rastgele bir dilimde durur; çarka yeni dilim eklemek, bir dilim daha olan aynı büyüklükte dilimli yeni bir çark yapmak demektir. Aşağıdaki soruları cevaplayınız.",
          "A spinner is divided into equal sectors: {r} red, {m} blue and {y} green. When it is spun, the arrow stops on a random sector; adding sectors means making a new spinner with that many equal sectors. Answer the questions below.",
          "Ein Glücksrad ist in gleich große Felder geteilt: {r} rote, {m} blaue und {y} grüne. Beim Drehen bleibt der Pfeil auf einem zufälligen Feld stehen; Felder hinzufügen heißt, ein neues Rad mit entsprechend vielen gleich großen Feldern zu bauen. Beantworte die folgenden Fragen."),
      },
    ],
  });
})();
