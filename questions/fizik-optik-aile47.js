// FİZİK · optik (sınıf alanı 10; Maarif 11 · FİZ.11.3.x) — K14 aile-47 (#99): açık uçlu kalıplar.
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile47.js) yeniden hesaplar.
(function () {
  "use strict";

  // >> yazili-optik-mercek-goruntu-konum-boy
  // ---------- yazili-optik-mercek-goruntu-konum-boy (10, orta) ----------
  // İnce mercekte görüntünün yeri ve boyu (1/f = 1/d_c + 1/d_g); kurgular: mum-perde, büyüteç, makro çekim, ince kenarlı olmayan (ıraksak) mercek, sabit perdede iki konum.
  {
    const { FC, L3 } = QB.ORTAK;
    const et = (f, x, y, s, o = {}) => f.text(x, y, s, Object.assign({ halo: true, size: 11 }, o));
    const cm = (f, x) => f.n(x) + " cm";
    // mercekSekli'nin (bos) ölçeği: sol = max(u, |f|), sağ = max(v>0 ? v : 0, |f|)
    const olcek = (F, u) => { const v = 1 / (1 / F - 1 / u), sol = Math.max(u, Math.abs(F)), sag = Math.max(v > 0 ? v : 0, Math.abs(F)); const k = Math.min(14, 292 / (sol + sag + 0.001)); return { k, Vx: 24 + sol * k, v }; };
    function mumFig(f, v) {
      const s = f.mercekSekli({ f: v.f, u: v.u, ho: 30, bos: true, nesne: FC(f, "mum, " + cm(f, v.h), "candle, " + cm(f, v.h), "Kerze, " + cm(f, v.h)), du: cm(f, v.u), fEt: "f = " + cm(f, v.f) });
      s.add(et(f, 300, 16, FC(f, "perde sağda", "screen on the right", "Schirm rechts"), { cls: "mut", a: "end" }));
      return s;
    }
    function buyutecFig(f, v) {
      const s = f.mercekSekli({ f: v.f, u: v.u, ho: 16, bos: true, nesne: FC(f, "harf, " + cm(f, v.h), "letter, " + cm(f, v.h), "Buchstabe, " + cm(f, v.h)), du: cm(f, v.u), fEt: FC(f, "büyüteç: f = ", "magnifier: f = ", "Lupe: f = ") + cm(f, v.f) });
      const o = olcek(v.f, v.u); s.add(et(f, Math.min(o.Vx + 70, 320), 70, FC(f, "göz", "eye", "Auge"), { cls: "mut" }), f.arrow(Math.min(o.Vx + 56, 306), 82, Math.min(o.Vx + 20, 270), 82, "ln", 7));
      return s;
    }
    function makroFig(f, v) {
      const s = f.mercekSekli({ f: v.f, u: v.u, ho: 22, bos: true, nesne: FC(f, "böcek, " + cm(f, v.h), "beetle, " + cm(f, v.h), "Käfer, " + cm(f, v.h)), du: cm(f, v.u), fEt: FC(f, "fotoğraf makinesi merceği: f = ", "camera lens: f = ", "Kameraobjektiv: f = ") + cm(f, v.f) });
      return s;
    }
    function iraksakFig(f, v) {
      const s = f.mercekSekli({ f: -v.F, u: v.u, ho: 34, bos: true, nesne: FC(f, "kalem, " + cm(f, v.h), "pencil, " + cm(f, v.h), "Stift, " + cm(f, v.h)), du: cm(f, v.u), fEt: FC(f, "kalın kenarlı mercek: |f| = ", "diverging lens: |f| = ", "Zerstreuungslinse: |f| = ") + cm(f, v.F) });
      return s;
    }
    function perdeFig(f, v) {
      const F = v.u1 * (v.D - v.u1) / v.D, o = olcek(F, v.u1), xo = o.Vx - v.u1 * o.k, xs = o.Vx + (v.D - v.u1) * o.k;
      const s = f.mercekSekli({ f: F, u: v.u1, ho: 20, bos: true, fYok: true, nesne: FC(f, "ok, " + cm(f, v.h), "arrow, " + cm(f, v.h), "Pfeil, " + cm(f, v.h)), du: cm(f, v.u1) });
      s.add(f.line(xs, 48, xs, 188, "screen"), et(f, xs, 38, FC(f, "perde", "screen", "Schirm"), { cls: "mut" }), f.dimH(xo, xs, 214, "D = " + cm(f, v.D), true, true));
      return s;
    }

    QB.add({
      id: "yazili-optik-mercek-goruntu-konum-boy", subject: "fizik", topic: "optik", grade: 10, level: 2,
      aile: "optik-mercek-goruntu-konum-boy", type: "yazili", skills: ["hesap", "gerekce"], outcome: "FİZ.11.3.10",
      parts: [
        { kind: "number", points: 2, unit: "cm", answer: "A1", decimals: 1,
          text: L3("Görüntü merceğe kaç cm uzaklıkta oluşur?", "How far from the lens, in cm, is the image formed?", "In welchem Abstand von der Linse, in cm, entsteht das Bild?"),
          partial: [{ points: 1, text: L3("Mercek denklemini doğru işaretlerle yazar.", "Writes the lens equation with correct signs.", "Schreibt die Linsengleichung mit richtigen Vorzeichen.") }],
          solution: L3("1/f = 1/d<sub>c</sub> + 1/d<sub>g</sub> → 1/d<sub>g</sub> = 1/{f} − 1/{u} → d<sub>g</sub> = {A1:1} cm (gerçek görüntü, perdede)", "1/f = 1/d<sub>o</sub> + 1/d<sub>i</sub> → 1/d<sub>i</sub> = 1/{f} − 1/{u} → d<sub>i</sub> = {A1:1} cm (real image, on the screen)", "1/f = 1/g + 1/b → 1/b = 1/{f} − 1/{u} → b = {A1:1} cm (reelles Bild, auf dem Schirm)") },
        { kind: "number", points: 2, unit: "cm", answer: "A2", decimals: 1,
          text: L3("Görüntünün boyu kaç cm'dir?", "What is the height of the image, in cm?", "Wie groß ist das Bild, in cm?"),
          partial: [{ points: 1, text: L3("Büyütmeyi uzaklıkların oranı olarak yazar.", "Writes the magnification as the ratio of the distances.", "Schreibt den Abbildungsmaßstab als Verhältnis der Abstände.") }],
          solution: L3("h<sub>g</sub> / h<sub>c</sub> = d<sub>g</sub> / d<sub>c</sub> → h<sub>g</sub> = {h}·{A1:1} / {u} = {A2:1} cm", "h<sub>i</sub> / h<sub>o</sub> = d<sub>i</sub> / d<sub>o</sub> → h<sub>i</sub> = {h}·{A1:1} / {u} = {A2:1} cm", "B / G = b / g → B = {h}·{A1:1} / {u} = {A2:1} cm") },
        { kind: "number", points: 2, unit: "cm", answer: "A3", decimals: 1,
          text: L3("Mum yerinden oynatılarak görüntünün boyu iki katına çıkarılıyor. Net görüntü için perde merceğe kaç cm uzaklıkta olmalıdır?", "The candle is moved so that the image height doubles. How far from the lens, in cm, must the screen be for a sharp image?", "Die Kerze wird so verschoben, dass sich die Bildgröße verdoppelt. In welchem Abstand von der Linse, in cm, muss der Schirm für ein scharfes Bild stehen?"),
          partial: [{ points: 1, text: L3("Büyütmeyi d<sub>g</sub> / f − 1 biçiminde yazar ya da yeni büyütmeyi bulur.", "Writes the magnification as d<sub>i</sub> / f − 1 or finds the new magnification.", "Schreibt den Abbildungsmaßstab als b / f − 1 oder bestimmt den neuen Maßstab.") }],
          solution: L3("Büyütme m = d<sub>g</sub>/d<sub>c</sub> = d<sub>g</sub>/f − 1 = {=A1/u:2}. Yeni büyütme {=2*A1/u:2} → d<sub>g</sub>' = f·(1 + {=2*A1/u:2}) = {A3:1} cm", "Magnification m = d<sub>i</sub>/d<sub>o</sub> = d<sub>i</sub>/f − 1 = {=A1/u:2}. New magnification {=2*A1/u:2} → d<sub>i</sub>' = f·(1 + {=2*A1/u:2}) = {A3:1} cm", "Abbildungsmaßstab m = b/g = b/f − 1 = {=A1/u:2}. Neuer Maßstab {=2*A1/u:2} → b' = f·(1 + {=2*A1/u:2}) = {A3:1} cm") },
        { kind: "text", points: 4,
          text: L3("Bir arkadaşınız “Merceğin üst yarısını kartonla kapatırsak görüntünün yarısı kaybolur.” diyor. Bu görüşü ışınların mercekten geçişini düşünerek ve 2. maddedeki sonucunuzu kullanarak değerlendiriniz.",
            "A classmate says: “If we cover the upper half of the lens with cardboard, half of the image disappears.” Evaluate this view by thinking about how rays pass through the lens and using your result from part 2.",
            "Ein Mitschüler sagt: „Wenn wir die obere Hälfte der Linse mit Pappe abdecken, verschwindet die Hälfte des Bildes.“ Beurteile diese Aussage, indem du an den Weg der Strahlen durch die Linse denkst, und verwende dein Ergebnis aus Teil 2."),
          model: L3("Katılmam. Cismin her noktasından çıkan ışınlar merceğin bütün yüzeyine dağılır ve mercekten geçtikten sonra görüntünün aynı noktasında toplanır (sanal görüntüde oradan geliyormuş gibi ayrılır). Üst yarı kapatılınca her noktadan gelen ışınların bir kısmı alt yarıdan geçmeye devam eder; bu yüzden görüntünün tamamı aynı yerde ve aynı boyda ({A2:1} cm) oluşur. Değişen yalnızca görüntüye ulaşan ışık miktarıdır: yaklaşık yarıya iner, görüntü sönükleşir.",
            "I disagree. Rays from every point of the object spread over the whole lens and after passing through it meet at the same point of the image (for a virtual image they diverge as if coming from it). With the upper half covered, part of the rays from every point still passes through the lower half, so the whole image forms at the same place with the same height ({A2:1} cm). Only the amount of light reaching the image changes: it drops to about half and the image becomes dimmer.",
            "Ich stimme nicht zu. Die Strahlen von jedem Gegenstandspunkt verteilen sich über die ganze Linse und treffen sich nach der Linse im selben Bildpunkt (beim virtuellen Bild laufen sie so auseinander, als kämen sie von dort). Ist die obere Hälfte abgedeckt, geht von jedem Punkt weiterhin ein Teil der Strahlen durch die untere Hälfte; das ganze Bild entsteht also am selben Ort und in derselben Größe ({A2:1} cm). Nur die Lichtmenge im Bild ändert sich: Sie sinkt auf etwa die Hälfte, das Bild wird dunkler."),
          rubric: [
            { points: 1, text: L3("Bir noktadan çıkan ışınların merceğin her yerinden geçtiğini söyler.", "States that rays from one point pass through every part of the lens.", "Sagt, dass Strahlen von einem Punkt durch alle Teile der Linse gehen.") },
            { points: 2, text: L3("Görüntünün yerinin ve boyunun değişmediğini kendi sonucuyla belirtir.", "States with the result obtained that the position and height of the image do not change.", "Gibt mit dem eigenen Ergebnis an, dass sich Ort und Größe des Bildes nicht ändern.") },
            { points: 1, text: L3("Görüntünün yalnızca sönükleştiğini belirtir.", "States that the image only becomes dimmer.", "Gibt an, dass das Bild nur dunkler wird.") },
          ] },
      ],
      scenarios: [
        { // k1 ince kenarlı mercek, mum ve perde (gerçek görüntü)
          vars: { f: { values: [10, 12, 15] }, u: { values: [18, 20, 24, 30] }, h: { values: [3, 4, 6] },
            A1: "f * u / (u - f)", A2: "h * f / (u - f)", A3: "f * (1 + 2 * f / (u - f))" },
          where: ["u > 1.2 * f", "f * u / (u - f) <= 60"],
          figure: (v, f) => mumFig(f, v),
          text: L3("Odak uzaklığı f = {f} cm olan ince kenarlı bir merceğin asal ekseni üzerine, merceğe {u} cm uzaklıkta boyu {h} cm olan yanan bir mum konuyor. Merceğin öbür yanındaki perde, mumun net görüntüsü oluşacak biçimde yerleştiriliyor. Buna göre aşağıdaki soruları cevaplayınız.",
            "A burning candle of height {h} cm stands on the principal axis of a converging lens of focal length f = {f} cm, {u} cm from the lens. A screen on the other side of the lens is placed where a sharp image of the candle is formed. Answer the following questions.",
            "Auf der optischen Achse einer Sammellinse mit der Brennweite f = {f} cm steht {u} cm vor der Linse eine brennende Kerze der Höhe {h} cm. Ein Schirm auf der anderen Seite der Linse wird so aufgestellt, dass ein scharfes Bild der Kerze entsteht. Beantworte die folgenden Fragen."),
        },
        { // k2 büyüteç: cisim odakla mercek arasında (sanal görüntü)
          vars: { f: { values: [8, 10, 12] }, u: { values: [4, 5, 6] }, h: { values: [0.5, 1] },
            A1: "f * u / (f - u)", A2: "h * f / (f - u)", A3: "25 * f / (25 + f)" },
          figure: (v, f) => buyutecFig(f, v),
          text: L3("Odak uzaklığı f = {f} cm olan bir büyüteç (ince kenarlı mercek), bir kitaptaki {h} cm boyundaki harfin {u} cm üstünde tutuluyor. Göz merceğin öbür yanından bakıyor. Buna göre aşağıdaki soruları cevaplayınız.",
            "A magnifying glass (converging lens) of focal length f = {f} cm is held {u} cm above a letter {h} cm tall in a book. The eye looks from the other side of the lens. Answer the following questions.",
            "Eine Lupe (Sammellinse) mit der Brennweite f = {f} cm wird {u} cm über einen {h} cm hohen Buchstaben in einem Buch gehalten. Das Auge blickt von der anderen Seite der Linse. Beantworte die folgenden Fragen."),
          parts: [
            { text: L3("Harfin görüntüsü merceğe kaç cm uzaklıkta oluşur?", "How far from the lens, in cm, is the image of the letter formed?", "In welchem Abstand von der Linse, in cm, entsteht das Bild des Buchstabens?"),
              solution: L3("Harf odak noktası ile mercek arasında: 1/d<sub>g</sub> = 1/{f} − 1/{u} < 0 → |d<sub>g</sub>| = {A1:1} cm; görüntü sanal, düz ve harfle aynı taraftadır.", "The letter is between the focal point and the lens: 1/d<sub>i</sub> = 1/{f} − 1/{u} < 0 → |d<sub>i</sub>| = {A1:1} cm; the image is virtual, upright and on the same side as the letter.", "Der Buchstabe liegt zwischen Brennpunkt und Linse: 1/b = 1/{f} − 1/{u} < 0 → |b| = {A1:1} cm; das Bild ist virtuell, aufrecht und auf derselben Seite wie der Buchstabe.") },
            { decimals: 2, solution: L3("h<sub>g</sub> = h<sub>c</sub>·|d<sub>g</sub>| / d<sub>c</sub> = {h}·{A1:1} / {u} = {A2:2} cm", "h<sub>i</sub> = h<sub>o</sub>·|d<sub>i</sub>| / d<sub>o</sub> = {h}·{A1:1} / {u} = {A2:2} cm", "B = G·|b| / g = {h}·{A1:1} / {u} = {A2:2} cm") },
            { text: L3("Görüntünün merceğe 25 cm uzaklıkta (net görme uzaklığında) oluşması için büyüteç harften kaç cm uzakta tutulmalıdır?", "How far from the letter, in cm, must the magnifier be held so that the image forms 25 cm from the lens (the near point)?", "In welchem Abstand vom Buchstaben, in cm, muss die Lupe gehalten werden, damit das Bild 25 cm vor der Linse (deutliche Sehweite) entsteht?"),
              partial: [{ points: 1, text: L3("Sanal görüntü için d<sub>g</sub> = −25 cm alır.", "Takes d<sub>i</sub> = −25 cm for the virtual image.", "Setzt b = −25 cm für das virtuelle Bild.") }],
              solution: L3("Sanal görüntü: d<sub>g</sub> = −25 cm. 1/d<sub>c</sub> = 1/f − 1/d<sub>g</sub> = 1/{f} + 1/25 → d<sub>c</sub> = {A3:1} cm", "Virtual image: d<sub>i</sub> = −25 cm. 1/d<sub>o</sub> = 1/f − 1/d<sub>i</sub> = 1/{f} + 1/25 → d<sub>o</sub> = {A3:1} cm", "Virtuelles Bild: b = −25 cm. 1/g = 1/f − 1/b = 1/{f} + 1/25 → g = {A3:1} cm") },
            {}],
        },
        { // k3 makro çekim: cisim uzaklaşınca sensör ne kadar kaydırılmalı
          vars: { f: { values: [4, 5, 6] }, u: { values: [10, 12, 15] }, h: { values: [1, 1.5, 2] },
            A1: "f * u / (u - f)", A2: "h * f / (u - f)", A3: "f * u / (u - f) - 2 * f * u / (2 * u - f)" },
          figure: (v, f) => makroFig(f, v),
          text: L3("Bir doğa fotoğrafçısı, odak uzaklığı f = {f} cm olan fotoğraf makinesi merceğiyle, merceğe {u} cm uzaklıktaki {h} cm boyundaki bir böceğin net fotoğrafını çekiyor; görüntü mercek arkasındaki ışığa duyarlı sensörün üzerine düşüyor. Buna göre aşağıdaki soruları cevaplayınız.",
            "A nature photographer uses a camera lens of focal length f = {f} cm to take a sharp photo of a beetle {h} cm long that is {u} cm from the lens; the image falls on the light-sensitive sensor behind the lens. Answer the following questions.",
            "Eine Naturfotografin fotografiert mit einem Kameraobjektiv der Brennweite f = {f} cm einen {h} cm langen Käfer, der {u} cm vor der Linse sitzt, scharf; das Bild fällt auf den lichtempfindlichen Sensor hinter der Linse. Beantworte die folgenden Fragen."),
          parts: [
            { text: L3("Net fotoğraf için mercek ile sensör arasındaki uzaklık kaç cm olmalıdır?", "For a sharp photo, what must the distance between lens and sensor be, in cm?", "Wie groß muss für ein scharfes Foto der Abstand zwischen Linse und Sensor sein, in cm?"),
              solution: L3("Sensör görüntünün oluştuğu yerdedir: 1/d<sub>g</sub> = 1/{f} − 1/{u} → d<sub>g</sub> = {A1:1} cm", "The sensor is where the image forms: 1/d<sub>i</sub> = 1/{f} − 1/{u} → d<sub>i</sub> = {A1:1} cm", "Der Sensor steht dort, wo das Bild entsteht: 1/b = 1/{f} − 1/{u} → b = {A1:1} cm") },
            { text: L3("Sensördeki görüntünün boyu kaç cm'dir?", "What is the length of the image on the sensor, in cm?", "Wie lang ist das Bild auf dem Sensor, in cm?"), decimals: 2,
              solution: L3("h<sub>g</sub> = h<sub>c</sub>·d<sub>g</sub> / d<sub>c</sub> = {h}·{A1:1} / {u} = {A2:2} cm", "h<sub>i</sub> = h<sub>o</sub>·d<sub>i</sub> / d<sub>o</sub> = {h}·{A1:1} / {u} = {A2:2} cm", "B = G·b / g = {h}·{A1:1} / {u} = {A2:2} cm") },
            { decimals: 2, text: L3("Böcek merceğe {=2*u} cm uzaklığa yürüyor. Yeniden net fotoğraf için mercek sensöre kaç cm yaklaştırılmalıdır?", "The beetle walks to {=2*u} cm from the lens. By how many centimetres must the lens be moved towards the sensor for a sharp photo again?", "Der Käfer läuft auf {=2*u} cm Abstand zur Linse. Um wie viele Zentimeter muss die Linse für ein erneut scharfes Foto zum Sensor hin verschoben werden?"),
              partial: [{ points: 1, text: L3("Yeni görüntü uzaklığını bulur.", "Finds the new image distance.", "Bestimmt die neue Bildweite.") }],
              solution: L3("1/d<sub>g</sub>' = 1/{f} − 1/{=2*u} → d<sub>g</sub>' = {=2*f*u/(2*u-f):2} cm. Mercek {A1:2} − {=2*f*u/(2*u-f):2} = {A3:2} cm yaklaştırılmalı.", "1/d<sub>i</sub>' = 1/{f} − 1/{=2*u} → d<sub>i</sub>' = {=2*f*u/(2*u-f):2} cm. The lens must move {A1:2} − {=2*f*u/(2*u-f):2} = {A3:2} cm closer.", "1/b' = 1/{f} − 1/{=2*u} → b' = {=2*f*u/(2*u-f):2} cm. Die Linse muss um {A1:2} − {=2*f*u/(2*u-f):2} = {A3:2} cm näher heran.") },
            {}],
        },
        { // k4 kalın kenarlı (ıraksak) mercek: her zaman sanal, küçük görüntü
          vars: { F: { values: [15, 20, 30] }, u: { values: [10, 20, 30] }, h: { values: [3, 4, 6] },
            f: "-F", A1: "F * u / (F + u)", A2: "h * F / (F + u)", A3: "u - F * u / (F + u)" },
          figure: (v, f) => iraksakFig(f, v),
          text: L3("Odak uzaklığının büyüklüğü |f| = {F} cm olan kalın kenarlı bir mercekten, merceğe {u} cm uzaklıkta asal eksene dik duran {h} cm boyundaki bir kaleme bakılıyor. Buna göre aşağıdaki soruları cevaplayınız.",
            "A pencil {h} cm long, standing perpendicular to the principal axis {u} cm from a diverging lens whose focal length has magnitude |f| = {F} cm, is viewed through the lens. Answer the following questions.",
            "Durch eine Zerstreuungslinse mit dem Brennweitenbetrag |f| = {F} cm wird ein {h} cm langer Stift betrachtet, der {u} cm vor der Linse senkrecht zur optischen Achse steht. Beantworte die folgenden Fragen."),
          parts: [
            { solution: L3("Kalın kenarlı mercekte f = −{F} cm: 1/d<sub>g</sub> = −1/{F} − 1/{u} → |d<sub>g</sub>| = {A1:1} cm; görüntü sanal, düz ve kalemle aynı taraftadır.", "For a diverging lens f = −{F} cm: 1/d<sub>i</sub> = −1/{F} − 1/{u} → |d<sub>i</sub>| = {A1:1} cm; the image is virtual, upright and on the same side as the pencil.", "Bei der Zerstreuungslinse ist f = −{F} cm: 1/b = −1/{F} − 1/{u} → |b| = {A1:1} cm; das Bild ist virtuell, aufrecht und auf derselben Seite wie der Stift.") },
            { solution: L3("h<sub>g</sub> = h<sub>c</sub>·|d<sub>g</sub>| / d<sub>c</sub> = {h}·{A1:1} / {u} = {A2:1} cm (cisimden küçük)", "h<sub>i</sub> = h<sub>o</sub>·|d<sub>i</sub>| / d<sub>o</sub> = {h}·{A1:1} / {u} = {A2:1} cm (smaller than the object)", "B = G·|b| / g = {h}·{A1:1} / {u} = {A2:1} cm (kleiner als der Gegenstand)") },
            { text: L3("Görüntü ile kalem arasındaki uzaklık kaç cm'dir?", "What is the distance between the image and the pencil, in cm?", "Wie groß ist der Abstand zwischen Bild und Stift, in cm?"),
              partial: [{ points: 1, text: L3("Görüntünün kalemle aynı tarafta olduğunu kullanır.", "Uses that the image is on the same side as the pencil.", "Nutzt, dass das Bild auf derselben Seite wie der Stift liegt.") }],
              solution: L3("İkisi de merceğin aynı yanında: {u} − {A1:1} = {A3:1} cm", "Both are on the same side of the lens: {u} − {A1:1} = {A3:1} cm", "Beide liegen auf derselben Seite der Linse: {u} − {A1:1} = {A3:1} cm") },
            {}],
        },
        { // k5 cisim ve perde sabit: mercek iki konumda net görüntü verir (ters soru: f)
          vars: { D: { values: [90, 100, 120] }, u1: { values: [20, 25, 30] }, h: { values: [2, 3] },
            u: "u1", A1: "u1 * (D - u1) / D", A2: "h * (D - u1) / u1", A3: "D - 2 * u1" },
          figure: (v, f) => perdeFig(f, v),
          text: L3("Işıklı bir ok ile bir perde arasındaki uzaklık D = {D} cm'dir ve ikisi de yerinden oynatılmıyor. Aralarına konan ince kenarlı bir mercek, oka {u1} cm uzaklıktayken perdede net görüntü oluşuyor. Okun boyu {h} cm'dir. Buna göre aşağıdaki soruları cevaplayınız.",
            "An illuminated arrow and a screen are D = {D} cm apart and are not moved. A converging lens placed between them gives a sharp image on the screen when it is {u1} cm from the arrow. The arrow is {h} cm tall. Answer the following questions.",
            "Ein beleuchteter Pfeil und ein Schirm sind D = {D} cm voneinander entfernt und werden nicht bewegt. Eine dazwischen gestellte Sammellinse erzeugt ein scharfes Bild auf dem Schirm, wenn sie {u1} cm vom Pfeil entfernt ist. Der Pfeil ist {h} cm hoch. Beantworte die folgenden Fragen."),
          parts: [
            { text: L3("Merceğin odak uzaklığı kaç cm'dir?", "What is the focal length of the lens, in cm?", "Wie groß ist die Brennweite der Linse, in cm?"),
              solution: L3("d<sub>c</sub> = {u1} cm, d<sub>g</sub> = D − d<sub>c</sub> = {=D-u1} cm. 1/f = 1/{u1} + 1/{=D-u1} → f = {A1:1} cm", "d<sub>o</sub> = {u1} cm, d<sub>i</sub> = D − d<sub>o</sub> = {=D-u1} cm. 1/f = 1/{u1} + 1/{=D-u1} → f = {A1:1} cm", "g = {u1} cm, b = D − g = {=D-u1} cm. 1/f = 1/{u1} + 1/{=D-u1} → f = {A1:1} cm") },
            { solution: L3("h<sub>g</sub> = h<sub>c</sub>·d<sub>g</sub> / d<sub>c</sub> = {h}·{=D-u1} / {u1} = {A2:1} cm", "h<sub>i</sub> = h<sub>o</sub>·d<sub>i</sub> / d<sub>o</sub> = {h}·{=D-u1} / {u1} = {A2:1} cm", "B = G·b / g = {h}·{=D-u1} / {u1} = {A2:1} cm") },
            { text: L3("Mercek perdeye doğru kaydırılınca perdede ikinci kez net görüntü oluşuyor. Mercek kaç cm kaydırılmıştır?", "When the lens is moved towards the screen, a sharp image appears on the screen a second time. How many centimetres has the lens been moved?", "Verschiebt man die Linse zum Schirm hin, entsteht ein zweites Mal ein scharfes Bild. Um wie viele Zentimeter wurde die Linse verschoben?"),
              partial: [{ points: 1, text: L3("İkinci konumda cisim ve görüntü uzaklıklarının yer değiştirdiğini söyler.", "States that in the second position the object and image distances are swapped.", "Gibt an, dass in der zweiten Stellung Gegenstands- und Bildweite vertauscht sind.") }],
              solution: L3("Mercek denklemi d<sub>c</sub> ile d<sub>g</sub>'ye göre simetriktir; ikinci konumda d<sub>c</sub>' = {=D-u1} cm olur. Kayma: {=D-u1} − {u1} = {A3} cm", "The lens equation is symmetric in d<sub>o</sub> and d<sub>i</sub>; in the second position d<sub>o</sub>' = {=D-u1} cm. Shift: {=D-u1} − {u1} = {A3} cm", "Die Linsengleichung ist symmetrisch in g und b; in der zweiten Stellung ist g' = {=D-u1} cm. Verschiebung: {=D-u1} − {u1} = {A3} cm") },
            {}],
        },
      ],
    });
  }
  // << yazili-optik-mercek-goruntu-konum-boy
})();
