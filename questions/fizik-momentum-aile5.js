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
  // aynı, ama alt panelde ölçü çizgisi için fazladan yer (ph = 110, toplam 220)
  const os3 = (f, once, sonra, zemin) => f.onceSonra({ W: 340, ph: 110, yz: 92, zemin: zemin || "plain", once, sonra });
  const os2 = (f, once, sonra, zemin) => f.onceSonra({ W: 340, ph: 110, yz: 82, zemin: zemin || "plain", once, sonra });
  // insan figürü + üstünde kütle etiketi (+ hız oku ve etiketi); h boy, yon: 1 sağ, −1 sol, 0 ok yok (kişi/kıyı sahneleri)
  const kk = (f, cx, yb, lab, yon, vlab, h, dir) => { h = h || 40; return f.kisi(cx, yb, h, dir || yon || 1) + (lab ? f.text(cx, yb - h - 6, lab, { halo: true }) : "") +
    (yon ? f.arrow(cx - yon * 17, yb - h - 18, cx + yon * 17, yb - h - 18, "acc", 8) : "") + (yon && vlab ? f.text(cx, yb - h - 29, vlab, { cls: "b", halo: true }) : ""); };
  // kıyı: sağda yüksekçe çimenli şerit (üst panel yz = 82, alt panel yz = 182)
  const kiyi = (f, yz) => f.zemin("cimen", 262, 326, yz - 8) + f.rect(262, yz - 8, 64, 8, "liq2");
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
      celdiriciIsaret: true,   // #42: yuvarlama artığı "0" çeldiricisi alınmaz (yalnız v2)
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

  // ---------- Aile momentum-itisme · orta: TERS soru (durgun sistem, sonuçtan bilinmeyen kütle): m₂ = m₁v₁ / v₂ ----------
  {
    const dec = (e, k) => "abs(" + k + " * (" + e + ") - round(" + k + " * (" + e + "))) < 0.000001";
    const dist = ["m1 * v2 / v1", "m1 * v1", "m1 * (v1 + v2) / v2", "m1 * v1 / (v1 + v2)"];
    // ters sorularda bilinmeyen cisim sabit genişlikte çizilir (kütlesi şekilden okunamaz)
    QB.add({
      id: "fiz12-momentum-itisme-orta", subject: "fizik", topic: "momentum", grade: 12, level: 2,
      aile: "momentum-itisme",
      unit: "kg",
      scenarios: [
        { // k1 buz pistinde patenci arkadaşını itiyor; arkadaşın kütlesi
          vars: { m1: { values: [40, 45, 50, 60] }, m2: { values: [60, 70, 80, 90] }, v1: { values: [2, 3, 4] }, v2: "m1 * v1 / m2" },
          where: "m1 != m2 and " + dec("v2", 10),
          answer: "m2", decimals: 0, unit: "kg", distractors: dist,
          figure: (v, f) => os(f, [], [], "buz").add(kk(f, 150, 82, f.n(v.m1) + " kg", 0, "", 40), kk(f, 190, 82, "m₂ = ?", 0, "", 40, -1), kk(f, 85, 182, f.n(v.m1) + " kg", -1, vv(f, v.v1)), kk(f, 255, 182, "m₂ = ?", 1, vv(f, v.v2))),
          text: X((w) => w("Sürtünmesiz bir buz pistinde durmakta olan {m1} kg kütleli bir patenci, yanındaki arkadaşını iterek zıt yönlere ayrılıyor. Patenci {v1} m/s, arkadaşı ise {v2} m/s hızla uzaklaştığına göre arkadaşının kütlesi kaç kg'dır?",
            "A skater of mass {m1} kg stands at rest on a frictionless ice rink and pushes a friend standing next to them, so that they glide apart in opposite directions. The skater moves at {v1} m/s and the friend at {v2} m/s. What is the friend's mass, in kg?",
            "Ein Eisläufer der Masse {m1} kg steht in Ruhe auf einer reibungsfreien Eisfläche und stößt einen neben ihm stehenden Freund ab, sodass beide in entgegengesetzte Richtungen gleiten. Der Eisläufer bewegt sich mit {v1} m/s, der Freund mit {v2} m/s. Wie groß ist die Masse des Freundes in kg?")),
          steps: X((w) => [
            w("Başlangıçta toplam momentum sıfırdır; iç kuvvetler onu değiştirmez: 0 = m₁v₁ − m₂v₂.", "The total momentum is initially zero and internal forces do not change it: 0 = m₁v₁ − m₂v₂.", "Der Gesamtimpuls ist anfangs null und innere Kräfte ändern ihn nicht: 0 = m₁v₁ − m₂v₂."),
            w("m₂ = m₁v₁ / v₂ = {m1}·{v1} / {v2} = {m2} kg.", "m₂ = m₁v₁ / v₂ = {m1}·{v1} / {v2} = {m2} kg.", "m₂ = m₁v₁ / v₂ = {m1}·{v1} / {v2} = {m2} kg.")]),
        },
        { // k2 hava rayı: ikinci arabanın kütlesi
          vars: { m1: { values: [0.5, 1, 1.5, 2] }, m2: { values: [1, 2, 3, 4] }, v1: { values: [0.8, 1, 1.2, 1.5, 2] }, v2: "m1 * v1 / m2" },
          where: "m1 != m2 and " + dec("v2", 100),
          answer: "m2", decimals: 1, unit: "kg", distractors: dist,
          figure: (v, f) => itFig(f, { tur: "cart", w1: 50, h1: 26, w2: 58, h2: 26, e1: f.n(v.m1) + " kg", e2: "m₂ = ?", a1: vv(f, v.v1), a2: vv(f, v.v2) }),
          text: X((w) => w("Bir öğrenci sürtünmesiz hava rayında durgun duran, aralarında sıkıştırılmış hafif bir yay bulunan iki arabadan {m1} kg olanının kütlesini biliyor. Yay serbest bırakılınca {m1} kg'lık araba {v1} m/s, diğer araba zıt yönde {v2} m/s hıza ulaşıyor. Diğer arabanın kütlesi kaç kg'dır?",
            "A student knows the mass of one of two carts, {m1} kg, resting on a frictionless air track with a compressed light spring between them. When the spring is released, the {m1} kg cart reaches {v1} m/s and the other cart reaches {v2} m/s in the opposite direction. What is the mass of the other cart, in kg?",
            "Eine Schülerin kennt die Masse {m1} kg eines von zwei Wagen, die mit einer dazwischen gespannten leichten Feder auf einer reibungsfreien Luftkissenbahn ruhen. Wird die Feder gelöst, erreicht der {m1}-kg-Wagen {v1} m/s und der andere Wagen {v2} m/s in Gegenrichtung. Wie groß ist die Masse des anderen Wagens in kg?")),
          steps: X((w) => [
            w("Yay iç kuvvettir, sistem durgundu: m₁v₁ = m₂v₂.", "The spring is an internal force and the system started at rest: m₁v₁ = m₂v₂.", "Die Feder ist eine innere Kraft, das System ruhte: m₁v₁ = m₂v₂."),
            w("m₂ = m₁v₁ / v₂ = {m1}·{v1} / {v2} = {m2} kg.", "m₂ = m₁v₁ / v₂ = {m1}·{v1} / {v2} = {m2} kg.", "m₂ = m₁v₁ / v₂ = {m1}·{v1} / {v2} = {m2} kg.")]),
        },
        { // k3 kayıktan kıyıya atlayan çocuk; kayığın kütlesi
          vars: { m1: { values: [40, 45, 50, 60] }, m2: { values: [80, 100, 120, 150] }, v1: { values: [2, 3, 4] }, v2: "m1 * v1 / m2" },
          where: dec("v2", 100),
          answer: "m2", decimals: 0, unit: "kg", distractors: dist,
          figure: (v, f) => os(f, [A(150, "sled", 100, 30, "m₂ = ?", "v = 0", 0)], [A(110, "sled", 90, 30, "m₂ = ?", vv(f, v.v2), -1)], "buz")
            .add(kiyi(f, 82), kiyi(f, 182), kk(f, 190, 52, f.n(v.m1) + " kg"), kk(f, 300, 174, f.n(v.m1) + " kg", 1, vv(f, v.v1))),
          text: X((w) => w("Göldeki durgun bir kayığın başında duran {m1} kg kütleli çocuk, kıyıya doğru yatay olarak {v1} m/s hızla atlıyor ve kayık zıt yönde {v2} m/s hızla geri gidiyor. Suyun direnci önemsenmediğine göre kayığın kütlesi kaç kg'dır?",
            "A child of mass {m1} kg standing at the bow of a boat at rest on a lake jumps horizontally towards the shore at {v1} m/s, and the boat moves back at {v2} m/s in the opposite direction. Neglecting water resistance, what is the mass of the boat, in kg?",
            "Ein Kind der Masse {m1} kg steht am Bug eines ruhenden Bootes auf einem See und springt waagerecht mit {v1} m/s zum Ufer; das Boot fährt mit {v2} m/s in Gegenrichtung zurück. Wie groß ist die Masse des Bootes in kg, wenn der Wasserwiderstand vernachlässigt wird?")),
          steps: X((w) => [
            w("Çocuk + kayık sistemi başlangıçta durgundur: 0 = m_çocuk·v₁ − m_kayık·v₂.", "The child + boat system starts at rest: 0 = m_child·v₁ − m_boat·v₂.", "Das System Kind + Boot ruht anfangs: 0 = m_Kind·v₁ − m_Boot·v₂."),
            w("m_kayık = {m1}·{v1} / {v2} = {m2} kg.", "m_boat = {m1}·{v1} / {v2} = {m2} kg.", "m_Boot = {m1}·{v1} / {v2} = {m2} kg.")]),
        },
        { // k4 kaykaydaki çocuk topu fırlatıyor; topun kütlesi
          vars: { m1: { values: [2, 3, 4, 5] }, m2: { values: [40, 45, 50, 60] }, v1: { values: [5, 6, 8, 10] }, v2: "m1 * v1 / m2" },
          where: dec("v2", 100),
          answer: "m1", decimals: 0, unit: "kg", distractors: ["m2 * v2 / v1 + 1", "m2 * v1 / v2", "m2 * v2", "m2 * v2 / (v1 + v2)"],
          figure: (v, f) => os(f, [A(170, "block", 130, 44, f.t({ tr: "çocuk + kaykay + top", en: "child + skateboard + ball", de: "Kind + Skateboard + Ball" }), "v = 0", 0)], [A(85, "block", 50, 44, f.n(v.m2) + " kg", vv(f, v.v2), -1), A(255, "ball", 0, 0, "?", vv(f, v.v1), 1, 16)], "beton"),
          text: X((w) => w("Düz bir zeminde, kaykayın üzerinde durgun duran bir çocuk (kaykayla birlikte {m2} kg, top hariç) elindeki ağır topu yatay olarak ileri doğru {v1} m/s hızla fırlatıyor ve kendisi kaykayla birlikte geri yönde {v2} m/s hızla kayıyor. Sürtünme önemsiz olduğuna göre topun kütlesi kaç kg'dır?",
            "A child standing at rest on a skateboard on level ground (child and skateboard together {m2} kg, ball excluded) throws a heavy ball horizontally forward at {v1} m/s and rolls backwards with the skateboard at {v2} m/s. Friction is negligible. What is the mass of the ball, in kg?",
            "Ein Kind steht in Ruhe auf einem Skateboard auf ebenem Boden (Kind und Skateboard zusammen {m2} kg, ohne Ball), wirft einen schweren Ball waagerecht nach vorn mit {v1} m/s und rollt mit dem Skateboard mit {v2} m/s rückwärts. Die Reibung ist vernachlässigbar. Wie groß ist die Masse des Balls in kg?")),
          steps: X((w) => [
            w("Başta her şey durgundu: 0 = m_top·v₁ − m_çocuk·v₂.", "Everything started at rest: 0 = m_ball·v₁ − m_child·v₂.", "Anfangs ruhte alles: 0 = m_Ball·v₁ − m_Kind·v₂."),
            w("m_top = m_çocuk·v₂ / v₁ = {m2}·{v2} / {v1} = {m1} kg.", "m_ball = m_child·v₂ / v₁ = {m2}·{v2} / {v1} = {m1} kg.", "m_Ball = m_Kind·v₂ / v₁ = {m2}·{v2} / {v1} = {m1} kg.")]),
        },
        { // k5 oluktaki iki çelik bilye BİRLİKTE hareket ederken yay açılır (toplam momentum sıfır DEĞİL); bilinmeyen kütle
          vars: { m1: { values: [20, 30, 40, 50] }, m2: { values: [40, 60, 80, 100] }, V: { values: [0.5, 1, 1.5, 2] }, v2: "(m1 + m2) * V / m2" },
          where: "m1 != m2 and " + dec("v2", 100),
          answer: "m2", decimals: 0, unit: "g", distractors: ["m1 * V / v2", "m1 * (v2 - V) / V", "m1 * v2 / V", "m1 * V / (v2 + V)"],
          figure: (v, f) => { const r1 = 14 + v.m1 / 15; return os(f, [A(170 - r1, "ball", 0, 0, f.n(v.m1) + " g", vv(f, v.V), 1, r1), A(170 + 18, "ball", 0, 0, "?", "", 1, 18)], [A(85, "ball", 0, 0, f.n(v.m1) + " g", "v = 0", 0, r1), A(255, "ball", 0, 0, "?", vv(f, v.v2), 1, 18)]); },
          text: X((w) => w("Düzgün bir olukta, aralarına çok hafif bir yay sıkıştırılıp iple bağlanmış iki çelik bilye {V} m/s ortak hızla ilerliyor; bilyelerden birinin kütlesi {m1} g'dır. İp kopunca yay açılıyor; {m1} g'lık bilye duruyor, diğer bilye aynı yönde {v2} m/s hızla yoluna devam ediyor. Diğer bilyenin kütlesi kaç g'dır? (Sürtünme önemsizdir.)",
            "On a smooth track two steel balls with a very light compressed spring between them, held by a thread, move together at {V} m/s; the mass of one ball is {m1} g. When the thread snaps the spring expands: the {m1} g ball stops and the other ball continues in the same direction at {v2} m/s. What is the mass of the other ball, in g? (Friction is negligible.)",
            "Auf einer glatten Rinne bewegen sich zwei durch einen Faden gehaltene Stahlkugeln mit einer dazwischen gespannten sehr leichten Feder gemeinsam mit {V} m/s; die Masse einer Kugel beträgt {m1} g. Reißt der Faden, entspannt sich die Feder: Die {m1}-g-Kugel bleibt stehen und die andere Kugel bewegt sich in gleicher Richtung mit {v2} m/s weiter. Wie groß ist die Masse der anderen Kugel in g? (Reibung ist vernachlässigbar.)")),
          steps: X((w) => [
            w("Yay iç kuvvettir; toplam momentum korunur (başta sıfır değil, bilyeler birlikte gidiyor): (m₁ + m₂)·V = 0 + m₂v₂.", "The spring is an internal force, so the total momentum is conserved (not zero at the start, the balls move together): (m₁ + m₂)·V = 0 + m₂v₂.", "Die Feder ist eine innere Kraft, der Gesamtimpuls bleibt erhalten (anfangs nicht null, die Kugeln bewegen sich gemeinsam): (m₁ + m₂)·V = 0 + m₂v₂."),
            w("m₂(v₂ − V) = m₁V ⇒ m₂ = m₁V / (v₂ − V) = {m1}·{V} / ({v2} − {V}) = {m2} g.", "m₂(v₂ − V) = m₁V ⇒ m₂ = m₁V / (v₂ − V) = {m1}·{V} / ({v2} − {V}) = {m2} g.", "m₂(v₂ − V) = m₁V ⇒ m₂ = m₁V / (v₂ − V) = {m1}·{V} / ({v2} − {V}) = {m2} g.")]),
        },
      ],
    });
  }

  // ---------- Aile momentum-itisme · zor: iki adım (itişme + ikinci durum: sürtünme / rampa / ikinci atlayış / düzgün hareket / yatay atış) ----------
  {
    const dec = (e, k) => "abs(" + k + " * (" + e + ") - round(" + k + " * (" + e + "))) < 0.000001";
    const pr = (f, x) => f.n(Math.round(x * 100) / 100);
    QB.add({
      id: "fiz12-momentum-itisme-zor", subject: "fizik", topic: "momentum", grade: 12, level: 3,
      aile: "momentum-itisme",
      unit: "m",
      scenarios: [
        { // k1 buz pistinde patenciler ayrılır; ağır patenci kaba şeritte durana dek kayar
          vars: { m1: { values: [40, 45, 50, 60] }, m2: { values: [70, 80, 90] }, v1: { values: [2, 3, 4, 5] }, mu: { values: [0.05, 0.1, 0.2] }, u: "m1 * v1 / m2", d: "u * u / (20 * mu)" },
          where: dec("u", 10) + " and " + dec("d", 100) + " and d >= 0.2 and d <= 30",
          answer: "d", decimals: 2, unit: "m", distractors: ["u * u / (10 * mu)", "v1 * v1 / (20 * mu)", "u / (10 * mu)", "m1 * v1 * v1 / (m2 * 20 * mu)"],
          figure: (v, f) => {
            const s = os(f, [A(170 - 24, "block", 48, 44, f.n(v.m1) + " kg", "v = 0", 0), A(170 + 28, "block", 56, 44, f.n(v.m2) + " kg", "", 0)],
              [A(85, "block", 48, 44, f.n(v.m1) + " kg", vv(f, v.v1), -1), A(195, "block", 56, 44, f.n(v.m2) + " kg", "", 1)], "buz");
            return s.add(f.zemin("beton", 252, 326, 182), f.text(289, 165, "μ = " + f.n(v.mu), { halo: true }), f.dimH(252, 322, 150, "d = ?", false, true));
          },
          text: X((w) => w("Sürtünmesiz bir buz pistinde durmakta olan {m1} kg ve {m2} kg kütleli iki patenci birbirini iterek zıt yönlere ayrılıyor; hafif patenci {v1} m/s hızla uzaklaşıyor. Ağır patenci buzda sabit hızla ilerleyip pistin sonundaki kaba bir şeride (kinetik sürtünme katsayısı μ = {mu}) giriyor ve orada durana kadar kayıyor. Şeridin girişinden itibaren kaç m kayar? (g = 10 m/s²)",
            "Two skaters of mass {m1} kg and {m2} kg stand at rest on a frictionless ice rink and push each other apart in opposite directions; the lighter skater moves away at {v1} m/s. The heavier skater glides at constant speed over the ice and enters a rough strip at the end of the rink (kinetic friction coefficient μ = {mu}), where they slide to a stop. How far from the start of the strip do they slide? (g = 10 m/s²)",
            "Zwei Eisläufer der Massen {m1} kg und {m2} kg stehen auf einer reibungsfreien Eisfläche in Ruhe und stoßen sich voneinander ab; der leichtere Läufer entfernt sich mit {v1} m/s. Der schwerere Läufer gleitet mit konstanter Geschwindigkeit über das Eis in einen rauen Streifen am Ende der Bahn (Gleitreibungszahl μ = {mu}) und rutscht dort bis zum Stillstand. Wie weit rutscht er ab dem Beginn des Streifens? (g = 10 m/s²)")),
          steps: X((w) => [
            w("1. adım (itişme): toplam momentum sıfır, m₁v₁ = m₂v₂ ⇒ v₂ = {m1}·{v1} / {m2} = {=m1*v1/m2:2} m/s.", "Step 1 (pushing apart): total momentum is zero, m₁v₁ = m₂v₂ ⇒ v₂ = {m1}·{v1} / {m2} = {=m1*v1/m2:2} m/s.", "Schritt 1 (Abstoßen): Gesamtimpuls null, m₁v₁ = m₂v₂ ⇒ v₂ = {m1}·{v1} / {m2} = {=m1*v1/m2:2} m/s."),
            w("2. adım (kaba şerit): sürtünme kuvveti μmg yavaşlatır, a = μg; v₂² = 2μg·d ⇒ d = v₂² / (2μg) = {=(m1*v1/m2)^2/(20*mu):2} m.", "Step 2 (rough strip): friction μmg decelerates, a = μg; v₂² = 2μg·d ⇒ d = v₂² / (2μg) = {=(m1*v1/m2)^2/(20*mu):2} m.", "Schritt 2 (rauer Streifen): Reibung μmg bremst, a = μg; v₂² = 2μg·d ⇒ d = v₂² / (2μg) = {=(m1*v1/m2)^2/(20*mu):2} m.")]),
        },
        { // k2 hava rayı: yayla ayrılan hafif araba sürtünmesiz rampaya çıkar
          vars: { m1: { values: [0.5, 1, 1.5, 2] }, m2: { values: [2, 3, 4] }, v2: { values: [0.4, 0.5, 0.6, 0.8, 1] }, u: "m2 * v2 / m1", h: "u * u / 20" },
          where: "m1 < m2 and " + dec("u", 100) + " and " + dec("h", 1000) + " and u <= 4 and h >= 0.05",
          answer: "h", decimals: 2, unit: "m", distractors: ["u * u / 10", "v2 * v2 / 20", "u / 20", "m2 * v2 * v2 / (20 * m1)"],
          figure: (v, f) => {
            const s = os(f, [A(170 - 25, "cart", 50, 26, f.n(v.m2) + " kg", "v = 0", 0), A(170 + 25, "cart", 44, 26, f.n(v.m1) + " kg", "", 0)],
              [A(60, "cart", 50, 26, f.n(v.m2) + " kg", vv(f, v.v2), -1), A(150, "cart", 44, 26, f.n(v.m1) + " kg", "", 1)]);
            return s.add(f.poly([[206, 182], [292, 148], [292, 182]]), f.dashed(292, 148, 306, 148), f.dimV(300, 148, 182, "h = ?", false, true));
          },
          text: X((w) => w("Sürtünmesiz bir hava rayında durgun hâldeki {m2} kg ve {m1} kg kütleli iki araba, aralarına sıkıştırılmış hafif bir yayın serbest bırakılmasıyla zıt yönlere fırlıyor; ağır araba {v2} m/s hıza ulaşıyor. Hafif araba daha sonra rayın ucundaki sürtünmesiz bir rampaya tırmanıyor. Hafif araba rampada anlık durana kadar kaç m yükselir? (g = 10 m/s²)",
            "Two carts of mass {m2} kg and {m1} kg rest on a frictionless air track with a compressed light spring between them. When the spring is released they shoot off in opposite directions and the heavier cart reaches {v2} m/s. The lighter cart then climbs a frictionless ramp at the end of the track. What height does the lighter cart reach before it momentarily stops, in m? (g = 10 m/s²)",
            "Zwei Wagen der Massen {m2} kg und {m1} kg ruhen auf einer reibungsfreien Luftkissenbahn, dazwischen eine gespannte leichte Feder. Wird die Feder gelöst, schnellen sie in entgegengesetzte Richtungen und der schwerere Wagen erreicht {v2} m/s. Der leichtere Wagen fährt dann eine reibungsfreie Rampe am Ende der Bahn hinauf. Welche Höhe erreicht der leichtere Wagen, bis er kurz stillsteht, in m? (g = 10 m/s²)")),
          steps: X((w) => [
            w("1. adım (itişme): m₂v₂ = m₁v₁ ⇒ hafif aracın hızı v₁ = {m2}·{v2} / {m1} = {=m2*v2/m1:2} m/s.", "Step 1 (pushing apart): m₂v₂ = m₁v₁ ⇒ speed of the lighter cart v₁ = {m2}·{v2} / {m1} = {=m2*v2/m1:2} m/s.", "Schritt 1 (Abstoßen): m₂v₂ = m₁v₁ ⇒ Geschwindigkeit des leichteren Wagens v₁ = {m2}·{v2} / {m1} = {=m2*v2/m1:2} m/s."),
            w("2. adım (rampa): enerji korunumu ½m₁v₁² = m₁gh ⇒ h = v₁² / (2g) = {=(m2*v2/m1)^2/20:2} m.", "Step 2 (ramp): energy conservation ½m₁v₁² = m₁gh ⇒ h = v₁² / (2g) = {=(m2*v2/m1)^2/20:2} m.", "Schritt 2 (Rampe): Energieerhaltung ½m₁v₁² = m₁gh ⇒ h = v₁² / (2g) = {=(m2*v2/m1)^2/20:2} m.")]),
        },
        { // k3 kayıktaki iki çocuk art arda atlar; her atlayışta hız KAYIĞA göre verilir (gerçek iki adım)
          vars: { M: { values: [60, 75, 90, 105, 120, 135, 150, 165, 180] }, mc: { values: [20, 25, 30, 35, 40, 45, 50, 55, 60] }, u: { values: [1, 1.5, 2, 2.5, 3, 4] }, a: "mc * u * (1 / (M + 2 * mc) + 1 / (M + mc))" },
          where: "M >= 2 * mc and a <= 2.5 and " + dec("a", 100),
          answer: "a", decimals: 2, unit: "m/s", distractors: ["2 * mc * u / (M + 2 * mc)", "2 * mc * u / M", "mc * u / (M + 2 * mc)", "mc * u / (M + mc)"],
          figure: (v, f) => {
            const s = os(f, [A(150, "sled", 120, 30, f.n(v.M) + " kg", "v = 0", 0)], [A(105, "sled", 120, 30, f.n(v.M) + " kg", "v' = ?", -1)], "buz");
            return s.add(kiyi(f, 82), kiyi(f, 182), kk(f, 120, 52, f.n(v.mc) + " kg"), kk(f, 180, 52, f.n(v.mc) + " kg"),
              kk(f, 278, 174, f.n(v.mc) + " kg"), kk(f, 318, 174, f.n(v.mc) + " kg"),
              f.text(78, 110, f.t({ tr: "her atlayışta kayığa göre u = ", en: "each jump: u = ", de: "jeder Sprung: u = " }) + f.n(v.u) + f.t({ tr: " m/s", en: " m/s relative to the boat", de: " m/s relativ zum Boot" }), { a: "start", cls: "mut", halo: true }));
          },
          text: X((w) => w("Gölde durgun hâldeki {M} kg'lık bir kayığın üzerinde, {mc} kg'lık iki çocuk durmaktadır. Çocuklar sırayla, önce biri sonra diğeri, kıyıya doğru yatay olarak atlıyor; her atlayışta çocuk, atlama anındaki kayığa göre {u} m/s hızla ayrılıyor. Suyun direnci önemsenmediğine göre iki çocuk da atladıktan sonra kayığın kıyıya göre hızı kaç m/s'dir?",
            "On a lake, two children of {mc} kg each stand on a {M} kg boat at rest. One after the other they jump horizontally towards the shore; in each jump the child leaves at {u} m/s relative to the boat at the moment of the jump. Neglecting water resistance, what is the speed of the boat relative to the shore after both children have jumped, in m/s?",
            "Auf einem See stehen zwei Kinder von je {mc} kg auf einem ruhenden Boot von {M} kg. Nacheinander springen sie waagerecht zum Ufer; bei jedem Sprung verlässt das Kind das Boot mit {u} m/s relativ zum Boot im Moment des Sprungs. Wie groß ist die Geschwindigkeit des Bootes relativ zum Ufer in m/s, nachdem beide Kinder gesprungen sind, wenn der Wasserwiderstand vernachlässigt wird?")),
          steps: X((w) => [
            w("1. atlayış (sistem durgun; atlayan çocuk kayığa göre u, kayık + öteki çocuk V₁): 0 = (M + m_ç)·V₁ + m_ç·(V₁ + u) ⇒ V₁ = −m_ç·u / (M + 2m_ç) = −{=mc*u/(M+2*mc):3} m/s.", "1st jump (system at rest; the jumper moves at u relative to the boat, boat + other child at V₁): 0 = (M + m_c)·V₁ + m_c·(V₁ + u) ⇒ V₁ = −m_c·u / (M + 2m_c) = −{=mc*u/(M+2*mc):3} m/s.", "1. Sprung (System ruht; der Springer hat u relativ zum Boot, Boot + anderes Kind V₁): 0 = (M + m_K)·V₁ + m_K·(V₁ + u) ⇒ V₁ = −m_K·u / (M + 2m_K) = −{=mc*u/(M+2*mc):3} m/s."),
            w("2. atlayış (kayık artık V₁ hızında): (M + m_ç)·V₁ = M·V₂ + m_ç·(V₂ + u) ⇒ V₂ = V₁ − m_ç·u / (M + m_ç); |V₂| = {=mc*u*(1/(M+2*mc)+1/(M+mc)):2} m/s.", "2nd jump (boat now at V₁): (M + m_c)·V₁ = M·V₂ + m_c·(V₂ + u) ⇒ V₂ = V₁ − m_c·u / (M + m_c); |V₂| = {=mc*u*(1/(M+2*mc)+1/(M+mc)):2} m/s.", "2. Sprung (Boot nun mit V₁): (M + m_K)·V₁ = M·V₂ + m_K·(V₂ + u) ⇒ V₂ = V₁ − m_K·u / (M + m_K); |V₂| = {=mc*u*(1/(M+2*mc)+1/(M+mc)):2} m/s.")]),
        },
        { // k4 buzdaki kızaklar yayla ayrılır; t saniye sonra aralarındaki uzaklık
          vars: { m1: { values: [20, 30, 40] }, m2: { values: [50, 60, 80] }, v1: { values: [2, 3, 4, 5] }, t: { values: [2, 3, 4, 5] }, u: "m1 * v1 / m2", d: "(v1 + u) * t" },
          where: dec("u", 100) + " and " + dec("d", 100),
          answer: "d", decimals: 2, unit: "m", distractors: ["v1 * t", "(v1 - u) * t", "u * t", "(v1 + u) * t / 2"],
          figure: (v, f) => {
            const w1 = 30 + v.m1 * 0.6, w2 = 30 + v.m2 * 0.6;
            const s = os(f, [A(170 - w1 / 2, "sled", w1, 30, f.n(v.m1) + " kg", "v = 0", 0), A(170 + w2 / 2, "sled", w2, 30, f.n(v.m2) + " kg", "", 0)],
              [A(62, "sled", w1, 30, f.n(v.m1) + " kg", vv(f, v.v1), -1), A(262, "sled", w2, 30, f.n(v.m2) + " kg", "", 1)], "buz");
            return s.add(f.dimH(62 + w1 / 2 + 2, 262 - w2 / 2 - 2, 170, "d = ?", false, true), f.text(332, 110, "t = " + f.n(v.t) + " s", { a: "end", cls: "mut", halo: true }));
          },
          text: X((w) => w("Buz üzerinde durgun hâldeki {m1} kg ve {m2} kg kütleli iki kızağın arasına sıkıştırılmış bir yay vardır. Yay serbest bırakılınca kızaklar zıt yönlere kayıyor ve hafif kızak {v1} m/s hıza ulaşıyor. Sürtünme önemsiz olduğuna göre kızaklar ayrıldıktan {t} s sonra aralarındaki uzaklık kaç m olur?",
            "Two sleds of mass {m1} kg and {m2} kg rest on ice with a compressed spring between them. When the spring is released the sleds slide off in opposite directions and the lighter sled reaches {v1} m/s. Friction is negligible. How far apart are the sleds {t} s after they separate, in m?",
            "Zwei Schlitten der Massen {m1} kg und {m2} kg ruhen auf Eis, dazwischen eine gespannte Feder. Wird die Feder gelöst, gleiten die Schlitten in entgegengesetzte Richtungen und der leichtere Schlitten erreicht {v1} m/s. Die Reibung ist vernachlässigbar. Wie weit sind die Schlitten {t} s nach der Trennung voneinander entfernt, in m?")),
          steps: X((w) => [
            w("1. adım (itişme): m₁v₁ = m₂v₂ ⇒ v₂ = {m1}·{v1} / {m2} = {=m1*v1/m2:2} m/s.", "Step 1 (pushing apart): m₁v₁ = m₂v₂ ⇒ v₂ = {m1}·{v1} / {m2} = {=m1*v1/m2:2} m/s.", "Schritt 1 (Abstoßen): m₁v₁ = m₂v₂ ⇒ v₂ = {m1}·{v1} / {m2} = {=m1*v1/m2:2} m/s."),
            w("2. adım (düzgün hareket): zıt yönde ayrıldıkları için hızlar toplanır: d = (v₁ + v₂)·t = ({v1} + {=m1*v1/m2:2})·{t} = {=(v1+m1*v1/m2)*t:2} m.", "Step 2 (uniform motion): they move in opposite directions, so the speeds add: d = (v₁ + v₂)·t = ({v1} + {=m1*v1/m2:2})·{t} = {=(v1+m1*v1/m2)*t:2} m.", "Schritt 2 (gleichförmige Bewegung): Sie bewegen sich in entgegengesetzte Richtungen, die Geschwindigkeiten addieren sich: d = (v₁ + v₂)·t = ({v1} + {=m1*v1/m2:2})·{t} = {=(v1+m1*v1/m2)*t:2} m.")]),
        },
        { // k5 masa üstündeki bilyeler ayrılır; ağır bilye masa kenarından yatay atılır
          vars: { m1: { values: [20, 30, 40, 50] }, m2: { values: [50, 60, 80, 100] }, v1: { values: [1, 1.5, 2, 2.5] }, T: { values: [0.2, 0.3, 0.4] }, h: "5 * T * T", u: "m1 * v1 / m2", x: "u * T" },
          where: "m1 < m2 and " + dec("u", 100) + " and " + dec("x", 100) + " and x >= 0.2",
          answer: "x", decimals: 2, unit: "m", distractors: ["v1 * T", "u * T / 2", "u * T * 1.41", "m1 * v1 * T / (m1 + m2)"],
          figure: (v, f) => {
            const hm = Math.round(5 * v.T * v.T * 100) / 100, K = 50, r1 = 12 + v.m1 / 15, r2 = 12 + v.m2 / 15, xe = 262, xl = xe + K * v.x;
            const dy = Math.max(0, Math.floor(190 - K * hm - 2 * Math.max(r1, r2) - 50)), fl = 190 - dy, yT = fl - K * hm;
            const s = f.svg(340, fl + 30);
            const yc = yT - r2, yl = fl - r2, par = [];
            for (let i = 0; i <= 20; i++) { const q = i / 20; par.push([xe + (xl - xe) * q, yc + (yl - yc) * q * q]); }
            s.add(f.zemin("plain", 14, 326, fl), f.rect(80, yT, xe - 80, 6), f.line(88, yT + 6, 88, fl), f.line(254, yT + 6, 254, fl),
              f.circle(xl, yl, r2, "dash"), f.polyline(par, "dash"),
              f.circle(140, yT - r1, r1, "obj"), f.text(140, yT - r1, f.n(v.m1) + " g", { size: 10, halo: true }),
              f.circle(202, yT - r2, r2, "obj"), f.text(202, yT - r2, f.n(v.m2) + " g", { size: 10, halo: true }),
              f.arrow(140 + 17, yT - 2 * r1 - 14, 140 - 17, yT - 2 * r1 - 14, "acc", 8), f.text(140, yT - 2 * r1 - 25, vv(f, v.v1), { cls: "b", halo: true }),
              f.arrow(202 - 17, yT - 2 * r2 - 14, 202 + 17, yT - 2 * r2 - 14, "acc", 8),
              f.dimV(72, yT, fl, "h = " + f.n(hm) + " m", true, true),
              f.dashed(xe, yT + 6, xe, fl + 13), f.dashed(xl, fl, xl, fl + 13), f.dimH(xe, xl, fl + 13, "x = ?", true, true));
            return s;
          },
          text: X((w) => w("Yüksekliği h olan düzgün bir masanın üzerinde, aralarına sıkıştırılmış çok hafif bir yay bulunan {m1} g ve {m2} g kütleli iki çelik bilye durgun hâldedir (masa yüksekliği şekilde verilmiştir). Yay serbest bırakılınca {m1} g'lık bilye sola doğru {v1} m/s hızla fırlıyor; {m2} g'lık bilye ise sağa doğru yuvarlanıp masanın kenarından yatay olarak atılıyor ve yere düşüyor. Bilye masanın kenarından kaç m öteye düşer? (Sürtünme ve hava direnci önemsizdir, g = 10 m/s².)",
            "On a smooth table of height h, two steel balls of mass {m1} g and {m2} g with a very light compressed spring between them rest at rest (the table height is given in the figure). When the spring is released, the {m1} g ball shoots off to the left at {v1} m/s; the {m2} g ball rolls to the right and leaves the table edge horizontally, falling to the floor. How far beyond the table edge does the ball land, in m? (Friction and air resistance are negligible, g = 10 m/s².)",
            "Auf einem glatten Tisch der Höhe h ruhen zwei Stahlkugeln der Massen {m1} g und {m2} g mit einer dazwischen gespannten sehr leichten Feder (die Tischhöhe steht in der Abbildung). Wird die Feder gelöst, schießt die {m1}-g-Kugel mit {v1} m/s nach links davon; die {m2}-g-Kugel rollt nach rechts, verlässt die Tischkante waagerecht und fällt zu Boden. Wie weit hinter der Tischkante landet die Kugel, in m? (Reibung und Luftwiderstand sind vernachlässigbar, g = 10 m/s².)")),
          steps: X((w) => [
            w("1. adım (itişme): m₁v₁ = m₂v₂ ⇒ v₂ = {m1}·{v1} / {m2} = {=m1*v1/m2:2} m/s.", "Step 1 (pushing apart): m₁v₁ = m₂v₂ ⇒ v₂ = {m1}·{v1} / {m2} = {=m1*v1/m2:2} m/s.", "Schritt 1 (Abstoßen): m₁v₁ = m₂v₂ ⇒ v₂ = {m1}·{v1} / {m2} = {=m1*v1/m2:2} m/s."),
            w("2. adım (yatay atış): düşme süresi t = √(2h/g) = {T} s (h = {=5*T*T:2} m); x = v₂·t = {=m1*v1/m2:2}·{T} = {=m1*v1/m2*T:2} m.", "Step 2 (horizontal projectile): fall time t = √(2h/g) = {T} s (h = {=5*T*T:2} m); x = v₂·t = {=m1*v1/m2:2}·{T} = {=m1*v1/m2*T:2} m.", "Schritt 2 (waagerechter Wurf): Fallzeit t = √(2h/g) = {T} s (h = {=5*T*T:2} m); x = v₂·t = {=m1*v1/m2:2}·{T} = {=m1*v1/m2*T:2} m.")]),
        },
      ],
    });
  }

  // ---------- Aile momentum-yapisma-hareketli · orta: TERS soru (çarpışma sonrası ortak hız bilinir, başlangıçtan biri bilinmez) ----------
  {
    const dec = (e, k) => "abs(" + k + " * (" + e + ") - round(" + k + " * (" + e + "))) < 0.000001";
    // yapışma sahnesi (yapFig gibi); sv: sonra panelindeki ortak hız etiketi
    const yap2 = (f, g) => {
      const w = g.w, h = g.h, cx = g.zit ? 170 : 215;
      return os(f, [A(g.zit ? 70 : 60, g.tur, w, h, g.e1, g.a1, 1, g.r), A(g.zit ? 270 : 170, g.tur, w, h, g.e2, g.a2, g.zit ? -1 : 1, g.r)],
        [A(cx - w / 2, g.tur, w, h, g.e1, g.sv, 1, g.r), A(cx + w / 2, g.tur, w, h, g.e2, "", 1, g.r)], g.zemin);
    };
    const vf2 = (f, v) => "v' = " + f.n(Math.round(v.vf * 100) / 100) + " m/s";
    QB.add({
      id: "fiz12-momentum-yapisma-hareketli-orta", subject: "fizik", topic: "momentum", grade: 12, level: 2,
      aile: "momentum-yapisma-hareketli",
      celdiriciIsaret: true,
      unit: "m/s",
      scenarios: [
        { // k1 hava rayı, zıt yön; ilk arabanın hızı bilinmiyor
          vars: { m1: { values: [0.5, 1, 1.5, 2] }, m2: { values: [0.5, 1, 1.5, 2] }, v1: { values: [1, 1.5, 2, 2.5, 3] }, v2: { values: [0.5, 1, 1.5] }, vf: "(m1 * v1 - m2 * v2) / (m1 + m2)" },
          where: "m1 != m2 and vf > 0.05 and " + dec("vf", 100),
          answer: "v1", decimals: 1, unit: "m/s",
          distractors: ["(m1 + m2) * vf / m1", "(m1 * vf + m2 * v2) / m1", "vf + v2", "((m1 + m2) * vf + m2 * v2) / m2"],
          figure: (v, f) => yap2(f, { tur: "cart", w: 50, h: 26, e1: f.n(v.m1) + " kg", e2: f.n(v.m2) + " kg", a1: "v₁ = ?", a2: vv(f, v.v2), zit: true, sv: vf2(f, v) }),
          text: X((w) => w("Sürtünmesi önemsiz bir hava rayında {m1} kg kütleli bir araba sağa doğru, {m2} kg kütleli ikinci bir araba ise {v2} m/s hızla sola giderken karşılıklı çarpışıp birbirine yapışıyor. Yapışık arabalar çarpışmadan hemen sonra sağa doğru {=vf:2} m/s hızla gittiğine göre birinci arabanın çarpışmadan önceki hızı kaç m/s'dir?",
            "On a nearly frictionless air track, a cart of mass {m1} kg moves to the right and a second cart of mass {m2} kg moves to the left at {v2} m/s. They collide head-on and stick together. The joined carts move to the right at {=vf:2} m/s just after the collision. What was the speed of the first cart before the collision, in m/s?",
            "Auf einer nahezu reibungsfreien Luftkissenbahn fährt ein Wagen der Masse {m1} kg nach rechts und ein zweiter Wagen der Masse {m2} kg mit {v2} m/s nach links. Sie stoßen frontal zusammen und haften aneinander. Die verbundenen Wagen bewegen sich unmittelbar nach dem Stoß mit {=vf:2} m/s nach rechts. Wie groß war die Geschwindigkeit des ersten Wagens vor dem Stoß in m/s?")),
          steps: X((w) => [
            w("Momentum korunumu (sağ +): m₁v₁ − m₂v₂ = (m₁ + m₂)·v'.", "Momentum conservation (right is +): m₁v₁ − m₂v₂ = (m₁ + m₂)·v'.", "Impulserhaltung (rechts +): m₁v₁ − m₂v₂ = (m₁ + m₂)·v'."),
            w("v₁ = ((m₁ + m₂)·v' + m₂v₂) / m₁ = (({m1} + {m2})·{=vf:2} + {m2}·{v2}) / {m1} = {v1} m/s.", "v₁ = ((m₁ + m₂)·v' + m₂v₂) / m₁ = (({m1} + {m2})·{=vf:2} + {m2}·{v2}) / {m1} = {v1} m/s.", "v₁ = ((m₁ + m₂)·v' + m₂v₂) / m₁ = (({m1} + {m2})·{=vf:2} + {m2}·{v2}) / {m1} = {v1} m/s.")]),
        },
        { // k2 buzda iki hokey diski, aynı yön; öndeki diskin hızı bilinmiyor
          vars: { m1: { values: [0.1, 0.2, 0.3, 0.4] }, m2: { values: [0.1, 0.2, 0.3, 0.4] }, v1: { values: [4, 6, 8, 10] }, v2: { values: [1, 2, 3] }, vf: "(m1 * v1 + m2 * v2) / (m1 + m2)" },
          where: dec("vf", 100),
          answer: "v2", decimals: 0, unit: "m/s",
          distractors: ["(m1 + m2) * vf / m2", "((m1 + m2) * vf + m1 * v1) / m2", "v1 - vf", "(v1 + vf) / 2"],
          figure: (v, f) => yap2(f, { tur: "block", w: 58, h: 24, e1: f.n(v.m1) + " kg", e2: f.n(v.m2) + " kg", a1: vv(f, v.v1), a2: "v₂ = ?", zit: false, zemin: "buz", sv: vf2(f, v) }),
          text: X((w) => w("Sürtünmesiz buz pistinde {m1} kg kütleli bir hokey diski {v1} m/s hızla, aynı yönde giden {m2} kg kütleli ikinci bir diske arkadan çarpıyor ve ona yapışıyor. Birleşen diskler çarpışmadan hemen sonra {=vf:2} m/s hızla gittiğine göre ikinci diskin çarpışmadan önceki hızı kaç m/s'dir?",
            "On a frictionless ice rink, a hockey puck of mass {m1} kg moving at {v1} m/s hits from behind a second puck of mass {m2} kg moving in the same direction, and sticks to it. The joined pucks move at {=vf:2} m/s just after the collision. What was the speed of the second puck before the collision, in m/s?",
            "Auf einer reibungsfreien Eisfläche trifft ein Eishockey-Puck der Masse {m1} kg mit {v1} m/s von hinten auf einen zweiten Puck der Masse {m2} kg, der sich in gleicher Richtung bewegt, und bleibt an ihm haften. Die verbundenen Pucks bewegen sich unmittelbar nach dem Stoß mit {=vf:2} m/s. Wie groß war die Geschwindigkeit des zweiten Pucks vor dem Stoß in m/s?")),
          steps: X((w) => [
            w("Aynı yönde gittikleri için momentumlar toplanır: m₁v₁ + m₂v₂ = (m₁ + m₂)·v'.", "They move the same way, so the momenta add: m₁v₁ + m₂v₂ = (m₁ + m₂)·v'.", "Sie bewegen sich gleichsinnig, die Impulse addieren sich: m₁v₁ + m₂v₂ = (m₁ + m₂)·v'."),
            w("v₂ = ((m₁ + m₂)·v' − m₁v₁) / m₂ = (({m1} + {m2})·{=vf:2} − {m1}·{v1}) / {m2} = {v2} m/s.", "v₂ = ((m₁ + m₂)·v' − m₁v₁) / m₂ = (({m1} + {m2})·{=vf:2} − {m1}·{v1}) / {m2} = {v2} m/s.", "v₂ = ((m₁ + m₂)·v' − m₁v₁) / m₂ = (({m1} + {m2})·{=vf:2} − {m1}·{v1}) / {m2} = {v2} m/s.")]),
        },
        { // k3 buz pateni kızakları, zıt yön; ikinci kızağın (çocukla) kütlesi bilinmiyor
          vars: { m1: { values: [50, 60, 70, 80, 90] }, m2: { values: [40, 50, 60, 70] }, v1: { values: [2, 3, 4, 5, 6] }, v2: { values: [1, 2, 3] }, vf: "(m1 * v1 - m2 * v2) / (m1 + m2)" },
          where: "vf > 0.1 and " + dec("vf", 100),
          answer: "m2", decimals: 0, unit: "kg",
          distractors: ["m1 * v1 / v2", "m1 * (v1 - vf) / v2", "m1 * (v1 + vf) / (v2 + vf)", "m1 * (v1 - vf) / (v1 + v2)"],
          figure: (v, f) => yap2(f, { tur: "sled", w: 56, h: 28, e1: f.n(v.m1) + " kg", e2: "m₂ = ?", a1: vv(f, v.v1), a2: vv(f, v.v2), zit: true, zemin: "buz", sv: vf2(f, v) }),
          text: X((w) => w("Bir buz pateni pistinde, içinde birer çocuk bulunan iki kızaktan biri (çocukla birlikte {m1} kg) {v1} m/s hızla sağa, diğeri {v2} m/s hızla sola kayarken kafa kafaya çarpışıp birbirine kenetleniyor. Kenetlenmiş kızaklar çarpışmadan hemen sonra sağa doğru {=vf:2} m/s hızla gittiğine göre ikinci kızağın (çocukla birlikte) kütlesi kaç kg'dır? (Sürtünme önemsizdir.)",
            "On an ice rink, two sleds, each carrying a child, slide towards each other: one (child included, {m1} kg) moves right at {v1} m/s and the other moves left at {v2} m/s. They collide head-on and lock together, moving to the right at {=vf:2} m/s just after the collision. What is the mass of the second sled (child included), in kg? (Friction is negligible.)",
            "Auf einer Eisbahn gleiten zwei Schlitten mit je einem Kind aufeinander zu: einer (mit Kind {m1} kg) mit {v1} m/s nach rechts, der andere mit {v2} m/s nach links. Sie stoßen frontal zusammen und verhaken sich; unmittelbar nach dem Stoß bewegen sie sich mit {=vf:2} m/s nach rechts. Wie groß ist die Masse des zweiten Schlittens (mit Kind) in kg? (Reibung ist vernachlässigbar.)")),
          steps: X((w) => [
            w("Sistemin momentumu korunur (sağ +): m₁v₁ − m₂v₂ = (m₁ + m₂)·v'.", "The system's momentum is conserved (right is +): m₁v₁ − m₂v₂ = (m₁ + m₂)·v'.", "Der Impuls des Systems bleibt erhalten (rechts +): m₁v₁ − m₂v₂ = (m₁ + m₂)·v'."),
            w("m₂ çekilirse: m₂ = m₁(v₁ − v') / (v₂ + v') = {m1}·({v1} − {=vf:2}) / ({v2} + {=vf:2}) = {m2} kg.", "Solving for m₂: m₂ = m₁(v₁ − v') / (v₂ + v') = {m1}·({v1} − {=vf:2}) / ({v2} + {=vf:2}) = {m2} kg.", "Aufgelöst nach m₂: m₂ = m₁(v₁ − v') / (v₂ + v') = {m1}·({v1} − {=vf:2}) / ({v2} + {=vf:2}) = {m2} kg.")]),
        },
        { // k4 plastilin toplar, aynı yön; birinci topun kütlesi bilinmiyor (g)
          vars: { m1: { values: [50, 100, 150, 200] }, m2: { values: [50, 100, 150, 200] }, v1: { values: [2, 3, 4] }, v2: { values: [0.5, 1, 1.5] }, vf: "(m1 * v1 + m2 * v2) / (m1 + m2)" },
          where: "m1 != m2 and " + dec("vf", 100),
          answer: "m1", decimals: 0, unit: "g",
          distractors: ["m2 * (v1 - vf) / (vf - v2)", "m2 * (vf - v2) / v1", "m2 * (vf + v2) / (v1 + vf)", "m2 * vf / v1"],
          figure: (v, f) => { const r2 = 13 + v.m2 / 25; return os(f, [A(100, "ball", 0, 0, "m₁ = ?", vv(f, v.v1), 1, 22), A(220, "ball", 0, 0, f.n(v.m2) + " g", vv(f, v.v2), 1, r2)], [A(215 - r2 - 8, "ball", 0, 0, "m₁", vf2(f, v), 1, 22), A(215 + 14, "ball", 0, 0, f.n(v.m2) + " g", "", 1, r2)]); },
          text: X((w) => w("Bir plastilin deneyinde kütlesi bilinmeyen bir top {v1} m/s hızla yuvarlanıp aynı yönde {v2} m/s hızla giden {m2} g kütleli ikinci plastilin topuna yetişerek ona yapışıyor. Birleşen toplar çarpışmadan hemen sonra {=vf:2} m/s hızla gittiğine göre birinci topun kütlesi kaç g'dır?",
            "In a modelling-clay experiment, a ball of unknown mass rolling at {v1} m/s catches up with a second clay ball of mass {m2} g moving the same way at {v2} m/s and sticks to it. The joined balls move at {=vf:2} m/s just after the collision. What is the mass of the first ball, in g?",
            "Bei einem Knetversuch holt eine Kugel unbekannter Masse, die mit {v1} m/s rollt, eine zweite Knetkugel der Masse {m2} g ein, die sich mit {v2} m/s in gleicher Richtung bewegt, und bleibt an ihr haften. Die verbundenen Kugeln bewegen sich unmittelbar nach dem Stoß mit {=vf:2} m/s. Wie groß ist die Masse der ersten Kugel in g?")),
          steps: X((w) => [
            w("Momentum korunumu (hareket yönü +): m₁v₁ + m₂v₂ = (m₁ + m₂)·v'. Kütleler gram cinsinden kalabilir.", "Momentum conservation (direction of motion +): m₁v₁ + m₂v₂ = (m₁ + m₂)·v'. The masses may stay in grams.", "Impulserhaltung (Bewegungsrichtung +): m₁v₁ + m₂v₂ = (m₁ + m₂)·v'. Die Massen dürfen in Gramm bleiben."),
            w("m₁ = m₂(v' − v₂) / (v₁ − v') = {m2}·({=vf:2} − {v2}) / ({v1} − {=vf:2}) = {m1} g.", "m₁ = m₂(v' − v₂) / (v₁ − v') = {m2}·({=vf:2} − {v2}) / ({v1} − {=vf:2}) = {m1} g.", "m₁ = m₂(v' − v₂) / (v₁ − v') = {m2}·({=vf:2} − {v2}) / ({v1} − {=vf:2}) = {m1} g.")]),
        },
        { // k5 trafik: arkadan çarpan otomobilin hızı bilinmiyor
          vars: { m1: { values: [1000, 1200, 1500] }, m2: { values: [1000, 1200, 1500] }, v1: { values: [10, 12, 15, 20] }, v2: { values: [2, 4, 6, 8] }, vf: "(m1 * v1 + m2 * v2) / (m1 + m2)" },
          where: "v1 > v2 and " + dec("vf", 100),
          answer: "v1", decimals: 0, unit: "m/s",
          distractors: ["((m1 + m2) * vf + m2 * v2) / m1", "(m1 + m2) * vf / m1", "vf + v2", "2 * vf - v2"],
          figure: (v, f) => yap2(f, { tur: "cart", w: 62, h: 28, e1: f.n(v.m1) + " kg", e2: f.n(v.m2) + " kg", a1: "v₁ = ?", a2: vv(f, v.v2), zit: false, zemin: "beton", sv: vf2(f, v) }),
          text: X((w) => w("Düz bir yolda giden {m1} kg kütleli bir otomobil, aynı yönde {v2} m/s hızla giden {m2} kg kütleli ikinci bir otomobile arkadan çarpıyor ve iki araç kenetlenerek sürükleniyor (çarpışma anında yol sürtünmesi önemsenmeyecektir). Kenetlenen araçlar çarpışmadan hemen sonra {=vf:2} m/s hızla gittiğine göre arkadan çarpan otomobilin çarpışmadan önceki hızı kaç m/s'dir?",
            "On a straight road, a car of mass {m1} kg hits from behind a second car of mass {m2} kg moving the same way at {v2} m/s, and the two cars lock together (road friction is neglected during the collision). The locked cars move at {=vf:2} m/s just after the collision. What was the speed of the car that hit from behind before the collision, in m/s?",
            "Auf einer geraden Straße fährt ein Auto der Masse {m1} kg von hinten auf ein zweites Auto der Masse {m2} kg auf, das sich mit {v2} m/s in gleicher Richtung bewegt, und beide Fahrzeuge verhaken sich (Straßenreibung wird während des Stoßes vernachlässigt). Die verhakten Autos bewegen sich unmittelbar nach dem Stoß mit {=vf:2} m/s. Wie groß war die Geschwindigkeit des auffahrenden Autos vor dem Stoß in m/s?")),
          steps: X((w) => [
            w("Çarpışma anında momentum korunur: m₁v₁ + m₂v₂ = (m₁ + m₂)·v'.", "Momentum is conserved during the collision: m₁v₁ + m₂v₂ = (m₁ + m₂)·v'.", "Beim Stoß bleibt der Impuls erhalten: m₁v₁ + m₂v₂ = (m₁ + m₂)·v'."),
            w("v₁ = ((m₁ + m₂)·v' − m₂v₂) / m₁ = (({m1} + {m2})·{=vf:2} − {m2}·{v2}) / {m1} = {v1} m/s.", "v₁ = ((m₁ + m₂)·v' − m₂v₂) / m₁ = (({m1} + {m2})·{=vf:2} − {m2}·{v2}) / {m1} = {v1} m/s.", "v₁ = ((m₁ + m₂)·v' − m₂v₂) / m₁ = (({m1} + {m2})·{=vf:2} − {m2}·{v2}) / {m1} = {v1} m/s.")]),
        },
      ],
    });
  }

  // ---------- Aile momentum-yapisma-hareketli · zor: yapışma + ikinci durum (sürtünme / rampa / sürtünmeli yavaşlama + 2. yapışma / enerji kaybı / yay) ----------
  {
    const dec = (e, k) => "abs(" + k + " * (" + e + ") - round(" + k + " * (" + e + "))) < 0.000001";
    QB.add({
      id: "fiz12-momentum-yapisma-hareketli-zor", subject: "fizik", topic: "momentum", grade: 12, level: 3,
      aile: "momentum-yapisma-hareketli",
      unit: "m",
      scenarios: [
        { // k1 otomobiller kenetlenir, sürtünmeli yolda durana dek kayar
          vars: { m1: { values: [1000, 1200, 1500] }, m2: { values: [1000, 1200, 1500] }, v1: { values: [10, 12, 15, 20] }, v2: { values: [2, 4, 5, 6, 8] }, mu: { values: [0.4, 0.5, 0.6, 0.8] }, vf: "(m1 * v1 + m2 * v2) / (m1 + m2)", d: "vf * vf / (20 * mu)" },
          where: "v1 > v2 and " + dec("vf", 100) + " and " + dec("d", 100),
          answer: "d", decimals: 2, unit: "m", distractors: ["vf * vf / (10 * mu)", "v1 * v1 / (20 * mu)", "vf / (10 * mu)", "(v1 + v2) * (v1 + v2) / (80 * mu)"],
          figure: (v, f) => {
            const s = os(f, [A(60, "cart", 62, 28, f.n(v.m1) + " kg", vv(f, v.v1), 1), A(170, "cart", 62, 28, f.n(v.m2) + " kg", vv(f, v.v2), 1)],
              [A(150, "cart", 62, 28, f.n(v.m1) + " kg", "", 1), A(212, "cart", 62, 28, f.n(v.m2) + " kg", "", 0)], "beton");
            return s.add(f.dimH(246, 322, 160, "d = ?", false, true), f.text(284, 172, "μ = " + f.n(v.mu), { halo: true }));
          },
          text: X((w) => w("Düz bir yolda {m1} kg kütleli bir otomobil {v1} m/s hızla giderken, aynı yönde {v2} m/s hızla giden {m2} kg kütleli ikinci bir otomobile arkadan çarpıyor ve iki araç kenetleniyor. Kenetlenen araçlar, tekerlekleri kilitlenmiş hâlde yolda (kinetik sürtünme katsayısı μ = {mu}) durana kadar kayıyor. Çarpışma anındaki sürtünme önemsenmeyeceğine göre araçlar çarpışmadan sonra kaç m kayar? (g = 10 m/s²)",
            "On a straight road, a car of mass {m1} kg travelling at {v1} m/s hits from behind a second car of mass {m2} kg moving the same way at {v2} m/s, and the cars lock together. With wheels locked, the joined cars slide along the road (kinetic friction coefficient μ = {mu}) until they stop. Neglecting friction during the collision itself, how far do they slide after the collision, in m? (g = 10 m/s²)",
            "Auf einer geraden Straße fährt ein Auto der Masse {m1} kg mit {v1} m/s von hinten auf ein zweites Auto der Masse {m2} kg auf, das sich mit {v2} m/s in gleicher Richtung bewegt, und beide Fahrzeuge verhaken sich. Mit blockierten Rädern rutschen die verhakten Autos auf der Straße (Gleitreibungszahl μ = {mu}) bis zum Stillstand. Wie weit rutschen sie nach dem Stoß, wenn die Reibung während des Stoßes selbst vernachlässigt wird, in m? (g = 10 m/s²)")),
          steps: X((w) => [
            w("1. adım (çarpışma): m₁v₁ + m₂v₂ = (m₁ + m₂)·v' ⇒ v' = ({m1}·{v1} + {m2}·{v2}) / ({m1} + {m2}) = {=(m1*v1+m2*v2)/(m1+m2):2} m/s.", "Step 1 (collision): m₁v₁ + m₂v₂ = (m₁ + m₂)·v' ⇒ v' = ({m1}·{v1} + {m2}·{v2}) / ({m1} + {m2}) = {=(m1*v1+m2*v2)/(m1+m2):2} m/s.", "Schritt 1 (Stoß): m₁v₁ + m₂v₂ = (m₁ + m₂)·v' ⇒ v' = ({m1}·{v1} + {m2}·{v2}) / ({m1} + {m2}) = {=(m1*v1+m2*v2)/(m1+m2):2} m/s."),
            w("2. adım (kayma): a = μg; v'² = 2μg·d ⇒ d = v'² / (2μg) = {=((m1*v1+m2*v2)/(m1+m2))^2/(20*mu):2} m.", "Step 2 (sliding): a = μg; v'² = 2μg·d ⇒ d = v'² / (2μg) = {=((m1*v1+m2*v2)/(m1+m2))^2/(20*mu):2} m.", "Schritt 2 (Rutschen): a = μg; v'² = 2μg·d ⇒ d = v'² / (2μg) = {=((m1*v1+m2*v2)/(m1+m2))^2/(20*mu):2} m.")]),
        },
        { // k2 buz pateni kızakları kenetlenir, buz rampasına çıkar
          vars: { m1: { values: [50, 60, 70, 80, 90] }, m2: { values: [40, 50, 60, 70] }, v1: { values: [4, 5, 6] }, v2: { values: [1, 2, 3] }, vf: "(m1 * v1 - m2 * v2) / (m1 + m2)", h: "vf * vf / 20" },
          where: "m1 * v1 > m2 * v2 and " + dec("vf", 100) + " and " + dec("h", 100) + " and h >= 0.05",
          answer: "h", decimals: 2, unit: "m", distractors: ["vf * vf / 10", "((m1 * v1 + m2 * v2) / (m1 + m2)) ^ 2 / 20", "vf / 20", "v1 * v1 / 20"],
          figure: (v, f) => {
            const s = os(f, [A(70, "sled", 56, 28, f.n(v.m1) + " kg", vv(f, v.v1), 1), A(270, "sled", 56, 28, f.n(v.m2) + " kg", vv(f, v.v2), -1)],
              [A(60, "sled", 56, 28, f.n(v.m1) + " kg", "", 1), A(116, "sled", 56, 28, f.n(v.m2) + " kg", "", 0)], "buz");
            return s.add(f.poly([[200, 182], [290, 146], [290, 182]]), f.dashed(290, 146, 304, 146), f.dimV(300, 146, 182, "h = ?", false, true));
          },
          text: X((w) => w("Bir buz pateni pistinde, içinde birer çocuk bulunan iki kızaktan biri (çocukla birlikte {m1} kg) {v1} m/s hızla sağa, diğeri (çocukla birlikte {m2} kg) {v2} m/s hızla sola kayarken kafa kafaya çarpışıp kenetleniyor. Kenetlenen kızaklar sağa doğru kayarak pistteki sürtünmesiz buz rampasına çıkıyor. Kızaklar rampada anlık durana kadar kaç m yükselir? (g = 10 m/s²)",
            "On an ice rink, two sleds, each carrying a child, slide towards each other: one (child included, {m1} kg) moves right at {v1} m/s and the other (child included, {m2} kg) moves left at {v2} m/s. They collide head-on and lock together, then slide to the right up a frictionless ice ramp. What height do the sleds reach before momentarily stopping, in m? (g = 10 m/s²)",
            "Auf einer Eisbahn gleiten zwei Schlitten mit je einem Kind aufeinander zu: einer (mit Kind {m1} kg) mit {v1} m/s nach rechts, der andere (mit Kind {m2} kg) mit {v2} m/s nach links. Sie stoßen frontal zusammen und verhaken sich, dann gleiten sie nach rechts eine reibungsfreie Eisrampe hinauf. Welche Höhe erreichen die Schlitten, bis sie kurz stillstehen, in m? (g = 10 m/s²)")),
          steps: X((w) => [
            w("1. adım (çarpışma, sağ +): m₁v₁ − m₂v₂ = (m₁ + m₂)·v' ⇒ v' = ({m1}·{v1} − {m2}·{v2}) / ({m1} + {m2}) = {=(m1*v1-m2*v2)/(m1+m2):2} m/s.", "Step 1 (collision, right is +): m₁v₁ − m₂v₂ = (m₁ + m₂)·v' ⇒ v' = ({m1}·{v1} − {m2}·{v2}) / ({m1} + {m2}) = {=(m1*v1-m2*v2)/(m1+m2):2} m/s.", "Schritt 1 (Stoß, rechts +): m₁v₁ − m₂v₂ = (m₁ + m₂)·v' ⇒ v' = ({m1}·{v1} − {m2}·{v2}) / ({m1} + {m2}) = {=(m1*v1-m2*v2)/(m1+m2):2} m/s."),
            w("2. adım (rampa): enerji korunumu ½(m₁ + m₂)v'² = (m₁ + m₂)gh ⇒ h = v'² / (2g) = {=((m1*v1-m2*v2)/(m1+m2))^2/20:2} m.", "Step 2 (ramp): energy conservation ½(m₁ + m₂)v'² = (m₁ + m₂)gh ⇒ h = v'² / (2g) = {=((m1*v1-m2*v2)/(m1+m2))^2/20:2} m.", "Schritt 2 (Rampe): Energieerhaltung ½(m₁ + m₂)v'² = (m₁ + m₂)gh ⇒ h = v'² / (2g) = {=((m1*v1-m2*v2)/(m1+m2))^2/20:2} m.")]),
        },
        { // k3 vagonlar kenetlenir, sürtünmeli rayda t s yavaşlar, durgun üçüncü vagonla kenetlenir
          vars: { m1: { values: [20, 30, 40] }, m2: { values: [20, 30, 40] }, m3: { values: [20, 30, 40, 60] }, v1: { values: [3, 4, 5] }, v2: { values: [1, 2] }, mu: { values: [0.02, 0.05] }, t: { values: [2, 4, 5] }, a: "((m1 * v1 + m2 * v2) / (m1 + m2) - mu * 10 * t) * (m1 + m2) / (m1 + m2 + m3)" },
          where: "v1 > v2 and (m1 * v1 + m2 * v2) / (m1 + m2) - mu * 10 * t > 0.5 and " + dec("(m1 * v1 + m2 * v2) / (m1 + m2)", 100) + " and " + dec("a", 100),
          answer: "a", decimals: 2, unit: "m/s", distractors: ["(m1 * v1 + m2 * v2) / (m1 + m2 + m3)", "(m1 * v1 + m2 * v2) / (m1 + m2) - mu * 10 * t", "((m1 * v1 + m2 * v2) / (m1 + m2) - mu * 10 * t) / 2", "(m1 * v1 + m2 * v2 - (m1 + m2) * mu * 10 * t) / (m1 + m2)"],
          figure: (v, f) => {
            const s = os(f, [A(48, "wagon", 44, 26, f.n(v.m1) + " t", vv(f, v.v1), 1), A(130, "wagon", 44, 26, f.n(v.m2) + " t", vv(f, v.v2), 1), A(262, "wagon", 44, 26, f.n(v.m3) + " t", "v = 0", 0)],
              [A(196, "wagon", 44, 26, f.n(v.m1) + " t", "", 0), A(240, "wagon", 44, 26, f.n(v.m2) + " t", "v'' = ?", 1), A(284, "wagon", 44, 26, f.n(v.m3) + " t", "", 0)], "ray");
            return s.add(f.text(332, 110, "μ = " + f.n(v.mu) + ", t = " + f.n(v.t) + " s", { a: "end", cls: "mut", halo: true }));
          },
          text: X((w) => w("Bir manevra hattında {m1} ton kütleli bir vagon {v1} m/s hızla ilerlerken, aynı yönde {v2} m/s hızla giden {m2} ton kütleli vagona arkadan çarpıp kenetleniyor. Kenetlenen vagonlar, hafifçe uygulanan frenler (yavaşlatıcı kuvvetin etkin katsayısı μ = {mu}) etkisiyle {t} s boyunca yavaşlayarak ilerliyor ve ardından önlerinde durmakta olan {m3} ton kütleli üçüncü bir vagona çarpıp ona da kenetleniyor (çarpışma anlarında dış kuvvetler önemsenmeyecektir). Üç vagonun son hızı kaç m/s'dir? (g = 10 m/s²)",
            "On a shunting track, a wagon of mass {m1} t travelling at {v1} m/s hits from behind a wagon of mass {m2} t moving the same way at {v2} m/s, and they couple. With the brakes lightly applied (effective coefficient of the decelerating force μ = {mu}) the coupled wagons slow down for {t} s, and then hit a third wagon of mass {m3} t standing at rest in front of them and couple with it too (external forces are neglected during the collisions). What is the final speed of the three wagons, in m/s? (g = 10 m/s²)",
            "Auf einem Rangiergleis fährt ein Wagen der Masse {m1} t mit {v1} m/s von hinten auf einen Wagen der Masse {m2} t auf, der sich mit {v2} m/s in gleicher Richtung bewegt, und beide kuppeln. Bei leicht angezogenen Bremsen (effektiver Beiwert der Bremskraft μ = {mu}) werden die gekuppelten Wagen {t} s lang langsamer und stoßen dann auf einen ruhenden dritten Wagen der Masse {m3} t und kuppeln auch mit ihm (äußere Kräfte werden während der Stöße vernachlässigt). Wie groß ist die Endgeschwindigkeit der drei Wagen in m/s? (g = 10 m/s²)")),
          steps: X((w) => [
            w("1. adım (1. kenetlenme): v' = ({m1}·{v1} + {m2}·{v2}) / ({m1} + {m2}) = {=(m1*v1+m2*v2)/(m1+m2):2} m/s.", "Step 1 (first coupling): v' = ({m1}·{v1} + {m2}·{v2}) / ({m1} + {m2}) = {=(m1*v1+m2*v2)/(m1+m2):2} m/s.", "Schritt 1 (erstes Kuppeln): v' = ({m1}·{v1} + {m2}·{v2}) / ({m1} + {m2}) = {=(m1*v1+m2*v2)/(m1+m2):2} m/s."),
            w("2. adım (frenle yavaşlama): a = μg, v'' = v' − μg·t = {=(m1*v1+m2*v2)/(m1+m2):2} − {=mu*10:2}·{t} = {=(m1*v1+m2*v2)/(m1+m2)-mu*10*t:2} m/s.", "Step 2 (slowing by braking): a = μg, v'' = v' − μg·t = {=(m1*v1+m2*v2)/(m1+m2):2} − {=mu*10:2}·{t} = {=(m1*v1+m2*v2)/(m1+m2)-mu*10*t:2} m/s.", "Schritt 2 (Abbremsen durch Bremsen): a = μg, v'' = v' − μg·t = {=(m1*v1+m2*v2)/(m1+m2):2} − {=mu*10:2}·{t} = {=(m1*v1+m2*v2)/(m1+m2)-mu*10*t:2} m/s."),
            w("3. adım (2. kenetlenme, üçüncü vagon durgun): ({m1} + {m2})·v'' = ({m1} + {m2} + {m3})·v ⇒ v = {=a:2} m/s.", "Step 3 (second coupling, third wagon at rest): ({m1} + {m2})·v'' = ({m1} + {m2} + {m3})·v ⇒ v = {=a:2} m/s.", "Schritt 3 (zweites Kuppeln, dritter Wagen ruht): ({m1} + {m2})·v'' = ({m1} + {m2} + {m3})·v ⇒ v = {=a:2} m/s.")]),
        },
        { // k4 plastilin toplar zıt yönde yapışır; ısıya dönüşen enerji
          vars: { m1: { values: [0.1, 0.15, 0.2, 0.3] }, m2: { values: [0.1, 0.15, 0.2, 0.3] }, v1: { values: [2, 3, 4, 5] }, v2: { values: [1, 2, 3] }, vf: "(m1 * v1 - m2 * v2) / (m1 + m2)", E: "0.5 * m1 * v1 ^ 2 + 0.5 * m2 * v2 ^ 2 - 0.5 * (m1 + m2) * vf ^ 2" },
          where: "m1 * v1 > m2 * v2 and " + dec("E", 100),
          answer: "E", decimals: 2, unit: "J", distractors: ["0.5 * m1 * v1 ^ 2 + 0.5 * m2 * v2 ^ 2", "0.5 * (m1 + m2) * vf ^ 2", "0.5 * m1 * v1 ^ 2 + 0.5 * m2 * v2 ^ 2 + 0.5 * (m1 + m2) * vf ^ 2", "0.5 * (m1 * v1 ^ 2 - m2 * v2 ^ 2)"],
          figure: (v, f) => { const r1 = 20 + v.m1 * 30, r2 = 20 + v.m2 * 30; return os3(f, [A(70, "ball", 0, 0, f.n(v.m1) + " kg", vv(f, v.v1), 1, r1), A(270, "ball", 0, 0, f.n(v.m2) + " kg", vv(f, v.v2), -1, r2)], [A(170 - r2, "ball", 0, 0, f.n(v.m1) + " kg", "", 1, r1), A(170 + r1, "ball", 0, 0, f.n(v.m2) + " kg", "", 0, r2)]).add(f.text(270, 160, "Q = ?", { cls: "b", halo: true })); },
          text: X((w) => w("Düzgün bir masa üzerinde {m1} kg kütleli bir plastilin top sağa doğru {v1} m/s, {m2} kg kütleli ikinci bir plastilin top ise sola doğru {v2} m/s hızla yuvarlanırken kafa kafaya çarpışıp birbirine yapışıyor. Çarpışmada ısıya ve şekil değiştirmeye dönüşen mekanik enerji kaç J'dür? (Sürtünme önemsizdir.)",
            "On a smooth table, a clay ball of mass {m1} kg rolls to the right at {v1} m/s and a second clay ball of mass {m2} kg rolls to the left at {v2} m/s. They collide head-on and stick together. How much mechanical energy is converted into heat and deformation in the collision, in J? (Friction is negligible.)",
            "Auf einem glatten Tisch rollt eine Knetkugel der Masse {m1} kg mit {v1} m/s nach rechts und eine zweite Knetkugel der Masse {m2} kg mit {v2} m/s nach links. Sie stoßen frontal zusammen und bleiben aneinander haften. Wie viel mechanische Energie wird beim Stoß in Wärme und Verformung umgewandelt, in J? (Reibung ist vernachlässigbar.)")),
          steps: X((w) => [
            w("1. adım (momentum, sağ +): m₁v₁ − m₂v₂ = (m₁ + m₂)·v' ⇒ v' = ({m1}·{v1} − {m2}·{v2}) / ({m1} + {m2}) = {=(m1*v1-m2*v2)/(m1+m2):2} m/s.", "Step 1 (momentum, right is +): m₁v₁ − m₂v₂ = (m₁ + m₂)·v' ⇒ v' = ({m1}·{v1} − {m2}·{v2}) / ({m1} + {m2}) = {=(m1*v1-m2*v2)/(m1+m2):2} m/s.", "Schritt 1 (Impuls, rechts +): m₁v₁ − m₂v₂ = (m₁ + m₂)·v' ⇒ v' = ({m1}·{v1} − {m2}·{v2}) / ({m1} + {m2}) = {=(m1*v1-m2*v2)/(m1+m2):2} m/s."),
            w("2. adım (enerji): Q = ½m₁v₁² + ½m₂v₂² − ½(m₁ + m₂)v'² = {=0.5*m1*v1^2+0.5*m2*v2^2:2} − {=0.5*(m1+m2)*((m1*v1-m2*v2)/(m1+m2))^2:2} = {=0.5*m1*v1^2+0.5*m2*v2^2-0.5*(m1+m2)*((m1*v1-m2*v2)/(m1+m2))^2:2} J.", "Step 2 (energy): Q = ½m₁v₁² + ½m₂v₂² − ½(m₁ + m₂)v'² = {=0.5*m1*v1^2+0.5*m2*v2^2:2} − {=0.5*(m1+m2)*((m1*v1-m2*v2)/(m1+m2))^2:2} = {=0.5*m1*v1^2+0.5*m2*v2^2-0.5*(m1+m2)*((m1*v1-m2*v2)/(m1+m2))^2:2} J.", "Schritt 2 (Energie): Q = ½m₁v₁² + ½m₂v₂² − ½(m₁ + m₂)v'² = {=0.5*m1*v1^2+0.5*m2*v2^2:2} − {=0.5*(m1+m2)*((m1*v1-m2*v2)/(m1+m2))^2:2} = {=0.5*m1*v1^2+0.5*m2*v2^2-0.5*(m1+m2)*((m1*v1-m2*v2)/(m1+m2))^2:2} J.")]),
        },
        { // k5 hava rayı arabaları kenetlenir, duvardaki yayı sıkıştırır
          vars: { m1: { values: [0.5, 1, 1.5, 2, 3] }, m2: { values: [0.5, 1, 1.5, 2, 3] }, v1: { values: [1, 2, 3, 4] }, v2: { values: [0.5, 1, 2] }, k: { values: [50, 100, 200, 400] }, vf: "(m1 * v1 + m2 * v2) / (m1 + m2)", x: "vf * ((m1 + m2) / k) ^ 0.5" },
          where: "v1 > v2 and " + dec("vf", 100) + " and " + dec("x", 100) + " and x >= 0.05 and x <= 0.6",
          answer: "x", decimals: 2, unit: "m", distractors: ["vf * (m1 + m2) / k", "vf * (m1 / k) ^ 0.5", "(v1 * (m1 / k) ^ 0.5)", "vf ^ 2 * (m1 + m2) / k"],
          figure: (v, f) => {
            const s = os2(f, [A(52, "cart", 46, 26, f.n(v.m1) + " kg", vv(f, v.v1), 1), A(130, "cart", 46, 26, f.n(v.m2) + " kg", vv(f, v.v2), 1)],
              [A(221, "cart", 46, 26, f.n(v.m1) + " kg", "", 0), A(267, "cart", 46, 26, f.n(v.m2) + " kg", "", 0)]);
            return s.add(f.duvar(326, 28, 82, 1), f.yayCiz(326, 69, 264, 69, 8, 6), f.dashed(264, 50, 264, 82), f.text(240, 36, "k = " + f.n(v.k) + " N/m", { halo: true }),
              f.duvar(326, 138, 192, 1), f.yayCiz(326, 179, 290, 179, 8, 6), f.dashed(264, 193, 264, 202), f.dimH(264, 290, 202, "x = ?", true, true));
          },
          text: X((w) => w("Sürtünmesiz bir hava rayında {m1} kg kütleli bir araba {v1} m/s hızla, aynı yönde {v2} m/s hızla giden {m2} kg kütleli ikinci bir arabaya arkadan çarpıp ona yapışıyor. Yapışık arabalar rayın ucundaki duvara bağlı, yay sabiti k = {k} N/m olan hafif bir yaya çarpıp onu sıkıştırıyor ve bir an duruyor. Yay en çok kaç m sıkışır?",
            "On a frictionless air track, a cart of mass {m1} kg moving at {v1} m/s hits from behind a second cart of mass {m2} kg moving the same way at {v2} m/s and sticks to it. The joined carts then run into a light spring (spring constant k = {k} N/m) attached to the wall at the end of the track, compress it and momentarily stop. What is the maximum compression of the spring, in m?",
            "Auf einer reibungsfreien Luftkissenbahn fährt ein Wagen der Masse {m1} kg mit {v1} m/s von hinten auf einen zweiten Wagen der Masse {m2} kg auf, der sich mit {v2} m/s in gleicher Richtung bewegt, und haftet an ihm. Die verbundenen Wagen laufen dann auf eine leichte, an der Wand am Bahnende befestigte Feder (Federkonstante k = {k} N/m) auf, stauchen sie und bleiben kurz stehen. Wie groß ist die maximale Stauchung der Feder in m?")),
          steps: X((w) => [
            w("1. adım (çarpışma): v' = ({m1}·{v1} + {m2}·{v2}) / ({m1} + {m2}) = {=(m1*v1+m2*v2)/(m1+m2):2} m/s.", "Step 1 (collision): v' = ({m1}·{v1} + {m2}·{v2}) / ({m1} + {m2}) = {=(m1*v1+m2*v2)/(m1+m2):2} m/s.", "Schritt 1 (Stoß): v' = ({m1}·{v1} + {m2}·{v2}) / ({m1} + {m2}) = {=(m1*v1+m2*v2)/(m1+m2):2} m/s."),
            w("2. adım (yay): kinetik enerji yayda depolanır, ½(m₁ + m₂)v'² = ½kx² ⇒ x = v'·√((m₁ + m₂)/k) = {=x:2} m.", "Step 2 (spring): the kinetic energy is stored in the spring, ½(m₁ + m₂)v'² = ½kx² ⇒ x = v'·√((m₁ + m₂)/k) = {=x:2} m.", "Schritt 2 (Feder): Die kinetische Energie wird in der Feder gespeichert, ½(m₁ + m₂)v'² = ½kx² ⇒ x = v'·√((m₁ + m₂)/k) = {=x:2} m.")]),
        },
      ],
    });
  }

  // ---------- Aile momentum-esnek-bilye · orta: TERS soru (merkezî esnek çarpışmanın sonucundan bilinmeyen başlangıç niceliği) ----------
  {
    const dec = (e, k) => "abs(" + k + " * (" + e + ") - round(" + k + " * (" + e + "))) < 0.000001";
    // durgun hedefe esnek çarpma sahnesi; g: {tur, w1, h1, w2, h2, r1, r2, e1, e2, a1 (gelen hız etiketi), s1, y1 (çarpışma sonrası 1. cisim etiketi, yönü), s2 (2. cisim etiketi), zemin}
    const elFig = (f, g) => os(f,
      [A(70, g.tur, g.w1, g.h1, g.e1, g.a1, 1, g.r1), A(200, g.tur, g.w2, g.h2, g.e2, "v = 0", 0, g.r2)],
      [A(g.y1 > 0 ? 130 : 110, g.tur, g.w1, g.h1, g.e1, g.s1, g.y1, g.r1), A(270, g.tur, g.w2, g.h2, g.e2, g.s2, 1, g.r2)], g.zemin);
    const yr = (v) => (v.m1 > v.m2 ? 1 : v.m1 < v.m2 ? -1 : 0);
    QB.add({
      id: "fiz12-momentum-esnek-bilye-orta", subject: "fizik", topic: "momentum", grade: 12, level: 2,
      aile: "momentum-esnek-bilye",
      celdiriciIsaret: true,
      unit: "g",
      scenarios: [
        { // k1 oluktaki çelik bilyeler: durgun bilyenin kütlesi bilinmiyor
          vars: { m1: { values: [20, 30, 40, 50] }, m2: { values: [40, 60, 80, 100] }, v: { values: [1, 1.5, 2, 3] }, u: "2 * m1 * v / (m1 + m2)" },
          where: "m2 > m1 and " + dec("u", 100),
          answer: "m2", decimals: 0, unit: "g", distractors: ["m1 * v / u", "m1 * (2 * v + u) / u", "m1 * (v - u) / u", "2 * m1 * v / u"],
          figure: (v, f) => elFig(f, { tur: "ball", w1: 0, h1: 0, w2: 0, h2: 0, r1: 17 + v.m1 / 15, r2: 21, e1: f.n(v.m1) + " g", e2: "?", a1: vv(f, v.v), s1: "", y1: -1, s2: "v₂' = " + f.n(Math.round(v.u * 100) / 100) + " m/s", zemin: "plain" }),
          text: X((w) => w("Düzgün bir olukta {m1} g kütleli bir çelik bilye {v} m/s hızla, durmakta olan ve kütlesi bilinmeyen ikinci bir çelik bilyeye merkezî ve esnek olarak çarpıyor. Çarpışmadan hemen sonra ikinci bilye {=u:2} m/s hızla ilerlediğine göre ikinci bilyenin kütlesi kaç g'dır? (Sürtünme önemsizdir.)",
            "On a smooth track a steel ball of mass {m1} g moving at {v} m/s hits a stationary steel ball of unknown mass in a central, elastic collision. Just after the collision the second ball moves at {=u:2} m/s. What is the mass of the second ball, in g? (Friction is negligible.)",
            "Auf einer glatten Rinne stößt eine Stahlkugel der Masse {m1} g mit {v} m/s zentral und elastisch auf eine ruhende Stahlkugel unbekannter Masse. Unmittelbar nach dem Stoß bewegt sich die zweite Kugel mit {=u:2} m/s. Wie groß ist die Masse der zweiten Kugel in g? (Reibung ist vernachlässigbar.)")),
          steps: X((w) => [
            w("Merkezî esnek çarpışmada durgun cismin hızı: v₂' = 2m₁v / (m₁ + m₂) (momentum ve kinetik enerji korunur).", "In a central elastic collision the stationary body gets v₂' = 2m₁v / (m₁ + m₂) (momentum and kinetic energy are conserved).", "Beim zentralen elastischen Stoß erhält der ruhende Körper v₂' = 2m₁v / (m₁ + m₂) (Impuls und kinetische Energie bleiben erhalten)."),
            w("m₂ = m₁(2v − v₂') / v₂' = {m1}·(2·{v} − {=u:2}) / {=u:2} = {m2} g.", "m₂ = m₁(2v − v₂') / v₂' = {m1}·(2·{v} − {=u:2}) / {=u:2} = {m2} g.", "m₂ = m₁(2v − v₂') / v₂' = {m1}·(2·{v} − {=u:2}) / {=u:2} = {m2} g.")]),
        },
        { // k2 hava rayı: gelen arabanın hızı bilinmiyor
          vars: { m1: { values: [0.5, 1, 1.5, 2] }, m2: { values: [0.5, 1, 1.5, 2] }, v: { values: [1, 1.5, 2, 2.5, 3] }, u: "2 * m1 * v / (m1 + m2)" },
          where: "m1 != m2 and " + dec("u", 100),
          answer: "v", decimals: 1, unit: "m/s", distractors: ["u * (m1 + m2) / m1", "u / 2", "u * (m1 + m2) / (2 * m2)", "u * m2 / (2 * m1)"],
          figure: (v, f) => elFig(f, { tur: "cart", w1: 50, h1: 26, w2: 50, h2: 26, e1: f.n(v.m1) + " kg", e2: f.n(v.m2) + " kg", a1: "v = ?", s1: "", y1: yr(v), s2: "v₂' = " + f.n(Math.round(v.u * 100) / 100) + " m/s", zemin: "plain" }),
          text: X((w) => w("Sürtünmesiz bir hava rayında {m1} kg kütleli bir araba, durmakta olan {m2} kg kütleli ikinci bir arabaya yaylı tamponlarıyla merkezî ve esnek olarak çarpıyor. Çarpışmadan hemen sonra ikinci araba {=u:2} m/s hızla gittiğine göre birinci arabanın çarpışmadan önceki hızı kaç m/s'dir?",
            "On a frictionless air track, a cart of mass {m1} kg hits a stationary cart of mass {m2} kg with spring bumpers in a central, elastic collision. Just after the collision the second cart moves at {=u:2} m/s. What was the speed of the first cart before the collision, in m/s?",
            "Auf einer reibungsfreien Luftkissenbahn stößt ein Wagen der Masse {m1} kg mit Federpuffern zentral und elastisch auf einen ruhenden Wagen der Masse {m2} kg. Unmittelbar nach dem Stoß bewegt sich der zweite Wagen mit {=u:2} m/s. Wie groß war die Geschwindigkeit des ersten Wagens vor dem Stoß in m/s?")),
          steps: X((w) => [
            w("Durgun cismin çarpışma sonrası hızı: v₂' = 2m₁v / (m₁ + m₂).", "The stationary body's velocity after the collision: v₂' = 2m₁v / (m₁ + m₂).", "Geschwindigkeit des ruhenden Körpers nach dem Stoß: v₂' = 2m₁v / (m₁ + m₂)."),
            w("v = v₂'(m₁ + m₂) / (2m₁) = {=u:2}·({m1} + {m2}) / (2·{m1}) = {v} m/s.", "v = v₂'(m₁ + m₂) / (2m₁) = {=u:2}·({m1} + {m2}) / (2·{m1}) = {v} m/s.", "v = v₂'(m₁ + m₂) / (2m₁) = {=u:2}·({m1} + {m2}) / (2·{m1}) = {v} m/s.")]),
        },
        { // k3 buzda hokey diski hafif, geri sekiyor: hafif diskin kütlesi bilinmiyor
          vars: { m1: { values: [0.1, 0.15, 0.2, 0.3] }, m2: { values: [0.4, 0.5, 0.6, 0.8] }, v: { values: [4, 6, 8, 10] }, w: "(m2 - m1) * v / (m1 + m2)" },
          where: dec("w", 100),
          answer: "m1", decimals: 2, unit: "kg", distractors: ["m2 * (v + w) / (v - w)", "m2 * w / v", "m2 * (v - w)", "m2 * (v - w) / v"],
          figure: (v, f) => elFig(f, { tur: "block", w1: 58, h1: 22, w2: 60, h2: 26, e1: "m₁ = ?", e2: f.n(v.m2) + " kg", a1: vv(f, v.v), s1: "v₁' = " + f.n(Math.round(v.w * 100) / 100) + " m/s", y1: -1, s2: "", zemin: "buz" }),
          text: X((w) => w("Sürtünmesiz buz pistinde kütlesi bilinmeyen hafif bir disk {v} m/s hızla, durmakta olan {m2} kg kütleli daha ağır bir diske merkezî ve esnek olarak çarpıyor ve geri sekiyor. Hafif diskin çarpışmadan hemen sonraki sürati {=w:2} m/s olduğuna göre hafif diskin kütlesi kaç kg'dır?",
            "On a frictionless ice rink a light puck of unknown mass moving at {v} m/s hits a heavier stationary puck of mass {m2} kg in a central, elastic collision and bounces back. The speed of the light puck just after the collision is {=w:2} m/s. What is the mass of the light puck, in kg?",
            "Auf einer reibungsfreien Eisfläche stößt ein leichter Puck unbekannter Masse mit {v} m/s zentral und elastisch auf einen schwereren ruhenden Puck der Masse {m2} kg und prallt zurück. Die Geschwindigkeit des leichten Pucks unmittelbar nach dem Stoß beträgt {=w:2} m/s. Wie groß ist die Masse des leichten Pucks in kg?")),
          steps: X((w) => [
            w("Gelen cismin sonraki hızı (geri yönde): v₁' = (m₂ − m₁)v / (m₁ + m₂) (momentum ve kinetik enerji korunur).", "The incoming body's velocity afterwards (backwards): v₁' = (m₂ − m₁)v / (m₁ + m₂) (momentum and kinetic energy are conserved).", "Geschwindigkeit des ankommenden Körpers danach (rückwärts): v₁' = (m₂ − m₁)v / (m₁ + m₂) (Impuls und kinetische Energie bleiben erhalten)."),
            w("m₁ = m₂(v − v₁') / (v + v₁') = {m2}·({v} − {=w:2}) / ({v} + {=w:2}) = {m1} kg.", "m₁ = m₂(v − v₁') / (v + v₁') = {m2}·({v} − {=w:2}) / ({v} + {=w:2}) = {m1} kg.", "m₁ = m₂(v − v₁') / (v + v₁') = {m2}·({v} − {=w:2}) / ({v} + {=w:2}) = {m1} kg.")]),
        },
        { // k4 parke zeminde ağır lastik top küçük topa çarpıyor: ilk hız bilinmiyor
          vars: { m1: { values: [0.4, 0.6, 0.8, 1] }, m2: { values: [0.1, 0.2, 0.3] }, v: { values: [2, 3, 4] }, w: "(m1 - m2) * v / (m1 + m2)" },
          where: dec("w", 100),
          answer: "v", decimals: 0, unit: "m/s", distractors: ["w * (m1 - m2) / (m1 + m2)", "w * (m1 + m2) / m1", "w * (m1 + m2) / (2 * m1)", "w * m1 / m2"],
          figure: (v, f) => elFig(f, { tur: "ball", w1: 0, h1: 0, w2: 0, h2: 0, r1: 22 + v.m1 * 5, r2: 15 + v.m2 * 20, e1: f.n(v.m1) + " kg", e2: f.n(v.m2) + " kg", a1: "v = ?", s1: "v₁' = " + f.n(Math.round(v.w * 100) / 100) + " m/s", y1: 1, s2: "", zemin: "parke" }),
          text: X((w) => w("Parke zeminde {m1} kg kütleli büyük bir lastik top, durmakta olan {m2} kg kütleli küçük bir lastik topa merkezî ve esnek olarak çarpıyor ve çarpışmadan sonra aynı yönde {=w:2} m/s hızla yoluna devam ediyor. Büyük topun çarpışmadan önceki hızı kaç m/s'dir? (Yuvarlanma ve sürtünme etkileri önemsenmeyecektir.)",
            "On a parquet floor a large rubber ball of mass {m1} kg hits a small stationary rubber ball of mass {m2} kg in a central, elastic collision and continues in the same direction at {=w:2} m/s. What was the speed of the large ball before the collision, in m/s? (Ignore rolling and friction effects.)",
            "Auf einem Parkettboden stößt ein großer Gummiball der Masse {m1} kg zentral und elastisch auf einen kleinen ruhenden Gummiball der Masse {m2} kg und bewegt sich danach in gleicher Richtung mit {=w:2} m/s weiter. Wie groß war die Geschwindigkeit des großen Balls vor dem Stoß in m/s? (Roll- und Reibungseffekte werden vernachlässigt.)")),
          steps: X((w) => [
            w("Gelen cismin sonraki hızı: v₁' = (m₁ − m₂)v / (m₁ + m₂).", "The incoming body's velocity afterwards: v₁' = (m₁ − m₂)v / (m₁ + m₂).", "Geschwindigkeit des ankommenden Körpers danach: v₁' = (m₁ − m₂)v / (m₁ + m₂)."),
            w("v = v₁'(m₁ + m₂) / (m₁ − m₂) = {=w:2}·({m1} + {m2}) / ({m1} − {m2}) = {v} m/s.", "v = v₁'(m₁ + m₂) / (m₁ − m₂) = {=w:2}·({m1} + {m2}) / ({m1} − {m2}) = {v} m/s.", "v = v₁'(m₁ + m₂) / (m₁ − m₂) = {=w:2}·({m1} + {m2}) / ({m1} − {m2}) = {v} m/s.")]),
        },
        { // k5 curling: özdeş taşlar, ikinci taşın enerjisinden ilk hız
          vars: { m: { values: [19, 20] }, v: { values: [1, 1.5, 2, 2.5] }, E: "0.5 * m * v ^ 2" },
          where: dec("E", 100),
          answer: "v", decimals: 1, unit: "m/s", distractors: ["(E / m) ^ 0.5", "(4 * E / m) ^ 0.5", "(E / (2 * m)) ^ 0.5", "(2 * E / m) ^ 0.5 + 0.5"],
          figure: (v, f) => elFig(f, { tur: "block", w1: 58, h1: 24, w2: 58, h2: 24, e1: f.n(v.m) + " kg", e2: f.n(v.m) + " kg", a1: "v = ?", s1: "", y1: 0, s2: "E = " + f.n(Math.round(v.E * 100) / 100) + " J", zemin: "buz" }),
          text: X((w) => w("Bir curling buzunda {m} kg kütleli bir taş, durmakta olan özdeş ikinci taşa merkezî ve esnek olarak çarpıyor. Çarpışmadan hemen sonra ikinci taşın kinetik enerjisi {=E:2} J olduğuna göre birinci taşın çarpışmadan önceki hızı kaç m/s'dir?",
            "On a curling sheet a stone of mass {m} kg hits an identical stationary stone in a central, elastic collision. Just after the collision the kinetic energy of the second stone is {=E:2} J. What was the speed of the first stone before the collision, in m/s?",
            "Auf einer Curlingbahn stößt ein Stein der Masse {m} kg zentral und elastisch auf einen gleichen ruhenden Stein. Unmittelbar nach dem Stoß beträgt die kinetische Energie des zweiten Steins {=E:2} J. Wie groß war die Geschwindigkeit des ersten Steins vor dem Stoß in m/s?")),
          steps: X((w) => [
            w("Özdeş taşlar hız değiştirir: ikinci taşın hızı gelen taşın hızına eşit, v₂' = v; E = ½mv₂'².", "Identical stones exchange velocities: the second stone's speed equals the incoming speed, v₂' = v; E = ½mv₂'².", "Gleiche Steine tauschen die Geschwindigkeiten aus: Die Geschwindigkeit des zweiten Steins ist gleich der ankommenden, v₂' = v; E = ½mv₂'²."),
            w("v = √(2E / m) = √(2·{=E:2} / {m}) = {v} m/s.", "v = √(2E / m) = √(2·{=E:2} / {m}) = {v} m/s.", "v = √(2E / m) = √(2·{=E:2} / {m}) = {v} m/s.")]),
        },
      ],
    });
  }

  // ---------- Aile momentum-esnek-bilye · zor: esnek çarpışma + ikinci durum (sürtünme / eğik oluk / ardışık çarpışma / masadan atış / yay) ----------
  {
    const dec = (e, k) => "abs(" + k + " * (" + e + ") - round(" + k + " * (" + e + "))) < 0.000001";
    QB.add({
      id: "fiz12-momentum-esnek-bilye-zor", subject: "fizik", topic: "momentum", grade: 12, level: 3,
      aile: "momentum-esnek-bilye",
      celdiriciIsaret: true,
      unit: "m",
      scenarios: [
        { // k1 metal blok tahta bloğa çarpar; tahta blok kaba şeritte durana dek kayar
          vars: { m1: { values: [0.2, 0.3, 0.4] }, m2: { values: [0.4, 0.6, 0.8, 1.2] }, v: { values: [5, 6, 8, 10] }, mu: { values: [0.2, 0.4, 0.5] }, u: "2 * m1 * v / (m1 + m2)", d: "u * u / (20 * mu)" },
          where: "m2 > m1 and " + dec("u", 100) + " and " + dec("d", 100) + " and d >= 0.2 and d <= 30",
          answer: "d", decimals: 2, unit: "m", distractors: ["u * u / (10 * mu)", "v * v / (20 * mu)", "u / (10 * mu)", "(m1 * v / m2) ^ 2 / (20 * mu)"],
          figure: (v, f) => {
            const s = os(f, [A(70, "block", 40, 24, f.n(v.m1) + " kg", vv(f, v.v), 1), A(180, "block", 52, 30, f.n(v.m2) + " kg", "v = 0", 0)],
              [A(60, "block", 40, 24, f.n(v.m1) + " kg", "", -1), A(180, "block", 52, 30, f.n(v.m2) + " kg", "", 1)], "buz");
            return s.add(f.zemin("beton", 236, 326, 182), f.text(281, 168, "μ = " + f.n(v.mu), { halo: true }), f.dimH(236, 320, 150, "d = ?", false, true));
          },
          text: X((w) => w("Sürtünmesiz buz pistinde bir metal blok ({m1} kg) {v} m/s hızla, durmakta olan tahta bir bloğa ({m2} kg) merkezî ve esnek olarak çarpıyor. Tahta blok buzda sabit hızla ilerleyip pistin sonundaki kaba bir şeride (kinetik sürtünme katsayısı μ = {mu}) giriyor ve orada durana kadar kayıyor. Tahta blok şeridin girişinden itibaren kaç m kayar? (g = 10 m/s²)",
            "On a frictionless ice rink a metal block of mass {m1} kg moving at {v} m/s hits a stationary wooden block of mass {m2} kg in a central, elastic collision. The wooden block glides at constant speed over the ice, enters a rough strip at the end of the rink (kinetic friction coefficient μ = {mu}) and slides to a stop. How far from the start of the strip does the wooden block slide? (g = 10 m/s²)",
            "Auf einer reibungsfreien Eisfläche stößt ein Metallklotz der Masse {m1} kg mit {v} m/s zentral und elastisch auf einen ruhenden Holzklotz der Masse {m2} kg. Der Holzklotz gleitet mit konstanter Geschwindigkeit über das Eis in einen rauen Streifen am Ende der Bahn (Gleitreibungszahl μ = {mu}) und rutscht dort bis zum Stillstand. Wie weit rutscht der Holzklotz ab dem Beginn des Streifens? (g = 10 m/s²)")),
          steps: X((w) => [
            w("1. adım (esnek çarpışma): durgun bloğun hızı v₂' = 2m₁v / (m₁ + m₂) = 2·{m1}·{v} / ({m1} + {m2}) = {=2*m1*v/(m1+m2):2} m/s.", "Step 1 (elastic collision): the stationary block's velocity v₂' = 2m₁v / (m₁ + m₂) = 2·{m1}·{v} / ({m1} + {m2}) = {=2*m1*v/(m1+m2):2} m/s.", "Schritt 1 (elastischer Stoß): Geschwindigkeit des ruhenden Klotzes v₂' = 2m₁v / (m₁ + m₂) = 2·{m1}·{v} / ({m1} + {m2}) = {=2*m1*v/(m1+m2):2} m/s."),
            w("2. adım (kaba şerit): a = μg; v₂'² = 2μg·d ⇒ d = v₂'² / (2μg) = {=(2*m1*v/(m1+m2))^2/(20*mu):2} m.", "Step 2 (rough strip): a = μg; v₂'² = 2μg·d ⇒ d = v₂'² / (2μg) = {=(2*m1*v/(m1+m2))^2/(20*mu):2} m.", "Schritt 2 (rauer Streifen): a = μg; v₂'² = 2μg·d ⇒ d = v₂'² / (2μg) = {=(2*m1*v/(m1+m2))^2/(20*mu):2} m.")]),
        },
        { // k2 oluktaki bilye çarpar; hedef bilye eğik olukta yükselir
          vars: { m1: { values: [50, 100, 150] }, m2: { values: [50, 100, 150, 200] }, v: { values: [1, 1.5, 2, 3] }, u: "2 * m1 * v / (m1 + m2)", h: "u * u / 20" },
          where: dec("u", 100) + " and " + dec("h", 100) + " and h >= 0.05",
          answer: "h", decimals: 2, unit: "m", distractors: ["u * u / 10", "v * v / 20", "u / 20", "(m1 * v / m2) ^ 2 / 20"],
          figure: (v, f) => {
            const r1 = 15 + v.m1 / 20, r2 = 15 + v.m2 / 20;
            const s = os(f, [A(60, "ball", 0, 0, f.n(v.m1) + " g", vv(f, v.v), 1, r1), A(160, "ball", 0, 0, f.n(v.m2) + " g", "v = 0", 0, r2)],
              [A(170, "ball", 0, 0, f.n(v.m2) + " g", "", 1, r2)]);
            return s.add(f.poly([[216, 182], [292, 146], [292, 182]]), f.dashed(292, 146, 306, 146), f.dimV(300, 146, 182, "h = ?", false, true));
          },
          text: X((w) => w("Sürtünmesiz düzgün bir olukta {m1} g kütleli bir çelik bilye {v} m/s hızla, durmakta olan {m2} g kütleli ikinci bir çelik bilyeye merkezî ve esnek olarak çarpıyor. İkinci bilye yoluna devam edip oluğun ucundaki sürtünmesiz eğik bir oluğa çıkıyor. İkinci bilye eğik oluktan anlık durana kadar kaç m yükselir? (g = 10 m/s²)",
            "On a smooth frictionless track a steel ball of mass {m1} g moving at {v} m/s hits a stationary steel ball of mass {m2} g in a central, elastic collision. The second ball continues and rolls up a frictionless inclined track at the end. What height does the second ball reach before it momentarily stops, in m? (g = 10 m/s²)",
            "Auf einer glatten reibungsfreien Rinne stößt eine Stahlkugel der Masse {m1} g mit {v} m/s zentral und elastisch auf eine ruhende Stahlkugel der Masse {m2} g. Die zweite Kugel rollt weiter und eine reibungsfreie schiefe Rinne am Ende hinauf. Welche Höhe erreicht die zweite Kugel, bis sie kurz stillsteht, in m? (g = 10 m/s²)")),
          steps: X((w) => [
            w("1. adım (esnek çarpışma): v₂' = 2m₁v / (m₁ + m₂) = 2·{m1}·{v} / ({m1} + {m2}) = {=2*m1*v/(m1+m2):2} m/s.", "Step 1 (elastic collision): v₂' = 2m₁v / (m₁ + m₂) = 2·{m1}·{v} / ({m1} + {m2}) = {=2*m1*v/(m1+m2):2} m/s.", "Schritt 1 (elastischer Stoß): v₂' = 2m₁v / (m₁ + m₂) = 2·{m1}·{v} / ({m1} + {m2}) = {=2*m1*v/(m1+m2):2} m/s."),
            w("2. adım (eğik oluk): ½m₂v₂'² = m₂gh ⇒ h = v₂'² / (2g) = {=(2*m1*v/(m1+m2))^2/20:2} m.", "Step 2 (inclined track): ½m₂v₂'² = m₂gh ⇒ h = v₂'² / (2g) = {=(2*m1*v/(m1+m2))^2/20:2} m.", "Schritt 2 (schiefe Rinne): ½m₂v₂'² = m₂gh ⇒ h = v₂'² / (2g) = {=(2*m1*v/(m1+m2))^2/20:2} m.")]),
        },
        { // k3 hava rayında üç araba: ardışık esnek çarpışmalar
          vars: { m1: { values: [0.5, 1, 1.5, 2] }, m2: { values: [0.5, 1, 1.5, 2] }, m3: { values: [0.5, 1, 1.5, 2] }, v: { values: [1, 2, 3] }, a: "4 * m1 * m2 * v / ((m1 + m2) * (m2 + m3))" },
          where: "m1 != m2 and m2 != m3 and " + dec("2 * m1 * v / (m1 + m2)", 100) + " and " + dec("a", 100),
          answer: "a", decimals: 2, unit: "m/s", distractors: ["2 * m1 * v / (m1 + m2)", "2 * m1 * v / (m1 + m3)", "4 * m1 * m2 * v / (m1 + m2) ^ 2", "2 * m1 * v / (m1 + m2) * 2 * m2 / (m1 + m2)"],
          figure: (v, f) => os(f,
            [A(46, "cart", 44, 26, f.n(v.m1) + " kg", vv(f, v.v), 1), A(150, "cart", 44, 26, f.n(v.m2) + " kg", "v = 0", 0), A(262, "cart", 44, 26, f.n(v.m3) + " kg", "v = 0", 0)],
            [A(262, "cart", 44, 26, f.n(v.m3) + " kg", "v₃' = ?", 1)]),
          text: X((w) => w("Sürtünmesiz bir hava rayında {m1} kg kütleli bir araba {v} m/s hızla, durmakta olan {m2} kg kütleli ikinci bir arabaya merkezî ve esnek olarak çarpıyor. Çarpışmadan sonra ikinci araba ilerleyip rayda daha ileride durmakta olan {m3} kg kütleli üçüncü bir arabaya yine merkezî ve esnek olarak çarpıyor. Üçüncü arabanın bu çarpışmadan hemen sonraki hızı kaç m/s'dir?",
            "On a frictionless air track a cart of mass {m1} kg moving at {v} m/s hits a stationary cart of mass {m2} kg in a central, elastic collision. The second cart then moves on and hits, again in a central, elastic collision, a third cart of mass {m3} kg that stands at rest further along the track. What is the velocity of the third cart just after this collision, in m/s?",
            "Auf einer reibungsfreien Luftkissenbahn stößt ein Wagen der Masse {m1} kg mit {v} m/s zentral und elastisch auf einen ruhenden Wagen der Masse {m2} kg. Der zweite Wagen fährt weiter und stößt wiederum zentral und elastisch auf einen weiter vorn ruhenden dritten Wagen der Masse {m3} kg. Wie groß ist die Geschwindigkeit des dritten Wagens unmittelbar nach diesem Stoß in m/s?")),
          steps: X((w) => [
            w("1. çarpışma: v₂' = 2m₁v / (m₁ + m₂) = 2·{m1}·{v} / ({m1} + {m2}) = {=2*m1*v/(m1+m2):2} m/s.", "1st collision: v₂' = 2m₁v / (m₁ + m₂) = 2·{m1}·{v} / ({m1} + {m2}) = {=2*m1*v/(m1+m2):2} m/s.", "1. Stoß: v₂' = 2m₁v / (m₁ + m₂) = 2·{m1}·{v} / ({m1} + {m2}) = {=2*m1*v/(m1+m2):2} m/s."),
            w("2. çarpışma (ikinci araba artık v₂' hızında, üçüncü durgun): v₃' = 2m₂v₂' / (m₂ + m₃) = 2·{m2}·{=2*m1*v/(m1+m2):2} / ({m2} + {m3}) = {=a:2} m/s.", "2nd collision (the second cart now moves at v₂', the third is at rest): v₃' = 2m₂v₂' / (m₂ + m₃) = 2·{m2}·{=2*m1*v/(m1+m2):2} / ({m2} + {m3}) = {=a:2} m/s.", "2. Stoß (der zweite Wagen hat nun v₂', der dritte ruht): v₃' = 2m₂v₂' / (m₂ + m₃) = 2·{m2}·{=2*m1*v/(m1+m2):2} / ({m2} + {m3}) = {=a:2} m/s.")]),
        },
        { // k4 masadaki bilye çarpar; hedef bilye masa kenarından yatay atılır
          vars: { m1: { values: [20, 30, 40, 50] }, m2: { values: [30, 40, 60, 80] }, v: { values: [1, 1.5, 2, 2.5] }, T: { values: [0.2, 0.3, 0.4] }, h: "5 * T * T", u: "2 * m1 * v / (m1 + m2)", x: "u * T" },
          where: dec("u", 100) + " and " + dec("x", 100) + " and x >= 0.2",
          answer: "x", decimals: 2, unit: "m", distractors: ["v * T", "u * T / 2", "u * T * 1.41", "m1 * v * T / (m1 + m2)"],
          figure: (v, f) => {
            const hm = Math.round(5 * v.T * v.T * 100) / 100, K = 50, r1 = 12 + v.m1 / 15, r2 = 12 + v.m2 / 15, xe = 262, xl = xe + K * v.x;
            const dy = Math.max(0, Math.floor(190 - K * hm - 2 * Math.max(r1, r2) - 50)), fl = 190 - dy, yT = fl - K * hm;
            const s = f.svg(340, fl + 30);
            const yc = yT - r2, yl = fl - r2, par = [];
            for (let i = 0; i <= 20; i++) { const q = i / 20; par.push([xe + (xl - xe) * q, yc + (yl - yc) * q * q]); }
            s.add(f.zemin("plain", 14, 326, fl), f.rect(80, yT, xe - 80, 6), f.line(88, yT + 6, 88, fl), f.line(254, yT + 6, 254, fl),
              f.circle(xl, yl, r2, "dash"), f.polyline(par, "dash"),
              f.circle(120, yT - r1, r1, "obj"), f.text(120, yT - r1, f.n(v.m1) + " g", { size: 10, halo: true }),
              f.circle(200, yT - r2, r2, "obj"), f.text(200, yT - r2, f.n(v.m2) + " g", { size: 10, halo: true }),
              f.arrow(120 - 17, yT - 2 * r1 - 14, 120 + 17, yT - 2 * r1 - 14, "acc", 8), f.text(120, yT - 2 * r1 - 25, vv(f, v.v), { cls: "b", halo: true }),
              f.dimV(72, yT, fl, "h = " + f.n(hm) + " m", true, true),
              f.dashed(xe, yT + 6, xe, fl + 13), f.dashed(xl, fl, xl, fl + 13), f.dimH(xe, xl, fl + 13, "x = ?", true, true));
            return s;
          },
          text: X((w) => w("Yüksekliği h olan düzgün bir masanın üzerinde {m1} g kütleli bir çelik bilye {v} m/s hızla, durmakta olan {m2} g kütleli ikinci bir çelik bilyeye merkezî ve esnek olarak çarpıyor (masa yüksekliği şekilde verilmiştir). İkinci bilye masanın kenarından yatay olarak atılıp yere düşüyor. İkinci bilye masanın kenarından kaç m öteye düşer? (Sürtünme ve hava direnci önemsizdir, g = 10 m/s².)",
            "On a smooth table of height h a steel ball of mass {m1} g moving at {v} m/s hits a stationary steel ball of mass {m2} g in a central, elastic collision (the table height is given in the figure). The second ball leaves the table edge horizontally and falls to the floor. How far beyond the table edge does the second ball land, in m? (Friction and air resistance are negligible, g = 10 m/s².)",
            "Auf einem glatten Tisch der Höhe h stößt eine Stahlkugel der Masse {m1} g mit {v} m/s zentral und elastisch auf eine ruhende Stahlkugel der Masse {m2} g (die Tischhöhe steht in der Abbildung). Die zweite Kugel verlässt die Tischkante waagerecht und fällt zu Boden. Wie weit hinter der Tischkante landet die zweite Kugel, in m? (Reibung und Luftwiderstand sind vernachlässigbar, g = 10 m/s².)")),
          steps: X((w) => [
            w("1. adım (esnek çarpışma): v₂' = 2m₁v / (m₁ + m₂) = 2·{m1}·{v} / ({m1} + {m2}) = {=2*m1*v/(m1+m2):2} m/s.", "Step 1 (elastic collision): v₂' = 2m₁v / (m₁ + m₂) = 2·{m1}·{v} / ({m1} + {m2}) = {=2*m1*v/(m1+m2):2} m/s.", "Schritt 1 (elastischer Stoß): v₂' = 2m₁v / (m₁ + m₂) = 2·{m1}·{v} / ({m1} + {m2}) = {=2*m1*v/(m1+m2):2} m/s."),
            w("2. adım (yatay atış): t = √(2h/g) = {T} s (h = {=5*T*T:2} m); x = v₂'·t = {=2*m1*v/(m1+m2):2}·{T} = {=2*m1*v/(m1+m2)*T:2} m.", "Step 2 (horizontal projectile): t = √(2h/g) = {T} s (h = {=5*T*T:2} m); x = v₂'·t = {=2*m1*v/(m1+m2):2}·{T} = {=2*m1*v/(m1+m2)*T:2} m.", "Schritt 2 (waagerechter Wurf): t = √(2h/g) = {T} s (h = {=5*T*T:2} m); x = v₂'·t = {=2*m1*v/(m1+m2):2}·{T} = {=2*m1*v/(m1+m2)*T:2} m.")]),
        },
        { // k5 hava rayı: esnek çarpışma sonrası hedef araba yayı sıkıştırır
          vars: { m1: { values: [0.5, 1, 1.5, 2, 3] }, m2: { values: [0.5, 1, 2, 3] }, v: { values: [1, 2, 3, 4] }, k: { values: [50, 100, 200, 400] }, u: "2 * m1 * v / (m1 + m2)", x: "u * (m2 / k) ^ 0.5" },
          where: "m1 != m2 and " + dec("u", 100) + " and " + dec("x", 100) + " and x >= 0.05 and x <= 0.6",
          answer: "x", decimals: 2, unit: "m", distractors: ["u * m2 / k", "v * (m2 / k) ^ 0.5", "u * ((m1 + m2) / k) ^ 0.5", "u ^ 2 * m2 / k"],
          figure: (v, f) => {
            const r2 = 46;
            const s = os2(f, [A(52, "cart", 46, 26, f.n(v.m1) + " kg", vv(f, v.v), 1), A(150, "cart", r2, 26, f.n(v.m2) + " kg", "v = 0", 0)],
              [A(267, "cart", r2, 26, f.n(v.m2) + " kg", "", 0)]);
            return s.add(f.duvar(326, 28, 82, 1), f.yayCiz(326, 69, 264, 69, 8, 6), f.dashed(264, 50, 264, 82), f.text(240, 36, "k = " + f.n(v.k) + " N/m", { halo: true }),
              f.duvar(326, 138, 192, 1), f.yayCiz(326, 179, 290, 179, 8, 6), f.dashed(264, 193, 264, 202), f.dimH(264, 290, 202, "x = ?", true, true));
          },
          text: X((w) => w("Sürtünmesiz bir hava rayında {m1} kg kütleli bir araba {v} m/s hızla, durmakta olan {m2} kg kütleli ikinci bir arabaya merkezî ve esnek olarak çarpıyor. İkinci araba rayın ucundaki duvara bağlı, yay sabiti k = {k} N/m olan hafif bir yaya çarpıp onu sıkıştırıyor ve bir an duruyor. Yay en çok kaç m sıkışır?",
            "On a frictionless air track a cart of mass {m1} kg moving at {v} m/s hits a stationary cart of mass {m2} kg in a central, elastic collision. The second cart runs into a light spring (spring constant k = {k} N/m) attached to the wall at the end of the track, compresses it and momentarily stops. What is the maximum compression of the spring, in m?",
            "Auf einer reibungsfreien Luftkissenbahn stößt ein Wagen der Masse {m1} kg mit {v} m/s zentral und elastisch auf einen ruhenden Wagen der Masse {m2} kg. Der zweite Wagen läuft auf eine leichte, an der Wand am Bahnende befestigte Feder (Federkonstante k = {k} N/m) auf, staucht sie und bleibt kurz stehen. Wie groß ist die maximale Stauchung der Feder in m?")),
          steps: X((w) => [
            w("1. adım (esnek çarpışma): v₂' = 2m₁v / (m₁ + m₂) = 2·{m1}·{v} / ({m1} + {m2}) = {=2*m1*v/(m1+m2):2} m/s.", "Step 1 (elastic collision): v₂' = 2m₁v / (m₁ + m₂) = 2·{m1}·{v} / ({m1} + {m2}) = {=2*m1*v/(m1+m2):2} m/s.", "Schritt 1 (elastischer Stoß): v₂' = 2m₁v / (m₁ + m₂) = 2·{m1}·{v} / ({m1} + {m2}) = {=2*m1*v/(m1+m2):2} m/s."),
            w("2. adım (yay): ½m₂v₂'² = ½kx² ⇒ x = v₂'·√(m₂/k) = {=x:2} m.", "Step 2 (spring): ½m₂v₂'² = ½kx² ⇒ x = v₂'·√(m₂/k) = {=x:2} m.", "Schritt 2 (Feder): ½m₂v₂'² = ½kx² ⇒ x = v₂'·√(m₂/k) = {=x:2} m.")]),
        },
      ],
    });
  }
})();
