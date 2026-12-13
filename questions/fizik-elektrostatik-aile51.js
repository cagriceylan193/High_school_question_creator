// FİZİK · elektrostatik (11. sınıf, açık uçlu ×4) — K14 (#116), aile51.
//   yazili-elektrostatik-deneme-yuku-alan : deneme yükündeki kuvvetten alan, kaynak yük ve başka noktadaki alan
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
})();
