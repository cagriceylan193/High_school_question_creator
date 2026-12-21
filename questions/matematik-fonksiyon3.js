// MATEMATİK · AYT fonksiyonlar ve olasılık — fonksiyon sayısı, tek ve çift fonksiyonlar, olasılık kuralları (#238).
// Her kalıp kendi ailesidir; 5 kurgu. Maarif sınıfı questions/_mufredat-matematik.js'te (0 = yalnız AYT).
// Tüm metinler bu proje için özgün olarak yazılmıştır. Cevaplar kodla hesaplanır;
// tools/solvers-matematik-fonksiyon3.js bağımsız olarak fonksiyonları ve olayları tek tek sayarak (küçük kümelerde
// bütün eşlemeleri, olasılıkta bütün sonuçları listeleyerek) yeniden hesaplar.
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const S = (tr, en, de) => ({ tr, en, de });
  const add = (topic) => (t) => QB.add({ subject: "matematik", topic, grade: 11, celdiriciIsaret: true, ...t });
  const distinct = (exprs) => {
    const out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(1000000 * (${exprs[i]})) != round(1000000 * (${exprs[j]}))`);
    return out;
  };
  const ANS = ["x", "d1", "d2", "d3", "d4"];
  const K = (vars, where, text, steps, extra) => ({ vars, where: [...distinct(ANS), ...where], answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"], text, steps, ...(extra || {}) });
  const KS = { kesir: true };
  const fonk = add("mat-fonksiyon");
  const olas = add("mat-olasilik");

  // ---------- 1) Orta: fonksiyon sayısı ----------
  fonk({
    id: "mat-ayt-fonksiyon-sayisi", level: 2,
    ...K({ m: { min: 2, max: 4 }, n: { min: 2, max: 4 }, x: "pow(n, m)", d1: "pow(m, n)", d2: "m * n", d3: "perm(n, m)", d4: "pow(n, m) - n" },
      ["m != n", "n >= m"],
      T("{m} öğrencinin her biri {n} kulüpten tam birine yazılacak; kulüplerden bazıları boş kalabilir. Bu kayıt, öğrenciler kümesinden kulüpler kümesine bir fonksiyondur. Kaç farklı kayıt yapılabilir?",
        "Each of {m} students joins exactly one of {n} clubs; some clubs may stay empty. This is a function from the set of students to the set of clubs. How many different sign-ups are possible?",
        "Jeder von {m} Schülern tritt genau einem von {n} Klubs bei; manche Klubs dürfen leer bleiben. Das ist eine Funktion von der Schülermenge in die Klubmenge. Wie viele verschiedene Anmeldungen sind möglich?"),
      S(["Fonksiyonda tanım kümesinin her elemanı değer kümesinden tam bir elemanla eşlenir.", "{m} öğrencinin her biri için {n} seçenek var: {n}<sup>{m}</sup>.", "{x} fonksiyon. (Sık hata: {m}<sup>{n}</sup> almak.)"],
        ["Each element of A is paired with exactly one element of B.", "Each of the {m} elements of A has {n} choices: {n}<sup>{m}</sup>.", "{x} functions. (Common mistake: taking {m}<sup>{n}</sup>.)"],
        ["Jedes Element von A wird genau einem Element von B zugeordnet.", "Jedes der {m} Elemente von A hat {n} Möglichkeiten: {n}<sup>{m}</sup>.", "{x} Funktionen. (Häufiger Fehler: {m}<sup>{n}</sup> nehmen.)"])),
    // Kurgular: tüm fonksiyonlar, birebir fonksiyonlar, sabit olmayan fonksiyonlar, bire bir ve örten, bir değeri sabitlenmiş fonksiyonlar
    scenarios: [
      {},
      K({ m: { min: 2, max: 4 }, n: { min: 3, max: 6 }, x: "perm(n, m)", d1: "pow(n, m)", d2: "comb(n, m)", d3: "pow(m, n)", d4: "fact(n)" },
        ["n > m"],
        T("s(A) = {m} ve s(B) = {n} olduğuna göre A'dan B'ye tanımlı kaç farklı birebir fonksiyon vardır?",
          "s(A) = {m} and s(B) = {n}. How many different one-to-one functions from A to B are there?",
          "s(A) = {m} und s(B) = {n}. Wie viele verschiedene injektive Funktionen von A nach B gibt es?"),
        S(["Birebir fonksiyonda farklı elemanlar farklı görüntülere gider.", "İlk eleman {n}, ikinci {=n-1} … seçenekle: P({n}, {m}) = {n}! / {=n-m}!.", "{x}."],
          ["In a one-to-one function different elements go to different images.", "The first element has {n} choices, the second {=n-1}, …: P({n}, {m}) = {n}! / {=n-m}!.", "{x}."],
          ["Bei einer injektiven Funktion haben verschiedene Elemente verschiedene Bilder.", "Das erste Element hat {n} Möglichkeiten, das zweite {=n-1}, …: P({n}, {m}) = {n}! / {=n-m}!.", "{x}."])),
      K({ m: { min: 2, max: 4 }, n: { min: 2, max: 5 }, x: "pow(n, m) - n", d1: "pow(n, m)", d2: "pow(n, m) - 1", d3: "n", d4: "pow(m, n) - m" },
        ["m != n"],
        T("s(A) = {m} ve s(B) = {n} olduğuna göre A'dan B'ye tanımlı sabit olmayan kaç fonksiyon vardır?",
          "s(A) = {m} and s(B) = {n}. How many non-constant functions from A to B are there?",
          "s(A) = {m} und s(B) = {n}. Wie viele nicht konstante Funktionen von A nach B gibt es?"),
        S(["Tüm fonksiyonlar: {n}<sup>{m}</sup> = {=pow(n,m)}.", "Sabit fonksiyonlar, her şeyi B'nin tek bir elemanına götürür: {n} tane.", "{=pow(n,m)} − {n} = {x}."],
          ["All functions: {n}<sup>{m}</sup> = {=pow(n,m)}.", "Constant functions send everything to one element of B: {n} of them.", "{=pow(n,m)} − {n} = {x}."],
          ["Alle Funktionen: {n}<sup>{m}</sup> = {=pow(n,m)}.", "Konstante Funktionen bilden alles auf ein Element von B ab: {n} Stück.", "{=pow(n,m)} − {n} = {x}."])),
      K({ n: { min: 3, max: 6 }, x: "fact(n)", d1: "pow(n, n)", d2: "n * n", d3: "fact(n - 1)", d4: "2 * n" },
        ["d2 != x", "d4 != x"],
        T("s(A) = s(B) = {n} olduğuna göre A'dan B'ye tanımlı kaç farklı birebir ve örten fonksiyon vardır?",
          "s(A) = s(B) = {n}. How many different one-to-one and onto functions from A to B are there?",
          "s(A) = s(B) = {n}. Wie viele verschiedene bijektive Funktionen von A nach B gibt es?"),
        S(["Eleman sayıları eşit olduğunda birebir her fonksiyon aynı zamanda örtendir.", "Seçenekler {n}, {=n-1}, …, 1: {n}!.", "{x}."],
          ["When the sets have equal size, every one-to-one function is also onto.", "The choices are {n}, {=n-1}, …, 1: {n}!.", "{x}."],
          ["Bei gleicher Elementanzahl ist jede injektive Funktion auch surjektiv.", "Die Möglichkeiten sind {n}, {=n-1}, …, 1: {n}!.", "{x}."])),
      K({ m: { min: 3, max: 5 }, n: { min: 2, max: 4 }, x: "pow(n, m - 1)", d1: "pow(n, m)", d2: "pow(n - 1, m)", d3: "pow(n, m) - 1", d4: "n * (m - 1)" },
        ["m != n"],
        T("s(A) = {m} ve s(B) = {n} olmak üzere a ∈ A ve b ∈ B önceden seçilmiş elemanlardır. A'dan B'ye tanımlı fonksiyonların kaçında f(a) = b olur?",
          "s(A) = {m} and s(B) = {n}; a ∈ A and b ∈ B are fixed elements. In how many functions from A to B is f(a) = b?",
          "s(A) = {m} und s(B) = {n}; a ∈ A und b ∈ B sind fest gewählt. Bei wie vielen Funktionen von A nach B gilt f(a) = b?"),
        S(["f(a) = b sabit: 1 seçenek.", "Kalan {=m-1} elemanın her biri için {n} seçenek: {n}<sup>{=m-1}</sup>.", "{x}."],
          ["f(a) = b is fixed: 1 choice.", "Each of the other {=m-1} elements has {n} choices: {n}<sup>{=m-1}</sup>.", "{x}."],
          ["f(a) = b ist fest: 1 Möglichkeit.", "Jedes der übrigen {=m-1} Elemente hat {n} Möglichkeiten: {n}<sup>{=m-1}</sup>.", "{x}."])),
    ],
  });

  // ---------- 2) Orta: tek ve çift fonksiyonlar ----------
  fonk({
    id: "mat-ayt-tek-cift", level: 2,
    ...K({ a: { min: 1, max: 9 }, v: { min: 2, max: 15 }, w: { min: 1, max: 9 }, x: "v + w", d1: "w - v", d2: "v - w", d3: "2 * v", d4: "v * w" },
      ["d1 != x"],
      T("f çift fonksiyon ve f({a}) = {v} olduğuna göre f(−{a}) + {w} kaçtır?",
        "f is an even function and f({a}) = {v}. What is f(−{a}) + {w}?",
        "f ist eine gerade Funktion und f({a}) = {v}. Wie groß ist f(−{a}) + {w}?"),
      S(["Çift fonksiyonda f(−x) = f(x).", "f(−{a}) = f({a}) = {v}.", "{v} + {w} = {x}."],
        ["For an even function f(−x) = f(x).", "f(−{a}) = f({a}) = {v}.", "{v} + {w} = {x}."],
        ["Für eine gerade Funktion gilt f(−x) = f(x).", "f(−{a}) = f({a}) = {v}.", "{v} + {w} = {x}."])),
    // Kurgular: çift fonksiyonda değer, tek fonksiyonda değer ve f(0), tek fonksiyon olma koşulu, tek ve çiftin çarpımı, polinomun çiftliği
    scenarios: [
      {},
      K({ a: { min: 1, max: 9 }, v: { min: 2, max: 15 }, w: { min: 2, max: 15 }, x: "w - v", d1: "w + v", d2: "v - w", d3: "0 - v", d4: "w" },
        ["v != w"],
        T("f, gerçel sayılarda tanımlı tek fonksiyon ve f({a}) = {v} olduğuna göre f(−{a}) + f(0) + {w} kaçtır?",
          "f is an odd function defined on the reals and f({a}) = {v}. What is f(−{a}) + f(0) + {w}?",
          "f ist eine auf den reellen Zahlen definierte ungerade Funktion mit f({a}) = {v}. Wie groß ist f(−{a}) + f(0) + {w}?"),
        S(["Tek fonksiyonda f(−x) = −f(x): f(−{a}) = −{v}.", "x = 0'da f(0) = −f(0), yani f(0) = 0.", "−{v} + 0 + {w} = {x}."],
          ["For an odd function f(−x) = −f(x): f(−{a}) = −{v}.", "At x = 0, f(0) = −f(0), so f(0) = 0.", "−{v} + 0 + {w} = {x}."],
          ["Für eine ungerade Funktion gilt f(−x) = −f(x): f(−{a}) = −{v}.", "Bei x = 0 ist f(0) = −f(0), also f(0) = 0.", "−{v} + 0 + {w} = {x}."])),
      K({ p: { min: 1, max: 9 }, q: { min: 1, max: 9 }, c: { min: 1, max: 9 }, x: "p - q", d1: "p + q", d2: "q - p", d3: "p", d4: "0 - q" },
        ["p != q"],
        T("f(x) = (m − {p})x<sup>4</sup> + {c}x<sup>3</sup> + (n + {q}) fonksiyonu tek fonksiyon olduğuna göre m + n kaçtır?",
          "f(x) = (m − {p})x<sup>4</sup> + {c}x<sup>3</sup> + (n + {q}) is an odd function. What is m + n?",
          "f(x) = (m − {p})x<sup>4</sup> + {c}x<sup>3</sup> + (n + {q}) ist eine ungerade Funktion. Wie groß ist m + n?"),
        S(["Tek polinom fonksiyonda yalnız tek kuvvetli terimler bulunur; çift kuvvetli terimlerin ve sabitin katsayısı 0'dır.", "m − {p} = 0 ve n + {q} = 0 ⇒ m = {p}, n = −{q}.", "m + n = {x}."],
          ["An odd polynomial has only odd powers; the even-power coefficients and the constant are 0.", "m − {p} = 0 and n + {q} = 0 ⇒ m = {p}, n = −{q}.", "m + n = {x}."],
          ["Ein ungerades Polynom hat nur ungerade Potenzen; gerade Potenzen und Konstante haben den Koeffizienten 0.", "m − {p} = 0 und n + {q} = 0 ⇒ m = {p}, n = −{q}.", "m + n = {x}."])),
      K({ a: { min: 1, max: 9 }, u: { min: 2, max: 9 }, v: { min: 2, max: 9 }, x: "0 - u * v", d1: "u * v", d2: "u + v", d3: "0 - u - v", d4: "u - v" },
        ["u != v"],
        T("f çift, g tek fonksiyondur. f({a}) = {u} ve g({a}) = {v} olduğuna göre (f · g)(−{a}) kaçtır?",
          "f is even and g is odd. f({a}) = {u} and g({a}) = {v}. What is (f · g)(−{a})?",
          "f ist gerade und g ungerade. f({a}) = {u} und g({a}) = {v}. Wie groß ist (f · g)(−{a})?"),
        S(["f(−{a}) = f({a}) = {u}; g(−{a}) = −g({a}) = −{v}.", "(f · g)(−{a}) = {u} · (−{v}).", "{x}. (Çift ile tekin çarpımı tektir.)"],
          ["f(−{a}) = f({a}) = {u}; g(−{a}) = −g({a}) = −{v}.", "(f · g)(−{a}) = {u} · (−{v}).", "{x}. (Even times odd is odd.)"],
          ["f(−{a}) = f({a}) = {u}; g(−{a}) = −g({a}) = −{v}.", "(f · g)(−{a}) = {u} · (−{v}).", "{x}. (Gerade mal ungerade ist ungerade.)"])),
      K({ p: { min: 1, max: 9 }, b: { min: 1, max: 9 }, c: { min: 1, max: 9 }, x: "p", d1: "0 - p", d2: "p + 1", d3: "b", d4: "c" },
        ["p != b", "p != c", "b != c", "p + 1 != b", "p + 1 != c"],
        T("f(x) = {b}x<sup>4</sup> + (k − {p})x<sup>3</sup> + {c}x<sup>2</sup> + 1 fonksiyonu çift fonksiyon olduğuna göre k kaçtır?",
          "f(x) = {b}x<sup>4</sup> + (k − {p})x<sup>3</sup> + {c}x<sup>2</sup> + 1 is an even function. What is k?",
          "f(x) = {b}x<sup>4</sup> + (k − {p})x<sup>3</sup> + {c}x<sup>2</sup> + 1 ist eine gerade Funktion. Wie groß ist k?"),
        S(["Çift polinom fonksiyonda tek kuvvetli terim bulunmaz.", "x<sup>3</sup>'ün katsayısı 0 olmalı: k − {p} = 0.", "k = {x}."],
          ["An even polynomial has no odd powers.", "The coefficient of x<sup>3</sup> must be 0: k − {p} = 0.", "k = {x}."],
          ["Ein gerades Polynom hat keine ungeraden Potenzen.", "Der Koeffizient von x<sup>3</sup> muss 0 sein: k − {p} = 0.", "k = {x}."])),
    ],
  });

  // ---------- 3) Orta: olasılık kuralları ----------
  olas({
    id: "mat-ayt-olasilik-kural", level: 2,
    ...K({ n: { values: [10, 12, 20, 24, 30] }, a: { min: 2, max: 12 }, b: { min: 2, max: 12 }, c: { min: 1, max: 6 }, x: "(a + b - c) / n", d1: "(a + b) / n", d2: "c / n", d3: "(a + b + c) / n", d4: "(a * b) / (n * n)" },
      ["c < a", "c < b", "a + b - c < n", "a + b <= n"],
      T("Bir olayın olasılığı P(A) = {a}/{n}, başka bir olayın olasılığı P(B) = {b}/{n} ve P(A ∩ B) = {c}/{n} olduğuna göre P(A ∪ B) kaçtır?",
        "P(A) = {a}/{n}, P(B) = {b}/{n} and P(A ∩ B) = {c}/{n}. What is P(A ∪ B)?",
        "P(A) = {a}/{n}, P(B) = {b}/{n} und P(A ∩ B) = {c}/{n}. Wie groß ist P(A ∪ B)?"),
      S(["Birleşim kuralı: P(A ∪ B) = P(A) + P(B) − P(A ∩ B).", "= ({a} + {b} − {c}) / {n} = {=a+b-c}/{n}.", "{x}. (Sık hata: kesişimi çıkarmamak.)"],
        ["Addition rule: P(A ∪ B) = P(A) + P(B) − P(A ∩ B).", "= ({a} + {b} − {c}) / {n} = {=a+b-c}/{n}.", "{x}. (Common mistake: not subtracting the intersection.)"],
        ["Additionssatz: P(A ∪ B) = P(A) + P(B) − P(A ∩ B).", "= ({a} + {b} − {c}) / {n} = {=a+b-c}/{n}.", "{x}. (Häufiger Fehler: den Schnitt nicht abziehen.)"]),
      KS),
    // Kurgular: birleşim, bağımsız olayların kesişimi, en az biri, tam k tura, tümleyen
    scenarios: [
      {},
      K({ p: { min: 1, max: 4 }, q: { min: 2, max: 6 }, r: { min: 1, max: 5 }, s: { min: 2, max: 7 }, x: "(p * r) / (q * s)", d1: "(p + r) / (q + s)", d2: "p / q + r / s", d3: "(p * s) / (q * r)", d4: "1 - (p * r) / (q * s)" },
        ["p < q", "r < s", "gcd(p, q) == 1", "gcd(r, s) == 1", "d2 < 1"],
        T("Ayşe'nin bir sınavı geçme olasılığı {p}/{q}, Mert'in başka bir sınavı geçme olasılığı ise {r}/{s} olarak veriliyor. Olaylar bağımsız olduğuna göre ikisinin de geçme olasılığı kaçtır?",
          "Ayşe passes one exam with probability {p}/{q}, and Mert passes another with probability {r}/{s}. The events are independent. What is the probability that both pass?",
          "Ayşe besteht eine Prüfung mit Wahrscheinlichkeit {p}/{q}, Mert eine andere mit Wahrscheinlichkeit {r}/{s}. Die Ereignisse sind unabhängig. Mit welcher Wahrscheinlichkeit bestehen beide?"),
        S(["Bağımsız olaylarda P(A ∩ B) = P(A) · P(B).", "({p}/{q}) · ({r}/{s}) = {=p*r}/{=q*s}.", "{x}."],
          ["For independent events P(A ∩ B) = P(A) · P(B).", "({p}/{q}) · ({r}/{s}) = {=p*r}/{=q*s}.", "{x}."],
          ["Für unabhängige Ereignisse gilt P(A ∩ B) = P(A) · P(B).", "({p}/{q}) · ({r}/{s}) = {=p*r}/{=q*s}.", "{x}."]),
        KS),
      K({ p: { min: 1, max: 4 }, q: { min: 2, max: 6 }, r: { min: 1, max: 5 }, s: { min: 2, max: 7 }, x: "1 - ((q - p) * (s - r)) / (q * s)", d1: "(p * r) / (q * s)", d2: "((q - p) * (s - r)) / (q * s)", d3: "(p * s + q * r) / (q * s)", d4: "(p + r) / (q + s)" },
        ["p < q", "r < s", "gcd(p, q) == 1", "gcd(r, s) == 1", "d3 < 1"],
        T("Bir okçunun hedefi vurma olasılığı {p}/{q}, ikinci okçununki ise {r}/{s} olarak veriliyor. Birbirinden bağımsız atış yapan iki okçudan en az birinin hedefi vurma olasılığı kaçtır?",
          "One archer hits the target with probability {p}/{q}, a second with probability {r}/{s}. They shoot independently. What is the probability that at least one hits?",
          "Ein Bogenschütze trifft mit Wahrscheinlichkeit {p}/{q}, ein zweiter mit {r}/{s}. Sie schießen unabhängig. Mit welcher Wahrscheinlichkeit trifft mindestens einer?"),
        S(["En az biri = 1 − (hiçbiri vurmaz).", "Hiçbiri: ({=q-p}/{q}) · ({=s-r}/{s}) = {=(q-p)*(s-r)}/{=q*s}.", "1 − {=(q-p)*(s-r)}/{=q*s} = {x}."],
          ["At least one = 1 − (neither hits).", "Neither: ({=q-p}/{q}) · ({=s-r}/{s}) = {=(q-p)*(s-r)}/{=q*s}.", "1 − {=(q-p)*(s-r)}/{=q*s} = {x}."],
          ["Mindestens einer = 1 − (keiner trifft).", "Keiner: ({=q-p}/{q}) · ({=s-r}/{s}) = {=(q-p)*(s-r)}/{=q*s}.", "1 − {=(q-p)*(s-r)}/{=q*s} = {x}."]),
        KS),
      K({ n: { min: 3, max: 6 }, k: { min: 1, max: 5 }, N2: "pow(2, n)", x: "comb(n, k) / pow(2, n)", d1: "k / n", d2: "1 / pow(2, n)", d3: "comb(n, k) / pow(2, k)", d4: "k / pow(2, n)" },
        ["k < n", "d3 < 1"],
        T("Hilesiz bir para {n} kez atılıyor. Tam {k} kez tura gelme olasılığı kaçtır?",
          "A fair coin is tossed {n} times. What is the probability of exactly {k} heads?",
          "Eine faire Münze wird {n}-mal geworfen. Wie groß ist die Wahrscheinlichkeit für genau {k}-mal Kopf?"),
        S(["Tüm sonuçlar 2<sup>{n}</sup> = {N2}, hepsi eşit olasılıklı.", "Turaların yeri C({n}, {k}) = {=comb(n,k)} biçimde seçilir.", "{=comb(n,k)}/{N2} = {x}."],
          ["There are 2<sup>{n}</sup> = {N2} equally likely outcomes.", "The positions of the heads can be chosen in C({n}, {k}) = {=comb(n,k)} ways.", "{=comb(n,k)}/{N2} = {x}."],
          ["Es gibt 2<sup>{n}</sup> = {N2} gleich wahrscheinliche Ergebnisse.", "Die Positionen von Kopf lassen sich auf C({n}, {k}) = {=comb(n,k)} Arten wählen.", "{=comb(n,k)}/{N2} = {x}."]),
        KS),
      K({ n: { values: [6, 8, 10, 12, 15, 20] }, a: { min: 1, max: 14 }, x: "(n - a) / n", d1: "a / n", d2: "(n - a) / a", d3: "1 / n", d4: "(n - a - 1) / n" },
        ["a < n", "a != 1", "2 * a != n"],
        T("Bir torbadaki {n} kartın {a} tanesi kırmızıdır. Torbadan rastgele çekilen bir kartın kırmızı olmama olasılığı kaçtır?",
          "{a} of the {n} cards in a bag are red. What is the probability that a card drawn at random is not red?",
          "{a} der {n} Karten in einem Beutel sind rot. Mit welcher Wahrscheinlichkeit ist eine zufällig gezogene Karte nicht rot?"),
        S(["Tümleyen kuralı: P(A′) = 1 − P(A).", "P(kırmızı) = {a}/{n}.", "1 − {a}/{n} = {x}."],
          ["Complement rule: P(A′) = 1 − P(A).", "P(red) = {a}/{n}.", "1 − {a}/{n} = {x}."],
          ["Gegenereignis: P(A′) = 1 − P(A).", "P(rot) = {a}/{n}.", "1 − {a}/{n} = {x}."]),
        KS),
    ],
  });
})();
