// MATEMATİK · Maarif 11. sınıf — Trigonometrik fonksiyonlar (MAT.11.3.1, MAT.11.3.2) ile üstel ve logaritmik fonksiyonların
// nitel özellikleri, denklem ve eşitsizlikleri (MAT.11.3.3–MAT.11.3.6) (#224). AYT (grade 11).
// Her kalıp kendi ailesidir; 5 kurgu. Maarif sınıfı questions/_mufredat-matematik.js'te (11).
// Açılar derece ile verilir (şablon ifadeleri derecedir); radyan karşılığı metinde yazılır.
// Tüm metinler bu proje için özgün olarak yazılmıştır. Cevaplar kodla hesaplanır;
// tools/solvers-matematik-11-trig-ustel.js bağımsız olarak (fonksiyonu sık örnekleyip tepe/dip ve tekrar noktalarını bularak,
// denklemleri aralıkta tarayarak, eşitsizlikleri tam sayıları tek tek deneyerek) yeniden hesaplar.
(function () {
  "use strict";
  const T = (tr, en, de) => ({ tr, en, de });
  const sekilli = (fg) => (t) => { if (fg) { t.figure = fg[0] || undefined; (t.scenarios || []).forEach((sc, i) => { if (i > 0) sc.figure = fg[i] || undefined; }); } return t; };
  const add = (topic, fg) => (t) => QB.add(sekilli(fg)({ subject: "matematik", topic, grade: 11, celdiriciIsaret: true, ...t }));
  const distinct = (exprs) => {
    const out = [];
    for (let i = 0; i < exprs.length; i++)
      for (let j = i + 1; j < exprs.length; j++) out.push(`round(1000000 * (${exprs[i]})) != round(1000000 * (${exprs[j]}))`);
    return out;
  };
  const ANS = ["x", "d1", "d2", "d3", "d4"];
  const D = { answer: "x", unit: "", distractors: ["d1", "d2", "d3", "d4"] };
  const DER = { ...D, unit: "°" };
  const rad = (d) => (d * Math.PI) / 180;

  // Fonksiyon grafiği: x ekseni derece (0 → xmax), fn(x) değeri; xt: x işaretleri (derece), yt: y işaretleri.
  // Şeklin yazıları yalnız eksen değerleridir; soruda istenen büyüklük şekilde yazılmaz.
  const grafik = (f, fn, xmax, ymin, ymax, xt, yt, ad, fx, ex) => {
    const s = f.svg(330, 200, ad), pts = [];
    for (let i = 0; i <= 240; i++) { const t = (xmax * i) / 240; pts.push([t, fn(t)]); }
    s.add(f.graph({ x: 46, y: 24, w: 240, h: 150, xmax, ymin, ymax, pts, xticks: xt, yticks: yt, fx: fx || ((t) => f.n(t) + "°"), fy: (v) => f.n(v), xLabel: (ex && ex.x) || "x", yLabel: (ex && ex.y) || "y" }));
    return s;
  };

  // ======================= 1) Kolay: trigonometrik fonksiyonun periyodu =======================
  add("mat-trigonometri", [
    null, null, null,
    (v, f) => grafik(f, (t) => v.A * Math.sin(rad(v.m * t)), 2 * v.P, -v.A - 1, v.A + 1, [v.P / 2, v.P, (3 * v.P) / 2, 2 * v.P], [v.A, -v.A], "y = a·sin(mx)"),
    null,
  ])({
    id: "mat-11-trig-periyot", level: 1,
    vars: { m: { values: [2, 3, 4, 5, 6, 8, 9, 10, 12] }, k: { min: 2, max: 5 }, r: { values: [10, 20, 30, 45, 60] }, s: { min: -4, max: 4 },
      x: "360 / m", d1: "360 * m", d2: "180 / m", d3: "360", d4: "360 / m + r" },
    where: ["s != 0", ...distinct(ANS)],
    ...DER,
    text: T(
      "g(x) = {k} · sin({m}x + {r}°) {if:s>0|+ {s}|− {=0-s}} fonksiyonunun esas periyodu kaç derecedir?",
      "What is the fundamental period, in degrees, of g(x) = {k} · sin({m}x + {r}°) {if:s>0|+ {s}|− {=0-s}}?",
      "Wie viel Grad beträgt die Grundperiode von g(x) = {k} · sin({m}x + {r}°) {if:s>0|+ {s}|− {=0-s}}?"),
    steps: {
      tr: ["sin x'in esas periyodu 360°'dir (2π radyan).", "g(x) = k · sin(mx + r) + s biçiminde periyot 360° / |m| olur; k, r ve s periyodu değiştirmez.", "360° / {m} = {x}°. (Sık hata: 360° ile {m} sayısını çarpmak.)"],
      en: ["The fundamental period of sin x is 360° (2π radians).", "For g(x) = k · sin(mx + r) + s the period is 360° / |m|; k, r and s do not change it.", "360° / {m} = {x}°. (Common mistake: multiplying 360° by {m}.)"],
      de: ["Die Grundperiode von sin x ist 360° (2π im Bogenmaß).", "Für g(x) = k · sin(mx + r) + s ist die Periode 360° / |m|; k, r und s ändern sie nicht.", "360° / {m} = {x}°. (Häufiger Fehler: 360° mit {m} multiplizieren.)"],
    },
    // Kurgular: sinüslü fonksiyon, kosinüslü fonksiyon (radyanla yazılmış), tanjantlı fonksiyon (periyot 180°),
    // grafikten periyodu okuyup m katsayısını bulma (ters soru), dönme dolapta yüksekliğin tekrar süresi
    scenarios: [
      {},
      { vars: { m: { values: [2, 3, 4, 6] }, k: { min: 2, max: 6 },
          x: "360 / m", d1: "180 / m", d2: "360 * m", d3: "720 / m", d4: "360 / k" },
        where: ["m != k", ...distinct(ANS)],
        ...DER,
        text: T(
          "f(x) = {k} · cos({m}x − π/3) fonksiyonunun esas periyodu kaç derecedir? (π radyan = 180°)",
          "What is the fundamental period, in degrees, of f(x) = {k} · cos({m}x − π/3)? (π radians = 180°)",
          "Wie viel Grad beträgt die Grundperiode von f(x) = {k} · cos({m}x − π/3)? (π im Bogenmaß = 180°)"),
        steps: {
          tr: ["cos x'in esas periyodu 2π radyandır, yani 360°.", "Periyot 2π / {m} radyan = 360° / {m}; öteleme (π/3) ve {k} katsayısı periyodu değiştirmez.", "= {x}°. (Sık hata: genliği, {k} sayısını, periyoda katmak.)"],
          en: ["The fundamental period of cos x is 2π radians, i.e. 360°.", "The period is 2π / {m} radians = 360° / {m}; the shift (π/3) and the factor {k} do not change it.", "= {x}°. (Common mistake: letting the amplitude {k} change the period.)"],
          de: ["Die Grundperiode von cos x ist 2π, also 360°.", "Die Periode ist 2π / {m} = 360° / {m}; die Verschiebung (π/3) und der Faktor {k} ändern sie nicht.", "= {x}°. (Häufiger Fehler: die Amplitude {k} in die Periode einrechnen.)"],
        } },
      { vars: { m: { values: [2, 3, 4, 5, 6, 9] }, s: { min: 1, max: 6 },
          x: "180 / m", d1: "360 / m", d2: "180 * m", d3: "180", d4: "90 / m" },
        where: [...distinct(ANS)],
        ...DER,
        text: T(
          "h(x) = tan({m}x) + {s} fonksiyonunun esas periyodu kaç derecedir?",
          "What is the fundamental period, in degrees, of h(x) = tan({m}x) + {s}?",
          "Wie viel Grad beträgt die Grundperiode von h(x) = tan({m}x) + {s}?"),
        steps: {
          tr: ["tan x'in esas periyodu 180°'dir (π radyan); sinüs ve kosinüsten farklıdır.", "tan({m}x) için periyot 180° / {m}.", "= {x}°. (Sık hata: tanjantın periyodunu da 360° almak.)"],
          en: ["The fundamental period of tan x is 180° (π radians), unlike sine and cosine.", "For tan({m}x) the period is 180° / {m}.", "= {x}°. (Common mistake: also taking 360° for tangent.)"],
          de: ["Die Grundperiode von tan x ist 180° (π), anders als bei Sinus und Kosinus.", "Für tan({m}x) ist die Periode 180° / {m}.", "= {x}°. (Häufiger Fehler: auch beim Tangens 360° nehmen.)"],
        } },
      { vars: { m: { values: [2, 3, 4, 6] }, A: { min: 2, max: 4 }, P: "360 / m",
          x: "m", d1: "P", d2: "1 / m", d3: "m * 2", d4: "A" },
        where: ["A != m", "A != 2 * m", ...distinct(ANS)],
        ...D, kesir: true,
        text: T(
          "Şekilde g(x) = {A} · sin(mx) fonksiyonunun grafiği verilmiştir. Grafiğe göre m pozitif sayısı kaçtır?",
          "The figure shows the graph of g(x) = {A} · sin(mx). Using the graph, what is the positive number m?",
          "Die Abbildung zeigt den Graphen von g(x) = {A} · sin(mx). Wie groß ist laut Graph die positive Zahl m?"),
        steps: {
          tr: ["Grafik her {P}°'de bir kendini tekrar eder; esas periyot {P}°.", "Periyot 360° / m olduğundan 360° / m = {P}°.", "m = 360 / {P} = {x}. (Sık hata: periyodun kendisini m sanmak.)"],
          en: ["The graph repeats every {P}°; the fundamental period is {P}°.", "The period is 360° / m, so 360° / m = {P}°.", "m = 360 / {P} = {x}. (Common mistake: taking the period itself as m.)"],
          de: ["Der Graph wiederholt sich alle {P}°; die Grundperiode ist {P}°.", "Die Periode ist 360° / m, also 360° / m = {P}°.", "m = 360 / {P} = {x}. (Häufiger Fehler: die Periode selbst für m halten.)"],
        } },
      { vars: { m: { values: [12, 15, 18, 20, 24, 30, 36] }, H: { values: [20, 30, 40, 50] },
          x: "360 / m", d1: "180 / m", d2: "m", d3: "360 / m * 2", d4: "H / 2" },
        where: [...distinct(ANS)],
        ...D, unit: T("dk", "min", "min"),
        text: T(
          "Çapı {H} m olan bir dönme dolapta bir kabinin yerden yüksekliği t dakika sonra h(t) = {=H/2+2} − {=H/2} · cos({m}t) metredir (açı derece). Kabin aynı yüksekliğe ve aynı hareket yönüne kaç dakikada bir döner?",
          "On a Ferris wheel of diameter {H} m, the height of a cabin above the ground after t minutes is h(t) = {=H/2+2} − {=H/2} · cos({m}t) metres (angle in degrees). Every how many minutes does the cabin return to the same height moving in the same direction?",
          "Bei einem Riesenrad mit {H} m Durchmesser ist die Höhe einer Kabine nach t Minuten h(t) = {=H/2+2} − {=H/2} · cos({m}t) Meter (Winkel in Grad). Alle wie viele Minuten kehrt die Kabine in gleicher Höhe und Bewegungsrichtung zurück?"),
        steps: {
          tr: ["Aynı yükseklik ve yön, fonksiyonun bir periyot sonra tekrar etmesidir.", "cos({m}t) için periyot 360 / {m}.", "= {x} dk; bu, dolabın bir tam tur süresidir. (Sık hata: çapı ya da m sayısını süre sanmak.)"],
          en: ["The same height and direction means the function repeats after one period.", "For cos({m}t) the period is 360 / {m}.", "= {x} min; this is the time for one full turn. (Common mistake: taking the diameter or m as the time.)"],
          de: ["Gleiche Höhe und Richtung heißt: Die Funktion wiederholt sich nach einer Periode.", "Für cos({m}t) ist die Periode 360 / {m}.", "= {x} min; das ist die Zeit für eine volle Umdrehung. (Häufiger Fehler: Durchmesser oder m für die Zeit halten.)"],
        } },
    ],
  });

  // ======================= 2) Orta: en büyük ve en küçük değer, görüntü kümesi =======================
  add("mat-trigonometri", [
    null, null, null, null,
    (v, f) => grafik(f, (t) => v.o + v.g * Math.sin(rad(30 * t)), 24, 0, v.o + v.g + 1, [6, 12, 18, 24], [v.o, v.o + v.g], "d(t)", (t) => f.n(t), { x: "t", y: "d" }),
  ])({
    id: "mat-11-trig-maks-min", level: 2,
    vars: { k: { min: 2, max: 7 }, s: { min: -5, max: 6 }, m: { values: [2, 3, 4] },
      x: "k + s", d1: "s - k", d2: "k", d3: "k * s", d4: "k + s + 1" },
    where: ["s != 0", ...distinct(ANS)],
    ...D,
    text: T(
      "g(x) = {k} · sin({m}x) {if:s>0|+ {s}|− {=0-s}} fonksiyonunun alabileceği en büyük değer kaçtır?",
      "What is the greatest value that g(x) = {k} · sin({m}x) {if:s>0|+ {s}|− {=0-s}} can take?",
      "Welchen größten Wert kann g(x) = {k} · sin({m}x) {if:s>0|+ {s}|− {=0-s}} annehmen?"),
    steps: {
      tr: ["Her x için −1 ≤ sin({m}x) ≤ 1.", "{k} ile çarpılınca −{k} ≤ {k} · sin({m}x) ≤ {k}; {s} eklenince {=s-k} ≤ g(x) ≤ {=k+s}.", "En büyük değer {x}. (Sık hata: m katsayısının değeri değiştirdiğini sanmak.)"],
      en: ["For every x, −1 ≤ sin({m}x) ≤ 1.", "Multiplying by {k}: −{k} ≤ {k} · sin({m}x) ≤ {k}; adding {s}: {=s-k} ≤ g(x) ≤ {=k+s}.", "The greatest value is {x}. (Common mistake: thinking the factor m changes the values.)"],
      de: ["Für jedes x gilt −1 ≤ sin({m}x) ≤ 1.", "Mal {k}: −{k} ≤ {k} · sin({m}x) ≤ {k}; plus {s}: {=s-k} ≤ g(x) ≤ {=k+s}.", "Der größte Wert ist {x}. (Häufiger Fehler: glauben, der Faktor m ändere die Werte.)"],
    },
    // Kurgular: en büyük değer, negatif katsayıda en küçük değer, görüntü kümesindeki tam sayılar,
    // kare alınan sinüs (0 ile 1 arası), limanda su derinliği grafiği (en sığ an)
    scenarios: [
      {},
      { vars: { k: { min: 2, max: 7 }, s: { min: 1, max: 9 },
          x: "s - k", d1: "s + k", d2: "0 - k", d3: "s", d4: "k - s" },
        where: ["k != s", ...distinct(ANS)],
        ...D,
        text: T(
          "f(x) = {s} − {k} · cos x fonksiyonunun alabileceği en küçük değer kaçtır?",
          "What is the least value that f(x) = {s} − {k} · cos x can take?",
          "Welchen kleinsten Wert kann f(x) = {s} − {k} · cos x annehmen?"),
        steps: {
          tr: ["−1 ≤ cos x ≤ 1 ⇒ −{k} ≤ −{k} · cos x ≤ {k} (eksi işaret sırayı çevirir).", "f en küçük olur, cos x = 1 iken: {s} − {k}.", "En küçük değer {x}. (Sık hata: cos x = −1 alıp {=s+k} bulmak.)"],
          en: ["−1 ≤ cos x ≤ 1 ⇒ −{k} ≤ −{k} · cos x ≤ {k} (the minus sign flips the order).", "f is smallest when cos x = 1: {s} − {k}.", "The least value is {x}. (Common mistake: taking cos x = −1 and getting {=s+k}.)"],
          de: ["−1 ≤ cos x ≤ 1 ⇒ −{k} ≤ −{k} · cos x ≤ {k} (das Minus kehrt die Reihenfolge um).", "f ist am kleinsten für cos x = 1: {s} − {k}.", "Der kleinste Wert ist {x}. (Häufiger Fehler: cos x = −1 nehmen und {=s+k} erhalten.)"],
        } },
      { vars: { k: { min: 2, max: 9 }, s: { min: -4, max: 5 },
          x: "2 * k + 1", d1: "2 * k", d2: "k + 1", d3: "2 * k - 1", d4: "2 * k + 2" },
        where: ["s != 0", ...distinct(ANS)],
        ...D,
        text: T(
          "g(x) = {k} · sin x {if:s>0|+ {s}|− {=0-s}} fonksiyonunun görüntü kümesinde kaç tam sayı vardır?",
          "How many integers are in the range of g(x) = {k} · sin x {if:s>0|+ {s}|− {=0-s}}?",
          "Wie viele ganze Zahlen liegen in der Wertemenge von g(x) = {k} · sin x {if:s>0|+ {s}|− {=0-s}}?"),
        steps: {
          tr: ["−1 ≤ sin x ≤ 1 ⇒ görüntü kümesi [{=s-k}, {=s+k}] kapalı aralığıdır.", "Uçlar dahil tam sayı sayısı: ({=s+k}) − ({=s-k}) + 1.", "= {x}. (Sık hata: uçlardan birini saymamak.)"],
          en: ["−1 ≤ sin x ≤ 1 ⇒ the range is the closed interval [{=s-k}, {=s+k}].", "Integers including the endpoints: ({=s+k}) − ({=s-k}) + 1.", "= {x}. (Common mistake: leaving out an endpoint.)"],
          de: ["−1 ≤ sin x ≤ 1 ⇒ die Wertemenge ist das abgeschlossene Intervall [{=s-k}, {=s+k}].", "Ganze Zahlen mit den Rändern: ({=s+k}) − ({=s-k}) + 1.", "= {x}. (Häufiger Fehler: einen Rand nicht mitzählen.)"],
        } },
      { vars: { k: { min: 2, max: 8 }, s: { min: 1, max: 6 },
          x: "k + s", d1: "s", d2: "s - k", d3: "2 * k + s", d4: "k" },
        where: [...distinct(ANS)],
        ...D,
        text: T(
          "f(x) = {k} · sin²x + {s} fonksiyonunun alabileceği en büyük değer kaçtır?",
          "What is the greatest value that f(x) = {k} · sin²x + {s} can take?",
          "Welchen größten Wert kann f(x) = {k} · sin²x + {s} annehmen?"),
        steps: {
          tr: ["−1 ≤ sin x ≤ 1 ama karesi alınınca 0 ≤ sin²x ≤ 1 olur.", "0 ≤ {k} · sin²x ≤ {k} ⇒ {s} ≤ f(x) ≤ {=k+s}.", "En büyük değer {x}. (Sık hata: sin²x için de −1 alt sınırını kullanmak.)"],
          en: ["−1 ≤ sin x ≤ 1, but after squaring 0 ≤ sin²x ≤ 1.", "0 ≤ {k} · sin²x ≤ {k} ⇒ {s} ≤ f(x) ≤ {=k+s}.", "The greatest value is {x}. (Common mistake: using −1 as the lower bound for sin²x too.)"],
          de: ["−1 ≤ sin x ≤ 1, aber nach dem Quadrieren 0 ≤ sin²x ≤ 1.", "0 ≤ {k} · sin²x ≤ {k} ⇒ {s} ≤ f(x) ≤ {=k+s}.", "Der größte Wert ist {x}. (Häufiger Fehler: auch für sin²x die untere Grenze −1 nehmen.)"],
        } },
      { vars: { o: { min: 6, max: 10 }, g: { min: 2, max: 4 },
          x: "o - g", d1: "o + g", d2: "o", d3: "g", d4: "2 * g" },
        where: ["o - g != 2 * g", ...distinct(ANS)],
        ...D, unit: "m",
        text: T(
          "Şekilde bir limandaki su derinliğinin t saate göre değişimi d(t) = {o} + {g} · sin(30t) metre ile gösterilmiştir (açı derece, 0 ≤ t ≤ 24). Gün içinde suyun en sığ olduğu anda derinlik kaç metredir?",
          "The figure shows the water depth in a harbour over t hours, d(t) = {o} + {g} · sin(30t) metres (angle in degrees, 0 ≤ t ≤ 24). What is the depth at the shallowest moment of the day, in metres?",
          "Die Abbildung zeigt die Wassertiefe in einem Hafen nach t Stunden, d(t) = {o} + {g} · sin(30t) Meter (Winkel in Grad, 0 ≤ t ≤ 24). Wie tief ist das Wasser zum flachsten Zeitpunkt des Tages in Metern?"),
        steps: {
          tr: ["Derinlik, sin(30t) = −1 olduğunda en azdır (t = 9 ve t = 21 saat).", "d = {o} + {g} · (−1).", "= {x} m. (Sık hata: ortalama derinliği, {o} m, vermek.)"],
          en: ["The depth is least when sin(30t) = −1 (at t = 9 and t = 21 hours).", "d = {o} + {g} · (−1).", "= {x} m. (Common mistake: giving the mean depth, {o} m.)"],
          de: ["Die Tiefe ist am kleinsten, wenn sin(30t) = −1 (bei t = 9 und t = 21 Stunden).", "d = {o} + {g} · (−1).", "= {x} m. (Häufiger Fehler: die mittlere Tiefe {o} m angeben.)"],
        } },
    ],
  });

  // ======================= 3) Orta: trigonometrik denklemler =======================
  add("mat-trigonometri")({
    id: "mat-11-trig-denklem", level: 2,
    vars: { m: { min: 2, max: 6 },
      x: "2 * m", d1: "m", d2: "2 * m + 1", d3: "m + 1", d4: "4 * m" },
    where: [...distinct(ANS)],
    ...D,
    text: T(
      "sin({m}x) = 0 denkleminin [0°, 360°) aralığında kaç kökü vardır?",
      "How many roots does sin({m}x) = 0 have in the interval [0°, 360°)?",
      "Wie viele Lösungen hat sin({m}x) = 0 im Intervall [0°, 360°)?"),
    steps: {
      tr: ["sin u = 0 ⇔ u = k · 180° (k tam sayı).", "{m}x = k · 180° ⇒ x = k · {=180/m}°; [0°, 360°) için k = 0, 1, …, {=2*m-1}.", "Kök sayısı {x}. (Sık hata: yalnız {m} kök saymak.)"],
      en: ["sin u = 0 ⇔ u = k · 180° (k an integer).", "{m}x = k · 180° ⇒ x = k · {=180/m}°; in [0°, 360°): k = 0, 1, …, {=2*m-1}.", "Number of roots: {x}. (Common mistake: counting only {m} roots.)"],
      de: ["sin u = 0 ⇔ u = k · 180° (k ganzzahlig).", "{m}x = k · 180° ⇒ x = k · {=180/m}°; in [0°, 360°): k = 0, 1, …, {=2*m-1}.", "Anzahl der Lösungen: {x}. (Häufiger Fehler: nur {m} Lösungen zählen.)"],
    },
    // Kurgular: sin(mx) = 0 kök sayısı, cos x = c'nin en büyük kökü, tan x = c köklerinin toplamı,
    // dönme dolapta orta yüksekliğe ilk varış (iki adım), dikiş makinesi iğnesinin en yüksek konuma çıkış sayısı (sin(mx) = 1)
    scenarios: [
      {},
      { vars: { t: { values: [1, 2, 3] }, a: "pick(t, 60, 45, 30)",
          x: "360 - a", d1: "a", d2: "180 - a", d3: "180 + a", d4: "360 + a" },
        where: [...distinct(ANS)],
        ...DER,
        text: T(
          "cos x = {if:t==1|1/2|{if:t==2|√2/2|√3/2}} denkleminin [0°, 360°) aralığındaki en büyük kökü kaç derecedir?",
          "What is the largest root, in degrees, of cos x = {if:t==1|1/2|{if:t==2|√2/2|√3/2}} in [0°, 360°)?",
          "Wie viel Grad misst die größte Lösung von cos x = {if:t==1|1/2|{if:t==2|√2/2|√3/2}} in [0°, 360°)?"),
        steps: {
          tr: ["Özel açı: cos {a}° = {if:t==1|1/2|{if:t==2|√2/2|√3/2}}; kosinüs I. ve IV. bölgede pozitiftir.", "Kökler: x = {a}° ve x = 360° − {a}° = {=360-a}°.", "En büyük kök {x}°. (Sık hata: II. bölgedeki 180° − {a}° açısını almak; orada kosinüs negatiftir.)"],
          en: ["Special angle: cos {a}° = {if:t==1|1/2|{if:t==2|√2/2|√3/2}}; cosine is positive in quadrants I and IV.", "Roots: x = {a}° and x = 360° − {a}° = {=360-a}°.", "The largest root is {x}°. (Common mistake: taking 180° − {a}° in quadrant II, where cosine is negative.)"],
          de: ["Besonderer Winkel: cos {a}° = {if:t==1|1/2|{if:t==2|√2/2|√3/2}}; der Kosinus ist im I. und IV. Quadranten positiv.", "Lösungen: x = {a}° und x = 360° − {a}° = {=360-a}°.", "Die größte Lösung ist {x}°. (Häufiger Fehler: 180° − {a}° im II. Quadranten nehmen; dort ist der Kosinus negativ.)"],
        } },
      { vars: { t: { values: [1, 2, 3] }, a: "pick(t, 45, 60, 30)",
          x: "2 * a + 180", d1: "a", d2: "a + 180", d3: "2 * a", d4: "360" },
        where: [...distinct(ANS)],
        ...DER,
        text: T(
          "tan x = {if:t==1|1|{if:t==2|√3|√3/3}} denkleminin [0°, 360°) aralığındaki köklerinin toplamı kaç derecedir?",
          "What is the sum, in degrees, of the roots of tan x = {if:t==1|1|{if:t==2|√3|√3/3}} in [0°, 360°)?",
          "Wie viel Grad beträgt die Summe der Lösungen von tan x = {if:t==1|1|{if:t==2|√3|√3/3}} in [0°, 360°)?"),
        steps: {
          tr: ["tan {a}° = {if:t==1|1|{if:t==2|√3|√3/3}}; tanjantın periyodu 180° olduğundan kökler 180° arayla tekrarlar.", "Kökler: {a}° ve {a}° + 180° = {=a+180}°.", "Toplam: {a}° + {=a+180}° = {x}°. (Sık hata: yalnız {a}° kökünü almak.)"],
          en: ["tan {a}° = {if:t==1|1|{if:t==2|√3|√3/3}}; tangent has period 180°, so the roots repeat every 180°.", "Roots: {a}° and {a}° + 180° = {=a+180}°.", "Sum: {a}° + {=a+180}° = {x}°. (Common mistake: taking only the root {a}°.)"],
          de: ["tan {a}° = {if:t==1|1|{if:t==2|√3|√3/3}}; der Tangens hat die Periode 180°, die Lösungen wiederholen sich alle 180°.", "Lösungen: {a}° und {a}° + 180° = {=a+180}°.", "Summe: {a}° + {=a+180}° = {x}°. (Häufiger Fehler: nur die Lösung {a}° nehmen.)"],
        } },
      { vars: { T0: { values: [8, 10, 12, 16, 20, 24, 30] }, R: { values: [8, 10, 12, 15] },
          x: "T0 / 4", d1: "T0 / 2", d2: "T0", d3: "3 * T0 / 4", d4: "R" },
        where: [...distinct(ANS)],
        ...D, unit: T("dk", "min", "min"),
        text: T(
          "Bir dönme dolap {T0} dakikada bir tam tur atıyor. En alttan binen bir yolcunun t dakika sonraki yüksekliği h(t) = {=R+1} − {R} · cos(360t/{T0}) metredir (açı derece). Yolcu ilk kez kaçıncı dakikada {=R+1} m yüksekliğe çıkar?",
          "A Ferris wheel makes one full turn every {T0} minutes. A passenger boarding at the bottom is at height h(t) = {=R+1} − {R} · cos(360t/{T0}) metres after t minutes (angle in degrees). At which minute does the passenger first reach a height of {=R+1} m?",
          "Ein Riesenrad dreht sich alle {T0} Minuten einmal. Ein unten eingestiegener Fahrgast ist nach t Minuten in der Höhe h(t) = {=R+1} − {R} · cos(360t/{T0}) Meter (Winkel in Grad). In welcher Minute erreicht er zum ersten Mal {=R+1} m Höhe?"),
        steps: {
          tr: ["1. adım: {=R+1} − {R} · cos(360t/{T0}) = {=R+1} ⇒ cos(360t/{T0}) = 0.", "2. adım: cos u = 0 olan ilk pozitif açı u = 90°; 360t/{T0} = 90 ⇒ t = {T0}/4.", "t = {x} dk (çeyrek tur). (Sık hata: yarım tur süresi {=T0/2} dk ile en tepeye çıkışı karıştırmak.)"],
          en: ["Step 1: {=R+1} − {R} · cos(360t/{T0}) = {=R+1} ⇒ cos(360t/{T0}) = 0.", "Step 2: the first positive angle with cos u = 0 is u = 90°; 360t/{T0} = 90 ⇒ t = {T0}/4.", "t = {x} min (a quarter turn). (Common mistake: confusing it with reaching the top after half a turn, {=T0/2} min.)"],
          de: ["Schritt 1: {=R+1} − {R} · cos(360t/{T0}) = {=R+1} ⇒ cos(360t/{T0}) = 0.", "Schritt 2: der erste positive Winkel mit cos u = 0 ist u = 90°; 360t/{T0} = 90 ⇒ t = {T0}/4.", "t = {x} min (Vierteldrehung). (Häufiger Fehler: mit dem höchsten Punkt nach einer halben Drehung, {=T0/2} min, verwechseln.)"],
        } },
      { vars: { m: { min: 2, max: 7 }, k: { min: 3, max: 9 },
          x: "m", d1: "2 * m", d2: "m + 1", d3: "m - 1", d4: "k" },
        where: ["k != m", "k != 2 * m", "k != m + 1", "k != m - 1", ...distinct(ANS)],
        ...D,
        text: T(
          "Bir dikiş makinesinin iğnesi, motor mili x derece döndüğünde y(x) = {k} · sin({m}x) mm konumundadır. Mil bir tam tur (0° ≤ x &lt; 360°) dönerken iğne en yüksek konumuna kaç kez çıkar?",
          "The needle of a sewing machine is at position y(x) = {k} · sin({m}x) mm when the motor shaft has turned x degrees. While the shaft makes one full turn (0° ≤ x &lt; 360°), how many times does the needle reach its highest position?",
          "Die Nadel einer Nähmaschine ist bei y(x) = {k} · sin({m}x) mm, wenn sich die Motorwelle um x Grad gedreht hat. Wie oft erreicht die Nadel ihre höchste Stellung, während die Welle eine volle Umdrehung macht (0° ≤ x &lt; 360°)?"),
        steps: {
          tr: ["sin u = 1 ⇔ u = 90° + k · 360°.", "{m}x = 90° + k · 360° ⇒ x = {=90/m}° + k · {=360/m}°; [0°, 360°) için k = 0, …, {=m-1}.", "En yüksek konum sin({m}x) = 1 iken; {x} kez. (Sık hata: sin u = 0'daki gibi her yarım turda bir sayıp {=2*m} demek.)"],
          en: ["sin u = 1 ⇔ u = 90° + k · 360°.", "{m}x = 90° + k · 360° ⇒ x = {=90/m}° + k · {=360/m}°; in [0°, 360°): k = 0, …, {=m-1}.", "The highest position is where sin({m}x) = 1: {x} times. (Common mistake: counting one every half turn as for sin u = 0, giving {=2*m}.)"],
          de: ["sin u = 1 ⇔ u = 90° + k · 360°.", "{m}x = 90° + k · 360° ⇒ x = {=90/m}° + k · {=360/m}°; in [0°, 360°): k = 0, …, {=m-1}.", "Die höchste Stellung ist bei sin({m}x) = 1: {x}-mal. (Häufiger Fehler: wie bei sin u = 0 jede halbe Drehung zählen und {=2*m} erhalten.)"],
        } },
    ],
  });

  // ======================= 4) Orta: üstel fonksiyonun nitel özellikleri =======================
  add("mat-logaritma")({
    id: "mat-11-ustel-fonk-ozellik", level: 2,
    vars: { r: { min: -3, max: 0 }, s: { min: -5, max: 6 },
      x: "pow(2, 0 - r) + s", d1: "pow(2, r) + s", d2: "s", d3: "pow(2, 0 - r)", d4: "pow(2, 0 - r) + s + 1" },
    where: ["s != 0", ...distinct(ANS)],
    ...D, kesir: true,
    text: T(
      "g(x) = 2<sup>x {if:r==0|| + {=0-r}}</sup> {if:s>0|+ {s}|− {=0-s}} fonksiyonunun grafiği y eksenini hangi ordinatlı noktada keser?",
      "At what y-coordinate does the graph of g(x) = 2<sup>x {if:r==0|| + {=0-r}}</sup> {if:s>0|+ {s}|− {=0-s}} cross the y-axis?",
      "In welcher y-Koordinate schneidet der Graph von g(x) = 2<sup>x {if:r==0|| + {=0-r}}</sup> {if:s>0|+ {s}|− {=0-s}} die y-Achse?"),
    steps: {
      tr: ["y eksenini kestiği noktada x = 0'dır.", "g(0) = 2<sup>{=0-r}</sup> {if:s>0|+ {s}|− {=0-s}} = {=pow(2,0-r)} {if:s>0|+ {s}|− {=0-s}}.", "= {x}. (Sık hata: üstel terimi 0 sanıp yalnız {s} almak.)"],
      en: ["On the y-axis x = 0.", "g(0) = 2<sup>{=0-r}</sup> {if:s>0|+ {s}|− {=0-s}} = {=pow(2,0-r)} {if:s>0|+ {s}|− {=0-s}}.", "= {x}. (Common mistake: treating the exponential term as 0 and taking only {s}.)"],
      de: ["Auf der y-Achse ist x = 0.", "g(0) = 2<sup>{=0-r}</sup> {if:s>0|+ {s}|− {=0-s}} = {=pow(2,0-r)} {if:s>0|+ {s}|− {=0-s}}.", "= {x}. (Häufiger Fehler: den Exponentialterm für 0 halten und nur {s} nehmen.)"],
    },
    // Kurgular: y eksenini kestiği nokta, x eksenini kestiği nokta, üstel fonksiyonun tersinin değeri,
    // negatif katsayılı üstelin görüntü kümesindeki pozitif tam sayılar, ilacın kandaki miktarının yarılanması
    scenarios: [
      {},
      { vars: { a: { values: [2, 3, 5] }, n: { min: 1, max: 4 }, r: { min: -3, max: 3 }, S: "pow(a, n)",
          x: "n - r", d1: "n + r", d2: "n", d3: "S - r", d4: "r - n" },
        where: ["r != 0", "S <= 625", ...distinct(ANS)],
        ...D,
        text: T(
          "g(x) = {a}<sup>x {if:r>0|+ {r}|− {=0-r}}</sup> − {S} fonksiyonunun grafiği x eksenini hangi apsisli noktada keser?",
          "At what x-coordinate does the graph of g(x) = {a}<sup>x {if:r>0|+ {r}|− {=0-r}}</sup> − {S} cross the x-axis?",
          "In welcher x-Koordinate schneidet der Graph von g(x) = {a}<sup>x {if:r>0|+ {r}|− {=0-r}}</sup> − {S} die x-Achse?"),
        steps: {
          tr: ["x eksenini kestiği noktada g(x) = 0 ⇒ {a}<sup>x {if:r>0|+ {r}|− {=0-r}}</sup> = {S} = {a}<sup>{n}</sup>.", "Üstel fonksiyon bire birdir; üsler eşitlenir: x {if:r>0|+ {r}|− {=0-r}} = {n}.", "x = {x}. (Sık hata: ötelemenin işaretini ters almak.)"],
          en: ["On the x-axis g(x) = 0 ⇒ {a}<sup>x {if:r>0|+ {r}|− {=0-r}}</sup> = {S} = {a}<sup>{n}</sup>.", "The exponential function is one-to-one; set the exponents equal: x {if:r>0|+ {r}|− {=0-r}} = {n}.", "x = {x}. (Common mistake: reversing the sign of the shift.)"],
          de: ["Auf der x-Achse ist g(x) = 0 ⇒ {a}<sup>x {if:r>0|+ {r}|− {=0-r}}</sup> = {S} = {a}<sup>{n}</sup>.", "Die Exponentialfunktion ist eineindeutig; Exponenten gleichsetzen: x {if:r>0|+ {r}|− {=0-r}} = {n}.", "x = {x}. (Häufiger Fehler: das Vorzeichen der Verschiebung umdrehen.)"],
        } },
      { vars: { a: { values: [2, 3, 4, 5] }, n: { min: 2, max: 4 }, s: { min: 1, max: 9 }, V: "pow(a, n) + s",
          x: "n", d1: "V", d2: "pow(a, n)", d3: "n + s", d4: "n + 1" },
        where: ["pow(a, n) <= 625", ...distinct(ANS)],
        ...D,
        text: T(
          "f(x) = {a}<sup>x</sup> + {s} fonksiyonunun tersi f⁻¹ olduğuna göre f⁻¹({V}) kaçtır?",
          "f⁻¹ is the inverse of f(x) = {a}<sup>x</sup> + {s}. What is f⁻¹({V})?",
          "f⁻¹ ist die Umkehrfunktion von f(x) = {a}<sup>x</sup> + {s}. Wie groß ist f⁻¹({V})?"),
        steps: {
          tr: ["f⁻¹({V}) = t ⇔ f(t) = {V}.", "{a}<sup>t</sup> + {s} = {V} ⇒ {a}<sup>t</sup> = {=pow(a,n)}.", "t = log<sub>{a}</sub> {=pow(a,n)} = {x}. Üstelin tersi logaritmik fonksiyondur: f⁻¹(x) = log<sub>{a}</sub>(x − {s})."],
          en: ["f⁻¹({V}) = t ⇔ f(t) = {V}.", "{a}<sup>t</sup> + {s} = {V} ⇒ {a}<sup>t</sup> = {=pow(a,n)}.", "t = log<sub>{a}</sub> {=pow(a,n)} = {x}. The inverse of an exponential is a logarithm: f⁻¹(x) = log<sub>{a}</sub>(x − {s})."],
          de: ["f⁻¹({V}) = t ⇔ f(t) = {V}.", "{a}<sup>t</sup> + {s} = {V} ⇒ {a}<sup>t</sup> = {=pow(a,n)}.", "t = log<sub>{a}</sub> {=pow(a,n)} = {x}. Die Umkehrung der Exponentialfunktion ist der Logarithmus: f⁻¹(x) = log<sub>{a}</sub>(x − {s})."],
        } },
      { vars: { k: { min: 2, max: 5 }, a: { values: [2, 3] }, s: { min: 4, max: 12 },
          x: "s - 1", d1: "s", d2: "s + 1", d3: "k", d4: "s - k" },
        where: ["s - k > 0", ...distinct(ANS)],
        ...D,
        text: T(
          "g(x) = {s} − {k} · {a}<sup>x</sup> fonksiyonunun görüntü kümesinde kaç pozitif tam sayı vardır?",
          "How many positive integers are in the range of g(x) = {s} − {k} · {a}<sup>x</sup>?",
          "Wie viele positive ganze Zahlen liegen in der Wertemenge von g(x) = {s} − {k} · {a}<sup>x</sup>?"),
        steps: {
          tr: ["{a}<sup>x</sup> > 0 her x için ve sıfıra istendiği kadar yaklaşır ama 0 olmaz.", "−{k} · {a}<sup>x</sup> &lt; 0 ⇒ g(x) &lt; {s}; görüntü kümesi (−∞, {s}) açık aralığıdır, y = {s} yatay asimptottur.", "Pozitif tam sayılar 1, …, {=s-1}: {x} tane. (Sık hata: asimptot değeri {s} sayısını da saymak.)"],
          en: ["{a}<sup>x</sup> > 0 for every x and gets arbitrarily close to 0 without reaching it.", "−{k} · {a}<sup>x</sup> &lt; 0 ⇒ g(x) &lt; {s}; the range is the open interval (−∞, {s}) and y = {s} is a horizontal asymptote.", "Positive integers 1, …, {=s-1}: {x} of them. (Common mistake: also counting the asymptote value {s}.)"],
          de: ["{a}<sup>x</sup> > 0 für jedes x; es kommt 0 beliebig nahe, erreicht sie aber nicht.", "−{k} · {a}<sup>x</sup> &lt; 0 ⇒ g(x) &lt; {s}; die Wertemenge ist (−∞, {s}), y = {s} ist waagerechte Asymptote.", "Positive ganze Zahlen 1, …, {=s-1}: {x} Stück. (Häufiger Fehler: den Asymptotenwert {s} mitzählen.)"],
        } },
      { vars: { D0: { values: [400, 500, 640, 800, 960] }, Th: { values: [3, 4, 5, 6, 8] }, n: { min: 2, max: 4 },
          x: "n * Th", d1: "Th", d2: "n", d3: "D0 / pow(2, n)", d4: "(n + 1) * Th" },
        where: [...distinct(ANS)],
        ...D, unit: T("saat", "h", "h"),
        text: T(
          "Bir ilacın kandaki miktarı t saat sonra M(t) = {D0} · (1/2)<sup>t/{Th}</sup> mg'dır. Kandaki ilaç {=D0/pow(2,n)} mg'a kaç saatte düşer?",
          "The amount of a medicine in the blood after t hours is M(t) = {D0} · (1/2)<sup>t/{Th}</sup> mg. After how many hours does it fall to {=D0/pow(2,n)} mg?",
          "Die Menge eines Medikaments im Blut beträgt nach t Stunden M(t) = {D0} · (1/2)<sup>t/{Th}</sup> mg. Nach wie vielen Stunden ist sie auf {=D0/pow(2,n)} mg gesunken?"),
        steps: {
          tr: ["{D0} · (1/2)<sup>t/{Th}</sup> = {=D0/pow(2,n)} ⇒ (1/2)<sup>t/{Th}</sup> = 1/{=pow(2,n)} = (1/2)<sup>{n}</sup>.", "Üsler eşitlenir: t/{Th} = {n}.", "t = {x} saat; her {Th} saatte miktar yarıya iner. (Sık hata: yarılanma sayısını, {n}, cevap vermek.)"],
          en: ["{D0} · (1/2)<sup>t/{Th}</sup> = {=D0/pow(2,n)} ⇒ (1/2)<sup>t/{Th}</sup> = 1/{=pow(2,n)} = (1/2)<sup>{n}</sup>.", "Set the exponents equal: t/{Th} = {n}.", "t = {x} hours; the amount halves every {Th} hours. (Common mistake: giving the number of halvings, {n}.)"],
          de: ["{D0} · (1/2)<sup>t/{Th}</sup> = {=D0/pow(2,n)} ⇒ (1/2)<sup>t/{Th}</sup> = 1/{=pow(2,n)} = (1/2)<sup>{n}</sup>.", "Exponenten gleichsetzen: t/{Th} = {n}.", "t = {x} Stunden; alle {Th} Stunden halbiert sich die Menge. (Häufiger Fehler: die Anzahl der Halbierungen, {n}, angeben.)"],
        } },
    ],
  });

  // ======================= 5) Orta: logaritmik fonksiyonun nitel özellikleri =======================
  add("mat-logaritma")({
    id: "mat-11-log-fonk-ozellik", level: 2,
    vars: { a: { values: [2, 3, 5, 10] }, r: { min: -6, max: 6 }, s: { min: -4, max: 4 },
      x: "r + 1", d1: "r", d2: "0 - r + 1", d3: "r + 2", d4: "1" },
    where: ["r != 0", "s != 0", ...distinct(ANS)],
    ...D,
    text: T(
      "g(x) = log<sub>{a}</sub>({poly:1,-r}) {if:s>0|+ {s}|− {=0-s}} fonksiyonunun en geniş tanım kümesindeki en küçük tam sayı kaçtır?",
      "What is the smallest integer in the largest domain of g(x) = log<sub>{a}</sub>({poly:1,-r}) {if:s>0|+ {s}|− {=0-s}}?",
      "Welche ist die kleinste ganze Zahl in der größtmöglichen Definitionsmenge von g(x) = log<sub>{a}</sub>({poly:1,-r}) {if:s>0|+ {s}|− {=0-s}}?"),
    steps: {
      tr: ["Logaritmanın içi pozitif olmalıdır: {poly:1,-r} > 0.", "x > {r}; tanım kümesi ({r}, ∞) açık aralığıdır ({s} eklemek tanım kümesini değiştirmez).", "En küçük tam sayı {x}. (Sık hata: x = {r} değerini almak; orada logaritma tanımsızdır.)"],
      en: ["The argument of a logarithm must be positive: {poly:1,-r} > 0.", "x > {r}; the domain is the open interval ({r}, ∞) (adding {s} does not change it).", "The smallest integer is {x}. (Common mistake: taking x = {r}, where the logarithm is not defined.)"],
      de: ["Das Argument eines Logarithmus muss positiv sein: {poly:1,-r} > 0.", "x > {r}; die Definitionsmenge ist ({r}, ∞) (das Addieren von {s} ändert sie nicht).", "Die kleinste ganze Zahl ist {x}. (Häufiger Fehler: x = {r} nehmen; dort ist der Logarithmus nicht definiert.)"],
    },
    // Kurgular: tanım kümesinin en küçük tam sayısı, x eksenini kestiği nokta, grafiğin geçtiği noktadan taban,
    // logaritmik fonksiyonun tersinin değeri, ses düzeyi (desibel) artışı
    scenarios: [
      {},
      { vars: { r: { min: -5, max: 5 }, n: { min: 1, max: 5 },
          x: "r + pow(2, n)", d1: "r - pow(2, n)", d2: "pow(2, n)", d3: "r + 2 * n", d4: "r + pow(2, n) + 1" },
        where: [...distinct(ANS)],
        ...D,
        text: T(
          "g(x) = log<sub>2</sub>({poly:1,-r}) − {n} fonksiyonunun grafiği x eksenini hangi apsisli noktada keser?",
          "At what x-coordinate does the graph of g(x) = log<sub>2</sub>({poly:1,-r}) − {n} cross the x-axis?",
          "In welcher x-Koordinate schneidet der Graph von g(x) = log<sub>2</sub>({poly:1,-r}) − {n} die x-Achse?"),
        steps: {
          tr: ["g(x) = 0 ⇒ log<sub>2</sub>({poly:1,-r}) = {n}.", "Logaritma tanımından {poly:1,-r} = 2<sup>{n}</sup> = {=pow(2,n)}.", "x = {x}. (Sık hata: 2<sup>{n}</sup> yerine 2 · {n} yazmak.)"],
          en: ["g(x) = 0 ⇒ log<sub>2</sub>({poly:1,-r}) = {n}.", "By definition {poly:1,-r} = 2<sup>{n}</sup> = {=pow(2,n)}.", "x = {x}. (Common mistake: writing 2 · {n} instead of 2<sup>{n}</sup>.)"],
          de: ["g(x) = 0 ⇒ log<sub>2</sub>({poly:1,-r}) = {n}.", "Nach Definition ist {poly:1,-r} = 2<sup>{n}</sup> = {=pow(2,n)}.", "x = {x}. (Häufiger Fehler: 2 · {n} statt 2<sup>{n}</sup> schreiben.)"],
        } },
      { vars: { a: { values: [2, 3, 4, 5, 6, 7] }, q: { values: [2, 3] }, p: "pow(a, q)",
          x: "a", d1: "p / q", d2: "q", d3: "p", d4: "a + 1" },
        where: ["p <= 343", ...distinct(ANS)],
        ...D,
        text: T(
          "f(x) = log<sub>b</sub> x (b > 0, b ≠ 1) fonksiyonunun grafiği ({p}, {q}) noktasından geçtiğine göre b kaçtır?",
          "The graph of f(x) = log<sub>b</sub> x (b > 0, b ≠ 1) passes through the point ({p}, {q}). What is b?",
          "Der Graph von f(x) = log<sub>b</sub> x (b > 0, b ≠ 1) geht durch den Punkt ({p}, {q}). Wie groß ist b?"),
        steps: {
          tr: ["f({p}) = {q} ⇒ log<sub>b</sub> {p} = {q}.", "Tanımdan b<sup>{q}</sup> = {p}.", "b > 0 olduğundan b = {x}. (Sık hata: {p} sayısını {q} sayısına bölmek.)"],
          en: ["f({p}) = {q} ⇒ log<sub>b</sub> {p} = {q}.", "By definition b<sup>{q}</sup> = {p}.", "Since b > 0, b = {x}. (Common mistake: dividing {p} by {q}.)"],
          de: ["f({p}) = {q} ⇒ log<sub>b</sub> {p} = {q}.", "Nach Definition ist b<sup>{q}</sup> = {p}.", "Wegen b > 0 ist b = {x}. (Häufiger Fehler: {p} durch {q} teilen.)"],
        } },
      { vars: { c: { min: 1, max: 9 }, d: { min: 1, max: 3 }, n: { min: 0, max: 3 },
          x: "pow(2, n + d) - c", d1: "pow(2, n) - c", d2: "pow(2, n + d) + c", d3: "pow(2, n - d) - c", d4: "n + d - c" },
        where: [...distinct(ANS)],
        ...D, kesir: true,
        text: T(
          "f(x) = log<sub>2</sub>(x + {c}) − {d} fonksiyonu için f⁻¹({n}) kaçtır?",
          "For f(x) = log<sub>2</sub>(x + {c}) − {d}, what is f⁻¹({n})?",
          "Für f(x) = log<sub>2</sub>(x + {c}) − {d}: Wie groß ist f⁻¹({n})?"),
        steps: {
          tr: ["f⁻¹({n}) = t ⇔ f(t) = {n} ⇒ log<sub>2</sub>(t + {c}) = {=n+d}.", "t + {c} = 2<sup>{=n+d}</sup> = {=pow(2,n+d)}.", "t = {x}. (Sık hata: −{d} terimini taşırken işaretini değiştirmemek.)"],
          en: ["f⁻¹({n}) = t ⇔ f(t) = {n} ⇒ log<sub>2</sub>(t + {c}) = {=n+d}.", "t + {c} = 2<sup>{=n+d}</sup> = {=pow(2,n+d)}.", "t = {x}. (Common mistake: not changing the sign when moving −{d}.)"],
          de: ["f⁻¹({n}) = t ⇔ f(t) = {n} ⇒ log<sub>2</sub>(t + {c}) = {=n+d}.", "t + {c} = 2<sup>{=n+d}</sup> = {=pow(2,n+d)}.", "t = {x}. (Häufiger Fehler: beim Verschieben von −{d} das Vorzeichen nicht ändern.)"],
        } },
      { vars: { m: { min: 1, max: 4 }, L0: { values: [40, 50, 60] },
          x: "10 * m", d1: "m", d2: "pow(10, m)", d3: "10 * m + L0", d4: "20 * m" },
        where: ["L0 + 10 * m <= 100", ...distinct(ANS)],
        ...D, unit: "dB",
        text: T(
          "Ses düzeyi L = 10 · log(I / I<sub>0</sub>) desibel ile hesaplanır (I ses şiddeti, I<sub>0</sub> sabit). {L0} dB'lik bir sesin şiddeti {=pow(10,m)} katına çıkarılırsa ses düzeyi kaç dB artar?",
          "Sound level is L = 10 · log(I / I<sub>0</sub>) decibels (I is the intensity, I<sub>0</sub> a constant). If the intensity of a {L0} dB sound is multiplied by {=pow(10,m)}, by how many dB does the level rise?",
          "Der Schallpegel ist L = 10 · log(I / I<sub>0</sub>) Dezibel (I Intensität, I<sub>0</sub> konstant). Wird die Intensität eines {L0}-dB-Schalls mit {=pow(10,m)} multipliziert, um wie viel dB steigt der Pegel?"),
        steps: {
          tr: ["Yeni düzey: 10 · log({=pow(10,m)} · I / I<sub>0</sub>) = 10 · (log {=pow(10,m)} + log(I / I<sub>0</sub>)).", "= 10 · {m} + {L0}; artış 10 · log {=pow(10,m)} = 10 · {m}.", "Artış {x} dB. (Sık hata: şiddet kaç kat artarsa düzeyin de o kadar arttığını sanmak.)"],
          en: ["New level: 10 · log({=pow(10,m)} · I / I<sub>0</sub>) = 10 · (log {=pow(10,m)} + log(I / I<sub>0</sub>)).", "= 10 · {m} + {L0}; the rise is 10 · log {=pow(10,m)} = 10 · {m}.", "The rise is {x} dB. (Common mistake: thinking the level grows by the same factor as the intensity.)"],
          de: ["Neuer Pegel: 10 · log({=pow(10,m)} · I / I<sub>0</sub>) = 10 · (log {=pow(10,m)} + log(I / I<sub>0</sub>)).", "= 10 · {m} + {L0}; der Anstieg ist 10 · log {=pow(10,m)} = 10 · {m}.", "Der Anstieg beträgt {x} dB. (Häufiger Fehler: glauben, der Pegel wachse um denselben Faktor wie die Intensität.)"],
        } },
    ],
  });

  // ======================= 6) Zor: üstel ve logaritmik eşitsizlikler (iki adım) =======================
  add("mat-logaritma")({
    id: "mat-11-ustel-log-esitsizlik", level: 3,
    vars: { N0: { values: [100, 200, 300, 500] }, L: { values: [5000, 8000, 10000, 20000, 50000] },
      x: "ceil(log(L / N0) / log(2) + 0.0000001)", d1: "floor(log(L / N0) / log(2))", d2: "L / N0", d3: "ceil(log(L / N0) / log(2) + 0.0000001) + 1", d4: "ceil(L / N0 / 2)" },
    where: ["x >= 4", "round(log(L / N0) / log(2)) != log(L / N0) / log(2)", ...distinct(ANS)],
    ...D, unit: T("saat", "h", "h"),
    text: T(
      "Bir deneydeki bakteri sayısı t saat sonra N(t) = {N0} · 2<sup>t</sup> oluyor. Bakteri sayısı en az kaç tam saat sonra {L} sayısını geçer?",
      "The number of bacteria in an experiment after t hours is N(t) = {N0} · 2<sup>t</sup>. After at least how many whole hours does the number exceed {L}?",
      "Die Anzahl der Bakterien in einem Versuch beträgt nach t Stunden N(t) = {N0} · 2<sup>t</sup>. Nach mindestens wie vielen vollen Stunden übersteigt sie {L}?"),
    steps: {
      tr: ["1. adım: {N0} · 2<sup>t</sup> > {L} ⇒ 2<sup>t</sup> > {=L/N0}.", "2. adım: 2 tabanı 1'den büyük, 2<sup>x</sup> artandır: 2<sup>{=x-1}</sup> = {=pow(2,x-1)} ≤ {=L/N0} &lt; 2<sup>{x}</sup> = {=pow(2,x)}.", "En küçük tam t = {x} saat. (Sık hata: bir eksik saat alıp {=x-1} demek; o anda {=N0*pow(2,x-1)} bakteri vardır.)"],
      en: ["Step 1: {N0} · 2<sup>t</sup> > {L} ⇒ 2<sup>t</sup> > {=L/N0}.", "Step 2: the base 2 is greater than 1, so 2<sup>x</sup> is increasing: 2<sup>{=x-1}</sup> = {=pow(2,x-1)} ≤ {=L/N0} &lt; 2<sup>{x}</sup> = {=pow(2,x)}.", "The least whole t is {x} hours. (Common mistake: one hour short, {=x-1}; at that time there are {=N0*pow(2,x-1)} bacteria.)"],
      de: ["Schritt 1: {N0} · 2<sup>t</sup> > {L} ⇒ 2<sup>t</sup> > {=L/N0}.", "Schritt 2: die Basis 2 ist größer als 1, 2<sup>x</sup> ist steigend: 2<sup>{=x-1}</sup> = {=pow(2,x-1)} ≤ {=L/N0} &lt; 2<sup>{x}</sup> = {=pow(2,x)}.", "Die kleinste ganze Zahl ist t = {x} Stunden. (Häufiger Fehler: eine Stunde zu wenig, {=x-1}; dann sind es {=N0*pow(2,x-1)} Bakterien.)"],
    },
    // Kurgular: bakteri sayısının sınırı geçmesi, tabanı 1'den küçük üstel eşitsizlik (yön değişir),
    // logaritmik eşitsizliğin tam sayı çözümleri (tanım kümesi + eşitsizlik), tabanı 1/2 olan logaritmik eşitsizlik,
    // ikiye katlanan birikimin hedefi geçmesi
    scenarios: [
      {},
      { vars: { t: { values: [1, 2, 3] }, b: "pick(t, 2, 3, 5)", n: { min: 2, max: 4 }, c: { min: -3, max: 3 },
          x: "n + c", d1: "n + c - 1", d2: "0 - n + c", d3: "n - c", d4: "n + c + 1" },
        where: ["pow(b, n) <= 625", ...distinct(ANS)],
        ...D,
        text: T(
          "(1/{b})<sup>x {if:c>0|− {c}|{if:c<0|+ {=0-c}|}}</sup> ≥ 1/{=pow(b,n)} eşitsizliğini sağlayan en büyük x tam sayısı kaçtır?",
          "What is the largest integer x satisfying (1/{b})<sup>x {if:c>0|− {c}|{if:c<0|+ {=0-c}|}}</sup> ≥ 1/{=pow(b,n)}?",
          "Welche ist die größte ganze Zahl x mit (1/{b})<sup>x {if:c>0|− {c}|{if:c<0|+ {=0-c}|}}</sup> ≥ 1/{=pow(b,n)}?"),
        steps: {
          tr: ["1. adım: 1/{=pow(b,n)} = (1/{b})<sup>{n}</sup> ⇒ (1/{b})<sup>x {if:c>0|− {c}|{if:c<0|+ {=0-c}|}}</sup> ≥ (1/{b})<sup>{n}</sup>.", "2. adım: taban 1/{b} &lt; 1 olduğundan fonksiyon azalandır, eşitsizlik yön değiştirir: x {if:c>0|− {c}|{if:c<0|+ {=0-c}|}} ≤ {n}.", "x ≤ {x}; en büyük tam sayı {x}. (Sık hata: yönü çevirmemek.)"],
          en: ["Step 1: 1/{=pow(b,n)} = (1/{b})<sup>{n}</sup> ⇒ (1/{b})<sup>x {if:c>0|− {c}|{if:c<0|+ {=0-c}|}}</sup> ≥ (1/{b})<sup>{n}</sup>.", "Step 2: the base 1/{b} is less than 1, so the function is decreasing and the inequality reverses: x {if:c>0|− {c}|{if:c<0|+ {=0-c}|}} ≤ {n}.", "x ≤ {x}; the largest integer is {x}. (Common mistake: not reversing the inequality.)"],
          de: ["Schritt 1: 1/{=pow(b,n)} = (1/{b})<sup>{n}</sup> ⇒ (1/{b})<sup>x {if:c>0|− {c}|{if:c<0|+ {=0-c}|}}</sup> ≥ (1/{b})<sup>{n}</sup>.", "Schritt 2: die Basis 1/{b} ist kleiner als 1, die Funktion fällt, das Ungleichheitszeichen kehrt sich um: x {if:c>0|− {c}|{if:c<0|+ {=0-c}|}} ≤ {n}.", "x ≤ {x}; die größte ganze Zahl ist {x}. (Häufiger Fehler: das Zeichen nicht umkehren.)"],
        } },
      { vars: { a: { min: -5, max: 6 }, n: { min: 2, max: 5 },
          x: "pow(2, n) - 1", d1: "pow(2, n)", d2: "pow(2, n) + a - 1", d3: "2 * n - 1", d4: "pow(2, n) - 2" },
        where: ["a != 0", ...distinct(ANS)],
        ...D,
        text: T(
          "log<sub>2</sub>({poly:1,-a}) &lt; {n} eşitsizliğini sağlayan kaç x tam sayısı vardır?",
          "How many integers x satisfy log<sub>2</sub>({poly:1,-a}) &lt; {n}?",
          "Wie viele ganze Zahlen x erfüllen log<sub>2</sub>({poly:1,-a}) &lt; {n}?"),
        steps: {
          tr: ["1. adım (tanım kümesi): {poly:1,-a} > 0 ⇒ x > {a}.", "2. adım: taban 2 > 1, log artan: {poly:1,-a} &lt; 2<sup>{n}</sup> = {=pow(2,n)} ⇒ x &lt; {=a+pow(2,n)}.", "{a} &lt; x &lt; {=a+pow(2,n)}: {x} tam sayı. (Sık hata: tanım kümesini unutup alttan sınırsız saymak ya da uçları katmak.)"],
          en: ["Step 1 (domain): {poly:1,-a} > 0 ⇒ x > {a}.", "Step 2: the base 2 > 1, log is increasing: {poly:1,-a} &lt; 2<sup>{n}</sup> = {=pow(2,n)} ⇒ x &lt; {=a+pow(2,n)}.", "{a} &lt; x &lt; {=a+pow(2,n)}: {x} integers. (Common mistake: forgetting the domain or including the endpoints.)"],
          de: ["Schritt 1 (Definitionsmenge): {poly:1,-a} > 0 ⇒ x > {a}.", "Schritt 2: Basis 2 > 1, log steigt: {poly:1,-a} &lt; 2<sup>{n}</sup> = {=pow(2,n)} ⇒ x &lt; {=a+pow(2,n)}.", "{a} &lt; x &lt; {=a+pow(2,n)}: {x} ganze Zahlen. (Häufiger Fehler: die Definitionsmenge vergessen oder die Ränder mitzählen.)"],
        } },
      { vars: { n: { min: 2, max: 6 },
          x: "pow(2, n) - 1", d1: "pow(2, n)", d2: "n", d3: "pow(2, n) + 1", d4: "pow(2, n - 1) - 1" },
        where: [...distinct(ANS)],
        ...D,
        text: T(
          "log<sub>1/2</sub> x > −{n} eşitsizliğini sağlayan kaç pozitif x tam sayısı vardır?",
          "How many positive integers x satisfy log<sub>1/2</sub> x > −{n}?",
          "Wie viele positive ganze Zahlen x erfüllen log<sub>1/2</sub> x > −{n}?"),
        steps: {
          tr: ["1. adım: −{n} = log<sub>1/2</sub> {=pow(2,n)} çünkü (1/2)<sup>−{n}</sup> = {=pow(2,n)}.", "2. adım: taban 1/2 &lt; 1, log azalan; eşitsizlik yön değiştirir: 0 &lt; x &lt; {=pow(2,n)}.", "Pozitif tam sayılar 1, …, {=pow(2,n)-1}: {x} tane. (Sık hata: yönü çevirmeyip x > {=pow(2,n)} demek.)"],
          en: ["Step 1: −{n} = log<sub>1/2</sub> {=pow(2,n)} because (1/2)<sup>−{n}</sup> = {=pow(2,n)}.", "Step 2: the base 1/2 &lt; 1, log is decreasing; the inequality reverses: 0 &lt; x &lt; {=pow(2,n)}.", "Positive integers 1, …, {=pow(2,n)-1}: {x} of them. (Common mistake: not reversing and writing x > {=pow(2,n)}.)"],
          de: ["Schritt 1: −{n} = log<sub>1/2</sub> {=pow(2,n)}, denn (1/2)<sup>−{n}</sup> = {=pow(2,n)}.", "Schritt 2: Basis 1/2 &lt; 1, log fällt; das Zeichen kehrt sich um: 0 &lt; x &lt; {=pow(2,n)}.", "Positive ganze Zahlen 1, …, {=pow(2,n)-1}: {x} Stück. (Häufiger Fehler: nicht umkehren und x > {=pow(2,n)} schreiben.)"],
        } },
      { vars: { P: { values: [10000, 20000, 25000, 40000] }, Td: { values: [5, 6, 7, 8, 10] }, H: { values: [150000, 200000, 300000, 500000] },
          k: "ceil(log(H / P) / log(2) + 0.0000001)",
          x: "k * Td", d1: "(k - 1) * Td", d2: "k", d3: "(k + 1) * Td", d4: "H / P * Td" },
        where: ["round(log(H / P) / log(2)) != log(H / P) / log(2)", "k >= 2", ...distinct(ANS)],
        ...D, unit: T("yıl", "years", "Jahre"),
        text: T(
          "Bir fondaki birikim her {Td} yılda bir ikiye katlanıyor: B(t) = {P} · 2<sup>t/{Td}</sup> TL. Birikim ilk kez kaç yıl sonra {H} TL'yi geçer? (Katlanmalar her {Td} yılın sonunda hesaba eklenir.)",
          "Savings in a fund double every {Td} years: B(t) = {P} · 2<sup>t/{Td}</sup> TL. After how many years does the balance first exceed {H} TL? (Doublings are credited at the end of each {Td}-year period.)",
          "Das Guthaben in einem Fonds verdoppelt sich alle {Td} Jahre: B(t) = {P} · 2<sup>t/{Td}</sup> TL. Nach wie vielen Jahren übersteigt es erstmals {H} TL? (Verdopplungen werden am Ende jedes {Td}-Jahres-Zeitraums gutgeschrieben.)"),
        steps: {
          tr: ["1. adım: {P} · 2<sup>n</sup> > {H} ⇒ 2<sup>n</sup> > {=H/P} (n = katlanma sayısı).", "2. adım: 2<sup>{=k-1}</sup> = {=pow(2,k-1)} ≤ {=H/P} &lt; 2<sup>{k}</sup> = {=pow(2,k)} ⇒ en az n = {k} katlanma.", "t = {k} · {Td} = {x} yıl. (Sık hata: katlanma sayısını, {k}, yıl sanmak.)"],
          en: ["Step 1: {P} · 2<sup>n</sup> > {H} ⇒ 2<sup>n</sup> > {=H/P} (n = number of doublings).", "Step 2: 2<sup>{=k-1}</sup> = {=pow(2,k-1)} ≤ {=H/P} &lt; 2<sup>{k}</sup> = {=pow(2,k)} ⇒ at least n = {k} doublings.", "t = {k} · {Td} = {x} years. (Common mistake: taking the number of doublings, {k}, as years.)"],
          de: ["Schritt 1: {P} · 2<sup>n</sup> > {H} ⇒ 2<sup>n</sup> > {=H/P} (n = Anzahl der Verdopplungen).", "Schritt 2: 2<sup>{=k-1}</sup> = {=pow(2,k-1)} ≤ {=H/P} &lt; 2<sup>{k}</sup> = {=pow(2,k)} ⇒ mindestens n = {k} Verdopplungen.", "t = {k} · {Td} = {x} Jahre. (Häufiger Fehler: die Anzahl der Verdopplungen, {k}, für Jahre halten.)"],
        } },
    ],
  });
})();
