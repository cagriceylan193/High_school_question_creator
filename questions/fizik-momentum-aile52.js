// FİZİK · momentum (12. sınıf Maarif, eski program 11; açık uçlu ×4) — K14 parti 52 (#117), aile52.
//   yazili-momentum-kenetlenen-iki-cisim : iki hareketli cismin kenetlenmesi (vagonlar, ragbi, uzay kenetlenmesi, hamur–araba, balık); ortak hız, enerji kaybı, itme
//   yazili-momentum-ustten-yuk-binmesi   : hareketli taşıyıcıya üstten düşey yük binmesi (maden vagonu, kızak, kaykay, kayık, hava rayı); ortak hız, itme, ortalama sürtünme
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

  // ================= 2) hareketli taşıyıcıya üstten yük binmesi =================
  {
    const { X, L3 } = QB.ORTAK;
    const VP = "M * v0 / (M + m)", IY = "m * M * v0 / (M + m)", FO = "m * M * v0 / ((M + m) * dt)";
    // taşıyıcı (zeminde, v₀ oku ölçeksiz tek ok) + üstünde düşey inen yük; kütleler ve Δt yazılı
    function yukFig(f, v, tur) {
      const s = f.svg(340, 176), yz = 128, xc = 150;
      let tepe;   // taşıyıcının üst yüzeyi
      if (tur === "vagon") { s.add(f.zemin("ray", 14, 326, yz), f.simgeBuyuk("wagon", xc, yz - 17, 1.7)); tepe = yz - 34; }
      else if (tur === "kizak") { s.add(f.zemin("kar", 14, 326, yz), f.nesne("sled", xc - 30, yz - 22, 60, 22, "")); tepe = yz - 22; }
      else if (tur === "kaykay") { s.add(f.zemin("beton", 14, 326, yz), f.rect(xc - 24, yz - 9, 48, 4, "obj", 2), f.circle(xc - 16, yz - 3, 3), f.circle(xc + 16, yz - 3, 3), f.kisi(xc, yz - 9, 50, 1)); tepe = yz - 50; }
      else if (tur === "kayik") { s.add(f.rect(14, yz, 312, 14, "liq"), f.su(14, 326, yz), f.tekne(xc, yz + 4, "", 70)); tepe = yz - 18; }
      else { s.add(f.line(14, yz, 326, yz, "ln thick"), f.ground(14, 326, yz + 12), f.nesne("block", xc - 28, yz - 18, 56, 18, "")); tepe = yz - 18; }
      const yy = 30, yuk = tur === "vagon" ? f.nesne("rock", xc - 22, yy, 44, 24, "") : tur === "kizak" ? f.kisi(xc, yy + 40, 40, 1) : tur === "kaykay" ? f.nesne("bag", xc + 28, yy, 22, 26, "")
        : tur === "kayik" ? f.line(xc, 0, xc, yy, "thin") + f.nesne("crate", xc - 14, yy, 28, 24, "") : f.circle(xc, yy + 8, 6, "obj");
      const xy = tur === "kaykay" ? xc + 39 : xc, yb = tur === "kizak" ? yy + 40 : tur === "rail" ? yy + 14 : yy + 26;
      s.add(yuk, f.arrow(xy + 26, yb - 10, xy + 26, Math.min(yb + 14, tepe - 6), "ln", 7),
        f.text(xy + 34, yy + 8, "m = " + nf(f, v.m) + " kg", { a: "start", cls: "b", halo: true }),
        f.arrow(xc + 76, yz - 16, xc + 122, yz - 16, "acc", 8), f.text(xc + 80, yz - 30, "v₀ = " + nf(f, v.v0) + " m/s", { a: "start", cls: "b", halo: true }),
        f.text(xc, yz + 36, "M = " + nf(f, v.M) + " kg", { cls: "mut", halo: true }),
        f.text(14, 14, "Δt = " + nf(f, v.dt) + " s", { a: "start", cls: "mut", halo: true }));
      return s;
    }
    QB.add({
      id: "yazili-momentum-ustten-yuk-binmesi", subject: "fizik", topic: "momentum", grade: 11, level: 2,
      aile: "aile52-momentum-yuk", type: "yazili", skills: ["hesap", "gerekce"],
      parts: [
        { kind: "number", points: 3, unit: "m/s", answer: VP, decimals: 2,
          text: L3("Yük taşıyıcıyla birlikte hareket etmeye başladıktan sonraki ortak yatay hızın büyüklüğünü bulunuz.", "Find the magnitude of the common horizontal velocity once the load moves together with the carrier.", "Bestimme den Betrag der gemeinsamen waagerechten Geschwindigkeit, sobald sich die Last mit dem Träger bewegt."),
          partial: [{ points: 1, text: L3("Yükün yatay ilk hızının sıfır olduğunu belirtir.", "States that the initial horizontal velocity of the load is zero.", "Nennt, dass die waagerechte Anfangsgeschwindigkeit der Last null ist.") }, { points: 1, text: L3("Yatay momentumun korunumunu M·v₀ = (M + m)·v′ olarak yazar.", "Writes conservation of horizontal momentum as M·v₀ = (M + m)·v′.", "Schreibt die Erhaltung des waagerechten Impulses als M·v₀ = (M + m)·v′.") }],
          solution: L3("M·v₀ = (M + m)·v′ → v′ = {M}·{v0} / ({M} + {m}) = {=" + VP + ":2} m/s", "M·v₀ = (M + m)·v′ → v′ = {M}·{v0} / ({M} + {m}) = {=" + VP + ":2} m/s", "M·v₀ = (M + m)·v′ → v′ = {M}·{v0} / ({M} + {m}) = {=" + VP + ":2} m/s") },
        { kind: "number", points: 2, unit: "N·s", answer: IY, decimals: 3,
          text: L3("Taşıyıcının yüke uyguladığı yatay itmenin büyüklüğünü bulunuz.", "Find the magnitude of the horizontal impulse that the carrier exerts on the load.", "Bestimme den Betrag des waagerechten Kraftstoßes, den der Träger auf die Last ausübt."),
          partial: [{ points: 1, text: L3("İtmeyi yükün yatay momentum değişimi olarak yazar: I = m·v′ − 0.", "Writes the impulse as the change in the load's horizontal momentum: I = m·v′ − 0.", "Schreibt den Kraftstoß als Änderung des waagerechten Impulses der Last: I = m·v′ − 0.") }],
          solution: L3("I = m·v′ = {m}·{=" + VP + ":2} = {=" + IY + ":3} N·s", "I = m·v′ = {m}·{=" + VP + ":2} = {=" + IY + ":3} N·s", "I = m·v′ = {m}·{=" + VP + ":2} = {=" + IY + ":3} N·s") },
        { kind: "number", points: 3, unit: "N", answer: FO, decimals: 2,
          text: L3("Yük, taşıyıcının hızına Δt sürede ulaşıyorsa bu sürede yük ile taşıyıcı arasındaki ortalama yatay sürtünme kuvvetinin büyüklüğünü bulunuz.", "If the load reaches the speed of the carrier in a time Δt, find the magnitude of the average horizontal friction force between the load and the carrier during this time.", "Wenn die Last die Geschwindigkeit des Trägers in der Zeit Δt erreicht, bestimme den Betrag der mittleren waagerechten Reibungskraft zwischen Last und Träger in dieser Zeit."),
          partial: [{ points: 1, text: L3("F<sub>ort</sub> = I / Δt bağıntısını kullanır.", "Uses F<sub>avg</sub> = I / Δt.", "Verwendet F<sub>mittel</sub> = I / Δt.") }, { points: 1, text: L3("Önceki maddedeki itmeyi yerine koyar.", "Substitutes the impulse from the previous part.", "Setzt den Kraftstoß aus dem vorherigen Teil ein.") }],
          solution: L3("F<sub>ort</sub> = I / Δt = {=" + IY + ":3} / {dt} = {=" + FO + ":2} N", "F<sub>avg</sub> = I / Δt = {=" + IY + ":3} / {dt} = {=" + FO + ":2} N", "F<sub>mittel</sub> = I / Δt = {=" + IY + ":3} / {dt} = {=" + FO + ":2} N") },
        { kind: "text",
          text: L3("Taşıyıcıya yatay doğrultuda dışarıdan hiçbir kuvvet uygulanmadığı hâlde neden yavaşladığını açıklayınız. Yükün düşey momentumu neden korunmaz?", "Explain why the carrier slows down although no external horizontal force acts on it. Why is the vertical momentum of the load not conserved?", "Erkläre, warum der Träger langsamer wird, obwohl von außen keine waagerechte Kraft auf ihn wirkt. Warum bleibt der senkrechte Impuls der Last nicht erhalten?"),
          model: L3("Yük taşıyıcının üstünde kayarken ikisi arasında sürtünme kuvveti oluşur. Bu kuvvet yükü ileri iter (yük hızlanır), tepkisi ise taşıyıcıyı geri iter; böylece taşıyıcı {v0} m/s'den {=" + VP + ":2} m/s'ye yavaşlar. Bu kuvvetler sistemin iç kuvvetleridir; yatay dış kuvvet olmadığından sistemin yatay momentumu ({=M*v0:2} kg·m/s) korunur, yalnızca yük ile taşıyıcı arasında paylaştırılır. Düşey doğrultuda ise zemin (ya da su) sisteme dış bir tepki kuvveti uygular ve yükün aşağı yönlü hızını sıfırlar; dış kuvvetin itmesi olduğu için düşey momentum korunmaz.", "While the load slides on the carrier, a friction force acts between them. It pushes the load forwards (the load speeds up), and its reaction pushes the carrier backwards, so the carrier slows from {v0} m/s to {=" + VP + ":2} m/s. These are internal forces of the system; since there is no external horizontal force, the horizontal momentum of the system ({=M*v0:2} kg·m/s) is conserved and only shared between load and carrier. In the vertical direction, however, the ground (or water) exerts an external reaction force on the system and stops the downward motion of the load; because this external force has an impulse, the vertical momentum is not conserved.", "Während die Last auf dem Träger rutscht, wirkt zwischen beiden eine Reibungskraft. Sie schiebt die Last nach vorn (die Last wird schneller), ihre Gegenkraft bremst den Träger, sodass er von {v0} m/s auf {=" + VP + ":2} m/s langsamer wird. Das sind innere Kräfte des Systems; da keine äußere waagerechte Kraft wirkt, bleibt der waagerechte Impuls des Systems ({=M*v0:2} kg·m/s) erhalten und wird nur zwischen Last und Träger aufgeteilt. In senkrechter Richtung übt dagegen der Boden (bzw. das Wasser) eine äußere Gegenkraft auf das System aus und stoppt die Abwärtsbewegung der Last; weil diese äußere Kraft einen Kraftstoß hat, bleibt der senkrechte Impuls nicht erhalten."),
          rubric: [
            { points: 1, text: L3("Yavaşlamayı yük ile taşıyıcı arasındaki sürtünme kuvvetinin tepkisiyle açıklar.", "Explains the slowing with the reaction of the friction force between load and carrier.", "Erklärt das Langsamerwerden mit der Gegenkraft der Reibung zwischen Last und Träger.") },
            { points: 1, text: L3("Bu kuvvetlerin iç kuvvet olduğunu ve yatay momentumun korunduğunu söyler.", "Says that these are internal forces and the horizontal momentum is conserved.", "Sagt, dass dies innere Kräfte sind und der waagerechte Impuls erhalten bleibt.") },
            { points: 1, text: L3("Düşeyde zeminin/suyun dış kuvvet uyguladığını belirtir.", "States that the ground/water exerts an external force vertically.", "Nennt, dass Boden bzw. Wasser senkrecht eine äußere Kraft ausüben.") },
          ] },
      ],
      scenarios: [
        { // k1 maden ocağında hareketli vagona kayaç yükü dökülmesi
          vars: { M: { values: [10000, 12000] }, v0: { values: [2, 3] }, m: { values: [2000, 3000] }, dt: { values: [1, 1.5] } },
          figure: (v, f) => yukFig(f, v, "vagon"),
          text: X((w) => w("Bir maden ocağında raylar üzerinde motorsuz olarak {v0} m/s hızla ilerleyen {M} kg kütleli boş bir vagona, üstündeki bunkerden {m} kg kütleli kayaç yükü tek seferde düşey olarak dökülüyor. Rayların sürtünmesini önemsemeyerek aşağıdaki soruları cevaplayınız.", "In a mine an empty wagon of mass {M} kg is rolling freely on rails at {v0} m/s when a load of rock of mass {m} kg is dumped vertically into it at once from a hopper above. Ignoring friction on the rails, answer the following questions.", "In einem Bergwerk rollt ein leerer Wagen der Masse {M} kg ohne Antrieb mit {v0} m/s auf Schienen, als aus einem darüberliegenden Bunker auf einmal {m} kg Gestein senkrecht hineingeschüttet werden. Vernachlässige die Reibung auf den Schienen und beantworte die folgenden Fragen."))
        },
        { // k2 buzda kayan kızağa kar yığınından düşey atlayan çocuk
          vars: { M: { values: [40, 50] }, v0: { values: [3, 4] }, m: { values: [25, 30] }, dt: { values: [0.3, 0.5] } },
          figure: (v, f) => yukFig(f, v, "kizak"),
          text: X((w) => w("Donmuş bir gölette {v0} m/s hızla kayan, üzerinde bir çocuk bulunan {M} kg kütleli (çocuk dâhil) kızak, bir kar yığınının yanından geçerken yığının üstündeki {m} kg kütleli ikinci bir çocuk kızağa düşey olarak atlıyor. Buzun sürtünmesini önemsemeyerek aşağıdaki soruları cevaplayınız.", "On a frozen pond a sled with a child on it, of total mass {M} kg, is sliding at {v0} m/s; as it passes a heap of snow, a second child of mass {m} kg jumps vertically down from the heap onto the sled. Ignoring friction on the ice, answer the following questions.", "Auf einem zugefrorenen Teich gleitet ein Schlitten mit einem Kind darauf, Gesamtmasse {M} kg, mit {v0} m/s; als er an einem Schneehaufen vorbeifährt, springt ein zweites Kind der Masse {m} kg senkrecht vom Haufen auf den Schlitten. Vernachlässige die Reibung auf dem Eis und beantworte die folgenden Fragen."))
        },
        { // k3 kaykaycının sırtına yukarıdan atılan çanta
          vars: { M: { values: [60, 70] }, v0: { values: [4, 5] }, m: { values: [5, 8] }, dt: { values: [0.2, 0.25] } },
          figure: (v, f) => yukFig(f, v, "kaykay"),
          text: X((w) => w("Düz bir yolda {v0} m/s hızla kendiliğinden kayan bir kaykaycı (kaykayla birlikte {M} kg), bir balkonun altından geçerken arkadaşının düşey olarak bıraktığı {m} kg kütleli sırt çantasını havada yakalayıp sırtlanıyor. Yolun sürtünmesini önemsemeyerek aşağıdaki soruları cevaplayınız.", "A skateboarder (with the board, {M} kg) is coasting along a level road at {v0} m/s; passing under a balcony, the skater catches in the air a backpack of mass {m} kg that a friend drops vertically, and puts it on. Ignoring friction on the road, answer the following questions.", "Ein Skateboarder (mit Brett {M} kg) rollt ohne Antrieb mit {v0} m/s auf einer ebenen Straße; unter einem Balkon fängt er einen Rucksack der Masse {m} kg auf, den ein Freund senkrecht fallen lässt, und setzt ihn auf. Vernachlässige die Reibung auf der Straße und beantworte die folgenden Fragen."))
        },
        { // k4 suda süzülen kayığa vinçle indirilen kasa
          vars: { M: { values: [150, 200] }, v0: { values: [1, 1.5] }, m: { values: [40, 50] }, dt: { values: [0.5, 1] } },
          figure: (v, f) => yukFig(f, v, "kayik"),
          text: X((w) => w("Durgun suda motoru kapalı olarak {v0} m/s hızla süzülen {M} kg kütleli bir kayık, iskeledeki vincin altından geçerken vinç halatının ucundaki {m} kg kütleli kasa düşey olarak kayığın içine bırakılıyor. Suyun yatay direncini önemsemeyerek aşağıdaki soruları cevaplayınız.", "On still water a boat of mass {M} kg is drifting with its engine off at {v0} m/s; as it passes under a crane on the jetty, a crate of mass {m} kg hanging from the crane cable is let down vertically into the boat. Ignoring the horizontal resistance of the water, answer the following questions.", "Auf ruhigem Wasser treibt ein Boot der Masse {M} kg mit abgestelltem Motor mit {v0} m/s; als es unter einem Kran am Steg hindurchfährt, wird eine Kiste der Masse {m} kg am Kranseil senkrecht ins Boot abgesetzt. Vernachlässige den waagerechten Widerstand des Wassers und beantworte die folgenden Fragen."))
        },
        { // k5 hava rayında giden kızağın üstüne düşürülen kil parçası
          vars: { M: { values: [0.5, 0.6] }, v0: { values: [0.8, 1] }, m: { values: [0.2, 0.3] }, dt: { values: [0.05, 0.1] } },
          figure: (v, f) => yukFig(f, v, "rail"),
          text: X((w) => w("Yatay bir hava rayında {v0} m/s hızla giden {M} kg kütleli kızağın üstüne, rayın üzerinde tutulan {m} kg kütleli bir kil parçası düşey olarak düşürülüyor ve kızağa yapışıyor. Hava rayının sürtünmesini önemsemeyerek aşağıdaki soruları cevaplayınız.", "On a horizontal air track a glider of mass {M} kg moves at {v0} m/s; a lump of clay of mass {m} kg held above the track is dropped vertically onto the glider and sticks to it. Ignoring friction on the air track, answer the following questions.", "Auf einer waagerechten Luftkissenbahn fährt ein Gleiter der Masse {M} kg mit {v0} m/s; ein über der Bahn gehaltenes Stück Ton der Masse {m} kg wird senkrecht auf den Gleiter fallen gelassen und bleibt kleben. Vernachlässige die Reibung der Luftkissenbahn und beantworte die folgenden Fragen."))
        },
      ],
    });
  }
})();
