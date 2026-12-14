// FİZİK · elektrostatik (11. sınıf, açık uçlu ×4) — K14 (#116), aile51.
//   yazili-elektrostatik-deneme-yuku-alan : deneme yükündeki kuvvetten alan, kaynak yük ve başka noktadaki alan
//   yazili-elektrostatik-damla-denge      : levhalar arasında askıda kalan yüklü parçacık; alan, yük, elektron sayısı
//   yazili-elektrostatik-levha-sapma      : levhalara paralel giren yüklü parçacık; süre, sapma, dik hız bileşeni
//   yazili-elektrostatik-dusey-alan-ivme  : düşey alanda ağırlık + elektriksel kuvvet; kuvvet, ivme, levhaya varış hızı
// Şekiller ölçeklidir (uzaklıklar aynı px/cm). Cevaplar kodla hesaplanır; tools/solvers-aile51.js bağımsız doğrular.
(function () {
  "use strict";
  const { X, L3 } = QB.ORTAK;
  const nf = (f, x) => f.n(x, Math.abs(x - Math.round(x)) < 1e-9 ? 0 : Math.abs(x * 10 - Math.round(x * 10)) < 1e-9 ? 1 : 2);
  const lg = (f, x, y, s, a = "start") => f.text(x, y, s, { a, cls: "mut", halo: true });
  const yk = (f, x, y, q, r = 9) => f.yuk(x, y, q, { r, size: 12 });
  const ok = (f, x1, y1, x2, y2, s, dx = 0, dy = -12, a = "middle") => f.arrow(x1, y1, x2, y2, "acc", 8) + f.text(x2 + dx, y2 + dy, s, { a, cls: "b", halo: true });
  const nokta = (f, x, y, s, dy = -12) => f.dot(x, y, 3.5) + f.text(x, y + dy, s, { cls: "b", halo: true });

  // ================= 1) deneme yükü ile elektrik alan =================
  const E1 = "F / q0", QQ = "F / q0 * r1 ^ 2 / 90000", EP = "F / q0 * (r1 / r2) ^ 2";
  QB.add({
    id: "yazili-elektrostatik-deneme-yuku-alan", subject: "fizik", topic: "elektrostatik", grade: 11, level: 2,
    aile: "aile51-elektrostatik-deneme", type: "yazili", skills: ["hesap", "gerekce"],
    parts: [
      { kind: "number", points: 2, unit: "kN/C", answer: E1, decimals: 1,
        text: L3("Deneme yükünün bulunduğu noktada kaynak yükün oluşturduğu elektrik alanın büyüklüğünü bulunuz.", "Find the magnitude of the electric field produced by the source charge at the position of the test charge.", "Bestimme den Betrag des elektrischen Feldes, das die Quellladung am Ort der Probeladung erzeugt."),
        partial: [{ points: 1, text: L3("Elektrik alanın tanımını yazar: E = F / q₀.", "Writes the definition of the electric field: E = F / q₀.", "Schreibt die Definition des elektrischen Feldes: E = F / q₀.") }],
        solution: L3("{if:dm > 0|Terazideki artış elektriksel kuvveti verir: F = Δm·g = {dm}·10⁻⁶ kg · 10 N/kg = {F} μN. |}E = F / q₀ = {F}·10⁻⁶ N / {q0}·10⁻⁹ C = {=" + E1 + ":1}·10³ N/C = {=" + E1 + ":1} kN/C.", "{if:dm > 0|The increase on the balance gives the electric force: F = Δm·g = {dm}·10⁻⁶ kg · 10 N/kg = {F} μN. |}E = F / q₀ = {F}·10⁻⁶ N / {q0}·10⁻⁹ C = {=" + E1 + ":1}·10³ N/C = {=" + E1 + ":1} kN/C.", "{if:dm > 0|Die Zunahme der Waagenanzeige liefert die elektrische Kraft: F = Δm·g = {dm}·10⁻⁶ kg · 10 N/kg = {F} μN. |}E = F / q₀ = {F}·10⁻⁶ N / {q0}·10⁻⁹ C = {=" + E1 + ":1}·10³ N/C = {=" + E1 + ":1} kN/C.") },
      { kind: "number", points: 3, unit: "μC", answer: QQ, decimals: 2,
        text: L3("Kaynak yükü noktasal kabul ederek yükünün büyüklüğünü bulunuz. (k = 9·10⁹ N·m²/C²)", "Treating the source charge as a point charge, find the magnitude of its charge. (k = 9·10⁹ N·m²/C²)", "Bestimme den Betrag der Quellladung, die als Punktladung betrachtet wird. (k = 9·10⁹ N·m²/C²)"),
        partial: [{ points: 1, text: L3("Noktasal yükün alanını yazar: E = k·Q / r².", "Writes the field of a point charge: E = k·Q / r².", "Schreibt das Feld einer Punktladung: E = k·Q / r².") }, { points: 1, text: L3("Uzaklığı metreye, alanı N/C'ye çevirir.", "Converts the distance to metres and the field to N/C.", "Rechnet den Abstand in Meter und das Feld in N/C um.") }],
        solution: L3("Q = E·r² / k = {=" + E1 + ":1}·10³ · ({=r1/100:2})² / (9·10⁹) = {=" + QQ + ":2}·10⁻⁶ C = {=" + QQ + ":2} μC.", "Q = E·r² / k = {=" + E1 + ":1}·10³ · ({=r1/100:2})² / (9·10⁹) = {=" + QQ + ":2}·10⁻⁶ C = {=" + QQ + ":2} μC.", "Q = E·r² / k = {=" + E1 + ":1}·10³ · ({=r1/100:2})² / (9·10⁹) = {=" + QQ + ":2}·10⁻⁶ C = {=" + QQ + ":2} μC.") },
      { kind: "number", points: 3, unit: "kN/C", answer: EP, decimals: 1,
        text: L3("Kaynak yükün P noktasında oluşturduğu elektrik alanın büyüklüğünü bulunuz.", "Find the magnitude of the electric field produced by the source charge at point P.", "Bestimme den Betrag des elektrischen Feldes, das die Quellladung im Punkt P erzeugt."),
        partial: [{ points: 1, text: L3("P noktasının kaynak yüke uzaklığını doğru belirler.", "Determines the distance from point P to the source charge correctly.", "Bestimmt den Abstand des Punktes P von der Quellladung richtig.") }, { points: 1, text: L3("Alanın uzaklığın karesiyle ters orantılı olduğunu kullanır: E_P / E = (r / r_P)².", "Uses that the field is inversely proportional to the square of the distance: E_P / E = (r / r_P)².", "Nutzt, dass das Feld umgekehrt proportional zum Quadrat des Abstands ist: E_P / E = (r / r_P)².") }],
        solution: L3("{if:px > 0|r_P = √({=px:0}² + {=py:0}²) = {r2} cm; |}E_P = E·(r / r_P)² = {=" + E1 + ":1}·({r1} / {r2})² = {=" + EP + ":1} kN/C (ya da E_P = k·Q / r_P²).", "{if:px > 0|r_P = √({=px:0}² + {=py:0}²) = {r2} cm; |}E_P = E·(r / r_P)² = {=" + E1 + ":1}·({r1} / {r2})² = {=" + EP + ":1} kN/C (or E_P = k·Q / r_P²).", "{if:px > 0|r_P = √({=px:0}² + {=py:0}²) = {r2} cm; |}E_P = E·(r / r_P)² = {=" + E1 + ":1}·({r1} / {r2})² = {=" + EP + ":1} kN/C (oder E_P = k·Q / r_P²).") },
      { kind: "text",
        text: L3("Kaynak yükün işaretini gerekçesiyle belirleyiniz. Deneme yükü yerine aynı noktaya ondan iki kat büyük ve zıt işaretli bir yük konulsaydı, bu yüke etki eden kuvvetin ve o noktadaki elektrik alanın büyüklüğü ve yönü nasıl olurdu?", "Determine the sign of the source charge and justify it. If a charge twice as large and of opposite sign replaced the test charge at the same point, what would the magnitude and direction of the force on it and of the electric field at that point be?", "Bestimme das Vorzeichen der Quellladung mit Begründung. Wie wären Betrag und Richtung der Kraft auf eine Ladung, die doppelt so groß ist und das entgegengesetzte Vorzeichen hat, und des elektrischen Feldes an diesem Punkt, wenn sie die Probeladung am selben Ort ersetzte?"),
        model: L3("Deneme yükü {if:ts > 0|pozitif|negatif} ve kuvvet {if:ts * qs > 0|itici|çekici} olduğundan kaynak yük {if:qs > 0|pozitif|negatif}tir. Yeni yüke etki eden kuvvetin büyüklüğü iki katına, 2·{F} = {=2*F} μN'a çıkar ve yönü tersine döner. Elektrik alan ise kaynak yükün o noktadaki özelliğidir, deneme yüküne bağlı değildir: büyüklüğü yine {=" + E1 + ":1} kN/C'dir ve yönü değişmez.", "The test charge is {if:ts > 0|positive|negative} and the force is {if:ts * qs > 0|repulsive|attractive}, so the source charge is {if:qs > 0|positive|negative}. The force on the new charge doubles to 2·{F} = {=2*F} μN and its direction reverses. The electric field is a property of the source charge at that point and does not depend on the test charge: its magnitude is still {=" + E1 + ":1} kN/C and its direction does not change.", "Die Probeladung ist {if:ts > 0|positiv|negativ} und die Kraft ist {if:ts * qs > 0|abstoßend|anziehend}, also ist die Quellladung {if:qs > 0|positiv|negativ}. Die Kraft auf die neue Ladung verdoppelt sich auf 2·{F} = {=2*F} μN und kehrt ihre Richtung um. Das elektrische Feld ist eine Eigenschaft der Quellladung an diesem Ort und hängt nicht von der Probeladung ab: Sein Betrag bleibt {=" + E1 + ":1} kN/C, seine Richtung ändert sich nicht."),
        rubric: [
          { points: 1, text: L3("Kaynak yükün işaretini kuvvetin itici ya da çekici oluşundan doğru çıkarır.", "Infers the sign of the source charge correctly from whether the force is repulsive or attractive.", "Leitet das Vorzeichen der Quellladung richtig daraus ab, ob die Kraft abstoßend oder anziehend ist.") },
          { points: 1, text: L3("Kuvvetin iki katına çıkıp yönünün tersine döndüğünü sayısıyla yazar.", "States with the number that the force doubles and reverses direction.", "Gibt mit Zahl an, dass sich die Kraft verdoppelt und ihre Richtung umkehrt.") },
          { points: 1, text: L3("Alanın deneme yükünden bağımsız olduğunu, büyüklüğünün ve yönünün değişmediğini açıklar.", "Explains that the field is independent of the test charge, so its magnitude and direction stay the same.", "Erklärt, dass das Feld nicht von der Probeladung abhängt, Betrag und Richtung also gleich bleiben.") },
        ] },
    ],
    scenarios: [
      { // k1 Van de Graaff kubbesi, pozitif deneme yükü itiliyor, P daha uzakta (yatay)
        vars: { E1: { values: [150, 200, 300] }, q0: { values: [2, 3, 5] }, F: "E1 * q0", r1: { values: [30, 40] }, r2: "2 * r1", qs: 1, ts: 1, dm: 0, px: 0, py: 0 },
        figure: (v, f) => {
          const s = 250 / v.r2, cx = 54, cy = 112, R = 12 * s, xt = cx + v.r1 * s, xp = cx + v.r2 * s, y1 = cy - R - 16, y2 = cy - R - 42, fig = f.svg(340, 222);
          fig.add(f.rect(cx - 7, cy + R - 2, 14, 202 - cy - R, "obj"), f.rect(cx - 26, 202, 52, 10, "obj"), f.yukluKure(cx, cy, R, "+", { n: 8 }),
            yk(f, xt, cy, "+"), ok(f, xt + 12, cy, xt + 46, cy, "F", 0, -12), nokta(f, xp, cy, "P", 16),
            f.dashed(cx, cy - R - 2, cx, y2 - 4), f.dashed(xt, cy - 12, xt, y1 - 4), f.dashed(xp, cy - 6, xp, y2 - 4),
            f.dimH(cx, xt, y1, nf(f, v.r1) + " cm", false, true), f.dimH(cx, xp, y2, nf(f, v.r2) + " cm", false, true),
            lg(f, xt, cy + 22, "q₀", "middle"));
          return fig;
        },
        text: X((w) => w("Bir fen merkezindeki Van de Graaff üretecinin küresel kubbesi yüklüdür. Kubbenin merkezinden {r1} cm uzağa, yalıtkan bir sapın ucundaki q₀ = +{q0} nC'luk küçük bir deneme yükü getiriliyor; deneme yüküne kubbeden uzaklaştıran yönde {F} μN büyüklüğünde elektriksel kuvvet etki ediyor. P noktası aynı doğrultuda, merkezden {r2} cm uzaktadır. Kubbenin yükünü merkezinde toplanmış kabul ederek aşağıdaki soruları cevaplayınız.",
          "The spherical dome of a Van de Graaff generator at a science centre is charged. A small test charge q₀ = +{q0} nC on the tip of an insulating handle is brought {r1} cm from the centre of the dome; an electric force of {F} μN acts on it, directed away from the dome. Point P lies on the same line, {r2} cm from the centre. Treating the charge of the dome as concentrated at its centre, answer the following questions.",
          "Die kugelförmige Haube eines Van-de-Graaff-Generators in einem Science Center ist geladen. Eine kleine Probeladung q₀ = +{q0} nC an der Spitze eines isolierenden Griffs wird {r1} cm vom Mittelpunkt der Haube entfernt gehalten; auf sie wirkt eine elektrische Kraft von {F} μN, die von der Haube weg zeigt. Der Punkt P liegt auf derselben Geraden, {r2} cm vom Mittelpunkt entfernt. Betrachte die Ladung der Haube als im Mittelpunkt vereinigt und beantworte die folgenden Fragen.")),
      },
      { // k2 yalıtkan ayaklı metal küre, negatif boncuk çekiliyor, P daha yakında
        vars: { E1: { values: [90, 180, 270] }, q0: { values: [4, 6] }, F: "E1 * q0", r1: { values: [20, 24] }, r2: "r1 / 2", qs: 1, ts: -1, dm: 0, px: 0, py: 0 },
        figure: (v, f) => {
          const s = 240 / v.r1, cx = 60, cy = 130, R = 3.5 * s, xt = cx + v.r1 * s, xp = cx + v.r2 * s, fig = f.svg(340, 226);
          fig.add(f.zemin("parke", 10, 330, 208), f.yukluKure(cx, cy, R, "+", { n: 8, ayak: 208 - cy - R }),
            yk(f, xt, cy, "−"), ok(f, xt - 12, cy, xt - 46, cy, "F", 0, -12), nokta(f, xp, cy, "P", 16),
            f.dashed(cx, cy - R - 4, cx, 46), f.dashed(xt, cy - 14, xt, 46), f.dashed(xp, cy - 8, xp, 72),
            f.dimH(cx, xp, 76, nf(f, v.r2) + " cm", false, true), f.dimH(cx, xt, 50, nf(f, v.r1) + " cm", false, true),
            lg(f, xt, cy + 22, "q₀", "middle"));
          return fig;
        },
        text: X((w) => w("Yalıtkan ayak üzerindeki yüklü küçük bir metal kürenin merkezinden {r1} cm uzağa, ince bir ipek iplikle asılı q₀ = −{q0} nC yüklü küçük bir boncuk getiriliyor; boncuğa küreye doğru {F} μN büyüklüğünde elektriksel kuvvet etki ediyor. P noktası boncuk ile kürenin merkezi arasında, merkezden {r2} cm uzaktadır. Küreyi noktasal yük kabul ederek aşağıdaki soruları cevaplayınız.",
          "A small bead with charge q₀ = −{q0} nC, hanging from a thin silk thread, is brought {r1} cm from the centre of a small charged metal sphere on an insulating stand; an electric force of {F} μN acts on the bead, directed towards the sphere. Point P lies between the bead and the centre of the sphere, {r2} cm from the centre. Treating the sphere as a point charge, answer the following questions.",
          "Eine kleine Perle mit der Ladung q₀ = −{q0} nC, die an einem dünnen Seidenfaden hängt, wird {r1} cm vom Mittelpunkt einer kleinen geladenen Metallkugel auf einem isolierenden Fuß entfernt gehalten; auf die Perle wirkt eine elektrische Kraft von {F} μN zur Kugel hin. Der Punkt P liegt zwischen Perle und Kugelmittelpunkt, {r2} cm vom Mittelpunkt entfernt. Betrachte die Kugel als Punktladung und beantworte die folgenden Fragen.")),
      },
      { // k3 düşey: kuvvet algılayıcısının ucundaki negatif deneme yükü, alttaki negatif küreden yukarı itiliyor; P yatayda
        vars: { E1: { values: [450, 900, 1350] }, q0: { values: [1, 2] }, F: "E1 * q0", r1: { values: [10, 12] }, r2: "1.5 * r1", qs: -1, ts: -1, dm: 0, px: 0, py: 0 },
        figure: (v, f) => {
          const s = 130 / v.r1, cx = 90, cy = 196, R = 2.5 * s, yt = cy - v.r1 * s, xp = cx + v.r2 * s, fig = f.svg(380, 250);
          fig.add(f.zemin("plain", 10, 370, 236), f.yukluKure(cx, cy, R, "−", { n: 8, ayak: 236 - cy - R }),
            f.rect(cx - 30, 10, 60, 26, "obj"), f.line(cx, 36, cx, yt - 9, "ln thick"),
            yk(f, cx, yt, "−"), ok(f, cx + 26, yt + 16, cx + 26, yt - 22, "F", 12, 0, "middle"), nokta(f, xp, cy, "P", 16),
            f.dimV(cx - 44, yt, cy, nf(f, v.r1) + " cm", true, true), f.dashed(cx - 50, yt, cx - 12, yt), f.dashed(cx - 50, cy, cx - R - 4, cy),
            f.dashed(cx, cy - R - 2, cx, cy - R - 16), f.dimH(cx, xp, cy - R - 12, nf(f, v.r2) + " cm", false, true), f.dashed(xp, cy - 6, xp, cy - R - 16), lg(f, cx - 14, yt - 16, "q₀", "end"));
          return fig;
        },
        text: X((w) => w("Bir laboratuvarda yalıtkan ayak üzerindeki yüklü küçük bir küre masaya konmuştur. Bir kuvvet sensörünün ucundaki yalıtkan çubuğa takılı q₀ = −{q0} nC'luk deneme yükü, kürenin merkezinin tam {r1} cm üstüne getiriliyor; sensör, deneme yüküne düşey yukarı yönde {F} μN büyüklüğünde elektriksel kuvvet etki ettiğini gösteriyor. P noktası kürenin merkeziyle aynı yatay düzlemde, merkezden {r2} cm uzaktadır. Küreyi noktasal yük kabul ederek aşağıdaki soruları cevaplayınız.",
          "In a laboratory a small charged sphere on an insulating stand is placed on the table. A test charge q₀ = −{q0} nC fixed to an insulating rod at the tip of a force sensor is held exactly {r1} cm above the centre of the sphere; the sensor shows that an electric force of {F} μN acts on the test charge, vertically upwards. Point P lies in the same horizontal plane as the centre of the sphere, {r2} cm from the centre. Treating the sphere as a point charge, answer the following questions.",
          "In einem Labor steht eine kleine geladene Kugel auf einem isolierenden Fuß auf dem Tisch. Eine Probeladung q₀ = −{q0} nC an einem isolierenden Stab an der Spitze eines Kraftsensors wird genau {r1} cm über den Kugelmittelpunkt gehalten; der Sensor zeigt, dass auf die Probeladung eine elektrische Kraft von {F} μN senkrecht nach oben wirkt. Der Punkt P liegt in derselben waagerechten Ebene wie der Kugelmittelpunkt, {r2} cm von ihm entfernt. Betrachte die Kugel als Punktladung und beantworte die folgenden Fragen.")),
      },
      { // k4 simülasyon ekranı: Q başlangıçta, pozitif deneme yükü x ekseninde çekiliyor; P koordinatlarla verilmiş
        vars: { E1: { values: [90, 180, 360] }, q0: { values: [5, 8] }, F: "E1 * q0", r1: { values: [20, 30] }, r2: { values: [40, 50] }, px: "0.6 * r2", py: "0.8 * r2", qs: -1, ts: 1, dm: 0 },
        figure: (v, f) => {
          const s = 3.6, x0 = 56, y0 = 226, fig = f.svg(300, 284), X0 = (x) => x0 + x * s, Y0 = (y) => y0 - y * s;
          fig.add(f.rect(x0 - 26, 10, 260, 266, "thin"));
          for (let i = 10; i <= 50; i += 10) fig.add(f.line(X0(i), Y0(0), X0(i), Y0(52), "thin"), f.line(X0(0), Y0(i), X0(56), Y0(i), "thin"), f.text(X0(i), y0 + 20, String(i), { cls: "mut", size: 11 }), f.text(x0 - 6, Y0(i), String(i), { a: "end", cls: "mut", size: 11 }));
          fig.add(f.arrow(X0(0), Y0(0), X0(60), Y0(0), "ln", 8), f.arrow(X0(0), Y0(0), X0(0), Y0(56), "ln", 8), lg(f, X0(60), y0 + 38, "x (cm)", "end"), lg(f, x0 + 6, Y0(56) - 2, "y (cm)"),
            yk(f, X0(0), Y0(0), "−", 10), lg(f, X0(0) - 14, Y0(0) + 16, "Q", "end"), yk(f, X0(v.r1), Y0(0), "+"), ok(f, X0(v.r1) - 11, Y0(0) - 13, X0(v.r1) - 40, Y0(0) - 13, "F", -8, 0, "end"),
            lg(f, X0(v.r1) + 12, Y0(0) - 14, "q₀"), nokta(f, X0(v.px), Y0(v.py), "P", -13));
          return fig;
        },
        text: X((w) => w("Bir sanal laboratuvar simülasyonunda Q noktasal yükü koordinat sisteminin başlangıç noktasına konmuştur. q₀ = +{q0} nC'luk deneme yükü x ekseninde ({r1} cm, 0) noktasına konunca ekranda deneme yüküne başlangıç noktasına doğru {F} μN büyüklüğünde elektriksel kuvvet etki ettiği görülüyor. P noktasının koordinatları ({=px:0} cm, {=py:0} cm)'dir. Aşağıdaki soruları cevaplayınız.",
          "In a virtual laboratory simulation a point charge Q is placed at the origin of the coordinate system. When a test charge q₀ = +{q0} nC is placed at the point ({r1} cm, 0) on the x-axis, the screen shows an electric force of {F} μN on it, directed towards the origin. The coordinates of point P are ({=px:0} cm, {=py:0} cm). Answer the following questions.",
          "In einer Simulation eines virtuellen Labors liegt die Punktladung Q im Ursprung des Koordinatensystems. Wird eine Probeladung q₀ = +{q0} nC im Punkt ({r1} cm, 0) auf der x-Achse platziert, zeigt der Bildschirm eine elektrische Kraft von {F} μN auf sie, die zum Ursprung zeigt. Der Punkt P hat die Koordinaten ({=px:0} cm, {=py:0} cm). Beantworte die folgenden Fragen.")),
      },
      { // k5 hassas terazi: kefedeki pozitif deneme yükü üstteki pozitif yükten itiliyor; terazi artışı → kuvvet; P yükün üstünde
        vars: { E1: { values: [100, 200, 300] }, q0: { values: [2, 4] }, F: "E1 * q0", dm: "F / 10", r1: { values: [10, 15] }, r2: "1.5 * r1", qs: 1, ts: 1, px: 0, py: 0 },
        figure: (v, f) => {
          const s = 150 / (v.r1 + v.r2), cx = 150, yq = 34 + v.r2 * s, yt = yq + v.r1 * s, yp = 34, fig = f.svg(340, 270);
          fig.add(f.rect(cx - 60, yt + 46, 120, 34, "obj"), f.rect(cx - 30, yt + 54, 60, 18, "thin"), f.rect(cx - 50, yt + 38, 100, 8, "obj"),
            f.line(cx, yt + 38, cx, yt + 9, "ln thick"), yk(f, cx, yt, "+"), ok(f, cx + 18, yt - 14, cx + 18, yt + 22, "F", 12, 0),
            f.line(cx, yq, 300, yq, "ln thick"), f.line(300, 20, 300, 248, "ln thick"), f.rect(276, 248, 48, 8, "obj"), yk(f, cx, yq, "+", 10), lg(f, cx - 16, yq + 14, "Q", "end"),
            f.dot(cx, yp, 3.5), f.text(cx + 10, yp, "P", { a: "start", cls: "b", halo: true }),
            f.dimV(cx - 64, yq, yt, nf(f, v.r1) + " cm", true, true), f.dashed(cx - 70, yq, cx - 14, yq), f.dashed(cx - 70, yt, cx - 13, yt),
            f.dimV(cx - 96, yp, yq, nf(f, v.r2) + " cm", true, true), f.dashed(cx - 102, yp, cx - 6, yp), lg(f, cx - 16, yt + 16, "q₀", "end"));
          return fig;
        },
        text: X((w) => w("Hassas bir terazinin kefesine yalıtkan bir ayak üzerinde q₀ = +{q0} nC'luk küçük bir deneme yükü konup terazi sıfırlanıyor. Ardından yalıtkan bir kola tutturulmuş yüklü küçük bir küre (Q), deneme yükünün tam {r1} cm üstüne getiriliyor ve terazinin gösterdiği değer {dm} mg artıyor. P noktası Q'nun tam {r2} cm üstündedir. Q'yu noktasal yük kabul edip g = 10 N/kg alarak aşağıdaki soruları cevaplayınız.",
          "A small test charge q₀ = +{q0} nC on an insulating post is placed on the pan of a precision balance and the balance is zeroed. Then a small charged sphere (Q) fixed to an insulating arm is held exactly {r1} cm above the test charge, and the reading of the balance increases by {dm} mg. Point P is exactly {r2} cm above Q. Treating Q as a point charge and taking g = 10 N/kg, answer the following questions.",
          "Eine kleine Probeladung q₀ = +{q0} nC auf einem isolierenden Stift wird auf die Schale einer Präzisionswaage gelegt, und die Waage wird auf null gestellt. Dann wird eine kleine geladene Kugel (Q) an einem isolierenden Arm genau {r1} cm über der Probeladung gehalten, und die Anzeige der Waage steigt um {dm} mg. Der Punkt P liegt genau {r2} cm über Q. Betrachte Q als Punktladung, nimm g = 10 N/kg und beantworte die folgenden Fragen.")),
      },
    ],
  });

  // ================= 2) yüklü damlacığın levhalar arasında askıda kalması =================
  // levhalar: (x1..x2) yatay iki levha, üst levha yu, aralık gap px; solda güç kaynağı kutusu (kutup işareti yok)
  const levha = (f, x1, x2, yu, gap, Vs, delik) => {
    const ya = yu + gap, xb = x1 - 54, yb = yu + gap / 2;
    return (delik ? f.rect(x1, yu - 6, delik - 5 - x1, 6, "obj") + f.rect(delik + 5, yu - 6, x2 - delik - 5, 6, "obj") : f.rect(x1, yu - 6, x2 - x1, 6, "obj")) + f.rect(x1, ya, x2 - x1, 6, "obj") +
      f.rect(xb - 29, yb - 16, 58, 32, "obj") + f.text(xb, yb, Vs, { size: 12 }) +
      f.polyline([[xb, yb - 16], [xb, yu - 3], [x1, yu - 3]], "ln") + f.polyline([[xb, yb + 16], [xb, ya + 3], [x1, ya + 3]], "ln");
  };
  const QE = "V / (10 * d)", QQ2 = "100 * mm * g * d / V";
  QB.add({
    id: "yazili-elektrostatik-damla-denge", subject: "fizik", topic: "elektrostatik", grade: 11, level: 2,
    aile: "aile51-elektrostatik-damla", type: "yazili", skills: ["hesap", "gerekce"],
    parts: [
      { kind: "number", points: 2, unit: "kN/C", answer: QE, decimals: 1,
        text: L3("Levhalar arasındaki düzgün elektrik alanın büyüklüğünü bulunuz.", "Find the magnitude of the uniform electric field between the plates.", "Bestimme den Betrag des homogenen elektrischen Feldes zwischen den Platten."),
        partial: [{ points: 1, text: L3("E = V / d bağıntısını yazar ve d'yi metreye çevirir.", "Writes E = V / d and converts d to metres.", "Schreibt E = U / d und rechnet d in Meter um.") }],
        solution: L3("E = V / d = {V} V / {=d/100:3} m = {=" + QE + "*1000:0} N/C = {=" + QE + ":1} kN/C.", "E = V / d = {V} V / {=d/100:3} m = {=" + QE + "*1000:0} N/C = {=" + QE + ":1} kN/C.", "E = U / d = {V} V / {=d/100:3} m = {=" + QE + "*1000:0} N/C = {=" + QE + ":1} kN/C.") },
      { kind: "number", points: 3, unit: "× 10⁻¹⁹ C", answer: QQ2, decimals: 1,
        text: L3("Parçacığın yükünün büyüklüğünü bulunuz.", "Find the magnitude of the charge of the particle.", "Bestimme den Betrag der Ladung des Teilchens."),
        partial: [{ points: 1, text: L3("Askıda kalma koşulunu yazar: q·E = m·g.", "Writes the condition for hovering: q·E = m·g.", "Schreibt die Schwebebedingung: q·E = m·g.") }, { points: 1, text: L3("Parçacığın ağırlığını doğru hesaplar.", "Calculates the weight of the particle correctly.", "Berechnet das Gewicht des Teilchens richtig.") }],
        solution: L3("{if:r > 0|m = ρ·(4/3)·π·r³ = 1000·4·({r}·10⁻⁶)³ = {mm}·10⁻¹⁵ kg; |}q·E = m·g → q = m·g / E = {mm}·10⁻¹⁵ · {g} / ({=" + QE + "*1000:0}) = {=" + QQ2 + ":1}·10⁻¹⁹ C.", "{if:r > 0|m = ρ·(4/3)·π·r³ = 1000·4·({r}·10⁻⁶)³ = {mm}·10⁻¹⁵ kg; |}q·E = m·g → q = m·g / E = {mm}·10⁻¹⁵ · {g} / ({=" + QE + "*1000:0}) = {=" + QQ2 + ":1}·10⁻¹⁹ C.", "{if:r > 0|m = ρ·(4/3)·π·r³ = 1000·4·({r}·10⁻⁶)³ = {mm}·10⁻¹⁵ kg; |}q·E = m·g → q = m·g / E = {mm}·10⁻¹⁵ · {g} / ({=" + QE + "*1000:0}) = {=" + QQ2 + ":1}·10⁻¹⁹ C.") },
      { kind: "number", points: 2, unit: "", answer: QQ2 + " / 1.6", decimals: 0,
        text: L3("Parçacığın {if:qs < 0|fazla|eksik} elektron sayısını bulunuz. (e = 1,6·10⁻¹⁹ C)", "Find the number of {if:qs < 0|excess|missing} electrons on the particle. (e = 1.6·10⁻¹⁹ C)", "Bestimme die Anzahl der {if:qs < 0|überschüssigen|fehlenden} Elektronen des Teilchens. (e = 1,6·10⁻¹⁹ C)"),
        partial: [{ points: 1, text: L3("Yükün kuantumlu olduğunu kullanır: q = n·e.", "Uses that charge is quantised: q = n·e.", "Nutzt, dass die Ladung gequantelt ist: q = n·e.") }],
        solution: L3("n = q / e = {=" + QQ2 + ":1}·10⁻¹⁹ / (1,6·10⁻¹⁹) = {=" + QQ2 + "/1.6:0}.", "n = q / e = {=" + QQ2 + ":1}·10⁻¹⁹ / (1.6·10⁻¹⁹) = {=" + QQ2 + "/1.6:0}.", "n = q / e = {=" + QQ2 + ":1}·10⁻¹⁹ / (1,6·10⁻¹⁹) = {=" + QQ2 + "/1.6:0}.") },
      { kind: "text",
        text: L3("Parçacığın askıda kalabilmesi için levhalardan hangisi pozitif olmalıdır? Gerekçesini yazınız. Gerilim biraz artırılırsa parçacığın hareketi nasıl değişir?", "Which plate must be positive for the particle to hover? Give your reasoning. How does the motion of the particle change if the voltage is increased slightly?", "Welche Platte muss positiv sein, damit das Teilchen schwebt? Begründe. Wie ändert sich die Bewegung des Teilchens, wenn die Spannung etwas erhöht wird?"),
        model: L3("Elektriksel kuvvet, ağırlığı dengelemek için yukarı yönlü olmalıdır. Parçacık {if:qs < 0|negatif yüklüdür; negatif yüke etki eden kuvvet alana zıt yöndedir, bu yüzden alan aşağı yönlü olmalı ve üst levha pozitif olmalıdır|pozitif yüklüdür; pozitif yüke etki eden kuvvet alanla aynı yöndedir, bu yüzden alan yukarı yönlü olmalı ve alt levha pozitif olmalıdır}. Gerilim artırılırsa E = V / d büyür, q·E ağırlıktan büyük olur ve net kuvvet yukarı yönlü olur; parçacık yukarı doğru hızlanarak üst levhaya doğru gider.", "The electric force must point upwards to balance the weight. The particle is {if:qs < 0|negatively charged; the force on a negative charge is opposite to the field, so the field must point downwards and the upper plate must be positive|positively charged; the force on a positive charge is along the field, so the field must point upwards and the lower plate must be positive}. If the voltage is increased, E = V / d grows, q·E becomes larger than the weight and the net force points upwards; the particle accelerates upwards towards the upper plate.", "Die elektrische Kraft muss nach oben zeigen, um die Gewichtskraft auszugleichen. Das Teilchen ist {if:qs < 0|negativ geladen; die Kraft auf eine negative Ladung ist dem Feld entgegengerichtet, also muss das Feld nach unten zeigen und die obere Platte positiv sein|positiv geladen; die Kraft auf eine positive Ladung zeigt in Feldrichtung, also muss das Feld nach oben zeigen und die untere Platte positiv sein}. Wird die Spannung erhöht, wächst E = U / d, q·E wird größer als die Gewichtskraft und die Gesamtkraft zeigt nach oben; das Teilchen wird nach oben zur oberen Platte hin beschleunigt."),
        rubric: [
          { points: 1, text: L3("Elektriksel kuvvetin yukarı yönlü olması gerektiğini belirtir.", "States that the electric force must point upwards.", "Nennt, dass die elektrische Kraft nach oben zeigen muss.") },
          { points: 1, text: L3("Yükün işaretine göre alanın yönünü ve pozitif levhayı doğru belirler.", "Determines the field direction and the positive plate correctly from the sign of the charge.", "Bestimmt aus dem Vorzeichen der Ladung die Feldrichtung und die positive Platte richtig.") },
          { points: 1, text: L3("Gerilim artınca q·E > m·g olacağını ve parçacığın yukarı hızlanacağını açıklar.", "Explains that with a higher voltage q·E > m·g and the particle accelerates upwards.", "Erklärt, dass bei höherer Spannung q·E > m·g gilt und das Teilchen nach oben beschleunigt wird.") },
        ] },
    ],
    scenarios: [
      { // k1 Millikan düzeneği: püskürtücüden üst levhadaki delikten giren yağ damlası, fazla elektronlu
        vars: { g: 10, V: { values: [500, 600] }, d: 1, nn: { values: [2, 3, 5] }, mm: "0.0016 * nn * V / d", r: 0, qs: -1 },
        figure: (v, f) => {
          const x1 = 90, x2 = 320, yu = 70, gap = 110, xc = 200, fig = f.svg(390, 200);
          fig.add(levha(f, x1, x2, yu, gap, nf(f, v.V) + " V", xc),
            f.rect(xc - 9, 14, 18, 34, "obj"), f.poly([[xc - 4, 48], [xc + 4, 48], [xc, 58]], "obj"), f.line(xc + 9, 24, xc + 34, 24, "ln thick"), f.circle(xc + 48, 24, 14, "obj"),
            yk(f, xc + 20, yu + 58, "−", 7), f.dimV(x2 + 14, yu, yu + gap, nf(f, v.d) + " cm", false, true));
          return fig;
        },
        text: X((w) => w("Millikan deneyinin bir okul düzeneğinde, bir püskürtücüden çıkan yağ damlacıkları üst levhadaki küçük delikten, aralarında d = {d} cm uzaklık bulunan iki yatay metal levhanın arasına giriyor. Levhalar arasına {V} V gerilim uygulandığında, kütlesi {mm}·10⁻¹⁵ kg olan ve fazla elektron taşıyan bir damlacık mikroskopta askıda (hareketsiz) görülüyor. g = {g} m/s² alarak ve havanın kaldırma kuvvetini önemsemeyerek aşağıdaki soruları cevaplayınız.",
          "In a school version of Millikan's experiment, oil droplets from an atomiser enter through a small hole in the upper plate into the space between two horizontal metal plates a distance d = {d} cm apart. When a voltage of {V} V is applied between the plates, a droplet of mass {mm}·10⁻¹⁵ kg carrying excess electrons is seen hovering (at rest) in the microscope. Taking g = {g} m/s² and neglecting the buoyancy of the air, answer the following questions.",
          "In einer Schulversion des Millikan-Versuchs gelangen Öltröpfchen aus einem Zerstäuber durch ein kleines Loch in der oberen Platte zwischen zwei waagerechte Metallplatten im Abstand d = {d} cm. Liegt zwischen den Platten eine Spannung von {V} V an, sieht man im Mikroskop ein Tröpfchen der Masse {mm}·10⁻¹⁵ kg mit überschüssigen Elektronen schweben (in Ruhe). Nimm g = {g} m/s², vernachlässige den Auftrieb der Luft und beantworte die folgenden Fragen.")),
      },
      { // k2 polistiren mikroküre, elektron eksikliği (pozitif); yanda yatay mikroskop objektifi
        vars: { g: 10, V: { values: [250, 300] }, d: 0.5, nn: { values: [3, 4, 6] }, mm: "0.0016 * nn * V / d", r: 0, qs: 1 },
        figure: (v, f) => {
          const x1 = 90, x2 = 300, yu = 44, gap = 110, yc = yu + gap / 2, fig = f.svg(390, 180);
          fig.add(levha(f, x1, x2, yu, gap, nf(f, v.V) + " V"), f.rect(x2 + 6, yc - 10, 40, 20, "obj"), f.rect(x2 + 46, yc - 15, 34, 30, "obj"),
            yk(f, 210, yc, "+", 7), f.dimV(x1 + 22, yu, yu + gap, nf(f, v.d) + " cm", false, true));
          return fig;
        },
        text: X((w) => w("Bir üniversite laboratuvarında, aralarında d = {d} cm uzaklık bulunan iki yatay levha arasına kütlesi {mm}·10⁻¹⁵ kg olan küçük bir polistiren küre bırakılıyor. Küre, sürtünmeyle bir miktar elektron kaybettiği için pozitif yüklüdür. Levhalar arasındaki gerilim {V} V'a ayarlandığında küre, yandaki mikroskopta askıda kalmış görülüyor. g = {g} m/s² alarak ve havanın etkisini önemsemeyerek aşağıdaki soruları cevaplayınız.",
          "In a university laboratory a small polystyrene sphere of mass {mm}·10⁻¹⁵ kg is released between two horizontal plates a distance d = {d} cm apart. The sphere is positively charged because it lost some electrons through friction. When the voltage between the plates is set to {V} V, the sphere is seen hovering in the microscope at the side. Taking g = {g} m/s² and neglecting the effect of the air, answer the following questions.",
          "In einem Universitätslabor wird eine kleine Polystyrolkugel der Masse {mm}·10⁻¹⁵ kg zwischen zwei waagerechte Platten im Abstand d = {d} cm gebracht. Die Kugel ist positiv geladen, weil sie durch Reibung einige Elektronen verloren hat. Wird die Spannung zwischen den Platten auf {V} V eingestellt, sieht man die Kugel im seitlichen Mikroskop schweben. Nimm g = {g} m/s², vernachlässige den Einfluss der Luft und beantworte die folgenden Fragen.")),
      },
      { // k3 bulut odasında su damlacığı: kütle yarıçap ve yoğunluktan; fazla elektronlu
        vars: { g: 10, r: 1, d: { values: [1, 2] }, nn: { values: [2, 4, 5] }, V: "2500 * d / nn", mm: "4 * r ^ 3", qs: -1 },
        figure: (v, f) => {
          const x1 = 96, x2 = 290, yu = 50, gap = 100, yc = yu + gap / 2, fig = f.svg(390, 196);
          fig.add(f.rect(x1 - 10, 18, x2 - x1 + 20, 160, "thin"), levha(f, x1, x2, yu, gap, nf(f, v.V) + " V"),
            yk(f, 190, yc + 6, "−", 7), f.dimV(x2 + 34, yu, yu + gap, nf(f, v.d) + " cm", false, true), f.dashed(x2 + 4, yu, x2 + 38, yu), f.dashed(x2 + 4, yu + gap, x2 + 38, yu + gap));
          return fig;
        },
        text: X((w) => w("Bulut fiziği araştıran bir ekip, kapalı bir deney odasında aralarında d = {d} cm uzaklık bulunan iki yatay levha arasında yarıçapı {r} μm olan küresel bir su damlacığını inceliyor. Damlacık fazla elektron taşımaktadır ve levhalar arasındaki gerilim {V} V olduğunda askıda kalıyor. Suyun yoğunluğunu 1000 kg/m³, π = 3 ve g = {g} m/s² alıp havanın etkisini önemsemeyerek aşağıdaki soruları cevaplayınız.",
          "A team studying cloud physics observes a spherical water droplet of radius {r} μm between two horizontal plates a distance d = {d} cm apart inside a closed test chamber. The droplet carries excess electrons and hovers when the voltage between the plates is {V} V. Taking the density of water as 1000 kg/m³, π = 3 and g = {g} m/s², and neglecting the effect of the air, answer the following questions.",
          "Ein Team, das Wolkenphysik erforscht, beobachtet in einer geschlossenen Versuchskammer zwischen zwei waagerechten Platten im Abstand d = {d} cm ein kugelförmiges Wassertröpfchen mit dem Radius {r} μm. Das Tröpfchen trägt überschüssige Elektronen und schwebt, wenn zwischen den Platten die Spannung {V} V anliegt. Nimm die Dichte von Wasser zu 1000 kg/m³, π = 3 und g = {g} m/s², vernachlässige den Einfluss der Luft und beantworte die folgenden Fragen.")),
      },
      { // k4 Ay'daki araştırma istasyonu: g = 1,6 m/s², toz tanesi fazla elektronlu, levhalar ayaklı sehpada
        vars: { g: 1.6, V: { values: [400, 500] }, d: 1, nn: { values: [2, 3, 4] }, mm: "0.016 * nn * V / (g * d)", r: 0, qs: -1 },
        figure: (v, f) => {
          const x1 = 96, x2 = 300, yu = 40, gap = 100, fig = f.svg(390, 196);
          fig.add(levha(f, x1, x2, yu, gap, nf(f, v.V) + " V"), f.line(x1 + 20, yu + gap + 6, x1 + 20, 182, "ln thick"), f.line(x2 - 20, yu + gap + 6, x2 - 20, 182, "ln thick"), f.zemin("plain", 20, 370, 182),
            yk(f, 230, yu + 44, "−", 7), f.dimV(x2 + 34, yu, yu + gap, nf(f, v.d) + " cm", false, true), f.dashed(x2 + 4, yu, x2 + 38, yu), f.dashed(x2 + 4, yu + gap, x2 + 38, yu + gap));
          return fig;
        },
        text: X((w) => w("Ay'daki bir araştırma istasyonunda (g = {g} m/s²), Ay tozunun elektriksel davranışı inceleniyor. Kütlesi {mm}·10⁻¹⁵ kg olan ve fazla elektron taşıyan bir toz tanesi, aralarında d = {d} cm uzaklık bulunan iki yatay levha arasında, levhalara {V} V gerilim uygulandığında askıda kalıyor. Ortam vakum olduğundan başka etki yoktur. Aşağıdaki soruları cevaplayınız.",
          "At a research station on the Moon (g = {g} m/s²) the electrical behaviour of lunar dust is being studied. A dust grain of mass {mm}·10⁻¹⁵ kg carrying excess electrons hovers between two horizontal plates a distance d = {d} cm apart when a voltage of {V} V is applied to the plates. The surroundings are a vacuum, so there are no other effects. Answer the following questions.",
          "In einer Forschungsstation auf dem Mond (g = {g} m/s²) wird das elektrische Verhalten von Mondstaub untersucht. Ein Staubkorn der Masse {mm}·10⁻¹⁵ kg mit überschüssigen Elektronen schwebt zwischen zwei waagerechten Platten im Abstand d = {d} cm, wenn an die Platten eine Spannung von {V} V angelegt wird. Die Umgebung ist ein Vakuum, es gibt also keine weiteren Einflüsse. Beantworte die folgenden Fragen.")),
      },
      { // k5 elektrostatik püskürtücüden çıkan sis damlacığı, elektron eksikliği (pozitif); meme levhaların solunda
        vars: { g: 10, V: { values: [1000, 1200] }, d: 2, nn: { values: [3, 5, 6] }, mm: "0.0016 * nn * V / d", r: 0, qs: 1 },
        figure: (v, f) => {
          const x1 = 96, x2 = 300, yu = 34, gap = 120, yc = yu + gap / 2, fig = f.svg(390, 172);
          fig.add(levha(f, x1, x2, yu, gap, nf(f, v.V) + " V"), f.rect(x2 + 8, yc - 8, 40, 16, "obj"), f.poly([[x2 + 8, yc - 4], [x2 + 8, yc + 4], [x2 - 2, yc]], "obj"), f.rect(x2 + 48, yc - 18, 26, 36, "obj"),
            yk(f, 200, yc - 10, "+", 7), f.dimV(x1 + 22, yu, yu + gap, nf(f, v.d) + " cm", false, true));
          return fig;
        },
        text: X((w) => w("Elektrostatik tarım ilaçlaması üzerine çalışan bir ekip, bir püskürtücü memeden çıkan ve elektron kaybederek pozitif yüklenen sis damlacıklarını inceliyor. Kütlesi {mm}·10⁻¹⁵ kg olan bir damlacık, aralarında d = {d} cm uzaklık bulunan iki yatay levha arasında, levhalara {V} V gerilim uygulandığında askıda kalıyor. g = {g} m/s² alarak ve havanın etkisini önemsemeyerek aşağıdaki soruları cevaplayınız.",
          "A team working on electrostatic crop spraying studies mist droplets that leave a spray nozzle and become positively charged by losing electrons. A droplet of mass {mm}·10⁻¹⁵ kg hovers between two horizontal plates a distance d = {d} cm apart when a voltage of {V} V is applied to the plates. Taking g = {g} m/s² and neglecting the effect of the air, answer the following questions.",
          "Ein Team, das an elektrostatischem Pflanzenschutz-Sprühen arbeitet, untersucht Nebeltröpfchen, die eine Sprühdüse verlassen und durch Elektronenverlust positiv geladen werden. Ein Tröpfchen der Masse {mm}·10⁻¹⁵ kg schwebt zwischen zwei waagerechten Platten im Abstand d = {d} cm, wenn an die Platten eine Spannung von {V} V angelegt wird. Nimm g = {g} m/s², vernachlässige den Einfluss der Luft und beantworte die folgenden Fragen.")),
      },
    ],
  });

  // ================= 3) levhalar arasına dik giren yüklü parçacığın sapması =================
  // levhalar yatay; parçacık sol uçtan, levhaların tam ortasından v₀ ile girer. sapmaFig: ortak çizim (kaynak kurguya özel eklenir)
  const sapmaFig = (f, v, x1, yc, s) => {
    const x2 = x1 + v.L * s, h = v.d * s / 2, ust = v.us > 0 ? "+" : "−", alt = v.us > 0 ? "−" : "+";
    let g = f.rect(x1, yc - h - 6, x2 - x1, 6, "obj") + f.rect(x1, yc + h, x2 - x1, 6, "obj");
    for (let i = 0; i < 5; i++) { const x = x1 + (x2 - x1) * (i + 0.5) / 5; g += f.text(x, yc - h - 16, ust, { size: 13 }) + f.text(x, yc + h + 17, alt, { size: 13 }); }
    return g + f.dot(x1 - 40, yc, 4) + f.arrow(x1 - 34, yc, x1 - 4, yc, "acc", 8) + f.text(x1 - 20, yc - 12, "v₀", { cls: "b", halo: true }) +
      f.dimH(x1, x2, yc + h + 40, nf(f, v.L) + " cm", true, true) + f.dimV(x2 + 18, yc - h, yc + h, nf(f, v.d) + " cm", false, true);
  };
  const SA = "100 * q * V / (d * m)", ST = "L / (100 * v0)", SY = "500 * " + SA + " * (" + ST + ") ^ 2", SV = SA + " * " + ST + " / 10 ^ 5";
  QB.add({
    id: "yazili-elektrostatik-levha-sapma", subject: "fizik", topic: "elektrostatik", grade: 11, level: 3,
    aile: "aile51-elektrostatik-sapma", type: "yazili", skills: ["hesap", "gerekce"],
    parts: [
      { kind: "number", points: 2, unit: "ns", answer: ST + " * 10 ^ 9", decimals: 2,
        text: L3("Parçacığın levhalar arasında kaldığı süreyi bulunuz.", "Find the time the particle spends between the plates.", "Bestimme die Zeit, die das Teilchen zwischen den Platten verbringt."),
        partial: [{ points: 1, text: L3("Levhalara paralel doğrultuda hızın değişmediğini kullanır: t = L / v₀.", "Uses that the velocity parallel to the plates does not change: t = L / v₀.", "Nutzt, dass sich die Geschwindigkeit parallel zu den Platten nicht ändert: t = L / v₀.") }],
        solution: L3("{if:U0 > 0|Önce hızlandırıcı gerilimden: q·U₀ = ½·m·v₀² → v₀ = √(2·q·U₀ / m) = {=v0/10^7:3}·10⁷ m/s. |}Levhalara paralel ivme yoktur: t = L / v₀ = {=L/100:2} m / ({=v0/10^6:3}·10⁶ m/s) = {=" + ST + " * 10 ^ 9:2}·10⁻⁹ s = {=" + ST + " * 10 ^ 9:2} ns.", "{if:U0 > 0|First from the accelerating voltage: q·U₀ = ½·m·v₀² → v₀ = √(2·q·U₀ / m) = {=v0/10^7:3}·10⁷ m/s. |}There is no acceleration parallel to the plates: t = L / v₀ = {=L/100:2} m / ({=v0/10^6:3}·10⁶ m/s) = {=" + ST + " * 10 ^ 9:2}·10⁻⁹ s = {=" + ST + " * 10 ^ 9:2} ns.", "{if:U0 > 0|Zuerst aus der Beschleunigungsspannung: q·U₀ = ½·m·v₀² → v₀ = √(2·q·U₀ / m) = {=v0/10^7:3}·10⁷ m/s. |}Parallel zu den Platten gibt es keine Beschleunigung: t = L / v₀ = {=L/100:2} m / ({=v0/10^6:3}·10⁶ m/s) = {=" + ST + " * 10 ^ 9:2}·10⁻⁹ s = {=" + ST + " * 10 ^ 9:2} ns.") },
      { kind: "number", points: 3, unit: "mm", answer: SY, decimals: 2,
        text: L3("Parçacığın levhalar arasından çıkarken giriş doğrultusundan ne kadar saptığını (dik sapma miktarını) bulunuz.", "Find how far the particle has been deflected from its entry line (the perpendicular deflection) when it leaves the plates.", "Bestimme, wie weit das Teilchen beim Verlassen der Platten von seiner Eintrittslinie abgelenkt ist (senkrechte Ablenkung)."),
        partial: [{ points: 1, text: L3("Levhalara dik ivmeyi bulur: a = q·E / m, E = V / d.", "Finds the acceleration perpendicular to the plates: a = q·E / m, E = V / d.", "Bestimmt die Beschleunigung senkrecht zu den Platten: a = q·E / m, E = U / d.") }, { points: 1, text: L3("Dik doğrultuda ilk hızın sıfır olduğunu kullanarak y = ½·a·t² yazar.", "Uses that the initial perpendicular velocity is zero and writes y = ½·a·t².", "Nutzt, dass die Anfangsgeschwindigkeit senkrecht null ist, und schreibt y = ½·a·t².") }],
        solution: L3("E = V / d = {V} / {=d/100:2} = {=V*100/d:0} N/C; a = q·E / m = {=" + SA + " / 10 ^ 12:2}·10¹² m/s²; y = ½·a·t² = ½·{=" + SA + " / 10 ^ 12:2}·10¹² · ({=" + ST + " * 10 ^ 9:2}·10⁻⁹)² = {=" + SY + ":2} mm.", "E = V / d = {V} / {=d/100:2} = {=V*100/d:0} N/C; a = q·E / m = {=" + SA + " / 10 ^ 12:2}·10¹² m/s²; y = ½·a·t² = ½·{=" + SA + " / 10 ^ 12:2}·10¹² · ({=" + ST + " * 10 ^ 9:2}·10⁻⁹)² = {=" + SY + ":2} mm.", "E = U / d = {V} / {=d/100:2} = {=V*100/d:0} N/C; a = q·E / m = {=" + SA + " / 10 ^ 12:2}·10¹² m/s²; y = ½·a·t² = ½·{=" + SA + " / 10 ^ 12:2}·10¹² · ({=" + ST + " * 10 ^ 9:2}·10⁻⁹)² = {=" + SY + ":2} mm.") },
      { kind: "number", points: 3, unit: "× 10⁵ m/s", answer: SV, decimals: 2,
        text: L3("Parçacığın levhalardan çıkarken levhalara dik hız bileşeninin büyüklüğünü bulunuz.", "Find the magnitude of the velocity component perpendicular to the plates as the particle leaves them.", "Bestimme den Betrag der Geschwindigkeitskomponente senkrecht zu den Platten beim Verlassen der Platten."),
        partial: [{ points: 1, text: L3("Dik hızın düzgün hızlanan harekete göre değiştiğini yazar: v_y = a·t.", "Writes that the perpendicular velocity changes as in uniformly accelerated motion: v_y = a·t.", "Schreibt, dass sich die senkrechte Geschwindigkeit gleichmäßig beschleunigt ändert: v_y = a·t.") }],
        solution: L3("v_y = a·t = {=" + SA + " / 10 ^ 12:2}·10¹² · {=" + ST + " * 10 ^ 9:2}·10⁻⁹ = {=" + SV + ":2}·10⁵ m/s.", "v_y = a·t = {=" + SA + " / 10 ^ 12:2}·10¹² · {=" + ST + " * 10 ^ 9:2}·10⁻⁹ = {=" + SV + ":2}·10⁵ m/s.", "v_y = a·t = {=" + SA + " / 10 ^ 12:2}·10¹² · {=" + ST + " * 10 ^ 9:2}·10⁻⁹ = {=" + SV + ":2}·10⁵ m/s.") },
      { kind: "text",
        text: L3("Parçacık levhalar arasında hangi yöne sapar ve levhalara çarpmadan çıkabilir mi? Gerekçelendiriniz. Giriş hızı iki katına çıkarılsaydı sapma miktarı ne olurdu?", "In which direction is the particle deflected between the plates, and can it leave without hitting a plate? Give reasons. What would the deflection be if the entry speed were doubled?", "In welche Richtung wird das Teilchen zwischen den Platten abgelenkt, und kann es sie verlassen, ohne eine Platte zu treffen? Begründe. Wie groß wäre die Ablenkung bei doppelter Eintrittsgeschwindigkeit?"),
        model: L3("Parçacık {if:qs > 0|pozitif|negatif} yüklüdür ve {if:us > 0|üst|alt} levha pozitiftir; kuvvet {if:qs * us < 0|üst|alt} levhaya doğrudur, parçacık {if:qs * us < 0|yukarı|aşağı} sapar. Levhaların tam ortasından girdiği için çarpması için d/2 = {=5*d:1} mm sapması gerekir; sapma {=" + SY + ":2} mm < {=5*d:1} mm olduğundan levhalara çarpmadan çıkar. Giriş hızı iki katına çıkarsa levhalar arasındaki süre yarıya iner; y = ½·a·t² olduğundan sapma dörtte bire, {=" + SY + "/4:2} mm'ye iner.", "The particle is {if:qs > 0|positively|negatively} charged and the {if:us > 0|upper|lower} plate is positive; the force points towards the {if:qs * us < 0|upper|lower} plate, so the particle is deflected {if:qs * us < 0|upwards|downwards}. Since it enters exactly midway between the plates, it would have to be deflected by d/2 = {=5*d:1} mm to hit one; the deflection is {=" + SY + ":2} mm < {=5*d:1} mm, so it leaves without hitting a plate. If the entry speed is doubled, the time between the plates is halved; since y = ½·a·t², the deflection drops to a quarter, {=" + SY + "/4:2} mm.", "Das Teilchen ist {if:qs > 0|positiv|negativ} geladen, und die {if:us > 0|obere|untere} Platte ist positiv; die Kraft zeigt zur {if:qs * us < 0|oberen|unteren} Platte, das Teilchen wird nach {if:qs * us < 0|oben|unten} abgelenkt. Da es genau in der Mitte zwischen den Platten eintritt, müsste es um d/2 = {=5*d:1} mm abgelenkt werden, um eine Platte zu treffen; die Ablenkung beträgt {=" + SY + ":2} mm < {=5*d:1} mm, es verlässt die Platten also ohne Aufprall. Bei doppelter Eintrittsgeschwindigkeit halbiert sich die Zeit zwischen den Platten; wegen y = ½·a·t² sinkt die Ablenkung auf ein Viertel, {=" + SY + "/4:2} mm."),
        rubric: [
          { points: 1, text: L3("Yükün işareti ve levhaların kutbuna göre sapma yönünü doğru belirler.", "Determines the direction of deflection correctly from the sign of the charge and the polarity of the plates.", "Bestimmt die Ablenkrichtung richtig aus dem Vorzeichen der Ladung und der Polung der Platten.") },
          { points: 1, text: L3("Sapmayı d/2 ile karşılaştırarak parçacığın çarpmadan çıktığını gösterir.", "Shows that the particle leaves without hitting by comparing the deflection with d/2.", "Zeigt durch Vergleich der Ablenkung mit d/2, dass das Teilchen ohne Aufprall austritt.") },
          { points: 1, text: L3("Hız iki katına çıkınca sapmanın dörtte bire indiğini t² ilişkisiyle gerekçelendirir.", "Justifies with the t² relation that the deflection becomes a quarter when the speed doubles.", "Begründet mit der t²-Beziehung, dass die Ablenkung bei doppelter Geschwindigkeit auf ein Viertel sinkt.") },
        ] },
    ],
    scenarios: [
      { // k1 osiloskop tüpü: elektron, üst levha pozitif, yukarı sapar; ekran sağda
        vars: { q: "1.6 / 10 ^ 19", m: "9.1 / 10 ^ 31", vm: { values: [2, 2.5, 3] }, v0: "vm * 10 ^ 7", U0: 0, L: { values: [4, 5] }, d: 2, V: { values: [100, 150] }, qs: -1, us: 1 },
        figure: (v, f) => {
          const s = 30, x1 = 80, yc = 80, x2 = x1 + v.L * s, fig = f.svg(380, 172);
          fig.add(sapmaFig(f, v, x1, yc, s), f.rect(8, yc - 12, 26, 24, "obj"), f.rect(x2 + 66, yc - 60, 8, 120, "obj"));
          return fig;
        },
        text: X((w) => w("Bir osiloskop tüpünde elektron tabancasından çıkan elektronlar, vakumda v₀ = {vm}·10⁷ m/s hızla, uzunluğu L = {L} cm olan iki yatay saptırıcı levhanın tam ortasından levhalara paralel giriyor. Levhalar arası uzaklık d = {d} cm, levhalar arasındaki gerilim {V} V'tur ve üst levha pozitiftir. Elektronun yükü 1,6·10⁻¹⁹ C, kütlesi {=m*10^31:1}·10⁻³¹ kg'dır; yer çekimini önemsemeyerek aşağıdaki soruları cevaplayınız.",
          "In an oscilloscope tube, electrons leaving the electron gun enter in vacuum with speed v₀ = {vm}·10⁷ m/s, parallel to the plates and exactly midway between two horizontal deflecting plates of length L = {L} cm. The plate separation is d = {d} cm, the voltage between the plates is {V} V and the upper plate is positive. The charge of the electron is 1.6·10⁻¹⁹ C and its mass is {=m*10^31:1}·10⁻³¹ kg; neglecting gravity, answer the following questions.",
          "In einer Oszilloskopröhre treten Elektronen aus der Elektronenkanone im Vakuum mit v₀ = {vm}·10⁷ m/s parallel zu den Platten genau in der Mitte zwischen zwei waagerechte Ablenkplatten der Länge L = {L} cm ein. Der Plattenabstand ist d = {d} cm, die Spannung zwischen den Platten {V} V, und die obere Platte ist positiv. Die Ladung des Elektrons ist 1,6·10⁻¹⁹ C, seine Masse {=m*10^31:1}·10⁻³¹ kg; vernachlässige die Schwerkraft und beantworte die folgenden Fragen.")),
      },
      { // k2 elektron önce U₀ ile hızlandırılıyor, sonra alt levha pozitif olan levhalara giriyor (aşağı sapar)
        vars: { q: "1.6 / 10 ^ 19", m: "9.1 / 10 ^ 31", U0: { values: [1000, 1500, 2000] }, v0: "sqrt(2 * q * U0 / m)", L: 6, d: 2, V: { values: [100, 200] }, qs: -1, us: -1 },
        figure: (v, f) => {
          const s = 30, x1 = 130, yc = 80, fig = f.svg(380, 172);
          fig.add(sapmaFig(f, v, x1, yc, s), f.rect(8, yc - 12, 22, 24, "obj"), f.line(46, yc - 34, 46, yc + 34, "ln thick"), f.line(76, yc - 34, 76, yc - 5, "ln thick"), f.line(76, yc + 5, 76, yc + 34, "ln thick"),
            f.text(46, yc - 46, "−", { size: 13 }), f.text(76, yc - 46, "+", { size: 13 }), lg(f, 61, yc + 48, "U₀", "middle"));
          return fig;
        },
        text: X((w) => w("Durgun hâlden harekete başlayan elektronlar, vakumda önce aralarındaki gerilim U₀ = {U0} V olan iki levha arasında hızlandırılıyor. Elektronlar daha sonra uzunluğu L = {L} cm, aralarındaki uzaklık d = {d} cm olan iki yatay levhanın tam ortasından levhalara paralel giriyor. Bu levhalar arasındaki gerilim {V} V'tur ve alt levha pozitiftir. Elektronun yükü 1,6·10⁻¹⁹ C, kütlesi {=m*10^31:1}·10⁻³¹ kg'dır; yer çekimini önemsemeyerek aşağıdaki soruları cevaplayınız.",
          "Electrons starting from rest are first accelerated in vacuum between two plates with a voltage of U₀ = {U0} V between them. The electrons then enter, parallel to the plates and exactly midway, between two horizontal plates of length L = {L} cm and separation d = {d} cm. The voltage between these plates is {V} V and the lower plate is positive. The charge of the electron is 1.6·10⁻¹⁹ C and its mass is {=m*10^31:1}·10⁻³¹ kg; neglecting gravity, answer the following questions.",
          "Aus der Ruhe startende Elektronen werden im Vakuum zunächst zwischen zwei Platten mit der Spannung U₀ = {U0} V beschleunigt. Danach treten sie parallel zu den Platten genau in der Mitte zwischen zwei waagerechte Platten der Länge L = {L} cm und mit dem Abstand d = {d} cm ein. Zwischen diesen Platten liegt die Spannung {V} V, und die untere Platte ist positiv. Die Ladung des Elektrons ist 1,6·10⁻¹⁹ C, seine Masse {=m*10^31:1}·10⁻³¹ kg; vernachlässige die Schwerkraft und beantworte die folgenden Fragen.")),
      },
      { // k3 hızlandırıcıdan gelen proton demeti, üst levha pozitif, aşağı sapar; demet borusu solda
        vars: { q: "1.6 / 10 ^ 19", m: "1.67 / 10 ^ 27", vm: { values: [1, 1.5, 2] }, v0: "vm * 10 ^ 6", U0: 0, L: 5, d: 2, V: { values: [500, 1000] }, qs: 1, us: 1 },
        figure: (v, f) => {
          const s = 34, x1 = 110, yc = 80, fig = f.svg(380, 176);
          fig.add(sapmaFig(f, v, x1, yc, s), f.line(4, yc - 14, 60, yc - 14, "ln thick"), f.line(4, yc + 14, 60, yc + 14, "ln thick"));
          return fig;
        },
        text: X((w) => w("Bir hızlandırıcı laboratuvarında vakum borusundan çıkan protonlar, v₀ = {vm}·10⁶ m/s hızla, uzunluğu L = {L} cm olan iki yatay levhanın tam ortasından levhalara paralel giriyor. Levhalar arası uzaklık d = {d} cm, gerilim {V} V'tur ve üst levha pozitiftir. Protonun yükü 1,6·10⁻¹⁹ C, kütlesi {=m*10^27:2}·10⁻²⁷ kg'dır; yer çekimini önemsemeyerek aşağıdaki soruları cevaplayınız.",
          "In an accelerator laboratory, protons leaving a vacuum pipe enter with speed v₀ = {vm}·10⁶ m/s, parallel to the plates and exactly midway between two horizontal plates of length L = {L} cm. The plate separation is d = {d} cm, the voltage is {V} V and the upper plate is positive. The charge of the proton is 1.6·10⁻¹⁹ C and its mass is {=m*10^27:2}·10⁻²⁷ kg; neglecting gravity, answer the following questions.",
          "In einem Beschleunigerlabor treten Protonen aus einem Vakuumrohr mit v₀ = {vm}·10⁶ m/s parallel zu den Platten genau in der Mitte zwischen zwei waagerechte Platten der Länge L = {L} cm ein. Der Plattenabstand ist d = {d} cm, die Spannung {V} V, und die obere Platte ist positiv. Die Ladung des Protons ist 1,6·10⁻¹⁹ C, seine Masse {=m*10^27:2}·10⁻²⁷ kg; vernachlässige die Schwerkraft und beantworte die folgenden Fragen.")),
      },
      { // k4 kurşun blok içindeki radyoaktif kaynaktan alfa parçacığı, alt levha pozitif, yukarı sapar
        vars: { q: "3.2 / 10 ^ 19", m: "6.64 / 10 ^ 27", vm: { values: [4, 5] }, v0: "vm * 10 ^ 6", U0: 0, L: 10, d: 1, V: { values: [1500, 2000] }, qs: 1, us: -1 },
        figure: (v, f) => {
          const s = 22, x1 = 100, yc = 74, fig = f.svg(380, 156);
          fig.add(sapmaFig(f, v, x1, yc, s), f.rect(6, yc - 26, 44, 20, "obj"), f.rect(6, yc + 6, 44, 20, "obj"), f.rect(6, yc - 6, 14, 12, "obj"));
          return fig;
        },
        text: X((w) => w("Vakumlu bir deney odasında, kurşun blok içindeki radyoaktif bir kaynaktan dar bir yarıktan çıkan alfa parçacıkları v₀ = {vm}·10⁶ m/s hızla, uzunluğu L = {L} cm olan iki yatay levhanın tam ortasından levhalara paralel giriyor. Levhalar arası uzaklık d = {d} cm, gerilim {V} V'tur ve alt levha pozitiftir. Alfa parçacığının yükü 3,2·10⁻¹⁹ C, kütlesi {=m*10^27:2}·10⁻²⁷ kg'dır; yer çekimini önemsemeyerek aşağıdaki soruları cevaplayınız.",
          "In a vacuum chamber, alpha particles from a radioactive source inside a lead block leave through a narrow slit and enter with speed v₀ = {vm}·10⁶ m/s, parallel to the plates and exactly midway between two horizontal plates of length L = {L} cm. The plate separation is d = {d} cm, the voltage is {V} V and the lower plate is positive. The charge of the alpha particle is 3.2·10⁻¹⁹ C and its mass is {=m*10^27:2}·10⁻²⁷ kg; neglecting gravity, answer the following questions.",
          "In einer Vakuumkammer treten Alphateilchen aus einer radioaktiven Quelle in einem Bleiblock durch einen schmalen Spalt aus und gelangen mit v₀ = {vm}·10⁶ m/s parallel zu den Platten genau in die Mitte zwischen zwei waagerechte Platten der Länge L = {L} cm. Der Plattenabstand ist d = {d} cm, die Spannung {V} V, und die untere Platte ist positiv. Die Ladung des Alphateilchens ist 3,2·10⁻¹⁹ C, seine Masse {=m*10^27:2}·10⁻²⁷ kg; vernachlässige die Schwerkraft und beantworte die folgenden Fragen.")),
      },
      { // k5 kütle spektrometresinde Li⁺ iyonu, alt levha pozitif, yukarı sapar; levhaların sonrasında dedektör
        vars: { q: "1.6 / 10 ^ 19", m: "1.16 / 10 ^ 26", vm: { values: [3, 4] }, v0: "vm * 10 ^ 5", U0: 0, L: 4, d: 1, V: { values: [200, 300] }, qs: 1, us: -1 },
        figure: (v, f) => {
          const s = 40, x1 = 100, yc = 74, x2 = x1 + v.L * s, fig = f.svg(380, 166);
          fig.add(sapmaFig(f, v, x1, yc, s), f.rect(8, yc - 16, 34, 32, "obj"), f.rect(x2 + 82, yc - 40, 16, 80, "obj"));
          return fig;
        },
        text: X((w) => w("Bir kütle spektrometresinin iyon kaynağından çıkan lityum iyonları (Li⁺), vakumda v₀ = {vm}·10⁵ m/s hızla, uzunluğu L = {L} cm olan iki yatay levhanın tam ortasından levhalara paralel giriyor; iyonlar levhalardan sonra bir dedektöre ulaşıyor. Levhalar arası uzaklık d = {d} cm, gerilim {V} V'tur ve alt levha pozitiftir. İyonun yükü 1,6·10⁻¹⁹ C, kütlesi {=m*10^26:2}·10⁻²⁶ kg'dır; yer çekimini önemsemeyerek aşağıdaki soruları cevaplayınız.",
          "Lithium ions (Li⁺) leaving the ion source of a mass spectrometer enter in vacuum with speed v₀ = {vm}·10⁵ m/s, parallel to the plates and exactly midway between two horizontal plates of length L = {L} cm; after the plates the ions reach a detector. The plate separation is d = {d} cm, the voltage is {V} V and the lower plate is positive. The charge of the ion is 1.6·10⁻¹⁹ C and its mass is {=m*10^26:2}·10⁻²⁶ kg; neglecting gravity, answer the following questions.",
          "Lithiumionen (Li⁺) aus der Ionenquelle eines Massenspektrometers treten im Vakuum mit v₀ = {vm}·10⁵ m/s parallel zu den Platten genau in der Mitte zwischen zwei waagerechte Platten der Länge L = {L} cm ein; hinter den Platten erreichen sie einen Detektor. Der Plattenabstand ist d = {d} cm, die Spannung {V} V, und die untere Platte ist positiv. Die Ladung des Ions ist 1,6·10⁻¹⁹ C, seine Masse {=m*10^26:2}·10⁻²⁶ kg; vernachlässige die Schwerkraft und beantworte die folgenden Fragen.")),
      },
    ],
  });

  // ================= 4) düşey düzgün alanda yüklü küçük cisim: ağırlık + elektriksel kuvvet =================
  // duseyFig: yatay levhalar (s px/cm), kutup işaretleri, cisim ve h ölçüsü; md = +1 aşağı, −1 yukarı hareket
  const duseyFig = (f, v, s) => {
    const x1 = 110, x2 = 300, yu = 34, yl = yu + v.d * s, xb = 210, y0 = v.md > 0 ? v.d - v.h : v.h, yb = yu + y0 * s;
    const ust = v.us > 0 ? "+" : "−", alt = v.us > 0 ? "−" : "+";
    let g = levha(f, x1, x2, yu, v.d * s, nf(f, v.V) + " kV");
    for (let i = 0; i < 5; i++) { const x = x1 + (x2 - x1) * (i + 0.5) / 5; g += f.text(x, yu - 16, ust, { size: 13 }) + f.text(x, yl + 17, alt, { size: 13 }); }
    const yh = v.md > 0 ? yl : yu;
    return g + yk(f, xb, yb, v.qs > 0 ? "+" : "−", 8) + f.dimV(x2 + 18, yu, yl, nf(f, v.d) + " cm", false, true) +
      f.dimV(xb - 46, yb, yh, nf(f, v.h) + " cm", true, true) + f.dashed(xb - 52, yb, xb - 12, yb);
  };
  const DF = "0.1 * q * V / d", DE = "100 * q * V / (d * m)";
  QB.add({
    id: "yazili-elektrostatik-dusey-alan-ivme", subject: "fizik", topic: "elektrostatik", grade: 11, level: 3,
    aile: "aile51-elektrostatik-dusey", type: "yazili", skills: ["hesap", "gerekce"],
    parts: [
      { kind: "number", points: 2, unit: "mN", answer: DF, decimals: 3,
        text: L3("Cisme etki eden elektriksel kuvvetin büyüklüğünü bulunuz.", "Find the magnitude of the electric force on the object.", "Bestimme den Betrag der elektrischen Kraft auf den Körper."),
        partial: [{ points: 1, text: L3("Levhalar arasındaki alanı bulur: E = V / d.", "Finds the field between the plates: E = V / d.", "Bestimmt das Feld zwischen den Platten: E = U / d.") }],
        solution: L3("E = V / d = {V}·10³ V / {=d/100:2} m = {=1000*V/d*100:0} N/C; F = q·E = {q}·10⁻⁹ C · {=1000*V/d*100:0} N/C = {=" + DF + ":3}·10⁻³ N = {=" + DF + ":3} mN.", "E = V / d = {V}·10³ V / {=d/100:2} m = {=1000*V/d*100:0} N/C; F = q·E = {q}·10⁻⁹ C · {=1000*V/d*100:0} N/C = {=" + DF + ":3}·10⁻³ N = {=" + DF + ":3} mN.", "E = U / d = {V}·10³ V / {=d/100:2} m = {=1000*V/d*100:0} N/C; F = q·E = {q}·10⁻⁹ C · {=1000*V/d*100:0} N/C = {=" + DF + ":3}·10⁻³ N = {=" + DF + ":3} mN.") },
      { kind: "number", points: 3, unit: "m/s²", answer: "abs(g + fy * " + DE + ")", decimals: 2,
        text: L3("Cismin levhalar arasındaki ivmesinin büyüklüğünü bulunuz.", "Find the magnitude of the acceleration of the object between the plates.", "Bestimme den Betrag der Beschleunigung des Körpers zwischen den Platten."),
        partial: [{ points: 1, text: L3("Ağırlığı ve elektriksel kuvvetin yönünü doğru belirler.", "Determines the weight and the direction of the electric force correctly.", "Bestimmt die Gewichtskraft und die Richtung der elektrischen Kraft richtig.") }, { points: 1, text: L3("Net kuvveti yazar: F_net = m·g {if:fy > 0|+|−} q·E.", "Writes the net force: F_net = m·g {if:fy > 0|+|−} q·E.", "Schreibt die Gesamtkraft: F_ges = m·g {if:fy > 0|+|−} q·E.") }],
        solution: L3("G = m·g = {m}·10⁻⁶ kg · {g} = {=m*g/1000:3} mN, elektriksel kuvvet {if:fy > 0|aşağı|yukarı} yönlü {=" + DF + ":3} mN; a = |G {if:fy > 0|+|−} F| / m = {=abs(m*g/1000 + fy * " + DF + "):3}·10⁻³ N / ({m}·10⁻⁶ kg) = {=abs(g + fy * " + DE + "):2} m/s² ({if:g + fy * " + DE + " > 0|aşağı|yukarı} yönlü).", "W = m·g = {m}·10⁻⁶ kg · {g} = {=m*g/1000:3} mN, electric force {if:fy > 0|downwards|upwards} {=" + DF + ":3} mN; a = |W {if:fy > 0|+|−} F| / m = {=abs(m*g/1000 + fy * " + DF + "):3}·10⁻³ N / ({m}·10⁻⁶ kg) = {=abs(g + fy * " + DE + "):2} m/s² ({if:g + fy * " + DE + " > 0|downwards|upwards}).", "G = m·g = {m}·10⁻⁶ kg · {g} = {=m*g/1000:3} mN, elektrische Kraft nach {if:fy > 0|unten|oben} {=" + DF + ":3} mN; a = |G {if:fy > 0|+|−} F| / m = {=abs(m*g/1000 + fy * " + DF + "):3}·10⁻³ N / ({m}·10⁻⁶ kg) = {=abs(g + fy * " + DE + "):2} m/s² (nach {if:g + fy * " + DE + " > 0|unten|oben}).") },
      { kind: "number", points: 3, unit: "m/s", answer: "sqrt(u ^ 2 + 2 * md * (g + fy * " + DE + ") * h / 100)", decimals: 2,
        text: L3("Cismin {if:md > 0|alt|üst} levhaya ulaştığı andaki hızının büyüklüğünü bulunuz.", "Find the speed of the object at the moment it reaches the {if:md > 0|lower|upper} plate.", "Bestimme den Betrag der Geschwindigkeit des Körpers in dem Moment, in dem er die {if:md > 0|untere|obere} Platte erreicht."),
        partial: [{ points: 1, text: L3("İvmenin hız ile aynı ya da zıt yönlü olduğunu dikkate alarak v² = v₀² ± 2·a·h yazar.", "Writes v² = v₀² ± 2·a·h, taking into account whether the acceleration is along or against the velocity.", "Schreibt v² = v₀² ± 2·a·h und berücksichtigt, ob die Beschleunigung in oder gegen die Bewegungsrichtung zeigt.") }],
        solution: L3("İvme hareket {if:md * (g + fy * " + DE + ") < 0|yönüne zıt|yönünde} olduğundan v² = {u}² {if:md * (g + fy * " + DE + ") < 0|−|+} 2·{=abs(g + fy * " + DE + "):2}·{=h/100:2} → v = {=sqrt(u ^ 2 + 2 * md * (g + fy * " + DE + ") * h / 100):2} m/s.", "Since the acceleration is {if:md * (g + fy * " + DE + ") < 0|against|along} the motion, v² = {u}² {if:md * (g + fy * " + DE + ") < 0|−|+} 2·{=abs(g + fy * " + DE + "):2}·{=h/100:2} → v = {=sqrt(u ^ 2 + 2 * md * (g + fy * " + DE + ") * h / 100):2} m/s.", "Da die Beschleunigung {if:md * (g + fy * " + DE + ") < 0|entgegen der|in} Bewegungsrichtung zeigt, gilt v² = {u}² {if:md * (g + fy * " + DE + ") < 0|−|+} 2·{=abs(g + fy * " + DE + "):2}·{=h/100:2} → v = {=sqrt(u ^ 2 + 2 * md * (g + fy * " + DE + ") * h / 100):2} m/s.") },
      { kind: "text",
        text: L3("Levhaların kutupları değiştirilmeden aralarındaki gerilim iki katına çıkarılsaydı cismin ivmesinin büyüklüğü ve yönü ne olurdu? Gerekçelendiriniz.", "If the voltage between the plates were doubled without changing their polarity, what would the magnitude and direction of the acceleration of the object be? Give reasons.", "Wie groß wäre die Beschleunigung des Körpers und in welche Richtung zeigte sie, wenn die Spannung zwischen den Platten ohne Änderung der Polung verdoppelt würde? Begründe."),
        model: L3("E = V / d olduğundan alan ve elektriksel kuvvet iki katına, 2·{=" + DF + ":3} = {=2*" + DF + ":3} mN'a çıkar; ağırlık değişmez. Elektriksel kuvvet {if:fy > 0|aşağı (ağırlıkla aynı)|yukarı (ağırlığa zıt)} yönlü olduğundan yeni ivme |g {if:fy > 0|+|−} 2·qE/m| = {=abs(g + 2 * fy * " + DE + "):2} m/s² olur ve {if:g + 2 * fy * " + DE + " > 0|aşağı|yukarı} yönlüdür{if:(g + fy * " + DE + ") * (g + 2 * fy * " + DE + ") < 0| (yönü tersine döner)|}.", "Since E = V / d, the field and the electric force double to 2·{=" + DF + ":3} = {=2*" + DF + ":3} mN; the weight does not change. The electric force points {if:fy > 0|downwards (along the weight)|upwards (against the weight)}, so the new acceleration is |g {if:fy > 0|+|−} 2·qE/m| = {=abs(g + 2 * fy * " + DE + "):2} m/s², directed {if:g + 2 * fy * " + DE + " > 0|downwards|upwards}{if:(g + fy * " + DE + ") * (g + 2 * fy * " + DE + ") < 0| (its direction reverses)|}.", "Wegen E = U / d verdoppeln sich Feld und elektrische Kraft auf 2·{=" + DF + ":3} = {=2*" + DF + ":3} mN; die Gewichtskraft bleibt gleich. Die elektrische Kraft zeigt nach {if:fy > 0|unten (wie die Gewichtskraft)|oben (gegen die Gewichtskraft)}, also ist die neue Beschleunigung |g {if:fy > 0|+|−} 2·qE/m| = {=abs(g + 2 * fy * " + DE + "):2} m/s² und zeigt nach {if:g + 2 * fy * " + DE + " > 0|unten|oben}{if:(g + fy * " + DE + ") * (g + 2 * fy * " + DE + ") < 0| (ihre Richtung kehrt sich um)|}."),
        rubric: [
          { points: 1, text: L3("Elektriksel kuvvetin iki katına çıktığını, ağırlığın değişmediğini belirtir.", "States that the electric force doubles while the weight stays the same.", "Nennt, dass sich die elektrische Kraft verdoppelt und die Gewichtskraft gleich bleibt.") },
          { points: 1, text: L3("Kuvvetleri yönleriyle birleştirerek yeni ivmeyi sayısıyla bulur.", "Combines the forces with their directions and finds the new acceleration with its value.", "Fasst die Kräfte mit ihren Richtungen zusammen und bestimmt die neue Beschleunigung mit Zahl.") },
          { points: 1, text: L3("Yeni ivmenin yönünü doğru belirtir.", "States the direction of the new acceleration correctly.", "Gibt die Richtung der neuen Beschleunigung richtig an.") },
        ] },
    ],
    scenarios: [
      { // k1 ipe asılı pozitif köpük boncuk, ip yakılınca durgun hâlden düşüyor; üst levha +, kuvvet aşağı
        vars: { g: 10, q: { values: [10, 20] }, m: { values: [50, 80] }, V: { values: [5, 6] }, d: 20, h: 15, u: 0, qs: 1, us: 1, fy: 1, md: 1 },
        figure: (v, f) => { const fig = f.svg(380, 252); fig.add(duseyFig(f, v, 9), f.line(210, 34, 210, 34 + (v.d - v.h) * 9 - 8, "thin")); return fig; },
        text: X((w) => w("Aralarında d = {d} cm uzaklık bulunan iki yatay metal levhaya {V} kV gerilim uygulanmıştır; üst levha pozitiftir. Kütlesi {m} mg, yükü +{q} nC olan küçük bir köpük boncuk, üst levhaya bağlı ince bir iplikle levhalar arasında asılıdır. İplik yakılınca boncuk durgun hâlden harekete başlayıp alt levhaya {h} cm yol alarak ulaşıyor. g = {g} m/s² alıp hava direncini önemsemeyerek aşağıdaki soruları cevaplayınız.",
          "A voltage of {V} kV is applied to two horizontal metal plates a distance d = {d} cm apart; the upper plate is positive. A small foam bead of mass {m} mg and charge +{q} nC hangs between the plates from a thin thread attached to the upper plate. When the thread is burnt, the bead starts from rest and reaches the lower plate after travelling {h} cm. Taking g = {g} m/s² and neglecting air resistance, answer the following questions.",
          "An zwei waagerechte Metallplatten im Abstand d = {d} cm liegt eine Spannung von {V} kV; die obere Platte ist positiv. Eine kleine Schaumstoffperle der Masse {m} mg mit der Ladung +{q} nC hängt an einem dünnen Faden, der an der oberen Platte befestigt ist, zwischen den Platten. Wird der Faden durchgebrannt, startet die Perle aus der Ruhe und erreicht die untere Platte nach {h} cm. Nimm g = {g} m/s², vernachlässige den Luftwiderstand und beantworte die folgenden Fragen.")),
      },
      { // k2 vakum kabında negatif köpük top serbest bırakılıyor; üst levha +, kuvvet yukarı ama ağırlıktan küçük (yavaş düşüş)
        vars: { g: 10, q: { values: [10, 15] }, m: { values: [80, 100] }, V: { values: [4, 5] }, d: 20, h: 18, u: 0, qs: -1, us: 1, fy: -1, md: 1 },
        figure: (v, f) => { const fig = f.svg(380, 252); fig.add(f.rect(100, 8, 208, 228, "thin"), duseyFig(f, v, 9)); return fig; },
        text: X((w) => w("Havası boşaltılmış bir kabın içinde, aralarında d = {d} cm uzaklık bulunan iki yatay levhaya {V} kV gerilim uygulanmıştır; üst levha pozitiftir. Kütlesi {m} mg, yükü −{q} nC olan, yüzeyi metal kaplı küçük bir köpük top, alt levhanın {h} cm yukarısından serbest bırakılıyor. g = {g} m/s² alarak aşağıdaki soruları cevaplayınız.",
          "Inside an evacuated container a voltage of {V} kV is applied to two horizontal plates a distance d = {d} cm apart; the upper plate is positive. A small metal-coated foam ball of mass {m} mg and charge −{q} nC is released {h} cm above the lower plate. Taking g = {g} m/s², answer the following questions.",
          "In einem luftleer gepumpten Gefäß liegt an zwei waagerechten Platten im Abstand d = {d} cm eine Spannung von {V} kV; die obere Platte ist positiv. Eine kleine metallbeschichtete Schaumstoffkugel der Masse {m} mg mit der Ladung −{q} nC wird {h} cm über der unteren Platte losgelassen. Nimm g = {g} m/s² und beantworte die folgenden Fragen.")),
      },
      { // k3 alt levha +, pozitif yüklü kâğıt top alttan yukarı kalkıyor (elektriksel kuvvet ağırlıktan büyük)
        vars: { g: 10, q: { values: [30, 40] }, m: { values: [50, 60] }, V: { values: [8, 10] }, d: 16, h: 14, u: 0, qs: 1, us: -1, fy: -1, md: -1 },
        figure: (v, f) => { const fig = f.svg(380, 220); fig.add(duseyFig(f, v, 10)); return fig; },
        text: X((w) => w("Bir fen şenliğinde aralarında d = {d} cm uzaklık bulunan iki yatay levhaya {V} kV gerilim uygulanmıştır; alt levha pozitiftir. Kütlesi {m} mg, yükü +{q} nC olan küçük bir alüminyum folyo top, alt levhanın hemen üstünde durgun hâldeyken bırakılıyor ve yukarı doğru {h} cm yol alarak üst levhaya ulaşıyor. g = {g} m/s² alıp hava direncini önemsemeyerek aşağıdaki soruları cevaplayınız.",
          "At a science fair a voltage of {V} kV is applied to two horizontal plates a distance d = {d} cm apart; the lower plate is positive. A small aluminium-foil ball of mass {m} mg and charge +{q} nC is released from rest just above the lower plate and travels {h} cm upwards until it reaches the upper plate. Taking g = {g} m/s² and neglecting air resistance, answer the following questions.",
          "Auf einer Wissenschaftsmesse liegt an zwei waagerechten Platten im Abstand d = {d} cm eine Spannung von {V} kV; die untere Platte ist positiv. Eine kleine Alufolienkugel der Masse {m} mg mit der Ladung +{q} nC wird knapp über der unteren Platte aus der Ruhe losgelassen und legt {h} cm nach oben zurück, bis sie die obere Platte erreicht. Nimm g = {g} m/s², vernachlässige den Luftwiderstand und beantworte die folgenden Fragen.")),
      },
      { // k4 alt levha +, negatif damlacık aşağı doğru u hızıyla püskürtülüyor; kuvvet aşağı
        vars: { g: 10, q: { values: [10, 20] }, m: { values: [60, 80] }, V: { values: [5, 6] }, d: 20, h: 12, u: { values: [1, 1.5] }, qs: -1, us: -1, fy: 1, md: 1 },
        figure: (v, f) => {
          const fig = f.svg(380, 252), yb = 34 + (v.d - v.h) * 9;
          fig.add(duseyFig(f, v, 9), f.arrow(232, yb - 12, 232, yb + 24, "acc", 8), f.text(244, yb + 14, "u", { a: "start", cls: "b", halo: true }));
          return fig;
        },
        text: X((w) => w("Aralarında d = {d} cm uzaklık bulunan iki yatay levhaya {V} kV gerilim uygulanmıştır; alt levha pozitiftir. Üst levhadaki küçük bir delikten geçen ince bir memeden, kütlesi {m} mg, yükü −{q} nC olan bir sıvı damlası alt levhanın {h} cm yukarısındaki noktadan düşey aşağı u = {u} m/s hızla geçiyor. g = {g} m/s² alıp hava direncini önemsemeyerek aşağıdaki soruları cevaplayınız.",
          "A voltage of {V} kV is applied to two horizontal plates a distance d = {d} cm apart; the lower plate is positive. A liquid drop of mass {m} mg and charge −{q} nC, coming from a thin nozzle through a small hole in the upper plate, passes a point {h} cm above the lower plate moving vertically downwards with speed u = {u} m/s. Taking g = {g} m/s² and neglecting air resistance, answer the following questions.",
          "An zwei waagerechte Platten im Abstand d = {d} cm liegt eine Spannung von {V} kV; die untere Platte ist positiv. Ein Flüssigkeitstropfen der Masse {m} mg mit der Ladung −{q} nC aus einer dünnen Düse, die durch ein kleines Loch in der oberen Platte führt, passiert einen Punkt {h} cm über der unteren Platte senkrecht nach unten mit u = {u} m/s. Nimm g = {g} m/s², vernachlässige den Luftwiderstand und beantworte die folgenden Fragen.")),
      },
      { // k5 üst levha +, pozitif mantar top alt levhadan yukarı u hızıyla fırlatılıyor; kuvvet ve ağırlık aşağı → yavaşlayarak üst levhaya ulaşır
        vars: { g: 10, q: { values: [10, 15] }, m: { values: [80, 100] }, V: { values: [4, 5] }, d: 20, h: 10, u: { values: [2.5, 3] }, qs: 1, us: 1, fy: 1, md: -1 },
        figure: (v, f) => {
          const fig = f.svg(380, 252), yb = 34 + v.h * 9;
          fig.add(duseyFig(f, v, 9), f.arrow(232, yb + 12, 232, yb - 24, "acc", 8), f.text(244, yb - 14, "u", { a: "start", cls: "b", halo: true }));
          return fig;
        },
        text: X((w) => w("Aralarında d = {d} cm uzaklık bulunan iki yatay levhaya {V} kV gerilim uygulanmıştır; üst levha pozitiftir. Kütlesi {m} mg, yükü +{q} nC olan küçük bir mantar top, levhalar arasında üst levhanın {h} cm altındaki noktadan düşey yukarı u = {u} m/s hızla geçiyor. g = {g} m/s² alıp hava direncini önemsemeyerek aşağıdaki soruları cevaplayınız.",
          "A voltage of {V} kV is applied to two horizontal plates a distance d = {d} cm apart; the upper plate is positive. A small cork ball of mass {m} mg and charge +{q} nC passes, between the plates, a point {h} cm below the upper plate moving vertically upwards with speed u = {u} m/s. Taking g = {g} m/s² and neglecting air resistance, answer the following questions.",
          "An zwei waagerechte Platten im Abstand d = {d} cm liegt eine Spannung von {V} kV; die obere Platte ist positiv. Eine kleine Korkkugel der Masse {m} mg mit der Ladung +{q} nC passiert zwischen den Platten einen Punkt {h} cm unter der oberen Platte senkrecht nach oben mit u = {u} m/s. Nimm g = {g} m/s², vernachlässige den Luftwiderstand und beantworte die folgenden Fragen.")),
      },
    ],
  });
})();
