// FİZİK · tork (11. sınıf) — K14 aile-39 (#69), YAZAR A: üç kolay test kalıbı.
//   tork-kendi-agirlik  : türdeş cismin kendi ağırlığının torku (menteşeli kalas, kalkık bariyer, dayanağı kaymış kalas, bom + yük, kapağı tutan kuvvet)
//   tork-gereken-kuvvet : istenen torku üretecek en küçük dik kuvvet (vana çarkı, kapı kolu, matkap yan sapı, tornavida sapı, uzatma borusu)
//   tork-vucut-kaldirac : vücuttaki kaldıraçlar (ön kol, ayak, baş–boyun, alt çene, şınav)
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile39.js) yeniden hesaplar. g = 10 m/s².
(function () {
  "use strict";
  const { X } = QB.ORTAK;
  const ex = (e, k) => `abs(round(${10 ** k} * (${e})) - ${10 ** k} * (${e})) < 0.000001`;
  const L3 = (f, tr, en, de) => (f.lang === "en" ? en : f.lang === "de" ? de : tr);
  const rad = (d) => (d * Math.PI) / 180;
  // kol ölçüsü: çubuğun altından (yb) satır y'sine kesikli çizgi + ölçü; etiket ölçü çizgisinin altında
  const kolOlc = (f, cx, yb, x, y, et) => {
    const x1 = Math.min(cx, x), x2 = Math.max(cx, x);
    return f.dashed(x, yb, x, y) + f.line(x1, y, x2, y, "thin") + f.line(x1, y - 5, x1, y + 5, "thin") + f.line(x2, y - 5, x2, y + 5, "thin") +
      f.text((x1 + x2) / 2, y + 17, et, { cls: "mut", halo: true });
  };
  const O = { subject: "fizik", topic: "tork", grade: 11, level: 1, celdiriciIsaret: true };

  // ================= 1) tork-kendi-agirlik =================
  QB.add({
    id: "fiz11-tork-kendi-agirlik-kolay", ...O, outcome: "FİZ.12.1.1",
    aile: "tork-kendi-agirlik",
    unit: "N·m",
    scenarios: [
      { // k1 duvara menteşeli yatay iskele kalası: kol L/2
        vars: { m: { values: [10, 12, 15, 18, 20] }, L: { values: [3, 4, 5] } },
        answer: "10 * m * L / 2", decimals: 0, unit: "N·m",
        distractors: ["10 * m * L", "m * L / 2", "10 * m * L / 4", "20 * m / L"],
        figure: (v, f) => {
          const s = f.svg(340, 140), x0 = 44, y = 62, px = 52 * v.L;
          s.add(f.duvar(x0, 18, 112, -1), f.rect(x0, y - 5, px, 10, "obj"), f.dot(x0, y, 3.5), f.text(x0 + 12, y + 20, "O", { cls: "b", halo: true }),
            f.text(x0 + px / 2, y - 20, "m = " + f.n(v.m) + " kg", { halo: true }), f.dimH(x0, x0 + px, y + 44, "L = " + f.n(v.L) + " m", true, true));
          return s;
        },
        text: X((w) => w("Kütlesi {m} kg ve uzunluğu {L} m olan türdeş bir iskele kalasının bir ucu, duvardaki O menteşesine bağlıdır; kalas yatay tutulmaktadır. Kalasın ağırlığının O noktasına göre torkunun büyüklüğü kaç N·m'dir? (g = 10 m/s²)",
          "A uniform scaffold plank of mass {m} kg and length {L} m is attached at one end to a hinge O on a wall and is held horizontal. What is the magnitude of the torque of the plank's weight about O, in N·m? (g = 10 m/s²)",
          "Ein homogenes Gerüstbrett der Masse {m} kg und der Länge {L} m ist mit einem Ende an einem Scharnier O an der Wand befestigt und wird waagerecht gehalten. Wie groß ist der Betrag des Drehmoments der Gewichtskraft des Brettes bezüglich O in N·m? (g = 10 m/s²)")),
        steps: X((w) => [
          w("Türdeş kalasın ağırlığı orta noktasından etki eder; O'ya göre kuvvet kolu L/2 = {=L/2:1} m'dir.", "The weight of the uniform plank acts at its midpoint; its lever arm about O is L/2 = {=L/2:1} m.", "Die Gewichtskraft des homogenen Brettes greift in seiner Mitte an; ihr Hebelarm bezüglich O ist L/2 = {=L/2:1} m."),
          w("τ = m·g·L/2 = {m}·10·{=L/2:1} = {=5*m*L:0} N·m.", "τ = m·g·L/2 = {m}·10·{=L/2:1} = {=5*m*L:0} N·m.", "τ = m·g·L/2 = {m}·10·{=L/2:1} = {=5*m*L:0} N·m.")]),
      },
      { // k2 otopark bariyeri: kol yatayla 53° kalkık → yatay kol (L/2)·cos53°
        vars: { m: { values: [6, 8, 10, 12] }, L: { values: [3, 4, 5] } },
        answer: "10 * m * (L / 2) * 0.6", decimals: 0, unit: "N·m",
        distractors: ["10 * m * L / 2", "10 * m * (L / 2) * 0.8", "10 * m * L * 0.6", "m * (L / 2) * 0.6"],
        figure: (v, f) => {
          const s = f.svg(340, 196), px0 = 60, py0 = 150, px = 30 * v.L, c = 0.6, sn = 0.8, ex2 = px0 + px * c, ey = py0 - px * sn;
          const nx = -sn * 4, ny = -c * 4; // çubuk kalınlığı (dik yön)
          s.add(f.ground(20, 320, 182), f.rect(px0 - 8, py0 + 2, 16, 30, "obj"), f.dashed(px0, py0, ex2 + 40, py0),
            f.poly([[px0 + nx, py0 + ny], [ex2 + nx, ey + ny], [ex2 - nx, ey - ny], [px0 - nx, py0 - ny]], "obj"), f.dot(px0, py0, 3),
            f.text(px0 - 14, py0 - 2, "O", { cls: "b", halo: true, a: "end" }),
            f.path(`M ${px0 + 34} ${py0} A 34 34 0 0 0 ${px0 + 34 * c} ${py0 - 34 * sn}`, "thin"), f.text(px0 + 46 * Math.cos(rad(26)), py0 - 46 * Math.sin(rad(26)), "53°", { halo: true, size: 12 }),
            f.text(px0 + px * c / 2 - 18 * sn, py0 - px * sn / 2 - 18 * c, "L = " + f.n(v.L) + " m", { halo: true, a: "end" }),
            f.text(px0 + px * c * 0.72 + 16 * sn, py0 - px * sn * 0.72 + 16 * c, "m = " + f.n(v.m) + " kg", { halo: true, a: "start" }));
          return s;
        },
        text: X((w) => w("Bir otoparkın girişindeki bariyerin kolu, kütlesi {m} kg ve uzunluğu {L} m olan türdeş bir çubuktur; kol, bir ucundaki O ekseni etrafında dönebilmektedir. Kol yatayla 53° açı yapacak biçimde kalkık dururken ağırlığının O'ya göre torkunun büyüklüğü kaç N·m'dir? (g = 10 m/s², sin 53° = 0,8, cos 53° = 0,6)",
          "The arm of the barrier at a car-park entrance is a uniform rod of mass {m} kg and length {L} m that can turn about an axis O at one end. While the arm is raised at 53° to the horizontal, what is the magnitude of the torque of its weight about O, in N·m? (g = 10 m/s², sin 53° = 0.8, cos 53° = 0.6)",
          "Der Arm der Schranke an einer Parkhauseinfahrt ist ein homogener Stab der Masse {m} kg und der Länge {L} m, der sich um eine Achse O an einem Ende drehen kann. Wie groß ist der Betrag des Drehmoments seiner Gewichtskraft bezüglich O in N·m, während der Arm um 53° gegen die Waagerechte angehoben ist? (g = 10 m/s², sin 53° = 0,8, cos 53° = 0,6)")),
        steps: X((w) => [
          w("Ağırlık kolun orta noktasından düşey aşağı etki eder; O'dan bu doğrultuya dik uzaklık (L/2)·cos 53° = {=L/2:1}·0,6 = {=0.3*L:1} m'dir.", "The weight acts vertically downward at the midpoint; the perpendicular distance from O to its line of action is (L/2)·cos 53° = {=L/2:1}·0.6 = {=0.3*L:1} m.", "Die Gewichtskraft greift senkrecht nach unten in der Mitte an; der senkrechte Abstand von O zu ihrer Wirkungslinie ist (L/2)·cos 53° = {=L/2:1}·0,6 = {=0.3*L:1} m."),
          w("τ = m·g·(L/2)·cos 53° = {m}·10·{=0.3*L:1} = {=3*m*L:0} N·m.", "τ = m·g·(L/2)·cos 53° = {m}·10·{=0.3*L:1} = {=3*m*L:0} N·m.", "τ = m·g·(L/2)·cos 53° = {m}·10·{=0.3*L:1} = {=3*m*L:0} N·m.")]),
      },
      { // k3 tahterevalli kalası, dayanak sol uçtan a: kol L/2 − a
        vars: { m: { values: [20, 25, 30, 40] }, L: { values: [3, 4, 5] }, a: { values: [0.5, 1] } },
        where: "L != 4 * a",
        answer: "10 * m * (L / 2 - a)", decimals: 0, unit: "N·m",
        distractors: ["10 * m * L / 2", "10 * m * a", "10 * m * (L - a)", "m * (L / 2 - a)"],
        figure: (v, f) => {
          const s = f.svg(340, 186), sc = 52, x0 = 30, cx = x0 + v.a * sc;
          s.add(f.kaldirac({ cx, y: 74, sol: v.a * sc, sag: (v.L - v.a) * sc, ad: "O", th: 10 }), kolOlc(f, cx, 79, x0, 146, "a = " + f.n(v.a) + " m"),
            f.dimH(x0, x0 + v.L * sc, 30, "L = " + f.n(v.L) + " m", false, true), f.text(x0 + v.L * sc * 0.72, 54, "m = " + f.n(v.m) + " kg", { halo: true }));
          return s;
        },
        text: X((w) => w("Bir parktaki tahterevallinin kalası, kütlesi {m} kg ve uzunluğu {L} m olan türdeş bir tahtadır. Kalasın dayandığı O noktası sol ucundan {a} m uzaktadır ve kalas yatay tutulmaktadır (üzerinde kimse yoktur). Kalasın ağırlığının O'ya göre torkunun büyüklüğü kaç N·m'dir? (g = 10 m/s²)",
          "The plank of a seesaw in a park is a uniform board of mass {m} kg and length {L} m. The point O on which the plank rests is {a} m from its left end, and the plank is held horizontal (nobody is sitting on it). What is the magnitude of the torque of the plank's weight about O, in N·m? (g = 10 m/s²)",
          "Das Brett einer Wippe auf einem Spielplatz ist ein homogenes Brett der Masse {m} kg und der Länge {L} m. Der Auflagepunkt O liegt {a} m vom linken Ende entfernt, und das Brett wird waagerecht gehalten (niemand sitzt darauf). Wie groß ist der Betrag des Drehmoments der Gewichtskraft des Brettes bezüglich O in N·m? (g = 10 m/s²)")),
        steps: X((w) => [
          w("Ağırlık merkezi kalasın ortasında, sol uçtan L/2 = {=L/2:1} m uzaktadır; O'ya uzaklığı L/2 − a = {=L/2-a:1} m'dir.", "The centre of gravity is at the middle of the plank, L/2 = {=L/2:1} m from the left end; its distance from O is L/2 − a = {=L/2-a:1} m.", "Der Schwerpunkt liegt in der Brettmitte, L/2 = {=L/2:1} m vom linken Ende; sein Abstand von O ist L/2 − a = {=L/2-a:1} m."),
          w("τ = m·g·(L/2 − a) = {m}·10·{=L/2-a:1} = {=10*m*(L/2-a):0} N·m.", "τ = m·g·(L/2 − a) = {m}·10·{=L/2-a:1} = {=10*m*(L/2-a):0} N·m.", "τ = m·g·(L/2 − a) = {m}·10·{=L/2-a:1} = {=10*m*(L/2-a):0} N·m.")]),
      },
      { // k4 vinç bomu + uçta asılı yük: iki torkun toplamı
        vars: { M: { values: [40, 50, 60, 80] }, L: { values: [3, 4, 5] }, m: { values: [20, 30, 50, 100] } },
        where: "M != 2 * m && M != m",
        answer: "10 * M * L / 2 + 10 * m * L", decimals: 0, unit: "N·m",
        distractors: ["10 * (M + m) * L", "10 * (M + m) * L / 2", "10 * M * L / 2", "10 * m * L"],
        figure: (v, f) => {
          const s = f.svg(340, 200), x0 = 40, y = 58, px = 50 * v.L, xe = x0 + px;
          s.add(f.ground(8, 332, 186), f.rect(22, y - 6, 18, 186 - y + 6, "obj"), f.rect(x0, y - 5, px, 10, "obj"), f.dot(x0, y, 3), f.text(x0 + 10, y + 18, "O", { cls: "b", halo: true }),
            f.dimH(x0, xe, 26, "L = " + f.n(v.L) + " m", false, true), f.text(x0 + px / 2, y + 18, "M = " + f.n(v.M) + " kg", { halo: true }),
            f.line(xe - 6, y + 5, xe - 6, 112), f.nesne("weight", xe - 22, 112, 32, 34, ""), f.text(xe - 30, 136, "m = " + f.n(v.m) + " kg", { halo: true, a: "end" }));
          return s;
        },
        text: X((w) => w("Bir şantiyedeki küçük bir vincin yatay bomu, kütlesi {M} kg ve uzunluğu {L} m olan türdeş bir kiriştir; bom bir ucundaki O noktasından kuleye mafsallıdır. Bomun serbest ucuna {m} kg kütleli bir yük asılıdır. Bomun ve yükün ağırlıklarının O'ya göre toplam torkunun büyüklüğü kaç N·m'dir? (g = 10 m/s²)",
          "The horizontal jib of a small crane on a building site is a uniform beam of mass {M} kg and length {L} m, hinged to the tower at the point O at one end. A load of mass {m} kg hangs from the free end of the jib. What is the magnitude of the total torque of the weights of the jib and the load about O, in N·m? (g = 10 m/s²)",
          "Der waagerechte Ausleger eines kleinen Krans auf einer Baustelle ist ein homogener Träger der Masse {M} kg und der Länge {L} m, der an einem Ende im Punkt O gelenkig am Turm befestigt ist. Am freien Ende hängt eine Last der Masse {m} kg. Wie groß ist der Betrag des gesamten Drehmoments der Gewichtskräfte von Ausleger und Last bezüglich O in N·m? (g = 10 m/s²)")),
        steps: X((w) => [
          w("Bomun ağırlığı ortasından etki eder: τ₁ = M·g·L/2 = {M}·10·{=L/2:1} = {=5*M*L:0} N·m. Yükün kolu L'dir: τ₂ = m·g·L = {m}·10·{L} = {=10*m*L:0} N·m.", "The jib's weight acts at its middle: τ₁ = M·g·L/2 = {M}·10·{=L/2:1} = {=5*M*L:0} N·m. The load's lever arm is L: τ₂ = m·g·L = {m}·10·{L} = {=10*m*L:0} N·m.", "Die Gewichtskraft des Auslegers greift in der Mitte an: τ₁ = M·g·L/2 = {M}·10·{=L/2:1} = {=5*M*L:0} N·m. Der Hebelarm der Last ist L: τ₂ = m·g·L = {m}·10·{L} = {=10*m*L:0} N·m."),
          w("İki tork aynı yönde döndürür: τ = τ₁ + τ₂ = {=5*M*L+10*m*L:0} N·m.", "Both torques turn in the same sense: τ = τ₁ + τ₂ = {=5*M*L+10*m*L:0} N·m.", "Beide Drehmomente drehen im gleichen Sinn: τ = τ₁ + τ₂ = {=5*M*L+10*m*L:0} N·m.")]),
      },
      { // k5 sandık kapağı yatay, ön kenardan düşey F ile dengede: F = mg/2
        vars: { m: { values: [2, 3, 4, 5, 6] }, L: { values: [0.6, 0.8] } },
        answer: "10 * m / 2", decimals: 0, unit: "N",
        distractors: ["10 * m", "10 * m / 4", "20 * m", "10 * m * L"],
        figure: (v, f) => {
          const s = f.svg(340, 196), x0 = 60, px = 300 * v.L, yl = 86;
          s.add(f.ground(30, x0 + px + 30, 152), f.rect(x0, yl + 4, px, 148 - yl, "obj"), f.rect(x0, yl - 4, px, 8, "obj"), f.dot(x0, yl, 3), f.text(x0 - 10, yl, "O", { cls: "b", halo: true, a: "end" }),
            f.arrow(x0 + px - 4, yl - 4, x0 + px - 4, yl - 48, "acc", 8), f.text(x0 + px - 12, yl - 40, "F = ?", { cls: "b", halo: true, a: "end" }),
            f.text(x0 + px * 0.4, yl - 18, "m = " + f.n(v.m) + " kg", { halo: true }), f.dimH(x0, x0 + px, 172, "L = " + f.n(v.L) + " m", true, true));
          return s;
        },
        text: X((w) => w("Bir sandığın kapağı, kütlesi {m} kg ve genişliği {L} m olan türdeş bir levhadır; kapak arka kenarındaki O menteşesi etrafında dönebilmektedir. Kapak yatay konumdayken ön kenarından düşey yukarı uygulanan F kuvvetiyle dengede tutulmaktadır. F kaç N'dur? (g = 10 m/s²)",
          "The lid of a chest is a uniform board of mass {m} kg and width {L} m; it can turn about the hinge O at its back edge. The lid is held in equilibrium in the horizontal position by a force F applied vertically upward at its front edge. What is F, in N? (g = 10 m/s²)",
          "Der Deckel einer Truhe ist eine homogene Platte der Masse {m} kg und der Breite {L} m; er kann sich um das Scharnier O an seiner Hinterkante drehen. Der waagerechte Deckel wird durch eine an seiner Vorderkante senkrecht nach oben wirkende Kraft F im Gleichgewicht gehalten. Wie groß ist F in N? (g = 10 m/s²)")),
        steps: X((w) => [
          w("O'ya göre torklar dengede: F·L = m·g·L/2 (ağırlık kapağın ortasından etki eder).", "Torques about O balance: F·L = m·g·L/2 (the weight acts at the middle of the lid).", "Drehmomentgleichgewicht um O: F·L = m·g·L/2 (die Gewichtskraft greift in der Deckelmitte an)."),
          w("F = m·g/2 = {m}·10/2 = {=5*m:0} N; sonuç L'ye bağlı değildir.", "F = m·g/2 = {m}·10/2 = {=5*m:0} N; the result does not depend on L.", "F = m·g/2 = {m}·10/2 = {=5*m:0} N; das Ergebnis hängt nicht von L ab.")]),
      },
    ],
  });

  // ================= 2) tork-gereken-kuvvet =================
  QB.add({
    id: "fiz11-tork-gereken-kuvvet-kolay", ...O, outcome: "FİZ.12.1.1",
    aile: "tork-gereken-kuvvet",
    unit: "N",
    scenarios: [
      { // k1 vana çarkı: teğet kuvvet, kol = D/2 (çap cm)
        vars: { tau: { values: [30, 40, 50, 60] }, D: { values: [40, 50, 60] } },
        where: ex("200 * tau / D", 0),
        answer: "tau / (D / 200)", decimals: 2, unit: "N",
        distractors: ["tau / (D / 100)", "2 * tau / D", "tau * D / 200", "tau"],
        figure: (v, f) => {
          const s = f.svg(340, 214), cx = 120, cy = 100, R = 1.2 * v.D;
          s.add(f.circle(cx, cy, R, "ln thick"));
          for (const a of [45, 135, 225, 315]) s.add(f.line(cx + 9 * Math.cos(rad(a)), cy - 9 * Math.sin(rad(a)), cx + R * Math.cos(rad(a)), cy - R * Math.sin(rad(a))));
          s.add(f.circle(cx, cy, 9, "obj"), f.dot(cx, cy, 2.5), f.text(cx + 22, cy, "O", { cls: "b", halo: true }),
            f.arrow(cx, cy - R, cx + 74, cy - R, "acc", 9), f.text(cx + 80, cy - R, "F = ?", { cls: "b", halo: true, a: "start" }),
            f.dimH(cx - R, cx + R, cy + R + 14, "D = " + f.n(v.D) + " cm", true, true));
          return s;
        },
        text: X((w) => w("Bir su tesisatındaki ana vananın çarkının çapı {D} cm'dir. Vananın açılması için çarka, ekseni O'ya göre {tau} N·m'lik tork uygulanması gerekiyor. Bir teknisyen tek eliyle çarkın kenarına teğet doğrultuda kuvvet uyguladığına göre, bu kuvvet en az kaç N olmalıdır?",
          "The handwheel of the main valve in a water system has a diameter of {D} cm. To open the valve, a torque of {tau} N·m about its axis O must be applied to the wheel. A technician applies a force with one hand tangent to the rim of the wheel. What is the minimum value of this force, in N?",
          "Das Handrad des Hauptventils einer Wasserleitung hat einen Durchmesser von {D} cm. Um das Ventil zu öffnen, muss auf das Rad ein Drehmoment von {tau} N·m bezüglich seiner Achse O ausgeübt werden. Ein Techniker greift mit einer Hand tangential am Radkranz an. Wie groß muss diese Kraft mindestens sein, in N?")),
        steps: X((w) => [
          w("Teğet kuvvetin kolu çarkın yarıçapıdır: r = D/2 = {=D/2:0} cm = {=D/200:2} m.", "The lever arm of a tangential force is the radius of the wheel: r = D/2 = {=D/2:0} cm = {=D/200:2} m.", "Der Hebelarm einer tangentialen Kraft ist der Radius: r = D/2 = {=D/2:0} cm = {=D/200:2} m."),
          w("τ = F·r ⇒ F = τ/r = {tau}/{=D/200:2} = {=200*tau/D:0} N.", "τ = F·r ⇒ F = τ/r = {tau}/{=D/200:2} = {=200*tau/D:0} N.", "τ = F·r ⇒ F = τ/r = {tau}/{=D/200:2} = {=200*tau/D:0} N.")]),
      },
      { // k2 kapı kolu: kola dik kuvvet uçta, kol uzunluğu cm
        vars: { tau: { values: [1.2, 1.5, 1.8, 2.4] }, d: { values: [12, 15, 16] } },
        where: ex("100 * tau / d", 0),
        answer: "tau / (d / 100)", decimals: 2, unit: "N",
        distractors: ["tau / d", "tau * d / 100", "200 * tau / d", "tau"],
        figure: (v, f) => {
          const s = f.svg(340, 160), xo = 46, yo = 74, px = 12 * v.d, xe = xo + px;
          s.add(f.rect(26, 14, 40, 140, "obj"), f.circle(xo, yo, 11, "obj"), f.rect(xo, yo - 5, px, 10, "obj", 4), f.dot(xo, yo, 2.5), f.text(xo, yo + 24, "O", { cls: "b", halo: true }),
            f.arrow(xe - 6, yo - 52, xe - 6, yo - 6, "acc", 8), f.text(xe - 14, yo - 46, "F = ?", { cls: "b", halo: true, a: "end" }),
            f.dimH(xo, xe, yo + 50, "d = " + f.n(v.d) + " cm", true, true));
          return s;
        },
        text: X((w) => w("Bir kapının kolu, döndüğü O eksenine dik, eksenden ucuna kadar {d} cm uzunluğunda yatay bir çubuktur. Kapı mandalını içindeki yaya karşı açmak için kola O'ya göre {tau} N·m'lik tork uygulanması gerekiyor. Kolun ucuna, kola dik ve aşağı yönde uygulanması gereken en küçük kuvvet kaç N'dur?",
          "The handle of a door is a horizontal bar, perpendicular to its axis of rotation O, {d} cm long from the axis to its end. To open the latch against its internal spring, a torque of {tau} N·m about O must be applied to the handle. What is the smallest force, perpendicular to the handle and directed downward, that must be applied at the end of the handle, in N?",
          "Die Klinke einer Tür ist ein waagerechter Stab senkrecht zu ihrer Drehachse O, von der Achse bis zum Ende {d} cm lang. Um die Falle gegen ihre innere Feder zu öffnen, muss auf die Klinke ein Drehmoment von {tau} N·m bezüglich O ausgeübt werden. Wie groß ist die kleinste Kraft senkrecht zur Klinke nach unten, die am Klinkenende angreifen muss, in N?")),
        steps: X((w) => [
          w("Kuvvet kolun ucuna dik uygulandığından kuvvet kolu d = {d} cm = {=d/100:2} m'dir.", "The force is perpendicular to the handle at its end, so the lever arm is d = {d} cm = {=d/100:2} m.", "Die Kraft greift senkrecht am Klinkenende an, der Hebelarm ist also d = {d} cm = {=d/100:2} m."),
          w("F = τ/d = {tau}/{=d/100:2} = {=100*tau/d:0} N.", "F = τ/d = {tau}/{=d/100:2} = {=100*tau/d:0} N.", "F = τ/d = {tau}/{=d/100:2} = {=100*tau/d:0} N.")]),
      },
      { // k3 darbeli matkap: gövdeye etkiyen tepki torkunu yan saptaki dik kuvvet dengeler
        vars: { tau: { values: [30, 40, 45, 60] }, d: { values: [20, 25, 30] } },
        where: ex("100 * tau / d", 0),
        answer: "tau / (d / 100)", decimals: 2, unit: "N",
        distractors: ["tau / d", "tau * d / 100", "50 * tau / d", "tau"],
        figure: (v, f) => {
          const s = f.svg(340, 204), cx = 70, cy = 100, R = 28, px = 7 * v.d, xe = cx + px, Ra = 44;
          const a1 = rad(150), a2 = rad(30), e = [cx + Ra * Math.cos(a2), cy - Ra * Math.sin(a2)], tg = [Math.sin(a2), Math.cos(a2)];
          s.add(f.rect(cx + R - 4, cy - 6, px - R + 4 - 46, 12, "obj"), f.rect(xe - 50, cy - 9, 50, 18, "obj", 6), f.circle(cx, cy, R, "obj"), f.dot(cx, cy, 3), f.text(cx - 12, cy + 12, "O", { cls: "b", halo: true }),
            f.path(`M ${cx + Ra * Math.cos(a1)} ${cy - Ra * Math.sin(a1)} A ${Ra} ${Ra} 0 0 1 ${e[0] - 4 * tg[0]} ${e[1] - 4 * tg[1]}`, "ln"), f.arrow(e[0] - 10 * tg[0], e[1] - 10 * tg[1], e[0] + 2 * tg[0], e[1] + 2 * tg[1], "ln", 8),
            f.text(cx, cy - Ra - 14, "τ = " + f.n(v.tau) + " N·m", { halo: true }),
            f.arrow(xe - 25, cy + 52, xe - 25, cy + 10, "acc", 8), f.text(xe - 33, cy + 46, "F = ?", { cls: "b", halo: true, a: "end" }),
            f.dimH(cx, xe - 25, cy + 74, "d = " + f.n(v.d) + " cm", true, true));
          return s;
        },
        text: X((w) => w("Darbeli bir matkap, deldiği betonda sıkıştığında gövdesine, matkap ucunun ekseni O'ya göre {tau} N·m'lik bir tork etki ediyor. Bir usta, gövdenin dönmemesi için O ekseninden {d} cm uzaktaki yan sapa, sapa dik bir kuvvet uyguluyor. Gövdeyi dengede tutmak için bu kuvvet en az kaç N olmalıdır?",
          "When a hammer drill jams in the concrete it is drilling, a torque of {tau} N·m about the axis O of the drill bit acts on its body. To stop the body from turning, a worker applies a force perpendicular to the side handle at a distance of {d} cm from the axis O. What is the minimum value of this force needed to keep the body in equilibrium, in N?",
          "Wenn ein Bohrhammer im Beton verklemmt, wirkt auf sein Gehäuse ein Drehmoment von {tau} N·m bezüglich der Achse O des Bohrers. Damit sich das Gehäuse nicht dreht, übt ein Handwerker im Abstand {d} cm von der Achse O eine Kraft senkrecht zum Seitengriff aus. Wie groß muss diese Kraft mindestens sein, damit das Gehäuse im Gleichgewicht bleibt, in N?")),
        steps: X((w) => [
          w("Denge için elin kuvvetinin O'ya göre torku, gövdeye etkiyen torka eşit büyüklükte ve zıt yönde olmalıdır: F·d = τ.", "For equilibrium the torque of the hand's force about O must equal the torque on the body in size and be opposite in sense: F·d = τ.", "Für das Gleichgewicht muss das Drehmoment der Handkraft bezüglich O gleich groß und entgegengesetzt sein: F·d = τ."),
          w("F = τ/d = {tau}/{=d/100:2} = {=100*tau/d:0} N.", "F = τ/d = {tau}/{=d/100:2} = {=100*tau/d:0} N.", "F = τ/d = {tau}/{=d/100:2} = {=100*tau/d:0} N.")]),
      },
      { // k4 tornavida sapı: yarıçap mm, teğet toplam kuvvet
        vars: { tau: { values: [0.6, 0.8, 0.9, 1.2, 1.6] }, r: { values: [12, 15, 16, 20] } },
        where: ex("1000 * tau / r", 0),
        answer: "tau / (r / 1000)", decimals: 2, unit: "N",
        distractors: ["tau / r", "100 * tau / r", "500 * tau / r", "tau"],
        figure: (v, f) => {
          const s = f.svg(340, 170), cx = 236, cy = 96, R = 3 * v.r;
          s.add(f.rect(14, 38, 78, 30, "obj", 9), f.line(92, 53, 150, 53, "ln thick"), f.poly([[150, 49], [164, 52], [164, 54], [150, 57]], "obj"),
            f.circle(cx, cy, R, "obj"), f.dot(cx, cy, 2.5), f.text(cx + 4, cy + 14, "O", { cls: "b", halo: true, a: "start" }),
            f.line(cx, cy, cx - R, cy, "ln"), f.text(cx - R - 8, cy, "r = " + f.n(v.r) + " mm", { halo: true, a: "end" }),
            f.arrow(cx, cy - R, cx + 64, cy - R, "acc", 9), f.text(cx + 60, cy - R - 14, "F = ?", { cls: "b", halo: true }));
          return s;
        },
        text: X((w) => w("Bir tornavidanın sapı, yarıçapı {r} mm olan bir silindirdir (şekilde sağda sapın uçtan görünüşü). Bir vidayı sıkmanın son aşamasında sapa, O eksenine göre {tau} N·m'lik tork uygulanması gerekiyor. Elin sapın yüzeyine teğet olarak uyguladığı toplam kuvvet en az kaç N olmalıdır?",
          "The handle of a screwdriver is a cylinder of radius {r} mm (on the right of the figure, the handle seen end-on). In the last stage of tightening a screw, a torque of {tau} N·m about the axis O must be applied to the handle. What is the minimum total force that the hand must apply tangent to the surface of the handle, in N?",
          "Der Griff eines Schraubendrehers ist ein Zylinder mit dem Radius {r} mm (rechts in der Abbildung der Griff von der Stirnseite). Im letzten Schritt beim Anziehen einer Schraube muss auf den Griff ein Drehmoment von {tau} N·m bezüglich der Achse O ausgeübt werden. Wie groß muss die gesamte Kraft, die die Hand tangential zur Griffoberfläche ausübt, mindestens sein, in N?")),
        steps: X((w) => [
          w("Teğet kuvvetin kolu sapın yarıçapıdır: r = {r} mm = {=r/1000:3} m.", "The lever arm of the tangential force is the radius of the handle: r = {r} mm = {=r/1000:3} m.", "Der Hebelarm der tangentialen Kraft ist der Griffradius: r = {r} mm = {=r/1000:3} m."),
          w("F = τ/r = {tau}/{=r/1000:3} = {=1000*tau/r:0} N.", "F = τ/r = {tau}/{=r/1000:3} = {=1000*tau/r:0} N.", "F = τ/r = {tau}/{=r/1000:3} = {=1000*tau/r:0} N.")]),
      },
      { // k5 bijon anahtarına boru takma: gereken kuvvetteki azalma
        vars: { tau: { values: [120, 150, 180, 240] }, L1: { values: [0.3, 0.4] }, L2: { values: [0.6, 0.75, 0.9, 1.2] } },
        where: ["L2 != 2 * L1", ex("tau / L1", 0), ex("tau / L2", 0)],
        answer: "tau / L1 - tau / L2", decimals: 0, unit: "N",
        distractors: ["tau / L2", "tau / (L2 - L1)", "tau / L1", "tau * (L2 - L1)"],
        figure: (v, f) => {
          const s = f.svg(340, 170), x0 = 36, y = 88, sc = 216, x1 = x0 + v.L1 * sc, x2 = x0 + v.L2 * sc;
          const hex = [0, 1, 2, 3, 4, 5].map((i) => [x0 + 14 * Math.cos(rad(60 * i + 30)), y + 14 * Math.sin(rad(60 * i + 30))]);
          s.add(f.rect(x0, y - 4, x1 - x0, 8, "obj"), f.rect(x0 + 0.55 * (x1 - x0), y - 7, x2 - x0 - 0.55 * (x1 - x0), 14, "obj", 3), f.poly(hex, "obj"), f.dot(x0, y, 2.5), f.text(x0, y - 26, "O", { cls: "b", halo: true }),
            f.arrow(x1, y - 46, x1, y - 9, "acc", 8), f.text(x1 - 6, y - 42, "F₁", { cls: "b", halo: true, a: "end" }),
            f.arrow(x2 - 4, y - 46, x2 - 4, y - 9, "acc", 8), f.text(x2 + 2, y - 42, "F₂", { cls: "b", halo: true, a: "start" }), // adlar okların dışında: kısa boruda bitişmez
            f.dimH(x0, x1, y + 28, "L₁ = " + f.n(v.L1) + " m", true, true), f.dimH(x0, x2, y + 56, "L₂ = " + f.n(v.L2) + " m", true, true));
          return s;
        },
        text: X((w) => w("Paslanmış bir bijon somununu gevşetmek için somunun O merkezine göre {tau} N·m'lik tork gerekiyor. Sürücü önce kuvvetini, O'dan {L1} m uzaktaki anahtar ucuna dik uyguluyor. Sonra anahtarın sapına bir boru geçirip kuvvetini, O'dan {L2} m uzaktaki boru ucuna dik uyguluyor. Boru sayesinde gereken en küçük kuvvet kaç N azalır?",
          "Loosening a rusty wheel nut needs a torque of {tau} N·m about the nut's centre O. The driver first applies the force perpendicular to the end of the wrench, {L1} m from O. Then the driver slides a pipe over the wrench handle and applies the force perpendicular to the end of the pipe, {L2} m from O. By how many newtons does the pipe reduce the minimum force needed?",
          "Zum Lösen einer verrosteten Radmutter ist ein Drehmoment von {tau} N·m bezüglich des Mutternmittelpunkts O nötig. Der Fahrer greift zuerst senkrecht am Ende des Schlüssels an, {L1} m von O entfernt. Dann schiebt er ein Rohr über den Griff und greift senkrecht am Rohrende an, {L2} m von O entfernt. Um wie viel Newton verringert das Rohr die mindestens nötige Kraft?")),
        steps: X((w) => [
          w("Borusuz: F₁ = τ/L₁ = {tau}/{L1} = {=tau/L1:0} N. Borulu: F₂ = τ/L₂ = {tau}/{L2} = {=tau/L2:0} N.", "Without the pipe: F₁ = τ/L₁ = {tau}/{L1} = {=tau/L1:0} N. With the pipe: F₂ = τ/L₂ = {tau}/{L2} = {=tau/L2:0} N.", "Ohne Rohr: F₁ = τ/L₁ = {tau}/{L1} = {=tau/L1:0} N. Mit Rohr: F₂ = τ/L₂ = {tau}/{L2} = {=tau/L2:0} N."),
          w("Azalma: F₁ − F₂ = {=tau/L1:0} − {=tau/L2:0} = {=tau/L1-tau/L2:0} N.", "Reduction: F₁ − F₂ = {=tau/L1:0} − {=tau/L2:0} = {=tau/L1-tau/L2:0} N.", "Verringerung: F₁ − F₂ = {=tau/L1:0} − {=tau/L2:0} = {=tau/L1-tau/L2:0} N.")]),
      },
    ],
  });

  // ================= 3) tork-vucut-kaldirac =================
  const gEt = (f) => L3(f, "G", "W", "G");
  QB.add({
    id: "fiz11-tork-vucut-kaldirac-kolay", ...O, outcome: "FİZ.12.1.2",
    aile: "tork-vucut-kaldirac",
    unit: "N",
    scenarios: [
      { // k1 ön kol (3. tür): pazı kası O'ya yakın, dambıl elde
        vars: { m: { values: [2, 3, 4, 5] }, d1: { values: [4, 5] }, d2: { values: [30, 32, 35, 36] } },
        where: ex("10 * m * d2 / d1", 0),
        answer: "10 * m * d2 / d1", decimals: 0, unit: "N",
        distractors: ["10 * m * d1 / d2", "10 * m * (d2 - d1) / d1", "10 * m", "m * d2 / d1"],
        figure: (v, f) => {
          const s = f.svg(340, 196), sc = 7, cx = 44, y = 70;
          s.add(f.line(cx, y - 6, cx, 8, "ln thick"),
            f.kaldirac({ cx, y, sol: 6, sag: v.d2 * sc + 10, ad: "O", zemin: false, yukler: [{ a: v.d2 * sc, tur: "top", h: 20, et: "m = " + f.n(v.m) + " kg" }],
              oklar: [{ a: v.d1 * sc, yon: -1, boy: 40, et: "F = ?" }] }),
            kolOlc(f, cx, y + 4, cx + v.d1 * sc, y + 72, "d₁ = " + f.n(v.d1) + " cm"), kolOlc(f, cx, y + 4, cx + v.d2 * sc, y + 102, "d₂ = " + f.n(v.d2) + " cm"));
          return s;
        },
        text: X((w) => w("Kolunu dirsekten bükerek ön kolunu yatay tutan bir öğrencinin elinde {m} kg kütleli bir dambıl vardır. Ön kol, dirsek eklemi O etrafında dönebilen bir kaldıraç gibi düşünülebilir: pazı (biseps) kası ön kolu O'dan {d1} cm uzaktaki noktasından düşey yukarı çeker, dambıl ise O'dan {d2} cm uzaktadır. Ön kolun ağırlığı önemsiz olduğuna göre pazı kasının uyguladığı kuvvet kaç N'dur? (g = 10 m/s²)",
          "A student bends the arm at the elbow and holds the forearm horizontal with a dumbbell of mass {m} kg in the hand. The forearm can be treated as a lever that turns about the elbow joint O: the biceps muscle pulls the forearm vertically upward at a point {d1} cm from O, and the dumbbell is {d2} cm from O. The weight of the forearm is negligible. What force does the biceps exert, in N? (g = 10 m/s²)",
          "Eine Schülerin beugt den Arm im Ellbogen und hält den Unterarm waagerecht, in der Hand eine Hantel der Masse {m} kg. Der Unterarm kann als Hebel betrachtet werden, der sich um das Ellbogengelenk O dreht: Der Bizeps zieht den Unterarm in {d1} cm Abstand von O senkrecht nach oben, die Hantel ist {d2} cm von O entfernt. Das Gewicht des Unterarms ist vernachlässigbar. Welche Kraft übt der Bizeps aus, in N? (g = 10 m/s²)")),
        steps: X((w) => [
          w("O'ya göre tork dengesi: F·d₁ = m·g·d₂.", "Torque balance about O: F·d₁ = m·g·d₂.", "Drehmomentgleichgewicht um O: F·d₁ = m·g·d₂."),
          w("F = m·g·d₂/d₁ = {m}·10·{d2}/{d1} = {=10*m*d2/d1:0} N.", "F = m·g·d₂/d₁ = {m}·10·{d2}/{d1} = {=10*m*d2/d1:0} N.", "F = m·g·d₂/d₁ = {m}·10·{d2}/{d1} = {=10*m*d2/d1:0} N.")]),
      },
      { // k2 parmak ucunda yükselme (2. tür): O = parmak ucu, ağırlık bilekte, Aşil tendonu topukta
        vars: { m: { values: [50, 60, 70, 80] }, d2: { values: [12, 14, 15] }, d1: { values: [18, 20, 21] } },
        where: ex("10 * m * d2 / d1", 0),
        answer: "10 * m * d2 / d1", decimals: 0, unit: "N",
        distractors: ["10 * m * d1 / d2", "10 * m", "10 * m * d2 / (d1 - d2)", "10 * m * (d1 - d2) / d1"],
        figure: (v, f) => {
          const s = f.svg(340, 196), sc = 12, cx = 40, y = 70;
          s.add(f.kaldirac({ cx, y, sol: 0, sag: v.d1 * sc + 6, ad: "O", th: 10, zemin: false,
            oklar: [{ a: v.d2 * sc, yon: 1, boy: 40, et: gEt(f) }, { a: v.d1 * sc, yon: -1, boy: 40, et: "F = ?" }] }),
            kolOlc(f, cx, y + 5, cx + v.d2 * sc, y + 72, "d₂ = " + f.n(v.d2) + " cm"), kolOlc(f, cx, y + 5, cx + v.d1 * sc, y + 102, "d₁ = " + f.n(v.d1) + " cm"));
          return s;
        },
        text: X((w) => w("Kütlesi {m} kg olan bir kişi, tek ayağının parmak uçlarında yükselip hareketsiz duruyor. Ayak, yere değen parmak ucu O etrafında dönebilen bir kaldıraç gibi düşünülebilir: kişinin ağırlığı (G) ayağa O'dan {d2} cm uzaktaki ayak bileğinden düşey aşağı etki eder; Aşil tendonu ise topuğu O'dan {d1} cm uzaktan düşey yukarı çeker. Ayağın ağırlığı önemsiz olduğuna göre Aşil tendonundaki kuvvet kaç N'dur? (g = 10 m/s²; uzaklıklar yatay ölçülmüştür)",
          "A person of mass {m} kg rises onto the toes of one foot and stands still. The foot can be treated as a lever that turns about the toes O touching the ground: the person's weight (W) acts vertically downward on the foot at the ankle, {d2} cm from O, and the Achilles tendon pulls the heel vertically upward {d1} cm from O. The weight of the foot is negligible. What is the force in the Achilles tendon, in N? (g = 10 m/s²; distances are measured horizontally)",
          "Eine Person der Masse {m} kg stellt sich auf die Zehenspitzen eines Fußes und steht still. Der Fuß kann als Hebel betrachtet werden, der sich um die auf dem Boden aufliegenden Zehen O dreht: Die Gewichtskraft der Person (G) wirkt am Sprunggelenk, {d2} cm von O, senkrecht nach unten auf den Fuß; die Achillessehne zieht die Ferse {d1} cm von O senkrecht nach oben. Das Gewicht des Fußes ist vernachlässigbar. Wie groß ist die Kraft in der Achillessehne in N? (g = 10 m/s²; Abstände waagerecht gemessen)")),
        steps: X((w) => [
          w("O'ya göre tork dengesi: F·d₁ = G·d₂, G = m·g = {=10*m:0} N.", "Torque balance about O: F·d₁ = W·d₂, W = m·g = {=10*m:0} N.", "Drehmomentgleichgewicht um O: F·d₁ = G·d₂, G = m·g = {=10*m:0} N."),
          w("F = G·d₂/d₁ = {=10*m:0}·{d2}/{d1} = {=10*m*d2/d1:0} N.", "F = W·d₂/d₁ = {=10*m:0}·{d2}/{d1} = {=10*m*d2/d1:0} N.", "F = G·d₂/d₁ = {=10*m:0}·{d2}/{d1} = {=10*m*d2/d1:0} N.")]),
      },
      { // k3 baş–boyun (1. tür): O ortada, ense kası arkada aşağı, baş ağırlığı önde aşağı
        vars: { m: { values: [4, 5, 6] }, d1: { values: [4, 5] }, d2: { values: [6, 8, 10, 12] } },
        where: ex("10 * m * d2 / d1", 0),
        answer: "10 * m * d2 / d1", decimals: 0, unit: "N",
        distractors: ["10 * m * d1 / d2", "10 * m", "10 * m * (d1 + d2) / d1", "m * d2 / d1"],
        figure: (v, f) => {
          const s = f.svg(340, 196), sc = 14, cx = 110, y = 70;
          s.add(f.kaldirac({ cx, y, sol: v.d1 * sc + 8, sag: v.d2 * sc + 8, ad: "O", zemin: false,
            oklar: [{ a: -v.d1 * sc, yon: 1, boy: 40, et: "F = ?" }, { a: v.d2 * sc, yon: 1, boy: 40, et: gEt(f) }] }),
            kolOlc(f, cx, y + 4, cx - v.d1 * sc, y + 80, "d₁ = " + f.n(v.d1) + " cm"), kolOlc(f, cx, y + 4, cx + v.d2 * sc, y + 80, "d₂ = " + f.n(v.d2) + " cm"));
          return s;
        },
        text: X((w) => w("Telefonuna bakan bir kişi başını öne eğmiştir. Baş, omurganın üst ucundaki O eklemi etrafında dönebilen bir kaldıraç gibi düşünülebilir: {m} kg kütleli başın ağırlığı (G), O'nun {d2} cm önünden düşey aşağı etki eder; ense kasları ise başı O'nun {d1} cm arkasından düşey aşağı çekerek dengede tutar. Ense kaslarının uyguladığı kuvvet kaç N'dur? (g = 10 m/s²; uzaklıklar yatay ölçülmüştür)",
          "A person looking at a phone has tilted the head forward. The head can be treated as a lever that turns about the joint O at the top of the spine: the weight (W) of the head, of mass {m} kg, acts vertically downward {d2} cm in front of O, and the neck muscles keep the head balanced by pulling vertically downward {d1} cm behind O. What force do the neck muscles exert, in N? (g = 10 m/s²; distances are measured horizontally)",
          "Eine Person, die auf ihr Handy schaut, hat den Kopf nach vorn geneigt. Der Kopf kann als Hebel betrachtet werden, der sich um das Gelenk O am oberen Ende der Wirbelsäule dreht: Die Gewichtskraft (G) des Kopfes der Masse {m} kg wirkt {d2} cm vor O senkrecht nach unten; die Nackenmuskeln halten den Kopf im Gleichgewicht, indem sie {d1} cm hinter O senkrecht nach unten ziehen. Welche Kraft üben die Nackenmuskeln aus, in N? (g = 10 m/s²; Abstände waagerecht gemessen)")),
        steps: X((w) => [
          w("İki kuvvet O'nun iki yanında; O'ya göre tork dengesi: F·d₁ = m·g·d₂.", "The two forces act on opposite sides of O; torque balance about O: F·d₁ = m·g·d₂.", "Die beiden Kräfte wirken auf verschiedenen Seiten von O; Drehmomentgleichgewicht um O: F·d₁ = m·g·d₂."),
          w("F = m·g·d₂/d₁ = {m}·10·{d2}/{d1} = {=10*m*d2/d1:0} N.", "F = m·g·d₂/d₁ = {m}·10·{d2}/{d1} = {=10*m*d2/d1:0} N.", "F = m·g·d₂/d₁ = {m}·10·{d2}/{d1} = {=10*m*d2/d1:0} N.")]),
      },
      { // k4 alt çene (3. tür), ters yön: kas kuvveti verilir, dişteki kuvvet sorulur
        vars: { F: { values: [500, 600, 750, 900] }, d1: { values: [3, 4] }, d2: { values: [8, 9, 10, 12] } },
        where: ex("F * d1 / d2", 0),
        answer: "F * d1 / d2", decimals: 0, unit: "N",
        distractors: ["F * d2 / d1", "F", "F * (d2 - d1) / d2", "F * d1 / (d2 - d1)"],
        figure: (v, f) => {
          const s = f.svg(340, 196), sc = 20, cx = 40, y = 74;
          s.add(f.kaldirac({ cx, y, sol: 0, sag: v.d2 * sc + 10, ad: "O", zemin: false,
            oklar: [{ a: v.d1 * sc, yon: -1, boy: 40, et: "F = " + f.n(v.F) + " N" }, { a: v.d2 * sc, yon: 1, boy: 40, et: "R = ?" }] }),
            kolOlc(f, cx, y + 4, cx + v.d1 * sc, y + 72, "d₁ = " + f.n(v.d1) + " cm"), kolOlc(f, cx, y + 4, cx + v.d2 * sc, y + 102, "d₂ = " + f.n(v.d2) + " cm"));
          return s;
        },
        text: X((w) => w("Bir kişi ön dişleriyle bir fındığı ısırarak kırmaya çalışıyor. Alt çene, çene eklemi O etrafında dönebilen bir kaldıraç gibi düşünülebilir: çiğneme kası alt çeneyi O'dan {d1} cm uzaktan {F} N'luk kuvvetle düşey yukarı çeker; fındık ise O'dan {d2} cm uzaktaki ön dişlerin arasındadır. Alt çenenin ağırlığı önemsiz ve çene dengede olduğuna göre fındığın alt çeneye uyguladığı R kuvveti kaç N'dur?",
          "A person tries to crack a hazelnut by biting it with the front teeth. The lower jaw can be treated as a lever that turns about the jaw joint O: the chewing muscle pulls the lower jaw vertically upward {d1} cm from O with a force of {F} N, and the nut is between the front teeth, {d2} cm from O. The weight of the lower jaw is negligible and the jaw is in equilibrium. What is the force R that the nut exerts on the lower jaw, in N?",
          "Eine Person versucht, eine Haselnuss mit den Schneidezähnen aufzubeißen. Der Unterkiefer kann als Hebel betrachtet werden, der sich um das Kiefergelenk O dreht: Der Kaumuskel zieht den Unterkiefer {d1} cm von O mit einer Kraft von {F} N senkrecht nach oben; die Nuss liegt zwischen den Schneidezähnen, {d2} cm von O. Das Gewicht des Unterkiefers ist vernachlässigbar, und der Kiefer ist im Gleichgewicht. Wie groß ist die Kraft R, die die Nuss auf den Unterkiefer ausübt, in N?")),
        steps: X((w) => [
          w("O'ya göre tork dengesi: R·d₂ = F·d₁ (kas O'ya daha yakın olduğundan R, F'den küçüktür).", "Torque balance about O: R·d₂ = F·d₁ (the muscle is closer to O, so R is smaller than F).", "Drehmomentgleichgewicht um O: R·d₂ = F·d₁ (der Muskel greift näher an O an, also ist R kleiner als F)."),
          w("R = F·d₁/d₂ = {F}·{d1}/{d2} = {=F*d1/d2:0} N.", "R = F·d₁/d₂ = {F}·{d1}/{d2} = {=F*d1/d2:0} N.", "R = F·d₁/d₂ = {F}·{d1}/{d2} = {=F*d1/d2:0} N.")]),
      },
      { // k5 şınav (2. tür, tüm vücut): O = ayak uçları, ağırlık merkezi arada, eller uzakta
        vars: { m: { values: [50, 60, 70, 80] }, d2: { values: [0.9, 0.95, 1, 1.05] }, d1: { values: [1.35, 1.4, 1.5] } },
        where: ex("10 * m * d2 / d1", 0),
        answer: "10 * m * d2 / d1", decimals: 0, unit: "N",
        distractors: ["10 * m", "10 * m * d1 / d2", "10 * m * (d1 - d2) / d1", "5 * m"],
        figure: (v, f) => {
          const s = f.svg(340, 196), sc = 170, x0 = 34, yg = 128, xh = x0 + v.d1 * sc, ys = yg - 40, xg = x0 + v.d2 * sc;
          const yAt = (x) => yg - 4 - (yg - 4 - ys) * (x - x0) / (xh - x0);
          s.add(f.ground(14, 330, yg), f.line(x0, yg - 4, xh + 14, yAt(xh + 14), "ln thick"), f.circle(xh + 26, yAt(xh + 26) - 6, 9, "obj"),
            f.line(xh, yAt(xh), xh, yg, "ln thick"), f.dot(xg, yAt(xg), 3.5), f.arrow(xg, yAt(xg) + 3, xg, yAt(xg) + 34, "ln", 8),
            f.text(xg - 10, yAt(xg) - 18, "m = " + f.n(v.m) + " kg", { halo: true, a: "end" }), f.text(x0 - 4, yg - 16, "O", { cls: "b", halo: true }),
            f.dimH(x0, xg, yg + 26, "d₂ = " + f.n(v.d2) + " m", true, true), f.dimH(x0, xh, yg + 52, "d₁ = " + f.n(v.d1) + " m", true, true));
          return s;
        },
        text: X((w) => w("Şınav çeken {m} kg kütleli bir sporcu, gövdesi düz bir çizgi oluşturacak biçimde ayak uçları ve elleri üzerinde hareketsiz durmaktadır. Sporcunun ağırlık merkezi ayak uçlarından (O) yatayda {d2} m, elleri ise O'dan yatayda {d1} m uzaktadır. Ellerin yere uyguladığı toplam kuvvet kaç N'dur? (g = 10 m/s²; eller yere düşey kuvvet uygular)",
          "An athlete of mass {m} kg doing push-ups is holding still on the toes and hands with the body in a straight line. The athlete's centre of gravity is {d2} m horizontally from the toes (O), and the hands are {d1} m horizontally from O. What total force do the hands exert on the floor, in N? (g = 10 m/s²; the hands push vertically on the floor)",
          "Eine Sportlerin der Masse {m} kg verharrt in der Liegestützposition auf Zehenspitzen und Händen, der Körper bildet eine gerade Linie. Ihr Schwerpunkt liegt waagerecht {d2} m von den Zehenspitzen (O) entfernt, die Hände waagerecht {d1} m von O. Welche Gesamtkraft üben die Hände auf den Boden aus, in N? (g = 10 m/s²; die Hände drücken senkrecht auf den Boden)")),
        steps: X((w) => [
          w("Ayak uçlarına (O) göre tork dengesi: F·d₁ = m·g·d₂ (O'daki kuvvetin torku sıfırdır).", "Torque balance about the toes (O): F·d₁ = m·g·d₂ (the force at O has zero torque).", "Drehmomentgleichgewicht um die Zehenspitzen (O): F·d₁ = m·g·d₂ (die Kraft bei O hat kein Drehmoment)."),
          w("F = m·g·d₂/d₁ = {m}·10·{d2}/{d1} = {=10*m*d2/d1:0} N.", "F = m·g·d₂/d₁ = {m}·10·{d2}/{d1} = {=10*m*d2/d1:0} N.", "F = m·g·d₂/d₁ = {m}·10·{d2}/{d1} = {=10*m*d2/d1:0} N.")]),
      },
    ],
  });
})();
