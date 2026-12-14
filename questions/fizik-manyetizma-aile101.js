// FİZİK · manyetizma (10. sınıf programı, Maarif 11) — aile101 (#156): yaylara asılı akımlı çubuk/çerçeve (zor).
//   Yay kuvveti + ağırlık + manyetik kuvvet (F = B·I·L) dengesi; akım yönü sağ el kuralıyla kuvvetin yönünü belirler.
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile101.js) yeniden hesaplar. g = 10 m/s².
(function () {
  "use strict";
  const T0 = QB.templates.length;
  const { X, FC } = QB.ORTAK;
  const etiketler = (s, f, x, y0, et, dy = 20) => et.forEach((t, i) => s.add(f.text(x, y0 + i * dy, t, { a: "start", halo: true })));
  const olceksiz = (s, f) => s.add(f.text(436, 192, FC(f, "(ölçeksiz)", "(not to scale)", "(nicht maßstäblich)"), { a: "end", cls: "mut" }));
  const herYay = (f, k) => "k₁ = k₂ = " + f.n(k) + " N/m"; // iki özdeş yay
  // İki yaylı çubuk sahnesi: çubuk 110–290, alan 150–250 (L), yaylar x = 126 ve 274.
  const ikiYay = (v, f, o) => {
    const s = f.svg(440, 200);
    s.add(f.yayliCubuk(Object.assign({ cx: 200, yT: 22, yc: 112, w: 180, alan: [150, 250, 58, 152], adB: "B", adL: "L = " + f.n(v.L) + " cm", adK: "k" }, o)));
    olceksiz(s, f);
    return s;
  };
  const sagEl = (w, yon) => yon > 0
    ? w("Sağ el kuralı: akım sağa, alan sayfadan içeri ⇒ manyetik kuvvet yukarı doğrudur ve büyüklüğü F = B·I·L'dir.", "Right-hand rule: current to the right, field into the page ⇒ the magnetic force points upwards, with magnitude F = B·I·L.", "Rechte-Hand-Regel: Strom nach rechts, Feld in die Blattebene ⇒ die magnetische Kraft zeigt nach oben, Betrag F = B·I·L.")
    : w("Sağ el kuralı: akım sola, alan sayfadan içeri ⇒ manyetik kuvvet aşağı doğrudur ve büyüklüğü F = B·I·L'dir.", "Right-hand rule: current to the left, field into the page ⇒ the magnetic force points downwards, with magnitude F = B·I·L.", "Rechte-Hand-Regel: Strom nach links, Feld in die Blattebene ⇒ die magnetische Kraft zeigt nach unten, Betrag F = B·I·L.");

  // ---------- fiz10-manyetizma-yayli-cubuk-zor: yay kuvveti + ağırlık + B·I·L dengesi ----------
  QB.add({
    id: "fiz10-manyetizma-yayli-cubuk-zor", subject: "fizik", topic: "manyetizma", grade: 10, level: 3,
    aile: "a101-manyetizma-yayli-cubuk", outcome: "FİZ.11.2.8", beceri: ["FBAB10"], unit: "T", decimals: 2,
    scenarios: [
      { // k1 akım ters çevrilince uzama farkı → mıknatıs kutupları arasındaki B
        vars: { ky: { values: [20, 25, 40, 50] }, dx: { values: [0.8, 1.2, 1.6] }, x1: { values: [3, 4, 5] }, I: { values: [4, 5] }, L: { values: [20, 25] }, B: "ky * dx / (I * L)" },
        answer: "B", distractors: ["2 * B", "B / 2", "ky * x1 / (I * L)", "ky * (2 * x1 - dx) / (I * L)"],
        figure: (v, f) => {
          const s = ikiYay(v, f, { akim: 1, adI: "I" });
          etiketler(s, f, 306, 40, [herYay(f, v.ky), "I = " + f.n(v.I) + " A", "x₁ = " + f.n(v.x1) + " cm", "x₂ = " + f.n(Math.round((v.x1 - v.dx) * 10) / 10) + " cm"]);
          return s;
        },
        text: X((w) => w("Bir okul laboratuvarında, büyük bir mıknatısın kutupları arasındaki düzgün manyetik alanı ölçmek için şekildeki düzenek kuruluyor: yay sabiti k = {ky} N/m olan özdeş iki düşey yaya asılı yatay bakır çubuğun L = {L} cm'lik kısmı, sayfadan içeri doğru olan alanın içindedir. Çubuktan I = {I} A akım şekildeki yönde geçerken yayların her biri x₁ = {x1} cm, akım ters çevrildiğinde ise x₂ = {=x1-dx:1} cm uzamış olarak dengeye geliyor. Buna göre manyetik alanın büyüklüğü kaç T'dır? (g = 10 m/s²)",
          "In a school laboratory the set-up in the figure is used to measure the uniform magnetic field between the poles of a large magnet: a horizontal copper rod hangs from two identical vertical springs of spring constant k = {ky} N/m, and an L = {L} cm long part of the rod lies in the field, which points into the page. With a current of I = {I} A in the direction shown, each spring is stretched by x₁ = {x1} cm at equilibrium; when the current is reversed, each is stretched by x₂ = {=x1-dx:1} cm. What is the magnitude of the magnetic field, in T? (g = 10 m/s²)",
          "In einem Schullabor wird mit der Anordnung in der Abbildung das homogene Magnetfeld zwischen den Polen eines großen Magneten gemessen: Ein waagerechter Kupferstab hängt an zwei gleichen senkrechten Federn mit der Federkonstante k = {ky} N/m, und ein L = {L} cm langer Teil des Stabes liegt im Feld, das in die Blattebene zeigt. Fließt I = {I} A in der gezeigten Richtung, ist jede Feder im Gleichgewicht um x₁ = {x1} cm gedehnt; bei umgepoltem Strom um x₂ = {=x1-dx:1} cm. Wie groß ist das Magnetfeld in T? (g = 10 m/s²)")),
        steps: X((w) => [
          w("Akım bir yönde: 2·k·x₁ = m·g + F; ters yönde: 2·k·x₂ = m·g − F (kuvvet yön değiştirir, ağırlık değişmez).", "Current one way: 2·k·x₁ = m·g + F; reversed: 2·k·x₂ = m·g − F (the force reverses, the weight does not).", "Strom in einer Richtung: 2·k·x₁ = m·g + F; umgepolt: 2·k·x₂ = m·g − F (die Kraft kehrt sich um, das Gewicht nicht)."),
          w("Taraf tarafa çıkarılırsa 4·k·(x₁ − x₂) = 2·F ⇒ F = k·(x₁ − x₂) = {ky} · {=dx/100:3} = {=ky*dx/100:3} N.", "Subtracting: 4·k·(x₁ − x₂) = 2·F ⇒ F = k·(x₁ − x₂) = {ky} · {=dx/100:3} = {=ky*dx/100:3} N.", "Subtraktion: 4·k·(x₁ − x₂) = 2·F ⇒ F = k·(x₁ − x₂) = {ky} · {=dx/100:3} = {=ky*dx/100:3} N."),
          w("B = F / (I·L) = {=ky*dx/100:3} / ({I} · {=L/100:2}) = {=B:2} T.", "B = F / (I·L) = {=ky*dx/100:3} / ({I} · {=L/100:2}) = {=B:2} T.", "B = F / (I·L) = {=ky*dx/100:3} / ({I} · {=L/100:2}) = {=B:2} T.")]),
      },
      { // k2 akım açılınca kuvvet yukarı → yeni uzama
        unit: "cm", decimals: 2,
        vars: { m: { values: [60, 80, 100] }, ky: { values: [20, 25] }, B: { values: [0.2, 0.25, 0.4] }, I: { values: [2, 3, 4] }, L: { values: [20, 25] }, F: "B * I * L / 100", x: "(m / 100 - F) / (2 * ky) * 100" },
        answer: "x", distractors: ["(m / 100 + F) / (2 * ky) * 100", "m / (2 * ky)", "x / 2", "(m / 100 + F) / ky * 100"],
        figure: (v, f) => {
          const s = ikiYay(v, f, { akim: 1, adI: "I" });
          etiketler(s, f, 306, 40, [herYay(f, v.ky), "m = " + f.n(v.m) + " g", "B = " + f.n(v.B) + " T", "I = " + f.n(v.I) + " A"]);
          return s;
        },
        text: X((w) => w("Kütlesi {m} g olan yatay iletken bir çubuk, yay sabiti k = {ky} N/m olan özdeş iki düşey yaya asılıdır. Çubuğun L = {L} cm'lik kısmı, sayfadan içeri doğru B = {B} T büyüklüğündeki düzgün manyetik alanın içindedir (şekil). Çubuktan şekildeki yönde (sağa) I = {I} A akım geçirildiğinde, denge konumunda yayların her biri kaç cm uzamış olur? (g = 10 m/s²; esnek bağlantı tellerinin etkisi önemsizdir.)",
          "A horizontal conducting rod of mass {m} g hangs from two identical vertical springs of spring constant k = {ky} N/m. An L = {L} cm long part of the rod lies in a uniform magnetic field of B = {B} T pointing into the page (figure). When a current of I = {I} A flows through the rod in the direction shown (to the right), by how many cm is each spring stretched at equilibrium? (g = 10 m/s²; the flexible leads have no effect.)",
          "Ein waagerechter leitender Stab der Masse {m} g hängt an zwei gleichen senkrechten Federn mit der Federkonstante k = {ky} N/m. Ein L = {L} cm langer Teil des Stabes liegt in einem homogenen Magnetfeld von B = {B} T, das in die Blattebene zeigt (Abbildung). Fließt durch den Stab ein Strom I = {I} A in der gezeigten Richtung (nach rechts), um wie viel cm ist dann jede Feder im Gleichgewicht gedehnt? (g = 10 m/s²; die flexiblen Zuleitungen sind ohne Einfluss.)")),
        steps: X((w) => [
          sagEl(w, 1),
          w("F = B·I·L = {B} · {I} · {=L/100:2} = {=F:2} N; ağırlık m·g = {=m/1000:2} · 10 = {=m/100:2} N.", "F = B·I·L = {B} · {I} · {=L/100:2} = {=F:2} N; weight m·g = {=m/1000:2} · 10 = {=m/100:2} N.", "F = B·I·L = {B} · {I} · {=L/100:2} = {=F:2} N; Gewicht m·g = {=m/1000:2} · 10 = {=m/100:2} N."),
          w("Denge: 2·k·x + F = m·g ⇒ x = ({=m/100:2} − {=F:2}) / (2 · {ky}) = {=x/100:4} m = {=x:2} cm.", "Equilibrium: 2·k·x + F = m·g ⇒ x = ({=m/100:2} − {=F:2}) / (2 · {ky}) = {=x/100:4} m = {=x:2} cm.", "Gleichgewicht: 2·k·x + F = m·g ⇒ x = ({=m/100:2} − {=F:2}) / (2 · {ky}) = {=x/100:4} m = {=x:2} cm.")]),
      },
      { // k3 yayların gerilmesiz kalması için gereken akım
        unit: "A", decimals: 1,
        vars: { ky: { values: [20, 25, 40] }, x0: { values: [1, 1.5, 2] }, B: { values: [0.4, 0.5, 0.8] }, L: { values: [20, 25] }, I: "2 * ky * x0 / (B * L)" },
        answer: "I", distractors: ["I / 2", "2 * I", "4 * I", "I / 4"],
        figure: (v, f) => {
          const s = ikiYay(v, f, { akim: 1, adI: "I = ?" });
          etiketler(s, f, 306, 40, [herYay(f, v.ky), "x₀ = " + f.n(v.x0) + " cm (I = 0)", "B = " + f.n(v.B) + " T"]);
          return s;
        },
        text: X((w) => w("Bir bilim şenliğinde “manyetik kaldırma” gösterisi hazırlanıyor: yay sabiti k = {ky} N/m olan özdeş iki düşey yaya asılı yatay alüminyum çubuktan akım geçmezken yayların her biri x₀ = {x0} cm uzamış durumdadır. Çubuğun L = {L} cm'lik kısmı, sayfadan içeri doğru B = {B} T'lık düzgün manyetik alanın içindedir (şekil). Çubuktan şekildeki yönde (sağa) en az kaç A akım geçirilirse yaylar hiç gerilmez (doğal uzunluklarına döner)? (g = 10 m/s²)",
          "A “magnetic levitation” demonstration is being prepared for a science fair: a horizontal aluminium rod hangs from two identical vertical springs of spring constant k = {ky} N/m, and with no current in the rod each spring is stretched by x₀ = {x0} cm. An L = {L} cm long part of the rod lies in a uniform magnetic field of B = {B} T pointing into the page (figure). What is the smallest current, in A, flowing through the rod in the direction shown (to the right), for which the springs are not stretched at all (they return to their natural length)? (g = 10 m/s²)",
          "Für ein Wissenschaftsfest wird eine Vorführung „magnetisches Schweben“ vorbereitet: Ein waagerechter Aluminiumstab hängt an zwei gleichen senkrechten Federn mit der Federkonstante k = {ky} N/m; ohne Strom ist jede Feder um x₀ = {x0} cm gedehnt. Ein L = {L} cm langer Teil des Stabes liegt in einem homogenen Magnetfeld von B = {B} T, das in die Blattebene zeigt (Abbildung). Welcher Strom in A muss mindestens in der gezeigten Richtung (nach rechts) durch den Stab fließen, damit die Federn gar nicht mehr gedehnt sind (ihre natürliche Länge haben)? (g = 10 m/s²)")),
        steps: X((w) => [
          w("Akımsız denge: m·g = 2·k·x₀ = 2 · {ky} · {=x0/100:3} = {=2*ky*x0/100:2} N.", "Equilibrium without current: m·g = 2·k·x₀ = 2 · {ky} · {=x0/100:3} = {=2*ky*x0/100:2} N.", "Gleichgewicht ohne Strom: m·g = 2·k·x₀ = 2 · {ky} · {=x0/100:3} = {=2*ky*x0/100:2} N."),
          sagEl(w, 1),
          w("Yaylar gerilmesizken manyetik kuvvet ağırlığı tek başına taşır: B·I·L = m·g ⇒ I = {=2*ky*x0/100:2} / ({B} · {=L/100:2}) = {=I:1} A.", "With the springs unstretched the magnetic force alone carries the weight: B·I·L = m·g ⇒ I = {=2*ky*x0/100:2} / ({B} · {=L/100:2}) = {=I:1} A.", "Bei ungedehnten Federn trägt die magnetische Kraft allein das Gewicht: B·I·L = m·g ⇒ I = {=2*ky*x0/100:2} / ({B} · {=L/100:2}) = {=I:1} A.")]),
      },
      { // k4 akım sola → kuvvet aşağı; uzamadan çubuğun kütlesi
        unit: "g", decimals: 0,
        vars: { ky: { values: [20, 25, 40] }, x1: { values: [2, 2.5, 3] }, B: { values: [0.2, 0.25] }, I: { values: [2, 4] }, L: { values: [20, 25] }, m: "2 * ky * x1 - B * I * L" },
        answer: "m", distractors: ["2 * ky * x1 + B * I * L", "2 * ky * x1", "ky * x1", "m / 2"],
        figure: (v, f) => {
          const s = ikiYay(v, f, { akim: -1, adI: "I" });
          etiketler(s, f, 306, 40, [herYay(f, v.ky), "x = " + f.n(v.x1) + " cm", "B = " + f.n(v.B) + " T", "I = " + f.n(v.I) + " A", "m = ?"]);
          return s;
        },
        text: X((w) => w("Terazi bulunmayan bir atölyede, iletken bir çubuğun kütlesi manyetik kuvvetten yararlanılarak bulunuyor. Çubuk, yay sabiti k = {ky} N/m olan özdeş iki düşey yaya yatay olarak asılmıştır ve L = {L} cm'lik kısmı, sayfadan içeri doğru B = {B} T'lık düzgün manyetik alanın içindedir (şekil). Çubuktan şekildeki yönde (sola) I = {I} A akım geçerken yayların her biri x = {x1} cm uzamış olarak dengededir. Çubuğun kütlesi kaç g'dır? (g = 10 m/s²)",
          "In a workshop without a balance, the mass of a conducting rod is found with the help of the magnetic force. The rod hangs horizontally from two identical vertical springs of spring constant k = {ky} N/m, and an L = {L} cm long part of it lies in a uniform magnetic field of B = {B} T pointing into the page (figure). With a current of I = {I} A in the direction shown (to the left), each spring is stretched by x = {x1} cm at equilibrium. What is the mass of the rod, in g? (g = 10 m/s²)",
          "In einer Werkstatt ohne Waage wird die Masse eines leitenden Stabes mit Hilfe der magnetischen Kraft bestimmt. Der Stab hängt waagerecht an zwei gleichen senkrechten Federn mit der Federkonstante k = {ky} N/m, und ein L = {L} cm langer Teil von ihm liegt in einem homogenen Magnetfeld von B = {B} T, das in die Blattebene zeigt (Abbildung). Fließt I = {I} A in der gezeigten Richtung (nach links), ist jede Feder im Gleichgewicht um x = {x1} cm gedehnt. Wie groß ist die Masse des Stabes in g? (g = 10 m/s²)")),
        steps: X((w) => [
          sagEl(w, -1),
          w("F = B·I·L = {B} · {I} · {=L/100:2} = {=B*I*L/100:2} N; yay kuvvetlerinin toplamı 2·k·x = 2 · {ky} · {=x1/100:3} = {=2*ky*x1/100:2} N.", "F = B·I·L = {B} · {I} · {=L/100:2} = {=B*I*L/100:2} N; total spring force 2·k·x = 2 · {ky} · {=x1/100:3} = {=2*ky*x1/100:2} N.", "F = B·I·L = {B} · {I} · {=L/100:2} = {=B*I*L/100:2} N; Summe der Federkräfte 2·k·x = 2 · {ky} · {=x1/100:3} = {=2*ky*x1/100:2} N."),
          w("Denge: 2·k·x = m·g + F ⇒ m·g = {=2*ky*x1/100:2} − {=B*I*L/100:2} = {=m/100:2} N ⇒ m = {=m/1000:3} kg = {=m:0} g.", "Equilibrium: 2·k·x = m·g + F ⇒ m·g = {=2*ky*x1/100:2} − {=B*I*L/100:2} = {=m/100:2} N ⇒ m = {=m/1000:3} kg = {=m:0} g.", "Gleichgewicht: 2·k·x = m·g + F ⇒ m·g = {=2*ky*x1/100:2} − {=B*I*L/100:2} = {=m/100:2} N ⇒ m = {=m/1000:3} kg = {=m:0} g.")]),
      },
      { // k5 N sarımlı çerçeve, tek yay: akım açılınca ek uzama → B (mT)
        unit: "mT", decimals: 0,
        vars: { ky: { values: [20, 40] }, dx: { values: [0.4, 0.5, 0.8] }, N: { values: [25, 50] }, I: { values: [0.4, 0.5] }, L: { values: [8, 10] }, B: "1000 * ky * dx / (N * I * L)" },
        answer: "B", distractors: ["2 * B", "B / 2", "N * B", "4 * B"],
        figure: (v, f) => {
          const s = f.svg(440, 200);
          s.add(f.yayliCubuk({ cx: 170, yT: 18, yc: 132, w: 110, tek: true, cerceve: 64, alan: [100, 240, 110, 168], akim: -1, adI: "I", adB: "B", adK: "k" }));
          s.add(f.dimH(115, 225, 178, "L = " + f.n(v.L) + " cm", true, true));
          etiketler(s, f, 276, 40, ["k = " + f.n(v.ky) + " N/m", "N = " + f.n(v.N), "I = " + f.n(v.I) + " A", "Δx = " + f.n(v.dx) + " cm"]);
          olceksiz(s, f);
          return s;
        },
        text: X((w) => w("Bir akım terazisinde, N = {N} sarımlı dikdörtgen bir tel çerçeve, yay sabiti k = {ky} N/m olan tek bir düşey yaya asılıdır. Çerçevenin L = {L} cm uzunluğundaki alt kenarı, sayfadan içeri doğru düzgün bir manyetik alanın içindedir; üst kenarı alanın dışındadır (şekil). Çerçeveden şekildeki yönde I = {I} A akım geçirildiğinde, yay akımsız duruma göre Δx = {dx} cm daha uzayarak yeniden dengeye geliyor. Manyetik alanın büyüklüğü kaç mT'dır? (Yan kenarlara etkiyen kuvvetler birbirini dengeler.)",
          "In a current balance, a rectangular wire frame with N = {N} turns hangs from a single vertical spring of spring constant k = {ky} N/m. The lower side of the frame, of length L = {L} cm, lies in a uniform magnetic field pointing into the page; the upper side is outside the field (figure). When a current of I = {I} A flows through the frame in the direction shown, the spring stretches by a further Δx = {dx} cm compared with no current and comes to equilibrium again. What is the magnitude of the magnetic field, in mT? (The forces on the vertical sides balance each other.)",
          "In einer Stromwaage hängt ein rechteckiger Drahtrahmen mit N = {N} Windungen an einer einzigen senkrechten Feder mit der Federkonstante k = {ky} N/m. Die untere Seite des Rahmens mit der Länge L = {L} cm liegt in einem homogenen Magnetfeld, das in die Blattebene zeigt; die obere Seite liegt außerhalb des Feldes (Abbildung). Fließt durch den Rahmen der Strom I = {I} A in der gezeigten Richtung, dehnt sich die Feder gegenüber dem stromlosen Zustand um weitere Δx = {dx} cm und kommt wieder ins Gleichgewicht. Wie groß ist das Magnetfeld in mT? (Die Kräfte auf die senkrechten Seiten heben sich auf.)")),
        steps: X((w) => [
          w("Ağırlık değişmediğinden ek uzamayı yalnız manyetik kuvvet yapar: F = k·Δx = {ky} · {=dx/100:3} = {=ky*dx/100:3} N (aşağı yönlü; sola akım, içeri alan).", "The weight is unchanged, so the extra stretch is due to the magnetic force alone: F = k·Δx = {ky} · {=dx/100:3} = {=ky*dx/100:3} N (downwards; current to the left, field into the page).", "Das Gewicht ändert sich nicht, die zusätzliche Dehnung bewirkt allein die magnetische Kraft: F = k·Δx = {ky} · {=dx/100:3} = {=ky*dx/100:3} N (nach unten; Strom nach links, Feld hinein)."),
          w("Alt kenarda N tel yan yana olduğundan F = N·B·I·L ⇒ B = F / (N·I·L) = {=ky*dx/100:3} / ({N} · {I} · {=L/100:2}) = {=B/1000:3} T = {=B:0} mT.", "The lower side holds N wires side by side, so F = N·B·I·L ⇒ B = F / (N·I·L) = {=ky*dx/100:3} / ({N} · {I} · {=L/100:2}) = {=B/1000:3} T = {=B:0} mT.", "An der unteren Seite liegen N Drähte nebeneinander, also F = N·B·I·L ⇒ B = F / (N·I·L) = {=ky*dx/100:3} / ({N} · {I} · {=L/100:2}) = {=B/1000:3} T = {=B:0} mT.")]),
      },
    ],
  });

  QB.templates.slice(T0).forEach((t) => { t.celdiriciIsaret = true; });
})();
