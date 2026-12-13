// FİZİK · momentum (12. sınıf Maarif, eski program 11; açık uçlu ×4) — K14 parti 52 (#117), aile52.
//   yazili-momentum-kenetlenen-iki-cisim : iki hareketli cismin kenetlenmesi (vagonlar, ragbi, uzay kenetlenmesi, hamur–araba, balık); ortak hız, enerji kaybı, itme
// Cevaplar kodla hesaplanır; tools/solvers-aile52.js etkileşmeyi adım adım benzeterek bağımsız doğrular.
(function () {
  "use strict";
  const nf = (f, x) => f.n(x, Math.abs(x - Math.round(x)) < 1e-9 ? 0 : Math.abs(x * 10 - Math.round(x * 10)) < 1e-9 ? 1 : 2);

  // ================= 1) kenetlenen iki cisim (tamamen esnek olmayan çarpışma) =================
  {
    const { X, L3 } = QB.ORTAK;
    const VS = "(m1 * v1 + s * m2 * v2) / (m1 + m2)", VV = "abs(" + VS + ")";
    const DK = "(m1 * v1 ^ 2 + m2 * v2 ^ 2 - (m1 + m2) * (" + VS + ") ^ 2) / 2", IM = "m2 * abs(" + VS + " - s * v2)";
    // iki panel: önce (iki cisim, hız okları ölçekli) / sonra (kenetli cisim, v = ?); cisimler kurguya özel
    function kenetFig(f, v, tur) {
      const W = 340, ph = 128, s = f.svg(W, 2 * ph), yz = 92, k = 56 / Math.max(v.v1, v.v2);
      const zem = (y) => tur === "vagon" ? f.zemin("ray", 14, W - 14, y) : tur === "ragbi" ? f.zemin("cimen", 14, W - 14, y) : tur === "uzay" ? ""
        : tur === "balik" ? "" : f.zemin("parke", 14, W - 14, y);
      const cis = (i, x, y, yon) => {
        if (tur === "vagon") return f.simgeBuyuk("wagon", x, y - 15, i === 1 ? 1.3 : 1.15);
        if (tur === "ragbi") return f.kisi(x, y, i === 1 ? 46 : 42, yon);
        if (tur === "uzay") { const w = i === 1 ? 26 : 44, h = i === 1 ? 16 : 22, yc = y - 22; return f.rect(x - w / 2, yc - h / 2, w, h, "obj", 3) + f.line(x, yc - h / 2, x, yc - h / 2 - 8, "thin") + f.rect(x - w / 2 - 2, yc - h / 2 - 14, w + 4, 6, "obj"); }
        if (tur === "hamur") return i === 1 ? f.top(x, y - 14, 6) : f.nesne("cart", x - 24, y - 22, 48, 22, "");
        const L = i === 1 ? 44 : 24, h = i === 1 ? 16 : 10, yc = y - 24;   // balık: gövde + kuyruk (yon: burnun yönü)
        return f.path(`M${x - L / 2},${yc} Q${x},${yc - h} ${x + L / 2},${yc} Q${x},${yc + h} ${x - L / 2},${yc} Z`, "obj") + f.poly([[x - yon * L / 2, yc], [x - yon * (L / 2 + h * 0.8), yc - h * 0.6], [x - yon * (L / 2 + h * 0.8), yc + h * 0.6]], "obj");
      };
      const x1 = 90, x2 = 250, y2 = v.s > 0 ? 1 : -1, ok = (x, vv, yon, et) => f.arrow(x - yon * Math.max(vv * k, 16) / 2, 20, x + yon * Math.max(vv * k, 16) / 2, 20, "acc", 8) + f.text(x, 36, et, { cls: "b", halo: true, size: 12 });
      s.add(zem(yz), cis(1, x1, yz, 1), cis(2, x2, yz, y2), ok(x1, v.v1, 1, "v₁ = " + nf(f, v.v1) + " m/s"), ok(x2, v.v2, y2, "v₂ = " + nf(f, v.v2) + " m/s"),
        f.text(x1, yz + 28, "m₁ = " + nf(f, v.m1) + " kg", { cls: "mut", halo: true, size: 12 }), f.text(x2, yz + 28, "m₂ = " + nf(f, v.m2) + " kg", { cls: "mut", halo: true, size: 12 }));
      const xc = 170, d = tur === "ragbi" ? 9 : tur === "vagon" ? 27 : tur === "uzay" ? 18 : tur === "hamur" ? 20 : 30;
      s.add(`<g transform="translate(0 ${ph})">` + zem(yz) + (tur === "hamur" ? cis(2, xc, yz, y2) + f.top(xc - 30, yz - 14, 6) : tur === "balik" ? cis(1, xc, yz, 1) : cis(1, xc - d, yz, 1) + cis(2, xc + d, yz, tur === "balik" || tur === "ragbi" ? -1 : y2)) +
        f.text(xc, 36, "v = ?", { cls: "b", halo: true }) + "</g>", f.dashed(6, ph, W - 6, ph),
        f.text(8, 13, f.t({ tr: "önce", en: "before", de: "vorher" }), { a: "start", cls: "mut", halo: true, size: 11 }), f.text(8, ph + 13, f.t({ tr: "sonra", en: "after", de: "nachher" }), { a: "start", cls: "mut", halo: true, size: 11 }));
      return s;
    }
    QB.add({
      id: "yazili-momentum-kenetlenen-iki-cisim", subject: "fizik", topic: "momentum", grade: 11, level: 2,
      aile: "aile52-momentum-kenet", type: "yazili", skills: ["hesap", "gerekce"],
      parts: [
        { kind: "number", points: 3, unit: "m/s", answer: VV, decimals: 2,
          text: L3("Çarpışmadan hemen sonra birlikte hareket eden cisimlerin ortak hızının büyüklüğünü bulunuz.", "Find the magnitude of the common velocity of the objects moving together just after the collision.", "Bestimme den Betrag der gemeinsamen Geschwindigkeit der Körper unmittelbar nach dem Stoß."),
          partial: [{ points: 1, text: L3("Momentumun korunumunu (m₁ + m₂)·v = m₁·v₁ ± m₂·v₂ olarak yazar.", "Writes conservation of momentum as (m₁ + m₂)·v = m₁·v₁ ± m₂·v₂.", "Schreibt die Impulserhaltung als (m₁ + m₂)·v = m₁·v₁ ± m₂·v₂.") }, { points: 1, text: L3("Hızların yönlerine göre işaretleri doğru seçer.", "Chooses the signs correctly according to the directions of the velocities.", "Wählt die Vorzeichen entsprechend den Richtungen der Geschwindigkeiten richtig.") }],
          solution: L3("m₁'in hareket yönü +: ({m1} + {m2})·v = {m1}·{v1} {if:s > 0|+|−} {m2}·{v2} → v = {=" + VS + ":2} m/s", "Direction of m₁ positive: ({m1} + {m2})·v = {m1}·{v1} {if:s > 0|+|−} {m2}·{v2} → v = {=" + VS + ":2} m/s", "Bewegungsrichtung von m₁ positiv: ({m1} + {m2})·v = {m1}·{v1} {if:s > 0|+|−} {m2}·{v2} → v = {=" + VS + ":2} m/s") },
        { kind: "number", points: 2, unit: "J", answer: DK, decimals: 2,
          text: L3("Çarpışmada kinetik enerjinin ne kadarının başka enerji türlerine (ısı, ses, şekil değiştirme) dönüştüğünü bulunuz.", "Find how much kinetic energy is converted into other forms (heat, sound, deformation) in the collision.", "Bestimme, wie viel kinetische Energie beim Stoß in andere Energieformen (Wärme, Schall, Verformung) umgewandelt wird."),
          partial: [{ points: 1, text: L3("Çarpışma öncesi ve sonrası toplam kinetik enerjileri ayrı ayrı hesaplar.", "Calculates the total kinetic energies before and after the collision separately.", "Berechnet die gesamte kinetische Energie vor und nach dem Stoß getrennt.") }],
          solution: L3("E<sub>önce</sub> = ½·{m1}·{v1}² + ½·{m2}·{v2}² = {=(m1*v1^2+m2*v2^2)/2:2} J; E<sub>sonra</sub> = ½·({m1} + {m2})·{=" + VV + ":2}² = {=(m1+m2)*(" + VS + ")^2/2:2} J; fark = {=" + DK + ":2} J", "E<sub>before</sub> = ½·{m1}·{v1}² + ½·{m2}·{v2}² = {=(m1*v1^2+m2*v2^2)/2:2} J; E<sub>after</sub> = ½·({m1} + {m2})·{=" + VV + ":2}² = {=(m1+m2)*(" + VS + ")^2/2:2} J; difference = {=" + DK + ":2} J", "E<sub>vorher</sub> = ½·{m1}·{v1}² + ½·{m2}·{v2}² = {=(m1*v1^2+m2*v2^2)/2:2} J; E<sub>nachher</sub> = ½·({m1} + {m2})·{=" + VV + ":2}² = {=(m1+m2)*(" + VS + ")^2/2:2} J; Differenz = {=" + DK + ":2} J") },
        { kind: "number", points: 3, unit: "N·s", answer: IM, decimals: 2,
          text: L3("Çarpışma süresince m₂ kütleli cisme etki eden itmenin büyüklüğünü bulunuz.", "Find the magnitude of the impulse acting on the object of mass m₂ during the collision.", "Bestimme den Betrag des Kraftstoßes, der während des Stoßes auf den Körper der Masse m₂ wirkt."),
          partial: [{ points: 1, text: L3("İtmeyi m₂'nin momentum değişimi olarak yazar: I = m₂·(v − v₂).", "Writes the impulse as the change in momentum of m₂: I = m₂·(v − v₂).", "Schreibt den Kraftstoß als Impulsänderung von m₂: I = m₂·(v − v₂).") }, { points: 1, text: L3("v₂'nin yönünü işaretle hesaba katar.", "Takes the direction of v₂ into account with a sign.", "Berücksichtigt die Richtung von v₂ mit einem Vorzeichen.") }],
          solution: L3("I = m₂·(v − v₂) = {m2}·({=" + VS + ":2} − ({=s*v2:2})) → |I| = {=" + IM + ":2} N·s", "I = m₂·(v − v₂) = {m2}·({=" + VS + ":2} − ({=s*v2:2})) → |I| = {=" + IM + ":2} N·s", "I = m₂·(v − v₂) = {m2}·({=" + VS + ":2} − ({=s*v2:2})) → |I| = {=" + IM + ":2} N·s") },
        { kind: "text",
          text: L3("Ortak hareketin yönünü belirtiniz. Ayrıca m₁ kütleli cisme etki eden itmeyi hesaplayıp 3. maddedeki sonuçla karşılaştırınız ve bu ilişkiyi Newton'ın hareket yasalarıyla açıklayınız.", "State the direction of the common motion. Also calculate the impulse acting on the object of mass m₁, compare it with the result of part 3 and explain this relation using Newton's laws of motion.", "Gib die Richtung der gemeinsamen Bewegung an. Berechne außerdem den Kraftstoß auf den Körper der Masse m₁, vergleiche ihn mit dem Ergebnis aus Teil 3 und erkläre diesen Zusammenhang mit den newtonschen Gesetzen."),
          model: L3("Ortak hız pozitif ({=" + VS + ":2} m/s) olduğundan birleşik cisim m₁'in ilk hareket yönünde gider; çünkü m₁'in momentumu ({=m1*v1:2} kg·m/s) {if:s > 0|m₂'ninkiyle aynı yöndedir|m₂'ninkinden ({=m2*v2:2} kg·m/s) büyüktür}. m₁'e etki eden itme m₁·(v − v₁) = {m1}·({=" + VS + ":2} − {v1}) = {=m1*(" + VS + "-v1):2} N·s'dir; büyüklüğü m₂'ye etki eden itmeyle ({=" + IM + ":2} N·s) aynı, yönü zıttır. Etki–tepki yasasına göre cisimler birbirine her an eşit büyüklükte ve zıt yönde kuvvet uygular ve bu kuvvetler aynı süre etki eder; bu yüzden itmeler eşit ve zıttır, toplam momentum değişmez.", "The common velocity is positive ({=" + VS + ":2} m/s), so the combined object moves in the original direction of m₁, because the momentum of m₁ ({=m1*v1:2} kg·m/s) {if:s > 0|has the same direction as that of m₂|is larger than that of m₂ ({=m2*v2:2} kg·m/s)}. The impulse on m₁ is m₁·(v − v₁) = {m1}·({=" + VS + ":2} − {v1}) = {=m1*(" + VS + "-v1):2} N·s; its magnitude equals the impulse on m₂ ({=" + IM + ":2} N·s) and its direction is opposite. By the law of action and reaction the objects exert equal and opposite forces on each other at every instant, for the same time; hence the impulses are equal and opposite and the total momentum does not change.", "Die gemeinsame Geschwindigkeit ist positiv ({=" + VS + ":2} m/s), der vereinigte Körper bewegt sich also in der ursprünglichen Richtung von m₁, weil der Impuls von m₁ ({=m1*v1:2} kg·m/s) {if:s > 0|dieselbe Richtung wie der von m₂ hat|größer ist als der von m₂ ({=m2*v2:2} kg·m/s)}. Der Kraftstoß auf m₁ beträgt m₁·(v − v₁) = {m1}·({=" + VS + ":2} − {v1}) = {=m1*(" + VS + "-v1):2} N·s; sein Betrag ist gleich dem Kraftstoß auf m₂ ({=" + IM + ":2} N·s), seine Richtung entgegengesetzt. Nach dem Wechselwirkungsgesetz üben die Körper in jedem Moment gleich große, entgegengesetzte Kräfte aufeinander aus, und zwar gleich lange; daher sind die Kraftstöße gleich groß und entgegengesetzt, und der Gesamtimpuls bleibt erhalten."),
          rubric: [
            { points: 1, text: L3("Ortak hareketin yönünü momentumları karşılaştırarak doğru belirtir.", "States the direction of the common motion correctly by comparing the momenta.", "Gibt die Richtung der gemeinsamen Bewegung durch Vergleich der Impulse richtig an.") },
            { points: 1, text: L3("m₁'e etki eden itmeyi hesaplar ve m₂'ninkine eşit büyüklükte, zıt yönde olduğunu gösterir.", "Calculates the impulse on m₁ and shows it has the same magnitude as that on m₂ but the opposite direction.", "Berechnet den Kraftstoß auf m₁ und zeigt, dass er gleich groß wie der auf m₂, aber entgegengesetzt ist.") },
            { points: 1, text: L3("Eşitliği etki–tepki yasası ve eşit etkileşme süresiyle açıklar.", "Explains the equality with the law of action and reaction and the equal interaction time.", "Erklärt die Gleichheit mit dem Wechselwirkungsgesetz und der gleichen Wechselwirkungsdauer.") },
          ] },
      ],
      scenarios: [
        { // k1 manevra sahasında aynı yönde giden vagonların kenetlenmesi
          vars: { s: 1, m1: { values: [20000, 25000] }, v1: { values: [2, 3] }, m2: { values: [15000, 30000] }, v2: { values: [0.5, 1] } },
          figure: (v, f) => kenetFig(f, v, "vagon"),
          text: X((w) => w("Bir demiryolu manevra sahasında {m1} kg kütleli bir yük vagonu {v1} m/s hızla, aynı rayda aynı yönde {v2} m/s hızla ilerleyen {m2} kg kütleli başka bir vagona arkadan çarpıyor ve iki vagon otomatik kancalarla kenetlenerek birlikte hareket ediyor. Rayların sürtünmesini önemsemeyerek aşağıdaki soruları cevaplayınız.", "In a railway shunting yard a freight wagon of mass {m1} kg moving at {v1} m/s runs into the back of another wagon of mass {m2} kg moving in the same direction on the same track at {v2} m/s; the automatic couplers lock and the two wagons move on together. Ignoring friction on the rails, answer the following questions.", "Auf einem Rangierbahnhof fährt ein Güterwagen der Masse {m1} kg mit {v1} m/s von hinten auf einen anderen Wagen der Masse {m2} kg auf, der auf demselben Gleis in dieselbe Richtung mit {v2} m/s rollt; die automatischen Kupplungen rasten ein und beide Wagen fahren gemeinsam weiter. Vernachlässige die Reibung auf den Schienen und beantworte die folgenden Fragen."))
        },
        { // k2 ragbide karşıdan koşan oyuncuyu yakalayıp sarılma (kafa kafaya)
          vars: { s: -1, m1: { values: [90, 100] }, v1: { values: [6, 7] }, m2: { values: [75, 80] }, v2: { values: [3, 4] } },
          figure: (v, f) => kenetFig(f, v, "ragbi"),
          text: X((w) => w("Bir ragbi maçında {m1} kg kütleli bir oyuncu {v1} m/s hızla koşarken, kendisine doğru zıt yönde {v2} m/s hızla koşan {m2} kg kütleli rakibini yakalıyor; iki oyuncu birbirine sarılmış hâlde aynı doğrultuda birlikte hareket ediyor. Çarpışma anında zeminin yatay kuvvetlerini önemsemeyerek aşağıdaki soruları cevaplayınız.", "In a rugby match a player of mass {m1} kg running at {v1} m/s tackles an opponent of mass {m2} kg running towards him in the opposite direction at {v2} m/s; locked together, the two players move on along the same line. Ignoring horizontal forces from the ground during the impact, answer the following questions.", "In einem Rugbyspiel bringt ein Spieler der Masse {m1} kg, der mit {v1} m/s läuft, einen Gegner der Masse {m2} kg zu Fall, der ihm mit {v2} m/s entgegenläuft; ineinander verklammert bewegen sich beide auf derselben Linie weiter. Vernachlässige horizontale Kräfte des Bodens während des Zusammenstoßes und beantworte die folgenden Fragen."))
        },
        { // k3 uzayda kargo kapsülünün istasyon modülüne arkadan kenetlenmesi
          vars: { s: 1, m1: { values: [7000, 8000] }, v1: { values: [0.5, 0.6] }, m2: { values: [20000, 24000] }, v2: { values: [0.1, 0.2] } },
          figure: (v, f) => kenetFig(f, v, "uzay"),
          text: X((w) => w("Uzayda, seçilen bir gözlem çerçevesine göre {v1} m/s hızla giden {m1} kg kütleli bir kargo kapsülü, önünde aynı doğrultuda ve yönde {v2} m/s hızla giden {m2} kg kütleli bir istasyon modülüne yetişiyor; kenetlenme mekanizması kilitleniyor ve ikisi birlikte hareket ediyor. Dış kuvvetleri önemsemeyerek aşağıdaki soruları cevaplayınız.", "In space, relative to a chosen frame of reference, a cargo capsule of mass {m1} kg moving at {v1} m/s catches up with a station module of mass {m2} kg moving ahead of it along the same line in the same direction at {v2} m/s; the docking mechanism locks and the two move on together. Ignoring external forces, answer the following questions.", "Im Weltraum holt eine Frachtkapsel der Masse {m1} kg, die sich relativ zu einem gewählten Bezugssystem mit {v1} m/s bewegt, ein vor ihr auf derselben Linie in dieselbe Richtung mit {v2} m/s fliegendes Stationsmodul der Masse {m2} kg ein; der Andockmechanismus rastet ein und beide bewegen sich gemeinsam weiter. Vernachlässige äußere Kräfte und beantworte die folgenden Fragen."))
        },
        { // k4 yatay atılan hamur topu karşıdan gelen oyuncak arabaya yapışıyor
          vars: { s: -1, m1: { values: [0.15, 0.2] }, v1: { values: [6, 8] }, m2: { values: [0.4, 0.5] }, v2: { values: [0.8, 1] } },
          figure: (v, f) => kenetFig(f, v, "hamur"),
          text: X((w) => w("Parke zeminde {v2} m/s hızla ilerleyen {m2} kg kütleli bir oyuncak arabaya, karşı yönden {m1} kg kütleli bir hamur topu yatay olarak {v1} m/s hızla çarpıyor ve arabanın önüne yapışıyor. Çarpışma sırasında yerçekiminin ve zemin sürtünmesinin etkisini önemsemeyerek aşağıdaki soruları cevaplayınız.", "A toy car of mass {m2} kg is rolling on a wooden floor at {v2} m/s when a clay ball of mass {m1} kg coming from the opposite direction hits it horizontally at {v1} m/s and sticks to its front. Ignoring the effects of gravity and floor friction during the collision, answer the following questions.", "Ein Spielzeugauto der Masse {m2} kg rollt mit {v2} m/s über einen Parkettboden, als eine Knetkugel der Masse {m1} kg aus der Gegenrichtung waagerecht mit {v1} m/s auftrifft und vorne am Auto kleben bleibt. Vernachlässige während des Stoßes Schwerkraft und Bodenreibung und beantworte die folgenden Fragen."))
        },
        { // k5 büyük balığın karşıdan gelen küçük balığı yutması
          vars: { s: -1, m1: { values: [4, 5] }, v1: { values: [1.5, 2] }, m2: { values: [0.5, 0.8] }, v2: { values: [2, 3] } },
          figure: (v, f) => kenetFig(f, v, "balik"),
          text: X((w) => w("Denizde {v1} m/s hızla yüzen {m1} kg kütleli bir orkinos, kendisine doğru zıt yönde {v2} m/s hızla yüzen {m2} kg kütleli küçük bir balığı yutuyor. Yutma süresince suyun uyguladığı yatay kuvvetleri önemsemeyerek aşağıdaki soruları cevaplayınız.", "In the sea a tuna of mass {m1} kg swimming at {v1} m/s swallows a small fish of mass {m2} kg swimming towards it in the opposite direction at {v2} m/s. Ignoring horizontal forces from the water during the swallowing, answer the following questions.", "Im Meer verschluckt ein Thunfisch der Masse {m1} kg, der mit {v1} m/s schwimmt, einen kleinen Fisch der Masse {m2} kg, der ihm mit {v2} m/s entgegenschwimmt. Vernachlässige während des Verschluckens die horizontalen Kräfte des Wassers und beantworte die folgenden Fragen."))
        },
      ],
    });
  }
})();
