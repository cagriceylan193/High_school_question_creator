// FİZİK · tork (12. sınıf) — yeni kalıplar (tools/iskelet.js ile açıldı, 2026-12-07).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılacaktır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile13-tork.js) yeniden hesaplar.
(function () {
  "use strict";

  // ---------- fiz12-tork-kutle-merkezi-acik: dış kuvvet yokken kütle merkezi sabit (iki cisim, iç kuvvet) ----------
  { // aile tork-kutle-merkezi
    const { X, FC, L3 } = QB.ORTAK;
    const ex = (e, k) => `abs(round(${10 ** k} * (${e})) - ${10 ** k} * (${e})) < 0.000001`;
    const lab = (f, ad, m, u) => ad + ": " + f.n(m) + " " + (u || "kg");
    // k1: buz pisti, iki patenci (A solda, B sağda; 20 px/m)
    const fig1 = (v, f) => {
      const s = f.svg(340, 142), xa = 50, xb = 50 + v.D * 20;
      s.add(f.zemin("buz", 10, 330, 92), f.kisi(xa, 92, 52, 1), f.kisi(xb, 92, 52, -1),
        f.text(xa, 26, lab(f, "A", v.m1), { halo: true }), f.text(xb, 26, lab(f, "B", v.m2), { halo: true }),
        f.dimH(xa, xb, 128, "D = " + f.n(v.D) + " m", false, true));
      return s;
    };
    // k2: kano (merkezde O), kişi kıç ucunda; kano boyu L (40 px/m)
    const fig2 = (v, f) => {
      const s = f.svg(340, 140), cx = 170, hw = v.L * 20, wy = 96;
      s.add(f.poly([[cx - hw - 10, wy - 18], [cx + hw + 10, wy - 18], [cx + hw - 12, wy + 2], [cx - hw + 12, wy + 2]]),
        f.line(10, wy + 2, 330, wy + 2, "dash"), f.kisi(cx - hw + 10, wy - 18, 50, 1),
        f.line(cx, wy - 22, cx, wy - 14, "thin"), f.text(cx, wy - 28, "O", { cls: "b", halo: true }),
        f.text(cx - hw + 30, 12, lab(f, FC(f, "Kişi", "Person", "Person"), v.m2), { halo: true }),
        f.text(cx + 50, 40, lab(f, FC(f, "Kano", "Canoe", "Kanu"), v.m1), { halo: true }),
        f.dimH(cx - hw - 10, cx + hw + 10, 126, "L = " + f.n(v.L) + " m", false, true));
      return s;
    };
    // k3: hava rayı, iki araba arasında sıkıştırılmış yay (200 px/m, merkezler arası D)
    const fig3 = (v, f) => {
      const s = f.svg(340, 120), xa = 60, xb = 60 + v.D * 200, y = 80;
      s.add(f.line(10, y, 330, y, "ln thick"), f.nesne("cart", xa - 15, y - 28, 30, 28, "A"), f.nesne("cart", xb - 15, y - 28, 30, 28, "B"),
        f.yayCiz(xa + 15, y - 18, xb - 15, y - 18, 7, 5),
        f.text(xa, 28, f.n(v.m1) + " kg", { halo: true }), f.text(xb, 28, f.n(v.m2) + " kg", { halo: true }),
        f.dimH(xa, xb, 110, "D = " + f.n(v.D) + " m", false, true));
      return s;
    };
    // k4/k5: iki gök cismi (ölçekli; px/km = 1/pk), merkezler arası uzaklık d
    const fig45 = (v, f, pk, ad) => {
      const s = f.svg(340, 110), xa = 40, xb = 40 + v.d / pk, y = 50;
      s.add(f.circle(xa, y, v.RA / pk), f.circle(xb, y, v.RB / pk),
        f.text(xa, y - 24, "A: " + ad(v.sw, 0), { halo: true }), f.text(xb, y - 24, "B: " + ad(v.sw, 1), { halo: true }),
        f.dimH(xa, xb, 90, "d = " + f.n(v.d) + " km", false, true));
      return s;
    };
    const adEM = (f) => (sw, k) => { const e = [FC(f, "Dünya", "Earth", "Erde"), FC(f, "Ay", "Moon", "Mond")]; return e[sw === 0 ? k : 1 - k]; };
    const adPC = (f) => (sw, k) => { const e = [FC(f, "Plüton", "Pluto", "Pluto"), "Charon"]; return e[sw === 0 ? k : 1 - k]; };

    QB.add({
      id: "fiz12-tork-kutle-merkezi-acik", subject: "fizik", topic: "tork", grade: 12, level: 2,
      aile: "tork-kutle-merkezi", outcome: "FİZ.12.1.2",
      type: "yazili",
      parts: [
        { kind: "number", points: 2, unit: "m", answer: "x0", decimals: 2,
          text: L3("Başlangıçta sistemin kütle merkezi A'dan kaç m uzaktadır?", "Initially, how far is the centre of mass of the system from A, in m?", "Wie weit liegt der Schwerpunkt des Systems anfangs von A entfernt, in m?"),
          partial: [{ points: 1, text: L3("Kütle merkezinin kütlelerle ters orantılı konumda olduğunu (m₁·x = m₂·(D − x)) yazar.", "Writes that the centre of mass lies where m₁·x = m₂·(D − x).", "Schreibt, dass der Schwerpunkt bei m₁·x = m₂·(D − x) liegt.") }],
          solution: L3("x = m₂·D / (m₁ + m₂) = {m2} · {D:2} / ({m1} + {m2}) = {x0:2} m.", "x = m₂·D / (m₁ + m₂) = {m2} · {D:2} / ({m1} + {m2}) = {x0:2} m.", "x = m₂·D / (m₁ + m₂) = {m2} · {D:2} / ({m1} + {m2}) = {x0:2} m.") },
        { kind: "number", points: 2, unit: "m", answer: "dA", decimals: 2,
          text: L3("Hareket boyunca A'nın yer değiştirmesinin büyüklüğü kaç m'dir?", "What is the magnitude of A's displacement during the motion, in m?", "Wie groß ist der Betrag der Verschiebung von A während der Bewegung, in m?"),
          partial: [{ points: 1, text: L3("Dış kuvvet olmadığı için m₁·Δx₁ = m₂·Δx₂ yazar.", "Writes m₁·Δx₁ = m₂·Δx₂ because there is no external force.", "Schreibt m₁·Δx₁ = m₂·Δx₂, weil keine äußere Kraft wirkt.") }],
          solution: L3("Kütle merkezi yer değiştirmez: m₁·Δx_A = m₂·Δx_B ve Δx_A + Δx_B = {d:2} m. Δx_A = m₂·{d:2} / (m₁ + m₂) = {dA:2} m.", "The centre of mass does not move: m₁·Δx_A = m₂·Δx_B and Δx_A + Δx_B = {d:2} m. Δx_A = m₂·{d:2} / (m₁ + m₂) = {dA:2} m.", "Der Schwerpunkt bleibt in Ruhe: m₁·Δx_A = m₂·Δx_B und Δx_A + Δx_B = {d:2} m. Δx_A = m₂·{d:2} / (m₁ + m₂) = {dA:2} m.") },
        { kind: "number", points: 2, unit: "m", answer: "dB", decimals: 2,
          text: L3("Aynı süre içinde B'nin yer değiştirmesinin büyüklüğü kaç m'dir?", "What is the magnitude of B's displacement in the same time, in m?", "Wie groß ist der Betrag der Verschiebung von B in derselben Zeit, in m?"),
          solution: L3("Δx_B = m₁·{d:2} / (m₁ + m₂) = {dB:2} m (Δx_A + Δx_B = {d:2} m sağlanır).", "Δx_B = m₁·{d:2} / (m₁ + m₂) = {dB:2} m (Δx_A + Δx_B = {d:2} m holds).", "Δx_B = m₁·{d:2} / (m₁ + m₂) = {dB:2} m (Δx_A + Δx_B = {d:2} m stimmt).") },
        { kind: "text", points: 2,
          text: L3("Bir öğrenci “Hafif olan cisim daha çok yol alır, çünkü onu iten kuvvet daha büyüktür.” diyor. Bulduğunuz sonuçları kullanarak bu görüşü değerlendiriniz.", "A student says: “The lighter body moves farther because the force on it is larger.” Evaluate this claim using your results.", "Ein Schüler sagt: „Der leichtere Körper legt den längeren Weg zurück, weil die Kraft auf ihn größer ist.“ Beurteile diese Aussage mit deinen Ergebnissen."),
          model: L3("Kuvvet büyük değildir: iç kuvvetler etki–tepki çiftidir ve iki cisme eşit büyüklüktedir. Hafif cisim, aynı kuvvetle daha büyük ivme kazandığı için daha çok yol alır; kütle merkezi yerinde kalacağından yer değiştirmeler kütlelerle ters orantılıdır (m₁·Δx_A = m₂·Δx_B). Buradaki sonuç da bunu gösterir: {if:m1 < m2|A|B} daha hafiftir ve daha çok yer değiştirir.", "The force is not larger: internal forces are an action–reaction pair and equal on both bodies. The lighter body travels farther because the same force gives it a larger acceleration; since the centre of mass stays put, the displacements are inversely proportional to the masses (m₁·Δx_A = m₂·Δx_B). Our results agree: {if:m1 < m2|A|B} is lighter and is displaced more.", "Die Kraft ist nicht größer: Innere Kräfte bilden ein Wechselwirkungspaar und sind auf beide Körper gleich groß. Der leichtere Körper legt den längeren Weg zurück, weil dieselbe Kraft ihm eine größere Beschleunigung gibt; da der Schwerpunkt in Ruhe bleibt, verhalten sich die Verschiebungen umgekehrt wie die Massen (m₁·Δx_A = m₂·Δx_B). Unsere Ergebnisse stimmen damit überein: {if:m1 < m2|A|B} ist leichter und wird stärker verschoben."),
          rubric: [{ points: 1, text: L3("İç kuvvetlerin eşit büyüklükte (etki–tepki) olduğunu belirtir.", "States that the internal forces are equal (action–reaction).", "Gibt an, dass die inneren Kräfte gleich groß sind (Wechselwirkung).") }, { points: 1, text: L3("Kütle merkezinin sabit kalması nedeniyle yer değiştirmelerin kütlelerle ters orantılı olduğunu açıklar.", "Explains that, because the centre of mass stays fixed, displacements are inversely proportional to the masses.", "Erklärt, dass die Verschiebungen wegen des ruhenden Schwerpunkts umgekehrt proportional zu den Massen sind.") }] },
      ],
      scenarios: [
        { // k1: buz pistinde iki patenci iple birbirini çeker, buluşur
          vars: { m1: { values: [40, 45, 50, 60, 70] }, m2: { values: [60, 70, 75, 80, 90] }, D: { values: [8, 10, 12, 14] }, d: "D",
            x0: "m2 * D / (m1 + m2)", dA: "m2 * d / (m1 + m2)", dB: "m1 * d / (m1 + m2)" },
          where: [ex("x0", 1), ex("dB", 1), "m1 != m2"],
          figure: fig1,
          text: X((w) => w("Sürtünmesiz buz pistinde, aralarında {D} m bulunan iki patenci durmaktadır; A'nın kütlesi {m1} kg, B'nin kütlesi {m2} kg'dır. İkisi aralarındaki gergin ipi çekerek birbirine yaklaşıyor ve buluşuyor. Yatay dış kuvvet yoktur. Aşağıdaki soruları cevaplayınız; D = {D} m'dir ve yer değiştirmeler buluşana kadar alınacaktır.",
            "Two skaters, {D} m apart, stand on frictionless ice; A has a mass of {m1} kg and B of {m2} kg. They pull on a taut rope between them, approach each other and meet. There is no horizontal external force. Answer the questions below; D = {D} m and the displacements are taken until they meet.",
            "Zwei Schlittschuhläufer stehen {D} m voneinander entfernt auf reibungsfreiem Eis; A hat eine Masse von {m1} kg, B von {m2} kg. Sie ziehen an einem gespannten Seil zwischen sich, nähern sich und treffen sich. Es gibt keine waagerechte äußere Kraft. Beantworte die folgenden Fragen; D = {D} m, die Verschiebungen gelten bis zum Treffen.")),
        },
        { // k2: kano + kişi, kişi bir uçtan öbür uca yürür (kano O merkezinde, D = L/2)
          vars: { m1: { values: [30, 40, 50, 60, 90] }, m2: { values: [60, 70, 80, 90, 120] }, L: { values: [3, 4, 5, 6] }, D: "L / 2", d: "L",
            x0: "m2 * D / (m1 + m2)", dA: "m2 * d / (m1 + m2)", dB: "m1 * d / (m1 + m2)" },
          where: [ex("x0", 2), ex("dA", 2), ex("dB", 2)],
          figure: fig2,
          text: X((w) => w("Durgun suda duran {m1} kg kütleli, {L} m uzunluğundaki bir kanonun kütle merkezi O, tam ortasındadır. {m2} kg kütleli bir kişi kanonun kıç ucunda durmaktadır; Kişi kanonun öbür ucuna yürüyor. Su direnci önemsizdir. Aşağıdaki soruları cevaplayınız; A kanoyu (merkezi O), B kişiyi gösterir; kişi kanoya göre d = L yürür ve O'ya D = L/2 uzaklıkta başlar.",
            "A canoe of mass {m1} kg and length {L} m floats at rest; its centre of mass O is exactly at its middle. A person of mass {m2} kg stands at the stern. The person walks to the other end. Water resistance is negligible. Answer the questions below; A is the canoe (centre O), B the person; the person walks d = L relative to the canoe, starting at D = L/2 from O.",
            "Ein Kanu der Masse {m1} kg und der Länge {L} m liegt ruhig im Wasser; sein Schwerpunkt O liegt genau in der Mitte. Eine Person der Masse {m2} kg steht am Heck. Die Person geht zum anderen Ende. Der Wasserwiderstand ist vernachlässigbar. Beantworte die folgenden Fragen; A ist das Kanu (Schwerpunkt O), B die Person; die Person geht relativ zum Kanu d = L und beginnt in D = L/2 Abstand von O.")),
          parts: [{ solution: L3("x = m₂·D / (m₁ + m₂) = {m2} · {D:2} / ({m1} + {m2}) = {x0:2} m (A'nın kütle merkezi O'dan ölçülür).", "x = m₂·D / (m₁ + m₂) = {m2} · {D:2} / ({m1} + {m2}) = {x0:2} m (measured from O, the centre of mass of A).", "x = m₂·D / (m₁ + m₂) = {m2} · {D:2} / ({m1} + {m2}) = {x0:2} m (von O, dem Schwerpunkt von A, aus gemessen).") }, {}, {}, {}],
        },
        { // k3: hava rayında iki araba, yay serbest kalır; araçlar uzaklaşır
          vars: { m1: { values: [0.2, 0.3, 0.4, 0.5, 0.6, 0.8] }, m2: { values: [0.4, 0.6, 0.8, 1.2, 1.5] }, D: { values: [0.3, 0.4, 0.5, 0.6] }, vr: { values: [0.2, 0.4, 0.5, 0.6] }, t: { values: [0.5, 1, 1.5, 2] }, d: "vr * t",
            x0: "m2 * D / (m1 + m2)", dA: "m2 * d / (m1 + m2)", dB: "m1 * d / (m1 + m2)" },
          where: [ex("x0", 2), ex("dA", 2), ex("dB", 2), "D + d <= 1.5", "m1 != m2"],
          figure: fig3,
          text: X((w) => w("Sürtünmesiz bir hava rayında, aralarında sıkıştırılmış bir yay bulunan A ve B arabaları durmaktadır (kütleler {m1} kg ve {m2} kg; merkezleri arası D = {D} m). İp yakılınca yay açılır ve arabalar birbirinden, birbirine göre {vr} m/s sabit hızla uzaklaşır; yay arabalardan ayrıldıktan sonra {t} s geçiyor. Aşağıdaki soruları cevaplayınız; d = {vr} · {t} = {d:2} m'dir ve yer değiştirmeler bu aralık için istenmektedir.",
            "On a frictionless air track, cars A and B with a compressed spring between them are at rest (masses {m1} kg and {m2} kg; centres D = {D} m apart). When the thread is burnt, the spring expands and the cars move apart at a constant relative speed of {vr} m/s; {t} s pass after the spring has left the cars. Answer the questions below; d = {vr} · {t} = {d:2} m, and the displacements are asked for this interval.",
            "Auf einer reibungsfreien Luftkissenbahn ruhen die Wagen A und B mit einer gespannten Feder dazwischen (Massen {m1} kg und {m2} kg; Mittelpunkte D = {D} m entfernt). Beim Durchbrennen des Fadens entspannt sich die Feder, und die Wagen entfernen sich mit der konstanten Relativgeschwindigkeit {vr} m/s; {t} s vergehen, nachdem die Feder die Wagen verlassen hat. Beantworte die folgenden Fragen; d = {vr} · {t} = {d:2} m, die Verschiebungen werden für dieses Intervall gefragt.")),
        },
        { // k4: Dünya–Ay (sw = 0: A Dünya; sw = 1: A Ay): kütle merkezi Dünya'nın içinde
          vars: { sw: { values: [0, 1] }, mA: "if(sw == 0, 597.2, 7.35)", mB: "if(sw == 0, 7.35, 597.2)", RA: "if(sw == 0, 6371, 1737)", RB: "if(sw == 0, 1737, 6371)", d: "384400",
            x0: "mB * d / (mA + mB)", dA: "d - x0", ic: "if(x0 < RA, 1, 2)" },
          figure: (v, f) => fig45(v, f, 1500, adEM(f)),
          text: X((w) => w("Dünya (kütlesi 5,972·10²⁴ kg, yarıçapı 6371 km) ile Ay (kütlesi 7,35·10²² kg, yarıçapı 1737 km) birbirinin çevresinde, merkezleri arası d = {d} km olacak biçimde döner; Dünya ve Ay'dan başka cisimlerin etkisi önemsizdir. Aşağıdaki soruları cevaplayınız; A = {if:sw == 0|Dünya|Ay}, B = {if:sw == 0|Ay|Dünya}.",
            "The Earth (mass 5.972·10²⁴ kg, radius 6371 km) and the Moon (mass 7.35·10²² kg, radius 1737 km) orbit each other with centres d = {d} km apart; other bodies are negligible. Answer the questions below; A = the {if:sw == 0|Earth|Moon}, B = the {if:sw == 0|Moon|Earth}.",
            "Die Erde (Masse 5,972·10²⁴ kg, Radius 6371 km) und der Mond (Masse 7,35·10²² kg, Radius 1737 km) umkreisen einander, ihre Mittelpunkte sind d = {d} km voneinander entfernt; andere Körper sind vernachlässigbar. Beantworte die folgenden Fragen; A = {if:sw == 0|die Erde|der Mond}, B = {if:sw == 0|der Mond|die Erde}.")),
          parts: [
            { unit: "km", decimals: 0, partial: undefined, text: L3("Sistemin kütle merkezi A'nın merkezinden kaç km uzaktadır?", "How far is the centre of mass of the system from the centre of A, in km?", "Wie weit liegt der Schwerpunkt des Systems vom Mittelpunkt von A entfernt, in km?"),
              solution: L3("x = m_B·d / (m_A + m_B) = {=mB*d/(mA+mB):0} km (kütleler 10²² kg biriminde {mA} ve {mB}).", "x = m_B·d / (m_A + m_B) = {=mB*d/(mA+mB):0} km (masses {mA} and {mB} in units of 10²² kg).", "x = m_B·d / (m_A + m_B) = {=mB*d/(mA+mB):0} km (Massen {mA} und {mB} in Einheiten von 10²² kg).") },
            { kind: "select", unit: "", decimals: 0, partial: undefined, text: L3("Bu nokta A'nın yarıçapına (R_A = {RA} km) göre nerededir?", "Where is this point relative to the radius of A (R_A = {RA} km)?", "Wo liegt dieser Punkt in Bezug auf den Radius von A (R_A = {RA} km)?"),
              options: [L3("A'nın içinde (yüzeyin altında)", "Inside A (below the surface)", "Im Inneren von A (unter der Oberfläche)"), L3("A'nın dışında (yüzeyin üstünde)", "Outside A (above the surface)", "Außerhalb von A (über der Oberfläche)")], answer: "ic",
              solution: L3("{=mB*d/(mA+mB):0} km, R_A = {RA} km ile karşılaştırılır: {if:ic == 1|küçüktür, nokta A'nın içindedir.|büyüktür, nokta A'nın dışındadır.}", "{=mB*d/(mA+mB):0} km is compared with R_A = {RA} km: it is {if:ic == 1|smaller, so the point is inside A.|larger, so the point is outside A.}", "{=mB*d/(mA+mB):0} km wird mit R_A = {RA} km verglichen: Er ist {if:ic == 1|kleiner, der Punkt liegt also im Inneren von A.|größer, der Punkt liegt also außerhalb von A.}") },
            { unit: "km", decimals: 0, answer: "dA", partial: undefined, text: L3("B'nin merkezi kütle merkezine kaç km uzaktadır?", "How far is the centre of B from the centre of mass, in km?", "Wie weit ist der Mittelpunkt von B vom Schwerpunkt entfernt, in km?"),
              solution: L3("B'nin uzaklığı = d − x = {d} − {=mB*d/(mA+mB):0} = {dA:0} km.", "Distance of B = d − x = {d} − {=mB*d/(mA+mB):0} = {dA:0} km.", "Abstand von B = d − x = {d} − {=mB*d/(mA+mB):0} = {dA:0} km.") },
            { text: L3("Dünya–Ay sisteminin kütle merkezi Dünya'nın içinde kaldığı hâlde Ay'ın Dünya'yı “yörüngesinde döndürmediğini” söylemek doğru mudur? Dünya'nın hareketini kütle merkezine göre açıklayınız.", "The centre of mass of the Earth–Moon system lies inside the Earth. Is it correct to say the Moon does not make the Earth move? Describe the Earth's motion relative to the centre of mass.", "Der Schwerpunkt des Systems Erde–Mond liegt im Inneren der Erde. Ist es richtig zu sagen, der Mond bewege die Erde nicht? Beschreibe die Bewegung der Erde bezüglich des Schwerpunkts."),
              model: L3("Doğru değildir. Dünya da kütle merkezi çevresinde, Ay ile aynı periyotla ama çok küçük (yaklaşık 4670 km) yarıçaplı bir çembersel yörüngede döner; kütle merkezi Dünya'nın içinde olduğu için bu hareket Dünya'nın merkezinin kütle merkezi etrafındaki küçük bir “sallanması” biçiminde görülür.", "That is not correct. The Earth also moves on a circle around the centre of mass with the same period as the Moon but a very small radius (about 4670 km); since the centre of mass is inside the Earth, this appears as a small “wobble” of the Earth's centre around it.", "Das ist nicht richtig. Auch die Erde bewegt sich mit derselben Umlaufzeit wie der Mond auf einem Kreis um den Schwerpunkt, aber mit sehr kleinem Radius (etwa 4670 km); da der Schwerpunkt im Inneren der Erde liegt, zeigt sich das als kleines „Taumeln“ des Erdmittelpunkts um ihn."),
              rubric: [{ points: 1, text: L3("Dünya'nın da kütle merkezi çevresinde döndüğünü belirtir.", "States that the Earth also circles the centre of mass.", "Gibt an, dass auch die Erde den Schwerpunkt umkreist.") }, { points: 1, text: L3("Yarıçapın küçük olduğunu (kütle oranı nedeniyle) ve kütle merkezinin Dünya içinde kaldığını açıklar.", "Explains that the radius is small (because of the mass ratio) and the centre of mass stays inside the Earth.", "Erklärt, dass der Radius wegen des Massenverhältnisses klein ist und der Schwerpunkt in der Erde bleibt.") }] },
          ],
        },
        { // k5: Plüton–Charon: kütle merkezi Plüton'un dışında
          vars: { sw: { values: [0, 1] }, mA: "if(sw == 0, 1303, 158.6)", mB: "if(sw == 0, 158.6, 1303)", RA: "if(sw == 0, 1188, 606)", RB: "if(sw == 0, 606, 1188)", d: "19591",
            x0: "mB * d / (mA + mB)", dA: "d - x0", ic: "if(x0 < RA, 1, 2)" },
          figure: (v, f) => fig45(v, f, 100, adPC(f)),
          text: X((w) => w("Cüce gezegen Plüton (kütlesi 1,303·10²² kg, yarıçapı 1188 km) ile uydusu Charon (kütlesi 1,586·10²¹ kg, yarıçapı 606 km) birbirinin çevresinde, merkezleri arası d = {d} km olacak biçimde döner. Diğer cisimlerin etkisi önemsizdir. Aşağıdaki soruları cevaplayınız; A = {if:sw == 0|Plüton|Charon}, B = {if:sw == 0|Charon|Plüton}.",
            "The dwarf planet Pluto (mass 1.303·10²² kg, radius 1188 km) and its moon Charon (mass 1.586·10²¹ kg, radius 606 km) orbit each other with centres d = {d} km apart. Other bodies are negligible. Answer the questions below; A = {if:sw == 0|Pluto|Charon}, B = {if:sw == 0|Charon|Pluto}.",
            "Der Zwergplanet Pluto (Masse 1,303·10²² kg, Radius 1188 km) und sein Mond Charon (Masse 1,586·10²¹ kg, Radius 606 km) umkreisen einander, ihre Mittelpunkte sind d = {d} km voneinander entfernt. Andere Körper sind vernachlässigbar. Beantworte die folgenden Fragen; A = {if:sw == 0|Pluto|Charon}, B = {if:sw == 0|Charon|Pluto}.")),
          parts: [
            { unit: "km", decimals: 0, partial: undefined, text: L3("Sistemin kütle merkezi A'nın merkezinden kaç km uzaktadır? (Kütleleri 10²¹ kg biriminde kullanınız: {if:sw == 0|13,03 ve 1,586|1,586 ve 13,03}.)", "How far is the centre of mass of the system from the centre of A, in km? (Use masses in units of 10²¹ kg: {if:sw == 0|13.03 and 1.586|1.586 and 13.03}.)", "Wie weit liegt der Schwerpunkt des Systems vom Mittelpunkt von A entfernt, in km? (Verwende Massen in Einheiten von 10²¹ kg: {if:sw == 0|13,03 und 1,586|1,586 und 13,03}.)"),
              solution: L3("x = m_B·d / (m_A + m_B) = {=mB*d/(mA+mB):0} km.", "x = m_B·d / (m_A + m_B) = {=mB*d/(mA+mB):0} km.", "x = m_B·d / (m_A + m_B) = {=mB*d/(mA+mB):0} km.") },
            { kind: "select", unit: "", decimals: 0, partial: undefined, text: L3("Bu nokta A'nın yarıçapına (R_A = {RA} km) göre nerededir?", "Where is this point relative to the radius of A (R_A = {RA} km)?", "Wo liegt dieser Punkt in Bezug auf den Radius von A (R_A = {RA} km)?"),
              options: [L3("A'nın içinde (yüzeyin altında)", "Inside A (below the surface)", "Im Inneren von A (unter der Oberfläche)"), L3("A'nın dışında (yüzeyin üstünde)", "Outside A (above the surface)", "Außerhalb von A (über der Oberfläche)")], answer: "ic",
              solution: L3("{=mB*d/(mA+mB):0} km, R_A = {RA} km ile karşılaştırılır: {if:ic == 1|küçüktür, nokta A'nın içindedir.|büyüktür, nokta A'nın dışındadır.}", "{=mB*d/(mA+mB):0} km is compared with R_A = {RA} km: it is {if:ic == 1|smaller, so the point is inside A.|larger, so the point is outside A.}", "{=mB*d/(mA+mB):0} km wird mit R_A = {RA} km verglichen: Er ist {if:ic == 1|kleiner, der Punkt liegt also im Inneren von A.|größer, der Punkt liegt also außerhalb von A.}") },
            { unit: "km", decimals: 0, answer: "dA", partial: undefined, text: L3("B'nin merkezi kütle merkezine kaç km uzaktadır?", "How far is the centre of B from the centre of mass, in km?", "Wie weit ist der Mittelpunkt von B vom Schwerpunkt entfernt, in km?"),
              solution: L3("B'nin uzaklığı = d − x = {d} − {=mB*d/(mA+mB):0} = {dA:0} km.", "Distance of B = d − x = {d} − {=mB*d/(mA+mB):0} = {dA:0} km.", "Abstand von B = d − x = {d} − {=mB*d/(mA+mB):0} = {dA:0} km.") },
            { text: L3("Plüton–Charon sisteminin kütle merkezi Plüton'un dışındadır. Bu durum iki cismin hareketini nasıl değiştirir? Dünya–Ay sistemiyle karşılaştırarak açıklayınız.", "The centre of mass of the Pluto–Charon system lies outside Pluto. How does this change the motion of the two bodies? Explain by comparing with the Earth–Moon system.", "Der Schwerpunkt des Systems Pluto–Charon liegt außerhalb von Pluto. Wie ändert das die Bewegung der beiden Körper? Erkläre im Vergleich mit dem System Erde–Mond."),
              model: L3("Kütle merkezi bir cismin içinde değil, iki cismin arasında boş uzayda kalır. İki cisim de bu noktanın çevresinde (aynı periyotla, karşıt taraflarda) birer çember çizer; Plüton'un yörüngesi Dünya'nınkinden çok daha büyüktür. Dünya–Ay'da kütle oranı büyük (≈ 81) olduğu için nokta Dünya'nın içinde kalır; Plüton–Charon'da oran ≈ 8 olduğundan nokta dışarıdadır ve sistem “ikili” gibi dolanır.", "The centre of mass is not inside either body but in empty space between them. Both bodies circle this point (same period, on opposite sides); Pluto's orbit is much larger than Earth's. In Earth–Moon the mass ratio is large (≈ 81), so the point stays inside the Earth; in Pluto–Charon the ratio is ≈ 8, so the point is outside and the system revolves like a “double”.", "Der Schwerpunkt liegt in keinem der beiden Körper, sondern im leeren Raum dazwischen. Beide Körper umkreisen diesen Punkt (gleiche Umlaufzeit, auf gegenüberliegenden Seiten); Plutos Bahn ist viel größer als die der Erde. Bei Erde–Mond ist das Massenverhältnis groß (≈ 81), der Punkt bleibt in der Erde; bei Pluto–Charon beträgt es ≈ 8, der Punkt liegt außerhalb, und das System kreist wie ein „Doppelsystem“."),
              rubric: [{ points: 1, text: L3("Her iki cismin de kütle merkezi çevresinde döndüğünü belirtir.", "States that both bodies circle the centre of mass.", "Gibt an, dass beide Körper den Schwerpunkt umkreisen.") }, { points: 1, text: L3("Kütle oranının küçük olması nedeniyle noktanın dışarıda kaldığını açıklar.", "Explains that the smaller mass ratio puts the point outside.", "Erklärt, dass das kleinere Massenverhältnis den Punkt nach außen legt.") }] },
          ],
        },
      ],
    });
  }


  // ---------- fiz12-tork-makara-ip-acik: ip + kütleli makara (I·α = τ), beş farklı düzenek ----------
  { // aile tork-donme-dinamigi
    const { X, FC, L3 } = QB.ORTAK;
    const ex = (e, k) => `abs(round(${10 ** k} * (${e})) - ${10 ** k} * (${e})) < 0.000001`;
    const kgE = (f, m) => f.n(m) + " kg";
    // asılı kütle: x ekseni, y0 üst; h kadar aşağıda hayalet + ölçü (ph px/m)
    const asili = (f, x, y0, h, ph, et, tur) => f.nesne(tur || "weight", x - 14, y0, 28, 26, "") + f.text(x + 22, y0 + 13, et, { a: "start", halo: true }) +
      f.rect(x - 14, y0 + h * ph, 28, 26, "ghost", 2) + f.dimV(x - 34, y0 + 26, y0 + 26 + h * ph, "h = " + f.n(h) + " m", true, true);
    // makara/disk: merkez (cx, cy), yarıçap R·px; etiket sağ-üstte
    const mak = (f, cx, cy, Rp, ring, et, sol) => f.circle(cx, cy, Rp) + (ring ? f.circle(cx, cy, Rp - 5, "thin") : "") + f.dot(cx, cy, 2.5) + (et ? (sol ? f.text(cx - Rp - 8, cy, et, { a: "end", halo: true }) : f.text(cx, cy - Rp - 10, et, { halo: true })) : "");
    const Rl = (f, cx, cy, Rp, v) => f.line(cx, cy, cx + Rp * 0.7, cy - Rp * 0.7, "thin") + f.text(cx + Rp * 0.35 + 6, cy + 11, "R = " + f.n(v.R) + " m", { a: "start", cls: "mut", halo: true });
    const figs = {
      1: (v, f) => { // kuyu çıkrığı
        const s = f.svg(340, 250), Rp = v.R * 130, cx = 150, cy = 40, xr = cx + Rp;
        s.add(mak(f, cx, cy, Rp, false, FC(f, "çıkrık: " + f.n(v.M) + " kg", "windlass: " + f.n(v.M) + " kg", "Winde: " + f.n(v.M) + " kg"), true), f.line(xr, cy, xr, 70),
          asili(f, xr, 70, v.h, 12, kgE(f, v.m2), "bucket"));
        return s;
      },
      2: (v, f) => { // masada blok + asılı kütle
        const s = f.svg(340, 230), Rp = v.R * 130, px = 250, tt = 90, cy = tt - 15 + Rp;
        s.add(f.rect(20, tt, 230, 14, "obj"), f.line(40, tt + 14, 40, tt + 70), f.line(165, tt + 14, 165, tt + 70),
          f.nesne("wood", 110, tt - 30, 52, 30, ""), f.text(136, tt - 44, kgE(f, v.m1), { halo: true }),
          f.line(162, tt - 15, px, tt - 15, "thin"), mak(f, px, cy, Rp, false, FC(f, "disk: " + f.n(v.M) + " kg", "disc: " + f.n(v.M) + " kg", "Scheibe: " + f.n(v.M) + " kg")),
          f.line(px + Rp, cy, px + Rp, 130), asili(f, px + Rp, 130, v.h, 40, kgE(f, v.m2)));
        return s;
      },
      3: (v, f) => { // Atwood (R: 200 px/m)
        const s = f.svg(340, 250), Rp = v.R * 200, cx = 170, cy = 40;
        s.add(f.line(cx, cy - Rp - 6, cx, 10, "thin"), f.line(cx - 30, 10, cx + 30, 10, "ln thick"), mak(f, cx, cy, Rp, false, ""),
          f.text(cx + Rp + 10, cy - 4, FC(f, "disk: " + f.n(v.M) + " kg", "disc: " + f.n(v.M) + " kg", "Scheibe: " + f.n(v.M) + " kg"), { a: "start", halo: true }),
          f.line(cx - Rp, cy, cx - Rp, 100), f.nesne("weight", cx - Rp - 12, 100, 24, 26, ""), f.text(cx - Rp - 18, 113, kgE(f, v.m1), { a: "end", halo: true }),
          f.line(cx + Rp, cy, cx + Rp, 100), f.nesne("weight", cx + Rp - 12, 100, 24, 26, "") + f.text(cx + Rp + 18, 113, kgE(f, v.m2), { a: "start", halo: true }) +
          f.rect(cx + Rp - 12, 100 + v.h * 40, 24, 26, "ghost", 2) + f.dimV(cx + Rp + 40, 126, 126 + v.h * 40, "h = " + f.n(v.h) + " m", false, true));
        return s;
      },
      4: (v, f) => { // eğik düzlemde blok + asılı kütle (θ = 30°)
        const s = f.svg(340, 250), Rp = v.R * 130, t30 = Math.tan(Math.PI / 6), x0 = 20, xv = 200, yb = 150, yv = yb - (xv - x0) * t30;
        const nx = -0.5, ny = -Math.sqrt(3) / 2, sx = xv - 6, sy = yb - (sx - x0) * t30, cx = sx - 4 * nx, cy = sy - 4 * ny;
        const bx = 100, by = yb - (bx - x0) * t30, ang = -30;
        s.add(f.poly([[x0, yb], [xv, yb], [xv, yv]]), f.ground(x0 - 6, xv + 6, yb),
          `<g transform="rotate(${ang} ${bx} ${by})">` + f.nesne("wood", bx - 26, by - 26, 52, 26, "") + `</g>`, f.text(bx - 30, by - 44, kgE(f, v.m1), { halo: true }),
          f.line(bx + 22, by - 29, cx - Rp * 0.5, cy - Rp * 0.866, "thin"), mak(f, cx, cy, Rp, false, ""), f.text(cx + Rp + 6, cy - 14, FC(f, "disk: " + f.n(v.M) + " kg", "disc: " + f.n(v.M) + " kg", "Scheibe: " + f.n(v.M) + " kg"), { a: "start", halo: true }),
          f.line(cx + Rp, cy, cx + Rp, 90), asili(f, cx + Rp, 90, v.h, 30, kgE(f, v.m2)),
          f.path(`M${x0 + 38} ${yb} A38 38 0 0 0 ${x0 + 38 * Math.cos(Math.PI / 6)} ${yb - 38 * 0.5}`, "thin"), f.text(x0 + 58, yb - 7, "30°", { halo: true }));
        return s;
      },
      5: (v, f) => { // halka biçimli kasnak (bisiklet jantı)
        const s = f.svg(340, 250), Rp = v.R * 130, cx = 150, cy = 50, xr = cx + Rp;
        s.add(mak(f, cx, cy, Rp, true, FC(f, "jant: " + f.n(v.M) + " kg", "rim: " + f.n(v.M) + " kg", "Felge: " + f.n(v.M) + " kg"), true),
          f.line(xr, cy, xr, 90), asili(f, xr, 90, v.h, 25, kgE(f, v.m2)));
        return s;
      },
    };
    const OR = "(m2 - m1 * sn) * 10 / (m1 + m2 + c * M)"; // yalnız vars için; çözücü bağımsızdır
    const base = { a: OR, T: "m2 * (10 - a)", om: "sqrt(2 * a * h) / R" };
    QB.add({
      id: "fiz12-tork-makara-ip-acik", subject: "fizik", topic: "tork", grade: 12, level: 3,
      aile: "tork-donme-dinamigi", outcome: "FİZ.12.1.5",
      type: "yazili",
      parts: [
        { kind: "number", points: 3, unit: "m/s²", answer: "a", decimals: 2,
          text: L3("Sistem serbest bırakılıyor. Asılı cismin ivmesi kaç m/s²'dir? (g = 10 m/s²)", "The system is released. What is the acceleration of the hanging body, in m/s²? (g = 10 m/s²)", "Das System wird losgelassen. Wie groß ist die Beschleunigung des hängenden Körpers, in m/s²? (g = 10 m/s²)"),
          partial: [{ points: 1, text: L3("Her cisim için ΣF = m·a ve makara için τ = I·α yazar.", "Writes ΣF = m·a for each body and τ = I·α for the pulley.", "Schreibt ΣF = m·a für jeden Körper und τ = I·α für die Rolle.") }, { points: 1, text: L3("a = α·R bağını kullanır.", "Uses a = α·R.", "Nutzt a = α·R.") }],
          solution: L3("Newton: asılı cisim m₂·g − T₂ = m₂·a; {if:m1 > 0|diğer cisim için bağlı kuvvet denklemi yazılır; |}makara: (T₂ − T₁)·R = I·a/R, I = {if:c == 1|M·R²|M·R²/2}. Hepsi toplanınca a = ({m2} − {m1}·{sn}) · 10 / ({m1} + {m2} + {=c*M:1}) = {a:2} m/s².", "Newton: hanging body m₂·g − T₂ = m₂·a; {if:m1 > 0|the other body gives its own force equation; |}pulley: (T₂ − T₁)·R = I·a/R, I = {if:c == 1|M·R²|M·R²/2}. Adding them gives a = ({m2} − {m1}·{sn}) · 10 / ({m1} + {m2} + {=c*M:1}) = {a:2} m/s².", "Newton: hängender Körper m₂·g − T₂ = m₂·a; {if:m1 > 0|der andere Körper liefert seine eigene Kraftgleichung; |}Rolle: (T₂ − T₁)·R = I·a/R, I = {if:c == 1|M·R²|M·R²/2}. Zusammen: a = ({m2} − {m1}·{sn}) · 10 / ({m1} + {m2} + {=c*M:1}) = {a:2} m/s².") },
        { kind: "number", points: 2, unit: "N", answer: "T", decimals: 1,
          text: L3("Asılı cismi taşıyan ipteki gerilme kuvveti kaç N'dur?", "What is the tension in the rope that carries the hanging body, in N?", "Wie groß ist die Seilkraft in dem Seil, das den hängenden Körper trägt, in N?"),
          solution: L3("T₂ = m₂·(g − a) = {m2} · (10 − {a:2}) = {T:1} N. (Makaranın kütlesi olduğu için bu değer m₂·g'ye eşit değildir.)", "T₂ = m₂·(g − a) = {m2} · (10 − {a:2}) = {T:1} N. (Because the pulley has mass, this is not equal to m₂·g.)", "T₂ = m₂·(g − a) = {m2} · (10 − {a:2}) = {T:1} N. (Weil die Rolle eine Masse hat, ist das nicht m₂·g.)") },
        { kind: "number", points: 2, unit: "rad/s", answer: "om", decimals: 1,
          text: L3("Asılı cisim h kadar alçaldığında makaranın açısal hızı kaç rad/s'dir? (İp kaymıyor.)", "When the hanging body has descended by h, what is the angular speed of the pulley, in rad/s? (The rope does not slip.)", "Wie groß ist die Winkelgeschwindigkeit der Rolle, nachdem der hängende Körper um h gesunken ist, in rad/s? (Das Seil rutscht nicht.)"),
          partial: [{ points: 1, text: L3("v² = 2·a·h ile hızı bulur (ya da enerji korunumunu yazar).", "Finds the speed from v² = 2·a·h (or writes energy conservation).", "Bestimmt die Geschwindigkeit aus v² = 2·a·h (oder schreibt den Energieerhaltungssatz).") }],
          solution: L3("v = √(2·a·h) = √(2 · {a:2} · {h}) = {=sqrt(2*a*h):2} m/s; ω = v / R = {=sqrt(2*a*h):2} / {R} = {om:1} rad/s.", "v = √(2·a·h) = √(2 · {a:2} · {h}) = {=sqrt(2*a*h):2} m/s; ω = v / R = {=sqrt(2*a*h):2} / {R} = {om:1} rad/s.", "v = √(2·a·h) = √(2 · {a:2} · {h}) = {=sqrt(2*a*h):2} m/s; ω = v / R = {=sqrt(2*a*h):2} / {R} = {om:1} rad/s.") },
        { kind: "text", points: 2,
          text: L3("Bir öğrenci “Makara dönse de ip her yerde aynı gerilmeyi taşır; makaranın kütlesi ivmeyi etkilemez.” diyor. Bulduğunuz sonuçları kullanarak bu görüşü değerlendiriniz.", "A student says: “Even if the pulley rotates, the rope carries the same tension everywhere; the pulley's mass does not affect the acceleration.” Evaluate this claim using your results.", "Ein Schüler sagt: „Auch wenn sich die Rolle dreht, trägt das Seil überall dieselbe Kraft; die Masse der Rolle beeinflusst die Beschleunigung nicht.“ Beurteile diese Aussage mit deinen Ergebnissen."),
          model: L3("Katılmam. Makara dönebilmesi için net bir torka ihtiyaç duyar; bu yüzden makaranın iki yanındaki gerilmeler eşit olamaz (bu düzenekte ip gerilmesi m₂·g'den küçüktür: T = {T:1} N, m₂·g = {=m2*10:0} N). Makaranın kütlesi (eylemsizlik momenti) sistemin “dönme eylemsizliğini” artırır: kütlesiz makarada ivme {=(m2-m1*sn)*10/(m1+m2):2} m/s² olurdu, oysa gerçek ivme {a:2} m/s²'dir.", "I disagree. To start rotating, the pulley needs a net torque, so the tensions on its two sides cannot be equal (here the tension is smaller than m₂·g: T = {T:1} N, m₂·g = {=m2*10:0} N). The pulley's mass (moment of inertia) adds rotational inertia: with a massless pulley the acceleration would be {=(m2-m1*sn)*10/(m1+m2):2} m/s², but it really is {a:2} m/s².", "Ich stimme nicht zu. Damit sich die Rolle zu drehen beginnt, braucht sie ein resultierendes Drehmoment; die Seilkräfte auf beiden Seiten können also nicht gleich sein (hier ist die Seilkraft kleiner als m₂·g: T = {T:1} N, m₂·g = {=m2*10:0} N). Die Masse der Rolle (Trägheitsmoment) erhöht die Drehträgheit: Bei masseloser Rolle wäre die Beschleunigung {=(m2-m1*sn)*10/(m1+m2):2} m/s², tatsächlich beträgt sie {a:2} m/s²."),
          rubric: [{ points: 1, text: L3("Dönen makarada iki yanın gerilmelerinin farklı olduğunu (net tork) belirtir.", "States that the tensions on the two sides of a rotating pulley differ (net torque).", "Gibt an, dass sich die Seilkräfte beidseits einer drehenden Rolle unterscheiden (Netto-Drehmoment).") }, { points: 1, text: L3("Makara kütlesinin ivmeyi azalttığını, kütlesiz durumun ivmesiyle ({=(m2-m1*sn)*10/(m1+m2):2} m/s²) karşılaştırarak gösterir.", "Shows that the pulley's mass reduces the acceleration by comparing with the massless value ({=(m2-m1*sn)*10/(m1+m2):2} m/s²).", "Zeigt durch Vergleich mit dem Wert ohne Rollenmasse ({=(m2-m1*sn)*10/(m1+m2):2} m/s²), dass die Rollenmasse die Beschleunigung verringert.") }] },
      ],
      scenarios: [
        { // k1: kuyu çıkrığı, disk (c = 1/2), tek kova
          vars: { m1: "0", sn: "0", c: "0.5", m2: { values: [4, 5, 6, 8, 10] }, M: { values: [4, 8, 10, 12, 16, 20] }, R: { values: [0.15, 0.2, 0.25] }, h: { values: [4, 5, 6, 8, 9, 10] }, ...base },
          where: [ex("a", 2), ex("T", 1)], figure: figs[1],
          text: X((w) => w("Bir kuyu çıkrığı, ağırlığı önemsiz bir iple çıkrığın silindirine sarılmıştır; çıkrık, {M} kg kütleli ve {R} m yarıçaplı homojen bir disk (I = MR²/2) gibi alınacaktır ve sürtünmesiz yatay eksen etrafında döner. İpin ucundaki {m2} kg kütleli boş kova serbest bırakılıyor ve ip kaymadan açılıyor. Aşağıdaki soruları cevaplayınız.",
            "A well windlass has a weightless rope wound on its drum; treat the windlass as a uniform disc (I = MR²/2) of mass {M} kg and radius {R} m rotating about a frictionless horizontal axle. An empty bucket of mass {m2} kg at the end of the rope is released and the rope unwinds without slipping. Answer the questions below.",
            "Eine Brunnenwinde hat ein masseloses Seil auf ihrer Trommel; die Winde wird als homogene Scheibe (I = MR²/2) der Masse {M} kg und des Radius {R} m angesehen, die sich um eine reibungsfreie waagerechte Achse dreht. Ein leerer Eimer der Masse {m2} kg am Seilende wird losgelassen, das Seil wickelt sich ohne Rutschen ab. Beantworte die folgenden Fragen.")),
        },
        { // k2: masada sürtünmesiz blok + asılı kütle, disk makara
          vars: { m1: { values: [2, 3, 4, 6] }, sn: "0", c: "0.5", m2: { values: [2, 3, 4, 5] }, M: { values: [2, 4, 6, 8] }, R: { values: [0.05, 0.1, 0.15] }, h: { values: [0.5, 0.8, 1, 1.2, 1.5] }, ...base },
          where: [ex("a", 2), ex("T", 1)], figure: figs[2],
          text: X((w) => w("Sürtünmesiz yatay bir masanın üzerindeki {m1} kg kütleli blok, hafif bir iple masanın kenarındaki makaradan geçip ucundaki {m2} kg kütleli cisme bağlanmıştır. Makara, {M} kg kütleli ve {R} m yarıçaplı homojen bir disktir (I = MR²/2); ip makarada kaymaz. Sistem serbest bırakılıyor. Aşağıdaki soruları cevaplayınız.",
            "A {m1} kg block on a frictionless horizontal table is tied by a light rope over a pulley at the table's edge to a {m2} kg body. The pulley is a uniform disc of mass {M} kg and radius {R} m (I = MR²/2); the rope does not slip on it. The system is released. Answer the questions below.",
            "Ein {m1} kg schwerer Block auf einem reibungsfreien waagerechten Tisch ist mit einem leichten Seil über eine Rolle am Tischrand mit einem {m2} kg schweren Körper verbunden. Die Rolle ist eine homogene Scheibe der Masse {M} kg und des Radius {R} m (I = MR²/2); das Seil rutscht nicht. Das System wird losgelassen. Beantworte die folgenden Fragen.")),
        },
        { // k3: Atwood makinesi, kütleli disk makara
          vars: { m1: { values: [1, 2, 3, 4] }, sn: "0", c: "0.5", m2: { values: [3, 4, 5, 6, 8] }, M: { values: [2, 4, 6, 8] }, R: { values: [0.1, 0.15, 0.2] }, h: { values: [0.6, 0.8, 1, 1.5, 2] }, ...base },
          where: ["m2 > m1 + 1", ex("a", 2), ex("T", 1)], figure: figs[3],
          text: X((w) => w("Bir Atwood düzeneğinde ip, tavandan asılı homojen bir disk makaradan (kütlesi {M} kg, yarıçapı {R} m, I = MR²/2) geçer; ipin uçlarında {m1} kg ve {m2} kg kütleli iki cisim vardır. İp makarada kaymaz ve cisimler serbest bırakılıyor; ağır cisim h kadar iniyor. Aşağıdaki soruları cevaplayınız (asılı cisim = {m2} kg'lık cisim).",
            "In an Atwood machine the rope runs over a uniform disc pulley hung from the ceiling (mass {M} kg, radius {R} m, I = MR²/2); bodies of {m1} kg and {m2} kg hang from its ends. The rope does not slip and the bodies are released; the heavier body descends by h. Answer the questions below (the hanging body is the {m2} kg one).",
            "Bei einer Atwoodschen Fallmaschine läuft das Seil über eine an der Decke aufgehängte homogene Scheibenrolle (Masse {M} kg, Radius {R} m, I = MR²/2); an den Enden hängen Körper von {m1} kg und {m2} kg. Das Seil rutscht nicht, die Körper werden losgelassen; der schwerere sinkt um h. Beantworte die folgenden Fragen (der hängende Körper ist der {m2}-kg-Körper).")),
        },
        { // k4: eğik düzlemde blok (θ = 30°) + asılı kütle, disk makara
          vars: { m1: { values: [2, 3, 4, 6, 8] }, sn: "0.5", c: "0.5", m2: { values: [3, 4, 5, 6, 8] }, M: { values: [2, 4, 6, 8] }, R: { values: [0.05, 0.1, 0.15] }, h: { values: [0.5, 0.8, 1, 1.5, 2] }, ...base },
          where: ["m2 > 0.5 * m1", ex("a", 2), ex("T", 1)], figure: figs[4],
          text: X((w) => w("Sürtünmesiz, 30° eğimli bir düzlemin üzerindeki {m1} kg kütleli blok, düzleme paralel bir iple tepedeki makaradan geçip düşey sarkan {m2} kg kütleli cisme bağlanmıştır. Makara, {M} kg kütleli ve {R} m yarıçaplı homojen bir disktir (I = MR²/2); ip kaymaz. Sistem serbest bırakılıyor ve asılı cisim h kadar iniyor. Aşağıdaki soruları cevaplayınız.",
            "A {m1} kg block on a frictionless 30° incline is tied by a rope parallel to the incline over a pulley at the top to a body of {m2} kg hanging vertically. The pulley is a uniform disc of mass {M} kg and radius {R} m (I = MR²/2); the rope does not slip. The system is released and the hanging body descends by h. Answer the questions below.",
            "Ein {m1} kg schwerer Block auf einer reibungsfreien schiefen Ebene (30°) ist über ein zur Ebene paralleles Seil und eine Rolle an der Spitze mit einem senkrecht hängenden Körper von {m2} kg verbunden. Die Rolle ist eine homogene Scheibe der Masse {M} kg und des Radius {R} m (I = MR²/2); das Seil rutscht nicht. Das System wird losgelassen, der hängende Körper sinkt um h. Beantworte die folgenden Fragen.")),
        },
        { // k5: halka biçimli jant (c = 1), tek asılı kütle
          vars: { m1: "0", sn: "0", c: "1", m2: { values: [2, 3, 4, 5] }, M: { values: [1, 2, 3, 4, 6] }, R: { values: [0.2, 0.25, 0.3] }, h: { values: [1, 1.5, 2, 2.5, 3] }, ...base },
          where: [ex("a", 2), ex("T", 1)], figure: figs[5],
          text: X((w) => w("Bir bisiklet jantı (kütlesi {M} kg olan, kütlesi tamamen çevrede toplanmış ince halka; yarıçap {R} m, I = MR²) sürtünmesiz yatay bir eksene takılıdır. Jantın çevresine sarılı hafif ipin ucuna {m2} kg kütleli bir cisim asılıyor ve serbest bırakılıyor; ip kaymadan açılır. Aşağıdaki soruları cevaplayınız.",
            "A bicycle rim (an thin ring with all its mass of {M} kg on the circumference; radius {R} m, I = MR²) is mounted on a frictionless horizontal axle. A body of {m2} kg is hung on a light rope wound around the rim and released; the rope unwinds without slipping. Answer the questions below.",
            "Eine Fahrradfelge (ein dünner Ring der Masse {M} kg, die ganz am Umfang sitzt; Radius {R} m, I = MR²) ist auf einer reibungsfreien waagerechten Achse montiert. An einem leichten, um die Felge gewickelten Seil hängt ein Körper von {m2} kg; er wird losgelassen, das Seil wickelt sich ohne Rutschen ab. Beantworte die folgenden Fragen.")),
        },
      ],
    });
  }

  // ---------- fiz12-tork-acisal-momentum-acik: dış tork yok → L = Iω sabit (beş farklı düzenek) ----------
  { // aile tork-acisal-momentum
    const { X, FC, L3 } = QB.ORTAK;
    const ex = (e, k) => `abs(round(${10 ** k} * (${e})) - ${10 ** k} * (${e})) < 0.000001`;
    // ön görünümde dönüş oku: elips yayı (alt yarı), ters: saat yönü
    const don = (f, cx, cy, rx, ry, ters) => {
      const P = (d) => [cx + rx * Math.cos((d * Math.PI) / 180), cy + ry * Math.sin((d * Math.PI) / 180)];
      const [d0, d1] = ters ? [20, 160] : [160, 20], A = P(d0), B = P(d1), sg = ters ? 1 : -1, a = (d1 * Math.PI) / 180;
      let tx = sg * -rx * Math.sin(a), ty = sg * ry * Math.cos(a); const n = Math.hypot(tx, ty); tx /= n; ty /= n;
      const bx = B[0] - 7 * tx, by = B[1] - 7 * ty, nx = -ty * 3.5, ny = tx * 3.5;
      return f.path(`M${A[0].toFixed(1)} ${A[1].toFixed(1)} A${rx} ${ry} 0 0 ${ters ? 1 : 0} ${B[0].toFixed(1)} ${B[1].toFixed(1)}`, "acc") +
        f.poly([[B[0], B[1]], [bx + nx, by + ny], [bx - nx, by - ny]], "acc-head");
    };
    const gov = (f, cx, yb, arm, kapali) => f.circle(cx, yb - 66, 7) + f.line(cx, yb - 59, cx, yb - 28) + f.line(cx, yb - 28, cx - 6, yb) + f.line(cx, yb - 28, cx + 6, yb) +
      (kapali ? f.line(cx, yb - 52, cx - 7, yb - 40) + f.line(cx - 7, yb - 40, cx - 3, yb - 52) + f.line(cx, yb - 52, cx + 7, yb - 40) + f.line(cx + 7, yb - 40, cx + 3, yb - 52)
        : f.line(cx - arm, yb - 52, cx + arm, yb - 52));
    // k1: patenci (kollar açık / kapalı); kol uzunluğu eylemsizlik momentiyle birlikte büyür
    const fig1 = (v, f) => {
      const s = f.svg(340, 160), yb = 112, a1 = 8 + 7 * Math.sqrt(v.I1), a2 = 8 + 7 * Math.sqrt(v.I2);
      s.add(f.zemin("buz", 10, 330, yb), gov(f, 90, yb, a1, false), don(f, 90, yb - 86, 28, 7, false), f.text(90, 140, "I₁ = " + f.n(v.I1) + " kg·m²", { halo: true }), f.text(90, 20, "ω₁ = " + f.n(v.w1) + " rad/s", { halo: true }),
        f.arrow(150, 76, 200, 76, "ln", 8), gov(f, 260, yb, a2, true), don(f, 260, yb - 86, 28, 7, false), f.text(260, 140, "I₂ = " + f.n(v.I2) + " kg·m²", { halo: true }), f.text(260, 20, "ω₂ = ?", { halo: true }));
      return s;
    };
    // k2: tabure üzerinde, ellerinde halter; ölçek 60 px/m
    const fig2 = (v, f) => {
      const s = f.svg(340, 182), yb = 124, pm = 60, one = (cx, r, et, ters) =>
        f.rect(cx - 18, yb - 12, 36, 5, "obj", 2) + f.line(cx, yb - 7, cx, yb) + f.line(cx - 12, yb, cx + 12, yb) +
        f.line(cx, yb - 12, cx, yb - 50) + f.circle(cx, yb - 58, 7) + f.line(cx - r * pm, yb - 44, cx + r * pm, yb - 44) +
        f.circle(cx - r * pm, yb - 44, 5 + v.m * 0.6, "obj") + f.circle(cx + r * pm, yb - 44, 5 + v.m * 0.6, "obj") +
        don(f, cx, yb - 80, 26, 6, false) + f.text(cx, 14, et, { halo: true });
      s.add(one(85, v.r1, "ω₁ = " + f.n(v.w1) + " rad/s"), one(255, v.r2, "ω₂ = ?"), f.arrow(150, 92, 190, 92, "ln", 8),
        f.dimH(85, 85 + v.r1 * pm, 150, "r₁ = " + f.n(v.r1) + " m", false, true), f.dimH(255, 255 + v.r2 * pm, 150, "", false, true), f.text(255 + v.r2 * pm / 2, 135, "r₂ = " + f.n(v.r2) + " m", { cls: "mut", halo: true }),
        f.text(170, 172, FC(f, "her halter: " + f.n(v.m) + " kg; kişi + tabure: I₀ = " + f.n(v.I0) + " kg·m²", "each dumbbell: " + f.n(v.m) + " kg; person + stool: I₀ = " + f.n(v.I0) + " kg·m²", "jede Hantel: " + f.n(v.m) + " kg; Person + Hocker: I₀ = " + f.n(v.I0) + " kg·m²"), { halo: true, cls: "mut" }));
      return s;
    };
    // k3: volan + kavrama diski (yandan görünüş, ortak mil); ölçek 150 px/m
    const fig3 = (v, f) => {
      const s = f.svg(340, 170), cy = 80, pm = 150, h1 = v.R1 * pm, h2 = v.R2 * pm;
      s.add(f.line(20, cy, 320, cy, "dash"), f.rect(90, cy - h1, 16, 2 * h1, "obj", 2), f.rect(240, cy - h2, 10, 2 * h2, "obj", 2), f.line(106, cy, 240, cy, "ln thick"),
        don(f, 98, cy - h1 - 9, 20, 5, false), f.arrow(232, cy - 16, 150, cy - 16, "ln", 8),
        f.text(98, 12, FC(f, "volan", "flywheel", "Schwungrad") + " ω₁ = " + f.n(v.w1) + " rad/s", { halo: true }),
        f.text(98, cy + h1 + 14, "M₁ = " + f.n(v.M1) + " kg, R₁ = " + f.n(v.R1) + " m", { halo: true }),
        f.text(255, cy - h2 - 14, FC(f, "kavrama diski (durgun)", "clutch disc (at rest)", "Kupplungsscheibe (ruht)"), { halo: true, a: "middle" }),
        f.text(255, cy + h2 + 30, "M₂ = " + f.n(v.M2) + " kg, R₂ = " + f.n(v.R2) + " m", { halo: true }));
      return s;
    };
    // k4: bisiklet tekeri + tabure: tekerlek ters çevrilir
    const fig4 = (v, f) => {
      const s = f.svg(340, 170), yb = 128, one = (cx, ters, et, wet) =>
        f.rect(cx - 20, yb - 12, 40, 5, "obj", 2) + f.line(cx, yb - 7, cx, yb) + f.line(cx - 14, yb, cx + 14, yb) +
        f.line(cx, yb - 12, cx, yb - 56) + f.circle(cx, yb - 64, 7) + f.line(cx, yb - 48, cx - 22, yb - 40) + f.line(cx, yb - 48, cx + 22, yb - 40) +
        f.path(`M${cx - 26} ${yb - 40} A26 7 0 1 0 ${cx + 26} ${yb - 40} A26 7 0 1 0 ${cx - 26} ${yb - 40}`, "ln") +
        don(f, cx, yb - 40, 26, 7, ters) + f.text(cx, 14, et, { halo: true }) + f.text(cx, yb + 14, wet, { halo: true, cls: "mut" });
      s.add(one(85, false, "ωₜ = " + f.n(v.wt) + " rad/s", FC(f, "tekerlek: Iₜ = " + f.n(v.It) + " kg·m²", "wheel: Iₜ = " + f.n(v.It) + " kg·m²", "Rad: Iₜ = " + f.n(v.It) + " kg·m²")),
        one(255, true, FC(f, "tekerlek ters çevrildi", "wheel flipped over", "Rad umgedreht"), FC(f, "kişi + tabure: Iₖ = " + f.n(v.Ik) + " kg·m²", "person + stool: Iₖ = " + f.n(v.Ik) + " kg·m²", "Person + Hocker: Iₖ = " + f.n(v.Ik) + " kg·m²")),
        f.arrow(150, 92, 190, 92, "ln", 8), f.text(170, 80, "ω = ?", { halo: true }));
      return s;
    };
    // k5: atlıkarınca (üstten görünüş, ölçek 20 px/m) + kenara konan çocuk
    const fig5 = (v, f) => {
      const s = f.svg(340, 180), cx = 120, cy = 88, Rp = v.R * 20, P = (d) => [cx + 24 * Math.cos((d * Math.PI) / 180), cy + 24 * Math.sin((d * Math.PI) / 180)], A = P(200), B = P(100);
      const tx = -Math.sin((100 * Math.PI) / 180), ty = Math.cos((100 * Math.PI) / 180), bx = B[0] - 7 * tx, by = B[1] - 7 * ty;
      s.add(f.circle(cx, cy, Rp), f.dot(cx, cy, 2.5), f.line(cx, cy, cx, cy + Rp, "thin"), f.text(cx, cy + Rp + 13, "R = " + f.n(v.R) + " m", { halo: true, cls: "mut" }),
        f.path(`M${A[0].toFixed(1)} ${A[1].toFixed(1)} A24 24 0 1 1 ${B[0].toFixed(1)} ${B[1].toFixed(1)}`, "acc"), f.poly([[B[0], B[1]], [bx - ty * 3.5, by + tx * 3.5], [bx + ty * 3.5, by - tx * 3.5]], "acc-head"),
        f.text(cx, cy - Rp - 10, "M = " + f.n(v.M) + " kg, ω₁ = " + f.n(v.w1) + " rad/s", { halo: true }),
        f.circle(cx + Rp + 40, cy, 7), f.arrow(cx + Rp + 30, cy, cx + Rp + 8, cy, "ln", 7),
        f.text(cx + Rp + 40, cy + 20, FC(f, "çocuk: " + f.n(v.m) + " kg", "child: " + f.n(v.m) + " kg", "Kind: " + f.n(v.m) + " kg"), { halo: true }));
      return s;
    };
    const base = { L: "I1 * w1", w2: "L / I2", dK: "0.5 * I2 * w2 * w2 - 0.5 * I1 * w1 * w1" };
    QB.add({
      id: "fiz12-tork-acisal-momentum-acik", subject: "fizik", topic: "tork", grade: 12, level: 2,
      aile: "tork-acisal-momentum", outcome: "FİZ.12.1.6",
      type: "yazili",
      parts: [
        { kind: "number", points: 2, unit: "kg·m²/s", answer: "L", decimals: 1,
          text: L3("Olaydan önce sistemin toplam açısal momentumu kaç kg·m²/s'dir?", "What is the total angular momentum of the system before the event, in kg·m²/s?", "Wie groß ist der Gesamtdrehimpuls des Systems vor dem Vorgang, in kg·m²/s?"),
          partial: [{ points: 1, text: L3("L = I·ω bağıntısını yazar.", "Writes L = I·ω.", "Schreibt L = I·ω.") }],
          solution: L3("L = I₁·ω₁ = {I1:2} · {w1} = {L:1} kg·m²/s.", "L = I₁·ω₁ = {I1:2} · {w1} = {L:1} kg·m²/s.", "L = I₁·ω₁ = {I1:2} · {w1} = {L:1} kg·m²/s.") },
        { kind: "number", points: 2, unit: "rad/s", answer: "w2", decimals: 2,
          text: L3("Olaydan sonra sistemin açısal hızı (ω₂) kaç rad/s olur?", "What is the angular speed of the system (ω₂) after the event, in rad/s?", "Wie groß ist die Winkelgeschwindigkeit (ω₂) des Systems nach dem Vorgang, in rad/s?"),
          partial: [{ points: 1, text: L3("Dış tork olmadığı için L₁ = L₂ yazar.", "Writes L₁ = L₂ because there is no external torque.", "Schreibt L₁ = L₂, weil kein äußeres Drehmoment wirkt.") }],
          solution: L3("Dış tork yok → L korunur: I₁·ω₁ = I₂·ω₂. ω₂ = L / I₂ = {L:1} / {I2:2} = {w2:2} rad/s.", "No external torque → L is conserved: I₁·ω₁ = I₂·ω₂. ω₂ = L / I₂ = {L:1} / {I2:2} = {w2:2} rad/s.", "Kein äußeres Drehmoment → L bleibt erhalten: I₁·ω₁ = I₂·ω₂. ω₂ = L / I₂ = {L:1} / {I2:2} = {w2:2} rad/s.") },
        { kind: "number", points: 2, unit: "J", answer: "dK", decimals: 1,
          text: L3("Sistemin kinetik enerjisi kaç J değişir? (Artış için +, azalış için − işareti kullanınız.)", "By how many joules does the kinetic energy of the system change? (Use + for an increase and − for a decrease.)", "Um wie viel Joule ändert sich die kinetische Energie des Systems? (+ für Zunahme, − für Abnahme.)"),
          partial: [{ points: 1, text: L3("Dönme kinetik enerjisini K = ½·I·ω² ile hesaplar.", "Uses K = ½·I·ω² for the rotational kinetic energy.", "Verwendet K = ½·I·ω² für die Rotationsenergie.") }],
          solution: L3("K₁ = ½·{I1:2}·{w1}² = {=0.5*I1*w1*w1:1} J; K₂ = ½·{I2:2}·{w2:2}² = {=0.5*I2*w2*w2:1} J. ΔK = K₂ − K₁ = {dK:1} J.", "K₁ = ½·{I1:2}·{w1}² = {=0.5*I1*w1*w1:1} J; K₂ = ½·{I2:2}·{w2:2}² = {=0.5*I2*w2*w2:1} J. ΔK = K₂ − K₁ = {dK:1} J.", "K₁ = ½·{I1:2}·{w1}² = {=0.5*I1*w1*w1:1} J; K₂ = ½·{I2:2}·{w2:2}² = {=0.5*I2*w2*w2:1} J. ΔK = K₂ − K₁ = {dK:1} J.") },
        { kind: "text", points: 2,
          text: L3("Bir öğrenci “Açısal momentum korunduğu için kinetik enerji de korunur.” diyor. Bulduğunuz sonuçları kullanarak bu görüşü değerlendiriniz.", "A student says: “Since angular momentum is conserved, kinetic energy is conserved too.” Evaluate this claim using your results.", "Ein Schüler sagt: „Da der Drehimpuls erhalten bleibt, bleibt auch die kinetische Energie erhalten.“ Beurteile diese Aussage mit deinen Ergebnissen."),
          model: L3("Katılmam. Açısal momentum L = I·ω sabittir, ama kinetik enerji K = L² / (2I) olduğundan eylemsizlik momenti değişince enerji de değişir. Burada ΔK = {dK:1} J: kinetik enerji {if:dK > 0|arttı; fazla enerji dışarıdan değil, sistemin içindeki işten (kasların ya da itme–çekme kuvvetlerinin yaptığı iş) gelir.|azaldı; kaybolan enerji ısıya (sürtünme, kayma) dönüşür.}",
            "I disagree. Angular momentum L = I·ω is constant, but since K = L² / (2I) the energy changes whenever I changes. Here ΔK = {dK:1} J: the kinetic energy {if:dK > 0|increased; the extra energy does not come from outside but from work done inside the system (by muscles or by push–pull forces).|decreased; the lost energy became heat (friction, slipping).}",
            "Ich stimme nicht zu. Der Drehimpuls L = I·ω ist konstant, aber wegen K = L² / (2I) ändert sich die Energie, sobald sich I ändert. Hier ist ΔK = {dK:1} J: Die kinetische Energie {if:dK > 0|nahm zu; die zusätzliche Energie stammt nicht von außen, sondern aus Arbeit im System (Muskeln bzw. Zug- und Druckkräfte).|nahm ab; die verlorene Energie wurde zu Wärme (Reibung, Rutschen).}"),
          rubric: [{ points: 1, text: L3("L'nin sabit, K = L²/(2I) olduğundan K'nın I ile değiştiğini belirtir.", "States that L is constant but K = L²/(2I) changes with I.", "Gibt an, dass L konstant ist, K = L²/(2I) sich aber mit I ändert.") }, { points: 1, text: L3("Enerji değişiminin kaynağını (iç iş ya da ısıya dönüşüm) açıklar.", "Explains the source of the energy change (internal work or conversion to heat).", "Erklärt die Ursache der Energieänderung (innere Arbeit oder Umwandlung in Wärme).") }] },
      ],
      scenarios: [
        { // k1: patenci kollarını toplar (I doğrudan verilir)
          vars: { I1: { values: [3, 4, 4.5, 5, 6] }, I2: { values: [1, 1.2, 1.5, 2, 2.5] }, w1: { values: [2, 3, 4, 5, 6] }, ...base },
          where: ["I1 >= 1.8 * I2", ex("w2", 2), ex("dK", 1), "w2 <= 30"],
          figure: fig1,
          text: X((w) => w("Sürtünmesiz buz pistinde bir patenci, kolları yanlara açık hâlde ω₁ = {w1} rad/s ile dönmektedir; bu durumda eylemsizlik momenti I₁ = {I1} kg·m²'dir. Kollarını gövdesine yaklaştırınca eylemsizlik momenti I₂ = {I2} kg·m²'ye düşer. Dış tork yoktur. Aşağıdaki soruları cevaplayınız.",
            "On frictionless ice a skater spins with arms out at ω₁ = {w1} rad/s; her moment of inertia is I₁ = {I1} kg·m². Drawing her arms in to her body lowers it to I₂ = {I2} kg·m². There is no external torque. Answer the questions below.",
            "Auf reibungsfreiem Eis dreht sich eine Eisläuferin mit ausgestreckten Armen mit ω₁ = {w1} rad/s; ihr Trägheitsmoment beträgt I₁ = {I1} kg·m². Zieht sie die Arme an den Körper, sinkt es auf I₂ = {I2} kg·m². Es wirkt kein äußeres Drehmoment. Beantworte die folgenden Fragen.")),
        },
        { // k2: tabure + halterler; I = I₀ + 2·m·r²
          vars: { I0: { values: [1.5, 2, 2.5, 3] }, m: { values: [2, 3, 4, 5] }, r1: { values: [0.6, 0.8, 1] }, r2: { values: [0.2, 0.3, 0.4] }, w1: { values: [2, 3, 4] },
            I1: "I0 + 2 * m * r1 * r1", I2: "I0 + 2 * m * r2 * r2", ...base },
          where: [ex("w2", 2), ex("dK", 1), "w2 <= 20"],
          figure: fig2,
          text: X((w) => w("Sürtünmesiz döner bir tabureye oturan kişi ve tabure birlikte I₀ = {I0} kg·m²'lik (kollar ve halterler hariç) bir eylemsizlik momentine sahiptir. Kişi, her biri {m} kg olan iki halteri kollarını açarak eksenden r₁ = {r1} m uzakta tutarken ω₁ = {w1} rad/s ile dönmektedir; sonra halterleri eksene r₂ = {r2} m uzaklığa çeker. Halterleri nokta kütle sayınız; kolların kütlesi önemsizdir. Aşağıdaki soruları cevaplayınız; I = I₀ + 2·m·r².",
            "A person on a frictionless rotating stool has, together with the stool, a moment of inertia I₀ = {I0} kg·m² (excluding arms and dumbbells). Holding two {m} kg dumbbells with arms extended, r₁ = {r1} m from the axis, the person turns at ω₁ = {w1} rad/s; then the dumbbells are pulled in to r₂ = {r2} m. Treat the dumbbells as point masses; the arms' mass is negligible. Answer the questions below; I = I₀ + 2·m·r².",
            "Eine Person auf einem reibungsfrei drehbaren Hocker hat zusammen mit dem Hocker das Trägheitsmoment I₀ = {I0} kg·m² (ohne Arme und Hanteln). Mit zwei Hanteln von je {m} kg in ausgestreckten Armen, r₁ = {r1} m von der Achse, dreht sie sich mit ω₁ = {w1} rad/s; dann zieht sie die Hanteln auf r₂ = {r2} m heran. Die Hanteln gelten als Massenpunkte; die Armmasse ist vernachlässigbar. Beantworte die folgenden Fragen; I = I₀ + 2·m·r².")),
          parts: [{ solution: L3("I₁ = I₀ + 2·m·r₁² = {I0} + 2·{m}·{r1}² = {I1:2} kg·m²; L = I₁·ω₁ = {I1:2} · {w1} = {L:1} kg·m²/s.", "I₁ = I₀ + 2·m·r₁² = {I0} + 2·{m}·{r1}² = {I1:2} kg·m²; L = I₁·ω₁ = {I1:2} · {w1} = {L:1} kg·m²/s.", "I₁ = I₀ + 2·m·r₁² = {I0} + 2·{m}·{r1}² = {I1:2} kg·m²; L = I₁·ω₁ = {I1:2} · {w1} = {L:1} kg·m²/s.") },
            { solution: L3("I₂ = I₀ + 2·m·r₂² = {I0} + 2·{m}·{r2}² = {I2:2} kg·m²; L korunur: ω₂ = L / I₂ = {L:1} / {I2:2} = {w2:2} rad/s.", "I₂ = I₀ + 2·m·r₂² = {I0} + 2·{m}·{r2}² = {I2:2} kg·m²; L is conserved: ω₂ = L / I₂ = {L:1} / {I2:2} = {w2:2} rad/s.", "I₂ = I₀ + 2·m·r₂² = {I0} + 2·{m}·{r2}² = {I2:2} kg·m²; L bleibt erhalten: ω₂ = L / I₂ = {L:1} / {I2:2} = {w2:2} rad/s.") }, {}, {}],
        },
        { // k3: volan + kavrama diski yapışır; I = ½MR²
          vars: { M1: { values: [4, 5, 6, 8, 10] }, R1: { values: [0.2, 0.25, 0.3] }, M2: { values: [1, 2, 3, 4] }, R2: { values: [0.1, 0.15, 0.2] }, w1: { values: [40, 50, 60, 80, 100] },
            I1: "0.5 * M1 * R1 * R1", I2: "I1 + 0.5 * M2 * R2 * R2", ...base },
          where: ["R2 <= R1", ex("w2", 1), ex("dK", 0)],
          figure: fig3,
          text: X((w) => w("Bir motorun volanı, ortak mil üzerinde ω₁ = {w1} rad/s ile dönen {M1} kg kütleli ve {R1} m yarıçaplı homojen bir disktir (I = ½MR²). Aynı milde durgun hâlde bekleyen {M2} kg kütleli ve {R2} m yarıçaplı homojen kavrama diski volana sürülüp yapışıyor ve ikisi birlikte dönüyor. Mil sürtünmesizdir. Aşağıdaki soruları cevaplayınız.",
            "A motor flywheel is a uniform disc (I = ½MR²) of mass {M1} kg and radius {R1} m turning on a shaft at ω₁ = {w1} rad/s. A uniform clutch disc of mass {M2} kg and radius {R2} m, at rest on the same shaft, is pushed against the flywheel and sticks to it; they rotate together. The shaft is frictionless. Answer the questions below.",
            "Das Schwungrad eines Motors ist eine homogene Scheibe (I = ½MR²) der Masse {M1} kg und des Radius {R1} m, die sich auf einer Welle mit ω₁ = {w1} rad/s dreht. Eine auf derselben Welle ruhende homogene Kupplungsscheibe der Masse {M2} kg und des Radius {R2} m wird gegen das Schwungrad gedrückt, haftet daran, und beide drehen sich gemeinsam. Die Welle ist reibungsfrei. Beantworte die folgenden Fragen.")),
          parts: [{ solution: L3("I₁ = ½·M₁·R₁² = ½·{M1}·{R1}² = {I1:3} kg·m²; L = I₁·ω₁ = {L:1} kg·m²/s.", "I₁ = ½·M₁·R₁² = ½·{M1}·{R1}² = {I1:3} kg·m²; L = I₁·ω₁ = {L:1} kg·m²/s.", "I₁ = ½·M₁·R₁² = ½·{M1}·{R1}² = {I1:3} kg·m²; L = I₁·ω₁ = {L:1} kg·m²/s.") },
            { solution: L3("Birlikte I₂ = I₁ + ½·M₂·R₂² = {I1:3} + ½·{M2}·{R2}² = {I2:3} kg·m². L korunur: ω₂ = {L:1} / {I2:3} = {w2:1} rad/s.", "Together I₂ = I₁ + ½·M₂·R₂² = {I1:3} + ½·{M2}·{R2}² = {I2:3} kg·m². L is conserved: ω₂ = {L:1} / {I2:3} = {w2:1} rad/s.", "Gemeinsam I₂ = I₁ + ½·M₂·R₂² = {I1:3} + ½·{M2}·{R2}² = {I2:3} kg·m². L bleibt erhalten: ω₂ = {L:1} / {I2:3} = {w2:1} rad/s.") },
            { decimals: 0 }, {}],
        },
        { // k4: bisiklet tekeri + tabure; tekerlek ters çevrilir (L vektörel)
          vars: { It: { values: [0.2, 0.25, 0.3, 0.4] }, wt: { values: [15, 20, 25, 30] }, Ik: { values: [2, 2.5, 3, 4] },
            I1: "It", L: "It * wt", w1: "wt", I2: "Ik", w2: "2 * It * wt / Ik", dK: "0.5 * Ik * w2 * w2" },
          where: [ex("w2", 2), ex("dK", 1), "w2 <= 8"],
          figure: fig4,
          text: X((w) => w("Sürtünmesiz döner bir tabureye çıkan kişi, düşey eksenli bir bisiklet tekerini (eylemsizlik momenti Iₜ = {It} kg·m²) ωₜ = {wt} rad/s ile döndürerek tutmaktadır; kişi ve tabure başlangıçta durgundur ve birlikte Iₖ = {Ik} kg·m²'lik eylemsizlik momentine sahiptir (tekerlek hariç). Kişi tekerleği ters yöne çevirir (teker aynı hızla öbür yöne dönmeye başlar). Tekerlek ekseni düşey kalır; bu yüzden açısal momentumlar işaretli toplanır. Aşağıdaki soruları cevaplayınız; ω = kişi + tabure açısal hızı.",
            "A person stands on a frictionless rotating stool holding a bicycle wheel with a vertical axle (moment of inertia Iₜ = {It} kg·m²) spinning at ωₜ = {wt} rad/s; person and stool are at first at rest and together have Iₖ = {Ik} kg·m² (wheel excluded). The person flips the wheel over (it now spins at the same speed in the opposite sense). The wheel's axle stays vertical, so angular momenta add with signs. Answer the questions below; ω = angular speed of person + stool.",
            "Eine Person steht auf einem reibungsfrei drehbaren Hocker und hält ein Fahrrad­rad mit senkrechter Achse (Trägheitsmoment Iₜ = {It} kg·m²), das mit ωₜ = {wt} rad/s rotiert; Person und Hocker ruhen anfangs und haben zusammen Iₖ = {Ik} kg·m² (ohne Rad). Die Person dreht das Rad um (es rotiert nun mit gleicher Drehzahl in Gegenrichtung). Die Radachse bleibt senkrecht, also addieren sich die Drehimpulse vorzeichenbehaftet. Beantworte die folgenden Fragen; ω = Winkelgeschwindigkeit von Person + Hocker.")),
          parts: [{ text: L3("Olaydan önce sistemin toplam açısal momentumu kaç kg·m²/s'dir?", "What is the total angular momentum of the system before the event, in kg·m²/s?", "Wie groß ist der Gesamtdrehimpuls des Systems vor dem Vorgang, in kg·m²/s?"), solution: L3("Kişi ve tabure durgun; yalnız tekerlek döner: L = Iₜ·ωₜ = {It} · {wt} = {L:1} kg·m²/s.", "Person and stool are at rest; only the wheel spins: L = Iₜ·ωₜ = {It} · {wt} = {L:1} kg·m²/s.", "Person und Hocker ruhen; nur das Rad dreht sich: L = Iₜ·ωₜ = {It} · {wt} = {L:1} kg·m²/s.") },
            { text: L3("Tekerlek çevrildikten sonra kişi + tabure kaç rad/s ile döner?", "After the wheel is flipped, how fast do person + stool turn, in rad/s?", "Wie schnell drehen sich Person + Hocker nach dem Umdrehen des Rades, in rad/s?"), solution: L3("L korunur: Iₜ·ωₜ = −Iₜ·ωₜ + Iₖ·ω → ω = 2·Iₜ·ωₜ / Iₖ = 2 · {It} · {wt} / {Ik} = {w2:2} rad/s (tekerlekle ters yönde değil, ilk tekerlek yönünde).", "L is conserved: Iₜ·ωₜ = −Iₜ·ωₜ + Iₖ·ω → ω = 2·Iₜ·ωₜ / Iₖ = 2 · {It} · {wt} / {Ik} = {w2:2} rad/s (in the original sense of the wheel).", "L bleibt erhalten: Iₜ·ωₜ = −Iₜ·ωₜ + Iₖ·ω → ω = 2·Iₜ·ωₜ / Iₖ = 2 · {It} · {wt} / {Ik} = {w2:2} rad/s (im ursprünglichen Drehsinn des Rades).") },
            { text: L3("Sistemin kinetik enerjisi kaç J değişir? (Tekerleğin kinetik enerjisi aynı kalır.)", "By how many joules does the kinetic energy of the system change? (The wheel's kinetic energy stays the same.)", "Um wie viel Joule ändert sich die kinetische Energie des Systems? (Die kinetische Energie des Rades bleibt gleich.)"), solution: L3("Tekerlek değişmez; kişi + tabure kazanır: ΔK = ½·Iₖ·ω² = ½ · {Ik} · {w2:2}² = {dK:1} J.", "The wheel is unchanged; person + stool gain: ΔK = ½·Iₖ·ω² = ½ · {Ik} · {w2:2}² = {dK:1} J.", "Das Rad bleibt gleich; Person + Hocker gewinnen: ΔK = ½·Iₖ·ω² = ½ · {Ik} · {w2:2}² = {dK:1} J.") }, {}],
        },
        { // k5: atlıkarınca (disk) + kenara konan çocuk (nokta kütle)
          vars: { M: { values: [100, 150, 200, 250, 300] }, R: { values: [1.5, 2, 2.5, 3] }, m: { values: [20, 25, 30, 40, 50] }, w1: { values: [0.8, 1, 1.2, 1.5, 2] },
            I1: "0.5 * M * R * R", I2: "I1 + m * R * R", ...base },
          where: [ex("w2", 2), ex("dK", 1)],
          figure: fig5,
          text: X((w) => w("Parkta sürtünmesiz bir atlıkarınca, {M} kg kütleli ve {R} m yarıçaplı homojen bir disk (I = ½MR²) gibi alınacaktır ve ω₁ = {w1} rad/s ile dönmektedir. Dışarıda durgun duran {m} kg kütleli bir çocuk, atlıkarıncanın tam kenarına (eksenden R uzaklığa) basarak üzerine çıkar ve çocuk kenara kayma olmadan yerleşir; çocuk nokta kütle sayılacaktır. Aşağıdaki soruları cevaplayınız.",
            "A frictionless playground merry-go-round is taken as a uniform disc (I = ½MR²) of mass {M} kg and radius {R} m, turning at ω₁ = {w1} rad/s. A child of mass {m} kg, standing at rest outside, steps onto the very rim (distance R from the axis) and settles there without slipping; treat the child as a point mass. Answer the questions below.",
            "Ein reibungsfreies Spielplatz-Karussell gilt als homogene Scheibe (I = ½MR²) der Masse {M} kg und des Radius {R} m und dreht sich mit ω₁ = {w1} rad/s. Ein draußen ruhendes Kind der Masse {m} kg steigt genau auf den Rand (Abstand R von der Achse) und bleibt dort ohne Rutschen; das Kind gilt als Massenpunkt. Beantworte die folgenden Fragen.")),
          parts: [{ solution: L3("I₁ = ½·M·R² = ½·{M}·{R}² = {I1:1} kg·m²; L = I₁·ω₁ = {I1:1} · {w1} = {L:1} kg·m²/s (çocuğun açısal momentumu sıfır).", "I₁ = ½·M·R² = ½·{M}·{R}² = {I1:1} kg·m²; L = I₁·ω₁ = {I1:1} · {w1} = {L:1} kg·m²/s (the child's angular momentum is zero).", "I₁ = ½·M·R² = ½·{M}·{R}² = {I1:1} kg·m²; L = I₁·ω₁ = {I1:1} · {w1} = {L:1} kg·m²/s (der Drehimpuls des Kindes ist null).") },
            { solution: L3("I₂ = ½·M·R² + m·R² = {I1:1} + {m}·{R}² = {I2:1} kg·m²; ω₂ = L / I₂ = {L:1} / {I2:1} = {w2:2} rad/s.", "I₂ = ½·M·R² + m·R² = {I1:1} + {m}·{R}² = {I2:1} kg·m²; ω₂ = L / I₂ = {L:1} / {I2:1} = {w2:2} rad/s.", "I₂ = ½·M·R² + m·R² = {I1:1} + {m}·{R}² = {I2:1} kg·m²; ω₂ = L / I₂ = {L:1} / {I2:1} = {w2:2} rad/s.") }, {}, {}],

        },
      ],
    });
  }

  // ---------- fiz12-tork-devrilme-kayma-acik: önce kayar mı, devrilir mi? (beş farklı düzenek) ----------
  { // aile tork-devrilme-kayma
    const { X, FC, L3 } = QB.ORTAK;
    const mu = (f, v) => "μ = " + f.n(v.mu);
    // k1: kamyon kasasında kutu (b taban, H yükseklik; 70 px/m)
    const fig1 = (v, f) => {
      const s = f.svg(340, 170), k = 50, x0 = 80, yb = 120, bw = v.b * k, bh = v.H * k;
      s.add(f.rect(30, yb, 280, 10, "obj"), f.nesne("wardrobe", x0, yb - bh, bw, bh, ""),
        f.circle(70, yb + 22, 12), f.circle(250, yb + 22, 12),
        f.arrow(190, yb - 40, 250, yb - 40, "acc"), f.text(220, yb - 54, "a", { cls: "b", halo: true }),
        f.dimH(x0, x0 + bw, yb + 46, "b = " + f.n(v.b) + " m", false, true), f.dimV(x0 + bw + 22, yb - bh, yb, "H = " + f.n(v.H) + " m", false, true),
        f.text(300, yb - 14, mu(f, v), { a: "end", halo: true }));
      return s;
    };
    // k2: arkadan görünüş, araç gövdesi (iz genişliği t, kütle merkezi yüksekliği hc; 70 px/m)
    const fig2 = (v, f) => {
      const s = f.svg(340, 190), k = 70, cx = 150, yb = 130, tw = v.t * k, hc = v.hc * k;
      s.add(f.ground(30, 310, yb + 14), f.line(30, yb + 14, 310, yb + 14),
        f.rect(cx - tw / 2 - 8, yb - hc * 1.55, tw + 16, hc * 1.35, "obj", 6), f.circle(cx - tw / 2, yb + 4, 10), f.circle(cx + tw / 2, yb + 4, 10),
        f.dot(cx, yb - hc, 4), f.text(cx + 14, yb - hc - 2, FC(f, "KM", "CM", "SP"), { a: "start", cls: "b", halo: true }),
        f.dimV(cx - tw / 2 - 30, yb - hc, yb + 14, "hc = " + f.n(v.hc) + " m", true, true), f.dimH(cx - tw / 2, cx + tw / 2, yb + 42, "t = " + f.n(v.t) + " m", false, true),
        f.arrow(cx + tw / 2 + 40, yb - 30, cx + tw / 2 + 90, yb - 30, "acc"), f.text(cx + tw / 2 + 66, yb - 44, FC(f, "virajın merkezi", "centre of bend", "Kurvenmittelpunkt"), { cls: "mut", halo: true }));
      return s;
    };
    // k3: yatay yerde dolap; F itme kuvveti y yüksekliğinde (70 px/m)
    const fig3 = (v, f) => {
      const s = f.svg(340, 200), k = 70, x0 = 150, yb = 150, bw = v.b * k * 1.0, bh = 1.9 * k;
      s.add(f.ground(30, 310, yb), f.nesne("wardrobe", x0, yb - bh, bw, bh, ""),
        f.arrow(x0 - 60, yb - v.y * k, x0 - 2, yb - v.y * k, "acc"), f.text(x0 - 62, yb - v.y * k - 12, "F", { cls: "b", a: "end", halo: true }),
        f.dimV(x0 - 80, yb - v.y * k, yb, "y = " + f.n(v.y) + " m", true, true), f.dimH(x0, x0 + bw, yb + 32, "b = " + f.n(v.b) + " m", false, true),
        f.text(x0 + bw + 12, yb - bh / 2, mu(f, v), { a: "start", halo: true }));
      return s;
    };
    // k4: kamyon damperinin rampası (kasa b × h; 60 px/m); rampa açısı çizimde sabit 25°, θ yalnız etiket
    const fig4 = (v, f) => {
      const s = f.svg(340, 190), k = 60, x0 = 40, yb = 160, L = 260, ang = 25 * Math.PI / 180, xt = x0 + L * Math.cos(ang), yt = yb - L * Math.sin(ang);
      const bx = 150, by = yb - (bx - x0) * Math.tan(ang), bw = v.b * k, bh = v.h * k;
      s.add(f.poly([[x0, yb], [xt, yb], [xt, yt]]), f.ground(x0 - 6, xt + 6, yb),
        `<g transform="rotate(${-25} ${bx} ${by})">` + f.nesne("wardrobe", bx, by - bh, bw, bh, "") + `</g>`,
        f.path(`M${x0 + 44} ${yb} A44 44 0 0 0 ${x0 + 44 * Math.cos(ang)} ${yb - 44 * Math.sin(ang)}`, "thin"), f.text(x0 + 66, yb - 8, "θ", { cls: "b", halo: true }),
        f.text(20, 20, mu(f, v) + ", b = " + f.n(v.b) + " m, h = " + f.n(v.h) + " m", { a: "start", halo: true }));
      return s;
    };
    // k5: dönen düz platform; eksenden r uzaklıkta kutu (b taban, h yükseklik; 18 px/m yarıçap, 50 px/m kutu)
    const fig5 = (v, f) => {
      const s = f.svg(340, 160), x0 = 40, yb = 110, bx = x0 + v.r * 30, kb = 50;
      s.add(f.rect(x0 - 20, yb, 270, 8, "obj"), f.line(x0, yb - 70, x0, yb, "dash"), f.dimH(x0, bx + v.b * kb / 2, yb + 30, "r = " + f.n(v.r) + " m", false, true),
        f.nesne("wardrobe", bx, yb - v.h * kb, v.b * kb, v.h * kb, ""),
        f.path(`M${x0 - 22} ${yb - 60} A22 8 0 0 1 ${x0 + 22} ${yb - 60}`, "acc"), f.text(x0 + 30, yb - 70, "ω", { cls: "b", halo: true }),
        f.dimH(bx, bx + v.b * kb, yb - v.h * kb - 14, "b = " + f.n(v.b) + " m", false, true), f.dimV(bx + v.b * kb + 22, yb - v.h * kb, yb, "h = " + f.n(v.h) + " m", false, true),
        f.text(bx + v.b * kb + 16, yb + 26, mu(f, v), { a: "start", halo: true }));
      return s;
    };
    const kimOnce = L3("Hangisi önce olur?", "Which happens first?", "Was geschieht zuerst?");
    const sec = [L3("Önce kayar", "It slides first", "Es rutscht zuerst"), L3("Önce devrilir", "It tips first", "Es kippt zuerst")];
    QB.add({
      id: "fiz12-tork-devrilme-kayma-acik", subject: "fizik", topic: "tork", grade: 12, level: 2,
      aile: "tork-devrilme-kayma", outcome: "FİZ.12.1.2",
      type: "yazili",
      parts: [
        { kind: "number", points: 2, unit: "", answer: "S", decimals: 1, text: L3("Kayma için kritik değer kaçtır?", "What is the critical value for sliding?", "Wie groß ist der kritische Wert für das Rutschen?"), solution: L3("Kayma sınırı: sürtünme kuvveti en büyük değerine (μ·N) ulaşır.", "Sliding limit: friction reaches its maximum value (μ·N).", "Rutschgrenze: Die Reibungskraft erreicht ihren Höchstwert (μ·N).") },
        { kind: "number", points: 3, unit: "", answer: "D", decimals: 1, text: L3("Devrilme için kritik değer kaçtır?", "What is the critical value for tipping?", "Wie groß ist der kritische Wert für das Kippen?"), solution: L3("Devrilme sınırı: yer tepkisi dönme kenarına kayar.", "Tipping limit: the normal force moves to the tipping edge.", "Kippgrenze: Die Normalkraft wandert an die Kippkante."),
          partial: [{ points: 1, text: L3("Devrilme sınırında yer tepkisinin etki çizgisinin dönme (devrilme) kenarından geçtiğini belirtir.", "States that at the tipping limit the line of action of the ground's normal force passes through the tipping edge.", "Gibt an, dass an der Kippgrenze die Wirkungslinie der Normalkraft durch die Kippkante geht.") }] },
        { kind: "select", points: 1, answer: "ik", text: kimOnce, options: sec,
          solution: L3("Kayma eşiği {S:1}, devrilme eşiği {D:1}; {if:ik == 1|kayma eşiği daha küçük olduğundan önce kayar.|devrilme eşiği daha küçük olduğundan önce devrilir.}", "The sliding threshold is {S:1}, the tipping threshold {D:1}; {if:ik == 1|the sliding threshold is smaller, so it slides first.|the tipping threshold is smaller, so it tips first.}", "Die Rutschgrenze ist {S:1}, die Kippgrenze {D:1}; {if:ik == 1|die Rutschgrenze ist kleiner, also rutscht es zuerst.|die Kippgrenze ist kleiner, also kippt es zuerst.}") },
        { kind: "text", points: 2,
          text: L3("Bir arkadaşınız “Cisim kayma eşiğine ulaşmadan yan devrilemez, çünkü sürtünme kuvveti onu tutar.” diyor. Bulduğunuz sonuçlarla bu görüşü değerlendiriniz.", "A classmate says: “The body cannot tip before it reaches the sliding limit, because friction holds it.” Evaluate this claim using your results.", "Ein Mitschüler sagt: „Der Körper kann nicht kippen, bevor die Rutschgrenze erreicht ist, weil die Reibung ihn hält.“ Beurteile diese Aussage mit deinen Ergebnissen."),
          model: L3("Katılmıyorum. Sürtünme yalnız kaymayı engeller; devrilme ise ağırlık ile yer tepkisinin torklarına bağlıdır. Burada kayma eşiği {S:1}, devrilme eşiği {D:1} olduğundan cisim {if:ik == 1|önce kayar; devrilmesi için kaymanın engellenmesi (ör. bir engele takılması) gerekir.|önce devrilir; sürtünme kuvveti henüz sınırına ulaşmamıştır ama torklar dengesi bozulmuştur.} Taban genişliği artırılırsa ya da ağırlık merkezi alçaltılırsa devrilme eşiği büyür.", "I disagree. Friction only prevents sliding; tipping depends on the torques of the weight and the ground's normal force. Here the sliding threshold is {S:1} and the tipping threshold {D:1}, so the body {if:ik == 1|slides first; to make it tip, something has to stop the slide.|tips first, although friction has not yet reached its limit: the balance of torques is already lost.} A wider base or a lower centre of mass raises the tipping threshold.", "Ich stimme nicht zu. Reibung verhindert nur das Rutschen; das Kippen hängt von den Drehmomenten der Gewichtskraft und der Normalkraft ab. Hier beträgt die Rutschgrenze {S:1} und die Kippgrenze {D:1}, also {if:ik == 1|rutscht der Körper zuerst; zum Kippen müsste das Rutschen aufgehalten werden.|kippt der Körper zuerst, obwohl die Reibung ihre Grenze noch nicht erreicht hat: Das Momentengleichgewicht ist bereits verloren.} Eine breitere Basis oder ein tieferer Schwerpunkt erhöht die Kippgrenze."),
          rubric: [{ points: 1, text: L3("Sürtünmenin yalnız kaymayı engellediğini, devrilmenin tork dengesine bağlı olduğunu belirtir.", "States that friction only prevents sliding and tipping depends on the torque balance.", "Gibt an, dass Reibung nur das Rutschen verhindert und das Kippen vom Momentengleichgewicht abhängt.") }, { points: 1, text: L3("İki eşiği ({S:1} ve {D:1}) karşılaştırarak sonucu gerekçelendirir.", "Justifies the result by comparing the two thresholds ({S:1} and {D:1}).", "Begründet das Ergebnis durch Vergleich der beiden Grenzen ({S:1} und {D:1}).") }] },
      ],
      scenarios: [
        { // k1: ivmelenen kamyonun kasasında kutu → kritik ivme (m/s²)
          vars: { mu: { values: [0.3, 0.4, 0.5, 0.6] }, b: { values: [0.6, 0.8, 1, 1.2] }, H: { values: [0.6, 0.8, 1, 1.4, 1.8] }, S: "mu * 10", D: "10 * b / H", ik: "if(S < D, 1, 2)" },
          where: ["abs(S - D) > 0.6"], figure: fig1,
          text: X((w) => w("Düz yolda sabit ivmeyle hızlanan bir kamyonun kasasında, kasaya bağlanmamış, tabanı kasa boyunca b = {b} m, yüksekliği H = {H} m olan homojen bir kutu durmaktadır; kutu ile kasa arasındaki sürtünme katsayısı μ = {mu} olarak verilmiştir. Kamyonun ivmesi yavaş yavaş artırılıyor. Aşağıdaki soruları cevaplayınız. (g = 10 m/s²)",
            "A homogeneous box with base length b = {b} m (along the truck bed) and height H = {H} m stands loose on the bed of a truck accelerating on a level road; the coefficient of friction between box and bed is μ = {mu}. The truck's acceleration is increased slowly. Answer the questions below. (g = 10 m/s²)",
            "Auf der Ladefläche eines auf ebener Straße beschleunigenden Lastwagens steht lose ein homogener Kasten mit der Grundfläche b = {b} m (in Fahrtrichtung) und der Höhe H = {H} m; der Reibungskoeffizient zwischen Kasten und Ladefläche ist μ = {mu}. Die Beschleunigung wird langsam gesteigert. Beantworte die folgenden Fragen. (g = 10 m/s²)")),
          parts: [
            { unit: "m/s²", text: L3("Kutunun kasa üzerinde kaymaya başladığı en küçük ivme kaç m/s²'dir?", "What is the smallest acceleration at which the box starts to slide on the bed, in m/s²?", "Bei welcher kleinsten Beschleunigung beginnt der Kasten auf der Ladefläche zu rutschen, in m/s²?"),
              solution: L3("Kayma sınırında sürtünme f = μ·m·g = m·a ⇒ a = μ·g = {mu} · 10 = {S:1} m/s².", "At the sliding limit friction f = μ·m·g = m·a ⇒ a = μ·g = {mu} · 10 = {S:1} m/s².", "An der Rutschgrenze gilt f = μ·m·g = m·a ⇒ a = μ·g = {mu} · 10 = {S:1} m/s².") },
            { unit: "m/s²", text: L3("Kutunun (kaymadan) arka alt kenarı etrafında devrilmeye başladığı en küçük ivme kaç m/s²'dir?", "What is the smallest acceleration at which the box (not sliding) starts to tip about its rear bottom edge, in m/s²?", "Bei welcher kleinsten Beschleunigung beginnt der Kasten (ohne zu rutschen) um seine hintere untere Kante zu kippen, in m/s²?"),
              solution: L3("Devrilme sınırında yer tepkisi arka kenardadır; bu kenara göre tork: m·a·(H/2) = m·g·(b/2) ⇒ a = g·b/H = 10 · {b} / {H} = {D:1} m/s².", "At the tipping limit the normal force acts at the rear edge; torque about this edge: m·a·(H/2) = m·g·(b/2) ⇒ a = g·b/H = 10 · {b} / {H} = {D:1} m/s².", "An der Kippgrenze greift die Normalkraft an der hinteren Kante an; Moment um diese Kante: m·a·(H/2) = m·g·(b/2) ⇒ a = g·b/H = 10 · {b} / {H} = {D:1} m/s².") }, {}, {}],
        },
        { // k2: virajda araç → kritik hız (km/h)
          vars: { mu: { values: [0.5, 0.6, 0.7, 0.8] }, r: { values: [50, 80, 100, 150] }, t: { values: [1.4, 1.6, 1.8, 2] }, hc: { values: [0.55, 0.65, 0.8, 1.2, 1.5] }, S: "sqrt(mu * 10 * r) * 3.6", D: "sqrt(10 * r * t / (2 * hc)) * 3.6", ik: "if(S < D, 1, 2)" },
          where: ["abs(S - D) > 6", "t / (2 * hc) <= 1.6"], figure: fig2,
          text: X((w) => w("Yatay (eğimsiz) bir yolda yarıçapı r = {r} m olan bir virajı dönen aracın iz genişliği (iki tekerleğin orta çizgileri arası) t = {t} m, kütle merkezinin yerden yüksekliği hc = {hc} m'dir; lastik–yol sürtünme katsayısı μ = {mu} olarak verilmiştir. Araç sabit büyüklükte bir hızla viraja giriyor ve hızı yavaş yavaş artırıyor. Aşağıdaki soruları cevaplayınız. (g = 10 m/s²; devrilme dış tekerlek hattı etrafında olur.)",
            "A vehicle takes a level (unbanked) bend of radius r = {r} m; its track width (between the centrelines of the two wheels) is t = {t} m and its centre of mass is hc = {hc} m above the road; the tyre–road coefficient of friction is μ = {mu}. The vehicle enters at constant speed and increases it slowly. Answer the questions below. (g = 10 m/s²; tipping occurs about the outer wheel line.)",
            "Ein Fahrzeug durchfährt eine ebene (nicht überhöhte) Kurve mit dem Radius r = {r} m; seine Spurweite (zwischen den Mittellinien der beiden Räder) beträgt t = {t} m, sein Schwerpunkt liegt hc = {hc} m über der Straße; der Reibungskoeffizient Reifen–Straße ist μ = {mu}. Das Fahrzeug fährt mit konstantem Tempo ein und wird langsam schneller. Beantworte die folgenden Fragen. (g = 10 m/s²; das Kippen erfolgt um die äußere Radlinie.)")),
          parts: [
            { unit: "km/h", decimals: 0, text: L3("Aracın yolda kaymaya başladığı en küçük hız kaç km/h'tır?", "What is the smallest speed at which the vehicle starts to skid, in km/h?", "Bei welcher kleinsten Geschwindigkeit beginnt das Fahrzeug zu rutschen, in km/h?"),
              solution: L3("Merkezcil kuvveti sürtünme sağlar: μ·m·g = m·v²/r ⇒ v = √(μ·g·r) = √({mu} · 10 · {r}) = {=sqrt(mu*10*r):1} m/s = {S:0} km/h.", "Friction provides the centripetal force: μ·m·g = m·v²/r ⇒ v = √(μ·g·r) = √({mu} · 10 · {r}) = {=sqrt(mu*10*r):1} m/s = {S:0} km/h.", "Die Reibung liefert die Zentripetalkraft: μ·m·g = m·v²/r ⇒ v = √(μ·g·r) = √({mu} · 10 · {r}) = {=sqrt(mu*10*r):1} m/s = {S:0} km/h.") },
            { unit: "km/h", decimals: 0, text: L3("Aracın (kaymadan) dış tekerlekler etrafında devrilmeye başladığı en küçük hız kaç km/h'tır?", "What is the smallest speed at which the vehicle (not skidding) starts to tip about its outer wheels, in km/h?", "Bei welcher kleinsten Geschwindigkeit beginnt das Fahrzeug (ohne zu rutschen) um die äußeren Räder zu kippen, in km/h?"),
              solution: L3("Dış tekerlek hattına göre tork: m·(v²/r)·hc = m·g·(t/2) ⇒ v = √(g·r·t / (2·hc)) = √(10 · {r} · {t} / (2 · {hc})) = {=sqrt(10*r*t/(2*hc)):1} m/s = {D:0} km/h.", "Torque about the outer wheel line: m·(v²/r)·hc = m·g·(t/2) ⇒ v = √(g·r·t / (2·hc)) = √(10 · {r} · {t} / (2 · {hc})) = {=sqrt(10*r*t/(2*hc)):1} m/s = {D:0} km/h.", "Moment um die äußere Radlinie: m·(v²/r)·hc = m·g·(t/2) ⇒ v = √(g·r·t / (2·hc)) = √(10 · {r} · {t} / (2 · {hc})) = {=sqrt(10*r*t/(2*hc)):1} m/s = {D:0} km/h.") }, {}, {}],
        },
        { // k3: yerde itilen dolap → kritik itme kuvveti (N)
          vars: { m: { values: [40, 60, 80, 100] }, mu: { values: [0.3, 0.4, 0.5] }, b: { values: [0.4, 0.5, 0.6] }, y: { values: [0.8, 1, 1.2, 1.4, 1.6] }, S: "mu * m * 10", D: "m * 10 * b / (2 * y)", ik: "if(S < D, 1, 2)" },
          where: ["abs(S - D) > 0.1 * S"], figure: fig3,
          text: X((w) => w("Düz zeminde duran {m} kg kütleli homojen bir dolap, zemine yaklaşık {b} m derinliğinde bir tabanla oturmaktadır (itme doğrultusunda); dolap ile zemin arasındaki sürtünme katsayısı μ = {mu} olarak verilmiştir. Bir kişi dolabı zeminden y = {y} m yükseklikte, yatay bir F kuvvetiyle itiyor ve F'yi yavaş yavaş artırıyor. Aşağıdaki soruları cevaplayınız. (g = 10 m/s²)",
            "A homogeneous wardrobe of mass {m} kg stands on a level floor on a base {b} m deep (in the pushing direction); the coefficient of friction between wardrobe and floor is μ = {mu}. A person pushes it with a horizontal force F at a height y = {y} m above the floor and increases F slowly. Answer the questions below. (g = 10 m/s²)",
            "Ein homogener Schrank der Masse {m} kg steht mit einer in Schubrichtung {b} m tiefen Grundfläche auf ebenem Boden; der Reibungskoeffizient zwischen Schrank und Boden beträgt μ = {mu}. Eine Person schiebt ihn in der Höhe y = {y} m über dem Boden mit einer waagerechten Kraft F und steigert F langsam. Beantworte die folgenden Fragen. (g = 10 m/s²)")),
          parts: [
            { unit: "N", decimals: 0, text: L3("Dolabın kaymaya başlaması için gereken en küçük F kuvveti kaç N'dur?", "What is the smallest force F needed for the wardrobe to start sliding, in N?", "Welche kleinste Kraft F ist nötig, damit der Schrank zu rutschen beginnt, in N?"),
              solution: L3("Kayma sınırı: F = μ·m·g = {mu} · {m} · 10 = {S:0} N.", "Sliding limit: F = μ·m·g = {mu} · {m} · 10 = {S:0} N.", "Rutschgrenze: F = μ·m·g = {mu} · {m} · 10 = {S:0} N.") },
            { unit: "N", decimals: 0, text: L3("Dolabın (kaymadan) ön alt kenarı etrafında devrilmeye başlaması için gereken en küçük F kuvveti kaç N'dur?", "What is the smallest force F needed for the wardrobe (without sliding) to start tipping about its front bottom edge, in N?", "Welche kleinste Kraft F ist nötig, damit der Schrank (ohne zu rutschen) um seine vordere untere Kante zu kippen beginnt, in N?"),
              solution: L3("Devrilme kenarına göre tork: F·y = m·g·(b/2) ⇒ F = {m} · 10 · {b} / (2 · {y}) = {D:0} N.", "Torque about the tipping edge: F·y = m·g·(b/2) ⇒ F = {m} · 10 · {b} / (2 · {y}) = {D:0} N.", "Moment um die Kippkante: F·y = m·g·(b/2) ⇒ F = {m} · 10 · {b} / (2 · {y}) = {D:0} N.") }, {}, {}],
        },
        { // k4: damper rampası → kritik rampa açısı (°)
          vars: { mu: { values: [0.4, 0.5, 0.6, 0.8, 1] }, b: { values: [0.4, 0.5, 0.6, 0.8] }, h: { values: [0.5, 0.8, 1, 1.2] }, S: "atan(mu)", D: "atan(b / h)", ik: "if(S < D, 1, 2)" },
          where: ["abs(S - D) > 4"], figure: fig4,
          text: X((w) => w("Bir kamyonun damperinde, kasanın yüzeyine dik olarak duran homojen dikdörtgen bir beton blok vardır; bloğun yüzeye oturan tabanı b = {b} m, yüksekliği h = {h} m'dir ve yüzey ile blok arasındaki sürtünme katsayısı μ = {mu} olarak verilmiştir. Damper yavaşça yükseltilerek yüzeyin yatayla yaptığı θ açısı büyütülüyor. Aşağıdaki soruları cevaplayınız.",
            "A homogeneous rectangular concrete block stands on the tipping body of a truck; the base resting on the surface is b = {b} m long, the block is h = {h} m high and the coefficient of friction between block and surface is μ = {mu}. The body is raised slowly so that the angle θ of the surface with the horizontal grows. Answer the questions below.",
            "Auf der Kippmulde eines Lastwagens steht ein homogener rechteckiger Betonblock; seine aufliegende Grundkante ist b = {b} m lang, die Höhe beträgt h = {h} m, der Reibungskoeffizient zwischen Block und Fläche ist μ = {mu}. Die Mulde wird langsam angehoben, sodass der Winkel θ der Fläche zur Waagerechten wächst. Beantworte die folgenden Fragen.")),
          parts: [
            { unit: "°", decimals: 1, text: L3("Bloğun kaymaya başladığı en küçük θ açısı kaç derecedir?", "At what smallest angle θ does the block start to slide, in degrees?", "Bei welchem kleinsten Winkel θ beginnt der Block zu rutschen, in Grad?"),
              solution: L3("Kayma sınırı: m·g·sinθ = μ·m·g·cosθ ⇒ tanθ = μ = {mu} ⇒ θ = {S:1}°.", "Sliding limit: m·g·sinθ = μ·m·g·cosθ ⇒ tanθ = μ = {mu} ⇒ θ = {S:1}°.", "Rutschgrenze: m·g·sinθ = μ·m·g·cosθ ⇒ tanθ = μ = {mu} ⇒ θ = {S:1}°.") },
            { unit: "°", decimals: 1, text: L3("Bloğun (kaymadan) alt kenarı etrafında devrilmeye başladığı en küçük θ açısı kaç derecedir?", "At what smallest angle θ does the block (without sliding) start to tip about its lower edge, in degrees?", "Bei welchem kleinsten Winkel θ beginnt der Block (ohne zu rutschen) um seine untere Kante zu kippen, in Grad?"),
              solution: L3("Ağırlığın etki çizgisi devrilme kenarından geçtiğinde: tanθ = (b/2) / (h/2) = b/h = {=b/h:2} ⇒ θ = {D:1}°.", "When the line of action of the weight passes through the tipping edge: tanθ = (b/2) / (h/2) = b/h = {=b/h:2} ⇒ θ = {D:1}°.", "Wenn die Wirkungslinie der Gewichtskraft durch die Kippkante geht: tanθ = (b/2) / (h/2) = b/h = {=b/h:2} ⇒ θ = {D:1}°.") }, {}, {}],
        },
        { // k5: dönen platform → kritik açısal hız (rad/s)
          vars: { mu: { values: [0.3, 0.4, 0.5, 0.6] }, r: { values: [2, 3, 4, 5] }, b: { values: [0.4, 0.5, 0.6] }, h: { values: [0.5, 0.8, 1, 1.2] }, S: "sqrt(mu * 10 / r)", D: "sqrt(10 * b / (h * r))", ik: "if(S < D, 1, 2)" },
          where: ["abs(S - D) > 0.1"], figure: fig5,
          text: X((w) => w("Düz bir yatay platform, düşey bir eksen etrafında açısal hızı yavaş yavaş artırılarak döndürülüyor. Eksenden r = {r} m uzaklıktaki bir noktaya, taban boyutu (yarıçap doğrultusunda) b = {b} m ve yüksekliği h = {h} m olan homojen bir kutu konmuştur; kutu ile platform arasındaki sürtünme katsayısı μ = {mu} olarak verilmiştir. Aşağıdaki soruları cevaplayınız. (g = 10 m/s²; platformla birlikte dönen çerçevede merkezkaç etkisi kullanılabilir.)",
            "A flat horizontal platform is rotated about a vertical axis with slowly increasing angular speed. A homogeneous box with base size (in the radial direction) b = {b} m and height h = {h} m is placed at a distance r = {r} m from the axis; the coefficient of friction between box and platform is μ = {mu}. Answer the questions below. (g = 10 m/s²; the centrifugal effect may be used in the frame rotating with the platform.)",
            "Eine ebene waagerechte Plattform wird um eine senkrechte Achse mit langsam wachsender Winkelgeschwindigkeit gedreht. In r = {r} m Abstand von der Achse steht ein homogener Kasten mit der Grundmaß (in radialer Richtung) b = {b} m und der Höhe h = {h} m; der Reibungskoeffizient zwischen Kasten und Plattform ist μ = {mu}. Beantworte die folgenden Fragen. (g = 10 m/s²; im mitrotierenden Bezugssystem darf die Zentrifugalwirkung verwendet werden.)")),
          parts: [
            { unit: "rad/s", decimals: 2, text: L3("Kutunun platform üzerinde kaymaya başladığı en küçük açısal hız kaç rad/s'dir?", "At what smallest angular speed does the box start to slide on the platform, in rad/s?", "Bei welcher kleinsten Winkelgeschwindigkeit beginnt der Kasten auf der Plattform zu rutschen, in rad/s?"),
              solution: L3("Merkezcil kuvvet sürtünmedir: μ·m·g = m·ω²·r ⇒ ω = √(μ·g / r) = √({mu} · 10 / {r}) = {S:2} rad/s.", "Friction supplies the centripetal force: μ·m·g = m·ω²·r ⇒ ω = √(μ·g / r) = √({mu} · 10 / {r}) = {S:2} rad/s.", "Die Reibung liefert die Zentripetalkraft: μ·m·g = m·ω²·r ⇒ ω = √(μ·g / r) = √({mu} · 10 / {r}) = {S:2} rad/s.") },
            { unit: "rad/s", decimals: 2, text: L3("Kutunun (kaymadan) dış alt kenarı etrafında devrilmeye başladığı en küçük açısal hız kaç rad/s'dir?", "At what smallest angular speed does the box (without sliding) start to tip about its outer bottom edge, in rad/s?", "Bei welcher kleinsten Winkelgeschwindigkeit beginnt der Kasten (ohne zu rutschen) um seine äußere untere Kante zu kippen, in rad/s?"),
              solution: L3("Dış kenara göre tork: m·ω²·r·(h/2) = m·g·(b/2) ⇒ ω = √(g·b / (h·r)) = √(10 · {b} / ({h} · {r})) = {D:2} rad/s.", "Torque about the outer edge: m·ω²·r·(h/2) = m·g·(b/2) ⇒ ω = √(g·b / (h·r)) = √(10 · {b} / ({h} · {r})) = {D:2} rad/s.", "Moment um die äußere Kante: m·ω²·r·(h/2) = m·g·(b/2) ⇒ ω = √(g·b / (h·r)) = √(10 · {b} / ({h} · {r})) = {D:2} rad/s.") }, {}, {}],
        },
      ],
    });
  }

})();
