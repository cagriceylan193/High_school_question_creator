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
})();
