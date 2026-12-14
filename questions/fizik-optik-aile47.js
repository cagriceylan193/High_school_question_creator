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

  // >> yazili-optik-aydinlanma-isik-siddeti
  // ---------- yazili-optik-aydinlanma-isik-siddeti (10, zor) ----------
  // İki adım: (1) ışık akısından ışık şiddeti I = Φ / 4π (ya da bilinen kaynaktan aydınlanma), (2) E = I·cos θ / d² ile eğik ve uzak yüzeyin aydınlanması.
  {
    const { FC, L3 } = QB.ORTAK;
    const et = (f, x, y, s, o = {}) => f.text(x, y, s, Object.assign({ halo: true, size: 11 }, o));
    const m = (f, x) => f.n(x) + " m";
    const direk = (f, x, yb, hp) => f.rect(x - 3, yb - hp, 6, hp, "obj") + f.line(x, yb - hp, x + 14, yb - hp) + f.ampul(x + 14, yb - hp + 9, 8);
    // k1 sokak lambası ve yoldaki P noktası
    function sokakFig(f, v) {
      const W = 340, sc = v.T > 2 ? 16 : 30, yb = 176, x0 = 70, hp = v.h * sc, xp = x0 + 14 + v.x * sc;
      const s = f.svg(W, 214);
      s.add(f.ground(20, 320, yb), direk(f, x0, yb, hp), f.line(x0 + 14, yb - hp + 17, xp, yb, "dash"), f.dot(xp, yb, 3), et(f, xp, yb - 12, "P", { cls: "b" }));
      s.add(f.dimV(x0 - 16, yb - hp + 9, yb, "h = " + m(f, v.h), true, true), f.dimH(x0 + 14, xp, yb + 18, "x = " + m(f, v.x), true, true));
      s.add(et(f, x0 + 30, yb - hp + 2, "Φ = " + f.n(v.Phi) + " lm", { a: "start" }));
      return s;
    }
    // k2 fotometre sırası: iki lamba ve aralarındaki fotometre
    function fotometreFig(f, v) {
      const W = 340, sc = 100, yb = 120, x1 = 24, xf = x1 + v.d1 * sc, x2 = xf + v.d2 * sc;
      const s = f.svg(W, 200);
      s.add(f.rect(10, yb + 14, 320, 8, "obj"), f.ampul(x1, yb - 12, 9), f.line(x1, yb - 3, x1, yb + 14), f.ampul(x2, yb - 12, 9), f.line(x2, yb - 3, x2, yb + 14));
      s.add(f.line(xf, yb - 40, xf, yb + 14, "ln thick"), et(f, xf, yb - 52, FC(f, "fotometre", "photometer", "Fotometer"), { cls: "mut" }));
      s.add(et(f, x1, yb - 34, "L_1: " + f.n(v.I1) + " cd"), et(f, x2, yb - 34, "L_2"));
      s.add(f.dimH(x1, xf, yb + 40, "d_1 = " + m(f, v.d1), true, true), f.dimH(xf, x2, yb + 40, "d_2 = " + m(f, v.d2), true, true));
      return s;
    }
    // k3 duvardaki tablo, tavandan sarkan lamba (yandan görünüş)
    function tabloFig(f, v) {
      const W = 340, sc = v.T > 2 ? 110 : 60, xw = 290, yc = 150, xl = xw - v.a * sc, yl = yc - v.b * sc;
      const s = f.svg(W, 214);
      s.add(f.rect(xw, 14, 14, 190, "thead"), f.rect(xw - 8, yc - 26, 8, 52, "obj"), f.line(20, 14, xw, 14), f.line(xl, 14, xl, yl - 8), f.ampul(xl, yl, 8));
      s.add(f.line(xl, yl, xw - 8, yc, "dash"), f.dot(xw - 8, yc, 3), et(f, xw - 18, yc + 34, FC(f, "tablonun ortası", "centre of the painting", "Bildmitte"), { cls: "mut", a: "end" }));
      s.add(f.dimH(xl, xw - 8, yl - 22, "a = " + m(f, v.a), false, true), f.dimV(xl - 16, yl, yc, "b = " + m(f, v.b), true, true));
      s.add(et(f, xl - 12, yl - 24, "Φ = " + f.n(v.Phi) + " lm", { a: "end" }));
      return s;
    }
    // k4 çalışma masası: lamba tam kitabın üstünde, yüksekliği bilinmiyor
    function masaFig(f, v) {
      const W = 340, yb = 160, xl = 130, sc = 160, xk = xl + v.x * sc;
      const s = f.svg(W, 210);
      s.add(f.rect(40, yb, 270, 8, "obj"), f.rect(56, yb + 8, 8, 40, "obj"), f.rect(286, yb + 8, 8, 40, "obj"));
      s.add(f.line(xl, 10, xl, 42), f.ampul(xl, 52, 10), f.rect(xl - 22, yb - 6, 44, 6, "obj"), et(f, xl, yb - 18, FC(f, "kitap", "book", "Buch"), { cls: "mut" }));
      s.add(f.dimV(xl - 34, 52, yb, "h", true, true), f.dot(xk, yb, 3), et(f, xk, yb - 12, "K", { cls: "b" }), f.dimH(xl, xk, yb + 22, "x = " + m(f, v.x), true, true));
      s.add(et(f, xl + 18, 46, "Φ = " + f.n(v.Phi) + " lm", { a: "start" }));
      return s;
    }
    // k5 iki direk lambası ve aralarındaki P noktası
    function ikiDirekFig(f, v) {
      const W = 340, sc = v.T > 2 ? 12 : 22, yb = 170, xa = 40, xp = xa + 14 + v.xA * sc, xb = xp + v.xB * sc + 14;
      const s = f.svg(W, 214);
      s.add(f.ground(16, 324, yb), direk(f, xa, yb, v.hA * sc), f.rect(xb - 3, yb - v.hB * sc, 6, v.hB * sc, "obj"), f.line(xb, yb - v.hB * sc, xb - 14, yb - v.hB * sc), f.ampul(xb - 14, yb - v.hB * sc + 9, 8));
      s.add(f.line(xa + 14, yb - v.hA * sc + 17, xp, yb, "dash"), f.line(xb - 14, yb - v.hB * sc + 17, xp, yb, "dash"), f.dot(xp, yb, 3), et(f, xp, yb - 12, "P", { cls: "b" }));
      s.add(f.dimH(xa + 14, xp, yb + 18, m(f, v.xA), true, true), f.dimH(xp, xb - 14, yb + 18, m(f, v.xB), true, true));
      s.add(f.dimV(xa - 14, yb - v.hA * sc + 9, yb, m(f, v.hA), true, true), f.dimV(xb + 14, yb - v.hB * sc + 9, yb, m(f, v.hB), false, true));
      s.add(et(f, xa + 2, 14, "A: " + f.n(v.PhiA) + " lm", { a: "start" }), et(f, 330, 14, "B: " + f.n(v.PhiB) + " lm", { a: "end" }));
      return s;
    }

    QB.add({
      id: "yazili-optik-aydinlanma-isik-siddeti", subject: "fizik", topic: "optik", grade: 10, level: 3,
      aile: "optik-aydinlanma-isik-siddeti", type: "yazili", skills: ["hesap", "gerekce"], outcome: "FİZ.11.3.1",
      parts: [
        { kind: "number", points: 2, unit: "cd", answer: "A1", decimals: 0,
          text: L3("Lambanın ışık şiddeti kaç cd'dir?", "What is the luminous intensity of the lamp, in cd?", "Wie groß ist die Lichtstärke der Lampe, in cd?"),
          partial: [{ points: 1, text: L3("Işık akısının küre yüzeyine eşit dağıldığını (Φ = 4π·I) yazar.", "Writes that the flux spreads evenly over a sphere (Φ = 4π·I).", "Schreibt, dass sich der Lichtstrom gleichmäßig auf eine Kugel verteilt (Φ = 4π·I).") }],
          solution: L3("1. adım: noktasal kaynak ışığını her yöne eşit yayar, Φ = 4π·I → I = {Phi} / 12 = {A1:0} cd", "Step 1: a point source radiates equally in all directions, Φ = 4π·I → I = {Phi} / 12 = {A1:0} cd", "1. Schritt: eine punktförmige Quelle strahlt gleichmäßig in alle Richtungen, Φ = 4π·I → I = {Phi} / 12 = {A1:0} cd") },
        { kind: "number", points: 2, unit: "lx", answer: "A2", decimals: 2,
          text: L3("Yoldaki P noktasının aydınlanması kaç lx'tir?", "What is the illuminance at point P on the road, in lx?", "Wie groß ist die Beleuchtungsstärke im Punkt P auf der Straße, in lx?"),
          partial: [{ points: 1, text: L3("Uzaklığı d = {d} m ve cos θ = h / d olarak bulur.", "Finds the distance d = {d} m and cos θ = h / d.", "Bestimmt den Abstand d = {d} m und cos θ = h / d.") }],
          solution: L3("2. adım: d = √({h}² + {x}²) = {d} m; ışık yere eğik düşer, cos θ = h / d = {=h/d:2}. E = I·cos θ / d² = {A1:0}·{=h/d:2} / {=d*d} = {A2:2} lx", "Step 2: d = √({h}² + {x}²) = {d} m; the light reaches the ground obliquely, cos θ = h / d = {=h/d:2}. E = I·cos θ / d² = {A1:0}·{=h/d:2} / {=d*d} = {A2:2} lx", "2. Schritt: d = √({h}² + {x}²) = {d} m; das Licht trifft schräg auf, cos θ = h / d = {=h/d:2}. E = I·cos θ / d² = {A1:0}·{=h/d:2} / {=d*d} = {A2:2} lx") },
        { kind: "number", points: 2, unit: "lx", answer: "A3", decimals: 1,
          text: L3("Lambanın tam altındaki noktanın aydınlanması kaç lx'tir?", "What is the illuminance at the point directly below the lamp, in lx?", "Wie groß ist die Beleuchtungsstärke im Punkt direkt unter der Lampe, in lx?"),
          solution: L3("Işık dik düşer (cos 0° = 1), uzaklık h: E = I / h² = {A1:0} / {=h*h} = {A3:1} lx", "The light falls perpendicularly (cos 0° = 1), distance h: E = I / h² = {A1:0} / {=h*h} = {A3:1} lx", "Das Licht fällt senkrecht (cos 0° = 1), Abstand h: E = I / h² = {A1:0} / {=h*h} = {A3:1} lx") },
        { kind: "text", points: 4,
          text: L3("Bir arkadaşınız “Kaynak ile yüzey arasındaki uzaklığı iki katına çıkarırsak yüzeyin aydınlanması yarıya iner.” diyor. Bu görüşü, ışık akısının yayıldığı alanı düşünerek ve bu sorudaki sonuçlarınızı kullanarak değerlendiriniz.",
            "A classmate says: “If we double the distance between the source and the surface, the illuminance of the surface halves.” Evaluate this view by thinking about the area over which the luminous flux spreads and using your results in this question.",
            "Ein Mitschüler sagt: „Verdoppeln wir den Abstand zwischen Quelle und Fläche, halbiert sich die Beleuchtungsstärke.“ Beurteile diese Aussage, indem du an die Fläche denkst, über die sich der Lichtstrom verteilt, und verwende deine Ergebnisse dieser Aufgabe."),
          model: L3("Katılmam. Kaynağın ışık şiddeti uzaklıkla değişmez; ışık akısı yarıçapı d olan bir küre yüzeyine (4πd²) yayılır. Uzaklık iki katına çıkınca bu alan dört katına çıkar, birim alana düşen akı yani aydınlanma dörtte birine iner (E = I·cos θ / d²). Bu soruda bulduğum aydınlanma değeri de, ışığın geliş açısı aynı kalırsa uzaklık iki katına çıkınca dörde bölünür, ikiye değil. Ayrıca ışık yüzeye eğik düşüyorsa aydınlanma cos θ kadar daha da küçülür; yalnız uzaklığa bakmak yetmez.",
            "I disagree. The luminous intensity of the source does not depend on distance; the flux spreads over a sphere of radius d (area 4πd²). Doubling the distance makes this area four times larger, so the flux per unit area, the illuminance, drops to a quarter (E = I·cos θ / d²). The illuminance I found in this question would also be divided by four, not two, if the distance doubled at the same angle of incidence. Moreover, if the light falls obliquely, the illuminance is smaller by the factor cos θ; looking only at the distance is not enough.",
            "Ich stimme nicht zu. Die Lichtstärke der Quelle hängt nicht vom Abstand ab; der Lichtstrom verteilt sich auf eine Kugelfläche mit dem Radius d (Fläche 4πd²). Bei doppeltem Abstand wird diese Fläche viermal so groß, der Lichtstrom pro Fläche, also die Beleuchtungsstärke, sinkt auf ein Viertel (E = I·cos θ / d²). Auch die in dieser Aufgabe berechnete Beleuchtungsstärke würde bei doppeltem Abstand und gleichem Einfallswinkel durch vier geteilt, nicht durch zwei. Fällt das Licht schräg ein, ist die Beleuchtungsstärke zusätzlich um den Faktor cos θ kleiner; der Abstand allein reicht nicht."),
          rubric: [
            { points: 1, text: L3("Işık şiddetinin uzaklıkla değişmediğini, akının küre yüzeyine yayıldığını söyler.", "States that the intensity does not change with distance and the flux spreads over a sphere.", "Sagt, dass die Lichtstärke nicht vom Abstand abhängt und sich der Lichtstrom auf eine Kugel verteilt.") },
            { points: 2, text: L3("Aydınlanmanın d² ile ters orantılı olduğunu (dörtte bir) kendi sonucuyla gösterir.", "Shows with the result obtained that the illuminance is inversely proportional to d² (a quarter).", "Zeigt mit dem eigenen Ergebnis, dass die Beleuchtungsstärke umgekehrt proportional zu d² ist (ein Viertel).") },
            { points: 1, text: L3("Eğik gelişte cos θ etkisini belirtir.", "Mentions the effect of cos θ for oblique incidence.", "Nennt den Einfluss von cos θ bei schrägem Einfall.") },
          ] },
      ],
      scenarios: [
        { // k1 sokak lambası: akıdan şiddet, yoldaki eğik aydınlanma
          vars: { T: { values: [1, 2, 3, 4] }, Phi: { values: [1200, 2400, 3600, 6000] },
            h: "pick(T, 3, 4, 6, 8)", x: "pick(T, 4, 3, 8, 6)", d: "pick(T, 5, 5, 10, 10)",
            A1: "Phi / 12", A2: "Phi / 12 * h / d^3", A3: "Phi / 12 / h^2" },
          figure: (v, f) => sokakFig(f, v),
          text: L3("Yerden h = {h} m yükseklikteki bir sokak lambası, ışık akısı Φ = {Phi} lm olan ve ışığını her yöne eşit yayan noktasal bir kaynak gibi düşünülebilir. P noktası yatay yol üzerinde, direğin dibinden x = {x} m uzaktadır. Buna göre aşağıdaki soruları cevaplayınız (π = 3 alınız).",
            "A street lamp h = {h} m above the ground can be treated as a point source of luminous flux Φ = {Phi} lm that radiates equally in all directions. Point P is on the horizontal road, x = {x} m from the foot of the pole. Answer the following questions (take π = 3).",
            "Eine Straßenlaterne in h = {h} m Höhe kann als punktförmige Quelle mit dem Lichtstrom Φ = {Phi} lm betrachtet werden, die gleichmäßig in alle Richtungen strahlt. Punkt P liegt auf der waagerechten Straße x = {x} m vom Fuß des Mastes entfernt. Beantworte die folgenden Fragen (nimm π = 3)."),
        },
        { // k2 fotometre: bilinen lambadan aydınlanma, sonra bilinmeyen lambanın şiddeti ve akısı
          vars: { I1: { values: [20, 40, 60] }, d1: { values: [0.5, 0.8, 1] }, d2: { values: [1, 1.2, 1.5] },
            A1: "I1 / d1^2", A2: "I1 * d2^2 / d1^2", A3: "12 * I1 * d2^2 / d1^2" },
          figure: (v, f) => fotometreFig(f, v),
          text: L3("Bir fotometre sırasında, ışık şiddeti {I1} cd olan L<sub>1</sub> lambası fotometreye d<sub>1</sub> = {d1} m, şiddeti bilinmeyen L<sub>2</sub> lambası da öbür yandan d<sub>2</sub> = {d2} m uzaklıktadır. Bu konumda fotometrenin iki yüzü eşit aydınlanmaktadır; ışık iki yüze de dik düşer. Buna göre aşağıdaki soruları cevaplayınız (π = 3 alınız).",
            "On a photometer bench, lamp L<sub>1</sub> of intensity {I1} cd is d<sub>1</sub> = {d1} m from the photometer, and lamp L<sub>2</sub> of unknown intensity is d<sub>2</sub> = {d2} m from it on the other side. In this position both faces of the photometer are equally illuminated; the light falls perpendicularly on both faces. Answer the following questions (take π = 3).",
            "Auf einer Fotometerbank steht die Lampe L<sub>1</sub> mit der Lichtstärke {I1} cd im Abstand d<sub>1</sub> = {d1} m vom Fotometer, auf der anderen Seite die Lampe L<sub>2</sub> unbekannter Lichtstärke im Abstand d<sub>2</sub> = {d2} m. In dieser Stellung sind beide Seiten des Fotometers gleich hell; das Licht fällt auf beide Seiten senkrecht. Beantworte die folgenden Fragen (nimm π = 3)."),
          parts: [
            { unit: "lx", decimals: 1, text: L3("Fotometrenin L<sub>1</sub>'e bakan yüzünün aydınlanması kaç lx'tir?", "What is the illuminance of the face of the photometer towards L<sub>1</sub>, in lx?", "Wie groß ist die Beleuchtungsstärke der L<sub>1</sub> zugewandten Seite, in lx?"),
              partial: [{ points: 1, text: L3("E = I / d² bağıntısını yazar.", "Writes E = I / d².", "Schreibt E = I / d².") }],
              solution: L3("1. adım: ışık dik düşer, E<sub>1</sub> = I<sub>1</sub> / d<sub>1</sub>² = {I1} / {=d1*d1:2} = {A1:1} lx", "Step 1: the light falls perpendicularly, E<sub>1</sub> = I<sub>1</sub> / d<sub>1</sub>² = {I1} / {=d1*d1:2} = {A1:1} lx", "1. Schritt: das Licht fällt senkrecht, E<sub>1</sub> = I<sub>1</sub> / d<sub>1</sub>² = {I1} / {=d1*d1:2} = {A1:1} lx") },
            { unit: "cd", decimals: 1, text: L3("L<sub>2</sub> lambasının ışık şiddeti kaç cd'dir?", "What is the luminous intensity of lamp L<sub>2</sub>, in cd?", "Wie groß ist die Lichtstärke der Lampe L<sub>2</sub>, in cd?"),
              partial: [{ points: 1, text: L3("İki yüzün aydınlanmalarını eşitler.", "Sets the two illuminances equal.", "Setzt die beiden Beleuchtungsstärken gleich.") }],
              solution: L3("2. adım: E<sub>2</sub> = E<sub>1</sub> → I<sub>2</sub> / d<sub>2</sub>² = {A1:1} → I<sub>2</sub> = {A1:1}·{=d2*d2:2} = {A2:1} cd", "Step 2: E<sub>2</sub> = E<sub>1</sub> → I<sub>2</sub> / d<sub>2</sub>² = {A1:1} → I<sub>2</sub> = {A1:1}·{=d2*d2:2} = {A2:1} cd", "2. Schritt: E<sub>2</sub> = E<sub>1</sub> → I<sub>2</sub> / d<sub>2</sub>² = {A1:1} → I<sub>2</sub> = {A1:1}·{=d2*d2:2} = {A2:1} cd") },
            { unit: "lm", decimals: 0, text: L3("L<sub>2</sub> her yöne eşit ışık yayıyorsa toplam ışık akısı kaç lm'dir?", "If L<sub>2</sub> radiates equally in all directions, what is its total luminous flux, in lm?", "Wenn L<sub>2</sub> gleichmäßig in alle Richtungen strahlt, wie groß ist sein gesamter Lichtstrom, in lm?"),
              solution: L3("Φ = 4π·I<sub>2</sub> = 12·{A2:1} = {A3:0} lm", "Φ = 4π·I<sub>2</sub> = 12·{A2:1} = {A3:0} lm", "Φ = 4π·I<sub>2</sub> = 12·{A2:1} = {A3:0} lm") },
            {}],
        },
        { // k3 duvardaki tablo (düşey yüzey): eğik gelişte cos θ = a / d
          vars: { T: { values: [1, 2, 3, 4] }, Phi: { values: [600, 1200, 1800] },
            a: "pick(T, 1.2, 1.6, 0.6, 0.8)", b: "pick(T, 1.6, 1.2, 0.8, 0.6)", d: "pick(T, 2, 2, 1, 1)",
            A1: "Phi / 12", A2: "Phi / 12 * a / d^3", A3: "Phi / 12 / a^2" },
          figure: (v, f) => tabloFig(f, v),
          text: L3("Bir müzede tavandan sarkan, ışık akısı Φ = {Phi} lm olan küçük bir lamba, düşey duvardaki bir tablonun ortasını aydınlatıyor. Lamba duvardan a = {a} m uzakta ve tablonun ortasından b = {b} m yukarıdadır; lamba her yöne eşit ışık yayan noktasal kaynak sayılabilir. Buna göre aşağıdaki soruları cevaplayınız (π = 3 alınız).",
            "In a museum a small lamp of luminous flux Φ = {Phi} lm hanging from the ceiling lights the centre of a painting on a vertical wall. The lamp is a = {a} m from the wall and b = {b} m above the centre of the painting; it can be treated as a point source radiating equally in all directions. Answer the following questions (take π = 3).",
            "In einem Museum beleuchtet eine von der Decke hängende kleine Lampe mit dem Lichtstrom Φ = {Phi} lm die Mitte eines Bildes an einer senkrechten Wand. Die Lampe ist a = {a} m von der Wand entfernt und hängt b = {b} m über der Bildmitte; sie kann als punktförmige, gleichmäßig strahlende Quelle gelten. Beantworte die folgenden Fragen (nimm π = 3)."),
          parts: [{},
            { decimals: 1, text: L3("Tablonun ortasının aydınlanması kaç lx'tir?", "What is the illuminance at the centre of the painting, in lx?", "Wie groß ist die Beleuchtungsstärke in der Bildmitte, in lx?"),
              partial: [{ points: 1, text: L3("Duvar düşey olduğundan cos θ = a / d alır.", "Since the wall is vertical, takes cos θ = a / d.", "Nimmt cos θ = a / d, da die Wand senkrecht ist.") }],
              solution: L3("2. adım: d = √({a}² + {b}²) = {d} m. Duvarın normali yataydır, cos θ = a / d = {=a/d:2}. E = I·cos θ / d² = {A1:0}·{=a/d:2} / {=d*d} = {A2:1} lx", "Step 2: d = √({a}² + {b}²) = {d} m. The normal of the wall is horizontal, cos θ = a / d = {=a/d:2}. E = I·cos θ / d² = {A1:0}·{=a/d:2} / {=d*d} = {A2:1} lx", "2. Schritt: d = √({a}² + {b}²) = {d} m. Die Wandnormale ist waagerecht, cos θ = a / d = {=a/d:2}. E = I·cos θ / d² = {A1:0}·{=a/d:2} / {=d*d} = {A2:1} lx") },
            { text: L3("Lamba, duvara uzaklığı değişmeden tablonun ortası hizasına indirilirse tablonun ortasının aydınlanması kaç lx olur?", "If the lamp is lowered to the height of the centre of the painting without changing its distance from the wall, what is the illuminance at the centre of the painting, in lx?", "Wird die Lampe bei gleichem Wandabstand auf die Höhe der Bildmitte abgesenkt, wie groß ist dann die Beleuchtungsstärke in der Bildmitte, in lx?"),
              solution: L3("Işık artık dik düşer ve uzaklık a olur: E' = I / a² = {A1:0} / {=a*a:2} = {A3:1} lx", "The light now falls perpendicularly and the distance is a: E' = I / a² = {A1:0} / {=a*a:2} = {A3:1} lx", "Das Licht fällt jetzt senkrecht ein, der Abstand ist a: E' = I / a² = {A1:0} / {=a*a:2} = {A3:1} lx") },
            {}],
        },
        { // k4 ters: okuma için gereken aydınlanmadan lambanın yüksekliği, sonra masanın başka noktası
          vars: { Phi: { values: [600, 900, 1200] }, E: { values: [200, 300, 500] }, x: { values: [0.3, 0.4] },
            A1: "Phi / 12", A2: "sqrt(Phi / 12 / E)", A3: "Phi / 12 * sqrt(Phi / 12 / E) / (Phi / 12 / E + x^2)^1.5" },
          figure: (v, f) => masaFig(f, v),
          text: L3("Bir çalışma masasında, ışık akısı Φ = {Phi} lm olan ve her yöne eşit ışık yayan bir lamba, masadaki kitabın tam üstüne asılacaktır. Kitabın aydınlanmasının E = {E} lx olması isteniyor. K noktası masada, kitabın tam altında kaldığı noktadan x = {x} m uzaktadır. Buna göre aşağıdaki soruları cevaplayınız (π = 3 alınız).",
            "A lamp of luminous flux Φ = {Phi} lm, radiating equally in all directions, is to be hung directly above a book on a desk. The illuminance on the book is to be E = {E} lx. Point K is on the desk, x = {x} m from the point directly below the lamp. Answer the following questions (take π = 3).",
            "Über einem Buch auf einem Schreibtisch soll eine gleichmäßig in alle Richtungen strahlende Lampe mit dem Lichtstrom Φ = {Phi} lm aufgehängt werden. Die Beleuchtungsstärke auf dem Buch soll E = {E} lx betragen. Punkt K liegt auf dem Tisch x = {x} m von dem Punkt direkt unter der Lampe entfernt. Beantworte die folgenden Fragen (nimm π = 3)."),
          parts: [{},
            { unit: "m", decimals: 2, text: L3("Lamba kitaptan kaç m yükseğe asılmalıdır?", "How high above the book, in m, must the lamp be hung?", "In welcher Höhe über dem Buch, in m, muss die Lampe hängen?"),
              partial: [{ points: 1, text: L3("Kitapta ışığın dik düştüğünü görüp E = I / h² yazar.", "Notes that the light falls perpendicularly on the book and writes E = I / h².", "Erkennt, dass das Licht senkrecht auf das Buch fällt, und schreibt E = I / h².") }],
              solution: L3("2. adım: ışık kitaba dik düşer, E = I / h² → h = √(I / E) = √({A1:0} / {E}) = {A2:2} m", "Step 2: the light falls perpendicularly on the book, E = I / h² → h = √(I / E) = √({A1:0} / {E}) = {A2:2} m", "2. Schritt: das Licht fällt senkrecht auf das Buch, E = I / h² → h = √(I / E) = √({A1:0} / {E}) = {A2:2} m") },
            { decimals: 0, text: L3("Bu yükseklikte K noktasının aydınlanması kaç lx olur?", "At this height, what is the illuminance at point K, in lx?", "Wie groß ist bei dieser Höhe die Beleuchtungsstärke im Punkt K, in lx?"),
              partial: [{ points: 1, text: L3("K için uzaklığı ve cos θ = h / d'yi bulur.", "Finds the distance and cos θ = h / d for K.", "Bestimmt für K den Abstand und cos θ = h / d.") }],
              solution: L3("d = √(h² + x²) = {=sqrt(A2*A2+x*x):2} m, cos θ = h / d. E<sub>K</sub> = I·h / d³ = {A3:0} lx (kitaptakinden az)", "d = √(h² + x²) = {=sqrt(A2*A2+x*x):2} m, cos θ = h / d. E<sub>K</sub> = I·h / d³ = {A3:0} lx (less than on the book)", "d = √(h² + x²) = {=sqrt(A2*A2+x*x):2} m, cos θ = h / d. E<sub>K</sub> = I·h / d³ = {A3:0} lx (weniger als auf dem Buch)") },
            {}],
        },
        { // k5 iki lamba birlikte: aydınlanmalar toplanır
          vars: { T: { values: [1, 2, 3] }, PhiA: { values: [1200, 2400] }, PhiB: { values: [3600, 6000] },
            hA: "pick(T, 3, 4, 6)", xA: "pick(T, 4, 3, 8)", hB: "pick(T, 4, 3, 8)", xB: "pick(T, 3, 4, 6)", d: "pick(T, 5, 5, 10)",
            A1: "PhiA / 12", A2: "(PhiA * hA + PhiB * hB) / 12 / d^3", A3: "PhiB * hB / 12 / d^3" },
          figure: (v, f) => ikiDirekFig(f, v),
          text: L3("Bir otoparkta A ve B lambaları yerden {hA} m ve {hB} m yüksekliktedir; ışık akıları sırasıyla {PhiA} lm ve {PhiB} lm'dir ve ikisi de ışığını her yöne eşit yayar. Yerdeki P noktası A direğinden {xA} m, B direğinden {xB} m uzakta, iki direğin arasındadır. Buna göre aşağıdaki soruları cevaplayınız (π = 3 alınız).",
            "In a car park, lamps A and B are {hA} m and {hB} m above the ground; their luminous fluxes are {PhiA} lm and {PhiB} lm, and both radiate equally in all directions. Point P on the ground lies between the two poles, {xA} m from pole A and {xB} m from pole B. Answer the following questions (take π = 3).",
            "Auf einem Parkplatz hängen die Lampen A und B in {hA} m und {hB} m Höhe; ihre Lichtströme betragen {PhiA} lm und {PhiB} lm, und beide strahlen gleichmäßig in alle Richtungen. Punkt P auf dem Boden liegt zwischen den Masten, {xA} m von Mast A und {xB} m von Mast B entfernt. Beantworte die folgenden Fragen (nimm π = 3)."),
          parts: [
            { text: L3("A lambasının ışık şiddeti kaç cd'dir?", "What is the luminous intensity of lamp A, in cd?", "Wie groß ist die Lichtstärke der Lampe A, in cd?"),
              solution: L3("1. adım: I<sub>A</sub> = Φ<sub>A</sub> / 4π = {PhiA} / 12 = {A1:0} cd (benzer biçimde I<sub>B</sub> = {=PhiB/12} cd)", "Step 1: I<sub>A</sub> = Φ<sub>A</sub> / 4π = {PhiA} / 12 = {A1:0} cd (likewise I<sub>B</sub> = {=PhiB/12} cd)", "1. Schritt: I<sub>A</sub> = Φ<sub>A</sub> / 4π = {PhiA} / 12 = {A1:0} cd (ebenso I<sub>B</sub> = {=PhiB/12} cd)") },
            { text: L3("P noktasının toplam aydınlanması kaç lx'tir?", "What is the total illuminance at point P, in lx?", "Wie groß ist die gesamte Beleuchtungsstärke im Punkt P, in lx?"),
              partial: [{ points: 1, text: L3("İki lambanın aydınlanmalarının toplandığını söyler.", "States that the illuminances of the two lamps add.", "Gibt an, dass sich die Beleuchtungsstärken der beiden Lampen addieren.") }],
              solution: L3("2. adım: iki lambanın da P'ye uzaklığı {d} m. E<sub>A</sub> = I<sub>A</sub>·({hA}/{d}) / {=d*d} = {=PhiA*hA/12/d^3:2} lx, E<sub>B</sub> = I<sub>B</sub>·({hB}/{d}) / {=d*d} = {=PhiB*hB/12/d^3:2} lx; E = {A2:2} lx", "Step 2: both lamps are {d} m from P. E<sub>A</sub> = I<sub>A</sub>·({hA}/{d}) / {=d*d} = {=PhiA*hA/12/d^3:2} lx, E<sub>B</sub> = I<sub>B</sub>·({hB}/{d}) / {=d*d} = {=PhiB*hB/12/d^3:2} lx; E = {A2:2} lx", "2. Schritt: beide Lampen sind {d} m von P entfernt. E<sub>A</sub> = I<sub>A</sub>·({hA}/{d}) / {=d*d} = {=PhiA*hA/12/d^3:2} lx, E<sub>B</sub> = I<sub>B</sub>·({hB}/{d}) / {=d*d} = {=PhiB*hB/12/d^3:2} lx; E = {A2:2} lx") },
            { decimals: 2, text: L3("B lambası yanarken A söndürülürse P'nin aydınlanması kaç lx olur?", "If lamp A is switched off while B stays on, what is the illuminance at P, in lx?", "Wird Lampe A ausgeschaltet und B bleibt an, wie groß ist dann die Beleuchtungsstärke in P, in lx?"),
              solution: L3("Yalnız B'nin katkısı kalır: E<sub>B</sub> = {A3:2} lx", "Only B's contribution remains: E<sub>B</sub> = {A3:2} lx", "Nur der Beitrag von B bleibt: E<sub>B</sub> = {A3:2} lx") },
            {}],
        },
      ],
    });
  }
  // << yazili-optik-aydinlanma-isik-siddeti
})();
