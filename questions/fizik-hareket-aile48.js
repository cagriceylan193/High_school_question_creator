// FİZİK · hareket (9. sınıf) — aile 48: açık uçlu iki kalıp (hedef ortalama sürat için bilinmeyen bölüm; yol, yer değiştirme ve ortalama hız).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile48.js) yeniden hesaplar.
(function () {
  "use strict";

  // ---------- Aile "hareket-a48" (9 | hareket, açık uçlu, orta): hedeflenen ortalama sürat için bilinmeyen bölümün sürati (ters soru) ----------
  {
    const { X, FC, L3 } = QB.ORTAK;
    // Parçalı düz yol (ölçekli): o = {ikon, k, zemin, segs: [{L (m, çizim oranı), v (üst etiket), et (alt ölçü etiketi)}], dur: [{at (m), et}], hedef (üst sağ yazı), top (alt toplam ölçü etiketi)}
    const yolFig = (o) => (v, f) => {
      const s = f.svg(340, o.top ? 168 : 150), yz = 96, x0 = 22, W = 296, top = o.segs.reduce((a, g) => a + g.L, 0);
      s.add(f.zemin(o.zemin || "plain", 12, 328, yz));
      let x = x0;
      o.segs.forEach((g, i) => {
        const w = (W * g.L) / top;
        s.add(f.arrow(x + 6, 52, x + w - 6, 52, "ln"), (g.a ? f.text(x, 38, g.v, { cls: "mut", halo: true, a: "start" }) : f.text(x + w / 2, 38, g.v, { cls: "mut", halo: true })));
        if (g.et) s.add(f.dimH(x, x + w, yz + 22, g.et, true, true));
        if (i > 0) s.add(f.dashed(x, 44, x, yz + 30));
        x += w;
      });
      s.add(f.dashed(x0, 44, x0, yz + 30), f.dashed(x, 44, x, yz + 30));
      if (o.top) s.add(f.dimH(x0, x, yz + 50, o.top, true, true));
      s.add(f.simgeBuyuk(o.ikon, x0 + 22, yz - 17, o.k || 1.0));
      (o.dur || []).forEach((d) => { const xd = x0 + (W * d.at) / top; s.add(f.bayrak(xd, yz, ""), f.text(xd + 6, 72, d.et, { cls: "mut", halo: true, a: "start" })); });
      if (o.hedef) s.add(f.text(330, 14, o.hedef, { halo: true, a: "end" }));
      if (o.ust) s.add(f.text(x0, 16, o.ust, { cls: "mut", halo: true, a: "start" }));
      return s;
    };
    const hedefEt = (f) => FC(f, "hedef: ", "target: ", "Ziel: ") + "v_{ort} = " + f.$("vo") + " m/s";
    // gidiş–dönüş (göl, iskele–şamandıra): üstte gidiş, altta dönüş oku
    const golFig = (v, f) => {
      const s = f.svg(340, 170), yz = 104;
      s.add(f.su(14, 326, yz), f.duvar(40, yz - 26, yz + 34, -1), f.bayrak(290, yz - 2, ""));
      s.add(f.text(290, yz + 18, FC(f, "şamandıra", "buoy", "Boje"), { cls: "mut", halo: true }), f.text(58, yz + 22, FC(f, "iskele", "pier", "Steg"), { cls: "mut", halo: true, a: "start" }));
      s.add(f.tekne(80, yz, "", 40));
      s.add(f.arrow(70, 44, 280, 44, "ln"), f.text(175, 32, FC(f, "gidiş: ", "out: ", "hin: ") + "v_1 = " + f.$("v1") + " m/s", { cls: "mut", halo: true }));
      s.add(f.arrow(280, 66, 70, 66, "ln"), f.text(175, 80, FC(f, "dönüş: ", "back: ", "zurück: ") + "v_2 = ?", { cls: "mut", halo: true }));
      s.add(f.dimH(40, 290, 146, "L = " + f.$("L1") + " m", true, true));
      s.add(f.text(330, 14, hedefEt(f), { halo: true, a: "end" }));
      return s;
    };
    const pk = (...a) => `pick(p, ${a.join(", ")})`;
    const son = { T: "S / vo", tx: "T - tb", vx: "Lx / tx" };
    QB.add({
      id: "yazili-hareket-hedef-ortalama-surat-bilinmeyen-bolum", subject: "fizik", topic: "hareket", grade: 9, level: 2,
      aile: "hareket-a48",
      type: "yazili", celdiriciIsaret: true,
      parts: [
        { kind: "number", points: 2, unit: "s", answer: "T", decimals: 0,
          text: L3("Hedeflenen ortalama sürate ulaşmak için bütün hareket (varsa beklemeler dâhil) kaç saniyede tamamlanmalıdır?",
            "To reach the target average speed, in how many seconds must the whole motion (including any waiting) be completed?",
            "In wie vielen Sekunden muss die gesamte Bewegung (einschließlich Wartezeiten) abgeschlossen sein, damit die angestrebte Durchschnittsgeschwindigkeit erreicht wird?"),
          partial: [{ points: 1, text: L3("Ortalama sürat = toplam yol / toplam süre bağıntısını kullanır.", "Uses average speed = total distance / total time.", "Verwendet mittlere Bahngeschwindigkeit = Gesamtweg / Gesamtzeit.") }],
          solution: L3("Toplam yol {S} m'dir. T = toplam yol / v<sub>ort</sub> = {S} / {vo} = {T} s.",
            "The total distance is {S} m. T = total distance / v<sub>avg</sub> = {S} / {vo} = {T} s.",
            "Der Gesamtweg beträgt {S} m. T = Gesamtweg / v<sub>m</sub> = {S} / {vo} = {T} s.") },
        { kind: "number", points: 3, unit: "s", answer: "tx", decimals: 0,
          text: L3("Sürati bilinmeyen bölüm kaç saniyede alınmalıdır?", "In how many seconds must the section with the unknown speed be covered?", "In wie vielen Sekunden muss der Abschnitt mit der unbekannten Geschwindigkeit zurückgelegt werden?"),
          solution: L3("{if:kurgu == 2|Bilinen kısım: {L1} / {v1} + {tbek} = {tb} s (durakta bekleme dâhil).|{if:kurgu == 4|Bilinen kısım: {L1} / {v1} + {L2} / {v2} = {tb} s.|{if:kurgu == 5|Bilinen kısım sıkışık trafikteki {tb} s'dir.|Bilinen kısım: {L1} / {v1} = {tb} s.}}} Kalan süre: {T} − {tb} = {tx} s.",
            "{if:kurgu == 2|Known part: {L1} / {v1} + {tbek} = {tb} s (including the wait at the stop).|{if:kurgu == 4|Known part: {L1} / {v1} + {L2} / {v2} = {tb} s.|{if:kurgu == 5|The known part is the {tb} s in heavy traffic.|Known part: {L1} / {v1} = {tb} s.}}} Remaining time: {T} − {tb} = {tx} s.",
            "{if:kurgu == 2|Bekannter Teil: {L1} / {v1} + {tbek} = {tb} s (mit Wartezeit an der Haltestelle).|{if:kurgu == 4|Bekannter Teil: {L1} / {v1} + {L2} / {v2} = {tb} s.|{if:kurgu == 5|Der bekannte Teil sind die {tb} s im Stau.|Bekannter Teil: {L1} / {v1} = {tb} s.}}} Restzeit: {T} − {tb} = {tx} s.") },
        { kind: "number", points: 3, unit: "m/s", answer: "vx", decimals: 2,
          text: L3("Bilinmeyen bölümdeki sabit sürat kaç m/s olmalıdır?", "What must the constant speed in the unknown section be, in m/s?", "Wie groß muss die konstante Geschwindigkeit im unbekannten Abschnitt in m/s sein?"),
          partial: [{ points: 1, text: L3("Hızların aritmetik ortalamasını almadan süre üzerinden çözer.", "Solves via the times instead of averaging the speeds.", "Löst über die Zeiten statt die Geschwindigkeiten zu mitteln.") }],
          solution: L3("Bu bölümün uzunluğu {Lx} m'dir: v = {Lx} / {tx} = {vx} m/s. (Hızların aritmetik ortalaması alınmaz; ortalama sürat süreye göre belirlenir.)",
            "This section is {Lx} m long: v = {Lx} / {tx} = {vx} m/s. (The speeds are not simply averaged; the average speed is set by the times.)",
            "Dieser Abschnitt ist {Lx} m lang: v = {Lx} / {tx} = {vx} m/s. (Die Geschwindigkeiten werden nicht einfach gemittelt; die mittlere Geschwindigkeit hängt von den Zeiten ab.)") },
      ],
      scenarios: [
        { // k1 atlet: iki eşit yarı, ikinci yarının sürati bilinmiyor
          vars: { p: { values: [1, 2, 3, 4, 5, 6] }, L1: pk(120, 150, 180, 120, 180, 150), v1: pk(4, 5, 3, 7.5, 6, 7.5), vo: pk(4.8, 6, 4, 6, 4.8, 5),
            S: "2 * L1", tb: "L1 / v1", Lx: "L1", tbek: 0, L2: 0, v2: 0, ...son },
          figure: (v, f) => yolFig({ ikon: "person", k: 1.0, hedef: hedefEt(f), segs: [{ L: v.L1, v: "v_1 = " + f.$("v1") + " m/s", et: f.$("L1") + " m" }, { L: v.L1, v: "v_2 = ?", et: f.$("L1") + " m" }] })(v, f),
          text: X((w) => w("Bir atlet, düz bir koşu yolunu {L1} m'lik iki eşit yarıya ayırıyor ve ilk yarıyı {v1} m/s sabit süratle koşuyor. Atlet bütün yolda ortalama süratinin {vo} m/s olmasını istiyor. Aşağıdaki soruları cevaplayınız.",
            "An athlete divides a straight running track into two equal halves of {L1} m and runs the first half at a constant {v1} m/s. The athlete wants an average speed of {vo} m/s over the whole track. Answer the questions.",
            "Eine Athletin teilt eine gerade Laufstrecke in zwei gleiche Hälften von je {L1} m und läuft die erste Hälfte mit konstanten {v1} m/s. Sie möchte auf der ganzen Strecke eine Durchschnittsgeschwindigkeit von {vo} m/s erreichen. Beantworte die Fragen.")),
        },
        { // k2 tramvay: durakta bekleme süresi de toplam süreye girer
          vars: { p: { values: [1, 2, 3, 4, 5, 6] }, L1: pk(600, 600, 900, 600, 900, 1200), L2: pk(1200, 1000, 600, 600, 800, 1200), v1: pk(12, 10, 15, 15, 15, 12), tbek: pk(30, 60, 30, 40, 30, 40), vo: pk(10, 8, 10, 6, 10, 8),
            S: "L1 + L2", tb: "L1 / v1 + tbek", Lx: "L2", v2: 0, ...son },
          figure: (v, f) => yolFig({ ikon: "train", zemin: "ray", hedef: hedefEt(f), segs: [{ L: v.L1, v: "v_1 = " + f.$("v1") + " m/s", et: "L_1 = " + f.$("L1") + " m" }, { L: v.L2, v: "v_2 = ?", et: "L_2 = " + f.$("L2") + " m" }],
            dur: [{ at: v.L1, et: FC(f, "durak: ", "stop: ", "Halt: ") + f.$("tbek") + " s" }] })(v, f),
          text: X((w) => w("Bir tramvay, düz rayda ilk durağa kadar olan {L1} m'yi {v1} m/s sabit süratle gidiyor ve durakta {tbek} s bekliyor; sonra son durağa kadar olan {L2} m'yi sabit süratle gidecek. Hızlanma ve yavaşlama süreleri ihmal edilmektedir. Tramvayın bütün yolculuktaki (bekleme dâhil) ortalama süratinin {vo} m/s olması isteniyor. Aşağıdaki soruları cevaplayınız.",
            "A tram runs the {L1} m on a straight track to the first stop at a constant {v1} m/s and waits {tbek} s at the stop; it will then run the {L2} m to the last stop at a constant speed. Speeding up and slowing down are neglected. The tram's average speed over the whole trip (including the wait) is to be {vo} m/s. Answer the questions.",
            "Eine Straßenbahn fährt auf gerader Strecke die {L1} m bis zur ersten Haltestelle mit konstanten {v1} m/s und wartet dort {tbek} s; danach soll sie die {L2} m bis zur Endhaltestelle mit konstanter Geschwindigkeit fahren. Beschleunigen und Abbremsen werden vernachlässigt. Die Durchschnittsgeschwindigkeit der ganzen Fahrt (mit Wartezeit) soll {vo} m/s betragen. Beantworte die Fragen.")),
        },
        { // k3 kano: iskele–şamandıra gidiş–dönüş, dönüş sürati bilinmiyor
          vars: { p: { values: [1, 2, 3, 4, 5] }, L1: pk(150, 240, 150, 240, 240), v1: pk(2, 3, 2.5, 2, 1.5), vo: pk(2.4, 2, 3, 1.5, 2),
            S: "2 * L1", tb: "L1 / v1", Lx: "L1", tbek: 0, L2: 0, v2: 0, ...son },
          figure: golFig,
          text: X((w) => w("Durgun bir gölde iskele ile bir şamandıra arasındaki uzaklık {L1} m'dir. Bir kanocu iskeleden şamandıraya {v1} m/s sabit süratle gidiyor, şamandırayı dolanıp (dönüş süresi ihmal) sabit süratle iskeleye dönecek. Kanocu gidiş–dönüş boyunca ortalama süratinin {vo} m/s olmasını istiyor. Aşağıdaki soruları cevaplayınız.",
            "On a still lake the distance between a pier and a buoy is {L1} m. A canoeist paddles from the pier to the buoy at a constant {v1} m/s, rounds the buoy (turning time neglected) and will paddle back to the pier at a constant speed. The canoeist wants an average speed of {vo} m/s for the round trip. Answer the questions.",
            "Auf einem stillen See sind Steg und Boje {L1} m voneinander entfernt. Ein Kanufahrer paddelt mit konstanten {v1} m/s vom Steg zur Boje, umrundet sie (Wendezeit vernachlässigt) und paddelt mit konstanter Geschwindigkeit zurück. Er möchte für Hin- und Rückweg eine Durchschnittsgeschwindigkeit von {vo} m/s erreichen. Beantworte die Fragen.")),
        },
        { // k4 bisikletli: düz yol + yokuş yukarı (bilinen), yokuş aşağı (bilinmeyen)
          vars: { p: { values: [1, 2, 3, 4, 5, 6] }, L1: pk(1200, 1200, 1800, 2400, 1800, 2400), v1: pk(10, 12, 10, 8, 12, 10), L2: pk(900, 1200, 900, 1200, 600, 1200), v2: pk(5, 3, 4, 5, 4, 5), vo: pk(7.5, 6, 7.5, 7.5, 8, 8),
            S: "L1 + 2 * L2", tb: "L1 / v1 + L2 / v2", Lx: "L2", tbek: 0, ...son },
          figure: (v, f) => {
            const s = f.svg(340, 168), yz = 112, x0 = 20, W = 300, top = v.L1 + 2 * v.L2, w1 = (W * v.L1) / top, w2 = (W * v.L2) / top, h = 34;
            const xa = x0 + w1, xb = xa + w2, xc = xb + w2;
            s.add(f.polyline([[x0, yz], [xa, yz], [xb, yz - h], [xc, yz]], "ln thick"), f.line(x0, yz + 2, xc, yz + 2, "thin"));
            s.add(f.simgeBuyuk("bike", x0 + 22, yz - 15, 1.0));
            s.add(f.text(x0 + w1 / 2, yz - 44, "v_1 = " + f.$("v1") + " m/s", { cls: "mut", halo: true }), f.text(xa + w2 / 2 - 18, yz - h - 26, "v_2 = " + f.$("v2") + " m/s", { cls: "mut", halo: true }), f.text(xb + w2 / 2 + 16, yz - h - 8, "v_3 = ?", { cls: "mut", halo: true }));
            s.add(f.dimH(x0, xa, yz + 18, f.$("L1") + " m", true, true), f.dimH(xa, xb, yz + 18, f.$("L2") + " m", true, true), f.dimH(xb, xc, yz + 18, f.$("L2") + " m", true, true));
            s.add(f.text(330, 14, hedefEt(f), { halo: true, a: "end" }));
            return s;
          },
          text: X((w) => w("Bir bisikletli, {L1} m'lik düz yolu {v1} m/s sabit süratle, ardından {L2} m'lik yokuşu yukarı doğru {v2} m/s sabit süratle çıkıyor; tepeden sonra yine {L2} m'lik yokuşu sabit süratle inecek (şekildeki uzunluklar yol boyuncadır). Bisikletli bütün yolda ortalama süratinin {vo} m/s olmasını istiyor. Aşağıdaki soruları cevaplayınız.",
            "A cyclist rides {L1} m of flat road at a constant {v1} m/s, then climbs a {L2} m slope at a constant {v2} m/s; after the top the cyclist will ride down another {L2} m slope at a constant speed (lengths in the figure are measured along the road). The cyclist wants an average speed of {vo} m/s over the whole route. Answer the questions.",
            "Ein Radfahrer fährt {L1} m ebene Straße mit konstanten {v1} m/s, dann einen {L2} m langen Anstieg mit konstanten {v2} m/s hinauf; nach der Kuppe will er eine ebenfalls {L2} m lange Abfahrt mit konstanter Geschwindigkeit hinunterfahren (Längen in der Abbildung entlang der Straße). Er möchte auf der ganzen Strecke eine Durchschnittsgeschwindigkeit von {vo} m/s erreichen. Beantworte die Fragen.")),
        },
        { // k5 otomobil: ilk bölüm süreyle verilmiş (trafik), kalan yolun sürati bilinmiyor
          vars: { p: { values: [1, 2, 3, 4, 5, 6] }, S: pk(18000, 24000, 30000, 36000, 30000, 24000), v1: pk(15, 15, 15, 15, 10, 10), tb: pk(300, 600, 900, 300, 300, 600), vo: pk(20, 20, 20, 24, 25, 20),
            L1: "v1 * tb", Lx: "S - L1", tbek: 0, L2: 0, v2: 0, ...son },
          figure: (v, f) => yolFig({ ikon: "car", hedef: hedefEt(f), top: "S = " + f.$("S") + " m",
            ust: "t_1 = " + f.$("tb") + " s",
            segs: [{ L: v.v1 * v.tb, v: "v_1 = " + f.$("v1") + " m/s", et: "", a: "start" }, { L: v.S - v.v1 * v.tb, v: "v_2 = ?", et: "" }] })(v, f),
          text: X((w) => w("Bir otomobil, toplam uzunluğu {S} m olan düz bir yolculuğun başında sıkışık trafikte {tb} s boyunca {v1} m/s sabit süratle ilerliyor; yolun geri kalanını sabit süratle gidecek. Sürücü bütün yolculuktaki ortalama süratin {vo} m/s olmasını istiyor. Aşağıdaki soruları cevaplayınız.",
            "At the start of a straight {S} m journey a car moves in heavy traffic at a constant {v1} m/s for {tb} s; it will cover the rest of the way at a constant speed. The driver wants an average speed of {vo} m/s for the whole journey. Answer the questions.",
            "Zu Beginn einer geraden Fahrt von insgesamt {S} m fährt ein Auto {tb} s lang im Stau mit konstanten {v1} m/s; den Rest der Strecke soll es mit konstanter Geschwindigkeit fahren. Der Fahrer möchte für die ganze Fahrt eine Durchschnittsgeschwindigkeit von {vo} m/s erreichen. Beantworte die Fragen.")),
        },
      ],
    });
  }

  // ---------- Aile "hareket-a48" (9 | hareket, açık uçlu, zor): yol ve süre (1. adım), yer değiştirme (2. adım) → ortalama sürat ve ortalama hız ----------
  {
    const { X, FC, L3 } = QB.ORTAK;
    const pk = (...a) => `pick(p, ${a.join(", ")})`;
    const ort = { vs: "Y / T", vh: "D / T" };
    // kuzey oku (üstten görünüş)
    const kuzey = (f, x, y) => f.arrow(x, y + 26, x, y, "ln") + f.text(x + 10, y + 4, FC(f, "K", "N", "N"), { cls: "b", a: "start" });
    QB.add({
      id: "yazili-hareket-yol-yer-degistirme-cok-yonlu", subject: "fizik", topic: "hareket", grade: 9, level: 3,
      aile: "hareket-a48",
      type: "yazili", celdiriciIsaret: true,
      parts: [
        { kind: "number", points: 2, unit: "s", answer: "T", decimals: 0,
          text: L3("Hareketin tamamı kaç saniye sürer?", "How many seconds does the whole motion last?", "Wie viele Sekunden dauert die gesamte Bewegung?"),
          solution: L3("1. adım (her bölümün süresi = uzunluk / sürat): {if:kurgu == 1|{a} / {v1} + {b} / {v2} = {t1} + {t2}|{if:kurgu == 2|{L} / {v1} + {d} / {v2} = {t1} + {t2}|{if:kurgu == 3|({a1} + {b} + {a2}) / {v} = {Y} / {v}|{if:kurgu == 4|πr / v = 3 · {r} / {v} = {Y} / {v}|{h} / {v1} + {d} / {v2} + {h} / {v3} = {t1} + {t2} + {t3}}}}} = {T} s.",
            "Step 1 (time of each section = length / speed): {if:kurgu == 1|{a} / {v1} + {b} / {v2} = {t1} + {t2}|{if:kurgu == 2|{L} / {v1} + {d} / {v2} = {t1} + {t2}|{if:kurgu == 3|({a1} + {b} + {a2}) / {v} = {Y} / {v}|{if:kurgu == 4|πr / v = 3 · {r} / {v} = {Y} / {v}|{h} / {v1} + {d} / {v2} + {h} / {v3} = {t1} + {t2} + {t3}}}}} = {T} s.",
            "1. Schritt (Zeit jedes Abschnitts = Länge / Geschwindigkeit): {if:kurgu == 1|{a} / {v1} + {b} / {v2} = {t1} + {t2}|{if:kurgu == 2|{L} / {v1} + {d} / {v2} = {t1} + {t2}|{if:kurgu == 3|({a1} + {b} + {a2}) / {v} = {Y} / {v}|{if:kurgu == 4|πr / v = 3 · {r} / {v} = {Y} / {v}|{h} / {v1} + {d} / {v2} + {h} / {v3} = {t1} + {t2} + {t3}}}}} = {T} s.") },
        { kind: "number", points: 2, unit: "m/s", answer: "vs", decimals: 2,
          text: L3("Bütün hareket boyunca ortalama sürat kaç m/s'dir?", "What is the average speed over the whole motion, in m/s?", "Wie groß ist die mittlere Bahngeschwindigkeit über die gesamte Bewegung in m/s?"),
          solution: L3("Alınan toplam yol {Y} m'dir: ortalama sürat = yol / süre = {Y} / {T} = {vs} m/s.", "The total distance travelled is {Y} m: average speed = distance / time = {Y} / {T} = {vs} m/s.", "Der gesamte zurückgelegte Weg beträgt {Y} m: mittlere Bahngeschwindigkeit = Weg / Zeit = {Y} / {T} = {vs} m/s.") },
        { kind: "number", points: 3, unit: "m", answer: "D", decimals: 1,
          text: L3("Hareketlinin yer değiştirmesinin büyüklüğü kaç m'dir?", "What is the magnitude of the displacement, in m?", "Wie groß ist der Betrag der Verschiebung in m?"),
          partial: [{ points: 1, text: L3("Yer değiştirmeyi başlangıçtan bitişe çizilen vektör olarak alır (yol ile karıştırmaz).", "Takes the displacement as the vector from start to finish (does not confuse it with distance).", "Nimmt die Verschiebung als Vektor vom Start zum Ziel (verwechselt sie nicht mit dem Weg).") }],
          solution: L3("2. adım (başlangıçtan bitişe vektör): {if:kurgu == 1|doğuya {a} m ve kuzeye {b} m birbirine dik: √({a}² + {b}²) = {D} m.|{if:kurgu == 2|aynı doğrultuda zıt yönlü iki bölüm: {L} − {d} = {D} m.|{if:kurgu == 3|doğu yönünde toplam {a1} + {a2} = {A} m, kuzeye {b} m: √({A}² + {b}²) = {D} m.|{if:kurgu == 4|yarım turda başlangıç ve bitiş noktaları çapın iki ucudur: 2r = 2 · {r} = {D} m.|dron yine yerde biter; yukarı ve aşağı yer değiştirmeler birbirini götürür, geriye yatay {D} m kalır.}}}}",
            "Step 2 (vector from start to finish): {if:kurgu == 1|{a} m east and {b} m north are perpendicular: √({a}² + {b}²) = {D} m.|{if:kurgu == 2|two sections on the same line in opposite directions: {L} − {d} = {D} m.|{if:kurgu == 3|in total {a1} + {a2} = {A} m east and {b} m north: √({A}² + {b}²) = {D} m.|{if:kurgu == 4|after half a lap the start and end points are the two ends of a diameter: 2r = 2 · {r} = {D} m.|the drone ends on the ground again; the up and down displacements cancel, leaving {D} m horizontally.}}}}",
            "2. Schritt (Vektor vom Start zum Ziel): {if:kurgu == 1|{a} m nach Osten und {b} m nach Norden stehen senkrecht: √({a}² + {b}²) = {D} m.|{if:kurgu == 2|zwei Abschnitte auf derselben Linie in entgegengesetzter Richtung: {L} − {d} = {D} m.|{if:kurgu == 3|insgesamt {a1} + {a2} = {A} m nach Osten und {b} m nach Norden: √({A}² + {b}²) = {D} m.|{if:kurgu == 4|nach einer halben Runde sind Start und Ziel die Enden eines Durchmessers: 2r = 2 · {r} = {D} m.|die Drohne landet wieder am Boden; Auf- und Abwärtsverschiebung heben sich auf, übrig bleiben {D} m waagerecht.}}}}") },
        { kind: "number", points: 3, unit: "m/s", answer: "vh", decimals: 2,
          text: L3("Ortalama hızın büyüklüğü kaç m/s'dir? (Ortalama hız = yer değiştirme / süre)", "What is the magnitude of the average velocity, in m/s? (average velocity = displacement / time)", "Wie groß ist der Betrag der mittleren Geschwindigkeit in m/s? (mittlere Geschwindigkeit = Verschiebung / Zeit)"),
          solution: L3("Ortalama hız = {D} / {T} = {vh} m/s. Yer değiştirme yoldan küçük olduğu için ortalama hız ortalama süratten küçüktür.", "Average velocity = {D} / {T} = {vh} m/s. Because the displacement is smaller than the distance, the average velocity is smaller than the average speed.", "Mittlere Geschwindigkeit = {D} / {T} = {vh} m/s. Da die Verschiebung kleiner als der Weg ist, ist sie kleiner als die mittlere Bahngeschwindigkeit.") },
      ],
      scenarios: [
        { // k1 yaya: doğuya sonra kuzeye (dik iki bölüm, farklı süratler)
          vars: { p: { values: [1, 2, 3, 4, 5, 6] }, a: pk(240, 300, 200, 480, 720, 400), b: pk(320, 400, 480, 360, 300, 300), v1: pk(1.5, 1, 1.25, 1.5, 2, 2), v2: pk(2, 2, 2, 2, 1.25, 1),
            t1: "a / v1", t2: "b / v2", t3: 0, T: "t1 + t2", Y: "a + b", D: "sqrt(a * a + b * b)", ...ort },
          figure: (v, f) => {
            const s = f.svg(340, 220), k = Math.min(230 / v.a, 150 / v.b), x0 = 60, y0 = 186, x1 = x0 + v.a * k, y1 = y0 - v.b * k;
            s.add(kuzey(f, 22, 14), f.dot(x0, y0), f.text(x0 - 10, y0 + 2, "A", { cls: "b", a: "end" }), f.dot(x1, y1), f.text(x1 + 8, y1, "B", { cls: "b", a: "start" }));
            s.add(f.arrow(x0, y0, x1 - 2, y0, "ln"), f.arrow(x1, y0, x1, y1 + 2, "ln"));
            s.add(f.text((x0 + x1) / 2, y0 + 14, f.$("a") + " m, v_1 = " + f.$("v1") + " m/s", { cls: "mut", halo: true }));
            s.add(f.text(x1 - 8, (y0 + y1) / 2 - 8, f.$("b") + " m", { cls: "mut", halo: true, a: "end" }), f.text(x1 - 8, (y0 + y1) / 2 + 8, "v_2 = " + f.$("v2") + " m/s", { cls: "mut", halo: true, a: "end" }));
            return s;
          },
          text: X((w) => w("Bir yaya, A noktasından başlayarak düz bir caddede {a} m doğuya {v1} m/s sabit süratle, sonra köşeden dönüp dik bir sokakta {b} m kuzeye {v2} m/s sabit süratle yürüyerek B noktasına varıyor (köşede dönme süresi ihmal). Aşağıdaki soruları cevaplayınız.",
            "Starting at point A, a pedestrian walks {a} m east along a straight avenue at a constant {v1} m/s, then turns at the corner and walks {b} m north along a perpendicular street at a constant {v2} m/s, reaching point B (turning time neglected). Answer the questions.",
            "Eine Fußgängerin geht von Punkt A aus {a} m auf einer geraden Allee nach Osten mit konstanten {v1} m/s, biegt an der Ecke ab und geht {b} m auf einer senkrechten Straße nach Norden mit konstanten {v2} m/s bis zum Punkt B (Abbiegezeit vernachlässigt). Beantworte die Fragen.")),
        },
        { // k2 yüzücü: havuz boyunca gidiş, dönüşte yolun bir kısmı (aynı doğrultu, zıt yön)
          vars: { p: { values: [1, 2, 3, 4, 5] }, L: pk(50, 50, 50, 50, 25), d: pk(10, 15, 20, 25, 10), v1: pk(1.25, 1.25, 1.25, 2, 1.25), v2: pk(1, 1.5, 2, 1, 2),
            t1: "L / v1", t2: "d / v2", t3: 0, T: "t1 + t2", Y: "L + d", D: "L - d", ...ort },
          figure: (v, f) => {
            const s = f.svg(340, 160), x0 = 30, W = 280, k = W / v.L, xd = x0 + W - v.d * k;
            s.add(f.rect(x0, 44, W, 72, "liq"), f.rect(x0, 44, W, 72, "ln"));
            s.add(f.text(x0 + 6, 58, "A", { cls: "b", a: "start" }), f.dot(x0 + 2, 70), f.dot(xd, 92), f.text(xd, 106, "B", { cls: "b" }));
            s.add(f.arrow(x0 + 4, 70, x0 + W - 4, 70, "ln"), f.text(x0 + W / 2, 60, "v_1 = " + f.$("v1") + " m/s", { cls: "mut", halo: true }));
            s.add(f.arrow(x0 + W - 4, 92, xd + 2, 92, "ln"), f.text(xd - 6, 92, "v_2 = " + f.$("v2") + " m/s", { cls: "mut", halo: true, a: "end" }));
            s.add(f.dimH(x0, x0 + W, 28, "L = " + f.$("L") + " m", false, true), f.dimH(xd, x0 + W, 132, f.$("d") + " m", true, true));
            return s;
          },
          text: X((w) => w("Bir yüzücü, {L} m uzunluğundaki bir havuzun A ucundan başlayarak karşı duvara kadar {v1} m/s sabit süratle yüzüyor; duvarda dönüp aynı kulvarda {d} m geri {v2} m/s sabit süratle yüzerek B noktasında duruyor (dönüş süresi ihmal). Aşağıdaki soruları cevaplayınız.",
            "Starting at end A of a {L} m pool, a swimmer swims to the opposite wall at a constant {v1} m/s, turns and swims {d} m back along the same lane at a constant {v2} m/s, stopping at point B (turning time neglected). Answer the questions.",
            "Ein Schwimmer startet am Ende A eines {L} m langen Beckens, schwimmt mit konstanten {v1} m/s bis zur gegenüberliegenden Wand, wendet und schwimmt auf derselben Bahn {d} m mit konstanten {v2} m/s zurück bis zum Punkt B (Wendezeit vernachlässigt). Beantworte die Fragen.")),
        },
        { // k3 robot süpürge: doğu–kuzey–doğu (üç bölüm, merdiven biçimli yol, sabit sürat)
          vars: { p: { values: [1, 2, 3, 4, 5] }, a1: pk(1.5, 1.2, 2, 1, 0.8), a2: pk(2.5, 2, 2.8, 2, 1.6), b: pk(3, 2.4, 3.6, 4, 3.2), v: pk(0.35, 0.28, 0.42, 0.35, 0.28),
            A: "a1 + a2", Y: "a1 + b + a2", T: "Y / v", t1: 0, t2: 0, t3: 0, D: "sqrt(A * A + b * b)", ...ort },
          figure: (v, f) => {
            const s = f.svg(340, 220), k = Math.min(220 / (v.a1 + v.a2), 140 / v.b), x0 = 70, y0 = 180;
            const xa = x0 + v.a1 * k, yb = y0 - v.b * k, xc = xa + v.a2 * k;
            s.add(f.rect(48, 18, 282, 190, "ln"), kuzey(f, 20, 20));
            s.add(f.simgeBuyuk("robot", x0 - 4, y0 + 2, 0.7), f.text(x0 - 24, y0, "A", { cls: "b", a: "end" }), f.dot(xc, yb), f.text(xc, yb - 12, "B", { cls: "b" }));
            s.add(f.arrow(x0 + 10, y0, xa - 2, y0, "ln"), f.arrow(xa, y0, xa, yb + 2, "ln"), f.arrow(xa, yb, xc - 2, yb, "ln"));
            s.add(f.text((x0 + xa) / 2 + 6, y0 + 14, f.$("a1") + " m", { cls: "mut", halo: true }), f.text(xa + 8, (y0 + yb) / 2, f.$("b") + " m", { cls: "mut", halo: true, a: "start" }), f.text((xa + xc) / 2, yb + 14, f.$("a2") + " m", { cls: "mut", halo: true }));
            s.add(f.text(320, 194, "v = " + f.$("v") + " m/s", { cls: "mut", halo: true, a: "end" }));
            return s;
          },
          text: X((w) => w("Bir robot süpürge, odanın A köşesine yakın bir noktadan başlayarak {v} m/s sabit süratle önce {a1} m doğuya, sonra {b} m kuzeye, en son {a2} m doğuya giderek B noktasında duruyor (dönüş süreleri ihmal). Aşağıdaki soruları cevaplayınız.",
            "Starting at point A near a corner of a room, a robot vacuum moves at a constant {v} m/s first {a1} m east, then {b} m north and finally {a2} m east, stopping at point B (turning times neglected). Answer the questions.",
            "Ein Saugroboter startet am Punkt A nahe einer Zimmerecke und fährt mit konstanten {v} m/s zuerst {a1} m nach Osten, dann {b} m nach Norden und zuletzt {a2} m nach Osten bis zum Punkt B (Drehzeiten vernachlässigt). Beantworte die Fragen.")),
        },
        { // k4 koşucu: dairesel pistte yarım tur (eğri yol, çap kadar yer değiştirme)
          vars: { p: { values: [1, 2, 3, 4, 5, 6] }, r: pk(20, 30, 50, 40, 60, 25), v: pk(6, 7.5, 6, 7.5, 6, 7.5),
            Y: "3 * r", T: "Y / v", t1: 0, t2: 0, t3: 0, D: "2 * r", ...ort },
          figure: (v, f) => {
            const s = f.svg(340, 220), cx = 170, cy = 120, R = 90;
            s.add(f.path(`M ${cx - R} ${cy} A ${R} ${R} 0 0 1 ${cx + R} ${cy}`, "ln thick"), f.path(`M ${cx - R} ${cy} A ${R} ${R} 0 0 0 ${cx + R} ${cy}`, "dash"));
            s.add(f.arrow(cx + R * Math.cos(0.5), cy - R * Math.sin(0.5), cx + R * Math.cos(0.32), cy - R * Math.sin(0.32), "ln"));
            s.add(f.dot(cx - R, cy), f.text(cx - R - 8, cy, "A", { cls: "b", a: "end" }), f.dot(cx + R, cy), f.text(cx + R + 8, cy, "B", { cls: "b", a: "start" }));
            s.add(f.dot(cx, cy, 2), f.text(cx, cy + 12, "O", { cls: "mut" }), f.line(cx, cy, cx - R * Math.cos(1.0), cy - R * Math.sin(1.0), "thin"), f.text(cx - 54, cy - 46, "r = " + f.$("r") + " m", { cls: "mut", halo: true, a: "end" }));
            s.add(f.text(cx, 14, "v = " + f.$("v") + " m/s", { cls: "mut", halo: true }));
            return s;
          },
          text: X((w) => w("Yarıçapı {r} m olan dairesel bir koşu pistinde bir koşucu, A noktasından B noktasına pistin yarısını (yarım tur) {v} m/s sabit süratle koşuyor. (π = 3 alınız.) Aşağıdaki soruları cevaplayınız.",
            "On a circular running track of radius {r} m a runner runs half of the track (half a lap) from point A to point B at a constant {v} m/s. (Take π = 3.) Answer the questions.",
            "Auf einer kreisförmigen Laufbahn mit dem Radius {r} m läuft ein Läufer eine halbe Runde von Punkt A nach Punkt B mit konstanten {v} m/s. (Nimm π = 3.) Beantworte die Fragen.")),
        },
        { // k5 dron: yukarı – yatay – aşağı (U biçimli yol; düşey yer değiştirmeler birbirini götürür)
          vars: { p: { values: [1, 2, 3, 4, 5, 6] }, h: pk(20, 40, 50, 60, 40, 60), d: pk(100, 120, 150, 240, 200, 150), v1: pk(2, 2, 5, 4, 4, 2), v2: pk(10, 12, 10, 8, 10, 10), v3: pk(4, 4, 2, 2, 2, 4),
            t1: "h / v1", t2: "d / v2", t3: "h / v3", T: "t1 + t2 + t3", Y: "2 * h + d", D: "d", ...ort },
          figure: (v, f) => {
            const s = f.svg(340, 180), k = Math.min(230 / v.d, 110 / v.h), x0 = 60, yz = 160, yt = yz - v.h * k, x1 = x0 + v.d * k;
            s.add(f.ground(20, 330, yz), f.dron(x0 - 26, yz - 4), f.dot(x0, yz), f.text(x0, yz + 16, "A", { cls: "b", halo: true }), f.text(x1, yz + 16, "B", { cls: "b", halo: true }));
            s.add(f.arrow(x0, yz, x0, yt + 2, "ln"), f.arrow(x0, yt, x1 - 2, yt, "ln"), f.arrow(x1, yt, x1, yz - 2, "ln"));
            s.add(f.text(x0 + 8, (yz + yt) / 2 - 8, "h = " + f.$("h") + " m", { cls: "mut", halo: true, a: "start" }), f.text(x0 + 8, (yz + yt) / 2 + 8, "v_1 = " + f.$("v1") + " m/s", { cls: "mut", halo: true, a: "start" }));
            s.add(f.text((x0 + x1) / 2, yt - 22, f.$("d") + " m", { cls: "mut", halo: true }), f.text((x0 + x1) / 2, yt - 8, "v_2 = " + f.$("v2") + " m/s", { cls: "mut", halo: true }));
            s.add(f.text(x1 - 8, (yz + yt) / 2, "v_3 = " + f.$("v3") + " m/s", { cls: "mut", halo: true, a: "end" }));
            return s;
          },
          text: X((w) => w("Bir kargo dronu, yerdeki A noktasından düşey olarak {h} m yukarı {v1} m/s sabit süratle yükseliyor, aynı yükseklikte {d} m yatay olarak {v2} m/s sabit süratle uçuyor, sonra düşey olarak {v3} m/s sabit süratle inip yerdeki B noktasına konuyor (yön değiştirme süreleri ihmal). Aşağıdaki soruları cevaplayınız.",
            "A cargo drone rises vertically {h} m from point A on the ground at a constant {v1} m/s, flies {d} m horizontally at the same height at a constant {v2} m/s, then descends vertically at a constant {v3} m/s and lands at point B on the ground (times for changing direction neglected). Answer the questions.",
            "Eine Lieferdrohne steigt vom Punkt A am Boden senkrecht {h} m mit konstanten {v1} m/s auf, fliegt in derselben Höhe {d} m waagerecht mit konstanten {v2} m/s und sinkt dann senkrecht mit konstanten {v3} m/s bis zum Punkt B am Boden (Zeiten für Richtungswechsel vernachlässigt). Beantworte die Fragen.")),
        },
      ],
    });
  }
})();
