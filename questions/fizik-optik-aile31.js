// FİZİK · optik (Maarif 11 / eski 10. sınıf, kolay) — aile-31 (#48): ışığın yol-süre hesabı (c = 3·10⁸ m/s),
// nokta kaynaktan gölge büyüklüğü (benzer üçgenler) ve merceğin gücü (diyoptri).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile31.js) yeniden hesaplar.
(function () {
  "use strict";
  const T0 = QB.templates.length;
  const { X, FC } = QB.ORTAK;
  const isI = (e, k = 0) => `abs((${e}) * ${Math.pow(10, k)} - round((${e}) * ${Math.pow(10, k)})) < 0.000001`;

  // ---------- 1) fiz10-optik-isik-sure-mesafe-kolay: t = x / v ----------
  QB.add({
    id: "fiz10-optik-isik-sure-mesafe-kolay", subject: "fizik", topic: "optik", grade: 10, level: 1,
    aile: "optik-isik-sure", outcome: "FİZ.11.3.5", beceri: ["FBAB7"], decimals: 0, unit: "s",
    scenarios: [
      { // k1 Güneş → gezegen
        vars: { d: { values: [6, 9, 15, 24, 30] } },
        answer: "d * 100 / 3", distractors: ["d * 10 / 3", "d * 1000 / 3", "d / 3", "d * 300"],
        figure: (v, f) => {
          const s = f.svg(380, 140);
          s.add(f.gezegen(50, 50, 24, "", { yildiz: true }), f.gezegen(330, 50, 10, ""), f.arrow(90, 50, 312, 50, "acc", 8), f.text(50, 94, FC(f, "Güneş", "Sun", "Sonne"), { cls: "mut", halo: true }), f.text(330, 74, FC(f, "gezegen", "planet", "Planet"), { cls: "mut", halo: true }),
            f.dimH(50, 330, 112, "d = " + FC(f, f.n(v.d * 10) + " milyon km", f.n(v.d * 10) + " million km", f.n(v.d * 10) + " Mio. km"), true, true));
          return s;
        },
        text: X((w) => w("Işığın boşluktaki sürati 3·10⁸ m/s'dir. Güneş'ten {d}·10¹⁰ m uzaklıktaki bir gezegene Güneş ışığı kaç saniyede ulaşır?",
          "The speed of light in vacuum is 3·10⁸ m/s. In how many seconds does sunlight reach a planet {d}·10¹⁰ m away from the Sun?",
          "Die Lichtgeschwindigkeit im Vakuum beträgt 3·10⁸ m/s. In wie vielen Sekunden erreicht das Sonnenlicht einen Planeten, der {d}·10¹⁰ m von der Sonne entfernt ist?")),
        steps: X((w) => [
          w("Işık boşlukta sabit sürati ile yol alır: t = x / c.", "Light travels at constant speed in vacuum: t = x / c.", "Licht legt im Vakuum mit konstanter Geschwindigkeit den Weg zurück: t = x / c."),
          w("t = {d}·10¹⁰ / (3·10⁸) = {=d*100/3:0} s.", "t = {d}·10¹⁰ / (3·10⁸) = {=d*100/3:0} s.", "t = {d}·10¹⁰ / (3·10⁸) = {=d*100/3:0} s.")]),
      },
      { // k2 Ay'a lazer yankısı (gidiş-dönüş)
        decimals: 1,
        vars: { d: { values: [3.6, 3.9, 4.05] } },
        answer: "2 * d / 3", distractors: ["d / 3", "4 * d / 3", "3 * d / 2", "3 * d"],
        figure: (v, f) => {
          const s = f.svg(380, 130);
          s.add(f.gezegen(50, 56, 30, ""), f.gezegen(330, 56, 9, ""), f.arrow(90, 46, 312, 46, "acc", 8), f.arrow(312, 66, 90, 66, "ghost", 8), f.text(50, 100, FC(f, "Dünya", "Earth", "Erde"), { cls: "mut", halo: true }), f.text(330, 78, FC(f, "yansıtıcı", "reflector", "Reflektor"), { cls: "mut", halo: true }),
            f.dimH(60, 330, 118, "d = " + f.n(v.d) + " · 10⁸ m", true, true));
          return s;
        },
        text: X((w) => w("Dünya'dan Ay yüzeyindeki bir yansıtıcıya gönderilen lazer atışı yansıtıcıdan geri dönüyor. Dünya ile yansıtıcı arasındaki uzaklık {d}·10⁸ m ve ışığın sürati 3·10⁸ m/s olduğuna göre atış gönderildikten kaç saniye sonra geri gelir?",
          "A laser pulse sent from Earth to a reflector on the Moon's surface returns from the reflector. If the distance between Earth and the reflector is {d}·10⁸ m and the speed of light is 3·10⁸ m/s, how many seconds after it is sent does the pulse return?",
          "Ein von der Erde zu einem Reflektor auf der Mondoberfläche gesendeter Laserpuls kehrt vom Reflektor zurück. Der Abstand zwischen Erde und Reflektor beträgt {d}·10⁸ m, die Lichtgeschwindigkeit 3·10⁸ m/s. Wie viele Sekunden nach dem Senden kommt der Puls zurück?")),
        steps: X((w) => [
          w("Işık gidiş ve dönüşte toplam 2d yol alır: x = 2 · {d}·10⁸ m.", "The light travels a total of 2d, there and back: x = 2 · {d}·10⁸ m.", "Das Licht legt hin und zurück insgesamt 2d zurück: x = 2 · {d}·10⁸ m."),
          w("t = x / c = 2 · {d}·10⁸ / (3·10⁸) = {=2*d/3:1} s.", "t = x / c = 2 · {d}·10⁸ / (3·10⁸) = {=2*d/3:1} s.", "t = x / c = 2 · {d}·10⁸ / (3·10⁸) = {=2*d/3:1} s.")]),
      },
      { // k3 optik fiber: önce hız, sonra süre
        unit: "ms", decimals: 1,
        vars: { L: { values: [100, 200, 500, 1000] } },
        answer: "L * 0.005", distractors: ["L / 300", "L * 0.05", "L * 0.0005", "L * 0.0075"],
        figure: (v, f) => {
          const s = f.svg(380, 135);
          s.add(f.curve([[30, 80], [110, 36], [200, 84], [290, 40], [350, 70]], "ln thick"), f.arrow(30, 80, 60, 64, "acc", 7), f.text(190, 20, FC(f, "cam fiber, n = 1,5", "glass fibre, n = 1.5", "Glasfaser, n = 1,5"), { cls: "mut", halo: true }),
            f.dimH(30, 350, 104, "L = " + f.n(v.L) + " km", true, true));
          return s;
        },
        text: X((w) => w("Işığın boşluktaki sürati 3·10⁸ m/s'dir. Kırılma indisi 1,5 olan camdan yapılmış {L} km uzunluğundaki düz bir optik fiberin bir ucundan giren ışık, diğer ucuna kaç milisaniyede ulaşır?",
          "The speed of light in vacuum is 3·10⁸ m/s. In how many milliseconds does light entering one end of a straight optical fibre of refractive index 1.5 and length {L} km reach the other end?",
          "Die Lichtgeschwindigkeit im Vakuum beträgt 3·10⁸ m/s. In wie vielen Millisekunden erreicht Licht, das an einem Ende einer geraden Glasfaser mit der Brechzahl 1,5 und {L} km Länge eintritt, das andere Ende?")),
        steps: X((w) => [
          w("Camdaki sürat v = c/n = 3·10⁸/1,5 = 2·10⁸ m/s.", "The speed in the glass is v = c/n = 3·10⁸/1.5 = 2·10⁸ m/s.", "Die Geschwindigkeit im Glas ist v = c/n = 3·10⁸/1,5 = 2·10⁸ m/s."),
          w("t = L / v = {=L*1000:0} / (2·10⁸) = {=L*0.000005:6} s = {=L*0.005:1} ms.", "t = L / v = {=L*1000:0} / (2·10⁸) = {=L*0.000005:6} s = {=L*0.005:1} ms.", "t = L / v = {=L*1000:0} / (2·10⁸) = {=L*0.000005:6} s = {=L*0.005:1} ms.")]),
      },
      { // k4 uydu → yer istasyonu gecikmesi
        unit: "ms", decimals: 1,
        vars: { h: { values: [400, 800, 1200, 20200, 36000] } },
        answer: "h / 300", distractors: ["h / 3", "h / 30", "h / 3000", "2 * h / 300"],
        figure: (v, f) => {
          const s = f.svg(380, 170), yg = 148, dist = 28 + 40 * Math.log10(v.h / 400), ys = yg - dist - 6;
          s.add(f.gezegen(190, yg + 200, 200, ""), f.uydu(190, ys, ""), f.arrow(190, ys + 14, 190, yg - 4, "acc", 8), f.dot(190, yg, 3), f.text(262, ys, FC(f, "uydu", "satellite", "Satellit"), { a: "start", cls: "mut", halo: true }),
            f.dimV(130, ys, yg, "h = " + f.n(v.h) + " km", true, true), f.text(262, yg - 6, FC(f, "yer istasyonu", "ground station", "Bodenstation"), { a: "start", cls: "mut", halo: true }));
          return s;
        },
        text: X((w) => w("Yerden {h} km yükseklikteki bir uydu, kendisinin tam altındaki yer istasyonuna radyo sinyali gönderiyor. Radyo dalgaları da ışık hızı olan 3·10⁸ m/s ile gittiğine göre sinyal istasyona kaç milisaniyede ulaşır?",
          "A satellite {h} km above the ground sends a radio signal to the ground station directly below it. Radio waves also travel at the speed of light, 3·10⁸ m/s. In how many milliseconds does the signal reach the station?",
          "Ein Satellit in {h} km Höhe sendet ein Funksignal an die Bodenstation direkt unter ihm. Auch Radiowellen bewegen sich mit Lichtgeschwindigkeit, 3·10⁸ m/s. In wie vielen Millisekunden erreicht das Signal die Station?")),
        steps: X((w) => [
          w("Yol x = {h} km = {=h*1000:0} m.", "Distance x = {h} km = {=h*1000:0} m.", "Strecke x = {h} km = {=h*1000:0} m."),
          w("t = x / c = {=h*1000:0} / (3·10⁸) = {=h/300000:5} s = {=h/300:1} ms.", "t = x / c = {=h*1000:0} / (3·10⁸) = {=h/300000:5} s = {=h/300:1} ms.", "t = x / c = {=h*1000:0} / (3·10⁸) = {=h/300000:5} s = {=h/300:1} ms.")]),
      },
      { // k5 Dünya çevresini dolanma sayısı
        unit: "kez", decimals: 0,
        vars: { t: { values: [0.4, 0.8, 1.2, 2] } },
        answer: "7.5 * t", distractors: ["75 * t", "0.75 * t", "3 * t", "15 * t"],
        figure: (v, f) => {
          const s = f.svg(380, 150);
          s.add(f.gezegen(190, 76, 42, ""), f.yorunge(190, 76, 62), f.arrow(190, 12, 232, 16, "acc", 8), f.text(190, 80, FC(f, "Dünya", "Earth", "Erde"), { halo: true }),
            f.text(290, 40, FC(f, "çevre: 4·10⁷ m", "circumference: 4·10⁷ m", "Umfang: 4·10⁷ m"), { a: "start", cls: "mut", halo: true }), f.text(290, 62, "Δt = " + f.n(v.t) + " s", { a: "start", cls: "b", halo: true }));
          return s;
        },
        text: X((w) => w("Çevresi yaklaşık 4·10⁷ m olan Dünya'nın çevresini ışık ışınının dolandığını düşünelim. Işığın sürati 3·10⁸ m/s olduğuna göre ışık {t} s'de Dünya'nın çevresini kaç kez dolanır?",
          "Imagine a ray of light going around the Earth, whose circumference is about 4·10⁷ m. With the speed of light 3·10⁸ m/s, how many times does the light go around the Earth in {t} s?",
          "Stellen wir uns einen Lichtstrahl vor, der die Erde mit einem Umfang von etwa 4·10⁷ m umrundet. Wie oft umrundet das Licht die Erde in {t} s bei einer Lichtgeschwindigkeit von 3·10⁸ m/s?")),
        steps: X((w) => [
          w("Işığın {t} s'de aldığı yol x = c·t = 3·10⁸ · {t} = {=300000000*t:0} m.", "The distance light covers in {t} s is x = c·t = 3·10⁸ · {t} = {=300000000*t:0} m.", "Der Weg des Lichts in {t} s ist x = c·t = 3·10⁸ · {t} = {=300000000*t:0} m."),
          w("Dolanma sayısı = x / çevre = {=300000000*t:0} / (4·10⁷) = {=7.5*t:0}.", "Number of trips = x / circumference = {=300000000*t:0} / (4·10⁷) = {=7.5*t:0}.", "Anzahl der Umrundungen = x / Umfang = {=300000000*t:0} / (4·10⁷) = {=7.5*t:0}.")]),
      },
    ],
  });

  // ---------- 2) fiz10-optik-golge-nokta-kaynak-kolay: benzer üçgenler, gölge büyüklüğü ----------
  // yatay: kaynak S solda, engel (boy h) kaynaktan a, perde kaynaktan D uzakta. dik: lamba üstte, levha, zemin.
  const golgeFig = (f, o) => {
    const s = f.svg(380, 200), dik = !!o.dik, sc = Math.min(260 / o.D, 70 / ((o.h / 2) * (o.D / o.a)));
    const ax = dik ? 0 : 1;
    if (!dik) {
      const xs = 40, ya = 84, xa = xs + o.a * sc, xd = xs + o.D * sc, hh = (o.h / 2) * sc, gh = hh * o.D / o.a;
      s.add(f.line(xd, ya - 90, xd, ya + 90, "screen"), f.line(xs, ya, xd, ya, "thin"), f.line(xs, ya, xd, ya - gh, "dash"), f.line(xs, ya, xd, ya + gh, "dash"),
        f.rect(xa - 3, ya - hh, 6, 2 * hh, "obj"), f.line(xd, ya - gh, xd, ya + gh, "acc"), f.circle(xs, ya, 5, "obj"), f.text(xs, ya - 14, "S", { cls: "b", halo: true }),
        f.dimH(xs, xa, 156, o.aEt, true, true), f.dimH(xs, xd, 180, o.DEt, true, true), f.dimV(xa + 14, ya - hh, ya + hh, "", false), f.text(xa + 6, ya + hh + 14, o.hEt, { cls: "mut", halo: true }),
        f.text(xd - 8, Math.max(12, ya - gh - 12), FC(f, "gölge = ?", "shadow = ?", "Schatten = ?"), { a: "end", cls: "b", halo: true }));
    } else {
      const ys = 18, xc = 150, ya = ys + o.a * sc * 0.55, yd = ys + o.D * sc * 0.55, k = 0.55, hh = (o.h / 2) * sc, gh = hh * o.D / o.a;
      s.add(f.line(xc - 130, yd, xc + 130, yd, "ln thick"), f.line(xc, ys, xc, yd, "thin"), f.line(xc, ys, xc - gh, yd, "dash"), f.line(xc, ys, xc + gh, yd, "dash"),
        f.rect(xc - hh, ya - 3, 2 * hh, 6, "obj"), f.line(xc - gh, yd, xc + gh, yd, "acc"), f.circle(xc, ys, 5, "obj"), f.text(xc + 14, ys, "S", { cls: "b", halo: true }),
        f.dimV(xc - 150 + 20, ys, ya, o.aEt, true, true), f.dimV(xc + 160, ys, yd, o.DEt, false, true), f.dimH(xc - hh, xc + hh, ya + 16, "", true), f.text(xc + hh + 22, ya + 14, o.hEt, { a: "start", cls: "mut", halo: true }),
        f.text(xc + gh + 6, yd - 12, FC(f, "gölge = ?", "shadow = ?", "Schatten = ?"), { a: "start", cls: "b", halo: true }), f.text(xc - 128, yd + 12, FC(f, "zemin", "floor", "Boden"), { a: "start", cls: "mut", halo: true }));
    }
    return s;
  };
  QB.add({
    id: "fiz10-optik-golge-nokta-kaynak-kolay", subject: "fizik", topic: "optik", grade: 10, level: 1,
    aile: "optik-golge-nokta", outcome: "FİZ.11.3.1", beceri: ["FBAB8"], decimals: 0, unit: "cm",
    scenarios: [
      { // k1 el feneri + karton disk, perdede gölge çapı
        vars: { d: { values: [4, 6, 8, 10] }, a: { values: [20, 30, 40] }, D: { values: [60, 90, 120] } },
        where: ["D > a", isI("d * D / a")],
        answer: "d * D / a", distractors: ["d * a / D", "d * (D - a) / a", "d + D - a", "d * D / (D - a)"],
        figure: (v, f) => golgeFig(f, { a: v.a, D: v.D, h: v.d, aEt: "a = " + f.n(v.a) + " cm", DEt: "D = " + f.n(v.D) + " cm", hEt: "d = " + f.n(v.d) + " cm" }),
        text: X((w) => w("Noktasal sayılabilecek küçük bir el feneri ile çapı {d} cm olan dairesel bir karton disk, fenerden {a} cm uzağa disk ışınlara dik olacak biçimde tutuluyor. Fenerden {D} cm uzaktaki bir perdede oluşan dairesel gölgenin çapı kaç cm'dir?",
          "A small torch that can be treated as a point source illuminates a circular cardboard disk of diameter {d} cm held {a} cm from the torch, perpendicular to the rays. What is the diameter of the circular shadow on a screen {D} cm from the torch, in cm?",
          "Eine kleine, als punktförmig geltende Taschenlampe beleuchtet eine kreisförmige Pappscheibe mit {d} cm Durchmesser, die senkrecht zu den Strahlen {a} cm von der Lampe entfernt gehalten wird. Welchen Durchmesser hat der kreisförmige Schatten auf einem Schirm in {D} cm Entfernung von der Lampe, in cm?")),
        steps: X((w) => [
          w("Işık doğrusal yayıldığından kaynak–disk ve kaynak–perde üçgenleri benzerdir: gölge çapı / disk çapı = D / a.", "Light travels in straight lines, so the source–disk and source–screen triangles are similar: shadow diameter / disk diameter = D / a.", "Licht breitet sich geradlinig aus, die Dreiecke Quelle–Scheibe und Quelle–Schirm sind ähnlich: Schattendurchmesser / Scheibendurchmesser = D / a."),
          w("Gölge çapı = {d} · {D} / {a} = {=d*D/a:0} cm.", "Shadow diameter = {d} · {D} / {a} = {=d*D/a:0} cm.", "Schattendurchmesser = {d} · {D} / {a} = {=d*D/a:0} cm.")]),
      },
      { // k2 projektör + el
        vars: { h: { values: [15, 20, 25] }, a: { values: [40, 50, 60] }, D: { values: [150, 200, 300] } },
        where: ["D > a", isI("h * D / a")],
        answer: "h * D / a", distractors: ["h * a / D", "h * (D - a) / a", "h + D - a", "h * D / (D - a)"],
        figure: (v, f) => golgeFig(f, { a: v.a, D: v.D, h: v.h, aEt: "a = " + f.n(v.a) + " cm", DEt: "D = " + f.n(v.D) + " cm", hEt: "h = " + f.n(v.h) + " cm" }),
        text: X((w) => w("Bir projektörün küçük ampulünden {a} cm uzakta, ışığa dik duran elin dik boyu {h} cm'dir. Ampulden {D} cm uzaktaki duvarda elin gölgesinin boyu kaç cm olur? (Ampul nokta kaynak sayılacak.)",
          "A hand, {h} cm tall, is held upright {a} cm from the small bulb of a projector, perpendicular to the light. How tall is the hand's shadow on a wall {D} cm from the bulb, in cm? (Treat the bulb as a point source.)",
          "Eine {h} cm hohe Hand wird {a} cm von der kleinen Lampe eines Projektors entfernt aufrecht und senkrecht zum Licht gehalten. Wie hoch ist der Schatten der Hand auf einer Wand in {D} cm Entfernung von der Lampe, in cm? (Die Lampe gilt als punktförmig.)")),
        steps: X((w) => [
          w("Benzer üçgenlerden gölge boyu / el boyu = D / a.", "From similar triangles shadow height / hand height = D / a.", "Aus ähnlichen Dreiecken: Schattenhöhe / Handhöhe = D / a."),
          w("Gölge boyu = {h} · {D} / {a} = {=h*D/a:0} cm.", "Shadow height = {h} · {D} / {a} = {=h*D/a:0} cm.", "Schatten höhe = {h} · {D} / {a} = {=h*D/a:0} cm.")]),
      },
      { // k3 gölge oyunu: metre cinsinden
        unit: "m", decimals: 1,
        vars: { s: { min: 1, max: 5 }, a: "pick(s, 1, 1, 1.5, 2, 2)", D: "pick(s, 3, 4, 3, 6, 5)", h: { values: [0.3, 0.4, 0.5] } },
        where: [isI("h * D / a", 1)],
        answer: "h * D / a", distractors: ["h * a / D", "h * (D - a) / a", "h + D - a", "h * D / (D - a)"],
        figure: (v, f) => golgeFig(f, { a: v.a, D: v.D, h: v.h, aEt: "a = " + f.n(v.a) + " m", DEt: "D = " + f.n(v.D) + " m", hEt: "h = " + f.n(v.h) + " m" }),
        text: X((w) => w("Bir gölge oyununda küçük bir lamba ile perde arasındaki uzaklık {D} m'dir. Boyu {h} m olan bir karton silüet lambadan {a} m uzakta, perdeye paralel tutulmaktadır. Silüetin perdedeki gölgesinin boyu kaç m'dir? (Lamba nokta kaynak sayılacak.)",
          "In a shadow-play the distance between a small lamp and the screen is {D} m. A cardboard silhouette {h} m tall is held parallel to the screen, {a} m from the lamp. How tall is the silhouette's shadow on the screen, in m? (Treat the lamp as a point source.)",
          "In einem Schattenspiel beträgt der Abstand zwischen einer kleinen Lampe und dem Schirm {D} m. Eine {h} m hohe Pappsilhouette wird parallel zum Schirm {a} m von der Lampe entfernt gehalten. Wie hoch ist ihr Schatten auf dem Schirm, in m? (Die Lampe gilt als punktförmig.)")),
        steps: X((w) => [
          w("Kaynak–silüet ve kaynak–perde üçgenleri benzerdir: gölge / silüet = D / a.", "The source–silhouette and source–screen triangles are similar: shadow / silhouette = D / a.", "Die Dreiecke Quelle–Silhouette und Quelle–Schirm sind ähnlich: Schatten / Silhouette = D / a."),
          w("Gölge boyu = {h} · {D} / {a} = {=h*D/a:1} m.", "Shadow height = {h} · {D} / {a} = {=h*D/a:1} m.", "Schatten höhe = {h} · {D} / {a} = {=h*D/a:1} m.")]),
      },
      { // k4 tavan lambası, yatay levha, zemin
        vars: { l: { values: [20, 30, 40] }, a: { values: [60, 80, 120] }, D: { values: [240, 300] } },
        where: [isI("l * D / a")],
        answer: "l * D / a", distractors: ["l * a / D", "l * (D - a) / a", "l + D - a", "l * D / (D - a)"],
        figure: (v, f) => golgeFig(f, { dik: true, a: v.a, D: v.D, h: v.l, aEt: "a = " + f.n(v.a) + " cm", DEt: "D = " + f.n(v.D) + " cm", hEt: "l = " + f.n(v.l) + " cm" }),
        text: X((w) => w("Tavandan sarkan küçük bir lambanın tam altında, lambadan {a} cm aşağıda, kenarı {l} cm olan kare bir levha yatay tutuluyor. Zemin lambadan {D} cm aşağıdadır. Levhanın zemindeki gölgesinin bir kenarı kaç cm'dir? (Lamba nokta kaynak sayılacak.)",
          "A square plate with side length {l} cm is held horizontally directly beneath a small lamp hanging from the ceiling, {a} cm below the lamp. The floor is {D} cm below the lamp. What is the side length of the plate's shadow on the floor, in cm? (Treat the lamp as a point source.)",
          "Direkt unter einer kleinen, von der Decke hängenden Lampe wird eine quadratische Platte mit {l} cm Seitenlänge waagerecht {a} cm unterhalb der Lampe gehalten. Der Boden liegt {D} cm unterhalb der Lampe. Wie lang ist eine Seite des Plattenschattens auf dem Boden, in cm? (Die Lampe gilt als punktförmig.)")),
        steps: X((w) => [
          w("Işınlar lambadan yayıldığı için gölge, levhanın D/a oranında büyütülmüşüdür (benzer üçgenler).", "The rays spread from the lamp, so the shadow is an enlargement of the plate by the factor D/a (similar triangles).", "Da sich die Strahlen von der Lampe ausbreiten, ist der Schatten eine Vergrößerung der Platte um den Faktor D/a (ähnliche Dreiecke)."),
          w("Gölgenin kenarı = {l} · {D} / {a} = {=l*D/a:0} cm.", "Side of the shadow = {l} · {D} / {a} = {=l*D/a:0} cm.", "Seite des Schattens = {l} · {D} / {a} = {=l*D/a:0} cm.")]),
      },
      { // k5 kare pano: gölge alanı
        unit: "cm²", decimals: 0,
        vars: { e: { values: [10, 15, 20] }, a: { values: [20, 30] }, k: { values: [2, 3, 4] }, D: "k * a" },
        answer: "e * k * e * k", distractors: ["e * e * k", "e * k", "e * e", "e * k * e * k * k"],
        figure: (v, f) => golgeFig(f, { a: v.a, D: v.D, h: v.e, aEt: "a = " + f.n(v.a) + " cm", DEt: "D = " + f.n(v.D) + " cm", hEt: "e = " + f.n(v.e) + " cm" }),
        text: X((w) => w("Kenarı {e} cm olan kare biçimli bir pano, nokta kaynak sayılan bir projektör ampulünden {a} cm uzakta ışınlara dik tutuluyor. Ampulden {D} cm uzaktaki perdede oluşan karesel gölgenin alanı kaç cm²'dir?",
          "A square board with side length {e} cm is held perpendicular to the rays {a} cm from a projector bulb treated as a point source. What is the area of the square shadow on a screen {D} cm from the bulb, in cm²?",
          "Eine quadratische Tafel mit {e} cm Seitenlänge wird senkrecht zu den Strahlen {a} cm von einer als punktförmig geltenden Projektorlampe entfernt gehalten. Wie groß ist die Fläche des quadratischen Schattens auf einem Schirm in {D} cm Entfernung von der Lampe, in cm²?")),
        steps: X((w) => [
          w("Gölgenin kenarı, panonun kenarının D/a = {k} katıdır: {e} · {k} = {=e*k:0} cm.", "The side of the shadow is D/a = {k} times the side of the board: {e} · {k} = {=e*k:0} cm.", "Die Seite des Schattens ist D/a = {k}-mal so lang wie die der Tafel: {e} · {k} = {=e*k:0} cm."),
          w("Alan = ({=e*k:0})² = {=e*k*e*k:0} cm².", "Area = ({=e*k:0})² = {=e*k*e*k:0} cm².", "Fläche = ({=e*k:0})² = {=e*k*e*k:0} cm².")]),
      },
    ],
  });

  // ---------- 3) fiz10-optik-mercek-guc-diyoptri-kolay: P = 1/f (f metre) ----------
  // ince mercek + asal eksen + F ve F′; conv: yakınsak. px: F′ uzaklığı (piksel)
  const mercekFig = (f, o) => {
    const s = f.svg(380, 190), Ay = 108, Vx = 190, H = 56, d = o.conv ? 1 : -1, fp = o.px;
    s.add(f.line(14, Ay, 366, Ay, "thin"), f.line(Vx, Ay - H, Vx, Ay + H, "ln thick"));
    for (const sy of [-1, 1]) s.add(f.polyline([[Vx - 6, Ay + sy * (H - d * 8)], [Vx, Ay + sy * H], [Vx + 6, Ay + sy * (H - d * 8)]]));
    for (const sx of [-1, 1]) s.add(f.circle(Vx + sx * fp, Ay, 2.5, "dot"), f.text(Vx + sx * fp, Ay + 14, sx < 0 ? "F" : "F′", { cls: "b", halo: true }));
    for (const yy of [-30, 30]) {
      s.add(f.line(20, Ay + yy, Vx, Ay + yy, "ln"));
      if (o.conv) { const ex = Vx + fp * 1.8, ey = Ay + yy * (1 - 1.8); s.add(f.line(Vx, Ay + yy, ex, ey, "ln")); }
      else { const ex = Vx + fp * 1.8, ey = Ay + yy * (1 + 1.8); s.add(f.line(Vx, Ay + yy, Math.min(ex, 360), Ay + yy * (1 + Math.min(fp * 1.8, 170) / fp), "ln"), f.line(Vx, Ay + yy, Vx - fp, Ay, "ghost")); }
    }
    (o.et || []).forEach((t, i) => s.add(f.text(14, 14 + i * 16, t, { a: "start", cls: i ? "mut" : "b", halo: true })));
    return s;
  };
  QB.add({
    id: "fiz10-optik-mercek-guc-diyoptri-kolay", subject: "fizik", topic: "optik", grade: 10, level: 1,
    aile: "optik-mercek-guc", outcome: "FİZ.11.3.9", beceri: ["KB2.7"], decimals: 1, unit: "D",
    scenarios: [
      { // k1 okuma gözlüğü: yakınsak, f → P
        vars: { f: { values: [20, 25, 40, 50, 100] } },
        answer: "100 / f", distractors: ["f / 100", "f", "1 / f", "10 / f"],
        figure: (v, f) => mercekFig(f, { conv: true, px: 1.2 * v.f, et: [FC(f, "yakınsak mercek (okuma gözlüğü)", "converging lens (reading glasses)", "Sammellinse (Lesebrille)"), "f = " + f.n(v.f) + " cm"] }),
        text: X((w) => w("Odak uzaklığı {f} cm olan ince kenarlı bir okuma gözlüğü merceğinin gücü kaç diyoptri (D)'dir?",
          "What is the power, in dioptres (D), of a thin-edged reading-glasses lens of focal length {f} cm?",
          "Wie groß ist die Brechkraft in Dioptrien (D) einer Lesebrillenlinse (dünner Rand) mit der Brennweite {f} cm?")),
        steps: X((w) => [
          w("Mercek gücü P = 1/f olup f metre cinsinden alınır: f = {f} cm = {=f/100:2} m.", "Lens power is P = 1/f with f in metres: f = {f} cm = {=f/100:2} m.", "Die Brechkraft ist P = 1/f mit f in Metern: f = {f} cm = {=f/100:2} m."),
          w("P = 1 / {=f/100:2} = {=100/f:1} D.", "P = 1 / {=f/100:2} = {=100/f:1} D.", "P = 1 / {=f/100:2} = {=100/f:1} D.")]),
      },
      { // k2 miyop gözlüğü: ıraksak, P işaretli
        vars: { f: { values: [25, 40, 50, 100, 200] } },
        answer: "-100 / f", distractors: ["100 / f", "-f / 100", "f / 100", "-10 / f"],
        figure: (v, f) => mercekFig(f, { conv: false, px: Math.min(130, 0.9 * v.f + 10), et: [FC(f, "ıraksak mercek (miyop gözlüğü)", "diverging lens (short-sight glasses)", "Zerstreuungslinse (Kurzsichtigenbrille)"), "|f| = " + f.n(v.f) + " cm"] }),
        text: X((w) => w("Odak uzaklığının büyüklüğü {f} cm olan ıraksak (kenarları kalın) bir miyop gözlüğü merceğinin gücü kaç diyoptridir? (Işık demetini dağıtan merceğin odak uzaklığı ve gücü eksi işaretle yazılır.)",
          "What is the power, in dioptres, of a diverging (thick-edged) short-sight glasses lens whose focal length has a magnitude of {f} cm? (For a lens that spreads out light, the focal length and the power are written with a minus sign.)",
          "Wie groß ist die Brechkraft in Dioptrien einer zerstreuenden (dicker Rand) Kurzsichtigenbrillenlinse, deren Brennweite den Betrag {f} cm hat? (Bei einer Linse, die Licht streut, werden Brennweite und Brechkraft mit Minuszeichen angegeben.)")),
        steps: X((w) => [
          w("Iraksak mercekte f = −{f} cm = −{=f/100:2} m (eksi işaretli).", "For a diverging lens f = −{f} cm = −{=f/100:2} m (negative).", "Bei einer Zerstreuungslinse ist f = −{f} cm = −{=f/100:2} m (negativ)."),
          w("P = 1/f = 1 / (−{=f/100:2}) = {=-100/f:1} D.", "P = 1/f = 1 / (−{=f/100:2}) = {=-100/f:1} D.", "P = 1/f = 1 / (−{=f/100:2}) = {=-100/f:1} D.")]),
      },
      { // k3 kamera objektifi: P verilir, f aranır
        unit: "cm", decimals: 1,
        vars: { P: { values: [2, 2.5, 4, 5, 10, 20] } },
        answer: "100 / P", distractors: ["P / 100", "P * 100", "1 / P", "10 / P"],
        figure: (v, f) => mercekFig(f, { conv: true, px: Math.min(130, 260 / v.P), et: [FC(f, "kamera merceği (yakınsak)", "camera lens (converging)", "Kameralinse (Sammellinse)"), "P = +" + f.n(v.P) + " D"] }),
        text: X((w) => w("Gücü +{P} D olan ince kenarlı bir kamera merceğinin odak uzaklığı kaç cm'dir?",
          "What is the focal length, in cm, of a thin-edged camera lens of power +{P} D?",
          "Wie groß ist die Brennweite in cm einer Kameralinse (dünner Rand) mit der Brechkraft +{P} D?")),
        steps: X((w) => [
          w("P = 1/f olduğundan f = 1/P = 1 / {P} = {=1/P:3} m.", "Since P = 1/f, f = 1/P = 1 / {P} = {=1/P:3} m.", "Wegen P = 1/f ist f = 1/P = 1 / {P} = {=1/P:3} m."),
          w("f = {=100/P:1} cm.", "f = {=100/P:1} cm.", "f = {=100/P:1} cm.")]),
      },
      { // k4 yapışık iki mercek: güçler toplanır
        vars: { f1: { values: [20, 25, 50] }, f2: { values: [50, 100, -100, -200] } },
        answer: "100 / f1 + 100 / f2", distractors: ["100 / (f1 + f2)", "100 / f1 - 100 / f2", "(100 / f1 + 100 / f2) / 2", "f1 + f2", "100 / f1 * 100 / f2"],
        figure: (v, f) => {
          const s = f.svg(380, 160), Ay = 86, x1 = 172, x2 = 208, H = 48;
          s.add(f.line(14, Ay, 366, Ay, "thin"));
          [[x1, 1], [x2, v.f2 > 0 ? 1 : -1]].forEach(([x, d]) => { s.add(f.line(x, Ay - H, x, Ay + H, "ln thick")); for (const sy of [-1, 1]) s.add(f.polyline([[x - 6, Ay + sy * (H - d * 8)], [x, Ay + sy * H], [x + 6, Ay + sy * (H - d * 8)]])); });
          s.add(f.text(x1 - 8, Ay - H - 14, "f₁ = " + f.n(v.f1) + " cm", { a: "end", halo: true }), f.text(x2 + 8, Ay - H - 14, "f₂ = " + f.n(v.f2) + " cm", { a: "start", halo: true }),
            f.text(190, 150, FC(f, "birbirine yapışık iki ince mercek", "two thin lenses in contact", "zwei dünne Linsen in Kontakt"), { cls: "mut", halo: true }));
          return s;
        },
        text: X((w) => w("Birbirine yapışık iki ince mercekten birincisinin odak uzaklığı {f1} cm, ikincisinin odak uzaklığı {f2} cm'dir (eksi işaret ıraksak mercek demektir). Bu mercek sisteminin toplam gücü kaç diyoptridir?",
          "Of two thin lenses in contact, the first has a focal length of {f1} cm and the second {f2} cm (a minus sign means a diverging lens). What is the total power of this lens system, in dioptres?",
          "Von zwei dünnen, sich berührenden Linsen hat die erste die Brennweite {f1} cm und die zweite {f2} cm (ein Minuszeichen bedeutet eine Zerstreuungslinse). Wie groß ist die Gesamtbrechkraft dieses Linsensystems in Dioptrien?")),
        steps: X((w) => [
          w("Yapışık merceklerin güçleri toplanır: P<sub>1</sub> = 100/{f1} = {=100/f1:1} D, P<sub>2</sub> = 100/({f2}) = {=100/f2:1} D.", "The powers of lenses in contact add: P<sub>1</sub> = 100/{f1} = {=100/f1:1} D, P<sub>2</sub> = 100/({f2}) = {=100/f2:1} D.", "Die Brechkräfte sich berührender Linsen addieren sich: P<sub>1</sub> = 100/{f1} = {=100/f1:1} D, P<sub>2</sub> = 100/({f2}) = {=100/f2:1} D."),
          w("P = P<sub>1</sub> + P<sub>2</sub> = {=100/f1:1} + ({=100/f2:1}) = {=100/f1+100/f2:1} D.", "P = P<sub>1</sub> + P<sub>2</sub> = {=100/f1:1} + ({=100/f2:1}) = {=100/f1+100/f2:1} D.", "P = P<sub>1</sub> + P<sub>2</sub> = {=100/f1:1} + ({=100/f2:1}) = {=100/f1+100/f2:1} D.")]),
      },
      { // k5 gözlük numarası → ıraksak odak büyüklüğü
        unit: "cm", decimals: 0,
        vars: { P: { values: [1, 1.25, 2, 2.5, 4] } },
        answer: "100 / P", distractors: ["P * 100", "P / 100", "10 / P", "200 / P"],
        figure: (v, f) => mercekFig(f, { conv: false, px: Math.min(130, 260 / v.P), et: [FC(f, "miyop gözlüğü merceği (ıraksak)", "short-sight lens (diverging)", "Kurzsichtigenlinse (zerstreuend)"), "P = −" + f.n(v.P) + " D"] }),
        text: X((w) => w("Bir miyop gözlüğünün ıraksak merceğinin gücü −{P} D'dir. Bu merceğin odak uzaklığının büyüklüğü kaç cm'dir?",
          "The diverging lens of a pair of short-sight glasses has a power of −{P} D. What is the magnitude of this lens's focal length, in cm?",
          "Die zerstreuende Linse einer Kurzsichtigenbrille hat die Brechkraft −{P} D. Wie groß ist der Betrag der Brennweite dieser Linse in cm?")),
        steps: X((w) => [
          w("P = 1/f → |f| = 1/|P| = 1 / {P} = {=1/P:3} m.", "P = 1/f → |f| = 1/|P| = 1 / {P} = {=1/P:3} m.", "P = 1/f → |f| = 1/|P| = 1 / {P} = {=1/P:3} m."),
          w("|f| = {=100/P:0} cm (odak noktası merceğin ışık geldiği yanındadır, sanaldır).", "|f| = {=100/P:0} cm (the focal point is on the incoming-light side of the lens and is virtual).", "|f| = {=100/P:0} cm (der Brennpunkt liegt auf der Lichteinfallsseite der Linse und ist virtuell).")]),
      },
    ],
  });

  QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
})();
