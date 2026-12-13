// FİZİK · Fizik bilimi ve ölçme — kalıp çeşitlendirme 3 (Maarif 2026, 9. sınıf; ölçme ayrıntıları TYT):
//   FİZ.9.2.1 birim dönüşümü: damlayan musluktan boşa akan su (mm³ → L, gün → s; çok adımlı),
//   ölçme belirsizliğiyle dikdörtgenin alan aralığı (çok adımlı, zor), anlamlı basamak kuralıyla ortalama sürat
//   (çok adımlı), kumpasla (verniyer) çap okuma (şekilli, zor), kap + tel kütlesi–uzunluk grafiğinden telin
//   1 m'sinin kütlesi (grafikli, eğim ve birim dönüşümü, zor), boyut analizi ve SI temel birimleri yargıları (zor),
//   gözlem / çıkarım / hipotez yargıları (FİZ.9.1.1), ölçümlerin kesinlik ya da doğruluk sıralaması (yanılgı:
//   ikisini karıştırmak), SI birimine çevirince sayısal değerin artması / azalması (artar–azalır), akvaryumun
//   hacmi, dolma süresi ve boyut analizi (yazılı, zor).
// Tüm sorular, metinler ve şekiller bu proje için özgün olarak yazılmıştır (MEB/ÖSYM/yayınevi
// sorularından alınmamıştır). Cevaplar kodla hesaplanır; tools/dogruluk.js bağımsız olarak yeniden hesaplar.
// Adım adım çözümler dosyanın sonundaki QB.solve bloğundadır (yazılıda maddelerin 'solution' alanında).
// Çeldiriciler d1…d4 değişkenlerinde tutulur; 'where' koşulları ekranda hepsinin birbirinden ve doğru cevaptan
// farklı olmasını sağlar. Sıralama ve yargı sorularında hedeflenen yanılgı 'lures' ile her zaman şıklardadır.
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const add = (t) => QB.add({ subject: "fizik", topic: "bilim", grade: 9, ...t });
  const distinct = (exprs, k) => {
    const f = Math.pow(10, k);
    const out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(${f} * (${exprs[i]})) != round(${f} * (${exprs[j]}))`);
    return out;
  };
  // Düz (iç içe olmayan) seçim: k değişkeninin değerine göre listedeki metin
  const flat = (k, xs) => xs.map((x, i) => `{if:${k} == ${i + 1}|${x}|}`).join("");
  const flatT = (k, o) => T(flat(k, o.tr), flat(k, o.en), flat(k, o.de));

  // ---------- 1) Damlayan musluk: boşa akan su (çok adımlı birim dönüşümü, FİZ.9.2.1) ----------
  // Damla sayısı = gün · 86 400 s / t ; hacim = sayı · V_damla (mm³) ; 1 L = 1 dm³ = 10⁶ mm³.
  add({
    id: "fiz9-bilim-damlayan-musluk-litre", level: 2,
    vars: {
      vd: { values: [40, 45, 50, 60, 70, 80] },            // bir damlanın hacmi (mm³)
      t: { values: [1, 1.5, 2, 2.5, 3, 4, 5, 6] },         // iki damla arası süre (s)
      gun: { values: [7, 10, 14, 15, 20, 21, 28, 30] },
      L: "gun * 86400 / t * vd / 1000000",
      d1: "L * 1000",                                      // mm³ → L için 1000'e bölündü (mL bulundu)
      d2: "L / 24",                                        // 1 gün = 3600 s alındı
      d3: "L * t * t",                                     // süre ile bölmek yerine çarpıldı
      d4: "L / 60",                                        // 1 gün = 1440 s alındı (dakika sayısı)
    },
    where: [...distinct(["L", "d1", "d2", "d3", "d4"], 2)],
    answer: "L", decimals: 2, unit: "L",
    distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "Bir evdeki bozuk bir musluk, her {t} saniyede bir damla akıtıyor. Bir damlanın hacmi yaklaşık {vd} mm³ olarak ölçülüyor. Musluk {gun} gün boyunca tamir edilmezse kaç litre su boşa akar? (1 L = 1 dm³)",
      "A faulty tap in a house drips one drop every {t} seconds. The volume of one drop is measured to be about {vd} mm³. If the tap is not repaired for {gun} days, how many litres of water are wasted? (1 L = 1 dm³)",
      "Ein defekter Wasserhahn in einer Wohnung tropft alle {t} Sekunden einmal. Das Volumen eines Tropfens wird zu etwa {vd} mm³ gemessen. Wie viele Liter Wasser gehen verloren, wenn der Hahn {gun} Tage lang nicht repariert wird? (1 L = 1 dm³)",
    ),
    // Kurgular: bozuk musluk (özgün), mağara sarkıtı damlası, bidonun dolma süresi (gün), serum seti (dk), damla sayımı + mL ölçümü
    scenarios: [
      {},
      { text: T(
        "Turistik bir mağarada tavandan sarkan bir sarkıttan her {t} saniyede bir damla su düşüyor. Bir damlanın hacmi yaklaşık {vd} mm³ olarak ölçülüyor. Damlama {gun} gün boyunca aynı hızla sürerse sarkıtın altındaki küçük göle kaç litre su eklenir? (1 L = 1 dm³)",
        "In a show cave, one drop of water falls from a stalactite on the ceiling every {t} seconds. The volume of one drop is measured to be about {vd} mm³. If the dripping continues at the same rate for {gun} days, how many litres of water are added to the small pool below the stalactite? (1 L = 1 dm³)",
        "In einer Schauhöhle fällt von einem Stalaktiten an der Decke alle {t} Sekunden ein Wassertropfen. Das Volumen eines Tropfens wird zu etwa {vd} mm³ gemessen. Wie viele Liter Wasser kommen in den kleinen See unter dem Stalaktiten hinzu, wenn das Tropfen {gun} Tage lang gleich schnell weitergeht? (1 L = 1 dm³)") },
      { vars: { vd: { values: [40, 50, 60, 80] }, t: { values: [2, 3, 4, 5] }, C: { values: [5, 10, 20] },
          g: "C * 1000000 * t / (vd * 86400)", d1: "g * 24", d2: "g * 1000", d3: "g / t", d4: "g * t" },
        where: ["g >= 2", ...distinct(["g", "d1", "d2", "d3", "d4"], 1)],
        answer: "g", decimals: 1, unit: { tr: "gün", en: "days", de: "Tage" }, distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir lavabonun musluğu her {t} saniyede bir damla akıtıyor ve bir damlanın hacmi yaklaşık {vd} mm³'tür. Musluğun altına boş bir {C} L'lik bidon konuyor. Damlama aynı hızla sürerse bidon kaç günde dolar? (1 L = 1 dm³)",
          "A basin tap drips one drop every {t} seconds, and the volume of one drop is about {vd} mm³. An empty {C} L container is placed under the tap. If the dripping continues at the same rate, after how many days does the container fill up? (1 L = 1 dm³)",
          "Ein Waschbecken-Hahn tropft alle {t} Sekunden einmal, und ein Tropfen hat etwa {vd} mm³. Unter den Hahn wird ein leerer {C}-L-Kanister gestellt. Nach wie vielen Tagen ist der Kanister voll, wenn das Tropfen gleich schnell weitergeht? (1 L = 1 dm³)"),
        steps: { tr: ["Bidonun hacmi: {C} L = {C} dm³ = {=C*1000000} mm³ (1 dm³ = 10⁶ mm³).", "Dolması için gereken damla sayısı: {=C*1000000} / {vd} = {=C*1000000/vd} damla; her damla {t} s sürer → {=C*1000000/vd*t} s.", "1 gün = 86 400 s olduğundan süre = {=C*1000000/vd*t} / 86400 = {g:1} gün."],
          en: ["Container volume: {C} L = {C} dm³ = {=C*1000000} mm³ (1 dm³ = 10⁶ mm³).", "Drops needed: {=C*1000000} / {vd} = {=C*1000000/vd} drops; each takes {t} s → {=C*1000000/vd*t} s.", "Since 1 day = 86 400 s, time = {=C*1000000/vd*t} / 86400 = {g:1} days."],
          de: ["Kanistervolumen: {C} L = {C} dm³ = {=C*1000000} mm³ (1 dm³ = 10⁶ mm³).", "Nötige Tropfenzahl: {=C*1000000} / {vd} = {=C*1000000/vd} Tropfen; jeder dauert {t} s → {=C*1000000/vd*t} s.", "Mit 1 Tag = 86 400 s ergibt sich die Zeit {=C*1000000/vd*t} / 86400 = {g:1} Tage."] } },
      { vars: { Vs: { values: [100, 250, 500] }, n: { values: [20, 25, 40, 50] }, vd: { values: [50] },
          g: "Vs * 1000 / (n * vd)", d1: "g / 60", d2: "Vs / n", d3: "g * 60", d4: "Vs * 1000000 / (n * vd)" },
        where: [...distinct(["g", "d1", "d2", "d3", "d4"], 1)],
        answer: "g", decimals: 0, unit: { tr: "dk", en: "min", de: "min" }, distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir hastanede damar yoluyla verilen {Vs} mL'lik bir serumun akış hızı, damlalıktan dakikada {n} damla düşecek biçimde ayarlanıyor. Bir damlanın hacmi {vd} mm³ olduğuna göre serum kaç dakikada biter? (1 mL = 1 cm³ = 1000 mm³)",
          "In a hospital, the flow of a {Vs} mL drip is set so that {n} drops per minute fall from the drip chamber. If one drop has a volume of {vd} mm³, in how many minutes is the drip finished? (1 mL = 1 cm³ = 1000 mm³)",
          "In einem Krankenhaus wird der Durchfluss einer {Vs}-mL-Infusion so eingestellt, dass pro Minute {n} Tropfen aus der Tropfkammer fallen. Ein Tropfen hat {vd} mm³. Nach wie vielen Minuten ist die Infusion beendet? (1 mL = 1 cm³ = 1000 mm³)"),
        steps: { tr: ["Serumun hacmi: {Vs} mL = {=Vs*1000} mm³.", "Dakikada akan hacim: {n} · {vd} = {=n*vd} mm³.", "Süre = {=Vs*1000} / {=n*vd} = {g} dk."],
          en: ["Volume of the infusion: {Vs} mL = {=Vs*1000} mm³.", "Volume per minute: {n} · {vd} = {=n*vd} mm³.", "Time = {=Vs*1000} / {=n*vd} = {g} min."],
          de: ["Volumen der Infusion: {Vs} mL = {=Vs*1000} mm³.", "Volumen pro Minute: {n} · {vd} = {=n*vd} mm³.", "Zeit = {=Vs*1000} / {=n*vd} = {g} min."] } },
      { vars: { N: { values: [20, 30, 40, 45, 60] }, m: { values: [4, 5, 6] }, gun: { values: [2, 7, 30] },
          g: "N * 1440 * gun * (m / 100) / 1000", d1: "g * 1000", d2: "g / 24", d3: "N * 1440 * gun * m / 1000", d4: "g * 24" },
        where: [...distinct(["g", "d1", "d2", "d3", "d4"], 2)],
        answer: "g", decimals: 2, unit: "L", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir öğrenci, evdeki musluğun dakikada {N} damla akıttığını sayıyor. Ardından damlalar bir ölçü kabında toplanıyor ve 100 damlanın hacminin {m} mL olduğu görülüyor. Musluk {gun} gün boyunca aynı hızla damlarsa kaç litre su boşa akar? (1 gün = 1440 dk, 1 L = 1000 mL)",
          "A student counts that a tap at home drips {N} drops per minute. The drops are then collected in a measuring vessel, and 100 drops are found to have a volume of {m} mL. If the tap keeps dripping at the same rate for {gun} days, how many litres of water are wasted? (1 day = 1440 min, 1 L = 1000 mL)",
          "Eine Schülerin zählt, dass ein Wasserhahn zu Hause {N} Tropfen pro Minute abgibt. Die Tropfen werden in einem Messgefäß gesammelt; 100 Tropfen haben ein Volumen von {m} mL. Wie viele Liter Wasser gehen verloren, wenn der Hahn {gun} Tage lang gleich schnell weitertropft? (1 Tag = 1440 min, 1 L = 1000 mL)"),
        steps: { tr: ["Bir damlanın hacmi: {m} mL / 100 = {=m/100} mL.", "Toplam damla: {N} · 1440 · {gun} = {=N*1440*gun} damla.", "Toplam hacim: {=N*1440*gun} · {=m/100} = {=N*1440*gun*m/100} mL = {g:2} L."],
          en: ["Volume of one drop: {m} mL / 100 = {=m/100} mL.", "Total drops: {N} · 1440 · {gun} = {=N*1440*gun} drops.", "Total volume: {=N*1440*gun} · {=m/100} = {=N*1440*gun*m/100} mL = {g:2} L."],
          de: ["Volumen eines Tropfens: {m} mL / 100 = {=m/100} mL.", "Gesamtzahl der Tropfen: {N} · 1440 · {gun} = {=N*1440*gun} Tropfen.", "Gesamtvolumen: {=N*1440*gun} · {=m/100} = {=N*1440*gun*m/100} mL = {g:2} L."] } },
    ],
  });

  // ---------- 2) Ölçme belirsizliği: alanın en büyük ve en küçük değeri (çok adımlı, zor) ----------
  // A_max − A_min = (a + Δa)(b + Δb) − (a − Δa)(b − Δb) = 2(a·Δb + b·Δa)
  add({
    id: "fiz9-bilim-belirsizlik-alan-araligi", level: 3,
    vars: {
      a: { min: 60, max: 200, step: 5 },
      b: { min: 40, max: 100, step: 5 },
      da: { values: [0.1, 0.2, 0.5] },
      db: { values: [0.1, 0.2, 0.5] },
      W: "(a + da) * (b + db) - (a - da) * (b - db)",
      d1: "a * db + b * da",                               // ± değeri (yarı genişlik) alındı
      d2: "2 * (da + db)",                                 // yalnız belirsizlikler toplandı
      d3: "(a + da) * (b + db) - a * b",                   // yalnız üst sınır ile ölçülen değer farkı
      d4: "4 * da * db",                                   // yalnız belirsizliklerin çarpımı
    },
    where: ["b < a", ...distinct(["W", "d1", "d2", "d3", "d4"], 2)],
    answer: "W", decimals: 2, unit: "cm²",
    distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "Bir marangoz, dikdörtgen biçimli bir masa tablasının kenarlarını şerit metreyle ölçüyor ve sonuçları uzun kenar a = {a} ± {da} cm, kısa kenar b = {b} ± {db} cm olarak yazıyor. Ölçüm belirsizlikleri dikkate alındığında, tablanın alanının alabileceği en büyük değer ile en küçük değer arasındaki fark kaç cm² olur?",
      "A carpenter measures the sides of a rectangular table top with a tape measure and records the long side as a = {a} ± {da} cm and the short side as b = {b} ± {db} cm. Taking the measurement uncertainties into account, what is the difference, in cm², between the largest and the smallest possible value of the area of the table top?",
      "Ein Tischler misst die Seiten einer rechteckigen Tischplatte mit einem Maßband und notiert die lange Seite mit a = {a} ± {da} cm und die kurze Seite mit b = {b} ± {db} cm. Wie groß ist unter Berücksichtigung der Messunsicherheiten der Unterschied zwischen dem größtmöglichen und dem kleinstmöglichen Wert der Fläche der Tischplatte in cm²?",
    ),
    // Kurgular: masa tablası (şerit metre), pencere camı (cam ustası), okul panosu (cetvel), güneş paneli (lazer metre), tuval (terzi metresi)
    scenarios: [
      {},
      { text: T(
        "Bir cam ustası, dikdörtgen biçimli bir pencere camının kenarlarını çelik metreyle ölçüyor ve sonuçları uzun kenar a = {a} ± {da} cm, kısa kenar b = {b} ± {db} cm olarak kaydediyor. Ölçüm belirsizlikleri dikkate alındığında, camın alanının alabileceği en büyük değer ile en küçük değer arasındaki fark kaç cm² olur?",
        "A glazier measures the sides of a rectangular window pane with a steel tape and records the long side as a = {a} ± {da} cm and the short side as b = {b} ± {db} cm. Taking the measurement uncertainties into account, what is the difference, in cm², between the largest and the smallest possible value of the area of the pane?",
        "Ein Glaser misst die Seiten einer rechteckigen Fensterscheibe mit einem Stahlbandmaß und notiert die lange Seite mit a = {a} ± {da} cm und die kurze Seite mit b = {b} ± {db} cm. Wie groß ist unter Berücksichtigung der Messunsicherheiten der Unterschied zwischen dem größtmöglichen und dem kleinstmöglichen Wert der Fläche der Scheibe in cm²?") },
      { text: T(
        "Bir öğrenci, sınıfa asılacak dikdörtgen biçimli mantar panonun kenarlarını 30 cm'lik bir cetvelle parça parça ölçüp birleştiriyor ve uzun kenarı a = {a} ± {da} cm, kısa kenarı b = {b} ± {db} cm buluyor. Ölçüm belirsizlikleri dikkate alındığında, panonun alanının alabileceği en büyük değer ile en küçük değer arasındaki fark kaç cm² olur?",
        "A student measures the sides of a rectangular cork board to be hung in the classroom piece by piece with a 30 cm ruler and finds the long side a = {a} ± {da} cm and the short side b = {b} ± {db} cm. Taking the measurement uncertainties into account, what is the difference, in cm², between the largest and the smallest possible value of the area of the board?",
        "Ein Schüler misst die Seiten einer rechteckigen Korkwand für das Klassenzimmer stückweise mit einem 30-cm-Lineal und erhält die lange Seite a = {a} ± {da} cm und die kurze Seite b = {b} ± {db} cm. Wie groß ist unter Berücksichtigung der Messunsicherheiten der Unterschied zwischen dem größtmöglichen und dem kleinstmöglichen Wert der Fläche der Wand in cm²?") },
      { text: T(
        "Bir teknisyen, çatıya takılacak dikdörtgen biçimli bir güneş panelinin boyutlarını lazerli uzaklık ölçerle ölçüyor ve uzun kenarı a = {a} ± {da} cm, kısa kenarı b = {b} ± {db} cm olarak yazıyor. Ölçüm belirsizlikleri dikkate alındığında, panelin alanının alabileceği en büyük değer ile en küçük değer arasındaki fark kaç cm² olur?",
        "A technician measures the dimensions of a rectangular solar panel to be fitted on a roof with a laser distance meter and writes the long side as a = {a} ± {da} cm and the short side as b = {b} ± {db} cm. Taking the measurement uncertainties into account, what is the difference, in cm², between the largest and the smallest possible value of the area of the panel?",
        "Ein Techniker misst die Abmessungen eines rechteckigen Solarmoduls für das Dach mit einem Laser-Entfernungsmesser und notiert die lange Seite mit a = {a} ± {da} cm und die kurze Seite mit b = {b} ± {db} cm. Wie groß ist unter Berücksichtigung der Messunsicherheiten der Unterschied zwischen dem größtmöglichen und dem kleinstmöglichen Wert der Fläche des Moduls in cm²?") },
      { text: T(
        "Bir ressam, tuvalini hazırlamak için dikdörtgen biçimli bir kumaş parçasının kenarlarını terzi metresiyle ölçüyor ve uzun kenarı a = {a} ± {da} cm, kısa kenarı b = {b} ± {db} cm olarak not ediyor. Ölçüm belirsizlikleri dikkate alındığında, kumaşın alanının alabileceği en büyük değer ile en küçük değer arasındaki fark kaç cm² olur?",
        "To prepare a canvas, a painter measures the sides of a rectangular piece of cloth with a dressmaker's tape and notes the long side as a = {a} ± {da} cm and the short side as b = {b} ± {db} cm. Taking the measurement uncertainties into account, what is the difference, in cm², between the largest and the smallest possible value of the area of the cloth?",
        "Zur Vorbereitung einer Leinwand misst eine Malerin die Seiten eines rechteckigen Stoffstücks mit einem Schneidermaß und notiert die lange Seite mit a = {a} ± {da} cm und die kurze Seite mit b = {b} ± {db} cm. Wie groß ist unter Berücksichtigung der Messunsicherheiten der Unterschied zwischen dem größtmöglichen und dem kleinstmöglichen Wert der Fläche des Stoffs in cm²?") },
    ],
  });

  // ---------- 3) Anlamlı basamak: ortalama sürat (çok adımlı) ----------
  // x: 4 anlamlı basamak; t: k (2 ya da 3) anlamlı basamak → v = x/t, k anlamlı basamakla yazılır (1 ≤ v < 10).
  // Yanılgılar: hesap makinesindeki tüm basamakları yazmak; en hassas ölçümün basamak sayısını kullanmak;
  // bir basamak eksik/fazla yuvarlamak.
  add({
    id: "fiz9-bilim-anlamli-basamak-surat", level: 2,
    vars: {
      x: { min: 10.01, max: 19.99, step: 0.01 },
      k: { values: [2, 3] },
      t2: { min: 21, max: 99 }, t3: { min: 201, max: 999 },
      t: "if(k == 2, t2 / 10, t3 / 100)",
      v: "x / t",
      A: "round(v, k - 1)",
      d1: "round(v, 6)",
      d2: "round(v, 3)",
      d3: "round(v, k - 2)",
      d4: "if(k == 2, round(v, 2), round(v, 0))",
    },
    where: [
      "round(x * 100) % 10 != 0", "t2 % 10 != 0", "t3 % 10 != 0",
      "v >= 1", "v < 10", "round(A * pow(10, k - 1)) % 10 != 0",
      ...distinct(["A", "d1", "d2", "d3", "d4"], 6),
    ],
    answer: "A", decimals: 6, unit: "m/s",
    distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "Bir öğrenci, uzaktan kumandalı oyuncak arabasının ortalama süratini bulmak istiyor. Koridordaki iki işaret arasındaki uzaklığı lazerli uzaklık ölçerle x = {x} m, arabanın bu uzaklığı gitme süresini kronometreyle t = {t} s olarak ölçüyor. Ortalama sürat, anlamlı basamak kurallarına uygun biçimde yazılırsa kaç m/s olur?",
      "A student wants to find the average speed of a remote-controlled toy car. She measures the distance between two marks in a corridor with a laser distance meter as x = {x} m and the time the car takes to cover it with a stopwatch as t = {t} s. Written according to the rules for significant figures, what is the average speed in m/s?",
      "Eine Schülerin möchte das mittlere Tempo ihres ferngesteuerten Spielzeugautos bestimmen. Den Abstand zwischen zwei Markierungen im Flur misst sie mit einem Laser-Entfernungsmesser zu x = {x} m, die Zeit, die das Auto dafür braucht, mit einer Stoppuhr zu t = {t} s. Welches mittlere Tempo in m/s ergibt sich, wenn man nach den Regeln für signifikante Stellen rundet?",
    ),
    // Kurgular: oyuncak araba (koridor), drone (açık alan), kızak (kar yamacı), bisiklet (pist), atlet (spor salonu)
    scenarios: [
      {},
      { text: T(
        "Bir drone, açık bir alanda iki direk arasında düz uçuyor. Direkler arasındaki uzaklık şerit metreyle x = {x} m, uçuşun süresi ise elle çalıştırılan bir kronometreyle t = {t} s ölçülüyor. Drone'un ortalama sürati, anlamlı basamak kurallarına uygun biçimde yazılırsa kaç m/s olur?",
        "A drone flies in a straight line between two poles in an open field. The distance between the poles is measured with a tape measure as x = {x} m and the flight time with a hand-operated stopwatch as t = {t} s. Written according to the rules for significant figures, what is the average speed of the drone in m/s?",
        "Eine Drohne fliegt auf einem freien Feld geradeaus zwischen zwei Masten. Der Abstand der Masten wird mit einem Maßband zu x = {x} m, die Flugzeit mit einer von Hand bedienten Stoppuhr zu t = {t} s gemessen. Welches mittlere Tempo der Drohne in m/s ergibt sich, wenn man nach den Regeln für signifikante Stellen rundet?") },
      { text: T(
        "Karlı bir yamaçta kızağıyla inen bir çocuğun hareketi inceleniyor. Yamaçtaki iki bayrak arasındaki uzaklık x = {x} m olarak ölçülmüş, çocuğun bu uzaklığı kat etme süresi bir cep telefonu kronometresiyle t = {t} s okunmuştur. Çocuğun ortalama sürati, anlamlı basamak kurallarına uygun biçimde yazılırsa kaç m/s olur?",
        "A child sliding down a snowy slope on a sled is studied. The distance between two flags on the slope is measured as x = {x} m, and the time the child takes to cover it is read from a phone stopwatch as t = {t} s. Written according to the rules for significant figures, what is the child's average speed in m/s?",
        "Ein Kind, das auf einem verschneiten Hang mit dem Schlitten fährt, wird untersucht. Der Abstand zwischen zwei Fähnchen am Hang beträgt x = {x} m, die Zeit für diese Strecke wird mit der Handy-Stoppuhr zu t = {t} s abgelesen. Welches mittlere Tempo des Kindes in m/s ergibt sich, wenn man nach den Regeln für signifikante Stellen rundet?") },
      { text: T(
        "Bir bisikletçi, velodromun düz kısmında hızlanma antrenmanı yapıyor. Pistin düz kısmındaki iki çizgi arasındaki uzaklık x = {x} m, bisikletçinin bu uzaklığı geçme süresi ise fotoselli bir sayaçla t = {t} s olarak ölçülüyor. Bisikletçinin ortalama sürati, anlamlı basamak kurallarına uygun biçimde yazılırsa kaç m/s olur?",
        "A cyclist is doing acceleration training on the straight part of a velodrome. The distance between two lines on the straight is x = {x} m, and the time the cyclist takes to cover it is measured with a photocell timer as t = {t} s. Written according to the rules for significant figures, what is the cyclist's average speed in m/s?",
        "Eine Radfahrerin trainiert auf der Geraden einer Radrennbahn das Beschleunigen. Der Abstand zweier Linien auf der Geraden beträgt x = {x} m, die Zeit für diese Strecke wird mit einer Lichtschranke zu t = {t} s gemessen. Welches mittlere Tempo der Radfahrerin in m/s ergibt sich, wenn man nach den Regeln für signifikante Stellen rundet?") },
      { text: T(
        "Bir atlet, spor salonunda 400 m'lik koşunun ısınma bölümünde iki koni arasını koşuyor. Konilerin arasındaki uzaklık lazerli uzaklık ölçerle x = {x} m, atletin bu uzaklığı koşma süresi ise antrenörün kronometresiyle t = {t} s ölçülüyor. Atletin ortalama sürati, anlamlı basamak kurallarına uygun biçimde yazılırsa kaç m/s olur?",
        "During the warm-up for a 400 m race, an athlete runs between two cones in a sports hall. The distance between the cones is measured with a laser distance meter as x = {x} m, and the time the athlete takes is measured with the coach's stopwatch as t = {t} s. Written according to the rules for significant figures, what is the athlete's average speed in m/s?",
        "Beim Aufwärmen für einen 400-m-Lauf läuft eine Athletin in der Sporthalle zwischen zwei Hütchen. Der Abstand der Hütchen wird mit einem Laser-Entfernungsmesser zu x = {x} m, ihre Laufzeit mit der Stoppuhr des Trainers zu t = {t} s gemessen. Welches mittlere Tempo der Athletin in m/s ergibt sich, wenn man nach den Regeln für signifikante Stellen rundet?") },
    ],
  });

  // ---------- 4) Kumpas (verniyer) okuma (şekilli, zor) ----------
  // Ana cetvel mm bölmeli; verniyerde N bölme (N − 1) mm'yi kaplar → duyarlık 1/N mm.
  // Okuma = (verniyer sıfırının solundaki mm çizgisi) + (çakışan verniyer çizgisinin sırası) · (1/N) mm.
  // Kumpas/verniyer şekli: ikon=0 özgün şekil; ikon>0 üstte ölçülen nesnenin küçük çizimiyle (kurgu 2-5)
  const kvCiz = (v, f, ikon) => {
    const oy = ikon ? 46 : 0;
    const s = f.svg(330, 176 + oy);
    const px = 7, x0 = 22, W0 = (v.c0 - 1) * 10;
    const X = (mm) => x0 + (mm - W0) * px;
    const yTop = 34 + oy, yJ = 82 + oy, yBot = 128 + oy;
    if (ikon) {
      const cy = 24, h = ["cap", "ic", "somun", "derinlik"][ikon - 1];
      if (h === "cap") { // madeni para: yandan görünüş yerine önden daire, çap oku
        s.add(f.circle(60, cy, 17, "obj"), f.dimH(43, 77, cy + 26, "d", true, true));
        s.add(f.text(104, cy + 4, f.t({ tr: "madeni para", en: "coin", de: "Münze" }), { size: 11, cls: "mut", a: "start" }));
      } else if (h === "ic") { // boru kesiti
        s.add(f.circle(60, cy, 17, "obj"), f.circle(60, cy, 11, "dot"), f.dimH(49, 71, cy + 26, "d", true, true));
        s.add(f.text(104, cy + 4, f.t({ tr: "boru kesiti", en: "pipe section", de: "Rohrquerschnitt" }), { size: 11, cls: "mut", a: "start" }));
      } else if (h === "somun") { // altıgen somun, ağız genişliği
        const R = 18, P = [0, 1, 2, 3, 4, 5].map((i) => [60 + R * Math.cos(Math.PI / 6 + i * Math.PI / 3), cy + R * Math.sin(Math.PI / 6 + i * Math.PI / 3)]);
        s.add(f.poly(P, "obj"), f.circle(60, cy, 7, "dot"), f.dimH(60 - R * Math.cos(Math.PI / 6), 60 + R * Math.cos(Math.PI / 6), cy + 28, "s", true, true));
        s.add(f.text(104, cy + 4, f.t({ tr: "altıgen somun", en: "hex nut", de: "Sechskantmutter" }), { size: 11, cls: "mut", a: "start" }));
      } else { // kutu kesiti: iç derinlik
        s.add(f.polyline([[46, cy - 18], [46, cy + 18], [74, cy + 18], [74, cy - 18]], "ln"), f.polyline([[52, cy - 18], [52, cy + 12], [68, cy + 12], [68, cy - 18]], "ln"), f.dimV(88, cy - 18, cy + 12, "h", false, true));
        s.add(f.text(118, cy + 4, f.t({ tr: "kutu kesiti", en: "box section", de: "Schachtel" }), { size: 11, cls: "mut", a: "start" }));
      }
    }
    // ana cetvel
    s.add(f.rect(x0 - 8, yTop, 40 * px + 16, yJ - yTop, "obj"));
    for (let i = 0; i <= 40; i++) {
      const mm = W0 + i, len = mm % 10 === 0 ? 20 : mm % 5 === 0 ? 13 : 8;
      s.add(f.line(X(mm), yJ, X(mm), yJ - len, "ln"));
      if (mm % 10 === 0) s.add(f.text(X(mm), yTop + 11, String(mm / 10), { size: 11 }));
    }
    s.add(f.text(X(W0 + 40) + 14, yTop + 11, "cm", { a: "start", size: 10, cls: "mut" }));
    s.add(f.text(x0 + 140, yTop - 14, f.t({ tr: "ana cetvel", en: "main scale", de: "Hauptskala" }), { size: 11, cls: "mut" }));
    // verniyer
    const xR = X(v.R), dv = ((v.N - 1) / v.N) * px, xE = xR + v.N * dv;
    s.add(f.rect(xR - 14, yJ, xE - xR + 28, yBot - yJ, "obj"));
    const lab = v.N === 10 ? 5 : 10;
    for (let j = 0; j <= v.N; j++) {
      const x = xR + j * dv, big = j % lab === 0, mid = v.N === 20 && j % 5 === 0;
      s.add(f.line(x, yJ, x, yJ + (big ? 18 : mid ? 13 : 9), "ln"));
      if (big) s.add(f.text(x, yJ + 28, String(j / (v.N / 10)), { size: 10 }));
    }
    const xk = xR + v.k * dv;
    s.add(f.poly([[xk, yBot + 3], [xk - 5, yBot + 13], [xk + 5, yBot + 13]], "head"));
    s.add(f.text((xR + xE) / 2, yBot + 26, f.t({ tr: "verniyer", en: "vernier", de: "Nonius" }), { size: 11, cls: "mut" }));
    return s;
  };
  const kvSteps = (cap) => ({
    tr: [
      "Duyarlık: {N} verniyer bölmesi {=N-1} mm'yi kapladığından bir verniyer bölmesi {=N-1}/{N} mm'dir; ana cetvelin 1 mm'lik bölmesinden 1/{N} = {=1/N} mm kısadır.",
      "Ana cetvel okuması: verniyerin sıfır çizgisinin solundaki son mm çizgisi {M} mm ({=M/10} cm).",
      "Verniyer okuması: ok ile gösterilen {k}. çizgi çakışıyor → {k} · {=1/N} = {=k/N} mm.",
      cap.tr + " = {M} + {=k/N} = {R:2} mm.",
      "(Sık hatalar: verniyeri okumamak; çakışan çizginin ana cetveldeki değerini okumak; sıfır çizgisinin sağındaki mm çizgisini almak; duyarlığı yanlış almak.)",
    ],
    en: [
      "Least count: {N} vernier divisions span {=N-1} mm, so one vernier division is {=N-1}/{N} mm, i.e. 1/{N} = {=1/N} mm shorter than a 1 mm division of the main scale.",
      "Main-scale reading: the last mm line to the left of the vernier zero is {M} mm ({=M/10} cm).",
      "Vernier reading: line number {k} (arrow) lines up → {k} · {=1/N} = {=k/N} mm.",
      cap.en + " = {M} + {=k/N} = {R:2} mm.",
      "(Common mistakes: ignoring the vernier; reading the main-scale value at the coinciding line; taking the mm line to the right of the zero; using the wrong least count.)",
    ],
    de: [
      "Ablesegenauigkeit: {N} Noniusteile überdecken {=N-1} mm, ein Noniusteil ist also {=N-1}/{N} mm lang, d. h. 1/{N} = {=1/N} mm kürzer als ein 1-mm-Teil der Hauptskala.",
      "Hauptskala: Der letzte mm-Strich links vom Nonius-Nullstrich liegt bei {M} mm ({=M/10} cm).",
      "Nonius: Strich Nr. {k} (Pfeil) stimmt überein → {k} · {=1/N} = {=k/N} mm.",
      cap.de + " = {M} + {=k/N} = {R:2} mm.",
      "(Häufige Fehler: den Nonius nicht ablesen; den Hauptskalenwert am übereinstimmenden Strich ablesen; den mm-Strich rechts vom Nullstrich nehmen; die Ablesegenauigkeit falsch ansetzen.)",
    ],
  });
  add({
    id: "fiz9-bilim-kumpas-verniyer-okuma", level: 3,
    vars: {
      N: { values: [10, 20] },
      c0: { min: 1, max: 4 },
      m: { min: 0, max: 9 },
      M: "10 * c0 + m",
      k: { min: 1, max: "N - 1" },
      R: "M + k / N",
      d1: "M",                                             // verniyer hiç okunmadı
      d2: "M + k * if(N == 10, 0.05, 0.1)",                // duyarlık yanlış alındı
      d3: "M + k",                                         // çakışan çizginin ana cetveldeki değeri okundu
      d4: "M + 1 + k / N",                                 // sıfırın sağındaki mm çizgisi alındı
    },
    where: [...distinct(["R", "d1", "d2", "d3", "d4"], 2)],
    answer: "R", decimals: 2, unit: "mm",
    distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "Metal bir silindirin çapı bir kumpasla ölçülüyor. Kumpasın ana cetveli milimetre bölmelidir (rakamlar santimetreyi gösterir). Sürgü üzerindeki verniyer ölçeğinde {N} eşit bölme vardır ve bu bölmelerin toplam uzunluğu {=N-1} mm'dir. Şekilde verniyerin konumu verilmiş, ana cetvelin bir çizgisiyle tam çakışan verniyer çizgisi ok ile gösterilmiştir. Buna göre silindirin çapı kaç mm'dir?",
      "The diameter of a metal cylinder is measured with a vernier caliper. The main scale is divided into millimetres (the numbers show centimetres). The vernier scale on the slider has {N} equal divisions with a total length of {=N-1} mm. The figure shows the position of the vernier; the vernier line that lines up exactly with a line of the main scale is marked with an arrow. What is the diameter of the cylinder in mm?",
      "Der Durchmesser eines Metallzylinders wird mit einem Messschieber gemessen. Die Hauptskala ist in Millimeter geteilt (die Zahlen geben Zentimeter an). Die Noniusskala auf dem Schieber hat {N} gleiche Teilstriche mit einer Gesamtlänge von {=N-1} mm. Die Abbildung zeigt die Lage des Nonius; der Noniusstrich, der genau mit einem Strich der Hauptskala übereinstimmt, ist mit einem Pfeil markiert. Wie groß ist der Durchmesser des Zylinders in mm?",
    ),
    figure: (v, f) => {
      const s = f.svg(330, 176);
      const px = 7, x0 = 22, W0 = (v.c0 - 1) * 10;              // pencerenin sol ucu (mm)
      const X = (mm) => x0 + (mm - W0) * px;
      const yTop = 34, yJ = 82, yBot = 128;                    // ana cetvel üstü, birleşme çizgisi, verniyer altı
      // ana cetvel
      s.add(f.rect(x0 - 8, yTop, 40 * px + 16, yJ - yTop, "obj"));
      for (let i = 0; i <= 40; i++) {
        const mm = W0 + i, len = mm % 10 === 0 ? 20 : mm % 5 === 0 ? 13 : 8;
        s.add(f.line(X(mm), yJ, X(mm), yJ - len, "ln"));
        if (mm % 10 === 0) s.add(f.text(X(mm), yTop + 11, String(mm / 10), { size: 11 }));
      }
      s.add(f.text(X(W0 + 40) + 14, yTop + 11, "cm", { a: "start", size: 10, cls: "mut" }));
      s.add(f.text(x0 + 140, yTop - 14, f.t({ tr: "ana cetvel", en: "main scale", de: "Hauptskala" }), { size: 11, cls: "mut" }));
      // verniyer
      const xR = X(v.R), dv = ((v.N - 1) / v.N) * px, xE = xR + v.N * dv;
      s.add(f.rect(xR - 14, yJ, xE - xR + 28, yBot - yJ, "obj"));
      const lab = v.N === 10 ? 5 : 10;
      for (let j = 0; j <= v.N; j++) {
        const x = xR + j * dv, big = j % lab === 0, mid = v.N === 20 && j % 5 === 0;
        s.add(f.line(x, yJ, x, yJ + (big ? 18 : mid ? 13 : 9), "ln"));
        if (big) s.add(f.text(x, yJ + 28, String(j / (v.N / 10)), { size: 10 }));
      }
      const xk = xR + v.k * dv;
      s.add(f.poly([[xk, yBot + 3], [xk - 5, yBot + 13], [xk + 5, yBot + 13]], "head"));
      s.add(f.text((xR + xE) / 2, yBot + 26, f.t({ tr: "verniyer", en: "vernier", de: "Nonius" }), { size: 11, cls: "mut" }));
      return s;
    },
    // Kurgular: silindir çapı (özgün), madeni para çapı, boru iç çapı, somun ağız genişliği, kutu iç derinliği
    scenarios: [
      {},
      { figure: (v, f) => kvCiz(v, f, 1), steps: kvSteps({tr:"Çap",en:"Diameter",de:"Durchmesser"}), text: T(
        "Bir koleksiyoncu, madeni bir paranın çapını verniyerli kumpasla okuyor. Sürgüdeki verniyerde {N} eşit bölme var ve bölmeler birlikte {=N-1} mm uzunluğunda. Ana cetvel milimetre bölmeli, üzerindeki rakamlar ise cm'dir. Okla gösterilen verniyer çizgisi, ana cetvelin bir çizgisiyle çakışıyor. Paranın çapı kaç mm'dir?",
        "A collector reads the diameter of a coin with a vernier caliper. The vernier on the slider has {N} equal divisions and together they are {=N-1} mm long. The main scale is divided in mm and its numbers are in cm. The vernier line marked by the arrow coincides with a line of the main scale. What is the diameter of the coin in mm?",
        "Ein Sammler liest den Durchmesser einer Münze mit einem Messschieber ab. Der Nonius am Schieber hat {N} gleiche Teile, zusammen {=N-1} mm lang. Die Hauptskala ist in mm geteilt, ihre Zahlen sind in cm. Der mit dem Pfeil markierte Noniusstrich deckt sich mit einem Strich der Hauptskala. Wie groß ist der Durchmesser der Münze in mm?") },
      { figure: (v, f) => kvCiz(v, f, 2), steps: kvSteps({tr:"İç çap",en:"Inner diameter",de:"Innendurchmesser"}), text: T(
        "Bir tesisatçı, kumpasın iç ölçüm çenelerini plastik bir borunun içine yerleştirip çeneleri boru duvarlarına değdirir. Kumpasın ana cetveli 1 mm'lik bölmelidir (rakamlar cm'dir); verniyer {N} bölmeli ve {=N-1} mm uzunluktadır. Şekilde, ana cetvelin bir çizgisiyle çakışan verniyer çizgisi okla belirtilmiştir. Borunun iç çapı kaç mm'dir?",
        "A plumber places the inside jaws of a caliper into a plastic pipe and opens them until they touch the pipe walls. The main scale has 1 mm divisions (numbers in cm); the vernier has {N} divisions and is {=N-1} mm long. In the figure, the vernier line that coincides with a line of the main scale is marked by an arrow. What is the inner diameter of the pipe in mm?",
        "Ein Installateur setzt die Innenschenkel eines Messschiebers in ein Kunststoffrohr und spreizt sie, bis sie die Rohrwände berühren. Die Hauptskala hat 1-mm-Teile (Zahlen in cm); der Nonius hat {N} Teile und ist {=N-1} mm lang. In der Abbildung ist der Noniusstrich, der sich mit einem Strich der Hauptskala deckt, mit einem Pfeil markiert. Wie groß ist der Innendurchmesser des Rohrs in mm?") },
      { figure: (v, f) => kvCiz(v, f, 3), steps: kvSteps({tr:"Ağız genişliği",en:"Width across flats",de:"Schlüsselweite"}), text: T(
        "Bir somunun karşılıklı iki yüzü arasındaki uzaklığı (anahtar ağzı) bulmak için tamirci somunu kumpasın çeneleri arasına sıkıştırıyor. Verniyer ölçeğinin {N} bölmesi toplam {=N-1} mm tutuyor; ana ölçekte her bölme 1 mm, rakamlar cm cinsinden. Okla işaretli verniyer çizgisi ana ölçeğin bir çizgisiyle bir hizada. Somunun ağız genişliği kaç mm'dir?",
        "To find the distance between two opposite faces of a nut (the spanner size), a mechanic clamps the nut between the jaws of a caliper. The {N} divisions of the vernier scale add up to {=N-1} mm; each main-scale division is 1 mm and the numbers are in cm. The vernier line marked by the arrow is in line with a line of the main scale. What is the width across flats of the nut in mm?",
        "Um den Abstand zweier gegenüberliegender Flächen einer Mutter (die Schlüsselweite) zu bestimmen, klemmt ein Mechaniker die Mutter zwischen die Schenkel eines Messschiebers. Die {N} Teile der Noniusskala ergeben zusammen {=N-1} mm; jeder Teil der Hauptskala ist 1 mm, die Zahlen sind in cm. Der mit dem Pfeil markierte Noniusstrich liegt auf einer Linie mit einem Strich der Hauptskala. Wie groß ist die Schlüsselweite der Mutter in mm?") },
      { figure: (v, f) => kvCiz(v, f, 4), steps: kvSteps({tr:"İç derinlik",en:"Inner depth",de:"Innentiefe"}), text: T(
        "Üstü açık küçük bir metal kutunun ne kadar derin olduğunu öğrenmek isteyen bir teknisyen, kumpasın ucundaki ince derinlik çubuğunu kutunun tabanına kadar indiriyor. Ana cetvel mm bölmeli (rakamlar cm), verniyer ise {N} bölmeli ve {=N-1} mm uzunluğunda. Ok, ana cetvelle tam çakışan verniyer çizgisini gösteriyor. Kutunun iç derinliği kaç mm'dir?",
        "A technician who wants to know how deep a small open metal box is lowers the thin depth rod at the end of the caliper down to the bottom of the box. The main scale is in mm (numbers in cm), and the vernier has {N} divisions and is {=N-1} mm long. The arrow shows the vernier line that coincides exactly with the main scale. What is the inner depth of the box in mm?",
        "Um zu erfahren, wie tief eine kleine offene Metallschachtel ist, senkt ein Techniker die dünne Tiefenmessstange am Ende des Messschiebers bis auf den Boden. Die Hauptskala ist in mm geteilt (Zahlen in cm), der Nonius hat {N} Teile und ist {=N-1} mm lang. Der Pfeil zeigt den Noniusstrich, der sich genau mit der Hauptskala deckt. Wie groß ist die Innentiefe der Schachtel in mm?") },
    ],
  });

  // ---------- 5) Kap + tel kütlesi–uzunluk grafiği: telin 1 m'sinin kütlesi (grafikli, zor) ----------
  // Eğim = Δm / ΔL (g/cm); 1 g/cm = 100 g/m. Yanılgılar: dönüşümü unutmak, 10 ya da 1000 ile çevirmek,
  // kabın kütlesini (grafiğin başlangıç değerini) çıkarmadan m/L oranını almak.
  add({
    id: "fiz9-bilim-tel-kutle-grafik-egim", level: 3,
    celdiriciIsaret: true,   // #42: yuvarlama artığı "0" çeldiricisi alınmaz (yalnız v2)
    vars: {
      m0: { values: [20, 24, 25, 30, 36, 40, 45, 50] },     // kabın kütlesi (g)
      lam: { values: [0.04, 0.05, 0.06, 0.07, 0.08, 0.09, 0.1, 0.12, 0.14, 0.15, 0.16, 0.18, 0.2, 0.25, 0.3] },  // g/cm
      Lx: { values: [50, 80, 100, 120, 150, 200] },          // grafikte okunan uzunluk (cm)
      m1: "m0 + lam * Lx",
      A: "lam * 100",
      d1: "lam",                                            // g/cm değeri (dönüşüm yok)
      d2: "m1 / Lx * 100",                                  // kap çıkarılmadan m/L
      d3: "lam * 10",                                       // cm → m için 10
      d4: "lam * 1000",                                     // cm → m için 1000
    },
    where: ["abs(lam * Lx - round(lam * Lx)) < 0.000001", "lam * Lx >= 0.25 * m0", ...distinct(["A", "d1", "d2", "d3", "d4"], 2)],
    answer: "A", decimals: 2, unit: "g/m",
    distractors: ["d1", "d2", "d3", "d4"],
    text: T(
      "Bir öğrenci, aynı makaradan kesilmiş farklı uzunluklardaki bakır tel parçalarını, her seferinde aynı boş kabın içine koyarak tartıyor. Kap + tel toplam kütlesinin (m) tel uzunluğuna (L) bağlı grafiği şekildeki gibidir. Buna göre bu telin 1 metresinin kütlesi kaç g'dır? (Sonucu g/m biriminde veriniz.)",
      "A student cuts pieces of different lengths from the same reel of copper wire and weighs each piece inside the same empty container. The graph shows the total mass of container + wire (m) against the length of wire (L). What is the mass of 1 metre of this wire? (Give the result in g/m.)",
      "Ein Schüler schneidet von derselben Rolle Kupferdraht Stücke verschiedener Länge ab und wiegt jedes Stück im selben leeren Behälter. Das Diagramm zeigt die Gesamtmasse von Behälter + Draht (m) in Abhängigkeit von der Drahtlänge (L). Wie groß ist die Masse von 1 Meter dieses Drahtes? (Ergebnis in g/m angeben.)",
    ),
    figure: (v, f) => {
      const s = f.svg(330, 210);
      const xmax = v.Lx * 1.3, ytop = v.m0 + v.lam * xmax;
      s.add(f.graph({
        x: 50, y: 30, w: 200, h: 140, xmax, ymin: 0, ymax: ytop * 1.12,
        xticks: [v.Lx], yticks: [v.m0, v.m1],
        fx: (t) => f.n(t), fy: (y) => f.n(y),
        xLabel: "L (cm)", yLabel: "m (g)",
        pts: [[0, v.m0], [xmax, ytop]],
      }));
      return s;
    },
    // Kurgular: 1 bakır tel (g/m), 2 sıvı + ölçü kabı (özkütle), 3 kablo makarası (kg, 100 m), 4 çanta + kitaplar (g/kitap), 5 bakır tel, grafiğin ötesine okuma
    scenarios: [
      {},
      {
        vars: {
          m0: { values: [40, 50, 60, 80, 100] }, rho: { values: [0.7, 0.8, 0.9, 1.2, 1.3, 1.5, 1.8] }, Lx: { values: [50, 100, 150, 200, 250] },
          m1: "m0 + rho * Lx", A: "rho", d1: "m1 / Lx", d2: "Lx / (m1 - m0)", d3: "rho * 10", d4: "m0 / Lx",
        },
        where: ["abs(rho * Lx - round(rho * Lx)) < 0.000001", "rho * Lx >= 0.4 * m0", ...distinct(["A", "d1", "d2", "d3", "d4"], 2)],
        answer: "A", decimals: 2, unit: "g/cm³", distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir öğrenci, boş bir ölçü kabına farklı hacimlerde aynı sıvıdan koyarak kabı her seferinde tartıyor. Kap + sıvı toplam kütlesinin (m) sıvı hacmine (V) bağlı grafiği şekildeki gibidir. Buna göre bu sıvının özkütlesi kaç g/cm³'tür?",
          "A student pours different volumes of the same liquid into an empty measuring container and weighs it each time. The graph shows the total mass of container + liquid (m) against the liquid volume (V). What is the density of this liquid in g/cm³?",
          "Ein Schüler füllt verschiedene Volumen derselben Flüssigkeit in ein leeres Messgefäß und wiegt es jedes Mal. Das Diagramm zeigt die Gesamtmasse von Gefäß + Flüssigkeit (m) in Abhängigkeit vom Flüssigkeitsvolumen (V). Wie groß ist die Dichte dieser Flüssigkeit in g/cm³?"),
        figure: (v, f) => {
          const s = f.svg(330, 210), xmax = v.Lx * 1.3, ytop = v.m0 + v.rho * xmax;
          s.add(f.graph({ x: 50, y: 30, w: 200, h: 140, xmax, ymin: 0, ymax: ytop * 1.12, xticks: [v.Lx], yticks: [v.m0, v.m1],
            fx: (t) => f.n(t), fy: (y) => f.n(y), xLabel: "V (cm³)", yLabel: "m (g)", pts: [[0, v.m0], [xmax, ytop]] }));
          return s;
        },
        steps: {
          tr: ["V = 0'da grafiğin değeri boş kabın kütlesidir: {m0} g. Bu kütle sıvıya ait değildir.",
            "Eğim = Δm / ΔV = ({m1} − {m0}) g / {Lx} cm³ = {rho} g/cm³. Özkütle ρ = m / V olduğundan eğim sıvının özkütlesidir.",
            "(Sık hatalar: kabın kütlesini çıkarmadan m / V almak: {m1} / {Lx} = {=m1/Lx:2}; oranı ters yazmak; birimi yanlış dönüştürmek.)"],
          en: ["The value of the graph at V = 0 is the mass of the empty container: {m0} g. It does not belong to the liquid.",
            "Slope = Δm / ΔV = ({m1} − {m0}) g / {Lx} cm³ = {rho} g/cm³. Since density ρ = m / V, the slope is the density of the liquid.",
            "(Common mistakes: taking m / V without removing the container: {m1} / {Lx} = {=m1/Lx:2}; inverting the ratio; converting the unit wrongly.)"],
          de: ["Der Wert bei V = 0 ist die Masse des leeren Gefäßes: {m0} g. Er gehört nicht zur Flüssigkeit.",
            "Steigung = Δm / ΔV = ({m1} − {m0}) g / {Lx} cm³ = {rho} g/cm³. Wegen ρ = m / V ist die Steigung die Dichte der Flüssigkeit.",
            "(Häufige Fehler: m / V ohne Abzug des Gefäßes: {m1} / {Lx} = {=m1/Lx:2}; den Quotienten umkehren; die Einheit falsch umrechnen.)"],
        },
      },
      {
        vars: {
          m0: { values: [8, 10, 12, 15, 20] }, lam: { values: [0.05, 0.1, 0.15, 0.2, 0.25, 0.3, 0.4, 0.5] }, Lx: { values: [50, 100, 150, 200, 250] },
          m1: "m0 + lam * Lx", A: "lam * 100", d1: "lam", d2: "m1 / Lx * 100", d3: "lam * 10", d4: "lam * 1000",
        },
        where: ["abs(10 * lam * Lx - round(10 * lam * Lx)) < 0.000001", "lam * Lx >= 0.25 * m0", ...distinct(["A", "d1", "d2", "d3", "d4"], 2)],
        answer: "A", decimals: 2, unit: "kg",
        distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir elektrik firması, aynı makaraya sarılı bakır kablodan farklı uzunluklarda açıp makarayla birlikte tartıyor. Makara + açılan kablo toplam kütlesinin (m) kablo uzunluğuna (L) bağlı grafiği şekildeki gibidir. Buna göre bu kablonun 100 metresinin kütlesi kaç kg'dır?",
          "An electrical company unwinds different lengths of copper cable from the same drum and weighs the drum together with the unwound cable. The graph shows the total mass of drum + unwound cable (m) against the cable length (L). What is the mass of 100 metres of this cable in kg?",
          "Eine Elektrofirma wickelt verschiedene Längen Kupferkabel von derselben Trommel ab und wiegt die Trommel samt abgewickeltem Kabel. Das Diagramm zeigt die Gesamtmasse von Trommel + abgewickeltem Kabel (m) in Abhängigkeit von der Kabellänge (L). Wie groß ist die Masse von 100 Metern dieses Kabels in kg?"),
        figure: (v, f) => {
          const s = f.svg(330, 210), xmax = v.Lx * 1.3, ytop = v.m0 + v.lam * xmax;
          s.add(f.graph({ x: 50, y: 30, w: 200, h: 140, xmax, ymin: 0, ymax: ytop * 1.12, xticks: [v.Lx], yticks: [v.m0, v.m1],
            fx: (t) => f.n(t), fy: (y) => f.n(y), xLabel: "L (m)", yLabel: "m (kg)", pts: [[0, v.m0], [xmax, ytop]] }));
          return s;
        },
        steps: {
          tr: ["L = 0'da grafiğin değeri makaranın kütlesidir: {m0} kg. Kablo kütlesine dahil edilmez.",
            "Eğim = Δm / ΔL = ({m1} − {m0}) kg / {Lx} m = {lam} kg/m. Bu, 1 m kablonun kütlesidir.",
            "100 m kablonun kütlesi {lam} · 100 = {A:2} kg. (Sık hatalar: 1 m'nin kütlesini cevap sanmak ({lam}); makarayı çıkarmadan m / L almak: {m1} / {Lx} · 100 = {=m1/Lx*100:2}; çarpanı 10 ya da 1000 almak.)"],
          en: ["The value of the graph at L = 0 is the mass of the drum: {m0} kg. It does not belong to the cable.",
            "Slope = Δm / ΔL = ({m1} − {m0}) kg / {Lx} m = {lam} kg/m. This is the mass of 1 m of cable.",
            "The mass of 100 m of cable is {lam} · 100 = {A:2} kg. (Common mistakes: giving the mass of 1 m ({lam}); taking m / L without removing the drum: {m1} / {Lx} · 100 = {=m1/Lx*100:2}; multiplying by 10 or 1000.)"],
          de: ["Der Wert bei L = 0 ist die Masse der Trommel: {m0} kg. Sie gehört nicht zum Kabel.",
            "Steigung = Δm / ΔL = ({m1} − {m0}) kg / {Lx} m = {lam} kg/m. Das ist die Masse von 1 m Kabel.",
            "Die Masse von 100 m Kabel ist {lam} · 100 = {A:2} kg. (Häufige Fehler: die Masse von 1 m angeben ({lam}); m / L ohne Abzug der Trommel: {m1} / {Lx} · 100 = {=m1/Lx*100:2}; mit 10 oder 1000 multiplizieren.)"],
        },
      },
      {
        vars: {
          m0: { values: [0.8, 1, 1.2, 1.5, 2] }, kb: { values: [0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.8] }, nx: { values: [4, 5, 6, 8, 10] },
          m1: "m0 + kb * nx", A: "kb * 1000", d1: "kb", d2: "m1 / nx * 1000", d3: "kb * 100", d4: "m1 * 1000",
        },
        where: ["abs(100 * kb * nx - round(100 * kb * nx)) < 0.000001", "kb * nx >= 0.8 * m0", ...distinct(["A", "d1", "d2", "d3", "d4"], 2)],
        answer: "A", decimals: 0, unit: "g",
        distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir öğrenci, aynı kitaplardan farklı sayıda alıp boş bir okul çantasına koyarak çantayı her seferinde tartıyor. Çanta + kitaplar toplam kütlesinin (m) kitap sayısına (n) bağlı grafiği şekildeki gibidir. Kitapların hepsi birbirinin aynıysa bir kitabın kütlesi kaç g'dır?",
          "A student puts different numbers of identical books into an empty school bag and weighs the bag each time. The graph shows the total mass of bag + books (m) against the number of books (n). What is the mass of one book in g?",
          "Eine Schülerin legt verschieden viele gleiche Bücher in eine leere Schultasche und wiegt die Tasche jedes Mal. Das Diagramm zeigt die Gesamtmasse von Tasche + Büchern (m) in Abhängigkeit von der Buchanzahl (n). Wie groß ist die Masse eines Buches in g?"),
        figure: (v, f) => {
          const s = f.svg(330, 210), xmax = v.nx * 1.3, ytop = v.m0 + v.kb * xmax;
          s.add(f.graph({ x: 50, y: 30, w: 200, h: 140, xmax, ymin: 0, ymax: ytop * 1.12, xticks: [v.nx], yticks: [v.m0, v.m1],
            fx: (t) => f.n(t), fy: (y) => f.n(y), xLabel: "n", yLabel: "m (kg)", pts: [[0, v.m0], [xmax, ytop]] }));
          return s;
        },
        steps: {
          tr: ["n = 0'da grafiğin değeri boş çantanın kütlesidir: {m0} kg.",
            "Eğim = Δm / Δn = ({m1} − {m0}) kg / {nx} = {kb} kg/kitap. Bu bir kitabın kütlesidir.",
            "1 kg = 1000 g olduğundan {kb} · 1000 = {A} g. (Sık hatalar: kg'ı g'a çevirmemek ({kb}); çantayı çıkarmadan m / n: {m1} / {nx} · 1000 = {=m1/nx*1000:0} g; 100 ile çarpmak.)"],
          en: ["The value of the graph at n = 0 is the mass of the empty bag: {m0} kg.",
            "Slope = Δm / Δn = ({m1} − {m0}) kg / {nx} = {kb} kg/book. This is the mass of one book.",
            "Since 1 kg = 1000 g, {kb} · 1000 = {A} g. (Common mistakes: not converting kg to g ({kb}); m / n without removing the bag: {m1} / {nx} · 1000 = {=m1/nx*1000:0} g; multiplying by 100.)"],
          de: ["Der Wert bei n = 0 ist die Masse der leeren Tasche: {m0} kg.",
            "Steigung = Δm / Δn = ({m1} − {m0}) kg / {nx} = {kb} kg/Buch. Das ist die Masse eines Buches.",
            "Wegen 1 kg = 1000 g ist {kb} · 1000 = {A} g. (Häufige Fehler: kg nicht in g umrechnen ({kb}); m / n ohne Abzug der Tasche: {m1} / {nx} · 1000 = {=m1/nx*1000:0} g; mit 100 multiplizieren.)"],
        },
      },
      {
        vars: {
          m0: { values: [20, 24, 25, 30, 36, 40, 45, 50] }, lam: { values: [0.04, 0.05, 0.06, 0.08, 0.1, 0.12, 0.15, 0.2] }, Lx: { values: [50, 80, 100, 120, 150, 200] },
          m1: "m0 + lam * Lx", A: "m0 + lam * 300", d1: "lam * 300", d2: "m0 + lam * 3", d3: "m1 * 300 / Lx", d4: "m0 + lam * 30",
        },
        where: ["abs(lam * Lx - round(lam * Lx)) < 0.000001", "lam * Lx >= 0.25 * m0", ...distinct(["A", "d1", "d2", "d3", "d4"], 2)],
        answer: "A", decimals: 2, unit: "g",
        distractors: ["d1", "d2", "d3", "d4"],
        text: T(
          "Bir öğrenci, aynı makaradan kesilmiş farklı uzunluklardaki bakır tel parçalarını, her seferinde aynı boş kabın içine koyarak tartıyor. Kap + tel toplam kütlesinin (m) tel uzunluğuna (L) bağlı grafiği şekildeki gibidir. Aynı kabın içine 3 m uzunluğunda tel konursa kap + tel toplam kütlesi kaç g olur?",
          "A student cuts pieces of different lengths from the same reel of copper wire and weighs each piece inside the same empty container. The graph shows the total mass of container + wire (m) against the wire length (L). If a 3 m piece of wire is put in the same container, what is the total mass of container + wire in g?",
          "Ein Schüler schneidet von derselben Rolle Kupferdraht Stücke verschiedener Länge ab und wiegt jedes Stück im selben leeren Behälter. Das Diagramm zeigt die Gesamtmasse von Behälter + Draht (m) in Abhängigkeit von der Drahtlänge (L). Wie groß ist die Gesamtmasse von Behälter + Draht, wenn ein 3 m langes Drahtstück in denselben Behälter gelegt wird (in g)?"),
        figure: (v, f) => {
          const s = f.svg(330, 210), xmax = v.Lx * 1.5, ytop = v.m0 + v.lam * xmax;
          s.add(f.graph({ x: 50, y: 30, w: 200, h: 140, xmax, ymin: 0, ymax: ytop * 1.12, xticks: [v.Lx], yticks: [v.m0, v.m1],
            fx: (t) => f.n(t), fy: (y) => f.n(y), xLabel: "L (cm)", yLabel: "m (g)", pts: [[0, v.m0], [v.Lx, v.m1]] }));
          // grafiğin ötesi: kesikli uzantı (grafik kutusu x 50–250, y 30–170)
          const ymax = ytop * 1.12, px = (L) => 50 + 200 * (L / xmax), py = (m) => 30 + 140 * (1 - m / ymax);
          s.add(f.line(px(v.Lx), py(v.m1), px(xmax), py(ytop), "dash"));
          return s;
        },
        steps: {
          tr: ["Grafiğin L = 0'daki değeri kabın kütlesidir: {m0} g. Eğim = ({m1} − {m0}) / {Lx} = {lam} g/cm.",
            "3 m = 300 cm olduğundan telin kütlesi {lam} · 300 = {=lam*300:2} g. Bu değer grafiğin uzandığı aralığın dışındadır; doğru uzatılarak okunur.",
            "Toplam kütle = kap + tel = {m0} + {=lam*300:2} = {A:2} g. (Sık hatalar: kabı eklememek ({=lam*300:2}); 3 m'yi 3 cm ya da 30 cm almak; m1 değerini orantılı büyütmek: {m1} · 300 / {Lx} = {=m1*300/Lx:2}.)"],
          en: ["The value of the graph at L = 0 is the mass of the container: {m0} g. Slope = ({m1} − {m0}) / {Lx} = {lam} g/cm.",
            "Since 3 m = 300 cm, the mass of the wire is {lam} · 300 = {=lam*300:2} g. This lies beyond the plotted range, so it is read by extending the line.",
            "Total mass = container + wire = {m0} + {=lam*300:2} = {A:2} g. (Common mistakes: forgetting the container ({=lam*300:2}); using 3 cm or 30 cm for 3 m; scaling the whole m1 proportionally: {m1} · 300 / {Lx} = {=m1*300/Lx:2}.)"],
          de: ["Der Wert bei L = 0 ist die Masse des Behälters: {m0} g. Steigung = ({m1} − {m0}) / {Lx} = {lam} g/cm.",
            "Wegen 3 m = 300 cm hat der Draht die Masse {lam} · 300 = {=lam*300:2} g. Das liegt außerhalb des gezeichneten Bereichs und wird durch Verlängern der Geraden abgelesen.",
            "Gesamtmasse = Behälter + Draht = {m0} + {=lam*300:2} = {A:2} g. (Häufige Fehler: den Behälter vergessen ({=lam*300:2}); 3 cm oder 30 cm statt 3 m verwenden; m1 insgesamt proportional skalieren: {m1} · 300 / {Lx} = {=m1*300/Lx:2}.)"],
        },
      },
    ],
  });

  // ---------- 6) Boyut analizi ve SI temel birimleri (yargı, zor, FİZ.9.2.1) ----------
  // I: türetilmiş büyüklüğün temel birimlerle ifadesi (doğru ya da üssü/işlemi karışmış yanlış ifade)
  // II: bağıntının boyutça tutarlılığı; III: boyut analizinin sınırları.
  // Yanılgılar: üsleri önemsemeden her ifadeyi kabul etmek (I); ½, 2 gibi sayıların da birim taşıdığını sanmak (II);
  // boyutça tutarlı her bağıntıyı doğru, boyutsuz büyüklükleri anlamsız sanmak (III).
  const BQ = {
    tr: ["Enerji", "Güç", "Basınç", "Hız", "Özkütle", "İvme", "Kuvvet", "Elektrik yükü", "Frekans"],
    en: ["energy", "power", "pressure", "velocity", "density", "acceleration", "force", "electric charge", "frequency"],
    de: ["die Energie", "die Leistung", "der Druck", "die Geschwindigkeit", "die Dichte", "die Beschleunigung", "die Kraft", "die elektrische Ladung", "die Frequenz"],
  };
  const BU = {
    ok: ["kg·m²/s²", "kg·m²/s³", "kg/(m·s²)", "m/s", "kg/m³", "m/s²", "kg·m/s²", "A·s", "1/s"],
    bad: ["kg·m/s²", "kg·m²/s²", "kg·m/s²", "m·s", "kg/m²", "m/s", "kg·m²/s²", "A/s", "s"],
  };
  const EQ = [
    "<i>x</i> = <i>v</i> · <i>t</i>", "<i>x</i> = <i>a</i> · <i>t</i>", "<i>v</i> = <i>a</i> · <i>t</i>", "<i>E</i> = <i>m</i> · <i>v</i>",
    "<i>E</i> = <i>F</i> · <i>x</i>", "<i>v</i><sup>2</sup> = 2 · <i>a</i> · <i>x</i>", "<i>x</i> = ½ · <i>a</i> · <i>t</i>", "<i>F</i> = <i>m</i> · <i>v</i> / <i>t</i>",
    "<i>P</i> = <i>F</i> / <i>v</i>", "<i>E</i> = ½ · <i>m</i> · <i>v</i><sup>2</sup>", "<i>x</i> = ½ · <i>a</i> · <i>t</i><sup>2</sup>", "<i>P</i> = <i>E</i> · <i>t</i>",
  ];
  // her bağıntının iki tarafının birimi (çözüm için)
  const EQU = [
    ["m", "m/s · s = m"], ["m", "m/s² · s = m/s"], ["m/s", "m/s² · s = m/s"], ["kg·m²/s²", "kg · m/s = kg·m/s"],
    ["kg·m²/s²", "kg·m/s² · m = kg·m²/s²"], ["m²/s²", "m/s² · m = m²/s²"], ["m", "m/s² · s = m/s"], ["kg·m/s²", "kg · (m/s) / s = kg·m/s²"],
    ["kg·m²/s³", "kg·m/s² / (m/s) = kg/s"], ["kg·m²/s²", "kg · m²/s² = kg·m²/s²"], ["m", "m/s² · s² = m"], ["kg·m²/s³", "kg·m²/s² · s = kg·m²/s"],
  ];
  const B3 = {
    tr: ["Boyut bakımından tutarlı olan her bağıntı fiziksel olarak da doğrudur.",
      "Boyut analizi, bir bağıntıdaki ½ ya da 2π gibi sayısal katsayıları bulmaya yetmez.",
      "Boyutları farklı iki büyüklük birbiriyle toplanamaz ama çarpılabilir.",
      "Bir bağıntının iki tarafının birimleri aynı değilse o bağıntı kesinlikle yanlıştır.",
      "Birimi olmayan (boyutsuz) bir büyüklüğün fiziksel bir anlamı olamaz."],
    en: ["Every relation that is dimensionally consistent is also physically correct.",
      "Dimensional analysis cannot determine numerical factors such as ½ or 2π in a relation.",
      "Two quantities with different dimensions cannot be added, but they can be multiplied.",
      "If the two sides of a relation have different units, the relation is certainly wrong.",
      "A quantity without a unit (a dimensionless quantity) cannot have any physical meaning."],
    de: ["Jede dimensionsmäßig stimmige Beziehung ist auch physikalisch richtig.",
      "Mit einer Dimensionsanalyse lassen sich Zahlenfaktoren wie ½ oder 2π in einer Beziehung nicht bestimmen.",
      "Zwei Größen mit verschiedenen Dimensionen kann man nicht addieren, wohl aber multiplizieren.",
      "Haben die beiden Seiten einer Beziehung verschiedene Einheiten, ist die Beziehung sicher falsch.",
      "Eine Größe ohne Einheit (eine dimensionslose Größe) kann keine physikalische Bedeutung haben."],
  };
  const B3why = {
    tr: ["Yanlış: boyutça tutarlılık gerekli ama yeterli değildir; ör. <i>x</i> = 3 · <i>v</i> · <i>t</i> boyutça tutarlıdır ama yanlıştır.",
      "Doğru: sayıların birimi (boyutu) yoktur; boyut analizi onları göremez.",
      "Doğru: m ile m/s toplanamaz; ama m/s ile s çarpılabilir (yol = hız · zaman).",
      "Doğru: iki tarafın birimi farklıysa eşitlik hiçbir birim seçiminde sağlanamaz.",
      "Yanlış: verim, kırılma indisi, sürtünme katsayısı gibi boyutsuz büyüklüklerin fiziksel anlamı vardır."],
    en: ["False: dimensional consistency is necessary but not sufficient; e.g. <i>x</i> = 3 · <i>v</i> · <i>t</i> is consistent but wrong.",
      "True: numbers have no unit (dimension), so dimensional analysis cannot detect them.",
      "True: m and m/s cannot be added, but m/s and s can be multiplied (distance = velocity · time).",
      "True: if the two sides have different units, the equality cannot hold in any system of units.",
      "False: dimensionless quantities such as efficiency, refractive index or a friction coefficient do have physical meaning."],
    de: ["Falsch: dimensionsmäßige Stimmigkeit ist notwendig, aber nicht hinreichend; z. B. ist <i>x</i> = 3 · <i>v</i> · <i>t</i> stimmig, aber falsch.",
      "Richtig: Zahlen haben keine Einheit (Dimension); die Dimensionsanalyse erkennt sie nicht.",
      "Richtig: m und m/s kann man nicht addieren, m/s und s aber multiplizieren (Weg = Geschwindigkeit · Zeit).",
      "Richtig: Haben beide Seiten verschiedene Einheiten, kann die Gleichung in keinem Einheitensystem gelten.",
      "Falsch: Dimensionslose Größen wie Wirkungsgrad, Brechzahl oder Reibungszahl haben eine physikalische Bedeutung."],
  };
  const BQwhy = {
    tr: ["E = F · x → (kg·m/s²) · m = kg·m²/s²", "P = E / t → (kg·m²/s²) / s = kg·m²/s³", "p = F / A → (kg·m/s²) / m² = kg/(m·s²)",
      "v = x / t → m/s", "d = m / V → kg/m³", "a = Δv / Δt → (m/s) / s = m/s²", "F = m · a → kg · m/s² = kg·m/s²", "q = I · t → A·s", "f = 1 / T → 1/s"],
    en: ["E = F · x → (kg·m/s²) · m = kg·m²/s²", "P = E / t → (kg·m²/s²) / s = kg·m²/s³", "p = F / A → (kg·m/s²) / m² = kg/(m·s²)",
      "v = x / t → m/s", "ρ = m / V → kg/m³", "a = Δv / Δt → (m/s) / s = m/s²", "F = m · a → kg · m/s² = kg·m/s²", "q = I · t → A·s", "f = 1 / T → 1/s"],
  };
  BQwhy.de = BQwhy.en;
  // Boyut analizi kurguları (kurgu 2-5): elektrik, dönme, akışkan, kütle çekimi/yay temaları. Her tema kendi büyüklük (I) ve bağıntı (II) tablosunu taşır;
  // III. yargı ortak (B3). tools/dogruluk.js boyut vektörleriyle bağımsız çözer.
  const iT = (x) => `<i>${x}</i>`;
  const byTema = (th) => ({
    vars: {
      q1: { min: 1, max: 6 }, s1: { values: [0, 1] }, q2: { min: 1, max: 8 }, q3: { min: 1, max: 5 },
      t1: "s1", y1: "1",
      t2: `pick(q2, ${th.rel.map((r) => (r.ok ? 1 : 0)).join(", ")})`,
      cf: `pick(q2, ${th.rel.map((r) => (r.cf ? 1 : 0)).join(", ")})`,
      y2: "if(cf, 0, t2)",
      t3: "pick(q3, 0, 1, 1, 1, 0)", f3: "pick(q3, 1, 1, 1, 0, 1)", y3: "if(f3, 1 - t3, t3)",
    },
    text: th.text,
    statements: [
      { text: T(flat("q1", th.q.tr) + " büyüklüğünün SI temel birimleri cinsinden birimi " + flat("q1", th.q.ok.map((u, i) => `{if:s1|${u}|${th.q.bad[i]}}`)) + " olur.",
          "In SI base units, the unit of " + flat("q1", th.q.en) + " is " + flat("q1", th.q.ok.map((u, i) => `{if:s1|${u}|${th.q.bad[i]}}`)) + ".",
          "In SI-Basiseinheiten hat " + flat("q1", th.q.de) + " die Einheit " + flat("q1", th.q.ok.map((u, i) => `{if:s1|${u}|${th.q.bad[i]}}`)) + "."), truth: "t1" },
      { text: T(flat("q2", th.rel.map((r) => r.eq)) + " bağıntısı boyut (birim) bakımından tutarlıdır.", "The relation " + flat("q2", th.rel.map((r) => r.eq)) + " is dimensionally consistent.", "Die Beziehung " + flat("q2", th.rel.map((r) => r.eq)) + " ist dimensionsmäßig (in den Einheiten) stimmig."), truth: "t2" },
      {},
    ],
    steps: {
      tr: [
        "I. " + flat("q1", th.q.why) + ". Yargıdaki ifade {if:s1|bununla aynıdır → I doğru|bundan farklıdır → I yanlış}.",
        "II. Sol taraf: " + flat("q2", th.rel.map((r) => r.l)) + "; sağ taraf: " + flat("q2", th.rel.map((r) => r.r)) + " → bağıntı {if:t2|boyutça tutarlıdır → II doğru|boyutça tutarsızdır → II yanlış}. (½, 2 ve 2π gibi sayıların birimi yoktur.)",
        "III. " + flat("q3", B3why.tr),
      ],
      en: [
        "I. " + flat("q1", th.q.why) + ". The expression in the statement {if:s1|is the same → I is true|is different → I is false}.",
        "II. Left side: " + flat("q2", th.rel.map((r) => r.l)) + "; right side: " + flat("q2", th.rel.map((r) => r.r)) + " → the relation is {if:t2|dimensionally consistent → II is true|dimensionally inconsistent → II is false}. (Numbers such as ½, 2 and 2π have no unit.)",
        "III. " + flat("q3", B3why.en),
      ],
      de: [
        "I. " + flat("q1", th.q.why) + ". Der Ausdruck in der Aussage {if:s1|stimmt damit überein → I ist richtig|weicht davon ab → I ist falsch}.",
        "II. Linke Seite: " + flat("q2", th.rel.map((r) => r.l)) + "; rechte Seite: " + flat("q2", th.rel.map((r) => r.r)) + " → die Beziehung ist {if:t2|dimensionsmäßig stimmig → II ist richtig|dimensionsmäßig nicht stimmig → II ist falsch}. (Zahlen wie ½, 2 und 2π haben keine Einheit.)",
        "III. " + flat("q3", B3why.de),
      ],
    },
  });
  const R = (eq, l, r, ok, cf) => ({ eq, l, r, ok, cf });
  const TH_ELEKTRIK = {
    text: T("Elektrik akımı <i>I</i>, gerilim <i>V</i>, direnç <i>R</i>, güç <i>P</i>, enerji <i>E</i>, elektrik yükü <i>q</i>, sığa <i>C</i> ve zaman <i>t</i> olmak üzere, <i>P</i> = <i>E</i> / <i>t</i>, <i>V</i> = <i>P</i> / <i>I</i>, <i>R</i> = <i>V</i> / <i>I</i>, <i>q</i> = <i>I</i> · <i>t</i> ve <i>C</i> = <i>q</i> / <i>V</i> olduğu bilinmektedir. Bir öğrenci elektrik formüllerinin birimlerini ve boyutlarını denetlerken,",
      "With electric current <i>I</i>, voltage <i>V</i>, resistance <i>R</i>, power <i>P</i>, energy <i>E</i>, electric charge <i>q</i>, capacitance <i>C</i> and time <i>t</i>, it is known that <i>P</i> = <i>E</i> / <i>t</i>, <i>V</i> = <i>P</i> / <i>I</i>, <i>R</i> = <i>V</i> / <i>I</i>, <i>q</i> = <i>I</i> · <i>t</i> and <i>C</i> = <i>q</i> / <i>V</i>. A student checks the units and dimensions of electrical formulas, considering the following statements:",
      "Mit der Stromstärke <i>I</i>, der Spannung <i>V</i>, dem Widerstand <i>R</i>, der Leistung <i>P</i>, der Energie <i>E</i>, der Ladung <i>q</i>, der Kapazität <i>C</i> und der Zeit <i>t</i> gilt <i>P</i> = <i>E</i> / <i>t</i>, <i>V</i> = <i>P</i> / <i>I</i>, <i>R</i> = <i>V</i> / <i>I</i>, <i>q</i> = <i>I</i> · <i>t</i> und <i>C</i> = <i>q</i> / <i>V</i>. Eine Schülerin prüft die Einheiten und Dimensionen elektrischer Formeln:"),
    q: { tr: ["Elektrik yükü", "Gerilim", "Direnç", "Güç", "Enerji", "Sığa"], en: ["electric charge", "voltage", "resistance", "power", "energy", "capacitance"], de: ["die elektrische Ladung", "die Spannung", "der Widerstand", "die Leistung", "die Energie", "die Kapazität"],
      ok: ["A·s", "kg·m²/(A·s³)", "kg·m²/(A²·s³)", "kg·m²/s³", "kg·m²/s²", "A²·s⁴/(kg·m²)"],
      bad: ["A/s", "kg·m²/(A·s²)", "kg·m²/(A·s³)", "kg·m²/s²", "kg·m²/s³", "A·s³/(kg·m²)"],
      why: ["q = I · t → A·s", "V = P / I → (kg·m²/s³) / A = kg·m²/(A·s³)", "R = V / I → (kg·m²/(A·s³)) / A = kg·m²/(A²·s³)", "P = E / t → (kg·m²/s²) / s = kg·m²/s³", "E = P · t → (kg·m²/s³) · s = kg·m²/s²", "C = q / V → (A·s) / (kg·m²/(A·s³)) = A²·s⁴/(kg·m²)"] },
    rel: [
      R("<i>q</i> = <i>I</i> · <i>t</i>", "A·s", "A · s = A·s", 1, 0),
      R("<i>V</i> = <i>I</i> · <i>R</i>", "kg·m²/(A·s³)", "A · kg·m²/(A²·s³) = kg·m²/(A·s³)", 1, 0),
      R("<i>P</i> = <i>V</i> · <i>I</i>", "kg·m²/s³", "kg·m²/(A·s³) · A = kg·m²/s³", 1, 0),
      R("<i>E</i> = <i>P</i> · <i>t</i>", "kg·m²/s²", "kg·m²/s³ · s = kg·m²/s²", 1, 0),
      R("<i>P</i> = <i>V</i><sup>2</sup> / <i>R</i>", "kg·m²/s³", "(kg·m²/(A·s³))² / (kg·m²/(A²·s³)) = kg·m²/s³", 1, 0),
      R("<i>E</i> = <i>V</i> · <i>I</i>", "kg·m²/s²", "kg·m²/(A·s³) · A = kg·m²/s³", 0, 0),
      R("<i>q</i> = <i>I</i> / <i>t</i>", "A·s", "A / s = A/s", 0, 0),
      R("<i>E</i> = ½ · <i>C</i> · <i>V</i><sup>2</sup>", "kg·m²/s²", "A²·s⁴/(kg·m²) · (kg·m²/(A·s³))² = kg·m²/s²", 1, 1),
    ] };
  const TH_DONME = {
    text: T("Kütle <i>m</i>, hız <i>v</i>, yarıçap <i>r</i>, kuvvet <i>F</i>, zaman <i>t</i>, açısal hız <i>ω</i>, eylemsizlik momenti <i>I</i>, enerji <i>E</i> ve ivme <i>a</i> olmak üzere, <i>p</i> = <i>m</i> · <i>v</i>, <i>τ</i> = <i>F</i> · <i>r</i>, <i>ω</i> = <i>v</i> / <i>r</i>, <i>L</i> = <i>I</i> · <i>ω</i> ve <i>I</i> = <i>m</i> · <i>r</i><sup>2</sup> olduğu bilinmektedir. Dönen cisimlerle ilgili bu büyüklüklerin birimleri ve boyut analiziyle ilgili,",
      "With mass <i>m</i>, velocity <i>v</i>, radius <i>r</i>, force <i>F</i>, time <i>t</i>, angular velocity <i>ω</i>, moment of inertia <i>I</i>, energy <i>E</i> and acceleration <i>a</i>, it is known that <i>p</i> = <i>m</i> · <i>v</i>, <i>τ</i> = <i>F</i> · <i>r</i>, <i>ω</i> = <i>v</i> / <i>r</i>, <i>L</i> = <i>I</i> · <i>ω</i> and <i>I</i> = <i>m</i> · <i>r</i><sup>2</sup>. Consider the following statements about the units and dimensional analysis of these quantities for rotating bodies:",
      "Mit der Masse <i>m</i>, der Geschwindigkeit <i>v</i>, dem Radius <i>r</i>, der Kraft <i>F</i>, der Zeit <i>t</i>, der Winkelgeschwindigkeit <i>ω</i>, dem Trägheitsmoment <i>I</i>, der Energie <i>E</i> und der Beschleunigung <i>a</i> gilt <i>p</i> = <i>m</i> · <i>v</i>, <i>τ</i> = <i>F</i> · <i>r</i>, <i>ω</i> = <i>v</i> / <i>r</i>, <i>L</i> = <i>I</i> · <i>ω</i> und <i>I</i> = <i>m</i> · <i>r</i><sup>2</sup>. Zu den Einheiten und der Dimensionsanalyse dieser Größen bei drehenden Körpern gilt:"),
    q: { tr: ["Momentum", "Tork", "Açısal hız", "Açısal momentum", "Eylemsizlik momenti", "Merkezcil ivme"], en: ["momentum", "torque", "angular velocity", "angular momentum", "moment of inertia", "centripetal acceleration"], de: ["der Impuls", "das Drehmoment", "die Winkelgeschwindigkeit", "der Drehimpuls", "das Trägheitsmoment", "die Zentripetalbeschleunigung"],
      ok: ["kg·m/s", "kg·m²/s²", "1/s", "kg·m²/s", "kg·m²", "m/s²"],
      bad: ["kg·m/s²", "kg·m/s²", "m/s", "kg·m²/s²", "kg·m", "m/s"],
      why: ["p = m · v → kg · m/s", "τ = F · r → (kg·m/s²) · m = kg·m²/s²", "ω = v / r → (m/s) / m = 1/s", "L = I · ω → kg·m² · (1/s) = kg·m²/s", "I = m · r² → kg · m² = kg·m²", "a = v² / r → (m²/s²) / m = m/s²"] },
    rel: [
      R("<i>L</i> = <i>m</i> · <i>v</i> · <i>r</i>", "kg·m²/s", "kg · (m/s) · m = kg·m²/s", 1, 0),
      R("<i>τ</i> = <i>L</i> / <i>t</i>", "kg·m²/s²", "(kg·m²/s) / s = kg·m²/s²", 1, 0),
      R("<i>F</i> = <i>m</i> · <i>v</i><sup>2</sup> / <i>r</i>", "kg·m/s²", "kg · (m²/s²) / m = kg·m/s²", 1, 0),
      R("<i>a</i> = <i>ω</i><sup>2</sup> · <i>r</i>", "m/s²", "(1/s²) · m = m/s²", 1, 0),
      R("<i>E</i> = ½ · <i>I</i> · <i>ω</i><sup>2</sup>", "kg·m²/s²", "kg·m² · (1/s²) = kg·m²/s²", 1, 1),
      R("<i>F</i> = <i>m</i> · <i>v</i> / <i>r</i>", "kg·m/s²", "kg · (m/s) / m = kg/s", 0, 0),
      R("<i>τ</i> = <i>F</i> / <i>r</i>", "kg·m²/s²", "(kg·m/s²) / m = kg/s²", 0, 0),
      R("<i>p</i> = <i>I</i> · <i>ω</i>", "kg·m/s", "kg·m² · (1/s) = kg·m²/s", 0, 0),
    ] };
  const TH_AKISKAN = {
    text: T("Kuvvet <i>F</i>, kesit alanı <i>A</i>, kütle <i>m</i>, hacim <i>V</i>, zaman <i>t</i>, özkütle <i>ρ</i>, akış hızı <i>v</i>, yerçekimi ivmesi <i>g</i> ve derinlik <i>h</i> olmak üzere, basınç <i>p</i> = <i>F</i> / <i>A</i>, özkütle <i>ρ</i> = <i>m</i> / <i>V</i>, hacimsel debi <i>Q</i> = <i>V</i> / <i>t</i>, kütlesel debi <i>ṁ</i> = <i>m</i> / <i>t</i> ve yüzey gerilimi <i>γ</i> = <i>F</i> / <i>ℓ</i> (<i>ℓ</i>: uzunluk) olduğu bilinmektedir. Akışkanlarla ilgili bu büyüklüklerin birimleri ve boyut analiziyle ilgili,",
      "With force <i>F</i>, cross-sectional area <i>A</i>, mass <i>m</i>, volume <i>V</i>, time <i>t</i>, density <i>ρ</i>, flow speed <i>v</i>, gravitational acceleration <i>g</i> and depth <i>h</i>, it is known that pressure <i>p</i> = <i>F</i> / <i>A</i>, density <i>ρ</i> = <i>m</i> / <i>V</i>, volume flow rate <i>Q</i> = <i>V</i> / <i>t</i>, mass flow rate <i>ṁ</i> = <i>m</i> / <i>t</i> and surface tension <i>γ</i> = <i>F</i> / <i>ℓ</i> (<i>ℓ</i>: length). Consider the following statements about the units and dimensional analysis of these fluid quantities:",
      "Mit der Kraft <i>F</i>, der Querschnittsfläche <i>A</i>, der Masse <i>m</i>, dem Volumen <i>V</i>, der Zeit <i>t</i>, der Dichte <i>ρ</i>, der Strömungsgeschwindigkeit <i>v</i>, der Fallbeschleunigung <i>g</i> und der Tiefe <i>h</i> gilt: Druck <i>p</i> = <i>F</i> / <i>A</i>, Dichte <i>ρ</i> = <i>m</i> / <i>V</i>, Volumenstrom <i>Q</i> = <i>V</i> / <i>t</i>, Massenstrom <i>ṁ</i> = <i>m</i> / <i>t</i> und Oberflächenspannung <i>γ</i> = <i>F</i> / <i>ℓ</i> (<i>ℓ</i>: Länge). Zu den Einheiten und der Dimensionsanalyse dieser Strömungsgrößen gilt:"),
    q: { tr: ["Basınç", "Özkütle", "Hacimsel debi", "Kütlesel debi", "Yüzey gerilimi", "Birim hacmin ağırlığı (<i>ρ</i> · <i>g</i>)"], en: ["pressure", "density", "volume flow rate", "mass flow rate", "surface tension", "weight per unit volume (<i>ρ</i> · <i>g</i>)"], de: ["der Druck", "die Dichte", "der Volumenstrom", "der Massenstrom", "die Oberflächenspannung", "das Gewicht je Volumen (<i>ρ</i> · <i>g</i>)"],
      ok: ["kg/(m·s²)", "kg/m³", "m³/s", "kg/s", "kg/s²", "kg/(m²·s²)"],
      bad: ["kg·m/s²", "kg/m²", "m³·s", "kg·s", "kg·m/s²", "kg/(m³·s²)"],
      why: ["p = F / A → (kg·m/s²) / m² = kg/(m·s²)", "ρ = m / V → kg/m³", "Q = V / t → m³/s", "ṁ = m / t → kg/s", "γ = F / ℓ → (kg·m/s²) / m = kg/s²", "ρ · g → (kg/m³) · (m/s²) = kg/(m²·s²)"] },
    rel: [
      R("<i>p</i> = <i>ρ</i> · <i>g</i> · <i>h</i>", "kg/(m·s²)", "(kg/m³) · (m/s²) · m = kg/(m·s²)", 1, 0),
      R("<i>F</i> = <i>p</i> · <i>A</i>", "kg·m/s²", "kg/(m·s²) · m² = kg·m/s²", 1, 0),
      R("<i>Q</i> = <i>A</i> · <i>v</i>", "m³/s", "m² · (m/s) = m³/s", 1, 0),
      R("<i>ṁ</i> = <i>ρ</i> · <i>Q</i>", "kg/s", "(kg/m³) · (m³/s) = kg/s", 1, 0),
      R("<i>p</i> = ½ · <i>ρ</i> · <i>v</i><sup>2</sup>", "kg/(m·s²)", "(kg/m³) · (m²/s²) = kg/(m·s²)", 1, 1),
      R("<i>F</i> = <i>ρ</i> · <i>V</i> · <i>g</i>", "kg·m/s²", "(kg/m³) · m³ · (m/s²) = kg·m/s²", 1, 0),
      R("<i>p</i> = <i>F</i> · <i>A</i>", "kg/(m·s²)", "(kg·m/s²) · m² = kg·m³/s²", 0, 0),
      R("<i>Q</i> = <i>A</i> / <i>v</i>", "m³/s", "m² / (m/s) = m·s", 0, 0),
    ] };
  const TH_CEKIM = {
    text: T("Periyot <i>T</i>, frekans <i>f</i>, kuvvet <i>F</i>, yay uzanımı <i>x</i>, uzaklık <i>r</i>, kütleler <i>m</i><sub>1</sub>, <i>m</i><sub>2</sub>, dalga boyu <i>λ</i> ve hız <i>v</i> olmak üzere, <i>f</i> = 1 / <i>T</i>, yay sabiti <i>k</i> = <i>F</i> / <i>x</i> ve kütle çekim kuvveti <i>F</i> = <i>G</i> · <i>m</i><sub>1</sub> · <i>m</i><sub>2</sub> / <i>r</i><sup>2</sup> (<i>G</i>: kütle çekim sabiti) olduğu bilinmektedir. Titreşim ve kütle çekimiyle ilgili bu büyüklüklerin birimleri ve boyut analiziyle ilgili,",
      "With period <i>T</i>, frequency <i>f</i>, force <i>F</i>, spring extension <i>x</i>, distance <i>r</i>, masses <i>m</i><sub>1</sub>, <i>m</i><sub>2</sub>, wavelength <i>λ</i> and speed <i>v</i>, it is known that <i>f</i> = 1 / <i>T</i>, the spring constant <i>k</i> = <i>F</i> / <i>x</i> and the gravitational force <i>F</i> = <i>G</i> · <i>m</i><sub>1</sub> · <i>m</i><sub>2</sub> / <i>r</i><sup>2</sup> (<i>G</i>: gravitational constant). Consider the following statements about the units and dimensional analysis of these quantities in oscillations and gravitation:",
      "Mit der Periodendauer <i>T</i>, der Frequenz <i>f</i>, der Kraft <i>F</i>, der Federdehnung <i>x</i>, dem Abstand <i>r</i>, den Massen <i>m</i><sub>1</sub>, <i>m</i><sub>2</sub>, der Wellenlänge <i>λ</i> und der Geschwindigkeit <i>v</i> gilt <i>f</i> = 1 / <i>T</i>, die Federkonstante <i>k</i> = <i>F</i> / <i>x</i> und die Gravitationskraft <i>F</i> = <i>G</i> · <i>m</i><sub>1</sub> · <i>m</i><sub>2</sub> / <i>r</i><sup>2</sup> (<i>G</i>: Gravitationskonstante). Zu den Einheiten und der Dimensionsanalyse dieser Größen bei Schwingungen und Gravitation gilt:"),
    q: { tr: ["Frekans", "Yay sabiti", "Kütle çekim sabiti <i>G</i>", "Kütle çekim potansiyeli (<i>G</i> · <i>M</i> / <i>r</i>)", "Kütle çekim alan şiddeti (<i>G</i> · <i>M</i> / <i>r</i><sup>2</sup>)", "Periyot"], en: ["frequency", "spring constant", "gravitational constant <i>G</i>", "gravitational potential (<i>G</i> · <i>M</i> / <i>r</i>)", "gravitational field strength (<i>G</i> · <i>M</i> / <i>r</i><sup>2</sup>)", "period"], de: ["die Frequenz", "die Federkonstante", "die Gravitationskonstante <i>G</i>", "das Gravitationspotential (<i>G</i> · <i>M</i> / <i>r</i>)", "die Gravitationsfeldstärke (<i>G</i> · <i>M</i> / <i>r</i><sup>2</sup>)", "die Periodendauer"],
      ok: ["1/s", "kg/s²", "m³/(kg·s²)", "m²/s²", "m/s²", "s"],
      bad: ["s", "kg·m/s²", "m²/(kg·s²)", "m/s²", "m²/s²", "1/s"],
      why: ["f = 1 / T → 1/s", "k = F / x → (kg·m/s²) / m = kg/s²", "G = F · r² / (m₁ · m₂) → (kg·m/s²) · m² / kg² = m³/(kg·s²)", "G · M / r → (m³/(kg·s²)) · kg / m = m²/s²", "G · M / r² → (m³/(kg·s²)) · kg / m² = m/s²", "T = 1 / f → 1 / (1/s) = s"] },
    rel: [
      R("<i>F</i> = <i>k</i> · <i>x</i>", "kg·m/s²", "(kg/s²) · m = kg·m/s²", 1, 0),
      R("<i>v</i> = <i>f</i> · <i>λ</i>", "m/s", "(1/s) · m = m/s", 1, 0),
      R("<i>E</i> = ½ · <i>k</i> · <i>x</i><sup>2</sup>", "kg·m²/s²", "(kg/s²) · m² = kg·m²/s²", 1, 1),
      R("<i>E</i> = <i>G</i> · <i>m</i><sub>1</sub> · <i>m</i><sub>2</sub> / <i>r</i>", "kg·m²/s²", "(m³/(kg·s²)) · kg² / m = kg·m²/s²", 1, 0),
      R("<i>g</i> = <i>G</i> · <i>M</i> / <i>r</i><sup>2</sup>", "m/s²", "(m³/(kg·s²)) · kg / m² = m/s²", 1, 0),
      R("<i>v</i> = <i>λ</i> / <i>f</i>", "m/s", "m / (1/s) = m·s", 0, 0),
      R("<i>F</i> = <i>G</i> · <i>m</i><sub>1</sub> · <i>m</i><sub>2</sub> / <i>r</i>", "kg·m/s²", "(m³/(kg·s²)) · kg² / m = kg·m²/s²", 0, 0),
      R("<i>E</i> = <i>k</i> · <i>x</i>", "kg·m²/s²", "(kg/s²) · m = kg·m/s²", 0, 0),
    ] };
  add({
    id: "fiz9-bilim-boyut-analizi-yargi", level: 3,
    vars: {
      q1: { min: 1, max: 9 }, s1: { values: [0, 1] },
      q2: { min: 1, max: 12 },
      q3: { min: 1, max: 5 },
      t1: "s1", y1: "1",
      t2: "pick(q2, 1, 0, 1, 0, 1, 1, 0, 1, 0, 1, 1, 0)",
      cf: "pick(q2, 0, 0, 0, 0, 0, 1, 1, 0, 0, 1, 1, 0)",   // bağıntıda sayısal katsayı var mı?
      y2: "if(cf, 0, t2)",
      t3: "pick(q3, 0, 1, 1, 1, 0)",
      f3: "pick(q3, 1, 1, 1, 0, 1)",                       // bu yargı yaygın bir yanılgıya mı dayanıyor?
      y3: "if(f3, 1 - t3, t3)",
    },
    statements: [
      { text: T(flat("q1", BQ.tr) + " büyüklüğünün SI temel birimleri cinsinden birimi " + flat("q1", BU.ok.map((u, i) => `{if:s1|${u}|${BU.bad[i]}}`)) + " olur.",
          "In SI base units, the unit of " + flat("q1", BQ.en) + " is " + flat("q1", BU.ok.map((u, i) => `{if:s1|${u}|${BU.bad[i]}}`)) + ".",
          "In SI-Basiseinheiten hat " + flat("q1", BQ.de) + " die Einheit " + flat("q1", BU.ok.map((u, i) => `{if:s1|${u}|${BU.bad[i]}}`)) + "."), truth: "t1" },
      { text: T(flat("q2", EQ) + " bağıntısı boyut (birim) bakımından tutarlıdır.", "The relation " + flat("q2", EQ) + " is dimensionally consistent.", "Die Beziehung " + flat("q2", EQ) + " ist dimensionsmäßig (in den Einheiten) stimmig."), truth: "t2" },
      { text: flatT("q3", B3), truth: "t3" },
    ],
    lures: [["y1", "y2", "y3"]],
    text: T(
      "Kuvvet = kütle × ivme, enerji = kuvvet × yol, güç = enerji / zaman, basınç = kuvvet / yüzey alanı, özkütle = kütle / hacim ve elektrik yükü = akım × zaman olduğu bilinmektedir. <i>x</i>: yol, <i>v</i>: hız, <i>a</i>: ivme, <i>t</i>: zaman, <i>m</i>: kütle, <i>F</i>: kuvvet, <i>E</i>: enerji, <i>P</i>: güç olmak üzere, birimler ve boyut analiziyle ilgili,",
      "It is known that force = mass × acceleration, energy = force × distance, power = energy / time, pressure = force / area, density = mass / volume and electric charge = current × time. With <i>x</i>: distance, <i>v</i>: velocity, <i>a</i>: acceleration, <i>t</i>: time, <i>m</i>: mass, <i>F</i>: force, <i>E</i>: energy, <i>P</i>: power, consider the following statements about units and dimensional analysis.",
      "Es gilt: Kraft = Masse × Beschleunigung, Energie = Kraft × Weg, Leistung = Energie / Zeit, Druck = Kraft / Fläche, Dichte = Masse / Volumen und elektrische Ladung = Stromstärke × Zeit. Mit <i>x</i>: Weg, <i>v</i>: Geschwindigkeit, <i>a</i>: Beschleunigung, <i>t</i>: Zeit, <i>m</i>: Masse, <i>F</i>: Kraft, <i>E</i>: Energie, <i>P</i>: Leistung gilt zu Einheiten und Dimensionsanalyse:",
    ),
    // Kurgular: SI birimleri/mekanik (özgün), elektrik, dönme hareketi, akışkanlar, titreşim ve kütle çekimi
    scenarios: [
      {},
      byTema(TH_ELEKTRIK), byTema(TH_DONME), byTema(TH_AKISKAN), byTema(TH_CEKIM),
    ],
  });

  // ---------- 7) Gözlem, çıkarım, hipotez (yargı, FİZ.9.1.1) ----------
  // Her bağlamda üç cümle: 1 gözlem (ölçüm/duyu), 2 çıkarım (gözlemin yorumu), 3 hipotez (sınanabilir ilişki önerisi).
  // Yargı cümlenin türünü ya doğru ya da yaygın karışıklıkla (gözlem↔çıkarım, hipotez→teori) söyler.
  // Yanılgılı öğrenci gözlem ile çıkarımı karıştırır, hipotezi teoriyle aynı sanır.
  const GC = {
    ctx: {
      tr: ["güneşte bırakılan, biri siyah biri beyaz iki özdeş pet şişedeki suyun sıcaklığını ölçüyor",
        "ipe bağlı bir cismi salındırarak bir sarkaç deneyi yapıyor",
        "içine buz konmuş bir bardağı masada bekletiyor",
        "bir basketbol topunu farklı yüksekliklerden bırakarak sıçramasını inceliyor",
        "bir çubuk mıknatısı demir tozlarına yaklaştırıyor",
        "bahçeye dikilmiş düz bir çubuğun gölgesini gün boyunca inceliyor"],
      en: ["measures the temperature of water in two identical plastic bottles, one black and one white, left in the sun",
        "does a pendulum experiment by letting a body on a string swing",
        "leaves a glass with ice in it standing on a table",
        "studies how a basketball bounces when dropped from different heights",
        "brings a bar magnet close to iron filings",
        "observes the shadow of a straight stick set up in the garden during the day"],
      de: ["misst die Wassertemperatur in zwei gleichen Plastikflaschen, einer schwarzen und einer weißen, die in der Sonne stehen",
        "führt einen Pendelversuch durch, indem sie einen Körper an einem Faden schwingen lässt",
        "lässt ein Glas mit Eiswürfeln auf dem Tisch stehen",
        "untersucht, wie ein Basketball springt, wenn man ihn aus verschiedenen Höhen fallen lässt",
        "nähert einen Stabmagneten Eisenfeilspänen",
        "beobachtet im Lauf des Tages den Schatten eines im Garten aufgestellten geraden Stabes"],
    },
    s: {
      tr: ["Siyah şişedeki suyun sıcaklığı 20 dakikada 9 °C arttı.", "Siyah şişe güneş ışığını beyaz şişeden daha çok soğurmuştur.", "Şişenin rengi koyulaştıkça sudaki sıcaklık artışı da artar.",
        "Sarkaç 10 tam salınımı 14 saniyede tamamladı.", "Salınımların giderek küçülmesinin nedeni hava direncidir.", "Sarkacın ipi uzatılırsa bir tam salınımın süresi artar.",
        "Bardağın dış yüzeyinde küçük su damlacıkları oluştu.", "Damlacıklar, havadaki su buharının soğuk yüzeyde yoğuşmasıyla oluşmuştur.", "Bardaktaki su ne kadar soğuk olursa dış yüzeyde o kadar çok damlacık oluşur.",
        "1 m yükseklikten bırakılan top yerden 65 cm yükseğe sıçradı.", "Top yere çarparken enerjisinin bir kısmını ısı ve sese aktarmıştır.", "Topun içindeki hava basıncı artırılırsa top daha yükseğe sıçrar.",
        "Demir tozları mıknatısın uçlarında ortasına göre daha çok toplandı.", "Mıknatısın manyetik etkisi uçlarında ortasına göre daha güçlüdür.", "Mıknatıs ısıtılırsa çekebildiği demir tozu miktarı azalır.",
        "Öğle saatinde çubuğun gölgesi sabahkinden daha kısaydı.", "Öğle saatinde Güneş gökyüzünde sabahkinden daha yüksektedir.", "Çubuğun boyu iki katına çıkarılırsa aynı saatteki gölgenin boyu da iki katına çıkar."],
      en: ["The temperature of the water in the black bottle rose by 9 °C in 20 minutes.", "The black bottle has absorbed more sunlight than the white one.", "The darker the colour of the bottle, the greater the rise in water temperature.",
        "The pendulum completed 10 full swings in 14 seconds.", "The swings are getting smaller because of air resistance.", "If the string of the pendulum is made longer, one full swing takes longer.",
        "Small water droplets formed on the outside of the glass.", "The droplets formed because water vapour in the air condensed on the cold surface.", "The colder the water in the glass, the more droplets form on the outside.",
        "The ball dropped from a height of 1 m bounced up to 65 cm.", "On hitting the floor, the ball transferred part of its energy to heat and sound.", "If the air pressure inside the ball is increased, the ball bounces higher.",
        "More iron filings collected at the ends of the magnet than at its middle.", "The magnetic effect of the magnet is stronger at its ends than at its middle.", "If the magnet is heated, the amount of iron filings it can attract decreases.",
        "At noon the shadow of the stick was shorter than in the morning.", "At noon the Sun is higher in the sky than in the morning.", "If the stick is made twice as long, its shadow at the same time of day becomes twice as long."],
      de: ["Die Wassertemperatur in der schwarzen Flasche stieg in 20 Minuten um 9 °C.", "Die schwarze Flasche hat mehr Sonnenlicht absorbiert als die weiße.", "Je dunkler die Flasche, desto stärker steigt die Wassertemperatur.",
        "Das Pendel schwang in 14 Sekunden 10-mal vollständig hin und her.", "Die Schwingungen werden wegen des Luftwiderstands immer kleiner.", "Wird der Faden des Pendels verlängert, dauert eine volle Schwingung länger.",
        "An der Außenseite des Glases bildeten sich kleine Wassertröpfchen.", "Die Tröpfchen entstanden, weil Wasserdampf aus der Luft an der kalten Oberfläche kondensierte.", "Je kälter das Wasser im Glas, desto mehr Tröpfchen bilden sich außen.",
        "Der aus 1 m Höhe fallen gelassene Ball sprang 65 cm hoch zurück.", "Beim Aufprall hat der Ball einen Teil seiner Energie in Wärme und Schall umgewandelt.", "Wird der Luftdruck im Ball erhöht, springt der Ball höher.",
        "An den Enden des Magneten sammelten sich mehr Eisenfeilspäne als in der Mitte.", "Die magnetische Wirkung des Magneten ist an den Enden stärker als in der Mitte.", "Wird der Magnet erhitzt, zieht er weniger Eisenfeilspäne an.",
        "Mittags war der Schatten des Stabes kürzer als am Morgen.", "Mittags steht die Sonne höher am Himmel als am Morgen.", "Wird der Stab doppelt so lang, wird sein Schatten zur gleichen Tageszeit doppelt so lang."],
    },
  };
  // Kurgu 2-5 için genişletilmiş bağlamlar (sc 7-18): ses/dalga, elektrik-manyetizma, ışık, gökyüzü ve ısı
  GC.ctx.tr.push(...["bir diyapazona vurup titreyen kollarını suyun yüzeyine değdiriyor", "bir ipin bir ucunu sabitleyip öbür ucunu sallayarak ip boyunca dalga darbesi gönderiyor", "çalan bir hoparlörün önüne bir mum yerleştirip alevi inceliyor", "bir pil ve bir ampulden oluşan basit bir devre kurup ampulün parlaklığını inceliyor", "akım taşıyan bir telin yakınına bir pusula yerleştirip iğnesini izliyor", "plastik bir tarağı kuru saçına sürtüp küçük kâğıt parçalarına yaklaştırıyor", "bir lazer ışınını su dolu şeffaf bir kaba eğik olarak gönderiyor", "bir çukur aynayı Güneş'e doğru tutup ışığı bir kâğıt üzerinde toplamaya çalışıyor", "su dolu bir bardağa bir kalem daldırıp kalemin görünüşünü inceliyor", "gece boyunca Ay'ın gökyüzündeki konumunu saat başı kaydediyor", "sıcak su dolu bir termosla açıkta bırakılmış bir bardak sıcak suyun soğumasını karşılaştırıyor", "eğik bir rampanın farklı yüksekliklerinden bir oyuncak araba bırakıp rampa sonundaki hızını ölçüyor"]);
  GC.ctx.en.push(...["strikes a tuning fork and touches its vibrating prongs to the surface of water", "fixes one end of a rope and shakes the other end to send a wave pulse along the rope", "places a candle in front of a playing loudspeaker and watches the flame", "builds a simple circuit from a battery and a bulb and studies the brightness of the bulb", "places a compass near a wire carrying a current and watches its needle", "rubs a plastic comb on dry hair and brings it close to small pieces of paper", "sends a laser beam obliquely into a transparent container full of water", "holds a concave mirror towards the Sun and tries to focus the light on a sheet of paper", "dips a pencil into a glass of water and studies how it looks", "records the position of the Moon in the sky every hour through the night", "compares the cooling of a thermos full of hot water with that of a glass of hot water left in the open", "releases a toy car from different heights of an inclined ramp and measures its speed at the end of the ramp"]);
  GC.ctx.de.push(...["schlägt eine Stimmgabel an und hält ihre schwingenden Zinken an die Wasseroberfläche", "befestigt ein Seilende und schüttelt das andere, um einen Wellenimpuls das Seil entlangzuschicken", "stellt eine Kerze vor einen laufenden Lautsprecher und beobachtet die Flamme", "baut aus einer Batterie und einer Glühlampe einen einfachen Stromkreis auf und untersucht die Helligkeit der Lampe", "legt einen Kompass neben einen stromdurchflossenen Draht und beobachtet die Nadel", "reibt einen Plastikkamm an trockenem Haar und hält ihn an kleine Papierschnipsel", "schickt einen Laserstrahl schräg in ein durchsichtiges, mit Wasser gefülltes Gefäß", "hält einen Hohlspiegel zur Sonne und versucht, das Licht auf einem Blatt Papier zu bündeln", "taucht einen Bleistift in ein Glas Wasser und untersucht sein Aussehen", "notiert die ganze Nacht über stündlich die Position des Mondes am Himmel", "vergleicht das Abkühlen einer Thermoskanne mit heißem Wasser mit dem eines offenen Glases heißen Wassers", "lässt ein Spielzeugauto aus verschiedenen Höhen einer schiefen Rampe los und misst sein Tempo am Rampenende"]);
  GC.s.tr.push(...["Diyapazon suya değince su yüzeyinde küçük dalgalar oluştu.", "Diyapazonun titreyen kolları suya enerji aktarmıştır.", "Diyapazonun kolları kısaltılırsa çıkardığı sesin frekansı artar.", "Dalga darbesi ipin sabit ucuna 3 saniyede ulaştı.", "Dalga, ip boyunca enerji taşıyarak yayılmıştır.", "İp daha gergin tutulursa dalga darbesi sabit uca daha kısa sürede ulaşır.", "Hoparlör çalarken mum alevi hafifçe titreşti.", "Ses dalgaları havayı titreştirdiği için alev de titreşmiştir.", "Hoparlörün ses şiddeti artırılırsa alevin titreşimi de artar.", "Devreye ikinci bir pil eklenince ampul daha parlak yandı.", "İkinci pil devredeki akımı artırmıştır.", "Devreye bağlanan pil sayısı arttıkça ampulün parlaklığı artar.", "Tele akım verilince pusula iğnesi 30° saptı.", "Akım taşıyan telin çevresinde manyetik alan oluşmuştur.", "Telden geçen akım artırılırsa pusula iğnesinin sapması artar.", "Tarak kâğıt parçalarına yaklaşınca parçalar tarağa yapıştı.", "Sürtünme sırasında tarak elektrik yüklenmiştir.", "Tarak saça daha uzun süre sürtülürse çekilen kâğıt parçası sayısı artar.", "Işın su yüzeyinde doğrultusunu değiştirerek kırıldı.", "Işığın sudaki yayılma hızı havadakinden küçük olduğu için ışın kırılmıştır.", "Işın yüzeye daha eğik gönderilirse kırılma açısı da artar.", "Kâğıt üzerinde küçük ve parlak bir ışık lekesi oluştu.", "Ayna, kendisine paralel gelen ışınları tek bir noktada toplamıştır.", "Ayna ile kâğıt arasındaki uzaklık odak uzaklığından farklı olursa ışık lekesi büyür.", "Kalem su seviyesinde kırılmış gibi göründü.", "Işığın su ile hava sınırında kırılması kalemin kırık görünmesine yol açmıştır.", "Bardaktaki su derinleştikçe kalemin kırık görünmesi belirginleşir.", "Ay, gece boyunca doğudan batıya doğru yer değiştirdi.", "Dünya'nın kendi ekseni etrafında dönmesi, Ay'ın yer değiştiriyormuş gibi görünmesine yol açmıştır.", "Ay'ın doğuş saati her gece bir önceki geceye göre daha geç olur.", "Açıktaki su 30 dakikada 25 °C soğurken termostaki su yalnızca 4 °C soğudu.", "Termos ısı kaybını azalttığı için içindeki su daha yavaş soğumuştur.", "Termosun çeperi daha kalın yapılırsa içindeki su daha yavaş soğur.", "20 cm yükseklikten bırakılan araba rampa sonunda 1,4 m/s hıza ulaştı.", "Araba, rampada yüksekliğinden aldığı enerjiyi harekete dönüştürmüştür.", "Bırakma yüksekliği artırılırsa arabanın rampa sonundaki hızı artar."]);
  GC.s.en.push(...["Small ripples formed on the water surface when the tuning fork touched the water.", "The vibrating prongs of the tuning fork transferred energy to the water.", "If the prongs of the tuning fork are shortened, the frequency of its sound increases.", "The wave pulse reached the fixed end of the rope in 3 seconds.", "The wave has spread along the rope carrying energy.", "If the rope is held tighter, the wave pulse reaches the fixed end in a shorter time.", "The flame of the candle flickered slightly while the loudspeaker was playing.", "Sound waves make the air vibrate, so the flame vibrated too.", "If the loudness of the loudspeaker is increased, the flame flickers more.", "When a second battery was added to the circuit, the bulb glowed brighter.", "The second battery increased the current in the circuit.", "The more batteries are connected in the circuit, the brighter the bulb glows.", "When current was passed through the wire, the compass needle deflected by 30°.", "A magnetic field forms around a wire carrying a current.", "If the current in the wire is increased, the deflection of the compass needle increases.", "The pieces of paper stuck to the comb when it came close to them.", "The comb became electrically charged during the rubbing.", "If the comb is rubbed on the hair for longer, the number of pieces of paper it attracts increases.", "The beam changed direction as it was refracted at the water surface.", "The beam was refracted because light travels more slowly in water than in air.", "If the beam is sent more obliquely towards the surface, the angle of refraction also increases.", "A small, bright spot of light formed on the paper.", "The mirror gathered the rays arriving parallel to its axis at a single point.", "If the distance between the mirror and the paper differs from the focal length, the light spot gets bigger.", "The pencil looked broken at the water level.", "The refraction of light at the water–air boundary made the pencil look broken.", "The deeper the water in the glass, the more obvious the broken look of the pencil.", "The Moon moved from east to west through the night.", "The rotation of the Earth about its axis makes the Moon appear to move.", "The Moon rises later each night than on the previous night.", "The open water cooled by 25 °C in 30 minutes while the water in the thermos cooled by only 4 °C.", "The thermos reduces heat loss, so the water inside cooled more slowly.", "If the wall of the thermos is made thicker, the water inside cools more slowly.", "The car released from a height of 20 cm reached 1.4 m/s at the end of the ramp.", "The car converted the energy it gained from its height into motion.", "If the release height is increased, the speed of the car at the end of the ramp increases."]);
  GC.s.de.push(...["Kleine Wellen bildeten sich auf der Wasseroberfläche, als die Stimmgabel das Wasser berührte.", "Die schwingenden Zinken der Stimmgabel haben Energie auf das Wasser übertragen.", "Werden die Zinken der Stimmgabel verkürzt, steigt die Frequenz ihres Tons.", "Der Wellenimpuls erreichte das feste Seilende nach 3 Sekunden.", "Die Welle hat sich unter Energietransport das Seil entlang ausgebreitet.", "Wird das Seil straffer gehalten, erreicht der Wellenimpuls das feste Ende in kürzerer Zeit.", "Die Kerzenflamme flackerte leicht, während der Lautsprecher spielte.", "Schallwellen bringen die Luft zum Schwingen, daher hat auch die Flamme geflackert.", "Wird die Lautstärke des Lautsprechers erhöht, flackert die Flamme stärker.", "Als eine zweite Batterie in den Stromkreis kam, leuchtete die Lampe heller.", "Die zweite Batterie hat die Stromstärke im Stromkreis erhöht.", "Je mehr Batterien im Stromkreis liegen, desto heller leuchtet die Lampe.", "Als Strom durch den Draht floss, schlug die Kompassnadel um 30° aus.", "Um einen stromdurchflossenen Draht bildet sich ein Magnetfeld.", "Wird der Strom im Draht erhöht, nimmt der Ausschlag der Kompassnadel zu.", "Die Papierschnipsel blieben am Kamm hängen, als er in ihre Nähe kam.", "Der Kamm hat sich beim Reiben elektrisch aufgeladen.", "Wird der Kamm länger am Haar gerieben, steigt die Zahl der angezogenen Papierschnipsel.", "Der Strahl änderte an der Wasseroberfläche seine Richtung, er wurde gebrochen.", "Der Strahl wurde gebrochen, weil sich Licht in Wasser langsamer ausbreitet als in Luft.", "Wird der Strahl schräger auf die Oberfläche geschickt, nimmt auch der Brechungswinkel zu.", "Auf dem Papier entstand ein kleiner, heller Lichtfleck.", "Der Spiegel hat die parallel einfallenden Strahlen in einem Punkt gebündelt.", "Weicht der Abstand zwischen Spiegel und Papier von der Brennweite ab, wird der Lichtfleck größer.", "Der Bleistift sah an der Wasserlinie geknickt aus.", "Die Brechung des Lichts an der Grenze zwischen Wasser und Luft lässt den Bleistift geknickt aussehen.", "Je tiefer das Wasser im Glas, desto deutlicher sieht der Bleistift geknickt aus.", "Der Mond wanderte die Nacht über von Osten nach Westen.", "Die Drehung der Erde um ihre Achse lässt den Mond scheinbar wandern.", "Der Mond geht jede Nacht später auf als in der Nacht davor.", "Das offene Wasser kühlte in 30 Minuten um 25 °C ab, das Wasser in der Thermoskanne nur um 4 °C.", "Die Thermoskanne verringert den Wärmeverlust, daher kühlte das Wasser darin langsamer ab.", "Wird die Wand der Thermoskanne dicker gemacht, kühlt das Wasser darin langsamer ab.", "Das aus 20 cm Höhe losgelassene Auto erreichte am Rampenende 1,4 m/s.", "Das Auto hat die aus seiner Höhe gewonnene Energie in Bewegung umgesetzt.", "Wird die Starthöhe erhöht, nimmt das Tempo des Autos am Rampenende zu."]);
  const gcClaim = {
    tr: (j) => flat(`c${j}`, [`{if:s${j}|bir gözlemdir|bir çıkarımdır}`, `{if:s${j}|bir çıkarımdır|bir gözlemdir}`, `{if:s${j}|bir hipotezdir|bir teoridir}`]),
    en: (j) => flat(`c${j}`, [`{if:s${j}|an observation|an inference}`, `{if:s${j}|an inference|an observation}`, `{if:s${j}|a hypothesis|a theory}`]),
    de: (j) => flat(`c${j}`, [`{if:s${j}|eine Beobachtung|eine Schlussfolgerung}`, `{if:s${j}|eine Schlussfolgerung|eine Beobachtung}`, `{if:s${j}|eine Hypothese|eine Theorie}`]),
  };
  const gcStmt = (j) => ({
    text: T("“" + flat(`k${j}`, GC.s.tr) + "” cümlesi " + gcClaim.tr(j) + ".",
      "The sentence “" + flat(`k${j}`, GC.s.en) + "” is " + gcClaim.en(j) + ".",
      "Der Satz „" + flat(`k${j}`, GC.s.de) + "“ ist " + gcClaim.de(j) + "."),
    truth: `s${j}`,
  });
  const gcVars = (lo, hi) => ({
    sc: { min: lo, max: hi }, p: { min: 1, max: 6 },
    c1: "pick(p, 1, 1, 2, 2, 3, 3)", c2: "pick(p, 2, 3, 1, 3, 1, 2)", c3: "pick(p, 3, 2, 3, 1, 2, 1)",
    k1: "(sc - 1) * 3 + c1", k2: "(sc - 1) * 3 + c2", k3: "(sc - 1) * 3 + c3",
    s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] },
    y1: "if(c1 == 3, 1, 1 - s1)", y2: "if(c2 == 3, 1, 1 - s2)", y3: "if(c3 == 3, 1, 1 - s3)",
  });
  add({
    id: "fiz9-bilim-gozlem-cikarim-hipotez-yargi", level: 2,
    vars: {
      sc: { min: 1, max: 6 },
      p: { min: 1, max: 6 },
      c1: "pick(p, 1, 1, 2, 2, 3, 3)", c2: "pick(p, 2, 3, 1, 3, 1, 2)", c3: "pick(p, 3, 2, 3, 1, 2, 1)",
      k1: "(sc - 1) * 3 + c1", k2: "(sc - 1) * 3 + c2", k3: "(sc - 1) * 3 + c3",
      s1: { values: [0, 1] }, s2: { values: [0, 1] }, s3: { values: [0, 1] },
      y1: "if(c1 == 3, 1, 1 - s1)", y2: "if(c2 == 3, 1, 1 - s2)", y3: "if(c3 == 3, 1, 1 - s3)",
    },
    statements: [gcStmt(1), gcStmt(2), gcStmt(3)],
    lures: [["y1", "y2", "y3"]],
    text: T(
      "Bir öğrenci, " + flat("sc", GC.ctx.tr) + " ve defterine aşağıdaki cümleleri yazıyor. Bu cümlelerle ilgili,",
      "A student " + flat("sc", GC.ctx.en) + " and writes the following sentences in her notebook. Consider these statements about the sentences.",
      "Eine Schülerin " + flat("sc", GC.ctx.de) + " und schreibt die folgenden Sätze in ihr Heft. Zu diesen Sätzen:",
    ),
    // Kurgular: ısı/mekanik deneyleri (özgün), ses ve dalga, elektrik ve manyetizma, ışık, gökyüzü ve ısı/hareket deneyleri
    scenarios: [
      {},
      { vars: gcVars(7, 9), text: T(
        "Fizik dersinde bir öğrenci, laboratuvar defterine yazmak üzere şu deneyi yapıyor: " + flat("sc", GC.ctx.tr) + ". Öğrencinin defterindeki cümlelerle ilgili,",
        "In a physics lesson, a student does the following experiment to write up in a lab notebook: " + flat("sc", GC.ctx.en) + ". Consider these statements about the sentences in the notebook.",
        "Im Physikunterricht führt eine Schülerin für ihr Laborheft folgenden Versuch durch: " + flat("sc", GC.ctx.de) + ". Zu den Sätzen in ihrem Heft:") },
      { vars: gcVars(10, 12), text: T(
        "Bir lise öğrencisi, " + flat("sc", GC.ctx.tr) + "; sonuçları not alırken şu cümleleri yazıyor. Bu cümlelerle ilgili,",
        "A high-school student " + flat("sc", GC.ctx.en) + "; while noting the results she writes the following sentences. Consider these statements about the sentences.",
        "Eine Gymnasiastin " + flat("sc", GC.ctx.de) + "; beim Notieren der Ergebnisse schreibt sie die folgenden Sätze. Zu diesen Sätzen:") },
      { vars: gcVars(13, 15), text: T(
        "Ödev için bir öğrenci " + flat("sc", GC.ctx.tr) + " ve raporuna aşağıdaki cümleleri ekliyor. Bu cümlelerle ilgili,",
        "For a homework report, a student " + flat("sc", GC.ctx.en) + " and adds the following sentences to the report. Consider these statements about the sentences.",
        "Für einen Hausaufgabenbericht " + flat("sc", GC.ctx.de) + " eine Schülerin und fügt dem Bericht die folgenden Sätze hinzu. Zu diesen Sätzen:") },
      { vars: gcVars(16, 18), text: T(
        "Bir bilim kulübü üyesi " + flat("sc", GC.ctx.tr) + ". Kulübün gözlem günlüğüne yazdığı cümlelerle ilgili,",
        "A member of a science club " + flat("sc", GC.ctx.en) + ". Consider these statements about the sentences written in the club\u2019s log.",
        "Ein Mitglied eines Science-Clubs " + flat("sc", GC.ctx.de) + ". Zu den Sätzen im Beobachtungsbuch des Clubs:") },
    ],
  });

  // ---------- 8) Kesinlik ya da doğruluk sıralaması (sıralama) ----------
  // Her öğrencinin 4 ölçümü: g0 + (o + w·e)/10 g, e ∈ {−1, 0, 1} (ortalaması 0, en büyük − en küçük = 2w/10).
  // Kesinlik: ölçümlerin birbirine yakınlığı (yayılım küçükse yüksek); doğruluk: ortalamanın gerçek değere yakınlığı.
  // Yanılgılar: kesinlik ile doğruluğu karıştırmak; yayılımı büyük olanı daha kesin sanmak.
  const E = [
    ["-1", "0", "1", "-1", "0", "1"],
    ["1", "-1", "0", "1", "1", "-1"],
    ["0", "1", "0", "1", "-1", "-1"],
    ["0", "0", "-1", "-1", "0", "1"],
  ];
  const ev = {};
  for (const X of ["K", "L", "M"]) for (let i = 0; i < 4; i++) ev[X + (i + 1)] = `g0 + (o${X} + w${X} * pick(p${X}, ${E[i].join(", ")})) / 10`;
  const notInt = [];
  for (const X of ["K", "L", "M"]) for (let i = 0; i < 4; i++) notInt.push(`(o${X} + w${X} * pick(p${X}, ${E[i].join(", ")})) % 10 != 0`);
  // Kesinlik/doğruluk kurguları için ortak değişkenler ve birimli çözüm adımları (kurgu 2-5: mm, °C, s, mL)
  const kdMeas = (X) => `{${X}1}; {${X}2}; {${X}3}; {${X}4}`;
  const kdVars = (g0v) => ({
    q: { values: [1, 2] }, g0: { values: g0v },
    wK: { min: 1, max: 6 }, wL: { min: 1, max: 6 }, wM: { min: 1, max: 6 },
    oK: { min: -9, max: 9 }, oL: { min: -9, max: 9 }, oM: { min: -9, max: 9 },
    pK: { min: 1, max: 6 }, pL: { min: 1, max: 6 }, pM: { min: 1, max: 6 },
    ...ev,
  });
  const kdSteps = (u) => ({
    tr: [
      `Kesinlik, ölçümlerin birbirine ne kadar yakın olduğudur (en büyük − en küçük farkı küçükse kesinlik yüksektir). Doğruluk, ölçümlerin ortalamasının gerçek değere ({g0} ${u}) ne kadar yakın olduğudur.`,
      ...["K", "L", "M"].map((X) => `${X}: ${kdMeas(X)} → fark {=2*w${X}/10} ${u}, ortalama {=g0+o${X}/10} ${u} (gerçek değerden {=abs(o${X})/10} ${u} sapma).`),
      "{if:q == 1|Kesinlik: farkı en küçük olan en kesindir.|Doğruluk: ortalaması gerçek değere en yakın olan en doğrudur.} (Sık hata: kesinlik ile doğruluğu karıştırmak.)",
    ],
    en: [
      `Precision is how close the measurements are to each other (a small difference largest − smallest means high precision). Accuracy is how close the mean of the measurements is to the true value ({g0} ${u}).`,
      ...["K", "L", "M"].map((X) => `${X}: ${kdMeas(X)} → spread {=2*w${X}/10} ${u}, mean {=g0+o${X}/10} ${u} (off by {=abs(o${X})/10} ${u}).`),
      "{if:q == 1|Precision: the smallest spread is the most precise.|Accuracy: the mean closest to the true value is the most accurate.} (Common mistake: confusing precision and accuracy.)",
    ],
    de: [
      `Präzision bedeutet, wie nah die Messwerte beieinander liegen (kleiner Unterschied größter − kleinster Wert = hohe Präzision). Richtigkeit bedeutet, wie nah der Mittelwert am wahren Wert ({g0} ${u}) liegt.`,
      ...["K", "L", "M"].map((X) => `${X}: ${kdMeas(X)} → Spannweite {=2*w${X}/10} ${u}, Mittelwert {=g0+o${X}/10} ${u} (Abweichung {=abs(o${X})/10} ${u}).`),
      "{if:q == 1|Präzision: die kleinste Spannweite ist am präzisesten.|Richtigkeit: der Mittelwert, der dem wahren Wert am nächsten liegt, ist am richtigsten.} (Häufiger Fehler: Präzision und Richtigkeit verwechseln.)",
    ],
  });
  add({
    id: "fiz9-bilim-kesinlik-dogruluk-siralama", level: 2,
    vars: {
      q: { values: [1, 2] },                               // 1: kesinlik, 2: doğruluk
      g0: { values: [20, 50, 100, 200, 500] },
      wK: { min: 1, max: 6 }, wL: { min: 1, max: 6 }, wM: { min: 1, max: 6 },
      oK: { min: -9, max: 9 }, oL: { min: -9, max: 9 }, oM: { min: -9, max: 9 },
      pK: { min: 1, max: 6 }, pL: { min: 1, max: 6 }, pM: { min: 1, max: 6 },
      ...ev,
    },
    where: ["wK != wL", "wL != wM", "wK != wM", "abs(oK) != abs(oL)", "abs(oL) != abs(oM)", "abs(oK) != abs(oM)", ...notInt],
    items: { K: "if(q == 1, -wK, -abs(oK))", L: "if(q == 1, -wL, -abs(oL))", M: "if(q == 1, -wM, -abs(oM))" },
    lures: [
      { K: "if(q == 1, -abs(oK), -wK)", L: "if(q == 1, -abs(oL), -wL)", M: "if(q == 1, -abs(oM), -wM)" },
      { K: "if(q == 1, wK, abs(oK))", L: "if(q == 1, wL, abs(oL))", M: "if(q == 1, wM, abs(oM))" },
    ],
    text: T(
      "Kütlesi tam olarak {g0} g olan bir ayar kütlesi, üç öğrenci tarafından farklı terazilerle dörder kez tartılıyor. Ölçüm sonuçları gram cinsinden şöyledir: K öğrencisi: {K1}; {K2}; {K3}; {K4} — L öğrencisi: {L1}; {L2}; {L3}; {L4} — M öğrencisi: {M1}; {M2}; {M3}; {M4}. Buna göre öğrencilerin ölçümlerinin {if:q == 1|kesinliklerinin|doğruluklarının} büyükten küçüğe doğru sıralanışı nasıldır?",
      "A reference mass of exactly {g0} g is weighed four times by each of three students using different balances. The results in grams are: student K: {K1}; {K2}; {K3}; {K4} — student L: {L1}; {L2}; {L3}; {L4} — student M: {M1}; {M2}; {M3}; {M4}. How do the students' measurements rank by {if:q == 1|precision|accuracy}, from highest to lowest?",
      "Ein Wägestück von genau {g0} g wird von drei Schülern mit verschiedenen Waagen je viermal gewogen. Die Ergebnisse in Gramm: Schüler K: {K1}; {K2}; {K3}; {K4} — Schüler L: {L1}; {L2}; {L3}; {L4} — Schüler M: {M1}; {M2}; {M3}; {M4}. Wie lautet die Reihenfolge der Messungen nach ihrer {if:q == 1|Präzision|Richtigkeit}, von der höchsten zur niedrigsten?",
    ),
    // Kurgular: ayar kütlesi (teraziler), ayar çubuğu uzunluğu (kumpas/cetvel), kalibrasyon fırını (termometreler), saat (kronometreler), balon joje (hacim)
    scenarios: [
      {},
      { vars: kdVars([20, 30, 40, 50, 80]), steps: kdSteps("mm"), text: T(
        "Uzunluğu tam olarak {g0} mm olan bir ayar çubuğu, üç öğrenci tarafından farklı ölçü aletleriyle dörder kez ölçülüyor. Ölçüm sonuçları milimetre cinsinden şöyledir: K öğrencisi: {K1}; {K2}; {K3}; {K4} — L öğrencisi: {L1}; {L2}; {L3}; {L4} — M öğrencisi: {M1}; {M2}; {M3}; {M4}. Buna göre öğrencilerin ölçümlerinin {if:q == 1|kesinliklerinin|doğruluklarının} büyükten küçüğe doğru sıralanışı nasıldır?",
        "A gauge bar of length exactly {g0} mm is measured four times by each of three students using different instruments. The results in millimetres are: student K: {K1}; {K2}; {K3}; {K4} — student L: {L1}; {L2}; {L3}; {L4} — student M: {M1}; {M2}; {M3}; {M4}. How do the students' measurements rank by {if:q == 1|precision|accuracy}, from highest to lowest?",
        "Ein Endmaß der Länge genau {g0} mm wird von drei Schülern mit verschiedenen Messgeräten je viermal gemessen. Die Ergebnisse in Millimetern: Schüler K: {K1}; {K2}; {K3}; {K4} — Schüler L: {L1}; {L2}; {L3}; {L4} — Schüler M: {M1}; {M2}; {M3}; {M4}. Wie lautet die Reihenfolge der Messungen nach ihrer {if:q == 1|Präzision|Richtigkeit}, von der höchsten zur niedrigsten?") },
      { vars: kdVars([100, 150, 200, 250, 300]), steps: kdSteps("°C"), text: T(
        "Sıcaklığı tam olarak {g0} °C olan bir kalibrasyon fırınının içi, üç teknisyen tarafından farklı termometrelerle dörder kez ölçülüyor. Ölçüm sonuçları °C cinsinden şöyledir: K teknisyeni: {K1}; {K2}; {K3}; {K4} — L teknisyeni: {L1}; {L2}; {L3}; {L4} — M teknisyeni: {M1}; {M2}; {M3}; {M4}. Buna göre teknisyenlerin ölçümlerinin {if:q == 1|kesinliklerinin|doğruluklarının} büyükten küçüğe doğru sıralanışı nasıldır?",
        "The inside of a calibration furnace at exactly {g0} °C is measured four times by each of three technicians using different thermometers. The results in °C are: technician K: {K1}; {K2}; {K3}; {K4} — technician L: {L1}; {L2}; {L3}; {L4} — technician M: {M1}; {M2}; {M3}; {M4}. How do the technicians' measurements rank by {if:q == 1|precision|accuracy}, from highest to lowest?",
        "Das Innere eines Kalibrierofens mit genau {g0} °C wird von drei Technikern mit verschiedenen Thermometern je viermal gemessen. Die Ergebnisse in °C: Techniker K: {K1}; {K2}; {K3}; {K4} — Techniker L: {L1}; {L2}; {L3}; {L4} — Techniker M: {M1}; {M2}; {M3}; {M4}. Wie lautet die Reihenfolge der Messungen nach ihrer {if:q == 1|Präzision|Richtigkeit}, von der höchsten zur niedrigsten?") },
      { vars: kdVars([30, 60, 120, 180, 300]), steps: kdSteps("s"), text: T(
        "Bir atom saatinin gösterdiği, süresi tam olarak {g0} s olan bir zaman aralığı, üç öğrenci tarafından farklı kronometrelerle dörder kez ölçülüyor. Ölçüm sonuçları saniye cinsinden şöyledir: K öğrencisi: {K1}; {K2}; {K3}; {K4} — L öğrencisi: {L1}; {L2}; {L3}; {L4} — M öğrencisi: {M1}; {M2}; {M3}; {M4}. Buna göre öğrencilerin ölçümlerinin {if:q == 1|kesinliklerinin|doğruluklarının} büyükten küçüğe doğru sıralanışı nasıldır?",
        "A time interval of exactly {g0} s, signalled by an atomic clock, is timed four times by each of three students with different stopwatches. The results in seconds are: student K: {K1}; {K2}; {K3}; {K4} — student L: {L1}; {L2}; {L3}; {L4} — student M: {M1}; {M2}; {M3}; {M4}. How do the students' measurements rank by {if:q == 1|precision|accuracy}, from highest to lowest?",
        "Ein von einer Atomuhr angezeigtes Zeitintervall von genau {g0} s wird von drei Schülern mit verschiedenen Stoppuhren je viermal gestoppt. Die Ergebnisse in Sekunden: Schüler K: {K1}; {K2}; {K3}; {K4} — Schüler L: {L1}; {L2}; {L3}; {L4} — Schüler M: {M1}; {M2}; {M3}; {M4}. Wie lautet die Reihenfolge der Messungen nach ihrer {if:q == 1|Präzision|Richtigkeit}, von der höchsten zur niedrigsten?") },
      { vars: kdVars([50, 100, 200, 250, 500]), steps: kdSteps("mL"), text: T(
        "Hacmi tam olarak {g0} mL olan bir balon joje, üç laboratuvar çalışanı tarafından suyla doldurulup farklı dereceli kaplarla dörder kez ölçülüyor. Ölçüm sonuçları mL cinsinden şöyledir: K çalışanı: {K1}; {K2}; {K3}; {K4} — L çalışanı: {L1}; {L2}; {L3}; {L4} — M çalışanı: {M1}; {M2}; {M3}; {M4}. Buna göre çalışanların ölçümlerinin {if:q == 1|kesinliklerinin|doğruluklarının} büyükten küçüğe doğru sıralanışı nasıldır?",
        "A volumetric flask of exactly {g0} mL is filled with water and measured four times by each of three lab workers using different graduated vessels. The results in mL are: worker K: {K1}; {K2}; {K3}; {K4} — worker L: {L1}; {L2}; {L3}; {L4} — worker M: {M1}; {M2}; {M3}; {M4}. How do the workers' measurements rank by {if:q == 1|precision|accuracy}, from highest to lowest?",
        "Ein Messkolben von genau {g0} mL wird mit Wasser gefüllt und von drei Laborkräften mit verschiedenen Messgefäßen je viermal gemessen. Die Ergebnisse in mL: Laborkraft K: {K1}; {K2}; {K3}; {K4} — Laborkraft L: {L1}; {L2}; {L3}; {L4} — Laborkraft M: {M1}; {M2}; {M3}; {M4}. Wie lautet die Reihenfolge der Messungen nach ihrer {if:q == 1|Präzision|Richtigkeit}, von der höchsten zur niedrigsten?") },
    ],
  });

  // ---------- 9) SI birimine çevirince sayısal değer (artar / azalır / değişmez, FİZ.9.2.1) ----------
  // Birim büyüdükçe sayı küçülür (ör. g → kg), küçüldükçe sayı büyür (ör. km → m); zaten SI birimindeyse değişmez.
  // Yanılgı: "SI birimi daha büyük/küçük olduğu için sayı da öyle değişir" ya da birimin büyüklüğüyle sayıyı aynı yönde düşünmek.
  const SU = {
    tr: ["km", "cm", "g", "dk", "sa", "km/sa", "g/cm³", "cm²", "L", "ms", "kPa", "°C", "N", "kg", "mA", "ton", "mm", "m/s", "J", "dm"],
    en: ["km", "cm", "g", "min", "h", "km/h", "g/cm³", "cm²", "L", "ms", "kPa", "°C", "N", "kg", "mA", "t", "mm", "m/s", "J", "dm"],
    si: ["m", "m", "kg", "s", "s", "m/s", "kg/m³", "m²", "m³", "s", "Pa", "K", "N", "kg", "A", "kg", "m", "m/s", "J", "m"],
  };
  const SF = "1000, 0.01, 0.001, 60, 3600, 1 / 3.6, 1000, 0.0001, 0.001, 0.001, 1000, 1, 1, 1, 0.001, 1000, 0.001, 1, 1, 0.1";
  const SV = [[2.5, 4, 12, 0.8], [45, 120, 8, 250], [350, 20, 1500, 75], [3, 15, 2.5, 40], [2, 0.5, 1.5, 6], [36, 72, 90, 54],
    [2.7, 1.2, 7.8, 0.9], [50, 400, 25, 1200], [5, 20, 1.5, 200], [250, 40, 800, 15], [101, 3, 250, 12], [25, 100, 37, 4],
    [15, 400, 2.5, 60], [3, 0.25, 70, 12], [20, 150, 5, 500], [2, 1.5, 12, 0.8], [35, 2, 120, 8], [12, 3.5, 25, 340],
    [500, 12, 3600, 45], [15, 4, 120, 35]];
  const nOf = (u, a) => `pick(${u}, ${SV.map((r) => `pick(${a}, ${r.join(", ")})`).join(", ")})`;
  const siOf = (u, n) => `if(${u} == 12, ${n} + 273, ${n} * pick(${u}, ${SF}))`;
  const uTxt = (u, lang) => flat(u, SU[lang === "tr" ? "tr" : "en"]);
  // SI çevirme kurguları: aynı model, bağlama uygun birim alt kümeleri (SU indeksleri) ve kendi metinleri
  const siSc = (units, pre, post) => ({
    vars: { uK: { values: units }, uL: { values: units }, uM: { values: units }, aK: { min: 1, max: 4 }, aL: { min: 1, max: 4 }, aM: { min: 1, max: 4 },
      nK: nOf("uK", "aK"), nL: nOf("uL", "aL"), nM: nOf("uM", "aM"), sK: siOf("uK", "nK"), sL: siOf("uL", "nL"), sM: siOf("uM", "nM") },
    text: T(
      pre.tr + "K = {nK} " + uTxt("uK", "tr") + ", L = {nL} " + uTxt("uL", "tr") + " ve M = {nM} " + uTxt("uM", "tr") + post.tr,
      pre.en + "K = {nK} " + uTxt("uK", "en") + ", L = {nL} " + uTxt("uL", "en") + " and M = {nM} " + uTxt("uM", "en") + post.en,
      pre.de + "K = {nK} " + uTxt("uK", "de") + ", L = {nL} " + uTxt("uL", "de") + " und M = {nM} " + uTxt("uM", "de") + post.de),
  });
  add({
    id: "fiz9-bilim-si-cevirme-sayi-degisim", level: 1,
    vars: {
      uK: { min: 1, max: 20 }, uL: { min: 1, max: 20 }, uM: { min: 1, max: 20 },
      aK: { min: 1, max: 4 }, aL: { min: 1, max: 4 }, aM: { min: 1, max: 4 },
      nK: nOf("uK", "aK"), nL: nOf("uL", "aL"), nM: nOf("uM", "aM"),
      sK: siOf("uK", "nK"), sL: siOf("uL", "nL"), sM: siOf("uM", "nM"),
    },
    where: ["uK != uL", "uL != uM", "uK != uM"],
    changes: [
      { label: T("K'nin sayısal değeri", "Number for K", "Zahlenwert von K"), before: "nK", after: "sK" },
      { label: T("L'nin sayısal değeri", "Number for L", "Zahlenwert von L"), before: "nL", after: "sL" },
      { label: T("M'nin sayısal değeri", "Number for M", "Zahlenwert von M"), before: "nM", after: "sM" },
    ],
    text: T(
      "Bir öğrenci deney defterine üç ölçüm sonucunu K = {nK} " + uTxt("uK", "tr") + ", L = {nL} " + uTxt("uL", "tr") + " ve M = {nM} " + uTxt("uM", "tr") + " biçiminde yazmıştır. Öğretmeni, bu değerlerin her birini SI birim sistemindeki birimiyle (ör. uzunluğu metreyle, kütleyi kilogramla) yeniden yazmasını istiyor. Değerler SI birimleriyle yazıldığında K, L ve M'nin sayısal değerleri (birimin önündeki sayılar) ilk yazılan sayılara göre nasıl değişir?",
      "A student has written three measurement results in her lab notebook as K = {nK} " + uTxt("uK", "en") + ", L = {nL} " + uTxt("uL", "en") + " and M = {nM} " + uTxt("uM", "en") + ". Her teacher asks her to rewrite each value in its SI unit (e.g. length in metres, mass in kilograms). When the values are written in SI units, how do the numbers for K, L and M (the numbers in front of the units) change compared with the numbers first written?",
      "Eine Schülerin hat drei Messergebnisse in ihr Versuchsheft geschrieben: K = {nK} " + uTxt("uK", "de") + ", L = {nL} " + uTxt("uL", "de") + " und M = {nM} " + uTxt("uM", "de") + ". Ihre Lehrerin bittet sie, jeden Wert in seiner SI-Einheit anzugeben (z. B. Längen in Metern, Massen in Kilogramm). Wie ändern sich die Zahlenwerte von K, L und M (die Zahlen vor den Einheiten) gegenüber den zuerst notierten Zahlen, wenn die Werte in SI-Einheiten geschrieben werden?",
    ),
    // Kurgular: deney defteri (özgün), mutfak ve alışveriş, yolculuk günlüğü, elektronik atölyesi, spor ve sağlık kartı
    scenarios: [
      {},
      siSc([3, 9, 4, 12, 14, 2], { tr: "Bir öğrenci, mutfakta çalışırken tarif defterine ve alet etiketlerine üç değeri ", en: "While working in the kitchen, a student has written three values in a recipe book and on appliance labels: ", de: "Beim Arbeiten in der Küche hat eine Schülerin drei Werte in ein Rezeptbuch und auf Gerätelabels geschrieben: " }, { tr: " olarak yazmıştır. Fizik öğretmeni bu değerleri SI birimleriyle (ör. kütleyi kilogramla, hacmi metreküple) yeniden yazmasını istiyor. SI birimleriyle yazıldığında K, L ve M'nin sayısal değerleri (birimin önündeki sayılar) ilk yazılan sayılara göre nasıl değişir?", en: ". Her physics teacher asks her to rewrite these values in SI units (e.g. mass in kilograms, volume in cubic metres). When written in SI units, how do the numbers for K, L and M (the numbers in front of the units) change compared with the numbers first written?", de: ". Ihre Physiklehrerin bittet sie, diese Werte in SI-Einheiten anzugeben (z. B. Masse in Kilogramm, Volumen in Kubikmetern). Wie ändern sich die Zahlenwerte von K, L und M (die Zahlen vor den Einheiten) gegenüber den zuerst notierten Zahlen, wenn sie in SI-Einheiten geschrieben werden?" }),
      siSc([1, 5, 6, 4, 16, 18], { tr: "Bir yolculuk günlüğüne üç değer şöyle işlenmiştir: ", en: "Three values have been entered in a travel diary as follows: ", de: "In einem Reisetagebuch wurden drei Werte wie folgt eingetragen: " }, { tr: ". Günlüğü inceleyen öğretmen her değerin SI birimine çevrilmesini istiyor. Değerler SI birimleriyle yazıldığında K, L ve M'nin sayısal değerleri (birimin önündeki sayılar) günlükte yazılan sayılara göre nasıl değişir?", en: ". The teacher checking the diary asks for each value to be converted to its SI unit. When the values are written in SI units, how do the numbers for K, L and M (the numbers in front of the units) change compared with the numbers in the diary?", de: ". Die Lehrerin, die das Tagebuch durchsieht, verlangt, jeden Wert in seine SI-Einheit umzurechnen. Wie ändern sich die Zahlenwerte von K, L und M (die Zahlen vor den Einheiten) gegenüber den im Tagebuch stehenden Zahlen, wenn die Werte in SI-Einheiten geschrieben werden?" }),
      siSc([15, 10, 11, 19, 13, 17, 8], { tr: "Bir elektronik atölyesinde bir teknisyen, üç ölçümü atölye kayıt cetveline ", en: "In an electronics workshop, a technician has entered three measurements in the workshop log as ", de: "In einer Elektronikwerkstatt hat ein Techniker drei Messwerte ins Werkstattprotokoll eingetragen: " }, { tr: " biçiminde girmiştir. Atölye şefi, kayıtların SI birimleriyle tutulmasını istiyor. Değerler SI birimleriyle yazıldığında K, L ve M'nin sayısal değerleri (birimin önündeki sayılar) cetveldeki sayılara göre nasıl değişir?", en: ". The workshop manager wants the records kept in SI units. When the values are written in SI units, how do the numbers for K, L and M (the numbers in front of the units) change compared with the numbers in the log?", de: ". Der Werkstattleiter möchte, dass die Protokolle in SI-Einheiten geführt werden. Wie ändern sich die Zahlenwerte von K, L und M (die Zahlen vor den Einheiten) gegenüber den im Protokoll stehenden Zahlen, wenn die Werte in SI-Einheiten geschrieben werden?" }),
      siSc([10, 14, 2, 12, 4, 18, 3], { tr: "Bir spor salonunda antrenör, sporcunun sağlık kartına üç değeri ", en: "In a gym, a coach has written three values on an athlete's health card as ", de: "In einem Fitnessstudio hat ein Trainer drei Werte auf die Gesundheitskarte einer Sportlerin geschrieben: " }, { tr: " olarak yazmıştır. Bir bilim projesinde bu değerlerin SI birimleriyle kullanılması gerekiyor. SI birimleriyle yazıldığında K, L ve M'nin sayısal değerleri (birimin önündeki sayılar) karttaki sayılara göre nasıl değişir?", en: ". For a science project these values have to be used in SI units. When written in SI units, how do the numbers for K, L and M (the numbers in front of the units) change compared with the numbers on the card?", de: ". Für ein Wissenschaftsprojekt müssen diese Werte in SI-Einheiten verwendet werden. Wie ändern sich die Zahlenwerte von K, L und M (die Zahlen vor den Einheiten) gegenüber den Zahlen auf der Karte, wenn sie in SI-Einheiten geschrieben werden?" }),
    ],
  });

  // ---------- 10) Yazılı: akvaryumun hacmi, dolma süresi ve boyut analizi (MEB yazılı biçimi, FİZ.9.2.1) ----------
  QB.add({
    id: "yazili-bilim-akvaryum-boyut-analizi",
    subject: "fizik", topic: "bilim", grade: 9, level: 3,
    outcome: "FİZ.9.2.1",
    skills: ["hesap", "gerekce"],
    vars: {
      a: { values: [60, 70, 80, 90, 100, 120] },
      b: { values: [30, 35, 40, 45, 50] },
      h: { values: [35, 40, 45, 50, 60] },
      q: { values: [8, 10, 12, 15, 16, 20] },
      wf: { values: [1, 2] },
      V: "a * b * h / 1000",                               // L
      Vm: "a * b * h / 1000000",                           // m³
      tt: "V / q",                                          // dk
      wr: "if(wf == 1, V * q, q / V)",
    },
    where: ["b < a", "h <= a"],
    text: T(
      "Bir öğrenci yeni aldığı dikdörtgenler prizması biçimli akvaryumu dolduracaktır. Akvaryumun iç ölçülerini şerit metreyle ölçerek uzunluğunu {a} cm, genişliğini {b} cm ve yüksekliğini {h} cm buluyor. Akvaryumu, her dakika {q} L su akıtan bir hortumla tamamen dolduruyor. Buna göre aşağıdaki soruları cevaplayınız.",
      "A student is going to fill a new aquarium shaped like a rectangular box. Measuring its inside dimensions with a tape measure, she finds a length of {a} cm, a width of {b} cm and a height of {h} cm. She fills the aquarium completely with a hose that delivers {q} L of water per minute. Answer the following questions.",
      "Eine Schülerin will ihr neues quaderförmiges Aquarium füllen. Mit einem Maßband misst sie die Innenmaße: Länge {a} cm, Breite {b} cm, Höhe {h} cm. Sie füllt das Aquarium vollständig mit einem Schlauch, aus dem pro Minute {q} L Wasser fließen. Beantworte die folgenden Fragen.",
    ),
    parts: [
      {
        kind: "number", points: 2, answer: "V", decimals: 2, unit: "L",
        text: T("Akvaryumun iç hacmi kaç litredir? (1 L = 1 dm³ = 1000 cm³)", "What is the inside volume of the aquarium in litres? (1 L = 1 dm³ = 1000 cm³)", "Wie groß ist das Innenvolumen des Aquariums in Litern? (1 L = 1 dm³ = 1000 cm³)"),
        partial: [{ points: 1, text: T("Hacmi cm³ cinsinden doğru bulur.", "Finds the volume in cm³ correctly.", "Bestimmt das Volumen in cm³ richtig.") }],
        solution: T("V = {a} · {b} · {h} = {=a*b*h} cm³. 1 L = 1000 cm³ olduğundan V = {=a*b*h} / 1000 = {V:2} L.",
          "V = {a} · {b} · {h} = {=a*b*h} cm³. Since 1 L = 1000 cm³, V = {=a*b*h} / 1000 = {V:2} L.",
          "V = {a} · {b} · {h} = {=a*b*h} cm³. Wegen 1 L = 1000 cm³ ist V = {=a*b*h} / 1000 = {V:2} L."),
      },
      {
        kind: "number", points: 2, answer: "Vm", decimals: 5, unit: "m³",
        text: T("Akvaryumun iç hacmini SI birimi olan m³ cinsinden yazınız.", "Write the inside volume of the aquarium in the SI unit m³.", "Gib das Innenvolumen des Aquariums in der SI-Einheit m³ an."),
        partial: [{ points: 1, text: T("1 m³ = 1000 L (ya da 1 m = 100 cm → 1 m³ = 10⁶ cm³) dönüşümünü doğru kurar.", "Sets up the conversion 1 m³ = 1000 L (or 1 m = 100 cm → 1 m³ = 10⁶ cm³) correctly.", "Stellt die Umrechnung 1 m³ = 1000 L (oder 1 m = 100 cm → 1 m³ = 10⁶ cm³) richtig auf.") }],
        solution: T("1 m = 100 cm olduğundan 1 m³ = 100³ cm³ = 1.000.000 cm³ = 1000 L. V = {V:2} L / 1000 = {Vm:5} m³.",
          "Since 1 m = 100 cm, 1 m³ = 100³ cm³ = 1,000,000 cm³ = 1000 L. V = {V:2} L / 1000 = {Vm:5} m³.",
          "Wegen 1 m = 100 cm ist 1 m³ = 100³ cm³ = 1.000.000 cm³ = 1000 L. V = {V:2} L / 1000 = {Vm:5} m³."),
      },
      {
        kind: "number", points: 2, answer: "tt", decimals: 1, unit: T("dk", "min", "min"),
        text: T("Akvaryum kaç dakikada dolar?", "How many minutes does it take to fill the aquarium?", "Wie viele Minuten dauert es, das Aquarium zu füllen?"),
        partial: [{ points: 1, text: T("Süreyi hacim / debi (t = V / q) olarak kurar.", "Sets up the time as volume / flow rate (t = V / q).", "Setzt die Zeit als Volumen / Volumenstrom an (t = V / q).") }],
        solution: T("t = V / q = {V:2} L / ({q} L/dk) ≈ {tt:1} dk. (Birimler: L / (L/dk) = dk.)",
          "t = V / q = {V:2} L / ({q} L/min) ≈ {tt:1} min. (Units: L / (L/min) = min.)",
          "t = V / q = {V:2} L / ({q} L/min) ≈ {tt:1} min. (Einheiten: L / (L/min) = min.)"),
      },
      {
        kind: "select", points: 2,
        text: T("Öğrencinin arkadaşı dolma süresini {if:wf == 1|t = V · q|t = q / V} bağıntısıyla hesaplamayı öneriyor (V: hacim, L; q: hortumun debisi, L/dk). Bu bağıntının sağ tarafının birimi nedir?",
          "The student's friend suggests calculating the filling time with {if:wf == 1|t = V · q|t = q / V} (V: volume in L; q: flow rate of the hose in L/min). What is the unit of the right-hand side of this relation?",
          "Ein Freund der Schülerin schlägt vor, die Füllzeit mit {if:wf == 1|t = V · q|t = q / V} zu berechnen (V: Volumen in L; q: Volumenstrom des Schlauches in L/min). Welche Einheit hat die rechte Seite dieser Beziehung?"),
        options: [T("L²/dk", "L²/min", "L²/min"), T("1/dk", "1/min", "1/min"), T("dk", "min", "min"), T("L", "L", "L")],
        answer: "wf",
        solution: T("{if:wf == 1|V · q → L · (L/dk) = L²/dk.|q / V → (L/dk) / L = 1/dk.} Bu birim zaman birimi (dk) değildir; bağıntı boyutça tutarsızdır, dolayısıyla yanlıştır.",
          "{if:wf == 1|V · q → L · (L/min) = L²/min.|q / V → (L/min) / L = 1/min.} This is not a unit of time (min); the relation is dimensionally inconsistent and therefore wrong.",
          "{if:wf == 1|V · q → L · (L/min) = L²/min.|q / V → (L/min) / L = 1/min.} Das ist keine Zeiteinheit (min); die Beziehung ist dimensionsmäßig nicht stimmig und daher falsch."),
      },
      {
        kind: "text", points: 3,
        text: T("Arkadaşının bağıntısının neden yanlış olduğunu boyut analiziyle açıklayınız ve doğru bağıntıyı birimleriyle gösteriniz. Boyut analizinin bir bağıntının doğru olduğunu kesin olarak gösterip gösteremeyeceğini de belirtiniz.",
          "Use dimensional analysis to explain why the friend's relation is wrong and show the correct relation with its units. Also state whether dimensional analysis can prove that a relation is correct.",
          "Erkläre mit einer Dimensionsanalyse, warum die Beziehung des Freundes falsch ist, und zeige die richtige Beziehung mit ihren Einheiten. Gib außerdem an, ob eine Dimensionsanalyse beweisen kann, dass eine Beziehung richtig ist."),
        model: T("Bir bağıntının iki tarafının birimi aynı olmalıdır. Sol taraf zamandır (dk), sağ taraf ise {if:wf == 1|L · (L/dk) = L²/dk|(L/dk) / L = 1/dk} olur; birimler eşit olmadığından bağıntı yanlıştır. Doğru bağıntı t = V / q'dur: L / (L/dk) = dk, yani t = {V:2} / {q} ≈ {tt:1} dk. Boyut analizi ancak yanlış bir bağıntıyı ayıklayabilir; birimleri tutan bir bağıntı yine de yanlış olabilir (ör. t = 2V / q da dk birimini verir), sayısal katsayıları boyut analizi gösteremez.",
          "Both sides of a relation must have the same unit. The left side is a time (min), while the right side is {if:wf == 1|L · (L/min) = L²/min|(L/min) / L = 1/min}; the units differ, so the relation is wrong. The correct relation is t = V / q: L / (L/min) = min, so t = {V:2} / {q} ≈ {tt:1} min. Dimensional analysis can only rule out wrong relations; a relation whose units match may still be wrong (e.g. t = 2V / q also gives minutes), and it cannot reveal numerical factors.",
          "Beide Seiten einer Beziehung müssen dieselbe Einheit haben. Links steht eine Zeit (min), rechts {if:wf == 1|L · (L/min) = L²/min|(L/min) / L = 1/min}; die Einheiten sind verschieden, also ist die Beziehung falsch. Richtig ist t = V / q: L / (L/min) = min, also t = {V:2} / {q} ≈ {tt:1} min. Eine Dimensionsanalyse kann nur falsche Beziehungen ausschließen; eine Beziehung mit passenden Einheiten kann trotzdem falsch sein (z. B. liefert auch t = 2V / q Minuten), Zahlenfaktoren erkennt sie nicht."),
        rubric: [
          { points: 1, text: T("Sağ tarafın biriminin zaman birimi olmadığını birimleri yazarak gösterir.", "Shows, by writing the units, that the right-hand side does not have a unit of time.", "Zeigt durch Angabe der Einheiten, dass die rechte Seite keine Zeiteinheit hat.") },
          { points: 1, text: T("Doğru bağıntıyı t = V / q olarak yazar ve birimini dk olarak gösterir.", "Writes the correct relation t = V / q and shows that its unit is minutes.", "Schreibt die richtige Beziehung t = V / q und zeigt, dass ihre Einheit Minuten ist.") },
          { points: 1, text: T("Boyut analizinin yalnız yanlış bağıntıyı ayıklayabileceğini, sayısal katsayıları gösteremeyeceğini belirtir.", "States that dimensional analysis can only rule out wrong relations and cannot reveal numerical factors.", "Gibt an, dass eine Dimensionsanalyse nur falsche Beziehungen ausschließen und keine Zahlenfaktoren liefern kann.") },
        ],
      },
    ],
    // Kurgular: 1 akvaryum, 2 küvet, 3 süs havuzu (kenardan d cm aşağıya kadar), 4 yüzme havuzu (m ölçülü), 5 su deposu (iki musluk)
    scenarios: [
      {},
      {
        vars: { a: { values: [150, 160, 170, 180] }, b: { values: [65, 70, 75, 80] }, h: { values: [40, 45, 50, 55] }, q: { values: [8, 10, 12, 15, 20] }, wf: { values: [1, 2] },
          V: "a * b * h / 1000", Vm: "a * b * h / 1000000", tt: "V / q", wr: "if(wf == 1, V * q, q / V)" },
        text: T(
          "Bir öğrenci, evlerindeki dikdörtgenler prizması biçimli küveti musluktan ağzına kadar doldurmak istiyor. Küvetin iç ölçülerini şerit metreyle ölçerek uzunluğunu {a} cm, genişliğini {b} cm ve derinliğini {h} cm buluyor. Musluktan her dakika {q} L su akıyor. Buna göre aşağıdaki soruları cevaplayınız.",
          "A student wants to fill the rectangular-box-shaped bathtub at home to the brim from the tap. Measuring its inside dimensions with a tape measure, she finds a length of {a} cm, a width of {b} cm and a depth of {h} cm. The tap delivers {q} L of water per minute. Answer the following questions.",
          "Eine Schülerin will die quaderförmige Badewanne zu Hause bis zum Rand aus dem Wasserhahn füllen. Mit einem Maßband misst sie die Innenmaße: Länge {a} cm, Breite {b} cm, Tiefe {h} cm. Aus dem Hahn fließen pro Minute {q} L Wasser. Beantworte die folgenden Fragen."),
        parts: [
          { text: T("Küvetin iç hacmi kaç litredir? (1 L = 1 dm³ = 1000 cm³)", "What is the inside volume of the bathtub in litres? (1 L = 1 dm³ = 1000 cm³)", "Wie groß ist das Innenvolumen der Badewanne in Litern? (1 L = 1 dm³ = 1000 cm³)") },
          { text: T("Küvetin iç hacmini SI birimi olan m³ cinsinden yazınız.", "Write the inside volume of the bathtub in the SI unit m³.", "Gib das Innenvolumen der Badewanne in der SI-Einheit m³ an.") },
          { text: T("Küvet kaç dakikada dolar?", "How many minutes does it take to fill the bathtub?", "Wie viele Minuten dauert es, die Badewanne zu füllen?") }, {}, {},
        ],
      },
      {
        vars: { a: { values: [100, 120, 150, 200] }, b: { values: [60, 80, 100] }, h: { values: [50, 60, 80] }, d: { values: [5, 10, 15] }, q: { values: [10, 15, 20, 25, 30] }, wf: { values: [1, 2] },
          V: "a * b * (h - d) / 1000", Vm: "a * b * (h - d) / 1000000", tt: "V / q", wr: "if(wf == 1, V * q, q / V)" },
        where: ["b < a", "h <= a"],
        text: T(
          "Bir öğrenci, bahçedeki dikdörtgenler prizması biçimli süs havuzunu hortumla dolduracaktır. Havuzun iç ölçülerini şerit metreyle ölçerek uzunluğunu {a} cm, genişliğini {b} cm ve derinliğini {h} cm buluyor. Su seviyesinin havuzun üst kenarından {d} cm aşağıda kalmasını istiyor. Hortumdan her dakika {q} L su akıyor. Buna göre aşağıdaki soruları cevaplayınız.",
          "A student is going to fill the rectangular-box-shaped ornamental pond in the garden with a hose. Measuring its inside dimensions with a tape measure, she finds a length of {a} cm, a width of {b} cm and a depth of {h} cm. She wants the water level to stay {d} cm below the top edge of the pond. The hose delivers {q} L of water per minute. Answer the following questions.",
          "Eine Schülerin will den quaderförmigen Gartenteich mit einem Schlauch füllen. Mit einem Maßband misst sie die Innenmaße: Länge {a} cm, Breite {b} cm, Tiefe {h} cm. Der Wasserspiegel soll {d} cm unter dem oberen Rand bleiben. Aus dem Schlauch fließen pro Minute {q} L Wasser. Beantworte die folgenden Fragen."),
        parts: [
          { text: T("Havuza doldurulacak suyun hacmi kaç litredir? (1 L = 1 dm³ = 1000 cm³)", "What is the volume of water to be filled into the pond in litres? (1 L = 1 dm³ = 1000 cm³)", "Wie groß ist das Volumen des einzufüllenden Wassers in Litern? (1 L = 1 dm³ = 1000 cm³)"),
            solution: T("Su derinliği {h} − {d} = {=h-d} cm. V = {a} · {b} · {=h-d} = {=a*b*(h-d)} cm³. 1 L = 1000 cm³ olduğundan V = {=a*b*(h-d)} / 1000 = {V:2} L.",
              "Water depth {h} − {d} = {=h-d} cm. V = {a} · {b} · {=h-d} = {=a*b*(h-d)} cm³. Since 1 L = 1000 cm³, V = {=a*b*(h-d)} / 1000 = {V:2} L.",
              "Wassertiefe {h} − {d} = {=h-d} cm. V = {a} · {b} · {=h-d} = {=a*b*(h-d)} cm³. Wegen 1 L = 1000 cm³ ist V = {=a*b*(h-d)} / 1000 = {V:2} L.") },
          { text: T("Havuza doldurulacak suyun hacmini SI birimi olan m³ cinsinden yazınız.", "Write the volume of water to be filled into the pond in the SI unit m³.", "Gib das Volumen des einzufüllenden Wassers in der SI-Einheit m³ an.") },
          { text: T("Havuz hedeflenen seviyeye kadar kaç dakikada dolar?", "How many minutes does it take to fill the pond up to the intended level?", "Wie viele Minuten dauert es, den Teich bis zum vorgesehenen Wasserstand zu füllen?") }, {}, {},
        ],
      },
      {
        vars: { a: { values: [8, 10, 12, 15] }, b: { values: [4, 5, 6] }, h: { values: [1.2, 1.5, 1.8, 2] }, q: { values: [200, 250, 300, 400, 500] }, wf: { values: [1, 2] },
          V: "a * b * h * 1000", Vm: "a * b * h", tt: "V / q", wr: "if(wf == 1, V * q, q / V)" },
        where: ["b < a"],
        text: T(
          "Bir belediye, dikdörtgenler prizması biçimli açık yüzme havuzunu ağzına kadar dolduracaktır. Havuzun iç ölçüleri uzunluk {a} m, genişlik {b} m ve derinlik {h} m'dir. Havuza bağlı pompa her dakika {q} L su basmaktadır. Buna göre aşağıdaki soruları cevaplayınız.",
          "A municipality is going to fill a rectangular-box-shaped open swimming pool to the brim. The inside dimensions of the pool are length {a} m, width {b} m and depth {h} m. The pump connected to the pool delivers {q} L of water per minute. Answer the following questions.",
          "Eine Gemeinde will ein quaderförmiges Freibad-Becken bis zum Rand füllen. Die Innenmaße des Beckens sind Länge {a} m, Breite {b} m und Tiefe {h} m. Die angeschlossene Pumpe fördert pro Minute {q} L Wasser. Beantworte die folgenden Fragen."),
        parts: [
          { decimals: 0, text: T("Havuzun iç hacmi kaç litredir? (1 m³ = 1000 L)", "What is the inside volume of the pool in litres? (1 m³ = 1000 L)", "Wie groß ist das Innenvolumen des Beckens in Litern? (1 m³ = 1000 L)"),
            partial: [{ points: 1, text: T("Hacmi m³ cinsinden doğru bulur.", "Finds the volume in m³ correctly.", "Bestimmt das Volumen in m³ richtig.") }],
            solution: T("V = {a} · {b} · {h} = {Vm:2} m³. 1 m³ = 1000 L olduğundan V = {Vm:2} · 1000 = {V:0} L.", "V = {a} · {b} · {h} = {Vm:2} m³. Since 1 m³ = 1000 L, V = {Vm:2} · 1000 = {V:0} L.", "V = {a} · {b} · {h} = {Vm:2} m³. Wegen 1 m³ = 1000 L ist V = {Vm:2} · 1000 = {V:0} L.") },
          { decimals: 2, text: T("Havuzun iç hacmini SI birimi olan m³ cinsinden yazınız.", "Write the inside volume of the pool in the SI unit m³.", "Gib das Innenvolumen des Beckens in der SI-Einheit m³ an."),
            partial: [{ points: 1, text: T("Uzunluk, genişlik ve derinliği çarpar.", "Multiplies length, width and depth.", "Multipliziert Länge, Breite und Tiefe.") }],
            solution: T("Ölçüler zaten SI birimi olan metre cinsindendir: V = {a} · {b} · {h} = {Vm:2} m³ ({V:0} L ile aynı hacimdir).", "The dimensions are already in the SI unit metre: V = {a} · {b} · {h} = {Vm:2} m³ (the same volume as {V:0} L).", "Die Maße sind schon in der SI-Einheit Meter: V = {a} · {b} · {h} = {Vm:2} m³ (dasselbe Volumen wie {V:0} L).") },
          { text: T("Havuz kaç dakikada dolar?", "How many minutes does it take to fill the pool?", "Wie viele Minuten dauert es, das Becken zu füllen?") }, {}, {},
        ],
      },
      {
        vars: { a: { values: [100, 120, 150, 200] }, b: { values: [60, 80, 100] }, h: { values: [80, 100, 120, 150] }, q1: { values: [4, 5, 6, 8, 10] }, q2: { values: [3, 4, 5, 6, 8] }, wf: { values: [1, 2] },
          q: "q1 + q2", V: "a * b * h / 1000", Vm: "a * b * h / 1000000", tt: "V / q", wr: "if(wf == 1, V * q, q / V)" },
        where: ["b < a", "h <= a", "q1 != q2"],
        text: T(
          "Okulun bahçesindeki dikdörtgenler prizması biçimli su deposu, aynı anda açılan iki musluktan doldurulacaktır. Deponun iç ölçüleri uzunluk {a} cm, genişlik {b} cm ve yükseklik {h} cm'dir. Musluklardan biri her dakika {q1} L, öteki {q2} L su akıtmaktadır. Depo ağzına kadar dolduruluyor. Buna göre aşağıdaki soruları cevaplayınız.",
          "The rectangular-box-shaped water tank in the school garden is to be filled from two taps opened at the same time. The inside dimensions of the tank are length {a} cm, width {b} cm and height {h} cm. One tap delivers {q1} L of water per minute and the other {q2} L. The tank is filled to the brim. Answer the following questions.",
          "Der quaderförmige Wassertank im Schulgarten soll aus zwei gleichzeitig geöffneten Hähnen gefüllt werden. Die Innenmaße des Tanks sind Länge {a} cm, Breite {b} cm und Höhe {h} cm. Ein Hahn liefert pro Minute {q1} L Wasser, der andere {q2} L. Der Tank wird bis zum Rand gefüllt. Beantworte die folgenden Fragen."),
        parts: [
          { text: T("Deponun iç hacmi kaç litredir? (1 L = 1 dm³ = 1000 cm³)", "What is the inside volume of the tank in litres? (1 L = 1 dm³ = 1000 cm³)", "Wie groß ist das Innenvolumen des Tanks in Litern? (1 L = 1 dm³ = 1000 cm³)") },
          { text: T("Deponun iç hacmini SI birimi olan m³ cinsinden yazınız.", "Write the inside volume of the tank in the SI unit m³.", "Gib das Innenvolumen des Tanks in der SI-Einheit m³ an.") },
          { text: T("İki musluk birlikte açıkken depo kaç dakikada dolar?", "With both taps open together, how many minutes does it take to fill the tank?", "Wie viele Minuten dauert es, den Tank mit beiden Hähnen gleichzeitig zu füllen?"),
            partial: [{ points: 1, text: T("Toplam debiyi q₁ + q₂ olarak bulur.", "Finds the total flow rate as q₁ + q₂.", "Bestimmt den Gesamtvolumenstrom als q₁ + q₂.") }],
            solution: T("Toplam debi q = {q1} + {q2} = {q} L/dk. t = V / q = {V:2} L / ({q} L/dk) ≈ {tt:1} dk.", "Total flow rate q = {q1} + {q2} = {q} L/min. t = V / q = {V:2} L / ({q} L/min) ≈ {tt:1} min.", "Gesamtvolumenstrom q = {q1} + {q2} = {q} L/min. t = V / q = {V:2} L / ({q} L/min) ≈ {tt:1} min.") },
          { text: T("Öğrencinin arkadaşı dolma süresini {if:wf == 1|t = V · q|t = q / V} bağıntısıyla hesaplamayı öneriyor (V: hacim, L; q: iki musluktan birlikte akan toplam debi, L/dk). Bu bağıntının sağ tarafının birimi nedir?",
              "The student's friend suggests calculating the filling time with {if:wf == 1|t = V · q|t = q / V} (V: volume in L; q: total flow rate of both taps together in L/min). What is the unit of the right-hand side of this relation?",
              "Ein Freund der Schülerin schlägt vor, die Füllzeit mit {if:wf == 1|t = V · q|t = q / V} zu berechnen (V: Volumen in L; q: Gesamtvolumenstrom beider Hähne zusammen in L/min). Welche Einheit hat die rechte Seite dieser Beziehung?") }, {},
        ],
      },
    ],
  });

  // ---------- adım adım çözümler ----------
  const gcCat = {
    tr: (j) => flat(`c${j}`, ["gözlemdir (duyularla ya da ölçüm aletiyle doğrudan elde edilen bilgi)", "çıkarımdır (gözleme dayanan yorum ya da açıklama)", "hipotezdir (değişkenler arasındaki ilişki için sınanabilir bir öneri; henüz sınanmadığı için teori değildir)"]),
    en: (j) => flat(`c${j}`, ["an observation (information obtained directly with the senses or a measuring instrument)", "an inference (an interpretation or explanation based on observations)", "a hypothesis (a testable proposal about a relation between variables; it has not been tested, so it is not a theory)"]),
    de: (j) => flat(`c${j}`, ["eine Beobachtung (direkt mit den Sinnen oder einem Messgerät gewonnene Information)", "eine Schlussfolgerung (eine auf Beobachtungen beruhende Deutung oder Erklärung)", "eine Hypothese (ein überprüfbarer Vorschlag über einen Zusammenhang zwischen Variablen; noch nicht geprüft, also keine Theorie)"]),
  };
  const ROM = ["I", "II", "III"];
  const uSI = (u) => flat(u, SU.si);
  const chgWord = {
    tr: (u, n, s) => `{if:${s} > ${n}|artar|{if:${s} < ${n}|azalır|değişmez}}`,
    en: (u, n, s) => `{if:${s} > ${n}|increases|{if:${s} < ${n}|decreases|stays the same}}`,
    de: (u, n, s) => `{if:${s} > ${n}|wird größer|{if:${s} < ${n}|wird kleiner|bleibt gleich}}`,
  };
  const chgLine = (lang, X) => `${X} = {n${X}} ${uTxt("u" + X, lang)} = {s${X}} ${uSI("u" + X)} → ` + chgWord[lang]("u" + X, "n" + X, "s" + X) + ".";
  const meas = (X) => `{${X}1}; {${X}2}; {${X}3}; {${X}4}`;
  QB.solve({
    "fiz9-bilim-damlayan-musluk-litre": {
      tr: [
        "Süre: {gun} gün = {gun} · 24 · 3600 s = {=gun*86400} s.",
        "Damla sayısı: {=gun*86400} s / {t} s = {=gun*86400/t} damla.",
        "Toplam hacim: {=gun*86400/t} · {vd} mm³ = {=gun*86400/t*vd} mm³.",
        "1 L = 1 dm³ ve 1 dm = 100 mm olduğundan 1 L = 100³ mm³ = 1.000.000 mm³. Boşa akan su: {=gun*86400/t*vd} / 1.000.000 = {L:2} L.",
        "(Sık hatalar: mm³'ü 1000'e bölmek — bu mL verir; günü 3600 s ya da 1440 s almak; süreyle bölmek yerine çarpmak.)",
      ],
      en: [
        "Time: {gun} days = {gun} · 24 · 3600 s = {=gun*86400} s.",
        "Number of drops: {=gun*86400} s / {t} s = {=gun*86400/t} drops.",
        "Total volume: {=gun*86400/t} · {vd} mm³ = {=gun*86400/t*vd} mm³.",
        "1 L = 1 dm³ and 1 dm = 100 mm, so 1 L = 100³ mm³ = 1,000,000 mm³. Water wasted: {=gun*86400/t*vd} / 1,000,000 = {L:2} L.",
        "(Common mistakes: dividing mm³ by 1000 — that gives mL; taking a day as 3600 s or 1440 s; multiplying by the interval instead of dividing.)",
      ],
      de: [
        "Zeit: {gun} Tage = {gun} · 24 · 3600 s = {=gun*86400} s.",
        "Anzahl der Tropfen: {=gun*86400} s / {t} s = {=gun*86400/t} Tropfen.",
        "Gesamtvolumen: {=gun*86400/t} · {vd} mm³ = {=gun*86400/t*vd} mm³.",
        "1 L = 1 dm³ und 1 dm = 100 mm, also 1 L = 100³ mm³ = 1.000.000 mm³. Verlorenes Wasser: {=gun*86400/t*vd} / 1.000.000 = {L:2} L.",
        "(Häufige Fehler: mm³ durch 1000 teilen — das ergibt mL; einen Tag als 3600 s oder 1440 s rechnen; mit dem Zeitabstand multiplizieren statt zu teilen.)",
      ],
    },
    "fiz9-bilim-belirsizlik-alan-araligi": {
      tr: [
        "Uzun kenar {=a-da} cm ile {=a+da} cm, kısa kenar {=b-db} cm ile {=b+db} cm arasındadır.",
        "En büyük alan: ({=a+da}) · ({=b+db}) = {=(a+da)*(b+db):4} cm². En küçük alan: ({=a-da}) · ({=b-db}) = {=(a-da)*(b-db):4} cm².",
        "Fark: {=(a+da)*(b+db):4} − {=(a-da)*(b-db):4} = {W:2} cm². (Kısa yol: 2 · (a · Δb + b · Δa) = 2 · ({a} · {db} + {b} · {da}) = {W:2} cm².)",
        "(Sık hatalar: yalnız ± değerini (yarı genişliği, {=a*db+b*da:2} cm²) almak; yalnız belirsizlikleri toplamak; en büyük alandan ölçülen alanı çıkarmak.)",
      ],
      en: [
        "The long side lies between {=a-da} cm and {=a+da} cm, the short side between {=b-db} cm and {=b+db} cm.",
        "Largest area: ({=a+da}) · ({=b+db}) = {=(a+da)*(b+db):4} cm². Smallest area: ({=a-da}) · ({=b-db}) = {=(a-da)*(b-db):4} cm².",
        "Difference: {=(a+da)*(b+db):4} − {=(a-da)*(b-db):4} = {W:2} cm². (Shortcut: 2 · (a · Δb + b · Δa) = 2 · ({a} · {db} + {b} · {da}) = {W:2} cm².)",
        "(Common mistakes: taking only the ± value (half the range, {=a*db+b*da:2} cm²); just adding the uncertainties; subtracting the measured area from the largest area.)",
      ],
      de: [
        "Die lange Seite liegt zwischen {=a-da} cm und {=a+da} cm, die kurze zwischen {=b-db} cm und {=b+db} cm.",
        "Größte Fläche: ({=a+da}) · ({=b+db}) = {=(a+da)*(b+db):4} cm². Kleinste Fläche: ({=a-da}) · ({=b-db}) = {=(a-da)*(b-db):4} cm².",
        "Unterschied: {=(a+da)*(b+db):4} − {=(a-da)*(b-db):4} = {W:2} cm². (Kurzweg: 2 · (a · Δb + b · Δa) = 2 · ({a} · {db} + {b} · {da}) = {W:2} cm².)",
        "(Häufige Fehler: nur den ±-Wert (halbe Spanne, {=a*db+b*da:2} cm²) nehmen; nur die Unsicherheiten addieren; die gemessene Fläche von der größten abziehen.)",
      ],
    },
    "fiz9-bilim-anlamli-basamak-surat": {
      tr: [
        "Anlamlı basamaklar: x = {x} m → 4 anlamlı basamak; t = {t} s → {k} anlamlı basamak.",
        "Hesap makinesiyle: v = x / t = {x} / {t} = {v:6}… m/s.",
        "Çarpma ve bölmede sonuç, en az anlamlı basamaklı veri kadar ({k}) anlamlı basamakla yazılır: v ≈ {A:6} m/s.",
        "(Sık hatalar: tüm basamakları yazmak; daha hassas ölçümün basamak sayısını (4) kullanmak; bir basamak eksik ya da fazla yuvarlamak.)",
      ],
      en: [
        "Significant figures: x = {x} m → 4 significant figures; t = {t} s → {k} significant figures.",
        "With a calculator: v = x / t = {x} / {t} = {v:6}… m/s.",
        "In multiplication and division the result gets as many significant figures as the least precise datum ({k}): v ≈ {A:6} m/s.",
        "(Common mistakes: writing all calculator digits; using the number of figures of the more precise measurement (4); rounding to one figure too few or too many.)",
      ],
      de: [
        "Signifikante Stellen: x = {x} m → 4 signifikante Stellen; t = {t} s → {k} signifikante Stellen.",
        "Mit dem Taschenrechner: v = x / t = {x} / {t} = {v:6}… m/s.",
        "Beim Multiplizieren und Dividieren hat das Ergebnis so viele signifikante Stellen wie der ungenaueste Wert ({k}): v ≈ {A:6} m/s.",
        "(Häufige Fehler: alle Ziffern des Taschenrechners angeben; die Stellenzahl der genaueren Messung (4) verwenden; eine Stelle zu wenig oder zu viel runden.)",
      ],
    },
    "fiz9-bilim-kumpas-verniyer-okuma": {
      tr: [
        "Duyarlık: {N} verniyer bölmesi {=N-1} mm'yi kapladığından bir verniyer bölmesi {=N-1}/{N} mm'dir; ana cetvelin 1 mm'lik bölmesinden 1/{N} = {=1/N} mm kısadır.",
        "Ana cetvel okuması: verniyerin sıfır çizgisinin solundaki son mm çizgisi {M} mm'dir ({=M/10} cm).",
        "Verniyer okuması: ok ile gösterilen {k}. çizgi çakışıyor → {k} · {=1/N} = {=k/N} mm.",
        "Çap = {M} + {=k/N} = {R:2} mm.",
        "(Sık hatalar: verniyeri okumamak; çakışan çizginin ana cetveldeki değerini okumak; sıfır çizgisinin sağındaki mm çizgisini almak; duyarlığı yanlış almak.)",
      ],
      en: [
        "Least count: {N} vernier divisions span {=N-1} mm, so one vernier division is {=N-1}/{N} mm, i.e. 1/{N} = {=1/N} mm shorter than a 1 mm division of the main scale.",
        "Main-scale reading: the last mm line to the left of the vernier zero is {M} mm ({=M/10} cm).",
        "Vernier reading: line number {k} (arrow) lines up → {k} · {=1/N} = {=k/N} mm.",
        "Diameter = {M} + {=k/N} = {R:2} mm.",
        "(Common mistakes: ignoring the vernier; reading the main-scale value at the coinciding line; taking the mm line to the right of the zero; using the wrong least count.)",
      ],
      de: [
        "Ablesegenauigkeit: {N} Noniusteile überdecken {=N-1} mm, ein Noniusteil ist also {=N-1}/{N} mm lang, d. h. 1/{N} = {=1/N} mm kürzer als ein 1-mm-Teil der Hauptskala.",
        "Hauptskala: Der letzte mm-Strich links vom Nonius-Nullstrich liegt bei {M} mm ({=M/10} cm).",
        "Nonius: Der {k}. Strich (Pfeil) stimmt überein → {k} · {=1/N} = {=k/N} mm.",
        "Durchmesser = {M} + {=k/N} = {R:2} mm.",
        "(Häufige Fehler: den Nonius nicht ablesen; den Hauptskalenwert am übereinstimmenden Strich ablesen; den mm-Strich rechts vom Nullstrich nehmen; die Ablesegenauigkeit falsch ansetzen.)",
      ],
    },
    "fiz9-bilim-tel-kutle-grafik-egim": {
      tr: [
        "Grafiğin L = 0'daki değeri kabın kütlesidir: {m0} g. Bu değer tel kütlesine dahil edilmez.",
        "Eğim = Δm / ΔL = ({m1} − {m0}) g / ({Lx} − 0) cm = {=m1-m0} / {Lx} = {lam} g/cm. Bu, telin 1 cm'sinin kütlesidir.",
        "1 m = 100 cm olduğundan telin 1 m'sinin kütlesi {lam} · 100 = {A:2} g, yani {A:2} g/m.",
        "(Sık hatalar: g/cm değerini dönüştürmemek; cm → m için 10 ya da 1000 ile çarpmak; kabın kütlesini çıkarmadan m / L oranını almak: {m1} / {Lx} · 100 = {=m1/Lx*100:2} g/m.)",
      ],
      en: [
        "The value of the graph at L = 0 is the mass of the container: {m0} g. It does not belong to the wire.",
        "Slope = Δm / ΔL = ({m1} − {m0}) g / ({Lx} − 0) cm = {=m1-m0} / {Lx} = {lam} g/cm. This is the mass of 1 cm of wire.",
        "Since 1 m = 100 cm, 1 m of wire has a mass of {lam} · 100 = {A:2} g, i.e. {A:2} g/m.",
        "(Common mistakes: not converting the g/cm value; multiplying by 10 or 1000 for cm → m; taking m / L without removing the container: {m1} / {Lx} · 100 = {=m1/Lx*100:2} g/m.)",
      ],
      de: [
        "Der Wert bei L = 0 ist die Masse des Behälters: {m0} g. Er gehört nicht zum Draht.",
        "Steigung = Δm / ΔL = ({m1} − {m0}) g / ({Lx} − 0) cm = {=m1-m0} / {Lx} = {lam} g/cm. Das ist die Masse von 1 cm Draht.",
        "Wegen 1 m = 100 cm hat 1 m Draht die Masse {lam} · 100 = {A:2} g, also {A:2} g/m.",
        "(Häufige Fehler: den g/cm-Wert nicht umrechnen; für cm → m mit 10 oder 1000 multiplizieren; m / L ohne Abzug des Behälters bilden: {m1} / {Lx} · 100 = {=m1/Lx*100:2} g/m.)",
      ],
    },
    "fiz9-bilim-boyut-analizi-yargi": {
      tr: [
        "I. " + flat("q1", BQwhy.tr) + ". Yargıdaki ifade {if:s1|bununla aynıdır → I doğru|bundan farklıdır → I yanlış}.",
        "II. Sol taraf: " + flat("q2", EQU.map((e) => e[0])) + "; sağ taraf: " + flat("q2", EQU.map((e) => e[1])) + " → bağıntı {if:t2|boyutça tutarlıdır → II doğru|boyutça tutarsızdır → II yanlış}. (½ ve 2 gibi sayıların birimi yoktur.)",
        "III. " + flat("q3", B3why.tr),
      ],
      en: [
        "I. " + flat("q1", BQwhy.en) + ". The expression in the statement {if:s1|is the same → I is true|is different → I is false}.",
        "II. Left side: " + flat("q2", EQU.map((e) => e[0])) + "; right side: " + flat("q2", EQU.map((e) => e[1])) + " → the relation is {if:t2|dimensionally consistent → II is true|dimensionally inconsistent → II is false}. (Numbers such as ½ and 2 have no unit.)",
        "III. " + flat("q3", B3why.en),
      ],
      de: [
        "I. " + flat("q1", BQwhy.de) + ". Der Ausdruck in der Aussage {if:s1|stimmt damit überein → I ist richtig|weicht davon ab → I ist falsch}.",
        "II. Linke Seite: " + flat("q2", EQU.map((e) => e[0])) + "; rechte Seite: " + flat("q2", EQU.map((e) => e[1])) + " → die Beziehung ist {if:t2|dimensionsmäßig stimmig → II ist richtig|dimensionsmäßig nicht stimmig → II ist falsch}. (Zahlen wie ½ und 2 haben keine Einheit.)",
        "III. " + flat("q3", B3why.de),
      ],
    },
    "fiz9-bilim-gozlem-cikarim-hipotez-yargi": {
      tr: [1, 2, 3].map((j) => `${ROM[j - 1]}. “` + flat(`k${j}`, GC.s.tr) + "” " + gcCat.tr(j) + ` → ${ROM[j - 1]}. yargı {if:s${j}|doğru|yanlış}.`),
      en: [1, 2, 3].map((j) => `${ROM[j - 1]}. “` + flat(`k${j}`, GC.s.en) + "” is " + gcCat.en(j) + ` → statement ${ROM[j - 1]} is {if:s${j}|true|false}.`),
      de: [1, 2, 3].map((j) => `${ROM[j - 1]}. „` + flat(`k${j}`, GC.s.de) + "“ ist " + gcCat.de(j) + ` → Aussage ${ROM[j - 1]} ist {if:s${j}|richtig|falsch}.`),
    },
    "fiz9-bilim-kesinlik-dogruluk-siralama": {
      tr: [
        "Kesinlik, ölçümlerin birbirine ne kadar yakın olduğudur (en büyük − en küçük farkı küçükse kesinlik yüksektir). Doğruluk, ölçümlerin ortalamasının gerçek değere ({g0} g) ne kadar yakın olduğudur.",
        "K: " + meas("K") + " → fark {=2*wK/10} g, ortalama {=g0+oK/10} g (gerçek değerden {=abs(oK)/10} g sapma).",
        "L: " + meas("L") + " → fark {=2*wL/10} g, ortalama {=g0+oL/10} g (gerçek değerden {=abs(oL)/10} g sapma).",
        "M: " + meas("M") + " → fark {=2*wM/10} g, ortalama {=g0+oM/10} g (gerçek değerden {=abs(oM)/10} g sapma).",
        "{if:q == 1|Kesinlik: farkı en küçük olan en kesindir.|Doğruluk: ortalaması gerçek değere en yakın olan en doğrudur.} (Sık hata: kesinlik ile doğruluğu karıştırmak.)",
      ],
      en: [
        "Precision is how close the measurements are to each other (a small difference largest − smallest means high precision). Accuracy is how close the mean of the measurements is to the true value ({g0} g).",
        "K: " + meas("K") + " → spread {=2*wK/10} g, mean {=g0+oK/10} g (off by {=abs(oK)/10} g).",
        "L: " + meas("L") + " → spread {=2*wL/10} g, mean {=g0+oL/10} g (off by {=abs(oL)/10} g).",
        "M: " + meas("M") + " → spread {=2*wM/10} g, mean {=g0+oM/10} g (off by {=abs(oM)/10} g).",
        "{if:q == 1|Precision: the smallest spread is the most precise.|Accuracy: the mean closest to the true value is the most accurate.} (Common mistake: confusing precision and accuracy.)",
      ],
      de: [
        "Präzision bedeutet, wie nah die Messwerte beieinander liegen (kleiner Unterschied größter − kleinster Wert = hohe Präzision). Richtigkeit bedeutet, wie nah der Mittelwert am wahren Wert ({g0} g) liegt.",
        "K: " + meas("K") + " → Spannweite {=2*wK/10} g, Mittelwert {=g0+oK/10} g (Abweichung {=abs(oK)/10} g).",
        "L: " + meas("L") + " → Spannweite {=2*wL/10} g, Mittelwert {=g0+oL/10} g (Abweichung {=abs(oL)/10} g).",
        "M: " + meas("M") + " → Spannweite {=2*wM/10} g, Mittelwert {=g0+oM/10} g (Abweichung {=abs(oM)/10} g).",
        "{if:q == 1|Präzision: die kleinste Spannweite ist am präzisesten.|Richtigkeit: der Mittelwert, der dem wahren Wert am nächsten liegt, ist am richtigsten.} (Häufiger Fehler: Präzision und Richtigkeit verwechseln.)",
      ],
    },
    "fiz9-bilim-si-cevirme-sayi-degisim": {
      tr: [
        "Bir değer daha büyük bir birimle yazılırsa sayı küçülür, daha küçük bir birimle yazılırsa sayı büyür; değer zaten SI birimindeyse sayı değişmez. (Sıcaklıkta K = °C + 273.)",
        chgLine("tr", "K"), chgLine("tr", "L"), chgLine("tr", "M"),
      ],
      en: [
        "If a value is written in a larger unit, the number gets smaller; in a smaller unit, the number gets larger; if it is already in the SI unit, the number stays the same. (For temperature, K = °C + 273.)",
        chgLine("en", "K"), chgLine("en", "L"), chgLine("en", "M"),
      ],
      de: [
        "Wird ein Wert in einer größeren Einheit geschrieben, wird die Zahl kleiner, in einer kleineren Einheit größer; steht er schon in der SI-Einheit, bleibt die Zahl gleich. (Temperatur: K = °C + 273.)",
        chgLine("de", "K"), chgLine("de", "L"), chgLine("de", "M"),
      ],
    },
  });
})();
