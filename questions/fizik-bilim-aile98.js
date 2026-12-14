// FİZİK · Fizik Bilimine Giriş (9. sınıf, kolay) — aile-98 (#105): ölçmede yüzde (bağıl) hata ve
// bilimsel gösterimde 10'un kuvveti (büyüklük mertebesi).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile98.js) yeniden hesaplar.
(function () {
  "use strict";
  const T0 = QB.templates.length;
  const { X, FC } = QB.ORTAK;
  const tieYok = (e, k) => "abs(abs(" + k + " * (" + e + ") - floor(" + k + " * (" + e + "))) - 0.5) > 0.000001";

  // Ölçüm kartı: cetvel/terazi yerine sade bir tablo (gerçek değer, ölçülen değer)
  const kartFig = (f, o) => {
    const s = f.svg(340, 150), x0 = 30, w = 280, rh = 34;
    o.satir.forEach((r, i) => {
      const y = 22 + rh * i;
      s.add(f.rect(x0, y, w, rh, i === 0 ? "ghost" : "thin"), f.text(x0 + 10, y + rh / 2, r[0], { a: "start" }), f.text(x0 + w - 10, y + rh / 2, r[1], { a: "end", cls: i === 0 ? "head" : "" }));
    });
    return s;
  };
  const UST = { "-": "⁻", 0: "⁰", 1: "¹", 2: "²", 3: "³", 4: "⁴", 5: "⁵", 6: "⁶", 7: "⁷", 8: "⁸", 9: "⁹" };
  const ust = (n) => "10" + String(n).split("").map((c) => UST[c]).join("");
  // Sayı ekseni: 10^n basamakları ve bir ok
  const usFig = (f, o) => {
    const s = f.svg(340, 120), x0 = 30, x1 = 310, y = 70;
    s.add(f.arrow(x0, y, x1 + 10, y));
    const n0 = o.n0, n1 = o.n1, dx = (x1 - x0 - 20) / (n1 - n0);
    for (let n = n0; n <= n1; n++) { const x = x0 + 10 + (n - n0) * dx; s.add(f.line(x, y - 6, x, y + 6, "thin"), f.text(x, y + 20, ust(n), { size: 12, cls: "mut" })); }
    if (o.isaret != null) { const x = x0 + 10 + (o.isaret - n0) * dx; s.add(f.arrow(x, y - 40, x, y - 10, "acc"), f.text(x, y - 48, o.et, { size: 12 })); }
    return s;
  };

  // ---------- Aile "bilim-yuzde-hata" (9 | bilim | kolay) ----------
  QB.add({
    id: "fiz9-bilim-yuzde-hata-kolay", subject: "fizik", topic: "bilim", grade: 9, level: 1,
    aile: "bilim-yuzde-hata",
    unit: "%", decimals: 1,
    scenarios: [
      { // k1 ölçülen ve gerçek değerden yüzde hata
        vars: { g: { values: [40, 50, 80, 120, 200, 250] }, e: { values: [1, 2, 3, 4, 5] }, yon: { values: [1, -1] }, m: "g + yon * e" },
        where: [tieYok("e / g * 100", 10)],
        answer: "abs(m - g) / g * 100",
        distractors: ["abs(m - g) / m * 100", "abs(m - g)", "m / g * 100", "abs(m - g) / g * 10"],
        figure: (v, f) => kartFig(f, { satir: [[FC(f, "kütle", "mass", "Masse"), ""], [FC(f, "gerçek değer", "true value", "wahrer Wert"), v.g + " g"], [FC(f, "ölçülen değer", "measured value", "Messwert"), v.m + " g"]] }),
        text: X((w) => w("Gerçek kütlesi {g} g olan bir ayar kütlesi bir terazide {m} g olarak ölçülüyor. Bu ölçümün yüzde hatası kaçtır?",
          "A reference mass whose true mass is {g} g is measured as {m} g on a balance. What is the percentage error of this measurement?",
          "Ein Eichgewicht mit der wahren Masse {g} g wird auf einer Waage mit {m} g gemessen. Wie groß ist der prozentuale Fehler dieser Messung?")),
        steps: X((w) => [
          w("Mutlak hata = |{m} − {g}| = {e} g.", "Absolute error = |{m} − {g}| = {e} g.", "Absoluter Fehler = |{m} − {g}| = {e} g."),
          w("Yüzde hata = {e}/{g}·100 = %{=e/g*100:1}.", "Percentage error = {e}/{g}·100 = {=e/g*100:1}%.", "Prozentualer Fehler = {e}/{g}·100 = {=e/g*100:1} %.")]),
      },
      { // k2 yüzde hatadan ölçülen değer
        vars: { g: { values: [20, 40, 50, 80, 120] }, p: { values: [2, 4, 5, 8, 10] } },
        answer: "g * (1 + p / 100)", unit: "cm",
        distractors: ["g * (1 - p / 100)", "g + p", "g * p / 100", "g * (1 + p / 10)"],
        figure: (v, f) => kartFig(f, { satir: [[FC(f, "uzunluk", "length", "Länge"), ""], [FC(f, "gerçek değer", "true value", "wahrer Wert"), v.g + " cm"], [FC(f, "yüzde hata", "percentage error", "prozentualer Fehler"), "%" + v.p]] }),
        text: X((w) => w("Bir öğrenci gerçek uzunluğu {g} cm olan bir çubuğu, ölçüm aletinin ayarı bozuk olduğu için gerçek değerden büyük ölçüyor. Ölçümün yüzde hatası {p} olduğuna göre öğrencinin bulduğu değer kaç cm'dir?",
          "A student measures a rod whose true length is {g} cm and, because the instrument is out of adjustment, gets a value larger than the true one. If the percentage error is {p}%, what value in cm did the student find?",
          "Ein Schüler misst einen Stab mit der wahren Länge {g} cm und erhält, weil das Gerät verstellt ist, einen zu großen Wert. Der prozentuale Fehler beträgt {p} %. Welchen Wert in cm hat der Schüler gemessen?")),
        steps: X((w) => [
          w("Mutlak hata = {g}·{p}/100 = {=g*p/100} cm.", "Absolute error = {g}·{p}/100 = {=g*p/100} cm.", "Absoluter Fehler = {g}·{p}/100 = {=g*p/100} cm."),
          w("Ölçülen değer gerçekten büyük olduğu için {g} + {=g*p/100} = {=g*(1+p/100):1} cm.", "The measured value is larger than the true one: {g} + {=g*p/100} = {=g*(1+p/100):1} cm.", "Der Messwert ist größer als der wahre: {g} + {=g*p/100} = {=g*(1+p/100):1} cm.")]),
      },
      { // k3 mutlak hata ve yüzde hatadan gerçek değer
        vars: { e: { values: [0.5, 1, 1.5, 2, 3] }, p: { values: [1, 2, 4, 5] } },
        answer: "e * 100 / p", unit: "s",
        distractors: ["e * p / 100", "e * p", "e / p", "e * 10 / p"],
        figure: (v, f) => kartFig(f, { satir: [[FC(f, "süre", "time", "Zeit"), ""], [FC(f, "mutlak hata", "absolute error", "absoluter Fehler"), f.n(v.e) + " s"], [FC(f, "yüzde hata", "percentage error", "prozentualer Fehler"), "%" + v.p]] }),
        text: X((w) => w("Bir koşucunun süresini elle tutan hakemin ölçümündeki mutlak hata {e} s, yüzde hata ise {p} olarak hesaplanıyor. Koşunun gerçek süresi kaç s'dir?",
          "A referee times a runner by hand; the absolute error of the measurement is {e} s and the percentage error is {p}%. What is the true time of the run, in s?",
          "Ein Kampfrichter stoppt einen Läufer von Hand; der absolute Fehler beträgt {e} s und der prozentuale Fehler {p} %. Wie lang ist die wahre Laufzeit in s?")),
        steps: X((w) => [
          w("Yüzde hata = mutlak hata / gerçek değer · 100.", "Percentage error = absolute error / true value · 100.", "Prozentualer Fehler = absoluter Fehler / wahrer Wert · 100."),
          w("Gerçek değer = {e}·100/{p} = {=e*100/p:1} s.", "True value = {e}·100/{p} = {=e*100/p:1} s.", "Wahrer Wert = {e}·100/{p} = {=e*100/p:1} s.")]),
      },
      { // k4 ölçüm belirsizliğinin yüzdesi
        vars: { x: { values: [12.5, 20, 25, 40, 50] }, dx: { values: [0.1, 0.2, 0.5] } },
        where: [tieYok("dx / x * 100", 10)],
        answer: "dx / x * 100",
        distractors: ["x / dx", "dx * 100", "dx / x * 10", "2 * dx / x * 100"],
        figure: (v, f) => kartFig(f, { satir: [[FC(f, "sonuç", "result", "Ergebnis"), ""], [FC(f, "ölçülen değer", "measured value", "Messwert"), f.n(v.x) + " cm"], [FC(f, "belirsizlik", "uncertainty", "Unsicherheit"), "± " + f.n(v.dx) + " cm"]] }),
        text: X((w) => w("Bir defterin eni ({x} ± {dx}) cm olarak ölçülüyor. Bu ölçümün yüzde belirsizliği (bağıl belirsizliği) kaçtır?",
          "The width of a notebook is measured as ({x} ± {dx}) cm. What is the percentage (relative) uncertainty of this measurement?",
          "Die Breite eines Heftes wird als ({x} ± {dx}) cm gemessen. Wie groß ist die prozentuale (relative) Unsicherheit dieser Messung?")),
        steps: X((w) => [
          w("Yüzde belirsizlik = belirsizlik / ölçülen değer · 100.", "Percentage uncertainty = uncertainty / measured value · 100.", "Prozentuale Unsicherheit = Unsicherheit / Messwert · 100."),
          w("{dx}/{x}·100 = %{=dx/x*100:1}.", "{dx}/{x}·100 = {=dx/x*100:1}%.", "{dx}/{x}·100 = {=dx/x*100:1} %.")]),
      },
      { // k5 sıfır ayarı bozuk tartı
        vars: { o: { values: [0.2, 0.4, 0.5, 0.8] }, gk: { values: [4, 5, 8, 10, 16] }, r: "gk + o" },
        where: [tieYok("o / gk * 100", 10)],
        answer: "o / gk * 100",
        distractors: ["o / r * 100", "o * 100", "r / gk * 100", "o / gk * 10"],
        figure: (v, f) => kartFig(f, { satir: [[FC(f, "tartı", "scale", "Waage"), ""], [FC(f, "boşken gösterge", "empty reading", "Anzeige leer"), f.n(v.o) + " kg"], [FC(f, "torba ile gösterge", "reading with bag", "Anzeige mit Sack"), f.n(v.r) + " kg"]] }),
        text: X((w) => w("Bir manavın tartısı üzerinde hiçbir şey yokken {o} kg göstermektedir. Bir patates torbası tartıya konulunca gösterge {r} kg oluyor. Torbanın kütlesi bu tartıyla okunduğu gibi kabul edilirse yapılan yüzde hata kaçtır?",
          "A greengrocer's scale reads {o} kg with nothing on it. When a bag of potatoes is placed on it, the reading becomes {r} kg. If the bag's mass is taken as read, what is the percentage error?",
          "Die Waage eines Gemüsehändlers zeigt ohne Last {o} kg an. Mit einem Kartoffelsack zeigt sie {r} kg. Wie groß ist der prozentuale Fehler, wenn man die Masse des Sacks so abliest?")),
        steps: X((w) => [
          w("Gerçek kütle = {r} − {o} = {gk} kg; mutlak hata = {o} kg (sıfır hatası).", "True mass = {r} − {o} = {gk} kg; absolute error = {o} kg (zero error).", "Wahre Masse = {r} − {o} = {gk} kg; absoluter Fehler = {o} kg (Nullpunktfehler)."),
          w("Yüzde hata = {o}/{gk}·100 = %{=o/gk*100:1}.", "Percentage error = {o}/{gk}·100 = {=o/gk*100:1}%.", "Prozentualer Fehler = {o}/{gk}·100 = {=o/gk*100:1} %.")]),
      },
    ],
  });

  // ---------- Aile "bilim-bilimsel-gosterim-us" (9 | bilim | kolay) ----------
  // Cevap: a×10ⁿ biçiminde (1 ≤ a < 10) n üssü
  const bas = (m) => "if(" + m + " >= 1000, 3, if(" + m + " >= 100, 2, if(" + m + " >= 10, 1, 0)))";
  QB.add({
    id: "fiz9-bilim-bilimsel-gosterim-us-kolay", subject: "fizik", topic: "bilim", grade: 9, level: 1,
    aile: "bilim-bilimsel-gosterim-us",
    unit: "", decimals: 0,
    scenarios: [
      { // k1 mikrometreden metreye
        vars: { m: { values: [3, 7, 25, 45, 120, 360] } },
        answer: bas("m") + " - 6",
        distractors: [bas("m") + " + 6", "-6", bas("m") + " - 3", bas("m") + " - 5"],
        figure: (v, f) => usFig(f, { n0: -7, n1: -2, isaret: null }),
        text: X((w) => w("Bir bakterinin boyu {m} µm (mikrometre) olarak ölçülüyor. Bu uzunluk metre cinsinden a × 10<sup>n</sup> m (1 ≤ a < 10) biçiminde yazılırsa n kaç olur?",
          "The length of a bacterium is measured as {m} µm (micrometres). If this length is written in metres as a × 10<sup>n</sup> m (1 ≤ a < 10), what is n?",
          "Die Länge eines Bakteriums wird zu {m} µm (Mikrometer) gemessen. Schreibt man diese Länge in Metern als a × 10<sup>n</sup> m (1 ≤ a < 10), wie groß ist n?")),
        steps: X((w) => [
          w("1 µm = 10<sup>−6</sup> m olduğundan {m} µm = {m} × 10<sup>−6</sup> m.", "Since 1 µm = 10<sup>−6</sup> m, {m} µm = {m} × 10<sup>−6</sup> m.", "Da 1 µm = 10<sup>−6</sup> m, gilt {m} µm = {m} × 10<sup>−6</sup> m."),
          w("Katsayıyı 1 ile 10 arasına getirmek için {m} = a × 10<sup>{=" + bas("m") + "}</sup> yazılır; n = {=" + bas("m") + "} − 6 = {=" + bas("m") + " - 6}.", "To bring the coefficient between 1 and 10, {m} = a × 10<sup>{=" + bas("m") + "}</sup>; n = {=" + bas("m") + "} − 6 = {=" + bas("m") + " - 6}.", "Um den Faktor zwischen 1 und 10 zu bringen, schreibt man {m} = a × 10<sup>{=" + bas("m") + "}</sup>; n = {=" + bas("m") + "} − 6 = {=" + bas("m") + " - 6}.")]),
      },
      { // k2 kilometreden milimetreye
        vars: { m: { values: [2, 5, 12, 40, 150, 384] } },
        answer: bas("m") + " + 6",
        distractors: [bas("m") + " + 3", bas("m") + " + 5", "6", bas("m") + " - 6"],
        figure: (v, f) => usFig(f, { n0: 4, n1: 9, isaret: null }),
        text: X((w) => w("İki kent arasındaki karayolu {m} km uzunluğundadır. Bu uzunluk milimetre cinsinden a × 10<sup>n</sup> mm (1 ≤ a < 10) biçiminde yazılırsa n kaç olur?",
          "The road between two towns is {m} km long. If this length is written in millimetres as a × 10<sup>n</sup> mm (1 ≤ a < 10), what is n?",
          "Die Straße zwischen zwei Städten ist {m} km lang. Schreibt man diese Länge in Millimetern als a × 10<sup>n</sup> mm (1 ≤ a < 10), wie groß ist n?")),
        steps: X((w) => [
          w("1 km = 10<sup>3</sup> m = 10<sup>6</sup> mm, yani {m} km = {m} × 10<sup>6</sup> mm.", "1 km = 10<sup>3</sup> m = 10<sup>6</sup> mm, so {m} km = {m} × 10<sup>6</sup> mm.", "1 km = 10<sup>3</sup> m = 10<sup>6</sup> mm, also {m} km = {m} × 10<sup>6</sup> mm."),
          w("{m} = a × 10<sup>{=" + bas("m") + "}</sup> olduğundan n = {=" + bas("m") + "} + 6 = {=" + bas("m") + " + 6}.", "Since {m} = a × 10<sup>{=" + bas("m") + "}</sup>, n = {=" + bas("m") + "} + 6 = {=" + bas("m") + " + 6}.", "Da {m} = a × 10<sup>{=" + bas("m") + "}</sup>, ist n = {=" + bas("m") + "} + 6 = {=" + bas("m") + " + 6}.")]),
      },
      { // k3 bölme: ışığın yol alma süresi
        vars: { a: { values: [6, 7.5, 9] }, p: { values: [9, 10, 11, 12] } },
        answer: "p - 8",
        distractors: ["p + 8", "p - 7", "8 - p", "p"],
        figure: (v, f) => usFig(f, { n0: 0, n1: 5, isaret: v.p - 8, et: "t" }),
        text: X((w) => w("Işık boşlukta 3 × 10<sup>8</sup> m/s hızla yayılır. Bir uzay aracı ile Dünya arasındaki uzaklık {a} × 10<sup>{p}</sup> m'dir. Aracın gönderdiği ışık sinyalinin Dünya'ya ulaşma süresi a × 10<sup>n</sup> s (1 ≤ a < 10) biçiminde yazılırsa n kaç olur?",
          "Light travels in vacuum at 3 × 10<sup>8</sup> m/s. The distance between a spacecraft and the Earth is {a} × 10<sup>{p}</sup> m. If the time for a light signal from the craft to reach the Earth is written as a × 10<sup>n</sup> s (1 ≤ a < 10), what is n?",
          "Licht breitet sich im Vakuum mit 3 × 10<sup>8</sup> m/s aus. Ein Raumschiff ist {a} × 10<sup>{p}</sup> m von der Erde entfernt. Schreibt man die Laufzeit eines Lichtsignals vom Raumschiff zur Erde als a × 10<sup>n</sup> s (1 ≤ a < 10), wie groß ist n?")),
        steps: X((w) => [
          w("t = uzaklık / hız = ({a}/3) × 10<sup>{p}−8</sup> s = {=a/3} × 10<sup>{=p-8}</sup> s.", "t = distance / speed = ({a}/3) × 10<sup>{p}−8</sup> s = {=a/3} × 10<sup>{=p-8}</sup> s.", "t = Abstand / Geschwindigkeit = ({a}/3) × 10<sup>{p}−8</sup> s = {=a/3} × 10<sup>{=p-8}</sup> s."),
          w("Katsayı 1 ile 10 arasında olduğundan n = {=p-8}.", "The coefficient is between 1 and 10, so n = {=p-8}.", "Der Faktor liegt zwischen 1 und 10, also n = {=p-8}.")]),
      },
      { // k4 çarpma: toplam kütle
        vars: { a: { values: [2, 3] }, p: { values: [4, 5, 6] }, b: { values: [1.5, 2, 3] }, q: { values: [6, 7, 8, 9] } },
        where: ["a * b < 10"],
        answer: "q - p",
        distractors: ["q + p", "p - q", "q - p - 1", "q"],
        figure: (v, f) => usFig(f, { n0: 0, n1: 6, isaret: v.q - v.p, et: "m" }),
        text: X((w) => w("Bir kum tanesinin kilogram cinsinden ortalama kütlesi {a} × 10<sup>−{p}</sup> olarak ölçülüyor. Bir kum yığınında yaklaşık {b} × 10<sup>{q}</sup> tane kum bulunduğuna göre yığının kütlesi a × 10<sup>n</sup> kg (1 ≤ a < 10) biçiminde yazılırsa n kaç olur?",
          "The average mass of a grain of sand, in kilograms, is measured as {a} × 10<sup>−{p}</sup>. A sand pile contains about {b} × 10<sup>{q}</sup> grains. If the mass of the pile is written as a × 10<sup>n</sup> kg (1 ≤ a < 10), what is n?",
          "Die mittlere Masse eines Sandkorns beträgt in Kilogramm gemessen {a} × 10<sup>−{p}</sup>. Ein Sandhaufen enthält etwa {b} × 10<sup>{q}</sup> Körner. Schreibt man die Masse des Haufens als a × 10<sup>n</sup> kg (1 ≤ a < 10), wie groß ist n?")),
        steps: X((w) => [
          w("Toplam kütle = ({a}·{b}) × 10<sup>{q}−{p}</sup> kg = {=a*b} × 10<sup>{=q-p}</sup> kg.", "Total mass = ({a}·{b}) × 10<sup>{q}−{p}</sup> kg = {=a*b} × 10<sup>{=q-p}</sup> kg.", "Gesamtmasse = ({a}·{b}) × 10<sup>{q}−{p}</sup> kg = {=a*b} × 10<sup>{=q-p}</sup> kg."),
          w("{=a*b} sayısı 1 ile 10 arasında olduğundan n = {=q-p}.", "{=a*b} lies between 1 and 10, so n = {=q-p}.", "{=a*b} liegt zwischen 1 und 10, also n = {=q-p}.")]),
      },
      { // k5 büyük sayıdan mertebe
        vars: { gun: { values: [2, 5, 10, 30, 100] } },
        answer: bas("gun * 86400 / 10000") + " + 4",
        distractors: [bas("gun * 86400 / 10000") + " + 3", bas("gun * 86400 / 10000") + " + 5", "5", "4"],
        figure: (v, f) => usFig(f, { n0: 3, n1: 9, isaret: null }),
        text: X((w) => w("Bir gün 86 400 s'dir. {gun} günlük süre saniye cinsinden a × 10<sup>n</sup> s (1 ≤ a < 10) biçiminde yazılırsa n kaç olur?",
          "One day is 86 400 s. If a time of {gun} days is written in seconds as a × 10<sup>n</sup> s (1 ≤ a < 10), what is n?",
          "Ein Tag hat 86 400 s. Schreibt man eine Zeit von {gun} Tagen in Sekunden als a × 10<sup>n</sup> s (1 ≤ a < 10), wie groß ist n?")),
        steps: X((w) => [
          w("{gun} gün = {gun}·86 400 = {=gun*86400} s.", "{gun} days = {gun}·86 400 = {=gun*86400} s.", "{gun} Tage = {gun}·86 400 = {=gun*86400} s."),
          w("Bu sayının virgülü, katsayı 1 ile 10 arasında kalacak biçimde {=" + bas("gun * 86400 / 10000") + " + 4} basamak sola kaydırılır: n = {=" + bas("gun * 86400 / 10000") + " + 4}.", "Move the decimal point {=" + bas("gun * 86400 / 10000") + " + 4} places left so that the coefficient is between 1 and 10: n = {=" + bas("gun * 86400 / 10000") + " + 4}.", "Das Komma wird um {=" + bas("gun * 86400 / 10000") + " + 4} Stellen nach links verschoben, damit der Faktor zwischen 1 und 10 liegt: n = {=" + bas("gun * 86400 / 10000") + " + 4}.")]),
      },
    ],
  });

  QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
})();
