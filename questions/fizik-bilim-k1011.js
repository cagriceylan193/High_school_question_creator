// FİZİK · 9. sınıf bilim — k1011 tamamlama partisi: büyüklük mertebesi tahmini (test, zor) ve üç açık uçlu kalıp:
// Eratosthenes'in Dünya'nın çevresini ölçmesi (FİZ.9.1.3), Galileo'nun eğik düzlem ve su saati deneyi (FİZ.9.1.3),
// deprem istasyonunda jeofizik çalışması (FİZ.9.1.4). Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır.
// Cevaplar kodla hesaplanır; tools/dogruluk.js bağımsız çözümle (tools/solvers-k1011-bilim9.js) yeniden hesaplar.
(function () {
  "use strict";
  const { X, L3, FC } = QB.ORTAK;
  const T = (tr, en, de) => X((w) => w(tr, en, de));
  const ROT = (a, b, c) => [0, 1, 2].map((j) => { const o = {}; for (const l of ["tr", "en", "de"]) { const x = [a[l], b[l], c[l]]; o[l] = `{if:rot == 0|${x[j]}|{if:rot == 1|${x[(j + 1) % 3]}|${x[(j + 2) % 3]}}}`; } return o; });
  const RAD = Math.PI / 180;
  const H = (f, x, y, s, o) => f.text(x, y, s, Object.assign({ halo: true }, o || {}));
  // n değişkenini üst simge olarak yazar: "10{SUP}" → 10⁹ (4 ≤ n ≤ 15)
  const USTL = "⁰¹²³⁴⁵⁶⁷⁸⁹";
  const ust = (k) => String(k).split("").map((c) => USTL[+c]).join("");
  let SUP = "";
  for (let k = 4; k <= 15; k++) SUP += `{if:n == ${k}|${ust(k)}|}`;
  const ON = "10" + SUP;

  // =====================================================================================
  // 1) Test, zor: büyüklük mertebesi (bilimsel gösterimde 10'un kuvveti) — aile k1011-bilim-mertebe
  //    Birim dönüşümü zinciri + a × 10ⁿ yazımı. Seçenekler n'nin çevresindeki tam sayılardır.
  // =====================================================================================
  const kartFig = (f, satirlar, cap) => {
    const s = f.svg(340, 40 + satirlar.length * 26 + 24);
    s.add(f.table(40, 16, [150, 110], 26, [[FC(f, "nicelik", "quantity", "Größe"), FC(f, "değer", "value", "Wert")], ...satirlar]));
    s.add(H(f, 170, 40 + satirlar.length * 26 + 12, cap, { cls: "mut" }));
    return s;
  };
  const MERT = { n: "floor(log(N) + 0.000000001)", a: "N / pow(10, n)" };

  QB.add({
    id: "fiz9-bilim-mertebe-tahmini-zor", subject: "fizik", topic: "bilim", grade: 9, level: 3,
    aile: "k1011-bilim-mertebe", outcome: "FİZ.9.2.1", beceri: ["FBAB2"],
    unit: "", decimals: 0,
    scenarios: [
      { // k1 ömür boyu kalp atışı
        vars: { f: { values: [60, 65, 70, 75, 80] }, Y: { values: [70, 75, 80, 85] }, N: "f * 60 * 24 * 365 * Y", ...MERT },
        answer: "n", distractors: ["n - 3", "n - 1", "n + 1", "n + 2"],
        figure: (v, f) => kartFig(f, [[FC(f, "dakikadaki atım", "beats per minute", "Schläge pro Minute"), v.f], [FC(f, "süre", "time span", "Zeitraum"), v.Y + FC(f, " yıl", " years", " Jahre")], [FC(f, "1 yıl", "1 year", "1 Jahr"), FC(f, "365 gün", "365 days", "365 Tage")]],
          FC(f, "kalp atışı tahmini", "heartbeat estimate", "Herzschlag-Schätzung")),
        text: X((w) => w("Dinlenme hâlindeki bir insanın kalbi dakikada ortalama {f} kez atıyor. Bu kişinin kalbinin {Y} yıl boyunca attığı toplam sayı N olsun. N, a × 10ⁿ (1 ≤ a < 10, n tam sayı) biçiminde yazıldığında n kaçtır? (1 yıl = 365 gün alınız.)",
          "At rest, a person's heart beats on average {f} times per minute. Let N be the total number of beats over {Y} years. When N is written as a × 10ⁿ (1 ≤ a < 10, n an integer), what is n? (Take 1 year = 365 days.)",
          "Im Ruhezustand schlägt das Herz eines Menschen im Mittel {f}-mal pro Minute. N sei die Gesamtzahl der Schläge in {Y} Jahren. Schreibt man N als a × 10ⁿ (1 ≤ a < 10, n ganzzahlig), wie groß ist n? (1 Jahr = 365 Tage.)")),
        steps: X((w) => [
          w("1 saatte {f}·60 = {=f*60} atım, 1 günde {=f*60}·24 = {=f*60*24} atım olur.", "In 1 hour: {f}·60 = {=f*60} beats; in 1 day: {=f*60}·24 = {=f*60*24} beats.", "In 1 Stunde: {f}·60 = {=f*60} Schläge; an 1 Tag: {=f*60}·24 = {=f*60*24} Schläge."),
          w("1 yılda {=f*60*24}·365 = {=f*60*24*365} atım; {Y} yılda N = {=N} ≈ {=a:1} × " + ON + ". Buna göre n = {n}.", "In 1 year: {=f*60*24}·365 = {=f*60*24*365} beats; in {Y} years N = {=N} ≈ {=a:1} × " + ON + ". So n = {n}.", "In 1 Jahr: {=f*60*24}·365 = {=f*60*24*365} Schläge; in {Y} Jahren N = {=N} ≈ {=a:1} × " + ON + ". Also n = {n}.")]),
      },
      { // k2 ışık yılı → km
        vars: { D: { values: [4, 8, 11, 25, 40, 60] }, N: "D * 300000 * 365 * 24 * 3600", ...MERT },
        answer: "n", distractors: ["n - 3", "n + 1", "n + 2", "n + 3"],
        figure: (v, f) => kartFig(f, [[FC(f, "uzaklık", "distance", "Entfernung"), v.D + FC(f, " ışık yılı", " light-years", " Lichtjahre")], [FC(f, "ışığın sürati", "speed of light", "Lichtgeschwindigkeit"), "300 000 km/s"], [FC(f, "1 yıl", "1 year", "1 Jahr"), FC(f, "365 gün", "365 days", "365 Tage")]],
          FC(f, "gözlem notu", "observation note", "Beobachtungsnotiz")),
        text: X((w) => w("Bir gökbilimci, Dünya'ya uzaklığı {D} ışık yılı olan bir yıldızı inceliyor. Işık yılı, ışığın boşlukta 1 yılda aldığı yoldur. Işığın boşluktaki sürati 300 000 km/s olduğuna göre yıldızın Dünya'ya uzaklığı km cinsinden a × 10ⁿ (1 ≤ a < 10, n tam sayı) biçiminde yazıldığında n kaçtır? (1 yıl = 365 gün alınız.)",
          "An astronomer studies a star {D} light-years from Earth. A light-year is the distance light travels in a vacuum in 1 year. Light travels at 300,000 km/s in a vacuum. When the star's distance in km is written as a × 10ⁿ (1 ≤ a < 10, n an integer), what is n? (Take 1 year = 365 days.)",
          "Eine Astronomin untersucht einen Stern in {D} Lichtjahren Entfernung. Ein Lichtjahr ist die Strecke, die Licht im Vakuum in 1 Jahr zurücklegt. Licht hat im Vakuum 300 000 km/s. Schreibt man die Entfernung in km als a × 10ⁿ (1 ≤ a < 10, n ganzzahlig), wie groß ist n? (1 Jahr = 365 Tage.)")),
        steps: X((w) => [
          w("1 yıl = 365·24·3600 = {=31536000} s. Işık 1 yılda {=300000}·{=31536000} = {=300000*31536000} km yol alır.", "1 year = 365·24·3600 = {=31536000} s. In 1 year light travels {=300000}·{=31536000} = {=300000*31536000} km.", "1 Jahr = 365·24·3600 = {=31536000} s. Licht legt in 1 Jahr {=300000}·{=31536000} = {=300000*31536000} km zurück."),
          w("{D} ışık yılı = {D}·{=300000*31536000} = {=N} km ≈ {=a:1} × " + ON + " km. Buna göre n = {n}.", "{D} light-years = {D}·{=300000*31536000} = {=N} km ≈ {=a:1} × " + ON + " km. So n = {n}.", "{D} Lichtjahre = {D}·{=300000*31536000} = {=N} km ≈ {=a:1} × " + ON + " km. Also n = {n}.")]),
      },
      { // k3 kum saatindeki tane sayısı
        vars: { V: { values: [100, 150, 200, 250] }, k: { values: [0.2, 0.25, 0.5] }, N: "V * 1000 / (k * k * k)", ...MERT },
        answer: "n", distractors: ["n - 3", "n - 2", "n - 1", "n + 2"],
        figure: (v, f) => kartFig(f, [[FC(f, "kum hacmi", "volume of sand", "Sandvolumen"), v.V + " cm³"], [FC(f, "tane (küp) kenarı", "grain (cube) edge", "Kornkante (Würfel)"), f.n(v.k) + " mm"], ["1 cm³", "1000 mm³"]],
          FC(f, "kum saati tahmini", "hourglass estimate", "Sanduhr-Schätzung")),
        text: X((w) => w("Bir kum saatinin üst haznesinde {V} cm³ kum vardır. Bir öğrenci, kum tanelerini kenar uzunluğu {k} mm olan küpler gibi düşünüp taneler arasındaki boşlukları ihmal ederek haznedeki tane sayısını tahmin ediyor. Tahmin edilen tane sayısı a × 10ⁿ (1 ≤ a < 10, n tam sayı) biçiminde yazıldığında n kaçtır? (1 cm³ = 1000 mm³)",
          "The upper bulb of an hourglass holds {V} cm³ of sand. A student models each grain as a cube of edge {k} mm and ignores the gaps between grains to estimate the number of grains. When the estimated number is written as a × 10ⁿ (1 ≤ a < 10, n an integer), what is n? (1 cm³ = 1000 mm³)",
          "Im oberen Teil einer Sanduhr befinden sich {V} cm³ Sand. Ein Schüler stellt sich jedes Korn als Würfel mit {k} mm Kantenlänge vor, vernachlässigt die Lücken und schätzt die Anzahl der Körner. Schreibt man die geschätzte Anzahl als a × 10ⁿ (1 ≤ a < 10, n ganzzahlig), wie groß ist n? (1 cm³ = 1000 mm³)")),
        steps: X((w) => [
          w("Bir tanenin hacmi: {k}³ = {=k*k*k:6} mm³. Kumun hacmi: {V} cm³ = {=V*1000} mm³.", "Volume of one grain: {k}³ = {=k*k*k:6} mm³. Volume of sand: {V} cm³ = {=V*1000} mm³.", "Volumen eines Korns: {k}³ = {=k*k*k:6} mm³. Sandvolumen: {V} cm³ = {=V*1000} mm³."),
          w("Tane sayısı = {=V*1000} / {=k*k*k:6} = {=N} ≈ {=a:1} × " + ON + ". Buna göre n = {n}.", "Number of grains = {=V*1000} / {=k*k*k:6} = {=N} ≈ {=a:1} × " + ON + ". So n = {n}.", "Anzahl = {=V*1000} / {=k*k*k:6} = {=N} ≈ {=a:1} × " + ON + ". Also n = {n}.")]),
      },
      { // k4 Dünya'yı kâğıtla çevirmek
        vars: { L: { values: [21, 29.7] }, t: { values: [1, 2, 3, 5] }, N: "t * 40000 * 100000 / L", ...MERT },
        answer: "n", distractors: ["n - 1", "n + 1", "n + 2", "n + 4"],
        figure: (v, f) => kartFig(f, [[FC(f, "kâğıdın uzun kenarı", "long side of sheet", "lange Blattseite"), f.n(v.L) + " cm"], [FC(f, "Dünya'nın çevresi", "Earth's circumference", "Erdumfang"), "40 000 km"], [FC(f, "tur sayısı", "number of laps", "Anzahl Runden"), v.t]],
          FC(f, "sınıf projesi", "class project", "Klassenprojekt")),
        text: X((w) => w("Bir sınıf, uzun kenarı {L} cm olan kâğıtları uzun kenarları boyunca uç uca dizerek Dünya'nın çevresini {t} kez dolanacak bir şerit yapmayı hayal ediyor. Dünya'nın çevresi 40 000 km olduğuna göre gereken kâğıt sayısı a × 10ⁿ (1 ≤ a < 10, n tam sayı) biçiminde yazıldığında n kaçtır?",
          "A class imagines laying sheets of paper end to end along their long side ({L} cm) to make a strip that goes around the Earth {t} time(s). The Earth's circumference is 40,000 km. When the number of sheets needed is written as a × 10ⁿ (1 ≤ a < 10, n an integer), what is n?",
          "Eine Klasse stellt sich vor, Blätter mit der langen Seite ({L} cm) aneinanderzulegen, sodass ein Streifen die Erde {t}-mal umrundet. Der Erdumfang beträgt 40 000 km. Schreibt man die benötigte Anzahl Blätter als a × 10ⁿ (1 ≤ a < 10, n ganzzahlig), wie groß ist n?")),
        steps: X((w) => [
          w("Şeridin uzunluğu: {t}·{=40000} km = {=t*40000} km = {=t*40000*100000} cm (1 km = {=100000} cm).", "Length of the strip: {t}·{=40000} km = {=t*40000} km = {=t*40000*100000} cm (1 km = {=100000} cm).", "Länge des Streifens: {t}·{=40000} km = {=t*40000} km = {=t*40000*100000} cm (1 km = {=100000} cm)."),
          w("Kâğıt sayısı = {=t*40000*100000} / {L} ≈ {=N:0} ≈ {=a:1} × " + ON + ". Buna göre n = {n}.", "Number of sheets = {=t*40000*100000} / {L} ≈ {=N:0} ≈ {=a:1} × " + ON + ". So n = {n}.", "Anzahl Blätter = {=t*40000*100000} / {L} ≈ {=N:0} ≈ {=a:1} × " + ON + ". Also n = {n}.")]),
      },
      { // k5 havuzu damlalarla doldurmak
        vars: { i: { values: [1, 2, 3, 4] }, A: "pick(i, 50, 25, 10, 8)", B: "pick(i, 25, 12, 5, 4)", Hh: "pick(i, 2, 1.5, 1.5, 1.2)", v: { values: [20, 25, 40, 50] }, N: "A * B * Hh * 1000000000 / v", ...MERT },
        answer: "n", distractors: ["n - 2", "n + 1", "n + 2", "n + 3"],
        figure: (v, f) => kartFig(f, [[FC(f, "havuz", "pool", "Becken"), `${f.n(v.A)} m × ${f.n(v.B)} m × ${f.n(v.Hh)} m`], [FC(f, "bir damla", "one drop", "ein Tropfen"), v.v + " mm³"], ["1 m³", "10⁹ mm³"]],
          FC(f, "damla tahmini", "drop estimate", "Tropfen-Schätzung")),
        text: X((w) => w("Boyutları {A} m × {B} m × {Hh} m olan dikdörtgenler prizması biçimindeki bir havuz, her biri {v} mm³ hacminde damlalarla doldurulsaydı kaç damla gerekirdi? Bu sayı a × 10ⁿ (1 ≤ a < 10, n tam sayı) biçiminde yazıldığında n kaçtır? (1 m = 1000 mm)",
          "How many drops of {v} mm³ each would be needed to fill a rectangular pool measuring {A} m × {B} m × {Hh} m? When this number is written as a × 10ⁿ (1 ≤ a < 10, n an integer), what is n? (1 m = 1000 mm)",
          "Wie viele Tropfen zu je {v} mm³ bräuchte man, um ein quaderförmiges Becken von {A} m × {B} m × {Hh} m zu füllen? Schreibt man diese Zahl als a × 10ⁿ (1 ≤ a < 10, n ganzzahlig), wie groß ist n? (1 m = 1000 mm)")),
        steps: X((w) => [
          w("Havuzun hacmi: {A}·{B}·{Hh} = {=A*B*Hh:1} m³. 1 m³ = (1000 mm)³ = 10⁹ mm³ olduğundan hacim {=A*B*Hh*1000000000} mm³ olur.", "Pool volume: {A}·{B}·{Hh} = {=A*B*Hh:1} m³. Since 1 m³ = (1000 mm)³ = 10⁹ mm³, the volume is {=A*B*Hh*1000000000} mm³.", "Beckenvolumen: {A}·{B}·{Hh} = {=A*B*Hh:1} m³. Da 1 m³ = (1000 mm)³ = 10⁹ mm³, ist das Volumen {=A*B*Hh*1000000000} mm³."),
          w("Damla sayısı = {=A*B*Hh*1000000000} / {v} = {=N} ≈ {=a:1} × " + ON + ". Buna göre n = {n}.", "Number of drops = {=A*B*Hh*1000000000} / {v} = {=N} ≈ {=a:1} × " + ON + ". So n = {n}.", "Anzahl Tropfen = {=A*B*Hh*1000000000} / {v} = {=N} ≈ {=a:1} × " + ON + ". Also n = {n}.")]),
      },
    ],
  });

  // =====================================================================================
  // 2) Açık uçlu: Eratosthenes'in yöntemiyle Dünya'nın çevresi (FİZ.9.1.3) — aile k1011-bilim-eratosthenes
  //    Paralel ışınlar: iki şehirdeki ışın açılarının farkı = merkez açı a. Ç = (360/a)·d.
  //    Güney şehrinde ışın–çubuk açısı b (k1'de 0: Güneş tam tepede), kuzey şehrinde b + a.
  // =====================================================================================
  const eraFig = (f, v, o) => {
    const s = f.svg(340, 240), cx = 200, cy = 226, R = 150, L = 26;
    const fS = v.b > 0 ? -10 : 0, fN = fS - 24; // açılar abartılı çizilir
    const P = (fi, r) => [cx + r * Math.sin(fi * RAD), cy - r * Math.cos(fi * RAD)];
    const a1 = P(-62, R), a2 = P(34, R);
    s.add(f.path(`M${a1[0].toFixed(1)},${a1[1].toFixed(1)} A${R},${R} 0 0 1 ${a2[0].toFixed(1)},${a2[1].toFixed(1)}`, "ln thick"));
    const [sx, sy] = P(fS, R), [stx, sty] = P(fS, R + L), [nx, ny] = P(fN, R), [ntx, nty] = P(fN, R + L);
    s.add(f.dashed(cx, cy, sx, sy), f.dashed(cx, cy, nx, ny), f.dot(cx, cy, 3), H(f, cx + 10, cy - 4, "O", { a: "start", cls: "mut" }));
    s.add(f.line(sx, sy, stx, sty, "ln thick"), f.line(nx, ny, ntx, nty, "ln thick"));
    s.add(f.arrow(stx, 22, stx, sty, "acc", 7), f.arrow(ntx, 22, ntx, nty, "acc", 7), f.arrow(ntx - 60, 22, ntx - 60, 62, "acc", 7));
    s.add(H(f, 214, 14, FC(f, "güneş ışınları", "sunrays", "Sonnenstrahlen"), { a: "start", cls: "mut" }));
    const [y1x, y1y] = P(fN, 30), [y2x, y2y] = P(fS, 30), [mx, my] = P(fS, 44);
    s.add(f.path(`M${y1x.toFixed(1)},${y1y.toFixed(1)} A30,30 0 0 1 ${y2x.toFixed(1)},${y2y.toFixed(1)}`, "thin"));
    s.add(H(f, mx + 8, my, f.n(v.a) + "°", { a: "start", cls: "b" }));
    s.add(H(f, ntx - 6, nty - 24, f.n(v.b + v.a) + "°", { a: "end", cls: "b" }));
    if (v.b > 0) s.add(H(f, stx + 8, sty - 20, f.n(v.b) + "°", { a: "start", cls: "b" }));
    s.add(H(f, ntx - 8, nty + 8, o.adN, { a: "end" }), H(f, stx + 10, sty + 8, o.adS, { a: "start" }));
    const [dx, dy] = P((fS + fN) / 2, R - 20);
    s.add(H(f, dx, dy, f.n(v.d) + " km", { cls: "mut" }));
    return s;
  };

  QB.add({
    id: "yazili-bilim-k1011-eratosthenes", subject: "fizik", topic: "bilim", grade: 9, level: 2,
    aile: "k1011-bilim-eratosthenes", type: "yazili", skills: ["model", "hesap", "gerekce"], outcome: "FİZ.9.1.3", beceri: ["KB2.15"],
    parts: [
      { kind: "number", points: 2, unit: "km", answer: "360 / a * d", decimals: 0,
        text: L3("Ölçümlere göre Dünya'nın çevresi kaç km bulunur?", "According to the measurements, what is the Earth's circumference, in km?", "Welcher Erdumfang in km ergibt sich aus den Messungen?"),
        partial: [{ points: 1, text: L3("İki yarıçap arasındaki merkez açının {a}° olduğunu gösterir.", "Shows that the central angle between the two radii is {a}°.", "Zeigt, dass der Mittelpunktswinkel zwischen den beiden Radien {a}° beträgt.") }],
        solution: L3("Güneş ışınları paralel geldiğinden iki şehirden Dünya'nın merkezine çizilen yarıçaplar arasındaki açı, iki şehirdeki ışın açılarının farkına eşittir: {=b+a:1}° − {b}° = {a}°. {d} km'lik yay, 360°'nin {a}°'lik kısmına karşılık gelir: Ç = (360 / {a})·{d} = {=360/a:0}·{d} = {=360/a*d:0} km.",
          "Since the sunrays are parallel, the angle between the radii drawn from the two cities to the Earth's centre equals the difference of the ray angles: {=b+a:1}° − {b}° = {a}°. The {d} km arc corresponds to {a}° out of 360°: C = (360 / {a})·{d} = {=360/a:0}·{d} = {=360/a*d:0} km.",
          "Da die Sonnenstrahlen parallel sind, ist der Winkel zwischen den Radien der beiden Städte zum Erdmittelpunkt gleich der Differenz der Strahlwinkel: {=b+a:1}° − {b}° = {a}°. Der Bogen von {d} km entspricht {a}° von 360°: U = (360 / {a})·{d} = {=360/a:0}·{d} = {=360/a*d:0} km.") },
      { kind: "number", points: 1, unit: "km", answer: "360 / a * d / 6", decimals: 0,
        text: L3("Bulduğunuz çevreye göre Dünya'nın yarıçapı kaç km'dir? (π = 3 alınız.)", "From the circumference you found, what is the Earth's radius, in km? (Take π = 3.)", "Wie groß ist der Erdradius in km nach dem gefundenen Umfang? (π = 3.)"),
        solution: L3("Ç = 2πR ⇒ R = {=360/a*d:0} / (2·3) = {=360/a*d/6:0} km.", "C = 2πR ⇒ R = {=360/a*d:0} / (2·3) = {=360/a*d/6:0} km.", "U = 2πR ⇒ R = {=360/a*d:0} / (2·3) = {=360/a*d/6:0} km.") },
      { kind: "select", points: 1, answer: "ans",
        options: ROT(L3("Güneş ışınları Dünya'ya paralel gelir.", "The sunrays reach the Earth parallel to each other.", "Die Sonnenstrahlen treffen parallel auf die Erde."),
          L3("Güneş Dünya'ya çok yakın olduğu için ışınlar tek bir noktadan yelpaze gibi yayılarak gelir.", "The Sun is so close that its rays arrive spreading out like a fan from one point.", "Die Sonne ist so nah, dass ihre Strahlen fächerförmig von einem Punkt kommen."),
          L3("Dünya'nın yüzeyi düzdür; çubukların hepsi birbirine paraleldir.", "The Earth's surface is flat; all the sticks are parallel to each other.", "Die Erdoberfläche ist eben; alle Stäbe sind zueinander parallel.")),
        text: L3("Bu hesaplamanın dayandığı temel varsayım hangisidir?", "Which basic assumption does this calculation rest on?", "Auf welcher Grundannahme beruht diese Rechnung?"),
        solution: L3("Güneş çok uzakta olduğundan ışınları Dünya'ya paralel gelir; ancak bu sayede iki şehirdeki açı farkı merkez açıya eşit olur. Dünya düz olsaydı paralel ışınlar iki çubukla aynı açıyı yapardı.", "The Sun is very far away, so its rays arrive parallel; only then does the difference of the angles equal the central angle. On a flat Earth, parallel rays would make the same angle with both sticks.", "Die Sonne ist sehr weit entfernt, daher kommen ihre Strahlen parallel an; nur dann ist die Winkeldifferenz gleich dem Mittelpunktswinkel. Auf einer flachen Erde bildeten parallele Strahlen mit beiden Stäben denselben Winkel.") },
      { kind: "number", points: 2, unit: "°", answer: "b + a * (1 + q)", decimals: 2,
        text: L3("Aynı gün ve aynı anda, kuzeydeki şehrin {=q*d:0} km daha kuzeyinde ve aynı boylamda bulunan bir şehirde düşey çubuk ile güneş ışınları arasındaki açı kaç derece ölçülür?", "On the same day at the same moment, what angle between a vertical stick and the sunrays is measured in a city {=q*d:0} km further north of the northern city, on the same meridian?", "Welcher Winkel zwischen senkrechtem Stab und Sonnenstrahlen wird am selben Tag zur selben Zeit in einer Stadt gemessen, die {=q*d:0} km weiter nördlich der nördlichen Stadt auf demselben Längengrad liegt?"),
        partial: [{ points: 1, text: L3("Açının kuzeye gidildikçe uzaklıkla orantılı arttığını kullanır.", "Uses that the angle grows in proportion to the distance travelled north.", "Nutzt, dass der Winkel proportional zur nach Norden zurückgelegten Strecke wächst.") }],
        solution: L3("Kuzeye her {d} km gidildiğinde açı {a}° artar. {=q*d:0} km için artış {a}·{=q*d:0}/{d} = {=a*q:2}°. Yeni açı: {=b+a:1}° + {=a*q:2}° = {=b+a*(1+q):2}°.", "Every {d} km northwards adds {a}° to the angle. For {=q*d:0} km the increase is {a}·{=q*d:0}/{d} = {=a*q:2}°. New angle: {=b+a:1}° + {=a*q:2}° = {=b+a*(1+q):2}°.", "Je {d} km nach Norden wächst der Winkel um {a}°. Für {=q*d:0} km beträgt der Zuwachs {a}·{=q*d:0}/{d} = {=a*q:2}°. Neuer Winkel: {=b+a:1}° + {=a*q:2}° = {=b+a*(1+q):2}°.") },
      { kind: "text",
        text: L3("Bu yöntem, doğrudan ölçülemeyen Dünya'nın çevresini nasıl ölçülebilir hâle getirir? Ölçümlerin neden aynı gün ve aynı anda (öğle vakti) yapılması gerektiğini açıklayınız ve sonucu etkileyebilecek iki hata kaynağı yazınız.", "How does this method make the Earth's circumference, which cannot be measured directly, measurable? Explain why the measurements must be made on the same day at the same moment (at noon), and give two sources of error that could affect the result.", "Wie macht diese Methode den direkt nicht messbaren Erdumfang messbar? Erkläre, warum die Messungen am selben Tag zur selben Zeit (mittags) erfolgen müssen, und nenne zwei Fehlerquellen, die das Ergebnis beeinflussen können."),
        model: L3("Dünya'nın çevresi doğrudan ölçülemez; yöntem, ölçülebilen iki büyüklüğü (iki şehir arasındaki uzaklık ve ışınların çubuklarla yaptığı açılar) paralel ışın varsayımı ve geometriyle birleştirerek dolaylı bir ölçüm yapar: {a}°'lik açı farkı {d} km'ye karşılık gelir. Güneş'in gökyüzündeki konumu gün boyunca ve günden güne değiştiği için açılar aynı gün aynı anda, Güneş en yüksekteyken ölçülmelidir; aksi hâlde açı farkı yalnızca şehirlerin konum farkından kaynaklanmaz. Hata kaynakları: şehirlerin tam aynı boylamda olmaması, uzaklığın kaba ölçülmesi, çubuğun tam düşey olmaması, gölgenin ucunun bulanık görünmesi.",
          "The circumference cannot be measured directly; the method combines two measurable quantities (the distance between the cities and the angles the rays make with the sticks) with the parallel-ray assumption and geometry, giving an indirect measurement: an angle difference of {a}° corresponds to {d} km. The Sun's position changes during the day and from day to day, so the angles must be measured on the same day at the same moment, when the Sun is highest; otherwise the angle difference would not come only from the cities' positions. Sources of error: the cities not lying exactly on the same meridian, a rough distance measurement, a stick that is not exactly vertical, a blurred shadow edge.",
          "Der Umfang ist nicht direkt messbar; die Methode verbindet zwei messbare Größen (Abstand der Städte und Winkel der Strahlen zu den Stäben) mit der Annahme paralleler Strahlen und Geometrie zu einer indirekten Messung: {a}° Winkeldifferenz entsprechen {d} km. Der Sonnenstand ändert sich im Tagesverlauf und von Tag zu Tag, deshalb müssen die Winkel am selben Tag zur selben Zeit bei Sonnenhöchststand gemessen werden; sonst stammt die Winkeldifferenz nicht nur von der Lage der Städte. Fehlerquellen: Städte nicht genau auf demselben Längengrad, grobe Entfernungsmessung, nicht genau senkrechter Stab, unscharfer Schattenrand."),
        rubric: [
          { points: 1, text: L3("Ölçülebilen uzaklık ve açının geometriyle birleştirildiğini (dolaylı ölçüm) açıklar.", "Explains that a measurable distance and angle are combined through geometry (indirect measurement).", "Erklärt, dass messbare Strecke und Winkel geometrisch verbunden werden (indirekte Messung).") },
          { points: 1, text: L3("Güneş'in konumu değiştiği için ölçümlerin aynı anda yapılması gerektiğini belirtir.", "States that the measurements must be simultaneous because the Sun's position changes.", "Nennt, dass gleichzeitig gemessen werden muss, weil sich der Sonnenstand ändert.") },
          { points: 1, text: L3("İki makul hata kaynağı yazar.", "Gives two reasonable sources of error.", "Nennt zwei sinnvolle Fehlerquellen.") },
        ] },
    ],
    scenarios: [
      { // k1 Eratosthenes, Siene ve İskenderiye
        vars: { rot: "0", ans: "1", a: "7.2", b: "0", d: { values: [780, 800, 820] }, q: { values: [0.5, 1] } },
        figure: (v, f) => eraFig(f, v, { adS: FC(f, "Siene", "Syene", "Syene"), adN: FC(f, "İskenderiye", "Alexandria", "Alexandria") }),
        text: T("MÖ 3. yüzyılda İskenderiye'de çalışan Eratosthenes, yaz gündönümünde öğle vakti Siene (bugünkü Asvan) kentinde güneş ışınlarının derin bir kuyunun dibine kadar ulaştığını, yani düşey geldiğini öğrenir. Aynı gün öğle vakti İskenderiye'de düşey bir çubuğun gölgesinden, ışınların düşeyle {a}° açı yaptığını ölçer. Siene, İskenderiye'nin yaklaşık {d} km güneyindedir ve iki kentin aynı boylamda olduğu kabul edilir (şekil ölçekli değildir). Aşağıdaki soruları cevaplayınız.",
          "In the 3rd century BC, Eratosthenes, working in Alexandria, learns that at noon on the summer solstice the sunrays in Syene (today's Aswan) reach the bottom of a deep well, i.e. they arrive vertically. At noon on the same day he measures from the shadow of a vertical stick in Alexandria that the rays make {a}° with the vertical. Syene lies about {d} km south of Alexandria, and the two cities are assumed to be on the same meridian (the figure is not to scale). Answer the following questions.",
          "Im 3. Jahrhundert v. Chr. erfährt Eratosthenes in Alexandria, dass mittags zur Sommersonnenwende in Syene (heute Assuan) die Sonnenstrahlen bis auf den Grund eines tiefen Brunnens fallen, also senkrecht einfallen. Am selben Tag mittags misst er am Schatten eines senkrechten Stabes in Alexandria, dass die Strahlen {a}° mit der Senkrechten bilden. Syene liegt etwa {d} km südlich von Alexandria; beide Städte gelten als auf demselben Längengrad (Abbildung nicht maßstäblich). Beantworte die folgenden Fragen."),
      },
      { // k2 Türkiye'de iki kardeş okul
        vars: { rot: "1", ans: "3", i: { values: [1, 2] }, a: "pick(i, 4.5, 3.6)", d: "pick(i, 500, 400)", b: { values: [36, 37] }, q: { values: [0.5, 1] } },
        figure: (v, f) => eraFig(f, v, { adS: FC(f, "A okulu", "school A", "Schule A"), adN: FC(f, "B okulu", "school B", "Schule B") }),
        text: T("Aynı boylamda bulunan iki kardeş okulun öğrencileri, Eratosthenes'in yöntemini denemek için ekinoks günü öğle vakti aynı anda düşey çubuklarının gölgelerini ölçüyor. Güneydeki A okulunda güneş ışınları düşey çubukla {b}°, {d} km kuzeydeki B okulunda ise {=b+a:1}° açı yapıyor (şekil ölçekli değildir). Aşağıdaki soruları cevaplayınız.",
          "Students of two partner schools on the same meridian try Eratosthenes' method: at noon on the equinox they measure the shadows of vertical sticks at the same moment. At school A in the south the sunrays make {b}° with the vertical stick; at school B, {d} km further north, they make {=b+a:1}° (the figure is not to scale). Answer the following questions.",
          "Schüler zweier Partnerschulen auf demselben Längengrad erproben die Methode des Eratosthenes: Am Tag der Tagundnachtgleiche messen sie mittags gleichzeitig die Schatten senkrechter Stäbe. An der südlichen Schule A bilden die Sonnenstrahlen {b}° mit dem Stab, an der {d} km nördlicher gelegenen Schule B {=b+a:1}° (Abbildung nicht maßstäblich). Beantworte die folgenden Fragen."),
      },
      { // k3 iki ülkeden okulların çevrim içi projesi
        vars: { rot: "2", ans: "2", i: { values: [1, 2, 3] }, a: "pick(i, 9, 8, 7.2)", d: "pick(i, 1000, 890, 800)", b: { values: [30, 31, 32] }, q: { values: [0.5, 1] } },
        figure: (v, f) => eraFig(f, v, { adS: FC(f, "güney ekibi", "south team", "Südteam"), adN: FC(f, "kuzey ekibi", "north team", "Nordteam") }),
        text: T("Farklı ülkelerden iki okul, çevrim içi bir bilim projesinde Eratosthenes'in deneyini birlikte tekrarlıyor. Ekipler aynı boylamdadır ve aralarındaki kuzey–güney uzaklığı {d} km'dir. Ekinoks günü öğle vakti aynı anda yapılan ölçümlerde güney ekibi ışınların düşey çubukla {b}°, kuzey ekibi {=b+a:1}° açı yaptığını buluyor (şekil ölçekli değildir). Aşağıdaki soruları cevaplayınız.",
          "Two schools from different countries repeat Eratosthenes' experiment together in an online science project. The teams are on the same meridian, {d} km apart north–south. Measuring at the same moment at noon on the equinox, the south team finds the rays make {b}° with the vertical stick and the north team finds {=b+a:1}° (the figure is not to scale). Answer the following questions.",
          "Zwei Schulen aus verschiedenen Ländern wiederholen in einem Online-Projekt gemeinsam das Experiment des Eratosthenes. Die Teams liegen auf demselben Längengrad, {d} km in Nord–Süd-Richtung voneinander entfernt. Bei gleichzeitigen Messungen mittags zur Tagundnachtgleiche findet das Südteam {b}° zwischen Strahlen und Stab, das Nordteam {=b+a:1}° (Abbildung nicht maßstäblich). Beantworte die folgenden Fragen."),
      },
      { // k4 iki kuzen telefonla ölçüyor
        vars: { rot: "0", ans: "1", i: { values: [1, 2] }, a: "pick(i, 6, 4.5)", d: "pick(i, 670, 500)", b: { values: [38, 40] }, q: { values: [0.5, 1] } },
        figure: (v, f) => eraFig(f, v, { adS: FC(f, "Deniz", "Deniz", "Deniz"), adN: FC(f, "Ece", "Ece", "Ece") }),
        text: T("Aynı boylamda, aralarında {d} km kuzey–güney uzaklığı bulunan iki şehirde yaşayan kuzenler Deniz ve Ece, ekinoks günü öğle vakti aynı anda bahçelerine diktikleri düşey çubukların gölgelerini ölçüp telefonla paylaşıyor. Güneydeki Deniz ışınların çubukla {b}°, kuzeydeki Ece {=b+a:1}° açı yaptığını buluyor (şekil ölçekli değildir). Aşağıdaki soruları cevaplayınız.",
          "Cousins Deniz and Ece live in two cities on the same meridian, {d} km apart north–south. At noon on the equinox they measure, at the same moment, the shadows of vertical sticks in their gardens and share the results by phone. Deniz in the south finds that the rays make {b}° with the stick; Ece in the north finds {=b+a:1}° (the figure is not to scale). Answer the following questions.",
          "Die Cousinen Deniz und Ece wohnen in zwei Städten auf demselben Längengrad, {d} km in Nord–Süd-Richtung voneinander entfernt. Mittags zur Tagundnachtgleiche messen sie gleichzeitig die Schatten senkrechter Stäbe im Garten und tauschen die Werte per Telefon aus. Deniz im Süden findet {b}° zwischen Strahlen und Stab, Ece im Norden {=b+a:1}° (Abbildung nicht maßstäblich). Beantworte die folgenden Fragen."),
      },
      { // k5 astronomi kulübü ve ortak okul
        vars: { rot: "1", ans: "3", i: { values: [1, 2, 3] }, a: "pick(i, 8, 9, 6)", d: "pick(i, 890, 1000, 670)", b: { values: [24, 26, 28] }, q: { values: [0.5, 1] } },
        figure: (v, f) => eraFig(f, v, { adS: FC(f, "ortak okul", "partner school", "Partnerschule"), adN: FC(f, "kulüp", "club", "AG") }),
        text: T("Bir lisenin astronomi kulübü, {d} km güneyde ve aynı boylamda bulunan ortak bir okulla birlikte ekinoks günü öğle vakti aynı anda gnomon (düşey çubuk) ölçümü yapıyor. Ortak okulda güneş ışınları çubukla {b}°, kulübün okulunda {=b+a:1}° açı yapıyor (şekil ölçekli değildir). Aşağıdaki soruları cevaplayınız.",
          "A high-school astronomy club and a partner school {d} km to the south on the same meridian make a gnomon (vertical stick) measurement at the same moment at noon on the equinox. At the partner school the sunrays make {b}° with the stick; at the club's school they make {=b+a:1}° (the figure is not to scale). Answer the following questions.",
          "Die Astronomie-AG eines Gymnasiums und eine {d} km südlich auf demselben Längengrad gelegene Partnerschule messen mittags zur Tagundnachtgleiche gleichzeitig mit einem Gnomon (senkrechter Stab). An der Partnerschule bilden die Strahlen {b}° mit dem Stab, an der Schule der AG {=b+a:1}° (Abbildung nicht maßstäblich). Beantworte die folgenden Fragen."),
      },
    ],
  });

  // =====================================================================================
  // 3) Açık uçlu: Galileo'nun eğik düzlem ve su saati deneyi (FİZ.9.1.3) — aile k1011-bilim-galileo
  //    Durgun bırakılan top, eşit zaman aralıklarında 1 : 3 : 5 : … oranında yol alır; toplam yol n²·x₁.
  //    Su saatinde akan su kütlesi geçen süreyle orantılıdır.
  // =====================================================================================
  const galFig = (f, v, o) => {
    const s = f.svg(340, 228), Ax = 20, Ay = 60, Bx = 262, By = 198, Lr = Math.hypot(Bx - Ax, By - Ay);
    const ux = (Bx - Ax) / Lr, uy = (By - Ay) / Lr, nx = uy, ny = -ux;
    s.add(f.poly([[Ax, Ay], [Ax, By], [Bx, By]], "obj"), f.ground(10, 330, By));
    for (let i = 0; i <= 4; i++) {
      const d = 10 + (i * i / 16) * 250, px = Ax + ux * d, py = Ay + uy * d;
      s.add(f.circle(px + nx * 7, py + ny * 7, 6, i === 0 ? "obj" : "ghost"), f.line(px, py, px - nx * 6, py - ny * 6, "thin"));
      s.add(H(f, px + nx * 24, py + ny * 24, String(i), { size: 10, cls: "mut" }));
    }
    s.add(H(f, 30, 28, FC(f, "1. aralık: ", "1st interval: ", "1. Intervall: ") + f.n(v.x1) + " cm", { a: "start" }));
    s.add(f.rect(276, 18, 44, 34, "obj"), f.rect(278, 28, 40, 22, "liq2"), f.line(298, 52, 298, 64, "ln"),
      f.circle(298, 72, 2.5, "liq2"), f.circle(298, 82, 2.5, "liq2"),
      f.polyline([[284, 90], [284, 114], [312, 114], [312, 90]], "ln"), f.rect(285, 104, 26, 10, "liq2"));
    s.add(H(f, 298, 128, FC(f, "su saati", "water clock", "Wasseruhr"), { cls: "mut" }), H(f, 298, 144, f.n(v.m0) + FC(f, " g / aralık", " g / interval", " g / Intervall"), { cls: "mut" }));
    s.add(H(f, 130, 218, o.ad, { cls: "mut" }));
    return s;
  };

  QB.add({
    id: "yazili-bilim-k1011-galileo-egik-duzlem", subject: "fizik", topic: "bilim", grade: 9, level: 2,
    aile: "k1011-bilim-galileo", type: "yazili", skills: ["veri", "hesap", "gerekce"], outcome: "FİZ.9.1.3", beceri: ["KB2.15"],
    parts: [
      { kind: "number", points: 2, unit: "cm", answer: "(2 * k - 1) * x1", decimals: 0,
        text: L3("Aynı düzen sürerse top {k}. zaman aralığında kaç cm yol alır?", "If the pattern continues, how many cm does the ball travel in the {k}th time interval?", "Wie viele cm legt die Kugel im {k}. Zeitintervall zurück, wenn sich das Muster fortsetzt?"),
        partial: [{ points: 1, text: L3("Ardışık aralıklardaki yolların 1 : 3 : 5 … (tek sayılar) oranında arttığını belirler.", "Identifies that the distances in successive intervals grow as 1 : 3 : 5 … (odd numbers).", "Erkennt, dass die Wege in aufeinanderfolgenden Intervallen wie 1 : 3 : 5 … (ungerade Zahlen) wachsen.") }],
        solution: L3("Aralıklardaki yollar {x1}, {=3*x1}, {=5*x1} cm; yani x₁'in 1, 3, 5 katı. {k}. aralıkta {=2*k-1}. tek sayı kadar: ({=2*k-1})·{x1} = {=(2*k-1)*x1} cm.", "The distances are {x1}, {=3*x1}, {=5*x1} cm, i.e. 1, 3, 5 times x₁. In the {k}th interval it is the {k}th odd number: ({=2*k-1})·{x1} = {=(2*k-1)*x1} cm.", "Die Wege sind {x1}, {=3*x1}, {=5*x1} cm, also das 1-, 3-, 5-Fache von x₁. Im {k}. Intervall die {k}. ungerade Zahl: ({=2*k-1})·{x1} = {=(2*k-1)*x1} cm.") },
      { kind: "number", points: 2, unit: "cm", answer: "k * k * x1", decimals: 0,
        text: L3("Top, bırakıldığı andan itibaren ilk {k} zaman aralığında toplam kaç cm yol alır?", "How many cm in total does the ball travel in the first {k} time intervals after release?", "Wie viele cm legt die Kugel in den ersten {k} Zeitintervallen nach dem Loslassen insgesamt zurück?"),
        solution: L3("Toplam = (1 + 3 + … + {=2*k-1})·{x1} = {k}²·{x1} = {=k*k*x1} cm. Toplam yol, geçen sürenin karesiyle orantılıdır.", "Total = (1 + 3 + … + {=2*k-1})·{x1} = {k}²·{x1} = {=k*k*x1} cm. The total distance is proportional to the square of the elapsed time.", "Gesamt = (1 + 3 + … + {=2*k-1})·{x1} = {k}²·{x1} = {=k*k*x1} cm. Der Gesamtweg ist proportional zum Quadrat der verstrichenen Zeit.") },
      { kind: "number", points: 2, unit: "cm", answer: "(Mw / m0) * (Mw / m0) * x1", decimals: 0,
        text: L3("Top bırakıldığı andan rampanın sonuna varana kadar su saatinden toplam {Mw} g su akıyor. Topun rampa boyunca aldığı toplam yol kaç cm'dir?", "From release until the ball reaches the end of the ramp, a total of {Mw} g of water flows from the water clock. What total distance does the ball travel along the ramp, in cm?", "Vom Loslassen bis zum Ende der Rampe fließen insgesamt {Mw} g Wasser aus der Wasseruhr. Welchen Gesamtweg legt die Kugel auf der Rampe zurück, in cm?"),
        partial: [{ points: 1, text: L3("Akan su kütlesinin süreyle orantılı olduğunu kullanarak aralık sayısını bulur.", "Uses that the mass of water is proportional to time to find the number of intervals.", "Bestimmt die Anzahl der Intervalle mit der Proportionalität von Wassermasse und Zeit.") }],
        solution: L3("Su saatinden akan su kütlesi geçen süreyle orantılıdır: {Mw} g / {m0} g = {=Mw/m0} aralık. Toplam yol = {=Mw/m0}²·{x1} = {=(Mw/m0)*(Mw/m0)*x1} cm.", "The mass of water from the clock is proportional to the elapsed time: {Mw} g / {m0} g = {=Mw/m0} intervals. Total distance = {=Mw/m0}²·{x1} = {=(Mw/m0)*(Mw/m0)*x1} cm.", "Die ausgeflossene Wassermasse ist proportional zur Zeit: {Mw} g / {m0} g = {=Mw/m0} Intervalle. Gesamtweg = {=Mw/m0}²·{x1} = {=(Mw/m0)*(Mw/m0)*x1} cm.") },
      { kind: "select", points: 1, answer: "ans",
        options: ROT(L3("Topun sürati eşit zaman aralıklarında eşit miktarda artar.", "The ball's speed increases by equal amounts in equal time intervals.", "Die Geschwindigkeit der Kugel nimmt in gleichen Zeitintervallen um gleiche Beträge zu."),
          L3("Top sabit süratle hareket eder; eşit zamanlarda eşit yollar alır.", "The ball moves at constant speed, covering equal distances in equal times.", "Die Kugel bewegt sich gleichförmig und legt in gleichen Zeiten gleiche Wege zurück."),
          L3("Topun sürati zamanla azalır.", "The ball's speed decreases with time.", "Die Geschwindigkeit der Kugel nimmt mit der Zeit ab.")),
        text: L3("Bu ölçümlere göre topun hareketi için hangisi söylenebilir?", "Based on these measurements, which statement describes the ball's motion?", "Welche Aussage beschreibt nach diesen Messungen die Bewegung der Kugel?"),
        solution: L3("Her aralıkta alınan yol bir öncekinden 2x₁ = {=2*x1} cm fazladır; bu, ortalama süratin her aralıkta aynı miktarda arttığını, yani düzgün hızlandığını gösterir.", "Each interval's distance exceeds the previous one by 2x₁ = {=2*x1} cm, so the average speed rises by the same amount each interval: the ball speeds up uniformly.", "Jeder Intervallweg ist um 2x₁ = {=2*x1} cm größer als der vorige; die mittlere Geschwindigkeit wächst also in jedem Intervall gleich stark: gleichmäßige Beschleunigung.") },
      { kind: "text",
        text: L3("Bu deneyde serbest düşme yerine neden eğik düzlem kullanıldığını ve zamanın su saatiyle nasıl ölçüldüğünü açıklayınız. Galileo'nun yaklaşımının, hareketi yalnızca düşünerek açıklayan önceki görüşlerden farkını yazınız.", "Explain why an inclined plane was used instead of free fall and how time was measured with the water clock. Explain how Galileo's approach differed from earlier views that explained motion by reasoning alone.", "Erkläre, warum statt des freien Falls eine schiefe Ebene benutzt wurde und wie die Zeit mit der Wasseruhr gemessen wurde. Beschreibe, wie sich Galileis Vorgehen von früheren Ansichten unterschied, die Bewegung allein durch Nachdenken erklärten."),
        model: L3("Serbest düşmede cisim çok hızlı hareket ettiği için o dönemin araçlarıyla kısa süreleri ölçmek zordu; eğik düzlem hareketi yavaşlatır ama hareketin türünü (düzgün hızlanma) değiştirmez. Su saatinde ince bir delikten neredeyse sabit akışla akan suyun kütlesi geçen süreyle orantılıdır; akan su tartılarak süre bulunur (her {m0} g bir zaman aralığıdır). Galileo, eski otoritelerin yalnızca düşünceye dayanan açıklamalarını kabul etmek yerine ölçüm yaptı, deneyi defalarca tekrarladı ve sonucunu matematiksel bir ilişkiyle (yol, zamanın karesiyle orantılı) ifade etti.",
          "In free fall the object moves so fast that short times were hard to measure with the tools of the time; the inclined plane slows the motion without changing its type (uniform acceleration). In the water clock, water flows through a small hole at an almost steady rate, so its mass is proportional to the elapsed time; weighing the water gives the time (each {m0} g is one interval). Instead of accepting older authorities' explanations based on reasoning alone, Galileo measured, repeated the experiment many times and expressed the result as a mathematical relation (distance proportional to the square of time).",
          "Beim freien Fall ist der Körper so schnell, dass kurze Zeiten mit damaligen Mitteln kaum messbar waren; die schiefe Ebene verlangsamt die Bewegung, ohne ihre Art (gleichmäßige Beschleunigung) zu ändern. Bei der Wasseruhr fließt Wasser fast gleichmäßig durch eine kleine Öffnung; seine Masse ist proportional zur Zeit, Wiegen ergibt die Zeit (je {m0} g ein Intervall). Statt Erklärungen älterer Autoritäten zu übernehmen, die allein auf Nachdenken beruhten, maß Galilei, wiederholte den Versuch oft und fasste das Ergebnis in eine mathematische Beziehung (Weg proportional zum Quadrat der Zeit)."),
        rubric: [
          { points: 1, text: L3("Eğik düzlemin hareketi yavaşlatıp zaman ölçümünü olanaklı kıldığını açıklar.", "Explains that the inclined plane slows the motion so time can be measured.", "Erklärt, dass die schiefe Ebene die Bewegung verlangsamt und so Zeitmessung ermöglicht.") },
          { points: 1, text: L3("Akan su kütlesinin süreyle orantılı olduğunu belirtir.", "States that the mass of water that flows is proportional to time.", "Nennt, dass die ausgeflossene Wassermasse proportional zur Zeit ist.") },
          { points: 1, text: L3("Ölçüme ve tekrarlı deneye dayanmanın farkını açıklar.", "Explains the difference made by relying on measurement and repeated experiment.", "Erklärt den Unterschied, den Messung und wiederholtes Experiment ausmachen.") },
        ] },
    ],
    scenarios: [
      { // k1 Galileo, 17. yüzyıl başı
        vars: { rot: "0", ans: "1", x1: { values: [2, 3] }, k: { values: [4, 5] }, j: { values: [6, 7] }, m0: { values: [20, 25] }, Mw: "j * m0" },
        figure: (v, f) => galFig(f, v, { ad: FC(f, "tahta oluk ve bronz top", "wooden groove and bronze ball", "Holzrinne und Bronzekugel") }),
        text: T("17. yüzyılın başında Galileo, düzgün cilalanmış uzun bir tahta oluğu hafifçe eğip içinden bronz bir topu durgun hâlden bırakıyor. Zamanı ölçmek için büyük bir kaptan ince bir borudan akan suyu topluyor; her {m0} g su aktığında (eşit zaman aralıkları) topun yerini işaretliyor. Top 1. aralıkta {x1} cm, 2. aralıkta {=3*x1} cm, 3. aralıkta {=5*x1} cm yol alıyor (şekil ölçekli değildir). Aşağıdaki soruları cevaplayınız.",
          "At the beginning of the 17th century Galileo slightly tilts a long, smoothly polished wooden groove and releases a bronze ball from rest in it. To measure time he collects water flowing from a large vessel through a thin pipe; each time {m0} g of water has flowed (equal time intervals) he marks the ball's position. The ball travels {x1} cm in the 1st interval, {=3*x1} cm in the 2nd and {=5*x1} cm in the 3rd (the figure is not to scale). Answer the following questions.",
          "Anfang des 17. Jahrhunderts neigt Galilei eine lange, glatt polierte Holzrinne leicht und lässt darin eine Bronzekugel aus der Ruhe los. Zur Zeitmessung fängt er Wasser auf, das aus einem großen Gefäß durch ein dünnes Rohr fließt; jedes Mal, wenn {m0} g geflossen sind (gleiche Zeitintervalle), markiert er die Lage der Kugel. Die Kugel legt im 1. Intervall {x1} cm, im 2. {=3*x1} cm und im 3. {=5*x1} cm zurück (Abbildung nicht maßstäblich). Beantworte die folgenden Fragen."),
      },
      { // k2 bilim müzesinde canlandırma
        vars: { rot: "1", ans: "3", x1: { values: [3, 4] }, k: { values: [4, 5] }, j: { values: [6, 7] }, m0: { values: [30, 40] }, Mw: "j * m0" },
        figure: (v, f) => galFig(f, v, { ad: FC(f, "müzedeki canlandırma", "museum re-enactment", "Nachstellung im Museum") }),
        text: T("Bir bilim müzesinde rehber, Galileo'nun eğik düzlem deneyini canlandırıyor. Ahşap rampadan durgun hâlden bırakılan topun konumu, rampanın yanındaki su saatinden her {m0} g su aktığında (eşit zaman aralıkları) işaretleniyor. Top 1. aralıkta {x1} cm, 2. aralıkta {=3*x1} cm, 3. aralıkta {=5*x1} cm yol alıyor (şekil ölçekli değildir). Aşağıdaki soruları cevaplayınız.",
          "In a science museum a guide re-enacts Galileo's inclined-plane experiment. A ball is released from rest on a wooden ramp, and its position is marked each time {m0} g of water has flowed from a water clock beside the ramp (equal time intervals). The ball travels {x1} cm in the 1st interval, {=3*x1} cm in the 2nd and {=5*x1} cm in the 3rd (the figure is not to scale). Answer the following questions.",
          "In einem Wissenschaftsmuseum stellt ein Guide Galileis Versuch mit der schiefen Ebene nach. Eine Kugel wird auf einer Holzrampe aus der Ruhe losgelassen; ihre Lage wird jedes Mal markiert, wenn aus einer Wasseruhr neben der Rampe {m0} g Wasser geflossen sind (gleiche Zeitintervalle). Die Kugel legt im 1. Intervall {x1} cm, im 2. {=3*x1} cm und im 3. {=5*x1} cm zurück (Abbildung nicht maßstäblich). Beantworte die folgenden Fragen."),
      },
      { // k3 lise fizik kulübü
        vars: { rot: "2", ans: "2", x1: { values: [4, 5] }, k: { values: [4, 5] }, j: { values: [6, 7] }, m0: { values: [25, 50] }, Mw: "j * m0" },
        figure: (v, f) => galFig(f, v, { ad: FC(f, "kulüp deneyi", "club experiment", "AG-Versuch") }),
        text: T("Bir lisenin fizik kulübü, Galileo'nun deneyini tekrarlamak için alüminyum bir rayı eğiyor ve tabanı delinmiş bir plastik şişeden su saati yapıyor. Raydan durgun hâlden bırakılan çelik topun konumu, şişeden her {m0} g su aktığında (eşit zaman aralıkları) işaretleniyor. Top 1. aralıkta {x1} cm, 2. aralıkta {=3*x1} cm, 3. aralıkta {=5*x1} cm yol alıyor (şekil ölçekli değildir). Aşağıdaki soruları cevaplayınız.",
          "To repeat Galileo's experiment, a high-school physics club tilts an aluminium rail and makes a water clock from a plastic bottle with a hole in its base. A steel ball is released from rest on the rail, and its position is marked each time {m0} g of water has flowed from the bottle (equal time intervals). The ball travels {x1} cm in the 1st interval, {=3*x1} cm in the 2nd and {=5*x1} cm in the 3rd (the figure is not to scale). Answer the following questions.",
          "Um Galileis Versuch zu wiederholen, neigt die Physik-AG eines Gymnasiums eine Aluminiumschiene und baut aus einer Plastikflasche mit Loch im Boden eine Wasseruhr. Eine Stahlkugel wird auf der Schiene aus der Ruhe losgelassen; ihre Lage wird jedes Mal markiert, wenn {m0} g Wasser aus der Flasche geflossen sind (gleiche Zeitintervalle). Die Kugel legt im 1. Intervall {x1} cm, im 2. {=3*x1} cm und im 3. {=5*x1} cm zurück (Abbildung nicht maßstäblich). Beantworte die folgenden Fragen."),
      },
      { // k4 belgesel çekimi
        vars: { rot: "0", ans: "1", x1: { values: [2, 4] }, k: { values: [4, 5] }, j: { values: [6, 7] }, m0: { values: [40, 50] }, Mw: "j * m0" },
        figure: (v, f) => galFig(f, v, { ad: FC(f, "belgesel çekimi", "documentary shoot", "Dokumentardreh") }),
        text: T("Bilim tarihi üzerine bir belgesel çeken ekip, Galileo'nun eğik düzlem deneyini dönemin malzemelerine benzer araçlarla kuruyor. Eğik oluktan durgun hâlden bırakılan topun konumu, su saatinden her {m0} g su aktığında (eşit zaman aralıkları) kameraya işaretleniyor. Top 1. aralıkta {x1} cm, 2. aralıkta {=3*x1} cm, 3. aralıkta {=5*x1} cm yol alıyor (şekil ölçekli değildir). Aşağıdaki soruları cevaplayınız.",
          "A team filming a documentary on the history of science sets up Galileo's inclined-plane experiment with tools similar to those of his time. A ball is released from rest in a tilted groove, and its position is marked for the camera each time {m0} g of water has flowed from the water clock (equal time intervals). The ball travels {x1} cm in the 1st interval, {=3*x1} cm in the 2nd and {=5*x1} cm in the 3rd (the figure is not to scale). Answer the following questions.",
          "Ein Team, das eine Dokumentation zur Wissenschaftsgeschichte dreht, baut Galileis Versuch mit der schiefen Ebene mit zeitgemäß wirkenden Mitteln nach. Eine Kugel wird in einer geneigten Rinne aus der Ruhe losgelassen; ihre Lage wird für die Kamera markiert, sobald jeweils {m0} g Wasser aus der Wasseruhr geflossen sind (gleiche Zeitintervalle). Die Kugel legt im 1. Intervall {x1} cm, im 2. {=3*x1} cm und im 3. {=5*x1} cm zurück (Abbildung nicht maßstäblich). Beantworte die folgenden Fragen."),
      },
      { // k5 bilim şenliği standı
        vars: { rot: "1", ans: "3", x1: { values: [3, 5] }, k: { values: [4, 5] }, j: { values: [6, 7] }, m0: { values: [20, 30] }, Mw: "j * m0" },
        figure: (v, f) => galFig(f, v, { ad: FC(f, "şenlik standı", "festival stand", "Feststand") }),
        text: T("Bir bilim şenliğindeki standda öğrenciler, ziyaretçilere Galileo'nun deneyini gösteriyor. Eğik bir rampadan durgun hâlden bırakılan topun konumu, damlatmalı su saatinden her {m0} g su aktığında (eşit zaman aralıkları) rampaya yapıştırılan kâğıda işaretleniyor. Top 1. aralıkta {x1} cm, 2. aralıkta {=3*x1} cm, 3. aralıkta {=5*x1} cm yol alıyor (şekil ölçekli değildir). Aşağıdaki soruları cevaplayınız.",
          "At a science festival stand, students show visitors Galileo's experiment. A ball is released from rest on an inclined ramp, and its position is marked on paper stuck to the ramp each time {m0} g of water has flowed from a dripping water clock (equal time intervals). The ball travels {x1} cm in the 1st interval, {=3*x1} cm in the 2nd and {=5*x1} cm in the 3rd (the figure is not to scale). Answer the following questions.",
          "An einem Stand auf einem Wissenschaftsfest zeigen Schüler Galileis Versuch. Eine Kugel wird auf einer schiefen Rampe aus der Ruhe losgelassen; ihre Lage wird auf einem aufgeklebten Papier markiert, sobald jeweils {m0} g Wasser aus einer Tropf-Wasseruhr geflossen sind (gleiche Zeitintervalle). Die Kugel legt im 1. Intervall {x1} cm, im 2. {=3*x1} cm und im 3. {=5*x1} cm zurück (Abbildung nicht maßstäblich). Beantworte die folgenden Fragen."),
      },
    ],
  });

  // =====================================================================================
  // 4) Açık uçlu: deprem istasyonunda jeofizik çalışması (FİZ.9.1.4 kariyer) — aile k1011-bilim-jeofizik
  //    P ve S dalgaları aynı yolu farklı süratle alır: Δt = d/vS − d/vP ⇒ d = Δt·vP·vS / (vP − vS).
  // =====================================================================================
  const sisFig = (f, v, o) => {
    const s = f.svg(340, 196), y0 = 92, xP = 60, xS = xP + 12.5 * v.dt;
    s.add(f.arrow(20, 146, 328, 146, "ln", 7), H(f, 328, 132, "t", { cls: "mut" }));
    const pts = [[24, y0], [xP, y0]];
    let sg = -1;
    for (let x = xP + 4; x < xS; x += 4) { sg = -sg; pts.push([x, y0 + sg * Math.max(2.5, 8 - (x - xP) * 0.05)]); }
    pts.push([xS, y0]);
    for (let x = xS + 4; x < 322; x += 4) { sg = -sg; pts.push([x, y0 + sg * Math.max(3, 30 - (x - xS) * 0.22)]); }
    pts.push([322, y0]);
    s.add(f.polyline(pts, "plot"));
    s.add(f.dashed(xP, 56, xP, 146), f.dashed(xS, 50, xS, 146), H(f, xP, 46, "P", { cls: "b" }), H(f, xS, 38, "S", { cls: "b" }));
    s.add(f.dimH(xP, xS, 162, "Δt = " + f.n(v.dt) + " s", true, true));
    s.add(H(f, 24, 16, o.ad, { a: "start", cls: "mut" }));
    return s;
  };

  QB.add({
    id: "yazili-bilim-k1011-deprem-istasyonu", subject: "fizik", topic: "bilim", grade: 9, level: 2,
    aile: "k1011-bilim-jeofizik", type: "yazili", skills: ["veri", "hesap", "gerekce"], outcome: "FİZ.9.1.4", beceri: ["KB2.8"],
    parts: [
      { kind: "number", points: 2, unit: "km", answer: "dt * vP * vS / (vP - vS)", decimals: 0,
        text: L3("Depremin merkezi istasyona kaç km uzaktadır?", "How far is the earthquake's focus from the station, in km?", "Wie weit ist der Erdbebenherd von der Station entfernt, in km?"),
        partial: [{ points: 1, text: L3("Δt = d/v_S − d/v_P denklemini kurar.", "Sets up Δt = d/v_S − d/v_P.", "Stellt Δt = d/v_S − d/v_P auf.") }],
        solution: L3("İki dalga aynı d yolunu alır: Δt = d/{vS} − d/{vP}. Buradan d = Δt·{vP}·{vS} / ({vP} − {vS}) = {dt}·{=vP*vS/(vP-vS):0} = {=dt*vP*vS/(vP-vS):0} km.", "Both waves cover the same distance d: Δt = d/{vS} − d/{vP}. Hence d = Δt·{vP}·{vS} / ({vP} − {vS}) = {dt}·{=vP*vS/(vP-vS):0} = {=dt*vP*vS/(vP-vS):0} km.", "Beide Wellen legen denselben Weg d zurück: Δt = d/{vS} − d/{vP}. Also d = Δt·{vP}·{vS} / ({vP} − {vS}) = {dt}·{=vP*vS/(vP-vS):0} = {=dt*vP*vS/(vP-vS):0} km.") },
      { kind: "number", points: 1, unit: "s", answer: "dt * vS / (vP - vS)", decimals: 1,
        text: L3("P dalgası, deprem anından kaç saniye sonra istasyona ulaşmıştır?", "How many seconds after the earthquake did the P wave reach the station?", "Wie viele Sekunden nach dem Beben erreichte die P-Welle die Station?"),
        solution: L3("t_P = d / v_P = {=dt*vP*vS/(vP-vS):0} / {vP} = {=dt*vS/(vP-vS):1} s.", "t_P = d / v_P = {=dt*vP*vS/(vP-vS):0} / {vP} = {=dt*vS/(vP-vS):1} s.", "t_P = d / v_P = {=dt*vP*vS/(vP-vS):0} / {vP} = {=dt*vS/(vP-vS):1} s.") },
      { kind: "number", points: 2, unit: "s", answer: "dt + e * (vP - vS) / (vP * vS)", decimals: 1,
        text: L3("Aynı depremi, merkezden bu istasyona göre {e} km daha uzakta bulunan ikinci bir istasyon da kaydediyor. İkinci istasyonda P ve S dalgalarının varış süreleri arasındaki fark kaç saniyedir?", "A second station, {e} km further from the focus than this one, also records the earthquake. What is the difference between the arrival times of the P and S waves at the second station, in seconds?", "Eine zweite Station, {e} km weiter vom Herd entfernt als diese, zeichnet dasselbe Beben auf. Wie groß ist dort der Unterschied der Ankunftszeiten von P- und S-Welle, in Sekunden?"),
        partial: [{ points: 1, text: L3("İkinci istasyonun uzaklığını {=dt*vP*vS/(vP-vS)+e:0} km olarak bulur.", "Finds the second station's distance as {=dt*vP*vS/(vP-vS)+e:0} km.", "Bestimmt die Entfernung der zweiten Station zu {=dt*vP*vS/(vP-vS)+e:0} km.") }],
        solution: L3("d₂ = {=dt*vP*vS/(vP-vS):0} + {e} = {=dt*vP*vS/(vP-vS)+e:0} km. Δt₂ = d₂/{vS} − d₂/{vP} = {=(dt*vP*vS/(vP-vS)+e)/vS:1} − {=(dt*vP*vS/(vP-vS)+e)/vP:1} = {=dt+e*(vP-vS)/(vP*vS):1} s. Uzaklık arttıkça fark da artar.", "d₂ = {=dt*vP*vS/(vP-vS):0} + {e} = {=dt*vP*vS/(vP-vS)+e:0} km. Δt₂ = d₂/{vS} − d₂/{vP} = {=(dt*vP*vS/(vP-vS)+e)/vS:1} − {=(dt*vP*vS/(vP-vS)+e)/vP:1} = {=dt+e*(vP-vS)/(vP*vS):1} s. The farther the station, the larger the gap.", "d₂ = {=dt*vP*vS/(vP-vS):0} + {e} = {=dt*vP*vS/(vP-vS)+e:0} km. Δt₂ = d₂/{vS} − d₂/{vP} = {=(dt*vP*vS/(vP-vS)+e)/vS:1} − {=(dt*vP*vS/(vP-vS)+e)/vP:1} = {=dt+e*(vP-vS)/(vP*vS):1} s. Je weiter die Station, desto größer der Abstand.") },
      { kind: "select", points: 1, answer: "ans",
        options: ROT(L3("En az üç istasyon", "At least three stations", "Mindestens drei Stationen"),
          L3("Tek istasyon yeterlidir.", "One station is enough.", "Eine Station genügt."),
          L3("En az iki istasyon", "At least two stations", "Mindestens zwei Stationen")),
        text: L3("Depremin yerini harita üzerinde kesin olarak belirlemek için en az kaç istasyonun kaydı gerekir?", "How many stations' records are needed at least to pinpoint the earthquake's location on a map?", "Wie viele Stationen braucht man mindestens, um den Ort des Bebens auf der Karte genau zu bestimmen?"),
        solution: L3("Bir istasyon yalnızca uzaklığı verir; deprem o istasyon merkezli bir çemberin üzerindedir. İki çember iki noktada kesişir; üçüncü çember bu noktalardan birini seçer. Bu yüzden en az üç istasyon gerekir.", "One station gives only the distance: the quake lies on a circle centred on it. Two circles meet at two points; a third circle picks one of them. So at least three stations are needed.", "Eine Station liefert nur die Entfernung: Das Beben liegt auf einem Kreis um sie. Zwei Kreise schneiden sich in zwei Punkten; ein dritter Kreis wählt einen davon. Also braucht man mindestens drei Stationen.") },
      { kind: "text",
        text: L3("Bu tür hesaplamaları meslek olarak yapan kişilerin hangi mesleklerden olduğunu ve çalışabilecekleri iki kurum ya da kuruluş türünü yazınız. Bu işte fiziğin hangi alt dallarından yararlanıldığını birer örnekle açıklayınız.", "Name the professions of people who do such calculations for a living and two kinds of institutions or organisations where they can work. Explain, with an example for each, which branches of physics this work draws on.", "Nenne Berufe von Menschen, die solche Berechnungen beruflich durchführen, und zwei Arten von Einrichtungen oder Organisationen, in denen sie arbeiten können. Erkläre mit je einem Beispiel, auf welche Teilgebiete der Physik sich diese Arbeit stützt."),
        model: L3("Bu hesaplamaları sismologlar, jeofizik mühendisleri ve yer bilimleri alanında çalışan fizikçiler yapar. Deprem gözlem merkezlerinde ve rasathanelerde, üniversitelerin araştırma laboratuvarlarında, afet ve acil durum kurumlarında, maden ve enerji arama şirketlerinde ya da deprem algılayıcısı üreten teknoloji firmalarında çalışabilirler. Dalgaların sürati ve yol–zaman hesabı mekanik ve dalgalar alt dalıyla, sismometrenin titreşimi elektrik sinyaline çevirmesi elektrik ve manyetizma alt dalıyla ilgilidir; kayıtlar bilgisayarla işlenir.",
          "These calculations are done by seismologists, geophysical engineers and physicists working in earth sciences. They can work at earthquake observation centres and observatories, university research laboratories, disaster and emergency agencies, mining and energy exploration companies, or technology firms that build earthquake sensors. Wave speeds and distance–time calculations belong to mechanics and waves; a seismometer turning vibrations into an electrical signal relies on electricity and magnetism; the records are processed by computer.",
          "Solche Berechnungen führen Seismologen, Geophysik-Ingenieure und in den Geowissenschaften tätige Physiker durch. Sie arbeiten in Erdbebenwarten und Observatorien, in Forschungslaboren von Universitäten, bei Katastrophenschutzbehörden, bei Bergbau- und Energieerkundungsfirmen oder bei Technologiefirmen, die Erdbebensensoren bauen. Wellengeschwindigkeit und Weg-Zeit-Rechnung gehören zu Mechanik und Wellenlehre; dass ein Seismometer Schwingungen in ein elektrisches Signal umwandelt, beruht auf Elektrizität und Magnetismus; die Aufzeichnungen werden am Computer ausgewertet."),
        rubric: [
          { points: 1, text: L3("Uygun bir meslek (sismolog, jeofizik mühendisi vb.) yazar.", "Names a suitable profession (seismologist, geophysical engineer, etc.).", "Nennt einen passenden Beruf (Seismologe, Geophysik-Ingenieur usw.).") },
          { points: 1, text: L3("İki uygun kurum ya da kuruluş türü yazar.", "Names two suitable kinds of institutions or organisations.", "Nennt zwei passende Arten von Einrichtungen.") },
          { points: 1, text: L3("En az iki fizik alt dalını işle ilişkilendirerek örnekler.", "Links at least two branches of physics to the work with examples.", "Verknüpft mindestens zwei Teilgebiete der Physik mit Beispielen mit der Arbeit.") },
        ] },
    ],
    scenarios: [
      { // k1 deprem gözlem merkezinde staj
        vars: { rot: "0", ans: "1", i: { values: [1, 2] }, vP: "pick(i, 6, 8, 6, 7.5)", vS: "pick(i, 4, 4, 3.6, 5)", dt: { values: [5, 8, 10] }, c: { values: [2, 3, 5] }, e: "c * pick(i, 12, 8, 9, 15)" },
        figure: (v, f) => sisFig(f, v, { ad: FC(f, "staj: istasyon kaydı", "internship: station record", "Praktikum: Stationsaufzeichnung") }),
        text: T("Jeofizik mühendisliği okuyan bir öğrenci, yaz stajını bir deprem gözlem merkezinde yapıyor. Bir gün küçük bir depremin kaydını inceliyor: istasyondaki sismometreye önce P dalgaları, {dt} s sonra S dalgaları ulaşıyor (şekil). Bölgede P dalgalarının sürati {vP} km/s, S dalgalarının sürati {vS} km/s kabul ediliyor ve dalgaların düz bir yolla geldiği varsayılıyor. Aşağıdaki soruları cevaplayınız.",
          "A geophysical engineering student does a summer internship at an earthquake observation centre. One day she examines the record of a small earthquake: the P waves reach the station's seismometer first and the S waves arrive {dt} s later (figure). In the region the P-wave speed is taken as {vP} km/s and the S-wave speed as {vS} km/s, and the waves are assumed to travel along a straight path. Answer the following questions.",
          "Eine Studentin der Geophysik macht ihr Sommerpraktikum in einer Erdbebenwarte. Eines Tages untersucht sie die Aufzeichnung eines kleinen Bebens: Am Seismometer der Station treffen zuerst die P-Wellen ein, {dt} s später die S-Wellen (Abbildung). In der Region gelten {vP} km/s für P-Wellen und {vS} km/s für S-Wellen; die Wellen sollen auf geradem Weg laufen. Beantworte die folgenden Fragen."),
      },
      { // k2 sismolog okul ziyaretinde
        vars: { rot: "1", ans: "3", i: { values: [2, 3] }, vP: "pick(i, 6, 8, 6, 7.5)", vS: "pick(i, 4, 4, 3.6, 5)", dt: { values: [6, 9, 12] }, c: { values: [2, 3, 5] }, e: "c * pick(i, 12, 8, 9, 15)" },
        figure: (v, f) => sisFig(f, v, { ad: FC(f, "sismologun gösterdiği kayıt", "record shown by the seismologist", "Aufzeichnung der Seismologin") }),
        text: T("Okulu ziyaret eden bir sismolog, öğrencilere geçen hafta kaydedilen bir depremin sismogramını gösteriyor. Kayıtta P dalgaları ile S dalgaları arasındaki varış farkı {dt} s'dir (şekil). Sismolog, bölgede P dalgalarının {vP} km/s, S dalgalarının {vS} km/s süratle ilerlediğini ve dalgaların düz bir yol izlediğini kabul etmelerini istiyor. Aşağıdaki soruları cevaplayınız.",
          "A seismologist visiting a school shows the students the seismogram of an earthquake recorded last week. On the record, the S waves arrive {dt} s after the P waves (figure). The seismologist asks them to assume that P waves travel at {vP} km/s and S waves at {vS} km/s in the region, along a straight path. Answer the following questions.",
          "Eine Seismologin besucht eine Schule und zeigt das Seismogramm eines Bebens von letzter Woche. Darin treffen die S-Wellen {dt} s nach den P-Wellen ein (Abbildung). Sie bittet, anzunehmen, dass P-Wellen in der Region {vP} km/s und S-Wellen {vS} km/s schnell sind und geradlinig laufen. Beantworte die folgenden Fragen."),
      },
      { // k3 deprem bilinci kulübü rasathane gezisinde
        vars: { rot: "2", ans: "2", i: { values: [1, 4] }, vP: "pick(i, 6, 8, 6, 7.5)", vS: "pick(i, 4, 4, 3.6, 5)", dt: { values: [4, 6, 8] }, c: { values: [2, 3, 5] }, e: "c * pick(i, 12, 8, 9, 15)" },
        figure: (v, f) => sisFig(f, v, { ad: FC(f, "rasathane ekranı", "observatory screen", "Bildschirm der Sternwarte") }),
        text: T("Bir lisenin deprem bilinci kulübü bir rasathaneyi geziyor. Görevli fizikçi, ekrandaki sismogramda P dalgalarından {dt} s sonra S dalgalarının geldiğini gösteriyor (şekil). Hesaplamalarda P dalgalarının sürati {vP} km/s, S dalgalarının sürati {vS} km/s alınıyor ve dalgaların düz bir yolla geldiği kabul ediliyor. Aşağıdaki soruları cevaplayınız.",
          "A high-school earthquake-awareness club visits an observatory. The physicist on duty points out on the screen's seismogram that the S waves arrive {dt} s after the P waves (figure). The calculations use {vP} km/s for P waves and {vS} km/s for S waves, with the waves assumed to travel along a straight path. Answer the following questions.",
          "Die Erdbeben-AG eines Gymnasiums besucht ein Observatorium. Der diensthabende Physiker zeigt im Seismogramm auf dem Bildschirm, dass die S-Wellen {dt} s nach den P-Wellen eintreffen (Abbildung). Gerechnet wird mit {vP} km/s für P-Wellen und {vS} km/s für S-Wellen; die Wellen laufen geradlinig. Beantworte die folgenden Fragen."),
      },
      { // k4 bilim dergisinde sismolog röportajı
        vars: { rot: "0", ans: "1", i: { values: [3, 4] }, vP: "pick(i, 6, 8, 6, 7.5)", vS: "pick(i, 4, 4, 3.6, 5)", dt: { values: [10, 12, 14] }, c: { values: [2, 3, 5] }, e: "c * pick(i, 12, 8, 9, 15)" },
        figure: (v, f) => sisFig(f, v, { ad: FC(f, "dergideki örnek kayıt", "sample record in the magazine", "Beispielaufzeichnung im Magazin") }),
        text: T("Bir bilim dergisinde yayımlanan röportajda bir sismolog, işini örnek bir kayıt üzerinden anlatıyor: istasyona önce P dalgaları, {dt} s sonra S dalgaları ulaşmış (şekil). Sismolog, o bölgede P dalgalarının {vP} km/s, S dalgalarının {vS} km/s süratle ilerlediğini ve dalgaların düz bir yolla geldiğini kabul ettiklerini söylüyor. Aşağıdaki soruları cevaplayınız.",
          "In an interview published in a science magazine, a seismologist explains her work using a sample record: the P waves reached the station first and the S waves {dt} s later (figure). She says that in that region they take the P-wave speed as {vP} km/s and the S-wave speed as {vS} km/s, with the waves travelling along a straight path. Answer the following questions.",
          "In einem Interview in einem Wissenschaftsmagazin erklärt eine Seismologin ihre Arbeit an einer Beispielaufzeichnung: Zuerst trafen die P-Wellen ein, {dt} s später die S-Wellen (Abbildung). In dieser Region rechne man mit {vP} km/s für P-Wellen und {vS} km/s für S-Wellen und geradlinigem Wellenweg. Beantworte die folgenden Fragen."),
      },
      { // k5 algılayıcı ağı kuran teknoloji firması
        vars: { rot: "1", ans: "3", i: { values: [1, 3] }, vP: "pick(i, 6, 8, 6, 7.5)", vS: "pick(i, 4, 4, 3.6, 5)", dt: { values: [5, 10, 15] }, c: { values: [2, 3, 5] }, e: "c * pick(i, 12, 8, 9, 15)" },
        figure: (v, f) => sisFig(f, v, { ad: FC(f, "algılayıcı test kaydı", "sensor test record", "Sensor-Testaufzeichnung") }),
        text: T("Deprem algılayıcı ağı kuran bir teknoloji firmasında çalışan bir fizik mühendisi, yeni algılayıcının ilk kaydını inceliyor. Kayıtta S dalgaları, P dalgalarından {dt} s sonra gelmiş (şekil). Bölgede P dalgalarının sürati {vP} km/s, S dalgalarının sürati {vS} km/s alınıyor ve dalgaların düz bir yolla geldiği kabul ediliyor. Aşağıdaki soruları cevaplayınız.",
          "A physics engineer at a technology firm building an earthquake-sensor network examines the first record of a new sensor. On the record the S waves arrived {dt} s after the P waves (figure). In the region the P-wave speed is taken as {vP} km/s and the S-wave speed as {vS} km/s, with the waves assumed to travel along a straight path. Answer the following questions.",
          "Ein Physikingenieur einer Technologiefirma, die ein Netz von Erdbebensensoren aufbaut, prüft die erste Aufzeichnung eines neuen Sensors. Die S-Wellen trafen {dt} s nach den P-Wellen ein (Abbildung). In der Region gelten {vP} km/s für P-Wellen und {vS} km/s für S-Wellen; die Wellen laufen geradlinig. Beantworte die folgenden Fragen."),
      },
    ],
  });
})();
