// FİZİK · enerji (11. sınıf, açık uçlu ×4) — K14 (#116), aile51.
//   yazili-enerji-mekanik-kayip-yuzde : iki konumdaki mekanik enerjiden kaybolan enerji ve yüzdesi
//   yazili-enerji-yay-gerekli-sikisma : hedef enerji için gereken yay sıkışması ve yay kuvveti
//   yazili-enerji-acili-kuvvet-is     : açılı kuvvetin işi, sürtünmenin işi ve son hız
//   yazili-enerji-yaya-dusme-sikisma  : yaya çarpma hızı, en büyük şekil değişimi ve en büyük yay kuvveti
// Şekiller ölçeklidir (aynı şekilde yatay ve düşey aynı px/m). Cevaplar kodla hesaplanır; tools/solvers-aile51.js bağımsız doğrular.
(function () {
  "use strict";
  const { X, L3 } = QB.ORTAK;
  const nf = (f, x) => f.n(x, Math.abs(x - Math.round(x)) < 1e-9 ? 0 : Math.abs(x * 10 - Math.round(x * 10)) < 1e-9 ? 1 : 2);
  const lg = (f, x, y, s, a = "start") => f.text(x, y, s, { a, cls: "mut", halo: true });
  const bt = (f, x, y, s, a = "middle") => f.text(x, y, s, { a, cls: "b", halo: true });
  const ok = (f, x1, y1, x2, y2, s, dx = 0, dy = -12, a = "middle") => f.arrow(x1, y1, x2, y2, "acc", 8) + bt(f, x2 + dx, y2 + dy, s, a);

  // ================= 1) mekanik enerji kaybı ve yüzdesi =================
  const KE1 = "0.5 * m * v1 ^ 2 + m * g * h1", KE2 = "0.5 * m * v2 ^ 2 + m * g * h2", KY = "100 * (E1 - E2) / E1";
  QB.add({
    id: "yazili-enerji-mekanik-kayip-yuzde", subject: "fizik", topic: "enerji", grade: 11, level: 2,
    aile: "aile51-enerji-kayip", type: "yazili", skills: ["hesap", "gerekce"],
    parts: [
      { kind: "number", points: 2, unit: "J", answer: "E1", decimals: 1,
        text: L3("1 konumundaki mekanik enerjiyi bulunuz.", "Find the mechanical energy at position 1.", "Bestimme die mechanische Energie in Position 1."),
        partial: [{ points: 1, text: L3("Mekanik enerjiyi kinetik ve potansiyel enerjinin toplamı olarak yazar.", "Writes the mechanical energy as the sum of kinetic and potential energy.", "Schreibt die mechanische Energie als Summe aus kinetischer und potentieller Energie.") }],
        solution: L3("E₁ = ½·m·v₁² + m·g·h₁ = ½·{m}·{v1}² + {m}·{g}·{h1} = {=E1:1} J.", "E₁ = ½·m·v₁² + m·g·h₁ = ½·{m}·{v1}² + {m}·{g}·{h1} = {=E1:1} J.", "E₁ = ½·m·v₁² + m·g·h₁ = ½·{m}·{v1}² + {m}·{g}·{h1} = {=E1:1} J.") },
      { kind: "number", points: 2, unit: "J", answer: "E2", decimals: 1,
        text: L3("2 konumundaki mekanik enerjiyi bulunuz.", "Find the mechanical energy at position 2.", "Bestimme die mechanische Energie in Position 2."),
        partial: [{ points: 1, text: L3("2 konumundaki hızı ve yüksekliği doğru kullanır.", "Uses the speed and height at position 2 correctly.", "Verwendet Geschwindigkeit und Höhe in Position 2 richtig.") }],
        solution: L3("E₂ = ½·m·v₂² + m·g·h₂ = ½·{m}·{v2}² + {m}·{g}·{h2} = {=E2:1} J.", "E₂ = ½·m·v₂² + m·g·h₂ = ½·{m}·{v2}² + {m}·{g}·{h2} = {=E2:1} J.", "E₂ = ½·m·v₂² + m·g·h₂ = ½·{m}·{v2}² + {m}·{g}·{h2} = {=E2:1} J.") },
      { kind: "number", points: 3, unit: "%", answer: KY, decimals: 1,
        text: L3("1 ile 2 konumları arasında mekanik enerjinin yüzde kaçı kaybolmuştur?", "What percentage of the mechanical energy is lost between positions 1 and 2?", "Wie viel Prozent der mechanischen Energie gehen zwischen den Positionen 1 und 2 verloren?"),
        partial: [{ points: 1, text: L3("Kaybolan enerjiyi bulur: ΔE = E₁ − E₂.", "Finds the lost energy: ΔE = E₁ − E₂.", "Bestimmt die verlorene Energie: ΔE = E₁ − E₂.") }, { points: 1, text: L3("Kaybı başlangıçtaki enerjiye oranlar.", "Divides the loss by the initial energy.", "Bezieht den Verlust auf die Anfangsenergie.") }],
        solution: L3("ΔE = {=E1:1} − {=E2:1} = {=E1-E2:1} J; yüzde kayıp = ΔE / E₁ · 100 = %{=" + KY + ":1}.", "ΔE = {=E1:1} − {=E2:1} = {=E1-E2:1} J; percentage lost = ΔE / E₁ · 100 = {=" + KY + ":1} %.", "ΔE = {=E1:1} − {=E2:1} = {=E1-E2:1} J; prozentualer Verlust = ΔE / E₁ · 100 = {=" + KY + ":1} %.") },
      { kind: "text",
        text: L3("Kaybolan mekanik enerji nereye gitmiştir? Bu durum enerjinin korunumu ilkesiyle çelişir mi? Dirençlerin (sürtünme, hava direnci vb.) cisim üzerinde yaptığı toplam iş ne kadardır?", "Where has the lost mechanical energy gone? Does this contradict the principle of conservation of energy? How much total work do the resistive forces (friction, air resistance, etc.) do on the object?", "Wohin ist die verlorene mechanische Energie gegangen? Widerspricht das dem Energieerhaltungssatz? Wie viel Arbeit verrichten die Widerstandskräfte (Reibung, Luftwiderstand usw.) insgesamt am Körper?"),
        model: L3("{=E1-E2:1} J'lük mekanik enerji, dirençlere karşı yapılan işle ısıya (cismin ve çevrenin iç enerjisine) ve az bir kısmı sese dönüşmüştür. Enerji yok olmamıştır; korunmayan yalnız mekanik enerjidir, toplam enerji korunur. Dirençlerin yaptığı iş mekanik enerjideki değişime eşittir: W = E₂ − E₁ = −{=E1-E2:1} J (hareketin tersine etkidikleri için negatif).", "{=E1-E2:1} J of mechanical energy has been converted, through the work done against the resistive forces, into thermal energy (internal energy of the object and its surroundings) and a little into sound. The energy has not disappeared; only the mechanical energy is not conserved, the total energy is conserved. The work done by the resistive forces equals the change in mechanical energy: W = E₂ − E₁ = −{=E1-E2:1} J (negative because they act against the motion).", "{=E1-E2:1} J mechanische Energie wurden durch die Arbeit gegen die Widerstandskräfte in thermische Energie (innere Energie des Körpers und der Umgebung) und ein wenig in Schall umgewandelt. Die Energie ist nicht verschwunden; nur die mechanische Energie bleibt nicht erhalten, die Gesamtenergie bleibt erhalten. Die Arbeit der Widerstandskräfte ist gleich der Änderung der mechanischen Energie: W = E₂ − E₁ = −{=E1-E2:1} J (negativ, weil sie der Bewegung entgegenwirken)."),
        rubric: [
          { points: 1, text: L3("Kaybolan enerjinin ısıya/iç enerjiye (ve sese) dönüştüğünü belirtir.", "States that the lost energy became thermal/internal energy (and sound).", "Nennt, dass die verlorene Energie in thermische/innere Energie (und Schall) umgewandelt wurde.") },
          { points: 1, text: L3("Toplam enerjinin korunduğunu, korunmayanın mekanik enerji olduğunu açıklar.", "Explains that total energy is conserved and only mechanical energy is not.", "Erklärt, dass die Gesamtenergie erhalten bleibt und nur die mechanische Energie nicht.") },
          { points: 1, text: L3("Dirençlerin işini işaretiyle ve sayısıyla yazar.", "Gives the work of the resistive forces with its sign and value.", "Gibt die Arbeit der Widerstandskräfte mit Vorzeichen und Zahl an.") },
        ] },
    ],
    scenarios: [
      { // k1 basketbol topu yerden H yükseklikten bırakılıp sekiyor (yer referans)
        vars: { g: 10, m: 0.6, v1: 0, h1: { values: [1.8, 2.4] }, v2: 0, h2: { values: [1.2, 1.4] }, E1: KE1, E2: KE2 },
        figure: (v, f) => {
          const s = 140 / v.h1, yb = 176, y1 = yb - v.h1 * s, y2 = yb - v.h2 * s, fig = f.svg(320, 198);
          fig.add(f.zemin("parke", 20, 300, yb), f.circle(120, y1, 11), bt(f, 120, y1 - 22, "1"), f.circle(200, y2, 11), bt(f, 200, y2 - 22, "2"),
            f.dimV(60, y1, yb, nf(f, v.h1) + " m", true, true), f.dashed(66, y1, 106, y1), f.dimV(262, y2, yb, nf(f, v.h2) + " m", false, true), f.dashed(214, y2, 266, y2),
            f.dashed(120, y1 + 14, 160, yb - 2), f.dashed(160, yb - 2, 200, y2 + 14));
          return fig;
        },
        text: X((w) => w("Kütlesi {m} kg olan bir basketbol topu, spor salonunun zemininden {h1} m yükseklikteki 1 konumundan serbest bırakılıyor. Top zemine çarpıp sekiyor ve en fazla {h2} m yüksekliğe (2 konumu) çıkıyor. Zemini potansiyel enerji için sıfır düzeyi ve g = {g} m/s² alarak aşağıdaki soruları cevaplayınız.",
          "A basketball of mass {m} kg is released from position 1, {h1} m above the floor of a sports hall. The ball hits the floor, bounces and rises to a maximum height of {h2} m (position 2). Taking the floor as the zero level of potential energy and g = {g} m/s², answer the following questions.",
          "Ein Basketball der Masse {m} kg wird in Position 1, {h1} m über dem Hallenboden, losgelassen. Er prallt auf den Boden, springt zurück und steigt höchstens {h2} m hoch (Position 2). Nimm den Boden als Nullniveau der potentiellen Energie und g = {g} m/s² und beantworte die folgenden Fragen.")),
      },
      { // k2 kızakla tepeden iniş: tepede v₁ ile başlıyor, etekte v₂ (etek referans)
        vars: { g: 10, m: { values: [30, 40] }, v1: { values: [2, 3] }, h1: { values: [8, 10] }, v2: { values: [10, 11] }, h2: 0, E1: KE1, E2: KE2 },
        figure: (v, f) => {
          const s = 120 / v.h1, yb = 170, yt = yb - v.h1 * s, P = { x0: 20, x1: 300, yb, profil: "ozel", pts: [[20, yt], [80, yt], [150, yt + (yb - yt) * 0.5], [220, yb], [300, yb]] }, fig = f.svg(370, 192);
          const ya = f.profilY(P, 50), yz = f.profilY(P, 262);
          fig.add(f.kaykayYolu(P), f.nesne("sled", 32, ya - 14, 36, 14, ""), ok(f, 70, ya - 22, 100, ya - 22, "v₁", 8, 0, "start"), bt(f, 50, ya - 34, "1"),
            f.nesne("sled", 244, yz - 14, 36, 14, ""), ok(f, 282, yz - 22, 312, yz - 22, "v₂", 0, -12), bt(f, 262, yz - 34, "2"),
            f.dashed(104, yt, 350, yt), f.dimV(346, yt, yb, nf(f, v.h1) + " m", true, true));
          return fig;
        },
        text: X((w) => w("Bir çocuk kızağıyla birlikte ({m} kg) karlı bir tepenin {h1} m yükseklikteki düz zirvesinden (1 konumu) {v1} m/s hızla kaymaya başlıyor ve tepenin eteğine (2 konumu) {v2} m/s hızla ulaşıyor. Tepenin eteğini potansiyel enerji için sıfır düzeyi ve g = {g} m/s² alarak aşağıdaki soruları cevaplayınız.",
          "A child together with a sledge ({m} kg) starts sliding with a speed of {v1} m/s from the flat top of a snowy hill {h1} m high (position 1) and reaches the foot of the hill (position 2) with a speed of {v2} m/s. Taking the foot of the hill as the zero level of potential energy and g = {g} m/s², answer the following questions.",
          "Ein Kind fährt mit seinem Schlitten (zusammen {m} kg) von der flachen Kuppe eines {h1} m hohen verschneiten Hügels (Position 1) mit {v1} m/s los und erreicht den Fuß des Hügels (Position 2) mit {v2} m/s. Nimm den Fuß des Hügels als Nullniveau der potentiellen Energie und g = {g} m/s² und beantworte die folgenden Fragen.")),
      },
      { // k3 lunapark treni: birinci tepede v₁, ikinci (alçak) tepede v₂ (zemin referans)
        vars: { g: 10, m: { values: [400, 500] }, v1: { values: [3, 4] }, h1: { values: [30, 35] }, v2: { values: [10, 12] }, h2: { values: [18, 20] }, E1: KE1, E2: KE2 },
        figure: (v, f) => {
          const s = 140 / v.h1, yb = 200, y1 = yb - v.h1 * s, y2 = yb - v.h2 * s;
          const P = { x0: 20, x1: 330, yb, profil: "ozel", pts: [[20, y1 + 30], [60, y1], [100, y1], [150, yb - 6], [205, y2], [245, y2], [300, yb - 6], [330, yb - 6]] }, fig = f.svg(420, 222);
          const ya = f.profilY(P, 80), yz = f.profilY(P, 225);
          fig.add(f.kaykayYolu(P), f.car(62, ya, 36), bt(f, 80, ya - 38, "1"), f.car(207, yz, 36), bt(f, 225, yz - 38, "2"),
            f.dimV(372, y1, yb, nf(f, v.h1) + " m", false, true), f.dashed(104, y1, 376, y1), f.dimV(322, y2, yb, nf(f, v.h2) + " m", false, true), f.dashed(250, y2, 326, y2));
          return fig;
        },
        text: X((w) => w("Bir lunapark treninin vagonu yolcularıyla birlikte {m} kg'dır. Vagon, yerden {h1} m yükseklikteki birinci tepenin üstünden (1 konumu) {v1} m/s hızla geçiyor ve yerden {h2} m yükseklikteki ikinci tepenin üstünden (2 konumu) {v2} m/s hızla geçiyor. Yeri potansiyel enerji için sıfır düzeyi ve g = {g} m/s² alarak aşağıdaki soruları cevaplayınız.",
          "A roller-coaster car with its passengers has a mass of {m} kg. The car passes over the top of the first hill, {h1} m above the ground (position 1), with a speed of {v1} m/s and over the top of the second hill, {h2} m above the ground (position 2), with a speed of {v2} m/s. Taking the ground as the zero level of potential energy and g = {g} m/s², answer the following questions.",
          "Ein Achterbahnwagen hat mit seinen Fahrgästen die Masse {m} kg. Er fährt über die Kuppe des ersten Hügels {h1} m über dem Boden (Position 1) mit {v1} m/s und über die Kuppe des zweiten Hügels {h2} m über dem Boden (Position 2) mit {v2} m/s. Nimm den Boden als Nullniveau der potentiellen Energie und g = {g} m/s² und beantworte die folgenden Fragen.")),
      },
      { // k4 paraşütçü sabit hızla iniyor (yer referans): hız değişmez, yükseklik azalır
        vars: { g: 10, m: { values: [70, 80] }, v1: 5, h1: { values: [800, 1000] }, v2: 5, h2: { values: [300, 400] }, E1: KE1, E2: KE2 },
        figure: (v, f) => {
          const s = 150 / v.h1, yb = 186, y1 = yb - v.h1 * s, y2 = yb - v.h2 * s, cx = 150, fig = f.svg(320, 206);
          const pc = (x, y) => f.path(`M${x - 22},${y} Q${x},${y - 26} ${x + 22},${y} Z`, "obj") + f.line(x - 22, y, x, y + 20, "thin") + f.line(x + 22, y, x, y + 20, "thin") + f.kisi(x, y + 34, 16, 1);
          fig.add(f.zemin("cimen", 20, 300, yb), pc(cx, y1 + 2), bt(f, cx - 30, y1 + 18, "1", "end"), f.dashed(cx - 14, y2, 250, y2), bt(f, cx - 22, y2, "2", "end"),
            f.dimV(60, y1 + 34, yb, nf(f, v.h1) + " m", true, true), f.dashed(66, y1 + 34, cx - 8, y1 + 34), f.dimV(246, y2, yb, nf(f, v.h2) + " m", false, true),
            ok(f, cx + 34, y1 + 8, cx + 34, y1 + 38, "v", 10, 0, "start"));
          return fig;
        },
        text: X((w) => w("Paraşütü açık olan bir paraşütçü, donanımıyla birlikte {m} kg'dır ve düşey doğrultuda sabit {v1} m/s hızla iniyor. Paraşütçü yerden {h1} m yükseklikteki 1 konumundan {h2} m yükseklikteki 2 konumuna iniyor. Yeri potansiyel enerji için sıfır düzeyi ve g = {g} m/s² alarak aşağıdaki soruları cevaplayınız.",
          "A parachutist with an open parachute has, together with the equipment, a mass of {m} kg and descends vertically at a constant speed of {v1} m/s. The parachutist descends from position 1, {h1} m above the ground, to position 2, {h2} m above the ground. Taking the ground as the zero level of potential energy and g = {g} m/s², answer the following questions.",
          "Ein Fallschirmspringer mit geöffnetem Schirm hat mit Ausrüstung die Masse {m} kg und sinkt senkrecht mit der konstanten Geschwindigkeit {v1} m/s. Er sinkt von Position 1, {h1} m über dem Boden, bis Position 2, {h2} m über dem Boden. Nimm den Boden als Nullniveau der potentiellen Energie und g = {g} m/s² und beantworte die folgenden Fragen.")),
      },
      { // k5 voleybol topu düşey yukarı atılıyor; hava direnci yüzünden kuramsal yüksekliğe çıkamıyor (atış noktası referans)
        vars: { g: 10, m: 0.27, v1: { values: [15, 16] }, h1: 0, v2: 0, h2: { values: [9, 10] }, E1: KE1, E2: KE2 },
        figure: (v, f) => {
          const s = 130 / v.h2, yb = 196, hh = 46, ye = yb - hh * 0.68 - 12, y2 = ye - v.h2 * s, cx = 120, fig = f.svg(320, 214);
          fig.add(f.zemin("plain", 20, 300, yb), f.kisi(cx, yb, hh, 1), f.circle(cx + 16, ye, 9), bt(f, cx + 16, ye - 22, "1"), ok(f, cx + 36, ye + 6, cx + 36, ye - 30, "v₁", 10, 0, "start"),
            f.circle(cx + 16, y2, 9), bt(f, cx + 34, y2, "2", "start"), f.dashed(cx + 28, ye, 262, ye), f.dashed(cx + 46, y2, 262, y2), f.dimV(258, y2, ye, nf(f, v.h2) + " m", false, true));
          return fig;
        },
        text: X((w) => w("Kütlesi {m} kg olan bir voleybol topu, bir oyuncunun elinden (1 konumu) düşey yukarı {v1} m/s hızla atılıyor. Hava direnci nedeniyle top, atıldığı noktadan en fazla {h2} m yukarıya (2 konumu) çıkabiliyor. Topun atıldığı noktayı potansiyel enerji için sıfır düzeyi ve g = {g} m/s² alarak aşağıdaki soruları cevaplayınız.",
          "A volleyball of mass {m} kg is thrown vertically upwards from a player's hand (position 1) with a speed of {v1} m/s. Because of air resistance the ball rises at most {h2} m above the point of release (position 2). Taking the point of release as the zero level of potential energy and g = {g} m/s², answer the following questions.",
          "Ein Volleyball der Masse {m} kg wird aus der Hand eines Spielers (Position 1) mit {v1} m/s senkrecht nach oben geworfen. Wegen des Luftwiderstands steigt er höchstens {h2} m über den Abwurfpunkt (Position 2). Nimm den Abwurfpunkt als Nullniveau der potentiellen Energie und g = {g} m/s² und beantworte die folgenden Fragen.")),
      },
    ],
  });

  // ================= 2) hedefe göre gereken yay sıkışması =================
  const EG = "(0.5 * m * vt ^ 2 + m * g * ht + fs * Ls)", XC = "100 * sqrt(2 * " + EG + " / k)", FK = "k * sqrt(2 * " + EG + " / k)";
  QB.add({
    id: "yazili-enerji-yay-gerekli-sikisma", subject: "fizik", topic: "enerji", grade: 11, level: 2,
    aile: "aile51-enerji-yay-gerekli", type: "yazili", skills: ["hesap", "gerekce"],
    parts: [
      { kind: "number", points: 2, unit: "J", answer: EG, decimals: 2,
        text: L3("İstenen sonucun elde edilmesi için yayda depolanması gereken en küçük esneklik potansiyel enerjisini bulunuz.", "Find the minimum elastic potential energy that must be stored in the spring to achieve the required result.", "Bestimme die kleinste elastische potentielle Energie, die in der Feder gespeichert sein muss, damit das gewünschte Ergebnis erreicht wird."),
        partial: [{ points: 1, text: L3("Yayın enerjisinin hangi enerjilere ve işe dönüştüğünü doğru yazar.", "Writes correctly which energies and which work the spring energy turns into.", "Schreibt richtig, in welche Energien und welche Arbeit die Federenergie umgewandelt wird.") }],
        solution: L3("E_yay = ½·m·v² + m·g·h + W_sürt = ½·{m}·{vt}² + {m}·{g}·{ht} + {=fs:2}·{Ls} = {=" + EG + ":2} J.", "E_spring = ½·m·v² + m·g·h + W_fric = ½·{m}·{vt}² + {m}·{g}·{ht} + {=fs:2}·{Ls} = {=" + EG + ":2} J.", "E_Feder = ½·m·v² + m·g·h + W_Reib = ½·{m}·{vt}² + {m}·{g}·{ht} + {=fs:2}·{Ls} = {=" + EG + ":2} J.") },
      { kind: "number", points: 3, unit: "cm", answer: XC, decimals: 1,
        text: L3("Yayın en az ne kadar sıkıştırılması gerektiğini bulunuz.", "Find the minimum compression of the spring that is needed.", "Bestimme, wie weit die Feder mindestens zusammengedrückt werden muss."),
        partial: [{ points: 1, text: L3("Esneklik potansiyel enerjisini yazar: E = ½·k·x².", "Writes the elastic potential energy: E = ½·k·x².", "Schreibt die elastische potentielle Energie: E = ½·k·x².") }],
        solution: L3("½·k·x² = E → x = √(2·{=" + EG + ":2} / {k}) = {=" + XC + "/100:3} m = {=" + XC + ":1} cm.", "½·k·x² = E → x = √(2·{=" + EG + ":2} / {k}) = {=" + XC + "/100:3} m = {=" + XC + ":1} cm.", "½·k·x² = E → x = √(2·{=" + EG + ":2} / {k}) = {=" + XC + "/100:3} m = {=" + XC + ":1} cm.") },
      { kind: "number", points: 2, unit: "N", answer: FK, decimals: 1,
        text: L3("Bu sıkışmada yayın cisme uyguladığı kuvvetin büyüklüğünü bulunuz.", "Find the magnitude of the force the spring exerts on the object at this compression.", "Bestimme den Betrag der Kraft, die die Feder bei dieser Stauchung auf den Körper ausübt."),
        partial: [{ points: 1, text: L3("Hooke yasasını kullanır: F = k·x.", "Uses Hooke's law: F = k·x.", "Verwendet das hookesche Gesetz: F = k·x.") }],
        solution: L3("F = k·x = {k}·{=" + XC + "/100:3} = {=" + FK + ":1} N.", "F = k·x = {k}·{=" + XC + "/100:3} = {=" + FK + ":1} N.", "F = k·x = {k}·{=" + XC + "/100:3} = {=" + FK + ":1} N.") },
      { kind: "text",
        text: L3("Aynı iş için yay sabiti iki katı olan bir yay kullanılsaydı gereken sıkışma ve bu sıkışmada yayın uyguladığı kuvvet ne olurdu? Gerekçelendiriniz.", "If a spring with twice the spring constant were used for the same task, what would the required compression and the spring force at that compression be? Give reasons.", "Wie groß wären die nötige Stauchung und die Federkraft bei dieser Stauchung, wenn für dieselbe Aufgabe eine Feder mit doppelter Federkonstante verwendet würde? Begründe."),
        model: L3("Gereken enerji ({=" + EG + ":2} J) aynı kalır. ½·(2k)·x'² = ½·k·x² → x' = x / √2 = {=" + XC + "/sqrt(2):1} cm olur. Kuvvet F' = 2k·x' = √2·F = {=sqrt(2)*" + FK + ":1} N'a çıkar: yay daha az sıkışır ama daha büyük kuvvet uygular.", "The required energy ({=" + EG + ":2} J) stays the same. ½·(2k)·x'² = ½·k·x² → x' = x / √2 = {=" + XC + "/sqrt(2):1} cm. The force becomes F' = 2k·x' = √2·F = {=sqrt(2)*" + FK + ":1} N: the spring is compressed less but exerts a larger force.", "Die nötige Energie ({=" + EG + ":2} J) bleibt gleich. ½·(2k)·x'² = ½·k·x² → x' = x / √2 = {=" + XC + "/sqrt(2):1} cm. Die Kraft wird F' = 2k·x' = √2·F = {=sqrt(2)*" + FK + ":1} N: Die Feder wird weniger gestaucht, übt aber eine größere Kraft aus."),
        rubric: [
          { points: 1, text: L3("Gereken enerjinin yay sabitine bağlı olmadığını belirtir.", "States that the required energy does not depend on the spring constant.", "Nennt, dass die nötige Energie nicht von der Federkonstante abhängt.") },
          { points: 1, text: L3("Yeni sıkışmanın x / √2 olduğunu sayısıyla bulur.", "Finds the new compression x / √2 with its value.", "Bestimmt die neue Stauchung x / √2 mit Zahl.") },
          { points: 1, text: L3("Kuvvetin √2 katına çıktığını sayısıyla gösterir.", "Shows with the value that the force becomes √2 times larger.", "Zeigt mit Zahl, dass die Kraft √2-mal so groß wird.") },
        ] },
    ],
    scenarios: [
      { // k1 düşey oyuncak dart tabancası: dart, çıkış noktasından ht yukarıdaki hedefe ulaşmalı
        vars: { g: 10, m: 0.02, k: 400, vt: 0, ht: { values: [2, 2.5, 3] }, fs: 0, Ls: 0 },
        figure: (v, f) => {
          const s = 40, yb = 214, cx = 120, yt = yb - 84, yh = yt - v.ht * s, fig = f.svg(300, 230);
          fig.add(f.zemin("plain", 30, 280, yb), f.rect(cx - 11, yb - 76, 22, 76, "thin"), f.yayCiz(cx, yb - 2, cx, yb - 32, 7, 6), f.rect(cx - 4, yb - 74, 8, 42, "obj"), f.poly([[cx - 4, yt + 10], [cx + 4, yt + 10], [cx, yt]], "obj"),
            f.dashed(cx + 14, yt, 236, yt), f.dashed(cx - 40, yh, 236, yh), f.rect(cx - 22, yh - 6, 44, 6, "obj"), f.dimV(232, yh, yt, nf(f, v.ht) + " m", false, true));
          return fig;
        },
        text: X((w) => w("Düşey tutulan oyuncak bir dart tabancasının yayının sabiti k = {k} N/m, dartın kütlesi {m} kg'dır. Yay sıkıştırılıp bırakıldığında dartın, tabancanın namlu ağzından {ht} m yukarıdaki hedefe ulaşması isteniyor. Sürtünmeyi, hava direncini ve sıkışma sırasındaki yükseklik değişimini önemsemeyip g = {g} m/s² alarak aşağıdaki soruları cevaplayınız.",
          "The spring of a toy dart gun held vertically has spring constant k = {k} N/m, and the dart has a mass of {m} kg. When the spring is compressed and released, the dart is to reach a target {ht} m above the muzzle. Neglecting friction, air resistance and the change in height during the compression, and taking g = {g} m/s², answer the following questions.",
          "Die Feder einer senkrecht gehaltenen Spielzeug-Dartpistole hat die Federkonstante k = {k} N/m, der Pfeil hat die Masse {m} kg. Wird die Feder gestaucht und losgelassen, soll der Pfeil ein Ziel {ht} m über der Mündung erreichen. Vernachlässige Reibung, Luftwiderstand und die Höhenänderung beim Stauchen, nimm g = {g} m/s² und beantworte die folgenden Fragen.")),
      },
      { // k2 yatay oyuncak langırt: bilye belirli bir hızla çıkmalı
        vars: { g: 10, m: 0.1, k: 250, vt: { values: [3, 3.5, 4] }, ht: 0, fs: 0, Ls: 0 },
        figure: (v, f) => {
          const yz = 76, fig = f.svg(340, 100);
          fig.add(f.zemin("plain", 20, 320, yz), f.duvar(20, yz - 44, yz, -1), f.yayCiz(20, yz - 12, 92, yz - 12, 8, 7), f.rect(92, yz - 26, 10, 26, "obj"), f.circle(114, yz - 12, 12),
            f.dashed(220, yz - 40, 220, yz), ok(f, 232, yz - 12, 272, yz - 12, "v", 10, 0, "start"));
          return fig;
        },
        text: X((w) => w("Yatay duran oyuncak bir langırtta, yay sabiti k = {k} N/m olan yayın önündeki itici ile {m} kg kütleli bir bilye fırlatılıyor. Bilyenin yaydan ayrıldıktan sonra kesikli çizgiyle gösterilen kapıdan {vt} m/s hızla geçmesi isteniyor. Sürtünmeyi önemsemeyip g = {g} m/s² alarak ve itici plakanın kütlesini ihmal ederek aşağıdaki soruları cevaplayınız.",
          "In a toy pinball game lying horizontally, a ball of mass {m} kg is launched by the plunger in front of a spring with spring constant k = {k} N/m. After leaving the spring, the ball is to pass through the gate shown by the dashed line with a speed of {vt} m/s. Neglecting friction and the mass of the plunger plate, and taking g = {g} m/s², answer the following questions.",
          "In einem waagerecht liegenden Spielzeug-Flipper wird eine Kugel der Masse {m} kg mit dem Stößel vor einer Feder mit der Federkonstante k = {k} N/m abgeschossen. Nach dem Verlassen der Feder soll die Kugel das gestrichelt gezeichnete Tor mit {vt} m/s passieren. Vernachlässige die Reibung und die Masse der Stößelplatte, nimm g = {g} m/s² und beantworte die folgenden Fragen.")),
      },
      { // k3 sürtünmesiz bölgede yayla itilen blok, ardından pürüzlü bölgede L kadar kayıp durmalı
        vars: { g: 10, m: { values: [2, 3] }, k: 3000, mu: 0.25, vt: 0, ht: 0, fs: "mu * m * g", Ls: { values: [1.6, 2] } },
        figure: (v, f) => {
          const s = 80, yz = 70, xa = 170, fig = f.svg(360, 124);
          fig.add(f.yayAtici({ xW: 20, yz, xb: 92, bw: 40, bh: 28, tur: "block", x2: 340, purus: [xa, xa + v.Ls * s] }), f.text(xa + v.Ls * s / 2, yz - 14, "μ = " + nf(f, v.mu), { cls: "mut", halo: true }),
            f.dimH(xa, xa + v.Ls * s, yz + 30, nf(f, v.Ls) + " m", true, true));
          return fig;
        },
        text: X((w) => w("Kütlesi {m} kg olan bir blok, sürtünmesiz yatay bir yüzeyde yay sabiti k = {k} N/m olan yayı sıkıştırıp bırakılıyor. Blok yaydan ayrıldıktan sonra kinetik sürtünme katsayısı μ = {mu} olan pürüzlü bölgeye giriyor ve bu bölgede tam {Ls} m kayıp durması isteniyor. g = {g} m/s² alarak aşağıdaki soruları cevaplayınız.",
          "A block of mass {m} kg compresses a spring with spring constant k = {k} N/m on a frictionless horizontal surface and is released. After leaving the spring, the block enters a rough region with coefficient of kinetic friction μ = {mu}, and it is to slide exactly {Ls} m in this region before stopping. Taking g = {g} m/s², answer the following questions.",
          "Ein Klotz der Masse {m} kg drückt auf einer reibungsfreien waagerechten Fläche eine Feder mit der Federkonstante k = {k} N/m zusammen und wird losgelassen. Nach dem Verlassen der Feder gelangt er in einen rauen Bereich mit der Gleitreibungszahl μ = {mu} und soll dort genau {Ls} m gleiten und dann stehen bleiben. Nimm g = {g} m/s² und beantworte die folgenden Fragen.")),
      },
      { // k4 oyuncak araba yay rampası: araba rampanın tepesinden belirli bir hızla geçmeli
        vars: { g: 10, m: 0.5, k: 1000, vt: 2, ht: { values: [0.8, 1] }, fs: 0, Ls: 0 },
        figure: (v, f) => {
          const s = 100, yz = 170, H = v.ht * s, L = H / Math.tan(Math.PI / 6), xr = 150, fig = f.svg(380, 190);
          fig.add(f.yayAtici({ xW: 20, yz, xb: 80, bw: 40, bh: 22, tur: "cart", x2: xr + L + 40, rampa: { x: xr, L, aci: 30, et: nf(f, v.ht) + " m" } }),
            ok(f, xr + L - 6, yz - H - 18, xr + L + 28, yz - H - 18, "v", 0, -12));
          return fig;
        },
        text: X((w) => w("Kütlesi {m} kg olan oyuncak bir araba, yay sabiti k = {k} N/m olan bir yayı sıkıştırıp bırakılıyor. Arabanın yataydan sonra sürtünmesiz rampayı çıkıp yerden {ht} m yükseklikteki rampa tepesinden {vt} m/s hızla geçmesi isteniyor. Sürtünmeyi önemsemeyip g = {g} m/s² alarak aşağıdaki soruları cevaplayınız.",
          "A toy car of mass {m} kg compresses a spring with spring constant k = {k} N/m and is released. After the horizontal section, the car is to climb the frictionless ramp and pass the top of the ramp, {ht} m above the floor, with a speed of {vt} m/s. Neglecting friction and taking g = {g} m/s², answer the following questions.",
          "Ein Spielzeugauto der Masse {m} kg drückt eine Feder mit der Federkonstante k = {k} N/m zusammen und wird losgelassen. Nach dem waagerechten Stück soll es die reibungsfreie Rampe hinauffahren und deren Spitze {ht} m über dem Boden mit {vt} m/s passieren. Vernachlässige die Reibung, nimm g = {g} m/s² und beantworte die folgenden Fragen.")),
      },
      { // k5 fabrika hattı: yaylı itici, kutuyu sürtünmeli eğik banttan tepeye kadar (tepede durarak) çıkarmalı
        vars: { g: 10, m: { values: [4, 5] }, k: 6000, vt: 0, ht: 0.6, fs: { values: [8, 10] }, Ls: 1.2 },
        figure: (v, f) => {
          const s = 180, a = Math.PI / 6, L = v.Ls * s * Math.cos(a), o = { x: 60, yb: 180, L, aci: 30, aciEt: "30°", blok: { s: 0.4, w: 36, h: 24 } }, fig = f.svg(380, 200);
          const [p0x, p0y] = f.egikNokta(o, 0.04), [p1x, p1y] = f.egikNokta(o, 0.4 - 18 / (v.Ls * s));
          const nx = -Math.sin(a), ny = -Math.cos(a);
          fig.add(f.zemin("plain", 20, 360, 180), f.egikDuzlem(o), f.line(p0x + nx * 2, p0y + ny * 2, p0x + nx * 34, p0y + ny * 34, "ln thick"),
            f.yayCiz(p0x + nx * 12, p0y + ny * 12, p1x + nx * 12, p1y + ny * 12, 7, 6), f.dimV(60 + L + 16, 180 - L * Math.tan(a), 180, nf(f, v.ht) + " m", false, true),
            f.text(f.egikNokta(o, 0.75)[0] + nx * 18, f.egikNokta(o, 0.75)[1] + ny * 18, nf(f, v.Ls) + " m", { cls: "mut", halo: true, a: "end" }));
          return fig;
        },
        text: X((w) => w("Bir fabrikada {m} kg'lık kutular, eğik bir bandın dibindeki yay sabiti k = {k} N/m olan yaylı bir itici ile itiliyor. Kutunun 30° eğimli, {Ls} m uzunluğundaki eğik yüzeyi çıkıp {ht} m yükseklikteki tepeye tam durarak ulaşması isteniyor. Eğik yüzeyde kutuya {fs} N büyüklüğünde sabit sürtünme kuvveti etki ediyor. Yayın sıkışması sırasındaki yükseklik değişimini önemsemeyip g = {g} m/s² alarak aşağıdaki soruları cevaplayınız.",
          "In a factory, boxes of {m} kg are pushed by a spring pusher with spring constant k = {k} N/m at the bottom of an inclined belt. The box is to climb the inclined surface, which is {Ls} m long and inclined at 30°, and just come to rest at the top, {ht} m high. A constant friction force of {fs} N acts on the box on the inclined surface. Neglecting the change in height during the compression and taking g = {g} m/s², answer the following questions.",
          "In einer Fabrik werden Kisten von {m} kg von einem Federstößel mit der Federkonstante k = {k} N/m am unteren Ende eines schrägen Bandes angeschoben. Die Kiste soll die {Ls} m lange, um 30° geneigte Fläche hinaufgleiten und genau oben in {ht} m Höhe zum Stehen kommen. Auf der schiefen Fläche wirkt eine konstante Reibungskraft von {fs} N auf die Kiste. Vernachlässige die Höhenänderung beim Stauchen, nimm g = {g} m/s² und beantworte die folgenden Fragen.")),
      },
    ],
  });

  // ================= 3) açılı kuvvetin işi, sürtünmenin işi ve son hız =================
  // kuvvetOk: (x, y) tutma noktası; sg = +1 yukarı doğru çekme (ok noktadan çıkar), −1 aşağı doğru itme (ok noktaya gelir)
  const acOk = (f, v, x, y, L = 62) => {
    const ux = v.c, uy = -v.sg * v.sn, R = 24;
    const [x1, y1, x2, y2] = v.sg > 0 ? [x, y, x + ux * L, y + uy * L] : [x - ux * L, y - uy * L, x, y];
    const [ax, ay] = v.sg > 0 ? [x, y] : [x2, y2], bx = v.sg > 0 ? 1 : -1;
    const ex = ax + bx * R * v.c, ey = ay + (v.sg > 0 ? -1 : -1) * R * v.sn;
    const yay = f.path(`M ${ax + bx * R} ${ay} A ${R} ${R} 0 0 ${v.sg > 0 ? 0 : 1} ${ex} ${ey}`, "thin");
    return f.dashed(ax, ay, ax + bx * (R + 22), ay) + yay + f.text(ax + bx * (R + 8), ay - 8 * 1 - (v.sg > 0 ? 0 : 0), nf(f, v.th) + "°", { a: bx > 0 ? "start" : "end", cls: "mut", halo: true }) +
      f.arrow(x1, y1, x2, y2, "acc", 8) + bt(f, (v.sg > 0 ? x2 + 6 : x1 - 6), (v.sg > 0 ? y2 - 8 : y1 - 8), "F", v.sg > 0 ? "start" : "end");
  };
  const WF = "F * d * c", NN = "(m * g - sg * F * sn)", WS = "mu * " + NN + " * d", VS = "sqrt(v0 ^ 2 + 2 * (" + WF + " - " + WS + ") / m)";
  QB.add({
    id: "yazili-enerji-acili-kuvvet-is", subject: "fizik", topic: "enerji", grade: 11, level: 3,
    aile: "aile51-enerji-acili-is", type: "yazili", skills: ["hesap", "gerekce"],
    parts: [
      { kind: "number", points: 2, unit: "J", answer: WF, decimals: 1,
        text: L3("F kuvvetinin bu yol boyunca yaptığı işi bulunuz.", "Find the work done by the force F along this path.", "Bestimme die Arbeit der Kraft F auf diesem Weg."),
        partial: [{ points: 1, text: L3("İşte yalnız yer değiştirme doğrultusundaki bileşenin etkili olduğunu yazar: W = F·d·cos θ.", "Writes that only the component along the displacement does work: W = F·d·cos θ.", "Schreibt, dass nur die Komponente in Bewegungsrichtung Arbeit verrichtet: W = F·d·cos θ.") }],
        solution: L3("W_F = F·d·cos θ = {F}·{d}·{c} = {=" + WF + ":1} J.", "W_F = F·d·cos θ = {F}·{d}·{c} = {=" + WF + ":1} J.", "W_F = F·d·cos θ = {F}·{d}·{c} = {=" + WF + ":1} J.") },
      { kind: "number", points: 3, unit: "J", answer: WS, decimals: 1,
        text: L3("Sürtünme kuvvetinin bu yol boyunca yaptığı işin büyüklüğünü bulunuz.", "Find the magnitude of the work done by the friction force along this path.", "Bestimme den Betrag der Arbeit der Reibungskraft auf diesem Weg."),
        partial: [{ points: 1, text: L3("Yüzeyin tepki kuvvetini kuvvetin düşey bileşeniyle birlikte bulur: N = m·g {if:sg > 0|−|+} F·sin θ.", "Finds the normal force including the vertical component of the force: N = m·g {if:sg > 0|−|+} F·sin θ.", "Bestimmt die Normalkraft mit der senkrechten Komponente der Kraft: N = m·g {if:sg > 0|−|+} F·sin θ.") }, { points: 1, text: L3("Sürtünme kuvvetini ve işini yazar: f = μ·N, W = f·d.", "Writes the friction force and its work: f = μ·N, W = f·d.", "Schreibt Reibungskraft und ihre Arbeit: f = μ·N, W = f·d.") }],
        solution: L3("N = m·g {if:sg > 0|−|+} F·sin θ = {=m*g:0} {if:sg > 0|−|+} {=F*sn:1} = {=" + NN + ":1} N; f = μ·N = {mu}·{=" + NN + ":1} = {=mu*" + NN + ":2} N; |W_s| = f·d = {=" + WS + ":1} J.", "N = m·g {if:sg > 0|−|+} F·sin θ = {=m*g:0} {if:sg > 0|−|+} {=F*sn:1} = {=" + NN + ":1} N; f = μ·N = {mu}·{=" + NN + ":1} = {=mu*" + NN + ":2} N; |W_f| = f·d = {=" + WS + ":1} J.", "N = m·g {if:sg > 0|−|+} F·sin θ = {=m*g:0} {if:sg > 0|−|+} {=F*sn:1} = {=" + NN + ":1} N; f = μ·N = {mu}·{=" + NN + ":1} = {=mu*" + NN + ":2} N; |W_R| = f·d = {=" + WS + ":1} J.") },
      { kind: "number", points: 3, unit: "m/s", answer: VS, decimals: 2,
        text: L3("Cismin bu yolun sonundaki hızının büyüklüğünü bulunuz.", "Find the speed of the object at the end of this path.", "Bestimme den Betrag der Geschwindigkeit des Körpers am Ende dieses Weges."),
        partial: [{ points: 1, text: L3("İş-enerji teoremini yazar: W_net = ΔE_k.", "Writes the work–energy theorem: W_net = ΔE_k.", "Schreibt den Arbeitssatz: W_ges = ΔE_kin.") }],
        solution: L3("W_net = {=" + WF + ":1} − {=" + WS + ":1} = {=" + WF + " - " + WS + ":1} J; ½·m·v² = ½·m·v₀² + W_net → v = √({v0}² + 2·{if:" + WF + " - " + WS + " < 0|({=" + WF + " - " + WS + ":1})|{=" + WF + " - " + WS + ":1}} / {m}) = {=" + VS + ":2} m/s.", "W_net = {=" + WF + ":1} − {=" + WS + ":1} = {=" + WF + " - " + WS + ":1} J; ½·m·v² = ½·m·v₀² + W_net → v = √({v0}² + 2·{if:" + WF + " - " + WS + " < 0|({=" + WF + " - " + WS + ":1})|{=" + WF + " - " + WS + ":1}} / {m}) = {=" + VS + ":2} m/s.", "W_ges = {=" + WF + ":1} − {=" + WS + ":1} = {=" + WF + " - " + WS + ":1} J; ½·m·v² = ½·m·v₀² + W_ges → v = √({v0}² + 2·{if:" + WF + " - " + WS + " < 0|({=" + WF + " - " + WS + ":1})|{=" + WF + " - " + WS + ":1}} / {m}) = {=" + VS + ":2} m/s.") },
      { kind: "text",
        text: L3("Aynı büyüklükteki kuvvet yatay doğrultuda uygulansaydı cisme yapılan net iş artar mı, azalır mı? İki durumu sayılarla karşılaştırarak gerekçelendiriniz.", "If a force of the same magnitude were applied horizontally, would the net work done on the object increase or decrease? Justify by comparing the two cases with numbers.", "Würde die am Körper verrichtete Gesamtarbeit zu- oder abnehmen, wenn eine gleich große Kraft waagerecht wirkte? Begründe durch einen Zahlenvergleich der beiden Fälle."),
        model: L3("Yatay kuvvette W_F' = F·d = {=F*d:1} J olur, ama düşey bileşen kalmadığından N = m·g = {=m*g:0} N ve |W_s'| = μ·m·g·d = {=mu*m*g*d:1} J olur. Net iş {=F*d - mu*m*g*d:1} J, açılı durumda ise {=" + WF + " - " + WS + ":1} J'dür; yani net iş {if:F*d - mu*m*g*d > " + WF + " - " + WS + "|artar|azalır}. {if:sg > 0|Açılı çekmede kuvvetin bir kısmı cismi kaldırarak sürtünmeyi azaltıyordu; bu kazanç ile cos θ kaybı karşılaştırılır.|Açılı itmede düşey bileşen cismi zemine bastırıp sürtünmeyi artırıyordu; yatay itmede bu ek sürtünme olmaz ve yatay bileşen de büyür.}", "With a horizontal force W_F' = F·d = {=F*d:1} J, but with no vertical component N = m·g = {=m*g:0} N and |W_f'| = μ·m·g·d = {=mu*m*g*d:1} J. The net work is then {=F*d - mu*m*g*d:1} J, compared with {=" + WF + " - " + WS + ":1} J in the angled case; so the net work {if:F*d - mu*m*g*d > " + WF + " - " + WS + "|increases|decreases}. {if:sg > 0|When pulling at an angle, part of the force lifted the object and reduced friction; this gain is weighed against the loss due to cos θ.|When pushing at an angle, the vertical component pressed the object onto the floor and increased friction; with a horizontal push this extra friction disappears and the horizontal component is also larger.}", "Bei waagerechter Kraft ist W_F' = F·d = {=F*d:1} J, ohne senkrechte Komponente aber N = m·g = {=m*g:0} N und |W_R'| = μ·m·g·d = {=mu*m*g*d:1} J. Die Gesamtarbeit beträgt dann {=F*d - mu*m*g*d:1} J gegenüber {=" + WF + " - " + WS + ":1} J im schrägen Fall; die Gesamtarbeit {if:F*d - mu*m*g*d > " + WF + " - " + WS + "|nimmt zu|nimmt ab}. {if:sg > 0|Beim schrägen Ziehen hob ein Teil der Kraft den Körper an und verringerte die Reibung; dieser Gewinn wird mit dem Verlust durch cos θ verglichen.|Beim schrägen Schieben drückte die senkrechte Komponente den Körper auf den Boden und vergrößerte die Reibung; beim waagerechten Schieben fällt diese zusätzliche Reibung weg, und die waagerechte Komponente ist größer.}"),
        rubric: [
          { points: 1, text: L3("Yatay kuvvette kuvvetin işini ve yeni tepki kuvvetini doğru bulur.", "Finds the work of the force and the new normal force correctly for a horizontal force.", "Bestimmt für eine waagerechte Kraft ihre Arbeit und die neue Normalkraft richtig.") },
          { points: 1, text: L3("İki durumdaki net işi sayılarla karşılaştırır.", "Compares the net work in the two cases with numbers.", "Vergleicht die Gesamtarbeit in beiden Fällen mit Zahlen.") },
          { points: 1, text: L3("Farkı kuvvetin düşey bileşeninin tepki kuvvetine etkisiyle açıklar.", "Explains the difference by the effect of the vertical component on the normal force.", "Erklärt den Unterschied durch den Einfluss der senkrechten Komponente auf die Normalkraft.") },
        ] },
    ],
    scenarios: [
      { // k1 tekerleksiz valiz, sapından yukarı doğru açılı çekiliyor (parke)
        vars: { g: 10, m: 20, F: { values: [50, 55] }, th: 37, sn: 0.6, c: 0.8, sg: 1, mu: 0.2, d: { values: [6, 8] }, v0: 0 },
        figure: (v, f) => {
          const yz = 150, x = 70, fig = f.svg(340, 176);
          fig.add(f.zemin("parke", 20, 320, yz), f.rect(x, yz - 50, 78, 50, "obj", 4), f.path(`M ${x + 70} ${yz - 30} q 12 0 12 -10`, "ln"), acOk(f, v, x + 82, yz - 40));
          return fig;
        },
        text: X((w) => w("Kütlesi {m} kg olan tekerleksiz bir valiz, durgun hâlden başlayarak parke zemin üzerinde sapından yatayla {th}° açı yapan {F} N'luk sabit bir kuvvetle yukarı doğru eğik çekiliyor ve {d} m sürükleniyor. Valiz ile zemin arasında kinetik sürtünme katsayısı μ = {mu} olan sürtünme vardır. sin {th}° = {sn}, cos {th}° = {c} ve g = {g} m/s² alarak aşağıdaki soruları cevaplayınız.",
          "A suitcase without wheels of mass {m} kg starts from rest and is pulled by its handle across a parquet floor with a constant force of {F} N directed upwards at {th}° to the horizontal; it is dragged {d} m. The coefficient of kinetic friction between the suitcase and the floor is μ = {mu}. Taking sin {th}° = {sn}, cos {th}° = {c} and g = {g} m/s², answer the following questions.",
          "Ein Koffer ohne Räder der Masse {m} kg wird aus der Ruhe an seinem Griff mit einer konstanten Kraft von {F} N, die unter {th}° zur Waagerechten schräg nach oben zeigt, über einen Parkettboden gezogen und {d} m weit geschleift. Die Gleitreibungszahl zwischen Koffer und Boden beträgt μ = {mu}. Nimm sin {th}° = {sn}, cos {th}° = {c} und g = {g} m/s² und beantworte die folgenden Fragen.")),
      },
      { // k2 çim biçme makinesi, sapından aşağı doğru açılı itiliyor (çim)
        vars: { g: 10, m: 30, F: { values: [120, 150] }, th: 37, sn: 0.6, c: 0.8, sg: -1, mu: 0.25, d: 5, v0: 0 },
        figure: (v, f) => {
          const yz = 160, x = 170, fig = f.svg(340, 184), hx = x - 0.8 * 90, hy = yz - 22 - 0.6 * 90;
          fig.add(f.zemin("cimen", 20, 320, yz), f.rect(x, yz - 30, 80, 22, "obj", 6), f.circle(x + 12, yz - 8, 8), f.circle(x + 68, yz - 8, 8),
            f.line(x + 4, yz - 26, hx, hy, "ln thick"), f.line(hx - 6, hy - 8, hx + 6, hy + 8, "ln thick"), acOk(f, v, hx + 0.8 * 18 + 16, hy + 0.6 * 18 - 22, 56));
          return fig;
        },
        text: X((w) => w("Kütlesi {m} kg olan bir çim biçme makinesi, durgun hâlden başlayarak sapından yatayla {th}° açı yapan {F} N'luk sabit bir kuvvetle aşağı doğru eğik itiliyor ve çim üzerinde {d} m ilerliyor. Makineye etki eden yuvarlanma ve sürtünme dirençleri, kinetik sürtünme katsayısı μ = {mu} olan bir sürtünme gibi davranıyor. sin {th}° = {sn}, cos {th}° = {c} ve g = {g} m/s² alarak aşağıdaki soruları cevaplayınız.",
          "A lawn mower of mass {m} kg starts from rest and is pushed by its handle with a constant force of {F} N directed downwards at {th}° to the horizontal; it moves {d} m across the grass. The rolling and friction resistances on the mower behave like friction with a coefficient of kinetic friction μ = {mu}. Taking sin {th}° = {sn}, cos {th}° = {c} and g = {g} m/s², answer the following questions.",
          "Ein Rasenmäher der Masse {m} kg wird aus der Ruhe an seinem Griff mit einer konstanten Kraft von {F} N, die unter {th}° zur Waagerechten schräg nach unten zeigt, geschoben und fährt {d} m über den Rasen. Roll- und Reibungswiderstände wirken wie Reibung mit der Gleitreibungszahl μ = {mu}. Nimm sin {th}° = {sn}, cos {th}° = {c} und g = {g} m/s² und beantworte die folgenden Fragen.")),
      },
      { // k3 kızak, ipinden yukarı doğru 53° ile çekiliyor (kar), ilk hızı var
        vars: { g: 10, m: 25, F: { values: [60, 80] }, th: 53, sn: 0.8, c: 0.6, sg: 1, mu: 0.1, d: 10, v0: 1 },
        figure: (v, f) => {
          const yz = 160, x = 60, fig = f.svg(340, 184);
          fig.add(f.zemin("kar", 20, 320, yz), f.nesne("sled", x, yz - 20, 70, 20, ""), f.line(x + 70, yz - 14, x + 70 + 0.6 * 70, yz - 14 - 0.8 * 70, "ln"), acOk(f, v, x + 70, yz - 14, 50),
            ok(f, x + 10, yz - 34, x + 44, yz - 34, "v₀", -40, 0, "end"));
          return fig;
        },
        text: X((w) => w("Bir çocuk ve kızağı birlikte {m} kg'dır. Kızak, {v0} m/s hızla giderken ipinden yatayla {th}° açı yapan {F} N'luk sabit bir kuvvetle yukarı doğru eğik çekiliyor ve kar üzerinde {d} m daha ilerliyor. Kızak ile kar arasında kinetik sürtünme katsayısı μ = {mu} olan sürtünme vardır. sin {th}° = {sn}, cos {th}° = {c} ve g = {g} m/s² alarak aşağıdaki soruları cevaplayınız.",
          "A child and a sledge together have a mass of {m} kg. While the sledge is moving at {v0} m/s, it is pulled by its rope with a constant force of {F} N directed upwards at {th}° to the horizontal and moves a further {d} m over the snow. The coefficient of kinetic friction between the sledge and the snow is μ = {mu}. Taking sin {th}° = {sn}, cos {th}° = {c} and g = {g} m/s², answer the following questions.",
          "Ein Kind und sein Schlitten haben zusammen die Masse {m} kg. Während der Schlitten mit {v0} m/s fährt, wird er am Seil mit einer konstanten Kraft von {F} N, die unter {th}° zur Waagerechten schräg nach oben zeigt, gezogen und legt {d} m weiter auf dem Schnee zurück. Die Gleitreibungszahl zwischen Schlitten und Schnee beträgt μ = {mu}. Nimm sin {th}° = {sn}, cos {th}° = {c} und g = {g} m/s² und beantworte die folgenden Fragen.")),
      },
      { // k4 kayan dolap, üstten aşağı doğru açılı itiliyor; ilk hızı var (yavaşlayabilir)
        vars: { g: 10, m: 40, F: { values: [100, 120] }, th: 37, sn: 0.6, c: 0.8, sg: -1, mu: 0.2, d: 2, v0: 1.5 },
        figure: (v, f) => {
          const yz = 170, x = 170, fig = f.svg(340, 192);
          fig.add(f.zemin("hali", 20, 320, yz), f.rect(x, yz - 110, 70, 110, "obj", 2), f.line(x + 35, yz - 104, x + 35, yz - 6, "thin"),
            acOk(f, v, x, yz - 90, 64), ok(f, x + 18, yz - 122, x + 52, yz - 122, "v₀", 10, 0, "start"));
          return fig;
        },
        text: X((w) => w("Kütlesi {m} kg olan bir dolap, halı kaplı zeminde {v0} m/s hızla kayarken arkasından yatayla {th}° açı yapan {F} N'luk sabit bir kuvvetle aşağı doğru eğik itiliyor ve {d} m daha ilerliyor. Dolap ile halı arasında kinetik sürtünme katsayısı μ = {mu} olan sürtünme vardır. sin {th}° = {sn}, cos {th}° = {c} ve g = {g} m/s² alarak aşağıdaki soruları cevaplayınız.",
          "A cupboard of mass {m} kg is sliding across a carpeted floor at {v0} m/s when it is pushed from behind with a constant force of {F} N directed downwards at {th}° to the horizontal; it moves a further {d} m. The coefficient of kinetic friction between the cupboard and the carpet is μ = {mu}. Taking sin {th}° = {sn}, cos {th}° = {c} and g = {g} m/s², answer the following questions.",
          "Ein Schrank der Masse {m} kg gleitet mit {v0} m/s über einen Teppichboden, als er von hinten mit einer konstanten Kraft von {F} N, die unter {th}° zur Waagerechten schräg nach unten zeigt, geschoben wird; er legt {d} m weiter zurück. Die Gleitreibungszahl zwischen Schrank und Teppich beträgt μ = {mu}. Nimm sin {th}° = {sn}, cos {th}° = {c} und g = {g} m/s² und beantworte die folgenden Fragen.")),
      },
      { // k5 kütük, halatla yukarı doğru açılı çekiliyor (toprak zemin, büyük sürtünme)
        vars: { g: 10, m: 200, F: { values: [900, 1000] }, th: 37, sn: 0.6, c: 0.8, sg: 1, mu: 0.4, d: 10, v0: 0 },
        figure: (v, f) => {
          const yz = 150, x = 40, fig = f.svg(340, 176);
          fig.add(f.zemin("plain", 20, 320, yz), f.rect(x, yz - 32, 150, 32, "obj", 16), f.circle(x + 16, yz - 16, 12, "thin"), acOk(f, v, x + 150, yz - 20, 70));
          return fig;
        },
        text: X((w) => w("Ormanda kesilmiş {m} kg kütleli bir kütük, durgun hâlden başlayarak bir ucuna bağlı halatla yatayla {th}° açı yapan {F} N'luk sabit bir kuvvetle yukarı doğru eğik çekiliyor ve toprak zemin üzerinde {d} m sürükleniyor. Kütük ile zemin arasında kinetik sürtünme katsayısı μ = {mu} olan sürtünme vardır. sin {th}° = {sn}, cos {th}° = {c} ve g = {g} m/s² alarak aşağıdaki soruları cevaplayınız.",
          "A felled log of mass {m} kg starts from rest and is pulled by a rope tied to one end with a constant force of {F} N directed upwards at {th}° to the horizontal; it is dragged {d} m over the soil. The coefficient of kinetic friction between the log and the ground is μ = {mu}. Taking sin {th}° = {sn}, cos {th}° = {c} and g = {g} m/s², answer the following questions.",
          "Ein gefällter Baumstamm der Masse {m} kg wird aus der Ruhe an einem Seil, das an einem Ende befestigt ist, mit einer konstanten Kraft von {F} N, die unter {th}° zur Waagerechten schräg nach oben zeigt, gezogen und {d} m über den Erdboden geschleift. Die Gleitreibungszahl zwischen Stamm und Boden beträgt μ = {mu}. Nimm sin {th}° = {sn}, cos {th}° = {c} und g = {g} m/s² und beantworte die folgenden Fragen.")),
      },
    ],
  });

  // ================= 4) yaya çarpma: çarpma hızı, en büyük şekil değişimi ve en büyük yay kuvveti =================
  // s: ağırlığın hareket doğrultusundaki bileşen oranı (düşey 1, yatay 0, eğik düzlem sin θ); hh: yay kuvveti başlamadan önceki düşey iniş
  const YD = { V1: "sqrt(u ^ 2 + 2 * g * hh)", X: "(m * g * s + sqrt((m * g * s) ^ 2 + k * m * V1 ^ 2)) / k" };
  const yayDik = (f, x, y1, y2, n = 7) => f.yayCiz(x, y1, x, y2, n, 8) + f.line(x - 16, y2, x + 16, y2, "ln thick");
  QB.add({
    id: "yazili-enerji-yaya-dusme-sikisma", subject: "fizik", topic: "enerji", grade: 11, level: 3,
    aile: "aile51-enerji-yaya-dusme", type: "yazili", skills: ["hesap", "gerekce"],
    parts: [
      { kind: "number", points: 2, unit: "m/s", answer: "V1", decimals: 2,
        text: L3("Yay kuvveti cisme etkimeye başladığı anda cismin hızını bulunuz.", "Find the speed of the object at the moment the spring force starts to act on it.", "Bestimme die Geschwindigkeit des Körpers in dem Moment, in dem die Federkraft auf ihn zu wirken beginnt."),
        partial: [{ points: 1, text: L3("Bu ana kadar mekanik enerjinin korunduğunu yazar: ½·m·v₁² = ½·m·u² + m·g·h.", "Writes that mechanical energy is conserved up to this moment: ½·m·v₁² = ½·m·u² + m·g·h.", "Schreibt, dass die mechanische Energie bis zu diesem Moment erhalten bleibt: ½·m·v₁² = ½·m·u² + m·g·h.") }],
        solution: L3("Bu ana kadar cismin düşey inişi h = {=hh:2} m'dir. ½·m·v₁² = ½·m·u² + m·g·h → v₁ = √({u}² + 2·{g}·{=hh:2}) = {=V1:2} m/s.",
          "Up to this moment the object descends vertically by h = {=hh:2} m. ½·m·v₁² = ½·m·u² + m·g·h → v₁ = √({u}² + 2·{g}·{=hh:2}) = {=V1:2} m/s.",
          "Bis zu diesem Moment sinkt der Körper senkrecht um h = {=hh:2} m. ½·m·v₁² = ½·m·u² + m·g·h → v₁ = √({u}² + 2·{g}·{=hh:2}) = {=V1:2} m/s.") },
      { kind: "number", points: 3, unit: "m", answer: "X", decimals: 2,
        text: L3("Yaydaki en büyük şekil değişimini (sıkışma ya da uzama miktarını) bulunuz.", "Find the maximum deformation of the spring (its compression or extension).", "Bestimme die größte Verformung der Feder (Stauchung bzw. Dehnung)."),
        partial: [{ points: 1, text: L3("En büyük şekil değişiminde cismin bir an durduğunu ve enerjinin yayın esneklik potansiyel enerjisine dönüştüğünü yazar.", "Writes that the object stops momentarily at maximum deformation and the energy turns into the elastic potential energy of the spring.", "Schreibt, dass der Körper bei größter Verformung kurz anhält und die Energie in Spannenergie der Feder übergeht.") }, { points: 1, text: L3("Şekil değişimi sırasında ağırlığın hareket doğrultusundaki bileşeninin yaptığı işi hesaba katar.", "Takes into account the work done by the component of the weight along the motion during the deformation.", "Berücksichtigt die Arbeit der Gewichtskomponente in Bewegungsrichtung während der Verformung.") }],
        solution: L3("{if:s > 0|Şekil değişimi sırasında ağırlığın hareket doğrultusundaki bileşeni G∥ = {=m*g*s:1} N iş yapmaya devam eder: ½·k·x² = ½·m·v₁² + G∥·x → {=k/2:1}·x² − {=m*g*s:1}·x − {=0.5*m*V1^2:1} = 0 → x = {=X:2} m.|Yatay düzlemde ağırlık iş yapmaz: ½·k·x² = ½·m·v₁² → x = v₁·√(m / k) = {=V1:2}·√({m} / {k}) = {=X:2} m.}",
          "{if:s > 0|During the deformation the weight component along the motion, G∥ = {=m*g*s:1} N, keeps doing work: ½·k·x² = ½·m·v₁² + G∥·x → {=k/2:1}·x² − {=m*g*s:1}·x − {=0.5*m*V1^2:1} = 0 → x = {=X:2} m.|On the horizontal the weight does no work: ½·k·x² = ½·m·v₁² → x = v₁·√(m / k) = {=V1:2}·√({m} / {k}) = {=X:2} m.}",
          "{if:s > 0|Während der Verformung verrichtet die Gewichtskomponente in Bewegungsrichtung, G∥ = {=m*g*s:1} N, weiter Arbeit: ½·k·x² = ½·m·v₁² + G∥·x → {=k/2:1}·x² − {=m*g*s:1}·x − {=0.5*m*V1^2:1} = 0 → x = {=X:2} m.|Waagerecht verrichtet das Gewicht keine Arbeit: ½·k·x² = ½·m·v₁² → x = v₁·√(m / k) = {=V1:2}·√({m} / {k}) = {=X:2} m.}") },
      { kind: "number", points: 2, unit: "N", answer: "k * X", decimals: 0,
        text: L3("Yayın cisme uyguladığı en büyük kuvveti bulunuz.", "Find the maximum force exerted by the spring on the object.", "Bestimme die größte Kraft, die die Feder auf den Körper ausübt."),
        partial: [{ points: 1, text: L3("En büyük kuvvetin en büyük şekil değişiminde olduğunu yazar: F = k·x.", "Writes that the force is maximum at maximum deformation: F = k·x.", "Schreibt, dass die Kraft bei größter Verformung am größten ist: F = k·x.") }],
        solution: L3("F_max = k·x = {k}·{=X:3} ≈ {=k*X:0} N.", "F_max = k·x = {k}·{=X:3} ≈ {=k*X:0} N.", "F_max = k·x = {k}·{=X:3} ≈ {=k*X:0} N.") },
      { kind: "text",
        text: L3("Cismin hızı, yay kuvveti etkimeye başladığı anda mı en büyüktür? Gerekçelendiriniz; değilse hızın en büyük olduğu şekil değişimini bulunuz.", "Is the speed of the object greatest at the moment the spring force starts to act? Justify; if not, find the deformation at which the speed is greatest.", "Ist die Geschwindigkeit des Körpers in dem Moment am größten, in dem die Federkraft zu wirken beginnt? Begründe; falls nicht, bestimme die Verformung, bei der die Geschwindigkeit am größten ist."),
        model: L3("{if:s > 0|Hayır. Yay kuvveti başta küçüktür ve ağırlığın hareket doğrultusundaki bileşeni ({=m*g*s:1} N) ondan büyük olduğundan cisim hızlanmayı sürdürür. Hız, iki kuvvetin eşitlendiği k·x₀ = {=m*g*s:1} N konumunda, x₀ = {=m*g*s/k:3} m'de en büyüktür; sonra yay kuvveti büyük gelir ve cisim yavaşlar.|Evet. Yatay düzlemde ağırlığın hareket doğrultusunda bileşeni yoktur; yaya değdiği andan sonra hareket doğrultusundaki tek kuvvet harekete zıt yönlü yay kuvvetidir. Bu yüzden cisim hemen yavaşlamaya başlar ve hızı yaya değdiği anda ({=V1:2} m/s) en büyüktür.}",
          "{if:s > 0|No. At first the spring force is small, and the weight component along the motion ({=m*g*s:1} N) is larger, so the object keeps speeding up. The speed is greatest where the two forces are equal, k·x₀ = {=m*g*s:1} N, i.e. at x₀ = {=m*g*s/k:3} m; after that the spring force is larger and the object slows down.|Yes. On the horizontal the weight has no component along the motion; after the contact the only force along the motion is the spring force opposing it. So the object starts slowing down at once, and its speed is greatest at the moment of contact ({=V1:2} m/s).}",
          "{if:s > 0|Nein. Anfangs ist die Federkraft klein, und die Gewichtskomponente in Bewegungsrichtung ({=m*g*s:1} N) ist größer, daher wird der Körper weiter schneller. Die Geschwindigkeit ist dort am größten, wo beide Kräfte gleich sind, k·x₀ = {=m*g*s:1} N, also bei x₀ = {=m*g*s/k:3} m; danach überwiegt die Federkraft und der Körper wird langsamer.|Ja. Waagerecht hat das Gewicht keine Komponente in Bewegungsrichtung; nach der Berührung ist die einzige Kraft in Bewegungsrichtung die entgegengesetzte Federkraft. Der Körper wird also sofort langsamer, und seine Geschwindigkeit ist im Moment der Berührung ({=V1:2} m/s) am größten.}"),
        rubric: [
          { points: 1, text: L3("Doğru cevabı verir (eğimli/düşey hareket: hayır; yatay hareket: evet).", "Gives the correct answer (vertical or inclined motion: no; horizontal motion: yes).", "Gibt die richtige Antwort (senkrechte oder schiefe Bewegung: nein; waagerechte Bewegung: ja).") },
          { points: 1, text: L3("Hareket doğrultusundaki kuvvetleri karşılaştırarak gerekçelendirir.", "Justifies by comparing the forces along the motion.", "Begründet durch Vergleich der Kräfte in Bewegungsrichtung.") },
          { points: 1, text: L3("Gerekiyorsa hızın en büyük olduğu konumu k·x₀ = G∥ ile bulur.", "Where needed, finds the position of maximum speed from k·x₀ = G∥.", "Bestimmt gegebenenfalls die Stelle größter Geschwindigkeit aus k·x₀ = G∥.") },
        ] },
    ],
    scenarios: [
      { // k1 laboratuvar: blok, düşey yayın üzerine bırakılıyor
        vars: { g: 10, m: 2, k: 2000, h: { values: [0.45, 0.8] }, u: 0, s: 1, hh: "h", ...YD },
        figure: (v, f) => {
          const sc = 150, yz = 210, x = 170, yt = yz - 0.3 * sc, yb = yt - v.h * sc, fig = f.svg(320, 236);
          fig.add(f.zemin("beton", 40, 300, yz), yayDik(f, x, yz, yt), f.rect(x - 16, yb - 26, 32, 26, "obj", 2),
            f.dimV(x - 40, yb, yt, nf(f, v.h) + " m", true, true), f.dashed(x - 46, yb, x - 18, yb), f.dashed(x - 46, yt, x - 18, yt), lg(f, x + 22, yt + 20, "k"));
          return fig;
        },
        text: X((w) => w("Laboratuvarda kütlesi {m} kg olan bir blok, yay sabiti k = {k} N/m olan düşey bir yayın üst ucundan {h} m yukarıda durgun hâlden serbest bırakılıyor. Blok yaya çarpıp yayı sıkıştırıyor. Yayın kütlesini ve hava direncini önemsemeyip g = {g} m/s² alarak aşağıdaki soruları cevaplayınız.",
          "In a laboratory a block of mass {m} kg is released from rest {h} m above the top of a vertical spring with spring constant k = {k} N/m. The block hits the spring and compresses it. Neglecting the mass of the spring and air resistance and taking g = {g} m/s², answer the following questions.",
          "Im Labor wird ein Block der Masse {m} kg aus der Ruhe {h} m über dem oberen Ende einer senkrechten Feder mit der Federkonstante k = {k} N/m losgelassen. Der Block trifft auf die Feder und staucht sie. Vernachlässige die Masse der Feder und den Luftwiderstand, nimm g = {g} m/s² und beantworte die folgenden Fragen.")),
      },
      { // k2 asansör kabini, kuyu dibindeki tampon yaya düşüyor (ilk hızı var)
        vars: { g: 10, m: 600, k: 20000, h: { values: [0.45, 0.8] }, u: 1, s: 1, hh: "h", ...YD },
        figure: (v, f) => {
          const sc = 50, yz = 238, x = 170, yt = yz - 0.6 * sc, yb = yt - v.h * sc, fig = f.svg(340, 260);
          fig.add(f.zemin("beton", 80, 260, yz), f.duvar(80, 20, yz, -1), f.duvar(260, 20, yz, 1), yayDik(f, x, yz, yt, 6),
            f.rect(x - 50, yb - 110, 100, 110, "obj", 2), f.line(x, 20, x, yb - 110, "thin"),
            f.dimV(x + 66, yb, yt, nf(f, v.h) + " m", true, true), f.dashed(x + 52, yb, x + 72, yb), f.dashed(x + 20, yt, x + 72, yt),
            ok(f, x - 63, yb - 60, x - 63, yb - 30, "u", -9, 4, "end"));
          return fig;
        },
        text: X((w) => w("Bir asansör deneme düzeneğinde {m} kg kütleli kabin, kuyunun dibindeki yay sabiti k = {k} N/m olan tampon yayın {h} m yukarısındayken {u} m/s hızla aşağı doğru iniyor ve fren sistemi devre dışı kalıyor. Kabin tampon yaya çarpıp onu sıkıştırıyor. Sürtünmeleri, yayın kütlesini ve kablonun etkisini önemsemeyip g = {g} m/s² alarak aşağıdaki soruları cevaplayınız.",
          "In an elevator test rig a cabin of mass {m} kg is moving downwards at {u} m/s when it is {h} m above the buffer spring (spring constant k = {k} N/m) at the bottom of the shaft, and the brake system is switched off. The cabin hits the buffer spring and compresses it. Neglecting friction, the mass of the spring and the effect of the cable, and taking g = {g} m/s², answer the following questions.",
          "In einer Aufzugs-Prüfanlage bewegt sich eine Kabine der Masse {m} kg mit {u} m/s abwärts, als sie {h} m über der Pufferfeder (Federkonstante k = {k} N/m) am Schachtboden ist, und das Bremssystem wird abgeschaltet. Die Kabine trifft auf die Pufferfeder und staucht sie. Vernachlässige Reibung, die Masse der Feder und den Einfluss des Seils, nimm g = {g} m/s² und beantworte die folgenden Fragen.")),
      },
      { // k3 oyuncak araba, sürtünmesiz rampadan inip yatay yaya çarpıyor
        vars: { g: 10, m: 0.2, k: 80, h: { values: [0.2, 0.45] }, u: 0, s: 0, hh: "h", ...YD },
        figure: (v, f) => {
          const sc = 200, yz = 170, hp = v.h * sc, xw = 310, fig = f.svg(340, 194);
          fig.add(f.zemin("plain", 20, xw, yz), f.duvar(xw, yz - 40, yz, 1),
            f.path(`M 70 ${yz - hp} L 106 ${yz - hp} C 150 ${yz - hp} 150 ${yz} 210 ${yz}`, "ln"), f.line(70, yz - hp, 70, yz, "thin"),
            f.yayCiz(xw, yz - 12, xw - 60, yz - 12, 7, 6), f.line(xw - 60, yz - 22, xw - 60, yz - 2, "ln thick"),
            f.nesne("cart", 70, yz - hp - 22, 36, 22, ""), f.dimV(60, yz - hp, yz, nf(f, v.h) + " m", true, true), lg(f, xw - 30, yz - 30, "k", "middle"));
          return fig;
        },
        text: X((w) => w("Kütlesi {m} kg olan oyuncak bir araba, {h} m yükseklikteki sürtünmesiz bir rampanın tepesinden durgun hâlden bırakılıyor. Araba rampadan inip sürtünmesiz yatay yolda ilerliyor ve yolun sonundaki yay sabiti k = {k} N/m olan yatay yaya çarpıyor. Arabayı noktasal cisim kabul edip yayın kütlesini önemsemeyerek ve g = {g} m/s² alarak aşağıdaki soruları cevaplayınız.",
          "A toy car of mass {m} kg is released from rest at the top of a frictionless ramp {h} m high. The car runs down the ramp, moves along a frictionless horizontal track and hits a horizontal spring with spring constant k = {k} N/m at the end of the track. Treating the car as a point object, neglecting the mass of the spring and taking g = {g} m/s², answer the following questions.",
          "Ein Spielzeugauto der Masse {m} kg wird oben auf einer reibungsfreien, {h} m hohen Rampe aus der Ruhe losgelassen. Es rollt die Rampe hinab, fährt auf einer reibungsfreien waagerechten Bahn weiter und trifft am Ende auf eine waagerechte Feder mit der Federkonstante k = {k} N/m. Betrachte das Auto als punktförmig, vernachlässige die Masse der Feder, nimm g = {g} m/s² und beantworte die folgenden Fragen.")),
      },
      { // k4 sürtünmesiz eğik düzlemde kayan blok, alttaki yaya çarpıyor
        vars: { g: 10, m: 4, k: 1000, d: { values: [0.9, 1.6] }, th: 30, sn: 0.5, u: 0, s: 0.5, hh: "d * sn", ...YD },
        figure: (v, f) => {
          const o = { x: 30, yb: 200, L: 260, aci: 30, aciEt: "30°" }, a = Math.PI / 6, hyp = o.L / Math.cos(a), sc = 120;
          const P = (t, n) => { const [px, py] = f.egikNokta(o, t / hyp); return [px - n * Math.sin(a), py - n * Math.cos(a)]; };
          const t0 = 12, t1 = t0 + 0.3 * sc, tb = t1 + v.d * sc, fig = f.svg(320, 222);
          const [s0x, s0y] = P(t0, 11), [s1x, s1y] = P(t1, 11), [w0x, w0y] = P(t0, 0), [w1x, w1y] = P(t0, 26), [d0x, d0y] = P(t1, 38), [d1x, d1y] = P(tb, 38), [mx, my] = P((t1 + tb) / 2, 52);
          const [p1x, p1y] = P(t1, 0), [p2x, p2y] = P(tb, 0), [p3x, p3y] = P(tb + 34, 0), [p4x, p4y] = P(tb + 34, 22), [p5x, p5y] = P(tb, 22);
          fig.add(f.zemin("plain", 10, 310, o.yb), f.egikDuzlem(o), f.line(w0x, w0y, w1x, w1y, "ln thick"), f.yayCiz(s0x, s0y, s1x, s1y, 6, 6),
            f.poly([[p2x, p2y], [p3x, p3y], [p4x, p4y], [p5x, p5y]], "obj"),
            f.line(d0x, d0y, d1x, d1y, "thin"), f.dashed(p1x, p1y, d0x, d0y), f.dashed(p2x, p2y, d1x, d1y), lg(f, mx, my, nf(f, v.d) + " m", "middle"));
          return fig;
        },
        text: X((w) => w("Kütlesi {m} kg olan bir blok, eğim açısı {th}° olan sürtünmesiz bir eğik düzlemde, düzlemin alt ucuna sabitlenmiş yay sabiti k = {k} N/m olan yayın serbest ucundan eğik düzlem boyunca {d} m yukarıda durgun hâlden bırakılıyor. Blok kayarak yaya çarpıyor ve yayı sıkıştırıyor. sin {th}° = {sn}, g = {g} m/s² alıp yayın kütlesini önemsemeyerek aşağıdaki soruları cevaplayınız.",
          "A block of mass {m} kg is released from rest on a frictionless incline of angle {th}°, {d} m up the incline from the free end of a spring (spring constant k = {k} N/m) fixed at the bottom of the incline. The block slides down, hits the spring and compresses it. Taking sin {th}° = {sn} and g = {g} m/s² and neglecting the mass of the spring, answer the following questions.",
          "Ein Block der Masse {m} kg wird auf einer reibungsfreien schiefen Ebene mit dem Neigungswinkel {th}° aus der Ruhe losgelassen, {d} m entlang der Ebene oberhalb des freien Endes einer am unteren Ende befestigten Feder (Federkonstante k = {k} N/m). Der Block gleitet hinab, trifft auf die Feder und staucht sie. Nimm sin {th}° = {sn} und g = {g} m/s², vernachlässige die Masse der Feder und beantworte die folgenden Fragen.")),
      },
      { // k5 bungee: ip gerilmeye başlayınca yay gibi davranır
        vars: { g: 10, m: { values: [60, 75] }, k: 200, L: 12, u: 0, s: 1, hh: "L", ...YD },
        figure: (v, f) => {
          const sc = 7, y0 = 40, yL = y0 + v.L * sc, fig = f.svg(320, 270);
          fig.add(f.rect(40, y0, 120, 12, "obj", 1), f.line(40, y0 + 12, 40, 250, "thin"), f.zemin("plain", 20, 300, 250), f.kisi(146, y0, 26, 1),
            f.path(`M 156 ${y0 + 6} Q 200 ${y0 + 50} 172 ${y0 + 80} Q 150 ${y0 + 105} 150 ${y0 - 2}`, "thin"),
            f.dashed(160, yL, 260, yL), f.dimV(244, y0 + 6, yL, "L = " + nf(f, v.L) + " m", false, true));
          return fig;
        },
        text: X((w) => w("Kütlesi {m} kg olan bir bungee atlayıcısı, bir köprüden durgun hâlden kendini bırakıyor. Atlayıcının ayağına bağlı esnek ip {L} m boyunca gevşek kalıyor; ip gerilmeye başladıktan sonra yay sabiti k = {k} N/m olan bir yay gibi davranıyor. Atlayıcıyı noktasal cisim kabul edip hava direncini ve ipin kütlesini önemsemeyerek ve g = {g} m/s² alarak aşağıdaki soruları cevaplayınız (sorulardaki “yay” bu ipi anlatır).",
          "A bungee jumper of mass {m} kg steps off a bridge from rest. The elastic cord tied to the jumper's feet stays slack for {L} m; once it starts to stretch, it behaves like a spring with spring constant k = {k} N/m. Treating the jumper as a point object, neglecting air resistance and the mass of the cord, and taking g = {g} m/s², answer the following questions (“spring” in the questions means this cord).",
          "Ein Bungeespringer der Masse {m} kg lässt sich aus der Ruhe von einer Brücke fallen. Das an den Füßen befestigte elastische Seil bleibt {L} m lang schlaff; sobald es sich zu dehnen beginnt, verhält es sich wie eine Feder mit der Federkonstante k = {k} N/m. Betrachte den Springer als punktförmig, vernachlässige Luftwiderstand und Seilmasse, nimm g = {g} m/s² und beantworte die folgenden Fragen („Feder“ bezeichnet in den Fragen dieses Seil).")),
      },
    ],
  });
})();
