// FİZİK · hareket (9. sınıf) — aile 30: açık uçlu iki kalıp (ortalama sürat/hız çok parçalı yolda; karşılaşma ve yetişme).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile30.js) yeniden hesaplar.
(function () {
  "use strict";

  const { X, FC, L3 } = QB.ORTAK;

  // ---------- Aile "hareket-ort-surat-parcali" (9 | hareket, açık uçlu): ortalama sürat ve ortalama hız, parçalı yol ----------
  {
    // parçalı yol sahnesi (ölçekli): o = {ikon, k, zemin, segs: [{L (m), v (etiket)}], bek ({x: 0–1 sınır dizini, et})}
    const yolFig = (o) => (v, f) => {
      const s = f.svg(340, 150), yz = 92, x0 = 22, W = 296, top = o.segs.reduce((a, g) => a + g.L, 0);
      s.add(f.zemin(o.zemin || "plain", 12, 328, yz));
      let x = x0;
      o.segs.forEach((g, i) => {
        const w = (W * g.L) / top;
        s.add(f.arrow(x + 6, 48, x + w - 6, 48, "acc"), f.text(x + w / 2, 34, g.v, { cls: "mut", halo: true }));
        s.add(f.dimH(x, x + w, yz + 22, g.et, true, true));
        if (i > 0) s.add(f.dashed(x, 40, x, yz + 30));
        x += w;
      });
      s.add(f.dashed(x0, 40, x0, yz + 30), f.dashed(x, 40, x, yz + 30));
      s.add(f.simgeBuyuk(o.ikon, x0 + 20, yz - 17, o.k || 1.0));
      if (o.bek) s.add(f.text(x0 + (W * o.bek.at) / top + 6, 66, o.bek.et, { cls: "mut", halo: true, a: "start" }));
      return s;
    };
    // gidiş–dönüş (nehirde tekne): iki ok, A ve B bayrakları
    const gidDonFig = (v, f) => {
      const s = f.svg(340, 150), yz = 88;
      s.add(f.su(14, 326, yz), f.bayrak(60, yz - 2, "A"), f.bayrak(280, yz - 2, "B"));
      s.add(f.tekne(116, yz, "", 50));
      s.add(f.arrow(80, 40, 260, 40, "acc"), f.text(240, 26, "v_1 = " + f.$("v1") + " m/s", { cls: "mut", halo: true }));
      s.add(f.arrow(260, 60, 80, 60, "acc"), f.text(240, 76, "v_2 = " + f.$("v2") + " m/s", { cls: "mut", halo: true }));
      s.add(f.dimH(60, 280, 126, "L = " + f.$("L1") + " m", true, true));
      return s;
    };
    const ort = { t1: "L1 / v1", S: "L1 + L2 + L3", D: "L1 + L2 + L3" }; // T'den sonra: vort, vh
    const son = { vort: "S / T", vh: "D / T" };
    QB.add({
      id: "yazili-hareket-parcali-yolda-ortalama-surat", subject: "fizik", topic: "hareket", grade: 9, level: 3,
      aile: "hareket-ort-surat-parcali",
      type: "yazili", celdiriciIsaret: true,
      parts: [
        { kind: "number", points: 2, unit: "s", answer: "t1", decimals: 0,
          text: L3("Hareketli, ilk bölümü kaç s'de alır?", "How many seconds does the moving object take for the first section?", "Wie viele Sekunden braucht der Körper für den ersten Abschnitt?"),
          solution: L3("t<sub>1</sub> = L<sub>1</sub> / v<sub>1</sub> = {L1} / {v1} = {t1} s.", "t<sub>1</sub> = L<sub>1</sub> / v<sub>1</sub> = {L1} / {v1} = {t1} s.", "t<sub>1</sub> = L<sub>1</sub> / v<sub>1</sub> = {L1} / {v1} = {t1} s.") },
        { kind: "number", points: 3, unit: "s", answer: "T", decimals: 0,
          text: L3("Başlangıçtan sona kadar geçen toplam süre kaç s'dir? (Varsa bekleme süresi de katılır.)", "What is the total time from start to finish, in s? (Include any waiting time.)", "Wie groß ist die Gesamtzeit vom Start bis zum Ziel in s? (Eine Wartezeit zählt mit.)"),
          solution: L3("{if:kurgu == 2|t<sub>2</sub> = {L2} / {v2} = {t2} s, t<sub>3</sub> = {L3} / {v3} = {t3} s; toplam: {t1} + {t2} + {t3} = {T} s.|{if:kurgu == 5|Hareket süreleri {t1} s ve {t2} s, bekleme {tb} s; toplam: {t1} + {tb} + {t2} = {T} s.|t<sub>2</sub> = {L2} / {v2} = {t2} s; toplam: {t1} + {t2} = {T} s.}}",
            "{if:kurgu == 2|t<sub>2</sub> = {L2} / {v2} = {t2} s, t<sub>3</sub> = {L3} / {v3} = {t3} s; total: {t1} + {t2} + {t3} = {T} s.|{if:kurgu == 5|Moving times {t1} s and {t2} s, waiting {tb} s; total: {t1} + {tb} + {t2} = {T} s.|t<sub>2</sub> = {L2} / {v2} = {t2} s; total: {t1} + {t2} = {T} s.}}",
            "{if:kurgu == 2|t<sub>2</sub> = {L2} / {v2} = {t2} s, t<sub>3</sub> = {L3} / {v3} = {t3} s; gesamt: {t1} + {t2} + {t3} = {T} s.|{if:kurgu == 5|Fahrzeiten {t1} s und {t2} s, Warten {tb} s; gesamt: {t1} + {tb} + {t2} = {T} s.|t<sub>2</sub> = {L2} / {v2} = {t2} s; gesamt: {t1} + {t2} = {T} s.}}") },
        { kind: "number", points: 3, unit: "m/s", answer: "vort", decimals: 2,
          text: L3("Bütün hareket boyunca ortalama sürat kaç m/s'dir?", "What is the average speed over the whole motion, in m/s?", "Wie groß ist die Durchschnittsgeschwindigkeit (Betrag des Wegs pro Zeit) über die gesamte Bewegung in m/s?"),
          partial: [{ points: 1, text: L3("Ortalama sürat = toplam yol / toplam süre bağıntısını kullanır.", "Uses average speed = total distance / total time.", "Verwendet mittlere Bahngeschwindigkeit = Gesamtweg / Gesamtzeit.") }],
          solution: L3("Toplam yol {S} m'dir. Ortalama sürat = toplam yol / toplam süre = {S} / {T} = {vort} m/s. (Hızların aritmetik ortalaması alınmaz.)", "The total distance is {S} m. Average speed = total distance / total time = {S} / {T} = {vort} m/s. (The speeds are not simply averaged.)", "Der Gesamtweg beträgt {S} m. Mittlere Bahngeschwindigkeit = Gesamtweg / Gesamtzeit = {S} / {T} = {vort} m/s. (Die Geschwindigkeiten werden nicht einfach gemittelt.)") },
        { kind: "number", points: 2, unit: "m/s", answer: "vh", decimals: 2,
          text: L3("Aynı hareket boyunca ortalama hızın büyüklüğü kaç m/s'dir? (Ortalama hız = yer değiştirme / süre)", "What is the magnitude of the average velocity over the same motion, in m/s? (average velocity = displacement / time)", "Wie groß ist der Betrag der mittleren Geschwindigkeit über dieselbe Bewegung in m/s? (mittlere Geschwindigkeit = Verschiebung / Zeit)"),
          solution: L3("{if:kurgu == 3|Başlangıç noktasına geri dönüldüğü için yer değiştirme 0'dır: ortalama hız = 0 / {T} = 0 m/s.|Yol düz ve tek yönlü olduğundan yer değiştirme yola eşittir ({D} m): ortalama hız = {D} / {T} = {vh} m/s.}",
            "{if:kurgu == 3|Because the object returns to the start, the displacement is 0: average velocity = 0 / {T} = 0 m/s.|The path is straight and one-way, so the displacement equals the distance ({D} m): average velocity = {D} / {T} = {vh} m/s.}",
            "{if:kurgu == 3|Da der Körper zum Start zurückkehrt, ist die Verschiebung 0: mittlere Geschwindigkeit = 0 / {T} = 0 m/s.|Der Weg ist gerade und einsinnig, die Verschiebung ist also gleich dem Weg ({D} m): mittlere Geschwindigkeit = {D} / {T} = {vh} m/s.}") },
      ],
      scenarios: [
        { // k1 bisikletçi: iki eşit parça, düz yol
          vars: { L1: { values: [240, 360, 480, 600] }, v1: { values: [4, 6, 8] }, v2: { values: [3, 5, 10, 12] }, L2: "L1", L3: 0, ...ort, t2: "L2 / v2", t3: 0, tb: 0, T: "t1 + t2", ...son },
          where: ["L1 % v1 == 0", "L1 % v2 == 0", "v1 != v2"],
          figure: (v, f) => yolFig({ ikon: "bike", k: 1.1, segs: [{ L: v.L1, v: "v_1 = " + f.$("v1") + " m/s", et: "L_1 = " + f.$("L1") + " m" }, { L: v.L2, v: "v_2 = " + f.$("v2") + " m/s", et: "L_2 = " + f.$("L2") + " m" }] })(v, f),
          text: X((w) => w("Düz bir bisiklet yolunda başlangıç noktasından hareket eden bir bisikletçi, yolun ilk {L1} m'lik bölümünü {v1} m/s, ikinci {L2} m'lik bölümünü {v2} m/s sabit süratle alıyor. Aşağıdaki soruları cevaplayınız.",
            "A cyclist starts from a point on a straight cycle path, covers the first {L1} m of the path at a constant {v1} m/s and the second {L2} m at a constant {v2} m/s. Answer the questions.",
            "Eine Radfahrerin startet auf einem geraden Radweg, legt die ersten {L1} m mit konstanten {v1} m/s und die zweiten {L2} m mit konstanten {v2} m/s zurück. Beantworte die Fragen.")),
        },
        { // k2 koşucu: üç eşit parça
          vars: { L1: { values: [120, 240, 360] }, v1: { values: [3, 4, 5] }, v2: { values: [4, 5, 6] }, v3: { values: [3, 6] }, L2: "L1", L3: "L1", ...ort, t2: "L2 / v2", t3: "L3 / v3", tb: 0, T: "t1 + t2 + t3", ...son },
          where: ["L1 % v1 == 0", "L1 % v2 == 0", "L1 % v3 == 0", "v1 != v2", "v2 != v3", "v1 != v3"],
          figure: (v, f) => yolFig({ ikon: "person", k: 1.0, zemin: "plain", segs: [{ L: v.L1, v: "v_1 = " + f.$("v1") + " m/s", et: "L = " + f.$("L1") + " m" }, { L: v.L2, v: "v_2 = " + f.$("v2") + " m/s", et: "L = " + f.$("L2") + " m" }, { L: v.L3, v: "v_3 = " + f.$("v3") + " m/s", et: "L = " + f.$("L3") + " m" }] })(v, f),
          text: X((w) => w("Düz bir koşu parkurunda koşan bir sporcu, parkuru uzunlukları eşit ({L1} m) üç bölüme ayırıyor: birinci bölümde {v1} m/s, ikinci bölümde {v2} m/s, üçüncü bölümde {v3} m/s sabit süratle koşuyor. Aşağıdaki soruları cevaplayınız (L<sub>2</sub> = L<sub>3</sub> = L<sub>1</sub>).",
            "A runner on a straight track splits it into three sections of equal length ({L1} m): {v1} m/s in the first, {v2} m/s in the second and {v3} m/s in the third, each at constant speed. Answer the questions (L<sub>2</sub> = L<sub>3</sub> = L<sub>1</sub>).",
            "Eine Läuferin teilt eine gerade Laufbahn in drei gleich lange Abschnitte ({L1} m): im ersten {v1} m/s, im zweiten {v2} m/s, im dritten {v3} m/s, jeweils mit konstantem Betrag. Beantworte die Fragen (L<sub>2</sub> = L<sub>3</sub> = L<sub>1</sub>).")),
        },
        { // k3 tekne: A→B akıntıyla, B→A akıntıya karşı (gidiş–dönüş)
          vars: { L1: { values: [240, 360, 480, 600] }, v1: { values: [6, 8, 10, 12] }, v2: { values: [3, 4, 5] }, L2: "L1", L3: 0, t1: "L1 / v1", t2: "L2 / v2", t3: 0, tb: 0, T: "t1 + t2", S: "L1 + L2", D: 0, ...son },
          where: ["L1 % v1 == 0", "L1 % v2 == 0"],
          figure: gidDonFig,
          text: X((w) => w("Bir nehirde A ve B iskeleleri arasındaki uzaklık {L1} m'dir. Bir tekne akıntıyla birlikte A'dan B'ye {v1} m/s, B'den A'ya akıntıya karşı {v2} m/s sabit süratle gidip dönüyor (iskelelerde durmuyor). Aşağıdaki soruları cevaplayınız (gidiş: birinci bölüm).",
            "On a river the distance between landing stages A and B is {L1} m. A boat goes from A to B with the current at a constant {v1} m/s and returns from B to A against the current at a constant {v2} m/s (it does not stop at the stages). Answer the questions (outward trip: first section).",
            "Auf einem Fluss beträgt der Abstand zwischen den Anlegern A und B {L1} m. Ein Boot fährt mit der Strömung von A nach B mit konstanten {v1} m/s und zurück gegen die Strömung von B nach A mit konstanten {v2} m/s (es hält an den Anlegern nicht). Beantworte die Fragen (Hinfahrt: erster Abschnitt).")),
        },
        { // k4 otomobil: eşit olmayan iki parça (şehir içi, otoyol)
          vars: { L1: { values: [600, 900, 1200] }, L2: { values: [1800, 2400, 3000] }, v1: { values: [10, 12, 15] }, v2: { values: [20, 25, 30] }, L3: 0, ...ort, t2: "L2 / v2", t3: 0, tb: 0, T: "t1 + t2", ...son },
          where: ["L1 % v1 == 0", "L2 % v2 == 0"],
          figure: (v, f) => yolFig({ ikon: "car", k: 1.0, segs: [{ L: v.L1, v: "v_1 = " + f.$("v1") + " m/s", et: "L_1 = " + f.$("L1") + " m" }, { L: v.L2, v: "v_2 = " + f.$("v2") + " m/s", et: "L_2 = " + f.$("L2") + " m" }] })(v, f),
          text: X((w) => w("Bir otomobil, düz bir yolun şehir içindeki ilk {L1} m'lik kısmını {v1} m/s, şehir dışındaki sonraki {L2} m'lik kısmını {v2} m/s sabit süratle alıyor. Aşağıdaki soruları cevaplayınız.",
            "A car covers the first {L1} m of a straight road inside the town at a constant {v1} m/s and the next {L2} m outside the town at a constant {v2} m/s. Answer the questions.",
            "Ein Auto legt auf einer geraden Straße die ersten {L1} m innerorts mit konstanten {v1} m/s und die nächsten {L2} m außerorts mit konstanten {v2} m/s zurück. Beantworte die Fragen.")),
        },
        { // k5 tren: ara istasyonda bekleme
          vars: { L1: { values: [2400, 3600, 4800] }, L2: { values: [3000, 4500, 6000] }, v1: { values: [20, 24, 30] }, v2: { values: [25, 30] }, tb: { values: [60, 90, 120] }, L3: 0, ...ort, t2: "L2 / v2", t3: 0, T: "t1 + tb + t2", ...son },
          where: ["L1 % v1 == 0", "L2 % v2 == 0"],
          figure: (v, f) => yolFig({ ikon: "train", k: 1.0, zemin: "ray", segs: [{ L: v.L1, v: "v_1 = " + f.$("v1") + " m/s", et: "L_1 = " + f.$("L1") + " m" }, { L: v.L2, v: "v_2 = " + f.$("v2") + " m/s", et: "L_2 = " + f.$("L2") + " m" }], bek: { at: v.L1, et: FC(f, "durak: ", "stop: ", "Halt: ") + f.$("tb") + " s" } })(v, f),
          text: X((w) => w("Bir tren, düz rayda ilk durağa kadar olan {L1} m'yi {v1} m/s ile gidiyor, bu durakta {tb} s bekliyor, sonra son durağa kadar olan {L2} m'yi {v2} m/s ile gidiyor (hızlanma ve yavaşlama süreleri ihmal edilir). Aşağıdaki soruları cevaplayınız.",
            "A train runs {L1} m on a straight track to the first stop at {v1} m/s, waits {tb} s there, then runs the {L2} m to the last stop at {v2} m/s (speeding up and slowing down are neglected). Answer the questions.",
            "Ein Zug fährt auf gerader Strecke {L1} m mit {v1} m/s bis zum ersten Halt, wartet dort {tb} s und fährt dann die {L2} m bis zum Endhalt mit {v2} m/s (Beschleunigen und Abbremsen werden vernachlässigt). Beantworte die Fragen.")),
        },
      ],
    });
  }

  // ---------- Aile "hareket-karsilasma-yetisme" (9 | hareket, açık uçlu): karşılaşma, geç başlama ve yetişme ----------
  {
    // sahne: iki hareketli, aralarındaki uzaklık. o = {a: ikon, b: ikon, ayni (aynı yön), zemin, d etiketi, vK, vL, not}
    const kFig = (o) => (v, f) => {
      const s = f.svg(340, 150), yz = 92, xa = 50, xb = 290;
      s.add(f.zemin(o.zemin || "plain", 12, 328, yz));
      s.add(f.simgeBuyuk(o.a, xa, yz - 17, 1.0), f.text(xa, yz + 20, "K", { cls: "b", halo: true }));
      s.add(f.simgeBuyuk(o.b, xb, yz - 17, 1.0), f.text(xb, yz + 20, "L", { cls: "b", halo: true }));
      s.add(f.arrow(xa + 20, 44, xa + 62, 44, "acc"), f.text(xa + 42, 30, "v_K = " + f.$("v1") + " m/s", { cls: "mut", halo: true }));
      if (o.ayni) s.add(f.arrow(xb + 14, 44, xb + 36, 44, "acc"), f.text(xb + 4, 30, "v_L = " + f.$("v2") + " m/s", { cls: "mut", halo: true }));
      else s.add(f.arrow(xb - 14, 44, xb - 56, 44, "acc"), f.text(xb - 35, 30, "v_L = " + f.$("v2") + " m/s", { cls: "mut", halo: true }));
      s.add(f.dimH(xa, xb, yz + 40, "d = " + f.$("d") + " m", true, true));
      if (o.not) s.add(f.text(170, 62, o.not(f), { cls: "mut", halo: true }));
      return s;
    };
    const ek = { dk: "d - v1 * t0", vg: "v1 + v2", t: "dk / vg", x: "v1 * (t0 + t)", xl: "v2 * t" };
    QB.add({
      id: "yazili-hareket-karsilasma-yetisme-iki-hareketli", subject: "fizik", topic: "hareket", grade: 9, level: 3,
      aile: "hareket-karsilasma-yetisme",
      type: "yazili", celdiriciIsaret: true,
      parts: [
        { kind: "number", points: 2, unit: "m/s", answer: "vg", decimals: 1,
          text: L3("K ile L arasındaki uzaklık her saniye kaç m değişir? (İkisi de hareket ederken.)", "By how many metres per second does the distance between K and L change while both are moving?", "Um wie viele Meter pro Sekunde ändert sich der Abstand zwischen K und L, solange beide in Bewegung sind?"),
          solution: L3("{if:kurgu == 5|Aynı yönde gidildiğinden uzaklık v<sub>K</sub> − v<sub>L</sub> = {v1} − {v2} = {vg} m/s hızla azalır.|Zıt yönde gidildiğinden uzaklık v<sub>K</sub> + v<sub>L</sub> = {v1} + {v2} = {vg} m/s hızla azalır.}",
            "{if:kurgu == 5|They move in the same direction, so the distance shrinks at v<sub>K</sub> − v<sub>L</sub> = {v1} − {v2} = {vg} m/s.|They move in opposite directions, so the distance shrinks at v<sub>K</sub> + v<sub>L</sub> = {v1} + {v2} = {vg} m/s.}",
            "{if:kurgu == 5|Sie bewegen sich in dieselbe Richtung, der Abstand schrumpft also mit v<sub>K</sub> − v<sub>L</sub> = {v1} − {v2} = {vg} m/s.|Sie bewegen sich entgegengesetzt, der Abstand schrumpft also mit v<sub>K</sub> + v<sub>L</sub> = {v1} + {v2} = {vg} m/s.}") },
        { kind: "number", points: 3, unit: "s", answer: "t", decimals: 0,
          text: L3("L'nin harekete başladığı andan karşılaşma (ya da yetişme) anına kadar kaç s geçer?", "How many seconds pass from the moment L starts moving until K and L meet (or K catches up)?", "Wie viele Sekunden vergehen vom Start von L bis zum Treffen (bzw. Einholen)?"),
          solution: L3("{if:kurgu == 4|L başlarken K {t0} s boyunca {=v1*t0} m gitmiştir; kalan uzaklık {dk} m. t = {dk} / {vg} = {t} s.|t = d / {vg} = {d} / {vg} = {t} s.}",
            "{if:kurgu == 4|When L starts, K has already gone {=v1*t0} m in {t0} s; the remaining distance is {dk} m. t = {dk} / {vg} = {t} s.|t = d / {vg} = {d} / {vg} = {t} s.}",
            "{if:kurgu == 4|Wenn L startet, ist K in {t0} s schon {=v1*t0} m gefahren; der Restabstand beträgt {dk} m. t = {dk} / {vg} = {t} s.|t = d / {vg} = {d} / {vg} = {t} s.}") },
        { kind: "number", points: 3, unit: "m", answer: "x", decimals: 0,
          text: L3("K, başlangıç noktasından karşılaşma (yetişme) anına kadar toplam kaç m yol alır?", "How far in total does K travel from its starting point until the meeting (catch-up), in m?", "Welchen Weg legt K vom Startpunkt bis zum Treffen (Einholen) insgesamt zurück, in m?"),
          solution: L3("{if:kurgu == 4|K toplam {=t0+t} s hareket etmiştir: x = {v1} · {=t0+t} = {x} m.|x<sub>K</sub> = v<sub>K</sub> · t = {v1} · {t} = {x} m.}", "{if:kurgu == 4|K has moved for {=t0+t} s in total: x = {v1} · {=t0+t} = {x} m.|x<sub>K</sub> = v<sub>K</sub> · t = {v1} · {t} = {x} m.}", "{if:kurgu == 4|K ist insgesamt {=t0+t} s gefahren: x = {v1} · {=t0+t} = {x} m.|x<sub>K</sub> = v<sub>K</sub> · t = {v1} · {t} = {x} m.}") },
        { kind: "number", points: 2, unit: "m", answer: "xl", decimals: 0,
          text: L3("L, harekete başladığı andan karşılaşma (yetişme) anına kadar kaç m yol alır?", "How far does L travel from its start until the meeting (catch-up), in m?", "Welchen Weg legt L von seinem Start bis zum Treffen (Einholen) zurück, in m?"),
          solution: L3("x<sub>L</sub> = v<sub>L</sub> · t = {v2} · {t} = {xl} m.", "x<sub>L</sub> = v<sub>L</sub> · t = {v2} · {t} = {xl} m.", "x<sub>L</sub> = v<sub>L</sub> · t = {v2} · {t} = {xl} m.") },
      ],
      scenarios: [
        { // k1 iki otomobil karşılıklı
          vars: { d: { values: [1200, 1500, 1800, 2400] }, v1: { values: [20, 25, 30] }, v2: { values: [10, 15, 20, 30] }, t0: 0, ...ek },
          where: ["d % (v1 + v2) == 0"],
          figure: kFig({ a: "car", b: "car" }),
          text: X((w) => w("Aralarında {d} m bulunan K ve L otomobilleri, düz bir yolda aynı anda birbirlerine doğru hareket ediyor; K {v1} m/s, L {v2} m/s sabit süratle gidiyor. Aşağıdaki soruları cevaplayınız.",
            "Cars K and L, {d} m apart, start at the same time towards each other on a straight road; K moves at a constant {v1} m/s and L at a constant {v2} m/s. Answer the questions.",
            "Die Autos K und L, {d} m voneinander entfernt, fahren gleichzeitig auf gerader Straße aufeinander zu; K mit konstanten {v1} m/s, L mit konstanten {v2} m/s. Beantworte die Fragen.")),
        },
        { // k2 yaya ile bisikletçi karşılıklı
          vars: { d: { values: [600, 900, 1200] }, v1: { values: [1.5, 2] }, v2: { values: [4, 4.5, 5, 6] }, t0: 0, ...ek },
          where: ["d / vg == round(d / vg)"],
          figure: kFig({ a: "person", b: "bike" }),
          text: X((w) => w("Bir parkın düz bir yolunun iki ucunda bulunan yaya (K) ve bisikletçi (L) arasındaki uzaklık {d} m'dir. İkisi aynı anda birbirine doğru yola çıkıyor; yaya {v1} m/s, bisikletçi {v2} m/s sabit süratle gidiyor. Aşağıdaki soruları cevaplayınız.",
            "A pedestrian (K) and a cyclist (L) are {d} m apart at the two ends of a straight park path. They set off at the same time towards each other; the pedestrian walks at a constant {v1} m/s and the cyclist rides at a constant {v2} m/s. Answer the questions.",
            "Eine Fußgängerin (K) und ein Radfahrer (L) stehen an den beiden Enden eines geraden Parkwegs {d} m voneinander entfernt. Sie starten gleichzeitig aufeinander zu; die Fußgängerin geht mit konstanten {v1} m/s, der Radfahrer fährt mit konstanten {v2} m/s. Beantworte die Fragen.")),
        },
        { // k3 iki tren karşılıklı çift hatlı hat
          vars: { d: { values: [4000, 6000, 9000] }, v1: { values: [20, 25, 30] }, v2: { values: [20, 25, 40] }, t0: 0, ...ek },
          where: ["d / vg == round(d / vg)"],
          figure: kFig({ a: "train", b: "train", zemin: "ray" }),
          text: X((w) => w("Çift hatlı bir demir yolunda K treni {v1} m/s, L treni {v2} m/s sabit süratle birbirlerine doğru ilerliyor; aralarındaki uzaklık {d} m iken ikisi de aynı anda ölçülüyor. Treni gören makinistler için aşağıdaki soruları cevaplayınız.",
            "On a double-track railway train K moves at a constant {v1} m/s and train L at a constant {v2} m/s towards each other; at the instant they are {d} m apart both are timed. Answer the questions.",
            "Auf einer zweigleisigen Bahnstrecke fährt Zug K mit konstanten {v1} m/s und Zug L mit konstanten {v2} m/s aufeinander zu; im Moment, in dem sie {d} m voneinander entfernt sind, beginnt die Zeitmessung für beide. Beantworte die Fragen.")),
        },
        { // k4 geç başlayan: kamyon önce, ambulans t0 s sonra
          vars: { d: { values: [1500, 2000, 2500] }, v1: { values: [15, 20] }, v2: { values: [25, 30] }, t0: { values: [20, 30, 40] }, ...ek },
          where: ["dk > 0", "dk / vg == round(dk / vg)"],
          figure: kFig({ a: "car", b: "car", not: (g) => FC(g, "L, K'den " + g.$("t0") + " s sonra yola çıkar", "L starts " + g.$("t0") + " s after K", "L startet " + g.$("t0") + " s nach K") }),
          text: X((w) => w("Aralarında {d} m bulunan K kamyonu ve L ambulansı düz bir yolda birbirine doğru gidecektir. K, {v1} m/s sabit süratle yola çıkıyor; {t0} s sonra L, {v2} m/s sabit süratle K'ya doğru yola çıkıyor. Aşağıdaki soruları cevaplayınız (süreleri L'nin hareketinden itibaren alınız; yaklaşma hızını ikisi de hareket ederken bulunuz).",
            "A truck K and an ambulance L, {d} m apart on a straight road, move towards each other. K sets off at a constant {v1} m/s; {t0} s later L sets off towards K at a constant {v2} m/s. Answer the questions (measure times from L's start; find the closing speed while both are moving).",
            "Ein Lkw K und ein Krankenwagen L, {d} m voneinander entfernt, fahren auf gerader Straße aufeinander zu. K fährt mit konstanten {v1} m/s los; {t0} s später fährt L mit konstanten {v2} m/s auf K zu. Beantworte die Fragen (Zeiten ab dem Start von L; Annäherungsgeschwindigkeit, solange beide fahren).")),
        },
        { // k5 polis aynı yönde yakalama
          vars: { d: { values: [300, 400, 500, 600] }, v1: { values: [30, 35, 40] }, v2: { values: [20, 25] }, t0: 0, dk: "d", vg: "v1 - v2", t: "dk / vg", x: "v1 * t", xl: "v2 * t" },
          where: ["d / vg == round(d / vg)"],
          figure: kFig({ a: "scooter", b: "car", ayni: true }),
          text: X((w) => w("Düz bir yolda K polis motosikleti, önündeki {d} m ileride giden L aracını aynı yönde kovalıyor; K {v1} m/s, L {v2} m/s sabit süratle gidiyor. K, L'ye ulaştığı anda yetişmiş sayılır. Aşağıdaki soruları cevaplayınız (süreleri ikisinin hareketinin başladığı andan alınız).",
            "On a straight road police motorcycle K chases car L, which is {d} m ahead and moves in the same direction; K moves at a constant {v1} m/s and L at a constant {v2} m/s. K has caught up when it reaches L. Answer the questions (measure times from the start of both motions).",
            "Auf gerader Straße verfolgt das Polizeimotorrad K das {d} m vor ihm in dieselbe Richtung fahrende Auto L; K fährt mit konstanten {v1} m/s, L mit konstanten {v2} m/s. K hat aufgeholt, wenn es L erreicht. Beantworte die Fragen (Zeiten ab dem gemeinsamen Start).")),
        },
      ],
    });
  }
})();
