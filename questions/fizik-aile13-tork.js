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

})();
