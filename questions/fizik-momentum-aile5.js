// FİZİK · momentum (12. sınıf) — aile5 kalıpları (K14 parti 2): önce–sonra sahnesiyle (f.onceSonra / f.arabaDizisi).
// Aileler: momentum-yapisma-hareketli (kolay, açık), momentum-itisme (kolay, açık), momentum-esnek-bilye (kolay, açık).
// Cevaplar kodla hesaplanır; tools/dogruluk.js bağımsız çözümle (tools/solvers-aile5.js: çarpışma impuls yöntemiyle) yeniden hesaplar.
(function () {
  "use strict";
  const { X, L3 } = QB.ORTAK;
  const vv = (f, x) => f.n(x) + " m/s";
  // önce–sonra iki panel (340 × 200)
  const os = (f, once, sonra, zemin) => f.onceSonra({ W: 340, ph: 100, yz: 82, zemin: zemin || "plain", once, sonra });
  const A = (x, tur, w, h, et, v, yon, r) => ({ x, tur, w, h, et, v, yon, r });
  // yapışma sahnesi: sol cisim (m1, v1, sağa) ve sağ cisim (m2, v2; zıt yönde ya da aynı yönde); sonra yapışık çift sağa
  // g: {tur, w, h, e1, e2 (cisim yazıları), a1, a2 (hız etiketleri), zit (bool), zemin}
  const yapFig = (f, g) => {
    const w = g.w, h = g.h, cx = g.zit ? 170 : 215;
    return os(f, [A(g.zit ? 70 : 60, g.tur, w, h, g.e1, g.a1, 1, g.r), A(g.zit ? 270 : 170, g.tur, w, h, g.e2, g.a2, g.zit ? -1 : 1, g.r)],
      [A(cx - w / 2, g.tur, w, h, g.e1, "v' = ?", 1, g.r), A(cx + w / 2, g.tur, w, h, g.e2, "", 1, g.r)], g.zemin);
  };

  // ---------- Aile momentum-yapisma-hareketli · kolay ----------
  {
    const dec2 = (e) => "abs(100 * (" + e + ") - round(100 * (" + e + "))) < 0.000001";
    QB.add({
      id: "fiz12-momentum-yapisma-hareketli-kolay", subject: "fizik", topic: "momentum", grade: 12, level: 1,
      aile: "momentum-yapisma-hareketli",
      unit: "m/s",
      scenarios: [
        { // k1 hava rayı, zıt yön, arabalar
          vars: { m1: { values: [0.5, 1, 1.5, 2] }, m2: { values: [0.5, 1, 1.5, 2] }, v1: { values: [1, 1.5, 2, 2.5, 3] }, v2: { values: [0.5, 1, 1.5] } },
          where: "m1 != m2 and m1 * v1 > m2 * v2 and " + dec2("(m1 * v1 - m2 * v2) / (m1 + m2)"),
          answer: "(m1 * v1 - m2 * v2) / (m1 + m2)", decimals: 2, unit: "m/s",
          distractors: ["(m1 * v1 + m2 * v2) / (m1 + m2)", "abs(v1 - v2) / 2", "m1 * v1 - m2 * v2", "(m1 * v1 - m2 * v2) / m1"],
          figure: (v, f) => yapFig(f, { tur: "cart", w: 50, h: 26, e1: f.n(v.m1) + " kg", e2: f.n(v.m2) + " kg", a1: vv(f, v.v1), a2: vv(f, v.v2), zit: true }),
          text: X((w) => w("Sürtünmesi önemsiz bir hava rayında {m1} kg kütleli bir araba {v1} m/s hızla sağa, {m2} kg kütleli ikinci bir araba ise {v2} m/s hızla sola giderken karşılıklı çarpışıp birbirine yapışıyor. Yapışık arabaların çarpışmadan hemen sonraki hızı kaç m/s'dir? (Birlikte sağa doğru gider.)",
            "On a nearly frictionless air track, a cart of mass {m1} kg moves right at {v1} m/s and a second cart of mass {m2} kg moves left at {v2} m/s. They collide head-on and stick together. What is the speed of the joined carts just after the collision, in m/s? (They move to the right together.)",
            "Auf einer nahezu reibungsfreien Luftkissenbahn fährt ein Wagen der Masse {m1} kg mit {v1} m/s nach rechts und ein zweiter Wagen der Masse {m2} kg mit {v2} m/s nach links. Sie stoßen frontal zusammen und haften aneinander. Wie groß ist die Geschwindigkeit der verbundenen Wagen unmittelbar nach dem Stoß in m/s? (Sie bewegen sich gemeinsam nach rechts.)")),
          steps: X((w) => [
            w("Momentum korunumu (sağ yön +): m₁v₁ − m₂v₂ = (m₁ + m₂)·v'.", "Momentum conservation (right is +): m₁v₁ − m₂v₂ = (m₁ + m₂)·v'.", "Impulserhaltung (rechts +): m₁v₁ − m₂v₂ = (m₁ + m₂)·v'."),
            w("v' = ({m1}·{v1} − {m2}·{v2}) / ({m1} + {m2}) = {=(m1*v1-m2*v2)/(m1+m2):2} m/s.", "v' = ({m1}·{v1} − {m2}·{v2}) / ({m1} + {m2}) = {=(m1*v1-m2*v2)/(m1+m2):2} m/s.", "v' = ({m1}·{v1} − {m2}·{v2}) / ({m1} + {m2}) = {=(m1*v1-m2*v2)/(m1+m2):2} m/s.")]),
        },
        { // k2 buzda iki hokey diski, aynı yön, arkadan yetişen
          vars: { m1: { values: [0.1, 0.2, 0.3, 0.4] }, m2: { values: [0.1, 0.2, 0.3, 0.4] }, v1: { values: [4, 6, 8, 10] }, v2: { values: [1, 2, 3] } },
          where: dec2("(m1 * v1 + m2 * v2) / (m1 + m2)"),
          answer: "(m1 * v1 + m2 * v2) / (m1 + m2)", decimals: 2, unit: "m/s",
          distractors: ["abs(m1 * v1 - m2 * v2) / (m1 + m2)", "(v1 + v2) / 2", "m1 * v1 + m2 * v2", "(m1 * v1 + m2 * v2) / m2"],
          figure: (v, f) => yapFig(f, { tur: "block", w: 58, h: 24, e1: f.n(v.m1) + " kg", e2: f.n(v.m2) + " kg", a1: vv(f, v.v1), a2: vv(f, v.v2), zit: false, zemin: "buz" }),
          text: X((w) => w("Sürtünmesiz buz pistinde {m1} kg kütleli bir hokey diski {v1} m/s hızla, aynı yönde {v2} m/s hızla giden {m2} kg kütleli ikinci bir diske arkadan çarpıyor ve ona yapışıyor. Birleşen disklerin çarpışmadan hemen sonraki hızı kaç m/s'dir?",
            "On a frictionless ice rink, a hockey puck of mass {m1} kg moving at {v1} m/s hits from behind a second puck of mass {m2} kg that moves in the same direction at {v2} m/s, and sticks to it. What is the speed of the joined pucks just after the collision, in m/s?",
            "Auf einer reibungsfreien Eisfläche trifft ein Eishockey-Puck der Masse {m1} kg mit {v1} m/s von hinten auf einen zweiten Puck der Masse {m2} kg, der sich mit {v2} m/s in gleicher Richtung bewegt, und bleibt an ihm haften. Wie groß ist die Geschwindigkeit der verbundenen Pucks unmittelbar nach dem Stoß in m/s?")),
          steps: X((w) => [
            w("İki disk aynı yönde gittiğinden momentumlar toplanır: m₁v₁ + m₂v₂ = (m₁ + m₂)·v'.", "Both pucks move the same way, so the momenta add: m₁v₁ + m₂v₂ = (m₁ + m₂)·v'.", "Beide Pucks bewegen sich gleichsinnig, die Impulse addieren sich: m₁v₁ + m₂v₂ = (m₁ + m₂)·v'."),
            w("v' = ({m1}·{v1} + {m2}·{v2}) / ({m1} + {m2}) = {=(m1*v1+m2*v2)/(m1+m2):2} m/s.", "v' = ({m1}·{v1} + {m2}·{v2}) / ({m1} + {m2}) = {=(m1*v1+m2*v2)/(m1+m2):2} m/s.", "v' = ({m1}·{v1} + {m2}·{v2}) / ({m1} + {m2}) = {=(m1*v1+m2*v2)/(m1+m2):2} m/s.")]),
        },
        { // k3 buz pateni pistinde kızaklar, zıt yön, içinde çocuk
          vars: { m1: { values: [50, 60, 70, 80, 90] }, m2: { values: [40, 50, 60, 70] }, v1: { values: [2, 3, 4, 5, 6] }, v2: { values: [1, 2, 3] } },
          where: "m1 * v1 > m2 * v2 and " + dec2("(m1 * v1 - m2 * v2) / (m1 + m2)") + " and abs(10 * (m1 * v1 - m2 * v2) / (m1 + m2) - round(10 * (m1 * v1 - m2 * v2) / (m1 + m2))) < 0.000001",
          answer: "(m1 * v1 - m2 * v2) / (m1 + m2)", decimals: 1, unit: "m/s",
          distractors: ["(m1 * v1 + m2 * v2) / (m1 + m2)", "abs(v1 - v2) / 2", "(m1 * v1 - m2 * v2) / m2", "m1 * v1 - m2 * v2"],
          figure: (v, f) => yapFig(f, { tur: "sled", w: 56, h: 28, e1: f.n(v.m1) + " kg", e2: f.n(v.m2) + " kg", a1: vv(f, v.v1), a2: vv(f, v.v2), zit: true, zemin: "buz" }),
          text: X((w) => w("Bir buz pateni pistinde, içinde birer çocuk bulunan iki kızaktan biri (çocukla birlikte {m1} kg) {v1} m/s hızla sağa, diğeri (çocukla birlikte {m2} kg) {v2} m/s hızla sola kayarken kafa kafaya çarpışıp birbirine kenetleniyor. Kenetlenmiş kızakların çarpışmadan hemen sonraki hızı kaç m/s'dir? (Sağa doğru gider; sürtünme önemsizdir.)",
            "On an ice rink, two sleds, each carrying a child, slide towards each other: one (child included, {m1} kg) moves right at {v1} m/s and the other (child included, {m2} kg) moves left at {v2} m/s. They collide head-on and lock together. What is the speed of the locked sleds just after the collision, in m/s? (They move to the right; friction is negligible.)",
            "Auf einer Eisbahn gleiten zwei Schlitten mit je einem Kind aufeinander zu: einer (mit Kind {m1} kg) mit {v1} m/s nach rechts, der andere (mit Kind {m2} kg) mit {v2} m/s nach links. Sie stoßen frontal zusammen und verhaken sich. Wie groß ist die Geschwindigkeit der verhakten Schlitten unmittelbar nach dem Stoß in m/s? (Sie bewegen sich nach rechts; Reibung ist vernachlässigbar.)")),
          steps: X((w) => [
            w("Sistemin momentumu korunur (sağ +): m₁v₁ − m₂v₂ = (m₁ + m₂)·v'.", "The system's momentum is conserved (right is +): m₁v₁ − m₂v₂ = (m₁ + m₂)·v'.", "Der Impuls des Systems bleibt erhalten (rechts +): m₁v₁ − m₂v₂ = (m₁ + m₂)·v'."),
            w("v' = ({m1}·{v1} − {m2}·{v2}) / ({m1} + {m2}) = {=(m1*v1-m2*v2)/(m1+m2):1} m/s.", "v' = ({m1}·{v1} − {m2}·{v2}) / ({m1} + {m2}) = {=(m1*v1-m2*v2)/(m1+m2):1} m/s.", "v' = ({m1}·{v1} − {m2}·{v2}) / ({m1} + {m2}) = {=(m1*v1-m2*v2)/(m1+m2):1} m/s.")]),
        },
        { // k4 plastilin toplar, aynı yön, g cinsinden
          vars: { m1: { values: [50, 100, 150, 200] }, m2: { values: [50, 100, 150, 200] }, v1: { values: [2, 3, 4] }, v2: { values: [0.5, 1, 1.5] } },
          where: "m1 != m2 and " + dec2("(m1 * v1 + m2 * v2) / (m1 + m2)"),
          answer: "(m1 * v1 + m2 * v2) / (m1 + m2)", decimals: 2, unit: "m/s",
          distractors: ["abs(m1 * v1 - m2 * v2) / (m1 + m2)", "(v1 + v2) / 2", "m1 * v1 + m2 * v2", "(m1 * v1 + m2 * v2) / m1"],
          figure: (v, f) => { const r1 = 14 + v.m1 / 40, r2 = 14 + v.m2 / 40; return os(f, [A(60, "ball", 0, 0, f.n(v.m1) + " g", vv(f, v.v1), 1, r1), A(190, "ball", 0, 0, f.n(v.m2) + " g", vv(f, v.v2), 1, r2)], [A(215 - r2, "ball", 0, 0, f.n(v.m1) + " g", "v' = ?", 1, r1), A(215 + r1, "ball", 0, 0, f.n(v.m2) + " g", "", 1, r2)]); },
          text: X((w) => w("Bir plastilin deneyinde {m1} g kütleli bir top {v1} m/s hızla yuvarlanarak, aynı yönde {v2} m/s hızla giden {m2} g kütleli ikinci plastilin topuna yetişip ona yapışıyor. Birleşen topların çarpışmadan hemen sonraki hızı kaç m/s'dir?",
            "In a modelling-clay experiment, a ball of mass {m1} g rolling at {v1} m/s catches up with a second clay ball of mass {m2} g moving the same way at {v2} m/s and sticks to it. What is the speed of the combined ball just after the collision, in m/s?",
            "Bei einem Knetversuch holt eine Kugel der Masse {m1} g, die mit {v1} m/s rollt, eine zweite Knetkugel der Masse {m2} g ein, die sich mit {v2} m/s in gleicher Richtung bewegt, und bleibt an ihr haften. Wie groß ist die Geschwindigkeit der vereinigten Kugel unmittelbar nach dem Stoß in m/s?")),
          steps: X((w) => [
            w("Kütleler gram cinsinden kalabilir (oran önemlidir): m₁v₁ + m₂v₂ = (m₁ + m₂)·v'.", "The masses may stay in grams (only the ratio matters): m₁v₁ + m₂v₂ = (m₁ + m₂)·v'.", "Die Massen dürfen in Gramm bleiben (nur das Verhältnis zählt): m₁v₁ + m₂v₂ = (m₁ + m₂)·v'."),
            w("v' = ({m1}·{v1} + {m2}·{v2}) / ({m1} + {m2}) = {=(m1*v1+m2*v2)/(m1+m2):2} m/s.", "v' = ({m1}·{v1} + {m2}·{v2}) / ({m1} + {m2}) = {=(m1*v1+m2*v2)/(m1+m2):2} m/s.", "v' = ({m1}·{v1} + {m2}·{v2}) / ({m1} + {m2}) = {=(m1*v1+m2*v2)/(m1+m2):2} m/s.")]),
        },
        { // k5 manevra hattı: vagonlar, ton cinsinden, zıt yön
          vars: { m1: { values: [20, 30, 40, 60] }, m2: { values: [20, 30, 40] }, v1: { values: [1, 1.5, 2, 2.5] }, v2: { values: [0.5, 1] } },
          where: "m1 * v1 > m2 * v2 and " + dec2("(m1 * v1 - m2 * v2) / (m1 + m2)"),
          answer: "(m1 * v1 - m2 * v2) / (m1 + m2)", decimals: 2, unit: "m/s",
          distractors: ["(m1 * v1 + m2 * v2) / (m1 + m2)", "abs(v1 - v2) / 2", "(m1 * v1 - m2 * v2) / m2", "m1 * v1 - m2 * v2"],
          figure: (v, f) => yapFig(f, { tur: "block", w: 58, h: 28, e1: f.n(v.m1) + " t", e2: f.n(v.m2) + " t", a1: vv(f, v.v1), a2: vv(f, v.v2), zit: true, zemin: "ray" }),
          text: X((w) => w("Bir manevra hattında {m1} ton kütleli bir vagon {v1} m/s hızla ilerlerken, karşıdan {v2} m/s hızla gelen {m2} ton kütleli vagonla çarpışıp kenetleniyor. Kenetlenmiş vagonların çarpışmadan hemen sonraki hızı kaç m/s'dir? (İlk vagonun yönünde gider.)",
            "On a shunting track, a wagon of mass {m1} t moving at {v1} m/s collides with an oncoming wagon of mass {m2} t moving at {v2} m/s and they couple together. What is the speed of the coupled wagons just after the collision, in m/s? (They move in the direction of the first wagon.)",
            "Auf einem Rangiergleis stößt ein Waggon der Masse {m1} t, der mit {v1} m/s fährt, mit einem entgegenkommenden Waggon der Masse {m2} t, der mit {v2} m/s fährt, zusammen und beide kuppeln. Wie groß ist die Geschwindigkeit der gekuppelten Waggons unmittelbar nach dem Stoß in m/s? (Sie fahren in Richtung des ersten Waggons.)")),
          steps: X((w) => [
            w("Ton cinsinden kalan kütleler oranı bozmaz. Momentum korunumu (ilk vagonun yönü +): m₁v₁ − m₂v₂ = (m₁ + m₂)·v'.", "Leaving the masses in tonnes does not change the ratio. Momentum conservation (direction of the first wagon +): m₁v₁ − m₂v₂ = (m₁ + m₂)·v'.", "Die Massen dürfen in Tonnen bleiben, das Verhältnis ändert sich nicht. Impulserhaltung (Richtung des ersten Waggons +): m₁v₁ − m₂v₂ = (m₁ + m₂)·v'."),
            w("v' = ({m1}·{v1} − {m2}·{v2}) / ({m1} + {m2}) = {=(m1*v1-m2*v2)/(m1+m2):2} m/s.", "v' = ({m1}·{v1} − {m2}·{v2}) / ({m1} + {m2}) = {=(m1*v1-m2*v2)/(m1+m2):2} m/s.", "v' = ({m1}·{v1} − {m2}·{v2}) / ({m1} + {m2}) = {=(m1*v1-m2*v2)/(m1+m2):2} m/s.")]),
        },
      ],
    });
  }

  // ---------- Aile momentum-yapisma-hareketli · açık uçlu: ortak hız, toplam momentum, enerji kaybı ----------
  {
    const dec2 = (e) => "abs(100 * " + e + " - round(100 * " + e + ")) < 0.000001";
    const W = "vs > 0 and " + dec2("vs") + " and " + dec2("dE") + " and dE > 0";
    const D = { P: "m1 * v1 + m2 * u", vs: "P / (m1 + m2)", dE: "0.5 * m1 * v1 ^ 2 + 0.5 * m2 * u ^ 2 - 0.5 * (m1 + m2) * vs ^ 2" };
    QB.add({
      id: "fiz12-momentum-yapisma-hareketli-acik", subject: "fizik", topic: "momentum", grade: 12, level: 2,
      aile: "momentum-yapisma-hareketli",
      type: "yazili",
      parts: [
        { kind: "number", points: 3, unit: "m/s", answer: "vs", decimals: 2,
          text: L3("Çarpışmadan hemen sonra birleşen cisimlerin hızı kaç m/s'dir? (Sağ yön pozitiftir.)", "What is the velocity of the joined bodies just after the collision, in m/s? (Right is positive.)", "Wie groß ist die Geschwindigkeit der verbundenen Körper unmittelbar nach dem Stoß in m/s? (Rechts ist positiv.)"),
          partial: [{ points: 1, text: L3("Momentum korunumunu işaretlere dikkat ederek yazar.", "Writes momentum conservation with the signs handled correctly.", "Schreibt die Impulserhaltung mit richtigen Vorzeichen auf.") }],
          solution: L3("Momentum korunumu: m₁v₁ + m₂u = (m₁ + m₂)·v' ⇒ v' = {P:2} / {=m1+m2} = {vs:2} m/s.", "Momentum conservation: m₁v₁ + m₂u = (m₁ + m₂)·v' ⇒ v' = {P:2} / {=m1+m2} = {vs:2} m/s.", "Impulserhaltung: m₁v₁ + m₂u = (m₁ + m₂)·v' ⇒ v' = {P:2} / {=m1+m2} = {vs:2} m/s.") },
        { kind: "number", points: 2, unit: "kg·m/s", answer: "P", decimals: 2,
          text: L3("Çarpışmadan önce sistemin toplam momentumu kaç kg·m/s'dir?", "What is the total momentum of the system before the collision, in kg·m/s?", "Wie groß ist der Gesamtimpuls des Systems vor dem Stoß in kg·m/s?"),
          solution: L3("P = m₁v₁ + m₂u = {m1}·{v1} + {m2}·({u}) = {P:2} kg·m/s.", "P = m₁v₁ + m₂u = {m1}·{v1} + {m2}·({u}) = {P:2} kg·m/s.", "P = m₁v₁ + m₂u = {m1}·{v1} + {m2}·({u}) = {P:2} kg·m/s.") },
        { kind: "number", points: 3, unit: "J", answer: "dE", decimals: 2,
          text: L3("Çarpışmada ısıya ve şekil değişimine dönüşen kinetik enerji kaç J'dür?", "How much kinetic energy is converted to heat and deformation in the collision, in J?", "Wie viel kinetische Energie wird beim Stoß in Wärme und Verformung umgewandelt, in J?"),
          partial: [{ points: 1, text: L3("Çarpışmadan önceki ve sonraki kinetik enerjileri ayrı ayrı hesaplar.", "Calculates the kinetic energy before and after the collision separately.", "Berechnet die kinetische Energie vor und nach dem Stoß getrennt.") }],
          solution: L3("ΔE = E_önce − E_sonra = {=0.5*m1*v1^2+0.5*m2*u^2:2} − {=0.5*(m1+m2)*vs^2:2} = {dE:2} J.", "ΔE = E_before − E_after = {=0.5*m1*v1^2+0.5*m2*u^2:2} − {=0.5*(m1+m2)*vs^2:2} = {dE:2} J.", "ΔE = E_vorher − E_nachher = {=0.5*m1*v1^2+0.5*m2*u^2:2} − {=0.5*(m1+m2)*vs^2:2} = {dE:2} J.") },
        { kind: "select", points: 1,
          text: L3("Çarpışma sırasında sistemin toplam momentumu nasıl değişir?", "How does the total momentum of the system change during the collision?", "Wie ändert sich der Gesamtimpuls des Systems beim Stoß?"),
          options: [L3("Artar", "Increases", "Nimmt zu"), L3("Azalır", "Decreases", "Nimmt ab"), L3("Değişmez", "Stays the same", "Bleibt gleich")],
          answer: "3",
          solution: L3("Dış kuvvet yoktur (sürtünme önemsiz); iç kuvvetler momentumu değiştirmez, toplam momentum korunur.", "There is no external force (friction is negligible); internal forces do not change the momentum, so the total momentum is conserved.", "Es wirkt keine äußere Kraft (Reibung vernachlässigbar); innere Kräfte ändern den Impuls nicht, der Gesamtimpuls bleibt erhalten.") },
      ],
      scenarios: [
        { // a1 hava rayı, zıt yön
          vars: { m1: { values: [0.5, 1, 1.5, 2] }, m2: { values: [0.5, 1, 1.5, 2] }, v1: { values: [1, 1.5, 2, 2.5, 3] }, v2: { values: [0.5, 1, 1.5] }, u: "-v2", ...D },
          where: "m1 != m2 and " + W,
          figure: (v, f) => yapFig(f, { tur: "cart", w: 50, h: 26, e1: f.n(v.m1) + " kg", e2: f.n(v.m2) + " kg", a1: vv(f, v.v1), a2: vv(f, v.v2), zit: true }),
          text: X((w) => w("Sürtünmesi önemsiz bir hava rayında {m1} kg kütleli bir araba {v1} m/s hızla sağa, {m2} kg kütleli ikinci bir araba ise {v2} m/s hızla sola giderken karşılıklı çarpışıp birbirine yapışıyor. Aşağıdaki soruları cevaplayınız. (Sağ yön pozitif; ikinci arabanın hızı u = −{v2} m/s.)",
            "On a nearly frictionless air track, a cart of mass {m1} kg moves right at {v1} m/s and a second cart of mass {m2} kg moves left at {v2} m/s. They collide head-on and stick together. Answer the questions below. (Right is positive; the second cart's velocity is u = −{v2} m/s.)",
            "Auf einer nahezu reibungsfreien Luftkissenbahn fährt ein Wagen der Masse {m1} kg mit {v1} m/s nach rechts und ein zweiter Wagen der Masse {m2} kg mit {v2} m/s nach links. Sie stoßen frontal zusammen und haften aneinander. Beantworte die folgenden Fragen. (Rechts ist positiv; die Geschwindigkeit des zweiten Wagens ist u = −{v2} m/s.)")),
        },
        { // a2 hokey diskleri, aynı yön
          vars: { m1: { values: [0.1, 0.2, 0.3, 0.4] }, m2: { values: [0.1, 0.2, 0.3, 0.4] }, v1: { values: [4, 6, 8, 10] }, v2: { values: [1, 2, 3] }, u: "v2", ...D },
          where: W,
          figure: (v, f) => yapFig(f, { tur: "block", w: 58, h: 24, e1: f.n(v.m1) + " kg", e2: f.n(v.m2) + " kg", a1: vv(f, v.v1), a2: vv(f, v.v2), zit: false, zemin: "buz" }),
          text: X((w) => w("Sürtünmesiz buz pistinde {m1} kg kütleli bir hokey diski {v1} m/s hızla, aynı yönde {v2} m/s hızla giden {m2} kg kütleli ikinci bir diske arkadan çarpıp ona yapışıyor. Aşağıdaki soruları cevaplayınız. (Sağ yön pozitif; ikinci diskin hızı u = {v2} m/s.)",
            "On a frictionless ice rink, a hockey puck of mass {m1} kg moving at {v1} m/s hits from behind a second puck of mass {m2} kg that moves the same way at {v2} m/s, and sticks to it. Answer the questions below. (Right is positive; the second puck's velocity is u = {v2} m/s.)",
            "Auf einer reibungsfreien Eisfläche trifft ein Puck der Masse {m1} kg mit {v1} m/s von hinten auf einen zweiten Puck der Masse {m2} kg, der sich mit {v2} m/s in gleicher Richtung bewegt, und bleibt an ihm haften. Beantworte die folgenden Fragen. (Rechts ist positiv; die Geschwindigkeit des zweiten Pucks ist u = {v2} m/s.)")),
        },
        { // a3 kızaklar, zıt yön
          vars: { m1: { values: [50, 60, 70, 80, 90] }, m2: { values: [40, 50, 60, 70] }, v1: { values: [2, 3, 4, 5, 6] }, v2: { values: [1, 2, 3] }, u: "-v2", ...D },
          where: W,
          figure: (v, f) => yapFig(f, { tur: "sled", w: 56, h: 28, e1: f.n(v.m1) + " kg", e2: f.n(v.m2) + " kg", a1: vv(f, v.v1), a2: vv(f, v.v2), zit: true, zemin: "buz" }),
          text: X((w) => w("Bir buz pateni pistinde, içinde birer çocuk bulunan iki kızaktan biri (çocukla birlikte {m1} kg) {v1} m/s hızla sağa, diğeri (çocukla birlikte {m2} kg) {v2} m/s hızla sola kayarken kafa kafaya çarpışıp kenetleniyor. Aşağıdaki soruları cevaplayınız. (Sağ yön pozitif; diğer kızağın hızı u = −{v2} m/s.)",
            "On an ice rink, two sleds, each carrying a child, slide towards each other: one (child included, {m1} kg) moves right at {v1} m/s and the other (child included, {m2} kg) moves left at {v2} m/s. They collide head-on and lock together. Answer the questions below. (Right is positive; the other sled's velocity is u = −{v2} m/s.)",
            "Auf einer Eisbahn gleiten zwei Schlitten mit je einem Kind aufeinander zu: einer (mit Kind {m1} kg) mit {v1} m/s nach rechts, der andere (mit Kind {m2} kg) mit {v2} m/s nach links. Sie stoßen frontal zusammen und verhaken sich. Beantworte die folgenden Fragen. (Rechts ist positiv; die Geschwindigkeit des anderen Schlittens ist u = −{v2} m/s.)")),
        },
        { // a4 plastilin toplar (kg), aynı yön
          vars: { m1: { values: [0.1, 0.15, 0.2, 0.3] }, m2: { values: [0.1, 0.15, 0.2, 0.3] }, v1: { values: [3, 4, 5] }, v2: { values: [1, 2] }, u: "v2", ...D },
          where: "m1 != m2 and " + W,
          figure: (v, f) => { const r1 = 15 + v.m1 * 30, r2 = 15 + v.m2 * 30; return os(f, [A(60, "ball", 0, 0, f.n(v.m1) + " kg", vv(f, v.v1), 1, r1), A(190, "ball", 0, 0, f.n(v.m2) + " kg", vv(f, v.v2), 1, r2)], [A(215 - r2, "ball", 0, 0, f.n(v.m1) + " kg", "v' = ?", 1, r1), A(215 + r1, "ball", 0, 0, f.n(v.m2) + " kg", "", 1, r2)]); },
          text: X((w) => w("Bir plastilin deneyinde {m1} kg kütleli bir top {v1} m/s hızla yuvarlanıp aynı yönde {v2} m/s hızla giden {m2} kg kütleli ikinci plastilin topuna yetişerek ona yapışıyor. Aşağıdaki soruları cevaplayınız. (Hareket yönü pozitif; ikinci topun hızı u = {v2} m/s.)",
            "In a modelling-clay experiment, a ball of mass {m1} kg rolling at {v1} m/s catches up with a second clay ball of mass {m2} kg moving the same way at {v2} m/s and sticks to it. Answer the questions below. (The direction of motion is positive; the second ball's velocity is u = {v2} m/s.)",
            "Bei einem Knetversuch holt eine Kugel der Masse {m1} kg, die mit {v1} m/s rollt, eine zweite Knetkugel der Masse {m2} kg ein, die sich mit {v2} m/s in gleicher Richtung bewegt, und bleibt an ihr haften. Beantworte die folgenden Fragen. (Die Bewegungsrichtung ist positiv; die Geschwindigkeit der zweiten Kugel ist u = {v2} m/s.)")),
        },
        { // a5 trafik: arabalar arkadan çarpıp kenetleniyor
          vars: { m1: { values: [1000, 1200, 1500] }, m2: { values: [1000, 1200, 1500] }, v1: { values: [8, 10, 12] }, v2: { values: [2, 4, 6] }, u: "v2", ...D },
          where: W,
          figure: (v, f) => yapFig(f, { tur: "cart", w: 62, h: 28, e1: f.n(v.m1) + " kg", e2: f.n(v.m2) + " kg", a1: vv(f, v.v1), a2: vv(f, v.v2), zit: false, zemin: "beton" }),
          text: X((w) => w("Düz bir yolda {m1} kg kütleli bir otomobil {v1} m/s hızla giderken, aynı yönde {v2} m/s hızla giden {m2} kg kütleli ikinci bir otomobile arkadan çarpıyor ve iki araç kenetlenerek birlikte sürükleniyor (yol sürtünmesi çarpışma anında önemsenmeyecektir). Aşağıdaki soruları cevaplayınız. (Hareket yönü pozitif; öndeki aracın hızı u = {v2} m/s.)",
            "On a straight road, a car of mass {m1} kg travelling at {v1} m/s hits from behind a second car of mass {m2} kg moving the same way at {v2} m/s, and the two cars lock together (road friction is neglected during the collision). Answer the questions below. (The direction of motion is positive; the front car's velocity is u = {v2} m/s.)",
            "Auf einer geraden Straße fährt ein Auto der Masse {m1} kg mit {v1} m/s von hinten auf ein zweites Auto der Masse {m2} kg auf, das sich mit {v2} m/s in gleicher Richtung bewegt, und beide Fahrzeuge verhaken sich (Straßenreibung wird während des Stoßes vernachlässigt). Beantworte die folgenden Fragen. (Die Bewegungsrichtung ist positiv; die Geschwindigkeit des vorderen Autos ist u = {v2} m/s.)")),
        },
      ],
    });
  }

  // itişme sahnesi: önce birbirine yaslı durgun iki cisim; sonra zıt yönlere ayrılan cisimler
  // g: {tur, w1, h1, w2, h2, r1, r2, e1, e2, a1, a2, zemin}
  const itFig = (f, g) => os(f,
    [A(170 - g.w1 / 2, g.tur1 || g.tur, g.w1, g.h1, g.e1, "v = 0", 0, g.r1), A(170 + g.w2 / 2, g.tur2 || g.tur, g.w2, g.h2, g.e2, "", 0, g.r2)],
    [A(85, g.tur1 || g.tur, g.w1, g.h1, g.e1, g.a1, -1, g.r1), A(255, g.tur2 || g.tur, g.w2, g.h2, g.e2, g.a2, 1, g.r2)], g.zemin);

  // ---------- Aile momentum-itisme · kolay: p = 0 ⇒ m₁v₁ = m₂v₂ ----------
  {
    const dec = (e, k) => "abs(" + k + " * (" + e + ") - round(" + k + " * (" + e + "))) < 0.000001";
    const dist = ["v1", "m2 * v1 / m1", "m1 * v1", "(m1 + m2) * v1 / m2"];
    QB.add({
      id: "fiz12-momentum-itisme-kolay", subject: "fizik", topic: "momentum", grade: 12, level: 1,
      aile: "momentum-itisme",
      unit: "m/s",
      scenarios: [
        { // k1 buz pistinde iki patenci birbirini iter
          vars: { m1: { values: [40, 50, 60] }, m2: { values: [60, 70, 80, 90] }, v1: { values: [2, 3, 4, 5] } },
          where: "m1 != m2 and " + dec("m1 * v1 / m2", 10),
          answer: "m1 * v1 / m2", decimals: 1, unit: "m/s", distractors: dist,
          figure: (v, f) => itFig(f, { tur: "block", w1: 48, h1: 44, w2: 48, h2: 44, e1: f.n(v.m1) + " kg", e2: f.n(v.m2) + " kg", a1: vv(f, v.v1), a2: "v₂ = ?", zemin: "buz" }),
          text: X((w) => w("Sürtünmesiz bir buz pistinde durmakta olan {m1} kg ve {m2} kg kütleli iki patenci, birbirlerini iterek zıt yönlere ayrılıyor. Hafif patenci {v1} m/s hızla uzaklaştığına göre diğer patencinin hızı kaç m/s'dir?",
            "Two skaters of mass {m1} kg and {m2} kg stand at rest on a frictionless ice rink and push each other apart in opposite directions. If the lighter skater moves away at {v1} m/s, what is the speed of the other skater, in m/s?",
            "Zwei Eisläufer der Massen {m1} kg und {m2} kg stehen auf einer reibungsfreien Eisfläche in Ruhe und stoßen sich voneinander ab. Der leichtere Läufer entfernt sich mit {v1} m/s. Wie groß ist die Geschwindigkeit des anderen Läufers in m/s?")),
          steps: X((w) => [
            w("Başlangıçta toplam momentum sıfırdır; iç kuvvetler momentumu değiştirmez: 0 = m₁v₁ − m₂v₂.", "The total momentum is initially zero and internal forces do not change it: 0 = m₁v₁ − m₂v₂.", "Der Gesamtimpuls ist anfangs null und innere Kräfte ändern ihn nicht: 0 = m₁v₁ − m₂v₂."),
            w("v₂ = m₁v₁ / m₂ = {m1}·{v1} / {m2} = {=m1*v1/m2:1} m/s.", "v₂ = m₁v₁ / m₂ = {m1}·{v1} / {m2} = {=m1*v1/m2:1} m/s.", "v₂ = m₁v₁ / m₂ = {m1}·{v1} / {m2} = {=m1*v1/m2:1} m/s.")]),
        },
        { // k2 yaylı iki araba
          vars: { m1: { values: [0.5, 1, 1.5, 2] }, m2: { values: [1, 2, 3] }, v1: { values: [0.6, 0.8, 1, 1.2, 1.5, 2] } },
          where: "m1 != m2 and " + dec("m1 * v1 / m2", 100),
          answer: "m1 * v1 / m2", decimals: 2, unit: "m/s", distractors: dist,
          figure: (v, f) => itFig(f, { tur: "cart", w1: 50, h1: 26, w2: 50, h2: 26, e1: f.n(v.m1) + " kg", e2: f.n(v.m2) + " kg", a1: vv(f, v.v1), a2: "v₂ = ?" }),
          text: X((w) => w("Sürtünmesiz bir hava rayında durgun hâldeki {m1} kg ve {m2} kg kütleli iki araba, aralarına sıkıştırılmış hafif bir yayın serbest bırakılmasıyla zıt yönlere fırlıyor. {m1} kg'lık araba {v1} m/s hıza ulaştığında diğer arabanın hızı kaç m/s'dir?",
            "Two carts of mass {m1} kg and {m2} kg rest on a frictionless air track with a compressed light spring between them. When the spring is released the carts shoot off in opposite directions. When the {m1} kg cart reaches {v1} m/s, what is the speed of the other cart, in m/s?",
            "Zwei Wagen der Massen {m1} kg und {m2} kg ruhen auf einer reibungsfreien Luftkissenbahn, dazwischen eine gespannte leichte Feder. Wird die Feder gelöst, schnellen die Wagen in entgegengesetzte Richtungen. Hat der {m1}-kg-Wagen {v1} m/s erreicht, wie groß ist dann die Geschwindigkeit des anderen Wagens in m/s?")),
          steps: X((w) => [
            w("Sistem durgundu, yay iç kuvvettir: toplam momentum sıfır kalır, m₁v₁ = m₂v₂.", "The system started at rest and the spring is an internal force: the total momentum stays zero, m₁v₁ = m₂v₂.", "Das System ruhte, die Feder ist eine innere Kraft: Der Gesamtimpuls bleibt null, m₁v₁ = m₂v₂."),
            w("v₂ = {m1}·{v1} / {m2} = {=m1*v1/m2:2} m/s.", "v₂ = {m1}·{v1} / {m2} = {=m1*v1/m2:2} m/s.", "v₂ = {m1}·{v1} / {m2} = {=m1*v1/m2:2} m/s.")]),
        },
        { // k3 kayıktan kıyıya atlayan çocuk
          vars: { m1: { values: [40, 45, 50, 60] }, m2: { values: [80, 100, 120, 150] }, v1: { values: [2, 3, 4] } },
          where: dec("m1 * v1 / m2", 10),
          answer: "m1 * v1 / m2", decimals: 1, unit: "m/s", distractors: dist,
          figure: (v, f) => os(f, [A(170, "sled", 100, 30, f.t({ tr: "çocuk + kayık", en: "child + boat", de: "Kind + Boot" }), "v = 0", 0)], [A(80, "block", 36, 44, f.n(v.m1) + " kg", vv(f, v.v1), -1), A(250, "sled", 90, 30, f.n(v.m2) + " kg", "v₂ = ?", 1)], "buz"),
          text: X((w) => w("Kütlesi {m2} kg olan durgun bir kayığın başında duran çocuğun kütlesi {m1} kg'dır. Çocuk kıyıya doğru yatay olarak {v1} m/s hızla atlıyor. Suyun direnci önemsenmediğine göre kayığın atlayış anından hemen sonraki hızı kaç m/s'dir?",
            "A boat of mass {m2} kg rests on a lake; the child standing at its bow has a mass of {m1} kg and jumps horizontally towards the shore at {v1} m/s. Neglecting water resistance, what is the speed of the boat just after the jump, in m/s?",
            "Ein Boot der Masse {m2} kg ruht auf einem See; das Kind am Bug hat eine Masse von {m1} kg und springt waagerecht mit {v1} m/s zum Ufer. Wie groß ist die Geschwindigkeit des Bootes unmittelbar nach dem Sprung in m/s, wenn der Wasserwiderstand vernachlässigt wird?")),
          steps: X((w) => [
            w("Çocuk + kayık sistemi başlangıçta durgundur: 0 = m_çocuk·v₁ − m_kayık·v₂.", "The child + boat system starts at rest: 0 = m_child·v₁ − m_boat·v₂.", "Das System Kind + Boot ruht anfangs: 0 = m_Kind·v₁ − m_Boot·v₂."),
            w("v₂ = {m1}·{v1} / {m2} = {=m1*v1/m2:1} m/s.", "v₂ = {m1}·{v1} / {m2} = {=m1*v1/m2:1} m/s.", "v₂ = {m1}·{v1} / {m2} = {=m1*v1/m2:1} m/s.")]),
        },
        { // k4 kaykaydaki çocuk ağır top fırlatıyor
          vars: { m1: { values: [2, 3, 4, 5] }, m2: { values: [40, 45, 50, 60] }, v1: { values: [5, 6, 8, 10] } },
          where: dec("m1 * v1 / m2", 100),
          answer: "m1 * v1 / m2", decimals: 2, unit: "m/s", distractors: dist,
          figure: (v, f) => os(f, [A(170, "block", 130, 44, f.t({ tr: "çocuk + kaykay + top", en: "child + skateboard + ball", de: "Kind + Skateboard + Ball" }), "v = 0", 0)], [A(85, "block", 50, 44, f.n(v.m2) + " kg", "v₂ = ?", -1), A(255, "ball", 0, 0, f.n(v.m1) + " kg", vv(f, v.v1), 1, 16)], "beton"),
          text: X((w) => w("Düz bir zeminde, kaykayın üzerinde durgun duran bir çocuk (kaykayla birlikte {m2} kg, top hariç) elindeki {m1} kg'lık ağır topu yatay olarak ileri doğru {v1} m/s hızla fırlatıyor. Sürtünme önemsiz olduğuna göre çocuk ve kaykay topun tersi yönde kaç m/s hızla kayar?",
            "A child standing at rest on a skateboard on level ground (child and skateboard together {m2} kg, ball excluded) throws a heavy {m1} kg ball horizontally forward at {v1} m/s. Friction is negligible. At what speed, in m/s, do the child and skateboard roll backwards?",
            "Ein Kind steht in Ruhe auf einem Skateboard auf ebenem Boden (Kind und Skateboard zusammen {m2} kg, ohne Ball) und wirft einen schweren Ball von {m1} kg waagerecht nach vorn mit {v1} m/s. Die Reibung ist vernachlässigbar. Mit welcher Geschwindigkeit in m/s rollen Kind und Skateboard rückwärts?")),
          steps: X((w) => [
            w("Başta her şey durgundu: 0 = m_top·v_top − m_çocuk·v₂.", "Everything started at rest: 0 = m_ball·v_ball − m_child·v₂.", "Anfangs ruhte alles: 0 = m_Ball·v_Ball − m_Kind·v₂."),
            w("v₂ = {m1}·{v1} / {m2} = {=m1*v1/m2:2} m/s.", "v₂ = {m1}·{v1} / {m2} = {=m1*v1/m2:2} m/s.", "v₂ = {m1}·{v1} / {m2} = {=m1*v1/m2:2} m/s.")]),
        },
        { // k5 yaylı iki bilye (g)
          vars: { m1: { values: [20, 30, 40, 50] }, m2: { values: [40, 50, 60, 80, 100] }, v1: { values: [0.5, 1, 1.5, 2] } },
          where: "m1 != m2 and " + dec("m1 * v1 / m2", 100),
          answer: "m1 * v1 / m2", decimals: 2, unit: "m/s", distractors: dist,
          figure: (v, f) => { const r1 = 14 + v.m1 / 15, r2 = 14 + v.m2 / 15; return os(f, [A(170 - r1, "ball", 0, 0, f.n(v.m1) + " g", "v = 0", 0, r1), A(170 + r2, "ball", 0, 0, f.n(v.m2) + " g", "", 0, r2)], [A(85, "ball", 0, 0, f.n(v.m1) + " g", vv(f, v.v1), -1, r1), A(255, "ball", 0, 0, f.n(v.m2) + " g", "v₂ = ?", 1, r2)]); },
          text: X((w) => w("Bir deneyde, aralarına sıkıştırılmış çok hafif bir yay bulunan {m1} g ve {m2} g kütleli iki çelik bilye düzgün bir oluk üzerinde durgun hâldedir. Yay serbest bırakılınca {m1} g'lık bilye {v1} m/s hızla bir yana fırlıyor. Diğer bilyenin hızı kaç m/s'dir? (Sürtünme önemsizdir.)",
            "In an experiment, two steel balls of mass {m1} g and {m2} g with a very light compressed spring between them rest on a smooth track. When the spring is released, the {m1} g ball shoots off at {v1} m/s. What is the speed of the other ball, in m/s? (Friction is negligible.)",
            "Bei einem Versuch ruhen zwei Stahlkugeln der Massen {m1} g und {m2} g mit einer dazwischen gespannten sehr leichten Feder auf einer glatten Rinne. Wird die Feder gelöst, schießt die {m1}-g-Kugel mit {v1} m/s davon. Wie groß ist die Geschwindigkeit der anderen Kugel in m/s? (Reibung ist vernachlässigbar.)")),
          steps: X((w) => [
            w("Kütleler gram cinsinden kalabilir. Toplam momentum sıfır: m₁v₁ = m₂v₂.", "The masses may stay in grams. The total momentum is zero: m₁v₁ = m₂v₂.", "Die Massen dürfen in Gramm bleiben. Der Gesamtimpuls ist null: m₁v₁ = m₂v₂."),
            w("v₂ = {m1}·{v1} / {m2} = {=m1*v1/m2:2} m/s.", "v₂ = {m1}·{v1} / {m2} = {=m1*v1/m2:2} m/s.", "v₂ = {m1}·{v1} / {m2} = {=m1*v1/m2:2} m/s.")]),
        },
      ],
    });
  }

  // ---------- Aile momentum-itisme · açık uçlu: hız, momentum, enerji ----------
  {
    const dec2 = (e) => "abs(100 * " + e + " - round(100 * " + e + ")) < 0.000001";
    const D = { v2: "m1 * v1 / m2", p: "m1 * v1", E: "0.5 * m1 * v1 ^ 2 + 0.5 * m2 * v2 ^ 2" };
    const W = "m1 != m2 and " + dec2("v2") + " and " + dec2("E") + " and " + dec2("p");
    QB.add({
      id: "fiz12-momentum-itisme-acik", subject: "fizik", topic: "momentum", grade: 12, level: 2,
      aile: "momentum-itisme",
      type: "yazili",
      parts: [
        { kind: "number", points: 3, unit: "m/s", answer: "v2", decimals: 2,
          text: L3("2. cismin ayrıldıktan sonraki hızı kaç m/s'dir?", "What is the speed of body 2 after separation, in m/s?", "Wie groß ist die Geschwindigkeit von Körper 2 nach der Trennung in m/s?"),
          partial: [{ points: 1, text: L3("Başlangıçtaki toplam momentumun sıfır olduğunu yazar.", "States that the total momentum was initially zero.", "Schreibt, dass der Gesamtimpuls anfangs null war.") }],
          solution: L3("Toplam momentum sıfırdır: m₁v₁ = m₂v₂ ⇒ v₂ = {m1}·{v1} / {m2} = {v2:2} m/s.", "The total momentum is zero: m₁v₁ = m₂v₂ ⇒ v₂ = {m1}·{v1} / {m2} = {v2:2} m/s.", "Der Gesamtimpuls ist null: m₁v₁ = m₂v₂ ⇒ v₂ = {m1}·{v1} / {m2} = {v2:2} m/s.") },
        { kind: "number", points: 2, unit: "kg·m/s", answer: "p", decimals: 2,
          text: L3("Ayrıldıktan sonra her bir cismin momentumunun büyüklüğü kaç kg·m/s'dir?", "What is the magnitude of the momentum of each body after separation, in kg·m/s?", "Wie groß ist der Betrag des Impulses jedes Körpers nach der Trennung in kg·m/s?"),
          solution: L3("p = m₁v₁ = {m1}·{v1} = {p:2} kg·m/s (m₂v₂ ile aynıdır).", "p = m₁v₁ = {m1}·{v1} = {p:2} kg·m/s (equal to m₂v₂).", "p = m₁v₁ = {m1}·{v1} = {p:2} kg·m/s (gleich m₂v₂).") },
        { kind: "number", points: 3, unit: "J", answer: "E", decimals: 2,
          text: L3("Ayrılmadan önce yayda ya da itme işleminde depolanmış olan enerji (ayrıldıktan sonraki toplam kinetik enerji) kaç J'dür?", "How much energy was stored before the separation (the total kinetic energy afterwards), in J?", "Wie viel Energie war vor der Trennung gespeichert (gesamte kinetische Energie danach), in J?"),
          partial: [{ points: 1, text: L3("İki cismin kinetik enerjisini ayrı ayrı yazar.", "Writes the kinetic energy of the two bodies separately.", "Schreibt die kinetische Energie der beiden Körper getrennt auf.") }],
          solution: L3("E = ½m₁v₁² + ½m₂v₂² = {=0.5*m1*v1^2:2} + {=0.5*m2*v2^2:2} = {E:2} J.", "E = ½m₁v₁² + ½m₂v₂² = {=0.5*m1*v1^2:2} + {=0.5*m2*v2^2:2} = {E:2} J.", "E = ½m₁v₁² + ½m₂v₂² = {=0.5*m1*v1^2:2} + {=0.5*m2*v2^2:2} = {E:2} J.") },
        { kind: "select", points: 1,
          text: L3("Ayrıldıktan sonra hangi cismin kinetik enerjisi daha büyüktür?", "Which body has the larger kinetic energy after separation?", "Welcher Körper hat nach der Trennung die größere kinetische Energie?"),
          options: [L3("1. cismin", "Body 1", "Körper 1"), L3("2. cismin", "Body 2", "Körper 2"), L3("Eşittir", "They are equal", "Gleich groß")],
          answer: "if(m1 < m2, 1, 2)",
          solution: L3("Momentumlar eşit olduğundan E = p² / (2m) bağıntısına göre kütlesi küçük olan cismin kinetik enerjisi büyüktür.", "Since the momenta are equal, E = p² / (2m) shows that the body with the smaller mass has the larger kinetic energy.", "Da die Impulse gleich sind, hat nach E = p² / (2m) der Körper mit der kleineren Masse die größere kinetische Energie.") },
      ],
      scenarios: [
        { // a1 iki patenci
          vars: { m1: { values: [40, 50, 60] }, m2: { values: [60, 70, 80, 90] }, v1: { values: [2, 3, 4, 5] }, ...D },
          where: W,
          figure: (v, f) => itFig(f, { tur: "block", w1: 48, h1: 44, w2: 48, h2: 44, e1: f.n(v.m1) + " kg", e2: f.n(v.m2) + " kg", a1: vv(f, v.v1), a2: "v₂ = ?", zemin: "buz" }),
          text: X((w) => w("Sürtünmesiz bir buz pistinde durmakta olan Birinci patenci ({m1} kg) ile ikinci patenci ({m2} kg) birbirlerini iterek zıt yönlere ayrılıyor; birinci patenci {v1} m/s hızla uzaklaşıyor. Aşağıdaki soruları cevaplayınız.",
            "Skater 1 ({m1} kg) and skater 2 ({m2} kg) stand at rest on a frictionless ice rink and push each other apart in opposite directions; skater 1 moves away at {v1} m/s. Answer the questions below.",
            "Läufer 1 ({m1} kg) und Läufer 2 ({m2} kg) stehen auf einer reibungsfreien Eisfläche in Ruhe und stoßen sich in entgegengesetzte Richtungen ab; Läufer 1 entfernt sich mit {v1} m/s. Beantworte die folgenden Fragen.")),
        },
        { // a2 yaylı arabalar
          vars: { m1: { values: [0.5, 1, 1.5, 2] }, m2: { values: [1, 2, 3] }, v1: { values: [0.6, 0.8, 1, 1.2, 1.5, 2] }, ...D },
          where: W,
          figure: (v, f) => itFig(f, { tur: "cart", w1: 50, h1: 26, w2: 50, h2: 26, e1: f.n(v.m1) + " kg", e2: f.n(v.m2) + " kg", a1: vv(f, v.v1), a2: "v₂ = ?" }),
          text: X((w) => w("Sürtünmesiz bir hava rayında durgun hâldeki Birinci araba ({m1} kg) ile ikinci araba ({m2} kg) arasına sıkıştırılmış hafif bir yay serbest bırakılıyor ve arabalar zıt yönlere fırlıyor; birinci araba {v1} m/s hıza ulaşıyor. Aşağıdaki soruları cevaplayınız.",
            "A compressed light spring between cart 1 ({m1} kg) and cart 2 ({m2} kg), at rest on a frictionless air track, is released and the carts shoot off in opposite directions; cart 1 reaches {v1} m/s. Answer the questions below.",
            "Eine gespannte leichte Feder zwischen Wagen 1 ({m1} kg) und Wagen 2 ({m2} kg), die auf einer reibungsfreien Luftkissenbahn ruhen, wird gelöst und die Wagen schnellen in entgegengesetzte Richtungen; Wagen 1 erreicht {v1} m/s. Beantworte die folgenden Fragen.")),
        },
        { // a3 kayıktan atlayan çocuk
          vars: { m1: { values: [40, 45, 50, 60] }, m2: { values: [80, 100, 120, 150] }, v1: { values: [2, 3, 4] }, ...D },
          where: W,
          figure: (v, f) => os(f, [A(170, "sled", 100, 30, f.t({ tr: "çocuk + kayık", en: "child + boat", de: "Kind + Boot" }), "v = 0", 0)], [A(80, "block", 36, 44, f.n(v.m1) + " kg", vv(f, v.v1), -1), A(250, "sled", 90, 30, f.n(v.m2) + " kg", "v₂ = ?", 1)], "buz"),
          text: X((w) => w("Kütlesi {m2} kg olan durgun bir kayık (cisim 2) göldedir; kayığın başında duran çocuğun (cisim 1) kütlesi {m1} kg'dır. Çocuk kıyıya doğru yatay olarak {v1} m/s hızla atlıyor. Suyun direnci önemsizdir. Aşağıdaki soruları cevaplayınız.",
            "A boat of mass {m2} kg (body 2) rests on a lake; the child at its bow (body 1) has a mass of {m1} kg and jumps horizontally towards the shore at {v1} m/s. Water resistance is negligible. Answer the questions below.",
            "Ein Boot der Masse {m2} kg (Körper 2) ruht auf einem See; das Kind am Bug (Körper 1) hat eine Masse von {m1} kg und springt waagerecht mit {v1} m/s zum Ufer. Der Wasserwiderstand ist vernachlässigbar. Beantworte die folgenden Fragen.")),
        },
        { // a4 iki kızak arasında yay
          vars: { m1: { values: [20, 30, 40] }, m2: { values: [50, 60, 80] }, v1: { values: [2, 3, 4, 5] }, ...D },
          where: W,
          figure: (v, f) => itFig(f, { tur: "sled", w1: 50, h1: 28, w2: 62, h2: 28, e1: f.n(v.m1) + " kg", e2: f.n(v.m2) + " kg", a1: vv(f, v.v1), a2: "v₂ = ?", zemin: "buz" }),
          text: X((w) => w("Buz üzerindeki iki kızağın (birinci kızak {m1} kg, ikinci kızak {m2} kg) arasına sıkıştırılmış bir yay vardır. Kızaklar durgunken yay serbest bırakılıyor ve birinci kızak {v1} m/s hızla bir yana fırlıyor. Sürtünme önemsizdir. Aşağıdaki soruları cevaplayınız.",
            "A compressed spring sits between two sleds on ice (sled 1: {m1} kg, sled 2: {m2} kg). With the sleds at rest the spring is released and sled 1 shoots off at {v1} m/s. Friction is negligible. Answer the questions below.",
            "Zwischen zwei Schlitten auf Eis (Schlitten 1: {m1} kg, Schlitten 2: {m2} kg) sitzt eine gespannte Feder. Im Ruhezustand wird die Feder gelöst und Schlitten 1 schießt mit {v1} m/s davon. Die Reibung ist vernachlässigbar. Beantworte die folgenden Fragen.")),
        },
        { // a5 yaylı iki çelik bilye (kütleler kg olarak tanımlı, gram olarak yazılır)
          vars: { m1: { values: [0.02, 0.03, 0.04, 0.05] }, m2: { values: [0.04, 0.05, 0.06, 0.08, 0.1] }, v1: { values: [0.5, 1, 1.5, 2] }, ...D },
          where: W,
          figure: (v, f) => { const r1 = 14 + v.m1 * 70, r2 = 14 + v.m2 * 70; return os(f, [A(170 - r1, "ball", 0, 0, f.n(v.m1 * 1000) + " g", "v = 0", 0, r1), A(170 + r2, "ball", 0, 0, f.n(v.m2 * 1000) + " g", "", 0, r2)], [A(85, "ball", 0, 0, f.n(v.m1 * 1000) + " g", vv(f, v.v1), -1, r1), A(255, "ball", 0, 0, f.n(v.m2 * 1000) + " g", "v₂ = ?", 1, r2)]); },
          text: X((w) => w("Düzgün bir oluk üzerinde durgun hâldeki iki çelik bilyenin (birinci bilye {=m1*1000:0} g, ikinci bilye {=m2*1000:0} g) arasında sıkıştırılmış çok hafif bir yay vardır. Yay serbest bırakılınca birinci bilye {v1} m/s hızla fırlıyor. Sürtünme önemsizdir. Aşağıdaki soruları cevaplayınız (momentum ve enerji için SI birimlerini kullanınız).",
            "A very light compressed spring sits between two steel balls at rest on a smooth track (ball 1: {=m1*1000:0} g, ball 2: {=m2*1000:0} g). When the spring is released, ball 1 shoots off at {v1} m/s. Friction is negligible. Answer the questions below (use SI units for momentum and energy).",
            "Zwischen zwei ruhenden Stahlkugeln auf einer glatten Rinne (Kugel 1: {=m1*1000:0} g, Kugel 2: {=m2*1000:0} g) sitzt eine gespannte sehr leichte Feder. Wird die Feder gelöst, schießt Kugel 1 mit {v1} m/s davon. Die Reibung ist vernachlässigbar. Beantworte die folgenden Fragen (verwende SI-Einheiten für Impuls und Energie).")),
        },
      ],
    });
  }

  // ---------- Aile momentum-esnek-bilye · kolay: özdeş kütleli cisimlerin esnek çarpışması (hızlar yer değiştirir) ----------
  {
    const dec2 = (e) => "abs(100 * (" + e + ") - round(100 * (" + e + "))) < 0.000001";
    QB.add({
      id: "fiz12-momentum-esnek-bilye-kolay", subject: "fizik", topic: "momentum", grade: 12, level: 1,
      aile: "momentum-esnek-bilye",
      unit: "m/s",
      scenarios: [
        { // k1 bilardo: durgun özdeş top
          vars: { m: { values: [0.16, 0.17, 0.18] }, v1: { values: [1, 2, 3, 4] } },
          answer: "v1", decimals: 1, unit: "m/s",
          distractors: ["v1 / 2", "2 * v1", "v1 / 3", "v1 / 4"],
          figure: (v, f) => os(f, [A(70, "ball", 0, 0, "m", vv(f, v.v1), 1, 14), A(200, "ball", 0, 0, "m", "v = 0", 0, 14)], [A(150, "ball", 0, 0, "m", "", 0, 14), A(270, "ball", 0, 0, "m", "v₂' = ?", 1, 14)], "parke"),
          text: X((w) => w("Sürtünmesi önemsiz bir bilardo masasında {m} kg kütleli bir top {v1} m/s hızla, durmakta olan özdeş ikinci bir topa merkezî ve esnek olarak çarpıyor. Çarpışmadan hemen sonra ikinci topun hızı kaç m/s'dir?",
            "On a nearly frictionless billiard table, a ball of mass {m} kg moving at {v1} m/s hits an identical stationary ball in a central, elastic collision. What is the speed of the second ball just after the collision, in m/s?",
            "Auf einem nahezu reibungsfreien Billardtisch stößt eine Kugel der Masse {m} kg mit {v1} m/s zentral und elastisch auf eine gleiche ruhende Kugel. Wie groß ist die Geschwindigkeit der zweiten Kugel unmittelbar nach dem Stoß in m/s?")),
          steps: X((w) => [
            w("Özdeş kütleli cisimler merkezî esnek çarpışmada hızlarını değiştirir (momentum ve kinetik enerji birlikte korunur).", "Identical bodies exchange their velocities in a central elastic collision (momentum and kinetic energy are both conserved).", "Gleiche Körper tauschen beim zentralen elastischen Stoß ihre Geschwindigkeiten aus (Impuls und kinetische Energie bleiben erhalten)."),
            w("Durgun top, gelen topun hızını alır: v₂' = v₁ = {v1} m/s.", "The stationary ball takes over the incoming velocity: v₂' = v₁ = {v1} m/s.", "Die ruhende Kugel übernimmt die Geschwindigkeit der ankommenden: v₂' = v₁ = {v1} m/s.")]),
        },
        { // k2 hava rayı: zıt yönde özdeş arabalar
          vars: { m: { values: [0.5, 1, 2] }, v1: { values: [1, 2, 3] }, v2: { values: [0.5, 1, 1.5] } },
          where: "v1 != v2 and v1 != 2 * v2",
          answer: "v2", decimals: 1, unit: "m/s",
          distractors: ["v1", "(v1 + v2) / 2", "abs(v1 - v2)", "v1 + v2"],
          figure: (v, f) => os(f, [A(80, "cart", 50, 26, f.n(v.m) + " kg", vv(f, v.v1), 1), A(260, "cart", 50, 26, f.n(v.m) + " kg", vv(f, v.v2), -1)], [A(110, "cart", 50, 26, f.n(v.m) + " kg", "v₁' = ?", -1), A(230, "cart", 50, 26, f.n(v.m) + " kg", "", 1)]),
          text: X((w) => w("Sürtünmesi önemsiz bir hava rayında {m} kg kütleli iki özdeş araba karşılıklı gelirken yaylı tamponlarıyla esnek olarak çarpışıyor. Çarpışmadan önce soldaki araba {v1} m/s hızla sağa, sağdaki araba {v2} m/s hızla sola gidiyordu. Çarpışmadan hemen sonra soldaki arabanın hızı kaç m/s'dir?",
            "Two identical carts of mass {m} kg approach each other on a nearly frictionless air track and collide elastically with their spring bumpers. Before the collision the left cart moved right at {v1} m/s and the right cart moved left at {v2} m/s. What is the speed of the left cart just after the collision, in m/s?",
            "Zwei gleiche Wagen der Masse {m} kg fahren auf einer nahezu reibungsfreien Luftkissenbahn aufeinander zu und stoßen mit ihren Federpuffern elastisch zusammen. Vor dem Stoß fuhr der linke Wagen mit {v1} m/s nach rechts und der rechte mit {v2} m/s nach links. Wie groß ist die Geschwindigkeit des linken Wagens unmittelbar nach dem Stoß in m/s?")),
          steps: X((w) => [
            w("Özdeş kütleli cisimler esnek çarpışmada hızlarını (yönüyle birlikte) değiştirir.", "Identical bodies exchange their velocities (with direction) in an elastic collision.", "Gleiche Körper tauschen beim elastischen Stoß ihre Geschwindigkeiten (mit Richtung) aus."),
            w("Soldaki araba, sağdakinin hızıyla sola gider: v₁' = {v2} m/s.", "The left cart leaves with the right cart's speed, to the left: v₁' = {v2} m/s.", "Der linke Wagen fährt mit der Geschwindigkeit des rechten nach links: v₁' = {v2} m/s.")]),
        },
        { // k3 hokey diskleri: arkadan yetişen
          vars: { m: { values: [0.15, 0.16, 0.17] }, v1: { values: [6, 8, 10] }, v2: { values: [2, 3, 4] } },
          where: "v1 != 2 * v2",
          answer: "v1", decimals: 1, unit: "m/s",
          distractors: ["v2", "(v1 + v2) / 2", "v1 - v2", "v1 + v2"],
          figure: (v, f) => os(f, [A(60, "block", 58, 24, f.n(v.m) + " kg", vv(f, v.v1), 1), A(190, "block", 58, 24, f.n(v.m) + " kg", vv(f, v.v2), 1)], [A(120, "block", 58, 24, f.n(v.m) + " kg", "", 1), A(250, "block", 58, 24, f.n(v.m) + " kg", "v₂' = ?", 1)], "buz"),
          text: X((w) => w("Sürtünmesiz buz pistinde {m} kg kütleli özdeş iki hokey diski aynı yönde gidiyor: arkadaki disk {v1} m/s, öndeki disk {v2} m/s hızla. Arkadaki disk öndekine yetişip esnek olarak merkezî çarpıyor. Çarpışmadan hemen sonra öndeki diskin hızı kaç m/s'dir?",
            "Two identical hockey pucks of mass {m} kg move the same way on a frictionless ice rink: the rear puck at {v1} m/s and the front puck at {v2} m/s. The rear puck catches up and hits the front one in a central, elastic collision. What is the speed of the front puck just after the collision, in m/s?",
            "Zwei gleiche Pucks der Masse {m} kg bewegen sich auf einer reibungsfreien Eisfläche in gleicher Richtung: der hintere mit {v1} m/s, der vordere mit {v2} m/s. Der hintere holt den vorderen ein und stößt ihn zentral und elastisch. Wie groß ist die Geschwindigkeit des vorderen Pucks unmittelbar nach dem Stoß in m/s?")),
          steps: X((w) => [
            w("Özdeş kütleli cisimler esnek çarpışmada hızlarını değiştirir: öndeki disk, arkadaki diskin hızını alır.", "Identical bodies exchange velocities in an elastic collision: the front puck takes over the rear puck's velocity.", "Gleiche Körper tauschen beim elastischen Stoß die Geschwindigkeiten aus: Der vordere Puck übernimmt die Geschwindigkeit des hinteren."),
            w("v₂' = v₁ = {v1} m/s (arkadaki disk de {v2} m/s hızla devam eder).", "v₂' = v₁ = {v1} m/s (the rear puck continues at {v2} m/s).", "v₂' = v₁ = {v1} m/s (der hintere Puck fährt mit {v2} m/s weiter).")]),
        },
        { // k4 curling taşları: kinetik enerji
          vars: { m: { values: [19, 20] }, v1: { values: [1, 1.5, 2, 2.5] } },
          where: dec2("0.5 * m * v1 ^ 2"),
          answer: "0.5 * m * v1 ^ 2", decimals: 2, unit: "J",
          distractors: ["m * v1 ^ 2", "0.25 * m * v1 ^ 2", "m * v1", "0.5 * m * v1"],
          figure: (v, f) => os(f, [A(70, "block", 58, 24, f.n(v.m) + " kg", vv(f, v.v1), 1), A(200, "block", 58, 24, f.n(v.m) + " kg", "v = 0", 0)], [A(150, "block", 58, 24, f.n(v.m) + " kg", "", 0), A(270, "block", 58, 24, f.n(v.m) + " kg", "E = ?", 1)], "buz"),
          text: X((w) => w("Bir curling buzunda {m} kg kütleli bir taş {v1} m/s hızla, durmakta olan özdeş ikinci taşa merkezî ve esnek olarak çarpıyor. Çarpışmadan hemen sonra ikinci taşın kinetik enerjisi kaç J'dür?",
            "On a curling sheet a stone of mass {m} kg moving at {v1} m/s hits an identical stationary stone in a central, elastic collision. What is the kinetic energy of the second stone just after the collision, in J?",
            "Auf einer Curlingbahn stößt ein Stein der Masse {m} kg mit {v1} m/s zentral und elastisch auf einen gleichen ruhenden Stein. Wie groß ist die kinetische Energie des zweiten Steins unmittelbar nach dem Stoß in J?")),
          steps: X((w) => [
            w("Özdeş taşlar hız değiştirir: ikinci taş v₂' = v₁ = {v1} m/s ile gider, ilk taş durur.", "Identical stones exchange velocities: the second stone leaves with v₂' = v₁ = {v1} m/s and the first stops.", "Gleiche Steine tauschen die Geschwindigkeiten aus: Der zweite Stein fährt mit v₂' = v₁ = {v1} m/s weg, der erste bleibt stehen."),
            w("E = ½·m·v₂'² = 0,5 · {m} · {v1}² = {=0.5*m*v1^2:2} J.", "E = ½·m·v₂'² = 0.5 · {m} · {v1}² = {=0.5*m*v1^2:2} J.", "E = ½·m·v₂'² = 0,5 · {m} · {v1}² = {=0.5*m*v1^2:2} J.")]),
        },
        { // k5 kızaklar: zıt yön, ayrılma hızı
          vars: { m: { values: [50, 60, 70] }, v1: { values: [2, 3, 4] }, v2: { values: [1, 2, 3] } },
          where: "v1 != v2",
          answer: "v1 + v2", decimals: 1, unit: "m/s",
          distractors: ["abs(v1 - v2)", "(v1 + v2) / 2", "v1", "2 * (v1 + v2)"],
          figure: (v, f) => os(f, [A(80, "sled", 56, 28, f.n(v.m) + " kg", vv(f, v.v1), 1), A(260, "sled", 56, 28, f.n(v.m) + " kg", vv(f, v.v2), -1)], [A(100, "sled", 56, 28, f.n(v.m) + " kg", "v₁'", -1), A(240, "sled", 56, 28, f.n(v.m) + " kg", "v₂'", 1)], "buz"),
          text: X((w) => w("Buz pistinde kütleleri {m} kg olan (çocuklarla birlikte) iki özdeş kızak, karşılıklı olarak {v1} m/s ve {v2} m/s hızlarla gelip tamponlarıyla esnek biçimde çarpışıyor ve zıt yönlere ayrılıyor. Çarpışmadan hemen sonra iki kızağın birbirinden uzaklaşma hızı (bağıl hız) kaç m/s'dir?",
            "On an ice rink two identical sleds (children included) of mass {m} kg each approach each other at {v1} m/s and {v2} m/s and collide elastically with their bumpers, then move apart. What is the speed at which the sleds separate (relative speed) just after the collision, in m/s?",
            "Auf einer Eisbahn nähern sich zwei gleiche Schlitten (mit Kindern) von je {m} kg mit {v1} m/s und {v2} m/s, stoßen mit ihren Puffern elastisch zusammen und fahren dann auseinander. Wie groß ist die Geschwindigkeit, mit der sich die Schlitten unmittelbar nach dem Stoß voneinander entfernen (Relativgeschwindigkeit), in m/s?")),
          steps: X((w) => [
            w("Özdeş kütleli cisimler hız değiştirir: soldaki {v2} m/s ile sola, sağdaki {v1} m/s ile sağa gider.", "Identical bodies exchange velocities: the left sled leaves at {v2} m/s to the left and the right sled at {v1} m/s to the right.", "Gleiche Körper tauschen die Geschwindigkeiten aus: Der linke Schlitten fährt mit {v2} m/s nach links, der rechte mit {v1} m/s nach rechts."),
            w("Zıt yönlerde uzaklaştıklarından bağıl hız: {v2} + {v1} = {=v1+v2:1} m/s (yaklaşma hızına eşittir).", "They move apart in opposite directions, so the relative speed is {v2} + {v1} = {=v1+v2:1} m/s (equal to the approach speed).", "Sie entfernen sich in entgegengesetzten Richtungen, die Relativgeschwindigkeit beträgt also {v2} + {v1} = {=v1+v2:1} m/s (gleich der Annäherungsgeschwindigkeit).")]),
        },
      ],
    });
  }

  // ---------- Aile momentum-esnek-bilye · açık uçlu: m₁ = 2m₂, durgun hedefe esnek çarpışma ----------
  {
    const dec2 = (e) => "abs(100 * " + e + " - round(100 * " + e + ")) < 0.000001";
    const D = { m1: "2 * m2", u1: "v / 3", u2: "4 * v / 3", Ef: "0.5 * m1 * u1 ^ 2 + 0.5 * m2 * u2 ^ 2" };
    const W = dec2("u1") + " and " + dec2("u2") + " and " + dec2("Ef");
    QB.add({
      id: "fiz12-momentum-esnek-bilye-acik", subject: "fizik", topic: "momentum", grade: 12, level: 3,
      aile: "momentum-esnek-bilye",
      type: "yazili",
      parts: [
        { kind: "number", points: 3, unit: "m/s", answer: "u1", decimals: 2,
          text: L3("Çarpışmadan hemen sonra 1. cismin (gelen cisim) hızı kaç m/s'dir? (İlk hareket yönü pozitiftir.)", "What is the velocity of body 1 (the incoming body) just after the collision, in m/s? (The initial direction of motion is positive.)", "Wie groß ist die Geschwindigkeit von Körper 1 (dem ankommenden Körper) unmittelbar nach dem Stoß in m/s? (Die anfängliche Bewegungsrichtung ist positiv.)"),
          partial: [{ points: 1, text: L3("Momentum korunumunu ve kinetik enerji korunumunu yazar.", "Writes momentum conservation and kinetic energy conservation.", "Schreibt Impuls- und Energieerhaltung auf.") }],
          solution: L3("m₁v = m₁u₁ + m₂u₂ ve ½m₁v² = ½m₁u₁² + ½m₂u₂² birlikte çözülürse u₁ = (m₁ − m₂)v / (m₁ + m₂) = v/3 = {u1:2} m/s.", "Solving m₁v = m₁u₁ + m₂u₂ together with ½m₁v² = ½m₁u₁² + ½m₂u₂² gives u₁ = (m₁ − m₂)v / (m₁ + m₂) = v/3 = {u1:2} m/s.", "Aus m₁v = m₁u₁ + m₂u₂ und ½m₁v² = ½m₁u₁² + ½m₂u₂² folgt u₁ = (m₁ − m₂)v / (m₁ + m₂) = v/3 = {u1:2} m/s.") },
        { kind: "number", points: 2, unit: "m/s", answer: "u2", decimals: 2,
          text: L3("Çarpışmadan hemen sonra 2. cismin hızı kaç m/s'dir?", "What is the velocity of body 2 just after the collision, in m/s?", "Wie groß ist die Geschwindigkeit von Körper 2 unmittelbar nach dem Stoß in m/s?"),
          solution: L3("u₂ = 2m₁v / (m₁ + m₂) = 4v/3 = {u2:2} m/s. (Kontrol: m₁v = {=m1*v:2} ve m₁u₁ + m₂u₂ = {=m1*u1+m2*u2:2} kg·m/s.)", "u₂ = 2m₁v / (m₁ + m₂) = 4v/3 = {u2:2} m/s. (Check: m₁v = {=m1*v:2} and m₁u₁ + m₂u₂ = {=m1*u1+m2*u2:2} kg·m/s.)", "u₂ = 2m₁v / (m₁ + m₂) = 4v/3 = {u2:2} m/s. (Kontrolle: m₁v = {=m1*v:2} und m₁u₁ + m₂u₂ = {=m1*u1+m2*u2:2} kg·m/s.)") },
        { kind: "number", points: 2, unit: "J", answer: "Ef", decimals: 2,
          text: L3("Çarpışmadan sonra iki cismin toplam kinetik enerjisi kaç J'dür?", "What is the total kinetic energy of the two bodies after the collision, in J?", "Wie groß ist die gesamte kinetische Energie der beiden Körper nach dem Stoß in J?"),
          solution: L3("E = ½m₁u₁² + ½m₂u₂² = {=0.5*m1*u1^2:2} + {=0.5*m2*u2^2:2} = {Ef:2} J (çarpışmadan öncekiyle aynıdır: ½m₁v² = {=0.5*m1*v^2:2} J).", "E = ½m₁u₁² + ½m₂u₂² = {=0.5*m1*u1^2:2} + {=0.5*m2*u2^2:2} = {Ef:2} J (equal to the energy before: ½m₁v² = {=0.5*m1*v^2:2} J).", "E = ½m₁u₁² + ½m₂u₂² = {=0.5*m1*u1^2:2} + {=0.5*m2*u2^2:2} = {Ef:2} J (gleich der Energie vorher: ½m₁v² = {=0.5*m1*v^2:2} J).") },
        { kind: "select", points: 1,
          text: L3("Esnek çarpışmada sistemin toplam kinetik enerjisi nasıl değişir?", "How does the total kinetic energy of the system change in an elastic collision?", "Wie ändert sich die gesamte kinetische Energie des Systems bei einem elastischen Stoß?"),
          options: [L3("Artar", "Increases", "Nimmt zu"), L3("Azalır", "Decreases", "Nimmt ab"), L3("Değişmez", "Stays the same", "Bleibt gleich")],
          answer: "3",
          solution: L3("Esnek çarpışmada kinetik enerji korunur: çarpışmadan önce ve sonra {Ef:2} J'dür.", "In an elastic collision kinetic energy is conserved: it is {Ef:2} J before and after.", "Beim elastischen Stoß bleibt die kinetische Energie erhalten: Sie beträgt vorher und nachher {Ef:2} J.") },
      ],
      scenarios: [
        { // a1 çelik bilyeler
          vars: { m2: { values: [0.05, 0.1, 0.15] }, v: { values: [3, 6, 9] }, ...D },
          where: W,
          figure: (v, f) => os(f, [A(70, "ball", 0, 0, f.n(v.m1) + " kg", vv(f, v.v), 1, 19), A(210, "ball", 0, 0, f.n(v.m2) + " kg", "v = 0", 0, 15)], [A(130, "ball", 0, 0, f.n(v.m1) + " kg", "u₁ = ?", 1, 19), A(270, "ball", 0, 0, f.n(v.m2) + " kg", "u₂ = ?", 1, 15)]),
          text: X((w) => w("Düzgün bir olukta {m1} kg kütleli bir çelik bilye (cisim 1) {v} m/s hızla, durmakta olan {m2} kg kütleli ikinci bir çelik bilyeye (cisim 2) merkezî ve esnek olarak çarpıyor. Sürtünme önemsizdir. Aşağıdaki soruları cevaplayınız.",
            "On a smooth track a steel ball of mass {m1} kg (body 1) moving at {v} m/s hits a stationary steel ball of mass {m2} kg (body 2) in a central, elastic collision. Friction is negligible. Answer the questions below.",
            "Auf einer glatten Rinne stößt eine Stahlkugel der Masse {m1} kg (Körper 1) mit {v} m/s zentral und elastisch auf eine ruhende Stahlkugel der Masse {m2} kg (Körper 2). Die Reibung ist vernachlässigbar. Beantworte die folgenden Fragen.")),
        },
        { // a2 hava rayı arabaları
          vars: { m2: { values: [0.3, 0.5, 1] }, v: { values: [0.6, 0.9, 1.2, 1.5] }, ...D },
          where: W,
          figure: (v, f) => os(f, [A(80, "cart", 62, 28, f.n(v.m1) + " kg", vv(f, v.v), 1), A(230, "cart", 40, 22, f.n(v.m2) + " kg", "v = 0", 0)], [A(130, "cart", 62, 28, f.n(v.m1) + " kg", "u₁ = ?", 1), A(270, "cart", 40, 22, f.n(v.m2) + " kg", "u₂ = ?", 1)]),
          text: X((w) => w("Sürtünmesi önemsiz bir hava rayında {m1} kg kütleli bir araba (cisim 1) {v} m/s hızla, durmakta olan {m2} kg kütleli ikinci bir arabaya (cisim 2) yaylı tamponlarıyla merkezî ve esnek olarak çarpıyor. Aşağıdaki soruları cevaplayınız.",
            "On a nearly frictionless air track a cart of mass {m1} kg (body 1) moving at {v} m/s hits a stationary cart of mass {m2} kg (body 2) with its spring bumper in a central, elastic collision. Answer the questions below.",
            "Auf einer nahezu reibungsfreien Luftkissenbahn stößt ein Wagen der Masse {m1} kg (Körper 1) mit {v} m/s mit seinem Federpuffer zentral und elastisch auf einen ruhenden Wagen der Masse {m2} kg (Körper 2). Beantworte die folgenden Fragen.")),
        },
        { // a3 hokey diskleri
          vars: { m2: { values: [0.08, 0.1, 0.15] }, v: { values: [3, 6, 9, 12] }, ...D },
          where: W,
          figure: (v, f) => os(f, [A(70, "block", 64, 26, f.n(v.m1) + " kg", vv(f, v.v), 1), A(210, "block", 50, 20, f.n(v.m2) + " kg", "v = 0", 0)], [A(130, "block", 64, 26, f.n(v.m1) + " kg", "u₁ = ?", 1), A(270, "block", 50, 20, f.n(v.m2) + " kg", "u₂ = ?", 1)], "buz"),
          text: X((w) => w("Sürtünmesiz bir buz pistinde {m1} kg kütleli bir disk (cisim 1) {v} m/s hızla, durmakta olan {m2} kg kütleli daha hafif bir diske (cisim 2) merkezî ve esnek olarak çarpıyor. Aşağıdaki soruları cevaplayınız.",
            "On a frictionless ice rink a puck of mass {m1} kg (body 1) moving at {v} m/s hits a lighter stationary puck of mass {m2} kg (body 2) in a central, elastic collision. Answer the questions below.",
            "Auf einer reibungsfreien Eisfläche stößt ein Puck der Masse {m1} kg (Körper 1) mit {v} m/s zentral und elastisch auf einen leichteren ruhenden Puck der Masse {m2} kg (Körper 2). Beantworte die folgenden Fragen.")),
        },
        { // a4 buz kızakları
          vars: { m2: { values: [20, 30, 40] }, v: { values: [3, 6] }, ...D },
          where: W,
          figure: (v, f) => os(f, [A(80, "sled", 66, 28, f.n(v.m1) + " kg", vv(f, v.v), 1), A(230, "sled", 46, 24, f.n(v.m2) + " kg", "v = 0", 0)], [A(130, "sled", 66, 28, f.n(v.m1) + " kg", "u₁ = ?", 1), A(270, "sled", 46, 24, f.n(v.m2) + " kg", "u₂ = ?", 1)], "buz"),
          text: X((w) => w("Buz üzerinde {m1} kg kütleli bir kızak (cisim 1) {v} m/s hızla kayarak, durmakta olan {m2} kg kütleli bir kızağa (cisim 2) lastik tamponlarla esnek biçimde çarpıyor. Sürtünme önemsizdir. Aşağıdaki soruları cevaplayınız.",
            "On ice a sled of mass {m1} kg (body 1) sliding at {v} m/s hits a stationary sled of mass {m2} kg (body 2) with rubber bumpers, and the collision is elastic. Friction is negligible. Answer the questions below.",
            "Auf Eis stößt ein Schlitten der Masse {m1} kg (Körper 1), der mit {v} m/s gleitet, mit Gummipuffern elastisch auf einen ruhenden Schlitten der Masse {m2} kg (Körper 2). Die Reibung ist vernachlässigbar. Beantworte die folgenden Fragen.")),
        },
        { // a5 lastik toplar
          vars: { m2: { values: [0.5, 1, 1.5] }, v: { values: [3, 6, 9] }, ...D },
          where: W,
          figure: (v, f) => os(f, [A(70, "ball", 0, 0, f.n(v.m1) + " kg", vv(f, v.v), 1, 19), A(210, "ball", 0, 0, f.n(v.m2) + " kg", "v = 0", 0, 15)], [A(130, "ball", 0, 0, f.n(v.m1) + " kg", "u₁ = ?", 1, 19), A(270, "ball", 0, 0, f.n(v.m2) + " kg", "u₂ = ?", 1, 15)], "parke"),
          text: X((w) => w("Parke zeminde {m1} kg kütleli büyük bir lastik top (cisim 1) {v} m/s hızla yuvarlanıp, durmakta olan {m2} kg kütleli küçük bir lastik topa (cisim 2) merkezî ve esnek olarak çarpıyor. Yuvarlanma ve sürtünme etkileri önemsenmeyecektir. Aşağıdaki soruları cevaplayınız.",
            "On a parquet floor a large rubber ball of mass {m1} kg (body 1) moving at {v} m/s hits a small stationary rubber ball of mass {m2} kg (body 2) in a central, elastic collision. Ignore rolling and friction effects. Answer the questions below.",
            "Auf einem Parkettboden stößt ein großer Gummiball der Masse {m1} kg (Körper 1) mit {v} m/s zentral und elastisch auf einen kleinen ruhenden Gummiball der Masse {m2} kg (Körper 2). Roll- und Reibungseffekte werden vernachlässigt. Beantworte die folgenden Fragen.")),
        },
      ],
    });
  }
})();
