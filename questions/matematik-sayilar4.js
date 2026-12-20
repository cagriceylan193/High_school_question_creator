// MATEMATİK · Sayılar 4: son rakam, sayı tabanları, tam kareler, kalan, sayı yazma, sayı doğrusu, bölünebilme, sayma — TYT (grade 9) (#219).
// Her kalıp kendi ailesidir; 5 kurgu. Maarif sınıfı questions/_mufredat-matematik.js'te (0 = yalnız TYT).
// Tüm metinler bu proje için özgün olarak yazılmıştır. Cevaplar kodla hesaplanır;
// tools/solvers-matematik-sayilar4.js bağımsız olarak (BigInt ile üs alarak, sayıları tek tek deneyip sayarak) yeniden hesaplar.
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const add = (t) => QB.add({ subject: "matematik", topic: "mat-sayilar", grade: 9, celdiriciIsaret: true, ...t });
  const distinct = (exprs) => {
    const out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(1000000 * (${exprs[i]})) != round(1000000 * (${exprs[j]}))`);
    return out;
  };
  const ANS = ["x", "d1", "d2", "d3", "d4"];
  const NN = ANS.map((v) => `${v} >= 0`);
  const K = (vars, where, text, steps, extra) => ({ vars, where: [...NN, ...distinct(ANS), ...where], answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"], text, steps, ...(extra || {}) });
  const S = (tr, en, de) => ({ tr, en, de });

  // ---------- 1) Orta: kuvvetin birler basamağı ----------
  add({
    id: "mat-tyt-son-rakam", level: 2,
    ...K({ n: { min: 10, max: 99 }, x: "pick(n % 4 + 1, 6, 2, 4, 8)", d1: "pick((n + 1) % 4 + 1, 6, 2, 4, 8)", d2: "pick((n + 2) % 4 + 1, 6, 2, 4, 8)", d3: "pick((n + 3) % 4 + 1, 6, 2, 4, 8)", d4: "0" },
      [],
      T("2<sup>{n}</sup> sayısının birler basamağındaki rakam kaçtır?", "What is the units digit of 2<sup>{n}</sup>?", "Welche Einerziffer hat 2<sup>{n}</sup>?"),
      S(["2'nin kuvvetlerinin son rakamı 2, 4, 8, 6 diye 4'lü döngüyle tekrar eder.", "{n} sayısının 4'e bölümünden kalan {=n%4}; son rakam {x}. (Kalan 0 ise döngünün sonuncusu: 6.)"],
        ["The last digits of powers of 2 repeat in a cycle of 4: 2, 4, 8, 6.", "{n} leaves remainder {=n%4} when divided by 4; the last digit is {x}. (Remainder 0 means the last of the cycle: 6.)"],
        ["Die Endziffern der Zweierpotenzen wiederholen sich im 4er-Zyklus: 2, 4, 8, 6.", "{n} lässt bei Division durch 4 den Rest {=n%4}; Endziffer {x}. (Rest 0 heißt letzte des Zyklus: 6.)"])),
    // Kurgular: 2'nin, 3'ün, 7'nin kuvveti, iki kuvvetin toplamı, 8'in kuvveti
    scenarios: [
      {},
      K({ n: { min: 10, max: 99 }, x: "pick(n % 4 + 1, 1, 3, 9, 7)", d1: "pick((n + 1) % 4 + 1, 1, 3, 9, 7)", d2: "pick((n + 2) % 4 + 1, 1, 3, 9, 7)", d3: "pick((n + 3) % 4 + 1, 1, 3, 9, 7)", d4: "5" },
        [],
        T("3<sup>{n}</sup> sayısının son rakamı kaçtır?", "What is the last digit of 3<sup>{n}</sup>?", "Welche letzte Ziffer hat 3<sup>{n}</sup>?"),
        S(["3'ün kuvvetleri 3, 9, 7, 1 diye biter (4'lü döngü).", "{n} = 4k + {=n%4} ⇒ son rakam {x}."], ["Powers of 3 end in 3, 9, 7, 1 (cycle of 4).", "{n} = 4k + {=n%4} ⇒ last digit {x}."], ["Dreierpotenzen enden auf 3, 9, 7, 1 (4er-Zyklus).", "{n} = 4k + {=n%4} ⇒ Endziffer {x}."])),
      K({ n: { min: 10, max: 99 }, x: "pick(n % 4 + 1, 1, 7, 9, 3)", d1: "pick((n + 1) % 4 + 1, 1, 7, 9, 3)", d2: "pick((n + 2) % 4 + 1, 1, 7, 9, 3)", d3: "pick((n + 3) % 4 + 1, 1, 7, 9, 3)", d4: "n % 10" },
        [],
        T("Bir hesap makinesi 7<sup>{n}</sup> sayısını hesaplayınca ekrana yalnız son rakamı yazıyor. Ekranda hangi rakam görünür?", "A calculator works out 7<sup>{n}</sup> but shows only its last digit. Which digit appears?", "Ein Taschenrechner berechnet 7<sup>{n}</sup>, zeigt aber nur die letzte Ziffer. Welche Ziffer erscheint?"),
        S(["7'nin kuvvetleri 7, 9, 3, 1 diye biter.", "{n} sayısının 4'e bölümünden kalan {=n%4}; son rakam {x}."], ["Powers of 7 end in 7, 9, 3, 1.", "{n} leaves remainder {=n%4} on division by 4; last digit {x}."], ["Siebenerpotenzen enden auf 7, 9, 3, 1.", "{n} lässt bei Division durch 4 den Rest {=n%4}; Endziffer {x}."])),
      K({ n: { min: 10, max: 99 }, A: "pick(n % 4 + 1, 6, 2, 4, 8)", B: "pick(n % 4 + 1, 1, 3, 9, 7)", x: "(A + B) % 10", d1: "A + B", d2: "(A * B) % 10", d3: "A", d4: "B" },
        ["d1 != x"],
        T("2<sup>{n}</sup> + 3<sup>{n}</sup> toplamının birler basamağındaki rakam kaçtır?", "What is the units digit of 2<sup>{n}</sup> + 3<sup>{n}</sup>?", "Welche Einerziffer hat 2<sup>{n}</sup> + 3<sup>{n}</sup>?"),
        S(["2<sup>{n}</sup> sayısının son rakamı {A}, 3<sup>{n}</sup> sayısınınki {B}.", "{A} + {B} = {=A+B}; birler basamağı {x}."], ["2<sup>{n}</sup> ends in {A}, 3<sup>{n}</sup> ends in {B}.", "{A} + {B} = {=A+B}; units digit {x}."], ["2<sup>{n}</sup> endet auf {A}, 3<sup>{n}</sup> auf {B}.", "{A} + {B} = {=A+B}; Einerziffer {x}."])),
      K({ n: { min: 10, max: 99 }, x: "pick(n % 4 + 1, 6, 8, 4, 2)", d1: "pick((n + 1) % 4 + 1, 6, 8, 4, 2)", d2: "pick((n + 2) % 4 + 1, 6, 8, 4, 2)", d3: "pick((n + 3) % 4 + 1, 6, 8, 4, 2)", d4: "n % 10" },
        [],
        T("8<sup>{n}</sup> sayısının birler basamağında hangi rakam bulunur?", "Which digit is in the units place of 8<sup>{n}</sup>?", "Welche Ziffer steht an der Einerstelle von 8<sup>{n}</sup>?"),
        S(["8'in kuvvetleri 8, 4, 2, 6 diye biter (4'lü döngü).", "{n} sayısının 4'e bölümünden kalan {=n%4}; son rakam {x}."], ["Powers of 8 end in 8, 4, 2, 6 (cycle of 4).", "{n} leaves {=n%4} on division by 4; the last digit is {x}."], ["Achterpotenzen enden auf 8, 4, 2, 6 (4er-Zyklus).", "{n} lässt bei Division durch 4 den Rest {=n%4}; Endziffer {x}."])),
    ],
  });

  // ---------- 2) Kolay: sayı tabanları ----------
  add({
    id: "mat-tyt-sayi-tabani", level: 1,
    ...K({ a: { values: [1] }, b: { min: 0, max: 1 }, c: { min: 0, max: 1 }, d: { min: 0, max: 1 }, x: "8 * a + 4 * b + 2 * c + d", d1: "1000 * a + 100 * b + 10 * c + d", d2: "a + b + c + d", d3: "8 * a + 4 * b + 2 * c + d + 1", d4: "4 * a + 2 * b + c" },
      ["x != 8"],
      T("İkilik tabanda (2 tabanında) {a}{b}{c}{d} olarak yazılan sayı onluk tabanda kaçtır?", "The number written {a}{b}{c}{d} in base 2 equals what in base 10?", "Die im Zweiersystem als {a}{b}{c}{d} geschriebene Zahl ist im Zehnersystem welche?"),
      S(["Basamak değerleri 8, 4, 2, 1.", "{a} · 8 + {b} · 4 + {c} · 2 + {d} · 1 = {x}."], ["Place values 8, 4, 2, 1.", "{a} · 8 + {b} · 4 + {c} · 2 + {d} · 1 = {x}."], ["Stellenwerte 8, 4, 2, 1.", "{a} · 8 + {b} · 4 + {c} · 2 + {d} · 1 = {x}."])),
    // Kurgular: ikilik, beşlik, onluktan beşliğe, onluğun ikilikteki basamak sayısı, aynı tabanda toplam
    scenarios: [
      {},
      K({ a: { min: 1, max: 4 }, b: { min: 0, max: 4 }, x: "5 * a + b", d1: "10 * a + b", d2: "a + b", d3: "5 * b + a", d4: "5 * a + b + 5" },
        [],
        T("Beşlik sayma sistemini kullanan bir öğrenci tahtaya {a}{b} yazıyor. Bu sayı onluk sistemde neye eşittir?", "A student who counts in base 5 writes {a}{b} on the board. What is this number in base 10?", "Eine Schülerin, die im Fünfersystem zählt, schreibt {a}{b} an die Tafel. Welche Zahl ist das im Zehnersystem?"),
        S(["Basamak değerleri 5 ve 1.", "{a} · 5 + {b} = {x}."], ["Place values 5 and 1.", "{a} · 5 + {b} = {x}."], ["Stellenwerte 5 und 1.", "{a} · 5 + {b} = {x}."])),
      K({ a: { min: 1, max: 4 }, b: { min: 0, max: 4 }, N: "5 * a + b", x: "10 * a + b", d1: "10 * b + a", d2: "N", d3: "10 * (a + 1) + b", d4: "10 * a + b + 1" },
        ["a != b"],
        T("Onluk tabandaki {N} sayısı 5 tabanında yazılınca hangi rakamlar yan yana gelir? Cevabı iki basamaklı sayı olarak veriniz.", "When {N} (base 10) is written in base 5, which digits stand side by side? Give them as a two-digit number.", "Wenn man {N} (Zehnersystem) im Fünfersystem schreibt, welche Ziffern stehen nebeneinander? Gib sie als zweistellige Zahl an."),
        S(["{N} = 5 · {a} + {b}.", "5 tabanında: {a}{b}, yani {x}."], ["{N} = 5 · {a} + {b}.", "In base 5: {a}{b}, that is {x}."], ["{N} = 5 · {a} + {b}.", "Im Fünfersystem: {a}{b}, also {x}."])),
      K({ k: { min: 4, max: 9 }, e: { min: 0, max: 5 }, N: "pow(2, k) + e", x: "k + 1", d1: "k", d2: "k + 2", d3: "N % 10", d4: "2 * k" },
        ["e < pow(2, k)", "d3 != x"],
        T("{N} sayısı ikilik tabanda yazılırsa kaç basamaklı olur?", "When {N} is written in base 2, how many digits does it have?", "Wie viele Stellen hat {N} im Zweiersystem?"),
        S(["{N} sayısı 2<sup>{k}</sup> = {=pow(2,k)} ile 2<sup>{=k+1}</sup> = {=pow(2,k+1)} arasındadır ({=pow(2,k)} dahil).", "Bu yüzden ikilikte {=k+1} basamak vardır: {x}."], ["{N} lies from 2<sup>{k}</sup> = {=pow(2,k)} up to below 2<sup>{=k+1}</sup> = {=pow(2,k+1)}.", "So it has {=k+1} binary digits: {x}."], ["{N} liegt ab 2<sup>{k}</sup> = {=pow(2,k)} und unter 2<sup>{=k+1}</sup> = {=pow(2,k+1)}.", "Also hat sie {=k+1} Binärstellen: {x}."])),
      K({ t: { values: [6, 7, 8, 9] }, a: { min: 1, max: 5 }, b: { min: 0, max: 5 }, c: { min: 1, max: 5 }, e: { min: 0, max: 5 }, x: "a * t + b + c * t + e", d1: "10 * (a + c) + b + e", d2: "(a + c) * t", d3: "a * t + b + c * t + e + t", d4: "a + b + c + e" },
        ["b < t", "e < t"],
        T("{t} tabanında yazılmış {a}{b} ve {c}{e} sayılarının toplamı onluk tabanda kaçtır?", "The numbers {a}{b} and {c}{e} are written in base {t}. What is their sum in base 10?", "Die Zahlen {a}{b} und {c}{e} sind im {t}er-System geschrieben. Wie groß ist ihre Summe im Zehnersystem?"),
        S(["{a}{b} = {a} · {t} + {b} = {=a*t+b}; {c}{e} = {c} · {t} + {e} = {=c*t+e}.", "Toplam: {x}."], ["{a}{b} = {a} · {t} + {b} = {=a*t+b}; {c}{e} = {c} · {t} + {e} = {=c*t+e}.", "Sum: {x}."], ["{a}{b} = {a} · {t} + {b} = {=a*t+b}; {c}{e} = {c} · {t} + {e} = {=c*t+e}.", "Summe: {x}."])),
    ],
  });

  // ---------- 3) Orta: tam kareler ve tam küpler ----------
  add({
    id: "mat-tyt-tam-kare", level: 2,
    ...K({ s: { min: 2, max: 6 }, m: { values: [2, 3, 5, 6, 7, 10] }, n: "s * s * m", x: "m", d1: "s", d2: "s * m", d3: "n", d4: "m * m" },
      [],
      T("{n} · k çarpımı bir tam kare olacak şekilde en küçük pozitif tam sayı k kaçtır?", "What is the smallest positive whole number k for which {n} · k is a perfect square?", "Was ist die kleinste positive ganze Zahl k, für die {n} · k eine Quadratzahl ist?"),
      S(["{n} = {=s*s} · {m}; {=s*s} zaten tam kare.", "Eksik kalan çarpan {m}: k = {x}."], ["{n} = {=s*s} · {m}; {=s*s} is already a square.", "The missing factor is {m}: k = {x}."], ["{n} = {=s*s} · {m}; {=s*s} ist schon ein Quadrat.", "Es fehlt der Faktor {m}: k = {x}."])),
    // Kurgular: tam kareye tamamlama, aradaki tam kareler, tam küpe tamamlama, kökün arasında olduğu tam sayılar, 1'den N'ye tam kareler
    scenarios: [
      {},
      K({ a: { min: 2, max: 10 }, g: { min: 4, max: 12 }, b: "a + g", A: "a * a + 1", B: "b * b - 1", x: "b - a - 1", d1: "b - a", d2: "b - a + 1", d3: "B - A", d4: "b - a - 2" },
        [],
        T("{A} ile {B} arasında (sınırlar dahil) kaç tane tam kare sayı vardır?", "How many perfect squares are there from {A} to {B} (inclusive)?", "Wie viele Quadratzahlen gibt es von {A} bis {B} (einschließlich)?"),
        S(["İlk tam kare {=(a+1)*(a+1)} = {=a+1}², son tam kare {=(b-1)*(b-1)} = {=b-1}².", "{=a+1} ile {=b-1} arası: {=b-1} − {=a+1} + 1 = {x}."], ["The first square is {=(a+1)*(a+1)} = {=a+1}², the last {=(b-1)*(b-1)} = {=b-1}².", "From {=a+1} to {=b-1}: {=b-1} − {=a+1} + 1 = {x}."], ["Die erste Quadratzahl ist {=(a+1)*(a+1)} = {=a+1}², die letzte {=(b-1)*(b-1)} = {=b-1}².", "Von {=a+1} bis {=b-1}: {=b-1} − {=a+1} + 1 = {x}."])),
      K({ s: { min: 2, max: 4 }, m: { values: [2, 3, 5] }, n: "s * s * s * m", x: "m * m", d1: "m", d2: "m * m * m", d3: "s", d4: "2 * m" },
        [],
        T("{n} · k çarpımının bir tam küp olması için k en az kaç olmalıdır?", "For {n} · k to be a perfect cube, what is the least value of k?", "Damit {n} · k eine Kubikzahl ist, wie klein kann k höchstens sein?"),
        S(["{n} = {s}³ · {m}.", "Küp olması için {m} çarpanının üssü 3 olmalı: k = {m}² = {x}."], ["{n} = {s}³ · {m}.", "For a cube the factor {m} needs exponent 3: k = {m}² = {x}."], ["{n} = {s}³ · {m}.", "Für einen Kubus braucht der Faktor {m} den Exponenten 3: k = {m}² = {x}."])),
      K({ a: { min: 4, max: 20 }, e: { min: 1, max: 8 }, N: "a * a + e", x: "a", d1: "a + 1", d2: "a - 1", d3: "floor(N / 2)", d4: "2 * a" },
        ["e <= 2 * a"],
        T("√{N} sayısı hangi iki ardışık tam sayı arasındadır? Bu iki sayıdan küçük olanını yazınız.", "Between which two consecutive whole numbers does √{N} lie? Give the smaller one.", "Zwischen welchen zwei aufeinanderfolgenden ganzen Zahlen liegt √{N}? Gib die kleinere an."),
        S(["{a}² = {=a*a} ve {=a+1}² = {=(a+1)*(a+1)}.", "{N} sayısı bu iki kare arasında olduğundan √{N} sayısı {a} ile {=a+1} arasındadır; küçük olan {x}."], ["{a}² = {=a*a} and {=a+1}² = {=(a+1)*(a+1)}.", "{N} lies between these squares, so √{N} lies between {a} and {=a+1}; the smaller is {x}."], ["{a}² = {=a*a} und {=a+1}² = {=(a+1)*(a+1)}.", "{N} liegt zwischen diesen Quadraten, also liegt √{N} zwischen {a} und {=a+1}; die kleinere ist {x}."])),
      K({ N: { min: 30, max: 400 }, x: "floor(sqrt(N))", d1: "floor(sqrt(N)) + 1", d2: "floor(N / 10)", d3: "floor(sqrt(N)) - 1", d4: "floor(N / 4)" },
        [],
        T("1'den {N} sayısına kadar (ikisi de dahil) kaç tane tam kare sayı vardır?", "How many perfect squares are there from 1 to {N} (both included)?", "Wie viele Quadratzahlen gibt es von 1 bis {N} (beide eingeschlossen)?"),
        S(["Tam kareler 1², 2², 3², … biçimindedir.", "k² ≤ {N} olan en büyük k = {x}; o kadar tam kare vardır."], ["Perfect squares are 1², 2², 3², …", "The largest k with k² ≤ {N} is {x}; that many squares."], ["Quadratzahlen sind 1², 2², 3², …", "Das größte k mit k² ≤ {N} ist {x}; so viele Quadratzahlen."])),
    ],
  });

  // ---------- 4) Orta: kalan (modüler) hesaplar ----------
  add({
    id: "mat-tyt-mod-aritmetik", level: 2,
    ...K({ m: { min: 5, max: 12 }, a: { min: 30, max: 200 }, b: { min: 30, max: 200 }, x: "(a * b) % m", d1: "(a % m) + (b % m)", d2: "(a % m) * (b % m)", d3: "(a + b) % m", d4: "m - 1 - (a * b) % m" },
      [],
      T("{a} · {b} çarpımının {m} ile bölümünden kalan kaçtır?", "What remainder does {a} · {b} leave when divided by {m}?", "Welchen Rest lässt {a} · {b} bei Division durch {m}?"),
      S(["{a} sayısının {m} ile bölümünden kalan {=a%m}, {b} sayısınınki {=b%m}.", "Kalanlar çarpılır: {=a%m} · {=b%m} = {=(a%m)*(b%m)}; bunun {m} ile bölümünden kalan {x}."], ["{a} leaves {=a%m} and {b} leaves {=b%m} on division by {m}.", "Multiply the remainders: {=a%m} · {=b%m} = {=(a%m)*(b%m)}; its remainder mod {m} is {x}."], ["{a} lässt den Rest {=a%m}, {b} den Rest {=b%m} bei Division durch {m}.", "Reste multiplizieren: {=a%m} · {=b%m} = {=(a%m)*(b%m)}; dessen Rest ist {x}."])),
    // Kurgular: çarpımın kalanı, toplamın kalanı, kuvvetin kalanı, saat, tekrar eden desen
    scenarios: [
      {},
      K({ m: { min: 6, max: 13 }, a: { min: 100, max: 999 }, b: { min: 100, max: 999 }, x: "(a + b) % m", d1: "(a * b) % m", d2: "(a % m) + (b % m)", d3: "a % m", d4: "(a - b + 100 * m) % m" },
        [],
        T("{a} + {b} toplamının {m} ile bölümünden kalan kaçtır?", "What remainder does {a} + {b} leave when divided by {m}?", "Welchen Rest lässt {a} + {b} bei Division durch {m}?"),
        S(["Kalanlar: {=a%m} ve {=b%m}.", "{=a%m} + {=b%m} = {=(a%m)+(b%m)}; {m} ile bölümünden kalan {x}."], ["Remainders: {=a%m} and {=b%m}.", "{=a%m} + {=b%m} = {=(a%m)+(b%m)}; remainder mod {m} is {x}."], ["Reste: {=a%m} und {=b%m}.", "{=a%m} + {=b%m} = {=(a%m)+(b%m)}; Rest {x}."])),
      K({ n: { min: 10, max: 60 }, x: "pick(n % 4 + 1, 1, 3, 4, 2)", d1: "pick((n + 1) % 4 + 1, 1, 3, 4, 2)", d2: "pick((n + 2) % 4 + 1, 1, 3, 4, 2)", d3: "pick((n + 3) % 4 + 1, 1, 3, 4, 2)", d4: "0" },
        [],
        T("3<sup>{n}</sup> sayısının 5 ile bölümünden kalan kaçtır?", "What remainder does 3<sup>{n}</sup> leave when divided by 5?", "Welchen Rest lässt 3<sup>{n}</sup> bei Division durch 5?"),
        S(["3'ün kuvvetlerinin 5'e göre kalanları 3, 4, 2, 1 diye tekrar eder.", "{n} sayısının 4'e bölümünden kalan {=n%4}; kalan {x}."], ["Powers of 3 leave remainders 3, 4, 2, 1 mod 5, repeating.", "{n} leaves {=n%4} on division by 4; the remainder is {x}."], ["Dreierpotenzen lassen mod 5 die Reste 3, 4, 2, 1, sich wiederholend.", "{n} lässt bei Division durch 4 den Rest {=n%4}; Rest {x}."])),
      K({ h: { min: 0, max: 23 }, n: { min: 25, max: 200 }, x: "(h + n) % 24", d1: "(h + n) % 12", d2: "h + n % 24", d3: "(h + n) % 24 + 1", d4: "n % 24" },
        ["d2 != x"],
        T("Saat şu anda {h}.00 (24 saatlik gösterimle). {n} saat sonra saat kaçı gösterir? Yalnız saati yazınız.", "It is now {h}:00 (24-hour clock). What hour will it be {n} hours later? Give only the hour.", "Es ist jetzt {h}:00 Uhr (24-Stunden-Anzeige). Welche Stunde zeigt die Uhr {n} Stunden später? Gib nur die Stunde an."),
        S(["Saat 24 saatte bir aynı değere döner.", "({h} + {n}) sayısının 24 ile bölümünden kalan {x}."], ["The clock repeats every 24 hours.", "({h} + {n}) leaves remainder {x} on division by 24."], ["Die Uhr wiederholt sich alle 24 Stunden.", "({h} + {n}) lässt bei Division durch 24 den Rest {x}."])),
      K({ p: { min: 3, max: 7 }, n: { min: 20, max: 150 }, x: "(n - 1) % p + 1", d1: "n % p + 1", d2: "(n - 1) % p", d3: "p - (n - 1) % p", d4: "(n + 1) % p + 1" },
        [],
        T("Bir kolyede boncuklar 1, 2, …, {p} numaralı renkler sırasıyla dizilip bu desen baştan tekrar ediyor. {n}. boncuk kaç numaralı renktedir?", "On a necklace the beads follow the colours numbered 1, 2, …, {p} in order, and the pattern repeats. Which colour number is bead {n}?", "Auf einer Kette folgen die Perlen den Farben 1, 2, …, {p} der Reihe nach, und das Muster wiederholt sich. Welche Farbnummer hat Perle {n}?"),
        S(["Desen {p} boncukta bir tekrar eder.", "({n} − 1) sayısının {p} ile bölümünden kalan {=(n-1)%p}; renk {x}."], ["The pattern repeats every {p} beads.", "({n} − 1) leaves {=(n-1)%p} on division by {p}; colour {x}."], ["Das Muster wiederholt sich alle {p} Perlen.", "({n} − 1) lässt bei Division durch {p} den Rest {=(n-1)%p}; Farbe {x}."])),
    ],
  });

  // ---------- 5) Kolay: rakamlarla sayı yazma ----------
  add({
    id: "mat-tyt-sayi-yazma", level: 1,
    ...K({ a: { min: 1, max: 3 }, e1: { min: 1, max: 2 }, e2: { min: 1, max: 2 }, e3: { min: 1, max: 3 }, b: "a + e1", c: "b + e2", d: "c + e3", x: "(1000 * d + 100 * c + 10 * b + a) - (1000 * a + 100 * b + 10 * c + d)", d1: "1000 * d + 100 * c + 10 * b + a", d2: "(1000 * d + 100 * c + 10 * b + a) + (1000 * a + 100 * b + 10 * c + d)", d3: "(d - a) * 1000", d4: "x + 90" },
      ["d <= 9"],
      T("{a}, {b}, {c} ve {d} rakamlarının her biri birer kez kullanılarak yazılabilecek en büyük dört basamaklı sayı ile en küçük dört basamaklı sayının farkı kaçtır?", "Using each of the digits {a}, {b}, {c} and {d} once, what is the difference between the largest and the smallest four-digit number?", "Mit den Ziffern {a}, {b}, {c} und {d}, jede genau einmal: Wie groß ist die Differenz zwischen der größten und der kleinsten vierstelligen Zahl?"),
      S(["En büyük: {d}{c}{b}{a}; en küçük: {a}{b}{c}{d}.", "Fark: {=1000*d+100*c+10*b+a} − {=1000*a+100*b+10*c+d} = {x}."], ["Largest: {d}{c}{b}{a}; smallest: {a}{b}{c}{d}.", "Difference: {=1000*d+100*c+10*b+a} − {=1000*a+100*b+10*c+d} = {x}."], ["Größte: {d}{c}{b}{a}; kleinste: {a}{b}{c}{d}.", "Differenz: {=1000*d+100*c+10*b+a} − {=1000*a+100*b+10*c+d} = {x}."])),
    // Kurgular: en büyük − en küçük, toplam, sıfırlı en küçük, rakamlar toplamı, rakamlar çarpımı
    scenarios: [
      {},
      K({ a: { min: 1, max: 3 }, e1: { min: 1, max: 2 }, e2: { min: 1, max: 3 }, b: "a + e1", c: "b + e2", x: "(100 * c + 10 * b + a) + (100 * a + 10 * b + c)", d1: "(100 * c + 10 * b + a) - (100 * a + 10 * b + c)", d2: "100 * c + 10 * b + a", d3: "(a + b + c) * 111", d4: "x + 10" },
        ["c <= 9", "d3 != x"],
        T("{a}, {b} ve {c} rakamlarıyla, rakamları farklı yazılabilecek en büyük ve en küçük üç basamaklı sayıların toplamı kaçtır?", "With the digits {a}, {b} and {c}, all different, what is the sum of the largest and smallest three-digit numbers?", "Mit den Ziffern {a}, {b} und {c}, alle verschieden: Wie groß ist die Summe der größten und der kleinsten dreistelligen Zahl?"),
        S(["En büyük {c}{b}{a}, en küçük {a}{b}{c}.", "{=100*c+10*b+a} + {=100*a+10*b+c} = {x}."], ["Largest {c}{b}{a}, smallest {a}{b}{c}.", "{=100*c+10*b+a} + {=100*a+10*b+c} = {x}."], ["Größte {c}{b}{a}, kleinste {a}{b}{c}.", "{=100*c+10*b+a} + {=100*a+10*b+c} = {x}."])),
      K({ a: { min: 1, max: 4 }, e1: { min: 1, max: 2 }, e2: { min: 1, max: 3 }, b: "a + e1", c: "b + e2", x: "1000 * a + 10 * b + c", d1: "100 * a + 10 * b + c", d2: "1000 * a + 100 * b + 10 * c", d3: "1000 * b + 10 * a + c", d4: "1000 * c + 100 * b + 10 * a" },
        ["c <= 9"],
        T("0, {a}, {b} ve {c} rakamlarının her biri birer kez kullanılarak yazılabilecek en küçük dört basamaklı sayı kaçtır?", "Using each of the digits 0, {a}, {b} and {c} once, what is the smallest four-digit number?", "Mit den Ziffern 0, {a}, {b} und {c}, jede genau einmal: Welches ist die kleinste vierstellige Zahl?"),
        S(["Sayı 0 ile başlayamaz; ilk basamağa en küçük sıfır olmayan rakam {a} gelir.", "Sonra 0, {b}, {c}: {x}."], ["A number cannot start with 0; the first digit is the smallest non-zero digit {a}.", "Then 0, {b}, {c}: {x}."], ["Eine Zahl beginnt nicht mit 0; vorne steht die kleinste von 0 verschiedene Ziffer {a}.", "Dann 0, {b}, {c}: {x}."])),
      K({ s: { min: 10, max: 18 }, x: "10 * (s - 9) + 9", d1: "90 + s - 9", d2: "10 * (s - 9) + 8", d3: "s * 10", d4: "10 * (s - 8) + 8" },
        [],
        T("Rakamları toplamı {s} olan en küçük iki basamaklı sayı kaçtır?", "What is the smallest two-digit number whose digits add up to {s}?", "Welches ist die kleinste zweistellige Zahl mit Quersumme {s}?"),
        S(["Onlar basamağı küçük olsun diye birler basamağı en büyük (9) seçilir.", "Onlar: {s} − 9 = {=s-9}; sayı {x}."], ["To keep the tens digit small, take the largest units digit (9).", "Tens: {s} − 9 = {=s-9}; the number is {x}."], ["Damit die Zehnerziffer klein bleibt, nimm die größte Einerziffer (9).", "Zehner: {s} − 9 = {=s-9}; die Zahl ist {x}."])),
      K({ t: { values: [1, 2, 3, 4, 5, 6] }, p: "pick(t, 12, 18, 24, 20, 36, 16)", x: "pick(t, 26, 29, 38, 45, 49, 28)", d1: "pick(t, 34, 36, 46, 54, 66, 44)", d2: "pick(t, 62, 92, 83, 25, 94, 82)", d3: "pick(t, 43, 63, 64, 52, 94, 82) - 1", d4: "pick(t, 34, 92, 46, 45, 66, 44) + 2" },
        [],
        T("Rakamları çarpımı {p} olan en küçük iki basamaklı sayı kaçtır?", "What is the smallest two-digit number whose digits multiply to {p}?", "Welches ist die kleinste zweistellige Zahl, deren Ziffern das Produkt {p} haben?"),
        S(["{p} sayısını iki rakamın çarpımı olarak yazmanın yolları denenir.", "Onlar basamağı en küçük olan seçilir: {x}."], ["Try the ways to write {p} as a product of two digits.", "Pick the one with the smallest tens digit: {x}."], ["Probiere die Zerlegungen von {p} in zwei Ziffern.", "Nimm die mit der kleinsten Zehnerziffer: {x}."])),
    ],
  });

  // ---------- 6) Kolay: sayı doğrusu ve aralıklar ----------
  add({
    id: "mat-tyt-sayi-dogrusu", level: 1,
    ...K({ a: { min: -20, max: 5 }, g: { min: 4, max: 30 }, b: "a + g", x: "b - a - 1", d1: "b - a", d2: "b - a + 1", d3: "abs(a)", d4: "b + a" },
      ["a != 0", "b != 0", "a < 0"],
      T("Sayı doğrusunda {a} ile {b} arasında (uçlar hariç) kaç tam sayı vardır?", "On the number line, how many whole numbers lie strictly between {a} and {b}?", "Wie viele ganze Zahlen liegen auf dem Zahlenstrahl echt zwischen {a} und {b}?"),
      S(["Uçlar dahil {b} − ({a}) + 1 = {=b-a+1} tam sayı vardır.", "İki uç çıkarılır: {x}."], ["Including the ends there are {b} − ({a}) + 1 = {=b-a+1} whole numbers.", "Remove the two ends: {x}."], ["Mit den Enden sind es {b} − ({a}) + 1 = {=b-a+1} ganze Zahlen.", "Ohne die beiden Enden: {x}."])),
    // Kurgular: aradaki tam sayılar, uzaklık, orta nokta, simetrik noktalar toplamı, belli uzaklıktaki tam sayılar
    scenarios: [
      {},
      K({ a: { min: -15, max: -1 }, b: { min: 1, max: 15 }, x: "b - a", d1: "b", d2: "abs(a)", d3: "b - a + 1", d4: "b - a - 1" },
        ["b + a != 0"],
        T("Sayı doğrusunda A noktası {a}, B noktası {b} sayısını gösteriyor. A ile B arasındaki uzaklık kaç birimdir?", "On the number line, A is at {a} and B is at {b}. How far apart are A and B?", "Auf dem Zahlenstrahl liegt A bei {a} und B bei {b}. Wie weit sind A und B voneinander entfernt?"),
        S(["Uzaklık |{b} − ({a})|.", "= {x} birim. (Sık hata: sayıları toplamak.)"], ["Distance |{b} − ({a})|.", "= {x} units. (Common mistake: adding the numbers.)"], ["Abstand |{b} − ({a})|.", "= {x} Einheiten. (Häufiger Fehler: die Zahlen addieren.)"])),
      K({ a: { min: -20, max: 10 }, h: { min: 2, max: 15 }, b: "a + 2 * h", x: "a + h", d1: "h", d2: "b - a", d3: "a + h + 1", d4: "(b - a) / 4" },
        ["a != 0", "x != 0", "d4 != d1"],
        T("Sayı doğrusunda {a} ve {b} sayılarına eşit uzaklıktaki nokta hangi sayıyı gösterir?", "On the number line, which number is the same distance from {a} and from {b}?", "Welche Zahl auf dem Zahlenstrahl ist gleich weit von {a} und von {b} entfernt?"),
        S(["Orta nokta iki sayının ortalamasıdır.", "({a} + {b}) / 2 = {x}."], ["The midpoint is the mean of the two numbers.", "({a} + {b}) / 2 = {x}."], ["Der Mittelpunkt ist der Mittelwert der beiden Zahlen.", "({a} + {b}) / 2 = {x}."])),
      K({ c: { min: -9, max: 12 }, d: { min: 2, max: 9 }, x: "2 * c", d1: "c", d2: "2 * d", d3: "c + d", d4: "2 * c + d" },
        ["c != 0", "c != d"],
        T("Sayı doğrusunda {c} sayısına uzaklığı {d} birim olan iki sayının toplamı kaçtır?", "On the number line, two numbers are {d} units from {c}. What is their sum?", "Auf dem Zahlenstrahl liegen zwei Zahlen {d} Einheiten von {c} entfernt. Wie groß ist ihre Summe?"),
        S(["Bu sayılar {c} − {d} = {=c-d} ve {c} + {d} = {=c+d}.", "Toplam: {x}. ({c} bu iki sayının ortasıdır.)"], ["They are {c} − {d} = {=c-d} and {c} + {d} = {=c+d}.", "Sum: {x}. ({c} lies in the middle.)"], ["Es sind {c} − {d} = {=c-d} und {c} + {d} = {=c+d}.", "Summe: {x}. ({c} liegt in der Mitte.)"])),
      K({ d: { min: 2, max: 12 }, x: "2 * d + 1", d1: "2 * d", d2: "d + 1", d3: "2 * d - 1", d4: "d" },
        [],
        T("Sayı doğrusunda 0 noktasına uzaklığı {d} birimden fazla olmayan kaç tam sayı vardır?", "How many whole numbers are at most {d} units from 0 on the number line?", "Wie viele ganze Zahlen sind auf dem Zahlenstrahl höchstens {d} Einheiten von 0 entfernt?"),
        S(["Bu sayılar −{d} ile {d} arasındadır (0 dahil).", "{d} + {d} + 1 = {x}."], ["They run from −{d} to {d}, with 0.", "{d} + {d} + 1 = {x}."], ["Sie reichen von −{d} bis {d}, mit 0.", "{d} + {d} + 1 = {x}."])),
    ],
  });

  // ---------- 7) Orta: bölünebilme 2 ----------
  add({
    id: "mat-tyt-bolunebilme-2", level: 2,
    ...K({ p: { min: 1, max: 9 }, q: { min: 0, max: 9 }, x: "(18 - (p + q) % 9) % 9", d1: "(18 - (p + q) % 9) % 9 + 1", d2: "(p + q) % 9", d3: "(18 - (p + q) % 3) % 3", d4: "(p + q) % 9 + 1" },
      ["(p + q) % 9 != 0"],
      T("{p}A{q} üç basamaklı sayısı 9'a tam bölünebiliyorsa A rakamı kaçtır? (A, 0 ile 8 arasında tek bir değer alır.)", "The three-digit number {p}A{q} is divisible by 9. What is the digit A? (A has one value from 0 to 8.)", "Die dreistellige Zahl {p}A{q} ist durch 9 teilbar. Welche Ziffer ist A? (A hat einen Wert von 0 bis 8.)"),
      S(["9'a bölünebilme: rakamlar toplamı 9'un katı olmalı.", "{p} + A + {q} = {=p+q} + A ⇒ A = {x}."], ["Divisible by 9: the digit sum must be a multiple of 9.", "{p} + A + {q} = {=p+q} + A ⇒ A = {x}."], ["Teilbar durch 9: die Quersumme muss ein Vielfaches von 9 sein.", "{p} + A + {q} = {=p+q} + A ⇒ A = {x}."])),
    // Kurgular: 9 kuralı, 3 kuralı (değerlerin toplamı), 4 kuralı, 11 kuralı, 6 kuralı
    scenarios: [
      {},
      K({ p: { min: 1, max: 9 }, q: { min: 0, max: 9 }, r: "(3 - (p + q) % 3) % 3", x: "3 * r + 9 + if(r == 0, 9, 0)", d1: "4 * r + 1", d2: "r + 3", d3: "r + 9", d4: "45" },
        [],
        T("{p}A{q} üç basamaklı sayısı 3'e tam bölünebiliyorsa A rakamının alabileceği değerlerin toplamı kaçtır?", "The three-digit number {p}A{q} is divisible by 3. What is the sum of all possible values of the digit A?", "Die dreistellige Zahl {p}A{q} ist durch 3 teilbar. Wie groß ist die Summe aller möglichen Ziffern A?"),
        S(["{=p+q} + A sayısı 3'ün katı olmalı: A = {r}, {=r+3}, {=r+6}{if:r==0|, 9|}.", "Toplam: {x}."], ["{=p+q} + A must be a multiple of 3: A = {r}, {=r+3}, {=r+6}{if:r==0|, 9|}.", "Sum: {x}."], ["{=p+q} + A muss ein Vielfaches von 3 sein: A = {r}, {=r+3}, {=r+6}{if:r==0|, 9|}.", "Summe: {x}."])),
      K({ p: { min: 1, max: 9 }, q: { min: 1, max: 9 }, x: "if(q % 2 == 0, 3, 2)", d1: "if(q % 2 == 0, 2, 3)", d2: "5", d3: "1", d4: "4" },
        [],
        T("{p}{q}A üç basamaklı bir sayıdır ve 4'e tam bölünür. A rakamı kaç farklı değer alabilir?", "{p}{q}A is a three-digit number divisible by 4. How many different values can the digit A take?", "{p}{q}A ist eine dreistellige Zahl, die durch 4 teilbar ist. Wie viele Werte kann die Ziffer A annehmen?"),
        S(["4'e bölünebilme için son iki basamak {q}A, 4'ün katı olmalıdır.", "{q}0'dan {q}9'a kadar 4'ün katları sayılır: {x} tane."], ["For divisibility by 4 the last two digits {q}A must be a multiple of 4.", "Count multiples of 4 from {q}0 to {q}9: {x}."], ["Für Teilbarkeit durch 4 muss {q}A ein Vielfaches von 4 sein.", "Zähle die Vielfachen von 4 von {q}0 bis {q}9: {x}."])),
      K({ a: { min: 1, max: 9 }, b: { min: 0, max: 9 }, c: { min: 0, max: 9 }, d: { min: 0, max: 9 }, N: "1000 * a + 100 * b + 10 * c + d", x: "N % 11", d1: "(a + b + c + d) % 11", d2: "N % 10", d3: "(N + 1) % 11", d4: "(N + 5) % 11" },
        ["d2 != x"],
        T("{N} sayısının 11 ile bölümünden kalan kaçtır?", "What remainder does {N} leave when divided by 11?", "Welchen Rest lässt {N} bei Division durch 11?"),
        S(["11 kuralı: sağdan başlayıp rakamları + − + − işaretleriyle toplanır.", "{d} − {c} + {b} − {a} = {=d-c+b-a}; 11'e göre kalan {x}."], ["Rule for 11: add the digits from the right with signs + − + −.", "{d} − {c} + {b} − {a} = {=d-c+b-a}; remainder mod 11 is {x}."], ["Regel für 11: Ziffern von rechts mit + − + − addieren.", "{d} − {c} + {b} − {a} = {=d-c+b-a}; Rest mod 11 ist {x}."])),
      K({ p: { min: 1, max: 9 }, x: "if((p + 0) % 3 == 0, 1, 0) + if((p + 2) % 3 == 0, 1, 0) + if((p + 4) % 3 == 0, 1, 0) + if((p + 6) % 3 == 0, 1, 0) + if((p + 8) % 3 == 0, 1, 0)", d1: "5", d2: "x + 1", d3: "x + 2", d4: "x + 3" },
        [],
        T("{p}A iki basamaklı sayısı 6'ya tam bölünebiliyorsa A rakamı kaç farklı değer alabilir?", "The two-digit number {p}A is divisible by 6. How many different values can the digit A take?", "Die zweistellige Zahl {p}A ist durch 6 teilbar. Wie viele Werte kann die Ziffer A annehmen?"),
        S(["6'ya bölünebilme: hem 2'ye (A çift) hem 3'e ({p} + A, 3'ün katı) bölünmeli.", "0, 2, 4, 6 ve 8 rakamlarından uyanlar sayılır: {x}."], ["Divisible by 6: by 2 (A even) and by 3 ({p} + A a multiple of 3).", "Count the fitting A among 0, 2, 4, 6, 8: {x}."], ["Teilbar durch 6: durch 2 (A gerade) und durch 3 ({p} + A Vielfaches von 3).", "Zähle passende A unter 0, 2, 4, 6, 8: {x}."])),
    ],
  });

  // ---------- 8) Orta: sayarak çözülen problemler ----------
  add({
    id: "mat-tyt-sayarak-cozum", level: 2,
    ...K({ n: { min: 20, max: 300 }, x: "if(n >= 100, 9 + 180 + 3 * (n - 99), 9 + 2 * (n - 9))", d1: "n", d2: "2 * n", d3: "if(n >= 100, 9 + 180 + 3 * (n - 99), 9 + 2 * (n - 9)) + 9", d4: "3 * n" },
      [],
      T("{n} sayfalık bir kitabın sayfaları 1'den başlanarak numaralandırılıyor. Bunun için toplam kaç rakam kullanılır?", "The pages of a {n}-page book are numbered starting from 1. How many digits are used in total?", "Die Seiten eines Buches mit {n} Seiten werden ab 1 nummeriert. Wie viele Ziffern werden insgesamt verwendet?"),
      S(["1–9: 9 rakam; 10–99: 90 · 2 = 180 rakam; 100 ve sonrası sayfa başına 3 rakam.", "Toplam: {x}."], ["1–9: 9 digits; 10–99: 90 · 2 = 180 digits; from 100 on 3 digits per page.", "Total: {x}."], ["1–9: 9 Ziffern; 10–99: 90 · 2 = 180 Ziffern; ab 100 je 3 Ziffern.", "Summe: {x}."])),
    // Kurgular: sayfa numarası, çit direkleri, ip kesme, merdiven basamağı, bir rakamın kaç kez yazıldığı
    scenarios: [
      {},
      K({ L: { values: [24, 30, 36, 40, 48, 60, 72, 90, 120] }, d: { values: [2, 3, 4, 6] }, x: "L / d + 1", d1: "L / d", d2: "L / d - 1", d3: "L * d", d4: "L / d + 2" },
        ["L % d == 0"],
        T("{L} m uzunluğundaki düz bir yolun bir kenarına, iki uca da gelecek şekilde {d} m arayla direk dikilecek. Kaç direk gerekir?", "Posts are put along one side of a straight {L} m path, {d} m apart, with one at each end. How many posts are needed?", "Entlang eines geraden Weges von {L} m werden im Abstand von {d} m Pfosten gesetzt, auch an beiden Enden. Wie viele Pfosten braucht man?"),
        S(["Aralık sayısı {L} / {d} = {=L/d}.", "Direk sayısı aralık sayısından 1 fazladır: {x}."], ["Number of gaps {L} / {d} = {=L/d}.", "There is one more post than gaps: {x}."], ["Anzahl der Abstände {L} / {d} = {=L/d}.", "Es gibt einen Pfosten mehr als Abstände: {x}."])),
      K({ n: { min: 3, max: 15 }, t: { values: [2, 3, 4, 5] }, x: "(n - 1) * t", d1: "n * t", d2: "(n + 1) * t", d3: "n - 1", d4: "(n - 2) * t" },
        [],
        T("Bir ip {n} eşit parçaya kesilecek. Her kesim {t} dakika sürüyorsa iş kaç dakikada biter?", "A rope is cut into {n} equal pieces. Each cut takes {t} minutes. How many minutes does the job take?", "Ein Seil wird in {n} gleiche Stücke geschnitten. Jeder Schnitt dauert {t} Minuten. Wie viele Minuten dauert die Arbeit?"),
        S(["{n} parça için {n} − 1 = {=n-1} kesim gerekir.", "{=n-1} · {t} = {x} dakika."], ["{n} pieces need {n} − 1 = {=n-1} cuts.", "{=n-1} · {t} = {x} minutes."], ["{n} Stücke brauchen {n} − 1 = {=n-1} Schnitte.", "{=n-1} · {t} = {x} Minuten."]),
        { unit: T("dk", "min", "min") }),
      K({ k: { min: 3, max: 12 }, s: { values: [10, 12, 15, 16, 18, 20] }, t: { min: 1, max: 4 }, x: "(k - 1) * s * t", d1: "k * s * t", d2: "(k - 1) * s", d3: "(k + 1) * s * t", d4: "k * s" },
        [],
        T("Bir binada her kat arası {s} basamaklıdır. Zemin katı 1. kat sayan biri 1. kattan {k}. kata çıkıyor ve her basamağı {t} saniyede çıkıyor. Kaç saniye sürer?", "In a building there are {s} steps between floors. Counting the ground floor as floor 1, someone climbs from floor 1 to floor {k}, taking {t} seconds per step. How many seconds does it take?", "In einem Gebäude liegen zwischen den Stockwerken {s} Stufen. Das Erdgeschoss zählt als Stockwerk 1. Jemand steigt von Stockwerk 1 nach {k} und braucht pro Stufe {t} Sekunden. Wie viele Sekunden dauert es?"),
        S(["1. kattan {k}. kata {=k-1} kat arası çıkılır.", "{=k-1} · {s} · {t} = {x} saniye."], ["From floor 1 to floor {k} there are {=k-1} flights.", "{=k-1} · {s} · {t} = {x} seconds."], ["Von Stockwerk 1 nach {k} sind es {=k-1} Treppen.", "{=k-1} · {s} · {t} = {x} Sekunden."]),
        { unit: "s" }),
      K({ n: { min: 20, max: 99 }, D: { min: 1, max: 9 }, x: "floor((n - D) / 10) + 1 + if(n >= 10 * D + 9, 10, if(n >= 10 * D, n - 10 * D + 1, 0))", d1: "floor(n / 10)", d2: "x + 1", d3: "x - 1", d4: "x + 10" },
        ["n >= D", "d3 >= 0", "d1 != x"],
        T("1'den {n} sayısına kadar bütün tam sayılar art arda yazılıyor. Bu yazımda {D} rakamı toplam kaç kez kullanılır?", "All whole numbers from 1 to {n} are written one after another. How many times is the digit {D} used?", "Alle ganzen Zahlen von 1 bis {n} werden hintereinander geschrieben. Wie oft wird die Ziffer {D} verwendet?"),
        S(["Birler basamağında {D}: {D}, {=D+10}, … sayılır.", "Onlar basamağında {D}: {=10*D} ile {=10*D+9} arası (n'yi aşmadan) sayılır; toplam {x}."], ["{D} in the units place: count {D}, {=D+10}, …", "{D} in the tens place: count from {=10*D} to {=10*D+9} (not past n); total {x}."], ["{D} an der Einerstelle: zähle {D}, {=D+10}, …", "{D} an der Zehnerstelle: zähle von {=10*D} bis {=10*D+9} (nicht über n); insgesamt {x}."])),
    ],
  });
})();
