// FİZİK · hareket (11. sınıf, açık uçlu ×4) — K14 parti 52 (#117), aile52.
//   yazili-hareket-iki-isaret-arasi : iki işaret noktası arasında sabit ivmeli hareket (tren, bisikletli, tekne, hava rayı kızağı, otomobil); ivme, süre, orta noktadaki hız
// Şekiller ölçekli (hız okları hızla orantılı). Cevaplar kodla hesaplanır; tools/solvers-aile52.js hareketi zaman adımlarıyla bağımsız benzetir.
(function () {
  "use strict";
  const nf = (f, x) => f.n(x, Math.abs(x - Math.round(x)) < 1e-9 ? 0 : Math.abs(x * 10 - Math.round(x * 10)) < 1e-9 ? 1 : 2);

  // ================= 1) iki işaret arası =================
  {
    const { X, L3 } = QB.ORTAK;
    const AC = "abs(vB ^ 2 - vA ^ 2) / (2 * d)", TT = "2 * d / (vA + vB)", VM = "sqrt((vA ^ 2 + vB ^ 2) / 2)";
    // A (x = 50) ve B (x = 250) işaretleri; hız okları aynı ölçekle (px / (m/s)); cisim A noktasında
    function isaretFig(f, v, tur) {
      const s = f.svg(340, 176), xa = 50, xb = 228, yz = 124, k = 70 / Math.max(v.vA, v.vB);
      const la = v.vA * k, lb = v.vB * k, ya = yz - 62;
      if (tur === "tren") s.add(f.zemin("ray", 10, 330, yz), f.simgeBuyuk("train", xa, yz - 17, 1.3));
      else if (tur === "bisiklet") s.add(f.zemin("beton", 10, 330, yz), f.simgeBuyuk("bike", xa, yz - 17, 1.3));
      else if (tur === "tekne") s.add(f.su(10, 330, yz), f.rect(10, yz, 320, 10, "liq"), f.tekne(xa, yz + 2, "", 50));
      else if (tur === "ray") s.add(f.line(10, yz, 330, yz, "ln thick"), f.zemin("plain", 10, 330, yz + 14), f.line(30, yz, 30, yz + 14), f.line(310, yz, 310, yz + 14), f.nesne("block", xa - 18, yz - 16, 36, 16, ""));
      else s.add(f.zemin("beton", 10, 330, yz), f.car(xa - 24, yz - 2, 48));
      s.add(f.dashed(xa, yz + 2, xa, ya), f.dashed(xb, yz + 2, xb, ya),
        f.text(xa, ya - 32, "A", { cls: "b", halo: true }), f.text(xb, ya - 32, "B", { cls: "b", halo: true }),
        f.arrow(xa, ya, xa + la, ya, "acc", 8), f.arrow(xb, ya, xb + lb, ya, "acc", 8),
        f.text(xa, ya - 13, "v_A = " + nf(f, v.vA) + " m/s", { a: "start", cls: "b", halo: true }),
        f.text(xb, ya - 13, "v_B = " + nf(f, v.vB) + " m/s", { a: "start", cls: "b", halo: true }),
        f.dimH(xa, xb, yz + 30, "d = " + nf(f, v.d) + " m", true, true));
      return s;
    }
    QB.add({
      id: "yazili-hareket-iki-isaret-arasi", subject: "fizik", topic: "hareket", grade: 11, level: 2,
      aile: "aile52-hareket-iki-isaret", type: "yazili", skills: ["hesap", "gerekce"],
      parts: [
        { kind: "number", points: 2, unit: "m/s²", answer: AC, decimals: 2,
          text: L3("A ile B noktaları arasındaki hareketin ivmesinin büyüklüğünü bulunuz.", "Find the magnitude of the acceleration between points A and B.", "Bestimme den Betrag der Beschleunigung zwischen den Punkten A und B."),
          partial: [{ points: 1, text: L3("Zamansız hız bağıntısını yazar: v_B² = v_A² + 2·a·d.", "Writes the time-free relation v_B² = v_A² + 2·a·d.", "Schreibt die zeitfreie Beziehung v_B² = v_A² + 2·a·d.") }],
          solution: L3("v<sub>B</sub>² = v<sub>A</sub>² + 2·a·d → |a| = |{vB}² − {vA}²| / (2·{d}) = {=" + AC + ":2} m/s²", "v<sub>B</sub>² = v<sub>A</sub>² + 2·a·d → |a| = |{vB}² − {vA}²| / (2·{d}) = {=" + AC + ":2} m/s²", "v<sub>B</sub>² = v<sub>A</sub>² + 2·a·d → |a| = |{vB}² − {vA}²| / (2·{d}) = {=" + AC + ":2} m/s²") },
        { kind: "number", points: 2, unit: "s", answer: TT, decimals: 2,
          text: L3("Cismin A noktasından B noktasına kaç saniyede ulaştığını bulunuz.", "Find how many seconds the object takes to get from A to B.", "Bestimme, in wie vielen Sekunden der Körper von A nach B gelangt."),
          partial: [{ points: 1, text: L3("Sabit ivmede ortalama hızı (v<sub>A</sub> + v<sub>B</sub>) / 2 olarak alır.", "Takes the average velocity as (v<sub>A</sub> + v<sub>B</sub>) / 2 for constant acceleration.", "Nimmt bei konstanter Beschleunigung die mittlere Geschwindigkeit als (v<sub>A</sub> + v<sub>B</sub>) / 2.") }],
          solution: L3("d = (v<sub>A</sub> + v<sub>B</sub>)/2 · t → t = 2·{d} / ({vA} + {vB}) = {=" + TT + ":2} s", "d = (v<sub>A</sub> + v<sub>B</sub>)/2 · t → t = 2·{d} / ({vA} + {vB}) = {=" + TT + ":2} s", "d = (v<sub>A</sub> + v<sub>B</sub>)/2 · t → t = 2·{d} / ({vA} + {vB}) = {=" + TT + ":2} s") },
        { kind: "number", points: 3, unit: "m/s", answer: VM, decimals: 2,
          text: L3("Cismin A ile B'nin tam ortasındaki noktadan (A'dan d/2 uzakta) geçerken sahip olduğu hızın büyüklüğünü bulunuz.", "Find the speed of the object as it passes the point exactly halfway between A and B (d/2 from A).", "Bestimme den Betrag der Geschwindigkeit des Körpers im Punkt genau in der Mitte zwischen A und B (d/2 von A)."),
          partial: [{ points: 1, text: L3("Orta nokta için v² = v<sub>A</sub>² + 2·a·(d/2) yazar.", "Writes v² = v<sub>A</sub>² + 2·a·(d/2) for the midpoint.", "Schreibt v² = v<sub>A</sub>² + 2·a·(d/2) für den Mittelpunkt.") }, { points: 1, text: L3("İvmenin işaretini (hızlanma/yavaşlama) doğru kullanır.", "Uses the sign of the acceleration (speeding up/slowing down) correctly.", "Verwendet das Vorzeichen der Beschleunigung (schneller/langsamer werden) richtig.") }],
          solution: L3("v² = v<sub>A</sub>² + (v<sub>B</sub>² − v<sub>A</sub>²)/2 = ({vA}² + {vB}²) / 2 → v = {=" + VM + ":2} m/s", "v² = v<sub>A</sub>² + (v<sub>B</sub>² − v<sub>A</sub>²)/2 = ({vA}² + {vB}²) / 2 → v = {=" + VM + ":2} m/s", "v² = v<sub>A</sub>² + (v<sub>B</sub>² − v<sub>A</sub>²)/2 = ({vA}² + {vB}²) / 2 → v = {=" + VM + ":2} m/s") },
        { kind: "text",
          text: L3("Bir öğrenci, orta noktadaki hızın (v<sub>A</sub> + v<sub>B</sub>) / 2 olması gerektiğini söylüyor. Bu değeri hesaplayıp 3. maddedeki sonucunuzla karşılaştırınız; farkın nedenini, cismin yolun iki yarısında geçirdiği sürelerle açıklayınız.", "A student claims that the speed at the midpoint must be (v<sub>A</sub> + v<sub>B</sub>) / 2. Calculate this value, compare it with your result in part 3 and explain the difference using the times the object spends on the two halves of the path.", "Ein Schüler behauptet, die Geschwindigkeit im Mittelpunkt müsse (v<sub>A</sub> + v<sub>B</sub>) / 2 sein. Berechne diesen Wert, vergleiche ihn mit deinem Ergebnis aus Teil 3 und erkläre den Unterschied mit den Zeiten, die der Körper auf den beiden Hälften des Weges verbringt."),
          model: L3("(v<sub>A</sub> + v<sub>B</sub>) / 2 = ({vA} + {vB}) / 2 = {=(vA+vB)/2:2} m/s; orta noktadaki hız ise {=" + VM + ":2} m/s, yani daha büyüktür. (v<sub>A</sub> + v<sub>B</sub>) / 2, toplam sürenin yarısındaki hızdır. {if:vB > vA|Cisim hızlandığı için yolun ilk (yavaş) yarısında daha uzun kalır; orta noktaya sürenin yarısından sonra varır ve o ana kadar hızı artmaya devam etmiştir.|Cisim yavaşladığı için yolun ilk (hızlı) yarısını daha kısa sürede geçer; orta noktaya sürenin yarısından önce varır ve o anda hızı henüz fazla azalmamıştır.} Bu yüzden yolun ortasındaki hız, sürenin ortasındaki hızdan büyüktür.", "(v<sub>A</sub> + v<sub>B</sub>) / 2 = ({vA} + {vB}) / 2 = {=(vA+vB)/2:2} m/s, whereas the speed at the midpoint is {=" + VM + ":2} m/s, i.e. larger. (v<sub>A</sub> + v<sub>B</sub>) / 2 is the speed at half of the total time. {if:vB > vA|Because the object speeds up, it stays longer on the first (slower) half of the path; it reaches the midpoint after half of the time, and its speed has kept increasing until then.|Because the object slows down, it covers the first (faster) half of the path in a shorter time; it reaches the midpoint before half of the time, when its speed has not yet dropped much.} Therefore the speed at the middle of the path is larger than the speed at the middle of the time.", "(v<sub>A</sub> + v<sub>B</sub>) / 2 = ({vA} + {vB}) / 2 = {=(vA+vB)/2:2} m/s; die Geschwindigkeit im Mittelpunkt beträgt dagegen {=" + VM + ":2} m/s, ist also größer. (v<sub>A</sub> + v<sub>B</sub>) / 2 ist die Geschwindigkeit zur Hälfte der Gesamtzeit. {if:vB > vA|Da der Körper schneller wird, bleibt er länger auf der ersten (langsameren) Hälfte des Weges; er erreicht den Mittelpunkt erst nach der halben Zeit, und bis dahin ist seine Geschwindigkeit weiter gestiegen.|Da der Körper langsamer wird, legt er die erste (schnellere) Hälfte des Weges in kürzerer Zeit zurück; er erreicht den Mittelpunkt vor der halben Zeit, wenn seine Geschwindigkeit noch nicht stark gesunken ist.} Daher ist die Geschwindigkeit in der Mitte des Weges größer als die Geschwindigkeit in der Mitte der Zeit."),
          rubric: [
            { points: 1, text: L3("(v<sub>A</sub> + v<sub>B</sub>) / 2 değerini hesaplayıp orta nokta hızından küçük olduğunu gösterir.", "Calculates (v<sub>A</sub> + v<sub>B</sub>) / 2 and shows that it is smaller than the midpoint speed.", "Berechnet (v<sub>A</sub> + v<sub>B</sub>) / 2 und zeigt, dass es kleiner als die Geschwindigkeit im Mittelpunkt ist.") },
            { points: 1, text: L3("(v<sub>A</sub> + v<sub>B</sub>) / 2'nin sürenin yarısındaki hız olduğunu belirtir.", "States that (v<sub>A</sub> + v<sub>B</sub>) / 2 is the speed at half of the time.", "Nennt, dass (v<sub>A</sub> + v<sub>B</sub>) / 2 die Geschwindigkeit zur halben Zeit ist.") },
            { points: 1, text: L3("Yolun iki yarısındaki sürelerin eşit olmadığını kullanarak farkı açıklar.", "Explains the difference using the unequal times on the two halves of the path.", "Erklärt den Unterschied mit den ungleichen Zeiten auf den beiden Weghälften.") },
          ] },
      ],
      scenarios: [
        { // k1 istasyondan çıkan tren hızlanıyor
          vars: { vA: { values: [8, 10, 12] }, vB: { values: [18, 20, 24] }, d: { values: [300, 400] } },
          figure: (v, f) => isaretFig(f, v, "tren"),
          text: X((w) => w("İstasyondan çıkan bir banliyö treninin ön ucu, raylar boyunca sabit ivmeyle hızlanırken A sinyal direğinin önünden {vA} m/s, ondan {d} m ilerideki B sinyal direğinin önünden {vB} m/s hızla geçiyor. Aşağıdaki soruları cevaplayınız.", "Leaving a station, the front of a commuter train speeds up with constant acceleration along the track; it passes signal post A at {vA} m/s and signal post B, {d} m further on, at {vB} m/s. Answer the following questions.", "Die Spitze eines Nahverkehrszugs, der aus einem Bahnhof ausfährt und auf den Schienen gleichmäßig beschleunigt, passiert den Signalmast A mit {vA} m/s und den {d} m weiter liegenden Signalmast B mit {vB} m/s. Beantworte die folgenden Fragen."))
        },
        { // k2 düz yolda pedal çevirerek hızlanan bisikletli
          vars: { vA: { values: [3, 4] }, vB: { values: [7, 8] }, d: { values: [30, 40, 50] } },
          figure: (v, f) => isaretFig(f, v, "bisiklet"),
          text: X((w) => w("Düz bir bisiklet yolunda pedal çevirmeye başlayan bir bisikletli, sabit ivmeyle hızlanarak yol kenarındaki A ağacının hizasından {vA} m/s, {d} m ötedeki B ağacının hizasından {vB} m/s hızla geçiyor. Aşağıdaki soruları cevaplayınız.", "On a flat cycle path a cyclist starts pedalling hard and speeds up with constant acceleration, passing tree A at the roadside at {vA} m/s and tree B, {d} m further on, at {vB} m/s. Answer the following questions.", "Auf einem ebenen Radweg tritt ein Radfahrer kräftig in die Pedale und beschleunigt gleichmäßig; er passiert Baum A am Wegrand mit {vA} m/s und den {d} m entfernten Baum B mit {vB} m/s. Beantworte die folgenden Fragen."))
        },
        { // k3 motoru kapatılan tekne suyun direnciyle yavaşlıyor
          vars: { vA: { values: [8, 10] }, vB: { values: [3, 4] }, d: { values: [40, 60] } },
          figure: (v, f) => isaretFig(f, v, "tekne"),
          text: X((w) => w("Limana yaklaşan bir motorbotun motoru kapatılıyor; tekne suyun direnciyle sabit ivmeyle yavaşlarken A şamandırasının yanından {vA} m/s, aynı doğrultuda {d} m ötedeki B şamandırasının yanından {vB} m/s hızla geçiyor. Aşağıdaki soruları cevaplayınız.", "The engine of a motorboat approaching the harbour is switched off; as the water slows it down with constant deceleration, it passes buoy A at {vA} m/s and buoy B, {d} m further along the same line, at {vB} m/s. Answer the following questions.", "Der Motor eines Motorboots, das sich dem Hafen nähert, wird abgestellt; während das Wasser es gleichmäßig abbremst, passiert es die Boje A mit {vA} m/s und die {d} m weiter auf derselben Linie liegende Boje B mit {vB} m/s. Beantworte die folgenden Fragen."))
        },
        { // k4 hava rayında ışık kapıları (ipe asılı ağırlıkla çekilen kızak)
          vars: { vA: { values: [0.2, 0.3] }, vB: { values: [0.6, 0.8] }, d: { values: [0.5, 0.8] } },
          figure: (v, f) => isaretFig(f, v, "ray"),
          text: X((w) => w("Yatay bir hava rayında, makaradan sarkan küçük bir ağırlıkla çekilen kızak sabit ivmeyle hızlanıyor. Raya yerleştirilen A ışık kapısı kızağın hızını {vA} m/s, A'dan {d} m ötedeki B ışık kapısı {vB} m/s olarak ölçüyor. Aşağıdaki soruları cevaplayınız.", "On a horizontal air track a glider, pulled by a small weight hanging over a pulley, speeds up with constant acceleration. Light gate A on the track measures its speed as {vA} m/s, and light gate B, {d} m beyond A, as {vB} m/s. Answer the following questions.", "Auf einer waagerechten Luftkissenbahn wird ein Gleiter von einem kleinen, über eine Rolle hängenden Gewicht gleichmäßig beschleunigt. Die Lichtschranke A misst seine Geschwindigkeit zu {vA} m/s, die {d} m hinter A liegende Lichtschranke B zu {vB} m/s. Beantworte die folgenden Fragen."))
        },
        { // k5 otoyol çıkışında frenleyen otomobil
          vars: { vA: { values: [25, 30] }, vB: { values: [12, 15] }, d: { values: [100, 120, 150] } },
          figure: (v, f) => isaretFig(f, v, "otomobil"),
          text: X((w) => w("Otoyoldan çıkan bir sürücü, çıkış yolunda sabit ivmeyle frenleyerek yavaşlıyor. Otomobil A trafik levhasının hizasından {vA} m/s, {d} m ilerideki B levhasının hizasından {vB} m/s hızla geçiyor. Aşağıdaki soruları cevaplayınız.", "A driver leaving the motorway brakes with constant deceleration on the exit ramp. The car passes road sign A at {vA} m/s and road sign B, {d} m further on, at {vB} m/s. Answer the following questions.", "Ein Fahrer verlässt die Autobahn und bremst auf der Ausfahrt gleichmäßig ab. Das Auto passiert das Verkehrsschild A mit {vA} m/s und das {d} m weiter stehende Schild B mit {vB} m/s. Beantworte die folgenden Fragen."))
        },
      ],
    });
  }
})();
