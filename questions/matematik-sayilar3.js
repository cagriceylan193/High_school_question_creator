// MATEMATİK · TYT temel matematik — Sayılar 3 (basamak, faktöriyel) ve oran-orantı 2 (#214).
// Her kalıp kendi ailesidir; 5 kurgu. Maarif sınıfı questions/_mufredat-matematik.js'te (0 = yalnız TYT).
// Tüm metinler bu proje için özgün olarak yazılmıştır. Cevaplar kodla hesaplanır;
// tools/solvers-matematik-sayilar3.js bağımsız olarak (sayıları yazıp rakamlarını sayarak, çarpımları BigInt ile kurarak) yeniden hesaplar.
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const add = (topic) => (t) => QB.add({ subject: "matematik", topic, grade: 9, celdiriciIsaret: true, ...t });
  const addS = add("mat-sayilar"), addP = add("mat-problemler");
  const distinct = (exprs) => {
    const out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(1000000 * (${exprs[i]})) != round(1000000 * (${exprs[j]}))`);
    return out;
  };
  const ANS = ["x", "d1", "d2", "d3", "d4"];
  const POS = ANS.map((v) => `${v} > 0`);

  // ---------- 1) Kolay: sayı basamakları ----------
  addS({
    id: "mat-tyt-sayi-basamaklari", level: 1,
    vars: { d: { min: 1, max: 8 }, x: "9 * d", d1: "11 * d", d2: "10 * d", d3: "d", d4: "9 * d + 9" },
    where: [...POS, ...distinct(ANS)],
    answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "Rakamları arasındaki fark {d} olan iki basamaklı bir sayıdan, rakamlarının yeri değiştirilerek elde edilen daha küçük sayı çıkarılıyor. Sonuç kaçtır?",
      "The digits of a two-digit number differ by {d}. The smaller number made by swapping its digits is subtracted from it. What is the result?",
      "Die Ziffern einer zweistelligen Zahl unterscheiden sich um {d}. Von ihr wird die kleinere Zahl abgezogen, die durch Vertauschen der Ziffern entsteht. Was ergibt sich?"),
    steps: {
      tr: ["Sayı AB = 10A + B, ters çevrilmişi BA = 10B + A (A büyük rakam).", "AB − BA = 9A − 9B = 9 · (A − B).", "9 · {d} = {x}. (Sonuç rakamların kendisine değil, yalnız farkına bağlıdır.)"],
      en: ["The number is AB = 10A + B and the swapped one BA = 10B + A (A the larger digit).", "AB − BA = 9A − 9B = 9 · (A − B).", "9 · {d} = {x}. (The result depends only on the difference of the digits.)"],
      de: ["Die Zahl ist AB = 10A + B, die vertauschte BA = 10B + A (A die größere Ziffer).", "AB − BA = 9A − 9B = 9 · (A − B).", "9 · {d} = {x}. (Das Ergebnis hängt nur vom Ziffernunterschied ab.)"],
    },
    // Kurgular: ters sayı farkı, ters sayı toplamı, rakamları farklı en büyük sayı, yazımda kullanılan rakam sayısı, basamak değeri
    scenarios: [
      {},
      { vars: { s: { min: 3, max: 17 }, x: "11 * s", d1: "9 * s", d2: "10 * s", d3: "2 * s", d4: "11 * s + 11" },
        where: [...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Rakamları toplamı {s} olan iki basamaklı bir sayı ile rakamlarının yeri değiştirilerek elde edilen sayı toplanıyor. Toplam kaçtır?",
          "A two-digit number has digit sum {s}. It is added to the number made by swapping its digits. What is the sum?",
          "Eine zweistellige Zahl hat die Quersumme {s}. Sie wird zur Zahl mit vertauschten Ziffern addiert. Wie groß ist die Summe?"),
        steps: {
          tr: ["AB + BA = (10A + B) + (10B + A).", "= 11A + 11B = 11 · (A + B).", "11 · {s} = {x}."],
          en: ["AB + BA = (10A + B) + (10B + A).", "= 11A + 11B = 11 · (A + B).", "11 · {s} = {x}."],
          de: ["AB + BA = (10A + B) + (10B + A).", "= 11A + 11B = 11 · (A + B).", "11 · {s} = {x}."],
        } },
      { vars: { k: { min: 1, max: 9 }, x: "if(k == 9, 987, if(k == 8, 897, 100 * k + 98))", d1: "100 * k + 99", d2: "if(k == 9, 989, if(k == 8, 889, 100 * k + 89))", d3: "if(k == 9, 998, if(k == 8, 898, 100 * k + 97))", d4: "100 * k + 12 + if(k == 1, 11, 0)" },
        where: [...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Rakamları birbirinden farklı ve yüzler basamağı {k} olan en büyük üç basamaklı sayı kaçtır?",
          "What is the greatest three-digit number with all different digits whose hundreds digit is {k}?",
          "Welches ist die größte dreistellige Zahl mit lauter verschiedenen Ziffern und der Hunderterziffer {k}?"),
        steps: {
          tr: ["Yüzler basamağı {k} olarak sabit.", "Onlar ve birler basamağına {k} dışında kalan en büyük iki rakam, büyükten küçüğe yazılır.", "Sayı: {x}. (Sık hata: rakam tekrarına izin vermek.)"],
          en: ["The hundreds digit is fixed at {k}.", "Put the two largest digits other than {k} in the tens and units places, larger first.", "Number: {x}. (Common mistake: allowing a repeated digit.)"],
          de: ["Die Hunderterziffer ist {k}.", "Zehner und Einer: die zwei größten Ziffern außer {k}, die größere zuerst.", "Zahl: {x}. (Häufiger Fehler: eine Ziffer doppelt verwenden.)"],
        } },
      { vars: { n: { min: 40, max: 250 }, x: "if(n <= 99, 9 + 2 * (n - 9), 189 + 3 * (n - 99))", d1: "if(n <= 99, 2 * n, 3 * n)", d2: "n", d3: "if(n <= 99, 9 + 2 * (n - 9) + 2, 189 + 3 * (n - 99) + 3)", d4: "if(n <= 99, 2 * (n - 9), 3 * (n - 99))" },
        where: [...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir kitabın sayfaları 1'den başlayarak numaralanmıştır ve kitap {n} sayfadır. Bütün sayfa numaralarını yazmak için toplam kaç rakam kullanılmıştır?",
          "The pages of a book are numbered starting from 1, and the book has {n} pages. How many digits are used in total to write all the page numbers?",
          "Die Seiten eines Buches sind ab 1 nummeriert; das Buch hat {n} Seiten. Wie viele Ziffern werden für alle Seitenzahlen insgesamt gebraucht?"),
        steps: {
          tr: ["1–9 arası 9 sayfa, her biri 1 rakam: 9 rakam.", "{if:n<=99|10–{n} arası {=n-9} sayfa, her biri 2 rakam: {=2*(n-9)} rakam.|10–99 arası 90 sayfa, 2'şer rakam: 180 rakam; 100–{n} arası {=n-99} sayfa, 3'er rakam: {=3*(n-99)} rakam.}", "Toplam: {x} rakam."],
          en: ["Pages 1–9: 9 pages with 1 digit each: 9 digits.", "{if:n<=99|Pages 10–{n}: {=n-9} pages with 2 digits each: {=2*(n-9)} digits.|Pages 10–99: 90 pages with 2 digits: 180 digits; pages 100–{n}: {=n-99} pages with 3 digits: {=3*(n-99)} digits.}", "Total: {x} digits."],
          de: ["Seiten 1–9: 9 Seiten mit je 1 Ziffer: 9 Ziffern.", "{if:n<=99|Seiten 10–{n}: {=n-9} Seiten mit je 2 Ziffern: {=2*(n-9)} Ziffern.|Seiten 10–99: 90 Seiten mit je 2 Ziffern: 180; Seiten 100–{n}: {=n-99} Seiten mit je 3 Ziffern: {=3*(n-99)}.}", "Insgesamt: {x} Ziffern."],
        } },
      { vars: { a: { min: 1, max: 9 }, b: { min: 1, max: 9 }, c: { min: 0, max: 9 }, x: "10 * b", d1: "b", d2: "100 * b", d3: "10 * a", d4: "a + b + c" },
        where: ["a != b", "b != c", ...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "{a}{b}{c} sayısının onlar basamağındaki rakamın basamak değeri kaçtır?",
          "In the number {a}{b}{c}, what is the place value of the digit in the tens place?",
          "Welchen Stellenwert hat in der Zahl {a}{b}{c} die Ziffer an der Zehnerstelle?"),
        steps: {
          tr: ["Onlar basamağındaki rakam {b}.", "Basamak değeri = rakam · basamağın değeri = {b} · 10.", "= {x}. (Sık hata: yalnız rakamın kendisini, yani sayı değerini vermek.)"],
          en: ["The digit in the tens place is {b}.", "Place value = digit · value of the place = {b} · 10.", "= {x}. (Common mistake: giving just the digit, its face value.)"],
          de: ["Die Zehnerziffer ist {b}.", "Stellenwert = Ziffer · Wert der Stelle = {b} · 10.", "= {x}. (Häufiger Fehler: nur die Ziffer selbst angeben.)"],
        } },
    ],
  });

  // ---------- 2) Orta: faktöriyel ----------
  addS({
    id: "mat-tyt-faktoriyel", level: 2,
    vars: { n: { min: 5, max: 12 }, x: "n * (n - 1)", d1: "n - 2", d2: "(n - 1) * (n - 2)", d3: "n * (n - 1) * (n - 2)", d4: "2 * n" },
    where: [...POS, ...distinct(ANS)],
    answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "{n}! / {=n-2}! işleminin sonucu kaçtır?",
      "What is {n}! / {=n-2}!?",
      "Wie groß ist {n}! / {=n-2}!?"),
    steps: {
      tr: ["{n}! = {n} · {=n-1} · {=n-2}! biçiminde yazılır.", "{=n-2}! sadeleşir: {n} · {=n-1}.", "= {x}. (Sık hata: faktöriyelleri bölüp ({n}/{=n-2})! yazmak.)"],
      en: ["Write {n}! = {n} · {=n-1} · {=n-2}!.", "{=n-2}! cancels: {n} · {=n-1}.", "= {x}. (Common mistake: dividing inside the factorial.)"],
      de: ["{n}! = {n} · {=n-1} · {=n-2}! schreiben.", "{=n-2}! kürzt sich: {n} · {=n-1}.", "= {x}. (Häufiger Fehler: innerhalb der Fakultät teilen.)"],
    },
    // Kurgular: bölüm, toplamın bölümü, sondaki sıfırlar, değerden n bulma, iki komşu faktöriyelin oranı
    scenarios: [
      {},
      { vars: { n: { min: 3, max: 12 }, x: "n + 2", d1: "n + 1", d2: "2 * n + 1", d3: "n + 3", d4: "n * (n + 1)" },
        where: [...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "({n}! + {=n+1}!) / {n}! ifadesinin değeri kaçtır?",
          "What is the value of ({n}! + {=n+1}!) / {n}!?",
          "Welchen Wert hat ({n}! + {=n+1}!) / {n}!?"),
        steps: {
          tr: ["{=n+1}! = {=n+1} · {n}! olduğundan pay {n}! ortak çarpan parantezine alınır.", "{n}! · (1 + {=n+1}) / {n}!.", "= 1 + {=n+1} = {x}."],
          en: ["Since {=n+1}! = {=n+1} · {n}!, factor {n}! out of the numerator.", "{n}! · (1 + {=n+1}) / {n}!.", "= 1 + {=n+1} = {x}."],
          de: ["Wegen {=n+1}! = {=n+1} · {n}! lässt sich {n}! im Zähler ausklammern.", "{n}! · (1 + {=n+1}) / {n}!.", "= 1 + {=n+1} = {x}."],
        } },
      { vars: { n: { min: 26, max: 80 }, x: "floor(n / 5) + floor(n / 25)", d1: "floor(n / 5)", d2: "floor(n / 10)", d3: "floor(n / 5) + floor(n / 25) + 1", d4: "floor(n / 2)" },
        where: [...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "{n}! sayısı yazıldığında sonunda art arda kaç tane sıfır bulunur?",
          "When {n}! is written out, how many zeros does it end with?",
          "Mit wie vielen Nullen endet {n}!, wenn man die Zahl ausschreibt?"),
        steps: {
          tr: ["Her sıfır bir 2 · 5 çiftinden gelir; 5 çarpanları daha azdır, onlar sayılır.", "5'in katları: {n} / 5 sayısının tam kısmı = {=floor(n/5)}; 25'in katları birer 5 daha verir: {=floor(n/25)}.", "Sıfır sayısı: {=floor(n/5)} + {=floor(n/25)} = {x}. (Sık hata: 25'in katlarındaki ikinci 5'i unutmak.)"],
          en: ["Each zero comes from a pair 2 · 5; there are fewer factors 5, so count those.", "Multiples of 5: whole part of {n} / 5 = {=floor(n/5)}; multiples of 25 give one extra 5 each: {=floor(n/25)}.", "Number of zeros: {=floor(n/5)} + {=floor(n/25)} = {x}. (Common mistake: forgetting the second 5 in multiples of 25.)"],
          de: ["Jede Null entsteht aus einem Paar 2 · 5; es gibt weniger Faktoren 5, also diese zählen.", "Vielfache von 5: ganzzahliger Teil von {n} / 5 = {=floor(n/5)}; Vielfache von 25 liefern je eine weitere 5: {=floor(n/25)}.", "Anzahl der Nullen: {=floor(n/5)} + {=floor(n/25)} = {x}. (Häufiger Fehler: die zweite 5 in Vielfachen von 25 vergessen.)"],
        } },
      { vars: { x: { min: 4, max: 8 }, F: "fact(x)", d1: "x + 1", d2: "x - 1", d3: "x + 3", d4: "x + 2" },
        where: [...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "n! = {F} olduğuna göre n kaçtır?",
          "Given n! = {F}, what is n?",
          "Es gilt n! = {F}. Wie groß ist n?"),
        steps: {
          tr: ["Faktöriyeller sırayla hesaplanır: 1, 2, 6, 24, 120, 720, 5040, 40320, …", "{F} değerine bu sırada ulaşılan yer aranır.", "n = {x}."],
          en: ["Compute the factorials in turn: 1, 2, 6, 24, 120, 720, 5040, 40320, …", "Find where {F} appears in this list.", "n = {x}."],
          de: ["Fakultäten der Reihe nach: 1, 2, 6, 24, 120, 720, 5040, 40320, …", "Suchen, wo {F} in der Liste steht.", "n = {x}."],
        } },
      { vars: { n: { min: 4, max: 15 }, k: { min: 2, max: 3 }, x: "if(k == 2, n * (n - 1), n * (n - 1) * (n - 2))", d1: "if(k == 2, n * (n + 1), n * (n - 1))", d2: "n * k", d3: "if(k == 2, (n - 1) * (n - 2), (n - 1) * (n - 2) * (n - 3))", d4: "fact(k)" },
        where: [...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir yarışmada {n} sporcu arasından ilk {k} sıra (sırası önemli olarak) kaç farklı biçimde belirlenebilir? Sonucu faktöriyellerle {n}! / {=n-k}! biçiminde de yazabilirsiniz.",
          "In a race with {n} athletes, in how many different ways can the first {k} places be filled (order matters)? You can also write the result as {n}! / {=n-k}!.",
          "Bei einem Rennen mit {n} Sportlern: Auf wie viele Arten können die ersten {k} Plätze (mit Reihenfolge) vergeben werden? Das Ergebnis lässt sich auch als {n}! / {=n-k}! schreiben."),
        steps: {
          tr: ["Birinci sıraya {n}, ikinci sıraya {=n-1}{if:k==3|, üçüncü sıraya {=n-2}|} sporcu gelebilir.", "Çarpma kuralı: {if:k==2|{n} · {=n-1}|{n} · {=n-1} · {=n-2}}.", "= {x} = {n}! / {=n-k}!."],
          en: ["First place: {n} choices, second: {=n-1}{if:k==3|, third: {=n-2}|}.", "Multiplication rule: {if:k==2|{n} · {=n-1}|{n} · {=n-1} · {=n-2}}.", "= {x} = {n}! / {=n-k}!."],
          de: ["Platz 1: {n} Möglichkeiten, Platz 2: {=n-1}{if:k==3|, Platz 3: {=n-2}|}.", "Produktregel: {if:k==2|{n} · {=n-1}|{n} · {=n-1} · {=n-2}}.", "= {x} = {n}! / {=n-k}!."],
        } },
    ],
  });

  // ---------- 3) Orta: oran-orantı 2 ----------
  addP({
    id: "mat-tyt-oran-oranti-2", level: 2,
    vars: { a: { min: 3, max: 12 }, g: { min: 4, max: 30 }, b: { min: 2, max: 20 }, x: "a * g / b", d1: "b * g / a", d2: "g + a - b", d3: "a * g", d4: "a * g / b + 1" },
    where: ["a != b", "x == round(x)", ...POS, ...distinct(ANS)],
    answer: "x", unit: { tr: "gün", en: "days", de: "Tage" }, distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "Aynı hızda çalışan {a} işçi bir duvarı {g} günde örüyor. Aynı duvarı aynı hızda çalışan {b} işçi kaç günde örer?",
      "{a} workers working at the same rate build a wall in {g} days. How many days do {b} workers at the same rate need for the same wall?",
      "{a} gleich schnell arbeitende Arbeiter bauen eine Mauer in {g} Tagen. Wie viele Tage brauchen {b} gleich schnelle Arbeiter für dieselbe Mauer?"),
    steps: {
      tr: ["İşçi sayısı ile süre ters orantılıdır: işçi · gün sabittir.", "{a} · {g} = {=a*g} işçi-gün iş var.", "{=a*g} / {b} = {x} gün. (Sık hata: doğru orantı kurup {=b*g}/{a} bulmak.)"],
      en: ["Workers and time are inversely proportional: workers · days is constant.", "The job is {a} · {g} = {=a*g} worker-days.", "{=a*g} / {b} = {x} days. (Common mistake: using direct proportion and getting {=b*g}/{a}.)"],
      de: ["Arbeiterzahl und Zeit sind umgekehrt proportional: Arbeiter · Tage bleibt gleich.", "Die Arbeit umfasst {a} · {g} = {=a*g} Arbeitertage.", "{=a*g} / {b} = {x} Tage. (Häufiger Fehler: direkt proportional rechnen und {=b*g}/{a} erhalten.)"],
    },
    // Kurgular: ters orantı, üç büyüklüklü orantı, harita ölçeği, oranı ve toplamı bilinen iki sayı, üç sayının oranı
    scenarios: [
      {},
      { vars: { a: { min: 2, max: 6 }, t: { min: 2, max: 8 }, u: { values: [120, 180, 240, 300, 360, 480] }, b: { min: 2, max: 9 }, s: { min: 2, max: 10 }, x: "u * b * s / (a * t)", d1: "u * b / a", d2: "u * s / t", d3: "u * a * t / (b * s)", d4: "u * b * s / (a * t) + 10" },
        where: ["a != b", "t != s", "x == round(x)", ...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir fabrikada aynı hızda çalışan {a} makine {t} saatte {u} parça üretiyor. Aynı hızda çalışan {b} makine {s} saatte kaç parça üretir?",
          "In a factory, {a} machines working at the same rate make {u} parts in {t} hours. How many parts do {b} such machines make in {s} hours?",
          "In einer Fabrik stellen {a} gleich schnelle Maschinen in {t} Stunden {u} Teile her. Wie viele Teile stellen {b} solche Maschinen in {s} Stunden her?"),
        steps: {
          tr: ["Bir makinenin bir saatteki üretimi: {u} / ({a} · {t}) = {=u/(a*t)} parça.", "Üretim, makine sayısıyla ve süreyle doğru orantılıdır.", "{=u/(a*t)} · {b} · {s} = {x} parça."],
          en: ["One machine in one hour makes {u} / ({a} · {t}) = {=u/(a*t)} parts.", "Output is directly proportional to both the number of machines and the time.", "{=u/(a*t)} · {b} · {s} = {x} parts."],
          de: ["Eine Maschine schafft pro Stunde {u} / ({a} · {t}) = {=u/(a*t)} Teile.", "Die Menge ist proportional zur Maschinenzahl und zur Zeit.", "{=u/(a*t)} · {b} · {s} = {x} Teile."],
        } },
      { vars: { N: { values: [50000, 100000, 200000, 250000, 500000] }, c: { min: 2, max: 15 }, x: "c * N / 100000", d1: "c * N / 1000", d2: "c * N / 10000", d3: "c * N / 1000000", d4: "c * N / 100000 + 1" },
        where: [...POS, ...distinct(ANS)],
        answer: "x", unit: "km", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Ölçeği 1 : {N} olan bir haritada iki şehir arası {c} cm olarak ölçülüyor. İki şehir arasındaki gerçek uzaklık kaç km'dir?",
          "On a map with scale 1 : {N}, the distance between two towns measures {c} cm. What is the real distance in km?",
          "Auf einer Karte im Maßstab 1 : {N} sind zwei Städte {c} cm voneinander entfernt. Wie groß ist die wirkliche Entfernung in km?"),
        steps: {
          tr: ["Haritadaki 1 cm gerçekte {N} cm'dir.", "{c} cm → {c} · {N} = {=c*N} cm.", "1 km = 100 000 cm: {=c*N} / 100 000 = {x} km. (Sık hata: birim çevirmede bir sıfır eksik ya da fazla almak.)"],
          en: ["1 cm on the map is {N} cm in reality.", "{c} cm → {c} · {N} = {=c*N} cm.", "1 km = 100 000 cm: {=c*N} / 100 000 = {x} km. (Common mistake: one zero too many or too few when converting.)"],
          de: ["1 cm auf der Karte sind in Wirklichkeit {N} cm.", "{c} cm → {c} · {N} = {=c*N} cm.", "1 km = 100 000 cm: {=c*N} / 100 000 = {x} km. (Häufiger Fehler: beim Umrechnen eine Null zu viel oder zu wenig.)"],
        } },
      { vars: { p: { min: 2, max: 7 }, q: { min: 3, max: 9 }, u: { min: 2, max: 12 }, S: "(p + q) * u", x: "p * u", d1: "q * u", d2: "S / 2", d3: "S * p / q", d4: "p * u + u" },
        where: ["p < q", ...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "x / y = {p} / {q} ve x + y = {S} olduğuna göre x kaçtır?",
          "Given x / y = {p} / {q} and x + y = {S}, what is x?",
          "Es gilt x / y = {p} / {q} und x + y = {S}. Wie groß ist x?"),
        steps: {
          tr: ["x = {p}k, y = {q}k yazılır.", "{p}k + {q}k = {=p+q}k = {S} ⇒ k = {u}.", "x = {p} · {u} = {x}."],
          en: ["Write x = {p}k, y = {q}k.", "{p}k + {q}k = {=p+q}k = {S} ⇒ k = {u}.", "x = {p} · {u} = {x}."],
          de: ["x = {p}k, y = {q}k setzen.", "{p}k + {q}k = {=p+q}k = {S} ⇒ k = {u}.", "x = {p} · {u} = {x}."],
        } },
      { vars: { a: { min: 1, max: 4 }, b: { min: 2, max: 6 }, c: { min: 3, max: 9 }, u: { min: 3, max: 15 }, S: "(a + b + c) * u", x: "c * u", d1: "a * u", d2: "b * u", d3: "S / 3", d4: "c * u + u" },
        where: ["a < b", "b < c", ...POS, ...distinct(ANS)],
        answer: "x", unit: "TL", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Üç arkadaş {S} TL'lik bir ödülü {a} : {b} : {c} oranında paylaşıyor. En büyük pay kaç TL'dir?",
          "Three friends share a prize of {S} TL in the ratio {a} : {b} : {c}. How many TL is the largest share?",
          "Drei Freunde teilen einen Preis von {S} TL im Verhältnis {a} : {b} : {c}. Wie viele TL beträgt der größte Anteil?"),
        steps: {
          tr: ["Toplam pay sayısı: {a} + {b} + {c} = {=a+b+c}.", "Bir pay: {S} / {=a+b+c} = {u} TL.", "En büyük pay: {c} · {u} = {x} TL. (Sık hata: ödülü üçe eşit bölmek.)"],
          en: ["Total number of parts: {a} + {b} + {c} = {=a+b+c}.", "One part: {S} / {=a+b+c} = {u} TL.", "Largest share: {c} · {u} = {x} TL. (Common mistake: splitting the prize into three equal parts.)"],
          de: ["Anzahl der Teile: {a} + {b} + {c} = {=a+b+c}.", "Ein Teil: {S} / {=a+b+c} = {u} TL.", "Größter Anteil: {c} · {u} = {x} TL. (Häufiger Fehler: den Preis gleichmäßig dritteln.)"],
        } },
    ],
  });
})();
