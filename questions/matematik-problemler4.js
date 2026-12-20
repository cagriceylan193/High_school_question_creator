// MATEMATİK · Problemler 4: faiz, indirim, ortalama, oranlı paylaşım, sayı problemleri, ölçek, tarifeler, tablo — TYT (grade 9) (#219).
// Her kalıp kendi ailesidir; 5 kurgu. Maarif sınıfı questions/_mufredat-matematik.js'te (0 = yalnız TYT).
// Tüm metinler bu proje için özgün olarak yazılmıştır. Cevaplar kodla hesaplanır;
// tools/solvers-matematik-problemler4.js bağımsız olarak (yıl yıl, kişi kişi, dakika dakika ilerleyerek ya da tam sayıları deneyerek) yeniden hesaplar.
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const add = (t) => QB.add({ subject: "matematik", topic: "mat-problemler", grade: 9, celdiriciIsaret: true, ...t });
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
  const TL = { unit: "TL" };

  // ---------- 1) Kolay: basit faiz ----------
  add({
    id: "mat-tyt-basit-faiz", level: 1,
    ...K({ P: { values: [2000, 5000, 8000, 10000, 20000] }, r: { values: [10, 12, 15, 20, 25] }, t: { min: 1, max: 4 }, x: "P * r * t / 100", d1: "P * r / 100", d2: "P + P * r * t / 100", d3: "P * r * t / 10", d4: "P * (r + t) / 100" },
      [],
      T("{P} TL, yıllık %{r} basit faizle {t} yıllığına bankaya yatırılıyor. Bu sürede kaç TL faiz alınır?", "{P} TL is deposited for {t} years at {r}% simple interest per year. How much interest does it earn?", "{P} TL werden für {t} Jahre zu {r} % einfachen Zinsen pro Jahr angelegt. Wie viele Zinsen bringt das?"),
      S(["Bir yıllık faiz: {P} · {r} / 100 = {=P*r/100} TL.", "{t} yılda: {=P*r/100} · {t} = {x} TL."], ["Interest per year: {P} · {r} / 100 = {=P*r/100} TL.", "In {t} years: {=P*r/100} · {t} = {x} TL."], ["Zinsen pro Jahr: {P} · {r} / 100 = {=P*r/100} TL.", "In {t} Jahren: {=P*r/100} · {t} = {x} TL."]),
      TL),
    // Kurgular: faiz, toplam para, faiz oranı, süre, aylık faiz
    scenarios: [
      {},
      K({ P: { values: [3000, 4000, 6000, 10000] }, r: { values: [10, 15, 20, 30] }, t: { min: 1, max: 3 }, x: "P + P * r * t / 100", d1: "P * r * t / 100", d2: "P + P * r / 100", d3: "P * (1 + r / 100) * t", d4: "P + P * r * t / 10" },
        [],
        T("Bir kişi {P} TL'yi yıllık %{r} basit faizle {t} yıl bankada tutuyor. Süre sonunda hesabında kaç TL olur?", "Someone keeps {P} TL in a bank for {t} years at {r}% simple interest per year. How much is in the account at the end?", "Jemand legt {P} TL für {t} Jahre zu {r} % einfachen Zinsen pro Jahr an. Wie viel ist am Ende auf dem Konto?"),
        S(["Faiz: {P} · {r} · {t} / 100 = {=P*r*t/100} TL.", "Toplam: {P} + {=P*r*t/100} = {x} TL. (Sık hata: yalnız faizi vermek.)"], ["Interest: {P} · {r} · {t} / 100 = {=P*r*t/100} TL.", "Total: {P} + {=P*r*t/100} = {x} TL. (Common mistake: giving only the interest.)"], ["Zinsen: {P} · {r} · {t} / 100 = {=P*r*t/100} TL.", "Gesamt: {P} + {=P*r*t/100} = {x} TL. (Häufiger Fehler: nur die Zinsen angeben.)"]),
        TL),
      K({ P: { values: [2000, 4000, 5000, 8000] }, r: { values: [5, 10, 15, 20, 25] }, t: { min: 2, max: 4 }, F: "P * r * t / 100", x: "r", d1: "r * t", d2: "F / t", d3: "r / 2", d4: "r + 5" },
        ["d3 == round(d3)"],
        T("{P} TL, {t} yıl sonunda basit faizle {F} TL faiz getiriyor. Yıllık faiz oranı yüzde kaçtır?", "{P} TL earns {F} TL simple interest in {t} years. What is the yearly interest rate, in percent?", "{P} TL bringen in {t} Jahren {F} TL einfache Zinsen. Wie hoch ist der Jahreszins in Prozent?"),
        S(["Bir yılda {F} / {t} = {=F/t} TL faiz.", "Oran: {=F/t} / {P} · 100 = %{x}."], ["Per year {F} / {t} = {=F/t} TL interest.", "Rate: {=F/t} / {P} · 100 = {x}%."], ["Pro Jahr {F} / {t} = {=F/t} TL Zinsen.", "Satz: {=F/t} / {P} · 100 = {x} %."])),
      K({ P: { values: [1000, 2000, 5000, 10000] }, r: { values: [10, 20, 25] }, t: { min: 2, max: 6 }, F: "P * r * t / 100", x: "t", d1: "t + 1", d2: "F / P", d3: "2 * t", d4: "t - 1" },
        ["d2 == round(d2 * 10) / 10", "d1 != d2"],
        T("{P} TL, yıllık %{r} basit faizle kaç yılda {F} TL faiz getirir?", "In how many years does {P} TL earn {F} TL at {r}% simple interest per year?", "In wie vielen Jahren bringen {P} TL bei {r} % einfachen Zinsen pro Jahr {F} TL Zinsen?"),
        S(["Bir yılın faizi {P} · {r} / 100 = {=P*r/100} TL.", "{F} / {=P*r/100} = {x} yıl."], ["One year's interest is {P} · {r} / 100 = {=P*r/100} TL.", "{F} / {=P*r/100} = {x} years."], ["Die Zinsen für ein Jahr sind {P} · {r} / 100 = {=P*r/100} TL.", "{F} / {=P*r/100} = {x} Jahre."]),
        { unit: T("yıl", "years", "Jahre") }),
      K({ P: { values: [6000, 12000, 24000, 36000] }, r: { values: [12, 18, 24, 30] }, ay: { values: [3, 4, 6, 8, 9] }, x: "P * r * ay / 1200", d1: "P * r * ay / 100", d2: "P * r / 100", d3: "P * r * ay / 120", d4: "P * r / 1200" },
        [],
        T("{P} TL, yıllık %{r} basit faizle {ay} ay bankada kalıyor. Kaç TL faiz alınır?", "{P} TL stays in a bank for {ay} months at {r}% simple interest per year. How much interest is earned?", "{P} TL liegen {ay} Monate bei {r} % einfachen Zinsen pro Jahr auf der Bank. Wie viele Zinsen gibt es?"),
        S(["Oran yıllık; {ay} ay, yılın {ay}/12 kadarıdır.", "{P} · {r} / 100 · {ay} / 12 = {x} TL."], ["The rate is yearly; {ay} months are {ay}/12 of a year.", "{P} · {r} / 100 · {ay} / 12 = {x} TL."], ["Der Satz gilt pro Jahr; {ay} Monate sind {ay}/12 eines Jahres.", "{P} · {r} / 100 · {ay} / 12 = {x} TL."]),
        TL),
    ],
  });

  // ---------- 2) Orta: art arda indirim ve zam ----------
  add({
    id: "mat-tyt-indirim-zincir", level: 2,
    ...K({ P: { values: [200, 400, 500, 800, 1000, 2000] }, a: { values: [10, 20, 25, 30, 40, 50] }, b: { values: [10, 20, 25, 50] }, x: "P * (100 - a) * (100 - b) / 10000", d1: "P * (100 - a - b) / 100", d2: "P * (100 - a) / 100", d3: "P * a * b / 10000", d4: "P - P * (100 - a) * (100 - b) / 10000" },
      ["x == round(x)", "d1 > 0"],
      T("Etiket fiyatı {P} TL olan bir ürüne önce %{a}, sonra indirimli fiyat üzerinden %{b} indirim yapılıyor. Ürünün son fiyatı kaç TL olur?", "An item tagged {P} TL is first reduced by {a}%, then the reduced price is cut by another {b}%. What is the final price?", "Ein Artikel kostet {P} TL. Erst gibt es {a} % Rabatt, dann auf den reduzierten Preis noch {b} %. Wie hoch ist der Endpreis?"),
      S(["İlk indirimden sonra: {P} · {=(100-a)/100} = {=P*(100-a)/100} TL.", "İkinci indirimden sonra: {=P*(100-a)/100} · {=(100-b)/100} = {x} TL. (Sık hata: %{=a+b} indirim yapmak.)"], ["After the first cut: {P} · {=(100-a)/100} = {=P*(100-a)/100} TL.", "After the second: {=P*(100-a)/100} · {=(100-b)/100} = {x} TL. (Common mistake: taking {=a+b}% off.)"], ["Nach dem ersten Rabatt: {P} · {=(100-a)/100} = {=P*(100-a)/100} TL.", "Nach dem zweiten: {=P*(100-a)/100} · {=(100-b)/100} = {x} TL. (Häufiger Fehler: {=a+b} % abziehen.)"]),
      TL),
    // Kurgular: art arda indirim, tek indirime eşdeğer oran, zam sonra indirim, son fiyattan ilk fiyat, KDV dahil fiyat
    scenarios: [
      {},
      K({ a: { values: [10, 20, 30, 40, 50] }, b: { values: [10, 20, 25, 50] }, x: "a + b - a * b / 100", d1: "a + b", d2: "a * b / 100", d3: "(a + b) / 2", d4: "a + b + a * b / 100" },
        ["x == round(x)", "d2 == round(d2)", "d3 == round(d3)"],
        T("Bir ürüne art arda %{a} ve %{b} indirim yapılıyor. Bu iki indirim, tek seferde yüzde kaçlık bir indirime eşittir?", "An item gets a {a}% discount followed by a {b}% discount. What single percentage discount is this equal to?", "Ein Artikel bekommt nacheinander {a} % und {b} % Rabatt. Welchem einzelnen Rabatt in Prozent entspricht das?"),
        S(["100 TL'lik bir ürün düşünülür: önce {=100-a} TL, sonra {=(100-a)*(100-b)/100} TL olur.", "Toplam indirim: 100 − {=(100-a)*(100-b)/100} = %{x}."], ["Take an item at 100: it becomes {=100-a}, then {=(100-a)*(100-b)/100}.", "Total discount: 100 − {=(100-a)*(100-b)/100} = {x}%."], ["Nimm einen Artikel zu 100: erst {=100-a}, dann {=(100-a)*(100-b)/100}.", "Gesamtrabatt: 100 − {=(100-a)*(100-b)/100} = {x} %."])),
      K({ P: { values: [100, 200, 400, 500, 1000] }, z: { values: [10, 20, 25, 50] }, x: "P * (100 + z) * (100 - z) / 10000", d1: "P", d2: "P * (100 + z) / 100", d3: "P * (100 - z) / 100", d4: "P - P * z / 100 + 1" },
        ["x == round(x)"],
        T("{P} TL olan bir ürünün fiyatına önce %{z} zam yapılıyor, ardından yeni fiyat üzerinden %{z} indirim yapılıyor. Son fiyat kaç TL olur?", "An item costing {P} TL is raised by {z}%, then the new price is cut by {z}%. What is the final price?", "Ein Artikel zu {P} TL wird um {z} % teurer, danach wird der neue Preis um {z} % gesenkt. Wie hoch ist der Endpreis?"),
        S(["Zamlı fiyat: {P} · {=(100+z)/100} = {=P*(100+z)/100} TL.", "İndirimli: {=P*(100+z)/100} · {=(100-z)/100} = {x} TL. (Başa dönülmez.)"], ["Raised price: {P} · {=(100+z)/100} = {=P*(100+z)/100} TL.", "After the cut: {=P*(100+z)/100} · {=(100-z)/100} = {x} TL. (You do not get back to the start.)"], ["Erhöhter Preis: {P} · {=(100+z)/100} = {=P*(100+z)/100} TL.", "Nach der Senkung: {=P*(100+z)/100} · {=(100-z)/100} = {x} TL. (Man landet nicht beim Anfangspreis.)"]),
        TL),
      K({ P: { values: [200, 300, 400, 500, 600, 800, 1000] }, a: { values: [10, 20, 25, 40, 50] }, F: "P * (100 - a) / 100", x: "P", d1: "F * (100 + a) / 100", d2: "F + a", d3: "F", d4: "P + F * a / 100" },
        ["d1 == round(d1)", "d4 == round(d4)"],
        T("%{a} indirim yapıldıktan sonra bir ürün {F} TL'ye satılıyor. Ürünün indirimden önceki fiyatı kaç TL idi?", "After a {a}% discount an item sells for {F} TL. What was its price before the discount?", "Nach {a} % Rabatt kostet ein Artikel {F} TL. Wie viel kostete er vor dem Rabatt?"),
        S(["İndirimli fiyat ilk fiyatın %{=100-a} kadarıdır.", "{F} / {=(100-a)/100} = {x} TL. (Sık hata: {F} TL'ye %{a} eklemek.)"], ["The sale price is {=100-a}% of the original.", "{F} / {=(100-a)/100} = {x} TL. (Common mistake: adding {a}% to {F} TL.)"], ["Der reduzierte Preis ist {=100-a} % des Ausgangspreises.", "{F} / {=(100-a)/100} = {x} TL. (Häufiger Fehler: {a} % auf {F} TL aufschlagen.)"]),
        TL),
      K({ P: { values: [100, 250, 500, 750, 1000, 1500] }, k: { values: [10, 20] }, x: "P * (100 + k) / 100", d1: "P * k / 100", d2: "P + k", d3: "P * (100 - k) / 100", d4: "P * (100 + 2 * k) / 100" },
        ["x == round(x)"],
        T("Vergisiz fiyatı {P} TL olan bir ürüne %{k} KDV ekleniyor. Ürünün KDV dahil fiyatı kaç TL olur?", "An item costs {P} TL before tax, and {k}% VAT is added. What is the price including VAT?", "Ein Artikel kostet {P} TL ohne Steuer; es kommen {k} % Mehrwertsteuer dazu. Wie hoch ist der Preis mit Steuer?"),
        S(["KDV: {P} · {k} / 100 = {=P*k/100} TL.", "KDV dahil: {P} + {=P*k/100} = {x} TL."], ["VAT: {P} · {k} / 100 = {=P*k/100} TL.", "With VAT: {P} + {=P*k/100} = {x} TL."], ["Steuer: {P} · {k} / 100 = {=P*k/100} TL.", "Mit Steuer: {P} + {=P*k/100} = {x} TL."]),
        TL),
    ],
  });

  // ---------- 3) Orta: ortalama problemleri ----------
  add({
    id: "mat-tyt-ortalama-2", level: 2,
    ...K({ n: { min: 4, max: 20 }, o: { min: 50, max: 80 }, y: { min: 60, max: 100 }, x: "(n * o + y) / (n + 1)", d1: "(o + y) / 2", d2: "(n * o + y) / n", d3: "o + y / (n + 1)", d4: "o + 1" },
      ["x == round(x)", "y != o", "d1 == round(d1)", "d2 == round(d2 * 10) / 10"],
      T("{n} öğrencili bir sınıfın not ortalaması {o} olarak hesaplanmıştır. Sınıfa notu {y} olan yeni bir öğrenci katılınca ortalama kaç olur?", "A class of {n} students has a mean score of {o}. A new student with score {y} joins. What is the new mean?", "Eine Klasse mit {n} Personen hat den Notendurchschnitt {o}. Eine neue Person mit {y} Punkten kommt dazu. Wie lautet der neue Durchschnitt?"),
      S(["Notlar toplamı: {n} · {o} = {=n*o}; yeni toplam {=n*o+y}.", "Yeni ortalama: {=n*o+y} / {=n+1} = {x}. (Sık hata: iki sayının ortalamasını almak.)"], ["Total: {n} · {o} = {=n*o}; new total {=n*o+y}.", "New mean: {=n*o+y} / {=n+1} = {x}. (Common mistake: averaging the two numbers.)"], ["Summe: {n} · {o} = {=n*o}; neue Summe {=n*o+y}.", "Neuer Durchschnitt: {=n*o+y} / {=n+1} = {x}. (Häufiger Fehler: die zwei Zahlen mitteln.)"])),
    // Kurgular: yeni öğrenci, çıkan sayı, iki grubun birleşimi, eksik not, ardışık sayılar
    scenarios: [
      {},
      K({ n: { min: 5, max: 12 }, o: { min: 10, max: 30 }, e: { min: 1, max: 5 }, x: "n * o - (n - 1) * (o + e)", d1: "o - e", d2: "o + e", d3: "n * o", d4: "e * n" },
        ["x > 0"],
        T("{n} sayının ortalaması {o} olarak bulunuyor. Bu sayılardan biri çıkarılınca kalanların ortalaması {=o+e} oluyor. Çıkarılan sayı kaçtır?", "{n} numbers have a mean of {o}. When one is removed, the mean of the rest is {=o+e}. Which number was removed?", "{n} Zahlen haben den Mittelwert {o}. Entfernt man eine, ist der Mittelwert der übrigen {=o+e}. Welche Zahl wurde entfernt?"),
        S(["İlk toplam: {n} · {o} = {=n*o}; kalan {=n-1} sayının toplamı: {=n-1} · {=o+e} = {=(n-1)*(o+e)}.", "Çıkarılan: {=n*o} − {=(n-1)*(o+e)} = {x}."], ["First total: {n} · {o} = {=n*o}; the remaining {=n-1} add to {=n-1} · {=o+e} = {=(n-1)*(o+e)}.", "Removed: {=n*o} − {=(n-1)*(o+e)} = {x}."], ["Erste Summe: {n} · {o} = {=n*o}; die übrigen {=n-1} ergeben {=n-1} · {=o+e} = {=(n-1)*(o+e)}.", "Entfernt: {=n*o} − {=(n-1)*(o+e)} = {x}."])),
      K({ a: { min: 10, max: 25 }, b: { min: 10, max: 25 }, p: { min: 50, max: 80 }, q: { min: 60, max: 95 }, x: "(a * p + b * q) / (a + b)", d1: "(p + q) / 2", d2: "(a * p + b * q) / 2", d3: "(a * q + b * p) / (a + b)", d4: "(p + q) / 2 + 1" },
        ["a != b", "p != q", "x == round(x)", "d1 == round(d1)", "d3 == round(d3 * 10) / 10"],
        T("{a} kişilik A grubunun ortalaması {p}, {b} kişilik B grubunun ortalaması ise {q} olarak ölçülmüştür. İki grup birlikte düşünüldüğünde ortalama kaç olur?", "Group A of {a} people has mean {p}, group B of {b} people has mean {q}. What is the mean of both groups together?", "Gruppe A mit {a} Personen hat den Mittelwert {p}, Gruppe B mit {b} Personen den Mittelwert {q}. Wie groß ist der gemeinsame Mittelwert?"),
        S(["Toplamlar: {a} · {p} = {=a*p} ve {b} · {q} = {=b*q}.", "({=a*p} + {=b*q}) / {=a+b} = {x}. (Gruplar eşit büyüklükte değil.)"], ["Totals: {a} · {p} = {=a*p} and {b} · {q} = {=b*q}.", "({=a*p} + {=b*q}) / {=a+b} = {x}. (The groups differ in size.)"], ["Summen: {a} · {p} = {=a*p} und {b} · {q} = {=b*q}.", "({=a*p} + {=b*q}) / {=a+b} = {x}. (Die Gruppen sind verschieden groß.)"])),
      K({ s1: { min: 50, max: 90 }, s2: { min: 50, max: 90 }, h: { min: 65, max: 85 }, x: "3 * h - s1 - s2", d1: "h", d2: "(s1 + s2) / 2", d3: "2 * h - s1", d4: "3 * h - s1" },
        ["x <= 100", "x > 0", "d2 == round(d2)"],
        T("Bir öğrencinin ilk iki sınav notu {s1} ve {s2}. Üç sınavın ortalamasının {h} olması için üçüncü sınavdan kaç alması gerekir?", "A student scored {s1} and {s2} in the first two tests. What score in the third test makes the mean of the three tests {h}?", "Eine Schülerin hat in den ersten zwei Tests {s1} und {s2}. Wie viele Punkte braucht sie im dritten Test für einen Durchschnitt von {h}?"),
        S(["Üç notun toplamı 3 · {h} = {=3*h} olmalı.", "{=3*h} − {s1} − {s2} = {x}."], ["The three scores must add to 3 · {h} = {=3*h}.", "{=3*h} − {s1} − {s2} = {x}."], ["Die drei Noten müssen zusammen 3 · {h} = {=3*h} ergeben.", "{=3*h} − {s1} − {s2} = {x}."])),
      K({ k: { values: [3, 5, 7] }, m: { min: 10, max: 60 }, x: "m - (k - 1) / 2", d1: "m", d2: "m - k", d3: "m / k", d4: "m - (k - 1)" },
        [],
        T("Ardışık {k} tam sayının ortalaması {m} olarak veriliyor. Bu sayıların en küçüğü kaçtır?", "The mean of {k} consecutive whole numbers is {m}. What is the smallest of them?", "Der Mittelwert von {k} aufeinanderfolgenden ganzen Zahlen ist {m}. Welche ist die kleinste?"),
        S(["Ardışık tek sayıda sayının ortalaması ortadaki sayıdır: {m}.", "Ortadan {=(k-1)/2} adım geri: {x}."], ["For an odd count of consecutive numbers the mean is the middle one: {m}.", "Go {=(k-1)/2} steps back: {x}."], ["Bei einer ungeraden Anzahl aufeinanderfolgender Zahlen ist der Mittelwert die mittlere: {m}.", "{=(k-1)/2} Schritte zurück: {x}."])),
    ],
  });

  // ---------- 4) Orta: oranlı paylaşım ----------
  add({
    id: "mat-tyt-oranli-paylasim", level: 2,
    ...K({ a: { min: 1, max: 5 }, b: { min: 2, max: 6 }, c: { min: 3, max: 7 }, u: { values: [100, 200, 500, 1000] }, M: "(a + b + c) * u", x: "c * u", d1: "M / 3", d2: "a * u", d3: "b * u", d4: "(a + c) * u" },
      ["a < b", "gcd(a, b) == 1", "b < c", "d1 == round(d1)"],
      T("{M} TL, üç kardeş arasında {a} : {b} : {c} oranında paylaştırılıyor. En çok pay alan kardeş kaç TL alır?", "{M} TL is shared among three siblings in the ratio {a} : {b} : {c}. How much does the sibling with the largest share get?", "{M} TL werden unter drei Geschwistern im Verhältnis {a} : {b} : {c} aufgeteilt. Wie viel bekommt das Geschwister mit dem größten Anteil?"),
      S(["Toplam pay: {a} + {b} + {c} = {=a+b+c}; bir pay {M} / {=a+b+c} = {u} TL.", "En büyük pay: {c} · {u} = {x} TL."], ["Total parts: {a} + {b} + {c} = {=a+b+c}; one part is {M} / {=a+b+c} = {u} TL.", "Largest share: {c} · {u} = {x} TL."], ["Anteile gesamt: {a} + {b} + {c} = {=a+b+c}; ein Anteil {M} / {=a+b+c} = {u} TL.", "Größter Anteil: {c} · {u} = {x} TL."]),
      TL),
    // Kurgular: üç kişiye paylaşım, oran ve fark, yaş oranı, ters orantılı paylaşım, karışım oranı
    scenarios: [
      {},
      K({ a: { min: 2, max: 7 }, b: { min: 3, max: 9 }, u: { min: 2, max: 12 }, D: "(b - a) * u", x: "b * u", d1: "a * u", d2: "(a + b) * u", d3: "D * b", d4: "b * u + D" },
        ["a < b", "gcd(a, b) == 1"],
        T("İki sayının oranı {a} : {b} ve büyük sayı ile küçük sayının farkı {D} olarak veriliyor. Büyük sayı kaçtır?", "Two numbers are in the ratio {a} : {b}, and the larger minus the smaller is {D}. What is the larger number?", "Zwei Zahlen stehen im Verhältnis {a} : {b}, und die größere minus die kleinere ist {D}. Wie groß ist die größere Zahl?"),
        S(["Sayılar {a}k ve {b}k; fark {=b-a}k = {D} ⇒ k = {u}.", "Büyük sayı: {b} · {u} = {x}."], ["The numbers are {a}k and {b}k; the difference {=b-a}k = {D} ⇒ k = {u}.", "Larger number: {b} · {u} = {x}."], ["Die Zahlen sind {a}k und {b}k; Differenz {=b-a}k = {D} ⇒ k = {u}.", "Größere Zahl: {b} · {u} = {x}."])),
      K({ a: { min: 1, max: 4 }, b: { min: 2, max: 7 }, u: { min: 3, max: 9 }, Y: "(a + b) * u", x: "a * u", d1: "b * u", d2: "Y / 2", d3: "a * Y / b", d4: "a * u + 2" },
        ["a < b", "gcd(a, b) == 1", "d2 == round(d2)", "d3 == round(d3)"],
        T("Bir annenin yaşı ile kızının yaşının oranı {b} : {a} biçimindedir. İkisinin yaşları toplamı {Y} ise kızın yaşı kaçtır?", "A mother's and her daughter's ages are in the ratio {b} : {a}. Their ages add up to {Y}. How old is the daughter?", "Das Alter einer Mutter und ihrer Tochter steht im Verhältnis {b} : {a}. Zusammen sind sie {Y} Jahre alt. Wie alt ist die Tochter?"),
        S(["Yaşlar {b}k ve {a}k; toplam {=a+b}k = {Y} ⇒ k = {u}.", "Kızın yaşı: {a} · {u} = {x}."], ["Ages {b}k and {a}k; total {=a+b}k = {Y} ⇒ k = {u}.", "Daughter: {a} · {u} = {x}."], ["Alter {b}k und {a}k; Summe {=a+b}k = {Y} ⇒ k = {u}.", "Tochter: {a} · {u} = {x}."])),
      K({ a: { values: [2, 3, 4] }, b: { values: [3, 4, 6] }, u: { values: [12, 24, 36, 60] }, M: "(b + a) * u", x: "b * u", d1: "a * u", d2: "M / 2", d3: "(b - a) * u", d4: "M - a" },
        ["a < b", "gcd(a, b) == 1", "d2 == round(d2)"],
        T("{M} TL, iki işçi arasında çalıştıkları gün sayılarıyla doğru orantılı paylaştırılıyor. Birinci işçi {a}, ikinci işçi {b} gün çalıştı. İkinci işçi kaç TL alır?", "{M} TL is shared between two workers in proportion to the days they worked. The first worked {a} days, the second {b} days. How much does the second get?", "{M} TL werden zwischen zwei Arbeitern im Verhältnis ihrer Arbeitstage geteilt. Der erste arbeitete {a}, der zweite {b} Tage. Wie viel bekommt der zweite?"),
        S(["Toplam gün: {=a+b}; bir günün payı {M} / {=a+b} = {u} TL.", "İkinci işçi: {b} · {u} = {x} TL."], ["Total days: {=a+b}; one day is worth {M} / {=a+b} = {u} TL.", "Second worker: {b} · {u} = {x} TL."], ["Tage gesamt: {=a+b}; ein Tag ist {M} / {=a+b} = {u} TL wert.", "Zweiter Arbeiter: {b} · {u} = {x} TL."]),
        TL),
      K({ a: { min: 1, max: 4 }, b: { min: 2, max: 6 }, u: { min: 2, max: 10 }, Su: "b * u", x: "a * u", d1: "b * u / a", d2: "(a + b) * u", d3: "a * b", d4: "a * u + b" },
        ["a < b", "gcd(a, b) == 1", "d1 == round(d1)"],
        T("Bir şerbet, şeker ve suyun {a} : {b} oranında karıştırılmasıyla hazırlanıyor. {Su} bardak su kullanılırsa kaç bardak şeker gerekir?", "A drink is made by mixing sugar and water in the ratio {a} : {b}. If {Su} cups of water are used, how many cups of sugar are needed?", "Ein Getränk wird aus Zucker und Wasser im Verhältnis {a} : {b} gemischt. Wie viele Tassen Zucker braucht man für {Su} Tassen Wasser?"),
        S(["Şeker / su = {a} / {b}.", "Şeker = {Su} · {a} / {b} = {x} bardak."], ["Sugar / water = {a} / {b}.", "Sugar = {Su} · {a} / {b} = {x} cups."], ["Zucker / Wasser = {a} / {b}.", "Zucker = {Su} · {a} / {b} = {x} Tassen."])),
    ],
  });

  // ---------- 5) Orta: sayı problemleri ----------
  add({
    id: "mat-tyt-sayi-problemi-2", level: 2,
    ...K({ k: { min: 2, max: 7 }, e: { min: 1, max: 20 }, n: { min: 3, max: 30 }, R: "k * n + e", x: "n", d1: "R / k", d2: "(R + e) / k", d3: "n + 1", d4: "R - e" },
      ["d1 != round(d1)"],
      T("Bir sayının {k} katına {e} eklenince {R} elde ediliyor. Bu sayı kaçtır?", "{e} more than {k} times a number is {R}. What is the number?", "Das {k}-Fache einer Zahl plus {e} ist {R}. Welche Zahl ist das?"),
      S(["{k}x + {e} = {R} ⇒ {k}x = {=R-e}.", "x = {x}."], ["{k}x + {e} = {R} ⇒ {k}x = {=R-e}.", "x = {x}."], ["{k}x + {e} = {R} ⇒ {k}x = {=R-e}.", "x = {x}."])),
    // Kurgular: kat ve fazla, ardışık çift sayılar, toplam ve fark, kesir problemi, ayak sayısı
    scenarios: [
      {},
      K({ m: { min: 5, max: 40 }, S3: "3 * (2 * m)", x: "2 * m + 2", d1: "2 * m", d2: "2 * m - 2", d3: "S3 / 2", d4: "2 * m + 4" },
        [],
        T("Ardışık üç çift sayının toplamı {S3} olarak bulunuyor. Bu sayıların en büyüğü kaçtır?", "Three consecutive even numbers add up to {S3}. What is the largest of them?", "Drei aufeinanderfolgende gerade Zahlen haben die Summe {S3}. Welche ist die größte?"),
        S(["Ortadaki sayı {S3} / 3 = {=2*m}.", "En büyük: {=2*m} + 2 = {x}."], ["The middle one is {S3} / 3 = {=2*m}.", "The largest: {=2*m} + 2 = {x}."], ["Die mittlere ist {S3} / 3 = {=2*m}.", "Die größte: {=2*m} + 2 = {x}."])),
      K({ p: { min: 5, max: 40 }, q: { min: 2, max: 30 }, Sm: "p + q", F: "p - q", x: "q", d1: "p", d2: "Sm / 2", d3: "F", d4: "Sm - F" },
        ["p > q", "d2 == round(d2)", "d4 != x"],
        T("İki sayının toplamı {Sm} ve farkı {F} olarak veriliyor. Küçük sayı kaçtır?", "Two numbers add up to {Sm} and differ by {F}. What is the smaller number?", "Zwei Zahlen haben die Summe {Sm} und die Differenz {F}. Wie groß ist die kleinere Zahl?"),
        S(["Büyük sayı ({Sm} + {F}) / 2 = {p}.", "Küçük sayı: {Sm} − {p} = {x}."], ["The larger is ({Sm} + {F}) / 2 = {p}.", "The smaller: {Sm} − {p} = {x}."], ["Die größere ist ({Sm} + {F}) / 2 = {p}.", "Die kleinere: {Sm} − {p} = {x}."])),
      K({ a: { values: [2, 3, 4, 5] }, u: { min: 3, max: 15 }, b: { values: [3, 4, 5, 6] }, N: "a * b * u", K1: "N / a", x: "N - K1 - (N - K1) / b", d1: "N - K1", d2: "N / b", d3: "N - N / a - N / b", d4: "(N - K1) / b" },
        ["a != b", "d3 > 0", "d3 != x"],
        T("Bir kitabın önce 1/{a} kadarı, sonra kalan kısmının 1/{b} kadarı okunuyor. Kitap {N} sayfa ise okunmayan kaç sayfa kalır?", "First 1/{a} of a book is read, then 1/{b} of what is left. If the book has {N} pages, how many pages are still unread?", "Zuerst wird 1/{a} eines Buches gelesen, dann 1/{b} des Rests. Das Buch hat {N} Seiten. Wie viele Seiten sind noch ungelesen?"),
        S(["İlk okunan: {N} / {a} = {K1}; kalan {=N-K1}.", "Kalanın 1/{b} kadarı: {=(N-K1)/b}; okunmayan {=N-K1} − {=(N-K1)/b} = {x}. (Sık hata: ikinci kesri bütün kitaba uygulamak.)"], ["First read: {N} / {a} = {K1}; left {=N-K1}.", "1/{b} of that: {=(N-K1)/b}; unread {=N-K1} − {=(N-K1)/b} = {x}. (Common mistake: applying the second fraction to the whole book.)"], ["Zuerst gelesen: {N} / {a} = {K1}; Rest {=N-K1}.", "1/{b} davon: {=(N-K1)/b}; ungelesen {=N-K1} − {=(N-K1)/b} = {x}. (Häufiger Fehler: den zweiten Bruch aufs ganze Buch anwenden.)"]),
        { unit: T("sayfa", "pages", "Seiten") }),
      K({ t: { min: 3, max: 20 }, k: { min: 3, max: 20 }, H: "t + k", A: "2 * t + 4 * k", x: "k", d1: "t", d2: "A / 4", d3: "H / 2", d4: "t + 1" },
        ["t != k", "d2 == round(d2)", "d3 == round(d3)"],
        T("Bir çiftlikte tavuk ve koyunlardan oluşan {H} hayvan var. Hayvanların toplam {A} ayağı olduğuna göre kaç koyun vardır?", "A farm has {H} animals, all hens or sheep. Together they have {A} legs. How many sheep are there?", "Ein Hof hat {H} Tiere, nur Hühner und Schafe. Zusammen haben sie {A} Beine. Wie viele Schafe gibt es?"),
        S(["Hepsi tavuk olsaydı 2 · {H} = {=2*H} ayak olurdu.", "Fazla {=A-2*H} ayağı koyunlar getirir, her koyun 2 fazla: {=A-2*H} / 2 = {x}."], ["If all were hens there would be 2 · {H} = {=2*H} legs.", "The extra {=A-2*H} legs come from sheep, 2 extra each: {=A-2*H} / 2 = {x}."], ["Wären alle Hühner, gäbe es 2 · {H} = {=2*H} Beine.", "Die zusätzlichen {=A-2*H} Beine kommen von Schafen, je 2: {=A-2*H} / 2 = {x}."])),
    ],
  });

  // ---------- 6) Kolay: ölçek ve birimler ----------
  add({
    id: "mat-tyt-olcek-birim", level: 1,
    ...K({ n: { values: [10000, 20000, 50000, 100000, 200000] }, h: { min: 2, max: 15 }, x: "h * n / 100000", d1: "h * n / 1000", d2: "h * n / 100", d3: "h * n", d4: "h * n / 10000" },
      [],
      T("1 : {n} ölçekli bir haritada iki şehir arası {h} cm ölçülüyor. Gerçek uzaklık kaç km'dir?", "On a map of scale 1 : {n}, two towns are {h} cm apart. What is the real distance in km?", "Auf einer Karte im Maßstab 1 : {n} sind zwei Orte {h} cm voneinander entfernt. Wie groß ist die echte Entfernung in km?"),
      S(["Gerçek uzunluk: {h} · {n} = {=h*n} cm.", "1 km = 100 000 cm ⇒ {=h*n} / 100 000 = {x} km."], ["Real length: {h} · {n} = {=h*n} cm.", "1 km = 100 000 cm ⇒ {=h*n} / 100 000 = {x} km."], ["Echte Länge: {h} · {n} = {=h*n} cm.", "1 km = 100 000 cm ⇒ {=h*n} / 100 000 = {x} km."]),
      { unit: "km" }),
    // Kurgular: haritadan gerçek, gerçekten harita, km/sa'ten m/sn'ye, dakikadan saate, ölçekte alan
    scenarios: [
      {},
      K({ n: { values: [50000, 100000, 200000, 500000] }, g: { min: 5, max: 60 }, x: "g * 100000 / n", d1: "g * 1000 / n", d2: "g * n / 100000", d3: "g * 100000 / n * 10", d4: "g / 100" },
        ["x == round(x * 10) / 10"],
        T("Gerçekte {g} km olan bir yol, 1 : {n} ölçekli bir haritada kaç cm ile gösterilir?", "A road that is {g} km long in reality is drawn on a map of scale 1 : {n}. How many cm long is it on the map?", "Eine Straße ist in Wirklichkeit {g} km lang. Wie viele cm misst sie auf einer Karte im Maßstab 1 : {n}?"),
        S(["{g} km = {=g*100000} cm.", "{=g*100000} / {n} = {x} cm."], ["{g} km = {=g*100000} cm.", "{=g*100000} / {n} = {x} cm."], ["{g} km = {=g*100000} cm.", "{=g*100000} / {n} = {x} cm."]),
        { unit: "cm" }),
      K({ v: { values: [18, 36, 54, 72, 90, 108, 126, 144] }, x: "v * 1000 / 3600", d1: "v * 3600 / 1000", d2: "v / 60", d3: "v * 1000 / 60", d4: "v / 2" },
        ["d2 == round(d2 * 10) / 10"],
        T("Saatte {v} km hızla giden bir aracın hızı saniyede kaç metredir?", "A car goes at {v} km per hour. What is its speed in metres per second?", "Ein Auto fährt {v} km pro Stunde. Wie viele Meter pro Sekunde sind das?"),
        S(["1 km = 1000 m, 1 saat = 3600 s.", "{v} · 1000 / 3600 = {x} m/s."], ["1 km = 1000 m, 1 hour = 3600 s.", "{v} · 1000 / 3600 = {x} m/s."], ["1 km = 1000 m, 1 Stunde = 3600 s.", "{v} · 1000 / 3600 = {x} m/s."]),
        { unit: "m/s" }),
      K({ dk: { values: [90, 150, 210, 270, 330, 390, 450] }, x: "dk / 60", d1: "dk / 100", d2: "floor(dk / 60) + (dk % 60) / 100", d3: "dk / 60 + 1", d4: "dk / 30" },
        ["d1 != d2"],
        T("Bir film {dk} dakika sürüyor. Bu süre kaç saattir? Ondalık sayı olarak yazınız.", "A film lasts {dk} minutes. How many hours is that, as a decimal?", "Ein Film dauert {dk} Minuten. Wie viele Stunden sind das, als Dezimalzahl?"),
        S(["1 saat = 60 dakika.", "{dk} / 60 = {x} saat. (Sık hata: dakikayı saatin ondalık kısmı gibi yazmak.)"], ["1 hour = 60 minutes.", "{dk} / 60 = {x} hours. (Common mistake: writing the minutes as decimal hours.)"], ["1 Stunde = 60 Minuten.", "{dk} / 60 = {x} Stunden. (Häufiger Fehler: Minuten als Dezimalstellen schreiben.)"]),
        { unit: T("saat", "h", "h") }),
      K({ k: { values: [100, 200, 500, 1000] }, A: { min: 2, max: 30 }, x: "A * k * k / 10000", d1: "A * k / 10000", d2: "A * k / 100", d3: "A * k * k / 100", d4: "A * k * k / 1000000" },
        ["x == round(x * 100) / 100"],
        T("1 : {k} ölçekli bir planda bir odanın taban alanı {A} cm² görünüyor. Odanın gerçek taban alanı kaç m²'dir?", "On a plan of scale 1 : {k}, a room's floor shows as {A} cm². What is the real floor area in m²?", "Auf einem Plan im Maßstab 1 : {k} hat ein Zimmerboden {A} cm². Wie groß ist die echte Fläche in m²?"),
        S(["Uzunluklar {k} kat, alanlar {k}² kat büyür: {A} · {=k*k} = {=A*k*k} cm².", "1 m² = 10 000 cm² ⇒ {x} m²."], ["Lengths grow by {k}, areas by {k}²: {A} · {=k*k} = {=A*k*k} cm².", "1 m² = 10 000 cm² ⇒ {x} m²."], ["Längen wachsen um {k}, Flächen um {k}²: {A} · {=k*k} = {=A*k*k} cm².", "1 m² = 10 000 cm² ⇒ {x} m²."]),
        { unit: "m²" }),
    ],
  });

  // ---------- 7) Orta: tarifeler ve ücret ----------
  add({
    id: "mat-tyt-ucret-tarife", level: 2,
    ...K({ s: { values: [50, 80, 100, 120] }, b: { values: [2, 3, 4, 5] }, m: { min: 50, max: 300 }, x: "s + b * m", d1: "b * m", d2: "(s + b) * m", d3: "s + b * m / 2", d4: "s * m" },
      ["m % 10 == 0"],
      T("Bir telefon hattında aylık sabit ücret {s} TL ve konuşulan her dakika {b} TL'dir. Bir ayda {m} dakika konuşan biri kaç TL öder?", "A phone plan costs {s} TL per month plus {b} TL per minute of calls. How much does someone pay after {m} minutes in a month?", "Ein Telefontarif kostet {s} TL im Monat plus {b} TL pro Gesprächsminute. Wie viel zahlt jemand für {m} Minuten im Monat?"),
      S(["Konuşma ücreti: {b} · {m} = {=b*m} TL.", "Toplam: {s} + {=b*m} = {x} TL."], ["Call charge: {b} · {m} = {=b*m} TL.", "Total: {s} + {=b*m} = {x} TL."], ["Gesprächskosten: {b} · {m} = {=b*m} TL.", "Gesamt: {s} + {=b*m} = {x} TL."]),
      TL),
    // Kurgular: sabit + kullanım, iki tarifenin eşitlendiği dakika, kademeli su faturası, abonelikle tasarruf, otopark
    scenarios: [
      {},
      K({ s1: { values: [20, 40, 60] }, b1: { values: [4, 5, 6] }, b2: { values: [1, 2, 3] }, m: { min: 10, max: 60 }, s2: "s1 + (b1 - b2) * m", x: "m", d1: "m + 10", d2: "s2 / b1", d3: "(s1 + s2) / (b1 + b2)", d4: "m - 5" },
        ["b1 > b2", "d2 == round(d2 * 10) / 10", "d3 == round(d3 * 10) / 10"],
        T("A tarifesi aylık {s1} TL ve dakikası {b1} TL, B tarifesi aylık {s2} TL ve dakikası {b2} TL. Kaç dakika konuşulursa iki tarife aynı tutar?", "Plan A costs {s1} TL a month and {b1} TL per minute; plan B costs {s2} TL a month and {b2} TL per minute. After how many minutes do both cost the same?", "Tarif A kostet {s1} TL im Monat und {b1} TL pro Minute, Tarif B {s2} TL im Monat und {b2} TL pro Minute. Nach wie vielen Minuten kosten beide gleich viel?"),
        S(["{s1} + {b1}d = {s2} + {b2}d.", "{=b1-b2}d = {=s2-s1} ⇒ d = {x} dakika."], ["{s1} + {b1}m = {s2} + {b2}m.", "{=b1-b2}m = {=s2-s1} ⇒ m = {x} minutes."], ["{s1} + {b1}m = {s2} + {b2}m.", "{=b1-b2}m = {=s2-s1} ⇒ m = {x} Minuten."]),
        { unit: T("dk", "min", "min") }),
      K({ p1: { values: [10, 12, 15] }, p2: { values: [20, 25, 30] }, L: { values: [10, 15, 20] }, q: { min: 25, max: 60 }, x: "p1 * L + p2 * (q - L)", d1: "p1 * q", d2: "p2 * q", d3: "p1 * L + p2 * q", d4: "(p1 + p2) * q / 2" },
        ["q > L"],
        T("Bir şehirde su faturasında ilk {L} m³ için m³ başına {p1} TL, sonraki her m³ için {p2} TL alınıyor. {q} m³ su kullanan bir ev kaç TL öder?", "A city charges {p1} TL per m³ for the first {L} m³ of water and {p2} TL for every further m³. How much does a home using {q} m³ pay?", "Eine Stadt berechnet für die ersten {L} m³ Wasser {p1} TL pro m³ und für jeden weiteren m³ {p2} TL. Wie viel zahlt ein Haushalt für {q} m³?"),
        S(["İlk {L} m³: {L} · {p1} = {=L*p1} TL.", "Kalan {=q-L} m³: {=q-L} · {p2} = {=(q-L)*p2} TL; toplam {x} TL."], ["First {L} m³: {L} · {p1} = {=L*p1} TL.", "Remaining {=q-L} m³: {=q-L} · {p2} = {=(q-L)*p2} TL; total {x} TL."], ["Erste {L} m³: {L} · {p1} = {=L*p1} TL.", "Restliche {=q-L} m³: {=q-L} · {p2} = {=(q-L)*p2} TL; gesamt {x} TL."]),
        TL),
      K({ t: { values: [25, 30, 40, 50] }, A: { values: [300, 400, 500, 600] }, n: { min: 15, max: 30 }, x: "t * n - A", d1: "t * n", d2: "A", d3: "A / t", d4: "t * n - A + t" },
        ["t * n > A"],
        T("Bir spor salonunda tek giriş {t} TL, aylık sınırsız üyelik {A} TL. Ayda {n} kez giden biri üyelik alırsa tek tek ödemeye göre kaç TL tasarruf eder?", "A gym charges {t} TL per visit or {A} TL for an unlimited monthly pass. Someone goes {n} times a month. How much do they save with the pass compared with paying each time?", "Ein Fitnessstudio kostet {t} TL pro Besuch oder {A} TL für eine Monatskarte. Jemand geht {n}-mal im Monat. Wie viel spart die Person mit der Karte?"),
        S(["Tek tek: {t} · {n} = {=t*n} TL.", "Tasarruf: {=t*n} − {A} = {x} TL."], ["Pay per visit: {t} · {n} = {=t*n} TL.", "Saving: {=t*n} − {A} = {x} TL."], ["Einzeln: {t} · {n} = {=t*n} TL.", "Ersparnis: {=t*n} − {A} = {x} TL."]),
        TL),
      K({ f: { values: [20, 30, 40] }, s: { values: [10, 15, 20] }, h: { min: 2, max: 9 }, x: "f + s * (h - 1)", d1: "f * h", d2: "f + s * h", d3: "s * h", d4: "f + s * (h - 2)" },
        [],
        T("Bir otopark ilk saat için {f} TL, sonraki her saat için {s} TL alıyor. {h} saat park eden bir araç kaç TL öder?", "A car park charges {f} TL for the first hour and {s} TL for each further hour. How much does a car parked for {h} hours pay?", "Ein Parkhaus verlangt {f} TL für die erste Stunde und {s} TL für jede weitere. Wie viel zahlt ein Auto, das {h} Stunden parkt?"),
        S(["İlk saat {f} TL; kalan {=h-1} saat · {s} = {=s*(h-1)} TL.", "Toplam: {x} TL."], ["First hour {f} TL; the other {=h-1} hours · {s} = {=s*(h-1)} TL.", "Total: {x} TL."], ["Erste Stunde {f} TL; die übrigen {=h-1} Stunden · {s} = {=s*(h-1)} TL.", "Gesamt: {x} TL."]),
        TL),
    ],
  });

  // ---------- 8) Kolay: metindeki tablodan okuma ----------
  add({
    id: "mat-tyt-tablo-okuma", level: 1,
    ...K({ a: { min: 10, max: 40 }, b: { min: 10, max: 40 }, c: { min: 10, max: 40 }, d: { min: 10, max: 40 }, x: "max(max(a, b), max(c, d)) - min(min(a, b), min(c, d))", d1: "max(max(a, b), max(c, d))", d2: "a + b + c + d", d3: "abs(a - d)", d4: "(a + b + c + d) / 4" },
      ["a != b", "c != d", "d4 == round(d4)"],
      T("Bir kırtasiyenin dört günlük defter satışları şöyle: Pazartesi {a}, Salı {b}, Çarşamba {c}, Perşembe {d}. En çok ve en az satılan günler arasındaki fark kaç defterdir?", "A stationery shop sold notebooks over four days: Monday {a}, Tuesday {b}, Wednesday {c}, Thursday {d}. What is the difference between the best and the worst day?", "Ein Schreibwarenladen verkaufte an vier Tagen Hefte: Montag {a}, Dienstag {b}, Mittwoch {c}, Donnerstag {d}. Wie groß ist der Unterschied zwischen dem besten und dem schwächsten Tag?"),
      S(["En çok: {=max(max(a,b),max(c,d))}; en az: {=min(min(a,b),min(c,d))}.", "Fark: {x}."], ["Most: {=max(max(a,b),max(c,d))}; least: {=min(min(a,b),min(c,d))}.", "Difference: {x}."], ["Meiste: {=max(max(a,b),max(c,d))}; wenigste: {=min(min(a,b),min(c,d))}.", "Unterschied: {x}."])),
    // Kurgular: en büyük − en küçük, toplam, ortalama, yüzde pay, iki ürünün karşılaştırması
    scenarios: [
      {},
      K({ a: { min: 5, max: 30 }, b: { min: 5, max: 30 }, c: { min: 5, max: 30 }, x: "a + b + c", d1: "a + b", d2: "max(max(a, b), c) * 3", d3: "a + b + c + 10", d4: "(a + b + c) / 3" },
        ["d4 == round(d4)", "d2 != x"],
        T("Bir kütüphanede üç sınıfın ödünç aldığı kitap sayıları: 9-A {a}, 9-B {b}, 9-C {c}. Üç sınıf toplam kaç kitap almıştır?", "Books borrowed from a library by three classes: 9-A {a}, 9-B {b}, 9-C {c}. How many books did the three classes borrow in total?", "Ausgeliehene Bücher dreier Klassen: 9-A {a}, 9-B {b}, 9-C {c}. Wie viele Bücher haben die drei Klassen zusammen ausgeliehen?"),
        S(["Tablodaki sayılar toplanır.", "{a} + {b} + {c} = {x}."], ["Add the numbers in the table.", "{a} + {b} + {c} = {x}."], ["Die Zahlen der Tabelle addieren.", "{a} + {b} + {c} = {x}."])),
      K({ a: { min: 12, max: 30 }, b: { min: 12, max: 30 }, c: { min: 12, max: 30 }, d: { min: 12, max: 30 }, e: { min: 12, max: 30 }, x: "(a + b + c + d + e) / 5", d1: "(a + b + c + d + e) / 4", d2: "a + b + c + d + e", d3: "(max(a, e) + min(a, e)) / 2", d4: "(a + b + c + d + e) / 5 + 1" },
        ["x == round(x)", "d3 == round(d3)", "d1 == round(d1 * 10) / 10"],
        T("Bir haftanın iş günlerinde ölçülen öğle sıcaklıkları (°C): {a}, {b}, {c}, {d}, {e}. Bu beş günün ortalama sıcaklığı kaç °C'dir?", "Midday temperatures (°C) on the five weekdays were {a}, {b}, {c}, {d}, {e}. What was the mean temperature?", "Die Mittagstemperaturen (°C) an fünf Werktagen waren {a}, {b}, {c}, {d}, {e}. Wie hoch war der Mittelwert?"),
        S(["Toplam: {=a+b+c+d+e}.", "{=a+b+c+d+e} / 5 = {x} °C."], ["Total: {=a+b+c+d+e}.", "{=a+b+c+d+e} / 5 = {x} °C."], ["Summe: {=a+b+c+d+e}.", "{=a+b+c+d+e} / 5 = {x} °C."]),
        { unit: "°C" }),
      K({ u: { values: [5, 10, 20] }, p: { min: 1, max: 6 }, q: { min: 1, max: 6 }, r: { min: 1, max: 6 }, a: "p * u", b: "q * u", c: "r * u", x: "100 * a / (a + b + c)", d1: "a", d2: "100 * a / (b + c)", d3: "100 * b / (a + b + c)", d4: "100 / 3" },
        ["x == round(x)", "d3 != x", "d2 == round(d2 * 10) / 10"],
        T("Bir ankette öğrencilerin en sevdiği spor sorulmuş: futbol {a}, basketbol {b}, voleybol {c} kişi. Futbolu seçenler ankete katılanların yüzde kaçıdır?", "A survey asked students their favourite sport: football {a}, basketball {b}, volleyball {c}. What percent of the students chose football?", "In einer Umfrage nach dem Lieblingssport: Fußball {a}, Basketball {b}, Volleyball {c}. Wie viel Prozent wählten Fußball?"),
        S(["Katılan: {a} + {b} + {c} = {=a+b+c}.", "{a} / {=a+b+c} · 100 = %{x}."], ["Total: {a} + {b} + {c} = {=a+b+c}.", "{a} / {=a+b+c} · 100 = {x}%."], ["Gesamt: {a} + {b} + {c} = {=a+b+c}.", "{a} / {=a+b+c} · 100 = {x} %."])),
      K({ a1: { min: 10, max: 40 }, a2: { min: 10, max: 40 }, b1: { min: 10, max: 40 }, b2: { min: 10, max: 40 }, x: "abs((a1 + a2) - (b1 + b2))", d1: "abs(a1 - b1)", d2: "a1 + a2 + b1 + b2", d3: "abs(a2 - b2)", d4: "abs((a1 + a2) - (b1 + b2)) + 2" },
        ["x != 0", "d1 != 0", "d3 != 0"],
        T("Bir pastanede iki günde satılan ürünler: elmalı kurabiye 1. gün {a1}, 2. gün {a2}; çikolatalı kurabiye 1. gün {b1}, 2. gün {b2}. İki günün toplamında iki kurabiye türünün satış farkı kaçtır?", "A bakery's sales over two days: apple cookies {a1} on day 1 and {a2} on day 2; chocolate cookies {b1} on day 1 and {b2} on day 2. Over both days, what is the difference between the two kinds?", "Verkäufe einer Bäckerei an zwei Tagen: Apfelkekse Tag 1 {a1}, Tag 2 {a2}; Schokokekse Tag 1 {b1}, Tag 2 {b2}. Wie groß ist über beide Tage der Unterschied zwischen den Sorten?"),
        S(["Elmalı toplam: {=a1+a2}; çikolatalı toplam: {=b1+b2}.", "Fark: {x}."], ["Apple total: {=a1+a2}; chocolate total: {=b1+b2}.", "Difference: {x}."], ["Apfel gesamt: {=a1+a2}; Schoko gesamt: {=b1+b2}.", "Unterschied: {x}."])),
    ],
  });
})();
