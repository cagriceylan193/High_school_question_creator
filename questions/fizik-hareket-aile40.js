// FİZİK · hareket (9. sınıf, kolay) — aile-40 (#70): farklı yollarda yer değiştirme, durgun kaynakta yankı ve
// ses ile uzaklık ölçme, hareketli zemin/ortam üzerinde yere göre sürat (hızların toplanması).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile40.js) yeniden hesaplar.
(function () {
  "use strict";
  const T0 = QB.templates.length;
  const { X, FC } = QB.ORTAK;
  const isInt = (e, k = 0) => `abs((${e}) * ${Math.pow(10, k)} - round((${e}) * ${Math.pow(10, k)})) < 0.000001`;
  const dist = (exprs, k = 0) => { const f = Math.pow(10, k), out = []; for (let i = 0; i < exprs.length; i++) for (let j = i + 1; j < exprs.length; j++) out.push(`round(${f} * (${exprs[i]})) != round(${f} * (${exprs[j]}))`); return out; };
  const S5 = { min: 1, max: 5 };
  const lbl = (f, x, y, s, a) => f.text(x, y, s, { size: 12, halo: true, a: a || "middle" });
  const kuzey = (f, x, y) => f.arrow(x, y + 22, x, y) + f.text(x, y - 9, FC(f, "K", "N", "N"), { size: 12, cls: "b", halo: true });

  // ---------- 1) fiz9-hareket-yer-degistirme-geometri-kolay: yol ≠ yer değiştirme (farklı yörüngeler) ----------
  QB.add({
    id: "fiz9-hareket-yer-degistirme-geometri-kolay", subject: "fizik", topic: "hareket", grade: 9, level: 1,
    aile: "hareket-yer-degistirme-geometri", outcome: "FİZ.9.2.6", beceri: ["FBAB10"],
    unit: "m", decimals: 0,
    scenarios: [
      { // k1 okul bahçesinde L biçimli yürüyüş: dik iki yol
        vars: { s: S5, a: "pick(s, 30, 60, 45, 90, 120)", b: "pick(s, 40, 80, 60, 120, 50)", d: "sqrt(a * a + b * b)" },
        where: dist(["d", "a + b", "(a + b) / 2", "max(a, b)", "abs(a - b)"]),
        answer: "d", distractors: ["a + b", "(a + b) / 2", "max(a, b)", "abs(a - b)"],
        figure: (v, f) => {
          const k = 140 / Math.max(v.a, v.b), x0 = 50, y0 = 175, x1 = x0 + v.a * k, y1 = y0 - v.b * k;
          const s = f.svg(320, 205);
          s.add(f.arrow(x0, y0, x1, y0, "ln thick"), f.arrow(x1, y0, x1, y1, "ln thick"), f.dashed(x0, y0, x1, y1), f.dot(x0, y0, 4), f.dot(x1, y1, 4),
            lbl(f, x0 - 10, y0 - 10, "A", "end"), lbl(f, x1 + 10, y1, "B", "start"),
            lbl(f, (x0 + x1) / 2, y0 + 16, f.$("a") + " m"), lbl(f, x1 + 10, (y0 + y1) / 2, f.$("b") + " m", "start"), kuzey(f, 290, 24));
          return s;
        },
        text: X((w) => w("Bir öğrenci okul bahçesinde A noktasından başlayarak önce doğuya doğru {a} m, ardından kuzeye doğru {b} m yürüyüp B noktasında duruyor. Öğrencinin A'dan B'ye yer değiştirmesinin büyüklüğü kaç m'dir?",
          "In the schoolyard a student starts at point A, walks {a} m east and then {b} m north, and stops at point B. What is the magnitude of the student's displacement from A to B, in m?",
          "Auf dem Schulhof startet eine Schülerin in A, geht {a} m nach Osten und dann {b} m nach Norden und bleibt in B stehen. Wie groß ist der Betrag ihrer Verschiebung von A nach B in m?")),
        steps: X((w) => [
          w("Yer değiştirme, ilk konumdan son konuma çizilen doğru parçasıdır; izlenen yolun uzunluğu ({=a+b} m) değildir.", "Displacement is the straight segment from the initial to the final position, not the length of the path ({=a+b} m).", "Die Verschiebung ist die Strecke vom Anfangs- zum Endpunkt, nicht die Länge des Weges ({=a+b} m)."),
          w("İki yol dik olduğundan |Δx| = √({a}² + {b}²) = √{=a*a+b*b} = {d} m.", "The two legs are perpendicular, so |Δx| = √({a}² + {b}²) = √{=a*a+b*b} = {d} m.", "Die Teilstrecken stehen senkrecht: |Δx| = √({a}² + {b}²) = √{=a*a+b*b} = {d} m.")]),
      },
      { // k2 koşu pistinde yarım tur: yer değiştirme = çap
        vars: { r: { values: [22, 26, 28, 32, 36] }, d: "2 * r" },
        where: dist(["d", "3 * r", "r", "6 * r", "1.5 * r"]),
        answer: "d", distractors: ["3 * r", "r", "6 * r", "1.5 * r"],
        figure: (v, f) => {
          const R = 2.2 * v.r, cx = 160, cy = 150, s = f.svg(320, 190);
          const P = (a) => [cx + R * Math.cos(a), cy - R * Math.sin(a)], p1 = P(0.42), p2 = P(0.3);
          s.add(f.path(`M${cx - R},${cy} A${R},${R} 0 0 1 ${cx + R},${cy}`, "ln thick"), f.arrow(p1[0], p1[1], p2[0], p2[1], "ln", 10),
            f.dot(cx - R, cy, 4), f.dot(cx + R, cy, 4), f.dot(cx, cy, 3), f.line(cx, cy, cx + R * 0.5, cy - R * 0.866, "thin"),
            lbl(f, cx - R, cy + 16, "A"), lbl(f, cx + R, cy + 16, "B"), lbl(f, cx, cy + 16, "O"),
            lbl(f, cx + R * 0.5 + 8, cy - R * 0.866 - 10, "r = " + f.$("r") + " m", "start"));
          return s;
        },
        text: X((w) => w("Yarım çember biçimli bir koşu yolunun yarıçapı {r} m'dir. Bir koşucu yolun A ucundan başlayıp yol boyunca koşarak öbür uçtaki B noktasına varıyor. Koşucunun A'dan B'ye yer değiştirmesinin büyüklüğü kaç m'dir? (π = 3)",
          "A running path shaped like a semicircle has a radius of {r} m. A runner starts at end A and runs along the path to point B at the other end. What is the magnitude of the runner's displacement from A to B, in m? (π = 3)",
          "Ein halbkreisförmiger Laufweg hat den Radius {r} m. Ein Läufer startet am Ende A und läuft den Weg entlang bis zum anderen Ende B. Wie groß ist der Betrag seiner Verschiebung von A nach B in m? (π = 3)")),
        steps: X((w) => [
          w("Koşucunun aldığı yol yarım çember: π·r = 3·{r} = {=3*r} m. Yer değiştirme ise A ile B arasındaki doğru parçasıdır.", "The path length is a semicircle: π·r = 3·{r} = {=3*r} m. The displacement is the straight segment from A to B.", "Der Weg ist ein Halbkreis: π·r = 3·{r} = {=3*r} m. Die Verschiebung ist die Strecke von A nach B."),
          w("A ve B çemberin çapının uçlarıdır: |Δx| = 2r = 2·{r} = {d} m.", "A and B are the ends of a diameter: |Δx| = 2r = 2·{r} = {d} m.", "A und B sind die Enden eines Durchmessers: |Δx| = 2r = 2·{r} = {d} m.")]),
      },
      { // k3 asansör: çıkıp kısmen inme (düşey, geri dönüşlü)
        vars: { n1: { values: [8, 9, 10, 12] }, n2: { values: [2, 3, 4, 5] }, h: { values: [3, 4] }, d: "n2 * h" },
        where: dist(["d", "(2 * n1 - n2) * h", "n1 * h", "(n1 - n2) * h", "(n1 + n2) * h"]),
        answer: "d", distractors: ["(2 * n1 - n2) * h", "n1 * h", "(n1 - n2) * h", "(n1 + n2) * h"],
        figure: (v, f) => {
          const fp = 9 + v.h, yb = 190, s = f.svg(320, 205), top = yb - (v.n1 + 1) * fp, Y = (n) => yb - n * fp;
          s.add(f.rect(110, top, 80, yb - top, "ln"), f.line(80, yb, 230, yb, "ln"));
          for (let n = 1; n <= v.n1; n++) s.add(f.line(110, Y(n), 190, Y(n), "thin"));
          s.add(f.simge("lift", 135, Y(v.n2) - fp / 2), f.arrow(204, Y(0) - 2, 204, Y(v.n1) + 2, "ln"), f.arrow(222, Y(v.n1) + 2, 222, Y(v.n2) - 2, "ln"),
            lbl(f, 104, Y(0) - fp / 2, "0", "end"), lbl(f, 104, Y(v.n2) - fp / 2, f.$("n2"), "end"), lbl(f, 104, Y(v.n1) - fp / 2, f.$("n1"), "end"),
            f.dimV(250, Y(1), Y(0), "h = " + f.$("h") + " m"), f.text(60, top + 6, FC(f, "kat", "floor", "Stock"), { size: 11, cls: "mut", halo: true }));
          return s;
        },
        text: X((w) => w("Bir binanın zemin katında (0. kat) asansöre binen bir kişi önce {n1}. kata çıkıyor, sonra aynı asansörle {n2}. kata inip asansörden çıkıyor. Katlar arası yükseklik {h} m olduğuna göre kişinin zemin kattan son bulunduğu kata yer değiştirmesinin büyüklüğü kaç m'dir?",
          "A person gets into a lift on the ground floor (floor 0) of a building, rides up to floor {n1}, then rides the same lift down to floor {n2} and gets out. The height between floors is {h} m. What is the magnitude of the person's displacement from the ground floor to the final floor, in m?",
          "Eine Person steigt im Erdgeschoss (Stock 0) eines Gebäudes in einen Aufzug, fährt in den {n1}. Stock, dann mit demselben Aufzug in den {n2}. Stock hinunter und steigt aus. Die Höhe zwischen den Stockwerken beträgt {h} m. Wie groß ist der Betrag der Verschiebung vom Erdgeschoss bis zum letzten Stockwerk in m?")),
        steps: X((w) => [
          w("Yer değiştirme yalnız ilk ve son konuma bağlıdır: ilk konum 0. kat, son konum {n2}. kat. (Alınan yol {=(2*n1-n2)*h} m olurdu.)", "Displacement depends only on the first and last positions: floor 0 and floor {n2}. (The distance travelled would be {=(2*n1-n2)*h} m.)", "Die Verschiebung hängt nur von Anfangs- und Endlage ab: Stock 0 und Stock {n2}. (Der zurückgelegte Weg wäre {=(2*n1-n2)*h} m.)"),
          w("|Δx| = {n2}·{h} = {d} m.", "|Δx| = {n2}·{h} = {d} m.", "|Δx| = {n2}·{h} = {d} m.")]),
      },
      { // k4 şehirde basamaklı (Z biçimli) bisiklet rotası
        vars: { s: S5, a: "pick(s, 200, 400, 300, 500, 700)", b: "pick(s, 400, 800, 1200, 600, 500)", c: "pick(s, 100, 200, 600, 300, 500)", d: "sqrt((a + c) * (a + c) + b * b)" },
        where: dist(["d", "a + b + c", "sqrt(a * a + b * b) + c", "a + c", "b + c"]),
        answer: "d", distractors: ["a + b + c", "sqrt(a * a + b * b) + c", "a + c", "b + c"],
        figure: (v, f) => {
          const k = Math.min(210 / (v.a + v.c), 140 / v.b), x0 = 40, y0 = 180, x1 = x0 + v.a * k, y1 = y0 - v.b * k, x2 = x1 + v.c * k;
          const s = f.svg(320, 210);
          s.add(f.arrow(x0, y0, x1, y0, "ln thick"), f.arrow(x1, y0, x1, y1, "ln thick"), f.arrow(x1, y1, x2, y1, "ln thick"), f.dashed(x0, y0, x2, y1),
            f.dot(x0, y0, 4), f.dot(x2, y1, 4), lbl(f, x0 - 8, y0 - 10, "A", "end"), lbl(f, x2 + 8, y1 + 12, "B", "start"),
            lbl(f, (x0 + x1) / 2, y0 + 16, f.$("a") + " m"), lbl(f, x1 + 8, y0 - (y0 - y1) * v.a / (v.a + v.c) * 0.45, f.$("b") + " m", "start"), lbl(f, (x1 + x2) / 2, y1 - 14, f.$("c") + " m"),
            kuzey(f, 296, 150));
          return s;
        },
        text: X((w) => w("Bir bisikletli, dik kesişen sokakları olan bir mahallede A noktasından çıkıp önce doğuya {a} m, sonra kuzeye {b} m, en sonunda yine doğuya {c} m gidiyor ve B noktasında duruyor. Bisikletlinin A'dan B'ye yer değiştirmesinin büyüklüğü kaç m'dir?",
          "In a neighbourhood with streets crossing at right angles, a cyclist leaves point A and rides {a} m east, then {b} m north, and finally {c} m east again, stopping at point B. What is the magnitude of the cyclist's displacement from A to B, in m?",
          "In einem Viertel mit rechtwinklig kreuzenden Straßen fährt ein Radfahrer von A aus {a} m nach Osten, dann {b} m nach Norden und zuletzt nochmals {c} m nach Osten und hält in B. Wie groß ist der Betrag seiner Verschiebung von A nach B in m?")),
        steps: X((w) => [
          w("Doğu yönündeki iki parça toplanır: {a} + {c} = {=a+c} m doğu; kuzeye {b} m.", "Add the two eastward parts: {a} + {c} = {=a+c} m east; {b} m north.", "Die beiden Ostanteile addieren: {a} + {c} = {=a+c} m Ost; {b} m Nord."),
          w("|Δx| = √({=a+c}² + {b}²) = {d} m. (Alınan yol {=a+b+c} m'dir.)", "|Δx| = √({=a+c}² + {b}²) = {d} m. (The distance travelled is {=a+b+c} m.)", "|Δx| = √({=a+c}² + {b}²) = {d} m. (Der zurückgelegte Weg beträgt {=a+b+c} m.)")]),
      },
      { // k5 dönme dolapta çeyrek tur: kiriş
        decimals: 1,
        vars: { r: { values: [8, 10, 12, 15, 20, 25] }, d: "1.4 * r" },
        where: dist(["d", "1.5 * r", "2 * r", "r", "3 * r"], 1),
        answer: "d", distractors: ["1.5 * r", "2 * r", "r", "3 * r"],
        figure: (v, f) => {
          const R = 4 * v.r, cx = 150, cy = 115, yg = cy + R + 26, s = f.svg(320, 250);
          s.add(f.circle(cx, cy, R, "thin"), f.line(cx, cy, cx - 1.1 * R, yg, "ln"), f.line(cx, cy, cx + 1.1 * R, yg, "ln"), f.line(cx - 1.2 * R, yg, cx + 1.2 * R, yg, "ln"),
            f.path(`M${cx},${cy + R} A${R},${R} 0 0 0 ${cx + R},${cy}`, "ln thick"), f.dot(cx, cy + R, 5), f.dot(cx + R, cy, 5), f.dot(cx, cy, 3),
            f.line(cx, cy, cx - R * 0.707, cy - R * 0.707, "thin"),
            lbl(f, cx + 8, cy + R + 9, "K", "start"), lbl(f, cx + R + 10, cy, "L", "start"),
            lbl(f, cx - R * 0.707 - 6, cy - R * 0.707 - 10, "r = " + f.$("r") + " m", "end"));
          return s;
        },
        text: X((w) => w("Yarıçapı {r} m olan bir dönme dolabın en alttaki K kabini, dolap çeyrek tur döndüğünde şekildeki L konumuna geliyor. Kabinin K'den L'ye yer değiştirmesinin büyüklüğü kaç m'dir? (π = 3, √2 = 1,4)",
          "On a Ferris wheel of radius {r} m, cabin K at the bottom reaches position L shown when the wheel turns a quarter turn. What is the magnitude of the cabin's displacement from K to L, in m? (π = 3, √2 = 1.4)",
          "Bei einem Riesenrad mit Radius {r} m gelangt die unterste Kabine K nach einer Vierteldrehung in die gezeigte Lage L. Wie groß ist der Betrag ihrer Verschiebung von K nach L in m? (π = 3, √2 = 1,4)")),
        steps: X((w) => [
          w("Kabin çeyrek çember yayı üzerinde {=1.5*r} m yol alır (2πr/4); yer değiştirme ise K'den L'ye çizilen doğru parçasıdır.", "The cabin travels {=1.5*r} m along a quarter circle (2πr/4); the displacement is the straight segment from K to L.", "Die Kabine legt auf dem Viertelkreis {=1.5*r} m zurück (2πr/4); die Verschiebung ist die Strecke von K nach L."),
          w("K ve L merkeze r uzaklıkta ve merkezde 90° açı yapar: |Δx| = √(r² + r²) = r·√2 = {r}·1,4 = {d} m.", "K and L are r from the centre and make 90° there: |Δx| = √(r² + r²) = r·√2 = {r}·1.4 = {d} m.", "K und L sind r vom Mittelpunkt entfernt und bilden dort 90°: |Δx| = √(r² + r²) = r·√2 = {r}·1,4 = {d} m.")]),
      },
    ],
  });

  // ---------- 2) fiz9-hareket-yanki-uzaklik-kolay: durgun kaynakta yankı / ses ile uzaklık ----------
  QB.add({
    id: "fiz9-hareket-yanki-uzaklik-kolay", subject: "fizik", topic: "hareket", grade: 9, level: 1,
    aile: "hareket-hareketli-yanki", outcome: "FİZ.9.2.6", beceri: ["FBAB10"],
    unit: "m", decimals: 0,
    scenarios: [
      { // k1 dağcı kayalığa bağırıyor
        vars: { t: { values: [1.5, 2, 2.5, 3, 4] }, d: "170 * t" },
        where: dist(["d", "340 * t", "340 / t", "680 * t", "170 / t"]),
        answer: "d", distractors: ["340 * t", "340 / t", "680 * t", "170 / t"],
        figure: (v, f) => {
          const xw = 70 + 0.28 * v.d, s = f.svg(320, 190);
          s.add(f.ground(20, 310, 150), f.kisi(60, 150, 46, 1), f.nesne("rock", xw, 40, 300 - xw + 10, 110),
            f.arrow(78, 100, xw - 4, 100, "dash", 8), f.arrow(xw - 4, 116, 78, 116, "dash", 8),
            f.dimH(60, xw, 172, "d = ?", true), lbl(f, (60 + xw) / 2, 82, "t = " + f.$("t") + " s"),
            f.text(xw + 20, 28, FC(f, "kayalık", "cliff", "Felswand"), { size: 11, cls: "mut", halo: true }));
          return s;
        },
        text: X((w) => w("Bir vadide duran bir dağcı karşısındaki dik kayalığa doğru bağırıyor ve sesinin yankısını {t} s sonra duyuyor. Dağcı kayalıktan kaç m uzaktadır? (Havada sesin sürati 340 m/s)",
          "A climber standing in a valley shouts towards a steep cliff opposite and hears the echo {t} s later. How far from the cliff is the climber, in m? (Speed of sound in air 340 m/s)",
          "Eine Bergsteigerin steht in einem Tal, ruft gegen eine steile Felswand gegenüber und hört das Echo {t} s später. Wie weit ist sie von der Felswand entfernt, in m? (Schallgeschwindigkeit in Luft 340 m/s)")),
        steps: X((w) => [
          w("Ses {t} s içinde kayalığa gidip geri döner: aldığı yol 2d = 340·{t} = {=340*t} m.", "In {t} s the sound goes to the cliff and back: its path is 2d = 340·{t} = {=340*t} m.", "In {t} s läuft der Schall zur Wand und zurück: Weg 2d = 340·{t} = {=340*t} m."),
          w("d = {=340*t} / 2 = {d} m.", "d = {=340*t} / 2 = {d} m.", "d = {=340*t} / 2 = {d} m.")]),
      },
      { // k2 gemi sonarı: deniz derinliği
        vars: { t: { values: [0.2, 0.4, 0.6, 0.8, 1.2, 2] }, d: "750 * t" },
        where: dist(["d", "1500 * t", "170 * t", "1500 / t", "3000 * t"]),
        answer: "d", distractors: ["1500 * t", "170 * t", "1500 / t", "3000 * t"],
        figure: (v, f) => {
          const yf = 70 + 0.07 * v.d, s = f.svg(320, 200);
          s.add(f.wave(20, 52, 40, 3, 280), f.simge("boat", 110, 38), f.ground(20, 300, yf),
            f.arrow(104, 66, 104, yf - 4, "dash", 8), f.arrow(118, yf - 4, 118, 66, "dash", 8),
            f.dimV(200, 52, yf, "d = ?"), lbl(f, 250, 24, "t = " + f.$("t") + " s"),
            f.text(270, yf - 12, FC(f, "deniz tabanı", "sea floor", "Meeresgrund"), { size: 11, cls: "mut", halo: true }));
          return s;
        },
        text: X((w) => w("Bir araştırma gemisinin sonar cihazı deniz tabanına doğru ses gönderiyor; tabandan yansıyan ses {t} s sonra cihaza geri dönüyor. Bu noktada denizin derinliği kaç m'dir? (Suda sesin sürati 1500 m/s)",
          "The sonar of a research ship sends sound down towards the sea floor; the sound reflected from the floor returns to the device {t} s later. How deep is the sea at this point, in m? (Speed of sound in water 1500 m/s)",
          "Das Sonar eines Forschungsschiffs sendet Schall zum Meeresgrund; der reflektierte Schall kommt nach {t} s zum Gerät zurück. Wie tief ist das Meer an dieser Stelle, in m? (Schallgeschwindigkeit in Wasser 1500 m/s)")),
        steps: X((w) => [
          w("Ses suda yayılır; {t} s'de tabana gidip döner: 2d = 1500·{t} = {=1500*t} m.", "The sound travels in water; in {t} s it goes to the floor and back: 2d = 1500·{t} = {=1500*t} m.", "Der Schall läuft im Wasser; in {t} s zum Grund und zurück: 2d = 1500·{t} = {=1500*t} m."),
          w("d = {=1500*t} / 2 = {d} m. (Havadaki ses sürati kullanılmaz.)", "d = {=1500*t} / 2 = {d} m. (The speed of sound in air is not used.)", "d = {=1500*t} / 2 = {d} m. (Die Schallgeschwindigkeit in Luft gilt hier nicht.)")]),
      },
      { // k3 park sensörü: arka tampon–duvar uzaklığı (cm, ms)
        unit: "cm",
        vars: { t: { values: [2, 4, 5, 6, 8, 10] }, d: "17 * t" },
        where: dist(["d", "34 * t", "1.7 * t", "170 * t", "340 / t"]),
        answer: "d", distractors: ["34 * t", "1.7 * t", "170 * t", "340 / t"],
        figure: (v, f) => {
          const xw = 150 + 0.9 * v.d, s = f.svg(320, 160);
          s.add(f.ground(20, 300, 120), f.car(40, 118, 100), f.duvar(Math.min(xw, 300), 40, 120, 1),
            f.arrow(144, 96, Math.min(xw, 300) - 3, 96, "dash", 7), f.arrow(Math.min(xw, 300) - 3, 108, 144, 108, "dash", 7),
            f.dimH(140, Math.min(xw, 300), 138, "d = ?", true), lbl(f, 90, 50, FC(f, "sensör: t = ", "sensor: t = ", "Sensor: t = ") + f.$("t") + " ms"));
          return s;
        },
        text: X((w) => w("Geri geri park eden bir otomobilin arka tamponundaki ultrasonik sensör duvara ses dalgası gönderiyor; duvardan yansıyan dalga {t} ms (milisaniye) sonra sensöre dönüyor. Tampon ile duvar arasındaki uzaklık kaç cm'dir? (Havada sesin sürati 340 m/s, 1 ms = 0,001 s)",
          "A car is reversing into a parking space. The ultrasonic sensor on its rear bumper sends a sound wave to the wall, and the reflected wave returns {t} ms (milliseconds) later. How far is the bumper from the wall, in cm? (Speed of sound in air 340 m/s, 1 ms = 0.001 s)",
          "Ein Auto parkt rückwärts ein. Der Ultraschallsensor an der hinteren Stoßstange sendet eine Schallwelle zur Wand; die reflektierte Welle kommt nach {t} ms (Millisekunden) zurück. Wie weit ist die Stoßstange von der Wand entfernt, in cm? (Schallgeschwindigkeit in Luft 340 m/s, 1 ms = 0,001 s)")),
        steps: X((w) => [
          w("t = {t} ms = {=t/1000:3} s. Sesin gidip dönüşte aldığı yol: 2d = 340·{=t/1000:3} = {=0.34*t:2} m.", "t = {t} ms = {=t/1000:3} s. The sound's round-trip path: 2d = 340·{=t/1000:3} = {=0.34*t:2} m.", "t = {t} ms = {=t/1000:3} s. Weg hin und zurück: 2d = 340·{=t/1000:3} = {=0.34*t:2} m."),
          w("d = {=0.17*t:2} m = {d} cm.", "d = {=0.17*t:2} m = {d} cm.", "d = {=0.17*t:2} m = {d} cm.")]),
      },
      { // k4 maden kuyusu: yankı süresi (ters soru)
        unit: "s", decimals: 1,
        vars: { d: { values: [34, 51, 68, 85, 102, 136] }, t: "2 * d / 340" },
        where: dist(["t", "d / 340", "340 / d", "4 * d / 340", "d / 34"], 1),
        answer: "t", distractors: ["d / 340", "340 / d", "4 * d / 340", "d / 34"],
        figure: (v, f) => {
          const yb = 50 + 1.0 * v.d, s = f.svg(320, 200);
          s.add(f.ground(20, 130, 50), f.ground(170, 300, 50), f.line(130, 50, 130, yb, "ln thick"), f.line(170, 50, 170, yb, "ln thick"), f.line(130, yb, 170, yb, "ln thick"),
            f.kisi(110, 50, 40, 1), f.arrow(144, 56, 144, yb - 4, "dash", 7), f.arrow(156, yb - 4, 156, 56, "dash", 7),
            f.dimV(200, 50, yb, "d = " + f.$("d") + " m"), lbl(f, 250, 24, "t = ?"));
          return s;
        },
        text: X((w) => w("Derinliği {d} m olan dikey bir maden kuyusunun ağzında duran bir işçi kuyunun dibine doğru sesleniyor. Ses, kuyunun düz tabanından yansıyor. İşçi sesinin yankısını kaç saniye sonra duyar? (Havada sesin sürati 340 m/s)",
          "A worker standing at the top of a vertical mine shaft {d} m deep calls down towards the bottom. The sound is reflected from the flat bottom. After how many seconds does the worker hear the echo? (Speed of sound in air 340 m/s)",
          "Ein Arbeiter steht am Rand eines {d} m tiefen senkrechten Bergwerkschachts und ruft nach unten. Der Schall wird vom ebenen Boden reflektiert. Nach wie vielen Sekunden hört er das Echo? (Schallgeschwindigkeit in Luft 340 m/s)")),
        steps: X((w) => [
          w("Ses kuyunun dibine gidip geri döner: aldığı yol 2·{d} = {=2*d} m.", "The sound goes to the bottom and back: path 2·{d} = {=2*d} m.", "Der Schall läuft zum Boden und zurück: Weg 2·{d} = {=2*d} m."),
          w("t = yol / sürat = {=2*d} / 340 = {t} s.", "t = path / speed = {=2*d} / 340 = {t} s.", "t = Weg / Geschwindigkeit = {=2*d} / 340 = {t} s.")]),
      },
      { // k5 şimşek ve gök gürültüsü: tek yönlü ses (yansıma yok)
        vars: { t: { values: [3, 4, 5, 6, 8, 9] }, d: "340 * t" },
        where: dist(["d", "170 * t", "340 / t", "680 * t", "34 * t"]),
        answer: "d", distractors: ["170 * t", "340 / t", "680 * t", "34 * t"],
        figure: (v, f) => {
          const xk = 280 - 0.06 * v.d, s = f.svg(320, 196);
          s.add(f.ground(20, 310, 150), f.polyline([[xk, 20], [xk - 14, 70], [xk + 2, 72], [xk - 12, 146]], "ln thick"),
            f.kisi(290, 150, 44, -1), f.arrow(xk + 6, 120, 276, 120, "dash", 8), f.dimH(xk - 12, 290, 168, "d = ?", true),
            lbl(f, (xk + 290) / 2, 102, "t = " + f.$("t") + " s"), f.text(xk + 14, 28, FC(f, "şimşek", "lightning", "Blitz"), { size: 11, cls: "mut", halo: true, a: "start" }));
          return s;
        },
        text: X((w) => w("Fırtınalı bir havada bir kişi, şimşeğin yere düştüğü yerin ışığını gördükten {t} s sonra gök gürültüsünü duyuyor. Şimşeğin düştüğü yer kişiden kaç m uzaktadır? (Havada sesin sürati 340 m/s; ışığın ulaşma süresi önemsiz.)",
          "During a storm a person hears the thunder {t} s after seeing the flash of a lightning strike. How far from the person did the lightning strike, in m? (Speed of sound in air 340 m/s; the light's travel time is negligible.)",
          "Bei einem Gewitter hört eine Person den Donner {t} s nachdem sie den Blitz einschlagen sieht. Wie weit von ihr entfernt schlug der Blitz ein, in m? (Schallgeschwindigkeit in Luft 340 m/s; Laufzeit des Lichts vernachlässigbar.)")),
        steps: X((w) => [
          w("Işık neredeyse anında ulaşır; ses ise şimşek yerinden kişiye bir kez gelir (yansıma yok).", "The light arrives almost instantly; the sound travels once from the strike to the person (no reflection).", "Das Licht kommt praktisch sofort an; der Schall läuft einmal vom Einschlag zur Person (keine Reflexion)."),
          w("d = 340·{t} = {d} m.", "d = 340·{t} = {d} m.", "d = 340·{t} = {d} m.")]),
      },
    ],
  });

  // ---------- 3) fiz9-hareket-yuruyen-bant-kolay: hareketli zemin/ortamda yere göre sürat ----------
  QB.add({
    id: "fiz9-hareket-yuruyen-bant-kolay", subject: "fizik", topic: "hareket", grade: 9, level: 1,
    aile: "hareket-yuruyen-bant", outcome: "FİZ.9.2.3", beceri: ["FBAB8"],
    unit: "s", decimals: 0,
    scenarios: [
      { // k1 havalimanı yürüyen bandında bant yönünde yürüyen yolcu: süre
        vars: { vb: { values: [0.5, 0.75] }, vy: { values: [1, 1.25, 1.5, 2] }, L: { values: [30, 45, 60, 90] }, t: "L / (vb + vy)" },
        where: [isInt("t"), ...dist(["t", "L / vy", "L / vb", "L / (vy - vb)", "L / vb + L / vy"])],
        answer: "t", distractors: ["L / vy", "L / vb", "L / (vy - vb)", "L / vb + L / vy"],
        figure: (v, f) => {
          const Lp = 2.4 * v.L, x0 = 160 - Lp / 2, px = x0 + 24, s = f.svg(320, 190);
          s.add(f.rect(x0, 110, Lp, 14, "obj", 7), f.circle(x0 + 7, 117, 5), f.circle(x0 + Lp - 7, 117, 5), f.kisi(px, 110, 44, 1),
            f.arrow(px + 20, 72, px + 56, 72, "ln"), lbl(f, px + 40, 50, FC(f, "banda göre ", "relative to belt ", "relativ zum Band ") + f.$("vy") + " m/s"),
            f.arrow(195, 142, 235, 142, "ln"), lbl(f, 140, 142, FC(f, "bant ", "belt ", "Band ") + f.$("vb") + " m/s"),
            f.dimH(x0, x0 + Lp, 166, "L = " + f.$("L") + " m", true));
          return s;
        },
        text: X((w) => w("Bir havalimanındaki {L} m uzunluğundaki yürüyen bant {vb} m/s süratle çalışıyor. Bir yolcu bandın başından, bant yönünde banda göre {vy} m/s süratle yürümeye başlıyor. Yolcu bandın sonuna kaç saniyede ulaşır?",
          "A {L} m moving walkway at an airport runs at {vb} m/s. A passenger starts at its beginning and walks in the walkway's direction at {vy} m/s relative to the walkway. In how many seconds does the passenger reach the end?",
          "Ein {L} m langes Laufband am Flughafen läuft mit {vb} m/s. Ein Fahrgast beginnt am Anfang und geht in Bandrichtung mit {vy} m/s relativ zum Band. Nach wie vielen Sekunden erreicht er das Ende?")),
        steps: X((w) => [
          w("Yolcu ile bant aynı yönde ilerlediğinden yolcunun yere göre sürati v = {vy} + {vb} = {=vy+vb} m/s.", "The passenger and the walkway move in the same direction, so the passenger's speed relative to the ground is v = {vy} + {vb} = {=vy+vb} m/s.", "Fahrgast und Band bewegen sich in dieselbe Richtung: Geschwindigkeit relativ zum Boden v = {vy} + {vb} = {=vy+vb} m/s."),
          w("t = L / v = {L} / {=vy+vb} = {t} s.", "t = L / v = {L} / {=vy+vb} = {t} s.", "t = L / v = {L} / {=vy+vb} = {t} s.")]),
      },
      { // k2 aşağı çalışan yürüyen merdivende yukarı koşan çocuk: yere göre sürat
        unit: "m/s", decimals: 2,
        vars: { vc: { values: [1.5, 2, 2.5, 3] }, vm: { values: [0.5, 0.75, 1] }, v: "vc - vm" },
        where: dist(["v", "vc + vm", "vc", "vm", "(vc + vm) / 2"], 2),
        answer: "v", distractors: ["vc + vm", "vc", "vm", "(vc + vm) / 2"],
        figure: (v, f) => {
          const s = f.svg(320, 190);
          s.add(f.line(40, 160, 260, 40, "ln thick"), f.line(40, 170, 260, 50, "ln"), f.line(20, 160, 40, 160, "ln thick"), f.line(260, 40, 300, 40, "ln thick"),
            f.kisi(130, 111, 36, 1), f.arrow(150, 82, 186, 62, "ln"), lbl(f, 120, 64, FC(f, "merdivene göre ", "relative to stairs ", "relativ zur Treppe ") + f.$("vc") + " m/s", "end"),
            f.arrow(272, 128, 236, 148, "ln"), lbl(f, 232, 174, FC(f, "merdiven ", "escalator ", "Rolltreppe ") + f.$("vm") + " m/s"));
          return s;
        },
        text: X((w) => w("Bir alışveriş merkezindeki yürüyen merdiven aşağı yönde {vm} m/s süratle çalışıyor. Bir çocuk bu merdivende yukarı doğru, merdivene göre {vc} m/s süratle koşuyor. Çocuğun yere göre sürati kaç m/s'dir?",
          "An escalator in a shopping centre runs downwards at {vm} m/s. A child runs up this escalator at {vc} m/s relative to the escalator. What is the child's speed relative to the ground, in m/s?",
          "Eine Rolltreppe in einem Einkaufszentrum fährt mit {vm} m/s abwärts. Ein Kind läuft darauf mit {vc} m/s relativ zur Treppe nach oben. Wie groß ist seine Geschwindigkeit relativ zum Boden in m/s?")),
        steps: X((w) => [
          w("Çocuğun merdivene göre hızı yukarı, merdivenin hızı aşağı yönde: zıt yönlü hızlar çıkarılır.", "The child's velocity relative to the stairs is upwards and the escalator's is downwards: opposite velocities subtract.", "Die Geschwindigkeit des Kindes relativ zur Treppe zeigt nach oben, die der Treppe nach unten: entgegengesetzte Geschwindigkeiten werden subtrahiert."),
          w("v = {vc} − {vm} = {v} m/s (yukarı yönde).", "v = {vc} − {vm} = {v} m/s (upwards).", "v = {vc} − {vm} = {v} m/s (nach oben).")]),
      },
      { // k3 nehirde akıntı yönünde giden kayık: kıyıya göre yol
        unit: "m",
        vars: { v: { values: [3, 4, 5] }, u: { values: [1, 1.5, 2] }, t: { values: [2, 3, 5, 10] }, x: "(v + u) * 60 * t" },
        where: dist(["x", "v * 60 * t", "u * 60 * t", "(v - u) * 60 * t", "(v + u) * t"]),
        answer: "x", distractors: ["v * 60 * t", "u * 60 * t", "(v - u) * 60 * t", "(v + u) * t"],
        figure: (v, f) => {
          const s = f.svg(320, 170);
          s.add(f.line(20, 50, 300, 50, "ln thick"), f.line(20, 140, 300, 140, "ln thick"), f.wave(30, 112, 40, 2, 260), f.simge("boat", 90, 82),
            f.arrow(116, 84, 166, 84, "ln"), lbl(f, 172, 84, FC(f, "suya göre ", "relative to water ", "relativ zum Wasser ") + f.$("v") + " m/s", "start"),
            f.arrow(150, 132, 190, 132, "ln"), lbl(f, 196, 132, FC(f, "akıntı ", "current ", "Strömung ") + f.$("u") + " m/s", "start"),
            lbl(f, 160, 30, FC(f, "kıyı, t = ", "bank, t = ", "Ufer, t = ") + f.$("t") + " " + FC(f, "dk", "min", "min")));
          return s;
        },
        text: X((w) => w("Bir nehirde akıntının sürati {u} m/s'dir. Durgun suya göre sürati {v} m/s olan bir kayık, akıntı yönünde {t} dakika boyunca ilerliyor. Kayık bu sürede kıyıya göre kaç m yol alır?",
          "In a river the current flows at {u} m/s. A boat whose speed relative to still water is {v} m/s travels downstream for {t} minutes. How far does the boat travel relative to the bank in this time, in m?",
          "In einem Fluss beträgt die Strömungsgeschwindigkeit {u} m/s. Ein Boot mit {v} m/s relativ zum ruhenden Wasser fährt {t} Minuten lang stromabwärts. Welche Strecke legt es in dieser Zeit relativ zum Ufer zurück, in m?")),
        steps: X((w) => [
          w("Akıntı yönünde kayığın kıyıya göre sürati v + u = {v} + {u} = {=v+u} m/s; süre {t} dk = {=60*t} s.", "Downstream, the boat's speed relative to the bank is v + u = {v} + {u} = {=v+u} m/s; time {t} min = {=60*t} s.", "Stromabwärts: Geschwindigkeit relativ zum Ufer v + u = {v} + {u} = {=v+u} m/s; Zeit {t} min = {=60*t} s."),
          w("x = {=v+u}·{=60*t} = {x} m.", "x = {=v+u}·{=60*t} = {x} m.", "x = {=v+u}·{=60*t} = {x} m.")]),
      },
      { // k4 karşıdan rüzgâr alan uçak: uçuş süresi (dk)
        unit: "dk",
        vars: { vh: { values: [600, 720, 800, 900] }, w: { values: [50, 60, 80, 100] }, d: { values: [550, 660, 700, 720, 800, 1100, 1320] }, t: "60 * d / (vh - w)" },
        where: [isInt("t"), ...dist(["t", "60 * d / vh", "60 * d / (vh + w)", "d / (vh - w)", "100 * d / (vh - w)"])],
        answer: "t", distractors: ["60 * d / vh", "60 * d / (vh + w)", "d / (vh - w)", "100 * d / (vh - w)"],
        figure: (v, f) => {
          const k = 220 / 1320, xa = 50, xb = 50 + Math.max(110, v.d * k), s = f.svg(320, 160);
          s.add(f.rect(40, 46, 54, 9, "obj", 4), f.poly([[60, 51], [74, 51], [64, 68], [56, 68]], "obj"), f.poly([[40, 47], [44, 34], [50, 34], [52, 47]], "obj"),
            f.arrow(100, 50, 140, 50, "ln"), lbl(f, 110, 20, FC(f, "havaya göre ", "airspeed ", "Eigengeschw. ") + f.$("vh") + " km/h"),
            f.arrow(250, 92, 210, 92, "ln"), lbl(f, 204, 92, FC(f, "rüzgâr ", "wind ", "Wind ") + f.$("w") + " km/h", "end"),
            f.dot(xa, 124, 4), f.dot(xb, 124, 4), lbl(f, xa, 108, "A"), lbl(f, xb, 108, "B"), f.dimH(xa, xb, 140, "d = " + f.$("d") + " km", true));
          return s;
        },
        text: X((w) => w("Havaya göre sürati {vh} km/h olan bir uçak, A şehrinden {d} km uzaktaki B şehrine doğru uçuyor. Yolculuk boyunca tam karşıdan {w} km/h süratle rüzgâr esiyor. Uçak B şehrine kaç dakikada ulaşır?",
          "An aeroplane with an airspeed of {vh} km/h flies from city A to city B, {d} km away. Throughout the flight a {w} km/h wind blows directly against it. In how many minutes does the aeroplane reach city B?",
          "Ein Flugzeug mit einer Eigengeschwindigkeit von {vh} km/h fliegt von Stadt A zur {d} km entfernten Stadt B. Während des ganzen Flugs weht ihm ein Wind von {w} km/h direkt entgegen. Nach wie vielen Minuten erreicht es Stadt B?")),
        steps: X((w) => [
          w("Rüzgâr uçağın tersine estiğinden yere göre sürat {vh} − {w} = {=vh-w} km/h.", "The wind blows against the plane, so its ground speed is {vh} − {w} = {=vh-w} km/h.", "Der Wind bläst entgegen: Geschwindigkeit über Grund {vh} − {w} = {=vh-w} km/h."),
          w("t = {d} / {=vh-w} = {=d/(vh-w):2} h = {t} dk.", "t = {d} / {=vh-w} = {=d/(vh-w):2} h = {t} min.", "t = {d} / {=vh-w} = {=d/(vh-w):2} h = {t} min.")]),
      },
      { // k5 feribot güvertesinde yürüyen yolcu: feribotun sürati (ters soru)
        unit: "m/s", decimals: 1,
        vars: { u: { values: [1, 1.5, 2] }, vf: { values: [4, 5, 6, 7] }, V: "vf + u" },
        where: dist(["vf", "V + u", "V", "u", "V / 2"], 1),
        answer: "V - u", distractors: ["V + u", "V", "u", "V / 2"],
        figure: (v, f) => {
          const s = f.svg(320, 170);
          s.add(f.wave(150, 128, 40, 3, 160), f.line(20, 128, 130, 128, "ln thick"), f.kisi(60, 128, 40, 1),
            f.poly([[150, 100], [300, 100], [286, 126], [164, 126]], "obj"), f.rect(260, 80, 30, 20, "obj"), f.kisi(200, 100, 34, 1),
            f.arrow(214, 66, 250, 66, "ln"), lbl(f, 232, 50, FC(f, "güverteye göre ", "relative to deck ", "relativ zum Deck ") + f.$("u") + " m/s"),
            lbl(f, 60, 48, FC(f, "kıyıya göre ", "relative to shore ", "relativ zum Ufer "), "middle"), lbl(f, 60, 68, f.$("V") + " m/s"));
          return s;
        },
        text: X((w) => w("Düz bir rotada sabit süratle giden bir feribotun güvertesinde bir yolcu, feribotun gittiği yönde güverteye göre {u} m/s süratle yürüyor. Kıyıda duran bir gözlemciye göre yolcunun sürati {V} m/s'dir. Feribotun kıyıya göre sürati kaç m/s'dir?",
          "On the deck of a ferry moving at constant speed on a straight course, a passenger walks in the ferry's direction of travel at {u} m/s relative to the deck. Relative to an observer standing on the shore, the passenger's speed is {V} m/s. What is the ferry's speed relative to the shore, in m/s?",
          "Auf dem Deck einer Fähre, die mit konstanter Geschwindigkeit geradeaus fährt, geht ein Fahrgast in Fahrtrichtung mit {u} m/s relativ zum Deck. Für einen Beobachter am Ufer beträgt seine Geschwindigkeit {V} m/s. Wie schnell fährt die Fähre relativ zum Ufer, in m/s?")),
        steps: X((w) => [
          w("Yolcunun kıyıya göre sürati, feribotun sürati ile güverteye göre süratinin toplamıdır (aynı yön): V = v<sub>f</sub> + {u}.", "The passenger's speed relative to the shore is the ferry's speed plus the speed relative to the deck (same direction): V = v<sub>f</sub> + {u}.", "Die Geschwindigkeit des Fahrgasts relativ zum Ufer ist Fährgeschwindigkeit plus Geschwindigkeit relativ zum Deck (gleiche Richtung): V = v<sub>F</sub> + {u}."),
          w("v<sub>f</sub> = {V} − {u} = {vf} m/s.", "v<sub>f</sub> = {V} − {u} = {vf} m/s.", "v<sub>F</sub> = {V} − {u} = {vf} m/s.")]),
      },
    ],
  });

  QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
})();
