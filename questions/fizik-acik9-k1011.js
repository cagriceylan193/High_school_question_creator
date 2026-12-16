// FİZİK · Açık uçlu (k1011, 9. sınıf): hareket türlerinin sınıflandırılması (eşit zaman aralıklı kayıtlar),
// ileri-geri harekette yol, yer değiştirme, ortalama sürat ve hız (konum tablosu), referans noktası ve konum;
// ısı sığası ve öz ısı (ısıtma tablosu), katılarda ısı iletim hızını etkileyen etmenler (çubuk ve buz deneyi).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-k1011-acik9.js) yeniden hesaplar.
(function () {
  "use strict";
  const { X, L3, FC } = QB.ORTAK;
  const T = (tr, en, de) => X((w) => w(tr, en, de));
  const ROT = (a, b, c) => [0, 1, 2].map((j) => { const o = {}; for (const l of ["tr", "en", "de"]) { const x = [a[l], b[l], c[l]]; o[l] = `{if:rot == 0|${x[j]}|{if:rot == 1|${x[(j + 1) % 3]}|${x[(j + 2) % 3]}}}`; } return o; });

  // =====================================================================================
  // 1) Eşit zaman aralıklı kayıtlardan hareket türü (FİZ.9.2.7) — aile k1011-h9-kayit
  //    A: eşit aralıklar (3a), B: artan (a, 2a, 3a, 4a), C: azalan (4a, 3a, 2a, a)
  // =====================================================================================
  const kayitFig = (f, v, o) => {
    const s = f.svg(340, 200), px = 20 / v.a, x0 = 50, ys = [46, 102, 158];
    const aral = [[3, 3, 3, 3], [1, 2, 3, 4], [4, 3, 2, 1]];
    const isaret = (x, y) => (o.isaret === "top" ? f.circle(x, y, 6, "obj") : o.isaret === "damla" ? f.circle(x, y, 3.5, "liq") : o.isaret === "kare" ? f.rect(x - 4, y - 4, 8, 8, "obj") : o.isaret === "ucgen" ? f.poly([[x, y - 6], [x - 5, y + 4], [x + 5, y + 4]], "obj") : f.dot(x, y, 3));
    aral.forEach((ar, i) => {
      const y = ys[i];
      s.add(f.line(x0 - 10, y, 330, y, "thin"), f.text(x0 - 22, y, "ABC"[i], { cls: "b" }));
      let x = x0;
      s.add(isaret(x, y));
      for (const k of ar) { x += k * v.a * px; s.add(isaret(x, y)); }
    });
    s.add(f.dimH(x0, x0 + v.a * px, ys[1] + 16, f.n(v.a) + " " + o.birim, true, true));
    s.add(f.text(330, 188, o.not, { a: "end", cls: "mut", halo: true }));
    if (o.yon) s.add(f.arrow(250, 18, 300, 18, "thin"), f.text(244, 18, o.yon, { a: "end", cls: "mut", halo: true }));
    return s;
  };

  QB.add({
    id: "yazili-hareket-k1011-esit-aralikli-kayit", subject: "fizik", topic: "hareket", grade: 9, level: 2,
    aile: "k1011-h9-kayit", type: "yazili", skills: ["veri", "hesap", "aciklama"], outcome: "FİZ.9.2.7",
    parts: [
      { kind: "number", points: 2, unit: "cm/s", answer: "3 * a / dt", decimals: 1,
        text: L3("A cisminin sürati kaç cm/s'dir?", "What is the speed of object A, in cm/s?", "Wie groß ist das Tempo von Körper A in cm/s?"),
        partial: [{ points: 1, text: L3("A'da ardışık işaretler arasının eşit (3 birim) olduğunu belirler.", "Notes that for A the gaps between neighbouring marks are equal (3 units).", "Stellt fest, dass bei A die Abstände benachbarter Marken gleich sind (3 Einheiten).") }],
        solution: L3("Her {dt} s'de 3 · {a} = {=3*a:2} birim yol: sürat = {=3*a:2} / {dt} = {=3*a/dt:1}.", "In every {dt} s it covers 3 · {a} = {=3*a:2} units: speed = {=3*a:2} / {dt} = {=3*a/dt:1}.", "In jeweils {dt} s legt er 3 · {a} = {=3*a:2} Einheiten zurück: Tempo = {=3*a:2} / {dt} = {=3*a/dt:1}.") },
      { kind: "number", points: 2, unit: "cm/s", answer: "10 * a / (4 * dt)", decimals: 1,
        text: L3("B cisminin kayıt boyunca ortalama sürati kaç cm/s'dir?", "What is the average speed of object B over the whole record, in cm/s?", "Wie groß ist das mittlere Tempo von Körper B über die ganze Aufzeichnung in cm/s?"),
        partial: [{ points: 1, text: L3("Toplam yolu (10 birim) ve toplam süreyi (4 aralık) doğru bulur.", "Finds the total distance (10 units) and the total time (4 intervals) correctly.", "Bestimmt den Gesamtweg (10 Einheiten) und die Gesamtzeit (4 Intervalle) richtig.") }],
        solution: L3("Yol = (1 + 2 + 3 + 4) · {a} = {=10*a:2}, süre = 4 · {dt} = {=4*dt:2} s: ortalama sürat = {=10*a/(4*dt):1}.", "Distance = (1 + 2 + 3 + 4) · {a} = {=10*a:2}, time = 4 · {dt} = {=4*dt:2} s: average speed = {=10*a/(4*dt):1}.", "Weg = (1 + 2 + 3 + 4) · {a} = {=10*a:2}, Zeit = 4 · {dt} = {=4*dt:2} s: mittleres Tempo = {=10*a/(4*dt):1}.") },
      { kind: "select", points: 1, answer: "ans",
        options: ROT(L3("A", "A", "A"), L3("B", "B", "B"), L3("C", "C", "C")),
        text: L3("Hangi cisim düzgün doğrusal hareket yapmaktadır?", "Which object is in uniform straight-line motion?", "Welcher Körper bewegt sich gleichförmig geradlinig?"),
        solution: L3("Eşit sürelerde eşit yollar alan A düzgün doğrusal hareket yapar; B hızlanmakta, C yavaşlamaktadır.", "A covers equal distances in equal times, so it moves uniformly; B is speeding up and C is slowing down.", "A legt in gleichen Zeiten gleiche Wege zurück und bewegt sich gleichförmig; B wird schneller, C langsamer.") },
      { kind: "text",
        text: L3("B ve C cisimlerinin hareketlerini kayıttaki aralıklara dayanarak sınıflandırınız. Bu üç cismin hareketi öteleme hareketidir; günlük hayattan bir dönme ve bir titreşim (salınım) hareketi örneği vererek bu türlerin ötelemeden farkını açıklayınız.", "Classify the motions of objects B and C using the gaps in the record. All three objects are in translational motion; give one everyday example of rotational and one of vibrational (oscillating) motion, and explain how these types differ from translation.", "Klassifiziere die Bewegungen von B und C anhand der Abstände in der Aufzeichnung. Alle drei Körper führen eine Translation aus; nenne je ein Alltagsbeispiel für eine Rotation und eine Schwingung und erkläre, worin sich diese Arten von der Translation unterscheiden."),
        model: L3("B'de aralıklar eşit sürelerde büyüdüğü için sürati artar (hızlanan doğrusal hareket), C'de aralıklar küçüldüğü için sürati azalır (yavaşlayan doğrusal hareket). Ötelemede cismin bütün noktaları aynı yönde aynı yolu alır. Dönmede cisim bir eksen etrafında döner, noktaları çember çizer (örneğin vantilatör pervanesi). Titreşimde cisim bir denge konumunun iki yanında gidip gelir (örneğin salıncak ya da gitar teli).", "In B the gaps grow in equal times, so its speed increases (speeding-up straight-line motion); in C the gaps shrink, so its speed decreases (slowing-down straight-line motion). In translation every point of the body moves the same distance in the same direction. In rotation the body turns about an axis and its points trace circles (for example a fan blade). In vibration the body moves back and forth about an equilibrium position (for example a swing or a guitar string).", "Bei B werden die Abstände in gleichen Zeiten größer, das Tempo steigt (beschleunigte geradlinige Bewegung); bei C werden sie kleiner, das Tempo sinkt (verzögerte geradlinige Bewegung). Bei der Translation legen alle Punkte des Körpers denselben Weg in derselben Richtung zurück. Bei der Rotation dreht sich der Körper um eine Achse, seine Punkte beschreiben Kreise (z. B. ein Ventilatorflügel). Bei der Schwingung bewegt sich der Körper um eine Gleichgewichtslage hin und her (z. B. eine Schaukel oder eine Gitarrensaite)."),
        rubric: [
          { points: 1, text: L3("B'nin hızlanan, C'nin yavaşlayan hareket yaptığını aralıklara dayanarak belirtir.", "States, based on the gaps, that B speeds up and C slows down.", "Gibt anhand der Abstände an, dass B schneller und C langsamer wird.") },
          { points: 1, text: L3("Doğru bir dönme ve bir titreşim örneği verir.", "Gives a correct example of rotation and of vibration.", "Nennt ein richtiges Beispiel für Rotation und für Schwingung.") },
          { points: 1, text: L3("Bu türlerin ötelemeden farkını açıklar.", "Explains how these types differ from translation.", "Erklärt den Unterschied dieser Arten zur Translation.") },
        ] },
    ],
    scenarios: [
      { // k1 şerit zamanlayıcı
        vars: { rot: "0", ans: "1", a: { values: [1, 1.5, 2] }, dt: "0.1" },
        figure: (v, f) => kayitFig(f, v, { isaret: "nokta", birim: "cm", not: FC(f, "ardışık noktalar arası 0,1 s", "0.1 s between neighbouring dots", "0,1 s zwischen benachbarten Punkten") }),
        text: T("Üç oyuncak arabaya takılan kâğıt şeritlerden geçen bir zamanlayıcı, her 0,1 s'de şeride bir nokta vuruyor. Arabalar sağa doğru giderken A, B ve C şeritlerinde oluşan noktalar şekilde gösterilmiştir. Aşağıdaki soruları cevaplayınız.",
          "A timer through which paper tapes attached to three toy cars run marks a dot on the tape every 0.1 s. The dots made on tapes A, B and C while the cars move to the right are shown in the figure. Answer the questions below.",
          "Ein Zeitgeber, durch den an drei Spielzeugautos befestigte Papierstreifen laufen, setzt alle 0,1 s einen Punkt. Die Punkte auf den Streifen A, B und C, während die Autos nach rechts fahren, zeigt die Abbildung. Beantworte die folgenden Fragen."),
      },
      { // k2 stroboskop fotoğrafı
        vars: { rot: "1", ans: "3", a: { values: [2, 4] }, dt: { values: [0.2, 0.25] } },
        figure: (v, f) => kayitFig(f, v, { isaret: "top", birim: "cm", olc: 1, not: FC(f, "flaş aralığı " + f.n(v.dt) + " s", "flash interval " + f.n(v.dt) + " s", "Blitzabstand " + f.n(v.dt) + " s"), yon: FC(f, "hareket yönü", "direction", "Richtung") }),
        text: T("Karanlık bir odada yatay raylar üzerinde yuvarlanan üç bilye, {dt} s aralıklarla çakan bir flaşla aynı fotoğraf karesine kaydediliyor. Fotoğraftaki görüntüler şekilde verilmiştir. Aşağıdaki soruları cevaplayınız.",
          "In a dark room, three marbles rolling on horizontal rails are recorded on the same photo with a flash that fires every {dt} s. The images in the photo are shown in the figure. Answer the questions below.",
          "In einem dunklen Raum werden drei auf waagrechten Schienen rollende Murmeln mit einem Blitz, der alle {dt} s aufleuchtet, auf dasselbe Foto aufgenommen. Die Bilder zeigt die Abbildung. Beantworte die folgenden Fragen."),
      },
      { // k3 yağ damlatan arabalar
        vars: { rot: "2", ans: "2", a: { values: [5, 10] }, dt: "1" },
        figure: (v, f) => kayitFig(f, v, { isaret: "damla", birim: "cm", not: FC(f, "her saniye bir damla", "one drop per second", "ein Tropfen pro Sekunde") }),
        text: T("Üç oyuncak arabanın altına, her saniye bir damla bırakan küçük birer damlalık takılıyor. Arabalar zeminde ilerlerken bıraktıkları damla izleri şekilde gösterilmiştir. Aşağıdaki soruları cevaplayınız.",
          "A small dropper that releases one drop every second is fixed under each of three toy cars. The drop marks the cars leave on the floor as they move are shown in the figure. Answer the questions below.",
          "Unter drei Spielzeugautos ist je ein kleiner Tropfer befestigt, der jede Sekunde einen Tropfen abgibt. Die Tropfspuren auf dem Boden zeigt die Abbildung. Beantworte die folgenden Fragen."),
      },
      { // k4 video karelerinden koşucular
        vars: { rot: "0", ans: "1", a: { values: [1, 1.5, 2] }, dt: "1" },
        figure: (v, f) => kayitFig(f, v, { isaret: "kare", birim: "m", olc: 1, not: FC(f, "kareler arası 1 s", "1 s between frames", "1 s zwischen den Bildern") }),
        text: T("Bir beden eğitimi öğretmeni, düz bir pistte koşan üç öğrencinin konumlarını videonun 1 s arayla alınan karelerinden işaretliyor. İşaretler şekilde verilmiştir. Aşağıdaki soruları cevaplayınız (süratleri m/s cinsinden yazınız).",
          "A PE teacher marks the positions of three students running on a straight track from video frames taken 1 s apart. The marks are shown in the figure. Answer the questions below (give speeds in m/s).",
          "Eine Sportlehrerin markiert die Positionen von drei Schülern auf einer geraden Bahn anhand von Videobildern im Abstand von 1 s. Die Markierungen zeigt die Abbildung. Beantworte die Fragen (Tempo in m/s)."),
        parts: [{ unit: "m/s", text: L3("A koşucusunun sürati kaç m/s'dir?", "What is the speed of runner A, in m/s?", "Wie groß ist das Tempo von Läufer A in m/s?") }, { unit: "m/s", text: L3("B koşucusunun kayıt boyunca ortalama sürati kaç m/s'dir?", "What is the average speed of runner B over the whole record, in m/s?", "Wie groß ist das mittlere Tempo von Läufer B über die ganze Aufzeichnung in m/s?") }, { text: L3("Hangi koşucu düzgün doğrusal hareket yapmaktadır?", "Which runner is in uniform straight-line motion?", "Welcher Läufer bewegt sich gleichförmig geradlinig?") }, {}],
      },
      { // k5 GPS kayıtları
        vars: { rot: "1", ans: "3", a: { values: [5, 10] }, dt: "2" },
        figure: (v, f) => kayitFig(f, v, { isaret: "ucgen", birim: "m", olc: 1, not: FC(f, "kayıtlar arası 2 s", "2 s between readings", "2 s zwischen den Messungen"), yon: FC(f, "doğu", "east", "Osten") }),
        text: T("Düz bir bisiklet yolunda doğuya giden üç bisikletlinin GPS cihazları her 2 s'de bir konum kaydediyor. Kayıtlar harita üzerinde şekildeki gibi gösterilmiştir. Aşağıdaki soruları cevaplayınız (süratleri m/s cinsinden yazınız).",
          "On a straight cycle path, the GPS devices of three cyclists riding east record a position every 2 s. The readings are shown on the map as in the figure. Answer the questions below (give speeds in m/s).",
          "Auf einem geraden Radweg zeichnen die GPS-Geräte von drei nach Osten fahrenden Radfahrern alle 2 s eine Position auf. Die Messpunkte zeigt die Karte in der Abbildung. Beantworte die Fragen (Tempo in m/s)."),
        parts: [{ unit: "m/s", text: L3("A bisikletlisinin sürati kaç m/s'dir?", "What is the speed of cyclist A, in m/s?", "Wie groß ist das Tempo von Radfahrer A in m/s?") }, { unit: "m/s", text: L3("B bisikletlisinin kayıt boyunca ortalama sürati kaç m/s'dir?", "What is the average speed of cyclist B over the whole record, in m/s?", "Wie groß ist das mittlere Tempo von Radfahrer B über die ganze Aufzeichnung in m/s?") }, { text: L3("Hangi bisikletli düzgün doğrusal hareket yapmaktadır?", "Which cyclist is in uniform straight-line motion?", "Welcher Radfahrer bewegt sich gleichförmig geradlinig?") }, {}],
      },
    ],
  });

  // =====================================================================================
  // 2) İleri-geri harekette yol, yer değiştirme, ortalama sürat ve hız (FİZ.9.2.6) — aile k1011-h9-ileri-geri
  //    Konumlar: 0 → p → p − q → p − q + r; süreler t1, t2, t3
  // =====================================================================================
  const ileriGeriFig = (f, v, o) => {
    const s = f.svg(340, 210), xs = [0, v.p, v.p - v.q, v.p - v.q + v.r], lo = Math.min(...xs, 0), hi = Math.max(...xs), k = 250 / (hi - lo || 1), X = (x) => 45 + (x - lo) * k, y = 56;
    s.add(f.arrow(30, y, 318, y, "thin"), f.text(316, y + 16, o.eksen, { a: "end", cls: "mut" }));
    s.add(f.line(X(0), y - 6, X(0), y + 6), f.text(X(0), y + 18, "0", { cls: "mut", halo: true }));
    const yl = [28, 18, 38];
    for (let i = 0; i < 3; i++) s.add(f.arrow(X(xs[i]), yl[i], X(xs[i + 1]), yl[i], "acc", 7));
    const rows = [[o.bas[0], o.bas[1]]];
    const zt = [0, v.t1, v.t1 + v.t2, v.t1 + v.t2 + v.t3];
    for (let i = 0; i < 4; i++) rows.push([f.n(zt[i]), f.n(xs[i])]);
    s.add(f.table(80, 88, [90, 90], 22, rows));
    if (o.nesne) s.add(f.text(320, 18, o.nesne, { a: "end", cls: "mut", halo: true }));
    return s;
  };
  QB.add({
    id: "yazili-hareket-k1011-ileri-geri-tablo", subject: "fizik", topic: "hareket", grade: 9, level: 3,
    aile: "k1011-h9-ileri-geri", type: "yazili", skills: ["veri", "hesap", "gerekce"], outcome: "FİZ.9.2.6",
    where: ["abs(p - q + r) / (t1 + t2 + t3) >= 0.15"],
    parts: [
      { kind: "number", points: 2, unit: "m", answer: "p + q + r", decimals: 1,
        text: L3("Cismin tüm hareket boyunca aldığı toplam yol kaçtır?", "What is the total distance travelled over the whole motion?", "Wie groß ist der insgesamt zurückgelegte Weg?"),
        solution: L3("Yol, yönlerden bağımsız olarak alınan uzunlukların toplamıdır: {p} + {q} + {r} = {=p+q+r:1}.", "Distance is the sum of the lengths covered, whatever the direction: {p} + {q} + {r} = {=p+q+r:1}.", "Der Weg ist die Summe der zurückgelegten Längen, unabhängig von der Richtung: {p} + {q} + {r} = {=p+q+r:1}.") },
      { kind: "number", points: 2, unit: "m", answer: "p - q + r", decimals: 1,
        text: L3("Cismin yer değiştirmesi kaçtır? (Pozitif yön işaretlidir; yönü işaretle belirtiniz.)", "What is the displacement? (The positive direction is marked; show the direction with the sign.)", "Wie groß ist die Verschiebung? (Die positive Richtung ist markiert; gib die Richtung mit dem Vorzeichen an.)"),
        partial: [{ points: 1, text: L3("Yer değiştirmeyi son konum − ilk konum olarak yazar.", "Writes the displacement as final position − initial position.", "Schreibt die Verschiebung als Endposition − Anfangsposition.") }],
        solution: L3("Δx = x<sub>son</sub> − x<sub>ilk</sub> = {=p-q+r:1} − 0 = {=p-q+r:1}.", "Δx = x<sub>final</sub> − x<sub>initial</sub> = {=p-q+r:1} − 0 = {=p-q+r:1}.", "Δx = x<sub>End</sub> − x<sub>Anfang</sub> = {=p-q+r:1} − 0 = {=p-q+r:1}.") },
      { kind: "number", points: 1, unit: "m/s", answer: "(p + q + r) / (t1 + t2 + t3)", decimals: 2,
        text: L3("Cismin ortalama sürati kaçtır?", "What is the average speed?", "Wie groß ist das mittlere Tempo?"),
        solution: L3("Ortalama sürat = yol / süre = {=p+q+r:1} / {=t1+t2+t3:1} = {=(p+q+r)/(t1+t2+t3):2}.", "Average speed = distance / time = {=p+q+r:1} / {=t1+t2+t3:1} = {=(p+q+r)/(t1+t2+t3):2}.", "Mittleres Tempo = Weg / Zeit = {=p+q+r:1} / {=t1+t2+t3:1} = {=(p+q+r)/(t1+t2+t3):2}.") },
      { kind: "number", points: 2, unit: "m/s", answer: "(p - q + r) / (t1 + t2 + t3)", decimals: 2,
        text: L3("Cismin ortalama hızı kaçtır? (Yönü işaretle belirtiniz.)", "What is the average velocity? (Show the direction with the sign.)", "Wie groß ist die mittlere Geschwindigkeit? (Richtung mit Vorzeichen.)"),
        solution: L3("Ortalama hız = yer değiştirme / süre = {=p-q+r:1} / {=t1+t2+t3:1} = {=(p-q+r)/(t1+t2+t3):2}.", "Average velocity = displacement / time = {=p-q+r:1} / {=t1+t2+t3:1} = {=(p-q+r)/(t1+t2+t3):2}.", "Mittlere Geschwindigkeit = Verschiebung / Zeit = {=p-q+r:1} / {=t1+t2+t3:1} = {=(p-q+r)/(t1+t2+t3):2}.") },
      { kind: "text",
        text: L3("Bu harekette ortalama süratin ortalama hızın büyüklüğünden neden farklı çıktığını açıklayınız. Hangi durumda ikisi birbirine eşit olur?", "Explain why in this motion the average speed differs from the magnitude of the average velocity. In which case would the two be equal?", "Erkläre, warum hier das mittlere Tempo vom Betrag der mittleren Geschwindigkeit abweicht. Wann wären beide gleich?"),
        model: L3("Sürat yola, hız yer değiştirmeye bağlıdır. Cisim geri döndüğü için aldığı yol ({=p+q+r:1}) yer değiştirmesinin büyüklüğünden ({=abs(p-q+r):1}) büyüktür; geri dönüşte alınan yol yer değiştirmeyi azaltır ama yola eklenir. Bu yüzden ortalama sürat daha büyüktür. Cisim tek bir doğrultuda hiç yön değiştirmeden ilerleseydi yol, yer değiştirmenin büyüklüğüne eşit olurdu ve ikisi eşit çıkardı.", "Speed depends on distance, velocity on displacement. Because the object turns back, the distance it covers ({=p+q+r:1}) is larger than the magnitude of its displacement ({=abs(p-q+r):1}); the way back reduces the displacement but adds to the distance. So the average speed is larger. If the object moved along one line without ever changing direction, the distance would equal the magnitude of the displacement and the two would be equal.", "Das Tempo hängt vom Weg, die Geschwindigkeit von der Verschiebung ab. Weil der Körper umkehrt, ist sein Weg ({=p+q+r:1}) größer als der Betrag der Verschiebung ({=abs(p-q+r):1}); der Rückweg verringert die Verschiebung, vergrößert aber den Weg. Daher ist das mittlere Tempo größer. Würde der Körper ohne Richtungswechsel auf einer Geraden laufen, wären Weg und Betrag der Verschiebung gleich und damit auch beide Größen."),
        rubric: [
          { points: 1, text: L3("Süratin yola, hızın yer değiştirmeye bağlı olduğunu belirtir.", "States that speed depends on distance and velocity on displacement.", "Nennt, dass Tempo vom Weg und Geschwindigkeit von der Verschiebung abhängt.") },
          { points: 1, text: L3("Geri dönüşün yolu artırıp yer değiştirmeyi azalttığını açıklar.", "Explains that turning back adds to the distance but reduces the displacement.", "Erklärt, dass das Umkehren den Weg vergrößert, die Verschiebung aber verkleinert.") },
          { points: 1, text: L3("Yön değiştirmeden doğrusal harekette eşit olacaklarını yazar.", "States that they are equal for straight-line motion without a change of direction.", "Gibt an, dass sie bei geradliniger Bewegung ohne Richtungswechsel gleich sind.") },
        ] },
    ],
    scenarios: [
      { // k1 robot süpürge koridorda
        vars: { p: { values: [6, 8] }, q: { values: [10, 12] }, r: { values: [3, 5] }, t1: { values: [4, 5] }, t2: { values: [6, 8] }, t3: { values: [2, 3] } },
        figure: (v, f) => ileriGeriFig(f, v, { eksen: "x (m)", bas: ["t (s)", "x (m)"], nesne: FC(f, "robot süpürge", "robot vacuum", "Saugroboter") }),
        text: T("Düz bir koridorda çalışan robot süpürgenin konumu, kapının önündeki başlangıç noktasına göre ölçülüyor; doğuya doğru konumlar pozitiftir. Robotun belirli anlardaki konumları tabloda, hareketin yönleri şekilde verilmiştir (robot aralarda yön değiştirmeden ilerliyor). Aşağıdaki soruları cevaplayınız.",
          "The position of a robot vacuum working in a straight corridor is measured from a starting point in front of the door; positions towards the east are positive. Its positions at certain moments are in the table and the directions of motion are in the figure (in between, the robot moves without changing direction). Answer the questions below.",
          "Die Position eines Saugroboters in einem geraden Flur wird vom Startpunkt vor der Tür aus gemessen; Positionen nach Osten sind positiv. Die Positionen zu bestimmten Zeitpunkten stehen in der Tabelle, die Bewegungsrichtungen in der Abbildung (dazwischen ändert der Roboter die Richtung nicht). Beantworte die folgenden Fragen."),
      },
      { // k2 yüzücü havuzda
        vars: { p: "50", q: { values: [50] }, r: { values: [20, 25, 30] }, t1: { values: [40, 45] }, t2: { values: [50, 55] }, t3: { values: [25, 30] } },
        figure: (v, f) => ileriGeriFig(f, v, { eksen: "x (m)", bas: ["t (s)", "x (m)"], nesne: FC(f, "50 m havuz", "50 m pool", "50-m-Becken") }),
        text: T("50 m uzunluğundaki bir havuzda antrenman yapan bir yüzücünün konumu, başlangıç duvarına göre ölçülüyor. Yüzücü karşı duvara gidip geri dönüyor, başlangıç duvarına dokunduktan sonra yeniden bir süre ilerliyor. Tablodaki anlarda konumlar verilmiştir. Aşağıdaki soruları cevaplayınız.",
          "The position of a swimmer training in a 50 m pool is measured from the starting wall. The swimmer swims to the far wall and back, touches the starting wall, then swims on for a while. The positions at the moments in the table are given. Answer the questions below.",
          "Die Position einer Schwimmerin in einem 50-m-Becken wird von der Startwand aus gemessen. Sie schwimmt zur gegenüberliegenden Wand und zurück, berührt die Startwand und schwimmt dann noch ein Stück. Die Positionen zu den Zeitpunkten der Tabelle sind angegeben. Beantworte die folgenden Fragen."),
      },
      { // k3 manevra yapan lokomotif
        vars: { p: { values: [120, 150] }, q: { values: [200, 240] }, r: { values: [40, 60] }, t1: { values: [30, 40] }, t2: { values: [50, 60] }, t3: { values: [20] } },
        figure: (v, f) => ileriGeriFig(f, v, { eksen: "x (m)", bas: ["t (s)", "x (m)"], nesne: FC(f, "manevra hattı", "shunting track", "Rangiergleis") }),
        text: T("Düz bir manevra hattındaki lokomotifin konumu, makas işaretine göre ölçülüyor; istasyon yönü pozitiftir. Lokomotif önce istasyona doğru ilerliyor, sonra geri gelip makası geçiyor, en son yeniden istasyon yönünde ilerliyor. Tablodaki konumlara göre aşağıdaki soruları cevaplayınız.",
          "The position of a locomotive on a straight shunting track is measured from a switch marker; the direction of the station is positive. The locomotive first moves towards the station, then comes back past the switch, and finally moves towards the station again. Using the positions in the table, answer the questions below.",
          "Die Position einer Lok auf einem geraden Rangiergleis wird von einer Weichenmarke aus gemessen; Richtung Bahnhof ist positiv. Die Lok fährt erst zum Bahnhof hin, dann zurück über die Weiche hinaus und zuletzt wieder Richtung Bahnhof. Beantworte anhand der Tabelle die folgenden Fragen."),
      },
      { // k4 cetvel üzerinde karınca (cm)
        vars: { p: { values: [12, 15] }, q: { values: [20, 24] }, r: { values: [6, 9] }, t1: { values: [6, 8] }, t2: { values: [10, 12] }, t3: { values: [4, 5] } },
        figure: (v, f) => ileriGeriFig(f, v, { eksen: "x (cm)", bas: ["t (s)", "x (cm)"], nesne: FC(f, "masadaki cetvel", "ruler on the desk", "Lineal auf dem Tisch") }),
        text: T("Masaya konmuş uzun bir cetvel boyunca yürüyen bir karıncanın konumu, cetvelin ortasındaki işarete göre ölçülüyor (sağ taraf pozitif). Karıncanın tablodaki anlardaki konumları verilmiş, yön değiştirdiği yerler şekilde gösterilmiştir. Aşağıdaki soruları cevaplayınız (uzunlukları cm, süratleri cm/s cinsinden yazınız).",
          "The position of an ant walking along a long ruler on a desk is measured from the mark in the middle of the ruler (right is positive). Its positions at the moments in the table are given and the places where it turns are shown in the figure. Answer the questions below (lengths in cm, speeds in cm/s).",
          "Die Position einer Ameise, die an einem langen Lineal auf dem Tisch entlangläuft, wird von der Markierung in der Mitte aus gemessen (rechts positiv). Die Positionen zu den Zeitpunkten der Tabelle sind angegeben, die Umkehrstellen zeigt die Abbildung. Beantworte die Fragen (Längen in cm, Tempo in cm/s)."),
        parts: [{ unit: "cm" }, { unit: "cm" }, { unit: "cm/s" }, { unit: "cm/s" }, {}],
      },
      { // k5 otoparkta ileri geri giden araç
        vars: { p: { values: [18, 24] }, q: { values: [30, 36] }, r: { values: [9, 15] }, t1: { values: [6, 8] }, t2: { values: [10, 12] }, t3: { values: [3, 5] } },
        figure: (v, f) => ileriGeriFig(f, v, { eksen: "x (m)", bas: ["t (s)", "x (m)"], nesne: FC(f, "otopark şeridi", "car park lane", "Parkhausspur") }),
        text: T("Bir otopark görevlisi düz bir şeritte aracı park etmek için önce ileri, sonra geri, en son yine ileri sürüyor. Aracın konumu şeridin girişindeki çizgiye göre ölçülüyor (ileri yön pozitif) ve belirli anlardaki konumlar tabloda verilmiştir. Aşağıdaki soruları cevaplayınız.",
          "To park a car in a straight lane, a car park attendant drives first forwards, then backwards, and finally forwards again. The car's position is measured from the line at the entrance of the lane (forwards is positive), and its positions at certain moments are given in the table. Answer the questions below.",
          "Um ein Auto in einer geraden Spur zu parken, fährt ein Parkwächter erst vorwärts, dann rückwärts und zuletzt wieder vorwärts. Die Position wird von der Linie an der Einfahrt gemessen (vorwärts positiv); die Positionen zu bestimmten Zeitpunkten stehen in der Tabelle. Beantworte die folgenden Fragen."),
      },
    ],
  });

  // =====================================================================================
  // 3) Referans noktası, konum ve yer değiştirme (FİZ.9.2.6) — aile k1011-h9-referans
  //    E (0), O (a), K (b), P (−c); cisim K'den P'ye gider
  // =====================================================================================
  const refFig = (f, v, o) => {
    const s = f.svg(340, o.dusey ? 240 : 150), pts = [["P", -v.c], ["E", 0], ["O", v.a], ["K", v.b]], lo = -v.c, hi = v.b, k = (o.dusey ? 180 : 260) / (hi - lo);
    if (o.dusey) {
      const Y = (x) => 210 - (x - lo) * k, x = 120;
      s.add(f.arrow(x, 226, x, 14, "thin"), f.text(x + 10, 16, o.eksen, { a: "start", cls: "mut" }));
      for (const [ad, val] of pts) s.add(f.line(x - 6, Y(val), x + 6, Y(val)), f.text(x - 12, Y(val), ad, { a: "end", cls: "b", halo: true }), f.text(x + 14, Y(val), o.adlar[ad], { a: "start", cls: "mut", halo: true }));
      s.add(f.arrow(x + 120, Y(v.b), x + 120, Y(-v.c), "acc", 7));
    } else {
      const X = (x) => 40 + (x - lo) * k, y = 70;
      s.add(f.arrow(20, y, 326, y, "thin"), f.text(324, y + 16, o.eksen, { a: "end", cls: "mut" }));
      pts.forEach(([ad, val], i) => s.add(f.line(X(val), y - 6, X(val), y + 6), f.text(X(val), y - 16, ad, { cls: "b", halo: true }), f.text(X(val), y + (i % 2 ? 34 : 20), o.adlar[ad], { cls: "mut", halo: true })));
      s.add(f.arrow(X(v.b), y - 34, X(-v.c), y - 34, "acc", 7));
    }
    return s;
  };

  QB.add({
    id: "yazili-hareket-k1011-referans-konum", subject: "fizik", topic: "hareket", grade: 9, level: 2,
    aile: "k1011-h9-referans", type: "yazili", skills: ["model", "hesap", "aciklama"], outcome: "FİZ.9.2.6",
    parts: [
      { kind: "number", points: 1, unit: "m", answer: "b - a", decimals: 1,
        text: L3("O noktası sıfır (referans) alınırsa K noktasının konumu kaçtır?", "If point O is taken as zero (reference), what is the position of point K?", "Welche Position hat K, wenn O als Nullpunkt (Bezugspunkt) gewählt wird?"),
        solution: L3("x<sub>K</sub> = {b} − {a} = {=b-a:1}.", "x<sub>K</sub> = {b} − {a} = {=b-a:1}.", "x<sub>K</sub> = {b} − {a} = {=b-a:1}.") },
      { kind: "number", points: 1, unit: "m", answer: "-c - a", decimals: 1,
        text: L3("O noktası sıfır alınırsa P noktasının konumu kaçtır?", "If O is taken as zero, what is the position of point P?", "Welche Position hat P, wenn O als Nullpunkt gewählt wird?"),
        solution: L3("x<sub>P</sub> = −{c} − {a} = {=-c-a:1}.", "x<sub>P</sub> = −{c} − {a} = {=-c-a:1}.", "x<sub>P</sub> = −{c} − {a} = {=-c-a:1}.") },
      { kind: "number", points: 2, unit: "m", answer: "-c - b", decimals: 1,
        text: L3("E noktası sıfır alınarak, K'den P'ye giden cismin yer değiştirmesini bulunuz (yönü işaretle belirtiniz).", "Taking E as zero, find the displacement of the object going from K to P (show the direction with the sign).", "Bestimme mit E als Nullpunkt die Verschiebung des Körpers von K nach P (Richtung mit Vorzeichen)."),
        partial: [{ points: 1, text: L3("Yer değiştirmeyi son konum − ilk konum olarak yazar.", "Writes the displacement as final position − initial position.", "Schreibt die Verschiebung als Endposition − Anfangsposition.") }],
        solution: L3("Δx = x<sub>P</sub> − x<sub>K</sub> = (−{c}) − {b} = {=-c-b:1}.", "Δx = x<sub>P</sub> − x<sub>K</sub> = (−{c}) − {b} = {=-c-b:1}.", "Δx = x<sub>P</sub> − x<sub>K</sub> = (−{c}) − {b} = {=-c-b:1}.") },
      { kind: "number", points: 1, unit: "m", answer: "(-c - a) - (b - a)", decimals: 1,
        text: L3("Aynı yer değiştirmeyi O noktasını sıfır alarak hesaplayınız.", "Calculate the same displacement taking O as zero.", "Berechne dieselbe Verschiebung mit O als Nullpunkt."),
        solution: L3("Δx = ({=-c-a:1}) − ({=b-a:1}) = {=-c-b:1}; sonuç değişmez.", "Δx = ({=-c-a:1}) − ({=b-a:1}) = {=-c-b:1}; the result is the same.", "Δx = ({=-c-a:1}) − ({=b-a:1}) = {=-c-b:1}; das Ergebnis bleibt gleich.") },
      { kind: "select", points: 1, answer: "ans",
        options: ROT(L3("Konum seçilen referans noktasına bağlıdır, yer değiştirme bağlı değildir", "Position depends on the chosen reference point, displacement does not", "Die Position hängt vom gewählten Bezugspunkt ab, die Verschiebung nicht"),
          L3("Konum da yer değiştirme de referans noktasına bağlıdır", "Both position and displacement depend on the reference point", "Position und Verschiebung hängen beide vom Bezugspunkt ab"),
          L3("Yer değiştirme referans noktasına bağlıdır, konum bağlı değildir", "Displacement depends on the reference point, position does not", "Die Verschiebung hängt vom Bezugspunkt ab, die Position nicht")),
        text: L3("Bulduğunuz sonuçlara göre hangisi doğrudur?", "Based on your results, which statement is true?", "Welche Aussage ist nach deinen Ergebnissen richtig?"),
        solution: L3("K ve P'nin konumları E'ye ve O'ya göre farklı çıktı, yer değiştirme ise iki durumda da {=-c-b:1} oldu.", "The positions of K and P came out different relative to E and O, while the displacement was {=-c-b:1} in both cases.", "Die Positionen von K und P waren bezüglich E und O verschieden, die Verschiebung war in beiden Fällen {=-c-b:1}.") },
      { kind: "text",
        text: L3("Konumun referans noktasına bağlı olup yer değiştirmenin bağlı olmamasının nedenini açıklayınız.", "Explain why position depends on the reference point while displacement does not.", "Erkläre, warum die Position vom Bezugspunkt abhängt, die Verschiebung aber nicht."),
        model: L3("Konum, cismin seçilen referans noktasına göre nerede olduğunu (uzaklık ve yön) bildirir; referans değişince bütün konum değerleri aynı miktarda kayar ({a} kadar). Yer değiştirme ise iki konumun farkıdır; iki konum aynı miktarda kaydığı için fark değişmez. Yer değiştirme yalnızca cismin başladığı ve bittiği noktalara bağlıdır.", "Position states where the object is (distance and direction) relative to the chosen reference point; when the reference changes, all position values shift by the same amount (by {a}). Displacement is the difference of two positions; since both shift by the same amount, the difference stays the same. Displacement depends only on the start and end points of the motion.", "Die Position gibt an, wo der Körper bezüglich des Bezugspunkts liegt (Abstand und Richtung); wechselt der Bezugspunkt, verschieben sich alle Positionswerte um denselben Betrag (um {a}). Die Verschiebung ist die Differenz zweier Positionen; da beide gleich verschoben werden, bleibt die Differenz gleich. Sie hängt nur von Anfangs- und Endpunkt ab."),
        rubric: [
          { points: 1, text: L3("Konumun referansa göre uzaklık ve yön bildirdiğini belirtir.", "States that position gives distance and direction from the reference.", "Nennt, dass die Position Abstand und Richtung vom Bezugspunkt angibt.") },
          { points: 1, text: L3("Referans değişince tüm konumların aynı miktarda kaydığını açıklar.", "Explains that changing the reference shifts all positions by the same amount.", "Erklärt, dass sich alle Positionen um denselben Betrag verschieben.") },
          { points: 1, text: L3("Yer değiştirmenin iki konumun farkı olduğu için değişmediğini gerekçelendirir.", "Justifies that the displacement, being a difference of two positions, does not change.", "Begründet, dass die Verschiebung als Differenz zweier Positionen gleich bleibt.") },
        ] },
    ],
    scenarios: [
      { // k1 düz cadde
        vars: { rot: "0", ans: "1", a: { values: [120, 150] }, b: { values: [300, 360] }, c: { values: [80, 100] } },
        figure: (v, f) => refFig(f, v, { eksen: FC(f, "doğu (m)", "east (m)", "Osten (m)"), adlar: { E: FC(f, "ev", "home", "Haus"), O: FC(f, "okul", "school", "Schule"), K: FC(f, "kütüphane", "library", "Bücherei"), P: FC(f, "park", "park", "Park") } }),
        text: T("Düz bir caddede ev (E), okul (O), kütüphane (K) ve park (P) şekildeki gibi sıralanmıştır. Eve göre okul {a} m, kütüphane {b} m doğudadır; park ise evin {c} m batısındadır. Bir öğrenci kütüphaneden parka yürüyor. Doğu yönü pozitif alınarak aşağıdaki soruları cevaplayınız.",
          "On a straight street, a home (E), a school (O), a library (K) and a park (P) are arranged as in the figure. From the home, the school is {a} m and the library {b} m to the east; the park is {c} m west of the home. A student walks from the library to the park. Taking east as positive, answer the questions below.",
          "In einer geraden Straße liegen Haus (E), Schule (O), Bücherei (K) und Park (P) wie in der Abbildung. Vom Haus aus liegt die Schule {a} m, die Bücherei {b} m östlich; der Park liegt {c} m westlich des Hauses. Ein Schüler geht von der Bücherei zum Park. Osten ist positiv; beantworte die folgenden Fragen."),
      },
      { // k2 metro hattı (km)
        vars: { rot: "1", ans: "3", a: { values: [2, 3] }, b: { values: [5, 6, 7] }, c: { values: [1.5, 2.5] } },
        figure: (v, f) => refFig(f, v, { eksen: "x (km)", adlar: { E: FC(f, "Merkez", "Central", "Zentrum"), O: FC(f, "Stadyum", "Stadium", "Stadion"), K: FC(f, "Liman", "Harbour", "Hafen"), P: FC(f, "Hastane", "Hospital", "Klinik") } }),
        text: T("Düz bir metro hattında Merkez (E), Stadyum (O), Liman (K) ve Hastane (P) istasyonları bulunmaktadır. Merkez istasyonuna göre Stadyum {a} km, Liman {b} km kuzeydedir; Hastane ise Merkez'in {c} km güneyindedir. Bir tren Liman'dan Hastane'ye gidiyor. Kuzey yönü pozitif alınarak aşağıdaki soruları cevaplayınız (uzunlukları km cinsinden yazınız).",
          "On a straight metro line there are the stations Central (E), Stadium (O), Harbour (K) and Hospital (P). From Central, Stadium is {a} km and Harbour {b} km to the north; Hospital is {c} km south of Central. A train travels from Harbour to Hospital. Taking north as positive, answer the questions below (lengths in km).",
          "An einer geraden U-Bahn-Linie liegen die Stationen Zentrum (E), Stadion (O), Hafen (K) und Klinik (P). Vom Zentrum aus liegt das Stadion {a} km, der Hafen {b} km nördlich; die Klinik liegt {c} km südlich des Zentrums. Ein Zug fährt vom Hafen zur Klinik. Norden ist positiv; beantworte die Fragen (Längen in km)."),
        parts: [{ unit: "km" }, { unit: "km" }, { unit: "km" }, { unit: "km" }, {}, {}],
      },
      { // k3 apartman katları (düşey)
        vars: { rot: "2", ans: "2", a: { values: [9, 12] }, b: { values: [21, 24] }, c: { values: [3, 6] } },
        figure: (v, f) => refFig(f, v, { dusey: true, eksen: FC(f, "yukarı (m)", "up (m)", "oben (m)"), adlar: { E: FC(f, "giriş", "entrance", "Eingang"), O: FC(f, "teras", "terrace", "Terrasse"), K: FC(f, "çatı", "roof", "Dach"), P: FC(f, "otopark", "car park", "Tiefgarage") } }),
        text: T("Yüksek bir binada giriş katı (E), teras (O), çatı (K) ve yer altındaki otopark (P) şekildeki gibidir. Giriş katına göre teras {a} m, çatı {b} m yukarıdadır; otopark ise girişin {c} m aşağısındadır. Bir teknisyen çatıdan otoparka iniyor. Yukarı yön pozitif alınarak aşağıdaki soruları cevaplayınız.",
          "In a tall building the entrance level (E), a terrace (O), the roof (K) and the underground car park (P) are as in the figure. From the entrance level, the terrace is {a} m and the roof {b} m higher; the car park is {c} m below the entrance. A technician goes from the roof down to the car park. Taking up as positive, answer the questions below.",
          "In einem Hochhaus liegen Eingangsebene (E), Terrasse (O), Dach (K) und Tiefgarage (P) wie in der Abbildung. Von der Eingangsebene aus liegt die Terrasse {a} m, das Dach {b} m höher; die Tiefgarage liegt {c} m unter dem Eingang. Ein Techniker fährt vom Dach in die Tiefgarage. Oben ist positiv; beantworte die folgenden Fragen."),
      },
      { // k4 sahil yolu
        vars: { rot: "0", ans: "1", a: { values: [200, 250] }, b: { values: [500, 600] }, c: { values: [150, 300] } },
        figure: (v, f) => refFig(f, v, { eksen: FC(f, "batı (m)", "west (m)", "Westen (m)"), adlar: { E: FC(f, "iskele", "pier", "Steg"), O: FC(f, "fener", "lighthouse", "Leuchtturm"), K: FC(f, "kafe", "café", "Café"), P: FC(f, "plaj", "beach", "Strand") } }),
        text: T("Düz bir sahil yolunda iskele (E), deniz feneri (O), kafe (K) ve plaj (P) bulunuyor. İskeleye göre fener {a} m, kafe {b} m batıdadır; plaj ise iskelenin {c} m doğusundadır. Bir koşucu kafeden plaja koşuyor. Batı yönü pozitif alınarak aşağıdaki soruları cevaplayınız.",
          "Along a straight seaside path are a pier (E), a lighthouse (O), a café (K) and a beach (P). From the pier, the lighthouse is {a} m and the café {b} m to the west; the beach is {c} m east of the pier. A runner runs from the café to the beach. Taking west as positive, answer the questions below.",
          "An einem geraden Uferweg liegen Steg (E), Leuchtturm (O), Café (K) und Strand (P). Vom Steg aus liegt der Leuchtturm {a} m, das Café {b} m westlich; der Strand liegt {c} m östlich des Stegs. Eine Läuferin läuft vom Café zum Strand. Westen ist positiv; beantworte die folgenden Fragen."),
      },
      { // k5 otoyol kilometre levhaları (km)
        vars: { rot: "1", ans: "3", a: { values: [12, 15] }, b: { values: [40, 45] }, c: { values: [8, 10] } },
        figure: (v, f) => refFig(f, v, { eksen: "x (km)", adlar: { E: FC(f, "gişe", "toll", "Maut"), O: FC(f, "dinlenme", "rest stop", "Rastplatz"), K: FC(f, "köprü", "bridge", "Brücke"), P: FC(f, "kavşak", "junction", "Kreuz") } }),
        text: T("Düz bir otoyolda gişe (E), dinlenme tesisi (O), köprü (K) ve kavşak (P) bulunuyor. Gişeye göre dinlenme tesisi {a} km, köprü {b} km ilerdedir; kavşak ise gişenin {c} km gerisindedir. Bir otobüs köprüden kavşağa gidiyor. İleri yön pozitif alınarak aşağıdaki soruları cevaplayınız (uzunlukları km cinsinden yazınız).",
          "On a straight motorway there are a toll station (E), a rest stop (O), a bridge (K) and a junction (P). From the toll station, the rest stop is {a} km and the bridge {b} km ahead; the junction is {c} km behind the toll station. A bus travels from the bridge to the junction. Taking ahead as positive, answer the questions below (lengths in km).",
          "An einer geraden Autobahn liegen Mautstelle (E), Rastplatz (O), Brücke (K) und Kreuz (P). Von der Mautstelle aus liegt der Rastplatz {a} km, die Brücke {b} km voraus; das Kreuz liegt {c} km hinter der Mautstelle. Ein Bus fährt von der Brücke zum Kreuz. Vorwärts ist positiv; beantworte die Fragen (Längen in km)."),
        parts: [{ unit: "km" }, { unit: "km" }, { unit: "km" }, { unit: "km" }, {}, {}],
      },
    ],
  });

  // =====================================================================================
  // 4) Isıtma tablosundan öz ısı ve ısı sığası (FİZ.9.4.2) — aile k1011-i9-isitma-tablo
  //    Isıtıcı gücü P (W), kütle m (g), öz ısı c (J/g·°C); dakikada artış r = 60·P / (m·c)
  // =====================================================================================
  const isitmaFig = (f, v, o) => {
    const s = f.svg(340, 200), r = (60 * v.P) / (v.m * v.c);
    s.add(f.isiKap(30, 64, 90, 80, o.kap || "beher", { sivi: o.sivi ?? 0.6, cls: o.cls }));
    if (o.kaynak === "daldirma") s.add(f.isitici(40, 88, 26, "daldirma"));
    else s.add(f.isitici(28, 156, 94, o.kaynak || "plaka"));
    s.add(f.termometre(100, 34, 86, 0.5), f.text(75, 22, o.madde, { cls: "b", halo: true }));
    const rows = [["t (min)", "T (°C)"]];
    for (let i = 0; i <= 4; i++) rows.push([f.n(i), f.n(Math.round(10 * (v.T0 + r * i)) / 10)]);
    s.add(f.table(180, 30, [70, 70], 24, rows));
    return s;
  };

  QB.add({
    id: "yazili-isi-k1011-isitma-tablosu", subject: "fizik", topic: "isi", grade: 9, level: 2,
    aile: "k1011-i9-isitma-tablo", type: "yazili", skills: ["veri", "hesap", "gerekce"], outcome: "FİZ.9.4.2",
    where: ["abs(600 * P / (m * c) - round(600 * P / (m * c))) < 0.001", "60 * P / (m * c) >= 1", "60 * P / (m * c) <= 15"],
    parts: [
      { kind: "number", points: 1, unit: "J", answer: "P * 240", decimals: 0,
        text: L3("Isıtıcı 4 dakikada maddeye kaç J ısı verir? (Isı kaybı yoktur.)", "How much heat, in J, does the heater give the substance in 4 minutes? (No heat is lost.)", "Wie viel Wärme in J gibt der Heizer in 4 Minuten an den Stoff ab? (Keine Verluste.)"),
        solution: L3("Q = P·t = {P} · 240 = {=P*240:0} J.", "Q = P·t = {P} · 240 = {=P*240:0} J.", "Q = P·t = {P} · 240 = {=P*240:0} J.") },
      { kind: "number", points: 3, unit: "J/g·°C", answer: "c", decimals: 2,
        text: L3("Maddenin öz ısısı kaç J/g·°C'dir?", "What is the specific heat of the substance, in J/g·°C?", "Wie groß ist die spezifische Wärmekapazität des Stoffes in J/g·°C?"),
        partial: [{ points: 1, text: L3("Tablodan 4 dakikadaki sıcaklık değişimini doğru okur.", "Reads the temperature change in 4 minutes correctly from the table.", "Liest die Temperaturänderung in 4 Minuten richtig aus der Tabelle ab.") }, { points: 1, text: L3("Q = m·c·ΔT bağıntısını kurar.", "Sets up Q = m·c·ΔT.", "Stellt Q = m·c·ΔT auf.") }],
        solution: L3("ΔT = {=240*P/(m*c):1} °C; c = Q / (m·ΔT) = {=P*240:0} / ({m} · {=240*P/(m*c):1}) = {=c:2} J/g·°C.", "ΔT = {=240*P/(m*c):1} °C; c = Q / (m·ΔT) = {=P*240:0} / ({m} · {=240*P/(m*c):1}) = {=c:2} J/g·°C.", "ΔT = {=240*P/(m*c):1} °C; c = Q / (m·ΔT) = {=P*240:0} / ({m} · {=240*P/(m*c):1}) = {=c:2} J/g·°C.") },
      { kind: "number", points: 2, unit: "J/°C", answer: "m * c", decimals: 0,
        text: L3("Bu madde örneğinin ısı sığası kaç J/°C'dir?", "What is the heat capacity of this sample, in J/°C?", "Wie groß ist die Wärmekapazität dieser Probe in J/°C?"),
        solution: L3("C = m·c = {m} · {=c:2} = {=m*c:0} J/°C (ya da Q / ΔT).", "C = m·c = {m} · {=c:2} = {=m*c:0} J/°C (or Q / ΔT).", "C = m·c = {m} · {=c:2} = {=m*c:0} J/°C (oder Q / ΔT).") },
      { kind: "select", points: 1, answer: "ans",
        options: ROT(L3("Yarıya iner.", "It halves.", "Er halbiert sich."), L3("İki katına çıkar.", "It doubles.", "Er verdoppelt sich."), L3("Değişmez.", "It stays the same.", "Er bleibt gleich.")),
        text: L3("Aynı ısıtıcıyla kütlesi iki katı olan aynı madde ısıtılsaydı 4 dakikadaki sıcaklık artışı nasıl değişirdi?", "If twice the mass of the same substance were heated with the same heater, how would the temperature rise in 4 minutes change?", "Wie würde sich der Temperaturanstieg in 4 Minuten ändern, wenn mit demselben Heizer die doppelte Masse desselben Stoffes erwärmt würde?"),
        solution: L3("Aynı ısı iki kat kütleye dağılır: ΔT = Q / (2m·c), yani yarıya iner ({=120*P/(m*c):1} °C).", "The same heat is shared by twice the mass: ΔT = Q / (2m·c), so it halves ({=120*P/(m*c):1} °C).", "Dieselbe Wärme verteilt sich auf die doppelte Masse: ΔT = Q / (2m·c), also halb so groß ({=120*P/(m*c):1} °C).") },
      { kind: "text",
        text: L3("Öz ısının maddeyi tanıtan bir özellik olduğunu, ısı sığasının ise olmadığını bu deneye dayanarak açıklayınız.", "Using this experiment, explain why specific heat is a property that identifies a substance while heat capacity is not.", "Erkläre anhand dieses Versuchs, warum die spezifische Wärmekapazität einen Stoff kennzeichnet, die Wärmekapazität aber nicht."),
        model: L3("Isı sığası (m·c), örneğin 1 °C ısınması için gereken ısıdır ve kütleyle birlikte değişir: kütle iki katına çıkınca {=2*m*c:0} J/°C olur. Öz ısı ise 1 g maddenin 1 °C ısınması için gereken ısıdır; kütle ne olursa olsun aynı madde için {=c:2} J/g·°C bulunur. Bu yüzden öz ısıya bakarak maddeyi ayırt edebiliriz, ısı sığasına bakarak edemeyiz.", "Heat capacity (m·c) is the heat needed to warm the sample by 1 °C and changes with mass: doubling the mass gives {=2*m*c:0} J/°C. Specific heat is the heat needed to warm 1 g of the substance by 1 °C; for the same substance it comes out as {=c:2} J/g·°C whatever the mass. So specific heat can identify a substance, heat capacity cannot.", "Die Wärmekapazität (m·c) ist die Wärme, die die Probe um 1 °C erwärmt, und ändert sich mit der Masse: Bei doppelter Masse sind es {=2*m*c:0} J/°C. Die spezifische Wärmekapazität ist die Wärme für 1 g um 1 °C; für denselben Stoff ergibt sich unabhängig von der Masse {=c:2} J/g·°C. Darum kennzeichnet sie einen Stoff, die Wärmekapazität nicht."),
        rubric: [
          { points: 1, text: L3("Isı sığasının kütleye bağlı olduğunu belirtir.", "States that heat capacity depends on mass.", "Nennt, dass die Wärmekapazität von der Masse abhängt.") },
          { points: 1, text: L3("Öz ısının birim kütle için tanımlandığını ve kütleden bağımsız olduğunu açıklar.", "Explains that specific heat is defined per unit mass and is independent of mass.", "Erklärt, dass die spezifische Wärmekapazität pro Masseneinheit definiert und massenunabhängig ist.") },
          { points: 1, text: L3("Bu yüzden öz ısının ayırt edici özellik olduğunu sonuçlandırır.", "Concludes that specific heat is therefore a distinguishing property.", "Folgert, dass sie deshalb ein Unterscheidungsmerkmal ist.") },
        ] },
    ],
    scenarios: [
      { // k1 su, elektrikli ocak
        vars: { rot: "0", ans: "1", c: "4.2", P: { values: [210, 420, 630] }, m: { values: [300, 500, 600] }, T0: { values: [18, 20] } },
        figure: (v, f) => isitmaFig(f, v, { madde: FC(f, "su", "water", "Wasser"), kaynak: "plaka" }),
        text: T("Gücü {P} W olan elektrikli bir ocakla {m} g su ısıtılıyor ve sıcaklığı her dakika ölçülerek tabloya yazılıyor (ısı kaybı yok sayılacak). Aşağıdaki soruları cevaplayınız.",
          "{m} g of water is heated on an electric hot plate of {P} W, and its temperature is measured every minute and written in the table (ignore heat losses). Answer the questions below.",
          "{m} g Wasser werden auf einer elektrischen Kochplatte mit {P} W erwärmt; die Temperatur wird jede Minute gemessen und in die Tabelle eingetragen (Wärmeverluste vernachlässigen). Beantworte die folgenden Fragen."),
      },
      { // k2 zeytinyağı, daldırma ısıtıcı
        vars: { rot: "1", ans: "3", c: "2", P: { values: [100, 150, 200] }, m: { values: [250, 300, 500] }, T0: { values: [22, 25] } },
        figure: (v, f) => isitmaFig(f, v, { madde: FC(f, "zeytinyağı", "olive oil", "Olivenöl"), kaynak: "daldirma" }),
        text: T("Yalıtılmış bir kaptaki {m} g zeytinyağına gücü {P} W olan bir daldırma ısıtıcı yerleştiriliyor. Yağın sıcaklığı her dakika ölçülüp tabloya yazılıyor (ısı kaybı yok sayılacak). Aşağıdaki soruları cevaplayınız.",
          "An immersion heater of {P} W is placed in {m} g of olive oil in an insulated container. The oil's temperature is measured every minute and written in the table (ignore heat losses). Answer the questions below.",
          "In {m} g Olivenöl in einem isolierten Gefäß steckt ein Tauchsieder mit {P} W. Die Öltemperatur wird jede Minute gemessen und in die Tabelle eingetragen (Wärmeverluste vernachlässigen). Beantworte die folgenden Fragen."),
      },
      { // k3 alüminyum blok, delikli blok içinde ısıtıcı
        vars: { rot: "2", ans: "2", c: "0.9", P: { values: [45, 90, 135] }, m: { values: [500, 1000] }, T0: { values: [20, 21] } },
        figure: (v, f) => isitmaFig(f, v, { madde: FC(f, "alüminyum blok", "aluminium block", "Aluminiumblock"), kap: "blok", kaynak: "daldirma" }),
        text: T("Kütlesi {m} g olan bir alüminyum bloğun deliklerinden birine gücü {P} W olan bir ısıtıcı, diğerine bir termometre yerleştiriliyor. Bloğun sıcaklığı her dakika ölçülüp tabloya yazılıyor (blok yalıtılmış, ısı kaybı yok sayılacak). Aşağıdaki soruları cevaplayınız.",
          "A heater of {P} W is put into one hole of an aluminium block of mass {m} g and a thermometer into the other. The block's temperature is measured every minute and written in the table (the block is insulated; ignore heat losses). Answer the questions below.",
          "In eine Bohrung eines Aluminiumblocks mit {m} g steckt ein Heizer mit {P} W, in die andere ein Thermometer. Die Blocktemperatur wird jede Minute gemessen und in die Tabelle eingetragen (Block isoliert, Verluste vernachlässigen). Beantworte die folgenden Fragen."),
      },
      { // k4 etil alkol, su banyosu yok, ısıtıcı tabla
        vars: { rot: "0", ans: "1", c: "2.4", P: { values: [120, 180] }, m: { values: [400, 500] }, T0: { values: [15, 18] } },
        figure: (v, f) => isitmaFig(f, v, { madde: FC(f, "etil alkol", "ethanol", "Ethanol"), kap: "beher", cls: "liq2", kaynak: "plaka" }),
        text: T("Kapağı kapalı yalıtılmış bir kaptaki {m} g etil alkol, gücü {P} W olan bir ısıtıcı tablayla kaynama noktasının altında ısıtılıyor. Sıcaklık her dakika ölçülüp tabloya yazılıyor (buharlaşma ve ısı kaybı yok sayılacak). Aşağıdaki soruları cevaplayınız.",
          "{m} g of ethanol in a closed, insulated container is heated below its boiling point on a hot plate of {P} W. The temperature is measured every minute and written in the table (ignore evaporation and heat losses). Answer the questions below.",
          "{m} g Ethanol in einem verschlossenen, isolierten Gefäß werden unterhalb des Siedepunkts auf einer Heizplatte mit {P} W erwärmt. Die Temperatur wird jede Minute gemessen und eingetragen (Verdunstung und Verluste vernachlässigen). Beantworte die folgenden Fragen."),
      },
      { // k5 kum, güneş ocağı benzetimi (lamba)
        vars: { rot: "1", ans: "3", c: "0.8", P: { values: [40, 80, 120] }, m: { values: [400, 500, 1000] }, T0: { values: [24, 26] } },
        figure: (v, f) => isitmaFig(f, v, { madde: FC(f, "kuru kum", "dry sand", "trockener Sand"), kap: "beher", cls: "liq3", kaynak: "daldirma" }),
        text: T("Bir öğrenci, yalıtılmış bir kaptaki {m} g kuru kumun içine gücü {P} W olan bir ısıtıcı tel gömüyor ve kumu karıştırarak sıcaklığını her dakika ölçüyor; sonuçlar tabloda verilmiştir (ısı kaybı yok sayılacak). Aşağıdaki soruları cevaplayınız.",
          "A student buries a heating wire of {P} W in {m} g of dry sand in an insulated container and, stirring the sand, measures its temperature every minute; the results are in the table (ignore heat losses). Answer the questions below.",
          "Eine Schülerin vergräbt einen Heizdraht mit {P} W in {m} g trockenem Sand in einem isolierten Gefäß und misst unter Rühren jede Minute die Temperatur; die Ergebnisse stehen in der Tabelle (Verluste vernachlässigen). Beantworte die folgenden Fragen."),
      },
    ],
  });

  // =====================================================================================
  // 5) Çubuklarla ısı iletim hızı (FİZ.9.4.6) — aile k1011-i9-iletim
  //    Bir uç kaynayan suda, öbür uç buzda; 10 dakikada eriyen buz m ∝ k·A/L
  // =====================================================================================
  const iletimFig = (f, v, o) => {
    const s = f.svg(360, 236);
    // sıcak hazne (solda), buz kabı (sağda), aralarında yalıtılmış çubuk
    s.add(f.rect(20, 34, 80, 62, "liq", 3), f.rect(20, 34, 80, 62, "ln", 3), f.buhar(60, 30, 3, 20));
    s.add(f.rect(250, 44, 84, 52, "ln", 3));
    for (let i = 0; i < 4; i++) s.add(f.buzKup(258 + i * 18, 70 - (i % 2) * 10, 14));
    s.add(f.rect(100, 60, 150, 12, "obj", 2), f.dashed(100, 56, 250, 56), f.dashed(100, 76, 250, 76));
    s.add(f.text(60, 112, o.sicak, { size: 11, cls: "mut", halo: true }), f.text(292, 112, FC(f, "buz (0 °C)", "ice (0 °C)", "Eis (0 °C)"), { size: 11, cls: "mut", halo: true }), f.text(175, 48, FC(f, "yalıtılmış çubuk", "insulated rod", "isolierter Stab"), { size: 11, cls: "mut", halo: true }));
    const h = [FC(f, "Çubuk", "Rod", "Stab"), FC(f, "Madde", "Material", "Stoff"), "A (cm²)", "L (cm)", "m (g)"];
    const rows = [h,
      ["1", o.m1ad, f.n(v.A), f.n(v.L), f.n(v.m1)],
      ["2", o.m1ad, f.n(2 * v.A), f.n(v.L), f.n(2 * v.m1)],
      ["3", o.m1ad, f.n(v.A), f.n(2 * v.L), f.n(v.m1 / 2)],
      ["4", o.m2ad, f.n(v.A), f.n(v.L), f.n(Math.round(10 * v.k * v.m1) / 10)],
    ];
    s.add(f.table(22, 124, [50, 96, 60, 56, 54], 22, rows));
    return s;
  };

  QB.add({
    id: "yazili-isi-k1011-cubuk-iletim", subject: "fizik", topic: "isi", grade: 9, level: 3,
    aile: "k1011-i9-iletim", type: "yazili", skills: ["veri", "hesap", "gerekce"], outcome: "FİZ.9.4.6",
    where: ["abs(10 * k * m1 - round(10 * k * m1)) < 0.001"],
    parts: [
      { kind: "number", points: 2, unit: "g", answer: "m1 * a5 / l5", decimals: 1,
        text: L3("Birinci çubukla aynı maddeden yapılmış, kesit alanı {=a5*A:0} cm² ve boyu {=l5*L:0} cm olan bir çubuk aynı düzenekte kullanılırsa 10 dakikada kaç g buz erir?", "If a rod of the same material as rod 1, with cross-section {=a5*A:0} cm² and length {=l5*L:0} cm, is used in the same set-up, how many grams of ice melt in 10 minutes?", "Wie viel Gramm Eis schmelzen in 10 Minuten, wenn ein Stab aus demselben Stoff wie Stab 1 mit dem Querschnitt {=a5*A:0} cm² und der Länge {=l5*L:0} cm verwendet wird?"),
        partial: [{ points: 1, text: L3("Tablodan iletim hızının kesitle doğru, boyla ters orantılı olduğunu çıkarır.", "Infers from the table that the rate is proportional to cross-section and inversely proportional to length.", "Folgert aus der Tabelle, dass die Rate proportional zum Querschnitt und umgekehrt proportional zur Länge ist.") }],
        solution: L3("Kesit {=a5:0} katı, boy {=l5:0} katı: m = {m1} · {=a5:0} / {=l5:0} = {=m1*a5/l5:1} g.", "Cross-section ×{=a5:0}, length ×{=l5:0}: m = {m1} · {=a5:0} / {=l5:0} = {=m1*a5/l5:1} g.", "Querschnitt ×{=a5:0}, Länge ×{=l5:0}: m = {m1} · {=a5:0} / {=l5:0} = {=m1*a5/l5:1} g.") },
      { kind: "number", points: 2, unit: "J/s", answer: "m1 * 330 / 600", decimals: 1,
        text: L3("1 g buzun erimesi için 330 J ısı gerektiğine göre, 1 numaralı çubuğun ısı iletim hızı kaç J/s'dir?", "Given that melting 1 g of ice takes 330 J, what is the rate of heat conduction of rod 1, in J/s?", "Zum Schmelzen von 1 g Eis sind 330 J nötig. Wie groß ist die Wärmeleitungsrate von Stab 1 in J/s?"),
        solution: L3("Q = {m1} · 330 = {=m1*330:0} J, t = 600 s; hız = {=m1*330:0} / 600 = {=m1*330/600:1} J/s.", "Q = {m1} · 330 = {=m1*330:0} J, t = 600 s; rate = {=m1*330:0} / 600 = {=m1*330/600:1} J/s.", "Q = {m1} · 330 = {=m1*330:0} J, t = 600 s; Rate = {=m1*330:0} / 600 = {=m1*330/600:1} J/s.") },
      { kind: "number", points: 1, answer: "k", decimals: 2,
        text: L3("1 ve 4 numaralı çubukların ısı iletim hızlarının oranı (4'ün 1'e oranı) kaçtır?", "What is the ratio of the conduction rates of rods 4 and 1 (rod 4 to rod 1)?", "Wie groß ist das Verhältnis der Wärmeleitungsraten von Stab 4 zu Stab 1?"),
        solution: L3("Boyut ve sıcaklık farkı aynı, yalnız madde farklı: oran = {=k*m1:1} / {m1} = {=k:2}.", "Same size and temperature difference, only the material differs: ratio = {=k*m1:1} / {m1} = {=k:2}.", "Gleiche Maße und Temperaturdifferenz, nur der Stoff unterscheidet sich: Verhältnis = {=k*m1:1} / {m1} = {=k:2}.") },
      { kind: "select", points: 1, answer: "ans",
        options: ROT(L3("Yarıya iner.", "It halves.", "Er halbiert sich."), L3("Değişmez.", "It stays the same.", "Er bleibt gleich."), L3("İki katına çıkar.", "It doubles.", "Er verdoppelt sich.")),
        text: L3("Sol haznedeki kaynayan su yerine 50 °C'de tutulan su kullanılsaydı 1 numaralı çubukla 10 dakikada eriyen buz kütlesi nasıl değişirdi?", "If water kept at 50 °C were used in the left container instead of boiling water, how would the mass of ice melted in 10 minutes with rod 1 change?", "Wie würde sich die in 10 Minuten mit Stab 1 geschmolzene Eismasse ändern, wenn links statt siedendem Wasser Wasser von 50 °C verwendet würde?"),
        solution: L3("Uçlar arasındaki sıcaklık farkı 100 °C'den 50 °C'ye iner; iletim hızı sıcaklık farkıyla orantılı olduğundan eriyen buz yarıya iner ({=m1/2:1} g).", "The temperature difference across the rod drops from 100 °C to 50 °C; the rate is proportional to it, so the melted ice halves ({=m1/2:1} g).", "Die Temperaturdifferenz sinkt von 100 °C auf 50 °C; die Rate ist dazu proportional, also halbiert sich die Eismasse ({=m1/2:1} g).") },
      { kind: "text",
        text: L3("Deney sonuçlarını kullanarak katılarda ısı iletim hızını etkileyen etmenleri yazınız ve bunları günlük hayattan bir örnekle ilişkilendiriniz.", "Using the results, state the factors that affect the rate of heat conduction in solids and relate them to an everyday example.", "Nenne anhand der Ergebnisse die Faktoren, die die Wärmeleitungsrate in Festkörpern beeinflussen, und verknüpfe sie mit einem Alltagsbeispiel."),
        model: L3("İletim hızı kesit alanı büyüdükçe artar (1 ve 2), boy uzadıkça azalır (1 ve 3), maddenin cinsine bağlıdır (1 ve 4) ve uçlar arasındaki sıcaklık farkı arttıkça artar.", "The rate increases with cross-sectional area (rods 1 and 2), decreases as the length grows (1 and 3), depends on the material (1 and 4), and increases with the temperature difference between the ends.", "Die Rate wächst mit dem Querschnitt (Stäbe 1 und 2), sinkt mit zunehmender Länge (1 und 3), hängt vom Stoff ab (1 und 4) und wächst mit der Temperaturdifferenz zwischen den Enden."),
        rubric: [
          { points: 1, text: L3("Kesit alanı ve boy etkisini tablodaki uygun çubuk çiftleriyle gösterir.", "Shows the effects of cross-section and length using the right pairs of rods.", "Zeigt die Wirkung von Querschnitt und Länge mit den passenden Stabpaaren.") },
          { points: 1, text: L3("Madde cinsi ve sıcaklık farkı etkisini belirtir.", "States the effects of the material and the temperature difference.", "Nennt die Wirkung von Stoff und Temperaturdifferenz.") },
          { points: 1, text: L3("Günlük hayat örneğini iletim hızı etmenleriyle doğru açıklar.", "Explains the everyday example correctly using these factors.", "Erklärt das Alltagsbeispiel richtig mit diesen Faktoren.") },
        ] },
    ],
    scenarios: [
      { // k1 bakır / alüminyum
        vars: { rot: "0", ans: "1", k: "0.6", m1: { values: [10, 20, 30] }, A: { values: [1, 2] }, L: { values: [20, 25] }, a5: "3", l5: "2" },
        figure: (v, f) => iletimFig(f, v, { sicak: FC(f, "kaynayan su (100 °C)", "boiling water (100 °C)", "siedendes Wasser (100 °C)"), m1ad: FC(f, "bakır", "copper", "Kupfer"), m2ad: FC(f, "alüminyum", "aluminium", "Aluminium") }),
        text: T("Uzun kenarları yalıtılmış çubukların bir ucu kaynayan suya, öbür ucu 0 °C'deki buzun içine yerleştiriliyor. Her çubuk için 10 dakikada eriyen buz kütlesi m ölçülüp tabloya yazılıyor. Aşağıdaki soruları cevaplayınız.", "Rods with insulated sides have one end in boiling water and the other in ice at 0 °C. For each rod, the mass m of ice melted in 10 minutes is measured and written in the table. Answer the questions below.", "Seitlich isolierte Stäbe stecken mit einem Ende in siedendem Wasser und mit dem anderen in Eis von 0 °C. Für jeden Stab wird die in 10 Minuten geschmolzene Eismasse m gemessen und eingetragen. Beantworte die folgenden Fragen."),
        parts: [{}, {}, {}, {}, { text: L3("Deney sonuçlarını kullanarak katılarda ısı iletim hızını etkileyen etmenleri yazınız. Tencere saplarının neden çoğunlukla plastik ya da ahşaptan yapıldığını da açıklayınız.", "Using the results, state the factors that affect the rate of heat conduction in solids. Also explain why pot handles are usually made of plastic or wood.", "Nenne anhand der Ergebnisse die Faktoren, die die Wärmeleitungsrate in Festkörpern beeinflussen. Erkläre außerdem, warum Topfgriffe meist aus Kunststoff oder Holz sind."), model: L3("İletim hızı kesit alanı büyüdükçe artar (1 ve 2), boy uzadıkça azalır (1 ve 3), maddenin cinsine bağlıdır (1 ve 4) ve uçlar arasındaki sıcaklık farkı arttıkça artar. Plastik ve ahşabın ısı iletim hızı metallere göre çok küçüktür; bu yüzden tencereden sapa ısı yavaş geçer ve sap elle tutulabilecek kadar serin kalır.", "The rate increases with cross-sectional area (rods 1 and 2), decreases as the length grows (1 and 3), depends on the material (1 and 4), and increases with the temperature difference between the ends. Plastic and wood conduct heat far more slowly than metals, so heat passes from the pot to the handle slowly and the handle stays cool enough to hold.", "Die Rate wächst mit dem Querschnitt (Stäbe 1 und 2), sinkt mit zunehmender Länge (1 und 3), hängt vom Stoff ab (1 und 4) und wächst mit der Temperaturdifferenz zwischen den Enden. Kunststoff und Holz leiten Wärme viel langsamer als Metalle, daher gelangt die Wärme nur langsam in den Griff und er bleibt kühl genug zum Anfassen.") }],
      },
      { // k2 alüminyum / demir
        vars: { rot: "1", ans: "3", k: "0.35", m1: { values: [6, 8, 12] }, A: { values: [2, 3] }, L: { values: [15, 30] }, a5: "2", l5: "4" },
        figure: (v, f) => iletimFig(f, v, { sicak: FC(f, "kaynayan su (100 °C)", "boiling water (100 °C)", "siedendes Wasser (100 °C)"), m1ad: FC(f, "alüminyum", "aluminium", "Aluminium"), m2ad: FC(f, "demir", "iron", "Eisen") }),
        text: T("Bir öğrenci, yan yüzeyleri köpükle sarılmış metal çubukları kaynayan su dolu bir kap ile içinde 0 °C'de buz bulunan bir kutu arasına yerleştiriyor. Her çubukla 10 dakikada eriyen buz kütlesi m tartılarak tabloya yazılıyor. Aşağıdaki soruları cevaplayınız.", "A student places metal rods, wrapped in foam along their sides, between a container of boiling water and a box of ice at 0 °C. The mass m of ice melted by each rod in 10 minutes is weighed and written in the table. Answer the questions below.", "Eine Schülerin legt seitlich mit Schaumstoff umwickelte Metallstäbe zwischen ein Gefäß mit siedendem Wasser und eine Kiste mit Eis von 0 °C. Die mit jedem Stab in 10 Minuten geschmolzene Eismasse m wird gewogen und eingetragen. Beantworte die folgenden Fragen."),
        parts: [{}, {}, {}, {}, { text: L3("Deney sonuçlarını kullanarak katılarda ısı iletim hızını etkileyen etmenleri yazınız. Soğuk bir günde aynı sıcaklıktaki metal kapı kolunun tahta kapıdan daha soğuk hissettirmesini de açıklayınız.", "Using the results, state the factors that affect the rate of heat conduction in solids. Also explain why, on a cold day, a metal door handle feels colder than a wooden door at the same temperature.", "Nenne anhand der Ergebnisse die Faktoren, die die Wärmeleitungsrate in Festkörpern beeinflussen. Erkläre außerdem, warum sich an einem kalten Tag eine Metallklinke kälter anfühlt als eine gleich warme Holztür."), model: L3("İletim hızı kesit alanı büyüdükçe artar (1 ve 2), boy uzadıkça azalır (1 ve 3), maddenin cinsine bağlıdır (1 ve 4) ve uçlar arasındaki sıcaklık farkı arttıkça artar. İkisi aynı sıcaklıktadır, ama metalin ısı iletim hızı tahtadan çok büyüktür. Metal kol elimizden ısıyı hızla çeker, bu yüzden daha soğuk hissederiz.", "The rate increases with cross-sectional area (rods 1 and 2), decreases as the length grows (1 and 3), depends on the material (1 and 4), and increases with the temperature difference between the ends. Both are at the same temperature, but metal conducts heat much faster than wood. The metal handle draws heat from the hand quickly, so it feels colder.", "Die Rate wächst mit dem Querschnitt (Stäbe 1 und 2), sinkt mit zunehmender Länge (1 und 3), hängt vom Stoff ab (1 und 4) und wächst mit der Temperaturdifferenz zwischen den Enden. Beide sind gleich warm, aber Metall leitet Wärme viel schneller als Holz. Die Klinke entzieht der Hand schnell Wärme und fühlt sich deshalb kälter an.") }],
      },
      { // k3 bakır / pirinç
        vars: { rot: "2", ans: "2", k: "0.3", m1: { values: [10, 20, 30] }, A: { values: [1, 1.5] }, L: { values: [20, 40] }, a5: "4", l5: "3" },
        figure: (v, f) => iletimFig(f, v, { sicak: FC(f, "kaynayan su (100 °C)", "boiling water (100 °C)", "siedendes Wasser (100 °C)"), m1ad: FC(f, "bakır", "copper", "Kupfer"), m2ad: FC(f, "pirinç", "brass", "Messing") }),
        text: T("Bir mutfak eşyası üreticisi tencere tabanı için malzeme seçmek üzere deney yapıyor. Yanları yalıtılmış çubukların bir ucu kaynayan suda, öbür ucu 0 °C'deki buzdadır; 10 dakikada eriyen buz kütlesi m tabloda verilmiştir. Aşağıdaki soruları cevaplayınız.", "A cookware maker runs a test to choose a material for pot bases. Rods with insulated sides have one end in boiling water and the other in ice at 0 °C; the mass m of ice melted in 10 minutes is given in the table. Answer the questions below.", "Ein Kochgeschirrhersteller testet Werkstoffe für Topfböden. Seitlich isolierte Stäbe stecken mit einem Ende in siedendem Wasser, mit dem anderen in Eis von 0 °C; die in 10 Minuten geschmolzene Eismasse m steht in der Tabelle. Beantworte die folgenden Fragen."),
        parts: [{}, {}, {}, {}, { text: L3("Deney sonuçlarını kullanarak katılarda ısı iletim hızını etkileyen etmenleri yazınız. Bakır tabanlı tencerelerin yemeği daha çabuk ve eşit ısıtmasını da açıklayınız.", "Using the results, state the factors that affect the rate of heat conduction in solids. Also explain why copper-based pots heat food faster and more evenly.", "Nenne anhand der Ergebnisse die Faktoren, die die Wärmeleitungsrate in Festkörpern beeinflussen. Erkläre außerdem, warum Töpfe mit Kupferboden Speisen schneller und gleichmäßiger erwärmen."), model: L3("İletim hızı kesit alanı büyüdükçe artar (1 ve 2), boy uzadıkça azalır (1 ve 3), maddenin cinsine bağlıdır (1 ve 4) ve uçlar arasındaki sıcaklık farkı arttıkça artar. Bakırın ısı iletim hızı büyüktür; ocaktan alınan ısı tabanın her yerine ve yemeğe hızla iletilir, bu yüzden taban çabuk ve eşit ısınır.", "The rate increases with cross-sectional area (rods 1 and 2), decreases as the length grows (1 and 3), depends on the material (1 and 4), and increases with the temperature difference between the ends. Copper conducts heat fast; heat from the stove spreads quickly across the base and into the food, so the base warms quickly and evenly.", "Die Rate wächst mit dem Querschnitt (Stäbe 1 und 2), sinkt mit zunehmender Länge (1 und 3), hängt vom Stoff ab (1 und 4) und wächst mit der Temperaturdifferenz zwischen den Enden. Kupfer leitet Wärme schnell; die Wärme vom Herd verteilt sich rasch über den Boden und in die Speise, daher wird der Boden schnell und gleichmäßig warm.") }],
      },
      { // k4 pirinç / çelik
        vars: { rot: "0", ans: "1", k: "0.45", m1: { values: [4, 6, 8] }, A: { values: [2, 4] }, L: { values: [10, 15] }, a5: "2", l5: "3" },
        figure: (v, f) => iletimFig(f, v, { sicak: FC(f, "su banyosu (100 °C)", "water bath (100 °C)", "Wasserbad (100 °C)"), m1ad: FC(f, "pirinç", "brass", "Messing"), m2ad: FC(f, "çelik", "steel", "Stahl") }),
        text: T("Bir ısı değiştirici için boru malzemesi araştırılıyor. Yanları yalıtılmış çubukların bir ucu 100 °C'de tutulan su banyosunda, öbür ucu 0 °C'deki buzdadır. Her çubukla 10 dakikada eriyen buz kütlesi m tabloya yazılmıştır. Aşağıdaki soruları cevaplayınız.", "A pipe material for a heat exchanger is being studied. Rods with insulated sides have one end in a water bath kept at 100 °C and the other in ice at 0 °C. The mass m of ice melted by each rod in 10 minutes is in the table. Answer the questions below.", "Für einen Wärmetauscher wird ein Rohrwerkstoff gesucht. Seitlich isolierte Stäbe stecken mit einem Ende in einem Wasserbad von 100 °C, mit dem anderen in Eis von 0 °C. Die mit jedem Stab in 10 Minuten geschmolzene Eismasse m steht in der Tabelle. Beantworte die folgenden Fragen."),
        parts: [{}, {}, {}, {}, { text: L3("Deney sonuçlarını kullanarak katılarda ısı iletim hızını etkileyen etmenleri yazınız. Isı yalıtımı için kullanılan duvar levhalarının neden kalın yapıldığını da açıklayınız.", "Using the results, state the factors that affect the rate of heat conduction in solids. Also explain why wall boards used for insulation are made thick.", "Nenne anhand der Ergebnisse die Faktoren, die die Wärmeleitungsrate in Festkörpern beeinflussen. Erkläre außerdem, warum Dämmplatten für Wände dick sind."), model: L3("İletim hızı kesit alanı büyüdükçe artar (1 ve 2), boy uzadıkça azalır (1 ve 3), maddenin cinsine bağlıdır (1 ve 4) ve uçlar arasındaki sıcaklık farkı arttıkça artar. Isının geçtiği yol (kalınlık) uzadıkça iletim hızı azalır. Kalın levha, içeriden dışarıya geçen ısıyı yavaşlatır; ayrıca levhanın maddesi ısıyı yavaş ileten bir maddedir.", "The rate increases with cross-sectional area (rods 1 and 2), decreases as the length grows (1 and 3), depends on the material (1 and 4), and increases with the temperature difference between the ends. The longer the path the heat travels (the thickness), the slower the conduction. A thick board slows the heat passing from inside to outside; its material also conducts heat slowly.", "Die Rate wächst mit dem Querschnitt (Stäbe 1 und 2), sinkt mit zunehmender Länge (1 und 3), hängt vom Stoff ab (1 und 4) und wächst mit der Temperaturdifferenz zwischen den Enden. Je länger der Weg der Wärme (die Dicke), desto kleiner die Leitungsrate. Eine dicke Platte bremst den Wärmestrom nach außen; außerdem leitet ihr Stoff Wärme langsam.") }],
      },
      { // k5 bakır / demir
        vars: { rot: "1", ans: "3", k: "0.2", m1: { values: [10, 20, 30] }, A: { values: [1, 2] }, L: { values: [20, 30] }, a5: "3", l5: "5" },
        figure: (v, f) => iletimFig(f, v, { sicak: FC(f, "kaynayan su (100 °C)", "boiling water (100 °C)", "siedendes Wasser (100 °C)"), m1ad: FC(f, "bakır", "copper", "Kupfer"), m2ad: FC(f, "demir", "iron", "Eisen") }),
        text: T("Bilgisayar soğutucusu tasarlayan bir ekip, yan yüzeyleri yalıtılmış çubukların bir ucunu kaynayan suya, öbür ucunu 0 °C'deki buza koyuyor ve 10 dakikada eriyen buz kütlesini m ölçüyor. Sonuçlar tabloda verilmiştir. Aşağıdaki soruları cevaplayınız.", "A team designing a computer cooler puts one end of side-insulated rods in boiling water and the other in ice at 0 °C, and measures the mass m of ice melted in 10 minutes. The results are in the table. Answer the questions below.", "Ein Team, das einen Computerkühler entwirft, steckt seitlich isolierte Stäbe mit einem Ende in siedendes Wasser und mit dem anderen in Eis von 0 °C und misst die in 10 Minuten geschmolzene Eismasse m. Die Ergebnisse stehen in der Tabelle. Beantworte die folgenden Fragen."),
        parts: [{}, {}, {}, {}, { text: L3("Deney sonuçlarını kullanarak katılarda ısı iletim hızını etkileyen etmenleri yazınız. İşlemci soğutucularının neden bakırdan ve geniş tabanlı yapıldığını da açıklayınız.", "Using the results, state the factors that affect the rate of heat conduction in solids. Also explain why processor coolers are made of copper with a wide base.", "Nenne anhand der Ergebnisse die Faktoren, die die Wärmeleitungsrate in Festkörpern beeinflussen. Erkläre außerdem, warum Prozessorkühler aus Kupfer mit breitem Boden gebaut werden."), model: L3("İletim hızı kesit alanı büyüdükçe artar (1 ve 2), boy uzadıkça azalır (1 ve 3), maddenin cinsine bağlıdır (1 ve 4) ve uçlar arasındaki sıcaklık farkı arttıkça artar. Bakırın ısı iletim hızı büyüktür ve geniş taban kesit alanını büyütür. İkisi birlikte işlemciden çıkan ısının hızla uzaklaştırılmasını sağlar.", "The rate increases with cross-sectional area (rods 1 and 2), decreases as the length grows (1 and 3), depends on the material (1 and 4), and increases with the temperature difference between the ends. Copper conducts heat fast and a wide base increases the cross-sectional area. Together they carry heat away from the processor quickly.", "Die Rate wächst mit dem Querschnitt (Stäbe 1 und 2), sinkt mit zunehmender Länge (1 und 3), hängt vom Stoff ab (1 und 4) und wächst mit der Temperaturdifferenz zwischen den Enden. Kupfer leitet Wärme schnell, und ein breiter Boden vergrößert den Querschnitt. Zusammen führen sie die Wärme schnell vom Prozessor ab.") }],
      },
    ],
  });
})();
