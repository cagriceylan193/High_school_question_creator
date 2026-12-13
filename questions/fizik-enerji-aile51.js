// FİZİK · enerji (11. sınıf, açık uçlu ×4) — K14 (#116), aile51.
//   yazili-enerji-mekanik-kayip-yuzde : iki konumdaki mekanik enerjiden kaybolan enerji ve yüzdesi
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
})();
