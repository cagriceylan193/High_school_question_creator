// FİZİK · optik (sınıf alanı 10) — K14 aile-105 (#175): açık uçlu kalıplar.
// Açılı iki düzlem aynada görüntü sayısı ve ışının sapması; geniş kaynakta tam gölge ve yarı gölge;
// tümsek (güvenlik) aynası; kırılma indisi, ışık hızı, geçiş süresi ve dalga boyu.
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile105.js) yeniden hesaplar.
(function () {
  "use strict";
  const { FC, L3 } = QB.ORTAK;
  const et = (f, x, y, s, o = {}) => f.text(x, y, s, Object.assign({ halo: true, size: 11 }, o));
  const tieYok = (e, k) => "abs(abs(" + k + " * (" + e + ") - floor(" + k + " * (" + e + "))) - 0.5) > 0.000001";

  // >> yazili-optik-acili-aynalar-goruntu-sayisi
  // ---------- yazili-optik-acili-aynalar-goruntu-sayisi (10, orta) ----------
  // Aralarında α açısı olan iki düzlem ayna: görüntü sayısı n = 360°/α − 1 (360°/α çift), iki yansımada
  // toplam sapma 360° − 2α; açı değişince görüntü sayısının değişimi. Kurgular: kabin aynası, kaleydoskop,
  // vitrin, görüntü sayısından açı, dışa döndürülen ayna.
  {
    // Tepe noktası solda; birinci ayna yatay, ikincisi α açısıyla yukarıda. Cisim açıortay üzerinde.
    function aciFig(f, a, o = {}) {
      const s = f.svg(340, 215), X0 = 70, Y0 = 195, L = a > 60 ? 175 : 200, r = (a * Math.PI) / 180;
      const B = [X0 + L * Math.cos(r), Y0 - L * Math.sin(r)];
      s.add(f.line(X0, Y0, X0 + L, Y0, "ln thick"), f.line(X0, Y0, B[0], B[1], "ln thick"));
      for (let t = 14; t < L; t += 14) {
        s.add(f.line(X0 + t, Y0, X0 + t - 6, Y0 + 7, "thin"));
        const P = [X0 + t * Math.cos(r), Y0 - t * Math.sin(r)];
        s.add(f.line(P[0], P[1], P[0] - 7 * Math.sin(r) - 3 * Math.cos(r), P[1] - 7 * Math.cos(r) + 3 * Math.sin(r), "thin"));
      }
      const ra = 34, rr = r / 2;
      s.add(f.path(`M${X0 + ra},${Y0} A${ra},${ra} 0 0 0 ${X0 + ra * Math.cos(r)},${Y0 - ra * Math.sin(r)}`, "ln thin"));
      if (a < 40) s.add(et(f, X0 - 6, Y0 - 10, o.aEt || "α = " + a + "°", { a: "end" }));
      else s.add(et(f, X0 + (ra + 18) * Math.cos(rr), Y0 - (ra + 18) * Math.sin(rr), o.aEt || "α = " + a + "°"));
      const rP = a < 40 ? 100 : 110, P = [X0 + rP * Math.cos(rr), Y0 - rP * Math.sin(rr)];
      s.add(f.circle(P[0], P[1], 6, "obj"), et(f, P[0] + 12, P[1] - 10, o.cisim || FC(f, "cisim", "object", "Gegenstand"), { a: "start" }));
      s.add(et(f, X0 + L - 10, Y0 + 16, "1"), et(f, B[0] + 12, B[1], "2", { a: "start" }));
      (o.sag || []).forEach((t, i) => s.add(f.text(332, 20 + 18 * i, t, { a: "end" })));
      return s;
    }
    const sayi = L3("n = 360° / α − 1 = 360 / {a} − 1 = {A1}", "n = 360° / α − 1 = 360 / {a} − 1 = {A1}", "n = 360° / α − 1 = 360 / {a} − 1 = {A1}");
    QB.add({
      id: "yazili-optik-acili-aynalar-goruntu-sayisi", subject: "fizik", topic: "optik", grade: 10, level: 2,
      aile: "optik-acili-aynalar", type: "yazili", skills: ["hesap", "gerekce"], outcome: "FİZ.11.3.2",
      parts: [
        { kind: "number", points: 2, unit: "", answer: "A1", decimals: 0,
          text: L3("Aynalarda cismin kaç görüntüsü oluşur?", "How many images of the object are formed in the mirrors?", "Wie viele Bilder des Gegenstands entstehen in den Spiegeln?"),
          partial: [{ points: 1, text: L3("360°/α oranını doğru bulur.", "Finds the ratio 360°/α correctly.", "Bestimmt das Verhältnis 360°/α richtig.") }],
          solution: sayi },
        { kind: "number", points: 2, unit: "°", answer: "A2", decimals: 0,
          text: L3("1. aynaya gelen bir ışın önce 1. aynadan, sonra 2. aynadan yansıyor. Işın ilk doğrultusuna göre toplam kaç derece sapmıştır?", "A ray strikes mirror 1, reflects from it and then from mirror 2. By how many degrees in total has the ray been deviated from its original direction?", "Ein Strahl trifft auf Spiegel 1, wird dort und dann an Spiegel 2 reflektiert. Um wie viel Grad insgesamt wurde der Strahl von seiner ursprünglichen Richtung abgelenkt?"),
          partial: [{ points: 1, text: L3("Her yansımadaki sapmayı 180° − 2·(gelme açısı) olarak yazar.", "Writes the deviation at each reflection as 180° − 2·(angle of incidence).", "Schreibt die Ablenkung bei jeder Reflexion als 180° − 2·(Einfallswinkel).") }],
          solution: L3("İki sapmanın toplamı gelme açılarından bağımsızdır: δ = 360° − 2α = 360 − 2·{a} = {A2}°", "The sum of the two deviations does not depend on the angles of incidence: δ = 360° − 2α = 360 − 2·{a} = {A2}°", "Die Summe der beiden Ablenkungen hängt nicht von den Einfallswinkeln ab: δ = 360° − 2α = 360 − 2·{a} = {A2}°") },
        { kind: "number", points: 2, unit: "", answer: "A3", decimals: 0,
          text: L3("Aynalar arasındaki açı {a2}° yapılırsa görüntü sayısı kaç artar?", "If the angle between the mirrors is made {a2}°, by how many does the number of images increase?", "Wird der Winkel zwischen den Spiegeln auf {a2}° verkleinert, um wie viele nimmt die Zahl der Bilder zu?"),
          partial: [{ points: 1, text: L3("Yeni açıdaki görüntü sayısını bulur.", "Finds the number of images for the new angle.", "Bestimmt die Bildanzahl beim neuen Winkel.") }],
          solution: L3("Yeni sayı 360 / {a2} − 1 = {=360/a2-1}; artış {=360/a2-1} − {=360/a-1} = {A3}", "New number 360 / {a2} − 1 = {=360/a2-1}; increase {=360/a2-1} − {=360/a-1} = {A3}", "Neue Anzahl 360 / {a2} − 1 = {=360/a2-1}; Zunahme {=360/a2-1} − {=360/a-1} = {A3}") },
        { kind: "text", points: 4,
          text: L3("Bir arkadaşınız “Aynaları birbirine yaklaştırıp aradaki açıyı küçültürsek ışık daha az yansıyabilir, görüntü sayısı azalır.” diyor. Bu görüşü ışığın aynalar arasında art arda yansımasını düşünerek ve bulduğunuz sonuçları kullanarak değerlendiriniz.",
            "A classmate says: “If we bring the mirrors closer and make the angle smaller, the light can reflect fewer times, so the number of images decreases.” Evaluate this view by thinking about successive reflections between the mirrors and using your results.",
            "Ein Mitschüler sagt: „Wenn wir die Spiegel enger stellen und den Winkel verkleinern, kann das Licht seltener reflektiert werden, also nimmt die Zahl der Bilder ab.“ Beurteile diese Aussage, indem du an aufeinanderfolgende Reflexionen zwischen den Spiegeln denkst, und verwende deine Ergebnisse."),
          model: L3("Katılmam. Her görüntü öbür ayna için yeni bir cisim gibi davranır; açı küçüldükçe görüntülerin aynaların arkasına geçmesi daha çok yansımadan sonra olur, yani ışın aynalar arasında daha çok kez yansır. Bu yüzden görüntü sayısı artar (n = 360°/α − 1; α küçülünce n büyür), bulduğum sonuçlarla da açı küçülünce sayı artmıştır. Aynalar paralel olunca (α → 0) görüntü sayısı sonsuza gider.",
            "I disagree. Each image acts as a new object for the other mirror; the smaller the angle, the more reflections it takes before an image lies behind both mirrors, so the light reflects more times between the mirrors. Hence the number of images increases (n = 360°/α − 1; smaller α gives larger n), and my results also show more images for the smaller angle. When the mirrors are parallel (α → 0) the number of images becomes infinite.",
            "Ich stimme nicht zu. Jedes Bild wirkt für den anderen Spiegel wie ein neuer Gegenstand; je kleiner der Winkel, desto mehr Reflexionen sind nötig, bis ein Bild hinter beiden Spiegeln liegt, das Licht wird also öfter zwischen den Spiegeln reflektiert. Deshalb nimmt die Zahl der Bilder zu (n = 360°/α − 1; kleineres α gibt größeres n), und auch meine Ergebnisse zeigen beim kleineren Winkel mehr Bilder. Bei parallelen Spiegeln (α → 0) wird die Zahl der Bilder unendlich."),
          rubric: [
            { points: 1, text: L3("Görüşe katılmadığını açıkça söyler.", "States clearly that they disagree with the view.", "Sagt klar, dass die Aussage nicht stimmt.") },
            { points: 2, text: L3("Görüntülerin öbür ayna için cisim olduğunu ve açı küçülünce yansıma sayısının arttığını açıklar.", "Explains that images act as objects for the other mirror and that the number of reflections grows as the angle shrinks.", "Erklärt, dass Bilder für den anderen Spiegel Gegenstände sind und die Zahl der Reflexionen bei kleinerem Winkel wächst.") },
            { points: 1, text: L3("Kendi bulduğu sayılarla ya da n = 360°/α − 1 ile destekler.", "Supports this with the numbers found or with n = 360°/α − 1.", "Stützt das mit den gefundenen Zahlen oder mit n = 360°/α − 1.") },
          ] },
      ],
      scenarios: [
        { // k1 giyim kabini: dik ya da açılı iki ayna
          vars: { a: { values: [45, 60, 90] }, a2: { values: [20, 30, 36] }, A1: "360 / a - 1", A2: "360 - 2 * a", A3: "360 / a2 - 360 / a" },
          where: ["a2 < a"],
          figure: (v, f) => aciFig(f, v.a, { cisim: FC(f, "kişi", "person", "Person") }),
          text: L3("Bir giyim mağazasının deneme kabininde, kenarları birbirine değen iki düzlem ayna arasında {a}° açı vardır. Bir müşteri aynaların arasında, açıortay üzerinde duruyor. Buna göre aşağıdaki soruları cevaplayınız.",
            "In the fitting room of a clothes shop two plane mirrors whose edges touch make an angle of {a}° with each other. A customer stands between the mirrors on the angle bisector. Answer the following questions.",
            "In der Umkleidekabine eines Modegeschäfts bilden zwei ebene Spiegel, deren Kanten sich berühren, einen Winkel von {a}°. Eine Kundin steht zwischen den Spiegeln auf der Winkelhalbierenden. Beantworte die folgenden Fragen."),
        },
        { // k2 kaleydoskop
          vars: { a: { values: [30, 36, 45, 60] }, a2: { values: [20, 30] }, A1: "360 / a - 1", A2: "360 - 2 * a", A3: "360 / a2 - 360 / a" },
          where: ["a2 < a"],
          figure: (v, f) => aciFig(f, v.a, { cisim: FC(f, "boncuk", "bead", "Perle"), sag: [FC(f, "kaleydoskop", "kaleidoscope", "Kaleidoskop")] }),
          text: L3("Bir öğrenci kaleydoskop yapmak için iki dikdörtgen ayna şeridini uzun kenarları boyunca birleştiriyor ve aralarındaki açıyı {a}° yapıyor. Aynaların arasına renkli bir boncuk koyup tüpün ucundan bakıyor. Buna göre aşağıdaki soruları cevaplayınız.",
            "To make a kaleidoscope a student joins two rectangular mirror strips along their long edges and sets the angle between them to {a}°. The student puts a coloured bead between the mirrors and looks in from the end of the tube. Answer the following questions.",
            "Für ein Kaleidoskop verbindet eine Schülerin zwei rechteckige Spiegelstreifen an ihren langen Kanten und stellt den Winkel zwischen ihnen auf {a}°. Sie legt eine bunte Perle zwischen die Spiegel und schaut vom Ende der Röhre hinein. Beantworte die folgenden Fragen."),
          parts: [{ text: L3("Boncuğun kaç görüntüsü görülür?", "How many images of the bead are seen?", "Wie viele Bilder der Perle sind zu sehen?") }, {}, {}, {}],
        },
        { // k3 vitrin: maket ev
          vars: { a: { values: [60, 90] }, a2: { values: [30, 36, 45] }, A1: "360 / a - 1", A2: "360 - 2 * a", A3: "360 / a2 - 360 / a" },
          figure: (v, f) => aciFig(f, v.a, { cisim: FC(f, "maket", "model", "Modell") }),
          text: L3("Bir oyuncakçı, vitrinin köşesine aralarında {a}° açı olan iki düzlem ayna yerleştiriyor ve aynaların arasına küçük bir maket ev koyuyor. Böylece vitrinde birçok ev varmış gibi görünüyor. Buna göre aşağıdaki soruları cevaplayınız.",
            "A toy shop places two plane mirrors at an angle of {a}° in the corner of its window and puts a small model house between them, so that the window seems to hold many houses. Answer the following questions.",
            "Ein Spielwarenladen stellt in die Ecke seines Schaufensters zwei ebene Spiegel unter einem Winkel von {a}° und legt ein kleines Modellhaus dazwischen, sodass im Fenster viele Häuser zu stehen scheinen. Beantworte die folgenden Fragen."),
          parts: [{ text: L3("Vitrinde maket evin kaç görüntüsü oluşur?", "How many images of the model house are formed in the window?", "Wie viele Bilder des Modellhauses entstehen im Fenster?") }, {}, {}, {}],
        },
        { // k4 görüntü sayısından açı (ters soru); sonra açı yarıya indiriliyor
          vars: { n: { values: [3, 5, 7, 9, 11, 17] }, a: "360 / (n + 1)", a2: "a / 2", A1: "360 / (n + 1)", A2: "360 - 720 / (n + 1)", A3: "n + 1" },
          figure: (v, f) => aciFig(f, v.a, { aEt: "α = ?", cisim: FC(f, "mum", "candle", "Kerze"), sag: [FC(f, v.n + " görüntü", v.n + " images", v.n + " Bilder")] }),
          text: L3("Bir fizik deneyinde, birbirine dokunan iki düzlem ayna arasındaki açı ayarlanabiliyor. Aralarına konan bir mumun aynalarda {n} görüntüsü sayılıyor. Buna göre aşağıdaki soruları cevaplayınız.",
            "In a physics experiment the angle between two touching plane mirrors can be adjusted. A candle placed between them gives {n} images in the mirrors. Answer the following questions.",
            "In einem Physikversuch lässt sich der Winkel zwischen zwei sich berührenden ebenen Spiegeln einstellen. Eine dazwischen gestellte Kerze erzeugt {n} Bilder in den Spiegeln. Beantworte die folgenden Fragen."),
          parts: [
            { unit: "°", text: L3("Aynalar arasındaki açı kaç derecedir?", "What is the angle between the mirrors, in degrees?", "Wie groß ist der Winkel zwischen den Spiegeln in Grad?"),
              partial: [{ points: 1, text: L3("n + 1 = 360°/α bağıntısını kurar.", "Sets up n + 1 = 360°/α.", "Stellt n + 1 = 360°/α auf.") }],
              solution: L3("n + 1 = 360° / α → α = 360 / ({n} + 1) = {A1}°", "n + 1 = 360° / α → α = 360 / ({n} + 1) = {A1}°", "n + 1 = 360° / α → α = 360 / ({n} + 1) = {A1}°") },
            { solution: L3("δ = 360° − 2α = 360 − 2·{A1} = {A2}°", "δ = 360° − 2α = 360 − 2·{A1} = {A2}°", "δ = 360° − 2α = 360 − 2·{A1} = {A2}°") },
            { text: L3("Aynalar arasındaki açı yarıya indirilirse görüntü sayısı kaç artar?", "If the angle between the mirrors is halved, by how many does the number of images increase?", "Wird der Winkel zwischen den Spiegeln halbiert, um wie viele nimmt die Zahl der Bilder zu?"),
              solution: L3("Yeni açı {=a/2}°: 360 / {=a/2} − 1 = {=720/a-1} görüntü; artış {=720/a-1} − {n} = {A3}", "New angle {=a/2}°: 360 / {=a/2} − 1 = {=720/a-1} images; increase {=720/a-1} − {n} = {A3}", "Neuer Winkel {=a/2}°: 360 / {=a/2} − 1 = {=720/a-1} Bilder; Zunahme {=720/a-1} − {n} = {A3}") },
            {}],
        },
        { // k5 dans stüdyosu: aynalardan biri dışa döndürülüyor → görüntü sayısı azalır
          vars: { a: { values: [30, 36, 45] }, a2: { values: [45, 60, 90] }, A1: "360 / a - 1", A2: "360 - 2 * a", A3: "360 / a - 360 / a2" },
          where: ["a2 > a"],
          figure: (v, f) => aciFig(f, v.a, { cisim: FC(f, "dansçı", "dancer", "Tänzerin") }),
          text: L3("Bir dans stüdyosunun köşesinde, aralarında {a}° açı olan iki büyük düzlem ayna vardır. Bir dansçı aynaların arasında, açıortay üzerinde duruyor. Buna göre aşağıdaki soruları cevaplayınız.",
            "In a corner of a dance studio there are two large plane mirrors with an angle of {a}° between them. A dancer stands between the mirrors on the angle bisector. Answer the following questions.",
            "In einer Ecke eines Tanzstudios stehen zwei große ebene Spiegel unter einem Winkel von {a}°. Eine Tänzerin steht zwischen den Spiegeln auf der Winkelhalbierenden. Beantworte die folgenden Fragen."),
          parts: [
            { text: L3("Dansçının kaç görüntüsü oluşur?", "How many images of the dancer are formed?", "Wie viele Bilder der Tänzerin entstehen?") },
            {},
            { text: L3("2. ayna dışa doğru döndürülerek aynalar arasındaki açı {a2}° yapılıyor. Görüntü sayısı kaç azalır?", "Mirror 2 is turned outwards so that the angle between the mirrors becomes {a2}°. By how many does the number of images decrease?", "Spiegel 2 wird nach außen gedreht, sodass der Winkel zwischen den Spiegeln {a2}° wird. Um wie viele nimmt die Zahl der Bilder ab?"),
              solution: L3("Yeni sayı 360 / {a2} − 1 = {=360/a2-1}; azalma {=360/a-1} − {=360/a2-1} = {A3}", "New number 360 / {a2} − 1 = {=360/a2-1}; decrease {=360/a-1} − {=360/a2-1} = {A3}", "Neue Anzahl 360 / {a2} − 1 = {=360/a2-1}; Abnahme {=360/a-1} − {=360/a2-1} = {A3}") },
            {}],
        },
      ],
    });
  }

  // >> yazili-optik-tam-golge-yari-golge
  // ---------- yazili-optik-tam-golge-yari-golge (10, zor) ----------
  // Küresel (geniş) kaynak çapı S, opak disk/top çapı d, kaynak–disk uzaklığı x, disk–perde uzaklığı y:
  // tam gölge çapı d + (d − S)·y/x, yarı gölge dış çapı d + (d + S)·y/x, yarı gölge halkasının genişliği S·y/x.
  {
    // Ölçekli kesit: solda kaynak, ortada opak cisim, sağda perde; kenar ışınları kesikli
    function golgeFig(f, v, o = {}) {
      const s = f.svg(340, 230), Y = 110, X0 = 40, W = 250, kx = W / (v.x + v.y);
      const S = o.S !== undefined ? o.S : v.S, D2 = v.d + (v.d + S) * v.y / v.x, ky = Math.min(4, 170 / Math.max(D2, S, v.d));
      const xs = X0, xd = X0 + v.x * kx, xp = X0 + W;
      if (S > 0) s.add(f.circle(xs, Y, Math.max(3, (S / 2) * ky), "lamp")); else s.add(f.circle(xs, Y, 4, "lamp"));
      s.add(f.line(xd, Y - (v.d / 2) * ky, xd, Y + (v.d / 2) * ky, "ln thick"), f.line(xp, Y - 100, xp, Y + 100, "screen"));
      const kenar = (y0, y1) => { const yp = y0 + (y1 - y0) * (xp - xs) / (xd - xs); s.add(f.line(xs, y0, xp, yp, "dash")); };
      const sy = (S / 2) * ky, dy = (v.d / 2) * ky;
      kenar(Y - sy, Y - dy); kenar(Y + sy, Y + dy);
      if (S > 0) { kenar(Y + sy, Y - dy); kenar(Y - sy, Y + dy); }
      // perdede gölgeler: yarı gölge açık, tam gölge koyu şerit
      const uz = (y0, y1) => y0 + (y1 - y0) * (xp - xs) / (xd - xs);
      const tUst = uz(Y - sy, Y - dy), tAlt = uz(Y + sy, Y + dy), yUst = uz(Y + sy, Y - dy), yAlt = uz(Y - sy, Y + dy);
      if (S > 0) s.add(f.rect(xp + 2, yUst, 7, yAlt - yUst, "obj"));
      if (tAlt > tUst) s.add(f.rect(xp + 2, tUst, 7, tAlt - tUst, "dot"));
      s.add(f.dimH(xs, xd, 210, o.xEt || "x = " + f.n(v.x) + " cm", false), f.dimH(xd, xp, 210, o.yEt || "y = " + f.n(v.y) + " cm", false));
      s.add(et(f, xs - 4, Y + Math.max(sy, 4) + 14, o.kaynak || FC(f, "kaynak", "source", "Quelle"), { a: "start" }), et(f, xd, Y - dy - 12, o.cisim || FC(f, "top", "ball", "Ball")));
      s.add(et(f, xp, 12, FC(f, "perde", "screen", "Schirm")));
      (o.sag || []).forEach((t, i) => s.add(f.text(8, 18 + 18 * i, t, { a: "start" })));
      return s;
    }
    const cm = (f, x) => f.n(x) + " cm";
    QB.add({
      id: "yazili-optik-tam-golge-yari-golge", subject: "fizik", topic: "optik", grade: 10, level: 3,
      aile: "optik-tam-golge-yari-golge", type: "yazili", skills: ["hesap", "gerekce"],
      parts: [
        { kind: "number", points: 2, unit: "cm", answer: "A1", decimals: 1,
          text: L3("Perdedeki tam gölgenin çapı kaç cm'dir?", "What is the diameter of the full shadow (umbra) on the screen, in cm?", "Wie groß ist der Durchmesser des Kernschattens auf dem Schirm, in cm?"),
          partial: [{ points: 1, text: L3("Kaynağın ve cismin aynı yandaki kenarlarından geçen ışını çizer ya da benzer üçgen kurar.", "Draws the ray through the edges of source and object on the same side, or sets up similar triangles.", "Zeichnet den Strahl durch die gleichseitigen Ränder von Quelle und Gegenstand oder stellt ähnliche Dreiecke auf.") }],
          solution: L3("Tam gölge: D<sub>t</sub> = d + (d − S)·y / x = {d} + ({d} − {S})·{y} / {x} = {A1:1} cm", "Umbra: D<sub>u</sub> = d + (d − S)·y / x = {d} + ({d} − {S})·{y} / {x} = {A1:1} cm", "Kernschatten: D<sub>K</sub> = d + (d − S)·y / x = {d} + ({d} − {S})·{y} / {x} = {A1:1} cm") },
        { kind: "number", points: 2, unit: "cm", answer: "A2", decimals: 1,
          text: L3("Yarı gölgenin dış çapı kaç cm'dir?", "What is the outer diameter of the half shadow (penumbra), in cm?", "Wie groß ist der äußere Durchmesser des Halbschattens, in cm?"),
          partial: [{ points: 1, text: L3("Çapraz kenar ışınını kullanır.", "Uses the crossing edge ray.", "Verwendet den gekreuzten Randstrahl.") }],
          solution: L3("Çapraz ışınlar: D<sub>y</sub> = d + (d + S)·y / x = {d} + ({d} + {S})·{y} / {x} = {A2:1} cm", "Crossing rays: D<sub>p</sub> = d + (d + S)·y / x = {d} + ({d} + {S})·{y} / {x} = {A2:1} cm", "Gekreuzte Strahlen: D<sub>H</sub> = d + (d + S)·y / x = {d} + ({d} + {S})·{y} / {x} = {A2:1} cm") },
        { kind: "number", points: 2, unit: "cm", answer: "A3", decimals: 1,
          text: L3("Yarı gölge halkasının genişliği (tam gölgenin kenarından yarı gölgenin dış kenarına uzaklık) kaç cm'dir?", "What is the width of the penumbra ring (from the edge of the umbra to the outer edge of the penumbra), in cm?", "Wie breit ist der Halbschattenring (vom Rand des Kernschattens bis zum äußeren Rand des Halbschattens), in cm?"),
          solution: L3("({A2:1} − {A1:1}) / 2 = S·y / x = {S}·{y} / {x} = {A3:1} cm", "({A2:1} − {A1:1}) / 2 = S·y / x = {S}·{y} / {x} = {A3:1} cm", "({A2:1} − {A1:1}) / 2 = S·y / x = {S}·{y} / {x} = {A3:1} cm") },
        { kind: "text", points: 4,
          text: L3("Aynı cisim ve perdeyle, kaynak yerine çapı daha büyük bir kaynak konursa tam gölge ve yarı gölge nasıl değişir? Işığın doğrusal yayılmasını kullanarak açıklayınız; noktasal bir kaynakta ne olacağını da belirtiniz.",
            "With the same object and screen, how do the umbra and penumbra change if the source is replaced by one of larger diameter? Explain using the straight-line propagation of light, and state what would happen with a point source.",
            "Wie ändern sich Kern- und Halbschatten bei gleichem Gegenstand und Schirm, wenn die Quelle durch eine mit größerem Durchmesser ersetzt wird? Erkläre mit der geradlinigen Ausbreitung des Lichts und gib auch an, was bei einer punktförmigen Quelle geschieht."),
          model: L3("Işık doğrusal yayıldığından gölgenin kenarlarını kaynağın kenarlarından cismin kenarlarına çizilen ışınlar belirler. Kaynak büyüyünce aynı yandaki kenar ışınları içe doğru daralır, tam gölge küçülür (d − S küçülür); çapraz ışınlar dışa açılır, yarı gölge genişler (d + S büyür) ve gölgenin kenarı daha bulanık olur. Kaynak cisimden büyük olursa perde yeterince uzakta tam gölge hiç oluşmaz. Noktasal kaynakta (S = 0) yarı gölge yoktur; keskin kenarlı tek bir gölge oluşur.",
            "Because light travels in straight lines, the edges of the shadow are fixed by rays from the edges of the source to the edges of the object. With a larger source the same-side edge rays close inwards, so the umbra shrinks (d − S gets smaller); the crossing rays open outwards, so the penumbra widens (d + S grows) and the shadow edge becomes more blurred. If the source is larger than the object, no umbra forms on a screen far enough away. With a point source (S = 0) there is no penumbra; a single shadow with a sharp edge forms.",
            "Da sich Licht geradlinig ausbreitet, bestimmen die Strahlen von den Rändern der Quelle zu den Rändern des Gegenstands die Schattenränder. Bei einer größeren Quelle laufen die gleichseitigen Randstrahlen enger zusammen, der Kernschatten wird kleiner (d − S wird kleiner); die gekreuzten Strahlen öffnen sich weiter, der Halbschatten wird breiter (d + S wächst) und der Rand unschärfer. Ist die Quelle größer als der Gegenstand, entsteht auf einem genügend weit entfernten Schirm kein Kernschatten. Bei einer punktförmigen Quelle (S = 0) gibt es keinen Halbschatten; es entsteht ein einziger, scharf begrenzter Schatten."),
          rubric: [
            { points: 1, text: L3("Gölge kenarlarını kenar ışınlarıyla (doğrusal yayılma) açıklar.", "Explains the shadow edges with edge rays (straight-line propagation).", "Erklärt die Schattenränder mit Randstrahlen (geradlinige Ausbreitung).") },
            { points: 2, text: L3("Tam gölgenin küçüldüğünü, yarı gölgenin genişlediğini belirtir.", "States that the umbra shrinks and the penumbra widens.", "Gibt an, dass der Kernschatten kleiner und der Halbschatten breiter wird.") },
            { points: 1, text: L3("Noktasal kaynakta yarı gölge olmadığını belirtir.", "States that a point source gives no penumbra.", "Gibt an, dass eine punktförmige Quelle keinen Halbschatten erzeugt.") },
          ] },
      ],
      scenarios: [
        { // k1 lamba küresi küçük, top büyük
          vars: { S: { values: [4, 6, 8] }, d: { values: [10, 12, 16, 20] }, x: { values: [40, 50, 60, 80] }, y: { values: [40, 60, 80, 120] },
            A1: "d + (d - S) * y / x", A2: "d + (d + S) * y / x", A3: "S * y / x" },
          where: ["d + (d + S) * y / x <= 70", tieYok("d + (d - S) * y / x", 10), tieYok("d + (d + S) * y / x", 10), tieYok("S * y / x", 10)],
          figure: (v, f) => golgeFig(f, v, { kaynak: FC(f, "lamba, S = ", "lamp, S = ", "Lampe, S = ") + cm(f, v.S), cisim: "d = " + cm(f, v.d) }),
          text: L3("Karanlık bir odada çapı S = {S} cm olan küresel buzlu bir lambanın önüne, lambanın merkezinden x = {x} cm uzağa, çapı d = {d} cm olan opak bir top asılıyor. Toptan y = {y} cm uzaktaki duvarda gölge oluşuyor. Lamba, topun merkezi ve gölge aynı doğru üzerindedir. Buna göre aşağıdaki soruları cevaplayınız.",
            "In a dark room an opaque ball of diameter d = {d} cm hangs x = {x} cm from the centre of a frosted spherical lamp of diameter S = {S} cm. A shadow forms on the wall y = {y} cm behind the ball. The lamp, the centre of the ball and the shadow lie on one straight line. Answer the following questions.",
            "In einem dunklen Raum hängt eine undurchsichtige Kugel mit dem Durchmesser d = {d} cm x = {x} cm vor dem Mittelpunkt einer kugelförmigen Milchglaslampe mit dem Durchmesser S = {S} cm. An der Wand y = {y} cm hinter der Kugel entsteht ein Schatten. Lampe, Kugelmitte und Schatten liegen auf einer Geraden. Beantworte die folgenden Fragen."),
        },
        { // k2 tutulma modeli: kaynak cisimden büyük → tam gölge daralır; tam gölgenin kaybolduğu uzaklık
          vars: { S: { values: [20, 24, 30] }, d: { values: [6, 8, 10] }, x: { values: [60, 80, 100] }, y: { values: [10, 15, 20, 25] },
            A1: "d - (S - d) * y / x", A2: "d + (d + S) * y / x", A3: "d * x / (S - d)" },
          where: ["d - (S - d) * y / x >= 1", tieYok("d - (S - d) * y / x", 10), tieYok("d + (d + S) * y / x", 10), tieYok("d * x / (S - d)", 10)],
          figure: (v, f) => golgeFig(f, v, { kaynak: FC(f, "Güneş modeli, S = ", "Sun model, S = ", "Sonnenmodell, S = ") + cm(f, v.S), cisim: FC(f, "Ay modeli", "Moon model", "Mondmodell") }),
          text: L3("Güneş tutulmasını canlandıran bir modelde, çapı S = {S} cm olan parlak küresel bir lamba \"Güneş\", çapı d = {d} cm olan opak bir top \"Ay\" rolündedir. Top lambanın merkezinden x = {x} cm uzaktadır ve \"Dünya\"yı temsil eden perde toptan y = {y} cm uzağa konmuştur. Buna göre aşağıdaki soruları cevaplayınız.",
            "In a model of a solar eclipse a bright spherical lamp of diameter S = {S} cm plays the “Sun” and an opaque ball of diameter d = {d} cm plays the “Moon”. The ball is x = {x} cm from the centre of the lamp, and the screen representing the “Earth” is placed y = {y} cm from the ball. Answer the following questions.",
            "In einem Modell einer Sonnenfinsternis spielt eine helle kugelförmige Lampe mit dem Durchmesser S = {S} cm die „Sonne“ und eine undurchsichtige Kugel mit dem Durchmesser d = {d} cm den „Mond“. Die Kugel ist x = {x} cm vom Lampenmittelpunkt entfernt, der Schirm, der die „Erde“ darstellt, steht y = {y} cm hinter der Kugel. Beantworte die folgenden Fragen."),
          parts: [
            { solution: L3("S > d olduğundan tam gölge daralır: D<sub>t</sub> = d − (S − d)·y / x = {d} − ({S} − {d})·{y} / {x} = {A1:1} cm", "Since S > d the umbra narrows: D<sub>u</sub> = d − (S − d)·y / x = {d} − ({S} − {d})·{y} / {x} = {A1:1} cm", "Wegen S > d wird der Kernschatten schmaler: D<sub>K</sub> = d − (S − d)·y / x = {d} − ({S} − {d})·{y} / {x} = {A1:1} cm") },
            {},
            { text: L3("Perde toptan en az kaç cm uzağa konursa perdede tam gölge oluşmaz (yalnız yarı gölge kalır)?", "At least how far from the ball, in cm, must the screen be placed so that no umbra forms on it (only penumbra remains)?", "Wie weit (in cm) muss der Schirm mindestens von der Kugel entfernt sein, damit kein Kernschatten mehr entsteht (nur Halbschatten bleibt)?"),
              partial: [{ points: 1, text: L3("Tam gölge çapını sıfıra eşitler.", "Sets the umbra diameter equal to zero.", "Setzt den Kernschattendurchmesser gleich null.") }],
              solution: L3("d − (S − d)·y / x = 0 → y = d·x / (S − d) = {d}·{x} / {=S-d} = {A3:1} cm", "d − (S − d)·y / x = 0 → y = d·x / (S − d) = {d}·{x} / {=S-d} = {A3:1} cm", "d − (S − d)·y / x = 0 → y = d·x / (S − d) = {d}·{x} / {=S-d} = {A3:1} cm") },
            {}],
        },
        { // k3 noktasal kaynak: tek gölge, alan oranı, cisim perdeye yaklaşınca yeni çap
          vars: { d: { values: [4, 5, 6, 8] }, x: { values: [20, 25, 40, 50] }, y: { values: [30, 50, 60, 80] }, z: { values: [10, 15, 20] }, S: "0",
            A1: "d * (x + y) / x", A2: "(x + y) * (x + y) / (x * x)", A3: "d * (x + y) / (x + z)" },
          where: ["z < y", "d * (x + y) / x <= 40", tieYok("d * (x + y) / x", 10), tieYok("(x + y) * (x + y) / (x * x)", 100), tieYok("d * (x + y) / (x + z)", 10)],
          figure: (v, f) => golgeFig(f, v, { S: 0, kaynak: FC(f, "noktasal kaynak", "point source", "Punktquelle"), cisim: FC(f, "disk, d = ", "disc, d = ", "Scheibe, d = ") + cm(f, v.d) }),
          text: L3("Noktasal sayılabilecek küçük bir LED'in önüne, LED'den x = {x} cm uzağa, çapı d = {d} cm olan opak dairesel bir karton, perdeye paralel olacak biçimde konuyor. Perde kartondan y = {y} cm uzaktadır ve LED, kartonun merkezi ile gölgenin merkezi aynı doğru üzerindedir. Buna göre aşağıdaki soruları cevaplayınız.",
            "An opaque circular card of diameter d = {d} cm is placed parallel to a screen, x = {x} cm in front of a small LED that can be treated as a point source. The screen is y = {y} cm from the card, and the LED, the centre of the card and the centre of the shadow lie on one line. Answer the following questions.",
            "Eine undurchsichtige runde Pappscheibe mit dem Durchmesser d = {d} cm wird parallel zu einem Schirm x = {x} cm vor eine kleine, als punktförmig geltende LED gestellt. Der Schirm ist y = {y} cm von der Scheibe entfernt; LED, Scheibenmitte und Schattenmitte liegen auf einer Geraden. Beantworte die folgenden Fragen."),
          parts: [
            { text: L3("Perdedeki gölgenin çapı kaç cm'dir?", "What is the diameter of the shadow on the screen, in cm?", "Wie groß ist der Durchmesser des Schattens auf dem Schirm, in cm?"),
              solution: L3("Benzer üçgenler: D / d = (x + y) / x → D = {d}·{=x+y} / {x} = {A1:1} cm", "Similar triangles: D / d = (x + y) / x → D = {d}·{=x+y} / {x} = {A1:1} cm", "Ähnliche Dreiecke: D / d = (x + y) / x → D = {d}·{=x+y} / {x} = {A1:1} cm") },
            { unit: "", decimals: 2, text: L3("Gölgenin alanı kartonun alanının kaç katıdır?", "How many times the area of the card is the area of the shadow?", "Das Wievielfache der Scheibenfläche ist die Schattenfläche?"),
              partial: [{ points: 1, text: L3("Alanın çapın karesiyle orantılı olduğunu kullanır.", "Uses that area is proportional to the square of the diameter.", "Nutzt, dass die Fläche proportional zum Quadrat des Durchmessers ist.") }],
              solution: L3("(D / d)² = ({=x+y} / {x})² = {A2:2}", "(D / d)² = ({=x+y} / {x})² = {A2:2}", "(D / d)² = ({=x+y} / {x})² = {A2:2}") },
            { text: L3("Karton perdeye doğru {z} cm kaydırılırsa gölgenin çapı kaç cm olur?", "If the card is moved {z} cm towards the screen, what does the diameter of the shadow become, in cm?", "Wird die Scheibe um {z} cm zum Schirm hin verschoben, welchen Durchmesser hat der Schatten dann, in cm?"),
              solution: L3("Karton–LED uzaklığı {=x+z} cm, perde–LED uzaklığı değişmez ({=x+y} cm): D' = {d}·{=x+y} / {=x+z} = {A3:1} cm", "Card–LED distance {=x+z} cm, screen–LED distance unchanged ({=x+y} cm): D' = {d}·{=x+y} / {=x+z} = {A3:1} cm", "Abstand Scheibe–LED {=x+z} cm, Schirm–LED unverändert ({=x+y} cm): D' = {d}·{=x+y} / {=x+z} = {A3:1} cm") },
            {}],
        },
        { // k4 ters soru: duvardaki tam gölge ölçülmüş → cismin çapı
          vars: { S: { values: [4, 6, 8] }, d: { values: [10, 12, 15, 18] }, x: { values: [30, 40, 50, 60] }, y: { values: [30, 45, 60, 90] },
            U: "d + (d - S) * y / x", A1: "d", A2: "d + (d + S) * y / x", A3: "S * y / x" },
          where: ["d + (d + S) * y / x <= 70", tieYok("d + (d - S) * y / x", 10), tieYok("d + (d + S) * y / x", 10), tieYok("S * y / x", 10)],
          figure: (v, f) => golgeFig(f, v, { kaynak: "S = " + cm(f, v.S), cisim: "d = ?", sag: [FC(f, "tam gölge: ", "umbra: ", "Kernschatten: ") + cm(f, v.U)] }),
          text: L3("Çapı S = {S} cm olan küresel bir lambanın merkezinden x = {x} cm uzağa yuvarlak, opak bir tabak konuyor; tabaktan y = {y} cm uzaktaki duvarda oluşan tam gölgenin çapı {U} cm ölçülüyor. Lamba, tabağın merkezi ve gölge aynı doğru üzerindedir ve tabak duvara paraleldir. Buna göre aşağıdaki soruları cevaplayınız.",
            "A round opaque plate is placed x = {x} cm from the centre of a spherical lamp of diameter S = {S} cm; the umbra on the wall y = {y} cm behind the plate is measured to have a diameter of {U} cm. The lamp, the centre of the plate and the shadow lie on one line, and the plate is parallel to the wall. Answer the following questions.",
            "Ein runder undurchsichtiger Teller steht x = {x} cm vor dem Mittelpunkt einer kugelförmigen Lampe mit dem Durchmesser S = {S} cm; an der Wand y = {y} cm hinter dem Teller misst man einen Kernschatten mit {U} cm Durchmesser. Lampe, Tellermitte und Schatten liegen auf einer Geraden, der Teller ist parallel zur Wand. Beantworte die folgenden Fragen."),
          parts: [
            { text: L3("Tabağın çapı kaç cm'dir?", "What is the diameter of the plate, in cm?", "Wie groß ist der Durchmesser des Tellers, in cm?"),
              partial: [{ points: 1, text: L3("Tam gölge bağıntısını kurar.", "Sets up the umbra relation.", "Stellt die Beziehung für den Kernschatten auf.") }],
              solution: L3("{U} = d + (d − {S})·{y} / {x} → d·(1 + {y}/{x}) = {U} + {S}·{y}/{x} → d = {A1:1} cm", "{U} = d + (d − {S})·{y} / {x} → d·(1 + {y}/{x}) = {U} + {S}·{y}/{x} → d = {A1:1} cm", "{U} = d + (d − {S})·{y} / {x} → d·(1 + {y}/{x}) = {U} + {S}·{y}/{x} → d = {A1:1} cm") },
            {}, {}, {}],
        },
        { // k5 ters soru: yarı gölge halkasının genişliğinden kaynağın çapı
          vars: { S: { values: [3, 4, 5, 6] }, d: { values: [12, 15, 20] }, x: { values: [30, 40, 60] }, y: { values: [30, 60, 90] },
            w: "S * y / x", A1: "S", A2: "d + (d - S) * y / x", A3: "d + (d + S) * y / x" },
          where: ["d + (d + S) * y / x <= 70", tieYok("S * y / x", 10), tieYok("d + (d - S) * y / x", 10), tieYok("d + (d + S) * y / x", 10)],
          figure: (v, f) => golgeFig(f, v, { kaynak: "S = ?", cisim: "d = " + cm(f, v.d), sag: [FC(f, "halka genişliği: ", "ring width: ", "Ringbreite: ") + cm(f, v.w)] }),
          text: L3("Bir öğrenci, çapını bilmediği küresel bir lambanın merkezinden x = {x} cm uzağa çapı d = {d} cm olan opak bir top koyuyor. Toptan y = {y} cm uzaktaki perdede tam gölgeyi çevreleyen yarı gölge halkasının genişliğini {w} cm ölçüyor. Lamba, topun merkezi ve gölge aynı doğru üzerindedir. Buna göre aşağıdaki soruları cevaplayınız.",
            "A student places an opaque ball of diameter d = {d} cm x = {x} cm from the centre of a spherical lamp of unknown diameter. On the screen y = {y} cm behind the ball the student measures the width of the penumbra ring around the umbra as {w} cm. The lamp, the centre of the ball and the shadow lie on one line. Answer the following questions.",
            "Eine Schülerin stellt eine undurchsichtige Kugel mit dem Durchmesser d = {d} cm x = {x} cm vor den Mittelpunkt einer kugelförmigen Lampe mit unbekanntem Durchmesser. Auf dem Schirm y = {y} cm hinter der Kugel misst sie die Breite des Halbschattenrings um den Kernschatten zu {w} cm. Lampe, Kugelmitte und Schatten liegen auf einer Geraden. Beantworte die folgenden Fragen."),
          parts: [
            { text: L3("Lambanın çapı kaç cm'dir?", "What is the diameter of the lamp, in cm?", "Wie groß ist der Durchmesser der Lampe, in cm?"),
              partial: [{ points: 1, text: L3("Halka genişliğini S·y/x olarak yazar.", "Writes the ring width as S·y/x.", "Schreibt die Ringbreite als S·y/x.") }],
              solution: L3("Halka genişliği S·y / x = {w} → S = {w}·{x} / {y} = {A1:1} cm", "Ring width S·y / x = {w} → S = {w}·{x} / {y} = {A1:1} cm", "Ringbreite S·y / x = {w} → S = {w}·{x} / {y} = {A1:1} cm") },
            { text: L3("Perdedeki tam gölgenin çapı kaç cm'dir?", "What is the diameter of the umbra on the screen, in cm?", "Wie groß ist der Durchmesser des Kernschattens auf dem Schirm, in cm?"),
              solution: L3("D<sub>t</sub> = d + (d − S)·y / x = {d} + ({d} − {S})·{y} / {x} = {A2:1} cm", "D<sub>u</sub> = d + (d − S)·y / x = {d} + ({d} − {S})·{y} / {x} = {A2:1} cm", "D<sub>K</sub> = d + (d − S)·y / x = {d} + ({d} − {S})·{y} / {x} = {A2:1} cm") },
            { text: L3("Yarı gölgenin dış çapı kaç cm'dir?", "What is the outer diameter of the penumbra, in cm?", "Wie groß ist der äußere Durchmesser des Halbschattens, in cm?"),
              solution: L3("D<sub>y</sub> = d + (d + S)·y / x = {A3:1} cm (ya da tam gölge + 2·{w} = {A3:1} cm)", "D<sub>p</sub> = d + (d + S)·y / x = {A3:1} cm (or umbra + 2·{w} = {A3:1} cm)", "D<sub>H</sub> = d + (d + S)·y / x = {A3:1} cm (oder Kernschatten + 2·{w} = {A3:1} cm)") },
            {}],
        },
      ],
    });
  }

  // >> yazili-optik-tumsek-ayna-genis-gorus
  // ---------- yazili-optik-tumsek-ayna-genis-gorus (10, orta) ----------
  // Tümsek aynada |v| = u·F / (u + F), büyütme F / (u + F); cisim yaklaşınca görüntünün yer değiştirmesi.
  // Kurgular: market güvenlik aynası, araç yan aynası, viraj aynası, büyütmeden uzaklık (ters), kaşığın sırtı.
  {
    function tumsekFig(f, v, o) {
      return f.kureselAynaSekli({ convex: true, f: v.F, u: v.u, ho: 16, bos: true, nesneEt: o.nesne, uEt: o.uEt, fEt: o.fEt });
    }
    const birim = (f, x, b) => f.n(x) + " " + b;
    QB.add({
      id: "yazili-optik-tumsek-ayna-genis-gorus", subject: "fizik", topic: "optik", grade: 10, level: 2,
      aile: "optik-tumsek-ayna-genis-gorus", type: "yazili", skills: ["hesap", "gerekce"], outcome: "FİZ.11.3.4",
      parts: [
        { kind: "number", points: 2, unit: "m", answer: "A1", decimals: 2,
          text: L3("Görüntü aynadan kaç m uzakta (aynanın arkasında) oluşur?", "How far from the mirror, in m, is the image formed (behind the mirror)?", "Wie weit vom Spiegel, in m, entsteht das Bild (hinter dem Spiegel)?"),
          partial: [{ points: 1, text: L3("Tümsek ayna için odak uzaklığını eksi işaretli alır.", "Takes the focal length of the convex mirror as negative.", "Setzt die Brennweite des Wölbspiegels negativ an.") }],
          solution: L3("1/v = 1/f − 1/u = −1/{F} − 1/{u} → |v| = u·F / (u + F) = {A1:2} m (sanal görüntü)", "1/v = 1/f − 1/u = −1/{F} − 1/{u} → |v| = u·F / (u + F) = {A1:2} m (virtual image)", "1/b = 1/f − 1/g = −1/{F} − 1/{u} → |b| = g·F / (g + F) = {A1:2} m (virtuelles Bild)") },
        { kind: "number", points: 2, unit: "m", answer: "A2", decimals: 3,
          text: L3("Görüntünün boyu kaç m'dir?", "What is the height of the image, in m?", "Wie groß ist das Bild, in m?"),
          partial: [{ points: 1, text: L3("Büyütmeyi |v| / u olarak yazar.", "Writes the magnification as |v| / u.", "Schreibt den Abbildungsmaßstab als |b| / g.") }],
          solution: L3("h' = h·|v| / u = {h}·{A1:2} / {u} = {A2:3} m (düz ve küçük)", "h' = h·|v| / u = {h}·{A1:2} / {u} = {A2:3} m (upright and smaller)", "B = G·|b| / g = {h}·{A1:2} / {u} = {A2:3} m (aufrecht und verkleinert)") },
        { kind: "number", points: 2, unit: "m", answer: "A3", decimals: 3,
          text: L3("Cismin aynaya uzaklığı yarıya inerse görüntü kaç m yer değiştirir?", "If the distance of the object from the mirror is halved, by how many metres does the image move?", "Wenn sich der Abstand des Gegenstands vom Spiegel halbiert, um wie viele Meter verschiebt sich das Bild?"),
          partial: [{ points: 1, text: L3("Yeni görüntü uzaklığını bulur.", "Finds the new image distance.", "Bestimmt die neue Bildweite.") }],
          solution: L3("u' = {=u/2} m → |v'| = {=u/2}·{F} / ({=u/2} + {F}) = {=u*F/(u+2*F):2} m; yer değiştirme {A1:2} − {=u*F/(u+2*F):2} = {A3:3} m (görüntü aynaya yaklaşır)", "u' = {=u/2} m → |v'| = {=u/2}·{F} / ({=u/2} + {F}) = {=u*F/(u+2*F):2} m; displacement {A1:2} − {=u*F/(u+2*F):2} = {A3:3} m (the image moves towards the mirror)", "g' = {=u/2} m → |b'| = {=u/2}·{F} / ({=u/2} + {F}) = {=u*F/(u+2*F):2} m; Verschiebung {A1:2} − {=u*F/(u+2*F):2} = {A3:3} m (das Bild rückt an den Spiegel)") },
        { kind: "text", points: 4,
          text: L3("Tümsek aynalar mağazalarda, yol kenarlarında ve istasyonlarda neden tercih edilir? Görüntünün özelliklerini ve bulduğunuz sonuçları kullanarak açıklayınız; bu aynaların bir sakıncasını da belirtiniz.",
            "Why are convex mirrors preferred in shops, at roadsides and at stations? Explain using the properties of the image and your results, and state one drawback of these mirrors.",
            "Warum werden Wölbspiegel in Geschäften, an Straßen und an Bahnhöfen bevorzugt? Erkläre mit den Eigenschaften des Bildes und deinen Ergebnissen und nenne auch einen Nachteil dieser Spiegel."),
          model: L3("Tümsek ayna gelen ışınları ıraksatır; cisim nerede olursa olsun görüntü sanal, düz ve küçüktür ve aynaya odaktan daha yakın oluşur. Görüntüler küçüldüğü için ayna, aynı boyutlu düzlem aynaya göre çok daha geniş bir alanı gösterir; bu yüzden köşeleri, arkadaki trafiği ya da virajın ötesini görmek için kullanılır. Sakıncası: görüntü küçük olduğundan cisimler olduklarından uzakta sanılır; uzaklık ve hız yanlış tahmin edilebilir (bulduğum görüntü boyu da cismin boyundan küçüktür).",
            "A convex mirror makes incoming rays diverge; wherever the object is, the image is virtual, upright and smaller, and forms closer to the mirror than the focal point. Because images are reduced, the mirror shows a much wider area than a plane mirror of the same size, so it is used to see round corners, the traffic behind or the far side of a bend. Drawback: because the image is small, objects seem farther away than they are, so distance and speed can be misjudged (the image height I found is also smaller than the object).",
            "Ein Wölbspiegel lässt einfallende Strahlen auseinanderlaufen; wo auch immer der Gegenstand ist, das Bild ist virtuell, aufrecht und verkleinert und liegt näher am Spiegel als der Brennpunkt. Weil die Bilder verkleinert sind, zeigt der Spiegel einen viel größeren Bereich als ein gleich großer ebener Spiegel; deshalb nutzt man ihn, um um Ecken, nach hinten in den Verkehr oder hinter eine Kurve zu sehen. Nachteil: Da das Bild klein ist, wirken Gegenstände weiter entfernt, als sie sind; Abstand und Geschwindigkeit werden leicht falsch eingeschätzt (auch das gefundene Bild ist kleiner als der Gegenstand)."),
          rubric: [
            { points: 1, text: L3("Görüntünün sanal, düz ve küçük olduğunu belirtir.", "States that the image is virtual, upright and smaller.", "Gibt an, dass das Bild virtuell, aufrecht und verkleinert ist.") },
            { points: 2, text: L3("Geniş görüş alanını görüntünün küçülmesiyle ilişkilendirir.", "Links the wide field of view to the reduced image.", "Verknüpft das große Blickfeld mit dem verkleinerten Bild.") },
            { points: 1, text: L3("Uzaklığın yanlış tahmin edilmesini sakınca olarak söyler.", "Names misjudging distance as a drawback.", "Nennt die falsche Abstandsschätzung als Nachteil.") },
          ] },
      ],
      scenarios: [
        { // k1 market güvenlik aynası
          vars: { F: { values: [0.5, 0.6, 0.8, 1] }, u: { values: [2, 3, 4, 5, 6] }, h: { values: [1.6, 1.8] },
            A1: "u * F / (u + F)", A2: "h * F / (u + F)", A3: "u * F / (u + F) - u * F / (u + 2 * F)" },
          where: ["u * F / (u + F) - u * F / (u + 2 * F) >= 0.02"],
          figure: (v, f) => tumsekFig(f, v, { nesne: FC(f, "müşteri", "customer", "Kunde"), uEt: "u = " + birim(f, v.u, "m"), fEt: "|f| = " + birim(f, v.F, "m") }),
          text: L3("Bir marketin tavan köşesine asılan güvenlik aynasının yüzeyi dışa doğru bombelidir ve odağı yüzeyin {F} m gerisindedir. Raflar arasında yürüyen {h} m boyundaki bir müşteri, aynanın tam karşısında ve aynadan {u} m uzaktayken kasiyer onu aynada görüyor. Buna göre aşağıdaki soruları cevaplayınız. (Müşteri, asal eksene dik bir cisim gibi düşünülebilir.)",
            "The security mirror hung in a ceiling corner of a supermarket bulges outwards, and its focus lies {F} m behind the surface. While a customer {h} m tall walking between the shelves is straight in front of the mirror, {u} m from it, the cashier sees the customer in the mirror. Answer the following questions. (The customer can be treated as an object perpendicular to the principal axis.)",
            "Der Sicherheitsspiegel in einer Deckenecke eines Supermarkts ist nach außen gewölbt, sein Brennpunkt liegt {F} m hinter der Oberfläche. Während ein {h} m großer Kunde zwischen den Regalen genau vor dem Spiegel und {u} m davon entfernt ist, sieht die Kassiererin ihn im Spiegel. Beantworte die folgenden Fragen. (Der Kunde kann als Gegenstand senkrecht zur optischen Achse betrachtet werden.)"),
        },
        { // k2 metro peron aynası
          vars: { F: { values: [0.8, 1, 1.2, 1.5] }, u: { values: [5, 8, 10, 12, 15] }, h: { values: [1.6, 1.7, 1.8] },
            A1: "u * F / (u + F)", A2: "h * F / (u + F)", A3: "u * F / (u + F) - u * F / (u + 2 * F)" },
          where: ["u * F / (u + F) - u * F / (u + 2 * F) >= 0.02"],
          figure: (v, f) => tumsekFig(f, v, { nesne: FC(f, "yolcu", "passenger", "Fahrgast"), uEt: "u = " + birim(f, v.u, "m"), fEt: "|f| = " + birim(f, v.F, "m") }),
          text: L3("Bir metro istasyonunda, peronun ucuna makinistin kapıları görebilmesi için odak uzaklığının büyüklüğü {F} m olan bir tümsek ayna asılmıştır. Boyu {h} m olan bir yolcu, aynanın asal ekseni üzerinde aynadan {u} m uzakta duruyor. Buna göre aşağıdaki soruları cevaplayınız.",
            "At a metro station a convex mirror whose focal length has magnitude {F} m hangs at the end of the platform so that the driver can see the doors. A passenger {h} m tall stands on the principal axis of the mirror, {u} m from it. Answer the following questions.",
            "In einer U-Bahn-Station hängt am Bahnsteigende ein Wölbspiegel mit dem Brennweitenbetrag {F} m, damit die Fahrerin die Türen sehen kann. Ein {h} m großer Fahrgast steht auf der optischen Achse {u} m vor dem Spiegel. Beantworte die folgenden Fragen."),
          parts: [{}, { text: L3("Aynada yolcunun görüntüsünün boyu kaç m'dir?", "What is the height of the passenger's image in the mirror, in m?", "Wie groß ist das Bild des Fahrgasts im Spiegel, in m?") }, {}, {}],
        },
        { // k3 dağ yolu viraj aynası
          vars: { F: { values: [1.5, 2, 2.5, 3] }, u: { values: [10, 15, 20, 30] }, h: { values: [1.5, 2, 3] },
            A1: "u * F / (u + F)", A2: "h * F / (u + F)", A3: "u * F / (u + F) - u * F / (u + 2 * F)" },
          where: ["u * F / (u + F) - u * F / (u + 2 * F) >= 0.02"],
          figure: (v, f) => tumsekFig(f, v, { nesne: FC(f, "kamyonet", "van", "Transporter"), uEt: "u = " + birim(f, v.u, "m"), fEt: "|f| = " + birim(f, v.F, "m") }),
          text: L3("Görüşü kapalı bir dağ yolu virajına, odak uzaklığının büyüklüğü {F} m olan büyük bir tümsek ayna konmuştur. Yüksekliği {h} m olan bir kamyonet, aynanın asal ekseni üzerinde aynadan {u} m uzakta ilerliyor. Buna göre aşağıdaki soruları cevaplayınız.",
            "A large convex mirror whose focal length has magnitude {F} m is set up at a blind bend of a mountain road. A van {h} m high is on the principal axis of the mirror, {u} m from it. Answer the following questions.",
            "An einer unübersichtlichen Kurve einer Bergstraße steht ein großer Wölbspiegel mit dem Brennweitenbetrag {F} m. Ein {h} m hoher Transporter befindet sich auf der optischen Achse {u} m vor dem Spiegel. Beantworte die folgenden Fragen."),
        },
        { // k4 ters soru: görüntü boyunun cisim boyuna oranından uzaklık
          vars: { F: { values: [0.4, 0.5, 0.6, 0.8] }, k: { values: [4, 5, 6, 8, 10] }, h: { values: [1.5, 1.8] }, u: "F * (k - 1)",
            A1: "F * (k - 1)", A2: "F * (k - 1) / k", A3: "F * k / (k + 1) - F * (k - 1) / k" },
          where: ["F / (k * (k + 1)) >= 0.02"],
          figure: (v, f) => tumsekFig(f, v, { nesne: FC(f, "kişi", "person", "Person"), uEt: "u = ?", fEt: "|f| = " + birim(f, v.F, "m") }),
          text: L3("Bir otoparkın girişindeki tümsek aynanın odak uzaklığının büyüklüğü {F} m'dir. Asal eksen üzerinde duran bir kişinin aynadaki görüntüsünün boyu, kişinin boyunun 1/{k} katı kadardır. Buna göre aşağıdaki soruları cevaplayınız.",
            "The convex mirror at the entrance of a car park has a focal length of magnitude {F} m. A person standing on the principal axis sees an image whose height is 1/{k} of the person's height. Answer the following questions.",
            "Der Wölbspiegel an der Einfahrt eines Parkhauses hat den Brennweitenbetrag {F} m. Eine Person auf der optischen Achse hat im Spiegel ein Bild, dessen Höhe 1/{k} ihrer Körpergröße beträgt. Beantworte die folgenden Fragen."),
          parts: [
            { text: L3("Kişi aynadan kaç m uzaktadır?", "How far from the mirror, in m, is the person?", "Wie weit ist die Person vom Spiegel entfernt, in m?"),
              partial: [{ points: 1, text: L3("Büyütmeyi F / (u + F) biçiminde yazar.", "Writes the magnification as F / (u + F).", "Schreibt den Abbildungsmaßstab als F / (g + F).") }],
              solution: L3("F / (u + F) = 1/{k} → u + F = {k}·{F} → u = {A1:2} m", "F / (u + F) = 1/{k} → u + F = {k}·{F} → u = {A1:2} m", "F / (g + F) = 1/{k} → g + F = {k}·{F} → g = {A1:2} m") },
            { text: L3("Görüntü aynadan kaç m uzakta oluşur?", "How far from the mirror, in m, is the image formed?", "Wie weit vom Spiegel, in m, entsteht das Bild?"),
              partial: [], solution: L3("|v| = u / {k} = {A1:2} / {k} = {A2:3} m", "|v| = u / {k} = {A1:2} / {k} = {A2:3} m", "|b| = g / {k} = {A1:2} / {k} = {A2:3} m") },
            { text: L3("Kişi, görüntüsünün boyu kendi boyunun 1/{=k+1} katı olacak biçimde aynadan uzaklaşıyor. Görüntü kaç m yer değiştirir?", "The person moves away until the image height is 1/{=k+1} of the person's height. By how many metres does the image move?", "Die Person geht so weit zurück, bis die Bildhöhe 1/{=k+1} ihrer Größe beträgt. Um wie viele Meter verschiebt sich das Bild?"),
              solution: L3("Yeni uzaklık u' = {F}·{k} = {=F*k:2} m, |v'| = u' / {=k+1} = {=F*k/(k+1):2} m; görüntü {=F*k/(k+1):2} − {A2:3} = {A3:3} m aynadan uzaklaşır.", "New distance u' = {F}·{k} = {=F*k:2} m, |v'| = u' / {=k+1} = {=F*k/(k+1):2} m; the image moves {=F*k/(k+1):2} − {A2:3} = {A3:3} m away from the mirror.", "Neuer Abstand g' = {F}·{k} = {=F*k:2} m, |b'| = g' / {=k+1} = {=F*k/(k+1):2} m; das Bild rückt {=F*k/(k+1):2} − {A2:3} = {A3:3} m vom Spiegel weg.") },
            {}],
        },
        { // k5 kaşığın sırtı (cm ölçeği)
          vars: { F: { values: [2, 2.5, 3, 4] }, u: { values: [10, 15, 20, 25, 30] }, h: { values: [20, 22, 24] },
            A1: "u * F / (u + F)", A2: "h * F / (u + F)", A3: "u * F / (u + F) - u * F / (u + 2 * F)" },
          where: ["u * F / (u + F) - u * F / (u + 2 * F) >= 0.02"],
          figure: (v, f) => tumsekFig(f, v, { nesne: FC(f, "yüz", "face", "Gesicht"), uEt: "u = " + birim(f, v.u, "cm"), fEt: "|f| = " + birim(f, v.F, "cm") }),
          text: L3("Parlak bir çorba kaşığının sırtı, odak uzaklığının büyüklüğü {F} cm olan bir tümsek ayna gibi davranıyor. Boyu (çeneden alına) {h} cm olan bir yüz, kaşığın asal ekseni üzerinde kaşıktan {u} cm uzakta tutuluyor. Buna göre aşağıdaki soruları cevaplayınız.",
            "The back of a shiny soup spoon acts like a convex mirror whose focal length has magnitude {F} cm. A face {h} cm high (chin to forehead) is held on the spoon's principal axis, {u} cm from the spoon. Answer the following questions.",
            "Die Rückseite eines glänzenden Suppenlöffels wirkt wie ein Wölbspiegel mit dem Brennweitenbetrag {F} cm. Ein Gesicht mit {h} cm Höhe (Kinn bis Stirn) wird auf der optischen Achse {u} cm vor den Löffel gehalten. Beantworte die folgenden Fragen."),
          parts: [
            { unit: "cm", text: L3("Görüntü kaşıktan kaç cm uzakta (kaşığın arkasında) oluşur?", "How far from the spoon, in cm, is the image formed (behind the spoon)?", "Wie weit vom Löffel, in cm, entsteht das Bild (hinter dem Löffel)?"),
              solution: L3("1/v = −1/{F} − 1/{u} → |v| = u·F / (u + F) = {A1:2} cm (sanal görüntü)", "1/v = −1/{F} − 1/{u} → |v| = u·F / (u + F) = {A1:2} cm (virtual image)", "1/b = −1/{F} − 1/{u} → |b| = g·F / (g + F) = {A1:2} cm (virtuelles Bild)") },
            { unit: "cm", text: L3("Yüzün görüntüsünün boyu kaç cm'dir?", "What is the height of the image of the face, in cm?", "Wie groß ist das Bild des Gesichts, in cm?"),
              solution: L3("h' = h·|v| / u = {h}·{A1:2} / {u} = {A2:3} cm", "h' = h·|v| / u = {h}·{A1:2} / {u} = {A2:3} cm", "B = G·|b| / g = {h}·{A1:2} / {u} = {A2:3} cm") },
            { unit: "cm", text: L3("Yüz kaşığa yaklaştırılıp uzaklık yarıya indirilirse görüntü kaç cm yer değiştirir?", "If the face is brought closer so that the distance is halved, by how many centimetres does the image move?", "Wird das Gesicht näher gebracht, sodass sich der Abstand halbiert, um wie viele Zentimeter verschiebt sich das Bild?"),
              solution: L3("u' = {=u/2} cm → |v'| = {=u*F/(u+2*F):2} cm; yer değiştirme {A1:2} − {=u*F/(u+2*F):2} = {A3:3} cm", "u' = {=u/2} cm → |v'| = {=u*F/(u+2*F):2} cm; displacement {A1:2} − {=u*F/(u+2*F):2} = {A3:3} cm", "g' = {=u/2} cm → |b'| = {=u*F/(u+2*F):2} cm; Verschiebung {A1:2} − {=u*F/(u+2*F):2} = {A3:3} cm") },
            {}],
        },
      ],
    });
  }

  // >> yazili-optik-kirilma-indisi-isik-hizi
  // ---------- yazili-optik-kirilma-indisi-isik-hizi (10, orta) ----------
  // n = c / v; saydam ortamda ışığın geçiş süresi t = L·n / c; dalga boyu λ = λ₀ / n, frekans değişmez.
  // Kurgular: cam blok, fiber optik kablo, sıvı sütunu, ölçülen hızdan indis (ters), cam + su katmanı.
  {
    function blokFig(f, o) {
      const s = f.svg(340, 200), x1 = 110, x2 = o.ikiKat ? 270 : 240, Y = 100;
      if (o.ikiKat) { s.add(f.rect(x1, 40, 80, 120, "obj"), f.rect(x1 + 80, 40, 80, 120, "liq")); s.add(et(f, x1 + 40, 30, o.ad1), et(f, x1 + 120, 30, o.ad2)); }
      else if (o.ince) { s.add(f.rect(x1, Y - 12, x2 - x1, 24, "obj", 12)); s.add(et(f, (x1 + x2) / 2, Y - 26, o.ad1)); }
      else { s.add(f.rect(x1, 40, x2 - x1, 120, o.sivi ? "liq" : "obj")); s.add(et(f, (x1 + x2) / 2, 30, o.ad1)); }
      s.add(f.rect(20, Y - 9, 40, 18, "obj", 3), et(f, 40, Y + 22, FC(f, "lazer", "laser", "Laser")));
      s.add(f.arrow(60, Y, x1, Y, "acc", 7), f.line(x1, Y, x2, Y, "acc"), f.arrow(x2, Y, x2 + 50, Y, "acc", 7));
      s.add(f.dimH(x1, x2, 176, o.LEt, true));
      (o.sag || []).forEach((t, i) => s.add(f.text(334, 16 + 18 * i, t, { a: "end" })));
      return s;
    }
    QB.add({
      id: "yazili-optik-kirilma-indisi-isik-hizi", subject: "fizik", topic: "optik", grade: 10, level: 2,
      aile: "optik-kirilma-indisi-isik-hizi", type: "yazili", skills: ["hesap", "gerekce"], outcome: "FİZ.11.3.5",
      parts: [
        { kind: "number", points: 2, unit: "·10⁸ m/s", answer: "A1", decimals: 2,
          text: L3("Işığın bu ortamdaki hızı kaç ·10⁸ m/s'dir?", "What is the speed of light in this medium, in units of 10⁸ m/s?", "Wie groß ist die Lichtgeschwindigkeit in diesem Medium, in Einheiten von 10⁸ m/s?"),
          partial: [{ points: 1, text: L3("n = c / v bağıntısını yazar.", "Writes n = c / v.", "Schreibt n = c / v.") }],
          solution: L3("v = c / n = 3 / {n} = {A1:2}·10⁸ m/s", "v = c / n = 3 / {n} = {A1:2}·10⁸ m/s", "v = c / n = 3 / {n} = {A1:2}·10⁸ m/s") },
        { kind: "number", points: 2, unit: "ns", answer: "A2", decimals: 2,
          text: L3("Işık ortamı kaç nanosaniyede geçer?", "How many nanoseconds does light take to cross the medium?", "Wie viele Nanosekunden braucht das Licht durch das Medium?"),
          partial: [{ points: 1, text: L3("Uzunluğu metreye çevirir ve t = L / v yazar.", "Converts the length to metres and writes t = L / v.", "Rechnet die Länge in Meter um und schreibt t = L / v.") }],
          solution: L3("t = L / v = {=L/100} m / ({A1:2}·10⁸ m/s) = {A2:2} ns", "t = L / v = {=L/100} m / ({A1:2}·10⁸ m/s) = {A2:2} ns", "t = L / v = {=L/100} m / ({A1:2}·10⁸ m/s) = {A2:2} ns") },
        { kind: "number", points: 2, unit: "nm", answer: "A3", decimals: 0,
          text: L3("Havadaki dalga boyu {lam} nm olan lazer ışığının bu ortamdaki dalga boyu kaç nm'dir?", "Laser light has a wavelength of {lam} nm in air. What is its wavelength in this medium, in nm?", "Laserlicht hat in Luft die Wellenlänge {lam} nm. Wie groß ist seine Wellenlänge in diesem Medium, in nm?"),
          partial: [{ points: 1, text: L3("Frekansın değişmediğini kullanır.", "Uses that the frequency does not change.", "Nutzt, dass sich die Frequenz nicht ändert.") }],
          solution: L3("Frekans değişmez: λ = λ₀ / n = {lam} / {n} = {A3:0} nm", "The frequency does not change: λ = λ₀ / n = {lam} / {n} = {A3:0} nm", "Die Frequenz ändert sich nicht: λ = λ₀ / n = {lam} / {n} = {A3:0} nm") },
        { kind: "text", points: 4,
          text: L3("Işık bu ortamdan çıkıp havaya geçtiğinde frekansı, hızı ve dalga boyu nasıl değişir? Bulduğunuz sonuçları kullanarak nedenini açıklayınız.",
            "When the light leaves this medium and passes into air, how do its frequency, speed and wavelength change? Explain why, using your results.",
            "Wie ändern sich Frequenz, Geschwindigkeit und Wellenlänge des Lichts, wenn es aus diesem Medium in Luft übertritt? Begründe mit deinen Ergebnissen."),
          model: L3("Frekansı kaynak belirler; sınırda her saniye gelen dalga sayısı kadar dalga öbür ortama geçer, bu yüzden frekans değişmez. Havanın kırılma indisi (≈ 1) ortamınkinden küçük olduğundan ışık hızlanır ve yeniden yaklaşık 3·10⁸ m/s olur (ortamda {A1:2}·10⁸ m/s idi). λ = v / f ve f sabit olduğundan dalga boyu da hızla aynı oranda büyür ve {A3:0} nm'den {lam} nm'ye çıkar.",
            "The frequency is set by the source; at the boundary as many waves pass into the other medium each second as arrive, so the frequency stays the same. Air has a smaller refractive index (≈ 1) than the medium, so the light speeds up to about 3·10⁸ m/s again (it was {A1:2}·10⁸ m/s in the medium). Since λ = v / f with f constant, the wavelength grows in the same ratio, from {A3:0} nm to {lam} nm.",
            "Die Frequenz legt die Quelle fest; an der Grenze treten pro Sekunde so viele Wellen über, wie ankommen, daher bleibt die Frequenz gleich. Luft hat eine kleinere Brechzahl (≈ 1) als das Medium, das Licht wird also wieder etwa 3·10⁸ m/s schnell (im Medium waren es {A1:2}·10⁸ m/s). Wegen λ = v / f bei konstantem f wächst die Wellenlänge im selben Verhältnis, von {A3:0} nm auf {lam} nm."),
          rubric: [
            { points: 1, text: L3("Frekansın değişmediğini nedeniyle belirtir.", "States with a reason that the frequency stays the same.", "Gibt mit Begründung an, dass die Frequenz gleich bleibt.") },
            { points: 2, text: L3("Hızın arttığını kırılma indisiyle açıklar.", "Explains with the refractive index that the speed increases.", "Erklärt mit der Brechzahl, dass die Geschwindigkeit zunimmt.") },
            { points: 1, text: L3("Dalga boyunun λ = v / f ile arttığını gösterir.", "Shows with λ = v / f that the wavelength increases.", "Zeigt mit λ = v / f, dass die Wellenlänge zunimmt.") },
          ] },
      ],
      scenarios: [
        { // k1 cam blok
          vars: { n: { values: [1.25, 1.5, 1.6, 1.875] }, L: { values: [3, 6, 9, 12] }, lam: { values: [450, 532, 600, 633, 650] },
            A1: "3 / n", A2: "L * n / 30", A3: "lam / n" },
          where: [tieYok("L * n / 30", 100), tieYok("lam / n", 1)],
          figure: (v, f) => blokFig(f, { ad1: FC(f, "cam, n = ", "glass, n = ", "Glas, n = ") + f.n(v.n), LEt: "L = " + f.n(v.L) + " cm", sag: ["λ₀ = " + v.lam + " nm", "c = 3·10⁸ m/s"] }),
          text: L3("Kırılma indisi {n} olan {L} cm kalınlığındaki bir cam bloğa, havadaki dalga boyu {lam} nm olan bir lazer ışını yüzeye dik olarak gönderiliyor. Buna göre aşağıdaki soruları cevaplayınız. (Işığın havadaki hızı c = 3·10⁸ m/s, 1 ns = 10⁻⁹ s)",
            "A laser beam with a wavelength of {lam} nm in air is sent perpendicular to the surface into a glass block {L} cm thick with refractive index {n}. Answer the following questions. (Speed of light in air c = 3·10⁸ m/s, 1 ns = 10⁻⁹ s)",
            "Ein Laserstrahl mit der Wellenlänge {lam} nm in Luft trifft senkrecht auf einen {L} cm dicken Glasblock mit der Brechzahl {n}. Beantworte die folgenden Fragen. (Lichtgeschwindigkeit in Luft c = 3·10⁸ m/s, 1 ns = 10⁻⁹ s)"),
          parts: [{}, { text: L3("Işık bloğu kaç nanosaniyede geçer?", "How many nanoseconds does the light take to cross the block?", "Wie viele Nanosekunden braucht das Licht durch den Block?") }, {}, {}],
        },
        { // k2 fiber optik kablo (km, μs)
          vars: { n: { values: [1.44, 1.46, 1.5] }, L: { values: [2, 3, 6, 10] }, lam: { values: [1310, 1550] },
            A1: "3 / n", A2: "L * n * 10 / 3", A3: "lam / n" },
          where: [tieYok("L * n * 10 / 3", 100), tieYok("lam / n", 1)],
          figure: (v, f) => blokFig(f, { ince: true, ad1: FC(f, "fiber çekirdeği, n = ", "fibre core, n = ", "Faserkern, n = ") + f.n(v.n), LEt: "L = " + v.L + " km", sag: ["λ₀ = " + v.lam + " nm"] }),
          text: L3("Bir internet bağlantısında kullanılan fiber optik kablonun çekirdeği, kırılma indisi n = {n} olan bir camdır. Havadaki dalga boyu {lam} nm olan kızılötesi ışık, kablonun {L} km uzunluğundaki düz bir bölümünü eksen boyunca geçiyor. Buna göre aşağıdaki soruları cevaplayınız. (c = 3·10⁸ m/s, 1 μs = 10⁻⁶ s)",
            "The core of an optical fibre cable used for an internet connection has a refractive index of {n}. Infrared light with a wavelength of {lam} nm in air travels along the axis of a straight {L} km section of the cable. Answer the following questions. (c = 3·10⁸ m/s, 1 μs = 10⁻⁶ s)",
            "Der Kern eines Glasfaserkabels für einen Internetanschluss hat die Brechzahl {n}. Infrarotlicht mit der Wellenlänge {lam} nm in Luft läuft entlang der Achse durch ein gerades, {L} km langes Kabelstück. Beantworte die folgenden Fragen. (c = 3·10⁸ m/s, 1 μs = 10⁻⁶ s)"),
          parts: [{}, { unit: "μs", text: L3("Işık bu bölümü kaç mikrosaniyede geçer?", "How many microseconds does the light take to cross this section?", "Wie viele Mikrosekunden braucht das Licht für dieses Stück?"),
            solution: L3("t = L / v = {=L*1000} m / ({A1:2}·10⁸ m/s) = {A2:2} μs", "t = L / v = {=L*1000} m / ({A1:2}·10⁸ m/s) = {A2:2} μs", "t = L / v = {=L*1000} m / ({A1:2}·10⁸ m/s) = {A2:2} μs") }, {}, {}],
        },
        { // k3 sıvı sütunu (m, ns)
          vars: { n: { values: [1.2, 1.25, 1.36, 1.5] }, L: { values: [2, 3, 4] }, lam: { values: [520, 600, 680] },
            A1: "3 / n", A2: "L * n * 10 / 3", A3: "lam / n" },
          where: [tieYok("L * n * 10 / 3", 100), tieYok("lam / n", 1)],
          figure: (v, f) => blokFig(f, { sivi: true, ad1: FC(f, "sıvı, n = ", "liquid, n = ", "Flüssigkeit, n = ") + f.n(v.n), LEt: "L = " + v.L + " m", sag: ["λ₀ = " + v.lam + " nm"] }),
          text: L3("Bir laboratuvarda {L} m uzunluğundaki saydam bir boru, kırılma indisi {n} olan bir sıvıyla dolduruluyor. Havadaki dalga boyu {lam} nm olan bir ışık sinyali borunun ekseni boyunca sıvının bir ucundan öbür ucuna gönderiliyor. Buna göre aşağıdaki soruları cevaplayınız. (Boru duvarlarının etkisi önemsizdir; c = 3·10⁸ m/s, 1 ns = 10⁻⁹ s)",
            "In a laboratory a transparent tube {L} m long is filled with a liquid of refractive index {n}. A light signal with a wavelength of {lam} nm in air is sent along the axis of the tube from one end of the liquid to the other. Answer the following questions. (Ignore the tube walls; c = 3·10⁸ m/s, 1 ns = 10⁻⁹ s)",
            "In einem Labor wird ein {L} m langes durchsichtiges Rohr mit einer Flüssigkeit der Brechzahl {n} gefüllt. Ein Lichtsignal mit der Wellenlänge {lam} nm in Luft wird entlang der Rohrachse von einem Ende der Flüssigkeit zum anderen geschickt. Beantworte die folgenden Fragen. (Rohrwände vernachlässigen; c = 3·10⁸ m/s, 1 ns = 10⁻⁹ s)"),
          parts: [{}, { text: L3("Sinyal sıvıyı kaç nanosaniyede geçer?", "How many nanoseconds does the signal take to cross the liquid?", "Wie viele Nanosekunden braucht das Signal durch die Flüssigkeit?"),
            solution: L3("t = L / v = {L} m / ({A1:2}·10⁸ m/s) = {A2:2} ns", "t = L / v = {L} m / ({A1:2}·10⁸ m/s) = {A2:2} ns", "t = L / v = {L} m / ({A1:2}·10⁸ m/s) = {A2:2} ns") }, {}, {}],
        },
        { // k4 ters: ölçülen hızdan kırılma indisi
          vars: { v: { values: [1.25, 1.5, 1.6, 2, 2.4] }, L: { values: [2, 4, 5, 8] }, lam: { values: [480, 540, 600, 660] }, n: "3 / v",
            A1: "3 / v", A2: "L / (10 * v)", A3: "lam * v / 3" },
          where: [tieYok("L / (10 * v)", 100), tieYok("lam * v / 3", 1)],
          figure: (v, f) => blokFig(f, { ad1: FC(f, "saydam kristal", "clear crystal", "klarer Kristall"), LEt: "L = " + v.L + " cm", sag: ["v = " + f.n(v.v) + "·10⁸ m/s", "λ₀ = " + v.lam + " nm"] }),
          text: L3("Bir araştırmacı, yeni üretilen saydam bir kristalde ışığın hızını {v}·10⁸ m/s olarak ölçüyor. Kristal {L} cm kalınlığındadır ve havadaki dalga boyu {lam} nm olan bir lazerle aydınlatılıyor. Buna göre aşağıdaki soruları cevaplayınız. (c = 3·10⁸ m/s, 1 ns = 10⁻⁹ s)",
            "A researcher measures the speed of light in a newly made transparent crystal as {v}·10⁸ m/s. The crystal is {L} cm thick and is lit with a laser whose wavelength in air is {lam} nm. Answer the following questions. (c = 3·10⁸ m/s, 1 ns = 10⁻⁹ s)",
            "Eine Forscherin misst die Lichtgeschwindigkeit in einem neu hergestellten durchsichtigen Kristall zu {v}·10⁸ m/s. Der Kristall ist {L} cm dick und wird mit einem Laser beleuchtet, dessen Wellenlänge in Luft {lam} nm beträgt. Beantworte die folgenden Fragen. (c = 3·10⁸ m/s, 1 ns = 10⁻⁹ s)"),
          parts: [
            { unit: "", text: L3("Kristalin kırılma indisi kaçtır?", "What is the refractive index of the crystal?", "Wie groß ist die Brechzahl des Kristalls?"),
              solution: L3("n = c / v = 3 / {v} = {A1:2}", "n = c / v = 3 / {v} = {A1:2}", "n = c / v = 3 / {v} = {A1:2}") },
            { text: L3("Işık kristali kaç nanosaniyede geçer?", "How many nanoseconds does the light take to cross the crystal?", "Wie viele Nanosekunden braucht das Licht durch den Kristall?"),
              solution: L3("t = L / v = {=L/100} m / ({v}·10⁸ m/s) = {A2:2} ns", "t = L / v = {=L/100} m / ({v}·10⁸ m/s) = {A2:2} ns", "t = L / v = {=L/100} m / ({v}·10⁸ m/s) = {A2:2} ns") },
            { solution: L3("λ = λ₀ / n = {lam} / {A1:2} = {A3:0} nm", "λ = λ₀ / n = {lam} / {A1:2} = {A3:0} nm", "λ = λ₀ / n = {lam} / {A1:2} = {A3:0} nm") },
            { model: L3("Frekansı kaynak belirler; sınırda her saniye gelen dalga sayısı kadar dalga öbür ortama geçer, bu yüzden frekans değişmez. Havanın kırılma indisi (≈ 1) kristalinkinden ({A1:2}) küçük olduğundan ışık {v}·10⁸ m/s'den yaklaşık 3·10⁸ m/s'ye hızlanır. λ = v / f ve f sabit olduğundan dalga boyu da aynı oranda büyür ve {A3:0} nm'den {lam} nm'ye çıkar.",
                "The frequency is set by the source; at the boundary as many waves pass into the other medium each second as arrive, so the frequency stays the same. Air has a smaller refractive index (≈ 1) than the crystal ({A1:2}), so the light speeds up from {v}·10⁸ m/s to about 3·10⁸ m/s. Since λ = v / f with f constant, the wavelength grows in the same ratio, from {A3:0} nm to {lam} nm.",
                "Die Frequenz legt die Quelle fest; an der Grenze treten pro Sekunde so viele Wellen über, wie ankommen, daher bleibt die Frequenz gleich. Luft hat eine kleinere Brechzahl (≈ 1) als der Kristall ({A1:2}), das Licht wird also von {v}·10⁸ m/s auf etwa 3·10⁸ m/s schneller. Wegen λ = v / f bei konstantem f wächst die Wellenlänge im selben Verhältnis, von {A3:0} nm auf {lam} nm.") }],
        },
        { // k5 cam + su katmanı: toplam süre
          vars: { n: { values: [1.25, 1.5, 1.6, 1.875] }, L: { values: [3, 6, 9] }, L2: { values: [6, 12, 15] }, lam: { values: [450, 600, 640] },
            A1: "3 / n", A2: "(L * n + L2 * 4 / 3) / 30", A3: "lam * 3 / 4" },
          where: [tieYok("(L * n + L2 * 4 / 3) / 30", 100), tieYok("lam * 3 / 4", 1)],
          figure: (v, f) => blokFig(f, { ikiKat: true, ad1: FC(f, "cam, n = ", "glass, n = ", "Glas, n = ") + f.n(v.n), ad2: FC(f, "su, n = 4/3", "water, n = 4/3", "Wasser, n = 4/3"), LEt: f.n(v.L) + " cm + " + f.n(v.L2) + " cm", sag: ["λ₀ = " + v.lam + " nm"] }),
          text: L3("Bir akvaryumun {L} cm kalınlığındaki cam duvarının kırılma indisi n = {n} olarak verilmiştir; camın arkasında {L2} cm kalınlığında su (n = 4/3) vardır. Havadaki dalga boyu {lam} nm olan bir lazer ışını cama dik olarak gönderiliyor ve önce camı, sonra suyu geçiyor. Buna göre aşağıdaki soruları cevaplayınız. (c = 3·10⁸ m/s, 1 ns = 10⁻⁹ s)",
            "The glass wall of an aquarium, {L} cm thick, has a refractive index of {n}; behind the glass there is a {L2} cm layer of water (n = 4/3). A laser beam with a wavelength of {lam} nm in air is sent perpendicular to the glass and crosses first the glass, then the water. Answer the following questions. (c = 3·10⁸ m/s, 1 ns = 10⁻⁹ s)",
            "Die {L} cm dicke Glaswand eines Aquariums hat die Brechzahl {n}; hinter dem Glas liegt eine {L2} cm dicke Wasserschicht (n = 4/3). Ein Laserstrahl mit der Wellenlänge {lam} nm in Luft trifft senkrecht auf das Glas und durchquert erst das Glas, dann das Wasser. Beantworte die folgenden Fragen. (c = 3·10⁸ m/s, 1 ns = 10⁻⁹ s)"),
          parts: [
            { text: L3("Işığın camdaki hızı kaç ·10⁸ m/s'dir?", "What is the speed of light in the glass, in units of 10⁸ m/s?", "Wie groß ist die Lichtgeschwindigkeit im Glas, in Einheiten von 10⁸ m/s?") },
            { text: L3("Işık cam ve su katmanını toplam kaç nanosaniyede geçer?", "How many nanoseconds in total does the light take to cross the glass and the water layer?", "Wie viele Nanosekunden braucht das Licht insgesamt durch Glas und Wasserschicht?"),
              partial: [{ points: 1, text: L3("Her katmandaki süreyi ayrı bulur.", "Finds the time in each layer separately.", "Bestimmt die Zeit in jeder Schicht getrennt.") }],
              solution: L3("t = (L₁·n₁ + L₂·n₂) / c = ({=L/100}·{n} + {=L2/100}·4/3) / (3·10⁸) = {A2:2} ns", "t = (L₁·n₁ + L₂·n₂) / c = ({=L/100}·{n} + {=L2/100}·4/3) / (3·10⁸) = {A2:2} ns", "t = (L₁·n₁ + L₂·n₂) / c = ({=L/100}·{n} + {=L2/100}·4/3) / (3·10⁸) = {A2:2} ns") },
            { text: L3("Lazer ışığının sudaki dalga boyu kaç nm'dir?", "What is the wavelength of the laser light in the water, in nm?", "Wie groß ist die Wellenlänge des Laserlichts im Wasser, in nm?"),
              solution: L3("Frekans değişmez: λ = λ₀ / n = {lam} / (4/3) = {A3:0} nm", "The frequency does not change: λ = λ₀ / n = {lam} / (4/3) = {A3:0} nm", "Die Frequenz ändert sich nicht: λ = λ₀ / n = {lam} / (4/3) = {A3:0} nm") },
            { text: L3("Işık sudan çıkıp havaya geçtiğinde frekansı, hızı ve dalga boyu nasıl değişir? Bulduğunuz sonuçları kullanarak nedenini açıklayınız.", "When the light leaves the water and passes into air, how do its frequency, speed and wavelength change? Explain why, using your results.", "Wie ändern sich Frequenz, Geschwindigkeit und Wellenlänge des Lichts, wenn es aus dem Wasser in Luft übertritt? Begründe mit deinen Ergebnissen."),
              model: L3("Frekansı kaynak belirler; sınırda her saniye gelen dalga sayısı kadar dalga öbür ortama geçer, bu yüzden frekans değişmez. Havanın kırılma indisi (≈ 1) suyunkinden (4/3) küçük olduğundan ışık 2,25·10⁸ m/s'den yaklaşık 3·10⁸ m/s'ye hızlanır. λ = v / f ve f sabit olduğundan dalga boyu da aynı oranda büyür ve {A3:0} nm'den {lam} nm'ye çıkar.",
                "The frequency is set by the source; at the boundary as many waves pass into the other medium each second as arrive, so the frequency stays the same. Air has a smaller refractive index (≈ 1) than water (4/3), so the light speeds up from 2.25·10⁸ m/s to about 3·10⁸ m/s. Since λ = v / f with f constant, the wavelength grows in the same ratio, from {A3:0} nm to {lam} nm.",
                "Die Frequenz legt die Quelle fest; an der Grenze treten pro Sekunde so viele Wellen über, wie ankommen, daher bleibt die Frequenz gleich. Luft hat eine kleinere Brechzahl (≈ 1) als Wasser (4/3), das Licht wird also von 2,25·10⁸ m/s auf etwa 3·10⁸ m/s schneller. Wegen λ = v / f bei konstantem f wächst die Wellenlänge im selben Verhältnis, von {A3:0} nm auf {lam} nm.") }],
        },
      ],
    });
  }
})();
