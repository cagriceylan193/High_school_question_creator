// FİZİK · hareket (11. sınıf, açık uçlu ×4) — K14 parti 52 (#117), aile52.
//   yazili-hareket-iki-isaret-arasi : iki işaret noktası arasında sabit ivmeli hareket (tren, bisikletli, tekne, hava rayı kızağı, otomobil); ivme, süre, orta noktadaki hız
//   yazili-hareket-tepe-yuksekligi  : tepe yüksekliğinden geriye düşey atış (pire, fıskiye, yaylı atıcı, Ay, tenis servisi); v₀, uçuş süresi, üst yarıda geçen süre
//   yazili-hareket-duraktan-duraga  : durgun hâlden başlayıp durarak biten üç evreli hareket (metro, forklift, mekik koşusu, trafik ışıkları, robot araç); evre yolları, toplam süre
//   yazili-hareket-itki-sonrasi-yukselme : itkili kalkış + itki bitince düşey atış (model roket, su roketi, dron, Ay sondası, ters bungee); itki sonu hız/yükseklik, en büyük yükseklik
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

  // ================= 2) tepe yüksekliğinden geriye: ilk hız, uçuş süresi, üst yarıda geçen süre =================
  {
    const { X, L3 } = QB.ORTAK;
    const V0 = "sqrt(2 * g * h)", TT = "2 * sqrt(2 * h / g)", TU = "2 * sqrt(h / g)";
    // ölçekli: ppm (px/m) kurgunun en büyük h'sine göre seçilir (en büyük h = 124 px); kişi 1,8 m, atıcı 0,25 m aynı ölçekle çizilir
    function tepeFig(f, v, tur, hmax) {
      const ppm = 124 / hmax, hp = v.h * ppm, y0 = 160, yT = y0 - hp, ym = (y0 + yT) / 2, xo = 110, xd = 250, H = 1.8 * ppm;
      const alt = tur === "ay" || tur === "tenis" ? 0.68 * H : tur === "fiskiye" ? 30 : tur === "pire" ? 14 : 0.25 * ppm + 14;
      const s = f.svg(340, Math.round(y0 + alt + 22));
      if (tur === "pire") s.add(f.zemin("parke", 20, 320, y0), f.circle(xo, y0 - 2, 2, "dot"));
      else if (tur === "fiskiye") s.add(f.rect(30, y0 + 12, 170, 14, "liq"), f.su(30, 200, y0 + 12), f.zemin("plain", 20, 210, y0 + 26), f.rect(xo - 5, y0, 10, 0.3 * ppm + 4, "obj"), f.circle(xo, y0 - 3, 3, "obj"));
      else if (tur === "atici") { const hb = 0.25 * ppm; s.add(f.zemin("plain", 20, 320, y0 + hb), f.rect(xo - 9, y0, 18, hb, "obj", 2), f.top(xo, y0 - 5, 5)); }
      else if (tur === "ay") s.add(f.zemin("plain", 20, 320, y0 + alt), f.kisi(xo - 0.35 * H, y0 + alt, H, 1), f.rect(xo - 5, y0 - 2, 10, 4, "obj", 1), f.bayrak(200, y0 + alt, ""));
      else s.add(f.zemin("beton", 20, 320, y0 + alt), f.kisi(xo - 0.35 * H, y0 + alt, H, 1), f.top(xo, y0 - 5, 4));
      s.add(f.dashed(xo + 14, yT, xd, yT), f.dashed(xo + 14, ym, xd, ym), f.dashed(xo + 14, y0, xd, y0),
        f.dimV(xd, yT, y0, "h = " + nf(f, v.h) + " m", false, true), f.text(xd - 6, ym - 9, "h/2", { a: "end", cls: "mut", halo: true }),
        f.arrow(xo + 30, y0 - 4, xo + 30, y0 - 34, "acc", 8), f.text(xo + 38, y0 - 22, "v₀", { a: "start", cls: "b", halo: true }),
        f.text(14, 14, "g = " + nf(f, v.g) + " m/s²", { a: "start", cls: "mut", halo: true }));
      return s;
    }
    QB.add({
      id: "yazili-hareket-tepe-yuksekligi", subject: "fizik", topic: "hareket", grade: 11, level: 2,
      aile: "aile52-hareket-tepe", type: "yazili", skills: ["hesap", "gerekce"],
      parts: [
        { kind: "number", points: 2, unit: "m/s", answer: V0, decimals: 2,
          text: L3("Cismin fırlatma düzeyinden ayrılırken sahip olduğu düşey ilk hızın (v₀) büyüklüğünü bulunuz.", "Find the magnitude of the vertical initial velocity (v₀) with which the object leaves the launch level.", "Bestimme den Betrag der senkrechten Anfangsgeschwindigkeit (v₀), mit der der Körper die Startebene verlässt."),
          partial: [{ points: 1, text: L3("En yüksek noktada hızın sıfır olduğunu kullanarak 0 = v₀² − 2·g·h yazar.", "Uses zero velocity at the highest point and writes 0 = v₀² − 2·g·h.", "Nutzt, dass die Geschwindigkeit im höchsten Punkt null ist, und schreibt 0 = v₀² − 2·g·h.") }],
          solution: L3("0 = v₀² − 2·g·h → v₀ = √(2·{g}·{h}) = {=" + V0 + ":2} m/s", "0 = v₀² − 2·g·h → v₀ = √(2·{g}·{h}) = {=" + V0 + ":2} m/s", "0 = v₀² − 2·g·h → v₀ = √(2·{g}·{h}) = {=" + V0 + ":2} m/s") },
        { kind: "number", points: 3, unit: "s", answer: TT, decimals: 2,
          text: L3("Cismin fırlatma düzeyinden ayrıldığı andan yeniden bu düzeye döndüğü ana kadar geçen toplam süreyi bulunuz.", "Find the total time from the moment the object leaves the launch level until it returns to it.", "Bestimme die Gesamtzeit vom Verlassen der Startebene bis zur Rückkehr auf diese Ebene."),
          partial: [{ points: 1, text: L3("Çıkış süresini t = v₀ / g ile bulur.", "Finds the rise time with t = v₀ / g.", "Bestimmt die Steigzeit mit t = v₀ / g.") }, { points: 1, text: L3("İniş süresinin çıkış süresine eşit olduğunu kullanır.", "Uses that the fall time equals the rise time.", "Nutzt, dass die Fallzeit gleich der Steigzeit ist.") }],
          solution: L3("t<sub>çıkış</sub> = v₀ / g = {=" + V0 + ":2} / {g} = {=" + V0 + "/g:2} s; t<sub>toplam</sub> = 2·t<sub>çıkış</sub> = {=" + TT + ":2} s", "t<sub>rise</sub> = v₀ / g = {=" + V0 + ":2} / {g} = {=" + V0 + "/g:2} s; t<sub>total</sub> = 2·t<sub>rise</sub> = {=" + TT + ":2} s", "t<sub>Steig</sub> = v₀ / g = {=" + V0 + ":2} / {g} = {=" + V0 + "/g:2} s; t<sub>gesamt</sub> = 2·t<sub>Steig</sub> = {=" + TT + ":2} s") },
        { kind: "number", points: 3, unit: "s", answer: TU, decimals: 2,
          text: L3("Cisim, uçuşu boyunca (çıkarken ve inerken toplam) h/2 düzeyinin üstünde kaç saniye kalır?", "For how many seconds in total (going up and coming down) is the object above the level h/2 during its flight?", "Wie viele Sekunden insgesamt (beim Steigen und beim Fallen) befindet sich der Körper während des Fluges oberhalb der Höhe h/2?"),
          partial: [{ points: 1, text: L3("Tepeden h/2 kadar düşme süresini √(2·(h/2)/g) olarak yazar.", "Writes the time to fall h/2 from the top as √(2·(h/2)/g).", "Schreibt die Fallzeit vom höchsten Punkt über h/2 als √(2·(h/2)/g).") }, { points: 1, text: L3("Simetriden çıkış ve iniş için iki katını alır.", "Doubles it by symmetry for the way up and down.", "Verdoppelt sie wegen der Symmetrie für Auf- und Abstieg.") }],
          solution: L3("Tepeden h/2 düşme süresi: t = √(2·(h/2)/g) = √({h}/{g}) = {=sqrt(h/g):2} s; çıkışta da aynı süre geçtiğinden t<sub>üst</sub> = 2·{=sqrt(h/g):2} = {=" + TU + ":2} s", "Time to fall h/2 from the top: t = √(2·(h/2)/g) = √({h}/{g}) = {=sqrt(h/g):2} s; the same time passes on the way up, so t<sub>upper</sub> = 2·{=sqrt(h/g):2} = {=" + TU + ":2} s", "Fallzeit vom höchsten Punkt über h/2: t = √(2·(h/2)/g) = √({h}/{g}) = {=sqrt(h/g):2} s; beim Steigen vergeht dieselbe Zeit, also t<sub>oben</sub> = 2·{=sqrt(h/g):2} = {=" + TU + ":2} s") },
        { kind: "text",
          text: L3("Cisim, yüksekliğin yalnızca üst yarısında bulunduğu hâlde uçuş süresinin yarısından fazlasını orada geçirir. 2. ve 3. maddelerdeki sonuçlarınızla bu oranı hesaplayınız ve nedenini hızın değişimiyle açıklayınız.", "Although the upper half is only half of the height, the object spends more than half of its flight time there. Calculate this fraction with your results from parts 2 and 3 and explain why, using how the speed changes.", "Obwohl die obere Hälfte nur die halbe Höhe ist, verbringt der Körper dort mehr als die Hälfte seiner Flugzeit. Berechne diesen Anteil mit deinen Ergebnissen aus Teil 2 und 3 und begründe ihn mit der Änderung der Geschwindigkeit."),
          model: L3("Oran = {=" + TU + ":2} / {=" + TT + ":2} ≈ {=" + TU + "/(" + TT + "):2}, yani uçuş süresinin yaklaşık %71'i üst yarıda geçer (oran h ve g'den bağımsız olarak 1/√2'dir). Cisim yükseldikçe yavaşlar; h/2 düzeyinde hızı v₀/√2 = {=" + V0 + "/sqrt(2):2} m/s'ye, tepede sıfıra iner. Üst yarıdaki hızlar alt yarıdakilerden küçük olduğundan aynı yükseklik farkını almak daha uzun sürer; iniş de simetrik olduğu için cisim üstte 'asılı kalıyormuş' gibi görünür.", "Fraction = {=" + TU + ":2} / {=" + TT + ":2} ≈ {=" + TU + "/(" + TT + "):2}, i.e. about 71% of the flight time is spent in the upper half (the fraction is 1/√2, independent of h and g). The object slows down as it rises; at the level h/2 its speed has dropped to v₀/√2 = {=" + V0 + "/sqrt(2):2} m/s and at the top to zero. Because the speeds in the upper half are smaller than in the lower half, covering the same height takes longer; the way down is symmetric, so the object seems to 'hang' near the top.", "Anteil = {=" + TU + ":2} / {=" + TT + ":2} ≈ {=" + TU + "/(" + TT + "):2}, d. h. etwa 71 % der Flugzeit liegen in der oberen Hälfte (der Anteil ist 1/√2, unabhängig von h und g). Der Körper wird beim Steigen langsamer; in der Höhe h/2 beträgt seine Geschwindigkeit nur noch v₀/√2 = {=" + V0 + "/sqrt(2):2} m/s, oben null. Weil die Geschwindigkeiten oben kleiner sind als unten, dauert dieselbe Höhendifferenz länger; der Abstieg ist symmetrisch, daher scheint der Körper oben zu 'schweben'."),
          rubric: [
            { points: 1, text: L3("Oranı kendi sayılarıyla yaklaşık 0,71 olarak bulur.", "Finds the fraction with own numbers as about 0.71.", "Bestimmt den Anteil mit eigenen Zahlen zu etwa 0,71.") },
            { points: 1, text: L3("Cismin yükseldikçe yavaşladığını, üst yarıda hızın küçük olduğunu söyler.", "States that the object slows down as it rises, so the speed in the upper half is small.", "Nennt, dass der Körper beim Steigen langsamer wird und die Geschwindigkeit oben klein ist.") },
            { points: 1, text: L3("Çıkış ve inişin simetrik olduğunu kullanır.", "Uses that the way up and the way down are symmetric.", "Nutzt, dass Auf- und Abstieg symmetrisch sind.") },
          ] },
      ],
      scenarios: [
        { // k1 masadan düşey sıçrayan pire
          vars: { g: 10, h: { values: [0.15, 0.18, 0.2] } },
          figure: (v, f) => tepeFig(f, v, "pire", 0.2),
          text: X((w) => w("Bir pire, yatay bir masanın yüzeyinden düşey olarak sıçrıyor; masanın en çok {h} m yukarısına kadar çıkıp aynı noktaya iniyor. Pireyi nokta cisim sayıp hava direncini önemsemeyerek g = {g} m/s² alınız ve aşağıdaki soruları cevaplayınız.", "A flea jumps vertically off the surface of a horizontal table; it rises at most {h} m above the table and lands at the same spot. Treat the flea as a point object, ignore air resistance, take g = {g} m/s² and answer the following questions.", "Ein Floh springt senkrecht von der Oberfläche eines waagerechten Tisches ab; er steigt höchstens {h} m über den Tisch und landet an derselben Stelle. Betrachte den Floh als Massenpunkt, vernachlässige den Luftwiderstand, nimm g = {g} m/s² und beantworte die folgenden Fragen."))
        },
        { // k2 süs havuzundaki fıskiye
          vars: { g: 10, h: { values: [2.45, 3.2, 5] } },
          figure: (v, f) => tepeFig(f, v, "fiskiye", 5),
          text: X((w) => w("Bir süs havuzundaki fıskiyenin ağzından düşey yukarı fışkıran su damlaları, ağzın {h} m üzerine kadar yükselip yeniden ağız hizasına düşüyor. Hava direncini önemsemeyip g = {g} m/s² alarak tek bir damla için aşağıdaki soruları cevaplayınız.", "Water drops shoot vertically upwards from the nozzle of a fountain in an ornamental pool, rise up to {h} m above the nozzle and fall back to the level of the nozzle. Ignore air resistance, take g = {g} m/s² and answer the following questions for a single drop.", "Aus der Düse eines Springbrunnens in einem Zierbecken spritzen Wassertropfen senkrecht nach oben, steigen bis {h} m über die Düse und fallen wieder auf Düsenhöhe zurück. Vernachlässige den Luftwiderstand, nimm g = {g} m/s² und beantworte die folgenden Fragen für einen einzelnen Tropfen."))
        },
        { // k3 laboratuvarda yaylı atıcıdan düşey fırlatılan bilye
          vars: { g: 10, h: { values: [0.8, 1, 1.25] } },
          figure: (v, f) => tepeFig(f, v, "atici", 1.25),
          text: X((w) => w("Bir laboratuvarda zemine dik yerleştirilmiş yaylı bir atıcı, plastik bir bilyeyi namlusunun ağzından düşey yukarı fırlatıyor; bilye ağzın {h} m yukarısına kadar çıkıp yeniden ağız hizasına düşüyor. Hava direncini önemsemeyip g = {g} m/s² alarak aşağıdaki soruları cevaplayınız.", "In a laboratory a spring launcher standing upright on the floor fires a plastic ball vertically upwards from its muzzle; the ball rises up to {h} m above the muzzle and falls back to the level of the muzzle. Ignore air resistance, take g = {g} m/s² and answer the following questions.", "In einem Labor schießt ein senkrecht auf dem Boden stehender Federwerfer eine Kunststoffkugel aus seiner Mündung senkrecht nach oben; die Kugel steigt bis {h} m über die Mündung und fällt wieder auf Mündungshöhe zurück. Vernachlässige den Luftwiderstand, nimm g = {g} m/s² und beantworte die folgenden Fragen."))
        },
        { // k4 Ay'da astronotun yukarı attığı anahtar
          vars: { g: 1.6, h: { values: [2.5, 3.6, 4.9] } },
          figure: (v, f) => tepeFig(f, v, "ay", 4.9),
          text: X((w) => w("Ay yüzeyinde bir astronot, elindeki küçük bir anahtarı düşey yukarı fırlatıyor; anahtar elinin {h} m yukarısına kadar çıkıp yeniden el hizasına iniyor. Ay'da hava yoktur ve çekim ivmesi g = {g} m/s²'dir. Aşağıdaki soruları cevaplayınız.", "On the surface of the Moon an astronaut tosses a small wrench vertically upwards; it rises up to {h} m above the hand and comes back down to hand level. There is no air on the Moon and the gravitational acceleration is g = {g} m/s². Answer the following questions.", "Auf der Mondoberfläche wirft ein Astronaut einen kleinen Schraubenschlüssel senkrecht nach oben; er steigt bis {h} m über die Hand und fällt wieder auf Handhöhe zurück. Auf dem Mond gibt es keine Luft, die Fallbeschleunigung beträgt g = {g} m/s². Beantworte die folgenden Fragen."))
        },
        { // k5 tenis servisinde topun havaya atılması
          vars: { g: 10, h: { values: [1.25, 1.8, 2.45] } },
          figure: (v, f) => tepeFig(f, v, "tenis", 2.45),
          text: X((w) => w("Servis atacak bir tenisçi, topu elinden düşey yukarı bırakıyor; top elinin {h} m yukarısına kadar yükselip vuruş yapılmazsa yeniden el hizasına iniyor. Hava direncini önemsemeyip g = {g} m/s² alarak aşağıdaki soruları cevaplayınız.", "Before serving, a tennis player releases the ball vertically upwards from the hand; it rises up to {h} m above the hand and, if it is not hit, comes back down to hand level. Ignore air resistance, take g = {g} m/s² and answer the following questions.", "Vor dem Aufschlag wirft eine Tennisspielerin den Ball senkrecht aus der Hand nach oben; er steigt bis {h} m über die Hand und fällt, wenn er nicht geschlagen wird, wieder auf Handhöhe zurück. Vernachlässige den Luftwiderstand, nimm g = {g} m/s² und beantworte die folgenden Fragen."))
        },
      ],
    });
  }

  // ================= 3) duraktan durağa: hızlanma, sabit hız, yavaşlama =================
  {
    const { X, L3 } = QB.ORTAK;
    const X1 = "vm ^ 2 / (2 * a1)", X3 = "vm ^ 2 / (2 * a2)", TT = "vm / a1 + vm / a2 + (D - vm ^ 2 / (2 * a1) - vm ^ 2 / (2 * a2)) / vm";
    // başlangıç (A, x = 40) ve bitiş (B, x = 300) durakları; araç A'da; D ölçüsü; veriler üstte iki satır
    function durakFig(f, v, tur) {
      const s = f.svg(340, 180), xa = 40, xb = 300, yz = 130;
      const dur = (x) => tur === "metro" ? f.rect(x - 22, yz - 14, 44, 14, "obj") : tur === "forklift" ? f.rect(x - 4, yz - 56, 8, 56, "obj") + f.line(x - 16, yz - 20, x + 16, yz - 20) + f.line(x - 16, yz - 40, x + 16, yz - 40)
        : tur === "mekik" ? f.line(x, yz - 3, x, yz + 6, "ln thick") : tur === "trafik" ? f.line(x, yz, x, yz - 44) + f.rect(x - 6, yz - 62, 12, 20, "obj", 2) + f.circle(x, yz - 56, 3, "obj") + f.circle(x, yz - 48, 3, "obj")
        : f.rect(x - 14, yz - 22, 28, 22, "obj", 2) + f.line(x - 14, yz - 14, x + 14, yz - 14, "thin");
      const hs = { metro: 14, forklift: 56, mekik: 4, trafik: 62, robot: 22 }[tur], dx = 0;
      s.add(f.zemin(tur === "metro" ? "ray" : tur === "mekik" ? "parke" : tur === "trafik" ? "beton" : "plain", 14, 326, yz), dur(xa), dur(xb));
      if (tur === "metro") s.add(f.simgeBuyuk("train", xa + 40, yz - 17, 1.3));
      else if (tur === "forklift") s.add(f.nesne("cart", xa + 16, yz - 20, 40, 20, ""), f.nesne("crate", xa + 22, yz - 42, 26, 22, ""));
      else if (tur === "mekik") s.add(f.kosucu(xa + 22, yz, ""));
      else if (tur === "trafik") s.add(f.car(xa + 12, yz - 2, 48));
      else s.add(f.nesne("robot", xa + 20, yz - 26, 40, 26, ""));
      s.add(f.text(xa + dx, yz - hs - 12, "A", { cls: "b", halo: true }), f.text(xb + dx, yz - hs - 12, "B", { cls: "b", halo: true }), f.dimH(xa, xb, yz + 22, "D = " + nf(f, v.D) + " m", true, true),
        f.text(14, 14, "a₁ = " + nf(f, v.a1) + " m/s²,  a₂ = " + nf(f, v.a2) + " m/s²", { a: "start", cls: "mut", halo: true }),
        f.text(14, 32, "v_{max} = " + nf(f, v.vm) + " m/s", { a: "start", cls: "mut", halo: true }));
      return s;
    }
    QB.add({
      id: "yazili-hareket-duraktan-duraga", subject: "fizik", topic: "hareket", grade: 11, level: 3,
      aile: "aile52-hareket-durak", type: "yazili", skills: ["hesap", "gerekce"],
      parts: [
        { kind: "number", points: 2, unit: "m", answer: X1, decimals: 2,
          text: L3("Hızlanma evresinde (A'dan çıkıp v<sub>max</sub> hızına ulaşana kadar) alınan yolu bulunuz.", "Find the distance covered in the speeding-up phase (from leaving A until reaching v<sub>max</sub>).", "Bestimme den Weg in der Beschleunigungsphase (vom Verlassen von A bis zum Erreichen von v<sub>max</sub>)."),
          partial: [{ points: 1, text: L3("Durgun hâlden başladığını kullanarak v<sub>max</sub>² = 2·a₁·x₁ yazar.", "Uses the start from rest and writes v<sub>max</sub>² = 2·a₁·x₁.", "Nutzt den Start aus der Ruhe und schreibt v<sub>max</sub>² = 2·a₁·x₁.") }],
          solution: L3("x₁ = v<sub>max</sub>² / (2·a₁) = {vm}² / (2·{a1}) = {=" + X1 + ":2} m", "x₁ = v<sub>max</sub>² / (2·a₁) = {vm}² / (2·{a1}) = {=" + X1 + ":2} m", "x₁ = v<sub>max</sub>² / (2·a₁) = {vm}² / (2·{a1}) = {=" + X1 + ":2} m") },
        { kind: "number", points: 2, unit: "m", answer: X3, decimals: 2,
          text: L3("Yavaşlama evresinde (frene basıldığı andan B'de durana kadar) alınan yolu bulunuz.", "Find the distance covered in the slowing-down phase (from the start of braking until stopping at B).", "Bestimme den Weg in der Bremsphase (vom Beginn des Bremsens bis zum Halt bei B)."),
          partial: [{ points: 1, text: L3("Son hız sıfır olduğundan 0 = v<sub>max</sub>² − 2·a₂·x₃ yazar.", "Since the final speed is zero, writes 0 = v<sub>max</sub>² − 2·a₂·x₃.", "Da die Endgeschwindigkeit null ist, schreibt 0 = v<sub>max</sub>² − 2·a₂·x₃.") }],
          solution: L3("x₃ = v<sub>max</sub>² / (2·a₂) = {vm}² / (2·{a2}) = {=" + X3 + ":2} m", "x₃ = v<sub>max</sub>² / (2·a₂) = {vm}² / (2·{a2}) = {=" + X3 + ":2} m", "x₃ = v<sub>max</sub>² / (2·a₂) = {vm}² / (2·{a2}) = {=" + X3 + ":2} m") },
        { kind: "number", points: 4, unit: "s", answer: TT, decimals: 2,
          text: L3("A'dan B'ye gidiş için geçen toplam süreyi bulunuz.", "Find the total time for the trip from A to B.", "Bestimme die Gesamtzeit für die Fahrt von A nach B."),
          partial: [{ points: 1, text: L3("Hızlanma ve yavaşlama sürelerini v<sub>max</sub>/a₁ ve v<sub>max</sub>/a₂ olarak bulur.", "Finds the speeding-up and slowing-down times as v<sub>max</sub>/a₁ and v<sub>max</sub>/a₂.", "Bestimmt die Beschleunigungs- und Bremszeit als v<sub>max</sub>/a₁ und v<sub>max</sub>/a₂.") }, { points: 1, text: L3("Sabit hız evresinin yolunu D − x₁ − x₃ olarak alır.", "Takes the distance of the constant-speed phase as D − x₁ − x₃.", "Nimmt den Weg der Phase mit konstanter Geschwindigkeit als D − x₁ − x₃.") }, { points: 1, text: L3("Sabit hız süresini bu yolu v<sub>max</sub>'a bölerek bulup üç süreyi toplar.", "Finds the constant-speed time by dividing this distance by v<sub>max</sub> and adds the three times.", "Bestimmt die Zeit mit konstanter Geschwindigkeit als diesen Weg durch v<sub>max</sub> und addiert die drei Zeiten.") }],
          solution: L3("t₁ = {vm}/{a1} = {=vm/a1:2} s; t₃ = {vm}/{a2} = {=vm/a2:2} s; x₂ = {D} − {=" + X1 + ":2} − {=" + X3 + ":2} = {=D-(" + X1 + ")-(" + X3 + "):2} m → t₂ = x₂ / {vm} = {=(D-(" + X1 + ")-(" + X3 + "))/vm:2} s; t = t₁ + t₂ + t₃ = {=" + TT + ":2} s", "t₁ = {vm}/{a1} = {=vm/a1:2} s; t₃ = {vm}/{a2} = {=vm/a2:2} s; x₂ = {D} − {=" + X1 + ":2} − {=" + X3 + ":2} = {=D-(" + X1 + ")-(" + X3 + "):2} m → t₂ = x₂ / {vm} = {=(D-(" + X1 + ")-(" + X3 + "))/vm:2} s; t = t₁ + t₂ + t₃ = {=" + TT + ":2} s", "t₁ = {vm}/{a1} = {=vm/a1:2} s; t₃ = {vm}/{a2} = {=vm/a2:2} s; x₂ = {D} − {=" + X1 + ":2} − {=" + X3 + ":2} = {=D-(" + X1 + ")-(" + X3 + "):2} m → t₂ = x₂ / {vm} = {=(D-(" + X1 + ")-(" + X3 + "))/vm:2} s; t = t₁ + t₂ + t₃ = {=" + TT + ":2} s") },
        { kind: "text",
          text: L3("A–B arasındaki ortalama sürati hesaplayınız. Bu değerin neden v<sub>max</sub>/2'den büyük, v<sub>max</sub>'tan küçük olduğunu hız–zaman grafiğinin biçimiyle açıklayınız.", "Calculate the average speed between A and B. Using the shape of the velocity–time graph, explain why this value is larger than v<sub>max</sub>/2 but smaller than v<sub>max</sub>.", "Berechne die mittlere Geschwindigkeit zwischen A und B. Erkläre mit der Form des Geschwindigkeit-Zeit-Diagramms, warum dieser Wert größer als v<sub>max</sub>/2, aber kleiner als v<sub>max</sub> ist."),
          model: L3("v<sub>ort</sub> = D / t = {D} / {=" + TT + ":2} = {=D/(" + TT + "):2} m/s. Hız–zaman grafiği bir yamuktur: alanı (yol) D'dir. Araç bütün süre v<sub>max</sub> ile gitseydi alan dikdörtgen olurdu (v<sub>ort</sub> = {vm} m/s); hızlanma ve yavaşlama evrelerindeki üçgenler eksik kaldığı için ortalama daha küçüktür. Grafik yalnızca bir üçgen olsaydı (sabit hız evresi yok) ortalama v<sub>max</sub>/2 = {=vm/2:2} m/s olurdu; sabit hız evresi eklendiği için ortalama bundan büyüktür.", "v<sub>avg</sub> = D / t = {D} / {=" + TT + ":2} = {=D/(" + TT + "):2} m/s. The velocity–time graph is a trapezoid whose area (the distance) is D. If the vehicle moved at v<sub>max</sub> the whole time, the area would be a rectangle (v<sub>avg</sub> = {vm} m/s); the triangles of the speeding-up and slowing-down phases are missing, so the average is smaller. If the graph were just a triangle (no constant-speed phase), the average would be v<sub>max</sub>/2 = {=vm/2:2} m/s; because there is a constant-speed phase, the average is larger than that.", "v<sub>mittel</sub> = D / t = {D} / {=" + TT + ":2} = {=D/(" + TT + "):2} m/s. Das Geschwindigkeit-Zeit-Diagramm ist ein Trapez, dessen Fläche (der Weg) D ist. Führe das Fahrzeug die ganze Zeit mit v<sub>max</sub>, wäre die Fläche ein Rechteck (v<sub>mittel</sub> = {vm} m/s); die Dreiecke der Beschleunigungs- und Bremsphase fehlen, daher ist der Mittelwert kleiner. Wäre das Diagramm nur ein Dreieck (keine Phase konstanter Geschwindigkeit), betrüge der Mittelwert v<sub>max</sub>/2 = {=vm/2:2} m/s; wegen der Phase konstanter Geschwindigkeit ist er größer."),
          rubric: [
            { points: 1, text: L3("Ortalama sürati D / t ile kendi sayılarıyla bulur.", "Finds the average speed as D / t with own numbers.", "Bestimmt die mittlere Geschwindigkeit als D / t mit eigenen Zahlen.") },
            { points: 1, text: L3("Grafiğin yamuk olduğunu ve alanının yol olduğunu belirtir.", "States that the graph is a trapezoid and its area is the distance.", "Nennt, dass das Diagramm ein Trapez ist und seine Fläche der Weg ist.") },
            { points: 1, text: L3("Dikdörtgen (v<sub>max</sub>) ve üçgen (v<sub>max</sub>/2) uç durumlarıyla karşılaştırır.", "Compares with the limiting cases rectangle (v<sub>max</sub>) and triangle (v<sub>max</sub>/2).", "Vergleicht mit den Grenzfällen Rechteck (v<sub>max</sub>) und Dreieck (v<sub>max</sub>/2).") },
          ] },
      ],
      scenarios: [
        { // k1 iki istasyon arasında metro
          vars: { a1: { values: [1, 1.2] }, a2: { values: [1.2, 1.5] }, vm: { values: [15, 18, 20] }, D: { values: [1200, 1500] } },
          figure: (v, f) => durakFig(f, v, "metro"),
          text: X((w) => w("Bir metro treni A istasyonunda durgun hâlden {a1} m/s² ivmeyle hızlanıyor, {vm} m/s hıza ulaşınca bu hızla yoluna devam ediyor ve B istasyonuna yaklaşırken {a2} m/s² büyüklüğünde sabit ivmeyle yavaşlayarak tam peronda duruyor. İki istasyon arasındaki yol {D} m'dir. Aşağıdaki soruları cevaplayınız.", "A metro train starts from rest at station A with an acceleration of {a1} m/s², continues at {vm} m/s once it reaches this speed, and when approaching station B slows down with a constant deceleration of {a2} m/s², stopping exactly at the platform. The track between the two stations is {D} m long. Answer the following questions.", "Eine U-Bahn fährt in Station A aus der Ruhe mit {a1} m/s² an, fährt nach Erreichen von {vm} m/s mit dieser Geschwindigkeit weiter und bremst vor Station B mit konstant {a2} m/s² ab, sodass sie genau am Bahnsteig hält. Die Strecke zwischen den Stationen ist {D} m lang. Beantworte die folgenden Fragen."))
        },
        { // k2 depoda iki raf arasında yük taşıyan forklift
          vars: { a1: { values: [0.5, 0.8] }, a2: { values: [1, 1.25] }, vm: { values: [2, 2.5, 3] }, D: { values: [40, 60] } },
          figure: (v, f) => durakFig(f, v, "forklift"),
          text: X((w) => w("Bir depoda, kasa taşıyan bir forklift A rafının önünden durgun hâlden {a1} m/s² ivmeyle kalkıyor; yükü düşürmemek için hızı en çok {vm} m/s'ye çıkıyor ve B rafına {a2} m/s² büyüklüğünde sabit ivmeyle yavaşlayarak yaklaşıp tam rafın önünde duruyor. İki raf arası {D} m'dir. Aşağıdaki soruları cevaplayınız.", "In a warehouse a forklift carrying a crate starts from rest in front of shelf A with an acceleration of {a1} m/s²; so as not to drop the load its speed goes up to at most {vm} m/s, and it approaches shelf B slowing down with a constant deceleration of {a2} m/s², stopping right in front of the shelf. The distance between the shelves is {D} m. Answer the following questions.", "In einem Lager fährt ein Gabelstapler mit einer Kiste vor Regal A aus der Ruhe mit {a1} m/s² an; damit die Last nicht fällt, fährt er höchstens {vm} m/s und nähert sich Regal B mit einer konstanten Bremsverzögerung von {a2} m/s², bis er genau vor dem Regal hält. Die Regale sind {D} m voneinander entfernt. Beantworte die folgenden Fragen."))
        },
        { // k3 mekik koşusu: bir çizgiden ötekine koşup durma
          vars: { a1: { values: [2, 2.5, 3] }, a2: { values: [4, 5] }, vm: { values: [6, 7] }, D: { values: [20, 25] } },
          figure: (v, f) => durakFig(f, v, "mekik"),
          text: X((w) => w("Bir spor salonundaki mekik koşusunda bir sporcu, A çizgisinde durgun hâlden {a1} m/s² ivmeyle hızlanıyor, en yüksek hızı olan {vm} m/s ile koşmayı sürdürüyor ve {D} m ötedeki B çizgisine {a2} m/s² büyüklüğünde sabit ivmeyle yavaşlayarak tam çizgi üzerinde duruyor. Sporcuyu nokta cisim sayarak aşağıdaki soruları cevaplayınız.", "In a shuttle run in a sports hall an athlete starts from rest at line A with an acceleration of {a1} m/s², keeps running at a top speed of {vm} m/s and slows down with a constant deceleration of {a2} m/s² to stop exactly on line B, {D} m away. Treating the athlete as a point object, answer the following questions.", "Bei einem Pendellauf in einer Sporthalle startet eine Sportlerin an Linie A aus der Ruhe mit {a1} m/s², läuft mit ihrer Höchstgeschwindigkeit von {vm} m/s weiter und bremst mit konstant {a2} m/s² ab, sodass sie genau auf der {D} m entfernten Linie B stehen bleibt. Betrachte die Sportlerin als Massenpunkt und beantworte die folgenden Fragen."))
        },
        { // k4 iki trafik ışığı arasında otomobil (kırmızıdan kırmızıya)
          vars: { a1: { values: [2, 2.5] }, a2: { values: [3, 4] }, vm: { values: [14, 16] }, D: { values: [300, 400] } },
          figure: (v, f) => durakFig(f, v, "trafik"),
          text: X((w) => w("Bir otomobil A trafik ışığında yeşil yanınca durgun hâlden {a1} m/s² ivmeyle kalkıyor ve hız sınırı olan {vm} m/s'ye ulaşınca bu hızla ilerliyor. {D} m ilerideki B ışığının kırmızı olduğunu görünce {a2} m/s² büyüklüğünde sabit ivmeyle frenleyip tam ışığın hizasında duruyor. Aşağıdaki soruları cevaplayınız.", "When the light turns green at traffic light A, a car starts from rest with an acceleration of {a1} m/s² and drives on at the speed limit of {vm} m/s once it reaches it. Seeing that light B, {D} m ahead, is red, it brakes with a constant deceleration of {a2} m/s² and stops exactly at the light. Answer the following questions.", "Als Ampel A grün wird, fährt ein Auto aus der Ruhe mit {a1} m/s² an und fährt nach Erreichen der erlaubten Höchstgeschwindigkeit von {vm} m/s mit dieser weiter. Als es sieht, dass die {D} m entfernte Ampel B rot ist, bremst es mit konstant {a2} m/s² und hält genau an der Ampel. Beantworte die folgenden Fragen."))
        },
        { // k5 fabrikada iki istasyon arasında otomatik güdümlü robot araç
          vars: { a1: { values: [0.4, 0.5] }, a2: { values: [0.5, 0.8] }, vm: { values: [1.5, 2] }, D: { values: [30, 50] } },
          figure: (v, f) => durakFig(f, v, "robot"),
          text: X((w) => w("Bir fabrikada parça taşıyan otomatik güdümlü bir robot araç, A montaj istasyonundan durgun hâlden {a1} m/s² ivmeyle çıkıyor, yazılımında sınırlanmış en yüksek hız olan {vm} m/s ile ilerliyor ve {D} m ötedeki B istasyonuna {a2} m/s² büyüklüğünde sabit ivmeyle yavaşlayarak yanaşıp duruyor. Aşağıdaki soruları cevaplayınız.", "In a factory an automated guided robot vehicle carrying parts leaves assembly station A from rest with an acceleration of {a1} m/s², moves at the top speed of {vm} m/s set in its software, and docks at station B, {D} m away, slowing down with a constant deceleration of {a2} m/s² until it stops. Answer the following questions.", "In einer Fabrik verlässt ein fahrerloses Transportfahrzeug mit Bauteilen die Montagestation A aus der Ruhe mit {a1} m/s², fährt mit der in seiner Software begrenzten Höchstgeschwindigkeit von {vm} m/s und legt an der {D} m entfernten Station B an, wobei es mit konstant {a2} m/s² abbremst, bis es steht. Beantworte die folgenden Fragen."))
        },
      ],
    });
  }

  // ================= 4) itki sonrası yükselme: ivmeli kalkış + itki bitince düşey yukarı atış =================
  {
    const { X, L3 } = QB.ORTAK;
    const V1 = "a * t1", H1 = "a * t1 ^ 2 / 2", HM = "a * t1 ^ 2 / 2 + (a * t1) ^ 2 / (2 * g)";
    // cisim kalkış noktasında (zemin y = 176); net ivme oku ve itki süresi yazısı; g sol üstte
    function itkiFig(f, v, tur) {
      const s = f.svg(320, 196), yz = 176, xo = 110;
      const roket = (x, y, su) => f.poly([[x, y - 46], [x + 7, y - 34], [x + 7, y - 6], [x - 7, y - 6], [x - 7, y - 34]], "obj") + f.poly([[x - 7, y - 16], [x - 14, y], [x - 7, y - 6]], "obj") + f.poly([[x + 7, y - 16], [x + 14, y], [x + 7, y - 6]], "obj") + (su ? f.rect(x - 6, y - 20, 12, 13, "liq") : "");
      if (tur === "model") s.add(f.zemin("cimen", 20, 300, yz), f.line(xo - 16, yz, xo - 16, yz - 70, "thin"), roket(xo, yz, false));
      else if (tur === "su") s.add(f.zemin("cimen", 20, 300, yz), f.line(xo - 12, yz, xo + 12, yz, "ln thick"), roket(xo, yz - 2, true));
      else if (tur === "dron") s.add(f.zemin("plain", 20, 300, yz), f.dron(xo, yz - 6, ""));
      else if (tur === "ay") s.add(f.zemin("plain", 20, 300, yz), f.rect(xo - 12, yz - 26, 24, 16, "obj", 3), f.line(xo - 10, yz - 10, xo - 18, yz), f.line(xo + 10, yz - 10, xo + 18, yz), f.poly([[xo - 5, yz - 26], [xo + 5, yz - 26], [xo, yz - 36]], "obj"), f.bayrak(230, yz, ""));
      else s.add(f.zemin("beton", 20, 300, yz), f.line(xo - 50, yz, xo - 50, yz - 120, "ln thick"), f.line(xo + 50, yz, xo + 50, yz - 120, "ln thick"),
        f.line(xo - 50, yz - 116, xo - 10, yz - 18, "thin"), f.line(xo + 50, yz - 116, xo + 10, yz - 18, "thin"), f.circle(xo, yz - 16, 12, "obj"));
      s.add(f.arrow(xo + 70, yz - 30, xo + 70, yz - 80, "acc", 8), f.text(xo + 80, yz - 66, "a = " + nf(f, v.a) + " m/s²", { a: "start", cls: "b", halo: true }),
        f.text(xo + 80, yz - 44, "t₁ = " + nf(f, v.t1) + " s", { a: "start", cls: "b", halo: true }),
        f.text(14, 14, "g = " + nf(f, v.g) + " m/s²", { a: "start", cls: "mut", halo: true }));
      return s;
    }
    QB.add({
      id: "yazili-hareket-itki-sonrasi-yukselme", subject: "fizik", topic: "hareket", grade: 11, level: 3,
      aile: "aile52-hareket-itki", type: "yazili", skills: ["hesap", "gerekce"],
      parts: [
        { kind: "number", points: 2, unit: "m/s", answer: V1, decimals: 2,
          text: L3("İtki kesildiği anda (t₁ anında) cismin hızının büyüklüğünü bulunuz.", "Find the speed of the object at the moment the thrust stops (at time t₁).", "Bestimme den Betrag der Geschwindigkeit des Körpers in dem Moment, in dem der Schub endet (zur Zeit t₁)."),
          partial: [{ points: 1, text: L3("Durgun hâlden sabit ivmeyle v = a·t yazar.", "Writes v = a·t for constant acceleration from rest.", "Schreibt v = a·t für konstante Beschleunigung aus der Ruhe.") }],
          solution: L3("v₁ = a·t₁ = {a} · {t1} = {=" + V1 + ":2} m/s", "v₁ = a·t₁ = {a} · {t1} = {=" + V1 + ":2} m/s", "v₁ = a·t₁ = {a} · {t1} = {=" + V1 + ":2} m/s") },
        { kind: "number", points: 2, unit: "m", answer: H1, decimals: 2,
          text: L3("İtki kesildiği anda cismin kalkış noktasından yüksekliğini bulunuz.", "Find the height of the object above the launch point when the thrust stops.", "Bestimme die Höhe des Körpers über dem Startpunkt, wenn der Schub endet."),
          partial: [{ points: 1, text: L3("Birinci evrede h₁ = a·t₁²/2 bağıntısını kullanır.", "Uses h₁ = a·t₁²/2 for the first phase.", "Verwendet h₁ = a·t₁²/2 für die erste Phase.") }],
          solution: L3("h₁ = a·t₁² / 2 = {a} · {t1}² / 2 = {=" + H1 + ":2} m", "h₁ = a·t₁² / 2 = {a} · {t1}² / 2 = {=" + H1 + ":2} m", "h₁ = a·t₁² / 2 = {a} · {t1}² / 2 = {=" + H1 + ":2} m") },
        { kind: "number", points: 4, unit: "m", answer: HM, decimals: 2,
          text: L3("Cismin kalkış noktasına göre çıkabildiği en büyük yüksekliği bulunuz.", "Find the maximum height above the launch point that the object reaches.", "Bestimme die größte Höhe über dem Startpunkt, die der Körper erreicht."),
          partial: [{ points: 1, text: L3("İtki bitince ivmenin aşağı yönde g olduğunu belirtir.", "States that after the thrust the acceleration is g downwards.", "Nennt, dass die Beschleunigung nach dem Schub g nach unten ist.") }, { points: 1, text: L3("İkinci evrede ek yükselmeyi v₁² / (2·g) ile bulur.", "Finds the extra rise in the second phase as v₁² / (2·g).", "Bestimmt den zusätzlichen Anstieg in der zweiten Phase als v₁² / (2·g).") }, { points: 1, text: L3("İki evrenin yüksekliklerini toplar.", "Adds the heights of the two phases.", "Addiert die Höhen der beiden Phasen.") }],
          solution: L3("İtki bitince cisim v₁ = {=" + V1 + ":2} m/s ile yukarı atılmış gibi hareket eder: Δh = v₁² / (2·g) = {=" + V1 + ":2}² / (2·{g}) = {=(" + V1 + ")^2/(2*g):2} m. H = h₁ + Δh = {=" + H1 + ":2} + {=(" + V1 + ")^2/(2*g):2} = {=" + HM + ":2} m", "After the thrust the object moves as if thrown upwards at v₁ = {=" + V1 + ":2} m/s: Δh = v₁² / (2·g) = {=" + V1 + ":2}² / (2·{g}) = {=(" + V1 + ")^2/(2*g):2} m. H = h₁ + Δh = {=" + H1 + ":2} + {=(" + V1 + ")^2/(2*g):2} = {=" + HM + ":2} m", "Nach dem Schub bewegt sich der Körper wie ein mit v₁ = {=" + V1 + ":2} m/s nach oben geworfener Körper: Δh = v₁² / (2·g) = {=" + V1 + ":2}² / (2·{g}) = {=(" + V1 + ")^2/(2*g):2} m. H = h₁ + Δh = {=" + H1 + ":2} + {=(" + V1 + ")^2/(2*g):2} = {=" + HM + ":2} m") },
        { kind: "text",
          text: L3("Bir öğrenci 'İtki kesilince cisim hemen düşmeye başlar.' diyor. İtki kesildikten sonra ivmenin ve hızın yönlerini belirterek bu görüşü değerlendiriniz; cismin en yüksek noktaya kalkıştan kaç saniye sonra ulaştığını kendi sayılarınızla gösteriniz.", "A student says: 'When the thrust stops, the object immediately starts to fall.' Evaluate this view by stating the directions of the acceleration and the velocity after the thrust stops, and show with your own numbers how many seconds after launch the object reaches its highest point.", "Ein Schüler sagt: 'Wenn der Schub endet, beginnt der Körper sofort zu fallen.' Beurteile diese Aussage, indem du die Richtungen von Beschleunigung und Geschwindigkeit nach dem Ende des Schubs angibst, und zeige mit deinen eigenen Zahlen, wie viele Sekunden nach dem Start der Körper seinen höchsten Punkt erreicht."),
          model: L3("Görüş yanlıştır. İtki kesildiği anda ivme aşağı yönde g = {g} m/s² olur, ama hız hâlâ yukarı yönde {=" + V1 + ":2} m/s'dir. İvme hıza zıt olduğundan cisim yavaşlayarak yükselmeye devam eder ve hızı v₁ / g = {=" + V1 + "/g:2} s sonra sıfır olur. En yüksek noktaya kalkıştan t₁ + v₁/g = {t1} + {=" + V1 + "/g:2} = {=t1+" + V1 + "/g:2} s sonra ulaşılır; düşüş ancak bundan sonra başlar.", "The view is wrong. When the thrust stops, the acceleration becomes g = {g} m/s² downwards, but the velocity is still {=" + V1 + ":2} m/s upwards. Since the acceleration is opposite to the velocity, the object keeps rising while slowing down, and its speed becomes zero after v₁ / g = {=" + V1 + "/g:2} s. The highest point is reached t₁ + v₁/g = {t1} + {=" + V1 + "/g:2} = {=t1+" + V1 + "/g:2} s after launch; only then does the fall begin.", "Die Aussage ist falsch. Wenn der Schub endet, ist die Beschleunigung g = {g} m/s² nach unten, die Geschwindigkeit aber noch {=" + V1 + ":2} m/s nach oben. Da die Beschleunigung der Geschwindigkeit entgegengesetzt ist, steigt der Körper verlangsamt weiter, bis seine Geschwindigkeit nach v₁ / g = {=" + V1 + "/g:2} s null ist. Der höchste Punkt wird t₁ + v₁/g = {t1} + {=" + V1 + "/g:2} = {=t1+" + V1 + "/g:2} s nach dem Start erreicht; erst danach beginnt der Fall."),
          rubric: [
            { points: 1, text: L3("İtki bitince ivmenin aşağı, hızın yukarı yönde olduğunu belirtir.", "States that after the thrust the acceleration points down while the velocity points up.", "Nennt, dass nach dem Schub die Beschleunigung nach unten, die Geschwindigkeit nach oben zeigt.") },
            { points: 1, text: L3("Cismin yavaşlayarak yükselmeye devam ettiğini söyler.", "Says that the object keeps rising while slowing down.", "Sagt, dass der Körper verlangsamt weiter steigt.") },
            { points: 1, text: L3("Tepeye varış süresini t₁ + v₁/g olarak kendi sayılarıyla bulur.", "Finds the time to the top as t₁ + v₁/g with own numbers.", "Bestimmt die Zeit bis zum höchsten Punkt als t₁ + v₁/g mit eigenen Zahlen.") },
          ] },
      ],
      scenarios: [
        { // k1 bilim şenliğinde model roket
          vars: { g: 10, a: { values: [20, 30, 40] }, t1: { values: [1.5, 2] } },
          figure: (v, f) => itkiFig(f, v, "model"),
          text: X((w) => w("Bir bilim şenliğinde fırlatılan model roketin motoru {t1} s boyunca çalışıyor ve bu sürede rokete düşey yukarı {a} m/s² büyüklüğünde sabit net ivme kazandırıyor; sonra yakıt bitiyor. Roket fırlatma rampasından durgun hâlden kalkıyor. Hava direncini ve roketin kütle kaybını önemsemeyip g = {g} m/s² alarak aşağıdaki soruları cevaplayınız.", "At a science fair, the motor of a model rocket burns for {t1} s and during this time gives the rocket a constant net acceleration of {a} m/s² vertically upwards; then the fuel runs out. The rocket starts from rest on the launch pad. Ignoring air resistance and the loss of mass, take g = {g} m/s² and answer the following questions.", "Bei einem Wissenschaftsfest brennt der Motor einer Modellrakete {t1} s lang und erteilt ihr in dieser Zeit eine konstante Nettobeschleunigung von {a} m/s² senkrecht nach oben; danach ist der Treibstoff verbraucht. Die Rakete startet aus der Ruhe von der Startrampe. Vernachlässige Luftwiderstand und Massenverlust, nimm g = {g} m/s² und beantworte die folgenden Fragen."))
        },
        { // k2 basınçlı su roketi (pet şişe)
          vars: { g: 10, a: { values: [80, 100] }, t1: { values: [0.15, 0.2] } },
          figure: (v, f) => itkiFig(f, v, "su"),
          text: X((w) => w("Okul bahçesinde, içine bir miktar su konup pompayla hava basılan bir pet şişe roket serbest bırakılıyor. Su püskürdüğü {t1} s boyunca roket durgun hâlden düşey yukarı {a} m/s² büyüklüğünde sabit net ivmeyle hızlanıyor; su bitince itki kesiliyor. Hava direncini önemsemeyip g = {g} m/s² alarak aşağıdaki soruları cevaplayınız.", "In the school yard a plastic-bottle rocket, partly filled with water and pumped up with air, is released. During the {t1} s in which water is ejected, the rocket speeds up from rest vertically upwards with a constant net acceleration of {a} m/s²; when the water is gone, the thrust stops. Ignore air resistance, take g = {g} m/s² and answer the following questions.", "Auf dem Schulhof wird eine teilweise mit Wasser gefüllte und mit einer Pumpe unter Druck gesetzte PET-Flaschenrakete losgelassen. Während der {t1} s, in denen Wasser ausgestoßen wird, beschleunigt die Rakete aus der Ruhe senkrecht nach oben mit konstant {a} m/s²; wenn das Wasser verbraucht ist, endet der Schub. Vernachlässige den Luftwiderstand, nimm g = {g} m/s² und beantworte die folgenden Fragen."))
        },
        { // k3 bataryası kesilen dron
          vars: { g: 10, a: { values: [2, 3] }, t1: { values: [4, 5] } },
          figure: (v, f) => itkiFig(f, v, "dron"),
          text: X((w) => w("Yerde duran bir dron, pervaneleriyle düşey yukarı {a} m/s² büyüklüğünde sabit net ivmeyle havalanıyor. Kalkıştan {t1} s sonra bataryasının bağlantısı kopuyor ve pervaneler itki üretmeyi bırakıyor. Hava direncini önemsemeyip g = {g} m/s² alarak aşağıdaki soruları cevaplayınız.", "A drone standing on the ground takes off with its propellers with a constant net acceleration of {a} m/s² vertically upwards. {t1} s after take-off its battery connection breaks and the propellers stop producing thrust. Ignore air resistance, take g = {g} m/s² and answer the following questions.", "Eine am Boden stehende Drohne hebt mit ihren Propellern mit einer konstanten Nettobeschleunigung von {a} m/s² senkrecht nach oben ab. {t1} s nach dem Start löst sich die Batterieverbindung und die Propeller erzeugen keinen Schub mehr. Vernachlässige den Luftwiderstand, nimm g = {g} m/s² und beantworte die folgenden Fragen."))
        },
        { // k4 Ay yüzeyinden kalkan küçük sonda
          vars: { g: 1.6, a: { values: [3, 4] }, t1: { values: [10, 15] } },
          figure: (v, f) => itkiFig(f, v, "ay"),
          text: X((w) => w("Ay yüzeyinden örnek getiren küçük bir sondanın motoru, sondayı durgun hâlden düşey yukarı {a} m/s² büyüklüğünde sabit net ivmeyle {t1} s boyunca hızlandırıyor ve sonra kapanıyor. Ay'da hava yoktur ve çekim ivmesi g = {g} m/s²'dir; bu yükseklikte g'nin değişmediğini kabul ederek aşağıdaki soruları cevaplayınız.", "The engine of a small probe returning samples from the Moon accelerates it from rest vertically upwards with a constant net acceleration of {a} m/s² for {t1} s and then shuts down. There is no air on the Moon and the gravitational acceleration is g = {g} m/s²; assuming g does not change at these heights, answer the following questions.", "Das Triebwerk einer kleinen Sonde, die Proben vom Mond zurückbringt, beschleunigt sie aus der Ruhe {t1} s lang mit konstant {a} m/s² netto senkrecht nach oben und schaltet dann ab. Auf dem Mond gibt es keine Luft, die Fallbeschleunigung beträgt g = {g} m/s²; nimm an, dass sich g in diesen Höhen nicht ändert, und beantworte die folgenden Fragen."))
        },
        { // k5 lunaparkta ters bungee kapsülü
          vars: { g: 10, a: { values: [25, 30] }, t1: { values: [0.8, 1] } },
          figure: (v, f) => itkiFig(f, v, "bungee"),
          text: X((w) => w("Bir lunaparkta, iki kuleye esnek halatlarla bağlı oturma kapsülü yerde tutulup serbest bırakılıyor. Halatlar gerili kaldığı {t1} s boyunca kapsül durgun hâlden düşey yukarı {a} m/s² büyüklüğünde sabit net ivmeyle hızlanıyor; sonra halatlar gevşiyor ve kapsüle kuvvet uygulamıyor. Hava direncini önemsemeyip g = {g} m/s² alarak aşağıdaki soruları cevaplayınız.", "In an amusement park a passenger capsule tied to two towers with elastic cords is held on the ground and then released. During the {t1} s in which the cords stay stretched, the capsule speeds up from rest vertically upwards with a constant net acceleration of {a} m/s²; then the cords go slack and exert no force on it. Ignore air resistance, take g = {g} m/s² and answer the following questions.", "In einem Freizeitpark wird eine mit elastischen Seilen an zwei Türmen befestigte Sitzkapsel am Boden gehalten und dann losgelassen. Während der {t1} s, in denen die Seile gespannt bleiben, beschleunigt die Kapsel aus der Ruhe senkrecht nach oben mit konstant {a} m/s²; danach erschlaffen die Seile und üben keine Kraft mehr aus. Vernachlässige den Luftwiderstand, nimm g = {g} m/s² und beantworte die folgenden Fragen."))
        },
      ],
    });
  }
})();
