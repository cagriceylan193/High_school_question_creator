// FİZİK · enerji (11. sınıf, zor) — aile-26 (#35): makarayla bağlı iki cisimde enerji korunumu, sürtünmeli eğik
// düzlemde çıkış-dönüş ve masadan kayan zincir/halat.
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile26.js) yeniden hesaplar.
(function () {
  "use strict";
  const T0 = QB.templates.length;
  const { X, FC } = QB.ORTAK;

  // Atwood düzeneği: tavana asılı makara, solda m1 (alçakta), sağda m2 (yerden h yüksekte)
  const atwood = (f, v, o) => {
    const s = f.svg(300, 220);
    s.add(f.tavan(110, 190, 14), f.line(150, 14, 150, 40), f.makara(150, 40, 24),
      f.line(126, 40, 126, 138), f.line(174, 40, 174, 86),
      f.rect(109, 138, 34, 30, "obj"), f.text(126, 153, "m₁", { cls: "b" }), f.rect(157, 86, 34, 30, "obj"), f.text(174, 101, "m₂", { cls: "b" }),
      f.ground(60, 260, 200), f.dimV(206, 116, 200, "h" + (o.h ? " = " + f.n(v.h) + " m" : " = ?")),
      f.text(20, 40, "m₁ = " + f.n(v.m1) + " kg", { a: "start" }), f.text(20, 60, "m₂ = " + f.n(v.m2) + " kg", { a: "start" }));
    if (o.alt) s.add(f.text(20, 80, o.alt, { a: "start" }));
    return s;
  };
  // Masa + kenar makarası: masada m1, ucunda asılı m2 (yerden h yüksekte)
  const masaMakara = (f, v, o) => {
    const s = f.svg(370, 220);
    if (o.raf) s.add(f.duvar(24, 60, 200, -1), f.rect(24, 100, 206, 8, "obj"), f.line(30, 140, 90, 108, "thick"), f.ground(20, 310, 200));
    else s.add(f.rect(30, 100, 200, 8, "obj"), f.line(44, 108, 44, 200, "thick"), f.line(216, 108, 216, 200, "thick"), f.ground(20, 310, 200));
    s.add(
      f.line(228, 106, 244, 100), f.makara(244, 100, 14), f.line(140, 86, 244, 86), f.line(258, 100, 258, 130),
      f.rect(90, 72, 50, 28, "obj"), f.text(115, 87, "m₁", { cls: "b" }),
      o.raf ? f.line(244, 130, 272, 130, "thin") + f.poly([[242, 132], [274, 132], [270, 158], [246, 158]], "obj") + f.text(258, 147, "m₂", { cls: "b" }) : f.rect(241, 130, 34, 28, "obj") + f.text(258, 145, "m₂", { cls: "b" }),
      f.dimV(290, 158, 200, "h = " + f.n(v.h) + " m"),
      f.text(30, 30, "m₁ = " + f.n(v.m1) + " kg", { a: "start" }), f.text(30, 50, o.m2 || ("m₂ = " + f.n(v.m2) + " kg"), { a: "start" }));
    if (o.v) s.add(f.text(170, 30, o.v, { a: "start" }));
    if (o.mu) s.add(f.text(115, 124, "μ = " + f.n(v.mu), { cls: "mut" }));
    else s.add(f.text(115, 124, FC(f, "sürtünmesiz", "frictionless", "reibungsfrei"), { cls: "mut" }));
    return s;
  };

  // ---------- Aile "enerji-makara-iki-cisim" (11 | enerji | zor) ----------
  QB.add({
    id: "fiz11-enerji-makara-iki-cisim-zor", subject: "fizik", topic: "enerji", grade: 11, level: 3,
    aile: "enerji-makara-iki-cisim",
    unit: "m/s", decimals: 1,
    scenarios: [
      { // k1 Atwood: m2 h kadar inince sürat
        vars: { m1: { values: [1, 2, 3] }, m2: { values: [3, 4, 5, 6] }, h: { values: [0.5, 1, 1.5, 2, 2.5] } },
        where: ["m2 > m1", "m2 != 3 * m1"],
        answer: "sqrt(20 * h * (m2 - m1) / (m1 + m2))",
        distractors: ["sqrt(20 * h)", "sqrt(20 * h * (m2 - m1) / m2)", "sqrt(10 * h * (m2 - m1) / (m1 + m2))", "sqrt(40 * h * (m2 - m1) / (m1 + m2))"],
        figure: (v, f) => atwood(f, v, { h: true }),
        text: X((w) => w("Tavana asılı sürtünmesiz ve kütlesi önemsiz bir makaradan geçen ipin uçlarına {m1} kg ve {m2} kg kütleli iki kutu bağlanmıştır. {m2} kg'lık kutu yerden {h} m yüksekte tutulup sistem durgun hâlden serbest bırakılıyor. Bu kutu yere değmeden hemen önce kutuların sürati kaç m/s olur? (g = 10 m/s²)",
          "Two boxes of {m1} kg and {m2} kg hang from the ends of a rope over a frictionless, massless pulley fixed to the ceiling. The {m2} kg box is held {h} m above the floor and the system is released from rest. What is the speed of the boxes just before this box reaches the floor, in m/s? (g = 10 m/s²)",
          "Zwei Kisten mit {m1} kg und {m2} kg hängen an den Enden eines Seils über einer reibungsfreien, masselosen Rolle an der Decke. Die {m2}-kg-Kiste wird {h} m über dem Boden gehalten und das System aus der Ruhe losgelassen. Wie groß ist die Geschwindigkeit der Kisten kurz bevor diese Kiste den Boden erreicht, in m/s? (g = 10 m/s²)")),
        steps: X((w) => [
          w("{m2} kg'lık kutu h kadar inerken {m1} kg'lık kutu h kadar çıkar; potansiyel enerji kaybı ({m2} − {m1})·10·{h} = {=(m2-m1)*10*h:1} J.", "The {m2} kg box goes down h while the {m1} kg box rises h; the potential energy loss is ({m2} − {m1})·10·{h} = {=(m2-m1)*10*h:1} J.", "Die {m2}-kg-Kiste sinkt um h, die {m1}-kg-Kiste steigt um h; Verlust an potentieller Energie ({m2} − {m1})·10·{h} = {=(m2-m1)*10*h:1} J."),
          w("Bu enerji iki kutunun kinetik enerjisi olur: ½·{=m1+m2}·v² = {=(m2-m1)*10*h:1} → v ≈ {=sqrt(20*h*(m2-m1)/(m1+m2)):1} m/s.", "This energy becomes the kinetic energy of both boxes: ½·{=m1+m2}·v² = {=(m2-m1)*10*h:1} → v ≈ {=sqrt(20*h*(m2-m1)/(m1+m2)):1} m/s.", "Diese Energie wird zur kinetischen Energie beider Kisten: ½·{=m1+m2}·v² = {=(m2-m1)*10*h:1} → v ≈ {=sqrt(20*h*(m2-m1)/(m1+m2)):1} m/s.")]),
      },
      { // k2 masa + makara, sürtünmeli: m2 h inince sürat
        vars: { m1: { values: [2, 3, 4] }, m2: { values: [2, 3, 4, 5] }, mu: { values: [0.2, 0.25, 0.5] }, h: { values: [0.8, 1, 1.2, 1.6, 2] } },
        where: ["m2 > mu * m1 + 0.5"],
        answer: "sqrt(20 * h * (m2 - mu * m1) / (m1 + m2))",
        distractors: ["sqrt(20 * h * m2 / (m1 + m2))", "sqrt(20 * h * (m2 - mu * m1) / m2)", "sqrt(20 * h * (m2 + mu * m1) / (m1 + m2))", "sqrt(20 * h)"],
        figure: (v, f) => masaMakara(f, v, { mu: true }),
        text: X((w) => w("Yatay bir masadaki {m1} kg'lık blok, masanın kenarındaki sürtünmesiz makaradan geçen iple {m2} kg'lık asılı bir cisme bağlıdır. Blokla masa arasındaki kinetik sürtünme katsayısı μ = {mu} olarak veriliyor. Sistem durgun hâlden bırakıldığında asılı cisim {h} m alçalınca cisimlerin sürati kaç m/s olur? (g = 10 m/s²)",
          "A {m1} kg block on a horizontal table is tied by a rope over a frictionless pulley at the table's edge to a hanging {m2} kg object. The coefficient of kinetic friction between block and table is {mu}. The system is released from rest. What is the speed of the objects when the hanging one has dropped {h} m, in m/s? (g = 10 m/s²)",
          "Ein {m1}-kg-Block auf einem waagerechten Tisch ist über eine reibungsfreie Rolle an der Tischkante mit einem hängenden {m2}-kg-Körper verbunden. Die Gleitreibungszahl zwischen Block und Tisch ist {mu}. Das System wird aus der Ruhe losgelassen. Wie schnell sind die Körper, wenn der hängende {h} m gesunken ist, in m/s? (g = 10 m/s²)")),
        steps: X((w) => [
          w("Asılı cismin kaybettiği potansiyel enerji {m2}·10·{h} = {=m2*10*h:1} J; sürtünmeye giden enerji {mu}·{m1}·10·{h} = {=mu*m1*10*h:1} J.", "Potential energy lost by the hanging object: {m2}·10·{h} = {=m2*10*h:1} J; energy to friction: {mu}·{m1}·10·{h} = {=mu*m1*10*h:1} J.", "Verlorene potentielle Energie: {m2}·10·{h} = {=m2*10*h:1} J; an Reibung: {mu}·{m1}·10·{h} = {=mu*m1*10*h:1} J."),
          w("Kalan {=10*h*(m2-mu*m1):1} J iki cismin kinetik enerjisidir: ½·{=m1+m2}·v² → v ≈ {=sqrt(20*h*(m2-mu*m1)/(m1+m2)):1} m/s.", "The remaining {=10*h*(m2-mu*m1):1} J is the kinetic energy of both: ½·{=m1+m2}·v² → v ≈ {=sqrt(20*h*(m2-mu*m1)/(m1+m2)):1} m/s.", "Die übrigen {=10*h*(m2-mu*m1):1} J sind die kinetische Energie beider: ½·{=m1+m2}·v² → v ≈ {=sqrt(20*h*(m2-mu*m1)/(m1+m2)):1} m/s.")]),
      },
      { // k3 masa + makara: sistemin kinetik enerjisi
        vars: { m1: { values: [2, 4] }, m2: { values: [3, 4, 5, 6] }, mu: { values: [0.2, 0.5] }, h: { values: [1, 2, 3] } },
        where: ["m2 != 2 * mu * m1", "m2 != 3 * mu * m1"],
        answer: "10 * h * (m2 - mu * m1)", unit: "J", decimals: 0,
        distractors: ["10 * h * m2", "10 * h * mu * m1", "10 * h * (m2 + mu * m1)", "5 * h * (m2 - mu * m1)"],
        figure: (v, f) => masaMakara(f, v, { mu: true, raf: true }),
        text: X((w) => w("Bir depo rafında {m1} kg'lık bir koli, rafın ucundaki makaradan sarkan iple {m2} kg'lık bir kovaya bağlıdır; koli ile raf arasındaki sürtünme katsayısı μ = {mu} olarak ölçülmüştür. Kova durgun hâlden bırakılıp {h} m indiğinde koli ile kovanın kinetik enerjileri toplamı kaç J olur? (Makara sürtünmesiz, g = 10 m/s²)",
          "On a storage shelf, a {m1} kg parcel is tied by a rope over a pulley at the shelf's end to a hanging {m2} kg bucket; the friction coefficient between parcel and shelf is {mu}. The bucket is released from rest. When it has descended {h} m, what is the total kinetic energy of parcel and bucket, in J? (Frictionless pulley, g = 10 m/s²)",
          "Auf einem Lagerregal ist ein {m1}-kg-Paket über eine Rolle am Regalende mit einem hängenden {m2}-kg-Eimer verbunden; die Reibungszahl zwischen Paket und Regal ist {mu}. Der Eimer wird aus der Ruhe losgelassen. Wie groß ist die gesamte kinetische Energie von Paket und Eimer, wenn er {h} m gesunken ist, in J? (Reibungsfreie Rolle, g = 10 m/s²)")),
        steps: X((w) => [
          w("Kovanın potansiyel enerji kaybı: {m2}·10·{h} = {=10*h*m2} J. Kolinin sürtünmeye karşı yaptığı iş: {mu}·{m1}·10·{h} = {=10*h*mu*m1:1} J.", "The bucket's potential energy loss: {m2}·10·{h} = {=10*h*m2} J. Work against friction on the parcel: {mu}·{m1}·10·{h} = {=10*h*mu*m1:1} J.", "Verlust des Eimers an potentieller Energie: {m2}·10·{h} = {=10*h*m2} J. Reibungsarbeit am Paket: {mu}·{m1}·10·{h} = {=10*h*mu*m1:1} J."),
          w("Toplam kinetik enerji = {=10*h*m2} − {=10*h*mu*m1:1} = {=10*h*(m2-mu*m1)} J.", "Total kinetic energy = {=10*h*m2} − {=10*h*mu*m1:1} = {=10*h*(m2-mu*m1)} J.", "Gesamte kinetische Energie = {=10*h*m2} − {=10*h*mu*m1:1} = {=10*h*(m2-mu*m1)} J.")]),
      },
      { // k4 Atwood ters: istenen sürat için gereken yükseklik
        vars: { m1: { values: [1, 2] }, m2: { values: [3, 4, 5] }, v: { values: [2, 3, 4] } },
        where: ["m2 != 3 * m1", "abs(abs(100 * (v * v * (m1 + m2) / (20 * (m2 - m1))) - floor(100 * (v * v * (m1 + m2) / (20 * (m2 - m1))))) - 0.5) > 0.000001"],
        answer: "v * v * (m1 + m2) / (20 * (m2 - m1))", unit: "m", decimals: 2,
        distractors: ["v * v / 20", "v * v * (m1 + m2) / (20 * m2)", "v * v * (m1 + m2) / (10 * (m2 - m1))", "v * v * m2 / (20 * (m2 - m1))"],
        figure: (v, f) => atwood(f, v, { h: false, alt: "v = " + f.n(v.v) + " m/s" }),
        text: X((w) => w("Bir sahne dekorunda, tavandaki makaradan geçen ipin bir ucunda {m1} kg'lık bir karşı ağırlık, öbür ucunda {m2} kg'lık bir perde ağırlığı asılıdır. Perde ağırlığı serbest bırakılınca yere {v} m/s süratle çarpması isteniyor. Ağırlık yerden kaç m yükseklikten bırakılmalıdır? (Makara sürtünmesiz ve kütlesiz, g = 10 m/s²)",
          "In a stage set, a {m1} kg counterweight hangs from one end of a rope over a ceiling pulley and a {m2} kg curtain weight from the other. When released, the curtain weight should hit the floor at {v} m/s. From what height above the floor must it be released, in m? (Frictionless, massless pulley, g = 10 m/s²)",
          "In einer Bühnenkulisse hängt an einem Ende eines Seils über einer Deckenrolle ein {m1}-kg-Gegengewicht, am anderen ein {m2}-kg-Vorhanggewicht. Losgelassen soll das Vorhanggewicht mit {v} m/s auf den Boden treffen. Aus welcher Höhe über dem Boden muss es losgelassen werden, in m? (Reibungsfreie, masselose Rolle, g = 10 m/s²)")),
        steps: X((w) => [
          w("Enerji korunumu: ({m2} − {m1})·10·h = ½·({m1} + {m2})·{v}².", "Energy conservation: ({m2} − {m1})·10·h = ½·({m1} + {m2})·{v}².", "Energieerhaltung: ({m2} − {m1})·10·h = ½·({m1} + {m2})·{v}²."),
          w("h = {=m1+m2}·{=v*v} / (20·{=m2-m1}) ≈ {=v*v*(m1+m2)/(20*(m2-m1)):2} m.", "h = {=m1+m2}·{=v*v} / (20·{=m2-m1}) ≈ {=v*v*(m1+m2)/(20*(m2-m1)):2} m.", "h = {=m1+m2}·{=v*v} / (20·{=m2-m1}) ≈ {=v*v*(m1+m2)/(20*(m2-m1)):2} m.")]),
      },
      { // k5 sürtünmesiz masa: asılı kütle kaç kg?
        vars: { m1: { values: [2, 3, 4, 6] }, m2: { values: [2, 3, 4] }, v: { values: [2, 4] },
          h: "v * v * (m1 + m2) / (20 * m2)" },
        where: ["m1 != m2", "abs(100 * h - round(100 * h)) < 0.000001"],
        answer: "m2", unit: "kg", decimals: 0,
        distractors: ["m2 + 1", "2 * m2", "m1 + m2", "m1 * m2 / (m1 + m2)"],
        figure: (v, f) => masaMakara(f, v, { m2: "m₂ = ?", v: "v = " + f.n(v.v) + " m/s" }),
        text: X((w) => w("Sürtünmesi önemsiz, yatay buzlu bir platformdaki {m1} kg'lık kızak, platformun kenarındaki makaradan sarkan iple bir yük kütlesine bağlıdır. Durgun hâlden bırakılan yük {h} m alçaldığında kızağın sürati {v} m/s ölçülüyor. Yükün kütlesi kaç kg'dır? (Makara sürtünmesiz ve kütlesiz, g = 10 m/s²)",
          "A {m1} kg sled on a horizontal icy platform with negligible friction is tied by a rope over a pulley at the platform's edge to a hanging load. Released from rest, when the load has dropped {h} m the sled's speed is measured as {v} m/s. What is the mass of the load, in kg? (Frictionless, massless pulley, g = 10 m/s²)",
          "Ein {m1}-kg-Schlitten auf einer waagerechten vereisten Plattform mit vernachlässigbarer Reibung ist über eine Rolle an der Plattformkante mit einer hängenden Last verbunden. Aus der Ruhe losgelassen, hat der Schlitten nach {h} m Fall der Last die Geschwindigkeit {v} m/s. Welche Masse hat die Last, in kg? (Reibungsfreie, masselose Rolle, g = 10 m/s²)")),
        steps: X((w) => [
          w("Yükün potansiyel enerji kaybı iki cismin kinetik enerjisine eşittir: m·10·{h} = ½·({m1} + m)·{v}².", "The load's potential energy loss equals the kinetic energy of both: m·10·{h} = ½·({m1} + m)·{v}².", "Der Verlust an potentieller Energie der Last ist gleich der kinetischen Energie beider: m·10·{h} = ½·({m1} + m)·{v}²."),
          w("m·({=10*h:2} − {=v*v/2}) = {=m1*v*v/2} → m = {m2} kg.", "m·({=10*h:2} − {=v*v/2}) = {=m1*v*v/2} → m = {m2} kg.", "m·({=10*h:2} − {=v*v/2}) = {=m1*v*v/2} → m = {m2} kg.")]),
      },
    ],
  });

  // Eğik düzlem sahnesi (37°): blok dipte, v0 oku; o.d: durma noktasına kesikli işaret; o.duz: tepede düz bölüm
  const egik = (f, v, o) => {
    const s = f.svg(330, 210);
    const E = { x: 30, yb: 186, L: o.duz ? 160 : 220, aci: 37, aciEt: "37°", zemin: true, blok: { s: 0.12, et: "m", w: 30, h: 20 } };
    s.add(f.egikDuzlem(E));
    const [ax, ay] = f.egikNokta(E, 0.26), [bx, by] = f.egikNokta(E, 0.44);
    s.add(f.arrow(ax, ay - 16, bx, by - 16, "acc", 8), f.text(ax - 4, ay - 32, o.v0 || ("v₀ = " + f.n(v.v0) + " m/s"), { a: "end", halo: true }));
    if (o.duz) {
      const [tx, ty] = f.egikNokta(E, 1);
      const [lx, ly] = f.egikNokta(E, 0.62);
      s.add(f.rect(tx, ty, 120, 186 - ty, "obj"), f.ground(tx, 320, 186), f.text(tx + 60, ty - 12, "v = ?", { halo: true }),
        f.text(lx - 10, ly - 14, "L = " + f.n(v.L) + " m", { a: "end", halo: true }));
    }
    if (o.d) {
      const [dx, dy] = f.egikNokta(E, 0.86);
      s.add(f.dot(dx, dy, 3.5), f.text(dx - 8, dy - 10, o.d, { a: "end", halo: true }));
    }
    if (o.not) s.add(f.text(12, 20, o.not, { a: "start" }));
    if (o.donus) { const [px, py] = f.egikNokta(E, 0.8), [qx, qy] = f.egikNokta(E, 0.56); s.add(f.arrow(px + 12, py + 4, qx + 12, qy + 4, "acc", 8), f.text(qx + 20, qy + 10, FC(f, "geri", "back", "zurück"), { a: "start", halo: true })); }
    s.add(f.text(320, 20, o.mu || ("μ = " + f.n(v.mu)), { a: "end" }));
    return s;
  };

  // ---------- Aile "enerji-egik-cikis-donus" (11 | enerji | zor) ----------
  QB.add({
    id: "fiz11-enerji-egik-cikis-donus-zor", subject: "fizik", topic: "enerji", grade: 11, level: 3,
    aile: "enerji-egik-cikis-donus",
    unit: "m", decimals: 2,
    scenarios: [
      { // k1 çıkabileceği en büyük yol
        vars: { mu: { values: [0.25, 0.5] }, v0: { values: [4, 6, 8, 10] } },
        answer: "v0 * v0 / (20 * (0.6 + 0.8 * mu))",
        distractors: ["v0 * v0 / 12", "0.6 * v0 * v0 / (20 * (0.6 + 0.8 * mu))", "v0 * v0 / (20 * (0.6 - 0.8 * mu))", "v0 * v0 / (20 * (0.6 + mu))"],
        figure: (v, f) => egik(f, v, { d: "d = ?" }),
        text: X((w) => w("Eğimi 37° olan bir eğik düzlemin dibindeki küçük bir bloğa, düzlem boyunca yukarı doğru {v0} m/s ilk hız veriliyor. Blokla yüzey arasındaki kinetik sürtünme katsayısı μ = {mu} kabul ediliyor. Blok durana kadar eğik düzlem boyunca kaç m yol alır? (sin 37° = 0,6; cos 37° = 0,8; g = 10 m/s²)",
          "A small block at the bottom of a 37° incline is given an initial speed of {v0} m/s up along the incline. The coefficient of kinetic friction between block and surface is {mu}. How far along the incline does the block travel before it stops, in m? (sin 37° = 0.6; cos 37° = 0.8; g = 10 m/s²)",
          "Einem kleinen Block am Fuß einer 37°-Schiefen Ebene wird eine Anfangsgeschwindigkeit von {v0} m/s entlang der Ebene nach oben gegeben. Die Gleitreibungszahl ist {mu}. Welche Strecke legt der Block entlang der Ebene zurück, bis er anhält, in m? (sin 37° = 0,6; cos 37° = 0,8; g = 10 m/s²)")),
        steps: X((w) => [
          w("d yolunda yükselme d·0,6; sürtünme işi {mu}·m·10·0,8·d. Enerji: ½·m·{v0}² = m·10·0,6·d + {mu}·m·10·0,8·d.", "Along d the rise is d·0.6 and friction work is {mu}·m·10·0.8·d. Energy: ½·m·{v0}² = m·10·0.6·d + {mu}·m·10·0.8·d.", "Auf d steigt er um d·0,6, Reibungsarbeit {mu}·m·10·0,8·d. Energie: ½·m·{v0}² = m·10·0,6·d + {mu}·m·10·0,8·d."),
          w("d = {=v0*v0} / (20·{=0.6+0.8*mu:1}) = {=v0*v0/(20*(0.6+0.8*mu)):2} m.", "d = {=v0*v0} / (20·{=0.6+0.8*mu:1}) = {=v0*v0/(20*(0.6+0.8*mu)):2} m.", "d = {=v0*v0} / (20·{=0.6+0.8*mu:1}) = {=v0*v0/(20*(0.6+0.8*mu)):2} m.")]),
      },
      { // k2 dibe dönüş sürati
        vars: { mu: { values: [0.25, 0.45] }, v0: { values: [6, 8, 10, 12] } },
        answer: "v0 * sqrt((0.6 - 0.8 * mu) / (0.6 + 0.8 * mu))", unit: "m/s", decimals: 1,
        distractors: ["v0", "v0 * (0.6 - 0.8 * mu) / (0.6 + 0.8 * mu)", "v0 * sqrt((0.6 - mu) / (0.6 + mu))", "v0 * sqrt(0.6 / (0.6 + 0.8 * mu))"],
        figure: (v, f) => egik(f, v, { donus: true, d: FC(f, "dönüş noktası", "turning point", "Umkehrpunkt") }),
        text: X((w) => w("Bir kayak pistinin 37° eğimli buzlu rampasında bir çocuk, kızağını rampa boyunca yukarı doğru {v0} m/s süratle itip bırakıyor. Kızak bir yerde durup geri kayıyor ve rampanın dibine dönüyor. Kızakla buz arasındaki sürtünme katsayısı {mu} olduğuna göre kızak dibe kaç m/s süratle döner? (sin 37° = 0,6; cos 37° = 0,8; g = 10 m/s²)",
          "On a 37° icy ramp of a ski slope, a child pushes a sled up along the ramp and lets go at {v0} m/s. The sled stops somewhere, slides back and returns to the bottom of the ramp. If the friction coefficient between sled and ice is {mu}, at what speed does the sled return to the bottom, in m/s? (sin 37° = 0.6; cos 37° = 0.8; g = 10 m/s²)",
          "Auf einer 37° steilen, vereisten Rampe einer Skipiste stößt ein Kind einen Schlitten mit {v0} m/s die Rampe hinauf und lässt los. Der Schlitten hält irgendwo an, rutscht zurück und kehrt zum Fuß der Rampe zurück. Mit welcher Geschwindigkeit kommt er unten an, wenn die Reibungszahl {mu} ist, in m/s? (sin 37° = 0,6; cos 37° = 0,8; g = 10 m/s²)")),
        steps: X((w) => [
          w("Çıkış: ½·{v0}² = 10·d·({=0.6+0.8*mu:2}) → d = {=v0*v0/(20*(0.6+0.8*mu)):2} m.", "Going up: ½·{v0}² = 10·d·({=0.6+0.8*mu:2}) → d = {=v0*v0/(20*(0.6+0.8*mu)):2} m.", "Aufwärts: ½·{v0}² = 10·d·({=0.6+0.8*mu:2}) → d = {=v0*v0/(20*(0.6+0.8*mu)):2} m."),
          w("İniş: ½·v² = 10·d·({=0.6-0.8*mu:2}) → v ≈ {=v0*sqrt((0.6-0.8*mu)/(0.6+0.8*mu)):1} m/s.", "Coming down: ½·v² = 10·d·({=0.6-0.8*mu:2}) → v ≈ {=v0*sqrt((0.6-0.8*mu)/(0.6+0.8*mu)):1} m/s.", "Abwärts: ½·v² = 10·d·({=0.6-0.8*mu:2}) → v ≈ {=v0*sqrt((0.6-0.8*mu)/(0.6+0.8*mu)):1} m/s.")]),
      },
      { // k3 gidiş-dönüşte açığa çıkan ısı
        vars: { mu: { values: [0.45, 0.5] }, m: { values: [2, 4] }, v0: { values: [4, 6, 8, 10] } },
        answer: "0.8 * mu * m * v0 * v0 / (0.6 + 0.8 * mu)", unit: "J", decimals: 0,
        distractors: ["0.4 * mu * m * v0 * v0 / (0.6 + 0.8 * mu)", "0.5 * m * v0 * v0", "0.5 * m * v0 * v0 * (0.6 - 0.8 * mu) / (0.6 + 0.8 * mu)", "0.3 * m * v0 * v0"],
        figure: (v, f) => egik(f, v, { donus: true, d: FC(f, "en üst nokta", "highest point", "höchster Punkt"), not: "m = " + f.n(v.m) + " kg" }),
        text: X((w) => w("Bir depoda {m} kg'lık bir koli, 37° eğimli bir yükleme rampasının dibinden rampa boyunca yukarı {v0} m/s süratle fırlatılıyor; koli en üst noktaya çıktıktan sonra kayarak yeniden dibe iniyor. Koli ile rampa arasındaki sürtünme katsayısı {mu} ise bu gidiş-dönüş boyunca sürtünmeyle ısıya dönüşen enerji kaç J'dür? (sin 37° = 0,6; cos 37° = 0,8; g = 10 m/s²)",
          "In a warehouse, a {m} kg parcel is launched at {v0} m/s up along a 37° loading ramp from its bottom; after reaching its highest point it slides back down to the bottom. If the friction coefficient between parcel and ramp is {mu}, how much energy is turned into heat by friction over this round trip, in J? (sin 37° = 0.6; cos 37° = 0.8; g = 10 m/s²)",
          "In einem Lager wird ein {m}-kg-Paket vom Fuß einer 37°-Laderampe mit {v0} m/s die Rampe hinauf gestoßen; nach dem höchsten Punkt rutscht es wieder nach unten. Wie viel Energie wird auf dem Hin- und Rückweg durch Reibung in Wärme umgewandelt, wenn die Reibungszahl {mu} ist, in J? (sin 37° = 0,6; cos 37° = 0,8; g = 10 m/s²)")),
        steps: X((w) => [
          w("Çıkış yolu: d = {=v0*v0} / (20·{=0.6+0.8*mu:2}) ≈ {=v0*v0/(20*(0.6+0.8*mu)):2} m. Sürtünme kuvveti {mu}·{m}·10·0,8 = {=8*mu*m:1} N.", "Distance up: d = {=v0*v0} / (20·{=0.6+0.8*mu:2}) ≈ {=v0*v0/(20*(0.6+0.8*mu)):2} m. Friction force {mu}·{m}·10·0.8 = {=8*mu*m:1} N.", "Weg nach oben: d = {=v0*v0} / (20·{=0.6+0.8*mu:2}) ≈ {=v0*v0/(20*(0.6+0.8*mu)):2} m. Reibungskraft {mu}·{m}·10·0,8 = {=8*mu*m:1} N."),
          w("Sürtünme hem çıkışta hem inişte d yolu boyunca iş yapar: Q = 2·{=8*mu*m:1}·d ≈ {=0.8*mu*m*v0*v0/(0.6+0.8*mu):0} J.", "Friction acts over d both up and down: Q = 2·{=8*mu*m:1}·d ≈ {=0.8*mu*m*v0*v0/(0.6+0.8*mu):0} J.", "Reibung wirkt auf d hin und zurück: Q = 2·{=8*mu*m:1}·d ≈ {=0.8*mu*m*v0*v0/(0.6+0.8*mu):0} J.")]),
      },
      { // k4 ölçülen yoldan sürtünme katsayısı
        vars: { mu: { values: [0.15, 0.25, 0.45, 0.5] }, v0: { values: [4, 6, 8, 10, 12] }, d: "v0 * v0 / (20 * (0.6 + 0.8 * mu))" }, where: "abs(100 * d - round(100 * d)) < 0.000001",
        answer: "mu", unit: "", decimals: 2,
        distractors: ["v0 * v0 / (20 * d) - 0.6", "(v0 * v0 / (20 * d) - 0.6) / 0.6", "0.75", "v0 * v0 / (20 * d)"],
        figure: (v, f) => egik(f, v, { d: "d = " + f.n(v.d) + " m", mu: "μ = ?" }),
        text: X((w) => w("Bir fizik laboratuvarında 37° eğimli ahşap bir yüzeyin dibinden bir tahta takoz, yüzey boyunca yukarı {v0} m/s süratle itiliyor. Takozun durana kadar yüzey boyunca {d} m kaydığı ölçülüyor. Takozla yüzey arasındaki kinetik sürtünme katsayısı kaçtır? (sin 37° = 0,6; cos 37° = 0,8; g = 10 m/s²)",
          "In a physics lab, a wooden block is pushed at {v0} m/s up along a 37° wooden surface from its bottom. It is measured to slide {d} m along the surface before stopping. What is the coefficient of kinetic friction between block and surface? (sin 37° = 0.6; cos 37° = 0.8; g = 10 m/s²)",
          "Im Physiklabor wird ein Holzklotz vom Fuß einer 37° geneigten Holzfläche mit {v0} m/s nach oben gestoßen. Er gleitet bis zum Stillstand {d} m entlang der Fläche. Wie groß ist die Gleitreibungszahl zwischen Klotz und Fläche? (sin 37° = 0,6; cos 37° = 0,8; g = 10 m/s²)")),
        steps: X((w) => [
          w("Enerji: ½·{v0}² = 10·{d}·(0,6 + 0,8·μ) → 0,6 + 0,8·μ = {=v0*v0}/(20·{d}) = {=v0*v0/(20*d):2}.", "Energy: ½·{v0}² = 10·{d}·(0.6 + 0.8·μ) → 0.6 + 0.8·μ = {=v0*v0}/(20·{d}) = {=v0*v0/(20*d):2}.", "Energie: ½·{v0}² = 10·{d}·(0,6 + 0,8·μ) → 0,6 + 0,8·μ = {=v0*v0}/(20·{d}) = {=v0*v0/(20*d):2}."),
          w("μ = ({=v0*v0/(20*d):2} − 0,6) / 0,8 = {mu}.", "μ = ({=v0*v0/(20*d):2} − 0.6) / 0.8 = {mu}.", "μ = ({=v0*v0/(20*d):2} − 0,6) / 0,8 = {mu}.")]),
      },
      { // k5 rampanın tepesindeki düzlüğe çıkış sürati
        vars: { mu: { values: [0.25, 0.5] }, L: { values: [2, 3, 4] }, v0: { values: [6, 7, 8, 9, 10] } },
        where: ["v0 * v0 - 20 * L * (0.6 + 0.8 * mu) > 1", "abs(sqrt(v0 * v0 - 20 * L * (0.6 + 0.8 * mu)) - round(sqrt(v0 * v0 - 20 * L * (0.6 + 0.8 * mu)))) < 0.000001"],
        answer: "sqrt(v0 * v0 - 20 * L * (0.6 + 0.8 * mu))", unit: "m/s", decimals: 1,
        distractors: ["sqrt(v0 * v0 - 12 * L)", "sqrt(v0 * v0 - 16 * L * mu)", "sqrt(v0 * v0 + 20 * L * (0.6 + 0.8 * mu))", "v0 * v0 - 20 * L * (0.6 + 0.8 * mu)"],
        figure: (v, f) => egik(f, v, { duz: true }),
        text: X((w) => w("Bir oyuncak araba, 37° eğimli ve {L} m uzunluğundaki bir rampanın dibinden rampa boyunca yukarı {v0} m/s süratle bırakılıyor (motoru kapalı). Rampanın tepesinde yatay bir platform başlıyor. Araba ile rampa arasındaki sürtünmeden doğan direnç katsayısı {mu} kabul edilirse araba platforma kaç m/s süratle çıkar? (sin 37° = 0,6; cos 37° = 0,8; g = 10 m/s²)",
          "A toy car (motor off) is sent at {v0} m/s up along a 37°, {L} m long ramp from its bottom. A horizontal platform starts at the top of the ramp. Taking the friction coefficient between car and ramp as {mu}, at what speed does the car reach the platform, in m/s? (sin 37° = 0.6; cos 37° = 0.8; g = 10 m/s²)",
          "Ein Spielzeugauto (Motor aus) wird vom Fuß einer 37° steilen, {L} m langen Rampe mit {v0} m/s nach oben geschickt. Oben beginnt eine waagerechte Plattform. Mit der Reibungszahl {mu} zwischen Auto und Rampe: Mit welcher Geschwindigkeit erreicht das Auto die Plattform, in m/s? (sin 37° = 0,6; cos 37° = 0,8; g = 10 m/s²)")),
        steps: X((w) => [
          w("Rampa boyunca kayıp (birim kütle için): 10·{L}·0,6 + {mu}·10·0,8·{L} = {=10*L*(0.6+0.8*mu)} J/kg.", "Loss along the ramp (per kg): 10·{L}·0.6 + {mu}·10·0.8·{L} = {=10*L*(0.6+0.8*mu)} J/kg.", "Verlust entlang der Rampe (pro kg): 10·{L}·0,6 + {mu}·10·0,8·{L} = {=10*L*(0.6+0.8*mu)} J/kg."),
          w("½·v² = ½·{v0}² − {=10*L*(0.6+0.8*mu)} → v² = {=v0*v0-20*L*(0.6+0.8*mu)} → v = {=sqrt(v0*v0-20*L*(0.6+0.8*mu))} m/s.", "½·v² = ½·{v0}² − {=10*L*(0.6+0.8*mu)} → v² = {=v0*v0-20*L*(0.6+0.8*mu)} → v = {=sqrt(v0*v0-20*L*(0.6+0.8*mu))} m/s.", "½·v² = ½·{v0}² − {=10*L*(0.6+0.8*mu)} → v² = {=v0*v0-20*L*(0.6+0.8*mu)} → v = {=sqrt(v0*v0-20*L*(0.6+0.8*mu))} m/s.")]),
      },
    ],
  });

  // Zincir: polyline boyunca halka noktaları
  const zincir = (f, p, adim) => {
    let s = "";
    for (let i = 0; i + 1 < p.length; i++) {
      const [x1, y1] = p[i], [x2, y2] = p[i + 1], L = Math.hypot(x2 - x1, y2 - y1), n = Math.max(1, Math.round(L / (adim || 7)));
      for (let k = i === 0 ? 0 : 1; k <= n; k++) s += f.circle(x1 + ((x2 - x1) * k) / n, y1 + ((y2 - y1) * k) / n, 3, "obj");
    }
    return s;
  };
  // Masa + kenardan sarkan zincir/halat. px: sarkan kısmın piksel boyu; o.halat: düz kalın çizgi
  const masaZincir = (f, v, o) => {
    const s = f.svg(320, 220), ap = o.px;
    s.add(f.rect(30, 96, 190, 10, "obj"), f.line(44, 106, 44, 200, "thick"), f.line(206, 106, 206, 200, "thick"), f.ground(20, 300, 200));
    const p = [[80, 92], [222, 92], [224, 96 + 2], [224, 100 + ap]];
    s.add(o.halat ? f.line(80, 92, 222, 92, "thick") + f.line(224, 98, 224, 100 + ap, "thick") : zincir(f, p));
    s.add(f.dimV(240, 98, 100 + ap, o.a, false), f.text(20, 30, o.L, { a: "start" }));
    if (o.halat) s.add(f.rect(226, 182, 94, 18, "liq"));
    if (o.el) s.add(f.arrow(66, 92, 30, 92, "acc", 8), f.text(26, 82, "F", { a: "end", halo: true }));
    if (o.not) s.add(f.text(300, 30, o.not, { a: "end" }));
    return s;
  };

  // ---------- Aile "enerji-zincir-masa" (11 | enerji | zor) ----------
  QB.add({
    id: "fiz11-enerji-zincir-masa-zor", subject: "fizik", topic: "enerji", grade: 11, level: 3,
    aile: "enerji-zincir-masa",
    unit: "m/s", decimals: 1,
    scenarios: [
      { // k1 masadan kayan zincirin son halkasının sürati
        vars: { L: { values: [1.2, 1.6, 2, 2.4] }, a: { values: [0.3, 0.4, 0.5] } },
        answer: "sqrt(10 * (L * L - a * a) / L)",
        distractors: ["sqrt(20 * (L - a))", "sqrt(10 * L)", "sqrt(20 * L)", "sqrt(10 * (L - a))"],
        figure: (v, f) => masaZincir(f, v, { px: 24 + 50 * v.a, a: "a = " + f.n(v.a) + " m", L: FC(f, "toplam ", "total ", "gesamt ") + "L = " + f.n(v.L) + " m" }),
        text: X((w) => w("Sürtünmesiz yatay bir masanın üzerinde duran {L} m uzunluğundaki türdeş bir zincirin {a} m'lik kısmı masanın kenarından aşağı sarkmaktadır. Zincir durgun hâlden serbest bırakılıyor. Zincirin son halkası masanın kenarından ayrılırken zincirin sürati kaç m/s olur? (g = 10 m/s²)",
          "A uniform chain {L} m long lies on a frictionless horizontal table with {a} m of it hanging over the edge. The chain is released from rest. What is the chain's speed as its last link leaves the edge of the table, in m/s? (g = 10 m/s²)",
          "Eine gleichmäßige, {L} m lange Kette liegt auf einem reibungsfreien waagerechten Tisch, {a} m davon hängen über die Kante. Die Kette wird aus der Ruhe losgelassen. Wie schnell ist die Kette, wenn das letzte Glied die Tischkante verlässt, in m/s? (g = 10 m/s²)")),
        steps: X((w) => [
          w("Masa düzeyini sıfır alalım. Başta sarkan kısmın ağırlık merkezi {a}/2 m aşağıda, sonda tüm zincirin ağırlık merkezi {L}/2 m aşağıdadır.", "Take the table level as zero. At first the hanging part's centre of mass is {a}/2 m below; at the end the whole chain's centre of mass is {L}/2 m below.", "Nullniveau auf Tischhöhe. Anfangs liegt der Schwerpunkt des hängenden Teils {a}/2 m tiefer, am Ende der der ganzen Kette {L}/2 m tiefer."),
          w("Kütle m ise kayıp: m·10·({L}² − {a}²)/(2·{L}) = ½·m·v² → v ≈ {=sqrt(10*(L*L-a*a)/L):1} m/s.", "With mass m the loss is m·10·({L}² − {a}²)/(2·{L}) = ½·m·v² → v ≈ {=sqrt(10*(L*L-a*a)/L):1} m/s.", "Mit der Masse m: m·10·({L}² − {a}²)/(2·{L}) = ½·m·v² → v ≈ {=sqrt(10*(L*L-a*a)/L):1} m/s.")]),
      },
      { // k2 zincirin potansiyel enerji kaybı
        vars: { m: { values: [2, 3, 4] }, L: { values: [1, 2] }, a: { values: [0.2, 0.4, 0.5] } },
        where: ["abs(abs(10 * (m * 10 * (L * L - a * a) / (2 * L)) - floor(10 * (m * 10 * (L * L - a * a) / (2 * L)))) - 0.5) > 0.000001"],
        answer: "m * 10 * (L * L - a * a) / (2 * L)", unit: "J", decimals: 1,
        distractors: ["m * 10 * (L - a)", "m * 10 * L / 2", "m * 10 * (L - a) / 2", "m * 10 * (L * L - a * a) / L"],
        figure: (v, f) => masaZincir(f, v, { px: 24 + 50 * v.a, a: "a = " + f.n(v.a) + " m", L: "L = " + f.n(v.L) + " m", not: "m = " + f.n(v.m) + " kg" }),
        text: X((w) => w("Bir atölye tezgâhının sürtünmesiz kenarına {m} kg kütleli ve {L} m uzunluğunda bir bisiklet zinciri konmuş, zincirin {a} m'si tezgâhtan sarkıyor. Zincir bırakılıp tamamen tezgâhtan kaydığı ana kadar yerçekimi potansiyel enerjisi kaç J azalır? (Zincir türdeş, g = 10 m/s²)",
          "A {m} kg bicycle chain {L} m long is placed at the frictionless edge of a workbench with {a} m of it hanging off. By how much does its gravitational potential energy decrease from release until it has slid completely off the bench, in J? (Uniform chain, g = 10 m/s²)",
          "Eine {m} kg schwere, {L} m lange Fahrradkette liegt an der reibungsfreien Kante einer Werkbank, {a} m hängen herab. Um wie viel nimmt ihre potentielle Energie ab, vom Loslassen bis sie ganz von der Bank gerutscht ist, in J? (Gleichmäßige Kette, g = 10 m/s²)")),
        steps: X((w) => [
          w("Sarkan kısmın kütlesi {m}·{a}/{L} kg, ağırlık merkezi {a}/2 m aşağıda; sonda {m} kg'ın tümü {L}/2 m aşağıda.", "The hanging part has mass {m}·{a}/{L} kg with centre of mass {a}/2 m down; at the end all {m} kg is {L}/2 m down.", "Der hängende Teil hat {m}·{a}/{L} kg mit Schwerpunkt {a}/2 m tiefer; am Ende liegen alle {m} kg {L}/2 m tiefer."),
          w("ΔU = {m}·10·({L}/2) − {m}·({a}/{L})·10·({a}/2) = {m}·10·({L}² − {a}²)/(2·{L}) ≈ {=m*10*(L*L-a*a)/(2*L):1} J.", "ΔU = {m}·10·({L}/2) − {m}·({a}/{L})·10·({a}/2) = {m}·10·({L}² − {a}²)/(2·{L}) ≈ {=m*10*(L*L-a*a)/(2*L):1} J.", "ΔU = {m}·10·({L}/2) − {m}·({a}/{L})·10·({a}/2) = {m}·10·({L}² − {a}²)/(2·{L}) ≈ {=m*10*(L*L-a*a)/(2*L):1} J.")]),
      },
      { // k3 güverteden denize sarkan halat (yarısı sarkık)
        vars: { L: { values: [1.2, 2, 2.4, 3, 4.8] } },
        answer: "sqrt(7.5 * L)",
        distractors: ["sqrt(10 * L)", "sqrt(5 * L)", "sqrt(2.5 * L)", "sqrt(15 * L)"],
        figure: (v, f) => masaZincir(f, v, { px: 64, halat: true, a: "L/2", L: "L = " + f.n(v.L) + " m" }),
        text: X((w) => w("Bir teknenin ıslak ve kaygan güvertesinde duran {L} m uzunluğundaki türdeş bir halatın tam yarısı küpeşteden aşağı sarkıyor. Halat kendiliğinden kaymaya başlıyor. Halatın ucu küpeşteden ayrıldığı anda halatın sürati kaç m/s'dir? (Sürtünmeyi ihmal edin, g = 10 m/s²)",
          "On the wet, slippery deck of a boat, exactly half of a uniform rope {L} m long hangs over the gunwale. The rope starts to slide by itself. What is the rope's speed at the moment its end leaves the gunwale, in m/s? (Ignore friction, g = 10 m/s²)",
          "Auf dem nassen, glatten Deck eines Boots hängt genau die Hälfte eines gleichmäßigen, {L} m langen Taus über die Reling. Das Tau beginnt von selbst zu rutschen. Wie schnell ist es, wenn sein Ende die Reling verlässt, in m/s? (Reibung vernachlässigen, g = 10 m/s²)")),
        steps: X((w) => [
          w("Başta sarkan yarının ağırlık merkezi {L}/4 m, sonda tüm halatınki {L}/2 m aşağıdadır.", "At first the hanging half's centre of mass is {L}/4 m down; at the end the whole rope's is {L}/2 m down.", "Anfangs liegt der Schwerpunkt der hängenden Hälfte {L}/4 m tiefer, am Ende der des ganzen Taus {L}/2 m tiefer."),
          w("Kayıp: m·10·{L}/2 − (m/2)·10·{L}/4 = m·10·(3/8)·{L} = ½·m·v² → v = √(7,5·{L}) ≈ {=sqrt(7.5*L):1} m/s.", "Loss: m·10·{L}/2 − (m/2)·10·{L}/4 = m·10·(3/8)·{L} = ½·m·v² → v = √(7.5·{L}) ≈ {=sqrt(7.5*L):1} m/s.", "Verlust: m·10·{L}/2 − (m/2)·10·{L}/4 = m·10·(3/8)·{L} = ½·m·v² → v = √(7,5·{L}) ≈ {=sqrt(7.5*L):1} m/s.")]),
      },
      { // k4 sarkan kısmı yavaşça geri çekme işi
        vars: { m: { values: [2, 4, 6] }, L: { values: [2, 3] }, a: { values: [0.6, 0.9, 1.2] } },
        where: ["abs(abs(10 * (m * 10 * a * a / (2 * L)) - floor(10 * (m * 10 * a * a / (2 * L)))) - 0.5) > 0.000001"],
        answer: "m * 10 * a * a / (2 * L)", unit: "J", decimals: 1,
        distractors: ["m * 10 * a / 2", "m * 10 * a * a / L", "m * 10 * a", "m * 10 * a * a / (4 * L)"],
        figure: (v, f) => masaZincir(f, v, { px: 20 + 50 * v.a, a: "a = " + f.n(v.a) + " m", L: "L = " + f.n(v.L) + " m", el: true, not: "m = " + f.n(v.m) + " kg" }),
        text: X((w) => w("Kütlesi {m} kg ve uzunluğu {L} m olan türdeş bir zincirin {a} m'lik kısmı bir masanın kenarından sarkıyor; zincirin geri kalanı masadadır. Bir öğrenci zinciri yatay kuvvetle çok yavaş çekerek sarkan kısmın tamamını masanın üstüne alıyor. Masa sürtünmesiz ise öğrencinin yaptığı iş en az kaç J'dür? (g = 10 m/s²)",
          "A uniform chain of mass {m} kg and length {L} m has {a} m hanging over the edge of a table; the rest of it lies on the table. A student pulls the chain very slowly with a horizontal force until the whole hanging part is on the table. If the table is frictionless, what is the least work the student does, in J? (g = 10 m/s²)",
          "Von einer gleichmäßigen Kette mit {m} kg und {L} m Länge hängen {a} m über die Tischkante, der Rest liegt auf dem Tisch. Ein Schüler zieht die Kette sehr langsam waagerecht, bis der ganze hängende Teil auf dem Tisch liegt. Wie groß ist die Arbeit mindestens, wenn der Tisch reibungsfrei ist, in J? (g = 10 m/s²)")),
        steps: X((w) => [
          w("Sarkan parçanın kütlesi {m}·{a}/{L} = {=m*a/L:2} kg; ağırlık merkezi {a}/2 = {=a/2:2} m yükseltilir.", "The hanging part's mass is {m}·{a}/{L} = {=m*a/L:2} kg; its centre of mass is raised {a}/2 = {=a/2:2} m.", "Der hängende Teil hat {m}·{a}/{L} = {=m*a/L:2} kg; sein Schwerpunkt wird um {a}/2 = {=a/2:2} m angehoben."),
          w("Yavaş çekmede iş = potansiyel enerji artışı: {=m*a/L:2}·10·{=a/2:2} ≈ {=m*10*a*a/(2*L):1} J.", "Pulling slowly, work = potential energy gain: {=m*a/L:2}·10·{=a/2:2} ≈ {=m*10*a*a/(2*L):1} J.", "Bei langsamem Ziehen ist die Arbeit = Zunahme der potentiellen Energie: {=m*a/L:2}·10·{=a/2:2} ≈ {=m*10*a*a/(2*L):1} J.")]),
      },
      { // k5 çivi üzerinden kayan zincir
        vars: { a: { values: [1.2, 1.5, 1.6, 2] }, b: { values: [0.4, 0.5, 0.8] } },
        answer: "sqrt(20 * a * b / (a + b))",
        distractors: ["sqrt(20 * (a - b))", "sqrt(20 * b)", "sqrt(10 * (a + b))", "sqrt(10 * a * b / (a + b))"],
        figure: (v, f) => {
          const s = f.svg(300, 220), A = 40 + 60 * v.a, B = 40 + 60 * v.b;
          s.add(f.line(150, 14, 150, 30, "thick"), f.rect(120, 8, 60, 6, "obj"), f.circle(150, 40, 9, "obj"),
            zincir(f, [[141, 42], [141, 42 + A]]), zincir(f, [[159, 42], [159, 42 + B]]), zincir(f, [[143, 34], [150, 30], [157, 34]], 5),
            f.dimV(126, 42, 42 + A, "a = " + f.n(v.a) + " m", true), f.dimV(174, 42, 42 + B, "b = " + f.n(v.b) + " m", false),
            f.text(240, 200, FC(f, "çivi sürtünmesiz", "frictionless peg", "reibungsfreier Stift"), { cls: "mut" }));
          return s;
        },
        text: X((w) => w("Duvara çakılı sürtünmesiz ve çok ince bir çivinin üzerine türdeş bir zincir asılmıştır; zincirin bir tarafı {a} m, öbür tarafı {b} m uzunluğundadır. Zincir durgun hâlden serbest bırakılınca uzun taraf aşağı inmeye başlıyor. Zincir çividen tamamen ayrıldığı anda sürati kaç m/s olur? (g = 10 m/s²)",
          "A uniform chain is hung over a very thin, frictionless peg in a wall; one side is {a} m long and the other {b} m. Released from rest, the long side starts to go down. What is the chain's speed at the moment it leaves the peg completely, in m/s? (g = 10 m/s²)",
          "Eine gleichmäßige Kette hängt über einem sehr dünnen, reibungsfreien Stift in der Wand; eine Seite ist {a} m, die andere {b} m lang. Aus der Ruhe losgelassen, sinkt die lange Seite. Wie schnell ist die Kette, wenn sie den Stift ganz verlässt, in m/s? (g = 10 m/s²)")),
        steps: X((w) => [
          w("Çivi düzeyini sıfır alalım; uzunluk L = {=a+b:1} m, birim uzunluk kütlesi λ. Başta U₀ = −λ·10·({a}² + {b}²)/2, sonda U = −λ·10·L²/2.", "Take the peg level as zero; length L = {=a+b:1} m, mass per length λ. Initially U₀ = −λ·10·({a}² + {b}²)/2; finally U = −λ·10·L²/2.", "Nullniveau am Stift; Länge L = {=a+b:1} m, Masse pro Länge λ. Anfangs U₀ = −λ·10·({a}² + {b}²)/2, am Ende U = −λ·10·L²/2."),
          w("Kayıp λ·10·{a}·{b} = ½·λ·L·v² → v = √(20·{a}·{b}/{=a+b:1}) ≈ {=sqrt(20*a*b/(a+b)):1} m/s.", "Loss λ·10·{a}·{b} = ½·λ·L·v² → v = √(20·{a}·{b}/{=a+b:1}) ≈ {=sqrt(20*a*b/(a+b)):1} m/s.", "Verlust λ·10·{a}·{b} = ½·λ·L·v² → v = √(20·{a}·{b}/{=a+b:1}) ≈ {=sqrt(20*a*b/(a+b)):1} m/s.")]),
      },
    ],
  });

  QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
})();
