// FİZİK · tork (11. sınıf) — aile5 kalıpları (K14 parti 2): kaldıraç / el arabası / çubuk-ip sahneleriyle.
// Aileler: tork-el-arabasi (kolay, zor, açık) ve tork-cubuk-ip (kolay, zor, açık). Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile5.js) yeniden hesaplar.
(function () {
  "use strict";
  const { X, L3 } = QB.ORTAK;
  // kaldıraç sahnesi (340 × h)
  const lev = (f, o, h) => f.svg(340, h || 215).add(f.kaldirac(o));
  const dlab = (f, i, x) => "d" + "₁₂"[i - 1] + " = " + f.n(x) + " m";
  const kg = (f, x) => f.n(x) + " kg";
  const arabaFig = (f, v, yuk, Fet) => f.svg(340, 190).add(f.elArabasi({ x: 250, yz: 150, yuk, F: Fet, ad: "O", d1: f.n(0.4) + " m", d2: f.n(1.4) + " m" }));
  // O etiketi (üçgenin yanında, kol ölçü çizgilerinden uzakta); zemin: yalnız üçgenin altında
  const Olab = (f, cx, y, sag) => f.text(sag ? cx + 24 : cx - 22, y + 26, "O", { a: sag ? "start" : "end", cls: "b", halo: true });
  const yer = (f, cx, y) => f.ground(cx - 24, cx + 24, y + 38);
  // asılı yük etiketi solda (üçgenle çakışmasın)
  const aEt = (f, cx, y, a, et) => f.text(cx + a - 28, y + 30, et, { a: "end", halo: true });
  // k2/Z2/A2: levye (O ortada), kaya solda, işçi sağ uçta aşağı bastırır
  const levyeFig = (f, v, Fet) => { const s = 60; return lev(f, { cx: 90, y: 90, sol: v.d1 * s + 26, sag: v.d2 * s + 12, yukler: [{ a: -v.d1 * s, tur: "kutu", et: kg(f, v.m) }], oklar: [{ a: v.d2 * s, yon: 1, boy: 36, et: Fet }], kol: [{ a: -v.d1 * s, et: dlab(f, 1, v.d1) }, { a: v.d2 * s, et: dlab(f, 2, v.d2) }] }).add(Olab(f, 90, 90, true)); };
  // k3/Z3/A3: çivi sökme levyesi (O solda uçta; çivi aşağı çeker, usta sağ uçtan yukarı çeker)
  const civiFig = (f, v, Fet) => { const s = 250; return lev(f, { cx: 50, y: 80, sol: 10, sag: v.d2 * s + 12, zemin: false, oklar: [{ a: v.d1 * s, yon: 1, boy: 34, et: "R = " + f.n(v.R) + " N" }, { a: v.d2 * s, yon: -1, boy: 34, et: Fet }], kol: [{ a: v.d1 * s, et: dlab(f, 1, v.d1) }, { a: v.d2 * s, et: dlab(f, 2, v.d2) }] }, 220).add(yer(f, 50, 80), Olab(f, 50, 80, false)); };
  // k4/Z4: kantar (asılı çuval solda, gezer ağırlık sağda)
  const kantarFig = (f, v, malEt) => { const s = 100; return lev(f, { cx: 150, y: 90, sol: v.d1 * s + 36, sag: v.d2 * s + 14, zemin: false, yukler: [{ a: -v.d1 * s, tur: "asili", et: "" }, { a: v.d2 * s, tur: "kutu", et: kg(f, v.m) }], kol: [{ a: -v.d1 * s, et: dlab(f, 1, v.d1) }, { a: v.d2 * s, et: dlab(f, 2, v.d2) }] }, 230).add(aEt(f, 150, 90, -v.d1 * s, malEt), Olab(f, 150, 90, true)); };

  // ---------- Aile tork-el-arabasi · kolay: tek yük, tek kuvvet, O'ya göre tork dengesi ----------
  {
    QB.add({
      id: "fiz11-tork-el-arabasi-kolay", subject: "fizik", topic: "tork", grade: 11, level: 1,
      aile: "tork-el-arabasi",
      unit: "N",
      scenarios: [
        { // k1 el arabası: kum, saplardaki kuvvet
          vars: { M: { values: [28, 35, 42, 56, 70, 84] } },
          answer: "M * 10 * 0.4 / 1.4", decimals: 0, unit: "N",
          distractors: ["10 * M", "10 * M * 1.4 / 0.4", "10 * M * 0.4", "10 * M - 10 * M * 0.4 / 1.4"],
          figure: (v, f) => arabaFig(f, v, kg(f, v.M), "F = ?"),
          text: X((w) => w("Ağırlığı önemsiz bir el arabasının kasasında {M} kg kum vardır; kumun ağırlık merkezi tekerlek ekseni O'ya 0,4 m uzaktadır. İşçi, eksenden 1,4 m uzaktaki sapları düşey yukarı doğru F kuvvetiyle kaldırarak arabayı yatay dengede tutuyor. F kaç N'dur? (g = 10 m/s²)",
            "A wheelbarrow of negligible weight carries {M} kg of sand whose centre of gravity is 0.4 m from the wheel axle O. A worker holds the barrow level by lifting the handles, 1.4 m from the axle, with a vertical upward force F. What is F in N? (g = 10 m/s²)",
            "Eine Schubkarre mit vernachlässigbarem Eigengewicht trägt {M} kg Sand, dessen Schwerpunkt 0,4 m von der Radachse O entfernt liegt. Ein Arbeiter hält die Karre waagerecht, indem er die Griffe in 1,4 m Abstand von der Achse mit einer senkrecht nach oben gerichteten Kraft F anhebt. Wie groß ist F in N? (g = 10 m/s²)")),
          steps: X((w) => [
            w("Tekerlek eksenine (O) göre tork dengesi: F · 1,4 = M·g · 0,4.", "Torque balance about the axle (O): F · 1.4 = M·g · 0.4.", "Drehmomentgleichgewicht um die Achse (O): F · 1,4 = M·g · 0,4."),
            w("F = {M} · 10 · 0,4 / 1,4 = {=M*10*0.4/1.4:0} N.", "F = {M} · 10 · 0.4 / 1.4 = {=M*10*0.4/1.4:0} N.", "F = {M} · 10 · 0,4 / 1,4 = {=M*10*0.4/1.4:0} N.")]),
        },
        { // k2 tahterevalli: çocuk bir kolda, yetişkin öbür uçtan aşağı bastırır (1. sınıf kaldıraç)
          vars: { m: { values: [20, 25, 30, 35, 40] }, d1: { values: [0.4, 0.5, 0.6, 0.8] }, d2: { values: [1.5, 2, 2.5] } },
          where: "abs(10 * m * d1 / d2 - round(10 * m * d1 / d2)) < 0.000001 and 10 * m * d1 / d2 >= 50 and 10 * m * d1 / d2 <= 200",
          answer: "10 * m * d1 / d2", decimals: 0, unit: "N",
          distractors: ["10 * m", "10 * m * d2 / d1", "10 * m * d1", "10 * m * d1 / (d1 + d2)"],
          figure: (v, f) => levyeFig(f, v, "F = ?"),
          text: X((w) => w("Parktaki tahterevallinin dönme noktası O'dur ve tahtanın ağırlığı önemsizdir. {m} kg kütleli bir çocuk, O'nun bir yanında O'dan {d1} m uzakta oturuyor. Bir yetişkin, öbür kolda O'dan {d2} m uzaktaki ucu elleriyle düşey aşağı doğru F kuvvetiyle bastırıp tahterevalliyi yatay hâlde tutuyor. F kaç N'dur? (g = 10 m/s²)",
            "A park seesaw pivots at O and the weight of the plank is negligible. A child of mass {m} kg sits on one side, {d1} m from O. An adult presses the end of the other arm, {d2} m from O, straight down with a force F and keeps the seesaw horizontal. What is F in N? (g = 10 m/s²)",
            "Eine Wippe auf dem Spielplatz dreht sich um O; das Gewicht des Bretts ist vernachlässigbar. Ein Kind der Masse {m} kg sitzt auf einer Seite in {d1} m Abstand von O. Ein Erwachsener drückt das Ende des anderen Arms, {d2} m von O entfernt, mit der Kraft F senkrecht nach unten und hält die Wippe waagerecht. Wie groß ist F in N? (g = 10 m/s²)")),
          steps: X((w) => [
            w("O noktasına göre tork dengesi: F · d₂ = m·g · d₁.", "Torque balance about O: F · d₂ = m·g · d₁.", "Drehmomentgleichgewicht um O: F · d₂ = m·g · d₁."),
            w("F = {m} · 10 · {d1} / {d2} = {=10*m*d1/d2:0} N.", "F = {m} · 10 · {d1} / {d2} = {=10*m*d1/d2:0} N.", "F = {m} · 10 · {d1} / {d2} = {=10*m*d1/d2:0} N.")]),
        },
        { // k3 çivi sökme levyesi (2. sınıf kaldıraç): dayanak ucunda
          vars: { R: { values: [300, 450, 600, 900] }, d1: { values: [0.04, 0.05, 0.06] }, d2: { values: [0.3, 0.4, 0.5] } },
          where: "abs(R * d1 / d2 - round(R * d1 / d2)) < 0.000001 and R * d1 / d2 >= 40 and R * d1 / d2 <= 300",
          answer: "R * d1 / d2", decimals: 0, unit: "N",
          distractors: ["R * d2 / d1", "R", "R * d1", "R * (d2 - d1) / d2"],
          figure: (v, f) => civiFig(f, v, "F = ?"),
          text: X((w) => w("Ağırlığı önemsiz bir çivi sökme levyesi, ucundaki O noktasından yere dayanmaktadır. O'dan {d1} m uzaktaki noktasına kavranan çivi, levyeyi aşağı doğru {R} N'luk kuvvetle çekmektedir. Usta, O'dan {d2} m uzaktaki sapı düşey yukarı doğru çekerek levyeyi dengede tutuyor. Ustanın uyguladığı F kuvveti kaç N'dur?",
            "A nail puller of negligible weight rests on the floor at its end O. The nail gripped {d1} m from O pulls the puller downward with a force of {R} N. The worker holds it in balance by pulling the handle, {d2} m from O, vertically upward. What is the force F the worker applies, in N?",
            "Ein Nagelzieher mit vernachlässigbarem Eigengewicht stützt sich mit seinem Ende O auf dem Boden ab. Der in {d1} m Abstand von O gefasste Nagel zieht den Nagelzieher mit {R} N nach unten. Der Handwerker hält ihn im Gleichgewicht, indem er am Griff in {d2} m Abstand von O senkrecht nach oben zieht. Wie groß ist die Kraft F des Handwerkers in N?")),
          steps: X((w) => [
            w("O noktasına göre tork dengesi: F · d₂ = R · d₁.", "Torque balance about O: F · d₂ = R · d₁.", "Drehmomentgleichgewicht um O: F · d₂ = R · d₁."),
            w("F = {R} · {d1} / {d2} = {=R*d1/d2:0} N.", "F = {R} · {d1} / {d2} = {=R*d1/d2:0} N.", "F = {R} · {d1} / {d2} = {=R*d1/d2:0} N.")]),
        },
        { // k4 kantar: çuvalın ağırlığı
          vars: { m: { values: [1, 2, 3, 5] }, d1: { values: [0.3, 0.4, 0.5] }, d2: { values: [0.6, 0.8, 1, 1.2] } },
          where: "abs(10 * m * d2 / d1 - round(10 * m * d2 / d1)) < 0.000001 and 10 * m * d2 / d1 >= 40 and 10 * m * d2 / d1 <= 600",
          answer: "10 * m * d2 / d1", decimals: 0, unit: "N",
          distractors: ["10 * m", "10 * m * d1 / d2", "10 * m * d2", "10 * m * (d1 + d2) / d1"],
          figure: (v, f) => kantarFig(f, v, f.t({ tr: "çuval", en: "sack", de: "Sack" })),
          text: X((w) => w("Ağırlığı önemsiz bir kantarın kolu, O askı noktasının solunda {d1} m uzakta asılı bir çuvalı taşımaktadır. Sağ koldaki {m} kg kütleli gezer ağırlık O'dan {d2} m uzakta olduğunda kol yatay dengededir. Çuvalın ağırlığı kaç N'dur? (g = 10 m/s²)",
            "The beam of a steelyard of negligible weight carries a sack hanging {d1} m to the left of the suspension point O. The beam is level when the sliding weight of mass {m} kg on the right arm is {d2} m from O. What is the weight of the sack in N? (g = 10 m/s²)",
            "Der Balken einer Schnellwaage mit vernachlässigbarem Eigengewicht trägt links vom Aufhängepunkt O in {d1} m Abstand einen Sack. Der Balken ist waagerecht, wenn das Laufgewicht der Masse {m} kg am rechten Arm {d2} m von O entfernt ist. Wie groß ist die Gewichtskraft des Sackes in N? (g = 10 m/s²)")),
          steps: X((w) => [
            w("O noktasına göre tork dengesi: W · d₁ = m·g · d₂.", "Torque balance about O: W · d₁ = m·g · d₂.", "Drehmomentgleichgewicht um O: W · d₁ = m·g · d₂."),
            w("W = {m} · 10 · {d2} / {d1} = {=10*m*d2/d1:0} N.", "W = {m} · 10 · {d2} / {d1} = {=10*m*d2/d1:0} N.", "W = {m} · 10 · {d2} / {d1} = {=10*m*d2/d1:0} N.")]),
        },
        { // k5 şadduf: karşı ağırlığın kütlesi (kg)
          vars: { mk: { values: [15, 20, 25, 30] }, d1: { values: [1.2, 1.5, 1.8, 2.4] }, d2: { values: [0.6, 0.8, 0.9, 1.2] } },
          where: "abs(mk * d1 / d2 - round(mk * d1 / d2)) < 0.000001 and mk * d1 / d2 >= 20 and mk * d1 / d2 <= 80 and mk * d1 / d2 != mk",
          answer: "mk * d1 / d2", decimals: 0, unit: "kg",
          distractors: ["mk", "mk * d2 / d1", "mk * d1", "mk * (d1 - d2)"],
          figure: (v, f) => { const s = 55; return lev(f, { cx: 215, y: 80, sol: v.d1 * s + 20, sag: v.d2 * s + 24, zemin: false, yukler: [{ a: -v.d1 * s, tur: "asili", et: "" }, { a: v.d2 * s, tur: "kutu", et: "m = ?" }], kol: [{ a: -v.d1 * s, et: dlab(f, 1, v.d1) }, { a: v.d2 * s, et: dlab(f, 2, v.d2) }] }, 225).add(aEt(f, 215, 80, -v.d1 * s, kg(f, v.mk)), Olab(f, 215, 80, false)); },
          text: X((w) => w("Ağırlığı önemsiz yatay bir kuyu kolunun (şadduf) dayanak noktası O'dur. O'dan {d1} m uzaktaki ucuna içi su dolu {mk} kg kütleli bir kova asılmıştır; kolu yatay tutan karşı ağırlık, kolun öbür tarafında O'dan {d2} m uzaktadır. Karşı ağırlığın kütlesi kaç kg'dır?",
            "A horizontal well sweep (shaduf) of negligible weight pivots at O. A bucket of water of mass {mk} kg hangs from its end {d1} m from O; the counterweight that keeps the sweep level is on the other side, {d2} m from O. What is the mass of the counterweight in kg?",
            "Ein waagerechter Ziehbrunnenbalken (Schaduf) mit vernachlässigbarem Eigengewicht dreht sich um O. An seinem Ende in {d1} m Abstand von O hängt ein Wassereimer der Masse {mk} kg; das Gegengewicht, das den Balken waagerecht hält, liegt auf der anderen Seite in {d2} m Abstand von O. Wie groß ist die Masse des Gegengewichts in kg?")),
          steps: X((w) => [
            w("O noktasına göre tork dengesi: m · d₂ = m<sub>kova</sub> · d₁.", "Torque balance about O: m · d₂ = m<sub>bucket</sub> · d₁.", "Drehmomentgleichgewicht um O: m · d₂ = m<sub>Eimer</sub> · d₁."),
            w("m = {mk} · {d1} / {d2} = {=mk*d1/d2:0} kg.", "m = {mk} · {d1} / {d2} = {=mk*d1/d2:0} kg.", "m = {mk} · {d1} / {d2} = {=mk*d1/d2:0} kg.")]),
        },
      ],
    });
  }

  // ---------- Aile tork-el-arabasi · zor: önce kuvvet, sonra dayanağın tepkisi (iki adım) ----------
  {
    QB.add({
      id: "fiz11-tork-el-arabasi-zor", subject: "fizik", topic: "tork", grade: 11, level: 3,
      aile: "tork-el-arabasi",
      unit: "N",
      scenarios: [
        { // z1 el arabası: tekerleğin zemine uyguladığı kuvvet = W − F
          vars: { M: { values: [28, 35, 42, 56, 70, 84] } },
          answer: "10 * M - M * 10 * 0.4 / 1.4", decimals: 0, unit: "N",
          distractors: ["M * 10 * 0.4 / 1.4", "10 * M", "10 * M + M * 10 * 0.4 / 1.4", "10 * M * 0.4"],
          figure: (v, f) => arabaFig(f, v, kg(f, v.M), "F"),
          text: X((w) => w("Bir bahçıvan, kendi ağırlığı önemsiz el arabasına {M} kg toprak yüklemiştir. Toprağın ağırlık merkezi ile tekerleğin O ekseni arasındaki yatay uzaklık 0,4 m, sapların tutulduğu yer ile O arasındaki uzaklık 1,4 m'dir. Bahçıvan sapları düşey yukarı kaldırıp arabayı yatay hâlde tutarken tekerlek zemine kaç N'luk kuvvet uygular? (g = 10 m/s²)",
            "A gardener loads {M} kg of soil into a wheelbarrow whose own weight is negligible. The horizontal distance between the soil's centre of gravity and the wheel axle O is 0.4 m, and the handles are gripped 1.4 m from O. While the gardener lifts the handles straight up and keeps the barrow horizontal, how large a force, in N, does the wheel exert on the ground? (g = 10 m/s²)",
            "Eine Gärtnerin lädt {M} kg Erde in eine Schubkarre, deren Eigengewicht vernachlässigbar ist. Der waagerechte Abstand zwischen dem Schwerpunkt der Erde und der Radachse O beträgt 0,4 m, die Griffe werden 1,4 m von O entfernt gehalten. Wie groß ist die Kraft in N, die das Rad auf den Boden ausübt, während die Gärtnerin die Griffe senkrecht anhebt und die Karre waagerecht hält? (g = 10 m/s²)")),
          steps: X((w) => [
            w("1. adım, O'ya göre tork: F = M·g·0,4 / 1,4 = {=M*10*0.4/1.4:0} N.", "Step 1, torque about O: F = M·g·0.4 / 1.4 = {=M*10*0.4/1.4:0} N.", "Schritt 1, Drehmoment um O: F = M·g·0,4 / 1,4 = {=M*10*0.4/1.4:0} N."),
            w("2. adım, düşey kuvvet dengesi: N = M·g − F = {=10*M:0} − {=M*10*0.4/1.4:0} = {=10*M-M*10*0.4/1.4:0} N.", "Step 2, vertical force balance: N = M·g − F = {=10*M:0} − {=M*10*0.4/1.4:0} = {=10*M-M*10*0.4/1.4:0} N.", "Schritt 2, senkrechtes Kräftegleichgewicht: N = M·g − F = {=10*M:0} − {=M*10*0.4/1.4:0} = {=10*M-M*10*0.4/1.4:0} N.")]),
        },
        { // z2 levye: dayanağın levyeye uyguladığı kuvvet = W + F
          vars: { m: { values: [60, 80, 100, 120, 150] }, d1: { values: [0.3, 0.5] }, d2: { values: [1.5, 2, 2.5] } },
          where: "abs(10 * m * d1 / d2 - round(10 * m * d1 / d2)) < 0.000001 and 10 * m * d1 / d2 >= 100 and 10 * m * d1 / d2 <= 500",
          answer: "10 * m + 10 * m * d1 / d2", decimals: 0, unit: "N",
          distractors: ["10 * m * d1 / d2", "10 * m", "10 * m - 10 * m * d1 / d2", "10 * m * (1 + d2 / d1)"],
          figure: (v, f) => levyeFig(f, v, "F"),
          text: X((w) => w("Ağırlığı önemsiz bir levyenin O dayanağından {d1} m uzaktaki noktasına {m} kg kütleli bir kaya yüklenmiştir. Bir işçi, levyenin dayanağın öbür yanındaki ve O'dan {d2} m uzaktaki ucuna düşey aşağı doğru F kuvveti uygulayarak levyeyi yatay dengede tutuyor. Dayanağın levyeye uyguladığı kuvvet kaç N'dur? (g = 10 m/s²)",
            "A rock of mass {m} kg is loaded onto a lever of negligible weight at a point {d1} m from the fulcrum O. A worker holds the lever level by pushing vertically downward with a force F on its end on the other side of O, {d2} m from O. What force does the fulcrum exert on the lever, in N? (g = 10 m/s²)",
            "Auf einen Hebel mit vernachlässigbarem Eigengewicht ist in {d1} m Abstand vom Drehpunkt O ein Felsen der Masse {m} kg gelegt. Ein Arbeiter hält den Hebel waagerecht, indem er auf sein Ende auf der anderen Seite von O, {d2} m von O entfernt, mit einer senkrecht nach unten gerichteten Kraft F drückt. Welche Kraft übt der Drehpunkt auf den Hebel aus, in N? (g = 10 m/s²)")),
          steps: X((w) => [
            w("1. adım, O'ya göre tork: F · d₂ = m·g · d₁ ⇒ F = {=10*m*d1/d2:0} N.", "Step 1, torque about O: F · d₂ = m·g · d₁ ⇒ F = {=10*m*d1/d2:0} N.", "Schritt 1, Drehmoment um O: F · d₂ = m·g · d₁ ⇒ F = {=10*m*d1/d2:0} N."),
            w("2. adım, kuvvet dengesi: dayanak yukarı iter, kaya ve F aşağı: N = m·g + F = {=10*m:0} + {=10*m*d1/d2:0} = {=10*m+10*m*d1/d2:0} N.", "Step 2, force balance: the fulcrum pushes up, the rock and F act down: N = m·g + F = {=10*m:0} + {=10*m*d1/d2:0} = {=10*m+10*m*d1/d2:0} N.", "Schritt 2, Kräftegleichgewicht: Der Drehpunkt drückt nach oben, Felsen und F wirken nach unten: N = m·g + F = {=10*m:0} + {=10*m*d1/d2:0} = {=10*m+10*m*d1/d2:0} N.")]),
        },
        { // z3 çivi levyesi: O'daki zemin tepkisi = R − F
          vars: { R: { values: [300, 450, 600, 900] }, d1: { values: [0.04, 0.05, 0.06] }, d2: { values: [0.3, 0.4, 0.5] } },
          where: "abs(R * d1 / d2 - round(R * d1 / d2)) < 0.000001 and R * d1 / d2 >= 40 and R * d1 / d2 <= 300",
          answer: "R - R * d1 / d2", decimals: 0, unit: "N",
          distractors: ["R * d1 / d2", "R", "R + R * d1 / d2", "R * d2 / d1"],
          figure: (v, f) => civiFig(f, v, "F"),
          text: X((w) => w("Marangoz, tahtaya çakılı bir çiviyi kerpeten-levye ile sökmeye çalışıyor; hafif levyenin O ucu masaya dayalıdır. Çivinin kavrandığı nokta O'ya {d1} m uzaktadır ve çivi levyeyi {R} N'luk kuvvetle aşağı çekmektedir. Marangoz, O'ya {d2} m uzaklıktaki sapı düşey yukarı çekerek levyeyi dengede tutuyorsa masanın O noktasında levyeye uyguladığı kuvvet kaç N'dur?",
            "A carpenter is pulling a nail out of a board with a pry bar; the end O of the light bar rests on the bench. The nail is gripped {d1} m from O and pulls the bar down with a force of {R} N. If the carpenter keeps the bar in balance by pulling its handle, {d2} m from O, straight up, what force does the bench exert on the bar at O, in N?",
            "Ein Tischler zieht mit einem Brecheisen einen Nagel aus einem Brett; das Ende O des leichten Brecheisens stützt sich auf die Werkbank. Der Nagel ist {d1} m von O entfernt gefasst und zieht das Eisen mit {R} N nach unten. Welche Kraft in N übt die Werkbank in O auf das Eisen aus, wenn der Tischler es durch senkrechtes Ziehen am Griff in {d2} m Abstand von O im Gleichgewicht hält?")),
          steps: X((w) => [
            w("1. adım, O'ya göre tork: F · d₂ = R · d₁ ⇒ F = {=R*d1/d2:0} N.", "Step 1, torque about O: F · d₂ = R · d₁ ⇒ F = {=R*d1/d2:0} N.", "Schritt 1, Drehmoment um O: F · d₂ = R · d₁ ⇒ F = {=R*d1/d2:0} N."),
            w("2. adım, kuvvet dengesi: N + F = R ⇒ N = {R} − {=R*d1/d2:0} = {=R-R*d1/d2:0} N (yukarı).", "Step 2, force balance: N + F = R ⇒ N = {R} − {=R*d1/d2:0} = {=R-R*d1/d2:0} N (upward).", "Schritt 2, Kräftegleichgewicht: N + F = R ⇒ N = {R} − {=R*d1/d2:0} = {=R-R*d1/d2:0} N (nach oben).")]),
        },
        { // z4 kantar: kantarı tutan askı halkasındaki kuvvet = W + m g
          vars: { m: { values: [1, 2, 3, 5] }, d1: { values: [0.3, 0.4, 0.5] }, d2: { values: [0.6, 0.8, 1, 1.2] } },
          where: "abs(10 * m * d2 / d1 - round(10 * m * d2 / d1)) < 0.000001 and 10 * m * d2 / d1 >= 40 and 10 * m * d2 / d1 <= 600",
          answer: "10 * m * d2 / d1 + 10 * m", decimals: 0, unit: "N",
          distractors: ["10 * m * d2 / d1", "10 * m", "10 * m * d2 / d1 - 10 * m", "10 * m * (d1 + d2) / d2"],
          figure: (v, f) => kantarFig(f, v, f.t({ tr: "karpuz", en: "melon", de: "Melone" })),
          text: X((w) => w("Pazarda bir satıcı, hafif kollu bir el kantarını O halkasından bir kancaya asmıştır. Kolun bir yanında, O'dan {d1} m uzakta file içinde bir karpuz sarkıyor; öbür yandaki {m} kg kütleli sürgülü ağırlık O'dan {d2} m uzağa getirildiğinde kol yatay duruyor. Kancanın O halkasını tutan ipindeki gerilme kuvveti kaç N'dur? (g = 10 m/s²)",
            "At a market, a seller hangs a hand steelyard with a light beam from a hook by its ring O. On one side a melon in a net hangs {d1} m from O; the beam stays horizontal when the {m} kg sliding weight on the other side is moved to {d2} m from O. What is the tension in the cord that holds the ring O, in N? (g = 10 m/s²)",
            "Auf dem Markt hängt ein Händler eine Handschnellwaage mit leichtem Balken an ihrem Ring O an einen Haken. Auf einer Seite hängt {d1} m von O entfernt eine Melone in einem Netz; der Balken steht waagerecht, wenn das Laufgewicht der Masse {m} kg auf der anderen Seite {d2} m von O entfernt ist. Wie groß ist die Kraft in der Schnur, die den Ring O hält, in N? (g = 10 m/s²)")),
          steps: X((w) => [
            w("1. adım, O'ya göre tork: W · d₁ = m·g · d₂ ⇒ W = {=10*m*d2/d1:0} N (karpuz).", "Step 1, torque about O: W · d₁ = m·g · d₂ ⇒ W = {=10*m*d2/d1:0} N (melon).", "Schritt 1, Drehmoment um O: W · d₁ = m·g · d₂ ⇒ W = {=10*m*d2/d1:0} N (Melone)."),
            w("2. adım, kuvvet dengesi: T = W + m·g = {=10*m*d2/d1:0} + {=10*m:0} = {=10*m*d2/d1+10*m:0} N.", "Step 2, force balance: T = W + m·g = {=10*m*d2/d1:0} + {=10*m:0} = {=10*m*d2/d1+10*m:0} N.", "Schritt 2, Kräftegleichgewicht: T = W + m·g = {=10*m*d2/d1:0} + {=10*m:0} = {=10*m*d2/d1+10*m:0} N.")]),
        },
        { // z5 iki işçi bir kirişi taşıyor: önce arkadaki, sonra öndeki kuvvet
          vars: { m: { values: [40, 60, 80, 100, 120] }, L: { values: [2, 3, 4] }, x: { values: [0.5, 1, 1.5, 2, 2.5, 3] } },
          where: "x < L and abs(10 * m * (L - x) / L - round(10 * m * (L - x) / L)) < 0.000001 and x != L / 2",
          answer: "10 * m * (L - x) / L", decimals: 0, unit: "N",
          distractors: ["10 * m * x / L", "5 * m", "10 * m * (L - x) / x", "10 * m * L / (L - x)"],
          figure: (v, f) => { const s = 65; return f.svg(340, 225).add(f.kaldirac({ cx: 28, y: 80, sol: 0, sag: v.L * s, dayanak: "yok", yukler: [{ a: v.x * s, tur: "kutu", et: kg(f, v.m) }], oklar: [{ a: 0, yon: -1, boy: 36, et: "F_A = ?" }, { a: v.L * s, yon: -1, boy: 36, et: "F_B" }] }), f.dimH(28, 28 + v.x * s, 168, "x = " + f.n(v.x) + " m", false, true), f.dimH(28, 28 + v.L * s, 196, "L = " + f.n(v.L) + " m", false, true)); },
          text: X((w) => w("Ağırlığı önemsiz {L} m uzunluğundaki bir kirişi A ve B işçileri uçlarından düşey yukarı doğru kuvvet uygulayarak yatay taşıyor. Kirişe, A ucundan {x} m uzaklığa {m} kg kütleli bir sandık asılmıştır. A işçisinin kirişe uyguladığı F<sub>A</sub> kuvveti kaç N'dur? (g = 10 m/s²)",
            "Workers A and B carry a beam of negligible weight and length {L} m horizontally, each pushing vertically upward on one end. A crate of mass {m} kg hangs from the beam {x} m from end A. What force F<sub>A</sub> does worker A exert on the beam, in N? (g = 10 m/s²)",
            "Die Arbeiter A und B tragen einen Balken der Länge {L} m mit vernachlässigbarem Eigengewicht waagerecht, indem jeder an einem Ende senkrecht nach oben drückt. Am Balken hängt {x} m vom Ende A entfernt eine Kiste der Masse {m} kg. Welche Kraft F<sub>A</sub> übt Arbeiter A auf den Balken aus, in N? (g = 10 m/s²)")),
          steps: X((w) => [
            w("1. adım, A ucuna göre tork: F<sub>B</sub> · L = m·g · x ⇒ F<sub>B</sub> = {=10*m*x/L:0} N.", "Step 1, torque about end A: F<sub>B</sub> · L = m·g · x ⇒ F<sub>B</sub> = {=10*m*x/L:0} N.", "Schritt 1, Drehmoment um das Ende A: F<sub>B</sub> · L = m·g · x ⇒ F<sub>B</sub> = {=10*m*x/L:0} N."),
            w("2. adım, kuvvet dengesi: F<sub>A</sub> = m·g − F<sub>B</sub> = {=10*m:0} − {=10*m*x/L:0} = {=10*m*(L-x)/L:0} N.", "Step 2, force balance: F<sub>A</sub> = m·g − F<sub>B</sub> = {=10*m:0} − {=10*m*x/L:0} = {=10*m*(L-x)/L:0} N.", "Schritt 2, Kräftegleichgewicht: F<sub>A</sub> = m·g − F<sub>B</sub> = {=10*m:0} − {=10*m*x/L:0} = {=10*m*(L-x)/L:0} N.")]),
        },
      ],
    });
  }

  // ---------- Aile tork-el-arabasi · açık uçlu: F, dayanak tepkisi, kol uzunluğu etkisi ----------
  {
    const SOL_P = L3("Düşey kuvvet dengesi (dayanak yukarı iter; yük ve F aşağı): N = W + F = {W:0} + {F:0} = {Rt:0} N.", "Vertical force balance (the support pushes up; the load and F act down): N = W + F = {W:0} + {F:0} = {Rt:0} N.", "Senkrechtes Kräftegleichgewicht (die Stütze drückt nach oben; Last und F wirken nach unten): N = W + F = {W:0} + {F:0} = {Rt:0} N.");
    const SOL_M = L3("Düşey kuvvet dengesi (dayanak ve F yukarı; yük aşağı): N + F = W ⇒ N = {W:0} − {F:0} = {Rt:0} N.", "Vertical force balance (the support and F act up; the load acts down): N + F = W ⇒ N = {W:0} − {F:0} = {Rt:0} N.", "Senkrechtes Kräftegleichgewicht (Stütze und F wirken nach oben; die Last nach unten): N + F = W ⇒ N = {W:0} − {F:0} = {Rt:0} N.");
    const par = (sol) => [{}, { solution: sol }, {}, {}];
    const evenF = "abs(F / 2 - round(F / 2)) < 0.000001 and abs(F - round(F)) < 0.000001";
    QB.add({
      id: "fiz11-tork-el-arabasi-acik", subject: "fizik", topic: "tork", grade: 11, level: 2,
      aile: "tork-el-arabasi",
      type: "yazili",
      parts: [
        { kind: "number", points: 2, unit: "N", answer: "F", decimals: 0,
          text: L3("Kaldıracı yatay dengede tutmak için uygulanan F kuvveti kaç N'dur?", "What force F must be applied to keep the lever in horizontal balance, in N?", "Welche Kraft F ist nötig, um den Hebel waagerecht im Gleichgewicht zu halten, in N?"),
          partial: [{ points: 1, text: L3("Dayanak noktasına göre tork dengesini F·d₂ = W·d₁ biçiminde yazar.", "Writes the torque balance about the support as F·d₂ = W·d₁.", "Schreibt das Drehmomentgleichgewicht um die Stütze als F·d₂ = W·d₁ auf.") }],
          solution: L3("Dayanak noktasına göre tork dengesi: F · d₂ = W · d₁ ⇒ F = {W:0} · {d1} / {d2} = {F:0} N.", "Torque balance about the support: F · d₂ = W · d₁ ⇒ F = {W:0} · {d1} / {d2} = {F:0} N.", "Drehmomentgleichgewicht um die Stütze: F · d₂ = W · d₁ ⇒ F = {W:0} · {d1} / {d2} = {F:0} N.") },
        { kind: "number", points: 2, unit: "N", answer: "Rt", decimals: 0,
          text: L3("Dayanağın (tekerlek, taş ya da yer) kaldıraca uyguladığı kuvvet kaç N'dur?", "What force does the support (wheel, stone or floor) exert on the lever, in N?", "Welche Kraft übt die Stütze (Rad, Stein oder Boden) auf den Hebel aus, in N?"),
          partial: [{ points: 1, text: L3("Düşey kuvvetlerin toplamının sıfır olduğunu yazar.", "States that the vertical forces sum to zero.", "Schreibt, dass die Summe der senkrechten Kräfte null ist.") }],
          solution: SOL_M },
        { kind: "select", points: 1,
          text: L3("Yük ve d₁ aynı kalıp d₂ uzatılırsa, dengeyi sağlayan F kuvveti nasıl değişir?", "If d₂ is made longer while the load and d₁ stay the same, how does the balancing force F change?", "Wie ändert sich die Gleichgewichtskraft F, wenn d₂ verlängert wird, während Last und d₁ gleich bleiben?"),
          options: [L3("Artar", "Increases", "Nimmt zu"), L3("Azalır", "Decreases", "Nimmt ab"), L3("Değişmez", "Stays the same", "Bleibt gleich")],
          answer: "2",
          solution: L3("F = W·d₁ / d₂ olduğundan d₂ büyüdükçe F azalır.", "Since F = W·d₁ / d₂, F decreases as d₂ grows.", "Wegen F = W·d₁ / d₂ nimmt F ab, wenn d₂ wächst.") },
        { kind: "number", points: 1, unit: "N", answer: "F / 2", decimals: 0,
          text: L3("d₂ iki katına çıkarılırsa gereken yeni F kuvveti kaç N olur?", "If d₂ is doubled, what is the new required force F, in N?", "Wie groß ist die neue erforderliche Kraft F in N, wenn d₂ verdoppelt wird?"),
          solution: L3("F' = W·d₁ / (2·d₂) = F / 2 = {=F/2:0} N.", "F' = W·d₁ / (2·d₂) = F / 2 = {=F/2:0} N.", "F' = W·d₁ / (2·d₂) = F / 2 = {=F/2:0} N.") },
      ],
      scenarios: [
        { // a1 el arabası
          vars: { M: { values: [28, 35, 42, 56, 70, 84] }, d1: "0.4", d2: "1.4", W: "10 * M", F: "W * d1 / d2", Rt: "W - F" },
          parts: par(SOL_M),
          figure: (v, f) => arabaFig(f, v, kg(f, v.M), "F = ?"),
          text: X((w) => w("Ağırlığı önemsiz bir el arabasının kasasında {M} kg kum vardır; kumun ağırlık merkezi tekerlek ekseni O'ya 0,4 m (d₁), el arabasının sapları ise O'ya 1,4 m (d₂) uzaktadır. İşçi, sapları düşey yukarı doğru F kuvvetiyle kaldırarak arabayı yatay dengede tutuyor. Aşağıdaki soruları cevaplayınız. (g = 10 m/s²)",
            "A wheelbarrow of negligible weight carries {M} kg of sand. The centre of gravity of the sand is 0.4 m (d₁) from the wheel axle O and the handles are 1.4 m (d₂) from O. A worker holds the barrow level by lifting the handles with a vertical upward force F. Answer the questions below. (g = 10 m/s²)",
            "Eine Schubkarre mit vernachlässigbarem Eigengewicht trägt {M} kg Sand. Der Schwerpunkt des Sandes liegt 0,4 m (d₁) von der Radachse O entfernt, die Griffe 1,4 m (d₂) von O. Ein Arbeiter hält die Karre waagerecht, indem er die Griffe mit einer senkrecht nach oben gerichteten Kraft F anhebt. Beantworte die folgenden Fragen. (g = 10 m/s²)")),
        },
        { // a2 kalas ve beton blok (levye)
          vars: { m: { values: [60, 80, 100, 120, 150] }, d1: { values: [0.3, 0.5] }, d2: { values: [1.5, 2, 2.5] }, W: "10 * m", F: "W * d1 / d2", Rt: "W + F" },
          where: evenF + " and F >= 100 and F <= 500",
          parts: par(SOL_P),
          figure: (v, f) => levyeFig(f, v, "F = ?"),
          text: X((w) => w("Bir inşaatta usta, ağırlığı önemsiz uzun bir kalası O noktasında bir beton bloğun üstüne yatırmıştır. Kalasın bloğun bir yanında, O'ya {d1} m (d₁) uzaklıktaki noktasına {m} kg kütleli bir malzeme sandığı konmuştur. Usta, bloğun öbür yanında ve O'dan {d2} m (d₂) uzaktaki kalas ucuna düşey aşağı F kuvvetiyle bastırarak kalası yatay hâlde tutuyor. Aşağıdaki soruları cevaplayınız. (g = 10 m/s²)",
            "On a building site a builder lays a long plank of negligible weight across a concrete block, which supports it at O. A crate of materials of mass {m} kg is placed on the plank on one side of the block, {d1} m (d₁) from O. The builder keeps the plank horizontal by pressing straight down with a force F on its end on the other side of the block, {d2} m (d₂) from O. Answer the questions below. (g = 10 m/s²)",
            "Auf einer Baustelle legt ein Bauarbeiter eine lange Bohle mit vernachlässigbarem Eigengewicht über einen Betonblock, der sie im Punkt O stützt. Auf einer Seite des Blocks steht in {d1} m (d₁) Abstand von O eine Materialkiste der Masse {m} kg auf der Bohle. Der Bauarbeiter hält die Bohle waagerecht, indem er auf ihr Ende auf der anderen Seite des Blocks, {d2} m (d₂) von O entfernt, mit der Kraft F senkrecht nach unten drückt. Beantworte die folgenden Fragen. (g = 10 m/s²)")),
        },
        { // a3 çivi sökme levyesi
          vars: { R: { values: [300, 450, 600, 900] }, d1: { values: [0.04, 0.05, 0.06] }, d2: { values: [0.3, 0.4, 0.5] }, W: "R", F: "W * d1 / d2", Rt: "W - F" },
          where: evenF + " and F >= 40 and F <= 300",
          parts: par(SOL_M),
          figure: (v, f) => civiFig(f, v, "F = ?"),
          text: X((w) => w("Ağırlığı önemsiz bir çivi sökme levyesi, ucundaki O noktasından yere dayanmaktadır. O'dan {d1} m (d₁) uzaktaki noktasına kavranan çivi, levyeyi aşağı doğru {R} N'luk kuvvetle çekmektedir. Usta, O'dan {d2} m (d₂) uzaktaki sapı düşey yukarı doğru F kuvvetiyle çekerek levyeyi dengede tutuyor. Aşağıdaki soruları cevaplayınız; W yerine çivinin çekme kuvvetini ({R} N) alınız.",
            "A nail puller of negligible weight rests on the floor at its end O. The nail gripped {d1} m (d₁) from O pulls the puller downward with a force of {R} N. The worker holds it in balance by pulling the handle, {d2} m (d₂) from O, vertically upward with a force F. Answer the questions below; use the nail's pull ({R} N) in place of W.",
            "Ein Nagelzieher mit vernachlässigbarem Eigengewicht stützt sich mit seinem Ende O auf dem Boden ab. Der in {d1} m (d₁) Abstand von O gefasste Nagel zieht den Nagelzieher mit {R} N nach unten. Der Handwerker hält ihn im Gleichgewicht, indem er am Griff in {d2} m (d₂) Abstand von O mit der Kraft F senkrecht nach oben zieht. Beantworte die folgenden Fragen; setze für W die Zugkraft des Nagels ({R} N) ein.")),
        },
        { // a4 tuğla paleti: kaldıraç demiri, yük ortada (2. sınıf)
          vars: { m: { values: [100, 150, 200, 250] }, d1: { values: [0.4, 0.5, 0.6] }, d2: { values: [2, 2.5, 3] }, W: "10 * m", F: "W * d1 / d2", Rt: "W - F" },
          where: evenF + " and F >= 100 and F <= 500",
          parts: par(SOL_M),
          figure: (v, f) => { const s = 60; return lev(f, { cx: 40, y: 90, sol: 10, sag: v.d2 * s + 12, zemin: false, yukler: [{ a: v.d1 * s, tur: "kutu", et: kg(f, v.m) }], oklar: [{ a: v.d2 * s, yon: -1, boy: 34, et: "F = ?" }], kol: [{ a: v.d1 * s, et: dlab(f, 1, v.d1) }, { a: v.d2 * s, et: dlab(f, 2, v.d2) }] }, 225).add(yer(f, 40, 90), Olab(f, 40, 90, false)); },
          text: X((w) => w("Bir şantiyede ağırlığı önemsiz bir demir kaldıracın bir ucu O noktasından yere dayanmaktadır. Kaldıracın O'dan {d1} m (d₁) uzaktaki noktasına {m} kg kütleli bir tuğla paletinin ağırlığı binmiştir. İşçi, O'dan {d2} m (d₂) uzaktaki ucu düşey yukarı doğru F kuvvetiyle kaldırarak kaldıracı yatay tutuyor. Aşağıdaki soruları cevaplayınız. (g = 10 m/s²)",
            "On a building site, one end O of an iron lever of negligible weight rests on the ground. The weight of a brick pallet of mass {m} kg bears on the lever {d1} m (d₁) from O. The worker keeps the lever level by lifting its end, {d2} m (d₂) from O, with a vertical upward force F. Answer the questions below. (g = 10 m/s²)",
            "Auf einer Baustelle liegt ein Eisenhebel mit vernachlässigbarem Eigengewicht mit seinem Ende O auf dem Boden. Das Gewicht einer Ziegelpalette der Masse {m} kg wirkt in {d1} m (d₁) Abstand von O auf den Hebel. Der Arbeiter hält den Hebel waagerecht, indem er sein Ende in {d2} m (d₂) Abstand von O mit einer senkrecht nach oben gerichteten Kraft F anhebt. Beantworte die folgenden Fragen. (g = 10 m/s²)")),
        },
        { // a5 sopa ile asılı su bidonu (1. sınıf)
          vars: { m: { values: [20, 30, 40, 50] }, d1: { values: [0.5, 0.6, 0.8] }, d2: { values: [1.2, 1.5, 2] }, W: "10 * m", F: "W * d1 / d2", Rt: "W + F" },
          where: evenF + " and F >= 60 and F <= 300",
          parts: par(SOL_P),
          figure: (v, f) => { const s = 70; return lev(f, { cx: 150, y: 85, sol: v.d1 * s + 34, sag: v.d2 * s + 12, zemin: false, yukler: [{ a: -v.d1 * s, tur: "asili", et: "" }], oklar: [{ a: v.d2 * s, yon: 1, boy: 36, et: "F = ?" }], kol: [{ a: -v.d1 * s, et: dlab(f, 1, v.d1) }, { a: v.d2 * s, et: dlab(f, 2, v.d2) }] }, 225).add(aEt(f, 150, 85, -v.d1 * s, kg(f, v.m)), Olab(f, 150, 85, true)); },
          text: X((w) => w("Bir çiftçi, ağırlığı önemsiz bir sopayı çit direğinin (O) üzerine yatay olarak oturtmuştur. Sopanın O'dan {d1} m (d₁) uzaktaki ucuna {m} kg kütleli su dolu bir bidon asılıdır. Çiftçi, sopanın öbür tarafında O'dan {d2} m (d₂) uzaktaki noktasına düşey aşağı doğru F kuvveti uygulayarak sopayı yatay tutuyor. Aşağıdaki soruları cevaplayınız. (g = 10 m/s²)",
            "A farmer lays a stick of negligible weight horizontally across a fence post (O). A water can of mass {m} kg hangs from the stick's end {d1} m (d₁) from O. The farmer keeps the stick level by pushing vertically downward with a force F at a point on the other side of O, {d2} m (d₂) from O. Answer the questions below. (g = 10 m/s²)",
            "Ein Bauer legt einen Stock mit vernachlässigbarem Eigengewicht waagerecht über einen Zaunpfosten (O). Am Stockende in {d1} m (d₁) Abstand von O hängt ein Wasserkanister der Masse {m} kg. Der Bauer hält den Stock waagerecht, indem er auf der anderen Seite von O in {d2} m (d₂) Abstand mit einer senkrecht nach unten gerichteten Kraft F drückt. Beantworte die folgenden Fragen. (g = 10 m/s²)")),
        },
      ],
    });
  }

  // ---------- Aile tork-cubuk-ip: duvara menteşeli yatay çubuk + eğik ip (sahne: cubukIp) ----------
  // th: ip–çubuk açısı (°), L: çubuk uzunluğu (px), yukler: [{a (duvardan px), et}], Met: çubuk kütlesi etiketi
  const cipFig = (f, o) => {
    const rise = Math.round(o.L * Math.tan(o.th * Math.PI / 180)), y = 18 + rise + 4;
    const nd = (o.dims || []).length, s = f.svg(340, y + 62 + (nd ? 20 * nd + 6 : 0));
    s.add(f.cubukIp({ xw: 40, y, L: o.L, ip: [40, 18], ad: "O", ipEt: "T", aciEt: o.th + "°", yukler: o.yukler }));
    (o.dims || []).forEach((d, i) => s.add(f.dimH(40, 40 + d.a, y + 66 + 20 * i, d.et, false, true)));
    if (o.Met) s.add(f.text(40 + o.L * (o.Mx || 0.5), y - 14, o.Met, { cls: "mut", halo: true }));
    return s;
  };

  // ---------- kolay: T·sinθ·L = Σ W·d (tek tork denklemi) ----------
  {
    QB.add({
      id: "fiz11-tork-cubuk-ip-kolay", subject: "fizik", topic: "tork", grade: 11, level: 1,
      aile: "tork-cubuk-ip",
      unit: "N",
      scenarios: [
        { // k1 ağırlığı önemsiz çubuk, ucunda tabela, 37°
          vars: { m: { values: [12, 18, 24, 30] } },
          answer: "10 * m / 0.6", decimals: 0, unit: "N",
          distractors: ["10 * m", "10 * m * 0.6", "10 * m / 0.8", "10 * m * 0.8"],
          figure: (v, f) => cipFig(f, { th: 37, L: 200, yukler: [{ a: 200, et: kg(f, v.m) }] }),
          text: X((w) => w("Bir mağazanın duvarına O menteşesiyle tutturulan ağırlığı önemsiz yatay bir kol, ucuna asılı {m} kg kütleli tabelayı taşımaktadır. Kolun ucundan duvara uzanan tel, kolla 37° açı yapar. Teldeki gerilme kuvveti kaç N'dur? (g = 10 m/s², sin 37° = 0,6)",
            "A horizontal bracket of negligible weight is hinged at O to a shop wall and carries a sign of mass {m} kg hanging from its end. A wire from the end of the bracket to the wall makes 37° with the bracket. What is the tension in the wire, in N? (g = 10 m/s², sin 37° = 0.6)",
            "Ein waagerechter Ausleger mit vernachlässigbarem Eigengewicht ist bei O an einer Ladenwand angelenkt und trägt am Ende ein Schild der Masse {m} kg. Ein Draht vom Ende des Auslegers zur Wand schließt mit dem Ausleger 37° ein. Wie groß ist die Drahtkraft in N? (g = 10 m/s², sin 37° = 0,6)")),
          steps: X((w) => [
            w("O'ya göre tork dengesi: T·sin 37°·L = m·g·L.", "Torque balance about O: T·sin 37°·L = m·g·L.", "Drehmomentgleichgewicht um O: T·sin 37°·L = m·g·L."),
            w("T = m·g / sin 37° = {m}·10 / 0,6 = {=10*m/0.6:0} N.", "T = m·g / sin 37° = {m}·10 / 0.6 = {=10*m/0.6:0} N.", "T = m·g / sin 37° = {m}·10 / 0,6 = {=10*m/0.6:0} N.")]),
        },
        { // k2 yük çubuğun ortasında, 53°
          vars: { m: { values: [8, 16, 24, 32, 40] } },
          answer: "10 * m / (2 * 0.8)", decimals: 0, unit: "N",
          distractors: ["10 * m / 0.8", "5 * m", "10 * m * 0.8 / 2", "10 * m / (2 * 0.6)"],
          figure: (v, f) => cipFig(f, { th: 53, L: 120, yukler: [{ a: 60, et: kg(f, v.m) }] }),
          text: X((w) => w("Ağırlığı önemsiz yatay bir demir çubuk, bahçe duvarına O menteşesiyle takılmıştır. Çubuğun serbest ucu, çubukla 53° yapan bir halatla duvara bağlıdır; {m} kg kütleli bir çiçek saksısı çubuğun tam ortasından asılıdır. Halattaki gerilme kuvveti kaç N'dur? (g = 10 m/s², sin 53° = 0,8)",
            "A horizontal iron bar of negligible weight is hinged at O to a garden wall. Its free end is tied to the wall by a rope that makes 53° with the bar, and a flower pot of mass {m} kg hangs exactly from the middle of the bar. What is the tension in the rope, in N? (g = 10 m/s², sin 53° = 0.8)",
            "Ein waagerechter Eisenstab mit vernachlässigbarem Eigengewicht ist bei O an einer Gartenmauer angelenkt. Sein freies Ende ist mit einem Tau, das mit dem Stab 53° einschließt, an der Mauer befestigt; genau in der Mitte des Stabes hängt ein Blumentopf der Masse {m} kg. Wie groß ist die Seilkraft in N? (g = 10 m/s², sin 53° = 0,8)")),
          steps: X((w) => [
            w("O'ya göre tork dengesi: T·sin 53°·L = m·g·L/2.", "Torque balance about O: T·sin 53°·L = m·g·L/2.", "Drehmomentgleichgewicht um O: T·sin 53°·L = m·g·L/2."),
            w("T = m·g / (2·sin 53°) = {m}·10 / (2·0,8) = {=10*m/(2*0.8):0} N.", "T = m·g / (2·sin 53°) = {m}·10 / (2·0.8) = {=10*m/(2*0.8):0} N.", "T = m·g / (2·sin 53°) = {m}·10 / (2·0,8) = {=10*m/(2*0.8):0} N.")]),
        },
        { // k3 yalnız çubuğun kendi ağırlığı, 37°
          vars: { M: { values: [6, 12, 18, 24, 30] } },
          answer: "10 * M / (2 * 0.6)", decimals: 0, unit: "N",
          distractors: ["10 * M / 0.6", "5 * M", "10 * M * 0.6 / 2", "10 * M / (2 * 0.8)"],
          figure: (v, f) => cipFig(f, { th: 37, L: 200, yukler: [], Met: "M = " + kg(f, v.M) }),
          text: X((w) => w("Kütlesi {M} kg olan türdeş yatay bir bayrak direğinin bir ucu duvardaki O menteşesine bağlıdır; serbest ucu, direkle 37° açı yapan bir iple duvara bağlanmıştır. Direğe başka bir yük asılı değildir. İpteki gerilme kuvveti kaç N'dur? (g = 10 m/s², sin 37° = 0,6)",
            "A uniform horizontal flagpole of mass {M} kg is attached at one end to a hinge O on a wall; its free end is tied to the wall by a rope making 37° with the pole. No other load hangs from the pole. What is the tension in the rope, in N? (g = 10 m/s², sin 37° = 0.6)",
            "Eine homogene waagerechte Fahnenstange der Masse {M} kg ist mit einem Ende an einem Scharnier O in der Wand befestigt; ihr freies Ende ist durch ein Seil, das mit der Stange 37° einschließt, an der Wand befestigt. Sonst hängt keine Last an der Stange. Wie groß ist die Seilkraft in N? (g = 10 m/s², sin 37° = 0,6)")),
          steps: X((w) => [
            w("Çubuğun ağırlığı ortasında etkir. O'ya göre tork: T·sin 37°·L = M·g·L/2.", "The weight acts at the middle. Torque about O: T·sin 37°·L = M·g·L/2.", "Das Gewicht greift in der Mitte an. Drehmoment um O: T·sin 37°·L = M·g·L/2."),
            w("T = M·g / (2·sin 37°) = {M}·10 / (2·0,6) = {=10*M/(2*0.6):0} N.", "T = M·g / (2·sin 37°) = {M}·10 / (2·0.6) = {=10*M/(2*0.6):0} N.", "T = M·g / (2·sin 37°) = {M}·10 / (2·0,6) = {=10*M/(2*0.6):0} N.")]),
        },
        { // k4 yük menteşeden 3L/4 uzakta, 53°
          vars: { m: { values: [8, 16, 24, 32] }, L: { values: [2, 4, 6] }, d: "0.75 * L" },
          answer: "10 * m * d / L / 0.8", decimals: 0, unit: "N",
          distractors: ["10 * m / 0.8", "10 * m * d / L", "10 * m * d / L / 0.6", "10 * m * (L - d) / L / 0.8"],
          figure: (v, f) => cipFig(f, { th: 53, L: 120, yukler: [{ a: 90, et: kg(f, v.m) }], dims: [{ a: 90, et: "d = " + f.n(v.d) + " m" }, { a: 120, et: "L = " + f.n(v.L) + " m" }] }),
          text: X((w) => w("Bir balkonda, {L} m boyundaki hafif yatay bir kiriş duvara O noktasından menteşeyle tutturulmuş; kirişin dış ucu, kirişle 53°'lik açı yapan bir çelik halatla yukarıdan duvara bağlanmıştır. Kirişin O'ya {d} m uzaklıktaki noktasından {m} kg kütleli bir çiçek saksısı sarkıtılmıştır. Kirişin ağırlığı önemsiz olduğuna göre halattaki gerilme kuvveti kaç N'dur? (g = 10 m/s², sin 53° = 0,8)",
            "On a balcony, a light horizontal beam {L} m long is hinged to the wall at O; its outer end is tied back up to the wall by a steel cable making 53° with the beam. A flower pot of mass {m} kg hangs from the beam at a point {d} m from O. If the weight of the beam is negligible, what is the tension in the cable, in N? (g = 10 m/s², sin 53° = 0.8)",
            "Auf einem Balkon ist ein leichter waagerechter Träger der Länge {L} m im Punkt O mit einem Scharnier an der Wand befestigt; sein äußeres Ende ist mit einem Stahlseil, das mit dem Träger 53° einschließt, schräg nach oben an der Wand festgemacht. In {d} m Abstand von O hängt ein Blumentopf der Masse {m} kg am Träger. Wie groß ist die Kraft im Stahlseil in N, wenn das Gewicht des Trägers vernachlässigbar ist? (g = 10 m/s², sin 53° = 0,8)")),
          steps: X((w) => [
            w("O'ya göre tork dengesi: T·sin 53°·L = m·g·d.", "Torque balance about O: T·sin 53°·L = m·g·d.", "Drehmomentgleichgewicht um O: T·sin 53°·L = m·g·d."),
            w("T = m·g·d / (L·sin 53°) = {m}·10·{d} / ({L}·0,8) = {=10*m*d/L/0.8:0} N.", "T = m·g·d / (L·sin 53°) = {m}·10·{d} / ({L}·0.8) = {=10*m*d/L/0.8:0} N.", "T = m·g·d / (L·sin 53°) = {m}·10·{d} / ({L}·0,8) = {=10*m*d/L/0.8:0} N.")]),
        },
        { // k5 iki yük (ortada ve uçta), 30°
          vars: { m1: { values: [10, 20, 30] }, m2: { values: [5, 10, 15] } },
          answer: "20 * (m1 / 2 + m2)", decimals: 0, unit: "N",
          distractors: ["10 * (m1 + m2)", "20 * (m1 + m2)", "10 * (m1 / 2 + m2)", "20 * (m1 + m2 / 2)"],
          figure: (v, f) => cipFig(f, { th: 30, L: 220, yukler: [{ a: 110, et: kg(f, v.m1) }, { a: 220, et: kg(f, v.m2) }] }),
          text: X((w) => w("Bir atölyede O menteşesiyle duvara bağlanan, ağırlığı önemsiz yatay bir kirişin serbest ucu, kirişle 30° yapan bir zincirle duvara asılıdır. Kirişin tam ortasına {m1} kg, serbest ucuna {m2} kg kütleli iki sandık asılmıştır. Zincirdeki gerilme kuvveti kaç N'dur? (g = 10 m/s², sin 30° = 0,5)",
            "In a workshop, a horizontal beam of negligible weight is hinged at O to the wall, and its free end hangs from the wall on a chain making 30° with the beam. Crates of {m1} kg and {m2} kg hang from the middle and from the free end of the beam. What is the tension in the chain, in N? (g = 10 m/s², sin 30° = 0.5)",
            "In einer Werkstatt ist ein waagerechter Träger mit vernachlässigbarem Eigengewicht bei O an der Wand angelenkt, sein freies Ende hängt an einer Kette, die mit dem Träger 30° einschließt. In der Mitte und am freien Ende des Trägers hängen Kisten von {m1} kg und {m2} kg. Wie groß ist die Kettenkraft in N? (g = 10 m/s², sin 30° = 0,5)")),
          steps: X((w) => [
            w("O'ya göre tork dengesi: T·sin 30°·L = m₁·g·L/2 + m₂·g·L.", "Torque balance about O: T·sin 30°·L = m₁·g·L/2 + m₂·g·L.", "Drehmomentgleichgewicht um O: T·sin 30°·L = m₁·g·L/2 + m₂·g·L."),
            w("T = 10·({m1}/2 + {m2}) / 0,5 = {=20*(m1/2+m2):0} N.", "T = 10·({m1}/2 + {m2}) / 0.5 = {=20*(m1/2+m2):0} N.", "T = 10·({m1}/2 + {m2}) / 0,5 = {=20*(m1/2+m2):0} N.")]),
        },
      ],
    });
  }

  // ---------- zor: önce ip gerilmesi (tork), sonra menteşenin kuvveti (kuvvet dengesi) ----------
  {
    QB.add({
      id: "fiz11-tork-cubuk-ip-zor", subject: "fizik", topic: "tork", grade: 11, level: 3,
      aile: "tork-cubuk-ip",
      unit: "N",
      scenarios: [
        { // z1 H: tabela, 37°
          vars: { m: { values: [12, 18, 24, 30] } },
          answer: "10 * m / 0.6 * 0.8", decimals: 0, unit: "N",
          distractors: ["10 * m / 0.6", "10 * m", "10 * m * 0.8", "10 * m / 0.8 * 0.6"],
          figure: (v, f) => cipFig(f, { th: 37, L: 200, yukler: [{ a: 200, et: kg(f, v.m) }] }),
          text: X((w) => w("Ağırlığı önemsiz yatay bir çubuğun bir ucu duvardaki O menteşesine bağlıdır. Serbest ucu, çubukla 37° açı yapan bir iple duvara bağlanmış ve ucuna {m} kg kütleli bir mağaza tabelası asılmıştır. Menteşenin çubuğa uyguladığı kuvvetin yatay bileşeni kaç N'dur? (g = 10 m/s², sin 37° = 0,6; cos 37° = 0,8)",
            "One end of a horizontal rod of negligible weight is attached to a hinge O on a wall. Its free end is tied to the wall by a rope making 37° with the rod, and a shop sign of mass {m} kg hangs from that end. What is the horizontal component of the force the hinge exerts on the rod, in N? (g = 10 m/s², sin 37° = 0.6; cos 37° = 0.8)",
            "Ein waagerechter Stab mit vernachlässigbarem Eigengewicht ist mit einem Ende an einem Scharnier O in der Wand befestigt. Sein freies Ende ist durch ein Seil, das mit dem Stab 37° einschließt, an der Wand befestigt, und an diesem Ende hängt ein Ladenschild der Masse {m} kg. Wie groß ist die waagerechte Komponente der Kraft, die das Scharnier auf den Stab ausübt, in N? (g = 10 m/s², sin 37° = 0,6; cos 37° = 0,8)")),
          steps: X((w) => [
            w("1. adım, O'ya göre tork: T·sin 37° = m·g ⇒ T = {=10*m/0.6:0} N.", "Step 1, torque about O: T·sin 37° = m·g ⇒ T = {=10*m/0.6:0} N.", "Schritt 1, Drehmoment um O: T·sin 37° = m·g ⇒ T = {=10*m/0.6:0} N."),
            w("2. adım, yatay denge: H = T·cos 37° = {=10*m/0.6:0} · 0,8 = {=10*m/0.6*0.8:0} N.", "Step 2, horizontal balance: H = T·cos 37° = {=10*m/0.6:0} · 0.8 = {=10*m/0.6*0.8:0} N.", "Schritt 2, waagerechtes Gleichgewicht: H = T·cos 37° = {=10*m/0.6:0} · 0,8 = {=10*m/0.6*0.8:0} N.")]),
        },
        { // z2 V: direk kütleli, yük 3L/4'te, 53°
          vars: { M: { values: [20, 40, 60] }, m: { values: [10, 20, 30, 40] }, L: { values: [4, 8] }, d: "0.75 * L" },
          answer: "10 * (M / 2 + m * (L - d) / L)", decimals: 0, unit: "N",
          distractors: ["10 * (M + m)", "10 * (M / 2 + m * d / L)", "5 * M", "10 * (M / 2 + m)"],
          figure: (v, f) => cipFig(f, { th: 53, L: 120, yukler: [{ a: 90, et: kg(f, v.m) }], Met: "M = " + kg(f, v.M), Mx: 0.3 }),
          text: X((w) => w("Kütlesi {M} kg olan türdeş, {L} m uzunluğundaki yatay bir çubuğun bir ucu duvardaki O menteşesine bağlıdır; serbest ucu, çubukla 53° açı yapan bir iple duvara bağlıdır. Çubuğa O'dan {d} m uzaklıkta {m} kg kütleli bir lamba asılmıştır. Menteşenin çubuğa uyguladığı kuvvetin düşey bileşeni kaç N'dur? (g = 10 m/s², sin 53° = 0,8)",
            "A uniform horizontal rod of mass {M} kg and length {L} m is attached at one end to a hinge O on a wall; its free end is tied to the wall by a rope making 53° with the rod. A lamp of mass {m} kg hangs from the rod {d} m from O. What is the vertical component of the force the hinge exerts on the rod, in N? (g = 10 m/s², sin 53° = 0.8)",
            "Ein homogener waagerechter Stab der Masse {M} kg und Länge {L} m ist mit einem Ende an einem Scharnier O in der Wand befestigt; sein freies Ende ist durch ein Seil, das mit dem Stab 53° einschließt, an der Wand befestigt. In {d} m Abstand von O hängt eine Lampe der Masse {m} kg am Stab. Wie groß ist die senkrechte Komponente der Kraft, die das Scharnier auf den Stab ausübt, in N? (g = 10 m/s², sin 53° = 0,8)")),
          steps: X((w) => [
            w("1. adım, O'ya göre tork: T·sin 53°·L = M·g·L/2 + m·g·d ⇒ T·sin 53° = {=10*(M/2+m*d/L):0} N, T = {=10*(M/2+m*d/L)/0.8:0} N.", "Step 1, torque about O: T·sin 53°·L = M·g·L/2 + m·g·d ⇒ T·sin 53° = {=10*(M/2+m*d/L):0} N, T = {=10*(M/2+m*d/L)/0.8:0} N.", "Schritt 1, Drehmoment um O: T·sin 53°·L = M·g·L/2 + m·g·d ⇒ T·sin 53° = {=10*(M/2+m*d/L):0} N, T = {=10*(M/2+m*d/L)/0.8:0} N."),
            w("2. adım, düşey denge: V + T·sin 53° = (M + m)·g ⇒ V = {=10*(M+m):0} − {=10*(M/2+m*d/L):0} = {=10*(M/2+m*(L-d)/L):0} N.", "Step 2, vertical balance: V + T·sin 53° = (M + m)·g ⇒ V = {=10*(M+m):0} − {=10*(M/2+m*d/L):0} = {=10*(M/2+m*(L-d)/L):0} N.", "Schritt 2, senkrechtes Gleichgewicht: V + T·sin 53° = (M + m)·g ⇒ V = {=10*(M+m):0} − {=10*(M/2+m*d/L):0} = {=10*(M/2+m*(L-d)/L):0} N.")]),
        },
        { // z3 H: çiçek askısı, 45°, yük ortada
          vars: { M: { values: [20, 40, 60] }, m: { values: [10, 20, 30] } },
          answer: "5 * (M + m)", decimals: 0, unit: "N",
          distractors: ["10 * (M + m)", "5 * (M + m) * sqrt(2)", "10 * (M / 2 + m)", "5 * M + 10 * m"],
          figure: (v, f) => cipFig(f, { th: 45, L: 150, yukler: [{ a: 75, et: kg(f, v.m) }], Met: "M = " + kg(f, v.M), Mx: 0.2, dims: [{ a: 75, et: "L/2" }, { a: 150, et: "L" }] }),
          text: X((w) => w("Kütlesi {M} kg olan türdeş yatay bir çubuk, bir ucundan duvardaki O menteşesine bağlıdır; serbest ucu, çubukla 45° açı yapan bir iple duvara bağlanmıştır. Çubuğun tam ortasına {m} kg kütleli bir çiçek sepeti asılmıştır. Menteşenin çubuğa uyguladığı kuvvetin yatay bileşeni kaç N'dur? (g = 10 m/s², sin 45° = cos 45°)",
            "A uniform horizontal rod of mass {M} kg is attached at one end to a hinge O on a wall; its free end is tied to the wall by a rope making 45° with the rod. A flower basket of mass {m} kg hangs from the exact middle of the rod. What is the horizontal component of the force the hinge exerts on the rod, in N? (g = 10 m/s², sin 45° = cos 45°)",
            "Ein homogener waagerechter Stab der Masse {M} kg ist mit einem Ende an einem Scharnier O in der Wand befestigt; sein freies Ende ist durch ein Seil, das mit dem Stab 45° einschließt, an der Wand befestigt. In der Mitte des Stabes hängt ein Blumenkorb der Masse {m} kg. Wie groß ist die waagerechte Komponente der Kraft, die das Scharnier auf den Stab ausübt, in N? (g = 10 m/s², sin 45° = cos 45°)")),
          steps: X((w) => [
            w("1. adım, O'ya göre tork: T·sin 45°·L = M·g·L/2 + m·g·L/2 ⇒ T·sin 45° = {=5*(M+m):0} N (T = {=5*(M+m)*sqrt(2):1} N).", "Step 1, torque about O: T·sin 45°·L = M·g·L/2 + m·g·L/2 ⇒ T·sin 45° = {=5*(M+m):0} N (T = {=5*(M+m)*sqrt(2):1} N).", "Schritt 1, Drehmoment um O: T·sin 45°·L = M·g·L/2 + m·g·L/2 ⇒ T·sin 45° = {=5*(M+m):0} N (T = {=5*(M+m)*sqrt(2):1} N)."),
            w("2. adım, yatay denge: H = T·cos 45° = T·sin 45° = {=5*(M+m):0} N.", "Step 2, horizontal balance: H = T·cos 45° = T·sin 45° = {=5*(M+m):0} N.", "Schritt 2, waagerechtes Gleichgewicht: H = T·cos 45° = T·sin 45° = {=5*(M+m):0} N.")]),
        },
        { // z4 H: iki yük L/4 ve 3L/4, 53°
          vars: { m1: { values: [8, 16, 24, 32] }, m2: { values: [8, 16, 24, 32] } },
          where: "abs(1.875 * (m1 + 3 * m2) - round(1.875 * (m1 + 3 * m2))) < 0.000001 and m1 != m2",
          answer: "10 * (m1 / 4 + 3 * m2 / 4) / 0.8 * 0.6", decimals: 0, unit: "N",
          distractors: ["10 * (m1 / 4 + 3 * m2 / 4) / 0.8", "10 * (m1 / 4 + 3 * m2 / 4)", "10 * (m1 / 4 + 3 * m2 / 4) / 0.6 * 0.8", "10 * (m1 + m2) / 0.8 * 0.6"],
          figure: (v, f) => cipFig(f, { th: 53, L: 140, yukler: [{ a: 35, et: kg(f, v.m1) }, { a: 105, et: kg(f, v.m2) }] }),
          text: X((w) => w("Ağırlığı önemsiz yatay bir çubuk, bir ucundan duvardaki O menteşesine bağlıdır; serbest ucu, çubukla 53° açı yapan bir iple duvara bağlıdır. Çubuk boyunun dörtte birinde {m1} kg, dörtte üçünde {m2} kg kütleli iki yük (O'dan ölçülerek) asılmıştır. Menteşenin çubuğa uyguladığı kuvvetin yatay bileşeni kaç N'dur? (g = 10 m/s², sin 53° = 0,8; cos 53° = 0,6)",
            "A horizontal rod of negligible weight is attached at one end to a hinge O on a wall; its free end is tied to the wall by a rope making 53° with the rod. Two loads of {m1} kg and {m2} kg hang from the rod at one quarter and three quarters of its length (measured from O). What is the horizontal component of the force the hinge exerts on the rod, in N? (g = 10 m/s², sin 53° = 0.8; cos 53° = 0.6)",
            "Ein waagerechter Stab mit vernachlässigbarem Eigengewicht ist mit einem Ende an einem Scharnier O in der Wand befestigt; sein freies Ende ist durch ein Seil, das mit dem Stab 53° einschließt, an der Wand befestigt. Bei einem Viertel und drei Vierteln der Stablänge (von O aus gemessen) hängen zwei Lasten von {m1} kg und {m2} kg. Wie groß ist die waagerechte Komponente der Kraft, die das Scharnier auf den Stab ausübt, in N? (g = 10 m/s², sin 53° = 0,8; cos 53° = 0,6)")),
          steps: X((w) => [
            w("1. adım, O'ya göre tork: T·sin 53° · L = m₁·g·L/4 + m₂·g·3L/4 ⇒ T·sin 53° = {=10*(m1/4+3*m2/4):1} N, T = {=10*(m1/4+3*m2/4)/0.8:1} N.", "Step 1, torque about O: T·sin 53° · L = m₁·g·L/4 + m₂·g·3L/4 ⇒ T·sin 53° = {=10*(m1/4+3*m2/4):1} N, T = {=10*(m1/4+3*m2/4)/0.8:1} N.", "Schritt 1, Drehmoment um O: T·sin 53° · L = m₁·g·L/4 + m₂·g·3L/4 ⇒ T·sin 53° = {=10*(m1/4+3*m2/4):1} N, T = {=10*(m1/4+3*m2/4)/0.8:1} N."),
            w("2. adım, yatay denge: H = T·cos 53° = {=10*(m1/4+3*m2/4)/0.8:1} · 0,6 = {=10*(m1/4+3*m2/4)/0.8*0.6:0} N.", "Step 2, horizontal balance: H = T·cos 53° = {=10*(m1/4+3*m2/4)/0.8:1} · 0.6 = {=10*(m1/4+3*m2/4)/0.8*0.6:0} N.", "Schritt 2, waagerechtes Gleichgewicht: H = T·cos 53° = {=10*(m1/4+3*m2/4)/0.8:1} · 0,6 = {=10*(m1/4+3*m2/4)/0.8*0.6:0} N.")]),
        },
        { // z5 bileşke: kütleli çubuk + uç yükü, 37°; m = 0.4 M ⇒ (H, V, R) = (12M, 5M, 13M)
          vars: { M: { values: [10, 20, 30, 40] }, m: "0.4 * M" },
          answer: "sqrt((10 * (M / 2 + m) / 0.6 * 0.8) ^ 2 + (10 * (M + m) - 10 * (M / 2 + m)) ^ 2)", decimals: 0, unit: "N",
          distractors: ["10 * (M / 2 + m) / 0.6 * 0.8", "10 * (M + m)", "10 * (M / 2 + m) / 0.6", "10 * (M / 2 + m) / 0.6 * 0.8 + 5 * M"],
          figure: (v, f) => cipFig(f, { th: 37, L: 200, yukler: [{ a: 200, et: kg(f, v.m) }], Met: "M = " + kg(f, v.M) }),
          text: X((w) => w("Duvara O noktasında menteşelenmiş, kütlesi {M} kg olan türdeş yatay bir çubuğun serbest ucuna {m} kg kütleli bir kutu asılmıştır; bu uçtan duvara uzanan ip, çubukla 37° açı yapar. Menteşenin çubuğa uyguladığı kuvvetin büyüklüğü kaç N'dur? (g = 10 m/s², sin 37° = 0,6; cos 37° = 0,8)",
            "A uniform horizontal rod of mass {M} kg, hinged to a wall at O, has a box of mass {m} kg hanging from its free end; a rope from that end to the wall makes 37° with the rod. What is the magnitude of the force the hinge exerts on the rod, in N? (g = 10 m/s², sin 37° = 0.6; cos 37° = 0.8)",
            "An einem homogenen waagerechten Stab der Masse {M} kg, der bei O an der Wand angelenkt ist, hängt am freien Ende eine Kiste der Masse {m} kg; ein Seil von diesem Ende zur Wand schließt mit dem Stab 37° ein. Wie groß ist der Betrag der Kraft, die das Scharnier auf den Stab ausübt, in N? (g = 10 m/s², sin 37° = 0,6; cos 37° = 0,8)")),
          steps: X((w) => [
            w("1. adım, O'ya göre tork: T·sin 37° = (M/2 + m)·g = {=10*(M/2+m):0} N ⇒ T = {=10*(M/2+m)/0.6:0} N.", "Step 1, torque about O: T·sin 37° = (M/2 + m)·g = {=10*(M/2+m):0} N ⇒ T = {=10*(M/2+m)/0.6:0} N.", "Schritt 1, Drehmoment um O: T·sin 37° = (M/2 + m)·g = {=10*(M/2+m):0} N ⇒ T = {=10*(M/2+m)/0.6:0} N."),
            w("2. adım, bileşenler: H = T·cos 37° = {=10*(M/2+m)/0.6*0.8:0} N; V = (M + m)·g − T·sin 37° = {=5*M:0} N.", "Step 2, components: H = T·cos 37° = {=10*(M/2+m)/0.6*0.8:0} N; V = (M + m)·g − T·sin 37° = {=5*M:0} N.", "Schritt 2, Komponenten: H = T·cos 37° = {=10*(M/2+m)/0.6*0.8:0} N; V = (M + m)·g − T·sin 37° = {=5*M:0} N."),
            w("3. adım, bileşke: R = √(H² + V²) = √({=10*(M/2+m)/0.6*0.8:0}² + {=5*M:0}²) = {=13*M:0} N.", "Step 3, resultant: R = √(H² + V²) = √({=10*(M/2+m)/0.6*0.8:0}² + {=5*M:0}²) = {=13*M:0} N.", "Schritt 3, Resultierende: R = √(H² + V²) = √({=10*(M/2+m)/0.6*0.8:0}² + {=5*M:0}²) = {=13*M:0} N.")]),
        },
      ],
    });
  }

  // ---------- açık uçlu: T, H, V ve açı etkisi ----------
  {
    const where = "abs(T - round(T)) < 0.000001 and abs(H - round(H)) < 0.000001 and abs(V - round(V)) < 0.000001 and V > 0";
    QB.add({
      id: "fiz11-tork-cubuk-ip-acik", subject: "fizik", topic: "tork", grade: 11, level: 3,
      aile: "tork-cubuk-ip",
      type: "yazili",
      parts: [
        { kind: "number", points: 3, unit: "N", answer: "T", decimals: 0,
          text: L3("İpteki gerilme kuvveti T kaç N'dur?", "What is the tension T in the rope, in N?", "Wie groß ist die Seilkraft T in N?"),
          partial: [{ points: 1, text: L3("O'ya göre tork dengesini yazar (ipin düşey bileşeni torku oluşturur).", "Writes the torque balance about O (only the vertical component of the rope force gives a torque).", "Schreibt das Drehmomentgleichgewicht um O auf (nur die senkrechte Seilkomponente liefert ein Drehmoment).") }],
          solution: L3("O'ya göre tork dengesi: T·sin θ·L = Σ W·d ⇒ T·sin θ = {Ty:0} N ⇒ T = {Ty:0} / {s} = {T:0} N.", "Torque balance about O: T·sin θ·L = Σ W·d ⇒ T·sin θ = {Ty:0} N ⇒ T = {Ty:0} / {s} = {T:0} N.", "Drehmomentgleichgewicht um O: T·sin θ·L = Σ W·d ⇒ T·sin θ = {Ty:0} N ⇒ T = {Ty:0} / {s} = {T:0} N.") },
        { kind: "number", points: 2, unit: "N", answer: "H", decimals: 0,
          text: L3("Menteşenin çubuğa uyguladığı kuvvetin yatay bileşeni H kaç N'dur?", "What is the horizontal component H of the force the hinge exerts on the rod, in N?", "Wie groß ist die waagerechte Komponente H der Kraft, die das Scharnier auf den Stab ausübt, in N?"),
          solution: L3("Yatay denge: H = T·cos θ = {T:0} · {c} = {H:0} N.", "Horizontal balance: H = T·cos θ = {T:0} · {c} = {H:0} N.", "Waagerechtes Gleichgewicht: H = T·cos θ = {T:0} · {c} = {H:0} N.") },
        { kind: "number", points: 2, unit: "N", answer: "V", decimals: 0,
          text: L3("Menteşenin çubuğa uyguladığı kuvvetin düşey bileşeni V kaç N'dur?", "What is the vertical component V of the force the hinge exerts on the rod, in N?", "Wie groß ist die senkrechte Komponente V der Kraft, die das Scharnier auf den Stab ausübt, in N?"),
          solution: L3("Düşey denge: V + T·sin θ = ΣW ⇒ V = {Wt:0} − {Ty:0} = {V:0} N.", "Vertical balance: V + T·sin θ = ΣW ⇒ V = {Wt:0} − {Ty:0} = {V:0} N.", "Senkrechtes Gleichgewicht: V + T·sin θ = ΣW ⇒ V = {Wt:0} − {Ty:0} = {V:0} N.") },
        { kind: "select", points: 1,
          text: L3("İpin duvardaki bağlantı noktası çubuğa yaklaştırılarak θ açısı küçültülürse (yükler aynı), ipteki gerilme nasıl değişir?", "If the rope's attachment point on the wall is moved closer to the rod so that θ gets smaller (same loads), how does the tension in the rope change?", "Wie ändert sich die Seilkraft, wenn der Befestigungspunkt des Seils an der Wand näher an den Stab rückt, sodass θ kleiner wird (gleiche Lasten)?"),
          options: [L3("Artar", "Increases", "Nimmt zu"), L3("Azalır", "Decreases", "Nimmt ab"), L3("Değişmez", "Stays the same", "Bleibt gleich")],
          answer: "1",
          solution: L3("T = ΣW·d / (L·sin θ) olduğundan θ küçüldükçe sin θ azalır ve T artar.", "Since T = ΣW·d / (L·sin θ), a smaller θ gives a smaller sin θ and a larger T.", "Wegen T = ΣW·d / (L·sin θ) wird bei kleinerem θ sin θ kleiner und T größer.") },
      ],
      scenarios: [
        { // o1 37°, direk + uç yükü
          vars: { M: { values: [12, 18, 24, 30] }, m: { values: [6, 12, 18] }, s: "0.6", c: "0.8", Ty: "10 * (M / 2 + m)", Wt: "10 * (M + m)", T: "Ty / s", H: "Ty * c / s", V: "Wt - Ty" },
          where,
          figure: (v, f) => cipFig(f, { th: 37, L: 200, yukler: [{ a: 200, et: kg(f, v.m) }], Met: "M = " + kg(f, v.M) }),
          text: X((w) => w("Bir kafenin girişinde, {M} kg kütleli türdeş bir demir kol O noktasında duvara menteşelenmiş ve yatay durmaktadır. Kolun dış ucu, kolla θ = 37° açı yapan sağlam bir iple duvara tutturulmuş; aynı uçtan {m} kg kütleli bir fener sarkmaktadır. Aşağıdaki soruları cevaplayınız. (g = 10 m/s², sin 37° = 0,6; cos 37° = 0,8)",
            "At the entrance of a café, a uniform iron arm of mass {M} kg is hinged to the wall at O and stays horizontal. Its outer end is held to the wall by a strong rope making θ = 37° with the arm, and a lantern of mass {m} kg hangs from the same end. Answer the questions below. (g = 10 m/s², sin 37° = 0.6; cos 37° = 0.8)",
            "Am Eingang eines Cafés ist ein homogener Eisenarm der Masse {M} kg im Punkt O mit einem Scharnier an der Wand befestigt und steht waagerecht. Sein äußeres Ende ist mit einem kräftigen Seil, das mit dem Arm θ = 37° einschließt, an der Wand gehalten, und am selben Ende hängt eine Laterne der Masse {m} kg. Beantworte die folgenden Fragen. (g = 10 m/s², sin 37° = 0,6; cos 37° = 0,8)")),
        },
        { // o2 53°, direk + ortada yük
          vars: { M: { values: [20, 40, 60] }, m: { values: [20, 40] }, s: "0.8", c: "0.6", Ty: "5 * (M + m)", Wt: "10 * (M + m)", T: "Ty / s", H: "Ty * c / s", V: "Wt - Ty" },
          where,
          figure: (v, f) => cipFig(f, { th: 53, L: 120, yukler: [{ a: 60, et: kg(f, v.m) }], Met: "M = " + kg(f, v.M), Mx: 0.2 }),
          text: X((w) => w("Bir bahçe kapısının üstünde, {M} kg kütleli türdeş bir ahşap kiriş O noktasında duvara menteşelenmiş ve yatay durmaktadır; kirişin dış ucu, kirişle θ = 53° açı yapan bir iple duvara bağlanmıştır. Kirişin tam orta noktasından {m} kg kütleli bir kuş yemliği sarkıtılmıştır. Aşağıdaki soruları cevaplayınız. (g = 10 m/s², sin 53° = 0,8; cos 53° = 0,6)",
            "Above a garden gate, a uniform wooden beam of mass {M} kg is hinged to the wall at O and stays horizontal; its outer end is tied to the wall by a rope making θ = 53° with the beam. A bird feeder of mass {m} kg hangs from the exact midpoint of the beam. Answer the questions below. (g = 10 m/s², sin 53° = 0.8; cos 53° = 0.6)",
            "Über einem Gartentor ist ein homogener Holzbalken der Masse {M} kg im Punkt O mit einem Scharnier an der Wand befestigt und liegt waagerecht; sein äußeres Ende ist durch ein Seil, das mit dem Balken θ = 53° einschließt, an der Wand befestigt. Genau in der Mitte des Balkens hängt ein Vogelfutterhaus der Masse {m} kg. Beantworte die folgenden Fragen. (g = 10 m/s², sin 53° = 0,8; cos 53° = 0,6)")),
        },
        { // o3 37°, kütlesiz çubuk, ortada ve uçta yük
          vars: { m1: { values: [12, 18, 24] }, m2: { values: [6, 12] }, s: "0.6", c: "0.8", Ty: "10 * (m1 / 2 + m2)", Wt: "10 * (m1 + m2)", T: "Ty / s", H: "Ty * c / s", V: "Wt - Ty" },
          where,
          figure: (v, f) => cipFig(f, { th: 37, L: 200, yukler: [{ a: 100, et: kg(f, v.m1) }, { a: 200, et: kg(f, v.m2) }] }),
          text: X((w) => w("Ağırlığı önemsiz yatay bir çubuğun bir ucu duvardaki O menteşesine bağlıdır; serbest ucu, çubukla θ = 37° açı yapan bir iple duvara bağlıdır. Çubuğun ortasına {m1} kg, serbest ucuna {m2} kg kütleli iki sandık asılmıştır. Aşağıdaki soruları cevaplayınız. (g = 10 m/s², sin 37° = 0,6; cos 37° = 0,8)",
            "A horizontal rod of negligible weight is attached at one end to a hinge O on a wall; its free end is tied to the wall by a rope making θ = 37° with the rod. Two crates of {m1} kg and {m2} kg hang from the middle and from the free end of the rod. Answer the questions below. (g = 10 m/s², sin 37° = 0.6; cos 37° = 0.8)",
            "Ein waagerechter Stab mit vernachlässigbarem Eigengewicht ist mit einem Ende an einem Scharnier O in der Wand befestigt; sein freies Ende ist durch ein Seil, das mit dem Stab θ = 37° einschließt, an der Wand befestigt. In der Mitte und am freien Ende des Stabes hängen zwei Kisten von {m1} kg und {m2} kg. Beantworte die folgenden Fragen. (g = 10 m/s², sin 37° = 0,6; cos 37° = 0,8)")),
        },
        { // o4 53°, yalnız çubuğun kendi ağırlığı
          vars: { M: { values: [16, 24, 32, 40] }, s: "0.8", c: "0.6", Ty: "5 * M", Wt: "10 * M", T: "Ty / s", H: "Ty * c / s", V: "Wt - Ty" },
          where,
          figure: (v, f) => cipFig(f, { th: 53, L: 120, yukler: [], Met: "M = " + kg(f, v.M) }),
          text: X((w) => w("Kütlesi {M} kg olan türdeş yatay bir bayrak direği, bir ucundan duvardaki O menteşesine bağlıdır; serbest ucu, direkle θ = 53° açı yapan bir iple duvara bağlıdır. Direğe başka yük asılı değildir. Aşağıdaki soruları cevaplayınız. (g = 10 m/s², sin 53° = 0,8; cos 53° = 0,6)",
            "A uniform horizontal flagpole of mass {M} kg is attached at one end to a hinge O on a wall; its free end is tied to the wall by a rope making θ = 53° with the pole. No other load hangs from the pole. Answer the questions below. (g = 10 m/s², sin 53° = 0.8; cos 53° = 0.6)",
            "Eine homogene waagerechte Fahnenstange der Masse {M} kg ist mit einem Ende an einem Scharnier O in der Wand befestigt; ihr freies Ende ist durch ein Seil, das mit der Stange θ = 53° einschließt, an der Wand befestigt. Sonst hängt keine Last an der Stange. Beantworte die folgenden Fragen. (g = 10 m/s², sin 53° = 0,8; cos 53° = 0,6)")),
        },
        { // o5 37°, direk + 3L/4'te yük
          vars: { M: { values: [12, 18, 24] }, m: { values: [8, 16, 24] }, s: "0.6", c: "0.8", Ty: "10 * (M / 2 + 0.75 * m)", Wt: "10 * (M + m)", T: "Ty / s", H: "Ty * c / s", V: "Wt - Ty" },
          where,
          figure: (v, f) => cipFig(f, { th: 37, L: 200, yukler: [{ a: 150, et: kg(f, v.m) }], Met: "M = " + kg(f, v.M), Mx: 0.25, dims: [{ a: 150, et: "3L/4" }, { a: 200, et: "L" }] }),
          text: X((w) => w("Duvardaki O menteşesinden çıkan, kütlesi {M} kg olan türdeş yatay bir çubuğun serbest ucu, çubukla θ = 37° yapan bir iple duvara bağlıdır. O'dan ölçülen çubuk boyunun dörtte üçüne {m} kg kütleli bir lamba asılıdır. Aşağıdaki soruları cevaplayınız. (g = 10 m/s², sin 37° = 0,6; cos 37° = 0,8)",
            "A uniform horizontal rod of mass {M} kg projects from a hinge O on a wall; its free end is held to the wall by a rope making θ = 37° with the rod. A lamp of mass {m} kg hangs at three quarters of the rod's length, measured from O. Answer the questions below. (g = 10 m/s², sin 37° = 0.6; cos 37° = 0.8)",
            "Ein homogener waagerechter Stab der Masse {M} kg ragt von einem Scharnier O an der Wand ab; sein freies Ende wird von einem Seil gehalten, das mit dem Stab θ = 37° einschließt. Bei drei Vierteln der Stablänge, von O aus gemessen, hängt eine Lampe der Masse {m} kg. Beantworte die folgenden Fragen. (g = 10 m/s², sin 37° = 0,6; cos 37° = 0,8)")),
        },
      ],
    });
  }
})();
