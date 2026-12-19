// MATEMATİK · TYT temel matematik — Problemler 2 (#214): kâr–zarar, işçi–havuz, sayı problemleri, saat ve takvim.
// Her kalıp kendi ailesidir (aile yazılmaz); 5 kurgu. Maarif sınıfı questions/_mufredat-matematik.js'te (0 = yalnız TYT).
// Tüm metinler bu proje için özgün olarak yazılmıştır. Cevaplar kodla hesaplanır;
// tools/solvers-matematik-problemler2.js bağımsız olarak (deneyerek, adım adım) yeniden hesaplar.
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
  const INT = ANS.map((v) => `${v} == round(${v})`);
  const TL = "TL";

  // ---------- 1) Orta: kâr ve zarar ----------
  add({
    id: "mat-tyt-kar-zarar", level: 2,
    vars: { C: { values: [80, 120, 150, 200, 240, 300, 400, 500] }, p: { values: [10, 15, 20, 25, 30, 40, 50] },
      x: "C * (100 + p) / 100", d1: "C * p / 100", d2: "C + p", d3: "C * (100 - p) / 100", d4: "C / (1 - p / 100)" },
    where: [...POS, ...INT.slice(0, 4), ...distinct(ANS)],
    answer: "x", unit: TL, distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "Bir kırtasiyeci tanesini {C} TL'ye aldığı sırt çantalarını %{p} kârla satıyor. Bir çantanın satış fiyatı kaç TL'dir?",
      "A stationer buys school bags for {C} TL each and sells them at a {p}% profit. What is the selling price of one bag in TL?",
      "Ein Schreibwarenhändler kauft Schulranzen für je {C} TL und verkauft sie mit {p} % Gewinn. Wie viele TL kostet ein Ranzen im Verkauf?"),
    steps: {
      tr: ["Kâr maliyet üzerinden hesaplanır: {C} · {p}/100 = {=C*p/100} TL.", "Satış fiyatı = maliyet + kâr = {C} + {=C*p/100}.", "Satış fiyatı: {x} TL."],
      en: ["The profit is calculated on the cost: {C} · {p}/100 = {=C*p/100} TL.", "Selling price = cost + profit = {C} + {=C*p/100}.", "Selling price: {x} TL."],
      de: ["Der Gewinn wird auf den Einkaufspreis berechnet: {C} · {p}/100 = {=C*p/100} TL.", "Verkaufspreis = Einkaufspreis + Gewinn = {C} + {=C*p/100}.", "Verkaufspreis: {x} TL."],
    },
    // Kurgular: kârlı satış fiyatı, zararlı satıştan maliyet, kâr yüzdesi, iki malın biri kârlı biri zararlı, toplu alımda birim kâr
    scenarios: [
      {},
      { vars: { C: { values: [100, 120, 160, 200, 250, 400, 500, 800] }, p: { values: [10, 15, 20, 25, 30, 40] }, S: "C * (100 - p) / 100",
          x: "C", d1: "S * (100 + p) / 100", d2: "S + p", d3: "S * 100 / (100 + p)", d4: "C + S * p / 100" },
        where: ["S == round(S)", ...POS, ...distinct(ANS)],
        answer: "x", unit: TL, distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir esnaf elindeki bir saati %{p} zararla {S} TL'ye satıyor. Saatin maliyeti kaç TL'dir?",
          "A shopkeeper sells a watch at a {p}% loss for {S} TL. What did the watch cost the shopkeeper in TL?",
          "Ein Händler verkauft eine Uhr mit {p} % Verlust für {S} TL. Wie viele TL hat ihn die Uhr gekostet?"),
        steps: {
          tr: ["Zarar maliyet üzerinden: satış = maliyet · {=100-p}/100.", "{S} = maliyet · {=100-p}/100 → maliyet = {S} · 100 / {=100-p}.", "Maliyet: {x} TL. (Sık hata: %{p} kadarını satış fiyatına eklemek.)"],
          en: ["The loss is on the cost: sale = cost · {=100-p}/100.", "{S} = cost · {=100-p}/100 → cost = {S} · 100 / {=100-p}.", "Cost: {x} TL. (Common mistake: adding {p}% of the selling price to it.)"],
          de: ["Der Verlust bezieht sich auf den Einkaufspreis: Verkauf = Einkauf · {=100-p}/100.", "{S} = Einkauf · {=100-p}/100 → Einkauf = {S} · 100 / {=100-p}.", "Einkaufspreis: {x} TL. (Häufiger Fehler: {p} % des Verkaufspreises addieren.)"],
        } },
      { vars: { C: { values: [40, 50, 80, 120, 160, 200, 250] }, k: { values: [10, 12, 15, 20, 30, 40, 50, 60] }, S: "C + C * k / 100",
          x: "k", d1: "100 * (S - C) / S", d2: "S - C", d3: "100 * S / C", d4: "k + 10" },
        where: ["S == round(S)", ...POS, ...distinct(ANS)],
        answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Tanesi {C} TL'ye alınan kitaplar tanesi {S} TL'den satılıyor. Bu satıştaki kâr yüzde kaçtır?",
          "Books bought for {C} TL each are sold for {S} TL each. What is the profit as a percentage?",
          "Bücher, die je {C} TL kosten, werden für je {S} TL verkauft. Wie viel Prozent beträgt der Gewinn?"),
        steps: {
          tr: ["Kâr: {S} − {C} = {=S-C} TL.", "Kâr yüzdesi maliyete göre: {=S-C} / {C} · 100.", "Kâr: %{x}. (Sık hata: satış fiyatına bölmek.)"],
          en: ["Profit: {S} − {C} = {=S-C} TL.", "Profit percentage relative to the cost: {=S-C} / {C} · 100.", "Profit: {x}%. (Common mistake: dividing by the selling price.)"],
          de: ["Gewinn: {S} − {C} = {=S-C} TL.", "Gewinn in Prozent vom Einkaufspreis: {=S-C} / {C} · 100.", "Gewinn: {x} %. (Häufiger Fehler: durch den Verkaufspreis teilen.)"],
        } },
      { vars: { A: { values: [200, 300, 400, 500, 600] }, B: { values: [100, 200, 300, 400] }, p: { values: [10, 20, 25, 30] }, q: { values: [10, 20, 25, 40] },
          x: "A * p / 100 - B * q / 100", d1: "A * p / 100 + B * q / 100", d2: "(A + B) * (p - q) / 100", d3: "A * p / 100", d4: "abs(p - q)" },
        where: ["x > 0", "x == round(x)", "A != B", ...POS, ...distinct(ANS)],
        answer: "x", unit: TL, distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir satıcı maliyeti {A} TL olan bir bisikleti %{p} kârla, maliyeti {B} TL olan bir kaskı %{q} zararla satıyor. Satıcı bu iki satıştan toplam kaç TL kâr eder?",
          "A seller sells a bicycle that cost {A} TL at a {p}% profit and a helmet that cost {B} TL at a {q}% loss. How many TL profit does the seller make in total from the two sales?",
          "Ein Händler verkauft ein Fahrrad (Einkauf {A} TL) mit {p} % Gewinn und einen Helm (Einkauf {B} TL) mit {q} % Verlust. Wie viele TL Gewinn macht er insgesamt?"),
        steps: {
          tr: ["Bisikletten kâr: {A} · {p}/100 = {=A*p/100} TL.", "Kasktan zarar: {B} · {q}/100 = {=B*q/100} TL.", "Toplam kâr: {=A*p/100} − {=B*q/100} = {x} TL."],
          en: ["Profit on the bicycle: {A} · {p}/100 = {=A*p/100} TL.", "Loss on the helmet: {B} · {q}/100 = {=B*q/100} TL.", "Total profit: {=A*p/100} − {=B*q/100} = {x} TL."],
          de: ["Gewinn am Fahrrad: {A} · {p}/100 = {=A*p/100} TL.", "Verlust am Helm: {B} · {q}/100 = {=B*q/100} TL.", "Gesamtgewinn: {=A*p/100} − {=B*q/100} = {x} TL."],
        } },
      { vars: { n: { values: [10, 12, 20, 24, 25, 30, 40] }, P: { values: [120, 150, 200, 240, 300, 360] }, s: { values: [8, 9, 10, 12, 15, 18, 20] },
          x: "s - P / n", d1: "s * n - P", d2: "P / n", d3: "s + P / n", d4: "(s * n - P) / s" },
        where: ["P % n == 0", "x > 0", ...POS, ...INT.slice(0, 4), ...distinct(ANS)],
        answer: "x", unit: TL, distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir manav {n} kilogramlık bir kasa domatesi {P} TL'ye alıp kilogramını {s} TL'den satıyor. Manav bir kilogram domatesten kaç TL kâr eder?",
          "A greengrocer buys a {n} kg crate of tomatoes for {P} TL and sells them at {s} TL per kg. How many TL profit does the greengrocer make per kilogram?",
          "Ein Gemüsehändler kauft eine {n}-kg-Kiste Tomaten für {P} TL und verkauft das Kilogramm für {s} TL. Wie viele TL Gewinn macht er pro Kilogramm?"),
        steps: {
          tr: ["Bir kilogramın maliyeti: {P} / {n} = {=P/n} TL.", "Kilogram başına kâr = satış − maliyet.", "{s} − {=P/n} = {x} TL."],
          en: ["Cost of one kilogram: {P} / {n} = {=P/n} TL.", "Profit per kilogram = selling price − cost.", "{s} − {=P/n} = {x} TL."],
          de: ["Einkaufspreis pro Kilogramm: {P} / {n} = {=P/n} TL.", "Gewinn pro Kilogramm = Verkauf − Einkauf.", "{s} − {=P/n} = {x} TL."],
        } },
    ],
  });

  // ---------- 2) Orta: işçi ve havuz problemleri ----------
  add({
    id: "mat-tyt-isci-havuz", level: 2, kesir: true,
    vars: { a: { values: [6, 8, 10, 12, 15, 20] }, b: { values: [12, 15, 20, 24, 30, 40] }, t: { values: [2, 3, 4] },
      x: "(1 - t / a) * b", d1: "b - t", d2: "(1 - t / b) * a", d3: "a * b / (a + b)", d4: "b * t / a" },
    where: ["a < b", "t < a", "x == round(x)", ...POS, ...distinct(ANS)],
    answer: "x", unit: { tr: "gün", en: "days", de: "Tage" }, distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "Bir duvarı Usta Mert tek başına {a} günde, Usta Selin tek başına {b} günde örebiliyor. Mert işe başlayıp {t} gün çalıştıktan sonra ayrılıyor, kalan işi Selin tek başına bitiriyor. Selin kaç gün çalışır?",
      "Builder Ryan can build a wall alone in {a} days, and builder Grace alone in {b} days. Ryan starts and works for {t} days, then leaves; Grace finishes the rest alone. How many days does Grace work?",
      "Maurer Ben kann eine Mauer allein in {a} Tagen bauen, Maurerin Sophie allein in {b} Tagen. Ben fängt an, arbeitet {t} Tage und geht; Sophie macht den Rest allein. Wie viele Tage arbeitet Sophie?"),
    steps: {
      tr: ["Mert {t} günde işin {t}/{a} kısmını yapar; kalan iş 1 − {t}/{a} = {=1-t/a:k}.", "Selin işin tamamını {b} günde yapar; kalan kısım için {=1-t/a:k} · {b} gün gerekir.", "Selin: {=x:k} gün."],
      en: ["In {t} days Ryan does {t}/{a} of the job; the rest is 1 − {t}/{a} = {=1-t/a:k}.", "Grace does the whole job in {b} days, so the rest needs {=1-t/a:k} · {b} days.", "Grace: {=x:k} days."],
      de: ["Ben schafft in {t} Tagen {t}/{a} der Arbeit; Rest 1 − {t}/{a} = {=1-t/a:k}.", "Sophie braucht für alles {b} Tage, für den Rest {=1-t/a:k} · {b} Tage.", "Sophie: {=x:k} Tage."],
    },
    // Kurgular: biri bırakıp diğeri bitiriyor, işçi sayısı ve gün (ters orantı + ek), havuzu üç musluk, birlikte süreden birinin süresi, yarısını yapıp hızlanma
    scenarios: [
      {},
      { vars: { n: { values: [4, 6, 8, 10, 12] }, g: { values: [10, 12, 15, 18, 20, 24] }, d: { values: [2, 3, 4, 5] }, m: { values: [2, 3, 4, 6] },
          x: "(n * g - n * d) / (n + m)", d1: "n * g / (n + m)", d2: "g - d", d3: "(n * g - n * d) / m", d4: "n * (g - d) / (n - m)" },
        where: ["m < n", "d < g", "x == round(x)", ...POS, ...distinct(ANS)],
        answer: "x", unit: { tr: "gün", en: "days", de: "Tage" }, distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Aynı hızda çalışan {n} işçi bir işi {g} günde bitirecektir. {d} gün çalıştıktan sonra ekibe aynı hızda çalışan {m} işçi daha katılıyor. Kalan iş kaç günde biter?",
          "{n} workers working at the same rate would finish a job in {g} days. After {d} days, {m} more workers working at the same rate join the team. In how many days is the rest of the job finished?",
          "{n} gleich schnelle Arbeiter würden eine Arbeit in {g} Tagen erledigen. Nach {d} Tagen kommen {m} weitere gleich schnelle Arbeiter dazu. In wie vielen Tagen ist der Rest erledigt?"),
        steps: {
          tr: ["Toplam iş: {n} · {g} = {=n*g} işçi·gün; {d} günde {=n*d} işçi·gün yapılır.", "Kalan: {=n*g-n*d} işçi·gün; artık {=n+m} işçi çalışır.", "Süre: {=n*g-n*d} / {=n+m} = {=x:k} gün."],
          en: ["Total work: {n} · {g} = {=n*g} worker-days; {=n*d} worker-days are done in {d} days.", "Left: {=n*g-n*d} worker-days; now {=n+m} workers work.", "Time: {=n*g-n*d} / {=n+m} = {=x:k} days."],
          de: ["Gesamtarbeit: {n} · {g} = {=n*g} Arbeitertage; in {d} Tagen sind {=n*d} erledigt.", "Rest: {=n*g-n*d} Arbeitertage; jetzt arbeiten {=n+m} Arbeiter.", "Zeit: {=n*g-n*d} / {=n+m} = {=x:k} Tage."],
        } },
      { vars: { a: { values: [2, 3, 4, 6] }, b: { values: [3, 4, 6, 12] }, c: { values: [4, 6, 8, 12] },
          x: "1 / (1 / a + 1 / b + 1 / c)", d1: "(a + b + c) / 3", d2: "a + b + c", d3: "1 / (1 / a + 1 / b)", d4: "a * b * c / (a + b + c)" },
        where: ["a < b", "b < c", "x * 12 == round(x * 12)", ...POS, ...distinct(ANS)],
        answer: "x", unit: { tr: "saat", en: "hours", de: "Stunden" }, distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir yüzme havuzunu üç musluktan birincisi tek başına {a} saatte, ikincisi {b} saatte, üçüncüsü {c} saatte dolduruyor. Üç musluk birlikte açılırsa boş havuz kaç saatte dolar?",
          "Of three taps, the first fills a swimming pool alone in {a} hours, the second in {b} hours and the third in {c} hours. If all three are opened together, in how many hours is the empty pool filled?",
          "Von drei Hähnen füllt der erste ein Schwimmbecken allein in {a} Stunden, der zweite in {b} und der dritte in {c} Stunden. In wie vielen Stunden ist das leere Becken voll, wenn alle drei offen sind?"),
        steps: {
          tr: ["Musluklar saatte havuzun 1/{a}, 1/{b} ve 1/{c} kısmını doldurur.", "Birlikte saatte: 1/{a} + 1/{b} + 1/{c} = {=1/a+1/b+1/c:k}.", "Süre bunun tersidir: {=x:k} saat."],
          en: ["The taps fill 1/{a}, 1/{b} and 1/{c} of the pool per hour.", "Together per hour: 1/{a} + 1/{b} + 1/{c} = {=1/a+1/b+1/c:k}.", "The time is the reciprocal: {=x:k} hours."],
          de: ["Die Hähne füllen pro Stunde 1/{a}, 1/{b} und 1/{c} des Beckens.", "Zusammen pro Stunde: 1/{a} + 1/{b} + 1/{c} = {=1/a+1/b+1/c:k}.", "Die Zeit ist der Kehrwert: {=x:k} Stunden."],
        } },
      { vars: { a: { values: [4, 6, 8, 10, 12, 15] }, T0: { values: [2, 3, 4, 5, 6] },
          x: "a * T0 / (a - T0)", d1: "a - T0", d2: "a * T0 / (a + T0)", d3: "a + T0", d4: "2 * T0" },
        where: ["T0 < a", "x == round(x)", ...POS, ...distinct(ANS)],
        answer: "x", unit: { tr: "gün", en: "days", de: "Tage" }, distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Ece ile Can birlikte çalışarak bir okul projesini {T0} günde bitiriyor. Ece bu projeyi tek başına {a} günde bitirebildiğine göre Can tek başına kaç günde bitirir?",
          "Working together, Emma and Noah finish a school project in {T0} days. Emma alone could finish it in {a} days. In how many days could Noah finish it alone?",
          "Gemeinsam schaffen Lea und Jonas ein Schulprojekt in {T0} Tagen. Lea allein bräuchte {a} Tage. Wie viele Tage bräuchte Jonas allein?"),
        steps: {
          tr: ["Birlikte günde işin 1/{T0} kısmı, Ece günde 1/{a} kısmını yapar.", "Can'ın günlük payı: 1/{T0} − 1/{a} = {=1/T0-1/a:k}.", "Can tek başına {=x:k} günde bitirir. (Sık hata: süreleri çıkarmak.)"],
          en: ["Together they do 1/{T0} of the job per day; Emma does 1/{a}.", "Noah's share per day: 1/{T0} − 1/{a} = {=1/T0-1/a:k}.", "Noah alone needs {=x:k} days. (Common mistake: subtracting the times.)"],
          de: ["Zusammen schaffen sie pro Tag 1/{T0}, Lea allein 1/{a}.", "Jonas' Anteil pro Tag: 1/{T0} − 1/{a} = {=1/T0-1/a:k}.", "Jonas allein braucht {=x:k} Tage. (Häufiger Fehler: die Zeiten subtrahieren.)"],
        } },
      { vars: { g: { values: [12, 16, 20, 24, 30] }, f: { values: [2, 3] },
          x: "g / 2 + g / (2 * f)", d1: "g / f", d2: "g / 2", d3: "g / 2 + g / f", d4: "g * f / 2" },
        where: ["x == round(x)", ...POS, ...distinct(ANS)],
        answer: "x", unit: { tr: "gün", en: "days", de: "Tage" }, distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir boyacı bir binanın dış cephesini {g} günde boyayacak hızla çalışmaya başlıyor. İşin yarısını bitirdikten sonra yeni bir makine alıyor ve {f} kat hızlı çalışmaya başlıyor. Boyama toplam kaç günde biter?",
          "A painter starts working at a pace that would paint the outside of a building in {g} days. After finishing half of the job, the painter buys a new machine and works {f} times as fast. How many days does the painting take in total?",
          "Ein Maler beginnt in einem Tempo, mit dem er die Fassade eines Gebäudes in {g} Tagen streichen würde. Nach der Hälfte kauft er eine neue Maschine und arbeitet {f}-mal so schnell. Wie viele Tage dauert das Streichen insgesamt?"),
        steps: {
          tr: ["İşin yarısı ilk hızla: {g} / 2 = {=g/2} gün.", "Hız {f} katına çıkınca kalan yarı {f} kat kısa sürer: {=g/2} / {f} = {=g/(2*f):k} gün.", "Toplam: {=x:k} gün."],
          en: ["Half of the job at the first pace: {g} / 2 = {=g/2} days.", "At {f} times the speed the other half takes {f} times less: {=g/2} / {f} = {=g/(2*f):k} days.", "Total: {=x:k} days."],
          de: ["Die Hälfte im ersten Tempo: {g} / 2 = {=g/2} Tage.", "Mit {f}-facher Geschwindigkeit dauert die andere Hälfte {f}-mal kürzer: {=g/2} / {f} = {=g/(2*f):k} Tage.", "Insgesamt: {=x:k} Tage."],
        } },
    ],
  });

  // ---------- 3) Kolay: saat ve takvim (şıklar saat ya da gün adı: ifade şıkkı, değeri sayı) ----------
  // HM(e): e dakikayı (gün içinde) "SS:DD" yazar; GUN(e): 1–7 arası gün numarasını tr/en/de adıyla yazar.
  const HM = (e) => `{=floor(((${e}) % 1440) / 600)}{=floor(((${e}) % 1440) / 60) % 10}:{=floor(((${e}) % 60) / 10)}{=(${e}) % 10}`;
  const GN = { tr: ["Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi", "Pazar"], en: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], de: ["Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag", "Sonntag"] };
  const GUN = (e) => ({ tr: GN.tr.map((g, i) => `{if:${e} == ${i + 1}|${g}|}`).join(""), en: GN.en.map((g, i) => `{if:${e} == ${i + 1}|${g}|}`).join(""), de: GN.de.map((g, i) => `{if:${e} == ${i + 1}|${g}|}`).join("") });
  const sa = (e) => ({ t: HM(e), f: `(${e}) % 1440` });
  const gun = (e) => ({ t: GUN(e), f: e });
  add({
    id: "mat-tyt-saat-takvim", level: 1,
    vars: { h: { min: 6, max: 18 }, m: { values: [5, 10, 15, 20, 30, 40, 45, 50] }, dh: { min: 1, max: 4 }, dm: { values: [20, 25, 35, 40, 50, 55] },
      B: "h * 60 + m", V: "B + dh * 60 + dm" },
    where: ["m + dm >= 60"],
    ifade: [sa("V"), sa("V - 60"), sa("V + 60"), sa("V - 10"), sa("V + 10"), sa("V + 30")],
    text: T(
      "Bir trenin kalkış saati " + HM("B") + " olarak yazılmış. Yolculuk {dh} saat {dm} dakika sürüyor. Tren varış istasyonuna saat kaçta ulaşır?",
      "A train departs at " + HM("B") + " and the journey takes {dh} hours {dm} minutes. At what time does the train arrive?",
      "Ein Zug fährt um " + HM("B") + " ab, die Fahrt dauert {dh} Stunden {dm} Minuten. Um wie viel Uhr kommt der Zug an?"),
    steps: {
      tr: ["Dakikalar toplanır: {m} + {dm} = {=m+dm} dakika = 1 saat {=m+dm-60} dakika.", "Saatler toplanır ve elde 1 eklenir: {h} + {dh} + 1 = {=h+dh+1}.", "Varış: " + HM("V") + ". (Sık hata: 60'ı aşan dakikayı saate çevirmeyi unutmak.)"],
      en: ["Add the minutes: {m} + {dm} = {=m+dm} minutes = 1 hour {=m+dm-60} minutes.", "Add the hours and carry the 1: {h} + {dh} + 1 = {=h+dh+1}.", "Arrival: " + HM("V") + ". (Common mistake: not turning minutes over 60 into an hour.)"],
      de: ["Minuten addieren: {m} + {dm} = {=m+dm} Minuten = 1 Stunde {=m+dm-60} Minuten.", "Stunden addieren, 1 übertragen: {h} + {dh} + 1 = {=h+dh+1}.", "Ankunft: " + HM("V") + ". (Häufiger Fehler: Minuten über 60 nicht in eine Stunde umrechnen.)"],
    },
    // Kurgular: varış saati (dakika eldesi), gece yarısını geçen uçuş, ayın günü → haftanın günü, bir dersin toplam süresi, saat farkı (geriye sayma)
    scenarios: [
      {},
      { vars: { h: { values: [21, 22, 23] }, m: { values: [10, 20, 30, 40, 50] }, dh: { min: 2, max: 5 }, dm: { values: [15, 25, 35, 45] }, B: "h * 60 + m", V: "B + dh * 60 + dm" },
        where: ["V >= 1440"],
        ifade: [sa("V"), sa("V - 60"), sa("V + 60"), { t: "{=floor(V/60)}:{=floor((V % 60)/10)}{=V % 10}", f: "V" }, sa("V - 720"), sa("V + 10")],
        text: T(
          "İstanbul'dan kalkan bir uçağın kalkış saati " + HM("B") + " olarak ilan ediliyor. Uçuş {dh} saat {dm} dakika sürüyor. Uçak İstanbul saatiyle kaçta iner?",
          "A plane leaves Istanbul at " + HM("B") + " and the flight takes {dh} hours {dm} minutes. At what time, Istanbul time, does it land?",
          "Ein Flugzeug startet in Istanbul um " + HM("B") + "; der Flug dauert {dh} Stunden {dm} Minuten. Um wie viel Uhr Istanbuler Zeit landet es?"),
        steps: {
          tr: ["Kalkış {h} saat {m} dakika; üzerine {dh} saat {dm} dakika eklenir: {=floor(V/60)} saat {=V%60} dakika.", "24'ü geçen saatten 24 çıkarılır (gece yarısı geçilir): {=floor(V/60)} − 24 = {=floor(V/60)-24}.", "İniş: ertesi gün " + HM("V") + "."],
          en: ["Departure {h} h {m} min; add {dh} h {dm} min: {=floor(V/60)} h {=V%60} min.", "Subtract 24 from an hour past 24 (midnight is passed): {=floor(V/60)} − 24 = {=floor(V/60)-24}.", "Landing: next day at " + HM("V") + "."],
          de: ["Abflug {h} h {m} min; {dh} h {dm} min dazu: {=floor(V/60)} h {=V%60} min.", "Von Stunden über 24 werden 24 abgezogen (Mitternacht ist vorbei): {=floor(V/60)} − 24 = {=floor(V/60)-24}.", "Landung: am nächsten Tag um " + HM("V") + "."],
        } },
      { vars: { g: { min: 1, max: 7 }, d: { min: 9, max: 31 }, G: "((g - 1 + d - 1) % 7) + 1" },
        where: [],
        ifade: [gun("G"), gun("(G % 7) + 1"), gun("((G + 5) % 7) + 1"), gun("((G + 3) % 7) + 1"), gun("((G + 1) % 7) + 1"), gun("((G + 2) % 7) + 1")],
        text: T(
          "Bir ayın ilk günü " + GUN("g").tr.toLocaleLowerCase("tr") + " gününe denk geliyor. Aynı ayın {d}. günü hangi güne denk gelir?",
          "The first day of a month is a " + GUN("g").en + ". What day of the week is day {d} of the same month?",
          "Der 1. eines Monats ist ein " + GUN("g").de + ". Welcher Wochentag ist der {d}. desselben Monats?"),
        steps: {
          tr: ["Ayın ilk gününden {d}. gününe kadar {=d-1} gün geçer.", "{=d-1} = 7 · {=floor((d-1)/7)} + {=(d-1)%7}: tam haftalar aynı güne döner, {=(d-1)%7} gün ilerlenir.", "Cevap: " + GUN("G").tr + "."],
          en: ["From day 1 to day {d}, {=d-1} days pass.", "{=d-1} = 7 · {=floor((d-1)/7)} + {=(d-1)%7}: whole weeks return to the same day, then move on {=(d-1)%7} days.", "Answer: " + GUN("G").en + "."],
          de: ["Vom 1. bis zum {d}. vergehen {=d-1} Tage.", "{=d-1} = 7 · {=floor((d-1)/7)} + {=(d-1)%7}: volle Wochen führen zum gleichen Tag, dann {=(d-1)%7} Tage weiter.", "Antwort: " + GUN("G").de + "."],
        } },
      { vars: { n: { min: 5, max: 14 }, k: { values: [35, 40, 45, 50] }, M: "n * k" },
        where: ["M % 60 != 0"],
        ifade: [
          { t: { tr: "{=floor(M/60)} saat {=M%60} dakika", en: "{=floor(M/60)} h {=M%60} min", de: "{=floor(M/60)} h {=M%60} min" }, f: "M" },
          { t: { tr: "{=floor(M/100)} saat {=M%100} dakika", en: "{=floor(M/100)} h {=M%100} min", de: "{=floor(M/100)} h {=M%100} min" }, f: "floor(M/100) * 60 + M % 100" },
          { t: { tr: "{=floor(M/60)+1} saat {=M%60} dakika", en: "{=floor(M/60)+1} h {=M%60} min", de: "{=floor(M/60)+1} h {=M%60} min" }, f: "M + 60" },
          { t: { tr: "{=floor(M/60)} saat {=(M%60+10)%60} dakika", en: "{=floor(M/60)} h {=(M%60+10)%60} min", de: "{=floor(M/60)} h {=(M%60+10)%60} min" }, f: "floor(M/60) * 60 + (M % 60 + 10) % 60" },
          { t: { tr: "{=floor(M/60)-1} saat {=M%60} dakika", en: "{=floor(M/60)-1} h {=M%60} min", de: "{=floor(M/60)-1} h {=M%60} min" }, f: "M - 60" },
          { t: { tr: "{n} saat {k} dakika", en: "{n} h {k} min", de: "{n} h {k} min" }, f: "n * 60 + k" },
        ],
        text: T(
          "Bir kursta her ders {k} dakika sürüyor. {n} derslik bir kurs toplam kaç saat kaç dakika sürer?",
          "At a course, each lesson lasts {k} minutes. How long does a course of {n} lessons last in total, in hours and minutes?",
          "In einem Kurs dauert jede Stunde {k} Minuten. Wie lange dauert ein Kurs mit {n} Stunden insgesamt (in Stunden und Minuten)?"),
        steps: {
          tr: ["Toplam: {n} · {k} = {M} dakika.", "1 saat = 60 dakika: {M} = 60 · {=floor(M/60)} + {=M%60}.", "{=floor(M/60)} saat {=M%60} dakika. (Sık hata: 100 dakikayı 1 saat saymak.)"],
          en: ["Total: {n} · {k} = {M} minutes.", "1 hour = 60 minutes: {M} = 60 · {=floor(M/60)} + {=M%60}.", "{=floor(M/60)} h {=M%60} min. (Common mistake: counting 100 minutes as 1 hour.)"],
          de: ["Insgesamt: {n} · {k} = {M} Minuten.", "1 Stunde = 60 Minuten: {M} = 60 · {=floor(M/60)} + {=M%60}.", "{=floor(M/60)} h {=M%60} min. (Häufiger Fehler: 100 Minuten als 1 Stunde zählen.)"],
        } },
      { vars: { h: { min: 13, max: 20 }, m: { values: [5, 10, 15, 20, 25] }, dh: { min: 1, max: 5 }, dm: { values: [30, 35, 40, 45, 50] }, V: "h * 60 + m", B: "V - dh * 60 - dm" },
        where: ["dm > m"],
        ifade: [sa("B"), sa("B + 60"), sa("B - 60"), sa("B + 10"), sa("B - 10"), sa("B + 20")],
        text: T(
          "Bir maç {dh} saat {dm} dakika sürmüştür. Maçın bitiş saati " + HM("V") + " olarak kaydedildiğine göre maç saat kaçta başlamıştır?",
          "A match lasted {dh} hours {dm} minutes and ended at " + HM("V") + ". At what time did it start?",
          "Ein Spiel dauerte {dh} Stunden {dm} Minuten und endete um " + HM("V") + ". Um wie viel Uhr hat es begonnen?"),
        steps: {
          tr: ["Bitiş saatinden süre çıkarılır: {h} saat {m} dakika − {dh} saat {dm} dakika.", "{m} dakikadan {dm} çıkmadığı için 1 saat (60 dakika) bozulur: {=m+60} − {dm} = {=m+60-dm} dakika, saat {=h-1} − {dh} = {=h-1-dh}.", "Başlangıç: " + HM("B") + "."],
          en: ["Subtract the duration from the end time: {h} h {m} min − {dh} h {dm} min.", "{dm} cannot be taken from {m}, so borrow 1 hour (60 min): {=m+60} − {dm} = {=m+60-dm} min, hours {=h-1} − {dh} = {=h-1-dh}.", "Start: " + HM("B") + "."],
          de: ["Dauer von der Endzeit abziehen: {h} h {m} min − {dh} h {dm} min.", "{dm} lässt sich nicht von {m} abziehen, also 1 Stunde (60 min) borgen: {=m+60} − {dm} = {=m+60-dm} min, Stunden {=h-1} − {dh} = {=h-1-dh}.", "Beginn: " + HM("B") + "."],
        } },
    ],
  });
})();
