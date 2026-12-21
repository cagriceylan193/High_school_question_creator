// MATEMATİK · Açık uçlu yazılı soruları (10. sınıf, Maarif): ikinci dereceden fonksiyonla en büyük alan (şekilli),
// sıralama ve seçme, kosinüs teoremi (şekilli), analitik düzlemde uzaklık, eğim ve bölen nokta (şekilli),
// EBOB ve EKOK ile döşeme. (#242)
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır; MEB yazılı kitapçıklarından yalnız biçim alınmıştır.
// Cevaplar kodla hesaplanır; tools/dogruluk.js bağımsız çözümle (tools/solvers-matematik-yazili10.js) yeniden hesaplar.
(function () {
  "use strict";
  const { X, L3, FC } = QB.ORTAK;
  const T = (tr, en, de) => X((w) => w(tr, en, de));
  const add = (t) => QB.add({ subject: "matematik", type: "yazili", grade: 10, ...t });
  const SON = ["Aşağıdaki soruları cevaplayınız.", "Answer the questions below.", "Beantworte die folgenden Fragen."];

  // =====================================================================================
  // 1) İkinci dereceden fonksiyon: bir kenarı duvar/kıyı olan dikdörtgen alan, A(x) = x(L − 2x)
  // =====================================================================================
  const alanFig = (f, v, o) => {
    const x = v.L / 5, w = v.L - 2 * x;
    return f.geoSahne({
      noktalar: { _A: [0, 0], _B: [w, 0], _C: [w, x], _D: [0, x], _P: [-0.12 * w, 0], _R: [1.12 * w, 0] },
      kenarlar: [["_A", "_D"], ["_D", "_C"], ["_C", "_B"], { s: ["_P", "_R"], kesik: o.kesik }],
      dolgu: o.dolgu ? [{ p: ["_A", "_B", "_C", "_D"], cls: "liq" }] : [],
      etiket: [{ s: ["_A", "_D"], et: "x", taraf: -1 }, { s: ["_C", "_B"], et: "x", taraf: -1 }, { s: ["_D", "_C"], et: f.n(v.L) + " − 2x", taraf: -1 }],
      yazi: [{ p: [0.5 * w, -0.16 * x - 0.02 * w], et: o.kenar, cls: "mut" }],
    });
  };
  const alanVars = (o) => ({ ...o, L: "4 * k", T: "x1 * (L - 2 * x1)" });
  add({
    id: "yazili-mat-ikinci-derece-alan", topic: "mat-fonksiyon", level: 2,
    skills: ["model", "hesap", "gerekce"],
    where: ["x1 < k", "x0 != k", "x0 < 2 * k", "x0 != x1"],
    parts: [
      { kind: "number", points: 2, unit: "m²", answer: "x0 * (L - 2 * x0)",
        text: L3("x = {x0} m olduğunda alan kaç metrekaredir?", "What is the area when x = {x0} m, in square metres?", "Wie groß ist der Flächeninhalt für x = {x0} m in Quadratmetern?"),
        solution: L3("Kenarlar {x0} m ve {L} − 2 · {x0} = {=L-2*x0} m: alan = {x0} · {=L-2*x0} = {=x0*(L-2*x0)} m².", "The sides are {x0} m and {L} − 2 · {x0} = {=L-2*x0} m: area = {x0} · {=L-2*x0} = {=x0*(L-2*x0)} m².", "Die Seiten sind {x0} m und {L} − 2 · {x0} = {=L-2*x0} m: Fläche = {x0} · {=L-2*x0} = {=x0*(L-2*x0)} m².") },
      { kind: "number", points: 2, unit: "m", answer: "k",
        text: L3("Alanın en büyük olması için x kaç metre olmalıdır?", "What must x be, in metres, for the area to be as large as possible?", "Wie groß muss x in Metern sein, damit der Flächeninhalt am größten ist?"),
        partial: [{ points: 1, text: L3("Alanı A(x) = x({L} − 2x) = −2x² + {L}x biçiminde yazar.", "Writes the area as A(x) = x({L} − 2x) = −2x² + {L}x.", "Schreibt den Flächeninhalt als A(x) = x({L} − 2x) = −2x² + {L}x.") }],
        solution: L3("A(x) = −2x² + {L}x parabolünün tepe noktası x = −{L} / (2 · (−2)) = {k}.", "The vertex of the parabola A(x) = −2x² + {L}x is at x = −{L} / (2 · (−2)) = {k}.", "Der Scheitel der Parabel A(x) = −2x² + {L}x liegt bei x = −{L} / (2 · (−2)) = {k}.") },
      { kind: "number", points: 2, unit: "m²", answer: "k * (L - 2 * k)",
        text: L3("Elde edilebilecek en büyük alan kaç metrekaredir?", "What is the largest possible area, in square metres?", "Wie groß ist der größtmögliche Flächeninhalt in Quadratmetern?"),
        solution: L3("A({k}) = {k} · ({L} − {=2*k}) = {=k*(L-2*k)} m².", "A({k}) = {k} · ({L} − {=2*k}) = {=k*(L-2*k)} m².", "A({k}) = {k} · ({L} − {=2*k}) = {=k*(L-2*k)} m².") },
      { kind: "number", points: 2, unit: "m", answer: "x1",
        text: L3("Alanın {T} m² olduğu iki x değerinden küçüğü kaç metredir?", "The area is {T} m² for two values of x. What is the smaller one, in metres?", "Der Flächeninhalt ist für zwei Werte von x gleich {T} m². Wie groß ist der kleinere in Metern?"),
        partial: [{ points: 1, text: L3("x({L} − 2x) = {T} denklemini kurup 2x² − {L}x + {T} = 0 biçimine getirir.", "Sets up x({L} − 2x) = {T} and rewrites it as 2x² − {L}x + {T} = 0.", "Stellt x({L} − 2x) = {T} auf und formt zu 2x² − {L}x + {T} = 0 um.") }],
        solution: L3("2x² − {L}x + {T} = 0 denkleminin kökleri {x1} ve {=L/2-x1}; küçüğü {x1}.", "The roots of 2x² − {L}x + {T} = 0 are {x1} and {=L/2-x1}; the smaller is {x1}.", "Die Lösungen von 2x² − {L}x + {T} = 0 sind {x1} und {=L/2-x1}; die kleinere ist {x1}.") },
      { kind: "text",
        text: L3("Alanın en büyük değerini fonksiyonun grafiğine dayanarak neden tepe noktasında aldığını açıklayınız. x'in alabileceği değerlerin aralığını da belirtiniz.", "Using the graph of the function, explain why the area is largest at the vertex. Also state the interval of possible values of x.", "Erkläre mit dem Graphen der Funktion, warum der Flächeninhalt im Scheitel am größten ist. Gib auch das Intervall der möglichen Werte von x an."),
        model: L3("A(x) = −2x² + {L}x fonksiyonunda x²'nin katsayısı negatif olduğu için grafik kolları aşağı bakan bir paraboldür; parabol tepe noktasına kadar artar, sonra azalır. Bu yüzden en büyük değer tepe noktasında, x = {k} için alınır. Kenar uzunlukları pozitif olmalıdır: x &gt; 0 ve {L} − 2x &gt; 0, yani 0 &lt; x &lt; {=2*k}.", "In A(x) = −2x² + {L}x the coefficient of x² is negative, so the graph is a parabola opening downwards; it increases up to the vertex and then decreases. So the largest value is at the vertex, at x = {k}. The side lengths must be positive: x &gt; 0 and {L} − 2x &gt; 0, so 0 &lt; x &lt; {=2*k}.", "In A(x) = −2x² + {L}x ist der Koeffizient von x² negativ, also ist der Graph eine nach unten geöffnete Parabel; sie steigt bis zum Scheitel und fällt dann. Darum liegt der größte Wert im Scheitel, bei x = {k}. Die Seitenlängen müssen positiv sein: x &gt; 0 und {L} − 2x &gt; 0, also 0 &lt; x &lt; {=2*k}."),
        rubric: [
          { points: 1, text: L3("Parabolün kollarının aşağı baktığını (başkatsayının negatif olduğunu) belirtir.", "States that the parabola opens downwards (negative leading coefficient).", "Gibt an, dass die Parabel nach unten geöffnet ist (negativer Leitkoeffizient).") },
          { points: 1, text: L3("Fonksiyonun tepe noktasına kadar artıp sonra azaldığını açıklar.", "Explains that the function increases up to the vertex and then decreases.", "Erklärt, dass die Funktion bis zum Scheitel steigt und dann fällt.") },
          { points: 1, text: L3("0 &lt; x &lt; {=2*k} aralığını kenarların pozitifliğiyle belirler.", "Finds 0 &lt; x &lt; {=2*k} from the sides being positive.", "Bestimmt 0 &lt; x &lt; {=2*k} aus der Positivität der Seiten.") },
        ] },
    ],
    scenarios: [
      { vars: alanVars({ k: { min: 6, max: 15 }, x0: { min: 2, max: 20 }, x1: { min: 2, max: 10 } }),
        figure: (v, f) => alanFig(f, v, { kenar: FC(f, "bahçe duvarı", "garden wall", "Gartenmauer") }),
        text: T("Bir aile, evin bahçe duvarının önüne dikdörtgen biçimli bir sebze tarhı yapacaktır. Duvar tarafına çit çekilmeyecek, öteki üç kenar için toplam {L} m tel kullanılacaktır. Tarhın duvara dik kenarlarının uzunluğu x m'dir. " + SON[0],
          "A family will make a rectangular vegetable bed in front of the garden wall. No fence goes along the wall; {L} m of wire is used for the other three sides. The sides perpendicular to the wall are x m long. " + SON[1],
          "Eine Familie legt vor der Gartenmauer ein rechteckiges Gemüsebeet an. An der Mauer kommt kein Zaun hin, für die anderen drei Seiten werden insgesamt {L} m Draht verwendet. Die Seiten senkrecht zur Mauer sind x m lang. " + SON[2]) },
      { vars: alanVars({ k: { min: 10, max: 25 }, x0: { min: 4, max: 30 }, x1: { min: 3, max: 15 } }),
        figure: (v, f) => alanFig(f, v, { kenar: FC(f, "dere", "stream", "Bach"), kesik: true, dolgu: true }),
        text: T("Bir çoban, dere kıyısında dikdörtgen biçimli bir ağıl kuracaktır. Dere tarafı açık kalacak, öteki üç kenara toplam {L} m çit çekilecektir. Ağılın dereye dik kenarlarının uzunluğu x m'dir. " + SON[0],
          "A shepherd will build a rectangular pen on the bank of a stream. The stream side stays open and {L} m of fence goes along the other three sides. The sides perpendicular to the stream are x m long. " + SON[1],
          "Ein Hirte baut am Bachufer einen rechteckigen Pferch. Die Bachseite bleibt offen, an die anderen drei Seiten kommen insgesamt {L} m Zaun. Die Seiten senkrecht zum Bach sind x m lang. " + SON[2]) },
      { vars: alanVars({ k: { min: 5, max: 12 }, x0: { min: 2, max: 16 }, x1: { min: 2, max: 8 } }),
        figure: (v, f) => alanFig(f, v, { kenar: FC(f, "okul binası", "school building", "Schulgebäude") }),
        text: T("Okul binasının bir duvarı önünde dikdörtgen biçimli bir oyun alanı, {L} m uzunluğundaki şerit ile çevrilecektir. Bina tarafına şerit konmayacaktır. Alanın binaya dik kenarlarının uzunluğu x m'dir. " + SON[0],
          "In front of a wall of the school building, a rectangular play area will be marked off with a {L} m long tape. No tape goes along the building. The sides perpendicular to the building are x m long. " + SON[1],
          "Vor einer Wand des Schulgebäudes wird eine rechteckige Spielfläche mit einem {L} m langen Band abgegrenzt. An der Gebäudeseite kommt kein Band hin. Die Seiten senkrecht zum Gebäude sind x m lang. " + SON[2]) },
      { vars: alanVars({ k: { min: 8, max: 20 }, x0: { min: 3, max: 25 }, x1: { min: 2, max: 12 } }),
        figure: (v, f) => alanFig(f, v, { kenar: FC(f, "deniz", "sea", "Meer"), kesik: true }),
        text: T("Bir plajda deniz kenarında, çocuklar için dikdörtgen biçimli bir yüzme alanı şamandıralı ip ile ayrılacaktır. Kıyı tarafına ip konmayacak, öteki üç kenar için {L} m ip kullanılacaktır. Alanın kıyıya dik kenarlarının uzunluğu x m'dir. " + SON[0],
          "At a beach, a rectangular swimming area for children will be marked off with a rope and floats. No rope goes along the shore; {L} m of rope is used for the other three sides. The sides perpendicular to the shore are x m long. " + SON[1],
          "An einem Strand wird für Kinder ein rechteckiger Badebereich mit einer Leine mit Schwimmern abgegrenzt. Am Ufer kommt keine Leine hin, für die anderen drei Seiten werden {L} m verwendet. Die Seiten senkrecht zum Ufer sind x m lang. " + SON[2]) },
      { vars: alanVars({ k: { min: 4, max: 10 }, x0: { min: 2, max: 14 }, x1: { min: 2, max: 7 } }),
        figure: (v, f) => alanFig(f, v, { kenar: FC(f, "salon duvarı", "hall wall", "Hallenwand"), dolgu: true }),
        text: T("Bir fuarda salon duvarının önüne dikdörtgen biçimli bir stant alanı kurulacaktır. Duvar tarafı dışındaki üç kenar, toplam {L} m uzunluğunda bölme panelleriyle çevrilecektir. Standın duvara dik kenarlarının uzunluğu x m'dir. " + SON[0],
          "At a fair, a rectangular stand area will be set up in front of the hall wall. The three sides other than the wall side will be enclosed by partition panels {L} m long in total. The sides perpendicular to the wall are x m long. " + SON[1],
          "Auf einer Messe wird vor der Hallenwand eine rechteckige Standfläche aufgebaut. Die drei Seiten außer der Wandseite werden mit Trennwänden von insgesamt {L} m Länge umgeben. Die Seiten senkrecht zur Wand sind x m lang. " + SON[2]) },
    ],
  });

  // =====================================================================================
  // 2) Sıralama ve seçme: k kız, e erkek
  // =====================================================================================
  const grupVars = (o) => ({ ...o, n: "k + e" });
  add({
    id: "yazili-mat-siralama-secme", topic: "mat-olasilik", level: 2,
    skills: ["hesap", "gerekce"],
    parts: [
      { kind: "number", points: 2, answer: "n * (n - 1)",
        text: L3("Gruptan bir başkan ve bir başkan yardımcısı kaç farklı şekilde seçilebilir?", "In how many ways can a leader and a deputy leader be chosen from the group?", "Auf wie viele Arten können aus der Gruppe eine Leitung und eine Stellvertretung gewählt werden?"),
        solution: L3("Başkan {n}, yardımcı kalan {=n-1} kişiden: {n} · {=n-1} = {=n*(n-1)}.", "Leader from {n}, deputy from the remaining {=n-1}: {n} · {=n-1} = {=n*(n-1)}.", "Leitung aus {n}, Stellvertretung aus den übrigen {=n-1}: {n} · {=n-1} = {=n*(n-1)}.") },
      { kind: "number", points: 2, answer: "n * (n - 1) * (n - 2) / 6",
        text: L3("Gruptan 3 kişilik bir komisyon kaç farklı şekilde seçilebilir?", "In how many ways can a committee of 3 be chosen from the group?", "Auf wie viele Arten kann aus der Gruppe ein Ausschuss aus 3 Personen gewählt werden?"),
        partial: [{ points: 1, text: L3("Seçimde sıranın önemli olmadığını görüp kombinasyon kullanır.", "Sees that order does not matter and uses a combination.", "Erkennt, dass die Reihenfolge keine Rolle spielt, und nutzt eine Kombination.") }],
        solution: L3("C({n}, 3) = ({n} · {=n-1} · {=n-2}) / 6 = {=n*(n-1)*(n-2)/6}.", "C({n}, 3) = ({n} · {=n-1} · {=n-2}) / 6 = {=n*(n-1)*(n-2)/6}.", "C({n}, 3) = ({n} · {=n-1} · {=n-2}) / 6 = {=n*(n-1)*(n-2)/6}.") },
      { kind: "number", points: 2, answer: "k * (k - 1) / 2 * e",
        text: L3("Komisyonda 2 kız ve 1 erkek olacaksa kaç farklı seçim yapılabilir?", "How many different choices are there if the committee is to have 2 girls and 1 boy?", "Wie viele Möglichkeiten gibt es, wenn der Ausschuss aus 2 Mädchen und 1 Jungen bestehen soll?"),
        solution: L3("C({k}, 2) · C({e}, 1) = {=k*(k-1)/2} · {e} = {=k*(k-1)/2*e}.", "C({k}, 2) · C({e}, 1) = {=k*(k-1)/2} · {e} = {=k*(k-1)/2*e}.", "C({k}, 2) · C({e}, 1) = {=k*(k-1)/2} · {e} = {=k*(k-1)/2*e}.") },
      { kind: "number", points: 2, answer: "n * (n - 1) * (n - 2) / 6 - e * (e - 1) * (e - 2) / 6",
        text: L3("Komisyonda en az bir kız bulunan kaç farklı seçim yapılabilir?", "How many different choices have at least one girl on the committee?", "Bei wie vielen Möglichkeiten ist mindestens ein Mädchen im Ausschuss?"),
        partial: [{ points: 1, text: L3("Tüm seçimlerden yalnız erkeklerden oluşan seçimleri çıkarma fikrini kullanır.", "Uses the idea of subtracting the all-boy choices from all choices.", "Nutzt die Idee, die reinen Jungen-Ausschüsse von allen abzuziehen.") }],
        solution: L3("C({n}, 3) − C({e}, 3) = {=n*(n-1)*(n-2)/6} − {=e*(e-1)*(e-2)/6} = {=n*(n-1)*(n-2)/6-e*(e-1)*(e-2)/6}.", "C({n}, 3) − C({e}, 3) = {=n*(n-1)*(n-2)/6} − {=e*(e-1)*(e-2)/6} = {=n*(n-1)*(n-2)/6-e*(e-1)*(e-2)/6}.", "C({n}, 3) − C({e}, 3) = {=n*(n-1)*(n-2)/6} − {=e*(e-1)*(e-2)/6} = {=n*(n-1)*(n-2)/6-e*(e-1)*(e-2)/6}.") },
      { kind: "text",
        text: L3("Başkan ve yardımcı seçimi ile komisyon seçimi arasındaki farkı açıklayınız. 3 kişilik sıralı görev dağılımı (başkan, yardımcı, sekreter) sayısının 3 kişilik komisyon sayısıyla ilişkisini gösteriniz.", "Explain the difference between choosing a leader and deputy and choosing a committee. Show how the number of ordered 3-person role assignments (leader, deputy, secretary) relates to the number of 3-person committees.", "Erkläre den Unterschied zwischen der Wahl von Leitung und Stellvertretung und der Wahl eines Ausschusses. Zeige, wie die Anzahl geordneter Rollenverteilungen an 3 Personen (Leitung, Stellvertretung, Schriftführung) mit der Anzahl der 3er-Ausschüsse zusammenhängt."),
        model: L3("Başkan ve yardımcı seçiminde görevler farklı olduğu için sıra önemlidir; Ali başkan Ayşe yardımcı olunca, Ayşe başkan Ali yardımcı olunca farklı sonuç çıkar (permütasyon). Komisyonda görev farkı yoktur, aynı üç kişi hangi sırada seçilirse seçilsin aynı komisyondur (kombinasyon). Her komisyondaki 3 kişi görevlere 3! = 6 farklı biçimde dağıtılabilir; bu yüzden sıralı görev dağılımı sayısı P({n}, 3) = {=n*(n-1)*(n-2)} = 6 · C({n}, 3) = 6 · {=n*(n-1)*(n-2)/6} olur.", "Choosing a leader and deputy involves different roles, so order matters: Ali as leader with Ayşe as deputy differs from the reverse (permutation). A committee has no roles; the same three people form the same committee in any order (combination). The 3 people of each committee can be given the roles in 3! = 6 ways, so the number of ordered role assignments is P({n}, 3) = {=n*(n-1)*(n-2)} = 6 · C({n}, 3) = 6 · {=n*(n-1)*(n-2)/6}.", "Bei Leitung und Stellvertretung sind die Rollen verschieden, also zählt die Reihenfolge: Ali als Leitung mit Ayşe als Stellvertretung ist etwas anderes als umgekehrt (Permutation). Ein Ausschuss hat keine Rollen; dieselben drei Personen bilden in jeder Reihenfolge denselben Ausschuss (Kombination). Die 3 Personen jedes Ausschusses lassen sich auf 3! = 6 Arten auf die Rollen verteilen, also gilt P({n}, 3) = {=n*(n-1)*(n-2)} = 6 · C({n}, 3) = 6 · {=n*(n-1)*(n-2)/6}."),
        rubric: [
          { points: 1, text: L3("Görevler farklıysa sıranın önemli olduğunu (permütasyon) açıklar.", "Explains that order matters when the roles differ (permutation).", "Erklärt, dass bei verschiedenen Rollen die Reihenfolge zählt (Permutation).") },
          { points: 1, text: L3("Komisyonda sıranın önemsiz olduğunu (kombinasyon) açıklar.", "Explains that order does not matter for a committee (combination).", "Erklärt, dass bei einem Ausschuss die Reihenfolge egal ist (Kombination).") },
          { points: 1, text: L3("P({n}, 3) = 3! · C({n}, 3) ilişkisini sayılarla gösterir.", "Shows the relation P({n}, 3) = 3! · C({n}, 3) with numbers.", "Zeigt die Beziehung P({n}, 3) = 3! · C({n}, 3) mit Zahlen.") },
        ] },
    ],
    scenarios: [
      { vars: grupVars({ k: { min: 3, max: 7 }, e: { min: 3, max: 7 } }),
        text: T("Bir sınıfın bilim kulübünde {k} kız ve {e} erkek öğrenci vardır. Kulüp, yıl sonu sergisi için görevli seçecektir. " + SON[0],
          "A class science club has {k} girls and {e} boys. The club will choose people for the end-of-year exhibition. " + SON[1],
          "Im Naturwissenschafts-Club einer Klasse sind {k} Mädchen und {e} Jungen. Der Club wählt Verantwortliche für die Jahresausstellung. " + SON[2]) },
      { vars: grupVars({ k: { min: 4, max: 8 }, e: { min: 3, max: 6 } }),
        text: T("Bir okulun tiyatro kulübünde {k} kız ve {e} erkek öğrenci vardır. Kulüp, yeni oyunun hazırlığı için öğrenciler arasından seçim yapacaktır. " + SON[0],
          "A school drama club has {k} girls and {e} boys. The club will choose among the students to prepare the new play. " + SON[1],
          "Im Theaterclub einer Schule sind {k} Mädchen und {e} Jungen. Der Club wählt Schülerinnen und Schüler für die Vorbereitung des neuen Stücks aus. " + SON[2]) },
      { vars: grupVars({ k: { min: 3, max: 6 }, e: { min: 4, max: 8 } }),
        text: T("Bir mahallenin gönüllü gençlik grubunda {k} kız ve {e} erkek vardır. Grup, bir çevre temizliği etkinliğini yönetecek kişileri seçecektir. " + SON[0],
          "A neighbourhood youth volunteer group has {k} girls and {e} boys. The group will choose people to run a clean-up event. " + SON[1],
          "In einer freiwilligen Jugendgruppe eines Viertels sind {k} Mädchen und {e} Jungen. Die Gruppe wählt Personen, die eine Aufräumaktion leiten. " + SON[2]) },
      { vars: grupVars({ k: { min: 4, max: 7 }, e: { min: 4, max: 7 } }),
        text: T("Bir okulun öğrenci meclisi adaylığına {k} kız ve {e} erkek öğrenci başvurmuştur. Okul, başvuranlar arasından seçim yapacaktır. " + SON[0],
          "{k} girls and {e} boys have applied to stand for the school student council. The school will choose among the applicants. " + SON[1],
          "Für den Schülerrat haben sich {k} Mädchen und {e} Jungen beworben. Die Schule wählt unter den Bewerbungen aus. " + SON[2]) },
      { vars: grupVars({ k: { min: 3, max: 5 }, e: { min: 5, max: 9 } }),
        text: T("Bir satranç kulübünün okul turnuvası ekibinde {k} kız ve {e} erkek oyuncu vardır. Kulüp, turnuva hazırlığı için görevlendirme yapacaktır. " + SON[0],
          "A chess club's school tournament squad has {k} girls and {e} boys. The club will assign people to prepare the tournament. " + SON[1],
          "Im Turnierkader eines Schachclubs sind {k} Mädchen und {e} Jungen. Der Club teilt Personen für die Turniervorbereitung ein. " + SON[2]) },
    ],
  });

  // =====================================================================================
  // 3) Kosinüs teoremi (şekilli): iki kenar ve aradaki açı 60° ya da 120°; tam sayılı üçüncü kenar
  // =====================================================================================
  const v60 = (o) => ({ ...o, A0: "60", t: { values: [1, 2, 3, 4] }, b: "s * pick(t, 3, 5, 7, 8)", c: "s * pick(t, 8, 8, 15, 15)", a: "s * pick(t, 7, 7, 13, 13)" });
  const v120 = (o) => ({ ...o, A0: "120", t: { values: [1, 2, 3, 4] }, b: "s * pick(t, 3, 7, 5, 6)", c: "s * pick(t, 5, 8, 16, 10)", a: "s * pick(t, 7, 13, 19, 14)" });
  const kosFig = (f, v, o) => {
    const P = f.ucgenKenar(v.a, v.b, v.c);
    return f.geoSahne({
      noktalar: { ...P, ...(o.ek ? o.ek(P) : {}) },
      kenarlar: [["A", "B"], ["A", "C"], { s: ["B", "C"], kesik: o.kesik }],
      etiket: [{ s: ["A", "B"], et: f.n(v.c) + " " + o.birim, taraf: 1 }, { s: ["A", "C"], et: f.n(v.b) + " " + o.birim, taraf: -1 }, { s: ["B", "C"], et: "?", taraf: -1 }],
      acilar: [{ k: ["B", "A", "C"], et: v.A0 + "°" }],
      isaret: o.isaret || [],
      konum: o.konum || {},
      yazi: (o.yazi || []).map((y) => ({ ...y, p: y.p(P), cls: "mut" })),
    });
  };
  add({
    id: "yazili-mat-kosinus-teoremi", topic: "mat-trigonometri", level: 3,
    skills: ["hesap", "model", "gerekce"],
    parts: [
      { kind: "number", points: 3, answer: "a",
        text: L3("Şekilde soru işaretiyle gösterilen |BC| uzunluğu kaçtır?", "What is the length |BC| marked with a question mark in the figure?", "Wie lang ist die in der Abbildung mit einem Fragezeichen markierte Strecke |BC|?"),
        partial: [{ points: 1, text: L3("Kosinüs teoremini |BC|² = {b}² + {c}² − 2 · {b} · {c} · cos {A0}° biçiminde yazar.", "Writes the cosine rule as |BC|² = {b}² + {c}² − 2 · {b} · {c} · cos {A0}°.", "Schreibt den Kosinussatz als |BC|² = {b}² + {c}² − 2 · {b} · {c} · cos {A0}°.") }],
        solution: L3("cos {A0}° = {if:A0 == 60|1/2|−1/2}: |BC|² = {=b*b} + {=c*c} {if:A0 == 60|−|+} {=b*c} = {=a*a} ⇒ |BC| = {a}.", "cos {A0}° = {if:A0 == 60|1/2|−1/2}: |BC|² = {=b*b} + {=c*c} {if:A0 == 60|−|+} {=b*c} = {=a*a} ⇒ |BC| = {a}.", "cos {A0}° = {if:A0 == 60|1/2|−1/2}: |BC|² = {=b*b} + {=c*c} {if:A0 == 60|−|+} {=b*c} = {=a*a} ⇒ |BC| = {a}.") },
      { kind: "number", points: 1, answer: "a + b + c",
        text: L3("Üçgenin çevresi kaçtır?", "What is the perimeter of the triangle?", "Wie groß ist der Umfang des Dreiecks?"),
        solution: L3("{a} + {b} + {c} = {=a+b+c}.", "{a} + {b} + {c} = {=a+b+c}.", "{a} + {b} + {c} = {=a+b+c}.") },
      { kind: "number", points: 2, answer: "b * c / 4", kesir: true,
        text: L3("Üçgenin alanı m√3 biçiminde yazılırsa m kaçtır? (Kesir olarak yazabilirsiniz.)", "If the area of the triangle is written as m√3, what is m? (You may give a fraction.)", "Wenn man den Flächeninhalt als m√3 schreibt, wie groß ist m? (Ein Bruch ist erlaubt.)"),
        partial: [{ points: 1, text: L3("Alanı (1/2) · {b} · {c} · sin {A0}° biçiminde yazar.", "Writes the area as (1/2) · {b} · {c} · sin {A0}°.", "Schreibt den Flächeninhalt als (1/2) · {b} · {c} · sin {A0}°.") }],
        solution: L3("sin {A0}° = √3/2: alan = (1/2) · {b} · {c} · √3/2 = ({=b*c}/4)√3.", "sin {A0}° = √3/2: area = (1/2) · {b} · {c} · √3/2 = ({=b*c}/4)√3.", "sin {A0}° = √3/2: Fläche = (1/2) · {b} · {c} · √3/2 = ({=b*c}/4)√3.") },
      { kind: "select", points: 1, answer: "if(a >= b and a >= c, 1, if(b >= c, 2, 3))",
        options: [L3("A", "A", "A"), L3("B", "B", "B"), L3("C", "C", "C")],
        text: L3("Üçgenin en büyük açısı hangi köşededir?", "At which vertex is the largest angle of the triangle?", "An welcher Ecke liegt der größte Winkel des Dreiecks?"),
        solution: L3("En büyük açı en uzun kenarın karşısındadır; kenarlar |BC| = {a}, |AC| = {b}, |AB| = {c}.", "The largest angle is opposite the longest side; the sides are |BC| = {a}, |AC| = {b}, |AB| = {c}.", "Der größte Winkel liegt der längsten Seite gegenüber; die Seiten sind |BC| = {a}, |AC| = {b}, |AB| = {c}.") },
      { kind: "text",
        text: L3("Bu soruda |BC| uzunluğunu bulmak için Pisagor bağıntısı neden kullanılamaz? Kosinüs teoreminin, aradaki açı 90° olduğunda Pisagor bağıntısına dönüştüğünü gösteriniz.", "Why can the Pythagorean relation not be used here to find |BC|? Show that the cosine rule becomes the Pythagorean relation when the included angle is 90°.", "Warum lässt sich |BC| hier nicht mit dem Satz des Pythagoras bestimmen? Zeige, dass der Kosinussatz für einen eingeschlossenen Winkel von 90° in den Satz des Pythagoras übergeht."),
        model: L3("Pisagor bağıntısı yalnız dik üçgenlerde geçerlidir; buradaki üçgende A açısı {A0}° olduğu için üçgen dik değildir. Kosinüs teoremi |BC|² = |AB|² + |AC|² − 2 · |AB| · |AC| · cos A her üçgende geçerlidir. A = 90° olduğunda cos 90° = 0 olur ve son terim sıfırlanır: |BC|² = |AB|² + |AC|², yani Pisagor bağıntısı elde edilir.", "The Pythagorean relation holds only in right triangles; here angle A is {A0}°, so the triangle is not right-angled. The cosine rule |BC|² = |AB|² + |AC|² − 2 · |AB| · |AC| · cos A holds in every triangle. When A = 90°, cos 90° = 0 and the last term vanishes: |BC|² = |AB|² + |AC|², which is the Pythagorean relation.", "Der Satz des Pythagoras gilt nur in rechtwinkligen Dreiecken; hier ist der Winkel A gleich {A0}°, also ist das Dreieck nicht rechtwinklig. Der Kosinussatz |BC|² = |AB|² + |AC|² − 2 · |AB| · |AC| · cos A gilt in jedem Dreieck. Für A = 90° ist cos 90° = 0, der letzte Term fällt weg: |BC|² = |AB|² + |AC|², also der Satz des Pythagoras."),
        rubric: [
          { points: 1, text: L3("Pisagor bağıntısının yalnız dik üçgende geçerli olduğunu belirtir.", "States that the Pythagorean relation holds only in right triangles.", "Gibt an, dass der Satz des Pythagoras nur im rechtwinkligen Dreieck gilt.") },
          { points: 1, text: L3("Kosinüs teoremini genel biçimde doğru yazar.", "Writes the cosine rule correctly in general form.", "Schreibt den Kosinussatz allgemein richtig auf.") },
          { points: 1, text: L3("cos 90° = 0 ile Pisagor bağıntısına ulaşır.", "Uses cos 90° = 0 to arrive at the Pythagorean relation.", "Kommt mit cos 90° = 0 zum Satz des Pythagoras.") },
        ] },
    ],
    scenarios: [
      { vars: v60({ s: { values: [10, 20, 30] } }),
        figure: (v, f) => kosFig(f, v, { birim: "m", kesik: true, yazi: [{ p: (P) => [(P.B[0] + P.C[0]) / 2, -0.12 * v.a], et: FC(f, "yeni çit", "new fence", "neuer Zaun") }] }),
        text: T("Üçgen biçimli bir tarlanın A köşesinde birleşen iki kenarı {c} m ve {b} m uzunluğundadır ve bu kenarlar arasındaki açı {A0}°'dir. Tarlanın üçüncü kenarına yeni bir çit çekilecektir. " + SON[0],
          "Two sides of a triangular field meeting at corner A are {c} m and {b} m long, and the angle between them is {A0}°. A new fence will be built along the third side. " + SON[1],
          "Zwei Seiten eines dreieckigen Feldes, die sich in der Ecke A treffen, sind {c} m und {b} m lang; der Winkel zwischen ihnen beträgt {A0}°. An der dritten Seite wird ein neuer Zaun gebaut. " + SON[2]) },
      { vars: v120({ s: { values: [1, 2, 3] } }),
        figure: (v, f) => kosFig(f, v, { birim: "km", isaret: ["B", "C"], konum: { A: [0, -12] }, yazi: [{ p: (P) => [P.A[0], P.A[1] + 0.12 * v.a], et: FC(f, "liman", "port", "Hafen") }] }),
        text: T("İki tekne aynı anda A limanından ayrılıyor; aralarındaki açı {A0}° olan iki doğrultuda ilerliyorlar. Bir süre sonra teknelerden biri limandan {c} km, öteki {b} km uzaklıktadır. " + SON[0],
          "Two boats leave port A at the same time, travelling in two directions with an angle of {A0}° between them. After a while one boat is {c} km and the other {b} km from the port. " + SON[1],
          "Zwei Boote verlassen gleichzeitig den Hafen A und fahren in zwei Richtungen, die einen Winkel von {A0}° bilden. Nach einiger Zeit ist ein Boot {c} km, das andere {b} km vom Hafen entfernt. " + SON[2]) },
      { vars: v60({ s: { values: [2, 4, 5] } }),
        figure: (v, f) => kosFig(f, v, { birim: "dm", isaret: ["A"], yazi: [{ p: (P) => [P.A[0] - 0.3 * v.a, P.A[1] + 0.05 * v.a], et: FC(f, "menteşe", "hinge", "Gelenk") }] }),
        text: T("Bir pergelin kolları gibi A noktasındaki menteşeden açılabilen iki çubuktan biri {c} dm, öteki {b} dm uzunluğundadır. Çubuklar arasındaki açı {A0}° yapılıp uçları bir iple birleştiriliyor. " + SON[0],
          "Two rods hinged at point A, like the legs of a compass, are {c} dm and {b} dm long. The angle between them is set to {A0}° and their ends are joined with a string. " + SON[1],
          "Zwei Stäbe, die wie die Schenkel eines Zirkels im Gelenk A verbunden sind, sind {c} dm und {b} dm lang. Der Winkel zwischen ihnen wird auf {A0}° eingestellt und ihre Enden werden mit einer Schnur verbunden. " + SON[2]) },
      { vars: v120({ s: { values: [10, 20] } }),
        figure: (v, f) => kosFig(f, v, { birim: "m", kesik: true, isaret: ["B", "C"], yazi: [{ p: (P) => [(P.B[0] + P.C[0]) / 2, -0.12 * v.a], et: FC(f, "yeni yol", "new path", "neuer Weg") }] }),
        text: T("Bir kamp alanında A noktasındaki çeşmeden iki çadıra giden düz patikaların uzunlukları {c} m ve {b} m'dir; patikalar arasındaki açı {A0}°'dir. İki çadır arasına doğrudan yeni bir yol yapılacaktır. " + SON[0],
          "At a campsite, the straight paths from the fountain at A to two tents are {c} m and {b} m long, with an angle of {A0}° between them. A new direct path will be built between the two tents. " + SON[1],
          "Auf einem Campingplatz führen vom Brunnen A gerade Pfade von {c} m und {b} m Länge zu zwei Zelten; der Winkel zwischen ihnen beträgt {A0}°. Zwischen den Zelten wird ein direkter Weg angelegt. " + SON[2]) },
      { vars: v60({ s: { values: [100, 200] } }),
        figure: (v, f) => kosFig(f, v, { birim: "m", isaret: ["A", "B", "C"], konum: { A: [0, -12] }, yazi: [{ p: (P) => [P.A[0], P.A[1] + 0.12 * v.a], et: FC(f, "gözlem kulesi", "lookout tower", "Aussichtsturm") }] }),
        text: T("Bir gözlem kulesinden (A) bakan bir gözlemci, iki ağaca olan uzaklıkları {c} m ve {b} m olarak ölçüyor; kuleden iki ağaca bakan doğrultular arasındaki açı {A0}°'dir. " + SON[0],
          "An observer on a lookout tower (A) measures the distances to two trees as {c} m and {b} m; the angle between the lines of sight to the two trees is {A0}°. " + SON[1],
          "Eine Beobachterin auf einem Aussichtsturm (A) misst die Entfernungen zu zwei Bäumen mit {c} m und {b} m; der Winkel zwischen den beiden Blickrichtungen beträgt {A0}°. " + SON[2]) },
    ],
  });

  // =====================================================================================
  // 4) Analitik düzlem (şekilli): uzaklık, eğim, iç bölen nokta, paralel doğru
  // =====================================================================================
  const anaVars = (o) => ({ ...o, t: { values: [1, 2] }, dx: "pick(t, 9, 12)", dy: "sg * pick(t, 12, 9)", x2: "x1 + dx", y2: "y1 + dy", m: "dy / dx" });
  const anaFig = (f, v, o) => {
    const Px = v.x1 + v.dx / 3, Py = v.y1 + v.dy / 3;
    const xs = [v.x1, v.x2, v.cx, 0], ys = [v.y1, v.y2, v.cy, 0];
    return f.geoSahne({
      noktalar: { A: [v.x1, v.y1], B: [v.x2, v.y2], C: [v.cx, v.cy], ...(o.P ? { P: [Px, Py] } : {}) },
      kenarlar: [{ s: ["A", "B"], kesik: o.kesik }],
      isaret: ["A", "B", "C", ...(o.P ? ["P"] : [])],
      eksen: { xmin: Math.min(...xs) - 2, xmax: Math.max(...xs) + 2, ymin: Math.min(...ys) - 2, ymax: Math.max(...ys) + 2 },
      yazi: o.yazi ? [{ p: [v.x1, v.y1 + (v.dy > 0 ? -2.2 : 2.2)], et: o.yazi, cls: "mut" }] : [],
      konum: o.P ? { P: [10, -13] } : {},
      w: 320, h: 240,
    });
  };
  add({
    id: "yazili-mat-analitik-harita", topic: "mat-analitik", level: 2,
    skills: ["hesap", "model", "gerekce"],
    where: ["abs(cy - y1 - m * (cx - x1)) >= 3", "cx != x1", "cx != x2", "abs(cx) >= 2", "abs(x2) >= 2", "abs(y2) >= 2", "abs(x1 + dx / 3) >= 2", "abs(y1 + dy / 3) >= 2"],
    parts: [
      { kind: "number", points: 2, answer: "sqrt(dx * dx + dy * dy)",
        text: L3("|AB| uzunluğu kaç birimdir?", "How many units long is |AB|?", "Wie viele Einheiten lang ist |AB|?"),
        solution: L3("|AB| = √(({x2} − {x1})² + ({y2} − {y1})²) = √({=dx*dx} + {=dy*dy}) = {=sqrt(dx*dx+dy*dy)}.", "|AB| = √(({x2} − {x1})² + ({y2} − {y1})²) = √({=dx*dx} + {=dy*dy}) = {=sqrt(dx*dx+dy*dy)}.", "|AB| = √(({x2} − {x1})² + ({y2} − {y1})²) = √({=dx*dx} + {=dy*dy}) = {=sqrt(dx*dx+dy*dy)}.") },
      { kind: "number", points: 2, answer: "m", kesir: true,
        text: L3("AB doğrusunun eğimi kaçtır? (Kesir olarak yazabilirsiniz.)", "What is the slope of line AB? (You may give a fraction.)", "Wie groß ist die Steigung der Geraden AB? (Ein Bruch ist erlaubt.)"),
        solution: L3("m = ({y2} − {y1}) / ({x2} − {x1}) = {dy}/{dx}.", "m = ({y2} − {y1}) / ({x2} − {x1}) = {dy}/{dx}.", "m = ({y2} − {y1}) / ({x2} − {x1}) = {dy}/{dx}.") },
      { kind: "number", points: 2, answer: "x1 + dx / 3",
        text: L3("[AB] üzerinde |AP| / |PB| = 1/2 olan P noktasının apsisi (x koordinatı) kaçtır?", "P lies on [AB] with |AP| / |PB| = 1/2. What is the x-coordinate of P?", "P liegt auf [AB] mit |AP| / |PB| = 1/2. Wie groß ist die x-Koordinate von P?"),
        partial: [{ points: 1, text: L3("P'nin A'dan B'ye giden yolun üçte birinde olduğunu belirler.", "Sees that P is one third of the way from A to B.", "Erkennt, dass P ein Drittel des Weges von A nach B liegt.") }],
        solution: L3("x = {x1} + ({x2} − {x1}) / 3 = {x1} + {=dx/3} = {=x1+dx/3}.", "x = {x1} + ({x2} − {x1}) / 3 = {x1} + {=dx/3} = {=x1+dx/3}.", "x = {x1} + ({x2} − {x1}) / 3 = {x1} + {=dx/3} = {=x1+dx/3}.") },
      { kind: "number", points: 2, answer: "y1 + dy / 3",
        text: L3("P noktasının ordinatı (y koordinatı) kaçtır?", "What is the y-coordinate of P?", "Wie groß ist die y-Koordinate von P?"),
        solution: L3("y = {y1} + ({y2} − {y1}) / 3 = {y1} + ({=dy/3}) = {=y1+dy/3}.", "y = {y1} + ({y2} − {y1}) / 3 = {y1} + ({=dy/3}) = {=y1+dy/3}.", "y = {y1} + ({y2} − {y1}) / 3 = {y1} + ({=dy/3}) = {=y1+dy/3}.") },
      { kind: "text",
        text: L3("C noktasından geçen ve AB doğrusuna paralel olan doğrunun denklemini yazınız. Bu doğrunun AB doğrusunu neden hiç kesmeyeceğini açıklayınız.", "Write the equation of the line through C parallel to line AB. Explain why this line never meets line AB.", "Schreibe die Gleichung der Geraden durch C, die parallel zu AB ist. Erkläre, warum diese Gerade die Gerade AB nie schneidet."),
        model: L3("Paralel doğruların eğimleri eşittir, bu yüzden doğrunun eğimi {dy}/{dx} olur. C({cx}, {cy}) noktasından geçtiği için denklemi y − ({cy}) = ({dy}/{dx})(x − ({cx})) biçimindedir. C noktası AB doğrusu üzerinde olmadığı için iki doğru farklıdır; eğimleri aynı olduğu için aralarındaki dikey uzaklık her yerde aynı kalır ve doğrular hiç kesişmez.", "Parallel lines have equal slopes, so the slope is {dy}/{dx}. As the line passes through C({cx}, {cy}), its equation is y − ({cy}) = ({dy}/{dx})(x − ({cx})). C is not on line AB, so the two lines are different; with the same slope the vertical gap between them is the same everywhere, so they never meet.", "Parallele Geraden haben gleiche Steigungen, also ist die Steigung {dy}/{dx}. Da die Gerade durch C({cx}, {cy}) geht, lautet ihre Gleichung y − ({cy}) = ({dy}/{dx})(x − ({cx})). C liegt nicht auf AB, also sind die Geraden verschieden; bei gleicher Steigung bleibt der senkrechte Abstand überall gleich, und sie schneiden sich nie."),
        rubric: [
          { points: 1, text: L3("Paralel doğruların eğimlerinin eşit olduğunu kullanır.", "Uses the fact that parallel lines have equal slopes.", "Nutzt, dass parallele Geraden gleiche Steigungen haben.") },
          { points: 1, text: L3("Denklemi C noktasını kullanarak doğru yazar.", "Writes the equation correctly using point C.", "Schreibt die Gleichung mit dem Punkt C richtig auf.") },
          { points: 1, text: L3("Eğimleri eşit ve farklı iki doğrunun kesişmediğini açıklar.", "Explains that two different lines with equal slopes do not meet.", "Erklärt, dass zwei verschiedene Geraden mit gleicher Steigung sich nicht schneiden.") },
        ] },
    ],
    scenarios: [
      { vars: anaVars({ sg: "1", x1: { min: -8, max: -2 }, y1: { min: -7, max: -3 }, cx: { min: -6, max: 6 }, cy: { min: 4, max: 9 } }),
        figure: (v, f) => anaFig(f, v, { yazi: FC(f, "köy", "village", "Dorf") }),
        text: T("Bir haritada A ve B köyleri, kilometre ölçekli bir koordinat sisteminde A({x1}, {y1}) ve B({x2}, {y2}) noktalarındadır. İki köy arasına düz bir yol yapılacak, yol üzerinde A'ya daha yakın bir P noktasına durak konacaktır. C({cx}, {cy}) noktasında bir kasaba vardır. " + SON[0],
          "On a map with a coordinate system in kilometres, villages A and B are at A({x1}, {y1}) and B({x2}, {y2}). A straight road will join them, with a stop at a point P on the road nearer to A. There is a town at C({cx}, {cy}). " + SON[1],
          "Auf einer Karte mit Koordinatensystem in Kilometern liegen die Dörfer A und B bei A({x1}, {y1}) und B({x2}, {y2}). Eine gerade Straße soll sie verbinden, mit einer Haltestelle P näher bei A. Bei C({cx}, {cy}) liegt eine Kleinstadt. " + SON[2]) },
      { vars: anaVars({ sg: "-1", x1: { min: -8, max: -2 }, y1: { min: 3, max: 7 }, cx: { min: -6, max: 6 }, cy: { min: -9, max: -4 } }),
        figure: (v, f) => anaFig(f, v, { P: true }),
        text: T("Bir bilgisayar oyununda karakter, ekran koordinatlarında A({x1}, {y1}) noktasından B({x2}, {y2}) noktasına doğru bir çizgi boyunca hareket ediyor. Yolun bir noktasında (P) bir hazine sandığı duruyor. Ekranda C({cx}, {cy}) noktasında bir kapı vardır. " + SON[0],
          "In a computer game a character moves along a straight line from A({x1}, {y1}) to B({x2}, {y2}) in screen coordinates. A treasure chest stands at a point P on the way. There is a door at C({cx}, {cy}) on the screen. " + SON[1],
          "In einem Computerspiel bewegt sich eine Figur in Bildschirmkoordinaten geradlinig von A({x1}, {y1}) nach B({x2}, {y2}). An einem Punkt P auf dem Weg steht eine Schatztruhe. Bei C({cx}, {cy}) ist eine Tür. " + SON[2]) },
      { vars: anaVars({ sg: "1", x1: { min: -7, max: -1 }, y1: { min: -8, max: -4 }, cx: { min: -5, max: 7 }, cy: { min: 3, max: 8 } }),
        figure: (v, f) => anaFig(f, v, { kesik: true, yazi: FC(f, "giriş", "entrance", "Eingang") }),
        text: T("Bir parkın planında giriş kapısı A({x1}, {y1}), havuz B({x2}, {y2}) noktasındadır (birimler on metredir). Kapıdan havuza düz bir yürüyüş yolu yapılacak, yolun P noktasına bir bank konacaktır. Planda C({cx}, {cy}) noktasında bir oyun alanı vardır. " + SON[0],
          "On a park plan, the entrance gate is at A({x1}, {y1}) and the pond at B({x2}, {y2}) (units are tens of metres). A straight footpath will run from the gate to the pond, with a bench at a point P on it. There is a playground at C({cx}, {cy}). " + SON[1],
          "Auf einem Parkplan liegt das Eingangstor bei A({x1}, {y1}) und der Teich bei B({x2}, {y2}) (Einheiten: zehn Meter). Ein gerader Fußweg führt vom Tor zum Teich, an einem Punkt P steht eine Bank. Bei C({cx}, {cy}) ist ein Spielplatz. " + SON[2]) },
      { vars: anaVars({ sg: "-1", x1: { min: -7, max: -1 }, y1: { min: 4, max: 8 }, cx: { min: -5, max: 7 }, cy: { min: -8, max: -3 } }),
        figure: (v, f) => anaFig(f, v, { kesik: true, P: true }),
        text: T("Bir insansız hava aracı, kilometre ölçekli bir koordinat sisteminde A({x1}, {y1}) noktasından B({x2}, {y2}) noktasına düz bir rota izliyor. Rotanın P noktasında fotoğraf çekecektir. Yerdeki bir istasyon C({cx}, {cy}) noktasındadır. " + SON[0],
          "A drone flies a straight route from A({x1}, {y1}) to B({x2}, {y2}) in a coordinate system in kilometres. It will take a photo at a point P on the route. A ground station is at C({cx}, {cy}). " + SON[1],
          "Eine Drohne fliegt in einem Koordinatensystem in Kilometern eine gerade Route von A({x1}, {y1}) nach B({x2}, {y2}). An einem Punkt P der Route macht sie ein Foto. Eine Bodenstation liegt bei C({cx}, {cy}). " + SON[2]) },
      { vars: anaVars({ sg: "1", x1: { min: -9, max: -3 }, y1: { min: -6, max: -2 }, cx: { min: -7, max: 5 }, cy: { min: 5, max: 10 } }),
        figure: (v, f) => anaFig(f, v, { yazi: FC(f, "fener", "lighthouse", "Leuchtturm") }),
        text: T("Bir deniz haritasında fener A({x1}, {y1}), şamandıra B({x2}, {y2}) noktasındadır (birimler deniz milidir). Fenerden şamandıraya düz bir kablo döşenecek, kablonun P noktasına bir ölçüm cihazı bağlanacaktır. C({cx}, {cy}) noktasında bir ada vardır. " + SON[0],
          "On a sea chart, a lighthouse is at A({x1}, {y1}) and a buoy at B({x2}, {y2}) (units are nautical miles). A straight cable will be laid from the lighthouse to the buoy, with a measuring device at a point P on it. There is an island at C({cx}, {cy}). " + SON[1],
          "Auf einer Seekarte liegt ein Leuchtturm bei A({x1}, {y1}) und eine Boje bei B({x2}, {y2}) (Einheiten: Seemeilen). Vom Leuchtturm zur Boje wird ein gerades Kabel verlegt, an einem Punkt P hängt ein Messgerät. Bei C({cx}, {cy}) liegt eine Insel. " + SON[2]) },
    ],
  });

  // =====================================================================================
  // 5) EBOB ve EKOK: dikdörtgeni eş karelere bölme, eş dikdörtgenlerle kare oluşturma, çevreye eşit aralıklı işaret
  // =====================================================================================
  const ebobVars = (o) => ({ ...o, t: { min: 1, max: 10 }, p: "pick(t, 2, 2, 3, 3, 4, 2, 3, 5, 4, 5)", q: "pick(t, 3, 5, 4, 5, 5, 7, 7, 6, 7, 7)", a: "g * p", b: "g * q" });
  add({
    id: "yazili-mat-ebob-ekok", topic: "mat-sayilar", level: 2,
    skills: ["hesap", "model", "gerekce"],
    parts: [
      { kind: "number", points: 2, answer: "g",
        text: L3("{a} × {b} boyutlarındaki dikdörtgen, artık kalmadan en büyük eş karelere bölünürse bir karenin kenar uzunluğu kaç olur?", "If the {a} × {b} rectangle is divided without waste into the largest possible equal squares, what is the side of one square?", "Wird das Rechteck {a} × {b} ohne Rest in möglichst große gleiche Quadrate geteilt, wie lang ist eine Quadratseite?"),
        partial: [{ points: 1, text: L3("Kare kenarının {a} ve {b} sayılarının ortak böleni olması gerektiğini belirtir.", "States that the square's side must be a common divisor of {a} and {b}.", "Gibt an, dass die Quadratseite ein gemeinsamer Teiler von {a} und {b} sein muss.") }],
        solution: L3("EBOB({a}, {b}) = {g}.", "gcd({a}, {b}) = {g}.", "ggT({a}, {b}) = {g}.") },
      { kind: "number", points: 2, answer: "p * q",
        text: L3("Bu durumda kaç kare elde edilir?", "How many squares are obtained then?", "Wie viele Quadrate erhält man dann?"),
        solution: L3("({a} / {g}) · ({b} / {g}) = {p} · {q} = {=p*q}.", "({a} / {g}) · ({b} / {g}) = {p} · {q} = {=p*q}.", "({a} / {g}) · ({b} / {g}) = {p} · {q} = {=p*q}.") },
      { kind: "number", points: 2, answer: "g * p * q",
        text: L3("Aynı {a} × {b} dikdörtgenlerden aynı yönde yan yana ve alt alta dizilerek boşluksuz bir kare oluşturulacaktır. Oluşturulabilecek en küçük karenin kenar uzunluğu kaçtır?", "Copies of the same {a} × {b} rectangle are placed side by side and one below another, all the same way round, to form a square without gaps. What is the side of the smallest such square?", "Gleiche Rechtecke {a} × {b} werden gleich ausgerichtet neben- und untereinander zu einem lückenlosen Quadrat gelegt. Wie lang ist die Seite des kleinsten solchen Quadrats?"),
        partial: [{ points: 1, text: L3("Kare kenarının {a} ve {b} sayılarının ortak katı olması gerektiğini belirtir.", "States that the square's side must be a common multiple of {a} and {b}.", "Gibt an, dass die Quadratseite ein gemeinsames Vielfaches von {a} und {b} sein muss.") }],
        solution: L3("EKOK({a}, {b}) = {=g*p*q}.", "lcm({a}, {b}) = {=g*p*q}.", "kgV({a}, {b}) = {=g*p*q}.") },
      { kind: "number", points: 2, answer: "2 * (p + q)",
        text: L3("İlk dikdörtgenin çevresine, dört köşeye de gelecek biçimde ve aralıklar mümkün olan en büyük tam sayı olacak şekilde eşit aralıklarla işaret konacaktır. Kaç işaret gerekir?", "Marks are to be placed around the first rectangle at equal gaps, with a mark at each of the four corners and the gap as large a whole number as possible. How many marks are needed?", "Um das erste Rechteck sollen in gleichen Abständen Markierungen gesetzt werden, an allen vier Ecken eine und mit einem möglichst großen ganzzahligen Abstand. Wie viele Markierungen braucht man?"),
        partial: [{ points: 1, text: L3("Aralığın EBOB({a}, {b}) = {g} olduğunu bulur.", "Finds that the gap is gcd({a}, {b}) = {g}.", "Findet, dass der Abstand ggT({a}, {b}) = {g} ist.") }],
        solution: L3("Çevre 2 · ({a} + {b}) = {=2*(a+b)}; kapalı çizgide işaret sayısı = aralık sayısı = {=2*(a+b)} / {g} = {=2*(p+q)}.", "Perimeter 2 · ({a} + {b}) = {=2*(a+b)}; on a closed path the number of marks equals the number of gaps: {=2*(a+b)} / {g} = {=2*(p+q)}.", "Umfang 2 · ({a} + {b}) = {=2*(a+b)}; auf einem geschlossenen Weg gibt es so viele Markierungen wie Abstände: {=2*(a+b)} / {g} = {=2*(p+q)}.") },
      { kind: "text",
        text: L3("Birinci soruda EBOB'un, üçüncü soruda EKOK'un kullanılmasının nedenini açıklayınız. {a} ve {b} sayılarını asal çarpanlarına ayırarak bu iki değeri nasıl bulduğunuzu gösteriniz.", "Explain why the gcd is used in the first question and the lcm in the third. Show how you find both values by writing {a} and {b} as products of primes.", "Erkläre, warum in der ersten Frage der ggT und in der dritten das kgV verwendet wird. Zeige, wie du beide Werte über die Primfaktorzerlegung von {a} und {b} findest."),
        model: L3("Dikdörtgeni eş karelere bölerken karenin kenarı iki kenar uzunluğunu da tam bölmelidir; en büyük kare istendiği için en büyük ortak bölen (EBOB) alınır. Dikdörtgenlerle kare oluştururken karenin kenarı iki kenar uzunluğunun da tam katı olmalıdır; en küçük kare istendiği için en küçük ortak kat (EKOK) alınır. Asal çarpanlara ayırmada EBOB için ortak çarpanların en küçük üslüleri, EKOK için bütün çarpanların en büyük üslüleri çarpılır: EBOB = {g}, EKOK = {=g*p*q}. Ayrıca EBOB · EKOK = {a} · {b} = {=a*b} olur.", "When cutting the rectangle into equal squares, the square's side must divide both side lengths exactly; since the largest square is wanted, the greatest common divisor (gcd) is taken. When building a square from rectangles, its side must be a multiple of both side lengths; since the smallest square is wanted, the least common multiple (lcm) is taken. With prime factorisations, the gcd multiplies the common primes with their smallest powers and the lcm all primes with their largest powers: gcd = {g}, lcm = {=g*p*q}. Also gcd · lcm = {a} · {b} = {=a*b}.", "Beim Zerlegen in gleiche Quadrate muss die Quadratseite beide Seitenlängen teilen; da das größte Quadrat gesucht ist, nimmt man den größten gemeinsamen Teiler (ggT). Beim Zusammensetzen zu einem Quadrat muss dessen Seite ein Vielfaches beider Seitenlängen sein; da das kleinste gesucht ist, nimmt man das kleinste gemeinsame Vielfache (kgV). Mit Primfaktorzerlegungen multipliziert man für den ggT die gemeinsamen Primfaktoren mit den kleinsten Exponenten, für das kgV alle mit den größten: ggT = {g}, kgV = {=g*p*q}. Außerdem gilt ggT · kgV = {a} · {b} = {=a*b}."),
        rubric: [
          { points: 1, text: L3("Bölmede ortak bölen, en büyük kare için EBOB gerektiğini açıklar.", "Explains that cutting needs a common divisor, and the largest square the gcd.", "Erklärt, dass Zerlegen einen gemeinsamen Teiler und das größte Quadrat den ggT braucht.") },
          { points: 1, text: L3("Oluşturmada ortak kat, en küçük kare için EKOK gerektiğini açıklar.", "Explains that building needs a common multiple, and the smallest square the lcm.", "Erklärt, dass Zusammensetzen ein gemeinsames Vielfaches und das kleinste Quadrat das kgV braucht.") },
          { points: 1, text: L3("Asal çarpanlara ayırarak EBOB ve EKOK'u doğru bulur.", "Finds the gcd and lcm correctly from prime factorisations.", "Bestimmt ggT und kgV über die Primfaktorzerlegung richtig.") },
        ] },
    ],
    scenarios: [
      { vars: ebobVars({ g: { values: [6, 8, 10, 12, 15] } }),
        text: T("Bir odanın zemini {a} cm × {b} cm boyutlarında dikdörtgen biçimli bir parçadır. Bir usta bu ölçülerle çeşitli döşeme hesapları yapıyor (uzunluklar santimetre cinsindendir). " + SON[0],
          "A floor area is a {a} cm × {b} cm rectangle. A tiler makes several layout calculations with these measurements (lengths in centimetres). " + SON[1],
          "Eine Bodenfläche ist ein Rechteck von {a} cm × {b} cm. Ein Fliesenleger stellt mit diesen Maßen einige Berechnungen an (Längen in Zentimetern). " + SON[2]) },
      { vars: ebobVars({ g: { values: [3, 4, 5, 6] } }),
        text: T("Dikdörtgen biçimli bir bahçe {a} m × {b} m boyutlarındadır. Bahçe sahibi, bahçeyi eş karelere ayırmayı ve çevresine fidan dikmeyi planlıyor (uzunluklar metre cinsindendir; işaretler fidanı gösterir). " + SON[0],
          "A rectangular garden measures {a} m × {b} m. The owner plans to divide it into equal squares and to plant saplings around it (lengths in metres; the marks are saplings). " + SON[1],
          "Ein rechteckiger Garten misst {a} m × {b} m. Die Besitzerin will ihn in gleiche Quadrate teilen und ringsum Bäumchen pflanzen (Längen in Metern; die Markierungen sind Bäumchen). " + SON[2]) },
      { vars: ebobVars({ g: { values: [4, 6, 8, 9] } }),
        text: T("Bir terzi, {a} cm × {b} cm boyutlarında dikdörtgen biçimli bir kumaş parçasıyla çalışıyor. Kumaşı kesme ve parçaları birleştirme hesapları yapıyor (uzunluklar santimetre cinsindendir; işaretler düğmeyi gösterir). " + SON[0],
          "A tailor works with a rectangular piece of cloth measuring {a} cm × {b} cm and calculates how to cut it and join pieces (lengths in centimetres; the marks are buttons). " + SON[1],
          "Ein Schneider arbeitet mit einem rechteckigen Stoffstück von {a} cm × {b} cm und rechnet aus, wie er zuschneidet und Stücke zusammensetzt (Längen in Zentimetern; die Markierungen sind Knöpfe). " + SON[2]) },
      { vars: ebobVars({ g: { values: [10, 20, 25, 30] } }),
        text: T("Bir tarla {a} m × {b} m boyutlarında dikdörtgen biçimlidir. Çiftçi, tarlayı eş parsellere ayırmayı ve çevresine eşit aralıklarla direk dikmeyi düşünüyor (uzunluklar metre cinsindendir; işaretler direği gösterir). " + SON[0],
          "A field is a {a} m × {b} m rectangle. The farmer wants to divide it into equal plots and set posts at equal gaps around it (lengths in metres; the marks are posts). " + SON[1],
          "Ein Feld ist ein Rechteck von {a} m × {b} m. Der Landwirt will es in gleiche Parzellen teilen und ringsum in gleichen Abständen Pfosten setzen (Längen in Metern; die Markierungen sind Pfosten). " + SON[2]) },
      { vars: ebobVars({ g: { values: [2, 3, 4, 5] } }),
        text: T("Bir duvar panosu {a} dm × {b} dm boyutlarında dikdörtgen biçimlidir. Öğrenciler panoyu eş karelere ayırıp kenarına eşit aralıklarla raptiye takacaklardır (uzunluklar desimetre cinsindendir; işaretler raptiyeyi gösterir). " + SON[0],
          "A wall board is a {a} dm × {b} dm rectangle. Students will divide it into equal squares and put drawing pins at equal gaps around its edge (lengths in decimetres; the marks are pins). " + SON[1],
          "Eine Pinnwand ist ein Rechteck von {a} dm × {b} dm. Die Klasse teilt sie in gleiche Quadrate und steckt am Rand in gleichen Abständen Reißzwecken ein (Längen in Dezimetern; die Markierungen sind Reißzwecken). " + SON[2]) },
    ],
  });
})();
