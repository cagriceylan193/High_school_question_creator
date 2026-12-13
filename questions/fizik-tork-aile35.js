// FİZİK · tork (12. sınıf) — yeni kalıplar (tools/iskelet.js ile açıldı, 2026-12-13).
// Tüm sorular, metinler ve şekiller bu proje için özgün yazılmıştır. Cevaplar kodla hesaplanır;
// tools/dogruluk.js bağımsız çözümle (tools/solvers-aile35-12.js) yeniden hesaplar.
(function () {
  "use strict";
  const { X, FC, L3 } = QB.ORTAK;
  const ex = (e, k) => `abs(round(${10 ** k} * (${e})) - ${10 ** k} * (${e})) < 0.000001`;
  const yb5 = (e, k) => `abs(abs(round(${10 ** k} * (${e})) - ${10 ** k} * (${e})) - 0.5) > 0.0001`; // .5 sınırında yuvarlama belirsizliğini dışla
  const D2R = Math.PI / 180;
  // dönme oku: (cx, cy) merkezli r yarıçaplı yay, a0 → a1 (SVG açısı, derece; artan açı ekranda saat yönü), a1 ucunda ok başı
  const donOk = (f, cx, cy, r, a0, a1) => {
    const p = (a) => [cx + r * Math.cos(a * D2R), cy + r * Math.sin(a * D2R)], [x0, y0] = p(a0), [x1, y1] = p(a1), cw = a1 > a0 ? 1 : -1;
    const tx = -Math.sin(a1 * D2R) * cw, ty = Math.cos(a1 * D2R) * cw, nx = -ty, ny = tx;
    return f.path(`M ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${Math.abs(a1 - a0) > 180 ? 1 : 0} ${cw > 0 ? 1 : 0} ${x1.toFixed(1)} ${y1.toFixed(1)}`, "thin") +
      f.poly([[x1 + tx * 7, y1 + ty * 7], [x1 + nx * 4, y1 + ny * 4], [x1 - nx * 4, y1 - ny * 4]], "head");
  };
  // alt alta bilgi satırları (halo'lu)
  const bilgi = (f, x, y, satirlar, a = "end", dy = 19) => satirlar.map((t, i) => f.text(x, y + i * dy, t, { a, halo: true })).join("");
  const DEV = (f) => FC(f, "devir/dk", "rpm", "U/min");
  const O_ET = (f, x, y, a = "middle") => f.text(x, y, "O", { cls: "b", halo: true, a });

  // ---------- fiz12-tork-tahterevalli-kolay: destek (dönme ekseni) çevresinde tork dengesi → kütle ya da uzaklık ----------
  { // aile tork-tahterevalli
    const figs = {
      1: (v, f) => { // tahterevalli: solda iki çocuk, sağda yetişkin (60 px/m)
        const s = f.svg(340, 222), k = 60, cx = 170, y = 92;
        s.add(f.kaldirac({ cx, y, sol: 132, sag: 132,
          yukler: [{ a: -v.d1 * k, tur: "kisi", h: 22, et: f.n(v.m1) + " kg" }, { a: -v.d2 * k, tur: "kisi", h: 20, et: f.n(v.m2) + " kg" }, { a: 84, tur: "kisi", h: 30, et: f.n(v.m3) + " kg" }],
          kol: [{ a: -v.d2 * k, et: "d_2 = " + f.n(v.d2) + " m" }, { a: -v.d1 * k, et: "d_1 = " + f.n(v.d1) + " m" }, { a: 84, et: "d_3 = ?" }] }), O_ET(f, cx + 24, y + 24));
        return s;
      },
      2: (v, f) => { // el kantarı: askı O, kısa kolda kanca + file, uzun kolda sürgü (3,6 px/cm)
        const s = f.svg(340, 168), k = 3.6, cx = 60, y = 64;
        s.add(f.tavan(30, 92, 14), f.line(cx, 14, cx, y - 4), O_ET(f, cx - 12, y - 16),
          f.kaldirac({ cx, y, sol: v.a * k + 8, sag: 64 * k, dayanak: "yok",
            yukler: [{ a: -v.a * k, tur: "asili", w: 26, h: 24, et: "m = ?" }, { a: v.x * k, tur: "asili", w: 14, h: 16, et: f.n(v.mp) + " kg" }] }),
          f.dashed(cx - v.a * k, y + 44, cx - v.a * k, 132), f.dashed(cx, y + 6, cx, 156), f.dashed(cx + v.x * k, y + 36, cx + v.x * k, 156),
          f.dimH(cx - v.a * k, cx, 132, ""), f.text(cx - v.a * k - 7, 132, f.n(v.a) + " cm", { a: "end", cls: "mut", halo: true }),
          f.dimH(cx, cx + v.x * k, 156, f.n(v.x) + " cm", false, true));
        return s;
      },
      3: (v, f) => { // asılı süs (mobil): iple asılı hafif çubuk, uçlarda yıldız ve ay (4,4 px/cm)
        const s = f.svg(340, 206), k = 4.4, x0 = 40, xO = x0 + v.d1 * k, xR = x0 + v.L * k, yr = 70;
        const yildiz = (cx, cy, R) => f.poly([...Array(10)].map((_, i) => { const r = i % 2 ? R * 0.45 : R, a = (-90 + i * 36) * D2R; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; }));
        s.add(f.tavan(xO - 30, xO + 30, 14), f.line(xO, 14, xO, yr - 3), f.rect(x0, yr - 3, v.L * k, 6, "obj", 1), f.dot(xO, yr, 2.5), O_ET(f, xO + 10, yr - 14, "start"),
          f.line(x0 + 3, yr + 3, x0 + 3, 100), yildiz(x0 + 3, 112, 13), f.line(xR - 3, yr + 3, xR - 3, 100), f.circle(xR - 3, 112, 11),
          f.text(x0 + 22, 112, "m_1 = " + f.n(v.m1) + " g", { a: "start", halo: true }), f.text(xR + 12, 112, "m_2 = ?", { a: "start", halo: true }),
          f.dashed(xO, yr + 4, xO, 150), f.dashed(xR - 3, 124, xR - 3, 184),
          f.dimH(x0 + 3, xO, 150, "d_1 = " + f.n(v.d1) + " cm", true, true), f.dimH(x0 + 3, xR - 3, 184, "L = " + f.n(v.L) + " cm", true, true));
        return s;
      },
      4: (v, f) => { // türdeş kalas, merkez dışı sehpa; boyacı solda (45 px/m)
        const s = f.svg(340, 222), k = 45, x0 = 30, cx = x0 + v.a * k, y = 92, xE = x0 + v.L * k, xG = x0 + (v.L * k) / 2, xP = cx - 0.55 * v.a * k;
        s.add(f.kaldirac({ cx, y, sol: v.a * k, sag: (v.L - v.a) * k, yukler: [{ a: xP - cx, tur: "kisi", h: 28, et: f.n(v.m) + " kg" }], kol: [{ a: xP - cx, et: "x = ?" }] }),
          O_ET(f, cx + 24, y + 24), f.text(xG, y - 16, "M = " + f.n(v.M) + " kg", { halo: true }),
          f.dashed(x0, y + 6, x0, 212), f.dashed(xE, y + 6, xE, 212), f.dashed(cx, y + 40, cx, 190),
          f.dimH(x0, cx, 190, "a = " + f.n(v.a) + " m", false, true), f.dimH(x0, xE, 212, "L = " + f.n(v.L) + " m", false, true));
        return s;
      },
      5: (v, f) => { // kule vinci: kule ekseni x0, sağda yük, solda karşı ağırlık (5 px/m)
        const s = f.svg(340, 226), k = 5, x0 = 100, yj = 60, xC = x0 - v.d2 * k, xT = x0 + v.d1 * k;
        let kule = f.line(x0 - 8, 210, x0 - 8, yj + 8) + f.line(x0 + 8, 210, x0 + 8, yj + 8);
        for (let yy = 210; yy > yj + 20; yy -= 22) kule += f.line(x0 - 8, yy, x0 + 8, yy - 11, "thin") + f.line(x0 + 8, yy - 11, x0 - 8, yy - 22, "thin");
        s.add(f.ground(50, 150, 210), kule, f.rect(xC - 14, yj, xT + 10 - (xC - 14), 8, "obj", 1),
          f.rect(xC - 12, yj + 8, 24, 28, "obj"), f.text(xC, yj + 50, "M = ?", { halo: true }),
          f.rect(xT - 7, yj + 8, 14, 6, "obj"), f.line(xT, yj + 14, xT, 150), f.poly([[xT - 14, 150], [xT + 14, 150], [xT + 9, 174], [xT - 9, 174]]),
          f.text(xT + 20, 162, f.n(v.my) + " t", { a: "start", halo: true }),
          f.dashed(xC, yj - 2, xC, 20), f.dashed(x0, yj - 2, x0, 20), f.dashed(xT, yj - 2, xT, 44),
          f.dimH(xC, x0, 20, "d_2 = " + f.n(v.d2) + " m", false, true), f.dimH(x0, xT, 44, "d_1 = " + f.n(v.d1) + " m", false, true));
        return s;
      },
    };
    QB.add({
      id: "fiz12-tork-tahterevalli-kolay", subject: "fizik", topic: "tork", grade: 12, level: 1,
      aile: "tork-tahterevalli", celdiriciIsaret: true,
      unit: "m",
      scenarios: [
        { // k1: tahterevalli — solda iki çocuk, yetişkinin oturacağı uzaklık
          vars: { m1: { values: [20, 25, 30] }, m2: { values: [15, 18, 20] }, d1: { values: [1.6, 1.8, 2] }, d2: { values: [0.6, 0.8] }, m3: { values: [60, 64, 70, 75, 80] } },
          where: [ex("(m1 * d1 + m2 * d2) / m3", 2), "(m1 * d1 + m2 * d2) / m3 <= 1.9"], unit: "m", decimals: 2,
          answer: "(m1 * d1 + m2 * d2) / m3",
          distractors: ["m1 * d1 / m3", "(m1 + m2) * d1 / m3", "(m1 * d1 - m2 * d2) / m3", "m3 * d1 / (m1 + m2)"],
          figure: figs[1],
          text: X((w) => w("Okul bahçesindeki bir tahterevallinin ağırlık merkezi tam destek noktası O'nun üzerindedir. O'nun solunda iki kardeş oturuyor: {m1} kg kütleli olan O'dan {d1} m, {m2} kg kütleli olan O'dan {d2} m uzaktadır. {m3} kg kütleli bir yetişkin O'nun sağına oturarak tahterevalliyi yatay dengede tutmak istiyor. Yetişkin O'dan kaç m uzağa oturmalıdır?",
            "The centre of mass of a seesaw in a schoolyard lies exactly above its pivot O. Two siblings sit to the left of O: the one of mass {m1} kg is {d1} m from O and the one of mass {m2} kg is {d2} m from O. An adult of mass {m3} kg wants to sit to the right of O so that the seesaw stays horizontal and balanced. How far from O, in m, must the adult sit?",
            "Der Schwerpunkt einer Wippe auf dem Schulhof liegt genau über ihrem Drehpunkt O. Links von O sitzen zwei Geschwister: das eine mit der Masse {m1} kg ist {d1} m von O entfernt, das andere mit der Masse {m2} kg {d2} m. Ein Erwachsener mit der Masse {m3} kg will sich rechts von O so hinsetzen, dass die Wippe waagerecht im Gleichgewicht bleibt. Wie weit von O, in m, muss sich der Erwachsene setzen?")),
          steps: X((w) => [
            w("Tahterevallinin ağırlık merkezi O'da olduğundan kendi ağırlığı O'ya göre tork oluşturmaz. Denge için O'ya göre soldaki torkların toplamı sağdaki torka eşittir: m<sub>1</sub>·g·d<sub>1</sub> + m<sub>2</sub>·g·d<sub>2</sub> = m<sub>3</sub>·g·d<sub>3</sub> (g sadeleşir).",
              "The centre of mass of the seesaw is at O, so its own weight produces no torque about O. For balance the sum of the torques on the left about O equals the torque on the right: m<sub>1</sub>·g·d<sub>1</sub> + m<sub>2</sub>·g·d<sub>2</sub> = m<sub>3</sub>·g·d<sub>3</sub> (g cancels).",
              "Der Schwerpunkt der Wippe liegt in O, ihr eigenes Gewicht erzeugt also kein Drehmoment um O. Im Gleichgewicht ist die Summe der Drehmomente links gleich dem Drehmoment rechts: m<sub>1</sub>·g·d<sub>1</sub> + m<sub>2</sub>·g·d<sub>2</sub> = m<sub>3</sub>·g·d<sub>3</sub> (g kürzt sich)."),
            w("d<sub>3</sub> = (m<sub>1</sub>·d<sub>1</sub> + m<sub>2</sub>·d<sub>2</sub>)/m<sub>3</sub> = ({m1}·{d1} + {m2}·{d2}) / {m3} = {=(m1*d1+m2*d2)/m3:2} m.",
              "d<sub>3</sub> = (m<sub>1</sub>·d<sub>1</sub> + m<sub>2</sub>·d<sub>2</sub>)/m<sub>3</sub> = ({m1}·{d1} + {m2}·{d2}) / {m3} = {=(m1*d1+m2*d2)/m3:2} m.",
              "d<sub>3</sub> = (m<sub>1</sub>·d<sub>1</sub> + m<sub>2</sub>·d<sub>2</sub>)/m<sub>3</sub> = ({m1}·{d1} + {m2}·{d2}) / {m3} = {=(m1*d1+m2*d2)/m3:2} m."),
          ]),
        },
        { // k2: el kantarı — sürgünün konumundan yükün kütlesi
          vars: { a: { values: [4, 5, 6] }, mp: { values: [0.4, 0.5, 0.6, 0.8] }, x: { min: 25, max: 60, step: 5 } },
          where: [ex("mp * x / a", 1)], unit: "kg", decimals: 1,
          answer: "mp * x / a",
          distractors: ["mp * (x + a) / a", "mp * (x - a) / a", "x / a", "10 * mp * x / a"],
          figure: figs[2],
          text: X((w) => w("Bir pazar tezgâhındaki el kantarının çubuğu, O noktasındaki askısından tutulmaktadır; çubuğun kendi ağırlık merkezi O'dadır. Tartılan sebze filesi O'nun solunda, O'dan {a} cm uzaktaki kancaya asılıdır. Sağ koldaki {mp} kg kütleli sürgü O'dan {x} cm uzağa getirildiğinde çubuk yatay dengede kalıyor. Filenin kütlesi kaç kg'dır?",
            "The beam of a hand-held steelyard at a market stall is held by its hanger at point O; the centre of mass of the beam itself is at O. The bag of vegetables being weighed hangs from the hook to the left of O, {a} cm from O. When the sliding weight of mass {mp} kg on the right arm is moved to {x} cm from O, the beam stays horizontal and balanced. What is the mass of the bag, in kg?",
            "Der Balken einer Laufgewichtswaage an einem Marktstand wird an seiner Aufhängung im Punkt O gehalten; der Schwerpunkt des Balkens selbst liegt in O. Das gewogene Gemüsenetz hängt links von O am Haken, {a} cm von O entfernt. Wird das Laufgewicht mit der Masse {mp} kg am rechten Arm auf {x} cm von O geschoben, bleibt der Balken waagerecht im Gleichgewicht. Wie groß ist die Masse des Netzes, in kg?")),
          steps: X((w) => [
            w("Çubuğun ağırlığı O'ya göre tork oluşturmaz. O'ya göre tork dengesi: m·g·a = m<sub>s</sub>·g·x; uzaklıklar O'dan ölçülür (kancadan değil).",
              "The weight of the beam produces no torque about O. Torque balance about O: m·g·a = m<sub>s</sub>·g·x; the distances are measured from O (not from the hook).",
              "Das Gewicht des Balkens erzeugt kein Drehmoment um O. Drehmomentgleichgewicht um O: m·g·a = m<sub>s</sub>·g·x; die Abstände werden von O aus gemessen (nicht vom Haken)."),
            w("m = m<sub>s</sub>·x/a = {mp}·{x} / {a} = {=mp*x/a:1} kg.", "m = m<sub>s</sub>·x/a = {mp}·{x} / {a} = {=mp*x/a:1} kg.", "m = m<sub>s</sub>·x/a = {mp}·{x} / {a} = {=mp*x/a:1} kg."),
          ]),
        },
        { // k3: asılı süs (mobil) — ipin bağlandığı noktaya göre sağ uçtaki kütle
          vars: { L: { values: [30, 40, 50] }, d1: { values: [10, 12, 15, 20] }, m1: { values: [60, 80, 90, 120] } },
          where: ["d1 <= L / 2 - 4", ex("m1 * d1 / (L - d1)", 1)], unit: "g", decimals: 1,
          answer: "m1 * d1 / (L - d1)",
          distractors: ["m1 * d1 / L", "m1 * (L - d1) / d1", "m1 * d1 / (L / 2)", "m1"],
          figure: figs[3],
          text: X((w) => w("Bir sanat atölyesinde tavana asılı bir süs (mobil) yapılıyor. Kütlesi önemsiz, {L} cm uzunluğundaki yatay bir çubuk, sol ucundan {d1} cm uzaktaki O noktasına bağlanan bir iple tavana asılmıştır. Çubuğun sol ucunda {m1} g kütleli bir yıldız süsü asılıdır. Çubuğun yatay dengede kalması için sağ uca asılan ay süsünün kütlesi kaç g olmalıdır?",
            "A hanging decoration (mobile) is being made in an art workshop. A horizontal rod of negligible mass, {L} cm long, hangs from the ceiling by a string tied at point O, {d1} cm from its left end. A star of mass {m1} g hangs from the left end of the rod. What must the mass of the moon hung from the right end be, in g, so that the rod stays horizontal and balanced?",
            "In einer Kunstwerkstatt wird ein Mobile gebaut. Ein waagerechter Stab vernachlässigbarer Masse und der Länge {L} cm hängt an einer Schnur, die im Punkt O, {d1} cm von seinem linken Ende entfernt, befestigt ist. Am linken Ende hängt ein Stern mit der Masse {m1} g. Welche Masse, in g, muss der Mond am rechten Ende haben, damit der Stab waagerecht im Gleichgewicht bleibt?")),
          steps: X((w) => [
            w("Dönme ekseni ipin bağlandığı O noktasıdır. Yıldızın kuvvet kolu d<sub>1</sub> = {d1} cm, ayın kuvvet kolu çubuğun kalan kısmıdır: d<sub>2</sub> = L − d<sub>1</sub> = {=L-d1} cm.",
              "The axis of rotation is the point O where the string is tied. The lever arm of the star is d<sub>1</sub> = {d1} cm, the lever arm of the moon is the rest of the rod: d<sub>2</sub> = L − d<sub>1</sub> = {=L-d1} cm.",
              "Die Drehachse ist der Punkt O, an dem die Schnur befestigt ist. Der Hebelarm des Sterns ist d<sub>1</sub> = {d1} cm, der des Mondes ist der Rest des Stabs: d<sub>2</sub> = L − d<sub>1</sub> = {=L-d1} cm."),
            w("O'ya göre tork dengesi: m<sub>1</sub>·g·d<sub>1</sub> = m<sub>2</sub>·g·d<sub>2</sub> ⇒ m<sub>2</sub> = {m1}·{d1} / {=L-d1} = {=m1*d1/(L-d1):1} g.",
              "Torque balance about O: m<sub>1</sub>·g·d<sub>1</sub> = m<sub>2</sub>·g·d<sub>2</sub> ⇒ m<sub>2</sub> = {m1}·{d1} / {=L-d1} = {=m1*d1/(L-d1):1} g.",
              "Drehmomentgleichgewicht um O: m<sub>1</sub>·g·d<sub>1</sub> = m<sub>2</sub>·g·d<sub>2</sub> ⇒ m<sub>2</sub> = {m1}·{d1} / {=L-d1} = {=m1*d1/(L-d1):1} g."),
          ]),
        },
        { // k4: ağır türdeş kalas, merkez dışı sehpa — kalasın ağırlığını dengeleyen boyacının yeri
          vars: { L: { values: [4, 5, 6] }, a: { values: [1, 1.2, 1.5] }, M: { values: [20, 25, 30] }, m: { values: [50, 60, 75] } },
          where: ["M * (L / 2 - a) / m <= a - 0.2", "M * (L / 2 - a) / m >= 0.2", ex("M * (L / 2 - a) / m", 2)], unit: "m", decimals: 2,
          answer: "M * (L / 2 - a) / m",
          distractors: ["M * L / (2 * m)", "M * (L - a) / m", "M * (L / 2 - a) / (m + M)", "M * (L - a) / (2 * m)"],
          figure: figs[4],
          text: X((w) => w("Bir inşaatta {L} m uzunluğundaki, {M} kg kütleli türdeş bir kalas, sol ucundan {a} m uzaktaki bir sehpanın (destek O) üzerine konmuştur; kalasın uzun kısmı sehpanın sağında kalmaktadır. {m} kg kütleli bir boyacı kalasın sehpanın solunda kalan kısmına çıkıyor. Kalasın yatay dengede kalması için boyacı O'dan kaç m uzakta durmalıdır?",
            "On a building site a uniform plank {L} m long with a mass of {M} kg is laid on a trestle (support O) that is {a} m from the plank's left end; the longer part of the plank is to the right of the trestle. A painter of mass {m} kg steps onto the part of the plank to the left of the trestle. How far from O, in m, must the painter stand so that the plank stays horizontal and balanced?",
            "Auf einer Baustelle liegt eine homogene Bohle der Länge {L} m und der Masse {M} kg auf einem Bock (Auflage O), der {a} m vom linken Ende der Bohle entfernt ist; der längere Teil der Bohle liegt rechts vom Bock. Ein Maler mit der Masse {m} kg betritt den Teil der Bohle links vom Bock. In welchem Abstand von O, in m, muss der Maler stehen, damit die Bohle waagerecht im Gleichgewicht bleibt?")),
          steps: X((w) => [
            w("Türdeş kalasın ağırlığı orta noktası G'den etki eder; G, O'nun sağında L/2 − a = {=L/2-a:2} m uzaktadır. Bu ağırlık O'ya göre kalası sağa (saat yönünde) döndürmeye çalışır.",
              "The weight of the uniform plank acts at its midpoint G, which is L/2 − a = {=L/2-a:2} m to the right of O. This weight tends to turn the plank clockwise about O.",
              "Das Gewicht der homogenen Bohle greift in ihrer Mitte G an, die L/2 − a = {=L/2-a:2} m rechts von O liegt. Dieses Gewicht versucht, die Bohle im Uhrzeigersinn um O zu drehen."),
            w("O'ya göre tork dengesi: m·g·x = M·g·(L/2 − a) ⇒ x = {M}·{=L/2-a:2} / {m} = {=M*(L/2-a)/m:2} m.",
              "Torque balance about O: m·g·x = M·g·(L/2 − a) ⇒ x = {M}·{=L/2-a:2} / {m} = {=M*(L/2-a)/m:2} m.",
              "Drehmomentgleichgewicht um O: m·g·x = M·g·(L/2 − a) ⇒ x = {M}·{=L/2-a:2} / {m} = {=M*(L/2-a)/m:2} m."),
          ]),
        },
        { // k5: kule vinci — karşı ağırlığın kütlesi
          vars: { my: { values: [1.5, 2, 2.5, 3] }, d1: { values: [20, 24, 30, 36, 40] }, d2: { values: [8, 10, 12] } },
          where: [ex("my * d1 / d2", 1)], unit: "t", decimals: 1,
          answer: "my * d1 / d2",
          distractors: ["my * d2 / d1", "my * (d1 + d2) / d2", "my", "10 * my * d1 / d2"],
          figure: figs[5],
          text: X((w) => w("Bir kule vincinin yatay kolunda {my} t kütleli bir beton kovası, kule ekseninden {d1} m uzakta asılı durmaktadır. Kolların kendi ağırlıkları kule eksenine göre birbirini dengelemektedir. Kovanın torkunu dengelemek için kule ekseninin öbür yanında, eksenden {d2} m uzaktaki karşı kola kaç t kütleli bir karşı ağırlık konmalıdır?",
            "A concrete bucket of mass {my} t hangs from the horizontal jib of a tower crane, {d1} m from the tower axis. The weights of the arms themselves balance each other about the tower axis. What mass of counterweight, in t, must be placed on the counter-jib on the other side of the axis, {d2} m from it, to balance the torque of the bucket?",
            "Am waagerechten Ausleger eines Turmdrehkrans hängt ein Betonkübel der Masse {my} t, {d1} m von der Turmachse entfernt. Die Gewichte der Arme selbst gleichen sich bezüglich der Turmachse aus. Welche Masse, in t, muss das Gegengewicht haben, das auf der anderen Seite der Achse, {d2} m von ihr entfernt, auf dem Gegenausleger liegt, damit es das Drehmoment des Kübels ausgleicht?")),
          steps: X((w) => [
            w("Dönme ekseni kule eksenidir; kuvvet kolları eksenden ölçülür: kova için d<sub>1</sub> = {d1} m, karşı ağırlık için d<sub>2</sub> = {d2} m. Kovanın torku: m<sub>k</sub>·g·d<sub>1</sub> = {my}·g·{d1}.",
              "The axis of rotation is the tower axis; the lever arms are measured from it: d<sub>1</sub> = {d1} m for the bucket and d<sub>2</sub> = {d2} m for the counterweight. Torque of the bucket: m<sub>b</sub>·g·d<sub>1</sub> = {my}·g·{d1}.",
              "Die Drehachse ist die Turmachse; die Hebelarme werden von ihr aus gemessen: d<sub>1</sub> = {d1} m für den Kübel und d<sub>2</sub> = {d2} m für das Gegengewicht. Drehmoment des Kübels: m<sub>K</sub>·g·d<sub>1</sub> = {my}·g·{d1}."),
            w("Denge: M·g·d<sub>2</sub> = m<sub>k</sub>·g·d<sub>1</sub> ⇒ M = {my}·{d1} / {d2} = {=my*d1/d2:1} t.",
              "Balance: M·g·d<sub>2</sub> = m<sub>b</sub>·g·d<sub>1</sub> ⇒ M = {my}·{d1} / {d2} = {=my*d1/d2:1} t.",
              "Gleichgewicht: M·g·d<sub>2</sub> = m<sub>K</sub>·g·d<sub>1</sub> ⇒ M = {my}·{d1} / {d2} = {=my*d1/d2:1} t."),
          ]),
        },
      ],
    });
  }

  // ---------- fiz12-tork-levye-kolay: kaldıraç türleri (1., 2., 3. sınıf) — tek tork dengesiyle uygulanacak kuvvet ----------
  { // aile tork-levye
    const figs = {
      1: (v, f) => { // levye (1. sınıf): solda sandık kenarı, taş destek O, sağda el kuvveti (1,6 px/cm)
        const s = f.svg(340, 204), k = 1.4, xt = 110, cx = xt + v.a * k, y = 100, xr = xt + v.L * k, yz = y + 38;
        const P1 = [xt - 66, yz], P2 = [xt - 2, y - 4], dx = P2[0] - P1[0], dy = P2[1] - P1[1], ln = Math.hypot(dx, dy), nx = dy / ln, ny = -dx / ln, H = 42;
        s.add(f.kaldirac({ cx, y, sol: v.a * k, sag: (v.L - v.a) * k }), O_ET(f, cx + 22, y + 22),
          f.dashed(cx, yz + 2, cx, 164), f.dimH(xt, cx, 164, ""), f.text(xt - 7, 164, "a = " + f.n(v.a) + " cm", { a: "end", cls: "mut", halo: true }),
          f.poly([P1, P2, [P2[0] + nx * H, P2[1] + ny * H], [P1[0] + nx * H, P1[1] + ny * H]]),
          f.arrow(xt + 3, y - 52, xt + 3, y - 6, "acc", 8), f.text(xt + 9, y - 50, "W = " + f.n(v.W) + " N", { a: "start", cls: "b", halo: true }),
          f.arrow(xr - 4, y - 50, xr - 4, y - 6, "acc", 8), f.text(xr - 10, y - 46, "F = ?", { a: "end", cls: "b", halo: true }),
          f.dashed(xr, y + 6, xr, 194), f.dashed(xt, y + 6, xt, 194), f.dimH(xt, xr, 194, "L = " + f.n(v.L) + " cm", false, true));
        return s;
      },
      2: (v, f) => { // şişe açacağı (2. sınıf): O kapağın üstünde, diş arada, el uçta (16 px/cm)
        const s = f.svg(340, 192), k = 16, xO = 60, yb = 80, xL = xO + v.d1 * k, xr = xO + v.L * k;
        s.add(f.rect(xO - 8, 98, xL - xO + 14, 92, "obj"), f.rect(xO - 10, 86, xL - xO + 18, 12, "obj", 2),
          f.rect(xO - 4, yb - 4, xr - xO + 8, 8, "obj", 3), f.polyline([[xL, yb + 4], [xL + 6, 100], [xL - 2, 101]], "ln thick"), f.dot(xO, yb + 5, 2.5), O_ET(f, xO - 12, yb - 8, "end"),
          f.arrow(xL + 14, 100, xL + 14, 136, "acc", 8), f.text(xL + 20, 130, "R = " + f.n(v.R) + " N", { a: "start", cls: "b", halo: true }),
          f.arrow(xr, yb - 6, xr, yb - 42, "acc", 8), f.text(xr - 8, yb - 16, "F = ?", { a: "end", cls: "b", halo: true }),
          f.dashed(xO, yb - 6, xO, 20), f.dashed(xL, yb - 6, xL, 46),
          f.dimH(xO, xL, 46, ""), f.text(xL + 8, 46, "d_1 = " + f.n(v.d1) + " cm", { a: "start", cls: "mut", halo: true }), f.dimH(xO, xr, 20, "L = " + f.n(v.L) + " cm", false, true));
        return s;
      },
      3: (v, f) => { // ön kol (3. sınıf): dirsek O, pazı kası arada, yük elde (7 px/cm)
        const s = f.svg(340, 218), k = 7, xO = 46, y = 92, xb = xO + v.db * k, xk = xO + v.dk * k, xh = xO + v.dh * k;
        s.add(f.rect(xO - 8, 12, 16, y - 18, "obj", 7), f.rect(xO - 8, y - 7, xh - xO + 22, 14, "obj", 7), f.circle(xO, y, 6), f.dot(xO, y, 2.5), O_ET(f, xO - 14, y + 18, "end"),
          f.circle(xh, y - 21, 12), f.line(xh - 8, y - 21, xh + 8, y - 21, "thin"), f.text(xh + 16, y - 38, f.n(v.m) + " kg", { a: "start", halo: true }),
          f.arrow(xb, y - 8, xb, y - 50, "acc", 8), f.text(xb + 8, y - 46, "F = ?", { a: "start", cls: "b", halo: true }),
          f.arrow(xk, y + 8, xk, y + 38, "acc", 8), f.text(xk + 8, y + 30, f.n(v.Wk) + " N", { a: "start", cls: "b", halo: true }),
          f.dashed(xO, y + 8, xO, 194), f.dashed(xb, y + 8, xb, 150), f.dashed(xk, y + 42, xk, 172), f.dashed(xh, y + 8, xh, 194),
          f.dimH(xO, xb, 150, f.n(v.db) + " cm", false, true), f.dimH(xO, xk, 172, f.n(v.dk) + " cm", false, true), f.dimH(xO, xh, 194, f.n(v.dh) + " cm", false, true));
        return s;
      },
      4: (v, f) => { // yan keski (1. sınıf, üstten): tel ağızda, O perçini, el kollarda (11 px/cm)
        const s = f.svg(340, 188), k = 11, xO = 110, yc = 78, xw = xO - v.d1 * k, xh = xO + v.d2 * k, xe = xh + 18, xj = xw - 14;
        const yh = (x) => 24 * (x - xO) / (xe - xO), yj = (x) => 5 * (xO - x) / (xO - xj);
        s.add(f.line(xO, yc, xe, yc - 24, "ln thick"), f.line(xO, yc, xe, yc + 24, "ln thick"), f.line(xO, yc, xj, yc - 5, "ln thick"), f.line(xO, yc, xj, yc + 5, "ln thick"),
          f.circle(xO, yc, 5), f.dot(xO, yc, 2), O_ET(f, xO + 2, yc + 20, "start"), f.circle(xw, yc, 2.6, "dot"),
          f.line(xw, yc - yj(xw) - 4, xw, yc - 26, "thin"), f.text(xw, yc - 34, "F_k = " + f.n(v.Fk) + " N", { halo: true }),
          f.arrow(xh, yc - 62, xh, yc - yh(xh) - 3, "acc", 8), f.text(xh - 7, yc - 56, "F = ?", { a: "end", cls: "b", halo: true }),
          f.arrow(xh, yc + 62, xh, yc + yh(xh) + 3, "acc", 8), f.text(xh - 7, yc + 56, "F", { a: "end", cls: "b", halo: true }),
          f.dashed(xw, yc + 6, xw, 150), f.dashed(xO, yc + 30, xO, 176), f.dashed(xh, yc + 64, xh, 176),
          f.dimH(xw, xO, 150, ""), f.text(xO - 8, 166, "d_1 = " + f.n(v.d1) + " cm", { a: "end", cls: "mut", halo: true }), f.dimH(xO, xh, 176, "d_2 = " + f.n(v.d2) + " cm", false, true));
        return s;
      },
      5: (v, f) => { // bodrum kapağı (2. sınıf, yandan): menteşe O, ağırlık ortada, tutamak d'de (200 px/m)
        const s = f.svg(340, 200), k = 200, xO = 40, yf = 112, xE = xO + v.L * k, xG = xO + (v.L * k) / 2, xh = xO + v.d * k;
        let basamak = "";
        for (let i = 0; i < 3; i++) basamak += f.line(xO + 10 + i * 30, 140 + i * 18, xO + 40 + i * 30, 140 + i * 18, "thin") + f.line(xO + 40 + i * 30, 140 + i * 18, xO + 40 + i * 30, 158 + i * 18, "thin");
        s.add(f.ground(8, xO, yf), f.ground(xE, 334, yf), f.line(xO, yf, xO, 196, "thin"), f.line(xE, yf, xE, 196, "thin"), basamak,
          f.rect(xO, yf - 8, v.L * k, 8, "obj"), f.circle(xO, yf - 4, 3.5), O_ET(f, xO - 10, yf - 18, "end"),
          f.path(`M ${xh - 8} ${yf - 8} Q ${xh} ${yf - 22} ${xh + 8} ${yf - 8}`), f.arrow(xh, yf - 16, xh, yf - 54, "acc", 8), f.text(xh - 8, yf - 42, "F = ?", { a: "end", cls: "b", halo: true }),
          f.arrow(xG, yf, xG, yf + 38, "acc", 8), f.text(xG + 8, yf + 28, "m = " + f.n(v.M) + " kg", { a: "start", halo: true }),
          f.dashed(xO, yf - 10, xO, 22), f.dashed(xE, yf - 10, xE, 22),
          f.dimH(xO, xh, 48, "d = " + f.n(v.d) + " m", false, true), f.dimH(xO, xE, 22, "L = " + f.n(v.L) + " m", false, true));
        return s;
      },
    };
    QB.add({
      id: "fiz12-tork-levye-kolay", subject: "fizik", topic: "tork", grade: 12, level: 1,
      aile: "tork-levye", celdiriciIsaret: true,
      unit: "N", decimals: 1,
      scenarios: [
        { // k1: levye (1. sınıf) — sandığı kaldırma
          vars: { L: { values: [100, 120, 150] }, a: { values: [10, 15, 20, 25] }, W: { values: [600, 800, 900, 1200] } },
          where: [ex("W * a / (L - a)", 1)], decimals: 1,
          answer: "W * a / (L - a)",
          distractors: ["W * a / L", "W * (L - a) / a", "W / 2", "W * (L - a) / L"],
          figure: figs[1],
          text: X((w) => w("Bir depoda ağır bir sandığın kenarını kaldırmak için {L} cm uzunluğundaki, ağırlığı önemsiz bir demir levye kullanılıyor. Levyenin sol ucu sandığın altına sokulmuş, bu uçtan {a} cm uzaktaki bir taş da destek noktası (O) olmuştur. Levye yatayken sandık, levyenin ucuna düşey aşağı doğru {W} N'luk kuvvet uyguluyor. Levyenin dengede kalması için işçi levyenin sağ ucuna düşey aşağı doğru kaç N'luk kuvvet uygulamalıdır?",
            "In a warehouse a light iron crowbar {L} cm long is used to lift the edge of a heavy crate. The left end of the crowbar is pushed under the crate, and a stone {a} cm from this end acts as the pivot (O). With the crowbar horizontal, the crate pushes vertically down on its end with a force of {W} N. What vertical downward force, in N, must the worker apply to the right end of the crowbar to keep it balanced?",
            "In einem Lager wird eine leichte eiserne Brechstange der Länge {L} cm benutzt, um die Kante einer schweren Kiste anzuheben. Das linke Ende der Stange ist unter die Kiste geschoben, und ein Stein {a} cm von diesem Ende entfernt dient als Drehpunkt (O). Bei waagerechter Stange drückt die Kiste mit einer Kraft von {W} N senkrecht nach unten auf das Stangenende. Welche senkrecht nach unten gerichtete Kraft, in N, muss der Arbeiter am rechten Ende ausüben, damit die Stange im Gleichgewicht bleibt?")),
          steps: X((w) => [
            w("Destek O, yük ile kuvvetin arasındadır (1. sınıf kaldıraç). Kuvvet kolları O'dan ölçülür: yük için a = {a} cm, işçinin kuvveti için L − a = {=L-a} cm.",
              "The pivot O lies between the load and the effort (first-class lever). The lever arms are measured from O: a = {a} cm for the load and L − a = {=L-a} cm for the worker's force.",
              "Der Drehpunkt O liegt zwischen Last und Kraft (einseitiger Hebel erster Art). Die Hebelarme werden von O aus gemessen: a = {a} cm für die Last und L − a = {=L-a} cm für die Kraft des Arbeiters."),
            w("O'ya göre tork dengesi: F·(L − a) = W·a ⇒ F = {W}·{a} / {=L-a} = {=W*a/(L-a):1} N.",
              "Torque balance about O: F·(L − a) = W·a ⇒ F = {W}·{a} / {=L-a} = {=W*a/(L-a):1} N.",
              "Drehmomentgleichgewicht um O: F·(L − a) = W·a ⇒ F = {W}·{a} / {=L-a} = {=W*a/(L-a):1} N."),
          ]),
        },
        { // k2: şişe açacağı (2. sınıf)
          vars: { d1: { values: [1.5, 2, 2.5] }, L: { values: [8, 10, 12, 15] }, R: { values: [120, 150, 180, 240] } },
          where: [ex("R * d1 / L", 1)], decimals: 1,
          answer: "R * d1 / L",
          distractors: ["R * d1 / (L - d1)", "R * L / d1", "R * (L - d1) / L", "R / 2"],
          figure: figs[2],
          text: X((w) => w("Bir şişe açacağının ucu, gazoz kapağının üstüne dayanıyor ve açacak bu uç (O) çevresinde dönüyor. Açacağın dişi, O'dan {d1} cm uzakta kapağın kenarını tutuyor ve kapak bu noktada açacağa {R} N'luk kuvvetle direniyor. Açacağın sapı, O'dan {L} cm uzaktan yukarı doğru çekiliyor. Kapağı yerinden oynatmak için sapa en az kaç N'luk kuvvet uygulanmalıdır? (Kuvvetler açacağa dik kabul edilecektir.)",
            "The tip of a bottle opener rests on top of a bottle cap, and the opener turns about this tip (O). The tooth of the opener grips the edge of the cap {d1} cm from O, and there the cap resists the opener with a force of {R} N. The handle of the opener is pulled upwards {L} cm from O. What is the minimum force, in N, that must be applied to the handle to move the cap? (Take all forces as perpendicular to the opener.)",
            "Die Spitze eines Flaschenöffners liegt oben auf einem Kronkorken, und der Öffner dreht sich um diese Spitze (O). Der Zahn des Öffners greift den Rand des Korkens {d1} cm von O entfernt, und dort widersetzt sich der Korken dem Öffner mit einer Kraft von {R} N. Der Griff wird {L} cm von O entfernt nach oben gezogen. Welche Kraft, in N, muss mindestens am Griff angreifen, damit sich der Korken bewegt? (Alle Kräfte senkrecht zum Öffner.)")),
          steps: X((w) => [
            w("Dönme noktası O açacağın ucundadır; kapağın direnci (yük) O ile el arasında kalır (2. sınıf kaldıraç). Kuvvet kolları O'dan: yük için d<sub>1</sub> = {d1} cm, el için L = {L} cm.",
              "The pivot O is at the tip of the opener; the resistance of the cap (load) lies between O and the hand (second-class lever). Lever arms from O: d<sub>1</sub> = {d1} cm for the load, L = {L} cm for the hand.",
              "Der Drehpunkt O liegt an der Spitze des Öffners; der Widerstand des Korkens (Last) liegt zwischen O und der Hand (einseitiger Hebel zweiter Art). Hebelarme ab O: d<sub>1</sub> = {d1} cm für die Last, L = {L} cm für die Hand."),
            w("Tork dengesi: F·L = R·d<sub>1</sub> ⇒ F = {R}·{d1} / {L} = {=R*d1/L:1} N.", "Torque balance: F·L = R·d<sub>1</sub> ⇒ F = {R}·{d1} / {L} = {=R*d1/L:1} N.", "Drehmomentgleichgewicht: F·L = R·d<sub>1</sub> ⇒ F = {R}·{d1} / {L} = {=R*d1/L:1} N."),
          ]),
        },
        { // k3: ön kol (3. sınıf) — pazı kasının kuvveti; ön kolun ağırlığı da tork yapar
          vars: { db: { values: [4, 5] }, Wk: { values: [15, 20] }, dk: { values: [14, 15, 16] }, m: { values: [2, 3, 4, 5] }, dh: { values: [30, 32, 35] } },
          where: [ex("(m * 10 * dh + Wk * dk) / db", 1)], decimals: 1,
          answer: "(m * 10 * dh + Wk * dk) / db",
          distractors: ["m * 10 * dh / db", "(m * 10 + Wk) * dh / db", "m * 10 + Wk", "(m * 10 + Wk) * db / dh"],
          figure: figs[3],
          text: X((w) => w("Ön kol, dirsek eklemi (O) çevresinde dönebilen bir kaldıraçtır. Bir sporcu, elinde {m} kg kütleli bir dambılı ön kolu yatay olacak biçimde tutuyor. Pazı kası, ön kola O'dan {db} cm uzakta düşey yukarı doğru kuvvet uyguluyor. Ön kol ile elin toplam ağırlığı {Wk} N'dur ve O'dan {dk} cm uzaktaki ağırlık merkezine etki ediyor; dambıl O'dan {dh} cm uzaktadır. Pazı kasının uyguladığı kuvvet kaç N'dur? (g = 10 m/s²)",
            "The forearm is a lever that can turn about the elbow joint (O). An athlete holds a dumbbell of mass {m} kg in the hand with the forearm horizontal. The biceps pulls vertically upwards on the forearm {db} cm from O. The total weight of the forearm and hand is {Wk} N and acts at their centre of mass {dk} cm from O; the dumbbell is {dh} cm from O. What force, in N, does the biceps exert? (g = 10 m/s²)",
            "Der Unterarm ist ein Hebel, der sich um das Ellenbogengelenk (O) drehen kann. Eine Sportlerin hält eine Hantel der Masse {m} kg in der Hand, der Unterarm ist waagerecht. Der Bizeps zieht {db} cm von O entfernt senkrecht nach oben am Unterarm. Das Gesamtgewicht von Unterarm und Hand beträgt {Wk} N und greift im Schwerpunkt {dk} cm von O an; die Hantel ist {dh} cm von O entfernt. Welche Kraft, in N, übt der Bizeps aus? (g = 10 m/s²)")),
          steps: X((w) => [
            w("Kas kuvveti O ile yükler arasındadır (3. sınıf kaldıraç). O'ya göre aşağı yönlü iki ağırlığın torku: m·g·d<sub>el</sub> + W<sub>k</sub>·d<sub>k</sub> = {=m*10}·{dh} + {Wk}·{dk} = {=m*10*dh+Wk*dk} N·cm.",
              "The muscle force lies between O and the loads (third-class lever). Torque of the two downward weights about O: m·g·d<sub>hand</sub> + W<sub>f</sub>·d<sub>f</sub> = {=m*10}·{dh} + {Wk}·{dk} = {=m*10*dh+Wk*dk} N·cm.",
              "Die Muskelkraft greift zwischen O und den Lasten an (einseitiger Hebel dritter Art). Drehmoment der beiden nach unten wirkenden Gewichte um O: m·g·d<sub>Hand</sub> + W<sub>U</sub>·d<sub>U</sub> = {=m*10}·{dh} + {Wk}·{dk} = {=m*10*dh+Wk*dk} N·cm."),
            w("Denge: F·d<sub>p</sub> = {=m*10*dh+Wk*dk} N·cm ⇒ F = {=m*10*dh+Wk*dk} / {db} = {=(m*10*dh+Wk*dk)/db:1} N.",
              "Balance: F·d<sub>b</sub> = {=m*10*dh+Wk*dk} N·cm ⇒ F = {=m*10*dh+Wk*dk} / {db} = {=(m*10*dh+Wk*dk)/db:1} N.",
              "Gleichgewicht: F·d<sub>B</sub> = {=m*10*dh+Wk*dk} N·cm ⇒ F = {=m*10*dh+Wk*dk} / {db} = {=(m*10*dh+Wk*dk)/db:1} N."),
          ]),
        },
        { // k4: yan keski (1. sınıf, kısa ağız) — teli kesmek için el kuvveti
          vars: { d1: { values: [1.5, 2, 2.5] }, d2: { values: [12, 14, 15, 16, 18] }, Fk: { values: [600, 720, 800, 900, 1200] } },
          where: [ex("Fk * d1 / d2", 1)], decimals: 1,
          answer: "Fk * d1 / d2",
          distractors: ["Fk * d2 / d1", "Fk * d1 / (d2 - d1)", "Fk * d1 / (d2 + d1)", "Fk / 2"],
          figure: figs[4],
          text: X((w) => w("Bir elektrikçi çelik bir teli yan keskiyle kesiyor. Keskinin iki kolu, O perçini çevresinde döner. Tel, ağız kısmında O'dan {d1} cm uzağa yerleştirilmiştir ve kesilmesi için ağzın tele {Fk} N'luk kuvvet uygulaması gerekir. Elektrikçi kolları O'dan {d2} cm uzaktan, kollara dik olarak sıkıyor. Teli kesebilmek için elin her bir kola uygulaması gereken en küçük kuvvet kaç N'dur?",
            "An electrician cuts a steel wire with side cutters. The two arms of the cutters turn about the rivet O. The wire is placed in the jaws {d1} cm from O, and to cut it the jaws must exert a force of {Fk} N on the wire. The electrician squeezes the handles {d2} cm from O, perpendicular to them. What is the smallest force, in N, that the hand must exert on each handle to cut the wire?",
            "Eine Elektrikerin schneidet einen Stahldraht mit einem Seitenschneider. Die beiden Arme des Seitenschneiders drehen sich um den Niet O. Der Draht liegt in den Schneiden {d1} cm von O entfernt, und um ihn zu durchtrennen, müssen die Schneiden eine Kraft von {Fk} N auf den Draht ausüben. Sie drückt die Griffe {d2} cm von O entfernt senkrecht zusammen. Wie groß ist die kleinste Kraft, in N, die die Hand auf jeden Griff ausüben muss, um den Draht zu schneiden?")),
          steps: X((w) => [
            w("Her kol, O çevresinde dönen ayrı bir 1. sınıf kaldıraçtır: O, el ile tel arasındadır. Tek kol için kuvvet kolları O'dan: tel için d<sub>1</sub> = {d1} cm, el için d<sub>2</sub> = {d2} cm.",
              "Each arm is a separate first-class lever turning about O: O lies between the hand and the wire. For one arm the lever arms from O are d<sub>1</sub> = {d1} cm for the wire and d<sub>2</sub> = {d2} cm for the hand.",
              "Jeder Arm ist ein eigener Hebel erster Art um O: O liegt zwischen Hand und Draht. Für einen Arm sind die Hebelarme ab O d<sub>1</sub> = {d1} cm für den Draht und d<sub>2</sub> = {d2} cm für die Hand."),
            w("Bir kol için tork dengesi: F·d<sub>2</sub> = F<sub>k</sub>·d<sub>1</sub> ⇒ F = {Fk}·{d1} / {d2} = {=Fk*d1/d2:1} N.",
              "Torque balance for one arm: F·d<sub>2</sub> = F<sub>c</sub>·d<sub>1</sub> ⇒ F = {Fk}·{d1} / {d2} = {=Fk*d1/d2:1} N.",
              "Drehmomentgleichgewicht für einen Arm: F·d<sub>2</sub> = F<sub>S</sub>·d<sub>1</sub> ⇒ F = {Fk}·{d1} / {d2} = {=Fk*d1/d2:1} N."),
          ]),
        },
        { // k5: bodrum kapağı (2. sınıf, ağır kapak) — kapağın kendi ağırlığı yük
          vars: { M: { values: [12, 15, 18, 20, 24] }, L: { values: [0.8, 1, 1.2] }, d: { values: [0.6, 0.7, 0.75, 0.8, 0.9, 1, 1.1] } },
          where: ["d <= L - 0.1", "d >= L / 2 + 0.15", ex("M * 10 * L / (2 * d)", 1)], decimals: 1,
          answer: "M * 10 * L / (2 * d)",
          distractors: ["M * 10", "M * 10 / 2", "M * 10 * 2 * d / L", "M * 10 * L / d"],
          figure: figs[5],
          text: X((w) => w("Bir evin bodrumuna inen merdivenin ağzını örten türdeş tahta kapağın kütlesi {M} kg, genişliği {L} m'dir. Kapak bir kenarındaki O menteşesi çevresinde döner ve kapalıyken yatay durur. Kapağın tutamağı O'dan {d} m uzaktadır. Kapağı yerden kaldırmaya başlamak için tutamaktan düşey yukarı doğru en az kaç N'luk kuvvet uygulanmalıdır? (g = 10 m/s²)",
            "A uniform wooden trapdoor covering the stairs down to the cellar of a house has a mass of {M} kg and a width of {L} m. The trapdoor turns about the hinge O on one of its edges and lies horizontal when closed. Its handle is {d} m from O. What is the minimum vertical upward force, in N, that must be applied to the handle to start lifting the trapdoor? (g = 10 m/s²)",
            "Eine homogene Holzklappe über der Kellertreppe eines Hauses hat die Masse {M} kg und die Breite {L} m. Die Klappe dreht sich um das Scharnier O an einer ihrer Kanten und liegt geschlossen waagerecht. Ihr Griff ist {d} m von O entfernt. Welche senkrecht nach oben gerichtete Kraft, in N, muss mindestens am Griff angreifen, damit sich die Klappe zu heben beginnt? (g = 10 m/s²)")),
          steps: X((w) => [
            w("Yük, kapağın kendi ağırlığıdır: m·g = {=M*10} N, kapağın ortasından (O'dan L/2 = {=L/2:2} m uzaktan) etki eder. Menteşe O bir uçta, yük ortada, el kuvveti tutamakta (2. sınıf kaldıraç).",
              "The load is the weight of the trapdoor itself: m·g = {=M*10} N, acting at its middle (L/2 = {=L/2:2} m from O). Hinge O at one end, load in the middle, effort at the handle (second-class lever).",
              "Die Last ist das Gewicht der Klappe selbst: m·g = {=M*10} N, es greift in ihrer Mitte an (L/2 = {=L/2:2} m von O). Scharnier O an einem Ende, Last in der Mitte, Kraft am Griff (Hebel zweiter Art)."),
            w("O'ya göre tork dengesi: F·d = m·g·L/2 ⇒ F = {=M*10}·{=L/2:2} / {d} = {=M*10*L/(2*d):1} N.",
              "Torque balance about O: F·d = m·g·L/2 ⇒ F = {=M*10}·{=L/2:2} / {d} = {=M*10*L/(2*d):1} N.",
              "Drehmomentgleichgewicht um O: F·d = m·g·L/2 ⇒ F = {=M*10}·{=L/2:2} / {d} = {=M*10*L/(2*d):1} N."),
          ]),
        },
      ],
    });
  }

  // ---------- fiz12-tork-net-tork-kolay: 2–3 kuvvetin bir eksene göre işaretli torkları → net tork ----------
  { // aile tork-net-tork
    const figs = {
      1: (v, f) => { // kondisyon bisikleti volanı: zincir dişlide sağa, fren keçesi kenarda sola (3,2 px/cm)
        const s = f.svg(340, 214), k = 3.2, cx = 112, cy = 114, Rk = v.R * k, rk = v.r * k;
        s.add(f.rect(cx - 6, cy + Rk + 2, 12, 202 - cy - Rk), f.ground(50, 180, 204),
          f.circle(cx, cy, Rk), f.circle(cx, cy, Rk - 6, "thin"), f.circle(cx, cy, rk), f.dot(cx, cy, 3), O_ET(f, cx + 8, cy + 11, "start"),
          f.line(cx, cy, cx - rk, cy, "thin"), f.text(cx - rk / 2, cy - 9, "r", { halo: true, size: 12 }),
          f.line(cx, cy, cx - Rk * 0.71, cy - Rk * 0.71, "thin"), f.text(cx - Rk * 0.71 - 6, cy - Rk * 0.71 - 6, "R", { a: "end", halo: true }),
          donOk(f, cx, cy, (Rk + rk) / 2, 35, 145),
          f.rect(cx - 10, cy - Rk - 12, 20, 10, "obj", 2), f.line(cx, cy - Rk - 12, cx, cy - Rk - 24),
          f.arrow(cx, cy - rk, cx + Rk + 44, cy - rk, "acc", 8), f.text(cx + Rk + 50, cy - rk, "T = " + f.n(v.T) + " N", { a: "start", cls: "b", halo: true }),
          f.arrow(cx, cy - Rk, cx - 58, cy - Rk, "acc", 8), f.text(cx - 42, cy - Rk - 13, "f = " + f.n(v.f) + " N", { cls: "b", halo: true }),
          bilgi(f, 330, 150, ["r = " + f.n(v.r) + " cm", "R = " + f.n(v.R) + " cm"]));
        return s;
      },
      2: (v, f) => { // kapı (üstten): öğrenci dik iter, öğretmen öbür yüzden θ açısıyla iter (240 px/m)
        const s = f.svg(340, 210), k = 240, xO = 40, yd = 100, x1 = xO + v.d1 * k, x2 = xO + v.d2 * k, th = v.th * D2R;
        const xs = x2 + 62 * Math.cos(th), ys = yd - 5 - 62 * Math.sin(th);
        s.add(f.duvar(xO - 6, yd - 44, yd + 44, -1), f.rect(xO, yd - 4, 276, 8, "obj", 1), f.circle(xO, yd, 4), f.dot(xO, yd, 1.8), O_ET(f, xO + 10, yd + 18, "start"),
          f.arrow(x1, yd + 58, x1, yd + 5, "acc", 8), f.text(x1 + 7, yd + 48, "F_1 = " + f.n(v.F1) + " N", { a: "start", cls: "b", halo: true }),
          f.arrow(xs, ys, x2, yd - 5, "acc", 8), f.text(xs + 6, ys - 6, "F_2 = " + f.n(v.F2) + " N", { a: "start", cls: "b", halo: true }),
          f.path(`M ${x2 + 24} ${yd - 5} A 24 24 0 0 0 ${(x2 + 24 * Math.cos(th)).toFixed(1)} ${(yd - 5 - 24 * Math.sin(th)).toFixed(1)}`, "thin"),
          f.text(x2 + 34 * Math.cos(th / 2) + 4, yd - 5 - 34 * Math.sin(th / 2), v.th + "°", { a: "start", halo: true, size: 12 }),
          f.dashed(x2, yd + 6, x2, 174), f.dashed(x1, yd + 62, x1, 198), f.dashed(xO, yd + 26, xO, 198),
          f.dimH(xO, x2, 174, "d_2 = " + f.n(v.d2) + " m", false, true), f.dimH(xO, x1, 198, "d_1 = " + f.n(v.d1) + " m", false, true),
          f.text(320, 22, FC(f, "üstten görünüş", "top view", "Ansicht von oben"), { a: "end", cls: "mut", halo: true }));
        return s;
      },
      3: (v, f) => { // atlıkarınca (üstten): F1 dış kenarda teğet, F2 iç çubukta teğet, F3 yarıçap doğrultusunda (50 px/m)
        const s = f.svg(340, 250), k = 50, cx = 195, cy = 128, Rk = v.R * k, rk = v.r * k, c = 0.71;
        s.add(f.circle(cx, cy, Rk), f.circle(cx, cy, rk, "thin"), f.dot(cx, cy, 3), O_ET(f, cx + 10, cy + 12, "start"),
          f.line(cx, cy, cx - Rk * c, cy + Rk * c, "thin"), f.text(cx - Rk * c - 6, cy + Rk * c + 8, "R = " + f.n(v.R) + " m", { a: "end", halo: true }),
          f.line(cx, cy, cx - rk * c, cy - rk * c, "thin"), f.text(cx - rk * c - 10, cy - rk * c - 12, "r = " + f.n(v.r) + " m", { a: "end", halo: true }),
          f.arrow(cx, cy - Rk, cx - 60, cy - Rk, "acc", 8), f.text(cx - 30, cy - Rk - 14, "F_1 = " + f.n(v.F1) + " N", { cls: "b", halo: true }),
          f.arrow(cx + rk, cy, cx + rk, cy + 52, "acc", 8), f.text(cx + rk + 7, cy + 44, "F_2 = " + f.n(v.F2) + " N", { a: "start", cls: "b", halo: true }),
          f.arrow(cx - Rk, cy, cx - Rk - 42, cy, "acc", 8), f.text(cx - Rk - 6, cy + 16, "F_3 = " + f.n(v.F3) + " N", { a: "end", cls: "b", halo: true }),
          f.text(330, 236, FC(f, "üstten görünüş", "top view", "Ansicht von oben"), { a: "end", cls: "mut", halo: true }));
        return s;
      },
      4: (v, f) => { // otopark bariyeri: direkte O, sağda kol + lamba, solda karşı ağırlık (60 px/m)
        const s = f.svg(340, 210), k = 60, xO = 74, yA = 110, xC = xO - v.c * k, xE = xO + v.L * k, xG = xO + (v.L * k) / 2, xT = xE - 10;
        s.add(f.ground(16, 334, 194), f.rect(xO - 7, yA + 4, 14, 90, "obj"), f.rect(xC - 14, yA - 5, xE - xC + 14, 10, "obj", 2),
          f.circle(xO, yA, 4), f.dot(xO, yA, 1.8), O_ET(f, xO + 12, yA + 18, "start"),
          f.rect(xC - 12, yA + 5, 24, 24, "obj"), f.arrow(xC, yA + 31, xC, yA + 62, "acc", 8), f.text(xC, yA + 76, f.n(v.G) + " N", { cls: "b", halo: true }),
          f.arrow(xG, yA + 6, xG, yA + 44, "acc", 8), f.text(xG + 8, yA + 36, f.n(v.Wk) + " N", { a: "start", cls: "b", halo: true }),
          f.circle(xT, yA - 12, 6), f.arrow(xT, yA + 6, xT, yA + 40, "acc", 8), f.text(xT - 8, yA + 34, f.n(v.Wl) + " N", { a: "end", cls: "b", halo: true }),
          f.dashed(xC, yA - 7, xC, 70), f.dashed(xO, yA - 7, xO, 44), f.dashed(xE, yA - 7, xE, 44),
          f.dimH(xC, xO, 70, f.n(v.c) + " m", false, true), f.dimH(xO, xE, 44, "L = " + f.n(v.L) + " m", false, true));
        return s;
      },
      5: (v, f) => { // bisiklet pedalı (yandan): krank kolları θ açısıyla, F1 öndeki, F2 arkadaki pedalda (5 px/cm)
        const s = f.svg(340, 232), xO = 170, yO = 96, Lk = v.L * 5, th = v.th * D2R, c = Math.cos(th), sn = Math.sin(th);
        const P1 = [xO + Lk * c, yO + Lk * sn], P2 = [xO - Lk * c, yO - Lk * sn];
        s.add(f.circle(xO, yO, 30), f.circle(xO, yO, 24, "thin"), f.dashed(xO, yO, xO + 118, yO),
          f.line(P2[0], P2[1], P1[0], P1[1], "ln thick"), f.dot(xO, yO, 3.5), f.rect(P1[0] - 12, P1[1] - 4, 24, 8, "obj", 2), f.rect(P2[0] - 12, P2[1] - 4, 24, 8, "obj", 2),
          f.path(`M ${xO + 46} ${yO} A 46 46 0 0 1 ${(xO + 46 * c).toFixed(1)} ${(yO + 46 * sn).toFixed(1)}`, "thin"),
          f.text(xO + 60 * Math.cos(th / 2) + 2, yO + 60 * Math.sin(th / 2), v.th + "°", { a: "start", halo: true, size: 12 }),
          f.text(xO + (Lk / 2) * c - 18 * sn - 4, yO + (Lk / 2) * sn + 18 * c + 6, "L = " + f.n(v.L) + " cm", { a: "end", halo: true }),
          f.arrow(P1[0], P1[1] + 6, P1[0], P1[1] + 44, "acc", 8), f.text(P1[0] + 8, P1[1] + 36, "F_1 = " + f.n(v.F1) + " N", { a: "start", cls: "b", halo: true }),
          f.arrow(P2[0], P2[1] + 6, P2[0], P2[1] + 40, "acc", 8), f.text(P2[0] - 8, P2[1] + 32, "F_2 = " + f.n(v.F2) + " N", { a: "end", cls: "b", halo: true }),
          O_ET(f, xO + 22, yO - 34), f.text(16, 222, FC(f, "öne doğru →", "forwards →", "nach vorn →"), { a: "start", cls: "mut", halo: true }));
        return s;
      },
    };
    QB.add({
      id: "fiz12-tork-net-tork-kolay", subject: "fizik", topic: "tork", grade: 12, level: 1,
      aile: "tork-net-tork", celdiriciIsaret: true,
      unit: "N·m",
      scenarios: [
        { // k1: kondisyon bisikleti volanı — zincir (dişli) ve fren keçesi (kenar) ters yönde
          vars: { r: { values: [6, 8, 10] }, T: { values: [150, 200, 250, 300] }, R: { values: [20, 24, 25] }, f: { values: [20, 30, 40] } },
          where: ["T * r - f * R >= 300"], decimals: 2,
          answer: "(T * r - f * R) / 100",
          distractors: ["(T * r + f * R) / 100", "T * r - f * R", "(T - f) * R / 100", "T * r / 100"],
          figure: figs[1],
          text: X((w) => w("Bir kondisyon bisikletinin volanı O ekseni çevresinde saat yönünde dönmektedir. Zincir, volana sabitlenmiş {r} cm yarıçaplı dişliyi en üst noktasından teğet olarak {T} N'luk kuvvetle sağa doğru çekiyor. Volanın {R} cm yarıçaplı kenarına üstten dayanan fren keçesi ise kenara teğet ve sola doğru {f} N'luk sürtünme kuvveti uyguluyor. Bu iki kuvvetin O eksenine göre net torkunun büyüklüğü kaç N·m'dir?",
            "The flywheel of an exercise bike turns clockwise about the axis O. The chain pulls the sprocket of radius {r} cm fixed to the flywheel at its highest point, tangentially to the right, with a force of {T} N. The brake pad resting on top of the rim of radius {R} cm exerts a friction force of {f} N on the rim, tangentially to the left. What is the magnitude of the net torque of these two forces about the axis O, in N·m?",
            "Das Schwungrad eines Heimtrainers dreht sich im Uhrzeigersinn um die Achse O. Die Kette zieht das mit dem Schwungrad verbundene Ritzel mit dem Radius {r} cm an seinem höchsten Punkt tangential nach rechts, mit einer Kraft von {T} N. Der oben auf dem Rand mit dem Radius {R} cm aufliegende Bremsfilz übt eine Reibungskraft von {f} N tangential nach links auf den Rand aus. Wie groß ist das Nettodrehmoment dieser beiden Kräfte bezüglich der Achse O, in N·m?")),
          steps: X((w) => [
            w("İki kuvvet de teğet olduğundan kuvvet kolları yarıçaplardır (metreye çevir). Zincir saat yönünde: τ<sub>z</sub> = {T}·{=r/100:2} = {=T*r/100:2} N·m; sürtünme saat yönünün tersine: τ<sub>f</sub> = {f}·{=R/100:2} = {=f*R/100:2} N·m.",
              "Both forces are tangential, so the lever arms are the radii (convert to metres). The chain turns it clockwise: τ<sub>c</sub> = {T}·{=r/100:2} = {=T*r/100:2} N·m; friction anticlockwise: τ<sub>f</sub> = {f}·{=R/100:2} = {=f*R/100:2} N·m.",
              "Beide Kräfte sind tangential, die Hebelarme sind also die Radien (in Meter umrechnen). Die Kette dreht im Uhrzeigersinn: τ<sub>K</sub> = {T}·{=r/100:2} = {=T*r/100:2} N·m; die Reibung gegen den Uhrzeigersinn: τ<sub>R</sub> = {f}·{=R/100:2} = {=f*R/100:2} N·m."),
            w("Saat yönünü + alırsak τ<sub>net</sub> = {=T*r/100:2} − {=f*R/100:2} = {=(T*r-f*R)/100:2} N·m (saat yönünde).",
              "Taking clockwise as +: τ<sub>net</sub> = {=T*r/100:2} − {=f*R/100:2} = {=(T*r-f*R)/100:2} N·m (clockwise).",
              "Mit dem Uhrzeigersinn als +: τ<sub>netto</sub> = {=T*r/100:2} − {=f*R/100:2} = {=(T*r-f*R)/100:2} N·m (im Uhrzeigersinn)."),
          ]),
        },
        { // k2: kapı (üstten) — dik itiş ve öbür yüzden açılı itiş, ters yönlü torklar
          vars: { d1: { values: [0.8, 0.9] }, F1: { values: [50, 60, 70] }, d2: { values: [0.3, 0.4, 0.5] }, F2: { values: [40, 50, 60] }, th: { values: [37, 53] } },
          decimals: 1,
          answer: "F1 * d1 - F2 * d2 * if(th == 37, 0.6, 0.8)",
          distractors: ["F1 * d1 - F2 * d2", "F1 * d1 + F2 * d2 * if(th == 37, 0.6, 0.8)", "F1 * d1 - F2 * d2 * if(th == 37, 0.8, 0.6)", "F1 * d1"],
          figure: figs[2],
          text: X((w) => w("Üstten görünüşü verilen bir sınıf kapısı, O menteşesi çevresinde dönebilmektedir. Bir öğrenci kapıyı açmak için O'dan {d1} m uzaktan kapı yüzeyine dik {F1} N'luk kuvvetle itiyor. Kapının öbür yüzündeki öğretmen ise O'dan {d2} m uzaktan, kapı yüzeyiyle {th}° açı yapan {F2} N'luk kuvvetle kapıyı kapatma yönünde itiyor. Kapıya etki eden net torkun O'ya göre büyüklüğü kaç N·m'dir? (sin 37° = 0,6; sin 53° = 0,8)",
            "A classroom door, shown from above, can turn about its hinge O. A student pushes the door open {d1} m from O with a force of {F1} N perpendicular to its surface. On the other side the teacher pushes it in the closing direction {d2} m from O with a force of {F2} N that makes an angle of {th}° with the door surface. What is the magnitude of the net torque on the door about O, in N·m? (sin 37° = 0.6; sin 53° = 0.8)",
            "Eine von oben dargestellte Klassenzimmertür kann sich um ihr Scharnier O drehen. Eine Schülerin drückt die Tür {d1} m von O entfernt mit einer Kraft von {F1} N senkrecht zur Türfläche auf. Auf der anderen Seite drückt die Lehrkraft {d2} m von O entfernt mit einer Kraft von {F2} N, die mit der Türfläche einen Winkel von {th}° bildet, in Schließrichtung. Wie groß ist das Nettodrehmoment auf die Tür bezüglich O, in N·m? (sin 37° = 0,6; sin 53° = 0,8)")),
          steps: X((w) => [
            w("Açılı kuvvette yalnız kapıya dik bileşen tork yapar: τ<sub>2</sub> = F<sub>2</sub>·d<sub>2</sub>·sin {th}° = {F2}·{d2}·{=if(th==37,0.6,0.8):1} = {=F2*d2*if(th==37,0.6,0.8):1} N·m (kapatma yönü). Dik itişin torku τ<sub>1</sub> = {F1}·{d1} = {=F1*d1:1} N·m (açma yönü).",
              "For the slanted force only the component perpendicular to the door produces torque: τ<sub>2</sub> = F<sub>2</sub>·d<sub>2</sub>·sin {th}° = {F2}·{d2}·{=if(th==37,0.6,0.8):1} = {=F2*d2*if(th==37,0.6,0.8):1} N·m (closing). Torque of the perpendicular push τ<sub>1</sub> = {F1}·{d1} = {=F1*d1:1} N·m (opening).",
              "Bei der schrägen Kraft erzeugt nur die zur Tür senkrechte Komponente ein Drehmoment: τ<sub>2</sub> = F<sub>2</sub>·d<sub>2</sub>·sin {th}° = {F2}·{d2}·{=if(th==37,0.6,0.8):1} = {=F2*d2*if(th==37,0.6,0.8):1} N·m (schließend). Drehmoment des senkrechten Drückens τ<sub>1</sub> = {F1}·{d1} = {=F1*d1:1} N·m (öffnend)."),
            w("Torklar ters yönlüdür: τ<sub>net</sub> = {=F1*d1:1} − {=F2*d2*if(th==37,0.6,0.8):1} = {=F1*d1-F2*d2*if(th==37,0.6,0.8):1} N·m (açma yönünde).",
              "The torques are opposite: τ<sub>net</sub> = {=F1*d1:1} − {=F2*d2*if(th==37,0.6,0.8):1} = {=F1*d1-F2*d2*if(th==37,0.6,0.8):1} N·m (opening direction).",
              "Die Drehmomente sind entgegengesetzt: τ<sub>netto</sub> = {=F1*d1:1} − {=F2*d2*if(th==37,0.6,0.8):1} = {=F1*d1-F2*d2*if(th==37,0.6,0.8):1} N·m (in Öffnungsrichtung)."),
          ]),
        },
        { // k3: atlıkarınca (üstten) — iki teğet kuvvet ters yönde, yarıçap doğrultusundaki kuvvet tork yapmaz
          vars: { R: { values: [1.5, 2] }, r: { values: [0.8, 1] }, F1: { values: [60, 80, 100] }, F2: { values: [50, 60, 80] }, F3: { values: [100, 120, 150] } },
          where: ["F1 > F2"], decimals: 1,
          answer: "F1 * R - F2 * r",
          distractors: ["F1 * R - F2 * r + F3 * R", "F1 * R + F2 * r", "(F1 - F2) * R", "F1 * R"],
          figure: figs[3],
          text: X((w) => w("Bir parktaki atlıkarıncanın üstten görünüşü şekildedir; atlıkarınca, merkezindeki düşey O ekseni çevresinde dönebilir. Bir çocuk {R} m yarıçaplı dış kenara teğet olarak {F1} N'luk kuvvetle saat yönünün tersine iterken, başka bir çocuk O'dan {r} m uzaktaki tutunma çubuğuna teğet olarak {F2} N'luk kuvveti ters yönde uyguluyor. Bu sırada bir yetişkin dış kenardan, merkezden dışarı doğru (yarıçap doğrultusunda) {F3} N'luk kuvvetle çekiyor. Atlıkarıncaya etki eden net torkun O'ya göre büyüklüğü kaç N·m'dir?",
            "The figure shows a playground roundabout from above; it can turn about the vertical axis O at its centre. One child pushes tangentially on the outer rim of radius {R} m with a force of {F1} N anticlockwise, while another child applies a force of {F2} N in the opposite sense, tangentially on the hand rail {r} m from O. Meanwhile an adult pulls on the outer rim with a force of {F3} N directed away from the centre (along the radius). What is the magnitude of the net torque on the roundabout about O, in N·m?",
            "Die Abbildung zeigt ein Spielplatzkarussell von oben; es kann sich um die senkrechte Achse O in seiner Mitte drehen. Ein Kind schiebt tangential am äußeren Rand mit dem Radius {R} m mit einer Kraft von {F1} N gegen den Uhrzeigersinn, während ein anderes Kind tangential an der Haltestange {r} m von O entfernt eine Kraft von {F2} N in der Gegenrichtung ausübt. Gleichzeitig zieht ein Erwachsener am äußeren Rand mit einer Kraft von {F3} N vom Mittelpunkt weg (in Richtung des Radius). Wie groß ist das Nettodrehmoment auf das Karussell bezüglich O, in N·m?")),
          steps: X((w) => [
            w("Yarıçap doğrultusundaki F<sub>3</sub>'ün etki çizgisi O'dan geçer; kuvvet kolu sıfır olduğundan tork yapmaz. Teğet kuvvetlerin kuvvet kolları yarıçaplardır: τ<sub>1</sub> = {F1}·{R} = {=F1*R:1} N·m (saat yönünün tersi), τ<sub>2</sub> = {F2}·{r} = {=F2*r:1} N·m (saat yönü).",
              "The line of action of the radial force F<sub>3</sub> passes through O; its lever arm is zero, so it produces no torque. The lever arms of the tangential forces are the radii: τ<sub>1</sub> = {F1}·{R} = {=F1*R:1} N·m (anticlockwise), τ<sub>2</sub> = {F2}·{r} = {=F2*r:1} N·m (clockwise).",
              "Die Wirkungslinie der radialen Kraft F<sub>3</sub> geht durch O; ihr Hebelarm ist null, sie erzeugt also kein Drehmoment. Die Hebelarme der tangentialen Kräfte sind die Radien: τ<sub>1</sub> = {F1}·{R} = {=F1*R:1} N·m (gegen den Uhrzeigersinn), τ<sub>2</sub> = {F2}·{r} = {=F2*r:1} N·m (im Uhrzeigersinn)."),
            w("τ<sub>net</sub> = {=F1*R:1} − {=F2*r:1} = {=F1*R-F2*r:1} N·m (saat yönünün tersine).",
              "τ<sub>net</sub> = {=F1*R:1} − {=F2*r:1} = {=F1*R-F2*r:1} N·m (anticlockwise).",
              "τ<sub>netto</sub> = {=F1*R:1} − {=F2*r:1} = {=F1*R-F2*r:1} N·m (gegen den Uhrzeigersinn)."),
          ]),
        },
        { // k4: otopark bariyeri — kol ağırlığı (ortada), lamba (uçta) ve karşı ağırlık (öbür yanda)
          vars: { L: { values: [3, 3.5, 4] }, Wk: { values: [60, 80, 100] }, Wl: { values: [10, 15, 20] }, G: { values: [150, 200, 250] }, c: { values: [0.4, 0.5, 0.6] } },
          where: ["Wk * L / 2 - G * c >= 10"], decimals: 1,
          answer: "Wk * L / 2 + Wl * L - G * c",
          distractors: ["Wk * L / 2 - G * c", "Wk * L / 2 + Wl * L + G * c", "Wk * L / 2 + Wl * L", "(Wk + Wl) * L / 2 - G * c"],
          figure: figs[4],
          text: X((w) => w("Bir otoparkın girişindeki bariyer kolu, direğin üstündeki O ekseni çevresinde dönebilmektedir. Türdeş kolun uzunluğu {L} m, ağırlığı {Wk} N'dur ve kol O'nun sağında yatay durmaktadır. Kolun ucunda {Wl} N ağırlığında bir uyarı lambası vardır. O'nun solunda, O'dan {c} m uzakta {G} N ağırlığında bir karşı ağırlık bulunmaktadır. Motor kolu serbest bıraktığı anda ağırlık kuvvetlerinin O'ya göre net torkunun büyüklüğü kaç N·m'dir?",
            "The arm of a barrier at a car park entrance can turn about the axis O at the top of its post. The uniform arm is {L} m long, weighs {Wk} N and lies horizontally to the right of O. At the end of the arm there is a warning lamp weighing {Wl} N. To the left of O, {c} m from it, there is a counterweight weighing {G} N. At the moment the motor releases the arm, what is the magnitude of the net torque of the weights about O, in N·m?",
            "Der Schlagbaum an einer Parkplatzeinfahrt kann sich um die Achse O oben am Pfosten drehen. Der homogene Baum ist {L} m lang, wiegt {Wk} N und liegt waagerecht rechts von O. Am Ende des Baums sitzt eine Warnlampe mit dem Gewicht {Wl} N. Links von O, {c} m von O entfernt, befindet sich ein Gegengewicht mit dem Gewicht {G} N. Wie groß ist in dem Moment, in dem der Motor den Baum freigibt, das Nettodrehmoment der Gewichtskräfte bezüglich O, in N·m?")),
          steps: X((w) => [
            w("Türdeş kolun ağırlığı ortasından (O'dan L/2 = {=L/2:2} m) etki eder. Saat yönündeki torklar: {Wk}·{=L/2:2} + {Wl}·{L} = {=Wk*L/2+Wl*L:1} N·m. Saat yönünün tersindeki tork: {G}·{c} = {=G*c:1} N·m.",
              "The weight of the uniform arm acts at its middle (L/2 = {=L/2:2} m from O). Clockwise torques: {Wk}·{=L/2:2} + {Wl}·{L} = {=Wk*L/2+Wl*L:1} N·m. Anticlockwise torque: {G}·{c} = {=G*c:1} N·m.",
              "Das Gewicht des homogenen Baums greift in seiner Mitte an (L/2 = {=L/2:2} m von O). Drehmomente im Uhrzeigersinn: {Wk}·{=L/2:2} + {Wl}·{L} = {=Wk*L/2+Wl*L:1} N·m. Drehmoment gegen den Uhrzeigersinn: {G}·{c} = {=G*c:1} N·m."),
            w("τ<sub>net</sub> = {=Wk*L/2+Wl*L:1} − {=G*c:1} = {=Wk*L/2+Wl*L-G*c:1} N·m (saat yönünde: kol aşağı iner).",
              "τ<sub>net</sub> = {=Wk*L/2+Wl*L:1} − {=G*c:1} = {=Wk*L/2+Wl*L-G*c:1} N·m (clockwise: the arm comes down).",
              "τ<sub>netto</sub> = {=Wk*L/2+Wl*L:1} − {=G*c:1} = {=Wk*L/2+Wl*L-G*c:1} N·m (im Uhrzeigersinn: der Baum senkt sich)."),
          ]),
        },
        { // k5: bisiklet pedalı — düşey kuvvetlerin kuvvet kolu L·cos θ, iki pedal ters yönde
          vars: { L: { values: [16, 17, 18] }, F1: { values: [300, 400, 500] }, F2: { values: [50, 70, 90] }, th: { values: [37, 53] } },
          decimals: 2,
          answer: "(F1 - F2) * L / 100 * if(th == 37, 0.8, 0.6)",
          distractors: ["(F1 - F2) * L / 100", "(F1 + F2) * L / 100 * if(th == 37, 0.8, 0.6)", "(F1 - F2) * L / 100 * if(th == 37, 0.6, 0.8)", "F1 * L / 100 * if(th == 37, 0.8, 0.6)"],
          figure: figs[5],
          text: X((w) => w("Bir bisikletin pedal kolları (krank) aynı doğru üzerindedir ve her birinin uzunluğu {L} cm'dir. Şekildeki anda öndeki pedal kolu yatayla {th}° açı yapacak biçimde aşağı eğik, arkadaki kol ise aynı doğrultuda yukarıdadır. Bisikletçi öndeki pedala düşey aşağı {F1} N, ayağını kaldırmadığı arkadaki pedala da düşey aşağı {F2} N'luk kuvvet uyguluyor. Pedal kollarına etki eden net torkun dişli ekseni O'ya göre büyüklüğü kaç N·m'dir? (sin 37° = cos 53° = 0,6; cos 37° = sin 53° = 0,8)",
            "The pedal cranks of a bicycle lie on one straight line and each is {L} cm long. At the instant shown the front crank points downwards at {th}° to the horizontal, and the rear crank points upwards along the same line. The cyclist pushes vertically down on the front pedal with {F1} N and, not lifting the other foot, also pushes vertically down on the rear pedal with {F2} N. What is the magnitude of the net torque on the cranks about the chainring axis O, in N·m? (sin 37° = cos 53° = 0.6; cos 37° = sin 53° = 0.8)",
            "Die Tretkurbeln eines Fahrrads liegen auf einer Geraden und sind je {L} cm lang. Im gezeigten Augenblick zeigt die vordere Kurbel unter {th}° zur Waagerechten nach unten, die hintere auf derselben Linie nach oben. Die Radfahrerin drückt das vordere Pedal mit {F1} N senkrecht nach unten und, weil sie den anderen Fuß nicht anhebt, das hintere Pedal mit {F2} N ebenfalls senkrecht nach unten. Wie groß ist das Nettodrehmoment auf die Kurbeln bezüglich der Kettenblattachse O, in N·m? (sin 37° = cos 53° = 0,6; cos 37° = sin 53° = 0,8)")),
          steps: X((w) => [
            w("Düşey kuvvetin kuvvet kolu, O'dan etki çizgisine olan yatay uzaklıktır: d = L·cos {th}° = {=L/100:2}·{=if(th==37,0.8,0.6):1} = {=L/100*if(th==37,0.8,0.6):3} m (iki pedal için aynı). Öndeki pedal kolu ileri, arkadaki geri döndürmeye çalışır.",
              "The lever arm of a vertical force is the horizontal distance from O to its line of action: d = L·cos {th}° = {=L/100:2}·{=if(th==37,0.8,0.6):1} = {=L/100*if(th==37,0.8,0.6):3} m (the same for both pedals). The front pedal turns the cranks forwards, the rear one backwards.",
              "Der Hebelarm einer senkrechten Kraft ist der waagerechte Abstand von O zu ihrer Wirkungslinie: d = L·cos {th}° = {=L/100:2}·{=if(th==37,0.8,0.6):1} = {=L/100*if(th==37,0.8,0.6):3} m (für beide Pedale gleich). Das vordere Pedal dreht die Kurbeln vorwärts, das hintere rückwärts."),
            w("τ<sub>net</sub> = (F<sub>1</sub> − F<sub>2</sub>)·d = {=F1-F2}·{=L/100*if(th==37,0.8,0.6):3} = {=(F1-F2)*L/100*if(th==37,0.8,0.6):2} N·m (ileri yönde).",
              "τ<sub>net</sub> = (F<sub>1</sub> − F<sub>2</sub>)·d = {=F1-F2}·{=L/100*if(th==37,0.8,0.6):3} = {=(F1-F2)*L/100*if(th==37,0.8,0.6):2} N·m (forwards).",
              "τ<sub>netto</sub> = (F<sub>1</sub> − F<sub>2</sub>)·d = {=F1-F2}·{=L/100*if(th==37,0.8,0.6):3} = {=(F1-F2)*L/100*if(th==37,0.8,0.6):2} N·m (vorwärts)."),
          ]),
        },
      ],
    });
  }
  // ---------- fiz12-tork-kutleli-makara-zor: kütleli makara/tambur — 1) tork + Newton → ivme, 2) türetilen nicelik ----------
  { // aile tork-kutleli-makara
    const figs = {
      1: (v, f) => { // kablo makarası sehpada; kablo alttan yatay çekiliyor (110 px/m)
        const s = f.svg(340, 206), k = 100, cx = 104, cy = 102, Rk = v.R * k, yb = cy + Rk;
        s.add(f.line(cx, cy, cx - 46, 196), f.line(cx, cy, cx + 46, 196), f.ground(30, 330, 196),
          f.circle(cx, cy, Rk), f.circle(cx, cy, Rk * 0.45, "thin"), f.dot(cx, cy, 3),
          f.line(cx, cy, cx + Rk * 0.71, cy - Rk * 0.71, "thin"), f.text(cx + Rk * 0.71 + 6, cy - Rk * 0.71 - 6, "R", { a: "start", halo: true }),
          donOk(f, cx, cy, Rk * 0.7, 250, 200),
          f.line(cx, yb, 250, yb), f.arrow(250, yb, 300, yb, "acc", 8), f.text(276, yb - 14, "F = " + f.n(v.F) + " N", { cls: "b", halo: true }),
          bilgi(f, 330, 22, ["M = " + f.n(v.M) + " kg", "R = " + f.n(v.R) + " m", "t = " + f.n(v.t) + " s"]));
        return s;
      },
      2: (v, f) => { // yatağında sürtünme torku olan disk makara; sarılı ipte asılı cisim, yere h
        const s = f.svg(340, 214), k = 200, cx = 120, cy = 62, Rk = v.R * k, xr = cx + Rk;
        s.add(f.tavan(80, 160, 14), f.line(cx, 14, cx, cy), f.circle(cx, cy, Rk), f.dot(cx, cy, 3),
          f.line(cx, cy, cx - Rk * 0.71, cy + Rk * 0.71, "thin"), f.text(cx - Rk * 0.71 - 6, cy + Rk * 0.71 + 6, "R", { a: "end", halo: true }),
          f.line(xr, cy, xr, 130), f.rect(xr - 15, 130, 30, 26, "obj"), f.text(xr + 22, 143, "m = " + f.n(v.m) + " kg", { a: "start", halo: true }),
          f.ground(40, 320, 200), f.dimV(xr - 30, 156, 200, "h = " + f.n(v.h) + " m", true, true),
          f.text(cx + Rk + 12, cy - 18, FC(f, "τ_s", "τ_f", "τ_R") + " = " + f.n(v.tau) + " N·m", { a: "start", halo: true }),
          bilgi(f, 330, 70, ["M = " + f.n(v.Mp) + " kg", "R = " + f.n(v.R) + " m"]));
        return s;
      },
      3: (v, f) => { // basamaklı makara: büyük diskte K (sağ), küçük diskte L (sol)
        const s = f.svg(340, 250), k = 200, cx = 170, cy = 84, r1 = v.r1 * k, r2 = v.r2 * k;
        s.add(f.rect(cx - 70, 4, 140, 8, "obj"), f.line(cx - 50, 12, cx, cy), f.line(cx + 50, 12, cx, cy), f.circle(cx, cy, r1), f.circle(cx, cy, r2), f.dot(cx, cy, 3),
          f.line(cx, cy, cx + r1 * 0.71, cy - r1 * 0.71, "thin"), f.text(cx + r1 * 0.71 + 8, cy - r1 * 0.71 + 6, "r_1", { a: "start", halo: true }),
          f.line(cx, cy, cx, cy + r2, "thin"), f.text(cx + 7, cy + r2 / 2 + 2, "r_2", { a: "start", halo: true, size: 12 }),
          f.line(cx + r1, cy, cx + r1, 172), f.rect(cx + r1 - 15, 172, 30, 28, "obj"), f.text(cx + r1, 186, "K", { cls: "b" }), f.text(cx + r1 + 22, 186, f.n(v.m1) + " kg", { a: "start", halo: true }),
          f.line(cx - r2, cy, cx - r2, 160), f.rect(cx - r2 - 14, 160, 28, 26, "obj"), f.text(cx - r2, 173, "L", { cls: "b" }), f.text(cx - r2 - 21, 173, f.n(v.m2) + " kg", { a: "end", halo: true }),
          bilgi(f, 12, 222, ["r_1 = " + f.n(v.r1) + " m, r_2 = " + f.n(v.r2) + " m", "I = " + f.n(v.I) + " kg·m²"], "start"));
        return s;
      },
      4: (v, f) => { // asansör: tahrik kasnağı üstte, solda kabin, sağda karşı ağırlık
        const s = f.svg(340, 250), k = 100, cx = 170, cy = 66, Rk = v.R * k, xk = cx - Rk, xd = cx + Rk;
        s.add(f.tavan(cx - 40, cx + 40, 8), f.line(cx, 8, cx, cy), f.circle(cx, cy, Rk), f.dot(cx, cy, 3),
          f.line(xk, cy, xk, 126), f.rect(xk - 34, 126, 68, 78, "obj", 2), f.text(xk, 152, FC(f, "kabin", "cabin", "Kabine"), { halo: true }), f.text(xk, 176, f.n(v.mk) + " kg", { halo: true }),
          f.line(xd, cy, xd, 100), f.rect(xd - 10, 100, 20, 58, "obj"), f.text(xd + 16, 128, f.n(v.md) + " kg", { a: "start", halo: true }),
          f.ground(40, 300, 236), f.arrow(xk - 48, 196, xk - 48, 144, "acc", 8), f.text(xk - 54, 170, "h = " + f.n(v.h) + " m", { a: "end", halo: true }),
          bilgi(f, 330, 22, ["R = " + f.n(v.R) + " m", "I = " + f.n(v.I) + " kg·m²"]));
        return s;
      },
      5: (v, f) => { // dönen platform: milde r yarıçaplı makara, ip masa kenarındaki küçük makaradan cisme (yandan)
        const s = f.svg(340, 220), xa = 100, yt = 116, ys = 96, xp = 262;
        s.add(f.rect(30, 46, 140, 10, "obj", 2), f.dashed(xa, 34, xa, 112), f.line(xa, 56, xa, yt), f.rect(xa - 12, ys - 8, 24, 16, "obj", 2),
          f.text(xa - 18, ys, "r = " + f.n(v.r) + " cm", { a: "end", halo: true }), bilgi(f, 330, 22, ["m = " + f.n(v.m) + " kg", "h = " + f.n(v.h) + " m", "t = " + f.n(v.t) + " s"]),
          f.rect(20, yt, xp - 14, 8, "obj"), f.line(40, yt + 8, 40, 206), f.line(xp - 20, yt + 8, xp - 20, 206), f.ground(10, 334, 206),
          f.line(xa + 12, ys - 6, xp, ys - 6), f.circle(xp, ys + 2, 8), f.dot(xp, ys + 2, 2), f.line(xp, yt + 8, xp, ys + 2, "thin"),
          f.line(xp + 8, ys + 2, xp + 8, 150), f.rect(xp - 4, 150, 24, 20, "obj"), f.text(xp + 26, 160, "m", { a: "start", halo: true }),
          f.dimV(xp + 40, 170, 206, "h", false, true),
          f.text(100, 26, FC(f, "platform", "platform", "Plattform"), { cls: "mut", halo: true }));
        return s;
      },
    };
    QB.add({
      id: "fiz12-tork-kutleli-makara-zor", subject: "fizik", topic: "tork", grade: 12, level: 3,
      aile: "tork-kutleli-makara", celdiriciIsaret: true,
      unit: "m",
      scenarios: [
        { // k1: kablo makarası — sabit kuvvetle çekilen kablo: α → çözülen kablo uzunluğu
          vars: { M: { values: [50, 60, 80, 100] }, R: { values: [0.4, 0.6, 0.8] }, F: { values: [20, 30, 40] }, t: { values: [2, 3, 4] } },
          where: [ex("F * t * t / M", 2)], unit: "m", decimals: 2,
          answer: "F * t * t / M",
          distractors: ["F * t * t / (2 * M)", "F * t * t / (M * R)", "2 * F * t * t / M", "F * t * t / (3 * M)"],
          figure: figs[1],
          text: X((w) => w("Bir şantiyede {M} kg kütleli ve {R} m yarıçaplı kablo makarası, yatay ve sürtünmesiz bir mil çevresinde dönebilen bir sehpaya takılıdır. Makara homojen bir disk gibi alınacaktır (I = ½·M·R²; kablonun kütlesi önemsiz). Durgun makaranın altından çıkan kablonun ucu, bir işçi tarafından yatay ve sabit {F} N'luk kuvvetle çekiliyor; kablo makarada kaymıyor. {t} s sonunda makaradan kaç m kablo çözülmüş olur?",
            "On a building site a cable reel of mass {M} kg and radius {R} m is mounted on a stand on which it can turn about a horizontal, frictionless axle. Treat the reel as a uniform disc (I = ½·M·R²; the mass of the cable is negligible). A worker pulls the end of the cable, which leaves the bottom of the reel at rest, horizontally with a constant force of {F} N; the cable does not slip on the reel. How many metres of cable have been unwound after {t} s?",
            "Auf einer Baustelle ist eine Kabeltrommel der Masse {M} kg mit dem Radius {R} m auf einem Gestell montiert, auf dem sie sich um eine waagerechte, reibungsfreie Achse drehen kann. Die Trommel wird als homogene Scheibe betrachtet (I = ½·M·R²; die Masse des Kabels ist vernachlässigbar). Ein Arbeiter zieht das unten von der ruhenden Trommel abgehende Kabelende waagerecht mit der konstanten Kraft {F} N; das Kabel rutscht nicht auf der Trommel. Wie viele Meter Kabel sind nach {t} s abgewickelt?")),
          steps: X((w) => [
            w("1. adım (dönme dinamiği): τ = F·R ve τ = I·α ⇒ α = F·R/(½·M·R²) = 2F/(M·R) = {=2*F/(M*R):2} rad/s². Kablonun ivmesi a = α·R = 2F/M = {=2*F/M:2} m/s².",
              "Step 1 (rotational dynamics): τ = F·R and τ = I·α ⇒ α = F·R/(½·M·R²) = 2F/(M·R) = {=2*F/(M*R):2} rad/s². Acceleration of the cable a = α·R = 2F/M = {=2*F/M:2} m/s².",
              "Schritt 1 (Drehdynamik): τ = F·R und τ = I·α ⇒ α = F·R/(½·M·R²) = 2F/(M·R) = {=2*F/(M*R):2} rad/s². Beschleunigung des Kabels a = α·R = 2F/M = {=2*F/M:2} m/s²."),
            w("2. adım (kinematik): kablo durgun hâlden sabit ivmeyle çekilir: s = ½·a·t² = ½·{=2*F/M:2}·{t}² = {=F*t*t/M:2} m.",
              "Step 2 (kinematics): the cable starts from rest with constant acceleration: s = ½·a·t² = ½·{=2*F/M:2}·{t}² = {=F*t*t/M:2} m.",
              "Schritt 2 (Kinematik): das Kabel startet aus der Ruhe mit konstanter Beschleunigung: s = ½·a·t² = ½·{=2*F/M:2}·{t}² = {=F*t*t/M:2} m."),
          ]),
        },
        { // k2: yatağında sürtünme torku olan makara — ivme, sonra yere iniş süresi
          vars: { m: { values: [1, 1.5, 2] }, Mp: { values: [2, 3, 4] }, R: { values: [0.1, 0.2] }, tau: { values: [0.2, 0.3, 0.4] }, h: { values: [1, 1.5, 2] } },
          where: ["m * 10 - tau / R >= 4", yb5("sqrt(2 * h * (m + Mp / 2) / (m * 10 - tau / R))", 2)], unit: "s", decimals: 2,
          answer: "sqrt(2 * h * (m + Mp / 2) / (m * 10 - tau / R))",
          distractors: ["sqrt(2 * h * (m + Mp / 2) / (m * 10))", "sqrt(2 * h * m / (m * 10 - tau / R))", "sqrt(2 * h / 10)", "sqrt(2 * h * (m + Mp) / (m * 10 - tau / R))"],
          figure: figs[2],
          text: X((w) => w("Bir laboratuvar deneyinde {Mp} kg kütleli ve {R} m yarıçaplı homojen disk biçimli bir makara (I = ½·M·R²) yatay bir mile takılıdır; makaranın yatağında hareket boyunca sabit kalan τ<sub>s</sub> = {tau} N·m'lik bir sürtünme torku vardır. Makaraya sarılı hafif ipin ucuna {m} kg kütleli bir cisim asılıyor ve cisim yerden {h} m yükseklikten durgun hâlde serbest bırakılıyor. İp makarada kaymadığına göre cisim kaç s'de yere ulaşır? (g = 10 m/s²)",
            "In a laboratory experiment a pulley shaped like a uniform disc (I = ½·M·R²) with a mass of {Mp} kg and a radius of {R} m is mounted on a horizontal axle; in its bearing there is a friction torque of τ<sub>f</sub> = {tau} N·m that stays constant during the motion. A body of mass {m} kg hangs from the end of a light string wound round the pulley and is released from rest {h} m above the floor. The string does not slip on the pulley. After how many seconds does the body reach the floor? (g = 10 m/s²)",
            "Bei einem Laborversuch ist eine Rolle in Form einer homogenen Scheibe (I = ½·M·R²) mit der Masse {Mp} kg und dem Radius {R} m auf einer waagerechten Achse gelagert; im Lager wirkt ein während der Bewegung konstantes Reibungsmoment τ<sub>R</sub> = {tau} N·m. Am Ende einer leichten, auf die Rolle gewickelten Schnur hängt ein Körper der Masse {m} kg, der {h} m über dem Boden aus der Ruhe losgelassen wird. Die Schnur rutscht nicht auf der Rolle. Nach wie vielen Sekunden erreicht der Körper den Boden? (g = 10 m/s²)")),
          steps: X((w) => [
            w("1. adım (dinamik): cisim m·g − T = m·a; makara T·R − τ<sub>s</sub> = I·α = ½·M·R²·(a/R) ⇒ T = ½·M·a + τ<sub>s</sub>/R. Taraf tarafa toplanırsa a = (m·g − τ<sub>s</sub>/R)/(m + M/2) = {=(m*10-tau/R)/(m+Mp/2):3} m/s².",
              "Step 1 (dynamics): body m·g − T = m·a; pulley T·R − τ<sub>f</sub> = I·α = ½·M·R²·(a/R) ⇒ T = ½·M·a + τ<sub>f</sub>/R. Adding the equations gives a = (m·g − τ<sub>f</sub>/R)/(m + M/2) = {=(m*10-tau/R)/(m+Mp/2):3} m/s².",
              "Schritt 1 (Dynamik): Körper m·g − T = m·a; Rolle T·R − τ<sub>R</sub> = I·α = ½·M·R²·(a/R) ⇒ T = ½·M·a + τ<sub>R</sub>/R. Addiert man die Gleichungen, folgt a = (m·g − τ<sub>R</sub>/R)/(m + M/2) = {=(m*10-tau/R)/(m+Mp/2):3} m/s²."),
            w("2. adım (kinematik): h = ½·a·t² ⇒ t = √(2h/a) = √(2·{h}/{=(m*10-tau/R)/(m+Mp/2):3}) = {=sqrt(2*h*(m+Mp/2)/(m*10-tau/R)):2} s.",
              "Step 2 (kinematics): h = ½·a·t² ⇒ t = √(2h/a) = √(2·{h}/{=(m*10-tau/R)/(m+Mp/2):3}) = {=sqrt(2*h*(m+Mp/2)/(m*10-tau/R)):2} s.",
              "Schritt 2 (Kinematik): h = ½·a·t² ⇒ t = √(2h/a) = √(2·{h}/{=(m*10-tau/R)/(m+Mp/2):3}) = {=sqrt(2*h*(m+Mp/2)/(m*10-tau/R)):2} s."),
          ]),
        },
        { // k3: basamaklı makara — açısal ivme, sonra yukarı çıkan cismin ipindeki gerilme
          vars: { r1: { values: [0.2, 0.3] }, r2: { values: [0.1, 0.15] }, m1: { values: [2, 3, 4] }, m2: { values: [2, 3, 4, 5] }, I: { values: [0.1, 0.2, 0.3] },
            al: "10 * (m1 * r1 - m2 * r2) / (I + m1 * r1 * r1 + m2 * r2 * r2)" },
          where: ["m1 * r1 - m2 * r2 >= 0.2", yb5("m2 * (10 + al * r2)", 2)], unit: "N", decimals: 2,
          answer: "m2 * (10 + al * r2)",
          distractors: ["m2 * 10", "m2 * (10 + al * r1)", "m2 * (10 - al * r2)", "m2 * (10 + 10 * (m1 * r1 - m2 * r2) / (m1 * r1 * r1 + m2 * r2 * r2) * r2)"],
          figure: figs[3],
          text: X((w) => w("Bir fizik laboratuvarındaki basamaklı makara, aynı eksene sabitlenmiş r<sub>1</sub> = {r1} m ve r<sub>2</sub> = {r2} m yarıçaplı iki diskten oluşur; makaranın eksenine göre eylemsizlik momenti {I} kg·m²'dir ve eksen sürtünmesizdir. Büyük diske sarılı ipin ucunda {m1} kg kütleli K cismi, küçük diske ters yönde sarılı ipin ucunda {m2} kg kütleli L cismi asılıdır. Sistem durgun hâlden serbest bırakıldığında K aşağı inerken L yukarı çıkıyor. L'yi taşıyan ipteki gerilme kuvveti kaç N'dur? (g = 10 m/s²; iplerin kütlesi önemsiz)",
            "A stepped pulley in a physics laboratory consists of two discs of radii r<sub>1</sub> = {r1} m and r<sub>2</sub> = {r2} m fixed on the same axle; its moment of inertia about the axle is {I} kg·m² and the axle is frictionless. Body K of mass {m1} kg hangs from a string wound round the large disc, and body L of mass {m2} kg from a string wound the opposite way round the small disc. When the system is released from rest, K moves down and L moves up. What is the tension in the string holding L, in N? (g = 10 m/s²; the strings are massless)",
            "Eine Stufenrolle im Physiklabor besteht aus zwei auf derselben Achse befestigten Scheiben mit den Radien r<sub>1</sub> = {r1} m und r<sub>2</sub> = {r2} m; ihr Trägheitsmoment bezüglich der Achse beträgt {I} kg·m², die Achse ist reibungsfrei. Am Faden auf der großen Scheibe hängt der Körper K mit der Masse {m1} kg, am entgegengesetzt auf die kleine Scheibe gewickelten Faden der Körper L mit der Masse {m2} kg. Wird das System aus der Ruhe losgelassen, sinkt K und L steigt. Wie groß ist die Zugkraft im Faden, der L trägt, in N? (g = 10 m/s²; Fäden masselos)")),
          steps: X((w) => [
            w("1. adım (tork ile açısal ivme): K'nin ivmesi α·r<sub>1</sub>, L'ninki α·r<sub>2</sub>'dir. Makara ve iki cisim için eksene göre m<sub>K</sub>·g·r<sub>1</sub> − m<sub>L</sub>·g·r<sub>2</sub> = (I + m<sub>K</sub>·r<sub>1</sub>² + m<sub>L</sub>·r<sub>2</sub>²)·α ⇒ α = {=al:3} rad/s².",
              "Step 1 (angular acceleration from torque): K accelerates at α·r<sub>1</sub> and L at α·r<sub>2</sub>. For the pulley and the two bodies about the axle m<sub>K</sub>·g·r<sub>1</sub> − m<sub>L</sub>·g·r<sub>2</sub> = (I + m<sub>K</sub>·r<sub>1</sub>² + m<sub>L</sub>·r<sub>2</sub>²)·α ⇒ α = {=al:3} rad/s².",
              "Schritt 1 (Winkelbeschleunigung aus dem Drehmoment): K beschleunigt mit α·r<sub>1</sub>, L mit α·r<sub>2</sub>. Für Rolle und beide Körper bezüglich der Achse gilt m<sub>K</sub>·g·r<sub>1</sub> − m<sub>L</sub>·g·r<sub>2</sub> = (I + m<sub>K</sub>·r<sub>1</sub>² + m<sub>L</sub>·r<sub>2</sub>²)·α ⇒ α = {=al:3} rad/s²."),
            w("2. adım (L için Newton): L yukarı a<sub>L</sub> = α·r<sub>2</sub> = {=al*r2:3} m/s² ivmeyle çıkar: T − m<sub>L</sub>·g = m<sub>L</sub>·a<sub>L</sub> ⇒ T = {m2}·(10 + {=al*r2:3}) = {=m2*(10+al*r2):2} N.",
              "Step 2 (Newton for L): L rises with a<sub>L</sub> = α·r<sub>2</sub> = {=al*r2:3} m/s²: T − m<sub>L</sub>·g = m<sub>L</sub>·a<sub>L</sub> ⇒ T = {m2}·(10 + {=al*r2:3}) = {=m2*(10+al*r2):2} N.",
              "Schritt 2 (Newton für L): L steigt mit a<sub>L</sub> = α·r<sub>2</sub> = {=al*r2:3} m/s²: T − m<sub>L</sub>·g = m<sub>L</sub>·a<sub>L</sub> ⇒ T = {m2}·(10 + {=al*r2:3}) = {=m2*(10+al*r2):2} N."),
          ]),
        },
        { // k4: asansör test kulesi — kasnaklı Atwood: ivme, sonra kabinin h sonraki sürati
          vars: { mk: { values: [400, 500, 600] }, md: { values: [700, 800, 900] }, I: { values: [20, 40, 60] }, R: { values: [0.4, 0.5] }, h: { values: [2, 3, 4] },
            a: "(md - mk) * 10 / (md + mk + I / (R * R))" },
          where: ["md >= mk + 200", yb5("sqrt(2 * a * h)", 2)], unit: "m/s", decimals: 2,
          answer: "sqrt(2 * a * h)",
          distractors: ["sqrt(2 * h * (md - mk) * 10 / (md + mk))", "sqrt(2 * h * (md - mk) * 10 / (md + mk + I))", "sqrt(a * h)", "sqrt(2 * 10 * h)"],
          figure: figs[4],
          text: X((w) => w("Bir asansör test kulesinde {mk} kg kütleli kabin ile {md} kg kütleli karşı ağırlık, makine dairesindeki tahrik kasnağının üzerinden geçen halatın iki ucuna bağlıdır. Kasnağın yarıçapı {R} m, eksenine göre eylemsizlik momenti {I} kg·m²'dir. Bir testte motor devreden çıkarılıp fren açılıyor ve durgun sistem serbest kalıyor; halat kasnakta kaymıyor, sürtünmeler ve halatın kütlesi önemsiz. Kabin {h} m yükseldiğinde sürati kaç m/s olur? (g = 10 m/s²)",
            "In an elevator test tower a cabin of mass {mk} kg and a counterweight of mass {md} kg are attached to the two ends of a rope that passes over the traction sheave in the machine room. The sheave has a radius of {R} m and a moment of inertia of {I} kg·m² about its axle. In a test the motor is disconnected and the brake released, so the system starts from rest; the rope does not slip on the sheave, and friction and the mass of the rope are negligible. What is the speed of the cabin, in m/s, when it has risen {h} m? (g = 10 m/s²)",
            "In einem Aufzugsprüfturm hängen eine Kabine der Masse {mk} kg und ein Gegengewicht der Masse {md} kg an den beiden Enden eines Seils, das über die Treibscheibe im Maschinenraum läuft. Die Treibscheibe hat den Radius {R} m und bezüglich ihrer Achse das Trägheitsmoment {I} kg·m². Bei einem Test wird der Motor abgekoppelt und die Bremse gelöst, das System startet aus der Ruhe; das Seil rutscht nicht, Reibung und Seilmasse sind vernachlässigbar. Wie groß ist die Geschwindigkeit der Kabine, in m/s, wenn sie {h} m gestiegen ist? (g = 10 m/s²)")),
          steps: X((w) => [
            w("1. adım (dinamik): karşı ağırlık m<sub>d</sub>·g − T<sub>1</sub> = m<sub>d</sub>·a; kabin T<sub>2</sub> − m<sub>k</sub>·g = m<sub>k</sub>·a; kasnak (T<sub>1</sub> − T<sub>2</sub>)·R = I·a/R. Toplanırsa a = (m<sub>d</sub> − m<sub>k</sub>)·g/(m<sub>d</sub> + m<sub>k</sub> + I/R²) = {=a:3} m/s².",
              "Step 1 (dynamics): counterweight m<sub>c</sub>·g − T<sub>1</sub> = m<sub>c</sub>·a; cabin T<sub>2</sub> − m<sub>k</sub>·g = m<sub>k</sub>·a; sheave (T<sub>1</sub> − T<sub>2</sub>)·R = I·a/R. Adding them gives a = (m<sub>c</sub> − m<sub>k</sub>)·g/(m<sub>c</sub> + m<sub>k</sub> + I/R²) = {=a:3} m/s².",
              "Schritt 1 (Dynamik): Gegengewicht m<sub>G</sub>·g − T<sub>1</sub> = m<sub>G</sub>·a; Kabine T<sub>2</sub> − m<sub>K</sub>·g = m<sub>K</sub>·a; Treibscheibe (T<sub>1</sub> − T<sub>2</sub>)·R = I·a/R. Addiert ergibt sich a = (m<sub>G</sub> − m<sub>K</sub>)·g/(m<sub>G</sub> + m<sub>K</sub> + I/R²) = {=a:3} m/s²."),
            w("2. adım (kinematik): durgun hâlden h yolunda v² = 2·a·h ⇒ v = √(2·{=a:3}·{h}) = {=sqrt(2*a*h):2} m/s.",
              "Step 2 (kinematics): from rest over the distance h, v² = 2·a·h ⇒ v = √(2·{=a:3}·{h}) = {=sqrt(2*a*h):2} m/s.",
              "Schritt 2 (Kinematik): aus der Ruhe über die Strecke h gilt v² = 2·a·h ⇒ v = √(2·{=a:3}·{h}) = {=sqrt(2*a*h):2} m/s."),
          ]),
        },
        { // k5: eylemsizlik momenti ölçümü — inme süresinden ivme, sonra I (ters soru)
          vars: { m: { values: [0.5, 1] }, r: { values: [5, 8, 10] }, h: { values: [1, 1.5] }, t: { values: [2, 3, 4] }, a: "2 * h / (t * t)" },
          unit: "kg·m²", decimals: 3,
          where: [yb5("m * r * r / 10000 * (10 / a - 1)", 3)],
          answer: "m * r * r / 10000 * (10 / a - 1)",
          distractors: ["m * r * r / 10000 * 10 / a", "m * r / 100 * (10 / a - 1)", "m * r * r / 10000 * (10 * t * t / h - 1)", "m * r * r / 10000 * (10 / a + 1)"],
          figure: figs[5],
          text: X((w) => w("Bir dönen platformun eylemsizlik momentini ölçmek için platformun düşey miline {r} cm yarıçaplı bir makara takılıyor. Makaraya sarılı hafif ip yatay olarak masa kenarındaki hafif, sürtünmesiz küçük bir makaradan geçirilip ucuna {m} kg kütleli bir cisim asılıyor. Durgun sistem serbest bırakıldığında cisim {h} m'yi {t} s'de iniyor. Platformun (mil ve makarasıyla birlikte) dönme eksenine göre eylemsizlik momenti kaç kg·m²'dir? (g = 10 m/s²; sürtünmeler önemsiz)",
            "To measure the moment of inertia of a turntable, a pulley of radius {r} cm is fixed to its vertical shaft. A light string wound round this pulley runs horizontally over a light, frictionless small pulley at the edge of the table, and a body of mass {m} kg hangs from its end. When the system is released from rest, the body falls {h} m in {t} s. What is the moment of inertia of the turntable (together with its shaft and pulley) about the axis of rotation, in kg·m²? (g = 10 m/s²; friction negligible)",
            "Um das Trägheitsmoment eines Drehtellers zu messen, wird an seiner senkrechten Welle eine Rolle mit dem Radius {r} cm befestigt. Ein darauf gewickelter leichter Faden läuft waagerecht über eine leichte, reibungsfreie kleine Rolle an der Tischkante, an seinem Ende hängt ein Körper der Masse {m} kg. Wird das System aus der Ruhe losgelassen, sinkt der Körper in {t} s um {h} m. Wie groß ist das Trägheitsmoment des Drehtellers (mit Welle und Rolle) bezüglich der Drehachse, in kg·m²? (g = 10 m/s²; Reibung vernachlässigbar)")),
          steps: X((w) => [
            w("1. adım (kinematik): cisim durgun hâlden sabit ivmeyle iner: h = ½·a·t² ⇒ a = 2h/t² = {=a:4} m/s².",
              "Step 1 (kinematics): the body falls from rest with constant acceleration: h = ½·a·t² ⇒ a = 2h/t² = {=a:4} m/s².",
              "Schritt 1 (Kinematik): der Körper sinkt aus der Ruhe gleichmäßig beschleunigt: h = ½·a·t² ⇒ a = 2h/t² = {=a:4} m/s²."),
            w("2. adım (dinamik): cisim m·g − T = m·a ⇒ T = {=m*(10-a):3} N. Platform T·r = I·α = I·a/r ⇒ I = T·r²/a = m·r²·(g/a − 1) = {=m*r*r/10000*(10/a-1):3} kg·m².",
              "Step 2 (dynamics): body m·g − T = m·a ⇒ T = {=m*(10-a):3} N. Turntable T·r = I·α = I·a/r ⇒ I = T·r²/a = m·r²·(g/a − 1) = {=m*r*r/10000*(10/a-1):3} kg·m².",
              "Schritt 2 (Dynamik): Körper m·g − T = m·a ⇒ T = {=m*(10-a):3} N. Drehteller T·r = I·α = I·a/r ⇒ I = T·r²/a = m·r²·(g/a − 1) = {=m*r*r/10000*(10/a-1):3} kg·m²."),
          ]),
        },
      ],
    });
  }

  // ---------- fiz12-tork-yuvarlanma-egik-zor: kaymadan yuvarlanma — 1) dönme kinetik enerjili enerji korunumu, 2) ikinci durum ----------
  { // aile tork-yuvarlanma-egik
    // eğik yüzeye oturan teker: yüzey noktası (x, y), yüzey doğrultusu (ux, uy), yarıçap r → merkez (normal yukarı)
    const tekerMerkez = (x, y, ux, uy, r) => { const nx = uy, ny = -ux; return ny < 0 ? [x + nx * r, y + ny * r] : [x - nx * r, y - ny * r]; };
    const SIN = (th) => (th === 30 ? "0,5" : "0,6");
    const figs = {
      1: (v, f) => { // çimenli rampa → düzlük → buzlu rampa
        const s = f.svg(356, 186), yb = 160, H = v.h1 * 60, x1 = 100, x2 = 190, x3 = 220, x4 = 290, H2 = 2 * H / 3;
        const d = Math.hypot(x2 - x1, H), ux = (x2 - x1) / d, uy = H / d, [px, py] = [x1 + ux * 22, yb - H + uy * 22], [mx, my] = tekerMerkez(px, py, ux, uy, 13);
        s.add(f.poly([[x1, yb - H], [x2, yb], [x1, yb]]), f.poly([[x3, yb], [x4, yb], [x4, yb - H]], "liq"), f.line(x3, yb, x4, yb - H, "liq-edge"), f.ground(20, 336, yb),
          f.circle(mx, my, 13), f.dot(mx, my, 2.5), f.dimV(x1 - 8, yb - H, yb, "h_1 = " + f.n(v.h1) + " m", true, true),
          f.dashed(x3 + (x4 - x3) * (2 / 3), yb - H2, x4 + 8, yb - H2), f.dimV(x4 + 8, yb - H2, yb, "h_2 = ?", false, true),
          f.text(x4 - 4, yb - 8, FC(f, "buz", "ice", "Eis"), { a: "end", cls: "mut", halo: true, size: 12 }));
        return s;
      },
      2: (v, f) => { // basketbol topu eğik rampanın tepesinde (55 px/m boyunca)
        const th = v.th * D2R, Lp = v.L * 55, o = { x: 30, yb: 176, L: Lp * Math.cos(th), aci: v.th, yon: -1, aciEt: v.th + "°", zemin: true };
        const s = f.svg(340, 196), ux = Math.cos(th), uy = Math.sin(th), top = [o.x, o.yb - Lp * Math.sin(th)];
        const [mx, my] = tekerMerkez(top[0] + ux * 30, top[1] + uy * 30, ux, uy, 13);
        s.add(f.egikDuzlem(o), f.circle(mx, my, 13), f.path(`M ${(mx - 13).toFixed(1)} ${my.toFixed(1)} Q ${mx} ${(my - 8).toFixed(1)} ${(mx + 13).toFixed(1)} ${my.toFixed(1)}`, "thin"), f.line(mx, my - 13, mx, my + 13, "thin"));
        const off = 40, A = [top[0] + uy * off, top[1] - ux * off], B = [o.x + o.L + uy * off, o.yb - ux * off];
        s.add(f.line(A[0], A[1], B[0], B[1], "thin"), f.line(A[0] - uy * 5, A[1] + ux * 5, A[0] + uy * 5, A[1] - ux * 5, "thin"), f.line(B[0] - uy * 5, B[1] + ux * 5, B[0] + uy * 5, B[1] - ux * 5, "thin"),
          f.text((A[0] + B[0]) / 2 + uy * 30, (A[1] + B[1]) / 2 - ux * 30, "L = " + f.n(v.L) + " m", { halo: true, cls: "mut" }));
        return s;
      },
      3: (v, f) => { // bisiklet lastiği h yüksekliğindeki yokuşun tepesinde (40 px/m)
        const s = f.svg(340, 200), yb = 180, H = v.h * 40, x1 = 30, x2 = 226, d = Math.hypot(x2 - x1, H), ux = (x1 - x2) / d, uy = H / d;
        const [mx, my] = tekerMerkez(x2 + ux * 26, yb - H + uy * 26, ux, uy, 17);
        s.add(f.poly([[x1, yb], [x2, yb], [x2, yb - H]]), f.ground(20, 330, yb), f.circle(mx, my, 17), f.circle(mx, my, 12, "thin"), f.dot(mx, my, 2.5),
          f.dimV(x2 + 12, yb - H, yb, "h = " + f.n(v.h) + " m", false, true), f.text(mx - 22, my - 14, "r = " + f.n(v.r) + " cm", { a: "end", halo: true }));
        return s;
      },
      4: (v, f) => { // masadaki eğri ray, bilye masa kenarından yatay fırlıyor (80 px/m)
        const s = f.svg(356, 252), k = 80, yt = 112, xe = 176, hk = v.h * k, Hk = v.H * k, yf = yt + Hk;
        s.add(f.rect(20, yt, xe - 20, 8, "obj"), f.line(34, yt + 8, 34, yf), f.line(xe - 14, yt + 8, xe - 14, yf), f.ground(10, 334, yf),
          f.curve([[44, yt - hk], [70, yt - hk * 0.35], [110, yt - 4], [xe, yt - 4]]), f.circle(48, yt - hk - 8, 7), f.dot(48, yt - hk - 8, 2),
          f.path(`M ${xe} ${yt - 4} Q ${xe + 60} ${yt - 4} ${xe + 92} ${yf}`, "dash"),
          f.line(24, yt - hk, 24, yt, "thin"), f.line(19, yt - hk, 29, yt - hk, "thin"), f.line(19, yt, 29, yt, "thin"), f.text(64, yt - hk - 14, "h = " + f.n(v.h) + " m", { a: "start", halo: true }),
          f.dimV(344, yt, yf, "H = " + f.n(v.H) + " m", true, true), f.dimH(xe, xe + 92, yf + 14, "x = ?", true, true));
        return s;
      },
      5: (v, f) => { // kütük eğik rampanın dibinde, yukarı v0 ile yuvarlanmaya başlıyor
        const th = v.th * D2R, o = { x: 70, yb: 176, L: v.th === 37 ? 196 : 236, aci: v.th, yon: 1, aciEt: v.th + "°", zemin: true }, s = f.svg(340, 196);
        const ux = Math.cos(th), uy = -Math.sin(th), p0 = f.egikNokta(o, 0.26), p1 = f.egikNokta(o, 0.8);
        const [mx, my] = tekerMerkez(p0[0], p0[1], ux, uy, 14), [gx, gy] = tekerMerkez(p1[0], p1[1], ux, uy, 14);
        s.add(f.egikDuzlem(o), f.circle(mx, my, 14), f.circle(mx, my, 9, "thin"), f.dot(mx, my, 2.2), f.circle(gx, gy, 14, "ghost"),
          f.arrow(mx + ux * 18, my + uy * 18, mx + ux * 62, my + uy * 62, "acc", 8), f.text(mx - 10, my - 20, "v_0 = " + f.n(v.v0) + " m/s", { a: "end", halo: true }));
        const nx = -uy, ny = ux, A = [p0[0] + nx * 22, p0[1] + ny * 22], B = [p1[0] + nx * 22, p1[1] + ny * 22];
        s.add(f.line(A[0], A[1], B[0], B[1], "thin"), f.line(A[0] - nx * 5, A[1] - ny * 5, A[0] + nx * 5, A[1] + ny * 5, "thin"), f.line(B[0] - nx * 5, B[1] - ny * 5, B[0] + nx * 5, B[1] + ny * 5, "thin"),
          f.text((A[0] + B[0]) / 2 + nx * 22, (A[1] + B[1]) / 2 + ny * 22, "s = ?", { halo: true, cls: "mut" }));
        return s;
      },
    };
    QB.add({
      id: "fiz12-tork-yuvarlanma-egik-zor", subject: "fizik", topic: "tork", grade: 12, level: 3,
      aile: "tork-yuvarlanma-egik", celdiriciIsaret: true,
      unit: "m",
      scenarios: [
        { // k1: dolu silindir (bahçe silindiri) çimenli rampadan iner, buzlu (sürtünmesiz) rampaya çıkar
          vars: { h1: { values: [0.6, 0.9, 1.2, 1.5, 1.8] } },
          unit: "m", decimals: 2,
          where: [yb5("2 * h1 / 3", 2)],
          answer: "2 * h1 / 3",
          distractors: ["h1", "h1 / 2", "h1 / 3", "5 * h1 / 7"],
          figure: figs[1],
          text: X((w) => w("Çelik bir bahçe silindiri (homojen dolu silindir, I = ½·m·r²), {h1} m yükseklikteki çimenli bir rampanın tepesinden durgun hâlde bırakılıyor ve kaymadan yuvarlanarak iniyor. Rampanın dibindeki kısa düzlükten sonra silindir, buzla kaplı sürtünmesiz ikinci bir rampaya çıkıyor. Silindir buzlu rampada en fazla kaç m yüksekliğe çıkar? (Hava direnci önemsiz)",
            "A steel garden roller (uniform solid cylinder, I = ½·m·r²) is released from rest at the top of a grassy ramp {h1} m high and rolls down without slipping. After a short level stretch at the bottom it moves up a second, ice-covered and frictionless ramp. What is the greatest height, in m, that the roller reaches on the icy ramp? (Air resistance negligible)",
            "Eine stählerne Gartenwalze (homogener Vollzylinder, I = ½·m·r²) wird oben auf einer {h1} m hohen Rasenrampe aus der Ruhe losgelassen und rollt ohne zu rutschen hinab. Nach einem kurzen ebenen Stück fährt sie eine zweite, vereiste und reibungsfreie Rampe hinauf. Welche größte Höhe, in m, erreicht die Walze auf der vereisten Rampe? (Luftwiderstand vernachlässigbar)")),
          steps: X((w) => [
            w("1. adım (yuvarlanma enerjisi): kaymadan yuvarlanmada statik sürtünme iş yapmaz: m·g·h<sub>1</sub> = ½·m·v² + ½·I·ω² = ½·m·v²·(1 + ½) ⇒ v² = 4·g·h<sub>1</sub>/3 = {=40*h1/3:2} m²/s². Enerjinin ⅓'ü dönme kinetik enerjisidir.",
              "Step 1 (rolling energy): when rolling without slipping static friction does no work: m·g·h<sub>1</sub> = ½·m·v² + ½·I·ω² = ½·m·v²·(1 + ½) ⇒ v² = 4·g·h<sub>1</sub>/3 = {=40*h1/3:2} m²/s². One third of the energy is rotational kinetic energy.",
              "Schritt 1 (Rollenergie): beim Rollen ohne Rutschen verrichtet die Haftreibung keine Arbeit: m·g·h<sub>1</sub> = ½·m·v² + ½·I·ω² = ½·m·v²·(1 + ½) ⇒ v² = 4·g·h<sub>1</sub>/3 = {=40*h1/3:2} m²/s². Ein Drittel der Energie ist Rotationsenergie."),
            w("2. adım (buzlu rampa): sürtünme olmadığından silindire tork etki etmez; ω değişmez, dönme enerjisi korunur. Yalnız öteleme kinetik enerjisi potansiyel enerjiye dönüşür: h<sub>2</sub> = v²/(2g) = {=2*h1/3:2} m.",
              "Step 2 (icy ramp): with no friction there is no torque on the roller; ω stays constant and the rotational energy is kept. Only the translational kinetic energy turns into potential energy: h<sub>2</sub> = v²/(2g) = {=2*h1/3:2} m.",
              "Schritt 2 (vereiste Rampe): ohne Reibung wirkt kein Drehmoment auf die Walze; ω bleibt konstant, die Rotationsenergie bleibt erhalten. Nur die Translationsenergie wird zu Lageenergie: h<sub>2</sub> = v²/(2g) = {=2*h1/3:2} m."),
          ]),
        },
        { // k2: basketbol topu (ince küresel kabuk) rampadan iner: hız, sonra süre
          vars: { L: { values: [1.5, 2, 2.4, 3, 3.6] }, th: { values: [30, 37] }, sn: "if(th == 30, 0.5, 0.6)" },
          unit: "s", decimals: 2,
          where: [yb5("2 * L / sqrt(12 * L * sn)", 2)],
          answer: "2 * L / sqrt(12 * L * sn)",
          distractors: ["2 * L / sqrt(20 * L * sn)", "2 * L / sqrt(20 * L * sn / 1.4)", "L / sqrt(12 * L * sn)", "2 * L / sqrt(10 * L * sn)"],
          figure: figs[2],
          text: X((w) => w("Bir spor salonunda, ince küresel kabuk gibi alınabilecek bir basketbol topu (I = ⅔·m·r²), yatayla {th}° açı yapan {L} m uzunluğundaki bir rampanın tepesinden durgun hâlde bırakılıyor ve kaymadan yuvarlanıyor. Top rampanın dibine kaç s'de ulaşır? (g = 10 m/s²; sin 30° = 0,5; sin 37° = 0,6)",
            "In a sports hall a basketball, which can be treated as a thin spherical shell (I = ⅔·m·r²), is released from rest at the top of a ramp {L} m long inclined at {th}° to the horizontal and rolls without slipping. After how many seconds does the ball reach the bottom of the ramp? (g = 10 m/s²; sin 30° = 0.5; sin 37° = 0.6)",
            "In einer Sporthalle wird ein Basketball, der als dünne Kugelschale betrachtet werden kann (I = ⅔·m·r²), oben auf einer {L} m langen, um {th}° gegen die Waagerechte geneigten Rampe aus der Ruhe losgelassen und rollt ohne zu rutschen. Nach wie vielen Sekunden erreicht der Ball das untere Ende der Rampe? (g = 10 m/s²; sin 30° = 0,5; sin 37° = 0,6)")),
          steps: X((w) => [
            w("1. adım (enerji): düşülen yükseklik h = L·sin θ = {=L*sn:2} m. m·g·h = ½·m·v²·(1 + ⅔) ⇒ v² = 6·g·h/5 = {=12*L*sn:2} m²/s² ⇒ v = {=sqrt(12*L*sn):2} m/s.",
              "Step 1 (energy): height dropped h = L·sin θ = {=L*sn:2} m. m·g·h = ½·m·v²·(1 + ⅔) ⇒ v² = 6·g·h/5 = {=12*L*sn:2} m²/s² ⇒ v = {=sqrt(12*L*sn):2} m/s.",
              "Schritt 1 (Energie): Fallhöhe h = L·sin θ = {=L*sn:2} m. m·g·h = ½·m·v²·(1 + ⅔) ⇒ v² = 6·g·h/5 = {=12*L*sn:2} m²/s² ⇒ v = {=sqrt(12*L*sn):2} m/s."),
            w("2. adım (kinematik): top durgun hâlden sabit ivmeyle yuvarlandığından ortalama sürati v/2'dir: L = (v/2)·t ⇒ t = 2L/v = {=2*L/sqrt(12*L*sn):2} s.",
              "Step 2 (kinematics): the ball rolls from rest with constant acceleration, so its average speed is v/2: L = (v/2)·t ⇒ t = 2L/v = {=2*L/sqrt(12*L*sn):2} s.",
              "Schritt 2 (Kinematik): der Ball rollt aus der Ruhe gleichmäßig beschleunigt, seine mittlere Geschwindigkeit ist v/2: L = (v/2)·t ⇒ t = 2L/v = {=2*L/sqrt(12*L*sn):2} s."),
          ]),
        },
        { // k3: bisiklet lastiği (ince çember) yokuştan iner: sürat, sonra açısal hız
          vars: { h: { values: [0.8, 1.25, 1.8, 2.45, 3.2] }, r: { values: [20, 25, 30, 35] } },
          unit: "rad/s", decimals: 1,
          where: [yb5("sqrt(10 * h) / (r / 100)", 1)],
          answer: "sqrt(10 * h) / (r / 100)",
          distractors: ["sqrt(20 * h) / (r / 100)", "sqrt(40 * h / 3) / (r / 100)", "sqrt(10 * h) / (2 * r / 100)", "sqrt(10 * h)"],
          figure: figs[3],
          text: X((w) => w("Kütlesi çevresinde toplanmış ince bir çember gibi alınabilecek bir bisiklet lastiği (I = m·r², yarıçapı {r} cm), {h} m yüksekliğindeki bir yokuşun tepesinden durgun hâlde bırakılıyor ve kaymadan yuvarlanıyor. Yokuşun dibinde lastiğin açısal hızı kaç rad/s olur? (g = 10 m/s²)",
            "A bicycle tyre, which can be treated as a thin hoop with all its mass on the rim (I = m·r², radius {r} cm), is released from rest at the top of a slope {h} m high and rolls without slipping. What is the angular speed of the tyre at the bottom of the slope, in rad/s? (g = 10 m/s²)",
            "Ein Fahrradreifen, der als dünner Ring mit der gesamten Masse am Umfang betrachtet werden kann (I = m·r², Radius {r} cm), wird oben auf einem {h} m hohen Hang aus der Ruhe losgelassen und rollt ohne zu rutschen. Wie groß ist die Winkelgeschwindigkeit des Reifens am Fuß des Hangs, in rad/s? (g = 10 m/s²)")),
          steps: X((w) => [
            w("1. adım (enerji): m·g·h = ½·m·v² + ½·(m·r²)·(v/r)² = m·v² ⇒ v = √(g·h) = {=sqrt(10*h):2} m/s (enerjinin yarısı dönme enerjisidir).",
              "Step 1 (energy): m·g·h = ½·m·v² + ½·(m·r²)·(v/r)² = m·v² ⇒ v = √(g·h) = {=sqrt(10*h):2} m/s (half of the energy is rotational).",
              "Schritt 1 (Energie): m·g·h = ½·m·v² + ½·(m·r²)·(v/r)² = m·v² ⇒ v = √(g·h) = {=sqrt(10*h):2} m/s (die Hälfte der Energie ist Rotationsenergie)."),
            w("2. adım (yuvarlanma koşulu): v = ω·r ⇒ ω = v/r = {=sqrt(10*h):2} / {=r/100:2} = {=sqrt(10*h)/(r/100):1} rad/s.",
              "Step 2 (rolling condition): v = ω·r ⇒ ω = v/r = {=sqrt(10*h):2} / {=r/100:2} = {=sqrt(10*h)/(r/100):1} rad/s.",
              "Schritt 2 (Rollbedingung): v = ω·r ⇒ ω = v/r = {=sqrt(10*h):2} / {=r/100:2} = {=sqrt(10*h)/(r/100):1} rad/s."),
          ]),
        },
        { // k4: dolu bilye raydan yuvarlanır, masa kenarından yatay atış
          vars: { h: { values: [0.14, 0.28, 0.35, 0.7] }, H: { values: [0.8, 1.25] } },
          unit: "m", decimals: 2,
          where: [yb5("sqrt(100 * h / 7) * sqrt(H / 5)", 2)],
          answer: "sqrt(100 * h / 7) * sqrt(H / 5)",
          distractors: ["sqrt(20 * h) * sqrt(H / 5)", "sqrt(12 * h) * sqrt(H / 5)", "sqrt(100 * h / 7) * sqrt(H / 10)", "sqrt(40 * h / 3) * sqrt(H / 5)"],
          figure: figs[4],
          text: X((w) => w("Bir masanın üstündeki eğri bir oyuncak rayın tepesinden durgun hâlde bırakılan dolu bir bilye (homojen küre, I = ⅖·m·r²), {h} m alçalarak kaymadan yuvarlanıyor ve rayın sonunda masanın kenarından yatay olarak fırlıyor. Masanın yüksekliği {H} m'dir. Bilye, masanın kenarından yatayda kaç m uzağa düşer? (g = 10 m/s²; hava direnci önemsiz)",
            "A solid marble (uniform sphere, I = ⅖·m·r²) is released from rest at the top of a curved toy track on a table. It rolls without slipping, dropping {h} m, and at the end of the track it leaves the edge of the table horizontally. The table is {H} m high. How far from the edge of the table, horizontally, does the marble land, in m? (g = 10 m/s²; air resistance negligible)",
            "Eine massive Murmel (homogene Kugel, I = ⅖·m·r²) wird oben auf einer gekrümmten Spielzeugbahn auf einem Tisch aus der Ruhe losgelassen. Sie rollt ohne zu rutschen {h} m tiefer und verlässt am Bahnende die Tischkante waagerecht. Der Tisch ist {H} m hoch. In welcher waagerechten Entfernung von der Tischkante, in m, schlägt die Murmel auf? (g = 10 m/s²; Luftwiderstand vernachlässigbar)")),
          steps: X((w) => [
            w("1. adım (yuvarlanma enerjisi): m·g·h = ½·m·v²·(1 + ⅖) ⇒ v² = 10·g·h/7 = {=100*h/7:2} m²/s² ⇒ v = {=sqrt(100*h/7):2} m/s.",
              "Step 1 (rolling energy): m·g·h = ½·m·v²·(1 + ⅖) ⇒ v² = 10·g·h/7 = {=100*h/7:2} m²/s² ⇒ v = {=sqrt(100*h/7):2} m/s.",
              "Schritt 1 (Rollenergie): m·g·h = ½·m·v²·(1 + ⅖) ⇒ v² = 10·g·h/7 = {=100*h/7:2} m²/s² ⇒ v = {=sqrt(100*h/7):2} m/s."),
            w("2. adım (yatay atış): düşme süresi t = √(2H/g) = {=sqrt(H/5):2} s; yatay uzaklık x = v·t = {=sqrt(100*h/7)*sqrt(H/5):2} m.",
              "Step 2 (horizontal projection): time of fall t = √(2H/g) = {=sqrt(H/5):2} s; horizontal distance x = v·t = {=sqrt(100*h/7)*sqrt(H/5):2} m.",
              "Schritt 2 (waagerechter Wurf): Fallzeit t = √(2H/g) = {=sqrt(H/5):2} s; waagerechte Weite x = v·t = {=sqrt(100*h/7)*sqrt(H/5):2} m."),
          ]),
        },
        { // k5: kütük (dolu silindir) rampaya yuvarlanarak çıkar: yükseklik, sonra rampa boyunca yol
          vars: { v0: { values: [2, 2.5, 3, 4] }, th: { values: [30, 37] }, sn: "if(th == 30, 0.5, 0.6)" },
          unit: "m", decimals: 2,
          where: [yb5("3 * v0 * v0 / (40 * sn)", 2)],
          answer: "3 * v0 * v0 / (40 * sn)",
          distractors: ["v0 * v0 / (20 * sn)", "3 * v0 * v0 / 40", "v0 * v0 / (10 * sn)", "7 * v0 * v0 / (100 * sn)"],
          figure: figs[5],
          text: X((w) => w("Bir kamp alanında silindir biçiminde homojen bir kütük (dolu silindir, I = ½·m·r²), yatayla {th}° açı yapan bir rampanın dibinden rampa yukarı {v0} m/s süratle, kaymadan yuvarlanarak çıkmaya başlıyor. Kütük rampa boyunca kaç m ilerledikten sonra durur? (g = 10 m/s²; sin 30° = 0,5; sin 37° = 0,6)",
            "At a campsite a uniform cylindrical log (solid cylinder, I = ½·m·r²) starts rolling up a ramp inclined at {th}° to the horizontal from its bottom with a speed of {v0} m/s, without slipping. How far along the ramp, in m, does the log travel before it stops? (g = 10 m/s²; sin 30° = 0.5; sin 37° = 0.6)",
            "Auf einem Zeltplatz beginnt ein homogener zylindrischer Holzstamm (Vollzylinder, I = ½·m·r²) am Fuß einer um {th}° gegen die Waagerechte geneigten Rampe mit der Geschwindigkeit {v0} m/s ohne zu rutschen hinaufzurollen. Wie weit, in m, rollt der Stamm die Rampe hinauf, bevor er anhält? (g = 10 m/s²; sin 30° = 0,5; sin 37° = 0,6)")),
          steps: X((w) => [
            w("1. adım (enerji): toplam kinetik enerji (öteleme + dönme) potansiyel enerjiye dönüşür: ½·m·v<sub>0</sub>²·(1 + ½) = m·g·h ⇒ h = 3·v<sub>0</sub>²/(4g) = {=3*v0*v0/40:3} m.",
              "Step 1 (energy): the total kinetic energy (translational + rotational) turns into potential energy: ½·m·v<sub>0</sub>²·(1 + ½) = m·g·h ⇒ h = 3·v<sub>0</sub>²/(4g) = {=3*v0*v0/40:3} m.",
              "Schritt 1 (Energie): die gesamte kinetische Energie (Translation + Rotation) wird zu Lageenergie: ½·m·v<sub>0</sub>²·(1 + ½) = m·g·h ⇒ h = 3·v<sub>0</sub>²/(4g) = {=3*v0*v0/40:3} m."),
            w("2. adım (geometri): rampa boyunca alınan yol s = h/sin θ = {=3*v0*v0/40:3} / {sn} = {=3*v0*v0/(40*sn):2} m.",
              "Step 2 (geometry): distance along the ramp s = h/sin θ = {=3*v0*v0/40:3} / {sn} = {=3*v0*v0/(40*sn):2} m.",
              "Schritt 2 (Geometrie): Weg entlang der Rampe s = h/sin θ = {=3*v0*v0/40:3} / {sn} = {=3*v0*v0/(40*sn):2} m."),
          ]),
        },
      ],
    });
  }

  // ---------- fiz12-tork-fren-disk-zor: dönen diske frenleyici tork — 1) τ = I·α, 2) durma süresi, tur, kuvvet, enerji ya da yol ----------
  { // aile tork-fren-disk
    const figs = {
      1: (v, f) => { // taş motoru: zımpara taşı (önden), sağdan bastırılan çelik parça
        const s = f.svg(340, 214), cx = 150, cy = 110, R = 56;
        s.add(f.rect(cx - 40, cy + R + 8, 80, 22, "obj", 3), f.line(cx, cy, cx, cy + R + 8, "thin"), f.ground(60, 240, cy + R + 30),
          f.circle(cx, cy, R), f.circle(cx, cy, 10, "thin"), f.dot(cx, cy, 3),
          donOk(f, cx, cy, R * 0.62, 210, 330), f.line(cx, cy, cx - R * 0.71, cy + R * 0.71, "thin"), f.text(cx - R * 0.4 - 7, cy + R * 0.4 + 5, "R", { a: "end", halo: true }),
          f.rect(cx + R + 2, cy - 12, 70, 24, "obj"), f.arrow(cx + R + 116, cy, cx + R + 74, cy, "acc", 8), f.text(cx + R + 96, cy + 28, "N = " + f.n(v.N) + " N", { cls: "b", halo: true }),
          bilgi(f, 12, 18, ["M = " + f.n(v.M) + " kg, R = " + f.n(v.R) + " m", "n = " + f.n(v.n) + " " + DEV(f) + ", μ = " + f.n(v.mu)], "start"));
        return s;
      },
      2: (v, f) => { // çömlekçi çarkı (üstten): tabla, ortada çamur, eller r'de teğetsel sürtünme
        const s = f.svg(340, 220), cx = 140, cy = 110, R = 92, rk = 40 + v.r * 120;
        s.add(f.circle(cx, cy, R), f.circle(cx, cy, rk, "thin"), f.dot(cx, cy, 3), O_ET(f, cx - 10, cy + 12, "end"),
          donOk(f, cx, cy, R - 12, 200, 300), f.line(cx, cy, cx + rk, cy, "thin"), f.text(cx + rk / 2, cy + 12, "r", { halo: true }),
          f.arrow(cx + rk, cy, cx + rk, cy - 48, "acc", 8), f.text(cx + rk + 8, cy - 40, "F = " + f.n(v.F) + " N", { a: "start", cls: "b", halo: true }),
          bilgi(f, 330, 168, ["I = " + f.n(v.I) + " kg·m²", "n = " + f.n(v.n) + " " + DEV(f)]),
          f.text(12, 210, FC(f, "üstten görünüş", "top view", "Ansicht von oben"), { a: "start", cls: "mut", halo: true }));
        return s;
      },
      3: (v, f) => { // atlıkarınca (yandan): platform, orta direk, kenarda fren pabucu; görevli
        const s = f.svg(340, 210), cx = 150, yp = 110, Rp = 40 * v.R + 20;
        s.add(f.ground(20, 330, 190), f.rect(cx - 8, yp + 10, 16, 80, "obj"), f.rect(cx - Rp, yp, 2 * Rp, 10, "obj", 2), f.dot(cx, yp + 5, 2),
          f.line(cx, yp, cx, 30, "thin"), f.poly([[cx - Rp - 6, 30], [cx + Rp + 6, 30], [cx, 14]]), f.line(cx - Rp + 14, yp, cx - Rp + 14, 30, "thin"), f.line(cx + Rp - 14, yp, cx + Rp - 14, 30, "thin"),
          f.rect(cx + Rp + 2, yp - 2, 10, 14, "obj"), f.line(cx + Rp + 12, yp + 5, cx + Rp + 40, yp + 30), f.kisi(cx + Rp + 56, 190, 64, -1),
          f.dashed(cx, yp + 24, cx, 172), f.dimH(cx, cx + Rp, 160, "R = " + f.n(v.R) + " m", false, true), donOk(f, cx, yp - 30, 22, 200, 340),
          bilgi(f, 12, 136, ["I = " + f.n(v.I) + " kg·m²", "n = " + f.n(v.n) + " " + DEV(f), "t = " + f.n(v.t) + " s"], "start"));
        return s;
      },
      4: (v, f) => { // volan (önden) üstte fren kaliperi
        const s = f.svg(340, 210), cx = 140, cy = 108, R = 76;
        s.add(f.rect(cx - 30, cy + R + 4, 60, 16, "obj"), f.ground(60, 220, cy + R + 20), f.circle(cx, cy, R), f.circle(cx, cy, R - 14, "thin"), f.circle(cx, cy, 16), f.dot(cx, cy, 3),
          f.rect(cx - 14, cy - R - 10, 28, 22, "obj", 3), f.line(cx, cy - R - 10, cx, cy - R - 24),
          donOk(f, cx, cy, R - 34, 200, 320),
          bilgi(f, 330, 60, ["I = " + f.n(v.I) + " kg·m²", "ω_0 = " + f.n(v.w0) + " rad/s", "τ = " + f.n(v.tau) + " N·m", "t = " + f.n(v.t) + " s"]));
        return s;
      },
      5: (v, f) => { // ters çevrilmiş bisiklet tekerleği; üstte iki fren pabucu (üstten ayrıntı)
        const s = f.svg(340, 214), cx = 96, cy = 108, R = 70;
        let tel = "";
        for (let i = 0; i < 12; i++) tel += f.line(cx, cy, cx + (R - 4) * Math.cos(i * 30 * D2R), cy + (R - 4) * Math.sin(i * 30 * D2R), "thin");
        s.add(tel, f.circle(cx, cy, R), f.circle(cx, cy, R - 5, "thin"), f.circle(cx, cy, 6), f.dot(cx, cy, 2.5), f.line(cx, cy, cx + 40, 204), f.line(cx, cy, cx - 40, 204), f.ground(60, 190, 204),
          f.rect(cx - 9, cy - R - 10, 18, 8, "obj", 2), donOk(f, cx, cy, R - 24, 200, 320),
          f.rect(262, 52, 8, 36, "obj"), f.rect(246, 60, 14, 20, "obj", 2), f.rect(272, 60, 14, 20, "obj", 2),
          f.arrow(222, 70, 244, 70, "acc", 7), f.arrow(310, 70, 288, 70, "acc", 7), f.text(222, 54, "N", { cls: "b", halo: true }), f.text(310, 54, "N", { cls: "b", halo: true }),
          f.text(334, 106, FC(f, "jant ve pabuçlar (üstten)", "rim and pads (top view)", "Felge und Klötze (von oben)"), { a: "end", cls: "mut", halo: true, size: 11 }),
          bilgi(f, 330, 140, ["M = " + f.n(v.M) + " kg, R = " + f.n(v.R) + " m", "v = " + f.n(v.v) + " m/s, μ = " + f.n(v.mu)]));
        return s;
      },
    };
    QB.add({
      id: "fiz12-tork-fren-disk-zor", subject: "fizik", topic: "tork", grade: 12, level: 3,
      aile: "tork-fren-disk", celdiriciIsaret: true,
      unit: "s",
      scenarios: [
        { // k1: zımpara taşı — sürtünme torku ve α, sonra durma süresi
          vars: { M: { values: [1.5, 2, 3] }, R: { values: [0.1, 0.15] }, n: { values: [1200, 1800, 2400, 3000] }, N: { values: [20, 30, 40] }, mu: { values: [0.4, 0.5] } },
          unit: "s", decimals: 2,
          where: [yb5("(n / 10) * 0.5 * M * R * R / (mu * N * R)", 2)],
          answer: "(n / 10) * 0.5 * M * R * R / (mu * N * R)",
          distractors: ["(n / 10) * M * R * R / (mu * N * R)", "(n / 10) * 0.5 * M * R * R / (N * R)", "n * 0.5 * M * R * R / (mu * N * R)", "(n / 60) * 0.5 * M * R * R / (mu * N * R)"],
          figure: figs[1],
          text: X((w) => w("Bir atölyedeki zımpara taşı, {M} kg kütleli ve {R} m yarıçaplı homojen bir disktir (I = ½·M·R²) ve dakikada {n} devirle dönmektedir. Motor kapatıldığı anda bir çelik parça taşın kenarına {N} N'luk kuvvetle dik olarak bastırılıyor; parça ile taş arasındaki kinetik sürtünme katsayısı μ = {mu} olarak alınacaktır. Taşın yatağındaki sürtünme önemsiz olduğuna göre taş kaç s'de durur? (π = 3)",
            "A grinding wheel in a workshop is a uniform disc (I = ½·M·R²) with a mass of {M} kg and a radius of {R} m, turning at {n} revolutions per minute. At the moment the motor is switched off, a steel workpiece is pressed perpendicularly against the rim with a force of {N} N; the coefficient of kinetic friction between workpiece and wheel is μ = {mu}. Friction in the bearing is negligible. After how many seconds does the wheel stop? (π = 3)",
            "Eine Schleifscheibe in einer Werkstatt ist eine homogene Scheibe (I = ½·M·R²) mit der Masse {M} kg und dem Radius {R} m, die sich mit {n} Umdrehungen pro Minute dreht. In dem Moment, in dem der Motor abgeschaltet wird, wird ein Stahlwerkstück mit der Kraft {N} N senkrecht gegen den Rand gedrückt; die Gleitreibungszahl zwischen Werkstück und Scheibe ist μ = {mu}. Die Lagerreibung ist vernachlässigbar. Nach wie vielen Sekunden steht die Scheibe still? (π = 3)")),
          steps: X((w) => [
            w("1. adım (frenleyici tork): sürtünme kuvveti f = μ·N = {=mu*N:1} N, torku τ = f·R = {=mu*N*R:2} N·m. I = ½·M·R² = {=0.5*M*R*R:4} kg·m² ⇒ α = τ/I = {=mu*N*R/(0.5*M*R*R):1} rad/s².",
              "Step 1 (braking torque): friction force f = μ·N = {=mu*N:1} N, its torque τ = f·R = {=mu*N*R:2} N·m. I = ½·M·R² = {=0.5*M*R*R:4} kg·m² ⇒ α = τ/I = {=mu*N*R/(0.5*M*R*R):1} rad/s².",
              "Schritt 1 (Bremsmoment): Reibungskraft f = μ·N = {=mu*N:1} N, ihr Drehmoment τ = f·R = {=mu*N*R:2} N·m. I = ½·M·R² = {=0.5*M*R*R:4} kg·m² ⇒ α = τ/I = {=mu*N*R/(0.5*M*R*R):1} rad/s²."),
            w("2. adım (dönme kinematiği): ω<sub>0</sub> = 2π·n/60 = {=n/10} rad/s; düzgün yavaşlayan dönmede t = ω<sub>0</sub>/α = {=(n/10)*0.5*M*R*R/(mu*N*R):2} s.",
              "Step 2 (rotational kinematics): ω<sub>0</sub> = 2π·n/60 = {=n/10} rad/s; for uniformly decelerated rotation t = ω<sub>0</sub>/α = {=(n/10)*0.5*M*R*R/(mu*N*R):2} s.",
              "Schritt 2 (Drehkinematik): ω<sub>0</sub> = 2π·n/60 = {=n/10} rad/s; bei gleichmäßig verzögerter Drehung t = ω<sub>0</sub>/α = {=(n/10)*0.5*M*R*R/(mu*N*R):2} s."),
          ]),
        },
        { // k2: çömlekçi çarkı — ellerin sürtünme torku, durana kadar tur sayısı
          vars: { I: { values: [0.6, 0.8, 1.2] }, n: { values: [60, 90, 120] }, F: { values: [10, 15, 20] }, r: { values: [0.15, 0.2, 0.25] } },
          unit: L3("tur", "revolutions", "Umdrehungen"), decimals: 2,
          where: [yb5("(n / 10) * (n / 10) * I / (2 * F * r) / 6", 2)],
          answer: "(n / 10) * (n / 10) * I / (2 * F * r) / 6",
          distractors: ["(n / 10) * (n / 10) * I / (2 * F * r)", "(n / 10) * (n / 10) * I / (F * r) / 6", "(n / 60) * (n / 60) * I / (2 * F * r)", "n * n * I / (2 * F * r) / 6"],
          figure: figs[2],
          text: X((w) => w("Bir çömlekçi çarkının tablası, dönme eksenine göre eylemsizlik momenti {I} kg·m² olan bir disktir ve motoru kapatıldığında dakikada {n} devirle dönmektedir. Çömlekçi ıslak ellerini tabladaki çamura bastırarak eksenden {r} m uzaklıkta toplam {F} N'luk teğetsel sürtünme kuvveti uyguluyor ve tabla düzgün yavaşlayarak duruyor. Tabla durana kadar kaç tur atar? (π = 3; yatak sürtünmesi önemsiz)",
            "The wheel head of a potter's wheel is a disc with a moment of inertia of {I} kg·m² about its axis, and when its motor is switched off it is turning at {n} revolutions per minute. The potter presses wet hands against the clay on the wheel, exerting a total tangential friction force of {F} N at a distance of {r} m from the axis, and the wheel slows down uniformly and stops. How many revolutions does the wheel make before it stops? (π = 3; bearing friction negligible)",
            "Der Scheibenkopf einer Töpferscheibe ist eine Scheibe mit dem Trägheitsmoment {I} kg·m² bezüglich ihrer Achse; beim Abschalten des Motors dreht er sich mit {n} Umdrehungen pro Minute. Die Person an der Scheibe drückt die nassen Hände gegen den Ton und übt im Abstand {r} m von der Achse eine tangentiale Reibungskraft von insgesamt {F} N aus; die Scheibe wird gleichmäßig langsamer und bleibt stehen. Wie viele Umdrehungen macht sie bis zum Stillstand? (π = 3; Lagerreibung vernachlässigbar)")),
          steps: X((w) => [
            w("1. adım (frenleyici tork): τ = F·r = {=F*r:2} N·m ⇒ α = τ/I = {=F*r/I:3} rad/s².",
              "Step 1 (braking torque): τ = F·r = {=F*r:2} N·m ⇒ α = τ/I = {=F*r/I:3} rad/s².",
              "Schritt 1 (Bremsmoment): τ = F·r = {=F*r:2} N·m ⇒ α = τ/I = {=F*r/I:3} rad/s²."),
            w("2. adım (dönme kinematiği): ω<sub>0</sub> = 2π·n/60 = {=n/10:1} rad/s; durana kadar dönme açısı θ = ω<sub>0</sub>²/(2α) = {=(n/10)*(n/10)*I/(2*F*r):2} rad; tur sayısı θ/(2π) = {=(n/10)*(n/10)*I/(2*F*r)/6:2}.",
              "Step 2 (rotational kinematics): ω<sub>0</sub> = 2π·n/60 = {=n/10:1} rad/s; angle turned before stopping θ = ω<sub>0</sub>²/(2α) = {=(n/10)*(n/10)*I/(2*F*r):2} rad; number of revolutions θ/(2π) = {=(n/10)*(n/10)*I/(2*F*r)/6:2}.",
              "Schritt 2 (Drehkinematik): ω<sub>0</sub> = 2π·n/60 = {=n/10:1} rad/s; Drehwinkel bis zum Stillstand θ = ω<sub>0</sub>²/(2α) = {=(n/10)*(n/10)*I/(2*F*r):2} rad; Anzahl der Umdrehungen θ/(2π) = {=(n/10)*(n/10)*I/(2*F*r)/6:2}."),
          ]),
        },
        { // k3: atlıkarınca durma süresinden fren pabucunun kuvveti (ters soru)
          vars: { I: { values: [300, 400, 500, 600] }, n: { values: [10, 15, 20] }, t: { values: [4, 5, 6, 8] }, R: { values: [1.5, 2, 2.5] } },
          unit: "N", decimals: 1,
          where: [yb5("I * (n / 10) / (t * R)", 1)],
          answer: "I * (n / 10) / (t * R)",
          distractors: ["I * (n / 10) / t", "I * (n / 10) * R / t", "I * n / (t * R)", "I * (n / 10) * t / R"],
          figure: figs[3],
          text: X((w) => w("Bir lunaparktaki atlıkarıncanın düşey eksenine göre eylemsizlik momenti {I} kg·m²'dir ve atlıkarınca dakikada {n} devirle dönmektedir. Motor kapatılınca görevli, eksenden {R} m uzaktaki kenara bir fren pabucu bastırıyor; atlıkarınca düzgün yavaşlayarak {t} s'de duruyor. Pabucun kenara uyguladığı teğetsel sürtünme kuvveti kaç N'dur? (π = 3; diğer sürtünmeler önemsiz)",
            "The moment of inertia of a fairground merry-go-round about its vertical axis is {I} kg·m², and it is turning at {n} revolutions per minute. When the motor is switched off, an attendant presses a brake shoe against the rim, {R} m from the axis; the merry-go-round slows down uniformly and stops in {t} s. What tangential friction force, in N, does the shoe exert on the rim? (π = 3; other friction negligible)",
            "Das Trägheitsmoment eines Kirmeskarussells bezüglich seiner senkrechten Achse beträgt {I} kg·m², es dreht sich mit {n} Umdrehungen pro Minute. Nach dem Abschalten des Motors drückt eine Aufsichtsperson einen Bremsklotz gegen den Rand, {R} m von der Achse entfernt; das Karussell wird gleichmäßig langsamer und steht nach {t} s still. Welche tangentiale Reibungskraft, in N, übt der Klotz auf den Rand aus? (π = 3; sonstige Reibung vernachlässigbar)")),
          steps: X((w) => [
            w("1. adım (dönme kinematiği): ω<sub>0</sub> = 2π·n/60 = {=n/10:1} rad/s; düzgün yavaşlama: α = ω<sub>0</sub>/t = {=n/(10*t):4} rad/s².",
              "Step 1 (rotational kinematics): ω<sub>0</sub> = 2π·n/60 = {=n/10:1} rad/s; uniform deceleration: α = ω<sub>0</sub>/t = {=n/(10*t):4} rad/s².",
              "Schritt 1 (Drehkinematik): ω<sub>0</sub> = 2π·n/60 = {=n/10:1} rad/s; gleichmäßige Verzögerung: α = ω<sub>0</sub>/t = {=n/(10*t):4} rad/s²."),
            w("2. adım (tork): τ = I·α = {=I*n/(10*t):1} N·m; τ = F·R ⇒ F = τ/R = {=I*(n/10)/(t*R):1} N.",
              "Step 2 (torque): τ = I·α = {=I*n/(10*t):1} N·m; τ = F·R ⇒ F = τ/R = {=I*(n/10)/(t*R):1} N.",
              "Schritt 2 (Drehmoment): τ = I·α = {=I*n/(10*t):1} N·m; τ = F·R ⇒ F = τ/R = {=I*(n/10)/(t*R):1} N."),
          ]),
        },
        { // k4: enerji depolayan volan — t s frenleme sonrası ω, sonra kalan dönme kinetik enerjisi
          vars: { I: { values: [2, 4, 5] }, w0: { values: [100, 150, 200] }, tau: { values: [20, 40, 50] }, t: { values: [2, 4, 5] }, w: "w0 - tau * t / I" },
          where: ["w >= 0.55 * w0", yb5("0.5 * I * w * w / 1000", 2)], unit: "kJ", decimals: 2,
          answer: "0.5 * I * w * w / 1000",
          distractors: ["0.5 * I * w0 * w0 / 1000", "0.5 * I * (w0 * w0 - w * w) / 1000", "I * w * w / 1000", "0.5 * I * w0 * w0 / 1000 - tau * w0 * t / 1000"],
          figure: figs[4],
          text: X((w) => w("Bir enerji depolama düzeneğindeki volanın dönme eksenine göre eylemsizlik momenti {I} kg·m²'dir ve volan {w0} rad/s açısal hızla dönmektedir. Volana {t} s boyunca sabit {tau} N·m'lik bir frenleme torku uygulanıyor. Frenleme bittiğinde volanda kalan dönme kinetik enerjisi kaç kJ'dir?",
            "The flywheel of an energy storage unit has a moment of inertia of {I} kg·m² about its axis of rotation and turns with an angular speed of {w0} rad/s. A constant braking torque of {tau} N·m is applied to it for {t} s. How much rotational kinetic energy, in kJ, is left in the flywheel when the braking ends?",
            "Das Schwungrad eines Energiespeichers hat bezüglich seiner Drehachse das Trägheitsmoment {I} kg·m² und dreht sich mit der Winkelgeschwindigkeit {w0} rad/s. Es wird {t} s lang mit dem konstanten Bremsmoment {tau} N·m gebremst. Wie viel Rotationsenergie, in kJ, ist nach dem Bremsen noch im Schwungrad gespeichert?")),
          steps: X((w) => [
            w("1. adım (τ = I·α): α = τ/I = {=tau/I:1} rad/s²; t s sonra ω = ω<sub>0</sub> − α·t = {w0} − {=tau/I:1}·{t} = {=w:1} rad/s.",
              "Step 1 (τ = I·α): α = τ/I = {=tau/I:1} rad/s²; after t s ω = ω<sub>0</sub> − α·t = {w0} − {=tau/I:1}·{t} = {=w:1} rad/s.",
              "Schritt 1 (τ = I·α): α = τ/I = {=tau/I:1} rad/s²; nach t s ist ω = ω<sub>0</sub> − α·t = {w0} − {=tau/I:1}·{t} = {=w:1} rad/s."),
            w("2. adım (dönme kinetik enerjisi): E = ½·I·ω² = ½·{I}·{=w:1}² = {=0.5*I*w*w:0} J = {=0.5*I*w*w/1000:2} kJ.",
              "Step 2 (rotational kinetic energy): E = ½·I·ω² = ½·{I}·{=w:1}² = {=0.5*I*w*w:0} J = {=0.5*I*w*w/1000:2} kJ.",
              "Schritt 2 (Rotationsenergie): E = ½·I·ω² = ½·{I}·{=w:1}² = {=0.5*I*w*w:0} J = {=0.5*I*w*w/1000:2} kJ."),
          ]),
        },
        { // k5: bisiklet tekerleği (ince çember), iki fren pabucu — α, sonra jant noktasının durana kadar yolu
          vars: { M: { values: [1, 1.2, 1.5] }, R: { values: [0.33, 0.35] }, v: { values: [4, 6, 8] }, N: { values: [16, 20, 25] }, mu: { values: [0.4, 0.6, 0.8] } },
          unit: "m", decimals: 2,
          where: [yb5("v * v * M / (4 * mu * N)", 2)],
          answer: "v * v * M / (4 * mu * N)",
          distractors: ["v * v * M / (2 * mu * N)", "v * v * M / (8 * mu * N)", "v * v * M / (4 * N)", "v * v / (20 * mu)"],
          figure: figs[5],
          text: X((w) => w("Ters çevrilip tamir sehpasına konmuş bir bisikletin tekerleği, kütlesi {M} kg ve yarıçapı {R} m olan ince bir çember gibi alınabilir (I = M·R²). Tekerlek, jantındaki bir noktanın sürati {v} m/s olacak biçimde dönerken fren kolu sıkılıyor: iki fren pabucu jantın iki yanına her biri {N} N'luk kuvvetle dik olarak bastırıyor; pabuç–jant kinetik sürtünme katsayısı μ = {mu} olarak alınacaktır. Tekerlek durana kadar jant üzerindeki bir nokta kaç m yol alır? (Diğer sürtünmeler önemsiz)",
            "A bicycle turned upside down is standing on a repair stand; its wheel can be treated as a thin hoop of mass {M} kg and radius {R} m (I = M·R²). While the wheel turns so that a point on the rim moves at {v} m/s, the brake lever is squeezed: two brake pads press perpendicularly on the two sides of the rim, each with a force of {N} N; the coefficient of kinetic friction between pad and rim is μ = {mu}. How far, in m, does a point on the rim travel before the wheel stops? (Other friction negligible)",
            "Ein umgedrehtes Fahrrad steht auf einem Montageständer; sein Rad kann als dünner Ring mit der Masse {M} kg und dem Radius {R} m betrachtet werden (I = M·R²). Während sich das Rad so dreht, dass ein Punkt der Felge die Geschwindigkeit {v} m/s hat, wird der Bremshebel gezogen: zwei Bremsklötze drücken von beiden Seiten senkrecht auf die Felge, jeder mit der Kraft {N} N; die Gleitreibungszahl zwischen Klotz und Felge ist μ = {mu}. Welchen Weg, in m, legt ein Punkt der Felge bis zum Stillstand des Rades zurück? (Sonstige Reibung vernachlässigbar)")),
          steps: X((w) => [
            w("1. adım (τ = I·α): iki pabucun toplam sürtünme kuvveti f = 2·μ·N = {=2*mu*N:1} N, torku τ = f·R. α = τ/I = 2·μ·N·R/(M·R²) = {=2*mu*N/(M*R):2} rad/s².",
              "Step 1 (τ = I·α): total friction force of the two pads f = 2·μ·N = {=2*mu*N:1} N, its torque τ = f·R. α = τ/I = 2·μ·N·R/(M·R²) = {=2*mu*N/(M*R):2} rad/s².",
              "Schritt 1 (τ = I·α): gesamte Reibungskraft der beiden Klötze f = 2·μ·N = {=2*mu*N:1} N, ihr Drehmoment τ = f·R. α = τ/I = 2·μ·N·R/(M·R²) = {=2*mu*N/(M*R):2} rad/s²."),
            w("2. adım (kinematik): jant noktasının teğetsel yavaşlaması a<sub>t</sub> = α·R = {=2*mu*N/M:2} m/s²; durana kadar yol s = v²/(2·a<sub>t</sub>) = {=v*v*M/(4*mu*N):2} m.",
              "Step 2 (kinematics): tangential deceleration of a rim point a<sub>t</sub> = α·R = {=2*mu*N/M:2} m/s²; distance until it stops s = v²/(2·a<sub>t</sub>) = {=v*v*M/(4*mu*N):2} m.",
              "Schritt 2 (Kinematik): tangentiale Verzögerung eines Felgenpunkts a<sub>t</sub> = α·R = {=2*mu*N/M:2} m/s²; Weg bis zum Stillstand s = v²/(2·a<sub>t</sub>) = {=v*v*M/(4*mu*N):2} m."),
          ]),
        },
      ],
    });
  }
})();
